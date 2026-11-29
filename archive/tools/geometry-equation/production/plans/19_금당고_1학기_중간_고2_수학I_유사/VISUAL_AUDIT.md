# 2019 금당고 1학기 중간 고2 수학Ⅰ 유사 — SVG production 감사

- 제작 원본: `archive/exams/similar/high/h2/1mid/19_금당고_1학기_중간_고2_수학I_유사.js` (현행 JS, 21문항).
- 범위: 문제축 P 21개와 해설축 S 21개를 별도로 판정(총 42축). **REQUIRED 1 / BENEFICIAL 8 / EXEMPT 33**.
- 원본 대비: 대응 기출 JS·PNG(q09, q11, q21)·SVG(q6, q8, q11, q12, q14, q15, q20, q21), 현재 유사 JS에 직접 연결된 q11·q21 SVG 및 레거시 q11·q21 계획을 각각 조사했다. 해당 기출 이미지 디렉터리에는 `-v2`, `-v3`, `-v4` 번호 SVG 변형이 없었다. **그림 제작의 유일한 수학 기준은 현행 유사 JS**다.
- 공식 계획: `q09-problem`, `q09-solution`, `q11-problem`, `q11-solution`, `q12-problem`, `q12-solution`의 `.plan.json` 6개. q11 문제축만 레거시의 수학적 관계를 독립 확인·교정한 후 편입했고 나머지 5개는 신규 작성. 원래 공식 plan과 감사 문서는 없었으므로 수정·보존 항목 0개.

## 전 문항 독립 2축 판정

