# 2022 복성고·순천여고 고1 1학기 중간 기출 SVG production PLAN_ONLY 감사 (2026-11-30)

## 범위·최신 상태·충돌 검토

- **정확히 두 시험지:** archive/exams/original/high/h1/1mid/22_복성고_1학기_중간_고1_기출.js(22문항, 수학(상)), 22_순천여고_1학기_중간_고1_기출.js(23문항, 수학(상)). 합계 **45문항/90 P·S축**. 직전 2022 매산고·매산여고는 #3939 MERGED(merge 41d6cfde22fa4c39ca13f7705926e4331b041cc6)로 검증된 완료 범위이며 재작업 0.
- 시작 원격 main **6e071ed3fc3beeaafe751675ca807ca715a5bae3**. 작업 도중 main이 **81e8d0b932c5897d14c5aa9809632fcf5bce9d23**로 전진하여 이 버전과 최초 버전 사이 두 대상의 JS 및 공식 plan 폴더 변경 경로 **0**을 재확인. PR 작성·병합 직전 최신 main 재확인은 별도 필요.
- 착수 열린 PR **192건**, 변경 파일 목록 실제 조회 성공 **191건**, 합계 **4,002경로/고유 3,815경로**. 대상 JS·연결 이미지·공식 production plan·이번 감사서 직접 충돌 **0**. **#956은 목록 조회가 422 diff not_available/too long으로 실패해 EVIDENCE_DEBT**이며 이를 192/192 성공으로 적지 않는다. API가 제공한 나머지 191건의 경로 검증과 별도 경로 재검은 해당 예외의 완전한 대체가 아니다.
- **#1405**는 두 시험지 및 다음 후보의 archive/data/item-4slot/original/.../*.4slot.json을 변경하는 **4-slot 메타**로, 공식 production/plans/<stem> 실행형 plan과 별개. **#1985**는 열린 Draft이며 23_여수여고 고1 중간 JS·문제 SVG 및 관련 config 변경 경로가 실제 존재하므로 여수여고는 충돌 후보에서 제외; 이번 2022 두 학교의 직접 경로는 변경 0. **#3930**은 열린 Draft, 변경 경로 6개(배포·테스트)로 이번 시험지/plan과 직접 충돌 0.
- 착수 시 두 대상의 공식 production/plans/<stem> qNN-*.plan.json과 VISUAL_AUDIT.md **없음**. 순천여고 원본 JS 옆의 _plans/q18-readable-v3.visual.json은 레거시 시각 메타로, production plan이 아님. 기존 exam-figure-ledger는 운영 장부다.
- 실제 읽은 지침: AGENTS.md, archive/AGENTS.md, docs/agents/visual-svg.md, common.md, git-evidence.md, outcome-method-review.md, typebank-figure-plan-execution.md 및 archive/tools/geometry-equation/production/AUTHOR_GUIDE.md의 number-line-figure-v1·construction-spike-v1/PLANE_FIGURE_v1 계약.
- 변경 범위: **실행형 JSON 2 + VISUAL_AUDIT.md 2 + 본 운영 감사서 1 = 신규 5파일**. 기존 JS·PNG·SVG·엔진·4-slot·레거시·타 PR·Windows 큐 수정 0.

## 45문항·90축 독립 판단 및 수학 검산

| 학교 | 문제 P REQUIRED(기존) | 문제 P EXEMPT | 해설 S BENEFICIAL(기존) | 해설 S BENEFICIAL(신규 plan) | 해설 S EXEMPT | 합계 |
|---|---:|---:|---:|---:|---:|---:|
| 복성고 | 0 | 22 | 10 | 1(q08) | 11 | 22문항/44축 |
| 순천여고 | 5 | 18 | 9 | 1(q10) | 13 | 23문항/46축 |
| **합계** | **5** | **40** | **19** | **2** | **24** | **45문항/90축** |

- 전 문항 문제 P·해설 S의 **서로 다른 근거와 수학 결과**는 [복성고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/22_복성고_1학기_중간_고1_기출/VISUAL_AUDIT.md) 22행 및 [순천여고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/22_순천여고_1학기_중간_고1_기출/VISUAL_AUDIT.md) 23행에 기록. **미판정 0 / BLOCKED 0 / 내용 모순 확인 0**. 모든 답·해설은 실제 현행 JS와 대조하고 해당 수학 관계를 다시 계산했으며, 인수분해·매개변수·경우분리 등 어려운 식은 SymPy와 별도 계산으로 교차검산했다.
- 복성고 q08은 AB=4의 비례 반례를 A=0, B=4, P=3, Q=6으로 계산. 내분 AP:PB=3:1, 외분 BQ:QA=1:3이며 P≠Q. ㄱ만 참. 이 위치 차이는 글보다 두 수직선이 유익해 해설 plan 추가. 순천여고 q10은 (a+2b)(a²+b²−c²)의 정확한 항등 전개와 a,b>0을 확인. 양의 3:4:5 **예시**로 직각 C, a·b 직각변, c 빗변의 관계만 표현한다.
- 현재 JS에서 연결된 **24/24 자산 실재**: 복성고 S SVG 10, 순천여고 P PNG 4+P SVG 1+S SVG 9. 연결 SVG **20/20 XML·title·desc** 정적 확인. 기존 PNG **4/4 실물 열람**: q16 원과 내접 직사각형, q19 포물선·직선·수선, q20 가격·판매량 표 행, q21 이차함수 x절편 −3·1의 원시 정보 일치. 순천여고 q18 P SVG는 XML·메타·문구를 정적 대조했으나 새 이미지 렌더는 하지 않았다.
- 현행 순천여고의 문제 이미지 5개 imageAlt/imageCaption 공백은 기존 접근성 후속 항목으로 기록(이번 JS 불변 계약으로 수정 0). 기존 SVG XML 구문 PASS는 실제 조판·가독성·픽셀 패리티 승인과 다르다.
- 원시 PDF 전체가 이번 체크아웃에 제공되지 않아 PDF 실바이트 원문 비교는 **EVIDENCE_DEBT**. 기존 현행 JS·연결 자산의 내용과 수학 검산은 실제 수행했다.

