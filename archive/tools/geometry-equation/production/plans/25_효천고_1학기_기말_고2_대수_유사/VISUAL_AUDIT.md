# 25_효천고_1학기_기말_고2_대수_유사 — 전 문항 독립 2축 시각 감사

- 현행 제작 기준: `archive/exams/similar/high/h2/1final/25_효천고_1학기_기말_고2_대수_유사.js` (23문항 / 46축).
- 대상 공식 폴더: `archive/tools/geometry-equation/production/plans/25_효천고_1학기_기말_고2_대수_유사/`.
- 원본 비교: 대응 `archive/exams/original/high/h2/1final/` JS, `archive/assets/images/` 기출 PNG·SVG·번호변형 및 직접 연결된 유사 SVG, 대응 레거시 q별 JSON.
- REQUIRED=도형 위치가 필수 의미 전달, BENEFICIAL=그림이 실질적으로 도움, EXEMPT=문장·수식만으로 완결. 각 문제축·해설축은 별개로 판단.

## 전 문항 문제축·해설축 개별 판정

| 문항 | 문제축: 판정·구체적 이유 | 해설축: 판정·구체적 이유 | 공식 실행형 JSON 연결 | 독립 수학 검산·원문 조건 |
|---|---|---|---|---|
| q01 | **EXEMPT** — 공차 3을 a3·a5에서 바로 결정; 위치 그림 불필요 | **EXEMPT** — a7=a3+4d의 대수 대입만 수행; 도식은 계산을 추가 설명하지 않음 | 없음 (독립 EXEMPT) | d=3, a7=7 |
| q02 | **EXEMPT** — 비율 1:3:9:27에서 공비 3 확인, 항의 위치를 시각화할 필요 없음 | **EXEMPT** — a_n=3^(n−1) 공식으로 종결, 좌표·선분 모델 불필요 | 없음 (독립 EXEMPT) | 첫째항 1, 공비 3 |
| q03 | **EXEMPT** — S_n 다항식과 a1=S1만 주어지는 순수 식 판단 | **EXEMPT** — S1=2+3−2=3의 대입; 표나 그림 도움 없음 | 없음 (독립 EXEMPT) | a1=3 |
| q04 | **EXEMPT** — a1=2,a15=30,n=15가 모두 문장으로 명시 | **EXEMPT** — 15(2+30)/2를 계산; 시각적 분할보다 합 공식 명료 | 없음 (독립 EXEMPT) | S15=240 |
| q05 | **BENEFICIAL** — AB=6, AC=7, 끼인각 60°의 공간적 배치를 보여 넓이 공식 선택을 돕는 삼각형 | **EXEMPT** — 면적 (1/2)·6·7·sin60°의 한 줄 치환으로 충분 | `q05-problem.plan.json` | S=21√3/2 |
| q06 | **EXEMPT** — Σ의 선형성 참·거짓 선택지는 기호만으로 완전 | **EXEMPT** — 곱의 합 비분배를 반례 또는 식으로 확인; 그림 불필요 | 없음 (독립 EXEMPT) | Σ(a_kb_k) ≠ (Σa_k)(Σb_k) 일반적 |
| q07 | **EXEMPT** — 이차식 S_n=pn²+5n의 계수 비교; 형상 요소 없음 | **EXEMPT** — p=d/2=2, a1=p+5=7, a8=35를 대수로 계산 | 없음 (독립 EXEMPT) | p=2,d=4,a8=35 |
| q08 | **EXEMPT** — 5²부터 11²까지 유한합 수식으로 완전 | **EXEMPT** — 제곱합 공식에서 1..11 빼기 1..4 계산; 도식 불필요 | 없음 (독립 EXEMPT) | Σk² (5≤k≤11) |
| q09 | **BENEFICIAL** — 지름 AB=26과 원 위 P, AP=24의 원주각·방향을 도형으로 분명히 하며 cos2θ 해석 도움 | **BENEFICIAL** — 직각삼각형 APB에서 BP=10, cosθ=12/13을 표시하는 해설 도형과 각 관계가 계산 검산에 유익 | `q09-problem.plan.json` · `q09-solution.plan.json` | R=13, AP=24, BP=10, cos2θ=119/169 |
| q10 | **EXEMPT** — 곱 점화식과 초기 세 항은 대수 조건으로 충분 | **EXEMPT** — a4·a5·…을 전개해 주기성을 분석하면 충분; 그래프는 불필요 | 없음 (독립 EXEMPT) | 초기 1,4,16과 곱 재귀로 항 계산 |
| q11 | **EXEMPT** — 음수 첫항·절댓값 등비조건은 모두 기호로 완전 | **EXEMPT** — 부호와 공비를 식으로 분기; 위치 그림은 증명에 미기여 | 없음 (독립 EXEMPT) | a3a5=16a8 및 a1+|a2|+|2a3|=0 |
| q12 | **EXEMPT** — n 반복 숫자에 대한 자릿수/상용로그 문제로 점선형 도식이 무관 | **EXEMPT** — 1..9 한 자리와 10..12 두 자리의 로그 정수부 분류가 핵심 | 없음 (독립 EXEMPT) | b_n=n−1 (n≤9), b_n=2n−1 (n=10..12) |
| q13 | **EXEMPT** — 귀납법의 빈칸을 증명식으로 완결; 시각화 조건 없음 | **EXEMPT** — k→k+1 전개 및 h²>0 이용, 그림 불필요 | 없음 (독립 EXEMPT) | 기저 n=2, k→k+1 성립 |
| q14 | **BENEFICIAL** — 내접 사각형 네 변 2,3,4,5와 대각의 보각 조건을 실제 원·변 위치로 이해하는 데 유익 | **BENEFICIAL** — 대각선 AC로 두 삼각형 분해, B/D 보각을 도형으로 검산하는 해설 그림 유익 | `q14-problem.plan.json` · `q14-solution.plan.json` | B cos=−7/13, D cos=7/13, 넓이 2√30 |
| q15 | **EXEMPT** — Σ 연립식과 등차수열 공차 4만으로 정형 대수식 | **EXEMPT** — S_m과 m 항 합의 차를 정리해 m 결정; 도식 불필요 | 없음 (독립 EXEMPT) | 두 합의 차 60 활용 |
| q16 | **REQUIRED** — A·B·C·D·E의 축상 순서와 AB⊥BC⊥CD⊥DE 세 직각이 관계의 핵심; 위치가 없으면 수선의 방향과 기울기를 오해하기 쉬움 | **BENEFICIAL** — 정확한 축상 좌표의 네 직선과 직각 표기를 보며 b²=ac,c²=bd,d²=ce 및 m=−1/2를 확인 | `q16-problem.plan.json` · `q16-solution.plan.json` | a=1/2,b=1,c=2,d=4,e=8; AO,2OC,EA = 1/2,4,15/2 는 등차; m=−1/2 |
| q17 | **EXEMPT** — a5+a9=0과 역수 합은 식으로 충분 | **EXEMPT** — 등차중항·망원합을 식으로 다루며 도형이 역할 없음 | 없음 (독립 EXEMPT) | a7=0, 공차 양수 |
| q18 | **REQUIRED** — 원·현 BD·B-E-C·A-E-D의 교점·각 30°·면적비 4:1은 위치 조건이 해결의 출발점 | **BENEFICIAL** — 닮음 ACE∼BDE와 각 이등분선의 두 갈래 길이해를 실제로 성립하는 대표구성에서 읽어 검증 | `q18-problem.plan.json` · `q18-solution.plan.json` | R=BD=2, BC=2√3, 면적 ABC/BDE=4; t=b²의 이차식 3t²−60t+256, 모든 BE 곱 1 |
| q19 | **EXEMPT** — 수열 함수방정식만으로 조작하며 기하 대상 없음 | **EXEMPT** — a6,a12,a15를 a3으로 표현하는 대수 증명만 사용 | 없음 (독립 EXEMPT) | a12=a3³+a3+1 |
| q20 | **EXEMPT** — 등비수열 S2·S4와 공비 자연수 조건은 문장·식으로 충분 | **EXEMPT** — S4/S2=1+r²=10으로 r=3, a=3 추론; 그림 무관 | 없음 (독립 EXEMPT) | r=3, a1=3 |
| q21 | **REQUIRED** — BC의 세 구간 BP:PQ:QC=3:1:2와 삼각형 A-P-Q의 사인비가 같은 점 배치를 요구하여 도형 필수 | **BENEFICIAL** — PQ=1, BP=3, QC=2와 코사인 B, AC, 외접원을 실제 표시하여 계산을 독립적으로 추적 | `q21-problem.plan.json` · `q21-solution.plan.json` | BP=3,PQ=1,QC=2,AB=AC=4,AQ=2√2, R=8√7/7 |
| q22 | **EXEMPT** — 세 수 a/b,ab,2b의 두 배열 가능성이 핵심; 위치 기하 그림 없음 | **EXEMPT** — 대소관계와 등차·등비 중항식을 순서별로 정리하는 것이 명확 | 없음 (독립 EXEMPT) | a<0< b<1, a/b< a < ab <0 |
| q23 | **REQUIRED** — 두 원의 중심·접점이 아닌 네 원 위 점, 공선성 2개와 θ3=θ1+θ2가 다중 공간 조건이라 도식 필수 | **BENEFICIAL** — 두 원과 각 θ1,θ2,θ3, 공선성 및 AB=4,O1D=6√2의 코사인법칙 대응을 해설 도식으로 검증 | `q23-problem.plan.json` · `q23-solution.plan.json` | R²=22, cosθ1=7/11, O1D²−AB²=56, CO2·O2D=28 |

