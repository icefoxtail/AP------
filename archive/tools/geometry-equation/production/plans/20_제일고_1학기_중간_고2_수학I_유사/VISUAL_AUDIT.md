# VISUAL_AUDIT — 20_제일고_1학기_중간_고2_수학I_유사

- 기준: GitHub main `1f7e61e4362ef7fa9a7009897c2b04e7f187c47d`의 `archive/exams/similar/high/h2/1mid/20_제일고_1학기_중간_고2_수학I_유사.js` (24문항, P24/S24).
- 분류: REQUIRED 0, BENEFICIAL 15, EXEMPT 33, 합 48축. P와 S를 각각 독립 판정한다. EXEMPT는 도식 없음이지 수학 검수 면제가 아니다.
- 현행 유사 JS의 문제·보기·정답·해설이 유일한 제작 기준. JS·원본 자산은 변경하지 않았다.
- 비교 자산: 기출 JS, 기출 PNG `q08.png`, `q17.png`; 해당 기출 stem에 SVG 및 -vN 변형 없음(원격 Git 트리 전체 조회); 직접 연결된 유사 SVG `q3-solution.svg`, `q4-solution.svg`, `q5-problem.svg`, `q24-solution.svg`; 기존 공식 JSON 10개와 `DRAWN_FEATURE_PARITY.md`. 레거시 폴더 없음.
- 공식 실행형 JSON 11개 = 기존 10개 **무수정 보존** + 신규 `q16-solution.plan.json` 1개. 기존 증거 `DRAWN_FEATURE_PARITY.md`는 변경하지 않음.
- 검증: JSON 파싱/공식 Schema·엔진 계약/Shallow lint/Full lint는 해당 폴더 11/11 PASS (현재 의존성에서 재실행). STATIC_FIELD_PARITY 11/11 원문-필드 대조. DRAWN_FEATURE_PARITY 정적 완전 9, **부분 2(q18 P/S)**; 실제 렌더 0/11, RENDER_NOT_RUN 11/11. SVG/PNG/모바일/A4 실물 시각 검수 NOT_RUN.
- 독립 SymPy: 24/24 현행 선택지·서답 계산 결과 일치. 복잡한 정의역·부호·이차 극값은 각각 별도 풀이와 대응시킴. 검산 스크립트는 작업자의 무추적 `.tmp/h2-math-check.py`; 공식 폴더 밖으로 커밋하지 않음.

## 전 문항 P/S 독립 분류 및 수학 검산

