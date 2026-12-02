# 고1 2020 매산고·매산여고 1학기 중간 기출 — SVG production PLAN_ONLY 1사이클 감사

- 기준: 2026-12-01 KST. 착수 `main` **`d65ca5578ffee4793da40502aae24b36d3acdd54`** (직전 #3965 정상 병합·신규 blob 4/4 MATCH), 본 작업은 정확히 **두 시험지**. 기존 2021 팔마고·효천고 및 더 앞서 완료한 2021 순천고·제일고는 재작업하지 않았다.
- PR 준비 직전 `main`은 **`5778633697b82101d3450ab9e536091312ee0a81`**로 전진했다(#3966); 그 사이 바뀐 3개 파일은 `.github/workflows/meta-resolver-bridge.yml`, `archive/tools/meta-foundation/rpm-primary-high-school-semantic-regression.test.mjs`, `tests/test-inventory.json`뿐으로 신규 5개 경로와 충돌하지 않는다. PR의 원격 부모는 이 최신 `main`으로 잡는다.
- 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, `docs/agents/typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `construction-spike-v1/PLANE_FIGURE_v1`·`solid-figure-v1` 계약.
- 사용자 경계: **PLAN_ONLY**. 기존 시험지 JS·PNG·SVG·자산·메타·엔진·레거시 `_plans`·다른 production plans·Windows 로컬 큐·타 PR 비수정. 새 SVG/PNG 생성·렌더, 학생 문제/해설 화면, PC·390px·A4·인쇄, 원본 PDF 픽셀·육안 패리티, 게시·등록·배포는 **NOT_RUN**.

## 1. 적격성, 기존 자산 및 경로 충돌

| 정확한 기존 JS | Git blob SHA | 문항/독립 축 | 연결 문제 PNG | 연결 해설 SVG | 착수 시 공식 plan |
|---|---|---:|---:|---:|---:|
| `archive/exams/original/high/h1/1mid/20_매산고_1학기_중간_고1_기출.js` | `94d6a2b33f15bce29426e511c2620d3bacbcb603` | 20/40 | 1(q08) | 5(q06·13·16·18·20) | 0 |
| `archive/exams/original/high/h1/1mid/20_매산여고_1학기_중간_고1_기출.js` | `effb402c9197e67cb9337f0dbc0839eb55ca4d0c` | 22/44 | 3(q01·14·22) | 5(q11·14·15·17·22) | 0 |

- Node로 실제 `window.questionBank`를 읽어 두 JS의 **42/42 QID 연속**, 문항별 `content/answer/solution/standardCourse` 존재와 **모두 `수학(상)`**을 확인했다. 모든 현행 `image/solutionImage` 경로가 실재한다(**PNG 4/4, SVG 10/10**). PNG 파일 헤더 및 크기 확인, 연결 SVG 10개 XML 파싱·루트·`title`·`desc` 존재 10/10 확인. **실제 그림 내용의 육안/학생 화면/픽셀 검수는 NOT_RUN**이다.
- 두 기출 stem에는 기존 공식 `production/plans/<정확한 기출 stem>/` 파일이 없었다. `20_매산고_1학기_중간_고1_유사` 및 `20_매산여고_1학기_중간_고1_유사`의 공식 유사 plan은 **다른 시험지**다. #1405의 해당 4-slot 분류 파일은 생산용 plan이 아니며 보존했다.
- 직전 열린 PR 192건의 제목·본문과 본 PR #3965를 제외한 191건의 실제 변경 파일 조회: **190건 성공, 4,009 changed entries / 3,825 unique**, #956만 GitHub **422** 조회 예외. #3965 및 #3966이 닫힌 것을 재확인했으며 이후 신규 열린 PR 0, 최신 열린 190건이다. 2020 두 기출 JS/자산/새 plan/감사서 직접 경로 충돌은 성공 조회분에서 0, **#956 완전 경로 대조 불가 = EVIDENCE_DEBT OPEN**. #1985·#3930 실제 변경 경로에도 직접 충돌 0.

## 2. 전 문항 P/S 독립 감사 (한 줄 한 수학 근거)

- 매산고: `production/plans/20_매산고_1학기_중간_고1_기출/VISUAL_AUDIT.md`에 **20행**. 문제 P 기존1·EXEMPT19, 해설 S 기존5·신규 plan1(q11)·EXEMPT14 = **40축**.
- 매산여고: `production/plans/20_매산여고_1학기_중간_고1_기출/VISUAL_AUDIT.md`에 **22행**. 문제 P 기존3·EXEMPT19, 해설 S 기존5·신규 plan1(q19)·EXEMPT16 = **44축**.
- 총 **42문항 / P 42 + S 42 = 84축**. 문제 P는 정답·풀이에서만 나오는 값과 선분을 노출하지 않는 방향으로 독립 판정하고, 해설 S는 직각·공간대각선·접선·범위 등 결정적 시각 관계만 증설한다. 텍스트 풀이만 반복하는 축에는 이유를 적어 EXEMPT했다.
- 수학 대조: 매산고 q11은 `a²+b²=c²`, `a=b`, 넓이 8에서 a=b=4, c=4√2, ab/c=2√2. 매산여고 q19는 `4(a+b+c)=36`, `2(ab+bc+ca)=50`에서 d²=(a+b+c)²−2(ab+bc+ca)=81−50=31. 각 감사표는 나머지 모든 qid의 전개·근과 계수·판별식·구간·대입·반례를 문항별 한 줄로 확인했다. 독립 CAS와 원본 PDF 사진 판독은 **NOT_RUN**이므로 PASS로 표시하지 않는다.

## 3. 신규 실제 제작용 공식 plan 2건

1. `production/plans/20_매산고_1학기_중간_고1_기출/q11-solution.plan.json`: `construction-spike-v1 / PLANE_FIGURE_v1`. A(4,0), B(0,4), C(0,0)의 해설 결과에 근거한 좌표; C의 직각(`rightAngles`), BC·CA 같은 길이(`planeMarks.equalLengths`), 각 변 a·b·c(`expressionLabels`)가 실제 화면에 그려지는 필드로 존재한다. 문제축 plan은 만들지 않아 빗변·값을 문제에서 선공개하지 않는다.
2. `production/plans/20_매산여고_1학기_중간_고1_기출/q19-solution.plan.json`: `solid-figure-v1`, 직육면체 `PRISM`, 서로 수직인 세 모서리 a·b·c의 `dims`, 밑면 대각선과 공간대각선 d의 `segments/dims`. `width=4,depth≈3.618,height≈1.382`는 a=4, b=(5+√5)/2, c=(5−√5)/2인 가능한 해설 예를 수치 근사한 모델이다(a+b+c=9, ab+bc+ca=25). 원문이 각 길이를 유일하게 지정했다는 뜻이 아니며 d²=a²+b²+c²의 방향과 소속을 보여 준다.

- 두 plan의 `sourceQuote`는 실제 현행 JS의 연속 텍스트와 대조한다. `sourceConditions[].mappedTo`는 실제 top-level/중첩 필드에 대응하며 `newVisualInformation`은 q11의 `rightAngles/equalLengths/expressionLabels`, q19의 `segments/dims`에 대응한다. `caption`만으로 정적 패리티를 대체하지 않았다. 최종 SVG 관측/시각적 라벨 패리티는 **NOT_RUN**.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <두 plan> --shallow`: **OK 2 / FAIL 0 / SKIP 0**. 같은 명령에서 `--shallow`를 뺀 **full: OK 2 / FAIL 0 / SKIP 0**. full 실행에 사용한 NotoSansKR.ttf는 `dependency-lock.json`의 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 일치했다. Python 모델/MathJax 사전검증은 SVG 렌더가 아니다.

## 4. 정적 검증·출고 경계·OPEN

- 변경은 신규 plan 2개·새 VISUAL_AUDIT 2개·운영 감사서 1개, **정확히 5개 신규 파일 / 188삽입, 기존 파일 변경 0**. `git diff --check` **PASS**, `git diff --cached --check` **PASS**, `node --check` 두 기존 JS **PASS**, 새 JSON 두 건 구문·`sourceQuote`/`mappedTo`와 수학 검산 **PASS**. 병합 후 신규 파일별 **원격 main blob SHA 대조는 아직 NOT_RUN**이므로 PASS라 쓰지 않는다.
- **PLAN_ONLY / RENDER_NOT_RUN**: 신규 SVG, 신규 PNG, 기존 PNG 픽셀 육안, 독립 SVG 픽셀 패리티, 학생 PC·390px·A4·인쇄, 출고·등록·배포는 모두 **NOT_RUN**.
- **OPEN 유지**: #956 changed-files 422 EVIDENCE_DEBT; 2022 효천고 q14-S `mappedTo` mapping debt. 2020 범위 밖 자료/다른 PR·Windows 큐 비수정.
