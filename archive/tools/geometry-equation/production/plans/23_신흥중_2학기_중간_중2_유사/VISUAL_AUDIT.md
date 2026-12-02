# 2023 신흥중 중2 2학기 중간 유사 — P/S 독립 감사 (PLAN_ONLY·제한 환경)

- 기준: `archive/exams/similar/middle/m2/2mid/23_신흥중_2학기_중간_중2_유사.js` at main `44dcec8c02ea31142996f7f9e9bfe486fa3bfde9`. 실제 `questionBank` 24문항(q01–q24), 문제·해설 48축, 전 문항 `standardCourse=중2`, `curriculum=2015`.
- 기존 P SVG 19개는 현행 JS 참조와 원격 자산 이름 일치. SVG의 루트·닫는 태그, `role=img`, `title`, `desc`, `aria-labelledby`의 실제 ID, element ID 중복 없음 확인(문자열 기반 정적 점검). XML 파서·픽셀·신규 SVG `DRAWN_FEATURE_PARITY` 검증은 **NOT_RUN**.
- 기존 S SVG 0개. 정확한 stem의 공식 `archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_유사/`는 main에서 404로 확인. JS 인접 `_plans`(19개)는 **레거시**로 보존하며 공식 plan으로 세지 않는다.
- 판정: `KEEP`은 기존 P SVG 유지, `EXEMPT`는 별도 SVG 없이 풀이 관계가 충분, `PLAN`은 작성된 공식 JSON 초안, `PLAN_REVIEW`는 후속 현행 엔진 도판 설계·lint가 필요한 후보로 **제작 완료를 뜻하지 않음**. P/S 개별 판단. 수학 검산은 각 문항의 현행 식·기하정리·보기와 대조했고 독립 자동 수학 테스트는 NOT_RUN.

| qid | 문제 P축 | 해설 S축·검산 |
| --- | --- | --- |
| 01 | KEEP — 기존 문제 SVG 보존 | EXEMPT — a=0, b=-3, a+b=-3; ③ |
| 02 | KEEP — 기존 문제 SVG 보존 | EXEMPT — (a,b)=(2,3), a-b=-1; ② |
| 03 | KEEP — 기존 문제 SVG 보존 | PLAN — 거리식 50t, 150(t-12); t=18, 거리900m; ① |
| 04 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 밑각64°, 외각116°; ④ |
| 05 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 23→46→88→69→42→92°; ⑤ |
| 06 | KEEP — 기존 문제 SVG 보존 | EXEMPT — RHS·RHA·SAS 충족, 두 예각만으로는 합동 불충분; ② |
| 07 | PLAN — q07-problem.plan.json (공식 lint NOT_RUN) | EXEMPT — ∠C=38°, RHS로 CE가 각을 이등분, ∠DEC=71°; ① |
| 08 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 외심 반지름·OBN/OCN RHS로 ③·⑤ |
| 09 | KEEP — 기존 문제 SVG 보존 | EXEMPT — ∠BOC=124°, ∠COA=116°, ∠AOB=120°; ④ |
| 10 | KEEP — 기존 문제 SVG 보존 | EXEMPT — B=64°, C=52°, A=64°; ① |
| 11 | KEEP — 기존 문제 SVG 보존 | EXEMPT — AM=CM=8, AC=8 → 둘레24cm; ③ |
| 12 | PLAN — q12-problem.plan.json (공식 lint NOT_RUN) | EXEMPT — 2A+B=210, A+2B=216 ⇒ A+B=142, C=38°; ⑤ |
| 13 | KEEP — 기존 문제 SVG 보존 | EXEMPT — AO=5, BO=7, AB=8 → 둘레20cm; ② |
| 14 | KEEP — 기존 문제 SVG 보존 | EXEMPT — BE=CF=9, BC=13 → EF=5cm; ④ |
| 15 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 기울기 방향 투영 BH=CH'=4, BC=19, 둘레46cm; ⑤ |
| 16 | EXEMPT — 문장만으로 충분 | EXEMPT — 등변사다리꼴만 대각선 상호 이등분 보장 안 됨; ③ |
| 17 | EXEMPT — 문장만으로 충분 | EXEMPT — 직사각형 판정 조건 ②·④ |
| 18 | KEEP — 기존 문제 SVG 보존 | EXEMPT — BEC=73°, EBC=62°, ABE=EDA=28°; ① |
| 19 | KEEP — 기존 문제 SVG 보존 | EXEMPT — PQ=PR, PS 공통, P 이등분 ⇒ SAS 합동 |
| 20 | KEEP — 기존 문제 SVG 보존 | PLAN — 두 현 AB, BC의 중점·수선·교점 O와 완성 원을 공식 q20-S JSON에 작성(현행 lint·렌더 NOT_RUN) |
| 21 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 내심에서 변 QR에 내린 수선 IH를 반지름으로 선택 |
| 22 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 두 쌍의 엇각 및 AC 공통 ⇒ ASA 합동 |
| 23 | KEEP — 기존 문제 SVG 보존 | EXEMPT — A=C,B=D, A+B=180, B=DAE ⇒ AD∥BC |
| 24 | EXEMPT — 문장만으로 충분 | EXEMPT — OA=OB=3, OC=OD=5 반례는 일반 평행사변형이 아님 |

## 집계와 기술 부채

