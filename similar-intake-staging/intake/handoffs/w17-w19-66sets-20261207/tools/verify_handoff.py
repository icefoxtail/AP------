#!/usr/bin/env python3
"""Read-only integrity verification of the AP Math W17/W19 66-set handoff.

Usage:
  python3 tools/verify_handoff.py --intake /path/to/unpacked-original-zip
  python3 tools/verify_handoff.py --intake /path/to/intake --require-ready
  python3 tools/verify_handoff.py --intake /path/to/intake --report-json /new/report.json

Python 3.9+; standard library only. No JavaScript, shell, Git or network execution.
Patches are applied to in-memory copies only. The default handoff directory is
the directory containing tools/. The original intake tree is never written.
Without --report-json, the only output is a JSON report on standard output.
A report file is created exclusively: existing files are never overwritten and
report paths inside the intake tree are rejected. Its parent must already exist.

Exit 0: integrity passed (operational holds may remain).
Exit 1: integrity failure, invalid input, or report output failure.
Exit 2: integrity passed, but --require-ready found open operational work.

Non-position solution changes are forbidden unless a separate
solution-change-review.json record has userAuthorized=true, status=PASS, the
same rank/qid/baseGitBlob and matching beforeSHA256 AND afterSHA256. Those hashes
cover the entire before/after objects, encoded with UTF-8, ensure_ascii=False,
sort_keys=True, separators=(',', ':'). An approval record is evidence supplied
with the handoff; this offline tool cannot authenticate a conversation itself.

Operational evidence is read from batches/<batch>/ files. Optional root-level
aggregates are cross-checked against the batch records. Empty TSVs must retain
their header. meta-key-needs.tsv may be absent when no extensions are declared;
active PT/template/binding and missing RPM fields are independently recomputed
from the original intake's registries as operational requirements.
"""

import argparse
import collections
import copy
import csv
import datetime
import hashlib
import io
import json
import re
import sys
from pathlib import Path


VERSION = "1.0.0"
EXPECTED_BATCHES = ["B079", "B080", "B081", "B082", "B083", "B084", "B091", "B092", "B093", "B094", "B095"]
EXPECTED_SETS = 66
EXPECTED_QUESTIONS = 1516
CIRCLED = "①②③④⑤"
CHOICE_FIELDS = {"choices", "answer", "solution"}
IMMUTABLE_FIELDS = {
    "id", "content", "stem", "question", "questionText", "score", "points",
    "sourceQid", "sourceQuestionNo", "displayNo", "sourceOrdinal",
    "questionUid", "sourceUid", "sourceQuestionUid",
}
MISSING = object()


class InvalidData(ValueError):
    pass


def strict_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise InvalidData("duplicate JSON object key: " + key)
        result[key] = value
    return result


def invalid_constant(value):
    raise InvalidData("non-finite JSON number: " + value)


DECODER = json.JSONDecoder(object_pairs_hook=strict_object, parse_constant=invalid_constant)


def loads(text):
    return json.loads(text, object_pairs_hook=strict_object, parse_constant=invalid_constant)


def canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)


def same(left, right):
    return canonical(left) == canonical(right)


def sha256_bytes(data):
    return hashlib.sha256(data).hexdigest()


def canonical_sha256(value):
    return sha256_bytes(canonical(value).encode("utf-8"))


def git_blob_sha1(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode("ascii") + b"\0" + data).hexdigest()


def integer(value, name):
    if type(value) is int:
        return value
    if isinstance(value, str) and re.fullmatch(r"[0-9]+", value):
        return int(value)
    raise InvalidData(name + " must be a nonnegative integer")


def qid_text(value):
    if type(value) is int or (isinstance(value, str) and value.strip()):
        return str(value)
    raise InvalidData("qid/id must be an integer or nonempty string")


def within(path, root):
    try:
        path.relative_to(root)
        return True
    except ValueError:
        return False


def safe_path(root, relative):
    relative = Path(relative)
    if relative.is_absolute() or ".." in relative.parts:
        raise InvalidData("path must stay inside its input directory: " + str(relative))
    path = (root / relative).resolve()
    if not within(path, root):
        raise InvalidData("path or symlink leaves its input directory: " + str(relative))
    return path


def read_json(path):
    return loads(path.read_text(encoding="utf-8-sig"))


def read_jsonl(path):
    rows = []
    for number, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(), 1):
        if not line.strip():
            continue
        try:
            row = loads(line)
        except (ValueError, TypeError) as exc:
            raise InvalidData("%s:%s: %s" % (path.name, number, exc)) from exc
        if not isinstance(row, dict):
            raise InvalidData("%s:%s is not a JSON object" % (path.name, number))
        rows.append(row)
    return rows


