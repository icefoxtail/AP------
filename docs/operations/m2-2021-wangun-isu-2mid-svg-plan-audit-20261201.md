# 2021 왕운중·2021 이수중 중2 2학기 중간 유사 — SVG PLAN_ONLY 독립 감사 (2026-12-01)

## 착수 기준·변경 범위·기완료/충돌

- 착수 `origin/main=b13ed709644ae7b6854cccca989c2cf7c2670c10` (선행 2020 풍덕중·2021 연향중 PR **#3998** 병합 포함). 선행 원격 blob SHA **10/10**은 사용자에게 보고된 선행 결과이며, 이 사이클이 독립 재검증했다고 주장하지 않는다.
- 최신 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, 현행 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `construction-spike-v1`·`PLANE_FIGURE_v1` 계약을 기준으로 하였다. 사용자의 작업 범위가 PLAN_ONLY이므로 엔진/기존 시험지 수정이나 SVG 생성은 제외.
- 정확한 대상: `archive/exams/similar/middle/m2/2mid/21_왕운중_2학기_중간_중2_유사.js` **24문항** 및 `21_이수중_2학기_중간_중2_유사.js` **26문항**. 모든 문제의 `standardCourse=중2`, `curriculum=2015`; 합계 **50문항·독립 P/S 100축**. 시험지 JS, 현행 원본 SVG/PNG, 자산, 레거시 `_plans`, 4-slot/메타를 변경하지 않았다.
- `main`에서 정확한 두 `_유사` stem의 **공식** `archive/tools/geometry-equation/production/plans/<stem>/` plan·`VISUAL_AUDIT`는 사전 **0개**. 타 연도·원본 `_수학` stem·레거시 `_plans`는 기존 작업으로 계산하지 않았다.
- 열린 PR **188건** 제목·본문 수집, 실제 변경 파일 **187건 성공/1건 조회 예외**. PR #3362와 #3143 일시 연결 오류는 재조회 성공. 총 **4,004 변경 경로/고유 3,822 경로**, 두 대상 JS·자산·공식 plan 디렉터리·운영 감사서의 알려진 직접 충돌 **0**. #956은 GitHub 422 `diff is taking too long to generate` 때문에 변경 파일을 조회하지 못한 **EVIDENCE_DEBT**이며, 188/188 완전 확인이라고 주장하지 않는다.
- 별도 보존: 2021 신흥중·연향중 2학기 **기말** Draft **#3964**; 2018 동산중 2중간 q06, 2019 이수중 2중간 q23, 2019 신흥중 2기말 q09·연향중 q20, 2020 신흥중 2기말 q05·q24, 2020 금당중 2중간 q17·왕의중 q20·q24, **2020 풍덕중 2중간 q13 BLOCKED_CONTENT** 및 기타 OPEN. 다른 작업의 수정·해제·정답 추정은 하지 않았다.

## P/S 100축 독립 감사

| 시험지 | 문항·독립축 | 문제축 판정 | 해설축 판정 | 기존 P SVG 구조 | 신규 S-plan |
| --- | ---: | --- | --- | ---: | ---: |
| 2021 왕운중 | 24·48 | KEEP 15 / EXEMPT 6 / BLOCKED_CONTENT 3 | PLAN 2 / EXEMPT 19 / BLOCKED_CONTENT 3 | 17/17 | 2 |
| 2021 이수중 | 26·52 | KEEP 18 / EXEMPT 8 | PLAN 3 / EXEMPT 23 | 18/18 | 3 |
| **총계** | **50·100** | **KEEP 33 / EXEMPT 14 / BLOCKED 3** | **PLAN 5 / EXEMPT 42 / BLOCKED 3** | **35/35** | **5** |

- 두 `plans/<정확한-stem>/VISUAL_AUDIT.md`에서 q01부터 각 마지막 qid까지 **P와 S를 별개 열**로 검사했다. 범주 설명, 식·선택지 검산과 그림의 결정적 역할을 각각 기록했다. `EXEMPT`는 원문과 기존 P 그림만으로 풀이 관계가 전달되는 경우로 좁혔다.
- SVG **35개**의 JS `image` 참조를 `archive/assets/images/<stem>/qNN-problem.svg` 실제 파일로 해석하여 존재 확인, XML 파싱, `role=img`, `title`/`desc` 및 `aria-labelledby` ID 연결 **35/35 PASS**. 접근성 설명의 숫자·관계와 현행 발문도 정적으로 대조했다. 구조 PASS는 내용 진실성이나 화면 화소 패리티를 보증하지 않는다.
- **새 내용 OPEN (왕운중 q05)**: `AB=6, DE=10, AC=CE, ∠ACE=90°`와 두 수선·동측 조건으로 `BC=10, CD=6`; 필연적인 `∠CED=arctan(6/10)≈30.963757°`가 발문의 35°와 모순. 현행 답·풀이를 참으로 가정한 도판을 만들지 않았다.
- **새 내용 OPEN (왕운중 q06)**: `O-B-D-E` 순서, `OA=AB=BC=CD`, A/C 동측 및 `∠AOB=22°`만으로 `BD`는 자유다. 예를 들어 `OB=1`, `OA=AB=1/(2cos22°)`로 놓으면 `BD=0.5`일 때 `∠CDE≈117.619°`, `BD=0.8`일 때 `∠CDE≈137.880°`. 풀이의 `CAB=44°`·`CBD=66°`는 주어진 조건에서 따라오지 않는다. 현행 114° 확정 불가.
- **새 내용 OPEN (왕운중 q12)**: 실제 바깥쪽 정삼각형을 세 변에 붙이는 조건에서 `AFED`가 일반적으로 평행사변형이라는 해설 결론은 거짓. `A(0,0),B(4,0),C(1,3)`와 외측 정삼각형을 취하면 `AF²=AC²=10`이지만 `DE²=46+12√3 ≠10`. 맞은편 변 AF/DE가 달라 풀이의 `DE=AC`가 깨진다. SVG XML·접근성 구조가 멀쩡해도 수학 내용은 BLOCKED로 남겼다.
- q05·q06·q12는 **엔진 미지원이 아닌 원문/해설의 CONTENT 충돌**이다. 이번 PLAN_ONLY 범위에서 정답·발문·SVG를 임의 수정하거나 기존 OPEN을 폐쇄하지 않았다.

## 5개 공식 해설 plan — 원문·계약·독립 기하 검산

| 대상 | 신규 파일 | 결정적 새 시각 정보·검산 |
| --- | --- | --- |
| 왕운중 | `q20-solution.plan.json` | 직사각형 넓이 140, DF:FC=4:3, A-F-E 일직선, CE:AD=3:4 → CE=15/2, DFE 넓이 30 |
| 왕운중 | `q24-solution.plan.json` | 12-16-20 직각삼각형, 내심 D(4,4)의 r=4와 외심 E(6,8)의 R=10 → 둘레 48 |
| 이수중 | `q08-solution.plan.json` | 18-24-30 대삼각형, CE=24·BE=6, DE⊥BE·DE=8 → BD=10 |
| 이수중 | `q17-solution.plan.json` | AB=10, AD=14인 평행사변형에서 A/D 각이등분선, B-E-F-C 분할 4·6·4 → EF=6 |
| 이수중 | `q26-solution.plan.json` | 9-12-15 직각삼각형의 내심 I(3,3), r=3은 IBC의 높이 → 면적 18 |

- 모두 **`construction-spike-v1` + `mathPlan.realization.recipeId=PLANE_FIGURE_v1`**. plan의 점 좌표·평행·수직·길이·교점·각이등분선·넓이를 Python `fractions.Fraction` 기반 독립 유리수 연산으로 검증하여 **5/5 PASS**. 왕운중 q05/q06/q12 반례·모순도 별도로 독립 계산했다.
- capability `sourceQuote`: 현행 JS의 해당 발문 또는 해설에 글자 그대로 존재하는 **12–40자 연속 발췌 5/5 PASS**. `sourceConditions[*].mappedTo`: 실제 plan 객체 경로 **20/20 PASS**. `newVisualInformation`: **10항목(5×2)**, 기존 P SVG에 없는 결정적 해설 관계를 서술했다. 기존 P축 및 학생용 문제에서 정답 선공개를 유발하는 새 plan은 **0**.
- 원문·수치가 정해지지 않은 점을 임의의 정답인 양 설정하지 않았다. 5개는 실제 계산이 가능한 관계만 해설축에 추가한다. 현행 공식 guide에서 이 다섯 도형에 필요한 `ENGINE_CAPABILITY_PENDING`은 **0**.

## 비렌더 검증 결과·의도적 NOT_RUN

| 검증 | 결과 | 보증 범위 |
| --- | --- | --- |
| 공식 `plan-lint.cjs --shallow`, 새 5 plan 명시 경로 | **5 OK / 0 FAIL / 0 SKIP** | 스키마·모델·spec |
| 공식 `plan-lint.cjs` full, 같은 5 plan | **5 OK / 0 FAIL / 0 SKIP** | Python prepare·MathJax 라벨 전처리, Chrome 아님 |
| `author-guide.test.mjs`, `author-guide-coverage.test.mjs`, `plan-lint-notes.test.mjs` | **19 PASS / 0 FAIL** | 현행 guide·lint-note 비렌더 계약 |
| P SVG XML·접근성·원문 정적 관계 | **35/35 구조 적합**, 2개 q05/q12 **내용 BLOCKED** | 픽셀·실측 비교 아님 |
| `sourceQuote` / `mappedTo` / 독립 5-plan 기하 | **5/5 / 20/20 / 5/5 PASS** | 그릴 조건과 원문 추적 |
| 변경 JS 문법, patch·cached diff | 원본 JS **읽기 전용**, `node --check` 2/2 및 `git diff --check`·`git diff --cached --check` 별도 확인 | 신규 문서/plan 8개만 포함 |

- full lint는 잠금 SHA에 일치하는 NotoSansKR.ttf `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`, Cindy.js `7f022f77a3fb702c2f00ec96339e8bd6c609d583d717be455a7795c3493f2fc4`, MathJax `js/output/svg.js` `62f886e9250cf7f4ee87289e5e5394fac96829b9bb6d987543020d45bea8612c`, SymPy 1.14.0의 기설치 의존성을 **읽기 전용**으로 사용. 엔진 소스나 검증 기준은 변경하지 않았다.
- **NOT_RUN**: 엔진 개발·수정, Chromium 렌더/복구, 신규 PNG/SVG 생성, JS 이미지 연결, 신규 SVG 출력물의 `DRAWN_FEATURE_PARITY`, 브라우저/학생 화면·모바일·390px·A4·인쇄·배포/화소 검증. 본 비렌더 PASS가 실제 출시 품질을 뜻하지 않는다.
- 이번 변경은 **새 해설 production plan 5 + 시험지별 VISUAL_AUDIT 2 + 본 운영 감사 1 = 신규 8파일**이다. JS·SVG·PNG·엔진·자산·Windows 큐·다른 브랜치 및 출고 작업은 수정하지 않는다. PR 병합 후 8개 파일의 원격 `main` Git blob SHA를 현지 SHA와 각각 비교해 완료를 확정한다.

## 다음 사이클 잠정 후보·인계

1. `archive/exams/similar/middle/m2/2mid/21_팔마중_2학기_중간_중2_유사.js`
2. `archive/exams/similar/middle/m2/2mid/21_풍덕중_2학기_중간_중2_유사.js`

두 JS는 착수 기준 main 트리에 존재하고 정확한 `_유사` stem의 공식 production plan·이번 열린 PR 187개가 반환한 변경 경로와 직접 충돌하지 않는 **잠정 대상**이다. 다음 착수 시 최신 main·PR **#956 예외**·기완료 감사/production plan을 재검사하여 대체 여부를 결정해야 한다. 이 감사의 왕운중 q05/q06/q12와 선행 풍덕중 q13 및 모든 OPEN, Draft #3964는 별도 유지.
