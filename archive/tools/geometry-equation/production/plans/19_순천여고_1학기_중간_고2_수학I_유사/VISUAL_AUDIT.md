# VISUAL_AUDIT — 19_순천여고_1학기_중간_고2_수학I_유사

- 기준 GitHub `main`: `21ffd49acb7cfc563dafc3ee2819c2b84993067f` (착수 스냅샷; 병합 직전 재조회).
- 현행 원문 JS: `archive/exams/similar/high/h2/1mid/19_순천여고_1학기_중간_고2_수학I_유사.js`, Git blob `a3692717a2a3db4d33dc8329567213558747c6ec`.
- 22문항, 문제 P 22축 + 해설 S 22축 = 44축. **REQUIRED 2 / BENEFICIAL 14 / EXEMPT 28**. q11 S는 BENEFICIAL이지만 `ENGINE_CAPABILITY_PENDING`으로 실제 신규 plan을 만들지 않았다.
- 레거시 `archive/exams/similar/high/h2/1mid/19_순천여고_1학기_중간_고2_수학I_유사_plans/` q07-P, q12-P, q17-P 세 파일을 현재 JS·원본 PNG·유사 SVG와 대조했다. 이 디렉터리의 레거시 파일은 수정하지 않았다.

## 문항별 두 축 독립 판정과 수학 검산

| qid | 문제축 P 판정·사유 | 해설축 S 판정·사유 | 독립 계산 근거 |
|---|---|---|---|
| 01 | EXEMPT — 로그 세 항의 합만 주어진 식 | EXEMPT — 밑변환 및 로그 결합으로 충분 | 5+log₃12−log₃4=6 |
| 02 | EXEMPT — 양수의 거듭제곱근 크기 비교 | EXEMPT — 모두 여섯제곱해 밑 18·20·27을 비교 | 18<20<27 → C<A<B |
| 03 | EXEMPT — 근 개수를 묻는 기호식 | EXEMPT — 홀짝과 부호에 따른 실근 개수 비교 | F₃(−3)+F₄(3)+F₆(−2)=1+2+0=3 |
| 04 | EXEMPT — 로그값으로 A·B를 정의한 식 | EXEMPT — log(AB)=2.36으로 소인수 분해 | AB=15²=3²·5², a²+b²+c²=33 |
| 05 | EXEMPT — x의 거듭제곱 대수식 | EXEMPT — uv=1,u−v=2에서 항등식 활용 | u²+v²=6, u⁶+v⁶=216−18=198 |
| 06 | EXEMPT — 필터를 지날 때의 퍼센트 모델 | EXEMPT — 로그 1.259의 역수를 계산 | 10장 후 (1−x/100)^10=0.1 → x≈20.57 |
| 07 | BENEFICIAL — 주어진 f가 두 점 (0,2),(2,0)을 잇는 직선임을 보여 줌; 지수함수의 정답 미노출 | BENEFICIAL — f(x)=−x+2를 대입해 얻은 3^x의 증가·(0,1)을 시각화 | f(x)=2−x ⇒ (1/3)^(f−2)=3^x → ④ |
| 08 | EXEMPT — 양 끝이 지정된 지수함수 수식 | BENEFICIAL — 18(9/2)^x의 증가와 양 끝 높이를 비교 | x=−1 → 4, x=1 → 81; 합 85 |
| 09 | EXEMPT — 두 함수와 제3사분면 조건이 완전한 수식 | BENEFICIAL — 감소 지수·증가 로그의 제3사분면 교차를 대표 a=2로 시각화(범위 증명은 수식) | −1<x<0에서 경계값 비교 → 1<a<3, α+β=4 |
| 10 | EXEMPT — 정의역과 교점 개수의 결합 조건 | BENEFICIAL — p∈(3,10) 열린 정수 구간 표시 | log 진수 p<10, 양수 t 두 해 p>3 → 정수 6개 |
| 11 | EXEMPT — 주기와 구간별 식이 문자로 완결 | BENEFICIAL·ENGINE_CAPABILITY_PENDING — 주기적 지수 조각 f와 log_(2n)x의 99개 교차는 현재 엔진에서 함께 표현 불가 | N=(2n)²; [1,N]의 N−1 단위구간마다 한 교점 → n=5 |
| 12 | REQUIRED — y축 대칭 두 동경과 시초선·α의 방향 정보를 문제에서 해석 | BENEFICIAL — α+(180°−α)과 일반각의 합을 두 호로 표시 | (가)=α,(나)=180°−α,(다)=l+m → ① |
| 13 | EXEMPT — 네 개의 진위 명제를 수치로 판정 | EXEMPT — 경계축과 각변환을 대수식으로 확인 | 810°는 축 위, 4π/3=240°, 23π/6→제4사분면 → ㄴㄷ |
| 14 | EXEMPT — 부채꼴의 길이 공식에 관한 대화 | EXEMPT — 각도→라디안 환산으로 반례 제시 | r=2,θ=π/6 ⇒ l=π/3; ③이 틀림 |
| 15 | EXEMPT — 직선 기울기와 삼각함수 항등식만 사용 | EXEMPT — cosθ 항이 정확히 상쇄되어 추가 그림 불필요 | tanθ=4; 4+cosθ−cosθ=4 |
| 16 | EXEMPT — 탄젠트 함수의 세 명제를 진위 판정 | BENEFICIAL — 주기 π/3와 x=0 수직점근선이 있는 대표 한 주기 | tan(3x−π/2)+2, 이동 π/6, 점근선 nπ/3 → ㄱㄴ |
| 17 | REQUIRED — 현행 문제의 두 교점 α·β를 곡선과 수평선에서 식별 | BENEFICIAL — 해설에서 두 교점의 π 눈금까지 드러냄 | cos x=1/2 → π/3,5π/3; 차 4π/3 |
| 18 | EXEMPT — 삼각부등식 식과 0≤x<2π로 충분 | BENEFICIAL — y=cos x와 y=−1/2의 두 경계 및 그 사이 | cos x≤−1/2 ⇒ [2π/3,4π/3]; 합 2π |
| 19 | EXEMPT — 원점과 P(5,−12)의 좌표가 주어짐 | BENEFICIAL — 5·12·13 직각삼각형과 직각표식으로 삼각비 설명 | r=13; 13(sinθ+cosθ)=−12+5=−7 |
| 20 | EXEMPT — 최대·최소·주기·한 점이 발문에 수치로 주어짐 | BENEFICIAL — 진폭과 주기를 한 파형으로 확인, x=0에서 2√3 높이 | a=4,b=3,4cos c=2√3⇒c=π/6 |
| 21 | EXEMPT — a,b,c와 로그 조건식만으로 답 도출 가능 | BENEFICIAL — a가 빗변인 ∠A=90° 대표 삼각형의 세 변 표시 | log_c(a²−b²)=2⇒a²−b²=c² |
| 22 | EXEMPT — 함수·평행이동·중점이 모두 수식으로 명시됨 | BENEFICIAL — y=4 위 A,B의 x좌표 투영과 중점의 같은 두 구간 | A_x=1, B_x=2^(3−a); (1+B_x)/2=33/2⇒a=−2 |


