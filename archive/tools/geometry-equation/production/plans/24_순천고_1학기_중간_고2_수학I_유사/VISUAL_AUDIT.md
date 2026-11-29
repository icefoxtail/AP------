# 2024 순천고 고2 1학기 중간 수학Ⅰ 유사 — P/S 독립 시각 감사

## 정본과 실제 원본 자산

- 정본: `archive/exams/similar/high/h2/1mid/24_순천고_1학기_중간_고2_수학I_유사.js`, **24문항·48축**. 최신 원격 main `a38e737a48ea99a76ff915efb4ca12c7fce28a73`에서 열린 PR 88건, 변경 파일 3,579개 전체를 대조하여 JS·공식 폴더·연결 유사 SVG·레거시 점유 0 확인.
- 대응 기출: `archive/exams/original/high/h2/1mid/24_순천고_1학기_중간_고2_수학I.js`. 실제 기출 PNG `q13.png`, `q17.png`, `q19.png`를 **각각 화면으로 직접 확인**했다. 기출 SVG `q11/q13/q17/q18/q20/q24-solution.svg`, 변형 `q11/q18/q20/q24-solution-v2.svg`를 별개 자산으로 확인했다(해당 v3·v4 없음). 기출 `q11/q13/q18/q20/q24-solution.visualSpec.json` 및 `.render-report.json`도 기존 **기출** 증거이지 현행 유사의 렌더 검수가 아님. 직접 연결 유사 SVG `q17-problem.svg`(기존 합성 패널)를 XML로 확인했다.
- 레거시 `archive/exams/similar/high/h2/1mid/24_순천고_1학기_중간_고2_수학I_유사_plans/q17-problem.plan.json` 전문 확인. `solid-figure-v1`의 한 변 **6** 정육면체는 현행 부피 128의 정확한 모서리 \(2^{7/3}\)이 **아니며**, `mappedTo=PRESERVED_ARCHIVE_BANK`도 무효 경로다. 엔진의 `SOLID_PARAM_INVALID`로 정확한 거듭제곱 치수도 수용되지 않아 레거시를 공식 폴더로 복사하거나 임의 소수로 근사하지 않음. 공식 기존 JSON·감사 문서 없음.
- **ORIGINAL_EXAM_PNG_CONFLICT**: 기출 q13 PNG/JS 부채꼴 반지름 **6**, 현행 **9**(기출 결과 π, 현행 9π/4); 기출 q17 PNG/JS 정육면체 부피 **2⁵**, 현행 **2⁷**(기출 73, 현행 113); 기출 q19 PNG/JS **2log₂ x, AB=BD=2**와 현행 **4log₂(x−1), AB=2, BD=4**는 다른 도형이다. 기출 PNG에 없는 현행 수치가 PNG에 인쇄되어 있었다고 주장하지 않는다.
- **ORIGINAL_EXAM_SVG_VARIANT_CONFLICT**(수식 변화 구별): q20 기출 곡선 밑 5·1/3 및 정수점 9 vs 현행 밑 3·1/2 및 해설 정수점 7. q24 기출 밑 3/2·답 63/11 vs 현행 밑 4/3·답 258/41. 기본형과 -v2는 각기 다른 출처 표현으로 유지하며 현행 plan의 수식으로 재해석하지 않는다.
- **CONTENT_CONFLICT_SOURCE 확정 q09**: 현행 문제 \(225^x=9,25^y=81\)에서 \(1/x-2/y=1\)이다. 이는 **보기④**인데 현행 `answer`는 **⑤(2)**이고 현행 해설 마지막 계산은 **1**이다. 문제·보기·답·해설 충돌이므로 원본 JS를 고치지 않았다. 단순 엔진 미지원이나 기출 수치 차이가 아님.
- **SOURCE_INTERPRETATION_RISK q20**: 원문에는 경계 그림이 없고 세 로그·지수곡선과 두 좌표축이 만드는 영역의 연결 성분·포함 경계가 그림 없이 모호할 수 있다. 현행 해설의 정수 열 1+2+4=7은 별도 대조했으나, 엔진에서 임의의 한 영역을 색칠해 `FULL`이라 주장하지 않는다. q23은 주어진 반올림 상용로그(0.3010, 0.4771, log5.636)로 5.636%를 얻고 실제 \((3/4)^{10}\)의 5.63135%와 차이가 있으므로 **주어진 로그 근사에서 생긴 차이**이며 발문이 약값을 요구하는 이상 확정 원문 충돌로 보지 않는다.

