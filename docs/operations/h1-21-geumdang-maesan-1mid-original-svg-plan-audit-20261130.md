# 2021 금당고·매산고 고1 1학기 중간 기출 SVG production PLAN_ONLY 감사 (2026-11-30)

## 선정·변경 충돌 확인

- **정확히 두 시험지:** `archive/exams/original/high/h1/1mid/21_금당고_1학기_중간_고1_기출.js` 22문항(`standardCourse: 공통수학1` 22/22), `archive/exams/original/high/h1/1mid/21_매산고_1학기_중간_고1_기출.js` 20문항(`standardCourse: 수학(상)` 20/20). 합계 **42문항 / 독립 P·S 84축**. 현행 교육과정 필드는 원문 값대로 보존한다.
- 원격 fresh main 기준 **`8f0591846da04d5e4bf3190c62852a031762ca52`**. 열린 PR **189건**의 제목·본문, 실제 변경 파일 목록을 조회해 **188건 성공, 1건 실패**, 조회한 변경 경로 **4,004개 / 고유 3,815개**. 두 대상 JS·연결 자산·신규 공식 plan·VISUAL_AUDIT·본 운영 감사서와 조회 가능한 변경 파일의 직접 중복 **0**.
- 열린 **#1405**는 두 학교의 `archive/data/item-4slot/original/high/h1/1mid/<stem>.4slot.json`만 포함. 이 4칸 분류 메타는 `production/plans/<stem>/qNN-*.plan.json` 실행 계획과 전혀 다른 경로·계약이다. `<stem>_plans` 등 레거시 파일 역시 공식 production 계획으로 집계하지 않는다. 이번 두 stem의 공식 production plan 및 본 라인의 기존 P/S 감사는 시작 기준 **0**.
- 열린 **#1985** Draft의 2023 여수여고 1mid JS·문제 SVG q16/q17·config는 **다른 후보의 실제 충돌**이므로 해당 시험지는 건드리지 않는다. 이번 두 stem과 경로 중복 없음. **#3930**은 Pages 패키지 구성 재사용 **Draft OPEN**, 실제 6개 Pages/테스트 경로로 이번 계획과 직접 중복 없음.
- **#956**의 변경 파일 API는 **422 `diff is taking too long to generate`**로 재실패. 189/189 경로 확인으로 주장하지 않으며 `EVIDENCE_DEBT`; 제목·본문 상 CI 경로 필터 변경이지만 경로 조회 실패를 추정으로 대체하지 않는다.
- 직전 **#3951(2022 효천고·2021 강남여고)** `MERGED` 및 이전 5/5 blob 일치 보고를 확인, 재작업 **0**. 그 PR이 보존한 **효천고 q14-S `mappedTo: PRESERVED_ARCHIVE_BANK`**는 실제 엔진 필드 경로가 아닌 `MAPPING_DEBT OPEN`으로 계속 유지하고, 이번 신규 매핑 PASS가 그 빚을 상쇄하지 않는다.

## 현행 JS·원자산·전수 수학 감사

| 학교 | 문항 / P·S축 | P 기존 필수 / 신규 필수 / EXEMPT | S 기존 유익 / 신규 보강 / EXEMPT | 기존 연결 자산 |
|---|---:|---:|---:|---|
| 21 금당고 | 22 / 44 | 1(q12 PNG) / 0 / 21 | 6(q06·10·12·18·19·21) / **q21 추가** / 16 | P PNG 1, S SVG 6 |
| 21 매산고 | 20 / 40 | 0 / **1(q19 신규 P plan)** / 19 | 4(q03·17·19·20) / 0 / 16 | S SVG 4 |
| **계** | **42 / 84** | **기존1 / 신규1 / EXEMPT40** | **기존10 / 추가 S 1 / EXEMPT32** | **PNG 1 + SVG 10 = 11** |

- 각 학교의 `production/plans/<stem>/VISUAL_AUDIT.md`에 **42행 각각** P 판정·개별 수학적 이유, S 판정·개별 수학적 이유, 독립 답 계산·기존 자산 확인을 기록. 42 P + 42 S **84축 누락 0**. S q21에 기존 그림과 보강 계획 둘이 있어도 하나의 축이다.
- 현행 JS 두 파일 `node --check` **2/2 PASS**, id 연속성, 문항 수, `standardCourse` 값 확인. **기존 원본 JS·정답·풀이·메타·SVG·PNG·엔진·4-slot·레거시·타 PR·Windows 큐 변경 0**.
- 연결 자산 **11/11 실재**. 실제로 JS가 가리키는 기존 해설 SVG **10/10 XML 파싱, 루트 SVG와 `role="img"`, `<title>`, `<desc>` 존재**. 비연결 구버전 q6·q19·q20 SVG는 연결된 `-v2`와 혼동하지 않았다. 기존 **금당 q12.png 원시 픽셀 열람**, 두 가로로 나란한 꽃밭과 가운데 철망 한 줄을 확인해 `2w+3h`와 대조했다. 이는 기존 자산의 구조·의미 감사이며 실제 PC·모바일·인쇄 렌더 성공 주장과 다르다.
- 독립 재계산 대표: 금당 q10 `D=(12−4a)k+a²−4b`, `(a,b)=(3,9/4)`; q12 `S=−3/2(h−50)²+3750`; q16 정수 근 `−2,2,3`; q18 x=0 제외, `2≤f(x)≤6`; q21 `D₁=13−12k`, `D₂=−12k−20`, `−5/3<k<13/12`, 자연수 `k=1`, 최댓값 `29/4`; q22 차수 제약 후 `f(3)=−320/9`. 매산 q11 4주기 참 3개; q13 `f=2x(x−1)(x−2)`; q15 최솟값 24; q18 6주기 합 25; q19 `L(t)=72+4t−2t²`의 최대 `74 (t=1)`, 이후 최소 `200`; q20 `k=8,12`의 면적 비교 후 `(33+9√13)/2`. 그 밖의 42개 독립 계산은 학교별 표에 남김.
- 원시험지 PDF **실바이트 미확보: EVIDENCE_DEBT**. PDF와의 원본 등가성·픽셀 비교를 PASS로 주장하지 않고, 현행 JS와 실제 연결된 PNG·SVG만 대조했다.

