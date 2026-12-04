# 신흥중 — 중2 2학기 기말 유사 P/S 독립 Visual 감사 (PLAN_ONLY)

- 감사 기준: `main` 337bb668eae79b307755c23076ccd1f7dabc73ae, 2026-12-01 KST. 현행 JS·정답·해설과 원격 연결 SVG를 분리해 읽었다.
- 축: 24문항 × 문제 P·해설 S = 48축. 전체 점수 100점, `standardCourse` 전 문항 `중2`. 문제 SVG 11개, 해설 SVG 0개.
- 현행 SVG 원격 fetch 11개: 루트 `<svg>`, 닫힘 태그, `title`, `desc`, Git blob SHA 존재를 확인했다. **XML 파서 검증·픽셀/화면 의미 패리티는 NOT_RUN.** 단, 실제 내용 의미의 불일치는 행별 기록.
- 판정: `KEEP`(현행 그림 보존), `EXEMPT`(문장·표·식이 정보를 충분히 전달), `PLAN`(이 Draft에 신규 제작용 S plan), `PLAN_PENDING`(수학적 시각 가치 확인, 공식 plan 미완료), `SOURCE_*`/`CONDITION_GAP`(근거 부채), `MISMATCH_EXISTING`(기존 그림이 발문과 다름). `PLAN_PENDING`은 완료가 아니다.
- 레거시 JS 옆 `_plans`와 `.4slot.json`·`.meta-*.json`은 이 공식 제작 완료 수에 넣지 않는다. 새 공식 plan은 `archive/tools/geometry-equation/production/plans/<stem>/`에만 둔다.

| 번호 | 문제 P 판정 | 해설 S 판정 | 원시 조건에서 독립 검산·구조 판정 |
|---|---|---|---|
| q01 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | AD=15 → AG=10, GD=5 → 2AG+GD=25; 해설 중선 2:1 시각화 필요 |
| q02 | KEEP | EXEMPT | 17²−15²=64 → x=8; 기존 직각삼각형으로 충분 |
| q03 | EXEMPT | EXEMPT | ①②③⑤ 피타고라스 성립, ④ 8²+15²=289≠18²=324 |
| q04 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | 밑변 차 5, 높이 12, 둘레 13+13+12+8=46; 해설 수선 발 H 필요 |
| q05 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | GBC=ABC/3, G′BD=GBC/6=ABC/18=4, AGC=24; 이중 무게중심의 넓이 분할 |
| q06 | EXEMPT | EXEMPT | 13이 빗변이면 x²=25, x가 빗변이면 x²=313, 차 288 |
| q07 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | 두 합동 직각삼각형의 빗변 13, ∠ACE=90° → 169/2; 대응 도형 전개 도움 |
| q08 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | GD=4 → AD=12=외접 반지름, 넓이=144π |
| q09 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | r=h/3 및 r=S/s → BC=(15+9)/2=12, DE=2BC/3=8; 내심·무게중심 동높이 |
| q10 | EXEMPT | EXEMPT | 1부터 15까지 홀수는 8개 |
| q11 | EXEMPT | EXEMPT | 서로 다른 학년에서 대표 1명: 5+6=11 |
| q12 | KEEP_ABSTRACT | SOURCE_CONDITION_DEBT | 3×5=15는 경로 연결·반복 방문 없음이 전제; 기존 SVG는 3가지→5가지 추상 대응도이고 교차·중복 제한을 검증할 도로망 없음 |
| q13 | EXEMPT | PLAN | 눈 차 1은 10칸, 차 4는 4칸 → 14/36칸(경우의 수 14) |
| q14 | EXEMPT | EXEMPT | 10의 약수 중 주사위 눈은 1,2,5 → 확률 1/2 |
| q15 | EXEMPT | EXEMPT | MATHEMATICS 11글자 중 A,A,E,I 총 4개 → 4/11 |
| q16 | EXEMPT | EXEMPT | 볼펜 15자루 중 검정 6·초록 0 → 2/5 |
| q17 | EXEMPT | EXEMPT | 서로 다른 두 주머니 4/10×5/8=1/4 |
| q18 | EXEMPT | EXEMPT | 복원추출 여사건 1−(3/4)²=7/16 |
| q19 | MISMATCH_EXISTING / PLAN_WRITTEN (교체 NOT_RUN) | PLAN | 정오각형 A→D는 시계 3칸; 두 눈 합 3(2가지)·8(5가지) → 7/36. 기존 그림은 A,B,C,D 네 원소 대응도: E·오각형·순환 이동이 없다 |
| q20 | EXEMPT | PLAN | x+y≤6, |x−y|≤1인 (x,y) 7개 → 7/36 |
| q21 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | 두 정사각형의 변 7·8, BE=15·EF=8 → BF=17; 해설 빗변 보조선 |
| q22 | EXEMPT | EXEMPT | 포도맛 0개이므로 q=0, pq=0 |
| q23 | EXEMPT | EXEMPT | 서로 다른 두 카드 조합 15개; 큰 수 짝수 2·4·6별 1+3+5=9 → 3/5 |
| q24 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | 넓이48·밑변16 → 높이6, 반밑변8, 같은 변 AB=10; 해설 수선 |

## 공식 제작용 plan과 이후 조치