| 문항 | 문제축 P — 판정과 독립 사유 | 해설축 S — 판정과 독립 사유 | 공식 연결 / 잔여 조치 |
|---|---|---|---|
| 01 | EXEMPT — 서로 다른 밑의 로그와 거듭제곱의 합만 명시되어 공간·그래프 조건이 없다. | EXEMPT — 밑을 2로 통일하고 로그 정의를 대입하는 계산식이 충분하다. | 없음 |
| 02 | EXEMPT — 지수방정식의 두 밑과 지수가 모두 수식으로 주어졌다. | EXEMPT — 27=3³으로 바꾸어 일차식을 비교하는 단계가 직접적이다. | 없음 |
| 03 | EXEMPT — 부채꼴의 호 길이와 넓이가 각각 숫자로 완결되어 있다. | EXEMPT — 넓이=반지름×호 길이/2의 단일 식으로 충분하다. | 없음 |
| 04 | EXEMPT — 로그의 밑·진수 부등식만 해석하는 문제다. | EXEMPT — 밑 조건과 이차부등식의 정수 교집합이 식으로 명료하다. | 없음 |
| 05 | EXEMPT — 두 근을 로그값으로 취급하는 대칭식 계산이다. | EXEMPT — 근과 계수의 관계와 통분만으로 결론이 도출된다. | 없음 |
| 06 | EXEMPT — 사분면이 각의 범위로 직접 주어져 별도 위치표지가 필요하지 않다. | EXEMPT — tanθ=1/√3과 3사분면 부호가 식의 부호를 확정한다. | 없음 |
| 07 | EXEMPT — 다중 근호의 지수와 자연수 조건만 다룬다. | EXEMPT — 3^(19n/30)의 지수 정수성으로 충분하다. | 없음 |
| 08 | EXEMPT — 원문 구간과 지수식이 기호로 완결되어 있다. | BENEFICIAL — t=3^(−x)의 닫힌 구간과 포물선 꼭짓점·끝점의 비교를 그림으로 확인할 가치가 있다. | `ENGINE_CAPABILITY_PENDING`: `polynomial-spike-v1`의 필수 닫힌 sourceDomain [1,9]이 `RESTRICTED_SOURCE_DOMAIN_NEEDS_CONTEXT_VIEW`로 거절되어 계획 제외. |
| 09 | BENEFICIAL — 원뿔 밑면·전개 부채꼴의 중심각이 서로 다른 도형에 속하므로 대응 그림이 유용하다. | BENEFICIAL — 호가 밑면 둘레와 같고 전개도 반지름이 모선이라는 관계를 그려 주면 계산을 돕는다. | `q09-problem.plan.json`, `q09-solution.plan.json` |
| 10 | EXEMPT — 로그항들이 분수의 망원곱으로 배열되었다. | EXEMPT — 로그 합을 곱으로 모으는 소거 연산이 직접적이다. | 없음 |
| 11 | BENEFICIAL — 로그곡선 위 P와 역함수 위 Q의 수평 정렬을 동시에 보이면 조건이 명료하다. | BENEFICIAL — 두 곡선 위 점의 정확한 높이와 역함수 관계가 값을 대조해 준다. | `q11-problem.plan.json`, `q11-solution.plan.json` |
| 12 | BENEFICIAL — 원점에서 P(−5,12)로 향하는 동경의 위치와 좌표축을 함께 보는 것이 유용하다. | BENEFICIAL — 제2사분면의 직각삼각형과 빗변 13으로 sin·cos·tan 부호를 검증할 수 있다. | `q12-problem.plan.json`, `q12-solution.plan.json` |
| 13 | EXEMPT — x+y=0에서 지수값의 곱이 1임을 구하는 대수 항등식이다. | EXEMPT — A=3ˣ, B=3ʸ 치환·전개로 두 인수를 계산한다. | 없음 |
| 14 | EXEMPT — 코사인 20항이 순서대로 정확히 열거되어 있다. | EXEMPT — π 차이의 10쌍이 반대 부호임을 항별 짝짓기로 충분히 증명한다. | 없음 |
| 15 | EXEMPT — 로그값의 소수 부분의 동치 조건을 묻는다. | EXEMPT — t∈[0,1)에서 4t의 정수성으로 해 집합이 결정된다. | 없음 |
| 16 | EXEMPT — n−7의 짝수근·홀수근 개수를 세는 순수 분류다. | EXEMPT — n>7인 자연수 개수를 셈하는 설명이 완결된다. | 없음 |
| 17 | EXEMPT — 지수부등식의 정수해 개수 조건을 식으로 알 수 있다. | EXEMPT — t=2ˣ의 두 영점과 정수 x의 범위를 대조하는 부등식만으로 판단된다. | 없음 |
| 18 | EXEMPT — sin·cos를 두 이차방정식의 근으로 둔 대수 조건이다. | EXEMPT — 근의 합·곱으로 부호와 k를 확정하는 식 변형이 충분하다. | 없음 |
| 19 | EXEMPT — 3사분면이라는 부호 조건이 구간으로 주어졌다. | EXEMPT — 세 절댓값의 내부 부호를 명시적으로 따져 소거한다. | 없음 |
| 20 | EXEMPT — 모든 실수 x에 대한 지수식의 양성 조건이다. | EXEMPT — t>0의 계수 부호·극한으로 정수 a를 분기하면 충분하다. | 없음 |
| 21 | REQUIRED — 두 교점 A·B와 y축점 C로 만드는 OACB의 순서·도형이 넓이 대상 그 자체다. | BENEFICIAL — 정확한 교점 좌표와 사각형의 대칭·면적 분할을 함께 표시하면 증명 파악에 도움이 된다. | `ENGINE_CAPABILITY_PENDING`: 정확한 초월수 x=±log₃(3+2√2) 교점과 대응 y좌표를 확정적 overlay로 구현 불가. 부정확한 레거시 q21 계획은 편입하지 않음. |

## 원문·기출 이미지·레거시 교차감사