**합계: 23문항, 문제 23축 + 해설 23축 = 46축. REQUIRED 4 / BENEFICIAL 9 / EXEMPT 33.**

## 공식 실행형 JSON 및 검증

- 공식 JSON **13개** (문제축 7, 해설축 6); 신규 제작 **9개**, 원문·독립 수학 검산을 거친 레거시 기반 재구성/편입 **4개**, 기존 공식 plan 수정 0개·보존 0개. 레거시 plan의 Shallow 통과를 정확성 보증으로 간주하지 않았다.
- 공식 JSON 파싱·Schema·engine contract **13/13 PASS**. 공식 plan-lint Shallow **13/13 PASS**; Full (Python prepare + MathJax + NotoSansKR hash 검증) **13/13 PASS**.
- STATIC_FIELD_PARITY **13/13 PASS (정적 구성요소)**; DRAWN_FEATURE_PARITY **13/13 PASS (정적 필드 대조)**. sourceConditions ↔ 실제 그려지는 선분·호·각·길이 라벨·원·직각·좌표·함수·기준선의 경로를 별도 확인. caption 텍스트로만 표시된 조건은 실제 그리기 증거로 취급하지 않았다.
- Chromium 런처 실행 exit 127 및 공식 렌더의 ARCHIVE_PREFLIGHT_FAIL이 확인되어 실제 SVG 렌더 **0/13**, **RENDER_NOT_RUN 13/13**, SVG·PNG·모바일·A4 실물 시각 검수 모두 **NOT_RUN**. 정적 PASS와 렌더 PASS는 별개다.
- 이 두 대상의 JS, 기출 PNG·SVG, 연결 유사 SVG, 레거시 JSON, 엔진 소스, lint 규칙은 변경하지 않았다.

