#!/usr/bin/env bash
# One complete reviewed-meta registration pass on the CURRENT checkout:
#   register inbox requests -> rebuild derived data -> validate -> consume (delete) the inbox requests.
# Check actual changed-UID consumer values before consuming requests, so attributable failures can use
# the same fail-closed rejection/rebuild path as projection refusals. The independent final consumer gate
# (tools/ci/verify-registered-consumer-approval.sh) still checks the kept copies after all writer lanes converge.
# It is the workflow's first pass. A push that lost a race to another main commit no longer re-runs it: the finished result is written onto the new tip
# (git-push-derived-with-retry.mjs) and the run queued by that commit registers the new inputs.
# Inputs: RUNNER_TEMP (required), ARCHIVE_META_SCOPED=true when the push touched a scoped exam input.
# It discovers the inbox from the checkout itself and never commits or pushes.
# Per-request isolation (tools/ci/register-reviewed-meta-requests.mjs): each request is registered on its
# own. A request the registrar refuses is fail-closed for that request only - it is moved to
# .archive-meta-register/rejected/ with a *.rejection.json record, reported as a workflow error annotation
# and summary table, and never blocks the other requests. The pass itself stays green for rejections so
# the Pages release (resumed only by a successful register run) is not deadlocked.
# Consumer-projection/actual-consumer writes cannot be undone per request, so when a check
# refuses some requests the tree is reset to HEAD, those requests are rejected with the failing stage and the
# registration is retried from the same base without them. Each retry must remove at least one distinct,
# exactly applied request. Global/ambiguous failures and any error resetting or rejecting an exact request fail the pass.
set -euo pipefail
: "${RUNNER_TEMP:?RUNNER_TEMP is required}"
scoped="${ARCHIVE_META_SCOPED:-false}"
work="$RUNNER_TEMP/archive-meta-register-pass"
rm -rf "$work"
mkdir -p "$work/requests"
isolate=tools/ci/register-reviewed-meta-requests.mjs
registrar=archive/tools/meta-foundation/register-reviewed-exam-meta-source.mjs
summary="${GITHUB_STEP_SUMMARY:-/dev/null}"

