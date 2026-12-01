# 2026 왕의중 중2 1학기 기말 유사 — P/S PLAN_ONLY 원격 감사 (2026-12-01)

- 범위: `archive/exams/similar/middle/m2/1final/26_왕의중_1학기_기말_중2_유사.js` (Git blob `53cb9afd0b5238dbc06247e502a41250315728d5`), 최신 확인 main `391de7fd4d5913bae7738c80f47f225aab6601b7`. 정확히 q01–q24, **24문항 / 48 P/S축**, 모든 qid 연속, `standardCourse=중2`, `curriculum=2022`, 원문/보기(해당)/정답/해설 누락 0.
- 규칙 실물: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`; 실제 `production/AUTHOR_GUIDE.md` blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164` 확인. 문제에 정답·풀이로 도출한 좌표를 미리 보이지 않고, 해설 그림은 결정적 수학 관계를 실제 그려지는 필드로 검증해야 한다.
- **KEEP 2 / EXEMPT 37 / PLAN_REVIEW 9**, 새 공식 제작 plan JSON **0**. `PLAN_REVIEW`는 제작 대기 명세이지 JSON/lint/PARITY PASS가 아니다.
- 기존 `image` 참조 0개, `solutionImage` 참조 2개. 기존 해설 SVG의 GitHub 파일 존재·root/role/img/title/desc/aria/ID/닫힘 **문자열 검사**, 모든 이미지 **원형 보존**. XML 독립 파싱 및 점·직선/영역의 정적 DRAWN_FEATURE_PARITY **NOT_RUN**. 기존 해설 SVG blob SHA: `931edbc1f6172e455ca28de3960bd5aee5a4ec0d`, `97ee0c1eba2427fcace94c59db87978abfac1cc0`.
- 공식 production 정확 stem 디렉터리 main **404**, 기본 `qNN-problem.plan.json`/`qNN-solution.plan.json` 및 참조 S의 `.followup.plan.json` 후보 404. JS 인접 `_plans`는 공식 제작 plan에서 제외.
- 본문·정답·풀이를 qid마다 직접 비교하고 별도의 JS 수치/관계식 **24/24 참**. 이는 공식 저장소 테스트가 아닌 원격 데이터 기반 보조 검산이며, 모든 기하·그래프·원본 시각 패리티를 대체하지 않는다.

## 전 문항 P/S 독립 감사 및 수학 논거