## 신규 공식 실행형 plan 전수 목록과 DRAWN_FEATURE_PARITY 정적 확인

| 공식 plan | 실제 그려지는 엔진 필드·조건 | 정적 판정 |
|---|---|---|
| q07-problem | 기울기 −1의 일차곡선, `overlays.points` (0,2),(2,0); 함수식 정답 미표시 | PASS |
| q07-solution | `exponential-affine` base=3, 증가 곡선과 (0,1) | PASS |
| q08-solution | base=9/2, 계수 18, 끝점 x=−1,1의 높이 4,81 | PASS |
| q09-solution | `multi-curve`로 f=−2^(x+1)+1, a=2 대표 로그곡선 log₂(x+2)−1 | PASS (대표 한 경우; 전체 a 범위는 수식 검산) |
| q10-solution | `numberLine.rows.SET`의 p∈(3,10), 양쪽 OPEN 및 정수점 | PASS |
| q12-problem | `mathPlan`의 y축 대칭 P·P′, `displaySegments.arrow` 동경 두 개, `planeMarks.angles` α | PASS |
| q12-solution | P측과 P′측 두 호: α와 180−α; y축 대칭 보존 | PASS |
| q16-solution | `trigonometric TAN` rate=3, phase=−π/2, x=0 점근선 | PASS (대표 한 주기) |
| q17-problem | `trigonometric COS` + y=1/2 수평선, 두 교점, 해의 값 미표시 | PASS |
| q17-solution | 두 교점의 정확한 π/3,5π/3 눈금 | PASS |
| q18-solution | COS + y=−1/2, 경계 2π/3,4π/3 | PASS |
| q19-solution | P(5,−12), 보조 수선, 직각 표식, 길이 5·12·13 | PASS |
| q20-solution | 4cos(3x+π/6)의 극값·주기, x=0에서의 높이 표시 | PASS |
| q21-solution | `PLANE_FIGURE_v1` 삼각형 A(0,0),B(3,0),C(0,4): BC=a, AC=b, AB=c, 직각 A. 수치는 대표 좌표이고 길이 a·b·c는 임의 | PASS |
| q22-solution | `numberLine.POINTS` A=1,M=33/2,B=32 및 AM=MB | PASS (실제 함수곡선 대신 중점의 x좌표 투영) |

