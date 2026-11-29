# 2023 매산여고 1학기 중간 고2 수학Ⅰ 유사 — 공식 SVG production 감사

## 기준·범위·증거

- 정본: `archive/exams/similar/high/h2/1mid/23_매산여고_1학기_중간_고2_수학I_유사.js`의 q01–q23 **23문항 / P·S 46축**. 문제(P)와 해설(S)은 서로 독립적으로 판정했다. `REQUIRED`는 문제 조건의 공간 관계 전달에 필수, `BENEFICIAL`은 실질적으로 유익, `EXEMPT`는 문장·수식만으로 충분함을 뜻한다. 엔진 제약(`ENGINE_CAPABILITY_PENDING`)은 축의 필요도 분류와 별개다.
- 기준 커밋: 원격 `main` `ad07475c091c8635f5178282073d15bfe89ad64e`. 대응 기출 `archive/exams/original/high/h2/1mid/23_매산여고_1학기_중간_고2_수학I.js`; `archive/assets/images/23_매산여고_1학기_중간_고2_수학I/`의 `q09-solution.svg`, `q13-solution.svg`, `q17.png`, `q17-solution.svg`, `q20-solution.svg`, `q21.png`, `q21-solution.svg`; 직접 연결된 기존 유사 SVG 폴더 `.../23_매산여고_1학기_중간_고2_수학I_유사/`의 q07-P/S, q09-P/S, q11-S, q13-S, q20-S; 레거시 `_유사_plans/`의 JSON 9개와 `VISUAL_PLAN_AUDIT.md`를 개별 확인했다. 이 자산은 **읽기 전용**이며 공식 감사가 곧 기출의 그림 채택을 뜻하지 않는다.
- 기출 PNG에서 **실제로 확인한** 정보: q17에는 `y=(1/9)^x`, `y=(1/3)^x`, A/B/C/D와 수평선·동경이 보인다(수치 비율은 기출 JS 문장). 현행은 `1/4`, `1/2` 및 AB:BC=3:1로 다르다. q21 PNG의 직선 표기는 `y=−x+5`, A/B/C/D·지수·로그곡선이 보인다. 현행은 `y=−x+7`, 넓이 18이며 원본 PNG에 18이 인쇄됐다고 주장하지 않는다. 기출 JS q07의 밑 2·이동 후 +3, q09 밑 2·최저높이 5, q13 `1/2` 삼각 기준, q18 밑 2/4·길이 `2√2`, q20 최대 4, q22 주기 `8π`도 현행 값과 구분한다.
- 현행 9개 공식 실행형 JSON은 레거시 내용을 각각 독립 대수 검산 후 공식 계약으로 재작성하고 `sourceConditions.mappedTo`를 유효한 필드 경로 배열로 정규화해 편입했다. 기존 공식 JSON 없음. 원본 JS/기출/유사 SVG/레거시/엔진 수정 없음.

## 전 문항 P/S축 독립 판정