| qid | 문제 P축 | 해설 S축 | 수학·정답 대조 |
| --- | --- | --- | --- |
| q01 | EXEMPT — 정수방정식 자연수해 세기 | EXEMPT — (2,8),(4,5),(6,2) 세 순서쌍 | 3개, ④ |
| q02 | EXEMPT — 순서쌍 (1,-2)를 보기 네 시스템에 대입 | EXEMPT — ㄱ·ㄷ만 두 식 모두 만족 | ㄱ·ㄷ, ② |
| q03 | EXEMPT — 두 식이 명시되어 교점을 선공개하지 않음 | KEEP — 기존 q03-solution.followup.svg 보존, 해 (2,3) | x+y=5, ⑤ |
| q04 | EXEMPT — 분모·소수 제거 계산 | EXEMPT — x=4,y=3 ⇒ 2x+y=11 | 11, ④ |
| q05 | EXEMPT — 잘못 읽은 m,n의 값에서 계수 도출 | EXEMPT — a=2,b=3,m=11,n=5; 참해 (4,1) | x+y=5, ③ |
| q06 | EXEMPT — 증감률 연립 | EXEMPT — 남300·여300에서 증가분 15 | 300명, ② |
| q07 | EXEMPT — 함수 여부 네 문장 판단 | EXEMPT — 작은 홀수 개수와 7개 가격만 함수 | ㄷ·ㄹ, ⑤ |
| q08 | EXEMPT — 단일 함숫값 | EXEMPT — -8+12=4 | 4, ④ |
| q09 | EXEMPT — 이동량 k가 미정, 그래프 숫자 선공개 금지 | PLAN_REVIEW — 직선 y=2x-5와 이동 y=2x+2, (-3,-4) 표기 | k=7, ① |
| q10 | EXEMPT — 두 직선의 기울기 비교는 텍스트로 가능 | KEEP — 기존 q10-solution.followup.svg 보존, a=8 | a=8, ③ |
| q11 | EXEMPT — 선택지로 그래프 특성 읽기 | PLAN_REVIEW — 절편 4와 기울기 -2/3, 사분면 및 Δx=6일 때 Δy=-4 | 틀린 설명 ⑤ |
| q12 | EXEMPT — 미정 a의 직선을 정확 값으로 그리면 답 공개 | PLAN_REVIEW — 두 직선과 x축이 이루는 삼각형, 절편 -8/a,2 및 높이8 | a=2, ① |
| q13 | EXEMPT — 한 점·기울기 방정식 | EXEMPT — b=-7 | y=3x-7, ③ |
| q14 | EXEMPT — 기울기 5/3, y절편4가 텍스트로 충분 | EXEMPT — y=(5/3)x+4 | ① |
| q15 | EXEMPT — y축 수직 조건=수평 | EXEMPT — 3a-2=a+4 ⇒ a=3 | a=3, ③ |
| q16 | EXEMPT — 사분면 통과가 계수 부호를 암시하므로 입력 그림으로 정답 선공개 금지 | PLAN_REVIEW — 1·2·3사분면 지나는 양의 기울기와 양의 y절편으로 a>0,b<0 설명 | a>0,b<0, ② |
| q17 | PLAN_REVIEW — 두 직선의 주어진 절편과 좌표축만, 선택지 연립방정식 미표시 | PLAN_REVIEW — y=-x+8와 y=x+2를 선 표시하여 교점 관계 | x+y=8, x-y=-2, ① |
| q18 | EXEMPT — 두 매개변수 a,b가 미정 | PLAN_REVIEW — 일치·평행·한 점 교차 세 경우를 실제 그래프 패널로 분리 | 옳지 않은 ④ |
| q19 | EXEMPT — 미정 직선 y=ax+2의 기울기 후보 답 노출 금지 | PLAN_REVIEW — a=3,-1,-3 각 평행/삼중교점의 퇴화 경우 그림 | 합 -1, ② |
| q20 | EXEMPT — 두 물통 함수 비교는 텍스트 충분 | EXEMPT — 8분에 같고 B가 빨리 감소 | 옳은 ⑤ |
| q21 | EXEMPT — 거리·시간 연립방정식 | EXEMPT — A1200m·B1600m 합2800, 시간60분 | A1200m,B1600m |
| q22 | EXEMPT — 틀리게 그린 두 직선의 두 점만 발문에 명시 | PLAN_REVIEW — 두 오독 그래프로 a=3,b=6 유도, 실제 y=3x+6의 x절편 -2 | -2 |
| q23 | EXEMPT — 단가와 수량 관계만 | EXEMPT — y=5x+4000, x1200이면10000 | 10000원 |
| q24 | EXEMPT — 두 방정식 비례계수·정수쌍 나열 | EXEMPT — 무수히 많음 (2,3), 해없음 곱6의 나머지 7쌍 | A=6,B=7 |

## 신규 plan 후보: 출처 인용·실제 표시 요구

각 `sourceQuote`는 현재 JS의 `content`에서 **연속된 원문 12~40자**로 뽑은 후보이다. 아직 유효 plan JSON이 아니며 아래 `mappedTo`도 capability 계약에 따라 실제 필드 경로로 확정해야 한다. `newVisualInformation`은 도형에 **실제로** 표시할 관계이고, 메타데이터나 캡션만으로 `DRAWN_FEATURE_PARITY=PASS`를 선언하지 않는다. 특히 P축은 정답·계산으로 얻은 교점과 경계값 선공개를 금지한다.

