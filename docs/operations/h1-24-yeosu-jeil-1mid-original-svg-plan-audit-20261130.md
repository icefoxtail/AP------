# 고1 기출 SVG PLAN_ONLY — 2024 여수고·제일고 1학기 중간 (2026-11-30)

## 범위·기준 판본

- 한 사이클 **정확히 두 시험지**: `archive/exams/original/high/h1/1mid/24_여수고_1학기_중간_고1_기출.js`, `archive/exams/original/high/h1/1mid/24_제일고_1학기_중간_고1_기출.js`. 직전 #3908 순천고·순천여고는 작업 제외.
- 시작 Git main `ce502cb8cd64a9e46b45f3e6ddb405a3f3518fef`; 작업 브랜치 생성 직전 fresh fetch로 `094be09b0262eecd26dff016352cd625f8ccc335`(변경은 자동 등록 상태 `.archive-meta-register/auto/writer-state.json` 1파일) 재확인. 대상 JS·기존 자산·공식 plans에 영향 없음.
- 실제 확인한 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `typebank-figure-plan-execution.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, **현행** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` (§3-1 CENTROID, §3-수직선, §4 sourceQuote, 최하단 plan 계약), 실제 `plan-lint.cjs`.
- 공식 plan 작성용 branch: `work/h1-yeosu-jeil-1mid-svg-plan-20261130`; 원본 JS, 자산, 엔진, 레거시, 타 PR, Windows 큐 파일 변경 금지. 본 변경은 SVG production plan과 문서만 추가.

## 최신 열린 PR 변경 파일 대조

- GitHub open PR 184건을 실제 변경 파일 목록으로 조회: **183건 응답**, 변경 경로 **3,953건**(고유 **3,784건**). 이 중 **#956**은 GitHub diff API 422 오류로 파일 목록 `UNVERIFIED`(예외를 PASS로 간주하지 않음).
- 두 시험지 원본 JS·기존 자산·새 공식 production plan 경로·새 감사 문서 경로에 대한 직접 충돌 **0건(확인 성공한 183건 기준)**. #1405에서 두 시험지의 `archive/data/item-4slot/original/high/h1/1mid/*.4slot.json`을 바꾸고 있으나 이 작업의 수정 대상이 아니므로 그대로 보존한다.
- 기존 공식 제작 plan: 여수고 0개, 제일고 0개. 기존 학생 연결 SVG·PNG/BMP 및 사용하지 않는 이전 버전의 자산은 변경·삭제하지 않음.
- #956 파일 목록을 확정하지 못하는 한 전체 열린 PR 184/184 파일 무충돌이라고 주장하지 않는다. 병합 직전 서버 충돌/보호 검사는 별도로 따라야 한다.

## P/S 전수 감사와 원본 대조

| 시험지 | 문제수 | P축 | S축 | 현행 연결 원본 P | 현행 연결 S | 신규 plan | P/S 축별 상세 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 24 여수고 1중간 | 23 | 23 | 23 | BMP 1 | SVG 5 | 0 | `production/plans/24_여수고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| 24 제일고 1중간 | 22 | 22 | 22 | PNG 2 | SVG 9 | 2 | `production/plans/24_제일고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| **합계** | **45** | **45** | **45** | **3** | **14** | **2** | **90축 판정 완료** |

- 두 JS 모두 문항 번호 연속, `standardCourse=공통수학1` 45/45. 전 문항의 발문·선지·정답·해설 및 기존 연결 자산에 대해 문제용과 해설용 그림 필요성을 **각각** 판정했고, 독립 계산식·답을 각 시험지의 VISUAL_AUDIT 45행에 기록.
- 판정 총계 `REQUIRED=0`, `BENEFICIAL=2`, `EXEMPT=88`, `BLOCKED=0`. P: EXEMPT 45/45. S: BENEFICIAL 2/45, EXEMPT 43/45. 기존 충분한 이미지가 있는 축도 새 plan은 EXEMPT로 표시하되 기존 이미지를 취소하지 않는다.
- 연결 자산 **17/17 실재**. 기존 PNG 2개 및 BMP 1개 실제 열람: 여수고 q20의 A/B 동일 높이와 C 연결, 제일고 q12의 6등분 순서, 제일고 q18의 AB=9·AC=6 직각 관계. 기존 SVG 14개 XML 파싱 및 title·desc 존재 **14/14**, 현행 JS alt/caption과 수학적 구조를 정적 대조했다. 원본/이전 버전 SVG를 교체하는 일은 범위 밖.
- 수학적 독립 확인 사례: 여수고 q10 `D/4=(2−4a)k+(a²−b)≡0`이므로 `(a,b)=(1/2,1/4)`; q20 `a+b=5,b+c=8,a+c=6` ⇒ 밑변 2, 높이 3, 넓이 3. 제일고 q20 `AOB=12`, O측 분할 면적 `k²/14=6`, 교점이 양 변 위에 있는 양의 해 `k=2√21`. 수학 검산을 전체 문항에 적용한 결과는 각 VISUAL_AUDIT 표의 마지막 열 참조.