- `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q13-solution.plan.json`: 통계 6×6 경우 표, 정답지의 조건을 직접 전수 열거하여 강조칸을 계산했다.
- `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q19-solution.plan.json`: 통계 6×6 경우 표, 정답지의 조건을 직접 전수 열거하여 강조칸을 계산했다.
- `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q20-solution.plan.json`: 통계 6×6 경우 표, 정답지의 조건을 직접 전수 열거하여 강조칸을 계산했다.
- `PLAN_PENDING` 각 S축은 현재 JS의 결정적 기하 관계로 별도 작성·공식 shallow/full lint가 필요하다. 이번 실행에서는 로컬 executor 연결 중단 때문에 그 단계가 미완료이고 출고 완료로 보고하지 않는다.
- 문제 그림 오류·조건 부족은 기존 JS/SVG를 이번 범위에서 조용히 교체하지 않고 위 표에 남겼다. 해결은 해당 문항의 최소 수정 프로토콜 소유자에게 연결한다.
- PLAN_ONLY 경계: 실제 렌더, 렌더 복구, 신규 SVG/PNG, 학생 PC·390px·A4·인쇄, 픽셀 패리티 및 게시·등록·배포는 모두 **NOT_RUN**.


### 2026-12-02 — 지정 2시험지 전체 plan 후보 작성 완료 (Draft)
- q01-S: `780f270bafad1b80809c0da9e4d53958e7d394f4`
- q04-S: `7900d05e95d0589da173639d3de1d486bb41defa`
- q05-S: `3c88bb61c753a3622e52c69f4f6aa29a15510b5e`
- q07-S: `a7325c3228d2a381750686d21a572ca0a2b2477f`
- q08-S: `6666116279e2a6bd4836d12b7d97605e3aaf0498`
- q09-S: `e4098a382e998d0bf65c38f475a8196be8b61d7c`
- q21-S: `e15b8ee1a883927bb56793c10a70b7945b12aae5`
- q24-S: `b715342fd0c8411a4d0f93016a035ffd69c7f290`
- q19-P: `c12459f96b4d7377b76b026e37cd71907dc6b696` — 시계 방향 정오각형의 5꼭짓점, 모든 변 길이 1, 이동 방향만 표시. 기존 잘못된 SVG 및 연결 변경은 NOT_RUN.
- 기존 통계 plan 3개 시작 HEAD와 최종 blob 일치. 원격 JSON 12/12 파싱, 원문 인용 28/28, 실재 매핑 73/73, 신규 독립 수학 수치 74/74. 신규 후보 9/9 작성. 남은 일반 PLAN_PENDING 0.
- 현행 AUTHOR_GUIDE blob `20ffcaf22119e78134ba6cd307d3a0351afd8637` 기준 §3-8/3-9. 공식 shallow/full lint·관련 비렌더 테스트·정규 git diff·실제 출력 패리티 NOT_RUN. 기존 전체 45문항 독립 수학 감사 계승, 이번 신규 45문항 독립 전수 풀이 검산이라고 주장하지 않는다.
- 기존 원문·조건 근거 부채 유지: q12-S 반복 방문 조건, q19-P 기존 자산 불일치(복원 plan 작성). JS/엔진/기존 SVG/PNG 변경 없음. 전체 열린 PR 전수 충돌 최신 재검증은 미완료, #956 EVIDENCE_DEBT 유지.


### 2026-12-02 후속 2시험지 검증/실제 plan 보완
- q04-S 최신 원격 blob `646219060466a46d8dddf91ea4350ae95cde23a7` (위 제작시 blob 기록은 이력).
- q05-S 최신 원격 blob `5fd9cdfafa8fdbe8dcf715ce30c7f5c6580f343c` (위 제작시 blob 기록은 이력).
- q08-S 최신 원격 blob `7356058b4af23ae7f6d78ed522828fe5530b710d` (위 제작시 blob 기록은 이력).
- q09-S 최신 원격 blob `61fa1e44fe0d279e2e6fc4a24be84ab252de809e` (위 제작시 blob 기록은 이력).
- q21-S 최신 원격 blob `4715f25c6ceb13eba867bf8f7a4e083b2f6dfc2f` (위 제작시 blob 기록은 이력).
- q24-S 최신 원격 blob `638844d69f95f6a3321e17741afa898fb65965f3` (위 제작시 blob 기록은 이력).
- q08-S AD=BD=CD=12 경로 눈금 및 ON_CIRCLE 선언. q09-S D,E를 공식 DIVISION_POINT(2:1)로 작도. q04/q05/q21/q24-S 최상위 정답 직접 노출 caption 중립화.
- 현행 AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637 및 공식 lint 소스 7789808233e5b0cd9aed9348cc0a53fb6984b2b9 직접 읽음. 최신 원격 JSON 12/12, sourceQuote 28/28, mappedTo 77/77, newVisualInformation 26항, 독립 수치/경우표 179/179. 기존 통계 plan SHA 보존. 현행 공식 lint 및 비렌더 테스트·정규 git diff·main 단독 재현 NOT_RUN. 45문항 기존 전수 감사 계승.
- main 845e4e25d941b3ad93368bfc465f41ac6d4f5e87 대비 이전 HEAD 380 behind/21 ahead, 원격 비교 24경로 plan/감사만. 최신·오래된 열린 PR 100+100 및 중간 6개 확인; 타 PR 204개/4354경로 직접 충돌 0, #956 기존 EVIDENCE_DEBT. 공식 Git diff 미대체.
- 이전 HEAD 4ca76330075289a908e221df8e3f2fb3725128c4 CI SVG Engine Tests 실패 jobs 143151537012/143151537206/143151537207(독립 fixture 접근성, tick binding TypeError, ROOM_MARGIN, Cindy 경계 예외); 4개 테스트 파일 main/branch blob 일치, main 단독 실행 미확인. Archive2 guard job 143151403440은 merge 5a732e52dd91d52efe02c27104400b6f693f04ec 체크아웃에서 workflow 및 engine.html에 의해 기존 6-case UI 검사 활성화; UI contract FAIL, 6-case browser SUCCESS. 해당 파일은 본 PR 변경 경로가 아니나 main 상속 재현 미실행. 정확한 실패 분류 유지. 엔진·JS·SVG/PNG 변경 금지, 병합 없음.