def read_tsv(path):
    text = path.read_text(encoding="utf-8-sig")
    reader = csv.DictReader(io.StringIO(text), delimiter="\t")
    if not reader.fieldnames or len(set(reader.fieldnames)) != len(reader.fieldnames):
        raise InvalidData(path.name + " must have a nonduplicated TSV header")
    rows = []
    for number, row in enumerate(reader, 2):
        if None in row or any(value is None for value in row.values()):
            raise InvalidData("%s:%s: column count differs from header" % (path.name, number))
        if any(value.strip() for value in row.values()):
            rows.append(row)
    return rows


def read_bank(path):
    # UTF-8 text and universal newlines, but no evaluation of any JavaScript.
    text = path.read_text(encoding="utf-8-sig")
    match = re.search(r"\bwindow\s*\.\s*questionBank\s*=\s*", text)
    if not match:
        raise InvalidData(path.name + ": window.questionBank assignment is missing")
    bank, end = DECODER.raw_decode(text[match.end():])
    if not isinstance(bank, list) or not all(isinstance(q, dict) for q in bank):
        raise InvalidData(path.name + ": questionBank must be an array of objects")
    return bank, text[:match.end()], text[match.end() + end:]


def normalized_solution(text):
    if not isinstance(text, str):
        raise InvalidData("solution must be text")
    # Only the stated position-token spellings are normalized, not mathematics.
    text = re.sub("[" + CIRCLED + "]", "#", text)
    return re.sub(r"(?<![0-9])[1-5](?=번)", "#", text)


def position_reference_errors(before, after, old_choices, new_choices):
    """Check changed position tokens by retained choice identity, without guessing prose."""
    token = re.compile("[" + CIRCLED + r"]|(?<![0-9])[1-5](?=번)")
    old_tokens, new_tokens = token.findall(before), token.findall(after)
    if len(old_tokens) != len(new_tokens):
        return ["the number of position-reference tokens changed"]
    issues = []
    for old, new in zip(old_tokens, new_tokens):
        if old == new:
            continue
        old_index = CIRCLED.index(old) if old in CIRCLED else int(old) - 1
        new_index = CIRCLED.index(new) if new in CIRCLED else int(new) - 1
        if old_index >= len(old_choices) or new_index >= len(new_choices):
            issues.append("position reference is outside the choices")
        elif old_choices[old_index] != new_choices[new_index]:
            issues.append("changed reference %s→%s does not follow the same choice string" % (old, new))
    return issues


def correct_strings(question):
    choices = question.get("choices")
    if not choices:
        return None
    if not isinstance(choices, list) or not all(isinstance(c, str) for c in choices):
        raise InvalidData("choices must be a list of strings")
    answer = question.get("answer")
    if type(answer) is int:
        indices = [answer - 1]
    elif isinstance(answer, str):
        tokens = re.findall("[" + CIRCLED + "]", answer)
        remainder = re.sub("[" + CIRCLED + "]", "", answer)
        if tokens and re.fullmatch(r"[\s,;/·ㆍ번]*", remainder):
            indices = [CIRCLED.index(t) for t in tokens]
        elif re.fullmatch(r"\s*[1-5](?:[\s,;/]+[1-5])*\s*", answer):
            indices = [int(t) - 1 for t in re.findall(r"[1-5]", answer)]
        else:
            raise InvalidData("unsupported objective answer notation: " + repr(answer))
    else:
        raise InvalidData("objective answer is not a position token")
    if len(indices) != len(set(indices)) or any(i < 0 or i >= len(choices) for i in indices):
        raise InvalidData("duplicate or out-of-range answer position")
    return [choices[i] for i in indices]


def immutable_key(key):
    return key in IMMUTABLE_FIELDS or "uid" in key.lower()


def is_closed(row):
    status = str(row.get("status") or row.get("applicationStatus") or "").strip().upper()
    return status in {"RESOLVED", "CLOSED", "APPLIED", "COMPLETE", "COMPLETED", "VERIFIED_CLOSED", "NOT_NEEDED"}


