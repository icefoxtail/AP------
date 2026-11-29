# 고등 유사 드라이브 원고 반입 — 실행 카드 (2026-11-29, hs-intake)

너는 `hs-wN`(N = 묶음 번호 1~8)이다. 묶음 `D:/AP-par/hs/batch-N.txt`의 시험지를 위에서부터(최신 연도 먼저) 하나씩 끝까지 반입한다.
한 줄 = `<시험지 키>\t<드라이브 원고 경로(참고)>\t<원본 기출 JS 경로>`. 원고 하나를 한 번만 읽고 JS(발문·보기·정답·해설)와 메타를 함께 만든다. 그림은 넣지 않는다.
견본(이 카드대로 끝까지 한 것): PR #3642 `19_강남여고_1학기_기말_고1_유사`. 막히면 그 작업 폴더 `D:/AP-par/out/hs-intake/work/19_강남여고_1학기_기말_고1_유사/`와 `D:/AP-par/out/hs-intake/patch/p19.mjs`(내용 패치)·`f19.mjs`(판정)를 본다.

## 0. 먼저 알 것

- 작업장 규칙: `D:/AP-par/README.md`. 본 체크아웃 `C:/Users/USER/Desktop/AP------`는 건드리지 않는다. `D:/AP-par/data-wt`에서는 git checkout/commit/add/reset 금지, 내 파일만 쓴다.
- 도구는 `D:/AP-par/hs-intake-wt`(최신 main + `--figure-later`, PR #3610)에서 **읽기 전용으로 실행만** 한다: `T=D:/AP-par/hs-intake-wt/archive/tools/similar-import`, `C=D:/AP-par/hs-intake-wt/archive/tools/similar-md-to-js.mjs`. 보조 도구는 `D:/AP-par/hs/tools/`.
- 내 출력은 `O=D:/AP-par/out/hs-wN/` 아래에만(원고 md, 작업 폴더, 패치). 시험지 작업 폴더 `W=$O/work/<키>`.
- 규칙 정본(필요한 절만): 보기·정답 번호 `docs/agents/similar-choices.md`, 판정 칸 `archive/tools/similar-import/JUDGMENT_GUIDE.md` 1절 표, 메타 `docs/agents/metadata.md`. 난이도는 정수 1~5만(`level` 하/중/상 쓰지 않음). 근거 없는 값 금지.
- 전체 테스트·R2 복사·등록기·Pages 워크플로 금지. force push·rebase·amend 금지.
- 기준은 "학생이 풀고 해설을 이해할 수 있는가". 수치 완벽주의 금지, 그러나 정답·계산 오류는 반드시 잡는다.

## 1. 선점과 원고 받기

1. 선점: `bash D:/AP-par/tools/claim.sh hs-wN archive/exams/similar/high/<h1|h2>/<1mid|1final|2mid|2final>/<키>.js` → `TAKEN_BY`면 그 시험지는 건너뛴다(다음 줄). 폴더는 원본 기출 경로(3열)와 같은 학년·시험 폴더.
   - 반입 직전 한 번 더: `git -C D:/AP-par/data-wt fetch -q origin main && git -C D:/AP-par/data-wt ls-tree -r --name-only origin/main archive/exams/similar/high | grep "<키 앞 5칸(연도_학교_학기_시험_학년)>"` 로 main에 같은 시험지 유사가 새로 생겼는지 본다. 같은 이름이 있으면 덮어쓰지 말고 `_유사2`(있으면 `_유사3`)로 이름을 바꿔 넣는다(아래 2-주의).
2. 드라이브: `ToolSearch`로 `select:mcp__264c8c47-d0a5-40b9-9907-f1da31c1182c__search_files,mcp__264c8c47-d0a5-40b9-9907-f1da31c1182c__download_file_content`를 불러 둔다.
   - `search_files` query: `title contains '<키>_일체형'` (excludeContentSnippets: true) → 제목이 정확히 `<키>_일체형.md`인 파일의 `id`. (비슷한 이름이 여럿 나오니 제목을 맞춰 본다.)
   - `download_file_content` fileId, **exportMimeType `text/markdown`** → 결과는 도구가 파일로 저장한다(`...tool-results/...blob-....md`, 내용은 대화에 안 들어온다). `read_file_content`는 쓰지 않는다(코드 블록이 사라져 변환 실패).
   - `mkdir -p $O/md && cp "<저장된 경로>" "$O/md/<키>_일체형.md"`

## 2. 변환과 내용 손질 (build-candidates 전에 끝낸다)

```bash
cd D:/AP-par/hs-intake-wt
node $C "$O/md/<키>_일체형.md" --out-dir $W/stage          # Validation: PASS 여야 한다
S=$W/stage/<키>.js
node D:/AP-par/hs/tools/dump-stage.mjs $S                  # 발문·보기·정답·해설을 한 번에 읽는다(이 출력 한 번이 원고 읽기)
node $T/choice-order-check.mjs judge $S                    # 수 보기 순서·정답 분포
node $T/choice-order-check.mjs target $S                   # 분포 결함이면 목표 정답 번호 열과 바꿀 문항
```

- 변환 실패(`MD_PARSE_ERROR`, `SCORE_MISSING` 등): 원천 드라이브 파일·저장소 도구는 고치지 않는다. `$O/md/` 사본에서 **형식만** 고치고 `$W/SOURCE_FIXES.md`에 한 줄씩 적는다. 배점이 빠졌으면(`- 배점: null`, `SCORE_MISSING`) 원본 기출 JS(3열)의 같은 번호 `score`를 넣는다(예: `- 배점: 3`, 총점이 원본과 맞는지 확인). **원본에도 `score`가 없으면 배점을 지어내지 않는다** → 그 시험지는 건너뛰고 `D:/AP-par/out/hs-noscore.tsv`에 `<키>\t<원본 경로>`를 적는다(메인이 처리 방법을 정한다. 예: 24_제일고_1학기_중간_고1_유사). 수학 내용을 바꿔야 통과하면 그 시험지는 건너뛰고 `D:/AP-par/out/source-errors.tsv`에 적는다.
- `sourceArchiveFile`이 원본 실제 이름과 다르면(예: 원본이 `..._기출c.js`, `..._공통수학2.js`, `..._대수.js`) md 머리 JSON의 `sourceArchiveFile`을 3열 경로(`archive/` 뺀 `original/...`)로 고친다(형식 고침, SOURCE_FIXES에 기록). 그래야 원본 같은 번호 PT/TPL이 후보에 뜬다.
- 내용 손질은 패치 파일 하나로 한다: `$O/patch/<키>.mjs`가 `{ qid: { choices, answer, solution, content } }`를 JSON으로 쓰게 하고(견본 `p19.mjs` 형식: `String.raw`로 LaTeX, 줄은 `\n`), `node D:/AP-par/hs/tools/patch-items.mjs $S <patch.json>`. 한 번에 다 넣고 다시 `judge`.
  1. **문항마다 직접 풀어 정답을 확인한다.** 틀린 문항(답 없음·조건 모순·해설 계산 오류)은 최소 수정으로 성립하게 고치고 PR 본문에 적는다. 정답이 여러 개여도 answer에 복수 표기가 맞으면 오류가 아니다.
  2. **수 보기 크기순**(`CHOICE_ORDER`): 정답 값·정답 번호는 그대로, 오답 값만 새로 지어 전체가 오름(또는 내림)차순이 되게 한다. 정답만 꼴이 튀지 않게(정답만 근호·분수·음수 금지), 불가능한 값·중복·제2 정답 금지.
  3. **정답 번호 분포**(`ANSWER_DISTRIBUTION`): `target`이 준 목표 열을 따른다. 자리가 바뀌는 문항은 정답 값을 목표 자리에 두고 보기 5개를 새로 지어 크기순. 보기를 재정렬해서 번호를 옮기지 않는다. ㄱㄴㄷ·문장 보기는 관례 순서 유지. answer와 해설의 "정답은 ⑤" 문장을 함께 고친다.
  4. **해설은 전부 판서형으로 다시 쓴다**(원고 해설은 식이 문장에 붙은 한 덩어리다): 한 줄에 한 단계(근거 + 식), 줄바꿈 `\n`, 단계 사이 빈 줄, ①②③ 단계 머리, 중간 계산 생략 금지, 공식·성질 이름, 경우 나누기는 (i)(ii)로 끝까지, 문장 속 `A=B, 즉 C=D`·`\implies` 연쇄 금지, 쉬운 문항 4줄 이상·어려운 문항 8~15줄, 마지막 줄 "따라서 정답은 ②이다."(서술형은 "따라서 구하는 값은 …이다."). 수학 내용(답·방법)은 바꾸지 않는다.
  5. **구글 내보내기로 깨진 LaTeX를 발문·보기에서 복구한다**(해설은 다시 쓰므로 자연히 고쳐진다). 자주 나오는 것: 집합·묶음 중괄호 `\{ \}`가 `{ }`로(예: `\lim\{3f(x)-2g(x)\}`), `\left\{`가 `\left{`로, cases·aligned 줄바꿈 `\\`가 `\ `로, `\;`가 `;`로, 조건 인용 `> (가) … (나) …`가 한 줄로. `dump-stage` 출력에서 `\left{`, `\right}`, ` \ ` , `;\middle` 를 눈으로 찾고 `content` 패치에 넣는다(견본 `D:/AP-par/out/hs-intake/patch/p23.mjs`의 `fixStem`·`blockquote`).
- 다 고친 뒤 `judge`가 `ok`이어야 다음으로 간다.

## 3. 판정(메타) — 원고 한 번 읽은 것으로 쓴다

```bash
node $T/build-candidates.mjs $S --out $W --md "$O/md/<키>_일체형.md" --force
node D:/AP-par/hs/tools/prefill-judgment.mjs $W      # 원고 단원·소단원·RPM·PT/TPL(없으면 원본 같은 번호)·난이도·4칸을 틀에 미리 넣는다
node D:/AP-par/hs/tools/view-items.mjs $W            # 문항별 요약: 미리 채운 값, 그 단원의 소단원·RPM·유형 후보. candidates/qNN.json(90KB)은 열지 않는다
```

- 다른 단원 유형이 필요하면 `grep -n "<개념 단어>" $W/selection/<과목>.md` 로만 찾는다(파일 통째로 읽지 않는다). 과목 코드는 `$W/candidates/_exam.json`의 `course`.
- 판정 파일 `$O/patch/<키>-fill.mjs`(견본 `f19.mjs`)에 문항마다 쓰고 `node D:/AP-par/hs/tools/fill-judgment.mjs $W $O/patch/<키>-fill.mjs`:
  - 필수: `solveSteps`(2줄 이상, 이 문항 식), `solvedAnswer`, `unitEvidence`(발문·해설에서 그대로 복사), `rpmReason`, `typeReason`, `difficultyReason`, `how`, 그리고 4칸 `slots`(given/goal/method/condition, 각 `{term, src: stem|choices|solution, quote}`, method는 `evidenceType: NAMED|IMPLIED`). goal·method는 비울 수 없다. 미리 채운 4칸은 원고 해설 기준이라 해설을 다시 썼으면 대개 method가 비어 있다 → 새 해설에서 인용한다.
  - 미리 채운 단원·RPM·PT/TPL·난이도는 **해설의 결정적 단계로 확인하고** 틀리면 고친다(원천·원본 힌트는 참고값). 맞는 키가 정말 없을 때만 `problemTypeKey: 'NONE'` + `newKeyProposal {key,label,why}`.
  - 그림: 그림 낱말이 있으면 `figureNeed: 'SELF_CONTAINED'`(글만으로 풀림) 또는 `'NEEDS_FIGURE'`(그림 값·모양을 읽어야 풀림) + `figureEvidence`(발문 그대로). 해설 그림은 기본 `NONE`.
  - 난이도 1~5: 정의·공식 바로 쓰면 1. 풀이 줄 수·배점·서술형은 올릴 이유가 아니다. 애매하면 낮게 + 경계 `B12`~`B45`.
  - 이유 문장에는 **발문·보기의 숫자·식 토큰**이 들어가야 한다(`REASON_NO_ITEM_TOKEN`, 해설에만 있는 수는 안 센다). 처음부터 발문 수를 넣어 쓴다. 남은 것만 `node D:/AP-par/hs/tools/token-fix.mjs $S $W/judgment` 로 발문 수치를 붙인다.
  - 인용은 한 글자도 바꾸지 않는다. 사전에 없는 용어(`TERM_NOT_IN_DICT`)는 다른 사전 용어로 바꾼다(`view-items` 의 용어 후보가 사전 용어다).

```bash
node $T/check-judgment.mjs $S $W/judgment --figure-later --status-file $O/STATUS.tsv   # "PASS N, FAIL 0" 이 될 때까지 fill 고치고 다시
```

- `ANSWER_MISMATCH`: 정직하게 `answerMatches:false`+`answerIssue`가 아니라, 2절로 돌아가 문항을 고친 뒤 build-candidates부터 다시(fill 파일은 그대로 재사용).

## 4. 반영·커밋·PR

```bash
D=archive/exams/similar/high/<h1|h2>/<폴더>
node $T/apply-judgment.mjs $S $W/judgment --figure-later --out-dir D:/AP-par/data-wt/$D --judge sonnet-hs-wN --status-file $O/STATUS.tsv --hold-file $O/HOLD.md
# --out-dir 를 빼면 본 체크아웃에 쓴다. 반드시 넣는다.
```

- 쓰이는 파일: `<키>.js`, `<키>.meta-q01-qNN.json`, `<키>.4slot.json`, `<키>_plans/qNN-problem.plan.json`(UNSUPPORTED/EXEMPT, 빈 그림 채우기 흐름이 쓴다). 영수증은 없다(reviewStatus review_required, 단일 모델 초안 — 정상).
- 시험지 **3개마다 PR 1개**(남은 게 1~2개면 그것만). pathlist: `$O/pathlist-<n>.txt`에 위 파일 전부(저장소 기준 상대경로, plans 파일 하나하나).
  ```bash
  cd D:/AP-par/data-wt
  (for k in <키1> <키2> <키3>; do d=<그 키의 D>; ls -1 $d | grep "^$k\." | sed "s|^|$d/|"; ls -1 $d/${k}_plans | sed "s|^|$d/${k}_plans/|"; done) > $O/pathlist-<n>.txt
  bash D:/AP-par/tools/commit-own.sh hs-wN work/hs-sim-intake-wN-<n>-20261129 $O/msg-<n>.txt $O/pathlist-<n>.txt   # → COMMIT <sha>
  gh pr create --base main --head work/hs-sim-intake-wN-<n>-20261129 --title "feat(similar): 고등 유사 드라이브 원고 반입 wN-<n> (<키 3개 짧게>)" --body-file $O/pr-<n>.md
  echo "<PR번호> <COMMIT sha 전체>" >> D:/AP-svg-factory/factory/merge/merge-queue.tsv
  bash D:/AP-par/tools/release.sh hs-wN <선점했던 경로들>   # 병합 확인 뒤
  ```
  - 커밋 메시지 끝: `Co-Authored-By: Claude Sonnet <noreply@anthropic.com>` 대신 메인이 준 attribution 줄을 쓴다(없으면 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` 형식 유지).
  - PR 본문: 시험지별 문항 수, 보기 재구성 문항(qid), 정답 번호 열(전→후), 내용 고친 문항(qid·무엇), 메타에서 원고·원본 값과 다르게 정한 칸, NEEDS_FIGURE 문항(qid), 검사(check-judgment PASS n/n, choice-order ok, 전체 테스트 NOT_RUN). 끝 줄 `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
  - `DRIFT`로 멈추면 다른 사람이 같은 파일을 main에 넣은 것이다 → 그 시험지는 빼고 다시 커밋(새 유사라면 `_유사2`로 이름 바꿔 2절부터).

## 5. 주의점

- 이름: 원고 키 그대로(`..._유사`, `..._유사2`). main에 같은 이름이 이미 있으면 덮어쓰지 않는다 → `_유사2`/`_유사3`. 이름을 바꾸면 md 머리 JSON의 `stem`도 바꾸고 변환부터 다시.
- 그림: 반입을 막지 않는다. `--figure-later`가 없는 도구로 돌리면 NEEDS_FIGURE 문항 때문에 시험지 전체가 HOLD된다 → 반드시 `hs-intake-wt` 도구 + `--figure-later`.
- 원고 meta의 `level`(하/중/상)은 변환기가 버린다. 다시 넣지 않는다.
- 한 시험지에 너무 오래 걸리면(60분 초과) 거기까지 상태를 `$O/STATUS.tsv`·`$O/notes.md`에 적고 다음으로 넘어간다. 마지막 보고에 남긴다.
- 작업 끝 보고(메인에게): PR 번호와 head sha 전체, 반입한 시험지 수, 건너뛴 키와 이유, source-errors 추가분.