| 문항 | 문제축 P — 분류·구체적 근거 | 해설축 S — 분류·구체적 근거 |
|---|---|---|
| q01 | EXEMPT — 세제곱근과 음의 지수의 단일 수식만으로 요구값을 전달한다. | EXEMPT — 81의 밑과 지수법칙을 순차 계산하면 된다. |
| q02 | EXEMPT — 같은 밑 로그의 차가 곧 몫의 로그여서 그림은 추가 조건을 주지 않는다. | EXEMPT — `log₃27=3`이라는 정수 대입만 필요하다. |
| q03 | EXEMPT — 지수함수 밑 4의 증가성과 지수 비교가 문제 조건의 전부다. | EXEMPT — `2x−5<11`로부터 정수 최댓값 7을 구한다. |
| q04 | EXEMPT — `5π/6` 라디안을 각도로 바꾸는 문제라 임의 부채꼴이 필요 없다. | EXEMPT — π라디안=180°의 비례 계산이다. |
| q05 | EXEMPT — 삼각형 내각 α+β+γ=π 및 보기 항등식이 완결된 문자 조건이다. | EXEMPT — 여각·보각·합차 공식으로 ㄱ·ㄴ만 참임을 대수 판정한다. |
| q06 | EXEMPT — 근과 계수의 관계 및 로그를 포함한 이차방정식이 모두 문자로 주어졌다. | EXEMPT — α+β·αβ의 곱과 거듭제곱 지수만 계산한다. |
| q07 | BENEFICIAL — `q07-problem.plan.json`: 원함수 `3^(x+1)`과 미지 이동 후 목표곡선을 비교한다. 이동량 m,n은 적지 않으며 화살표 관계는 생략된다. | BENEFICIAL — `q07-solution.plan.json`: 변환 뒤 밑 `1/3`, x변위 및 y=2 점근선을 확인한다. |
| q08 | EXEMPT — 10진 로그와 정수 조건을 정확한 범위로 제시했다. | EXEMPT — `log x=3n/8`, n=3,…,7 열거와 곱의 지수합이다. |
| q09 | BENEFICIAL — `q09-problem.plan.json`: `3^|x−2|+5`의 좌우 지수 가지를 보인다. 미지 수평선 y=k는 구현하지 않아 구성은 PARTIAL. | BENEFICIAL — `q09-solution.plan.json`: 최소점 (2,6), y=6 및 대표 y=8의 두 교점이 k>6 조건을 설명한다. |
| q10 | EXEMPT — 모든 x에 대한 이차식 양수 조건은 판별식으로 완전히 표현된다. | BENEFICIAL — θ∈(π/2,π)에서 `sinθ<√2/2`와 정확한 3π/4 경계를 삼각 그래프로 보면 유익하나 정확한 무리수 수평선·끝점 동시 표현은 엔진 보류. |
| q11 | EXEMPT — 반대 방향 동경 2θ·6θ와 θ의 범위를 문장이 온전히 규정한다. | BENEFICIAL — `q11-solution.plan.json`: 2θ/6θ의 반대 방향 화살표와 각 라벨이 θ=3π/4를 검토하는 데 도움된다. |
| q12 | EXEMPT — 로그 항등식과 xy 구하기의 대수 조건이다. | EXEMPT — 두 로그를 합쳐 `xy=36`을 얻으면 된다. |
| q13 | EXEMPT — 집합 A/B의 삼각조건과 U가 기호로 완결되며 결과구간 미리 제시는 풀이 선공개다. | BENEFICIAL — `q13-solution.plan.json`: t=θ/π에서 닫힌 [0,3/4]와 고립점 5/4를 한 수직선에 비교한다. |
| q14 | BENEFICIAL — 제4사분면 원 `x²+y²=10`·`xy=−4`의 교점 그림은 조건 이해에 유익하지만 두 교점을 값 노출 없이 동시에 그릴 정확한 구성이 보류다. | BENEFICIAL — 원·직각쌍곡선·OP의 정확한 길이 √10 및 두 가능한 P를 함께 표시하면 삼각비 검산에 도움되나 엔진 제약이다. |
| q15 | EXEMPT — 모든 실수 x에 대한 부등식과 매개변수 k의 범위만 묻는다. | EXEMPT — t=3ˣ>0, u=t−1의 두 부호 경우로 `4≤k≤8`을 증명한다. |
| q16 | EXEMPT — 로그 합성 및 정수 해 개수의 부등식이 모두 문자로 충분하다. | EXEMPT — 정수 후보 4,…,8의 다섯 값 비교와 c=7 판정이 핵심이다. |
| q17 | REQUIRED — A/B/C/D의 서로 다른 지수곡선·공선성·수평선, AB:BC=3:1과 AB=AD가 공동 공간조건이다. 정확한 길이비/동일길이 마크 엔진 보류. | BENEFICIAL — 계산 후 A(−3,64), B(−4,16), D(−2,16), C(−13/3,0)의 면적 관계가 도움된다. 극단적 좌표 범위에서 정확한 비·길이 표시는 엔진 보류. |
| q18 | REQUIRED — 두 로그곡선, 같은 기울기 −1 직선, 미정 A/B 및 AB=√2의 공간 제약이 서로 결합한다. 미정 해의 정확한 제약 엔진 보류. | BENEFICIAL — A의 x=12, B의 x=13과 정확한 무리수 로그 높이 차 1을 확인하면 길이√2를 설명한다. 로그 좌표의 공동 표현 보류. |
| q19 | EXEMPT — 로그 두 개의 곱이 4인 단일 방정식이다. | EXEMPT — u=log₂x 치환 후 이차방정식 두 근을 얻는다. |
| q20 | EXEMPT — 최대 5가 주어진 삼각식의 계수 k는 정답이므로 문제 그림에 선공개하지 않는다. | BENEFICIAL — `q20-solution.plan.json`: u=cos(x−π/3)∈[−1,1]에서 포물선 꼭짓점과 양 끝의 높이가 최댓값 5·최솟값 11/4를 대조한다. |
| q21 | REQUIRED — 미지 a의 지수·로그 역함수, 직선 y=−x+7, 두 교점, ACDB 넓이18을 결합해야 하므로 글만으로 관계 파악이 어렵다. a를 선공개하지 않는 정확한 미지곡선 엔진 보류. | REQUIRED — `q21-solution.plan.json`: 풀어낸 a=6에서 A(1,6), B(6,1), C(0,1), D(1,0), 평행 밑변 AB/CD와 넓이를 실제 점·선분·다각형에 묶었다. |
| q22 | EXEMPT — 진폭·주기·평행이동 조건만으로 f가 정해지며 그림은 정답 모양을 선공개한다. | BENEFICIAL — `q22-solution.plan.json`: x/π 단위 코사인 위상과 (5/4,4)를 표시한다. |
| q23 | EXEMPT — log_a b 유리성 및 b의 구간을 식으로 정확히 규정했다. | EXEMPT — 소인수 지수 gcd와 100 이하 완전거듭제곱수 12개 열거 문제다. |

