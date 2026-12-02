# 2023 연향중 중2 2학기 중간 유사 — P/S 독립 감사 (PLAN_ONLY·제한 환경)

- 기준: `archive/exams/similar/middle/m2/2mid/23_연향중_2학기_중간_중2_유사.js` at main `44dcec8c02ea31142996f7f9e9bfe486fa3bfde9`. 실제 `questionBank` 24문항(q01–q24), 문제·해설 48축, 전 문항 `standardCourse=중2`, `curriculum=2015`.
- 기존 P SVG 17개는 현행 JS 참조와 원격 자산 이름 일치. SVG의 루트·닫는 태그, `role=img`, `title`, `desc`, `aria-labelledby`의 실제 ID, element ID 중복 없음 확인(문자열 기반 정적 점검). XML 파서·픽셀·신규 SVG `DRAWN_FEATURE_PARITY` 검증은 **NOT_RUN**.
- 기존 S SVG 0개. 정확한 stem의 공식 `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/`는 main에서 404로 확인. JS 인접 `_plans`(17개)는 **레거시**로 보존하며 공식 plan으로 세지 않는다.
- 판정: `KEEP`은 기존 P SVG 유지, `EXEMPT`는 별도 SVG 없이 풀이 관계가 충분, `PLAN`은 작성된 공식 JSON 초안, `PLAN_REVIEW`는 후속 현행 엔진 도판 설계·lint가 필요한 후보로 **제작 완료를 뜻하지 않음**. P/S 개별 판단. 수학 검산은 각 문항의 현행 식·기하정리·보기와 대조했고 독립 자동 수학 테스트는 NOT_RUN.

| qid | 문제 P축 | 해설 S축·검산 |
| --- | --- | --- |
| 01 | KEEP — 기존 문제 SVG 보존 | EXEMPT — AD가 수직이등분선, PAB≡PAC; 일반적으로 AP≠BP; ② |
| 02 | KEEP — 기존 문제 SVG 보존 | PLAN — q02-solution.plan.json; t=∠ECF=17°, BAD=78−2t=44°; ④, 각 사슬 보조 그림 후보 |
| 03 | KEEP — 기존 문제 SVG 보존 | EXEMPT — ADE≡ACE, DE=EC=6, DB=6 → 넓이18cm²; ① |
| 04 | KEEP — 기존 문제 SVG 보존 | EXEMPT — OA=OB=5, OAC=22°, OAB=42° → 합47; ③ |
| 05 | KEEP — 기존 문제 SVG 보존 | EXEMPT — OBC=18°, BIC=126° → 합144°; ⑤ |
| 06 | KEEP — 기존 문제 SVG 보존 | EXEMPT — B+C=124°, A=56°; ② |
| 07 | EXEMPT — 문장만으로 충분 | EXEMPT — ①은 대각선 상호 이등분의 충분조건 아님(절대 '불가능' 아님) |
| 08 | PLAN — q08-problem.plan.json (공식 lint NOT_RUN) | EXEMPT — ADP+BCP=ABP+CDP → 21+15−19=17cm²; ④ |
| 09 | KEEP — 기존 문제 SVG 보존 | EXEMPT — AD=9, D=108°, C=72° → 합81; ③ |
| 10 | KEEP — 기존 문제 SVG 보존 | EXEMPT — EBC=62°, DEC=62°; ⑤ |
| 11 | PLAN — q11-problem.plan.json (공식 lint NOT_RUN) | EXEMPT — ABCD의 대각선 중점 E, EBI≡ECJ ⇒ 넓이 EBC=8cm²; ④ |
| 12 | EXEMPT — 문장만으로 충분 | EXEMPT — 한 직각 ⇒ 평행사변형→직사각형; ① |
| 13 | KEEP — 기존 문제 SVG 보존 | EXEMPT — BC:FG=3:4, DC:HG=3:4; ③ |
| 14 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 닮음비2:3, x=8,y=15, 합23; ② |
| 15 | EXEMPT — 문장만으로 충분 | EXEMPT — ABD∼ACB (SAS), BD:BC=1:2 → BC=8cm; ⑤ |
| 16 | KEEP — 기존 문제 SVG 보존 | EXEMPT — AB:10=10:25 → AB=4cm; ① |
| 17 | EXEMPT — 문장만으로 충분 | EXEMPT — 중점삼각형 둘레(14+20+17)/2=25.5cm; ④ |
| 18 | KEEP — 기존 문제 SVG 보존 | EXEMPT — DF:FE=BG:GC → x=10; DE:BC=AE:AC → y=6; 합16; ② |
| 19 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 평행선 비례로 a=8, b=15, 합23; ⑤ |
| 20 | KEEP — 기존 문제 SVG 보존 | EXEMPT — ∠CAD의 엇각은 ∠ACE, ∠ABC 아님; ③ |
| 21 | PLAN — q21-problem.plan.json, 수선발·직각·등변·주어진 길이 (공식 lint NOT_RUN) | EXEMPT — BD=12,CE=5 ⇒ AB²=12²+5²=169, 넓이169/2cm² |
| 22 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 외접 R=17/2, 내접 r=3 ⇒ 합325π/4cm² |
| 23 | KEEP — 기존 문제 SVG 보존 | EXEMPT — CBE=AEB=43°, B=86°, C=94° |
| 24 | KEEP — 기존 문제 SVG 보존 | EXEMPT — DE=3, BC=11 ⇒ AE=8; AFCE 마름모 둘레32cm |

