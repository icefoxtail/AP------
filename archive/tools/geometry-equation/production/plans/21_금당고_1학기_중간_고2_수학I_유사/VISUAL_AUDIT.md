# 2021 금당고 고2 수학Ⅰ 1학기 중간 유사 — 공식 SVG production plan 독립 감사

## 범위·선정·증거

- 제작 기준(수정하지 않음): `archive/exams/similar/high/h2/1mid/21_금당고_1학기_중간_고2_수학I_유사.js`의 실제 `questionBank` **22문항**. 문제 P 22축, 해설 S 22축, 합계 **44축**.
- 판정 합계: **REQUIRED 2 / BENEFICIAL 22 / EXEMPT 20**. REQUIRED는 그림 없이는 순환 사각형의 수직 대각선/반원 호 영역의 위치 관계를 학생이 판독하기 어렵다는 뜻이지, 문항 JS를 고쳐도 된다는 뜻이 아니다.
- 직전 GitHub 원격 선정 main `8703e77a3c0a27be7a921328487ff8571ccc9ed0`; 전체 고2 유사 JS 117개·열린 PR 88건의 변경 파일 전 페이지 조사 후 두 대상이 미완료·비충돌임을 확인했다. Windows 큐 미사용.
- 기출 대응: `archive/exams/original/high/h2/1mid/21_금당고_1학기_중간_고2_수학I.js`, `archive/assets/images/21_금당고_1학기_중간_고2_수학I/`의 PNG(q15,q16,q18,q19)·SVG(q11,q13,q14,q16,q17,q18,q22), 직접 연결된 `_유사/`의 SVG(q15-P,q16-P,q19-P). 원격 트리에서 해당 기출 stem의 `-v2`, `-v3`, `-v4` 및 그 밖의 번호 변형 SVG는 없음. 존재하지 않는 PNG/SVG를 봤다고 하지 않는다.
- 레거시 `archive/exams/similar/high/h2/1mid/21_금당고_1학기_중간_고2_수학I_유사_plans/`의 q15-P, q16-P, q19-P 세 JSON을 전부 대조했다. 공식 폴더는 이 작업 전에 존재하지 않았다.
- 분류의 의미: `REQUIRED` 필수 위치·영역 관계, `BENEFICIAL` 해법·공간 이해에 실제 도움, `EXEMPT` 식과 문장으로 충분. 두 축은 별개로 판단했다. 아래 `—`는 공식 JSON 미제작이며, 해설 이해상 유익하다는 분류와 공식 SVG 완료를 혼동하지 않는다.

## 전 문항의 문제축 P·해설축 S 독립 판정

