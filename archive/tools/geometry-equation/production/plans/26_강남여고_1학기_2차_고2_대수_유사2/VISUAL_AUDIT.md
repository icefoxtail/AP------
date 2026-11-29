# 26_강남여고_1학기_2차_고2_대수_유사2 — 전 문항 독립 2축 시각 감사

- 현행 제작 기준: `archive/exams/similar/high/h2/1final/26_강남여고_1학기_2차_고2_대수_유사2.js` (25문항 / 50축).
- 대상 공식 폴더: `archive/tools/geometry-equation/production/plans/26_강남여고_1학기_2차_고2_대수_유사2/`.
- 원본 비교: 대응 `archive/exams/original/high/h2/1final/` JS, `archive/assets/images/` 기출 PNG·SVG·번호변형 및 직접 연결된 유사 SVG, 대응 레거시 q별 JSON.
- REQUIRED=도형 위치가 필수 의미 전달, BENEFICIAL=그림이 실질적으로 도움, EXEMPT=문장·수식만으로 완결. 각 문제축·해설축은 별개로 판단.

## 전 문항 문제축·해설축 개별 판정

| 문항 | 문제축: 판정·구체적 이유 | 해설축: 판정·구체적 이유 | 공식 실행형 JSON 연결 | 독립 수학 검산·원문 조건 |
|---|---|---|---|---|
| q01 | **EXEMPT** — 반지름 6과 두 각 35°·외각120°는 계산할 사인법칙만 지정; 도형 없어도 해석 단일 | **EXEMPT** — B=60°로 바꿔 CA=2RsinB 계산; 그림은 중복 | 없음 (독립 EXEMPT) | B=60°, CA=6√3 |
| q02 | **EXEMPT** — 원 둘레 6π와 현 BC=3은 사인법칙 비례식만 필요 | **EXEMPT** — R=3, sinA=3/(2R)=1/2를 곧장 계산 | 없음 (독립 EXEMPT) | R=3,sinA=1/2 |
| q03 | **BENEFICIAL** — AB=9,BC=4,끼인각 B=150°를 실제 두 반직선으로 표시하여 둔각 위치를 명확히 함 | **BENEFICIAL** — 둔각 150°의 사인값과 높이를 해설 도형으로 확인하는 데 실질적 도움 | `q03-problem.plan.json` · `q03-solution.plan.json` | 넓이=(9·4/2)sin150°=9 |
| q04 | **EXEMPT** — 두 등차수열의 첫항·공차가 기호로 완결 | **EXEMPT** — f(4),g(3)를 일반항에 대입하는 순수 계산 | 없음 (독립 EXEMPT) | f(4)=7,g(3)=1 |
| q05 | **EXEMPT** — 등비수열 두 개의 초항·공비가 모두 주어짐 | **EXEMPT** — a6,b4의 거듭제곱 계산만 필요 | 없음 (독립 EXEMPT) | a6=−2,b4=4 |
| q06 | **EXEMPT** — a5=13,a11−a5=18은 공차와 합 공식의 입력만 제공 | **EXEMPT** — d=3,a1=1을 구해 S18로 대입, 도형 필요 없음 | 없음 (독립 EXEMPT) | d=3,a1=1 |
| q07 | **EXEMPT** — S4=15,S8−S4=240은 대수 등비합 문제 | **EXEMPT** — 연속 네 항 합의 비 r^4=16으로 r 결정; 그림 없이 논리 명료 | 없음 (독립 EXEMPT) | r>0, r=2 |
| q08 | **EXEMPT** — Σa=6,Σb=−4와 선택지 관계는 합 선형성 명제 | **EXEMPT** — 상수배·곱·나눗셈 범위 반례로 판별; 그림 없음 | 없음 (독립 EXEMPT) | Σ(a_kb_k) 일반적으로 곱으로 분리 불가 |
| q09 | **EXEMPT** — a3,a6,a12의 등비중항을 식으로 표현 | **EXEMPT** — (a+5d)²=(a+2d)(a+11d) 풀어 변화율 계산; 그림 불필요 | 없음 (독립 EXEMPT) | d≠0 |
| q10 | **EXEMPT** — 두 직각/비직각 삼각형의 각과 길이가 모두 서술됨; 도식이 없어도 사인·코사인법칙 확정 | **EXEMPT** — 각 A/B/C와 D/E/F의 사인법칙·코사인법칙으로 b−a 계산; 별도 그림 불필요 | 없음 (독립 EXEMPT) | 첫 삼각형 B=90°, A=30°, C=60° |
| q11 | **REQUIRED** — 세 점 A,B,C의 반시계 순서·중심각 90°·호 비 4:5는 각 120°와 150° 배치를 도식으로 전달해야 정확 | **BENEFICIAL** — 원 중심 O를 포함해 세 부채꼴 넓이 합으로 삼각형 넓이를 확인하는 해설 그림 도움 | `q11-problem.plan.json` · `q11-solution.plan.json` | R=6, 각 90°/120°/150°, 넓이 27+9√3 |
| q12 | **REQUIRED** — 한 원에 내접하는 네 변 7,8,13,13의 연결 순서와 대각 보각이 도형의 결정 조건 | **BENEFICIAL** — AC=13 분할과 ∠B120° ∠D60°가 동시에 성립함을 실제 원 위 도식으로 검증 | `q12-problem.plan.json` · `q12-solution.plan.json` | AB²=49,BC²=64,CD²=DA²=169,AC²=169, 넓이 225√3/4 |
| q13 | **EXEMPT** — a4+a7=14와 S6,S12는 등차 합 공식의 데이터 | **EXEMPT** — 2a+9d=14로 일관되게 정리; 그림 불필요 | 없음 (독립 EXEMPT) | S6+S12−(a4+a7) |
| q14 | **EXEMPT** — S_n=4(3^n−1)에서 차분하면 일반항 즉시 산출 | **EXEMPT** — a_n=S_n−S_(n−1), n≥2만 대입, 도형 없음 | 없음 (독립 EXEMPT) | a2=24,a3=72,a4=216 |
| q15 | **EXEMPT** — 두 수열 a_n=4n+1,b_n=2·2^(n−1)의 대수합 | **EXEMPT** — 등차합·등비합으로 p,q,r 비교, 그림 불필요 | 없음 (독립 EXEMPT) | a_(2k)=8k+1 |
| q16 | **EXEMPT** — a5=18,a9=−10은 1차식 a_n 결정으로 충분 | **EXEMPT** — a_n=53−7n의 0에 가장 가까운 자연수 판단 | 없음 (독립 EXEMPT) | d=−7,a_n=53−7n |
| q17 | **EXEMPT** — 홀수항 등비·짝수 위치 누적합 조건은 수식으로 결정 | **EXEMPT** — S2n−S2n−2로 짝수항을 계산, 도형 불필요 | 없음 (독립 EXEMPT) | a_(2n−1)=3^(n−1), S_(2n)=7 |
| q18 | **EXEMPT** — 양수 공비에 대한 다항식 r의 방정식 판단 | **EXEMPT** — r²−r−20=0에서 r=5, 합과 로그 계산; 그림 무관 | 없음 (독립 EXEMPT) | r=5,양의 공비 |
| q19 | **EXEMPT** — 이율·납입시기·기간은 텍스트에 정확히 주어짐 | **EXEMPT** — 두 등비합의 이자 차를 계산하면 되고 돈 흐름 그림은 필요 없음 | 없음 (독립 EXEMPT) | 월초 A와 월말 B의 1.005 및 1.01 계수 구분 |
| q20 | **REQUIRED** — 사인 그래프와 수평선 y=−1/2의 교점이 순서열 a_n 정의 그 자체; 실제 곡선을 보여야 축 전달 명확 | **BENEFICIAL** — 주기2에서 교점 7/6,11/6과 다음 주기 반복을 도식으로 확인해 합 95 검산 | `q20-problem.plan.json` · `q20-solution.plan.json` | 해 x=2k+7/6,2k+11/6; 합95 |
| q21 | **EXEMPT** — 지수 (−1)^{n(n+1)/2}의 4항 부호패턴만 해석 | **EXEMPT** — −,−,+,+ 반복과 가중합만 분류; 그래프 필요 없음 | 없음 (독립 EXEMPT) | 주기4 부호 |
| q22 | **EXEMPT** — sinA=sinBcosC는 사인법칙 대입과 각합만으로 판단 가능 | **BENEFICIAL** — 해설에서는 ∠B=90°의 도형과 최장변 AC 표시가 결론 이해에 도움 | `q22-solution.plan.json` | a=b cosC → ∠B=90°, 최장 AC |
| q23 | **EXEMPT** — S_n=−(n−3)(n−9)−8에서 차분할 수 있는 순수 수열 부호 문제 | **EXEMPT** — a1 따로, n≥2의 a_n을 분리해 양수 확인; 그림 불필요 | 없음 (독립 EXEMPT) | a1=−24 |
| q24 | **EXEMPT** — a_n의 유리식 부분분수 분해만 주어짐 | **EXEMPT** — 1/(3k+1)−1/(3k+4) 소거합을 전개하면 충분 | 없음 (독립 EXEMPT) | Σk=1..6 망원합 |
| q25 | **EXEMPT** — 귀납법 등식과 증명 단계가 전부 기호로 명시 | **EXEMPT** — 기저·가정·k+1 합 항 추가로 종료, 도식 없음 | 없음 (독립 EXEMPT) | 2/((j+1)(j+2))=2/(j+1)−2/(j+2) |