## 신규 공식 제작 plan 2건과 정적 패리티

1. `archive/tools/geometry-equation/production/plans/24_제일고_1학기_중간_고1_기출/q17-solution.plan.json`: 기존 q17-S는 `m=0`에서 교차하는 직선을 예시로 보이지만, `F_m(A)=14m−2`, `F_m(B)=14m+4`의 **양끝 닫힌 허용 범위**는 표시하지 않는다. 두 `SET`과 엔진이 계산하는 `RESULT`를 추가하며 결과는 `−2/7≤m≤1/7`. 수직선 capability의 최상위 허용 키에는 `sourceQuote`가 **없다**(`AUTHOR_GUIDE.md` §3-수직선). 비지원 필드를 넣지 않았고, `sourceConditions`와 경로로 출처를 연결했다.
2. `archive/tools/geometry-equation/production/plans/24_제일고_1학기_중간_고1_기출/q18-solution.plan.json`: 현행 SVG에서 A/B/C 원본 축 눈금을 역산하면 옛 임의점 **P=(4,2)**이다(실제 SVG circle 좌표에서 계산 확인). 해설의 최소점 P=(3,2)을 표시하지 않으므로 새 plan에서 A(0,0), B(9,0), C(0,6)의 `CENTROID`가 P=(3,2)를 정확히 계산하고 세 거리 연결선을 그리도록 제안. 독립 SymPy 대조에서 `Σ거리² = 3(x−3)²+3(y−2)²+78`, 최솟값 78, 내부점 조건을 확인했다. `sourceQuote`는 현행 해설의 **정확한 28자** 발췌.

검증된 기계적 속성:

- 신규 plan 2개 `newVisualInformation` 모두 2개/plan이며 기존 SVG와 구별되는 계산상 내용을 서술한다. 문제용 신규 plan 0개라 정답 선공개 없음.
- `sourceConditions` 3개/plan, `mappedTo` 경로 **15/15**가 plan 객체 내부에 실재한다(수직선 7, 작도 8).
- 정적 수학 패리티: q17의 상한·하한·끝점 닫힘·결과 교집합, q18의 원본 도형 좌표·CENTROID·연결 세 선·완전제곱 항등식 대조 **PASS**. 이는 브라우저 렌더 그림의 화소 패리티와 다르다.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <신규 2개 plan>`: **OK 2, FAIL 0, SKIP 0**.
- 공식 `PYTHONPATH=<repo>/archive/tools/geometry-equation node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <신규 2개 plan>`: **OK 2, FAIL 0, SKIP 0**. 부분 체크아웃에서 빠진 엔진 읽기 의존성을 복원했으며, 폰트는 `production/dependency-lock.json`의 원본 URL로 `.tmp`에 내려받고 잠금 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`를 확인. 잠금 `runtime-package-lock.json`에 따라 `.tmp`에서만 `npm ci --ignore-scripts`로 node 의존성을 준비. 엔진·잠금 정의 자체는 수정하지 않았다.
- SVG 실제 렌더, 새 PNG, PC, 390px 모바일, A4, 인쇄, 학생 화면, Chrome 시각 확인, 실제 화소 `DRAWN_FEATURE_PARITY`: **모두 NOT_RUN (PLAN_ONLY, 요청 범위)**. 실제 렌더가 필요한 경우에는 이 plan을 다른 렌더 작업이 별도로 검수해야 한다.

## 마감 및 다음 사이클

- 이 문서는 plan/lint 단계의 운영 감사다. PR 병합 성공과 원격 main blob readback은 실행 후 별도 종료 결과에서 정확한 SHA를 보고한다. PR 보호 규칙은 우회하지 않는다.
- 다음 후보: `24_한영고_1학기_중간_고1_기출.js`(21문항, 공통수학1, P 1/S 6 연결) 및 `24_효천고_1학기_중간_고1_기출.js`(23문항, 공통수학1, P 0/S 8 연결). 선정 당시 두 공식 plan 폴더와 해당 운영 감사 없음, 열린 PR의 직접 파일 수정은 #1405의 **별도 4-slot**에 한정(파일 목록 확인 183/184건, #956 예외). 다음 작업자는 새 fetch/열린 PR 경로/이미지/수학을 다시 확인하고 정확히 두 시험지로 진행.
