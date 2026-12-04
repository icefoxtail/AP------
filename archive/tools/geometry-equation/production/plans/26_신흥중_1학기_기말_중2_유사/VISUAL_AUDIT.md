# 2026 신흥중 중2 1학기 기말 유사 — P/S PLAN_ONLY 원격 감사 (2026-12-01)

- 범위: `archive/exams/similar/middle/m2/1final/26_신흥중_1학기_기말_중2_유사.js` (Git blob `2f5c06706cf53c9a4f2dac3f44af5ae7dbf90c1c`), 최신 확인 main `391de7fd4d5913bae7738c80f47f225aab6601b7`. 정확히 q01–q23, **23문항 / 46 P/S축**, 모든 qid 연속, `standardCourse=중2`, `curriculum=2022`, 원문/보기(해당)/정답/해설 누락 0.
- 규칙 실물: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`; 실제 `production/AUTHOR_GUIDE.md` blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164` 확인. 문제에 정답·풀이로 도출한 좌표를 미리 보이지 않고, 해설 그림은 결정적 수학 관계를 실제 그려지는 필드로 검증해야 한다.
- **KEEP 2 / EXEMPT 34 / PLAN_REVIEW 10**, 새 공식 제작 plan JSON **0**. `PLAN_REVIEW`는 제작 대기 명세이지 JSON/lint/PARITY PASS가 아니다.
- 기존 `image` 참조 0개, `solutionImage` 참조 2개. 기존 해설 SVG의 GitHub 파일 존재·root/role/img/title/desc/aria/ID/닫힘 **문자열 검사**, 모든 이미지 **원형 보존**. XML 독립 파싱 및 점·직선/영역의 정적 DRAWN_FEATURE_PARITY **NOT_RUN**. 기존 해설 SVG blob SHA: `984629bedeb766cfc96aa47ed5f1c773e5fb6cb8`, `437b942ed19a5be9242bccb55e3fc836c9504849`.
- 공식 production 정확 stem 디렉터리 main **404**, 기본 `qNN-problem.plan.json`/`qNN-solution.plan.json` 및 참조 S의 `.followup.plan.json` 후보 404. JS 인접 `_plans`는 공식 제작 plan에서 제외.
- 본문·정답·풀이를 qid마다 직접 비교하고 별도의 JS 수치/관계식 **23/23 참**. 이는 공식 저장소 테스트가 아닌 원격 데이터 기반 보조 검산이며, 모든 기하·그래프·원본 시각 패리티를 대체하지 않는다.

## 전 문항 P/S 독립 감사 및 수학 논거