| 문항 | P 판정 및 구체적 이유 | S 판정 및 구체적 이유 | 연결 공식 실행형 JSON |
|---|---|---|---|
| q01 | EXEMPT — 3의 거듭제곱 나눗셈 한 식에 위치관계가 없다. | EXEMPT — 지수법칙 6−4만 적용한다. | — |
| q02 | EXEMPT — 64를 밑으로 한 1의 로그값만 묻는다. | EXEMPT — 로그 정의로 0을 확인하며 도식이 계산을 추가 설명하지 않는다. | — |
| q03 | EXEMPT — 닫힌 x구간과 증가 지수함수 식이 명료하다. | BENEFICIAL — 양 끝점에서 3ˣ−1의 값이 0·8로 변하는 증가 그래프는 극값 판단을 보조한다. | — |
| q04 | EXEMPT — 두 로그의 진수 등식과 정의역 부등식이다. | EXEMPT — x=7 대입과 양의 진수 확인으로 완결된다. | — |
| q05 | BENEFICIAL — 서로 다른 각의 동경 일치 여부를 반직선 배치로 비교하면 혼동이 줄어든다. | BENEFICIAL — 240°와 5π/4의 방향 차이를 원 주위에 배치하면 나머지 선지와 구분하기 쉽다. | — |
| q06 | EXEMPT — sinθ+cosθ=1 한 식에서 곱을 요구한다. | EXEMPT — 양변 제곱 후 sinθ cosθ=0을 구하며 도형이 불필요하다. | — |
| q07 | EXEMPT — aˣ=bʸ=5ᶻ 및 역수 관계의 문자 조건이다. | EXEMPT — 양변에 로그를 취한 선형 관계로 ab=125를 결정한다. | — |
| q08 | EXEMPT — 상용로그 정수부·소수부를 숫자로 명시한다. | EXEMPT — 소수부 합동과 log의 정의로 N=400을 확인한다. | — |
| q09 | EXEMPT — 3ˣ와 3⁻ˣ의 대칭인 대수식 자체로 충분하다. | BENEFICIAL — t=3ˣ+3⁻ˣ≥2와 포물선 (t−1)²의 제한구간 최솟값을 보이는 그림이 유익하다. | — |
| q10 | EXEMPT — 판별식이 0 이상인 한 자리 정수 개수 문제이다. | EXEMPT — log₃ a≤1 또는 ≥3의 수 범위를 직접 나눈다. | — |
| q11 | BENEFICIAL — θ와 6θ 동경의 x축 대칭 관계는 원 위 각도 배치로 명확해진다. | BENEFICIAL — 7θ=2π, θ=2π/7와 차각 π/4의 연결을 호도 그림으로 이해한다. | — |
| q12 | EXEMPT — 전 실수 x의 지수부등식이다. | EXEMPT — t=3⁻ˣ>0으로 9t²+4t>k를 얻고 0으로의 극한을 비교한다. | — |
| q13 | BENEFICIAL — 반사·이동된 로그곡선과 이등변삼각형의 위치를 함께 보면 관계를 빨리 잡는다. | BENEFICIAL — A(-16,0), B(-8,2), O(0,0)과 수직이등분선·높이의 관계를 보여 주면 넓이 16의 유도가 선명하다. | — (S 오버레이 viewport 거절, 아래 엔진 공백 참조) |
| q14 | EXEMPT — 두 삼각비 곱의 부등식과 보기의 부호 조건이다. | BENEFICIAL — θ가 제4사분면임을 단위원 표시로 확인하면 ㄱ·ㄴ과 ㄷ의 판정이 명확해진다. | — |
| q15 | REQUIRED — 원에 내접하는 ABCD, AC⊥BD, 길이 AB·CD의 서로 다른 위치 관계가 주된 기하 조건이다. | BENEFICIAL — 원 안 직교 대각선으로 AB²+CD²=(2R)²을 설명하면 제곱근 관계의 출처가 보인다. | — (정확한 세제곱근 실현 공백) |
| q16 | REQUIRED — 반원의 호 CB와 두 선분 AB·AC가 둘러싸는 **정확한 영역**을 구별해야 한다. | BENEFICIAL — O와 OC를 추가해 삼각형 AOC 및 부채꼴 COB로 분해하면 면적 항이 대응된다. | `q16-problem`, `q16-solution` |
| q17 | BENEFICIAL — 두 로그곡선, 수평선 y=t, Q의 수직선을 한 좌표계에 두면 P·Q·R이 구별된다. | BENEFICIAL — PQ=n과 RQ의 로그 높이차 및 t<0에 따른 비교를 그림으로 확인할 수 있다. | — (매개변수 결합 공백) |
| q18 | BENEFICIAL — 중심 (n,2n)인 이동원과 원점원의 접선·접점 A의 상대 위치는 도식이 유익하다. | BENEFICIAL — 두 반지름 √5와 외부점 Pₙ에서 보이는 각의 변화가 f(n) 식으로 이어진다. | — (매개변수 접점 공백) |
| q19 | BENEFICIAL — [−2,2]에서 중간 높이 1, 양 끝 0인 사다리꼴 f의 전체 모습을 명확히 보여 준다. | BENEFICIAL — g=aᶠ의 짝함수성과 a>1/0<a<1에서 최소·최대가 바뀌는 원인을 f의 치역으로 추적한다. | `q19-problem`, `q19-solution` |
| q20 | BENEFICIAL — f₁~f₄의 서로 중첩된 V 역형 꼭짓점·끝점은 그래프로 보는 게 실질적으로 유익하다. | BENEFICIAL — 밑이 다른 두 로그곡선과 지수곡선의 접촉·교점 개수를 각각 나눠 세도록 보조할 수 있다. | — (복합 그래프 미제작; 임의 교점 그림 금지) |
| q21 | EXEMPT — 제2사분면 부호와 삼각비 한 등식만으로 충분하다. | BENEFICIAL — cos<0, sin>0을 단위원으로 확인하면 제곱근 부호 선택이 쉬워진다. | — |
| q22 | BENEFICIAL — 짝함수·주기 4·초기 두 직선 조각의 결합은 삼각파 도식으로 이해가 쉬워진다. | BENEFICIAL — [0,4]의 1-3-1-3-1 파형을 반복하고 로그와 교차시키면 k(1),k(2)의 큰 교점 수를 시각적으로 검산할 수 있다. | — (주기 4의 긴 교점 전체를 담는 검증된 plan 미제작) |

## 공식 JSON별 정적 실물 필드 대조

