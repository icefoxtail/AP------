# 21 효천고 1학기 중간 고2 수학Ⅰ 유사 — P/S 독립 전수 감사

## 현행 기준·기존 증거 보존

- **제작 기준:** `archive/exams/similar/high/h2/1mid/21_효천고_1학기_중간_고2_수학I_유사.js` (SHA-256 `8561b984d01e55940a2417d02fe63a4825da42b545399555aaf090c4eabbbc00`). 21문항·문제 P 21축 + 해설 S 21축 = 42축; **REQUIRED 3 / BENEFICIAL 9 / EXEMPT 30**.
- **기출·직접 연관 자료:** 대응 원본 JS `archive/exams/original/high/h2/1mid/21_효천고_1학기_중간_고2_수학I.js`; `archive/assets/images/21_효천고_1학기_중간_고2_수학I/`의 PNG q06·q17·q18·q19·q20, SVG q20-solution. 대응 유사 SVG `archive/assets/images/21_효천고_1학기_중간_고2_수학I_유사/`의 q2-S, q7-S, q13-S, q14-P/S, q17-S, q19-S를 대조. 원본 SVG의 버전 접미 변형도 전체 파일 목록에서 조회했으며 이 시험지에는 `-v2` 등의 다른 변형이 존재하지 않는다. 실제 없는 기출 PNG나 그 위 수치가 존재한다고 주장하지 않는다.
- **기존 공식 증거:** 이 폴더의 기존 공식 실행형 9파일 **전부 읽고 수정하지 않음**: `q02-solution.plan.json`, `q07-solution.plan.json`, `q13-solution.plan.json`, `q14-problem.plan.json`, `q14-solution.plan.json`, `q17-solution.plan.json`, `q18-problem.plan.json`, `q18-solution.plan.json`, `q19-solution.plan.json`. 기존 `DRAWN_FEATURE_PARITY.md`도 그대로 **보존**하며, 이번 `VISUAL_AUDIT.md`만 신규 작성. 옛 검증 문서 머리글의 JS SHA-256 `13e04126…`와 **현행 실제 SHA-256 `8561b984…`가 달라서** 옛 문서만으로 현행 본문 일치를 선언하지 않고 21문항을 다시 독립 대조함.
- **PNG 조건 구별:** 기출 q17 PNG의 최대 1·최소 −3을 현행 유사 q17의 최대 5·최소 −3과 혼동하지 않음. 기출 q18 PNG의 `sin(πx/4)`를 현행 `sin(πx/6)`으로 대체하지 않음. 기출 q19 PNG의 `sin(kx/3)`를 현행 `sin(kx/4)`로 혼동하지 않음. 원본 q20 PNG의 직사각형을 현행 P(16,4),Q(a,log₂a)와 수치 검산 없이 동일시하지 않음. **ORIGINAL_EXAM_PNG_CONFLICT**는 기출 대비 변형을 기록하는 코드이며 현행 `CONTENT_CONFLICT_SOURCE`로 오인하지 않음.

## 21문항의 독립 P축·S축 판정과 수학 재검산