- P 24축: KEEP 19, EXEMPT 3, PLAN 2, PLAN_REVIEW 0.
- S 24축: EXEMPT 22, PLAN 2, PLAN_REVIEW 0.
- q03-S: 현행 그래프의 곡선 교점(18분·900m)을 덧보이는 `q03-solution.plan.json`을 초안으로 작성; sourceQuote 26자 현행 문장 정확 일치, mappedTo 5/5 실제 경로, newVisualInformation 2건. **공식 shallow/full lint가 NOT_RUN이므로 임시 초안**. q07-P·q12-P는 후속 PLAN 초안을 작성했으며 q20-S는 후속 공식 JSON 초안을 추가했다.
- 확정한 엔진 미지원 0건. 실제 capability로 구현 중 불가능이 확인되면 해당 `qid`·축·필요 연산·거절 코드를 `ENGINE_CAPABILITY_PENDING`으로 기록하고 엔진 수리/수정은 이 PLAN_ONLY 사이클에서 하지 않는다.
- 원본 JS·SVG·PNG·asset·4-slot·메타·레거시 `_plans` 불변. 렌더·복구·SVG/PNG 생성·JS 이미지 연결·학생 화면·모바일·A4·인쇄·배포 검증 전부 **NOT_RUN**.
- 실행 차단: 로컬 저장소 미체크아웃이며 앞선 부분 체크아웃 복원 요청은 실행 정책 거부. 이번에는 복원·우회 시도하지 않음. GitHub 연결 읽기만으로 독립 감사 가능; 저장소 공식 `plan-lint` shallow/full 및 관련 Node 비렌더 테스트, `git diff --check`는 **NOT_RUN**. 병합 조건 미충족.

## 후속 q20-S 작성 및 독립 정적 대조 (2026-12-01)

- `q20-solution.plan.json` 신규 작성: 공식 `construction-spike-v1` / `PLANE_FIGURE_v1`의 두 현 AB·BC, 중점 M·N, 각 중점을 지나는 수선 2개, 교점 O, 반지름 OA와 완성 원을 plan 필드로 정의. 기존 P SVG·JS·기타 plan은 불변.
- 독립 좌표: A(-3,4), B(0,5), C(3,4), M(-3/2,9/2), N(3/2,9/2). 각 현의 수직이등분선이 O(0,0)에서 만나며 OA=OB=OC=5. AM=MB, BN=NC 및 두 직각의 내적 0 확인. 해당 좌표는 원의 원문 위치 지시가 없는 상황의 관계 보존용 대표 배치이며 원본 좌표를 주장하지 않음.
- `sourceQuote` 원문 연속 5/5(각 12–40자), `mappedTo` 실제 필드 19/19, `newVisualInformation` 2/2, JSON 파싱 PASS. 원격 파일 readback exact 및 blob SHA는 별도 검증 기록.
- **현행 공식 shallow/full lint, 관련 비렌더 Node 테스트, 출력 SVG 관측기·DRAWN_FEATURE_PARITY, 정규 Git diff = ENV_BLOCKED/NOT_RUN**. 기존 q03-S 축 배율 OPEN, q07-P·q12-P 후속 PLAN 작성, #956 EVIDENCE_DEBT 보존. Draft/미병합 유지; 엔진·SVG/PNG·JS 연결·화면·인쇄·배포 실행 금지.

## 2026-12-02 잔여 plan 2축 작성 — 공식 실행 대기

- q07-P: blob `ecdcd5afd4bb996fa5abd10dbb2a391a96211b71`. C=(0,0), B=(10,0), A=(10,10tan38°), D는 C에서 38° 방향으로 길이 10인 점, E는 D에서 AC에 수직인 직선과 AB의 교점. 수치 독립 계산으로 B,D 직각, A=52°, BC=DC, D와 E의 선분 내부 위치를 확인했다. 문제 도판에는 정답 71° 미표시. 원문 연속 인용 4/4와 실제 mappedTo 확인.
- q12-P: blob `db4f29b772d89dd14e2a24ed6a4cb49d90f3147b`. 2A+B=210, A+2B=216 → 내부 작도각 A=68°, B=74°. 두 이등분선의 교점 I와 D,E, 실제 AEB=75°, ADB=72° 독립 좌표 검산. 문제에서는 주어진 두 각만 숫자로 표시하고 이등분 호에는 수치 없음. 원문 인용 4/4, mappedTo 확인.
- q03-S 축 배율: x=1,y=0.02=1/50; 1:64~64:1 범위 내. viewport 가로 40, 배율 적용 세로 44(세로/가로 1.1), 교점 (18,900), 종료점 (36,1800),(24,1800), 눈금 실제 값 일치. 현행 main AUTHOR_GUIDE §3-40 G18c 및 EXT-20261109-a에서 multi-curve axisScale 지원 및 실제 눈금 라벨 설명 확인. 다만 G18c의 눈금 제한 문구와 후속 확장 설명 사이에 해석 차이가 있어 공식 실행 전 축 배율/눈금 렌더 판정은 OPEN. 수학적 오류는 발견하지 않아 q03-S 파일 변경 없음.
- 최종 P: KEEP 19, EXEMPT 3, PLAN 2. S: EXEMPT 22, PLAN 2. 신흥 4/4 JSON 초안 작성. 기존 감사 이력은 보존. 공식 shallow/full lint·비렌더 테스트·정규 Git diff·출력 패리티 NOT_RUN. Draft 유지.
