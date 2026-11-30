# 2023 향림중 중2 2학기 중간 유사 — P/S 전 문항 독립 감사 (원격 PLAN_ONLY, 2026-12-01)

- 원문: `archive/exams/similar/middle/m2/2mid/23_향림중_2학기_중간_중2_유사.js`, blob `90e2c6a73dc0c2918503877459c51d481c3a3ba4`, 조회 기준 `main 2dfe80142abcb8970371c5a46e1e4d0131f37641`.
- `window.questionBank` q01–q24: 총 24문항·48축, 전 문항 `standardCourse=중2`, `curriculum=2015`, 정답/해설 비어 있는 문항 없음(원격 JS JSON 읽기).
- 기존 문제 SVG 13개: JS 참조·원격 자산 목록 13/13 일치. 각 원문에서 SVG 루트 `role=img`, `title`, `desc`, `aria-labelledby` 참조 대상, 고유 SVG `id`, 닫는 태그의 **문자열 기반 정적 검사 13/13 PASS**. XML parser·좌표/표식의 실제 `DRAWN_FEATURE_PARITY`는 NOT_RUN.
- 해설 SVG 참조 0. 현행 main의 정확 stem 공식 `production/plans/23_향림중_2학기_중간_중2_유사/`는 404(없음). JS 옆 `_plans` 13개는 레거시이며 공식 plan 수에 포함하지 않음.
- 판정: `KEEP` 기존 문제 자산 보존, `EXEMPT` 실제 설명 관계가 수식·텍스트로 충분, `PLAN_REVIEW` 시각적으로 새 정보를 제공할 production plan 후보(아직 미제작). 현재 미지원 확정 증거가 없어 `ENGINE_CAPABILITY_PENDING`은 0건이며, 임의로 미지원 PASS 또는 NONE이라고 결론짓지 않음.

| qid | 문제 P축·근거 | 해설 S축·독립 수학 검산 및 필요성 |
| --- | --- | --- |
| q01 | EXEMPT — 기울기 부호만 비교 | EXEMPT — 양의 기울기는 ㄴ(4), ㄹ(3/5)뿐 → ② |
| q02 | KEEP — 두 절편 (4,0),(0,-2)의 직선 보존 | EXEMPT — (4,0),(0,-2)로 m=1/2, b=-2 → ④ |
| q03 | EXEMPT — 평행 조건식만 비교 | EXEMPT — 평행한 별도 두 직선은 a=3, b≠5 → ① |
| q04 | EXEMPT — 두 점 대입·기울기 | EXEMPT — m=(-4-5)/(2+1)=-3, b=2 → ⑤ |
| q05 | EXEMPT — 이동식의 계수 대조 | EXEMPT — 이동 후 y=-3x-a+4=-bx+2 ⇒ a=2,b=3; x=-3/2 → ③ |
| q06 | EXEMPT — 수족관 수량의 일차식 | EXEMPT — (45-9)/0.45=80분 → ② |
| q07 | EXEMPT — 좌표 직사각형 넓이를 식으로 지정 | EXEMPT — pq=18; 4×5=20만 불가 → ④ |
| q08 | KEEP — A~E 좌표점 보존 | EXEMPT — 2x-y=3, x+3y=5 ⇒ (2,1)=A → ① |
| q09 | EXEMPT — 방정식 다섯 쌍 대조 | EXEMPT — 2x-y=4의 정확히 2배가 4x-2y=8 → ⑤ |
| q10 | KEEP — 이등변 ABC·D 중점 보존 | EXEMPT — 꼭짓각 이등분선이 BC 중점 통과; 14/2=7 → ③ |
| q11 | KEEP — 평행 AD·밑각 표식 보존 | EXEMPT — 밑각 (180-68)/2=56°, AD∥BC로 엇각 56° → ② |
| q12 | KEEP — 각 이등분선·두 수선 보존 | EXEMPT — 두 직각삼각형 RHA 합동, ④의 서로 다른 예각 등치는 일반적으로 거짓 |
| q13 | PLAN_REVIEW — M에서 AB·AC로 내린 수선과 D·E의 위치를 문제 조건만으로 제시할 평면도 필요 | PLAN_REVIEW — AE=15-5=10, 대칭 RHA로 BD=CE=5 ⇒ AD=10; 합 20 → ① |
| q14 | KEEP — 외심 O와 OAC 32°·OBC 35° 보존 | PLAN_REVIEW — OA=OB=OC, 그림처럼 O가 내부이면 2(x+32+35)=180 ⇒ x=23 → ⑤. 원문 텍스트만이 아니라 기존 P 그림 내부 조건에 의존 |
| q15 | KEEP — 직각삼각형 외심·OC 보존 | EXEMPT — O가 BC 중점, ∆AOC 정삼각형이어서 r=24/3=8, 둘레 16π → ③ |
| q16 | KEEP — 내심 I와 세 수선 보존 | EXEMPT — ID=IE, 공통 IB인 두 직각삼각형 IDB·IEB RHS 합동 → ① |
| q17 | KEEP — 내심·두 반각 보존 | EXEMPT — ∠B=56, ∠C=54, ∠A/2=(180-110)/2=35 → ② |
| q18 | KEEP — 평행사변형 각·대각선 보존 | EXEMPT — 평행사변형의 대각선은 일반적으로 길이가 같지 않음; ⑤ |
| q19 | EXEMPT — 사각형 종류를 그리면 정답 누설 위험 | EXEMPT — AB∥DC 및 AB=DC ⇒ 평행사변형; 인접변 같음·두 대각선 같음 ⇒ 정사각형 → ④ |
| q20 | KEEP — AC∥DE·C∈BE 관계 보존 | PLAN_REVIEW — ABE 21−ABC 9=ACE 12; DE∥AC라 △ACD도 높이 같아 12 → ③ |
| q21 | EXEMPT — 직선 위 두 점 식 대입 | EXEMPT — (-2,0)→-2a+b=0, (0,3)→b=12 ⇒ a=6; 합18 |
| q22 | EXEMPT — 일치하는 두 직선의 계수 | EXEMPT — 둘째 식 = 첫째 식의 −3배 ⇒ a=−9,b=6 |
| q23 | KEEP — 내심과 내접원 관계 보존 | EXEMPT — 세 변을 밑변으로 한 높이 4의 세 삼각형 합 =36×4/2=72 |
| q24 | KEEP — A·D 이등분선이 BC와 만나는 위치 보존 | PLAN_REVIEW — AD∥BC 및 이등분선 ⇒ BF=7, CE=7, BE=11−7=4, EF=3 |
## 후속 PLAN_REVIEW 설계 (제작·검증 미완료)