| 파일 | STATIC_FIELD_PARITY — 현행 JS 대조 | DRAWN_FEATURE_PARITY — 실제 그려지는 정적 필드 |
|---|---|---|
| `q16-problem.plan.json` | AB=12, 반지름 6, C=(-3,3√3), 호 CB=4π, 대상 영역 정확히 일치 | **FULL** — source-point, circle, 실제 반원 호, 길이 라벨, AB·AC, 닫힌 영역 fill. 문제축에 넓이 결과 미노출. |
| `q16-solution.plan.json` | 동일 정밀 좌표 및 OC=6, 삼각형 AOC와 부채꼴 COB의 합 | **FULL** — OC 선분과 삼각형/부채꼴 별도 region, 호의 실제 각 길이. |
| `q19-problem.plan.json` | 조각식 f=2+x / 1 / 2−x; 접합 x=−1,1, 양 끝 −2,2 | **FULL** — 3개의 실제 piece coefficients, breakpoints, closed domain/requiredPoints. |
| `q19-solution.plan.json` | 문제와 동일 f 및 f가 0~1을 오가는 범위의 해설 | **PARTIAL** — 실제 piecewise graph와 0·1 눈금, 끝점·연결점은 구현. 그러나 지수변환 g=aᶠ의 a별 두 가지 변화는 그려지지 않음. a가 정해지지 않아 임의 수치 곡선은 추가하지 않았다. |

`STATIC_FIELD_PARITY`는 JSON과 현행 JS를 대조한 정적 확인, `DRAWN_FEATURE_PARITY`의 FULL은 정적 렌더 대상 필드 확인이다. **실제 SVG 파일의 픽셀·태그가 검증되었다는 뜻이 아니다.** 네 JSON 전부 원래의 각 해당 축에만 대응한다. 다른 BENEFICIAL 축에 공식 plan이 없다는 사실은 별도로 남긴다.

## 독립 수학 검산 — 전 22문항

SymPy 1.14 + 독립 수식/수치 확인을 사용했다. 함수의 점/교점 개수는 필요한 구간 분할 및 단조성을 따로 확인하며, 해설 문구를 계산 결과의 근거로만 재사용하지 않았다.

| 문항 | 현행 정답 독립 확인의 핵심 |
|---|---|
| 01–04 | 3⁶/3⁴=9, log₆₄1=0, 3²−1=8, 4x−2=3x+5에서 x=7(진수 양수). |
| 05–08 | 240°와 5π/4는 다른 동경; sinθ cosθ=0; 로그 공통값에서 ab=125; 상용로그 소수부 합동으로 N=400. |
| 09–12 | t=3ˣ+3⁻ˣ≥2→(t−1)² 최소1; 허용 a={1,2,3}; 7θ=2π→cos(π/4)=√2/2; t=3⁻ˣ>0에서 9t²+4t의 하한0. |
| 13–14 | OB=AB이면 xB=−8, log₃(9)=2, 삼각형 넓이16; 사분면은 sin<0·cos>0인 IV. |
| 15 | t=∛10, R=t²+t, a=2(t²−t), 실제 a³=10(72−12a), p−q=60. |
| 16 | ∠COB=4π/6=2π/3, C=(-3,3√3), 삼각형 AOC=9√3, 부채꼴 COB=12π, ab=12×9=108. |
| 17–18 | 수직 로그 높이차 log₂(1+n/2ᵗ), t<0에서 n=12~50 총39; n=3·4·5의 (1/(n−1)+1/(n+1)) 합은 17/10→27. |
| 19–20 | f 짝함수·치역[0,1], g의 a 범위별 최솟값 판단; g/h/k와 4개 텐트 조각의 교점 수 각각 2·4·1→8. |
| 21–22 | 제2사분면에서 sin=3/5, cos=−4/5; 주기 삼각파와 로그의 교점은 6·60, 지수와 x²의 교점은 3·2→71. |

결과: **22/22 현행 해설·정답 정합성 PASS**, 확정 신규 `CONTENT_CONFLICT_SOURCE` **0건**. 수학 스크립트는 임시 외부 점검용이며 Git 변경에 포함하지 않는다.

## 원본과 유사 SVG의 차이·레거시 선별