## 집계와 기술 부채

- P 24축: KEEP 17, EXEMPT 4, PLAN 3, PLAN_REVIEW 0.
- S 24축: EXEMPT 23, PLAN 1, PLAN_REVIEW 0.
- q08-P(평행사변형과 내부점), q11-P(중첩 정사각형), q02-S(각 관계 사슬)는 후속 PLAN 초안 작성 완료. 선행 엔진 capability 실증·lint 전 제작 완료로 세지 않음.
- 확정한 엔진 미지원 0건. 실제 capability로 구현 중 불가능이 확인되면 해당 `qid`·축·필요 연산·거절 코드를 `ENGINE_CAPABILITY_PENDING`으로 기록하고 엔진 수리/수정은 이 PLAN_ONLY 사이클에서 하지 않는다.
- 원본 JS·SVG·PNG·asset·4-slot·메타·레거시 `_plans` 불변. 렌더·복구·SVG/PNG 생성·JS 이미지 연결·학생 화면·모바일·A4·인쇄·배포 검증 전부 **NOT_RUN**.
- 실행 차단: 로컬 저장소 미체크아웃이며 앞선 부분 체크아웃 복원 요청은 실행 정책 거부. 이번에는 복원·우회 시도하지 않음. GitHub 연결 읽기만으로 독립 감사 가능; 저장소 공식 `plan-lint` shallow/full 및 관련 Node 비렌더 테스트, `git diff --check`는 **NOT_RUN**. 병합 조건 미충족.

## 2026-12-02 q21-P 후속 작성

- `q21-problem.plan.json` 신규 production 초안, blob `678d4b00d1aed197b923fd95cbc38d101d00dd95` 원격 readback exact. 현행 main AUTHOR_GUIDE §3-8 (`20ffcaf22119e78134ba6cd307d3a0351afd8637`) 대조. 원문 JS blob `e904ef8f1032089981180549c4dd83d665606ed6` 불변.
- 대표 좌표 A=(0,0), B=(-5,12), C=(12,5), l:y=0. D,E는 PERPENDICULAR_FOOT로 작도. AB²=AC²=169, AB·AC=0, BD=12, CE=5, D-A-E 순서, BC 전체가 l 위쪽 반평면임을 독립 검산. 학생 도판에는 정답·도출 길이·좌표를 표시하지 않는다. 주어진 길이 12,5만 치수 표시. 원문 연속 sourceQuote 6/6, mappedTo 18/18, newVisualInformation 2항 정적 대조.
- 연향 1/4 plan 작성, 남은 q02-S/q08-P/q11-P 3축; 신흥 q07-P/q12-P 2축. 총 #4014 3/8 작성, 5축 잔여. 기존 q03-S 축 배율 OPEN.
- 현재 허용된 로컬 Git 체크아웃 없음. 가용 약 30GB, Node v22.16.0, gh CLI 없음. 이전 거절/취소된 복원 재시도·우회 없음. 공식 shallow/full lint, 비렌더 테스트, 정규 git diff, 출력 패리티 NOT_RUN. Draft 유지. 기존 엔진·자산·JS 및 다른 작업 불변.

## 2026-12-02 잔여 plan 3축 작성 — 공식 실행 대기

- q02-S: blob `d47fd1dfed36d39ec4d9a24335fddfc441ac0cbe`. C=(0,0), F=(-10,0), POLAR_POINT 연쇄로 E,D,A,B 작도; AB=AD=DE=EF=FC=10, B-D-F-C 순서, A-E-C 공선. 독립 계산으로 t=17°, 2t=34°, 3t=51°, BAD=44° 및 각 표식 확인. 원문 인용 4/4, mappedTo 확인.
- q08-P: blob `acdd7932a7be4e3726046d2fb1d765c0505fd788`. A=(0,0), B=(12,0), C=(18,6), D=(6,6), P=(59/6,17/6), 평행사변형 내부. 외적 넓이 ADP=21, BCP=15, CDP=19, ABP=17. 주어진 세 넓이만 표시하며 정답 미표시. 대표 배치이고 원문 좌표를 주장하지 않는다. 인용 2/2, mappedTo 확인.
- q11-P: blob `b0d0e582d9c0bec7fb1f7f9034a7dfcdf05b09b0`. A=(-4,0), B=(0,-4), C=(4,0), D=(0,4), E=중점, F=(28/5,-4/5), H=(4/5,28/5), G=F+EH. 두 정사각형 변 길이 sqrt(32), 직교, I=(7/2,-1/2), J=(1/2,7/2), EICJ 넓이 8 독립 검산. AC=8만 치수 표시. 대표 회전 배치. 인용 4/4, mappedTo 확인.
- 최종 P: KEEP 17, EXEMPT 4, PLAN 3. S: EXEMPT 23, PLAN 1. 연향 4/4 JSON 초안 작성. 기존 감사 이력 보존. 공식 shallow/full lint·비렌더 테스트·정규 Git diff·출력 패리티 NOT_RUN. Draft 유지.