## 신규 공식 plan 2건·문항 축별 안전성

| plan | capability 및 실제 필드 | 출처 계약·매핑 | 정적 결과 |
|---|---|---|---|
| **금당 q21-S** `plans/21_금당고_1학기_중간_고1_기출/q21-solution.plan.json` | `number-line-figure-v1`의 SET `k>−5/3`, SET `k<13/12`, RESULT 교집합, POINTS 자연수 1; 양쪽 끝 OPEN | 수직선은 top-level `sourceQuote` **비지원**, 원문 연속 발췌는 학교 감사서에 보관; `sourceConditions[4]`의 `mappedTo` **4/4** 실제 필드 | 기존 q21-S 그래프는 k=0 사례만 보여 줌. 추가 수직선은 답이 되는 자연수·교집합을 해설 축에서 시각화. 정적 `DRAWN_FEATURE_PARITY PASS` |
| **매산 q19-P** `plans/21_매산고_1학기_중간_고1_기출/q19-problem.plan.json` | `polynomial-spike-v1` `coefficients=[0,12,−1]`; `overlays.points`에 A/D 포물선 위, B/C/P x축 위, `overlays.polygons`에 ABCD 윤곽선 | top-level `sourceQuote`는 현재 JS의 **연속 33자**이며 실제 존재; `sourceConditions[5]`의 `mappedTo` **5/5** 실제 drawable 필드 | 대표 배치 A(3,27),D(9,27),B(3,0),C(9,0),P(5,0)의 기하 독립 계산. `t=3` 예시 둘레 66은 실제 최대 74가 아니므로 답·최적 배치 선공개 없음. 정적 `DRAWN_FEATURE_PARITY PASS` |

- 신규 `sourceConditions` **9/9** 조건과 mappedTo 실재, `newVisualInformation` 두 plan 각각 2개로 **4/4**, `caption`·`accessibilityDescription` **2/2**. 기존 해설 SVG·풀이 관계와 충돌하지 않도록 별도 보강/문제용 축으로 분리했다. **실제 새 SVG 생성·PNG/학생 화면 연결은 하지 않았다**.
- 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`: **shallow 2 OK / 0 FAIL / 0 SKIP**, **full --json 2 OK / 0 FAIL / 0 SKIP**. 폰트는 원본 `dependency-lock.json`의 Noto Sans KR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 일치, MathJax `svg.js` SHA-256 `62f886e9250cf7f4ee87289e5e5394fac96829b9bb6d987543020d45bea8612c` 일치. 임시 의존성은 작업 트리 `.tmp`에만 두고 Git 반입하지 않는다. 누락된 희소 체크아웃/폰트·패키지로 인한 초반 환경 오류와 SKIP은 복구하고 최종 정상 실행으로 재검증했다.
- `git diff --check`, 신규 파일을 지정한 `git diff --cached --check` 둘 다 병합 전 실행·기록하며, diff는 **신규 공식 plan 2 + 학교별 VISUAL_AUDIT 2 + 본 감사 1 = 5파일**만 허용한다. 원본 수정/삭제는 허용하지 않는다.

## 명시적 NOT_RUN·후속

| 검사/단계 | 상태 |
|---|---|
| 현행 JS 문법·독립 수학 재계산·연결 자산 XML 및 원본 PNG 의미 확인 | 위 분모에서 수행, PASS; 원 PDF는 EVIDENCE_DEBT |
| 공식 sourceQuote capability·mappedTo·newVisualInformation·정적 feature parity | 신규 2/2 PASS (실제 렌더된 feature parity 아님) |
| 공식 shallow/full lint | 각각 2/2 PASS |
| 새 SVG 렌더 / 신규 PNG / 실제 그림의 픽셀 패리티 | **NOT_RUN — PLAN_ONLY** |
| Chromium, PC, 390px, A4, 인쇄, 학생 문제/해설 화면 | **NOT_RUN — PLAN_ONLY** |
| JS에 이미지 연결 / 학생 게시·배포 / Pages 결과 | **NOT_RUN — PLAN_ONLY** |
| PR 정상 병합 / 원격 신규 각 파일 blob SHA | **병합 이후 별도 원격 readback으로 확인하고 최종 인계에 기록** |

## 다음 적격 후보 두 건 (이번 범위 밖)

1. `archive/exams/original/high/h1/1mid/21_매산여고_1학기_중간_고1_기출.js` — 현행 22문항, `standardCourse: 수학(상)`; P/S 44축 예상.
2. `archive/exams/original/high/h1/1mid/21_복성고_1학기_중간_고1_기출.js` — 현행 22문항, `standardCourse: 수학(상)`; P/S 44축 예상.

착수 전 최신 origin/main·열린 PR 전체 실제 변경 파일·기존 감사·공식 production plan·현재 JS/자산을 **다시** 대조한다. 지금 기준 이 두 stem의 공식 production plan/이 라인 감사 없음, 열린 PR의 직접 경로 충돌 없음, #1405에는 두 시험지의 `.4slot.json`만 있다. #956 파일 목록 예외와 #1985 여수여고 직접 충돌, #3930 Draft, 효천 q14-S 매핑 부채는 후속에도 사실대로 유지한다. 직전 #3951 및 이번 두 시험지는 재작업하지 않는다.