| qid | P 판정 및 독립 이유 | S 판정 및 독립 이유 | 독립 계산 및 답 | 공식 plan |
|---|---|---|---|---|
| q01 | EXEMPT — 분수 밑의 유리 지수 계산에 위치·형상 조건이 없다. | EXEMPT — 곱한 지수 -2/3과 역수 27/8의 거듭제곱만으로 풀이가 닫힌다. | (27/8)^(2/3)=9/4, ② | P — / S — |
| q02 | EXEMPT — 로그의 진수 64와 방정식 log_x64=3으로 x가 결정된다. | EXEMPT — x³=64와 밑 조건 x>0, x≠1만 검사하면 된다. | x=4, ④ | P — / S — |
| q03 | EXEMPT — 1<x<27과 감소 로그함수는 식으로 정확히 제시돼 있다. | BENEFICIAL — 밑 1/3의 감소 및 경계 높이 0, -3을 곡선으로 비교하면 부등호 방향이 명확하다. | log_(1/3)27=-3, b-a=3, ① | P — / S [q03-solution.plan.json](./q03-solution.plan.json) |
| q04 | EXEMPT — 5π/4가 가리키는 사분면을 묻는 문장 자체가 완결돼 있다. | BENEFICIAL — 225° 동경과 세 번째 사분면을 한 좌표도식에서 보여 주면 해설을 돕는다. | 5π/4=225°, 제3사분면, ⑤ | P — / S [q04-solution.plan.json](./q04-solution.plan.json) |
| q05 | BENEFICIAL — 주어진 O, P(-5,12) 사이의 동경 및 θ를 위치에 따라 보여 주면 삼각비 정의가 쉽다. | BENEFICIAL — P에서 x축에 내린 수선과 5·12·13 직각삼각형이 음수 코사인 이해에 유익하다. | r=13, sin+cos=(12-5)/13=7/13, ③ | P [q05-problem.plan.json](./q05-problem.plan.json) / S [q05-solution.plan.json](./q05-solution.plan.json) |
| q06 | EXEMPT — 세 진위 문장이 제곱근 개수와 실수성에 관한 정량·논리 판단이다. | EXEMPT — x⁴=16의 네 복소근, x³=-27의 단일 실근, 짝수차 음수 불가능성으로 충분하다. | ㄱ 거짓(±2,±2i), ㄴ·ㄷ 참, ② | P — / S — |
| q07 | EXEMPT — 9^x=2^y=6은 모두 대수 관계다. | EXEMPT — 6^(1/x+2/y)=9·4=36을 도출하면 그림 없이 결론이 난다. | 1/x+2/y=2, ④ | P — / S — |
| q08 | BENEFICIAL — 지수곡선이 두 미지 x좌표에서 4,144를 지나는 상황을 위치로 비교하면 도움이 된다. | BENEFICIAL — 지수값의 비가 x좌표 선형결합과 연결되는 과정을 그래프에 보조선으로 나타내면 유익하다. | b-2a=log_3(144/16)=2, ① | P — / S — |
| q09 | EXEMPT — π<θ<3π/2가 사분면 범위를 이미 명시한다. | BENEFICIAL — 제3사분면 동경에 sin·cos 음, tan 양 부호를 놓으면 절댓값 부호 처리가 명료하다. | -sinθ-cosθ+tanθ, ③ | P — / S [q09-solution.plan.json](./q09-solution.plan.json) |
| q10 | EXEMPT — 로그 치환 2t²-5t-3=0의 두 해를 구하는 문제다. | EXEMPT — t=-1/2,3을 원래 x로 역변환하면 대수로 해결된다. | αβ=√3/27, ⑤ | P — / S — |
| q11 | EXEMPT — 9^(2x)-8·9^x+9=0은 치환 이차방정식이다. | EXEMPT — 근의 합·곱으로 (3^α+3^β)²=14를 얻으면 된다. | √14, ② | P — / S — |
| q12 | EXEMPT — 근호의 실수 정의역을 판정하는 논리형 문장이다. | BENEFICIAL — sin>0, cos<0을 제2사분면 동경으로 그리면 정의역 판단을 시각적으로 확인한다. | 제2사분면, ④ | P — / S [q12-solution.plan.json](./q12-solution.plan.json) |
| q13 | EXEMPT — 증식 시간 90시간·3시간 주기와 로그 근삿값으로 모두 계산 가능하다. | EXEMPT — 2^30의 상용로그 9.030에서 정수 자릿수 10을 얻는다. | 10자리, ① | P — / S — |
| q14 | EXEMPT — 제1사분면과 sinθcosθ=1/8의 대수적 조건만 있다. | EXEMPT — (sinθ+cosθ)²=5/4와 양의 부호로 답이 유일하다. | 4√5, ⑤ | P — / S — |
| q15 | EXEMPT — 전파 감쇠비 F=10log(B/A)는 수식적 비율 모델이다. | EXEMPT — 주어진 10^(3/10)=2를 그대로 사용해 B/A=2/5를 계산한다. | 2/5, ③ | P — / S — |
| q16 | EXEMPT — 제3사분면 및 삼각함수 식이 모두 텍스트로 정의된다. | BENEFICIAL — 해설에서 sin=-12/13을 얻은 뒤 5-12-13 수선을 제3사분면에 보이면 cos의 부호가 확실하다. | sin=-12/13, cos=-5/13, ① | P — / S [q16-solution.plan.json](./q16-solution.plan.json) |
| q17 | BENEFICIAL — 로그곡선의 두 점·y축 수선발과 AB=2의 세로 간격은 공간 관계이므로 도식이 유익하다. | BENEFICIAL — 로그의 차 log_3(b/a)=2가 세로 거리임을 보조선과 함께 확인하면 유익하다. | b/a=3²=9, ⑤ | P — / S — |
| q18 | BENEFICIAL — 중심각·호 길이와 넓이가 다른 두 부채꼴을 나란히 보면 조건 구별이 쉽다. | BENEFICIAL — 각각 반지름 6, 4를 호/넓이와 연결하는 두 부채꼴 그림이 풀이에 도움 된다. | r_A=2/(1/3)=6, r_B=√16=4, 합10, ③ | P [q18-problem.plan.json](./q18-problem.plan.json) / S [q18-solution.plan.json](./q18-solution.plan.json) |
| q19 | EXEMPT — x+y=1/50의 양수 조건과 로그합 최댓값은 대수적 최적화다. | EXEMPT — AM-GM에 의해 xy≤10^-4이며 로그가 증가한다. | 최댓값 -4, ④ | P — / S — |
| q20 | EXEMPT — log_3 7의 정수·소수 부분이라는 산술 정의를 사용한다. | EXEMPT — 분자의 통분식이 분모와 소거되어 1/3^(x+y)가 된다. | 1/7, ② | P — / S — |
| q21 | EXEMPT — 중첩근호를 3의 지수로 바꾸는 순수 기호연산이다. | EXEMPT — 안쪽에서 3^(3/2), 다음 3^(15/4), 바깥 3^(23/8)을 순서대로 계산한다. | k=23/8 | P — / S — |
| q22 | EXEMPT — 제3사분면과 cos=-5/13이 식으로 충분히 주어진다. | BENEFICIAL — 5-12-13 직각삼각형과 두 음의 좌표를 보여 주면 sin·tan의 부호를 확인하기 쉽다. | sin=-12/13, tan=12/5 | P — / S [q22-solution.plan.json](./q22-solution.plan.json) |
| q23 | EXEMPT — 두 소수 부분의 일치 조건은 로그의 정수 차 조건이다. | EXEMPT — 5log x−4log x=log x가 [3,4)의 유일한 정수 3으로 고정된다. | x=1000 | P — / S — |
| q24 | EXEMPT — 함수식과 x∈[3,81]만으로 극값 문제가 성립한다. | BENEFICIAL — t=log_3 x∈[1,4]의 이차함수 꼭짓점과 양 끝을 동시에 놓으면 극값 비교가 명확하다. | t=1에서 -11 최대, t=3에서 -15 최소 | P — / S [q24-solution.plan.json](./q24-solution.plan.json) |