**합계: 25문항, 문제 25축 + 해설 25축 = 50축. REQUIRED 3 / BENEFICIAL 6 / EXEMPT 41.**

## 공식 실행형 JSON 및 검증

- 공식 JSON **9개** (문제축 4, 해설축 5); 신규 제작 **3개**, 원문·독립 수학 검산을 거친 레거시 기반 재구성/편입 **6개**, 기존 공식 plan 수정 0개·보존 0개. 레거시 plan의 Shallow 통과를 정확성 보증으로 간주하지 않았다.
- 공식 JSON 파싱·Schema·engine contract **9/9 PASS**. 공식 plan-lint Shallow **9/9 PASS**; Full (Python prepare + MathJax + NotoSansKR hash 검증) **9/9 PASS**.
- STATIC_FIELD_PARITY **9/9 PASS (정적 구성요소)**; DRAWN_FEATURE_PARITY **9/9 PASS (정적 필드 대조)**. sourceConditions ↔ 실제 그려지는 선분·호·각·길이 라벨·원·직각·좌표·함수·기준선의 경로를 별도 확인. caption 텍스트로만 표시된 조건은 실제 그리기 증거로 취급하지 않았다.
- Chromium 런처 실행 exit 127 및 공식 렌더의 ARCHIVE_PREFLIGHT_FAIL이 확인되어 실제 SVG 렌더 **0/9**, **RENDER_NOT_RUN 9/9**, SVG·PNG·모바일·A4 실물 시각 검수 모두 **NOT_RUN**. 정적 PASS와 렌더 PASS는 별개다.
- 이 두 대상의 JS, 기출 PNG·SVG, 연결 유사 SVG, 레거시 JSON, 엔진 소스, lint 규칙은 변경하지 않았다.

