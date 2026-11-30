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
| 07 | PLAN_REVIEW — 새 문제 도판 후보 | EXEMPT — ∠C=38°, RHS로 CE가 각을 이등분, ∠DEC=71°; ① |
| 08 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 외심 반지름·OBN/OCN RHS로 ③·⑤ |
| 09 | KEEP — 기존 문제 SVG 보존 | EXEMPT — ∠BOC=124°, ∠COA=116°, ∠AOB=120°; ④ |
| 10 | KEEP — 기존 문제 SVG 보존 | EXEMPT — B=64°, C=52°, A=64°; ① |
| 11 | KEEP — 기존 문제 SVG 보존 | EXEMPT — AM=CM=8, AC=8 → 둘레24cm; ③ |
| 12 | PLAN_REVIEW — 새 문제 도판 후보 | EXEMPT — 2A+B=210, A+2B=216 ⇒ A+B=142, C=38°; ⑤ |
| 13 | KEEP — 기존 문제 SVG 보존 | EXEMPT — AO=5, BO=7, AB=8 → 둘레20cm; ② |
| 14 | KEEP — 기존 문제 SVG 보존 | EXEMPT — BE=CF=9, BC=13 → EF=5cm; ④ |
| 15 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 기울기 방향 투영 BH=CH'=4, BC=19, 둘레46cm; ⑤ |
| 16 | EXEMPT — 문장만으로 충분 | EXEMPT — 등변사다리꼴만 대각선 상호 이등분 보장 안 됨; ③ |
| 17 | EXEMPT — 문장만으로 충분 | EXEMPT — 직사각형 판정 조건 ②·④ |
| 18 | KEEP — 기존 문제 SVG 보존 | EXEMPT — BEC=73°, EBC=62°, ABE=EDA=28°; ① |
| 19 | KEEP — 기존 문제 SVG 보존 | EXEMPT — PQ=PR, PS 공통, P 이등분 ⇒ SAS 합동 |
| 20 | KEEP — 기존 문제 SVG 보존 | PLAN_REVIEW — 두 현 AB, BC의 수직이등분선 교점이 중심; 현재 P는 원호만 표시 |
| 21 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 내심에서 변 QR에 내린 수선 IH를 반지름으로 선택 |
| 22 | KEEP — 기존 문제 SVG 보존 | EXEMPT — 두 쌍의 엇각 및 AC 공통 ⇒ ASA 합동 |
| 23 | KEEP — 기존 문제 SVG 보존 | EXEMPT — A=C,B=D, A+B=180, B=DAE ⇒ AD∥BC |
| 24 | EXEMPT — 문장만으로 충분 | EXEMPT — OA=OB=3, OC=OD=5 반례는 일반 평행사변형이 아님 |

## 집계와 기술 부채

- P 24축: KEEP 19, EXEMPT 3, PLAN_REVIEW 2.
- S 24축: EXEMPT 22, PLAN 1, PLAN_REVIEW 1.
- q03-S: 현행 그래프의 곡선 교점(18분·900m)을 덧보이는 `q03-solution.plan.json`을 초안으로 작성; sourceQuote 26자 현행 문장 정확 일치, mappedTo 5/5 실제 경로, newVisualInformation 2건. **공식 shallow/full lint가 NOT_RUN이므로 임시 초안**. q07-P·q12-P·q20-S는 현행 plane/circle capability로 기하관계 구현·검증 전 PLAN_REVIEW.
- 확정한 엔진 미지원 0건. 실제 capability로 구현 중 불가능이 확인되면 해당 `qid`·축·필요 연산·거절 코드를 `ENGINE_CAPABILITY_PENDING`으로 기록하고 엔진 수리/수정은 이 PLAN_ONLY 사이클에서 하지 않는다.
- 원본 JS·SVG·PNG·asset·4-slot·메타·레거시 `_plans` 불변. 렌더·복구·SVG/PNG 생성·JS 이미지 연결·학생 화면·모바일·A4·인쇄·배포 검증 전부 **NOT_RUN**.
- 실행 차단: 로컬 저장소 미체크아웃이며 앞선 부분 체크아웃 복원 요청은 실행 정책 거부. 이번에는 복원·우회 시도하지 않음. GitHub 연결 읽기만으로 독립 감사 가능; 저장소 공식 `plan-lint` shallow/full 및 관련 Node 비렌더 테스트, `git diff --check`는 **NOT_RUN**. 병합 조건 미충족.