1. **q15**: 기출 PNG에 실제 보이는 길이 표기는 `8√5`; 기출 JS의 R 값도 현행 `∛100+∛10`과 다르다. PNG에 현행 `4√10`이 있었다고 주장하지 않는다. 유사 SVG는 4√10을 표시하지만 레거시 plan의 원 중심/현/대각선에 유리수 근사 좌표·근사 반지름(1699/250)이 남아 있어 현행의 정확한 세제곱근 원 조건과 `DRAWN_FEATURE_PARITY`를 보증할 수 없다. **레거시 q15 P 불수용**, 임의 근사 새 계획 미제작. `ENGINE_CAPABILITY_PENDING: EXACT_CUBERT_CYCLIC_ORTHODIAGONAL` (q15 P/S).
2. **q16**: 기출 JS의 호 CB는 `2π`, 현행 유사 JS는 `4π`다. 기출 q16 PNG의 숫자가 직접 적혀 있지 않은 곳에 `2π`나 `12`가 보인다고 주장하지 않는다. 기출 SVG 및 기존 유사 q16 SVG, 레거시 q16 P는 **C가 반원 오른쪽**에 놓인 구성을 따르고, 현행 `4π`라면 C는 왼쪽의 (-3,3√3)에 있어야 한다. 기존 유사 SVG의 글자 `4π`와 **실제 그린 호 위치가 어긋난다**. 현행 JS 자체 모순이 아니라 직접 연결된 기존 그림의 기하 대응 오류다. **레거시 q16 P 불수용/신규 정확한 P·S 2개**, source 조건 및 해설 숫자는 수정하지 않았다.
3. **q18**: 기출 PNG 및 기출 JS의 이동원은 현행과 다른 중심·반지름 조건(기출 원의 √2 및 (n,n) 계열, 현행은 √5 및 (n,2n)이다). 원본 기출 수치를 유사의 조건으로 이식하지 않는다. `ENGINE_CAPABILITY_PENDING: PARAMETRIC_CIRCLE_TANGENCY_EXTREMA` (q18 P/S).
4. **q19**: 기출 PNG는 평탄부·양끝 경사를 보여 주지만 현행 유사 JS의 정확한 구간과 식을 최종 기준으로 삼았다. 레거시 q19 P는 실제 piecewise coefficients가 일치하므로 **공식 계약·조건 매핑·현재 검증 상태를 포함해 재작성**했다. 현행과 일치하는 기하 계산만 편입했다.
5. **q13 S**: 로그곡선과 이등변 삼각형 전체를 overlay로 표현하려는 공식 계획을 시도했으나 필수 A(-16,0) 점이 공식 Full lint에서 `OVERLAY_POINT_OUTSIDE_VIEWPORT:A`로 거절되었다. 그래프만 남기면 원문에서 필요한 등변·높이 관계를 그린 것으로 오인될 수 있어 미지원 근사 결과를 최종 JSON에 넣지 않았다. `ENGINE_CAPABILITY_PENDING: LOG_CURVE_DISTANT_ISOSCELES_OVERLAY`.
6. **q17 P/S**: 두 로그곡선의 상징적 n과 수평선 t, Q 수직선·R 교점을 모든 n,t 조건으로 실제 묶는 검증된 엔진 표현 없음. `ENGINE_CAPABILITY_PENDING: PARAMETRIC_LOG_VERTICAL_TRIAD`. 대표 특정 숫자로 바꿔 정답 조건을 선공개하지 않았다.

`ORIGINAL_EXAM_PNG_CONFLICT`(기출 시각 자료와 현행 수치 차이), `SOURCE_INTERPRETATION_RISK`(기존 유사 SVG의 호 기하 오판)는 서로 구별한다. 현행 JS의 독립 수학 검산에서 확인된 신규 원문 모순은 없다. 이 보고는 기존 SVG 태그를 변경하거나 자체 SVG를 제작했다는 의미가 아니다.

## 실행·시각 검증 및 한계

- JSON.parse **4/4 PASS**. 공식 Schema/엔진 계약 및 `plan-lint.cjs --shallow` **4/4 PASS**, Full lint **4/4 PASS** (전체 두 폴더 통합 명령으로 실행).
- `STATIC_FIELD_PARITY` **4/4 PASS**, `DRAWN_FEATURE_PARITY` **정적 FULL 3/4, PARTIAL 1/4(q19 S의 a별 g 미표시)**. 정적 판정은 구성요소 수준에만 해당한다.
- 공식 Chromium 사전 점검: `/usr/bin/chromium` 런처만 있고 `/usr/lib/chromium/chromium` 및 `/opt/google/chrome/chrome` 실제 본체는 없음. 매산고 q04 P 공식 `render-plan.mjs` 재실행이 `ARCHIVE_PREFLIGHT_FAIL`(Playwright Chrome 부재)로 중단됨. **실제 SVG 0/4, RENDER_NOT_RUN 4/4; SVG·PNG·모바일·A4 시각 검수 NOT_RUN**.
- 계획과 감사 파일 이외 JS·기출/유사 SVG·PNG·공통 엔진·lint 규칙은 수정하지 않는다.