## 레거시·원본 차이와 독립 좌표 검산

(아래 사항은 현재 유사 JS를 제작 기준으로 삼아 직접 계산하고, 기출 자산 및 번호 변형과 구별한 결과다.)
- **q03 — ORIGINAL_EXAM_PNG_CONFLICT:** 기출 PNG의 AB=7, BC=4√2, ∠B=3π/4와 현행 JS의 AB=9, BC=4, ∠B=150°가 다르다. 정확한 `POLAR_POINT` 구성으로 길이 9·4와 둔각 150°를 검산, 넓이 9는 해설축에서만 표시.
- **q11:** R=6, A=(6,0), B=(0,6), C=(−3√3,−3)로 반시계 원 위 세 점과 중심각 90°·120°·150°를 정확히 만족한다. 호 BC:CA=4:5, 넓이 18(sin90°+sin120°+sin150°)=27+9√3, p+q=36. 문제축은 결과를 미리 적지 않았다.
- **q12 — 레거시 UNSUPPORTED 2건 재설계 / ORIGINAL_EXAM_SVG_VARIANT_CONFLICT:** 기출 q12-solution.svg의 5·3·7·7 및 AC=7은 **현행 JS의 AB=7, BC=8, CD=DA=13과 다르다**; q12-solution-v2.svg 변형도 별도로 확인했다. 레거시 2건의 `UNSUPPORTED`를 기계적으로 수용하지 않고 A=(0,0), B=(77/13,−28√3/13), C=(13,0), D=(13/2,13√3/2)로 재설계. AB²=49, BC²=64, CD²=DA²=AC²=169, 원내접, ∠B=120°, ∠D=60°, 면적=225√3/4. 두 신규 plan 모두 엔진 Full PASS; **ENGINE_CAPABILITY_PENDING으로 남기지 않음**.
- **q20 — ORIGINAL_EXAM_SVG_VARIANT_CONFLICT:** 기출 q20-solution-v2.svg의 문자 `y=1/2`는 **현행 유사 JS의 `y=-1/2`가 아니다**. 같은 사인 곡선이라도 다른 교점 집합. 현행 교점 x=2k+7/6, 2k+11/6, 2a_(2n−1)−a_(2n)=2(n−1)+1/2, n=1..10 합 95를 새 공식 plan에 반영. 기출 q20-solution.svg 변형과 직접 연결된 유사2 SVG도 목록 비교.
- **q22:** sinA=sinB cosC → 사인법칙으로 a=b cosC. 해설의 B=90° 및 최장변 AC를 직각 마크가 실질적으로 그려지는 `rightAngles`로 구현했다. 문제축은 수식만으로 충분한 EXEMPT.
- 25문항의 레거시 문제/해설 총 50축을 독립 재분류했다. 그 중 현재 JS와 정합하며 실제 실행되는 6건만 검산 후 편입; q12의 기존 UNSUPPORTED 2건은 정확한 신설. 나머지 레거시 42건 중 q22 해설 1건은 신규 BENEFICIAL로 전환하여 새로 설계했고, 41건은 최종 EXEMPT이므로 편입하지 않았다. 25문항의 답안/선택지/해설 대입 확인 결과 새로 확정된 **CONTENT_CONFLICT_SOURCE 0건, ENGINE_CAPABILITY_PENDING 신규 0건**.
- **실제 렌더 시험:** 공식 `render-plan.mjs`는 `FAILED / measure / ARCHIVE_PREFLIGHT_FAIL` (`/opt/google/chrome/chrome` 누락). `/usr/bin/chromium --version` exit 127 (`/usr/lib/chromium/chromium` 누락). 공식 실행형 JSON 9개 모두 `RENDER_NOT_RUN`, 실제 SVG·PNG·모바일·A4 검수 **NOT_RUN**; 정적 PASS만 인정한다.