class Verifier:
    def __init__(self, intake, handoff):
        self.intake = intake
        self.handoff = handoff
        self.errors = []
        self.warnings = []
        self.open = collections.defaultdict(dict)
        self.exams = {}
        self.order = []
        self.question_ids = {}
        self.patch_rows = {"choice": [], "meta": []}
        self.approvals = []
        self.used_approvals = []
        self.exam_results = []
        self.batch_results = []
        self.file_hashes = {}
        self.registry_issues = []

    def fail(self, code, message, **context):
        self.errors.append({"code": code, "message": str(message), **context})

    def need(self, condition, code, message, **context):
        if not condition:
            self.fail(code, message, **context)
        return bool(condition)

    def guard(self, code, function, **context):
        try:
            return function()
        except (OSError, ValueError, TypeError, KeyError, IndexError, AttributeError, OverflowError) as exc:
            self.fail(code, exc, **context)
            return None

    def tracked_json(self, relative):
        path = safe_path(self.handoff, relative)
        self.file_hashes[str(relative)] = sha256_bytes(path.read_bytes())
        return read_json(path)

    def add_open(self, category, key, details):
        entry = self.open[category].setdefault(str(key), {"key": str(key), "evidence": []})
        if details not in entry["evidence"]:
            entry["evidence"].append(details)

    def identity_row(self, row, batch, require_qid):
        rank = integer(row.get("rank"), "rank")
        exam = self.exams.get(rank)
        if not exam:
            raise InvalidData("evidence refers to an unknown rank " + str(rank))
        if batch and exam["batch"] != batch:
            raise InvalidData("evidence rank is in the wrong batch")
        blob = row.get("baseGitBlob") or row.get("base_git_blob") or row.get("baseGitSHA1")
        if blob is not None and blob != exam["gitBlob"]:
            raise InvalidData("evidence baseGitBlob differs from the original manifest")
        if require_qid:
            qid = qid_text(row.get("qid"))
            if qid not in self.question_ids.get(rank, set()):
                raise InvalidData("evidence refers to an unknown qid")
            return rank, qid
        return rank, None

    def load_manifest(self):
        original = read_json(safe_path(self.intake, "manifest.json"))
        manifest = self.tracked_json("manifest.json")
        self.need(same(original, manifest), "MANIFEST_COPY", "handoff manifest differs from the original manifest")
        entries = manifest.get("exams")
        if not isinstance(entries, list):
            raise InvalidData("manifest.exams must be an array")
        self.need(len(entries) == EXPECTED_SETS, "SET_COUNT", "manifest must contain 66 sets", actual=len(entries))
        for exam in entries:
            rank = integer(exam.get("rank"), "manifest rank")
            self.need(type(exam.get("rank")) is int, "RANK_TYPE", "manifest rank must be an integer", rank=rank)
            if rank in self.exams:
                self.fail("DUPLICATE_RANK", "manifest rank is duplicated", rank=rank)
                continue
            batch = exam.get("batch")
            self.need(batch in EXPECTED_BATCHES, "BATCH_ID", "unexpected batch", rank=rank, batch=batch)
            self.need(exam.get("input") == "inputs/%s/r%s.js" % (batch, rank), "SOURCE_PATH", "unexpected original input path", rank=rank)
            self.need(bool(re.fullmatch(r"[0-9a-f]{40}", str(exam.get("gitBlob", "")))), "BLOB_FORMAT", "invalid Git blob SHA-1", rank=rank)
            self.need(bool(re.fullmatch(r"[0-9a-f]{64}", str(exam.get("sha256", "")))), "SHA256_FORMAT", "invalid source SHA-256", rank=rank)
            receipt = exam.get("receipt", {})
            self.need(receipt.get("candidateBlob") == exam.get("gitBlob") and receipt.get("mathReviewStatus") == "EXACT_BLOB_MATH_REVIEW", "MATH_RECEIPT_IDENTITY", "inherited mathematical review is not attached to this exact source blob", rank=rank)
            self.exams[rank] = exam
        index = read_tsv(safe_path(self.handoff, "INDEX.tsv"))
        original_index = read_tsv(safe_path(self.intake, "INDEX.tsv"))
        self.need(same(index, original_index), "INDEX_COPY", "handoff INDEX differs from the original INDEX")
        self.order = [integer(row.get("rank"), "INDEX rank") for row in index]
        self.need(len(self.order) == len(set(self.order)) and set(self.order) == set(self.exams), "INDEX_RANKS", "INDEX ranks must match the manifest once each")
        observed_batches = list(dict.fromkeys(row.get("batch") for row in index))
        self.need(observed_batches == EXPECTED_BATCHES, "BATCH_ORDER", "INDEX batch order must be B079–B084, B091–B095")
        for row in index:
            rank = integer(row["rank"], "INDEX rank")
            e = self.exams[rank]
            for key, value in [("batch", e["batch"]), ("source_input", e["input"]), ("source_git_blob", e["gitBlob"])]:
                self.need(row.get(key) == value, "INDEX_IDENTITY", "INDEX identity field differs from manifest", rank=rank, field=key)
            self.need(integer(row["questions"], "INDEX questions") == e["questions"], "INDEX_QUESTION_COUNT", "INDEX question count differs from manifest", rank=rank)
        for batch in EXPECTED_BATCHES:
            self.need(sum(e["batch"] == batch for e in entries) == 6, "BATCH_SET_COUNT", "each batch must contain six sets", batch=batch)
        self.need(sum(integer(e["questions"], "questions") for e in entries) == EXPECTED_QUESTIONS, "QUESTION_COUNT", "manifest must contain 1516 questions")

    def load_approvals(self):
        paths = ["solution-change-review.json"] + ["batches/%s/solution-change-review.json" % b for b in EXPECTED_BATCHES]
        seen = set()
        for relative in paths:
            path = safe_path(self.handoff, relative)
            if not path.exists():
                continue
            value = read_json(path)
            rows = value if isinstance(value, list) else value.get("reviews", [])
            if not isinstance(rows, list):
                raise InvalidData(relative + ": approvals must be an array")
            for row in rows:
                if not isinstance(row, dict):
                    raise InvalidData(relative + ": approval is not an object")
                signature = canonical(row)
                if signature not in seen:
                    self.approvals.append((relative, row))
                    seen.add(signature)

    def load_patches(self, batch):
        result = []
        for kind in ("choice", "meta"):
            relative = "batches/%s/%s-patches.jsonl" % (batch, kind)
            path = safe_path(self.handoff, relative)
            rows = read_jsonl(path)
            self.file_hashes[relative] = sha256_bytes(path.read_bytes())
            seen = set()
            for number, row in enumerate(rows, 1):
                rank = integer(row.get("rank"), "patch rank")
                qid = qid_text(row.get("qid"))
                context = {"batch": batch, "rank": rank, "qid": qid, "patchKind": kind, "row": number}
                self.need(type(row.get("rank")) is int, "PATCH_RANK_TYPE", "patch rank must be an integer", **context)
                self.need((rank, qid) not in seen, "DUPLICATE_PATCH", "duplicate rank/qid within a patch kind", **context)
                seen.add((rank, qid))
                exam = self.exams.get(rank)
                if not exam:
                    self.fail("PATCH_RANK", "patch rank is absent from manifest", **context)
                    continue
                self.need(exam["batch"] == batch, "PATCH_BATCH", "patch belongs to another batch", **context)
                self.need(row.get("baseGitBlob") == exam["gitBlob"], "PATCH_BASE_BLOB", "patch baseGitBlob differs from source", **context)
                before, after = row.get("before"), row.get("after")
                if not isinstance(before, dict) or not isinstance(after, dict):
                    self.fail("PATCH_FIELDS", "before and after must be objects", **context)
                    continue
                self.need(bool(after) and set(before) == set(after), "PATCH_FIELD_PAIRING", "before/after fields must be nonempty and identical", **context)
                if kind == "choice":
                    self.need(set(after) <= CHOICE_FIELDS, "CHOICE_FIELD_SCOPE", "choice patch changes a forbidden field", **context)
                    self.need(bool(row.get("changedDistractorReason")) and "correctValue" in row, "CHOICE_EVIDENCE", "choice patch lacks correction evidence", **context)
                else:
                    forbidden = [key for key in after if key in CHOICE_FIELDS or immutable_key(key)]
                    self.need(not forbidden, "META_FIELD_SCOPE", "metadata patch changes protected content, identity or score fields", fields=forbidden, **context)
                    self.need(all(row.get(key) for key in ("activeKeySource", "rationale", "reviewer")), "META_EVIDENCE", "metadata patch lacks registry/rationale/reviewer evidence", **context)
                result.append((kind, row))
            self.patch_rows[kind].extend(rows)
        return result

    def solution_approved(self, row):
        matches = []
        for relative, approval in self.approvals:
            if (approval.get("userAuthorized") is True and approval.get("status") == "PASS"
                    and approval.get("rank") == row["rank"] and str(approval.get("qid")) == str(row["qid"])
                    and approval.get("baseGitBlob") == row["baseGitBlob"]
                    and approval.get("beforeSHA256") == canonical_sha256(row["before"])
                    and approval.get("afterSHA256") == canonical_sha256(row["after"])):
                matches.append((relative, approval))
        if len(matches) == 1:
            relative, approval = matches[0]
            self.used_approvals.append({"rank": row["rank"], "qid": row["qid"], "record": relative, "afterSHA256": approval["afterSHA256"]})
            return True
        return False

    def verify_exam(self, exam, patches):
        rank, batch = exam["rank"], exam["batch"]
        initial_errors = len(self.errors)
        source_path = safe_path(self.intake, exam["input"])
        source_bytes = source_path.read_bytes()
        blob, digest = git_blob_sha1(source_bytes), sha256_bytes(source_bytes)
        self.need(blob == exam["gitBlob"], "SOURCE_GIT_BLOB", "original JS Git blob SHA-1 mismatch", rank=rank)
        self.need(digest == exam["sha256"], "SOURCE_SHA256", "original JS SHA-256 mismatch", rank=rank)
        original, prefix, suffix = read_bank(source_path)
        self.need(len(original) == exam["questions"], "SOURCE_BANK_COUNT", "source question count mismatch", rank=rank)
        ids = [qid_text(q.get("id")) for q in original]
        self.need(len(ids) == len(set(ids)), "DUPLICATE_SOURCE_QID", "source qids are not unique", rank=rank)
        self.question_ids[rank] = set(ids)
        source_map = dict(zip(ids, original))
        applied = copy.deepcopy(original)
        applied_map = dict(zip(ids, applied))
        seen_fields = set()
        for kind, row in patches:
            qid = qid_text(row["qid"])
            if qid not in source_map:
                self.fail("PATCH_QID", "patch qid is absent from its source", rank=rank, qid=qid)
                continue
            before, after = row["before"], row["after"]
            old = source_map[qid]
            for field, value in before.items():
                self.need((qid, field) not in seen_fields, "PATCH_FIELD_OVERLAP", "choice/meta patch fields overlap", rank=rank, qid=qid, field=field)
                seen_fields.add((qid, field))
                # The handoff format uses null for a field absent in the source.
                self.need(same(old.get(field), value), "PATCH_BEFORE", "before value differs from exact source", rank=rank, qid=qid, field=field)
            if "solution" in after:
                if normalized_solution(old.get("solution")) != normalized_solution(after["solution"]):
                    self.need(self.solution_approved(row), "SOLUTION_SCOPE", "non-position solution change lacks one explicitly authorized exact-hash review", rank=rank, qid=qid)
                else:
                    ref_errors = position_reference_errors(old["solution"], after["solution"], old.get("choices", []), after.get("choices", old.get("choices", [])))
                    self.need(not ref_errors, "SOLUTION_REFERENCE_MAPPING", "position replacements do not follow retained choice identities", rank=rank, qid=qid, details=ref_errors)
            if kind == "choice":
                self.need(bool(old.get("choices")), "CHOICE_ON_NONOBJECTIVE", "choice patch targets a question without choices", rank=rank, qid=qid)
                selected = correct_strings(old)
                recorded = row.get("correctValue")
                self.need(recorded == selected[0] if selected and len(selected) == 1 else same(recorded, selected), "CORRECT_VALUE_EVIDENCE", "recorded correctValue differs from the source choice string", rank=rank, qid=qid)
            applied_map[qid].update(after)
        candidate_relative = "candidates/%s/r%s.js" % (batch, rank)
        candidate_path = safe_path(self.handoff, candidate_relative)
        actual, candidate_prefix, candidate_suffix = read_bank(candidate_path)
        self.file_hashes[candidate_relative] = sha256_bytes(candidate_path.read_bytes())
        self.need(prefix == candidate_prefix and suffix == candidate_suffix, "JS_WRAPPER_CHANGED", "text outside questionBank changed (after universal newline decoding)", rank=rank)
        self.need(same(applied, actual), "CANDIDATE_PATCH_MISMATCH", "candidate JSON does not equal independently applied patches", rank=rank)
        self.need(len(actual) == len(original), "CANDIDATE_COUNT", "candidate question count changed", rank=rank)
        for index, (old, q) in enumerate(zip(original, actual)):
            qid = qid_text(old["id"])
            context = {"rank": rank, "qid": qid, "index": index}
            for key in set(old) | set(q):
                if immutable_key(key):
                    old_value, new_value = old.get(key, MISSING), q.get(key, MISSING)
                    equal = old_value is new_value if old_value is MISSING or new_value is MISSING else same(old_value, new_value)
                    self.need(equal, "PROTECTED_FIELD_CHANGED", "question order, stem, score or UID field changed", field=key, **context)
            self.need(type(q.get("difficultyBucket")) is int and 1 <= q["difficultyBucket"] <= 5, "DIFFICULTY", "difficultyBucket must be an integer from 1 to 5", **context)
            if old.get("choices"):
                self.need(isinstance(q.get("choices"), list) and len(q["choices"]) == len(old["choices"]), "CHOICE_COUNT", "choice count changed", **context)
                self.need(q.get("questionType") == "객관식", "OBJECTIVE_QUESTION_TYPE", "a choice question must have questionType=객관식", **context)
                if q.get("type") is not None:
                    self.need(q["type"] == "객관식", "LEGACY_TYPE_CONFLICT", "legacy type contradicts the choice question", **context)
                old_correct, new_correct = correct_strings(old), correct_strings(q)
                self.need(collections.Counter(old_correct) == collections.Counter(new_correct), "CORRECT_CHOICE_CHANGED", "correct answer choice strings changed", **context)
                self.need(len(q["choices"]) == len(set(q["choices"])), "DUPLICATE_CHOICE_TEXT", "candidate has duplicate literal choice strings", **context)
            else:
                self.need(same(old.get("choices"), q.get("choices")) and same(old.get("answer"), q.get("answer")), "NONOBJECTIVE_ANSWER_CHANGED", "a nonobjective answer or choice field changed", **context)
        self.exam_results.append({"rank": rank, "batch": batch, "baseGitBlob": blob, "sourceSHA256": digest, "candidateSHA256": self.file_hashes[candidate_relative], "questions": len(actual), "objective": sum(bool(q.get("choices")) for q in actual), "patchRows": len(patches), "integrity": "PASS" if len(self.errors) == initial_errors else "FAIL"})
        return actual

    def load_registries(self):
        tax_path = safe_path(self.intake, "reference/archive/data/meta-foundation/compiled/taxonomy_registry.json")
        binding_path = safe_path(self.intake, "reference/archive/data/meta-foundation/compiled/curriculum_bindings.json")
        tax, binding_data = read_json(tax_path), read_json(binding_path)
        self.registry_hashes = {"taxonomySHA256": sha256_bytes(tax_path.read_bytes()), "bindingsSHA256": sha256_bytes(binding_path.read_bytes())}
        self.problem_types = {r["problemTypeKey"]: r for r in tax["problemTypes"]}
        self.templates = {r["templateKey"]: r for r in tax["templates"]}
        self.active_bindings = {(str(r.get("curriculum")), r.get("standardCourse"), r.get("standardUnitKey"), r.get("subUnitKey"), r.get("problemTypeKey")) for r in binding_data["bindings"] if r.get("status") == "ACTIVE"}

    def check_metadata_operations(self, rank, bank):
        for q in bank:
            codes = []
            pt = self.problem_types.get(q.get("problemTypeKey"))
            tpl = self.templates.get(q.get("templateKey"))
            if not pt or pt.get("status") != "ACTIVE":
                codes.append("ACTIVE_PT_UNRESOLVED")
            if not tpl or tpl.get("status") != "ACTIVE":
                codes.append("ACTIVE_TPL_UNRESOLVED")
            if tpl and tpl.get("parentProblemTypeKey") != q.get("problemTypeKey"):
                codes.append("PT_TPL_PARENT_MISMATCH")
            key = (str(q.get("curriculumKey") or q.get("curriculum")), q.get("standardCourse"), q.get("standardUnitKey"), q.get("subUnitKey"), q.get("problemTypeKey"))
            if key not in self.active_bindings:
                codes.append("EXACT_ACTIVE_BINDING_UNRESOLVED")
            if not q.get("rpmPrimaryRecordId"):
                codes.append("RPM_UNRESOLVED")
            if codes:
                row = {"rank": rank, "qid": q["id"], "issues": codes, "source": "independent registry availability check"}
                self.registry_issues.append(row)
                self.add_open("metadata", "%s:%s" % (rank, q["id"]), row)

    def collect_tsv(self, batch, name, category, require_qid=True, required=True):
        relative = "batches/%s/%s" % (batch, name)
        path = safe_path(self.handoff, relative)
        if not path.exists() and not required:
            return []
        rows = read_tsv(path)
        for row in rows:
            rank, qid = self.identity_row(row, batch, require_qid)
            if category == "identity":
                decision = str(row.get("decision", "")).split(";", 1)[0].strip()
                if not decision:
                    self.fail("IDENTITY_DECISION", "identity evidence has no decision", rank=rank)
                if not (decision.startswith("IDENTITY_PROVEN") or decision.startswith("INHERITED_IDENTITY_PROVEN")):
                    self.add_open(category, rank, {"file": relative, **row})
            elif not is_closed(row):
                key = "%s:%s" % (rank, qid)
                if category == "figures":
                    phase = row.get("P_or_S") or row.get("phase") or ""
                    self.need(phase in ("P", "S"), "FIGURE_PHASE", "required figure must identify P or S", rank=rank, qid=qid)
                    key += ":" + phase
                self.add_open(category, key, {"file": relative, **row})
        return rows

    def collect_operations(self, batch):
        collected = {}
        for name, category, qid, required in [
            ("meta-key-needs.tsv", "metadata", True, False),
            ("source-findings.tsv", "source", True, True),
            ("figure-needs.tsv", "figures", True, True),
            ("target-evidence.tsv", "identity", False, True),
        ]:
            rows = self.collect_tsv(batch, name, category, qid, required)
            collected[name] = rows
        identity_ranks = [integer(row["rank"], "identity rank") for row in collected["target-evidence.tsv"]]
        self.need(len(identity_ranks) == len(set(identity_ranks)), "DUPLICATE_IDENTITY_ROW", "target-evidence has duplicate ranks", batch=batch)
        for rank, exam in self.exams.items():
            if exam["batch"] == batch and exam.get("target", {}).get("status") == "CHECK_TARGET_IDENTITY":
                self.need(rank in identity_ranks, "MISSING_IDENTITY_ASSESSMENT", "CHECK_TARGET_IDENTITY set lacks target evidence", rank=rank)
        assembly = self.tracked_json("batches/%s/assembly-check.json" % batch)
        self.need(assembly.get("batch") == batch and assembly.get("sets") == 6, "ASSEMBLY_SCOPE", "assembly-check batch/set scope is inconsistent", batch=batch)
        holds = assembly.get("choiceHolds")
        if not isinstance(holds, list):
            raise InvalidData("assembly-check.choiceHolds must be an explicit array, including when empty")
        for hold in holds:
            rank, qid = self.identity_row(hold, batch, True)
            if not is_closed(hold):
                self.add_open("choices", "%s:%s" % (rank, qid), {"file": "batches/%s/assembly-check.json" % batch, **hold})
        collected["choice-holds.tsv"] = holds
        self.batch_results.append({"batch": batch, "choiceHolds": len(holds), "sourceFindingRows": len(collected["source-findings.tsv"]), "figureNeedRows": len(collected["figure-needs.tsv"]), "metaKeyNeedRows": len(collected["meta-key-needs.tsv"]), "identityEvidenceRows": len(identity_ranks)})
        return collected

    def verify_aggregates(self, collected):
        for kind, rows in self.patch_rows.items():
            path = safe_path(self.handoff, kind + "-patches.jsonl")
            if path.exists():
                aggregate = read_jsonl(path)
                self.need(collections.Counter(map(canonical, aggregate)) == collections.Counter(map(canonical, rows)), "PATCH_AGGREGATE", "root aggregate differs from the batch patch files", patchKind=kind)
        for name in ("meta-key-needs.tsv", "source-findings.tsv", "figure-needs.tsv", "target-evidence.tsv", "choice-holds.tsv"):
            path = safe_path(self.handoff, name)
            if not path.exists():
                continue
            actual = read_tsv(path)
            expected = [row for by_name in collected for row in by_name.get(name, [])]
            def identity(row):
                rank = integer(row.get("rank"), "aggregate rank")
                qid = str(row.get("qid", ""))
                phase = row.get("P_or_S", row.get("phase", "")) if name == "figure-needs.tsv" else ""
                return rank, qid, phase
            self.need(collections.Counter(map(identity, actual)) == collections.Counter(map(identity, expected)), "OPERATION_AGGREGATE", "root operation aggregate rank/qid coverage differs from batch evidence", file=name)

    def verify_batch_status(self):
        rows = read_tsv(safe_path(self.handoff, "batch-status.tsv"))
        self.need([r.get("batch") for r in rows] == EXPECTED_BATCHES, "BATCH_STATUS_ORDER", "batch-status must contain each batch once in INDEX order")
        for index, row in enumerate(rows):
            batch = row.get("batch")
            assigned = integer(row.get("assigned"), "assigned")
            done = integer(row.get("done"), "done")
            remaining = integer(row.get("remaining"), "remaining")
            self.need(assigned == 6 and 0 <= done <= assigned and done + remaining == assigned, "BATCH_STATUS_COUNTS", "batch-status assigned/done/remaining is inconsistent", batch=batch)
            if remaining:
                self.add_open("batchWork", batch, row)
            next_batch = row.get("next_batch", row.get("nextBatch", ""))
            if index + 1 < len(EXPECTED_BATCHES):
                self.need(next_batch == EXPECTED_BATCHES[index + 1], "BATCH_STATUS_NEXT", "next batch does not follow INDEX", batch=batch)
            else:
                self.need(str(next_batch).upper() in {"", "-", "NONE", "END", "DONE", "COMPLETE", "COMPLETED", "NOT_APPLICABLE"}, "BATCH_STATUS_END", "final batch must record that no next batch remains", batch=batch)
            self.need(bool(row.get("status")) and bool(row.get("proof")), "BATCH_STATUS_EVIDENCE", "batch-status must state status and actual checks/NOT_RUN evidence", batch=batch)

    def run(self):
        self.guard("MANIFEST_READ", self.load_manifest)
        if not self.exams or not self.order:
            return self.report()
        self.guard("APPROVAL_READ", self.load_approvals)
        registry_ready = self.guard("REGISTRY_READ", self.load_registries) is not None or hasattr(self, "active_bindings")
        collected = []
        expected_candidates = {"candidates/%s/r%s.js" % (e["batch"], e["rank"]) for e in self.exams.values()}
        actual_candidates = {p.relative_to(self.handoff).as_posix() for p in (self.handoff / "candidates").glob("**/*.js")}
        self.need(actual_candidates == expected_candidates, "CANDIDATE_INVENTORY", "candidate JS inventory differs from the 66 manifest files", missing=sorted(expected_candidates - actual_candidates), extra=sorted(actual_candidates - expected_candidates))
        for batch in EXPECTED_BATCHES:
            patches = self.guard("PATCH_READ", lambda b=batch: self.load_patches(b), batch=batch)
            if patches is None:
                continue
            for rank in self.order:
                if rank not in self.exams or self.exams[rank]["batch"] != batch:
                    continue
                bank = self.guard("EXAM_READ_OR_VERIFY", lambda r=rank: self.verify_exam(self.exams[r], [(k, p) for k, p in patches if p["rank"] == r]), rank=rank)
                if bank is not None and registry_ready:
                    self.guard("METADATA_OPERATION_CHECK", lambda r=rank, q=bank: self.check_metadata_operations(r, q), rank=rank)
            value = self.guard("OPERATION_EVIDENCE_READ", lambda b=batch: self.collect_operations(b), batch=batch)
            if value is not None:
                collected.append(value)
        self.guard("AGGREGATE_READ", lambda: self.verify_aggregates(collected))
        self.guard("BATCH_STATUS_READ", self.verify_batch_status)
        self.need(len(self.exam_results) == EXPECTED_SETS, "VERIFIED_SET_COUNT", "not all 66 sets could be verified", verified=len(self.exam_results))
        return self.report()

    def report(self):
        categories = {}
        for category in ("metadata", "choices", "source", "figures", "identity", "batchWork"):
            entries = list(self.open[category].values())
            categories[category] = {"openItems": len(entries), "items": entries}
        open_count = sum(value["openItems"] for value in categories.values())
        integrity = "PASS" if not self.errors else "FAIL"
        return {
            "verifier": {"name": "verify_handoff.py", "version": VERSION, "readOnly": True, "javascriptExecuted": False, "networkAccessed": False},
            "verifiedAtUTC": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "intake": str(self.intake), "handoff": str(self.handoff),
            "integrity": integrity,
            "readyForOperations": integrity == "PASS" and open_count == 0,
            "operations": {"status": "OPEN" if open_count else "NO_RECORDED_OPEN_ITEMS", "openItemsByCategorySum": open_count, "countingNote": "metadata/choices/source are distinct rank:qid items; figures are rank:qid:P/S; identity is rank; categories may overlap on one question", "categories": categories},
            "summary": {"expectedSets": EXPECTED_SETS, "verifiedSets": len(self.exam_results), "questions": sum(e["questions"] for e in self.exam_results), "objectiveQuestions": sum(e["objective"] for e in self.exam_results), "choicePatchRows": len(self.patch_rows["choice"]), "metaPatchRows": len(self.patch_rows["meta"]), "integrityErrors": len(self.errors), "authorizedSolutionExceptionsUsed": len(self.used_approvals)},
            "errors": self.errors, "warnings": self.warnings,
            "authorizedSolutionExceptions": self.used_approvals,
            "registrySourceHashes": getattr(self, "registry_hashes", {}),
            "exams": self.exam_results, "batches": self.batch_results,
            "handoffFileSHA256": self.file_hashes,
            "notRun": ["new mathematical proof of every unchanged question (exact-blob source review inherited)", "official JavaScript numeric-order/distribution judge (use supplied judgment evidence)", "independent visual/render verification", "live remote target identity lookup", "source changes, registry writes, Git commits, main merge"],
        }


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--intake", type=Path, required=True, help="root of the unpacked original ZIP (contains manifest.json and inputs/)")
    parser.add_argument("--handoff", type=Path, default=Path(__file__).resolve().parents[1], help="handoff root; defaults to the parent of tools/")
    parser.add_argument("--report-json", type=Path, help="also create this NEW JSON report file; never overwrite an existing file")
    parser.add_argument("--require-ready", action="store_true", help="exit 2 when integrity passes but operational items remain")
    args = parser.parse_args(argv)
    intake, handoff = args.intake.resolve(), args.handoff.resolve()
    verifier = Verifier(intake, handoff)
    if not intake.is_dir() or not handoff.is_dir():
        verifier.fail("INPUT_DIRECTORY", "--intake and --handoff must be existing directories")
        report = verifier.report()
    else:
        report = verifier.run()
    if args.report_json is not None:
        target = args.report_json.resolve()
        try:
            if within(target, intake):
                raise InvalidData("a report may not be written anywhere inside the original intake tree")
            if within(target, handoff) and target.relative_to(handoff).parts[0] in {"batches", "candidates", "references", "reference", "inputs", "tools"}:
                raise InvalidData("a report may not be written inside a handoff evidence/code/candidate directory")
            text = json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False) + "\n"
            with target.open("x", encoding="utf-8", newline="\n") as stream:
                stream.write(text)
        except (OSError, ValueError, IndexError) as exc:
            report["errors"].append({"code": "REPORT_OUTPUT", "message": str(exc)})
            report["integrity"] = "FAIL"
            report["readyForOperations"] = False
            report["summary"]["integrityErrors"] = len(report["errors"])
    print(json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False))
    if report["integrity"] != "PASS":
        return 1
    return 2 if args.require_ready and not report["readyForOperations"] else 0


if __name__ == "__main__":
    sys.exit(main())