| qid | 문제 P축 | 해설 S축 | 수학·정답 대조 |
| --- | --- | --- | --- |
| q01 | EXEMPT — 자연수 조건과 방정식만으로 유일한 순서쌍 판단 | EXEMPT — y=1일 때 (3,1)만 자연수 | (x,y)=(3,1), ③ |
| q02 | EXEMPT — 함숫값 대입 단일식 | EXEMPT — 3a+9=3 ⇒ a=-2 | a=-2, ② |
| q03 | EXEMPT — 선택지 기울기 비교, 추가 그림은 선택지의 재현 | EXEMPT — Δy/Δx=-12/4=-3 | 기울기 -3, ④ |
| q04 | EXEMPT — (3,0)과 y축 평행 조건은 문자로 완결 | PLAN_REVIEW — 수직선 x=3을 좌표축에 나타내 방향 확인 | x=3, ① |
| q05 | EXEMPT — 네 함수의 기울기 부호를 보기로 명시 | EXEMPT — 음의 기울기 ㄴ·ㄹ | ㄴ·ㄹ, ④ |
| q06 | EXEMPT — 두 일차방정식의 소거 | EXEMPT — y=3, x=4, 합 7 | a+b=7, ③ |
| q07 | EXEMPT — 함수 판별 설명만으로 충족 | EXEMPT — 정사각형 둘레와 공책 가격만 함수 | ㄴ·ㄹ, ③ |
| q08 | EXEMPT — 미정 매개변수 직선을 숫자로 미리 그리면 답 노출 우려 | PLAN_REVIEW — 교점 없음=평행한 서로 다른 직선, 기울기 비교 | a=9, ② |
| q09 | EXEMPT — 미정 k값을 미리 점으로 표시하지 않음 | KEEP — 기존 q09-solution.followup.svg 보존, 원문 k=8 대조 | k=8, ⑤ |
| q10 | EXEMPT — 주어진 두 일차함수의 교점이 문항 정답이라 선공개 방지 | KEEP — 기존 q10-solution.followup.svg 보존, 교점 (3,-3) | (3,-3), a+b=0, ⑤ |
| q11 | EXEMPT — 두 연립방정식의 공통 해 대입 | EXEMPT — 공통 해 (1,-2), a=-3, b=-1 | a+b=-4, ① |
| q12 | PLAN_REVIEW — 주어진 두 그래프와 좌표축만, 제3의 기울기·답선 금지 | PLAN_REVIEW — 각 절편 (6,0),(0,3) 연결해 기울기 -1/2 설명 | 기울기 -1/2, ② |
| q13 | EXEMPT — 평행이동량은 발문 텍스트로 충분 | PLAN_REVIEW — 기존 직선과 위로 6 이동한 직선, (k,2) 관계 | k=-3, ④ |
| q14 | EXEMPT — 두 점 좌표만으로 기울기 계산 가능 | EXEMPT — m=2/3, b=11/3, f(1)=13/3 | f(1)=13/3, ① |
| q15 | EXEMPT — 높이에 따른 온도 단일 선형관계 | EXEMPT — 20-6×1.8=9.2 | 9.2°C, ② |
| q16 | EXEMPT — x:y=3:2 대입 소거 | EXEMPT — x=9,y=6,a=21 | a=21, ① |
| q17 | EXEMPT — 정수 인원 수를 연립방정식으로 구함 | EXEMPT — 교통카드16명·현금9명, 차 7 | 7명, ⑤ |
| q18 | PLAN_REVIEW — 주어진 두 직선 y=-2x+15, y=x/2 및 x=2만 그리며 교점·넓이는 미표시 | PLAN_REVIEW — 교점 (6,3),(2,11),(2,1), 밑변10·높이4 표시 | 넓이 20, ④ |
| q19 | EXEMPT — 선분과 미정 기울기 a의 범위를 문제 그림에 먼저 제시하지 않음 | PLAN_REVIEW — 선분 AB와 경계 기울기 a=2,8를 구분해 교점 유무 확인 | a=2,…,8, 7개, ③ |
| q20 | EXEMPT — 무수히 많은 해의 계수조건 비교 | EXEMPT — a=3,b=14 | a+b=17, ⑤ |
| q21 | EXEMPT — 소거로 해를 찾는 서술형 | EXEMPT — x=4,y=2를 양쪽 식에 대입 | (4,2) |
| q22 | EXEMPT — 두 일자의 수치만 주어진 문장 | PLAN_REVIEW — (15,420),(25,400) 선형 감소, y=150 교점은 S에만 | y=-2x+450, 150일 |
| q23 | EXEMPT — 매개변수 a,b가 결정 전이라 P 도형이 답을 내포 | PLAN_REVIEW — 세 직선의 삼각형과 AB=15·높이24, a=5,b=115 | AB=15, a=5, b=115 |

## 신규 plan 후보: 출처 인용·실제 표시 요구

각 `sourceQuote`는 현재 JS의 `content`에서 **연속된 원문 12~40자**로 뽑은 후보이다. 아직 유효 plan JSON이 아니며 아래 `mappedTo`도 capability 계약에 따라 실제 필드 경로로 확정해야 한다. `newVisualInformation`은 도형에 **실제로** 표시할 관계이고, 메타데이터나 캡션만으로 `DRAWN_FEATURE_PARITY=PASS`를 선언하지 않는다. 특히 P축은 정답·계산으로 얻은 교점과 경계값 선공개를 금지한다.