- 총 공식 JSON **15개**, 신규 15, 기존 공식 수정 0·보존 0, 레거시 **3개 조건을 독립 검산 후 공식 계약으로 새로 편입**. 레거시 파일의 단순 복사가 아니다.
- `sourceConditions.mappedTo`는 실제 `graphPlan`, `mathPlan`, `planeMarks`, `displaySegments`, `numberLine`의 필드를 가리킨다. 글에만 적고 빠진 표식은 PASS 처리하지 않는다.
- **ENGINE_CAPABILITY_PENDING q11 S 한 축:** 연속한 주기 2의 지수조각 `f(x)`와 `log_(2n)x`를 99번 만나게 하는 교차 수를 하나의 정확한 공식 그림에 표현하는 기능이 없다. 임의의 단일 가지·오류 있는 근사 교점을 만들어 99개를 설명하는 척하지 않았다.
- 문제 plan q07·q12·q17의 `caption`·`accessibilityDescription`에는 정답 선택지, 계산 결과 및 풀이 중간값이 없다. q12 문제의 좌표 (±1,1)은 각 α를 **45°로 고정하겠다는 조건이 아니라 대칭성만 나타내는 대표 도식**이고 수치 각도는 표기하지 않는다.
- 기출 PNG 직접 관찰: `q07.png`는 (−1,0)·(0,1)을 지나는 **증가** 직선, 현행 유사 q07은 (0,2)·(2,0)을 지나는 **감소** 직선이다. `q12.png`는 P·P′의 y축 대칭, `q17.png`는 **sin x와 y=√2/2**, 현행 유사 q17은 **cos x와 y=1/2**이다. `q20.png`의 기존 코사인 진폭은 3, 현행 유사 q20의 진폭은 4이다. PNG의 숫자를 유사 정본에 전용하지 않았다. 직접 연결된 유사 SVG q07·q12·q17도 조회했다. 이 대상의 별도 `-v2/-v3/-v4` SVG 없음.
- 수학 원문 대조 결과 새 `CONTENT_CONFLICT_SOURCE` 확인 0건. q09의 대표 a=2 외의 범위는 **본문 부등식 검산**에 의존한다.

## 최종 검증 및 실행 한계

- 공식 JSON 파싱·schema/engine 계약·shallow/full lint **15/15 PASS** (두 시험지 합계 26/26). 독립 SymPy/수치 교차검산 **22/22 PASS**.
- `STATIC_FIELD_PARITY`와 `DRAWN_FEATURE_PARITY`는 15개 그리기 필드의 정적 정보 대응 검토다. 실제 픽셀·DOM/레이아웃 검수는 미실행이다.
- 독립 수학 검산: 위 표 22개 식·수학 전개와 현행 선택지·해설을 별도로 재확인; q11의 교점 한 개/단위구간 판단은 (증가하는 지수조각의 최소 도함수 ln3와 x≥2의 로그 기울기 상한) 및 부호변화로 확인.
- 실제 공식 SVG 렌더는 `ARCHIVE_PREFLIGHT_FAIL`: 원격 배포가 아닌 로컬 실행에서 Chromium 런처는 있으나 바이너리 `/usr/lib/chromium/chromium`이 없어 실행되지 않았다. 렌더 성공 **0/15**, `RENDER_NOT_RUN` **15/15**. SVG·PNG·모바일·A4 실물 검수도 모두 `NOT_RUN`.
- 산출 SVG나 시험지 JS·원본 PNG·기출 SVG·레거시 JSON·엔진은 변경하지 않았다.