- q09 — 현행 유사 JS의 밑면 반지름은 **3**. 기출 q09 PNG에서 보이는 수치 **2**를 유사문제 조건으로 옮기지 않았다. 전개도의 호 길이는 2π·3=6π, 중심각 π/4이므로 모선 24. 문제축에서는 모선 값의 표시(`dims.slant`)와 유도된 호 길이를 감췄고, 해설축에만 표시했다. `solid-figure-v1`에서 실제 각도·호가 원뿔 전개도 구성으로 그려지는 필드를 사용한다.
- q11 — Q(−2,b)와 f(x)=(1/2)ˣ이므로 b=4, P=(1/16,4), a/b=1/64. 기출 q11 PNG의 **−1** 눈금은 현행 유사 JS의 Q x=−2와 충돌(`ORIGINAL_EXAM_PNG_CONFLICT`). 레거시 q11의 `−1` 축 눈금을 정확한 `−2`로 교정하고 두 점과 로그·지수곡선을 독립 검산했다. 문제축의 안내문에는 4·1/16·1/64 같은 정답 유도값을 노출하지 않는다.
- q12 — P=(−5,12), |OP|=√(25+144)=13, sinθ=12/13, cosθ=−5/13, tanθ=−12/5. 분자 −12, 분모 −4, 값 3. 좌표는 현행 JS에 주어진 값이며 문제축에 최종값을 표시하지 않았다.
- q21 — t=3ˣ에서 교점 방정식 t²−6t+1=0, t=3±2√2, 두 x좌표는 ±a. C=(0,4)이고 사각형 OACB의 넓이 4a. 레거시 계획의 x≈1.6045 등의 유한소수 좌표는 진짜 교점의 정확한 값이 아니므로 스키마가 통과하더라도 공식 도식으로 가져오지 않는다(`ENGINE_CAPABILITY_PENDING`).
- 그 외 q08의 치환 t∈[1,9], 최솟값 3→a=12, 오른쪽 끝점 값 39; q17의 (t−2a)(t−7)≤0에서 정수해 0,1,2만 얻으려면 1/4<a≤1/2를 별도로 확인했다.
- 기출 SVG·연결된 유사 SVG의 그림/풀이와 현행 JS를 각각 대비했으며, **PNG에서 직접 읽히지 않는 숫자를 PNG에 표기됐다고 주장하지 않는다.** 기출 내용과 유사 JS가 다르면 후자를 유지한다. 기존 SVG 자체는 수정하지 않는다.

## 공식 계획 검증 및 표시 경계

- 모든 공식 `.plan.json`은 JSON 파싱·공식 schema/엔진 계약·shallow/full lint를 별도 실행하여 결과를 이 문서 말미의 실제 검증 기록에 반영한다. 계획에 그려진 필드(`net.dims`, `graphPlan.curves`·`overlays`, `displaySegments`·`rightAngles`)와 현행 JS 조건을 정적으로 직접 대조한다. **캡션에 적은 조건만으로 DRAWN_FEATURE_PARITY를 통과시키지 않는다.**
- 현재 환경에서 공식 `render-plan.mjs`를 q11 문제축 대상으로 실제 호출했으나, `chrome` 실행 파일 `/opt/google/chrome/chrome` 부재로 `ARCHIVE_PREFLIGHT_FAIL`. `/usr/bin/chromium` 런처는 있으나 본체 `/usr/lib/chromium/chromium`이 없다. 따라서 **실제 SVG 렌더 0/6, `RENDER_NOT_RUN` 6/6, SVG·PNG·모바일·A4 시각 검수 `NOT_RUN`**. 이것은 정적 PASS와 별개다.
- 다른 시험지의 기존 공식 plan·유사 JS·기출 이미지·엔진 소스는 변경하지 않는다.

### 검증 확정 기록

- 공식 JSON 파싱 **6/6 PASS**, 공식 엔진 schema/계약 full lint **6/6 PASS**, shallow lint **6/6 PASS** (공식 `plan-lint.cjs`, 2026-11-29).
- `STATIC_FIELD_PARITY` **6/6 PASS**: q09 원뿔 반지름·전개도 차원, q11 두 원함수와 정확한 P/Q·수평선, q12 좌표점·동경을 원문과 대조.
- `DRAWN_FEATURE_PARITY` 정적 구성요소 **6/6 PASS**: q09 실제 `net.dims`의 각·반지름·해설 호·모선, q11 `curves`·`overlays.points`·`overlays.lines`, q12 `mathPlan.nodes`·`displaySegments`를 검사. 실제 SVG의 관측 결과를 의미하지 않는다.
- 독립 SymPy: q08 치환 구간과 값 7,3,39, q09 모선24, q11 P/Q와 비 1/64, q12 삼각비와 결과3, q17 해의 정수구간, q21 두 초월수 교점과 면적4a **PASS**.
- 실제 공식 렌더 **0/6**, `ARCHIVE_PREFLIGHT_FAIL`(Chrome 본체 부재), `RENDER_NOT_RUN` **6/6**. 시각 프로필 SVG·PNG·모바일·A4 **모두 NOT_RUN**.