| q | 문제축 P: 등급·독립적 사유 | 해설축 S: 등급·독립적 사유 | 현행 원문에 대한 별도 계산 및 공식 plan |
|---|---|---|---|
| 01 | EXEMPT — 중첩 4제곱근과 로그 식 두 항이 문자로 완결. | EXEMPT — 지수의 분수 변환만으로 확인됨. | 2²=4, `log_{√5}√125=3`, 합 7(③). |
| 02 | EXEMPT — 로그 밑·진수 조건이 식 안에 모두 명시. | BENEFICIAL — 제외점 a=4가 있는 두 열린 구간의 경계를 수직선으로 판별하기 쉬움. | `(3,4)∪(4,7)`, `l+m+n=14`(①); `q02-solution.plan.json`, OPEN 경계 실제 구현. |
| 03 | EXEMPT — 두 지수 방정식과 요구식이 전부 명시. | EXEMPT — 거듭제곱 밑 변환으로 해결. | `2/x−3/y=log₂(12/3)=2`(⑤). |
| 04 | EXEMPT — 소리 크기·거리·로그 변환법을 모두 식으로 제시. | EXEMPT — 데시벨 계산만으로 결과 정해짐. | `94+20(log2−1)=80dB`(②). |
| 05 | EXEMPT — 밑 1/3의 지수부등식, 위치 정보 없음. | EXEMPT — 감소함수이므로 지수 차 비교. | `2x+3>x−1`, `x>−4`(④). |
| 06 | EXEMPT — 로그값의 5열 표가 문제에 이미 제공됨. | EXEMPT — f(M)+f(N)만 계산하면 표의 a와 일치. | `log(MN)=0.2+0.5=0.7`, `MN=a`(①); 기출 PNG q06은 별도의 참고 표/그림. |
| 07 | EXEMPT — 두 로그 함수 식과 평행이동이 완전하게 서술됨. | BENEFICIAL — 두 점근선 및 가로 3·세로 −2 이동을 실제 곡선으로 대조 가능. | 원함수 `log₂(x−1)+4` ⇒ 목표 `log₂(x−4)+2`, `a=3,b=−2`, `ab=−6`(③); `q07-solution.plan.json`. |
| 08 | EXEMPT — 기억 감소 모형의 모든 변수·숫자가 식으로 제공됨. | EXEMPT — 상용로그 근삿값을 대입하는 수치 계산. | `4^c=4/3`, `(0.60−0.48)/0.60=0.2`(②). |
| 09 | EXEMPT — 지수식의 비율만 계산, 기하적 조건 없음. | EXEMPT — 세제곱 인수분해로 값 결정. | `t=a^x=2`, `t²−1+t⁻²=13/4`(⑤). |
| 10 | EXEMPT — 로그 차의 정수 조건과 10≤x<100이 명시됨. | EXEMPT — k=4,5,6,7을 곱셈으로 정리 가능. | `4logx∈{4,5,6,7}` ⇒ `∏x=10^((4+5+6+7)/4)=10^(11/2)`(①). |
| 11 | EXEMPT — 이차방정식과 로그의 근 관계가 식으로 명시됨. | EXEMPT — 근 1,5의 역수 합으로 충분. | `5/1+1/5=26/5`(④). |
| 12 | EXEMPT — 로그 수열의 합 조건으로 모든 데이터 제공. | EXEMPT — 망원 곱의 소거만 적용. | `log₂((n+3)/3)=4`, `n=45`(②). |
| 13 | EXEMPT — −500°와 보기에 든 4개 동경이 도수·라디안으로 주어짐. | BENEFICIAL — 220° 동경 및 사분면 시각화가 각 변환 후 위치를 검산하게 함. | `−500°≡220°`, 보기 ㄱ210°·ㄹ−510°가 제3사분면(③); `q13-solution.plan.json`의 분수 좌표는 각 방향 고정밀 근사임을 구별. |
| 14 | REQUIRED — 부채꼴 두 반지름과 호 사이의 관계가 핵심 도형 조건이어서 호 4cm와 반지름 5cm의 소유자를 그림으로 분명히 전달. | BENEFICIAL — 중심각의 실제 각호와 길이 대응이 원호 공식 해석에 도움. | `θ=호/반지름=4/5 rad`(⑤); `q14-problem.plan.json`과 `q14-solution.plan.json` 둘 다 호·길이 표식 실제 구현, 문제축에서는 정답 중심각 선공개 금지. |
| 15 | EXEMPT — 사인·코사인 한 식으로 충분. | EXEMPT — 제곱 항등식과 역수 항등식을 바로 대입. | `(sin+cos)²=1/9` ⇒ `sin cos=−4/9` ⇒ `tan+cot=1/(sin cos)=−9/4`(①). |
| 16 | EXEMPT — 세 주기 함수가 문자식으로 완전히 열거되어 필수 그림 조건 없음. | BENEFICIAL — 절댓값 코사인·사인·탄젠트의 서로 다른 기본 주기를 곡선으로 비교하면 주기 합의 구조가 명료함. | `π/2+4π+3π=15π/2`(②). **ENGINE_CAPABILITY_PENDING S:** 무리수 평행이동 `+π`를 포함한 `|cos2x|`, `πsin(x/2)`, `tan(x/3)` 세 곡선을 같은 계약으로 정확히 배치·검증하는 복합 capability 없음. |
| 17 | EXEMPT — 최대·최소·첫 통과 x가 글과 숫자로 지정됨. | BENEFICIAL — 코사인 곡선의 첫 하강 교점을 주기와 같이 확인하는 데 도움. | 진폭4, `b=1,c=π/6,p=2π`; `ab+p/c=4+12=16`(④); `q17-solution.plan.json`. 기출 q17 PNG의 최대 수치와 현행 차이 유의. |
| 18 | REQUIRED — 그래프 안쪽의 직사각형 A/B/C/D, 어느 꼭짓점이 곡선·x축에 붙는지 및 밑변 BC=2는 핵심 도형 조건. | BENEFICIAL — x=3 대칭, B=2,C=4, 높이 sin(π/3)을 도형과 곡선에서 함께 확인할 수 있음. | A(2,√3/2),D(4,√3/2),B(2,0),C(4,0), 넓이 √3(③). `q18-problem.plan.json`/`q18-solution.plan.json` 모두 **곡선·꼭짓점·사각형 실제 구현**, 다만 B,C의 직각 네모 누락으로 **정적 PARTIAL·ENGINE_CAPABILITY_PENDING P/S**. `trig` 플롯에 rightAngles를 추가하면 동일 축척 엔진 조건에서 거절됨. |
| 19 | EXEMPT — 4개 교점의 정의·k,a 범위가 문장과 수식으로 완비. | BENEFICIAL — y=±a와 sin 파형의 각 교점 순서를 한 도식에 두면 α,β,γ,δ의 합 구조를 명확히 이해. | `(α+β)+(γ+δ)=4π/k+12π/k=16π/k`, 최소 양수 사인 해 π/6 ⇒ k최대96. **ENGINE_CAPABILITY_PENDING S:** 기존 `q19-solution.plan.json`의 k=4π,a=1/2 예시는 **교점 순서의 예시만**, `sin(α+β+γ+δ)=1/2`의 현행 조건은 충족하지 않음. 실제 k=96의 정확한 π 교점값을 공식 trig overlay로 구현할 능력 공백; 예시를 정합 PASS로 세탁 금지. |
| 20 | REQUIRED — 로그·지수곡선 위의 P/Q에서 내린 세로·가로선, 두 직사각형의 공통 영역이 문제 조건의 중심. | BENEFICIAL — 두 실제 직사각형과 겹침을 함께 보이면 넓이 차·공통 넓이의 혼동을 막음. | P직사각형 x∈[2,16],높이4,넓이56. Q는 n8에서 x∈[3,256],높이8,넓이2024. 공통넓이 `4(16−log₂8)=52`, `D=2024−56=1968`. **ENGINE_CAPABILITY_PENDING P/S:** 변수 a인 로그/지수 접속·직사각형과 공통영역 및 x=3,16,256을 위한 정확한 축 절단/연동 표시 지원 부족; 무단 근사 그림 금지. |
| 21 | EXEMPT — 로그 정수부분 부등식의 자연수 개수만 문제. | EXEMPT — k=0,1,2의 범위별 정수 개수 직접 합산으로 충분. | k0: n2…4 3개, k1:9…24 16개, k2:42…100 59개, 총78개. |