## 24문항의 문제(P)·해설(S) 독립 판단

| 문항 | P: 판단과 구체적 이유 | S: 판단과 구체적 이유 | 독립 검산 및 계획 |
|---|---|---|---|
| q01 | **EXEMPT** — 거듭제곱 참거짓을 묻는 다섯 기호식, 공간 관계 없음. | **EXEMPT** — 음수·근호의 실수 지수 정의를 항별로 대조함. | 잘못된 진술 ①. |
| q02 | **EXEMPT** — \(a^{2x}=5\)와 세제곱 비율 하나. | **EXEMPT** — \(u=a^x\), \(u^2=5\)를 대입해 \(u^2+1+u^{-2}\)로 정리함. | 31/5, ④. |
| q03 | **EXEMPT** — 다섯 동경의 각도 값을 모두 제시함. | **EXEMPT** — 각을 360°로 나눈 나머지만 비교. | −870°가 다른 동경, ②. |
| q04 | **EXEMPT** — 제4사분면과 cos=5/13이 명시됨. | **EXEMPT** — sin 부호가 결정되어 직각삼각형 비율 수식으로 충분. | tan=−12/5, ⑤. |
| q05 | **EXEMPT** — 상용로그표가 발문에 `<table>`로 이미 인쇄되어 별도 SVG가 필요 없음. | **EXEMPT** — 주어진 표 수치와 소수자리 덧셈. | 3.1432, ③. |
| q06 | **EXEMPT** — 이차방정식 근과 로그의 합만 있음. | **EXEMPT** — 근의 합 2√2와 차 8을 곱해 로그함. | 9/2, ①. |
| q07 | **EXEMPT** — 로그의 밑·진수 양수 조건, 밑≠1이 식에 명시됨. | **EXEMPT** — 부호표와 두 이차식 인수만 조사. | x<2, ④. |
| q08 | **EXEMPT** — 네 변환 후보의 식이 모두 주어짐. | **BENEFICIAL** — 로그곡선 이동·대칭과 \(\log_2 x^2\)의 양·음 두 가지 가지를 구별해야 함. **ENGINE_CAPABILITY_PENDING S** (두 가지 로그 분기와 나머지 변환을 한 비교 도표에 정확하게 결합). | ㄱ·ㄴ·ㄹ, ②. |
| q09 | **EXEMPT** — 두 지수 등식만 지정. | **EXEMPT** — 밑변환으로 값을 직접 얻음; 그림이 원문 오답을 해결하지 않음. | 독립 값 **1(④)** vs 지정 **⑤(2)**, **CONTENT_CONFLICT_SOURCE**. |
| q10 | **EXEMPT** — 유한 구간과 로그 속 이차식 조건을 수식으로 완전히 기재함. | **BENEFICIAL** — 감소 로그에 이차함수 진수를 합성할 때 최대 진수→최소 로그 위치가 중요. **ENGINE_CAPABILITY_PENDING S** (로그에 이차 진수가 들어가는 곡선). | a=6, ③. |
| q11 | **EXEMPT** — 변환 식·<보기>의 치역과 이동량이 문자로 완결됨. | **BENEFICIAL** — 원함수·변환곡선·점근선 y=4의 관계를 실제 곡선으로 비교. | 4+4−2+4=10, ①. `q11-solution.plan.json`. |
| q12 | **EXEMPT** — \(x>0\)의 지수 방정식만 존재함. | **EXEMPT** — 밑 1 예외와 나머지 지수 등식의 이차해를 결합. | x=1,4 합 5, ②. |
| q13 | **BENEFICIAL** — 반지름 9인 부채꼴·선분 EA의 반원·OB와의 **접선 관계**가 원문 핵심인데 현행 발문 그림이 없음. **ENGINE_CAPABILITY_PENDING P** (원호·반원 접선 및 접점의 정확한 공동 작도). | **BENEFICIAL** — 중심 M에서 OB로 내린 수선과 sinπ/6=1/2를 실제 직각 표시로 전달해야 함. **ENGINE_CAPABILITY_PENDING S**. | r=3, \(T_1=27π/4,T_2=9π/2\), 차 9π/4, ④. |
| q14 | **EXEMPT** — sinθ, cosθ가 주어진 이차방정식의 두 근이라는 식적 조건. | **EXEMPT** — 근과 계수 관계·삼각 항등식으로 \(a=±1/√5\) 도출. | 곱 −1/5, ⑤. |
| q15 | **EXEMPT** — 세 지수와 네 진수의 방정식 집합을 모두 명시. | **EXEMPT** — 짝수 차수의 음수 불가와 양/음 두 실근을 계산. | 서로 다른 실근 16, 보기 ㄴ·ㄷ, ③. |
| q16 | **EXEMPT** — 제3사분면과 탄젠트 reciprocal 합만 있음. | **EXEMPT** — \(\sin\theta\cos\theta=1/6\), 부호를 사용한 세제곱합. | −5√3/9, ①. |
| q17 | **REQUIRED** — 그림의 정육면체 꼭짓점 A,F,C 및 세 **면 대각선**의 연결이 발문 해석에 필수. **ENGINE_CAPABILITY_PENDING P** (부피 2⁷의 정확 모서리 2^(7/3)을 `solid-figure-v1`이 `SOLID_PARAM_INVALID`로 거절; 임의 6·소수 길이 사용 금지). | **BENEFICIAL** — AFC가 정삼각형임을 세 면 대각선을 통해 보이면 도움이 됨. **ENGINE_CAPABILITY_PENDING S**, 동일한 정확 길이 한계. | 넓이 √3·2^(11/3), 10·11+3=113, ②. |
| q18 | **BENEFICIAL** — \([-7,7]\)의 짝함수 조각들과 지수곡선이 교차하는 모습을 식만으로 즉시 알기 어려움. **ENGINE_CAPABILITY_PENDING P** (양/음 각 네 선분과 지수의 한 축 완전 통합, 최대 여섯 곡선 제약). | **BENEFICIAL** — 부호 변화로 세는 여섯 내부 교점과 x=0의 1개를 확인하는 도표. **ENGINE_CAPABILITY_PENDING S**, 동일 조각 정확 렌더 보류. | 음측 3·양측 3·원점 1, 합 7, ④. |
| q19 | **BENEFICIAL** — 미지 위치 A,B,C,D의 수평/수직 연결과 두 곡선이 핵심. **ENGINE_CAPABILITY_PENDING P** (해설로 구할 교점·절편을 문제축 선공개하지 않고 조건으로 구속). | **BENEFICIAL** — 실제 로그·지수곡선과 A(3,4),B(5,4),C(6,8),D(5,8), 사다리꼴 및 수직 BD를 그림 필드에 구현. | (2+1)·4/2=6, ⑤. `q19-solution.plan.json`. |
| q20 | **BENEFICIAL** — 세 곡선과 좌표축이 가리키는 영역의 정확 경계가 있어야 함. **ENGINE_CAPABILITY_PENDING P** (세 곡선 사이 복합 닫힌 영역 및 포함 경계의 해석). | **BENEFICIAL** — 각 정수 x열의 정수 y개수를 경계로 세는 것이 풀이 핵심. **ENGINE_CAPABILITY_PENDING S**, 임의 경계 채움 금지·**SOURCE_INTERPRETATION_RISK**. | 현행 해설 세 열 1+2+4=7, ③. |
| q21 | **EXEMPT** — 실수 밑 \(x+1\)의 지수 부등식과 정의역이 문자로 주어짐. | **EXEMPT** — 밑이 0~1인지 >1인지에 따른 부등호 반전·부호표. | 0<x<3, 서답형. |
| q22 | **EXEMPT** — 로그 밑과 진수·유한 정수범위가 모두 수식. | **EXEMPT** — x 정수≥3과 \(x^2-5x+5>0\)를 비교해 셈. | x=4,…,10 일곱 개, 서답형. |
| q23 | **EXEMPT** — 차단율 25%와 막 10장이 완결된 반복 곱 조건. | **EXEMPT** — \((3/4)^{10}\)과 제공한 상용로그 근사만 계산. | 정확값 약 5.63135%, 제공 로그로 5.636%→약5.64%, 서답형. |
| q24 | **BENEFICIAL** — 미정 A/B와 기울기 −1인 공통 직선 및 중점이 도형 관계를 가짐. **ENGINE_CAPABILITY_PENDING P** (풀이 후 절편·교점 좌표를 미리 노출하지 않고 미정 직선을 렌더해야 함). | **BENEFICIAL** — 밑 4/3 지수곡선 두 개·공통 직선·삼각형 OAB와 중점 M의 정확한 필드를 그림. | A(1,34/9), B(4,7/9), a=41/18, S=43/6, 2S/a=258/41, 서답형. `q24-solution.plan.json`. |