| 축 / 예상 제작 파일 | sourceQuote 원문 후보 | mappedTo 계획 경로 후보 | newVisualInformation 및 정적 패리티 요구 |
| --- | --- | --- | --- |
| q04-S / `q04-solution.plan.json` | `다음 중 점 $(3, 0)$을 지나고 $y$축에 평행한 직선을 그래프로` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 수직선 x=3을 좌표축에 나타내 방향 확인 |
| q08-S / `q08-solution.plan.json` | `두 일차방정식 $ax - 3y = 6$, $-6x + 2y = 5$의` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 교점 없음=평행한 서로 다른 직선, 기울기 비교 |
| q12-P / `q12-problem.plan.json` | `일차함수 $y = \frac{1}{2}x - 3$의 그래프와 $x$축` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 주어진 두 그래프와 좌표축만, 제3의 기울기·답선 금지 |
| q12-S / `q12-solution.plan.json` | `일차함수 $y = \frac{1}{2}x - 3$의 그래프와 $x$축` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 각 절편 (6,0),(0,3) 연결해 기울기 -1/2 설명 |
| q13-S / `q13-solution.plan.json` | `함수 $y = \frac{2}{3}x - 2$의 그래프를 $y$축의` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 기존 직선과 위로 6 이동한 직선, (k,2) 관계 |
| q18-P / `q18-problem.plan.json` | `세 일차방정식 $y = -2x + 15$, $y =` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 주어진 두 직선 y=-2x+15, y=x/2 및 x=2만 그리며 교점·넓이는 미표시 |
| q18-S / `q18-solution.plan.json` | `세 일차방정식 $y = -2x + 15$, $y =` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 교점 (6,3),(2,11),(2,1), 밑변10·높이4 표시 |
| q19-S / `q19-solution.plan.json` | `일차함수 $y = ax + 2$의 그래프가 두 점 $A(2, 18)$,` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 선분 AB와 경계 기울기 a=2,8를 구분해 교점 유무 확인 |
| q22-S / `q22-solution.plan.json` | `[서술형 2] 방향제의 양이 일정한 속력으로 줄어들어 개봉한 지` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | (15,420),(25,400) 선형 감소, y=150 교점은 S에만 |
| q23-S / `q23-solution.plan.json` | `[서술형 3] 수 $a, b$ (단, $a > 0$)에 대하여` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 세 직선의 삼각형과 AB=15·높이24, a=5,b=115 |

## 검증·접근·보존 경계

- 원격 열린 PR **200개** 중 **199개** 실제 파일 경로 **4,098개** 조회: 정확한 본 stem 직접 변경 경로 0. PR #956 changed-files API는 GitHub `422 diff_not_available`로 **EVIDENCE_DEBT / OPEN** 유지, 따라서 200/200 완전 무충돌은 선언하지 않음.
- 최초 제시된 2026 2mid 신흥중·왕운중은 **PR #3746 JS+reviewed SVG/plan 직접 충돌**로 교체. 2026 2mid 왕의중도 #3746, 팔마중은 #3907·#3878과 겹침. 기존 감사 완료/미완료 2mid 라인을 재선정하지 않고 동일 중2의 2026 1final로 범위를 바꾼 이유를 운영 감사서에 기록.
- 공식 JSON 생성, 공식 `plan-lint.cjs --shallow` / full, 관련 Node 비렌더 테스트, 독립 graph/geometry observer, 전체 정적 DRAWN_FEATURE_PARITY, `git diff --check` / cached diff는 **ENV_BLOCKED / NOT_RUN**. 허용된 로컬 Git 체크아웃이 없으며 **이전 거절된 부분 체크아웃 복원은 재시도·우회하지 않음**.
- `ENGINE_CAPABILITY_PENDING`의 구체 공식 오류코드가 실행으로 확인된 경우 **0**; 엔진 미실행으로 실제 지원·표식 수용 여부 **NOT_DETERMINED**. 임의의 미지원 코드·가짜 PASS를 만들지 않음.
- 엔진 수정, 렌더·복구, SVG/PNG 생성/변경, JS 이미지 연결, 학생 화면·인쇄·배포 검증 **NOT_RUN (사용자 금지)**.
- 기존 #3964/#4014/#4017/#4020/#4023/#4029/#4032/#4035 및 타 작업과 기존 OPEN **보존**. 특히 #4032 2025 왕운중 q22 원본 점 순서 `A–P–Q–C` 및 역순 시 122° 반례는 이번 신규 2026 1final 작업과 혼동하지 않음.
- 본 감사는 실행 가능한 신규 공식 plan과 공식 lint가 없어 **Draft 유지 / 병합 금지**. 필요한 plan을 정확한 stem에 제작하고 shallow/full lint·비렌더 테스트·정적 표식 패리티·diff 검증이 모두 끝난 뒤 보호 병합 검토.