## 레거시·원본 차이와 독립 좌표 검산

(아래 사항은 현재 유사 JS를 제작 기준으로 삼아 직접 계산하고, 기출 자산 및 번호 변형과 구별한 결과다.)
- **q05 — ORIGINAL_EXAM_PNG_CONFLICT:** 기출 PNG는 AB=4, AC=5, ∠A=45°이고 현행 유사 JS는 AB=6, AC=7, ∠A=60°. 레거시 근사 C를 폐기하고 길이 7·각 60° POLAR_POINT로 정확히 재구성했다. 문제축에는 면적 정답을 표시하지 않았다.
- **q09 — ORIGINAL_EXAM_PNG_CONFLICT:** 기출 PNG는 지름 10·AP=8, 현행 JS는 지름 26·AP=24. O=(0,0), A=(−13,0), B=(13,0), P=(119/13,120/13)은 원 R=13 위이고 AP²=576, BP²=100, cos(2θ)=119/169이다. 해설축만 BP=10·직각 APB를 추가.
- **q14:** A=(2,0), B=(0,0), C=(−21/13,6√30/13), D=(17/11,10√30/11)은 AB²=4,BC²=9,CD²=16,DA²=25; 원내접 4점 행렬식 0. cosB=−7/13, cosD=7/13, 면적=2√30. 네 변 길이·원 위 점을 실제 SVG 엔진 원·선분·라벨로 구성.
- **q16:** A=(−1/2,0), B=(0,1), C=(2,0), D=(0,−4), E=(−8,0), O=(0,0). AB⊥BC⊥CD⊥DE, a<b, e>a; AO=1/2, 2OC=4, EA=15/2는 공차 7/2인 등차수열이며 BC 기울기 −1/2. 작은 AO 치수선은 엔진 Full lint의 DIMENSION_TOO_SHORT를 유발해 실제 `sAO` 선분 라벨 `a`로 변경, 13/13 Full PASS를 재확인.
- **q18 — 레거시 결함 교정:** 기존 비례 도식은 현재 [ABC]/[BDE]=4가 아닌 6을 만들어 수학적으로 쓸 수 없었다. B=(0,0), C=(2√3,0), O=(√3,−1), D=(√3,1), A=(√3(5+√33)/6,−(9+√33)/6), E=AD∩BC로 재구성. SymPy로 R²=BD²=4, BC²=12, A·B·C·D 원 위, ∠DBE=30°, AB/AC=BE/CE, AB²+AC²−AB·AC=12, [ABC]/[BDE]=4를 **모두** 확인했다. 대표 도식은 이차식의 두 해 중 한 해만 보여 주며 반대 해의 BE는 해설 식에서 다룬다. 3t²−60t+256=0에서 가능한 모든 BE 곱은 1.
- **q21:** B=(0,0), C=(6,0), P=(3,0), Q=(4,0), A=(3,√7). BP:PQ:QC=3:1:2, AB=AC=4, AQ=2√2. 원문 사인비로 PQ=1; 해설은 cosB=3/4, R=8√7/7. 레거시/신규 도식의 짧은 PQ 치수선 오류는 실제 `sPQ` 세그먼트와 `ePQ` 라벨로 교정. 문제축에 외접반지름 정답 노출 없음.
- **q23:** R²=22, O1=(0,0), O2=(√22,0), A=(−√22,0), B=(−7√22/11,12√11/11), C=(23√22/121,168√11/121), D=(18√22/11,−12√11/11). SymPy로 O1A²=O1B²=O1C²=O1O2²=O2D²=22, AB²=16, O1D²=72, C·O2·D 공선, θ3=θ1+θ2 확인. CO2·O2D=28.
- q01~q04·q06~q08·q10~q13·q15·q17·q19~q20·q22는 각 행의 기호 검산에 의거 문제/해설 모두 EXEMPT; 그림 누락이 아니라 **독립 불필요 판정**이다. 새로 확정한 **CONTENT_CONFLICT_SOURCE 0건**.
- 원본 숫자 차이는 `ORIGINAL_EXAM_PNG_CONFLICT`로만 기록하며 현행 JS 자체 수학 충돌로 단정하지 않는다. **ENGINE_CAPABILITY_PENDING 신규 0건.**
- **실제 렌더 시험:** 공식 `render-plan.mjs --item ... --plan q05-problem.plan.json --out /tmp/...`는 `FAILED / measure / ARCHIVE_PREFLIGHT_FAIL` (`/opt/google/chrome/chrome` 부재). 독립 `/usr/bin/chromium --version` 역시 exit 127 (`/usr/lib/chromium/chromium` 부재). 따라서 `RENDER_NOT_RUN 13/13`, 실제 시각 검수 NOT_RUN. 렌더 실패를 plan의 수학 실패로 치환하지 않는다.