**집계:** 23문항·46축 = **REQUIRED 4 / BENEFICIAL 13 / EXEMPT 29**. `ENGINE_CAPABILITY_PENDING`은 q10-S, q14-P/S, q17-P/S, q18-P/S, q21-P의 **8축**이다. 보류 축을 EXEMPT로 간주하지 않았다.

## 독립 수학·원문 대조

- q01–q23의 현행 발문·선택지·정답·해설을 각각 계산 및 대조했다: **23/23 정합**, 확정 `CONTENT_CONFLICT_SOURCE` 0. 대표 정밀 검산: q09의 최저 y=6; q13 합집합 `[0,3π/4]∪{5π/4}`; q14 제4사분면 `xy=−4`, `sinθ−cosθ=−3√5/5`; q15 최악 경우 `k∈[4,8]`; q17 `AB=AD=√2305`, `△ABD` 넓이 48; q18 `(a,c)=(12,13)` 및 로그 높이 차 1; q20 `u` 포물선 최댓값 5·최솟값 11/4; q21 평행선 x+y=1과 7 사이 거리 `3√2`, 면적 18에서 `AB=5√2`, `a=6`; q23 완전거듭제곱수 12개.
- `ORIGINAL_EXAM_PNG_CONFLICT`/`ORIGINAL_EXAM_SVG_VARIANT_CONFLICT`: 채택한 현행 수치에 반하는 기출 오류로 판정하지 않았다. 기출과 현행의 변형 차이는 위에 명시했고 PNG의 실제 표시와 기출 JS만의 길이·면적 조건을 구별했다. 복수 버전 SVG로 확인한 해당 학교 원본 번호 변형은 없었다.

## 공식 plan별 구현·검증 경계

| 공식 JSON | 실제 구현된 정적 조건 / 누락 | DRAWN_FEATURE_PARITY 정적 |
|---|---|---|
| `q07-problem.plan.json` | 원·목표 두 지수곡선의 밑·이동상수는 정확함. 미지 이동의 시각적 화살표 없음. | PARTIAL |
| `q07-solution.plan.json` | 지수곡선 두 개와 `y=2` 실제 수평점근선, 좌표 눈금. | FULL |
| `q09-problem.plan.json` | 절댓값 지수의 좌·우 가지 정확; 원문의 미지 y=k 수평선 자체는 그리지 않음. | PARTIAL |
| `q09-solution.plan.json` | 가지 둘, V(2,6), y=6, 대표 y=8의 정확한 두 교점. | FULL |
| `q11-solution.plan.json` | 정점 O에서 반대 방향 2θ·6θ 동경, 각 지시 라벨 실제 선분에 매핑. | FULL |
| `q13-solution.plan.json` | 정규화 t=θ/π, 닫힌 [0,3/4]·별개 5/4 실제 수직선 구간/점. | FULL |
| `q20-solution.plan.json` | 계수 19/4, −1, −1; 정의역 [−1,1]; 세 정확한 꼭짓점·끝점. | FULL |
| `q21-solution.plan.json` | 밑6 지수·로그와 y=−x+7·y=x, A/B/C/D, 평행 AB/CD 길이, 실제 좌표 다각형 면적18. | FULL |
| `q22-solution.plan.json` | 주기6π의 cos, x/π 축과 위상, 해설 점 f(5π/4)=4. | FULL |

- **총 공식 JSON 9개: 신규 9, 수정 0, 보존 0; 검산 후 레거시 계약 재작성·편입 9개.** 각 파일 JSON 파싱, 공식 Schema/실행 엔진 계약, 공식 Shallow lint, Full lint **9/9 PASS**. `STATIC_FIELD_PARITY 9/9 PASS`; `sourceConditions.mappedTo`는 배열에 든 경로마다 실제 필드 존재를 대조한다. `DRAWN_FEATURE_PARITY`는 **정적 FULL 7 / PARTIAL 2**로, FULL은 렌더 결과의 육안 PASS가 아니다.
- Noto Sans KR 폰트 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 검증; 공식 Node/Python 의존성 설치. `/usr/bin/chromium`은 런처만 존재하고 본체 `/usr/lib/chromium/chromium`이 없어 실행 실패. **실제 공식 SVG 렌더 0/9, `RENDER_NOT_RUN 9/9`, SVG·PNG·모바일·A4 실제 시각 검수 전부 `NOT_RUN`.** 텍스트·정적 그래프 구성요소 검사만 실시했다.
- 새 파일 범위는 오직 본 공식 폴더다. 외부 증거·레거시 파일 및 JS는 변경하지 않았다. 병합 직전 다시 lint·`git diff --check`와 원격 충돌 조사를 수행한다.