## 2026-12-01 후속 제작·검증 상태 (초기 감사 이후)

- 초기 감사의 `공식 plan JSON 0`은 **당시 상태**이며 현재 수치가 아니다. Draft #4041에 왕의중 기존 5개와 신흥중 신규 10개·왕의중 신규 4개, **총 19축/19개 실제 제작 JSON**이 존재한다. 이 중 왕의중 q11-S·q12-S는 증가량·밑변·높이를 실제 `overlays.segments`로 추가 보강하였다.
- 새 14축의 독립 수학 산식 재검산 **14/14 일치**(좌표·직선·절편·삼각형 넓이·경계 기울기·경우 분리·기울기/절편 재구성); 기존 5축의 원문 인용·매핑도 재확인. **19개 JSON 전체** `sourceConditions[].sourceQuote` 연속 원문 12~40자 **53/53**, `mappedTo` 실제 객체 경로 **88/88**, `newVisualInformation` **19/19** 정적 확인. 이는 공식 lint·최종 SVG 패리티 PASS를 뜻하지 않는다.
- P축 **신흥 q12-P, q18-P** 및 기존 **왕의 q17-P**는 계산된 미지 기울기·교점·넓이·정답 좌표를 annotation으로 선공개하지 않는다. S축의 교점·높이·기울기 등은 실제 그래프 점·선분 필드를 우선 사용했다.
- **STATIC_PARTIAL: 왕의 q18-S·q19-S.** 현행 plan은 세 경계 경우를 한 그래프에 색으로 구별한다. 최초 감사가 요구한 경우별 **분리 패널**은 아직 구현·검증하지 않았으므로 `DRAWN_FEATURE_PARITY=PASS`로 세지 않는다. 공식 렌더/관측기 결과가 없어 엔진 실패코드와 `ENGINE_CAPABILITY_PENDING` 여부는 **NOT_DETERMINED**이다. 나머지 17축도 렌더 필드에 대한 자체 정적 확인까지만 했고 엔진/관측기 PASS는 아니다.
- 공식 `plan-lint.cjs --shallow`, full lint, 관련 Node 비렌더 테스트, 독립 SVG observer, 전체 `DRAWN_FEATURE_PARITY`, `git diff --check`와 `git diff --cached --check`는 모두 **ENV_BLOCKED / NOT_RUN**. 이번 실행환경 `/workspace/scratch/d50317d9cfd1`에는 Git 체크아웃이 없고 남은 디스크는 약 **17GB**로 현행 워크트리 생성 전 권장 **20GB**보다 작다. 앞서 거절·취소된 부분 체크아웃/의존 파일 접근은 재시도·우회하지 않았다. 이전 sparse 환경의 `archive/tools/pipeline-core/canonical.mjs` 누락도 해결된 것으로 간주하지 않는다.
- GitHub 커넥터로 지정 Draft에만 작성하고 신규 14개에 대해 원격 JSON 내용 readback **14/14 MATCH**. 기존 왕의중 q11-S·q12-S 두 보강본도 원격 JSON 내용 readback **2/2 MATCH** (blob `21ecf0714e6fdfe2ebf3009b3b8ba15adac5acec`, `96d3e7ac94d73198e703cb3d2b2d165b0e61a83e`). 원격 GitHub 변경 경로·내용 검사는 공식 로컬 `git diff` 검사와 다르다. 조건 미충족이므로 **Draft 유지 / ready·merge·main blob 검증 NOT_RUN**.
- **범위 보존:** #956 `422 diff_not_available` EVIDENCE_DEBT, 기존 Draft·OPEN·타 작업, 특히 #4032 왕운중 q22의 **A–P–Q–C** 순서는 변경하지 않았다. 엔진·SVG/PNG·원본 JS·이미지 연결·학생 화면·인쇄·배포 작업 **NOT_RUN (금지)**.