## 모든 기존 JSON 보존 및 정적 검증

| 공식 JSON(모두 **기존 보존**) | STATIC_FIELD_PARITY | DRAWN_FEATURE_PARITY **정적** | 엔진에 실제 매핑된 핵심 요소 |
|---|---|---|---|
| `q02-solution` | PASS | PASS | SET 열린 경계 3,4,7과 허용 구간 (3,4)∪(4,7). |
| `q07-solution` | PASS | PASS | 로그곡선 2개, y절편·점근선, 수평·수직 평행이동 보조선. |
| `q13-solution` | PASS | PASS | 동경 220°, 제3사분면 좌표 및 기준축·각호. |
| `q14-problem` | PASS | PASS | 부채꼴 반지름 5, 호 길이 4의 실제 치수·원호(정답 각도는 P 텍스트에서 가림). |
| `q14-solution` | PASS | PASS | 같은 호 길이에 중심각 4/5rad의 실제 표식 추가. |
| `q17-solution` | PASS | PASS | `4cos(x+π/6)+1`, x=−π/6 최대, x=π/6에서 높이 3 첫 교차. |
| `q18-problem` | PASS | **PARTIAL** | `sin(πx/6)`와 A/B/C/D·BC 길이는 실제 그림 필드에 있으나 B,C 직각 네모 누락. |
| `q18-solution` | PASS | **PARTIAL** | 두 수직변·윗변의 좌표가 수학적으로 맞지만 직각 둘 미표시. |
| `q19-solution` | PASS | **PARTIAL** | `sin(πx)` 대표 예시 k=4π의 교점 순서만 구현; 원문 k 최대96·교점합 조건을 충족하지 않음. |

- 기존 `DRAWN_FEATURE_PARITY.md`의 **6 PASS / 6 ENGINE_CAPABILITY_PENDING 축** 결과를 이 감사에서 재확인하되, 기존 공식 JSON 9개를 다시 full/shallow lint로 검증하고 외부 수정 없이 보존했다. **STATIC_FIELD_PARITY 9/9 PASS**는 필드 존재·값의 정적 대조이지 미구현 직각이나 실제 k=96 조건까지 PASS했다는 뜻이 아니다. JSON 기준 DRAWN_FEATURE_PARITY **정적 FULL 6 / PARTIAL 3**, 미계획 엔진 보류 q16-S 및 q20-P/S 3축 별도 집계. **ENGINE_CAPABILITY_PENDING 총 6축:** q16-S, q18-P, q18-S, q19-S, q20-P, q20-S.
- **독립 수학 검산:** 21/21 문항의 현행 선택지·정답·해설이 일치함을 대수, SymPy 정밀값, 수치·정수 열거로 검증. 특히 q19의 최댓값 k=96과 q20에서 **겹침 영역을 뺀 대칭차가 아니라 두 직사각형 넓이의 절댓값 차** `|2024−56|=1968`임을 원문 정의로 확정함. **신규 CONTENT_CONFLICT_SOURCE 0**, SOURCE_INTERPRETATION_RISK 신규 확정 0.
- **JSON 총수 9**, 신규 0/수정 0/기존 보존 9/레거시 편입 0. JSON 파싱·공식 Schema/엔진 계약·Shallow lint·Full lint는 9/9 PASS. 기존 SVG를 직접 수정하지 않음.
- **실제 렌더·시각 검수**: 실행 환경 `/usr/bin/chromium`은 런처만 존재하고 `/usr/lib/chromium/chromium` 본체 부재. 공식 실제 SVG 렌더 **0/9**, `RENDER_NOT_RUN` **9/9**; SVG·PNG·모바일·A4 실제 시각 검수는 전부 **NOT_RUN**. 정적 검증을 실제 render PASS로 표기하지 않는다.