## 신규 plan·계약 검증

| 시험지/qid | capability, 실제 그리는 정보 | 원문 인용 계약 | sourceConditions·mappedTo | 정적 DRAWN_FEATURE_PARITY |
|---|---|---|---|---|
| 복성고 q08 S | number-line-figure-v1: POINTS 2행, A=0/B=4, 내분 P=3, 외분 Q=6 | JS solution의 정확한 24자 인용은 VISUAL_AUDIT에 보존; 이 capability는 최상위 sourceQuote 미지원 | 조건 3, 실제 경로 8 | **PASS** — 양쪽 비 및 점 순서 독립 계산, 예시값 표시 |
| 순천여고 q10 S | construction-spike-v1/PLANE_FIGURE_v1: sBC(a), sCA(b), sAB(c), C 직각 | JSON sourceQuote 현행 solution 연속 정확 37자, **PASS** | 조건 3, 실제 경로 11 | **PASS** — CA·CB 내적 0, 길이 3·4·5, c는 직각 맞은편 |

- 신규 JSON 구문 **2/2**, sourceConditions **6/6**, mappedTo 실제 표시 경로 **19/19**, caption·accessibilityDescription·newVisualInformation **2/2**. 문제축 신규 그림 **0**, 따라서 풀이 답 선공개 **0**. S 그림은 풀이 결정적 관계를 드러내되 원문에 없는 수치를 실제 조건이라고 주장하지 않는다.
- 공식 node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <두 plan>: **OK 2, FAIL 0, SKIP 0**.
- 같은 공식 plan-lint.cjs --json <두 plan>(full): **OK 2, FAIL 0, SKIP 0**. 처음에는 체크아웃에 필요한 공용 모듈, 이후 고정 NotoSansKR.ttf가 없어 불가했으나 sparse 의존성 복원과 현행 production/setup-spikes.mjs 공식 잠금 의존성 설치 후 두 plan을 다시 검증하여 최종 PASS.
- 정적 검사에서 그려지는 필드와 조건·사분면/비/직각·수학을 대조한 것이며, 실제 SVG 픽셀·라벨 충돌 검사는 수행하지 않았다. **ENGINE_CAPABILITY_PENDING 0**(정적 계약상 미지원 발견 없음), 렌더 시 문제가 생기면 재검수 필요.

| 단계 | 상태 |
|---|---|
| 신규 SVG 렌더 / 신규 PNG / Chromium | **NOT_RUN** — 사용자 PLAN_ONLY |
| 학생 문제·해설 PC / 390px / A4 / 실제 인쇄 | **NOT_RUN** — 사용자 PLAN_ONLY |
| 신규 SVG 학생 JS 연결·배포·학생 화면 / 픽셀 패리티 | **NOT_RUN** — 사용자 PLAN_ONLY |
| 원본 PDF 실바이트 대조 | **EVIDENCE_DEBT** — 직접 증거 없음 |
| PR·main 병합 / 원격 파일별 blob SHA | 본 문서 작성 시점에는 아직 미실행. PR 완료 보고에서 GitHub 원격으로 직접 확인할 것 |

## 다음 1사이클 후보 (이번 수정 없음)

1. archive/exams/original/high/h1/1mid/22_제일고_1학기_중간_고1_기출.js — 22문항, 현행 JS의 standardCourse는 **공통수학1**(실제 문항별 표기를 그대로 검증할 것).
2. archive/exams/original/high/h1/1mid/22_팔마고_1학기_중간_고1_기출.js — 22문항, 현행 JS의 standardCourse는 **수학(상)**.

이번 main 및 열린 PR 191건의 실제 변경 경로에서 두 후보의 원본 JS·공식 production plan 직접 충돌 0. #1405의 두 후보 4-slot 메타 행은 공식 plan과 별개. 착수 시 공식 계획·완료 감사는 0. 다음 작업은 최신 main/열린 PR 전체·#956 예외를 다시 조회하고 충돌/완료면 적격한 다른 시험지로 대체해 정확히 두 시험지만 처리한다.
