# 고1 기출 SVG production PLAN_ONLY — 2023 부영여고·순천고 1학기 중간 (2026-11-30)

## 1. 대상 고정과 작업 충돌

- 직전 **PR #3922 병합** 및 main 병합 커밋 `0b72f84573fec401a46f5c1d21d15a6d525d9a6d` 확인. 그 PR의 2023 매산고·매산여고 파일은 수정하지 않음.
- 착수 main 기준 `0b72f84573fec401a46f5c1d21d15a6d525d9a6d`. 이번 **정확히 두 시험지**는 `archive/exams/original/high/h1/1mid/23_부영여고_1학기_중간_고1_기출.js`(22문항), `23_순천고_1학기_중간_고1_기출.js`(23문항)이다. 시작 시 각 시험지의 공식 `production/plans/<stem>/`에 executable `.plan.json`·`VISUAL_AUDIT.md`가 없고 두 시험지의 운영 감사서도 없었다.
- 최신 열린 PR **184건** 실제 파일 목록 조회를 재실행: **183건 성공, 3,956경로/고유 3,784경로**, 이번 두 JS·현행 연결 자산·신규 공식 plan·VISUAL_AUDIT·운영 감사서 경로의 직접 중복 **0건(조회 성공 범위)**. 열린 **#1405**의 두 `.4slot.json`은 `archive/data/item-4slot/`의 별도 메타이며 여기의 `production/plans`가 아니다. 이 메타·PT/TPL 구조를 변경하거나 공식 SVG plan으로 집계하지 않았다.
- **#956 파일 조회 재시도는 GitHub REST `422`**, `Sorry, this diff is taking too long to generate`, `diff/not_available`이므로 해당 PR의 변경 경로에 대해서만 **EVIDENCE_DEBT**다. 실패를 무충돌의 전수 PASS로 바꾸지 않는다.
- 정본 직접 확인: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` (합성·다항식·구간 다항식·인용·매핑 계약). 원본 JS·엔진·그림·4-slot·타 작업·Windows 로컬 큐는 변경하지 않았다.

## 2. 45문항 / 90축 P/S 독립 감사

| 시험지 | 문항수 | P 독립 판정 | S 독립 판정 | 현행 연결 P PNG | 현행 연결 S SVG | 신규 공식 제작 plan | 문항별 상세 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 23 부영여고 | 22 | 22 | 22 | q16 (1) | q08, q13, q14, q15, q16, q22 (6) | **q14-S 1** | [부영여고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_부영여고_1학기_중간_고1_기출/VISUAL_AUDIT.md) |
| 23 순천고 | 23 | 23 | 23 | q19, q20 (2) | q08, q11, q12, q13, q18, q19, q20, q23 (8) | **q11-S 1** | [순천고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고1_기출/VISUAL_AUDIT.md) |
| **합계** | **45** | **45** | **45** | **3** | **14** | **2** | **90축** |

- 기존 연결 **17/17개 파일 실존**, PNG 3개 모두 열어 수학 요소·위치·음영(넓이 의미) 확인; SVG 14개는 XML 파싱·`title`·`desc`·엔진 표지 **14/14 정적 확인**. 현행 JS의 이미지 경로만 집계하며 저장소의 비연결 구 SVG 파일은 셈에 넣지 않고 보존.
- 문항 ID 연속 22/22·23/23, 45/45의 `standardCourse`는 모두 **수학(상)**. 2025 공통수학1로 소급 추정하지 않았다.
- 추가 SVG 제작 기준 **REQUIRED 0 / BENEFICIAL 2 / EXEMPT 88 / BLOCKED 0**이다. 각 P/S 축의 사유와 직접 계산은 두 `VISUAL_AUDIT`의 45행에 독립 기재. `EXEMPT`는 추가 제작 불필요(기존 그림으로 충분하거나 대수식/해설 표로 완결)이지 그림 미검증을 숨기는 판정이 아니다.
- 독립 SymPy 식 검산 **44/44 PASS**(전개·판별식·다항식 인수분해·정수해·나머지·극값·복소수·기하 넓이·구간 경계), 나머지 기본 계산은 45문항 감사표에서 별도 산술·조건 확인. 새로운 두 plan의 정확 교점은 기호해 집합으로 재확인: 부영여고 q14에서 k=5/3은 {1,3}, k=2는 중근 {2}; 순천고 q11에서 m=1/4는 {2}, m=1은 {1/2}. **DRAWN_FEATURE_PARITY 정적 PASS**는 계획된 식/점/수직선/조각구간/교점 수의 검산이며 SVG 렌더·픽셀 패리티 PASS가 아니다.

## 3. 실행형 신규 plan 두 개

1. `archive/tools/geometry-equation/production/plans/23_부영여고_1학기_중간_고1_기출/q14-solution.plan.json`: `composite-panels-v1` 2패널. 기존 연결 S의 `k=7/4` 일반 사례와 달리 배제 경계 `k=5/3`(f=(x−1)(x−3), x=1 근)과 포함 경계 `k=2`(f=(x−2)², x=2 중근)를 함께 보여 주며 기준선 x=1을 두 패널에 둔다. 풀이는 `5/3<k≤2`; 답의 a+b=11/3. 문제 P에는 경계값·해설 보조선을 선공개하지 않음.
2. `archive/tools/geometry-equation/production/plans/23_순천고_1학기_중간_고1_기출/q11-solution.plan.json`: `composite-panels-v1`에서 이어진 절댓값 함수 `|x−2|`의 두 패널. `m=1/4`는 꼭짓점 x=2에서만, `m=1`은 오른쪽 가지와 평행하여 왼쪽 x=1/2에서만 만남. 따라서 두 교점의 매개변수 범위 `1/4<m<1`의 양끝을 제외하는 이유를 기존 일반 예시보다 명확히 나타낸다. P에는 정답 범위를 공개하지 않음.
- 원문 연속 `sourceQuote` 길이 **2/2 유효(12~40자)**, 문제 본문 직접 대조 **2/2 PASS**. `sourceConditions[].mappedTo` 실재 JSON 값 매핑 **13/13 PASS**. `newVisualInformation` 기존 그림과 다른 실질 보강 **4/4 PASS**. composite 각 패널의 실효 수식·근·개수와 계산을 독립 검산. 엔진 capability는 실제 AUTHOR_GUIDE의 지원 계약을 따르고, 수직선·통계의 `sourceQuote` 불허 계약을 이 두 graph/composite plan에 잘못 일반화하지 않았다.

## 4. 공식 검사와 미실행 경계

- 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow` ⇒ **OK 2 / FAIL 0 / SKIP 0**.
- 공식 같은 lint full (Python model·MathJax prepare 포함) ⇒ **OK 2 / FAIL 0 / SKIP 0**. 부분 체크아웃에서 필요한 원본 엔진·`pipeline-core`·`past-exam-pipeline`·`visual_engine`·원본 계약 파일을 완화 없이 복원했으며, 초기 의존성 누락 에러는 plan 결함으로 속이지 않았다. 읽기 전용 잠금 `NotoSansKR.ttf`의 SHA-256 = `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`; 기존 공유 읽기 전용 node dependency cache를 환경변수로 지정해 full lint를 재실행했다.
- `git diff --check` 및 `git diff --cached --check`는 **커밋 직전 별도 확인 대상**. 신규 **5파일**(각 2개 VISUAL_AUDIT + 공식 plan, 운영 감사서) 외 다른 파일을 변경하지 않는다.
- 사용자 지정 `PLAN_ONLY`: 신규 SVG 렌더, SVG/PNG 생성, 원본 PNG 대체, 실제 렌더 실패 복구, PC·390px·A4·인쇄·학생 화면·픽셀/시각 패리티, 학생 게시 **전부 `NOT_RUN`**. 기존 PNG 세 장 열람과 SVG 구조 검사는 실제 새 SVG 시각 PASS가 아니다. 본 PR은 **plan과 독립 감사 산출물만** main 반영하며 실제 학생 화면 출고가 아니다.
- PR 번호·병합 커밋·remote main 개별 blob SHA: PR 병합 후 외부 보고에서 확정한다. CI, Pages와 학생 배포는 이번 범위 밖이다.

## 5. 다음 사이클 후보 및 인계

1. `archive/exams/original/high/h1/1mid/23_순천여고_1학기_중간_고1_기출.js` — main에 JS 존재, 현행 해당 공식 executable plan 및 같은 운영 감사서 없음. 열린 조회 성공 PR의 동일 stem은 #1405 별도 4-slot만 확인됨.
2. `archive/exams/original/high/h1/1mid/23_여천고_1학기_중간_고1_기출.js` — main에 JS 존재, 현행 해당 공식 executable plan 및 같은 운영 감사서 없음. 열린 조회 성공 PR의 동일 stem은 #1405 별도 4-slot만 확인됨.

2023 여수여고는 **열린 #1985가 원본 JS와 SVG·설정 5개를 변경하는 중**이므로 다음 우선 두 건에서 제외한다. 다음 작업자는 fresh main과 열린 PR 파일 목록(특히 #956의 422 예외), 실제 현재 문항/그림/공식 plan 및 기존 감사 경로를 다시 확인한 뒤 정확히 두 시험지를 선정한다. 결과가 바뀌면 대체한다.