- 문제 P축: q13-P. 원문에서 제공된 점·길이·평행·수선만 그림에 표현하고 미지수/해답/풀이 파생점은 보이지 않도록 설계한다.
- 해설 S축: q13-S, q14-S, q20-S, q24-S. 각 행의 해설에서 새로 얻는 중점·같은 높이·평행·닮음·면적 대응을 단계별로 그림에 드러내되, 단순 caption·sourceConditions 기재만으로 그린 것으로 세지 않는다.
- 검토 capability: `construction-spike-v1`의 `PLANE_FIGURE_v1`·`planeMarks`·`POLAR_POINT`·`MIDPOINT`·수선의 발 및 지원되는 좌표/표식; q14-S는 외심 O가 삼각형 내부인 기존 P 그림에 의존한다. 텍스트만으로 내부를 확정하는 도형으로 갈음하지 않는다.
- 후속 plan 제작 시 `sourceQuote`는 정확한 현행 JS 원문 12~40자, `sourceConditions[].mappedTo`는 **실제로 그려지는** JSON 경로, `newVisualInformation`은 P에서 정답 선공개 없는 새 시각 정보/S에서 풀이 결정 관계를 따로 적고 검사해야 한다. 현 단계에는 신규 plan JSON 0건이므로 해당 필드 검사는 N/A(검증 PASS 아님).

## 검사 상태·보존

- 서술된 문항별 계산은 해설을 재대입·공식으로 독립 대조한 **문서 수학 검산**이며, 공식 수학 자동 테스트는 NOT_RUN. 각 qid의 수학·그림 필요성은 별개 판정이다.
- 공식 `plan-lint` shallow/full, 비렌더 Node 관련 테스트, 실제 XML 파싱·DRAWN_FEATURE_PARITY, `git diff --check`·cached diff, 렌더/픽셀/배포 검증 = **NOT_RUN**. 허용된 작업환경에 Git 저장소가 없으며 거절된 부분 체크아웃 복원을 재시도하거나 우회하지 않았다. 이 결과는 병합 승인 근거가 아니다.
- 기존 JS/PNG/SVG/메타/4-slot/레거시 `_plans`, Draft #3964·#4014·#4017와 타 OPEN, #956 조회 예외는 모두 보존. 엔진 수정·렌더·복구·SVG/PNG 생성·JS 이미지 연결·학생 화면·인쇄·배포 = NOT_RUN.