| 축 / 예상 제작 파일 | sourceQuote 원문 후보 | mappedTo 계획 경로 후보 | newVisualInformation 및 정적 패리티 요구 |
| --- | --- | --- | --- |
| q09-S / `q09-solution.plan.json` | `일차함수 $y = 2x - 5$의 그래프를 $y$축의 방향으로` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 직선 y=2x-5와 이동 y=2x+2, (-3,-4) 표기 |
| q11-S / `q11-solution.plan.json` | `다음 중 일차함수 $y = -\frac{2}{3}x + 4$의 그래프에` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 절편 4와 기울기 -2/3, 사분면 및 Δx=6일 때 Δy=-4 |
| q12-S / `q12-solution.plan.json` | `두 일차함수 $y = ax + 8$, $y = -4x + 8$의` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 두 직선과 x축이 이루는 삼각형, 절편 -8/a,2 및 높이8 |
| q16-S / `q16-solution.plan.json` | `일차방정식 $ax + by + 1 = 0$의 그래프가 제$1, 2,` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 1·2·3사분면 지나는 양의 기울기와 양의 y절편으로 a>0,b<0 설명 |
| q17-P / `q17-problem.plan.json` | `직선 $l$은 두 점 $(8, 0), (0, 8)$을 지나고, 직선` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 두 직선의 주어진 절편과 좌표축만, 선택지 연립방정식 미표시 |
| q17-S / `q17-solution.plan.json` | `직선 $l$은 두 점 $(8, 0), (0, 8)$을 지나고, 직선` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | y=-x+8와 y=x+2를 선 표시하여 교점 관계 |
| q18-S / `q18-solution.plan.json` | `연립방정식 $\begin{cases} -x + 3y = -3 \\ ax` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 일치·평행·한 점 교차 세 경우를 실제 그래프 패널로 분리 |
| q19-S / `q19-solution.plan.json` | `두 직선 $y = 3x - 4$, $y = -x$와 직선 $y = ax` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | a=3,-1,-3 각 평행/삼중교점의 퇴화 경우 그림 |
| q22-S / `q22-solution.plan.json` | `일차함수 $y = ax + b$의 그래프를 그리는데 현우는 $y$절편을` | `graphPlan / graphPlan.overlays` (구체 경로 미확정) | 두 오독 그래프로 a=3,b=6 유도, 실제 y=3x+6의 x절편 -2 |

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

## 2026-12-01 후속: q18-S·q19-S 경우별 분리 보완

- 위 STATIC_PARTIAL은 수정 전 시점의 기록이다. q18-S를 일치(a=-2,b=6) / 평행(a=-1,b=3) / 교점 P(9,2) 교차(a=0,b=-3) 세 개 PLANE_FIGURE_v1 패널로, q19-S를 a=3 첫째 평행 / a=-1 둘째 평행 / a=-3 공점 P(1,-1) 세 개 패널로 각각 작성했다. composite-panels-v1, planeMarks.parallels 및 3-16절 공식 골든을 참조했다. 독립 3패널 렌더·레이아웃 성공은 미검증이다.
- 두 plan 정적 구조·수학 검사 41/41, 총 19 plan 핵심 수학 19/19, sourceQuote 53/53, mappedTo 97/97, newVisualInformation 19/19 자체 대조 일치. 실제 제작 JSON 원격 readback 2/2 exact(q18 ab1653864bc2b1a045c27504a5ba18114dbb63d4, q19 871155260ab670265d107bba29d749bedb734411). current main과 Draft의 AUTHOR_GUIDE blob은 0eadbdb50f12626b903024fb0b6ea43fc7c43164로 동일. 정적 필드·수학 검토이지 실제 SVG DRAWN_FEATURE_PARITY PASS는 아니다.
- 공식 shallow/full lint·관련 비렌더 Node 테스트·독립 SVG observer·전체 출력 패리티·git diff --check 및 cached diff는 ENV_BLOCKED/NOT_RUN. 재사용 가능한 현 세션 Git 체크아웃이 없고 약 17GB 여유가 신규 worktree 20GB 지침에 못 미친다. 이전 sparse checkout canonical.mjs 결손을 해결한 승인된 의존 경로도 없다. 거절·취소된 접근은 재시도·우회하지 않음. 엔진 capability/레이아웃 수용은 NOT_DETERMINED, 임의 ENGINE_CAPABILITY_PENDING 확정 없음.
- 검증 완료 전 Draft #4041 유지/ready·merge·main blob 검증 NOT_RUN. 다른 Draft·OPEN·WIP, #956 EVIDENCE_DEBT, #4032 왕운중 q22 A–P–Q–C 점 순서 유지. 엔진·SVG/PNG·JS·학생 화면·인쇄·배포 무변경.