분모 **24×2=48축**: **REQUIRED 1 / BENEFICIAL 14 / EXEMPT 33**. 문제축 설명 필드에는 풀이로 얻은 미지 교점·정답을 적지 않았고, 기출 그래프의 수치를 현행 숫자로 오인하지 않았다.

## 공식 JSON 및 DRAWN_FEATURE_PARITY 경계

| 공식 JSON | 정적 판정 | 실제 그리는 필드·근거 |
|---|---|---|
| q11-S | **FULL** | `graphPlan.curves[0]`의 3^(−x), `curves[1]`의 −3^(−x−2)+4, `shiftX:-2`, `overlays.lines[0]` 점근선 y=4. |
| q19-S | **FULL** | 밑2 로그·지수의 실제 `curves`; 네 점 좌표와 `overlays.polygons` 사다리꼴 경계, `segments` 수직 BD. |
| q24-S | **FULL** | 밑 4/3 두 지수곡선과 공통 기울기 −1 직선, 실제 A/B/M/O 점 필드와 `overlays.polygons` 삼각형. |

- 신규 공식 JSON **3**, 기존 수정 0·보존 0, 레거시 직접 이관 0. 명확한 `ENGINE_CAPABILITY_PENDING` **12축**: q08-S, q10-S, q13-P/S, q17-P/S, q18-P/S, q19-P, q20-P/S, q24-P. q09은 엔진 공백이 아니라 **원문 충돌**이다.
- 독립 검산 **23/24 정합, q09 원문 정답과 해설 충돌 1**. 삼각함수·로그·정수 열·지수변환은 SymPy 및 별도 정확 산술로 대표 검증; 정본을 수정하지 않음.
- 공식 JSON에 JSON 파싱, Schema·실제 엔진 계약, Shallow·Full lint, `sourceQuote` 정본 문자열, `sourceConditions.mappedTo` 실제 필드 경로, 정적 `STATIC_FIELD_PARITY` 및 `DRAWN_FEATURE_PARITY`를 적용한다. `FULL`은 **실제 렌더 확인이 아닌 정적 구성 충실도**이다.
- Chromium 런처 `/usr/bin/chromium`만 있고 본체 `/usr/lib/chromium/chromium` 없음: SVG 공식 렌더는 **RENDER_NOT_RUN**, SVG/PNG/모바일 390px/A4 실제 시각 검수는 모두 **NOT_RUN**. 기존 기출 이미지나 `render-report`는 실물 검수의 대용으로 선언하지 않음.