mapfile -t reqs < <(find .archive-meta-register/inbox -maxdepth 1 -type f -name '*.json' -print 2>/dev/null | sort)
if [[ ${#reqs[@]} -eq 0 && "$scoped" != "true" ]]; then
  echo "No reviewed-meta requests and no scoped input to register."
  exit 0
fi
if [[ ${#reqs[@]} -gt 0 ]]; then
  has_legacy_finalqa=false
  has_difficulty5=false
  has_basic_rebind=false
  has_binding_course_correction=false
  has_direct_judgment=false
  for request in "${reqs[@]}"; do
    schema="$(node -e 'try { console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).schemaVersion || "") } catch {}' "$request")"
    if [[ "$schema" == "archive-finalqa-nonpt-register-request-v1" ]]; then
      has_legacy_finalqa=true
    fi
    if [[ "$schema" == "archive-difficulty5-register-request-v1" ]]; then
      has_difficulty5=true
    fi
    if [[ "$schema" == "archive-basic-scope-rebind-request-v1" || "$schema" == "archive-basic-parent-correction-request-v1" ]]; then
      has_basic_rebind=true
    fi
    if [[ "$schema" == "archive-binding-course-correction-request-v1" || "$schema" == "archive-binding-course-correction-request-v2" ]]; then
      has_binding_course_correction=true
    fi
    # Type-only direct judgments are v2 requests; the approval type tells them apart (their registrar lane has its own tests).
    approval="$(node -e 'try { console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).approval?.type || "") } catch {}' "$request")"
    if [[ "$approval" == "DIRECT_JUDGMENT" ]]; then
      has_direct_judgment=true
    fi
  done
  node --test tests/archive-reviewed-exam-registration-v2.test.mjs
  node --test tests/archive-reviewed-projection-phase.test.mjs
  if [[ "$has_binding_course_correction" == "true" ]]; then
    node --test tests/archive-binding-course-correction.test.mjs
  fi
  if [[ "$has_direct_judgment" == "true" ]]; then
    node --test tests/archive-type-judgment-registration.test.mjs
  fi
  if [[ "$has_basic_rebind" == "true" ]]; then
    node --test tests/archive-basic-scope-rebind.test.mjs
  fi
  if [[ "$has_difficulty5" == "true" ]]; then
    node --test tests/archive-difficulty5-register.test.mjs
  fi
  if [[ "$has_legacy_finalqa" == "true" ]]; then
    node --test tests/archive-finalqa-nonpt-register.test.mjs
    node --test tests/archive-finalqa-nonpt-real-geumdang.test.mjs
  fi
fi

applied=()
declare -A refused_requests=()
round=0
while :; do
  round=$((round + 1))
  applied=()
  mapfile -t reqs < <(find .archive-meta-register/inbox -maxdepth 1 -type f -name '*.json' -print 2>/dev/null | sort)
  if [[ ${#reqs[@]} -gt 0 ]]; then
    # --type-batch: plain direct type judgments share one process (metadata read and written once); every other request keeps its own.
    node "$isolate" --applied-file "$work/applied.txt" --rejected-file "$work/rejected.txt" --pending-file "$work/pending.txt" --summary-file "$summary" --type-batch -- "${reqs[@]}"
    while IFS= read -r pending || [[ -n "$pending" ]]; do
      [[ -z "$pending" ]] || cp -- "$pending" "$work/requests/$(basename "$pending")"
    done < "$work/pending.txt"
    mapfile -t applied < "$work/applied.txt"
  fi
  if [[ ${#applied[@]} -eq 0 && "$scoped" != "true" ]]; then
    echo "No request could be applied on this base; nothing to rebuild (rejections are recorded under .archive-meta-register/rejected/)."
    exit 0
  fi

  # compiled/ and canonical/registry_index.json are deterministic derivations of the canonical packs. A request that
  # registers rewrites them, but a base on which canonical packs were edited without recompiling (or on which every
  # request is a replay or refused) would fail the parity gate below for reasons unrelated to any request.
  # This workflow is the single writer of derived registration data, so it derives them here, as the h22/geumdang26
  # closeout workflows do before their parity check.
  node archive/tools/meta-foundation/compile-meta-foundation.mjs --write > "$work/compile-write.json"

  # build_db.py is a generator that must reach a fixed point: its last step (runtime source-readiness --write)
  # can rewrite a runtime pack (middle-geometry-v1.json counts) after the final canonical manifest was built,
  # so its own --check fails once for requests that add records to such a pack and passes on the next run.
  # One re-run is allowed; a genuine failure fails again and fails the pass.
  if ! node tools/ci/archive-registration-build-db.mjs; then
    echo "::warning title=build_db did not converge on the first run::re-running once to reach the generator fixed point"
    node tools/ci/archive-registration-build-db.mjs
  fi

  node archive/tools/verify-archive-registration.mjs
  node archive/tools/build-archive2-catalog.mjs --check
  node archive/tools/meta-foundation/compile-meta-foundation.mjs --canonical-only-check

  # Verify every applied request (do not stop at the first refusal) so all attributable refusals can be OPENed.
  verify_failed=(); verify_errors=(); verify_stages=(); consumer_candidates=()
  node tools/ci/verify-reviewed-projection-requests.mjs --report-file "$work/projection-preflight-$round.json" --refusals-file "$work/projection-refusals.nul" --candidates-file "$work/projection-candidates.nul" -- "${applied[@]}"
  mapfile -d '' -t projection_refusals < "$work/projection-refusals.nul"
  mapfile -d '' -t consumer_candidates < "$work/projection-candidates.nul"
  for ((i=0; i<${#projection_refusals[@]}; i+=2)); do
    verify_failed+=("${projection_refusals[$i]}")
    verify_errors+=("${projection_refusals[$((i+1))]}")
    verify_stages+=(projection-verify)
  done
  # One shared consumer load checks all remaining requests. A global/ambiguous failure aborts,
  # leaving the inbox unconsumed; only exact request failures may be rejected and retried.
  node tools/ci/collect-reviewed-consumer-refusals.mjs --report-file "$work/consumer-preflight-$round.json" --refusals-file "$work/consumer-refusals.nul" -- "${consumer_candidates[@]}"
  mapfile -d '' -t consumer_refusals < "$work/consumer-refusals.nul"
  for ((i=0; i<${#consumer_refusals[@]}; i+=2)); do
    verify_failed+=("${consumer_refusals[$i]}")
    verify_errors+=("${consumer_refusals[$((i+1))]}")
    verify_stages+=(consumer-verify)
  done
  if [[ ${#verify_failed[@]} -eq 0 ]]; then break; fi

  # A refusal is isolated only when it points to a request this exact round applied.
  # Collapse a projection+consumer duplicate to one rejection for that request.
  declare -A applied_requests=() refused_this_round=()
  refusal_indexes=()
  for request in "${applied[@]}"; do applied_requests["$request"]=1; done
  for i in "${!verify_failed[@]}"; do
    request="${verify_failed[$i]}"
    if [[ -z "$request" || "${applied_requests[$request]:-}" != 1 ]]; then
      echo "Projection verification refused a request not applied on round $round: $request" >&2
      exit 1
    fi
    if [[ "${refused_requests[$request]:-}" == 1 ]]; then
      echo "Projection verification repeated the same request refusal without progress: $request" >&2
      exit 1
    fi
    [[ "${refused_this_round[$request]:-}" == 1 ]] && continue
    refused_this_round["$request"]=1
    refusal_indexes+=("$i")
  done

  # Reset all derived writes from this round, then remove each unique exact request.
  # --reject may move an explicitly approved metadata-only supplement to its existing
  # pending-supplement queue. Both destinations remove the request from this run's inbox.
  node "$isolate" --reset-derived
  pending_file="$work/projection-pending.txt"
  for i in "${refusal_indexes[@]}"; do
    request="${verify_failed[$i]}"
    : > "$pending_file"
    node "$isolate" --reject "$request" --stage "${verify_stages[$i]}" --error "${verify_errors[$i]:-consumer projection verification failed}" --summary-file "$summary" --pending-file "$pending_file"
    if [[ -e "$request" ]]; then
      echo "Rejected request remains in the inbox: $request" >&2
      exit 1
    fi
    refused_requests["$request"]=1
    while IFS= read -r pending || [[ -n "$pending" ]]; do
      [[ -z "$pending" ]] || cp -- "$pending" "$work/requests/$(basename "$pending")"
    done < "$pending_file"
  done
done
git diff --check

# Applied requests are consumed (deleted); keep copies for the post-push changed-UID check.
# Rejected requests were moved to .archive-meta-register/rejected/ and are never verified as changed UIDs.
for request in "${applied[@]}"; do cp -- "$request" "$work/requests/$(basename "$request")"; done
for request in "${applied[@]}"; do rm -f -- "$request"; done