## 원본 비교·정적 제약·후속 기능

1. `ORIGINAL_EXAM_PNG_CONFLICT` q08: 기출 PNG에 실제 보이는 식은 `y=2^x`, 수평선 높이는 **3, 18**이며 아래에 `a,b`가 표기됨. 현행 유사 JS는 **`y=3^x`, 점의 높이 4, 144**다. PNG의 4·144 표기를 주장하지 않는다. 기출 JS 발문은 2^x 및 그림 인용, 현재 유사 수치는 별도다. q08 P/S에는 매개변수 `a=log_3 4, b=log_3 144`의 정확한 곡선 위 점과 보조선을 한 도식에 묶는 표준 plan이 없어 신규 제작하지 않음. `ENGINE_CAPABILITY_PENDING: PARAMETRIC_EXPONENTIAL_LOG_X_BINDING`.
2. `ORIGINAL_EXAM_PNG_CONFLICT` q17: 기출 PNG의 곡선 라벨은 `y=log_2 x`, 수선의 발을 `A, B` 및 x축의 `A′(a,0), B′(b,0)`로 나타냄. 기출 JS의 거리 `AB=3`은 **PNG에 숫자 3으로 그려져 있지 않으며** JS 텍스트에 있음. 현행 유사 JS는 `y=log_3 x`, `AB=2` 및 y축 수선발 `A,B`이다. 기출 PNG의 숫자와 기출 JS의 서술을 구분했다.
3. 기존 `q18-problem/solution.plan.json`은 두 부채꼴의 V를 고정밀 **유리 근삿좌표**로 둔 채 중심각 라벨을 `1/3 rad`, `2 rad`로 표시한다. 각 V의 반지름제곱 잔차는 A `-3.4754×10^-13`, B `-9.3439×10^-14`; 0이 아니다. 기존 JSON10 중 동일 2개를 무단 대체하지 않았으며 q18 P/S **DRAWN_FEATURE_PARITY=PARTIAL**로 강등한다. 각의 정확한 라디안 기하와 호 길이·넓이를 동시에 구성하려면 `ENGINE_CAPABILITY_PENDING: EXACT_RADIAN_POLAR_POINT`(rational-radian angle with exact arc & radius) 필요. 작동하지 않는 비공식 도형이나 손 SVG로 대체하지 않는다.
4. q17 P/S `ENGINE_CAPABILITY_PENDING: PARAMETRIC_LOG_POINT_BINDING`: 문자 a,b의 곡선 위 점과 y축 수선, `AB=2`를 같은 수학적 매개변수로 연결할 정확한 symbolic point/foot/distance 계약이 없다. 예시 a=1,b=9를 원문 고정값인 양 쓰지 않았다.
5. 현행 유사 q05 P의 주어진 좌표(-5,12)와 S의 5-12-13, q16 S의 제3사분면 5-12-13, q18의 두 부채꼴, q24 S의 t∈[1,4] 표시는 각 정적 JSON 노드와 대조했다. 문제축 설명에 풀이 중간값·정답을 쓰지 않았다.
6. 신규 원문 수학 모순 `CONTENT_CONFLICT_SOURCE`는 독립 검산 24문항에서 확인되지 않았다. q08·q17 차이는 현행 유사 결함이 아니라 **기출과의 변형 차이**다. 실제 렌더 검수와 기존 `DRAWN_FEATURE_PARITY.md`의 과거 정적 PASS 주장은 이번 독립 정적 판정을 대체하지 않는다.

## 검증 게이트와 실행 경계

- 전체 JSON 11개: 파싱 11/11, Schema·계약 11/11, Shallow 11/11, Full 11/11. `STATIC_FIELD_PARITY`는 좌표·수식·문항별 조건의 실제 필드 확인 11/11; 수학적 유한 좌표의 근삿값은 별도 PARTIAL.
- 새 환경의 `/usr/bin/chromium`은 런처만 있으며 `/usr/lib/chromium/chromium` 및 `/opt/google/chrome/chrome` 실행 파일이 없다. 공식 렌더러 실제 재시도는 강남여고 q11 S에 대해 `ARCHIVE_PREFLIGHT_FAIL`(Chrome missing)을 냈다. 따라서 이 학교 11개도 **RENDER_NOT_RUN**, 실제 SVG 생성·PNG·모바일·A4는 **NOT_RUN**; 전부 정적 검수다.
- 기존 유사 SVG는 현행 소스와의 직접 연결 참고물로만 읽었고, 새 SVG를 손으로 만들거나 태그를 고치지 않았다.
