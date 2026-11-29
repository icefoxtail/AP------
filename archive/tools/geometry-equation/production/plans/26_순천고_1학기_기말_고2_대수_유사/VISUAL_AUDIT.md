# 순천고 고2 대수 유사시험지 — 전 문항 문제·해설 2축 독립 시각 감사

- 현행 제작 기준: `archive/exams/similar/high/h2/1final/26_순천고_1학기_기말_고2_대수_유사.js` (24문항, 48축)
- 공식 실행형 plan 폴더: `archive/tools/geometry-equation/production/plans/26_순천고_1학기_기말_고2_대수_유사/`
- 원격 main 선정 기준: `8df54f7b193e9dc52b8f17377610fbb2172fedf0`; 당시 열린 PR 87건의 변경 파일 전체와 비교해 충돌 없음.
- 분류 기준: **REQUIRED**(도형이 발문 조건/그림의 의미를 실제 전달), **BENEFICIAL**(해결·설명 이해에 유익), **EXEMPT**(식과 문장으로 자족). P/S를 각각 별도로 판정했다.
- 실제 검증: JSON 파싱·공식 Schema/엔진 계약, Shallow lint, Full lint 및 정적 필드/그림 구성요소 대조는 아래 등록된 plan **전부 PASS**. 파라미터의 수학적 정합성은 아래 각 문항의 독립 식·좌표로 검산. SVG 렌더와 PNG·모바일·A4 시각 검수는 **NOT_RUN**; 각 plan은 **RENDER_NOT_RUN**.

## 원천 자료와 출처 차이

- 대응 기출 JS: `archive/exams/original/high/h2/1final/26_순천고_1학기_기말_고2_대수.js`; 기출 PNG `archive/assets/images/26_순천고_1학기_기말_고2_대수/q15.png`, `q18.png`; 기출 SVG `q4-solution.svg`, `q6-solution.svg`, `q11-solution.svg`, `q15-solution.svg`, `q17-solution.svg`, `q18-solution.svg`의 원본 조건·제목·설명을 대조했다. 같은 이름의 **-v2/-v3/-v4 번호 변형 SVG는 현재 원격 트리에서 확인되지 않았다**. 직접 연결된 `_유사` 기존 SVG도 확인되지 않았다.
- 레거시 `archive/exams/similar/high/h2/1final/26_순천고_1학기_기말_고2_대수_유사_plans/`: 실행형 `.followup.plan.json` 10개(q05S,q09S,q11S,q12S,q15P/S,q17S,q18P/S,q22S). 자동 생성 이력과 `visual-two-axis-review-q01-q24.json`도 대조했으나 판정은 현행 JS를 재독해해 독립 작성. 10개 전부 현행 수치와 구조를 검산하고 공식화했다.
- **ORIGINAL_EXAM_PNG_CONFLICT(q15)**: 기출 PNG에 직접 보이는 그래프는 `y=3sin(πx/3)`, 수평선 `y=3/2`, 구간 `0≤x<9`; 현행 유사 JS는 `y=4sin(πx/4)`, `y=2`, `0≤x<12`이다. 기출 `q15-solution.svg`의 주기6과 현행 주기8을 혼동하지 않았다.
- **ORIGINAL_EXAM_PNG_CONFLICT(q18)**: 기출 PNG가 AB=5, BC=8, ∠B=π/3을 표시한 데 반해 현행 유사 JS는 AB=8, BC=15, ∠B=π/3이다. 기존 원본 SVG의 숫자를 현행 제작 기준으로 쓰지 않았다.
- **기출 JS와 수치 차이(q04,q05,q06,q09,q11,q12,q17,q22)**: 기출 q04는 원 둘레8π·sinA3/4, q05는 4cos(3x−π/6)+2, q06은 AB3·BC5, q09는 다른 넓이식, q11은 원 면적49π/3·변비5:8, q12는 tan(3x−π/2)+5, q17은 진폭2·n=1..3, q22는 sin²·cos 조합이다. 이 수치와 현행 JS·공식 plan을 구별했다.

## 전 문항·전 축 독립 판정 및 수학 재검산

| 문항 | 문제축 P: 분류·독립 사유 | 해설축 S: 분류·독립 사유 | 독립 수학 검산 / 공식 실행형 plan |
|---|---|---|---|
| q01 | **EXEMPT** — 단위원의 5π/6 사분면 부호는 각 항등식만으로 결정된다. | **EXEMPT** — π−π/6에 대한 코사인의 부호와 크기를 식으로 검산한다. | cos5π/6=−√3/2.<br>공식 plan 비해당 |
| q02 | **EXEMPT** — 한 공비의 정확한 거듭제곱만 묻는다. | **EXEMPT** — 2(√2)^6=16의 한 줄 계산이면 충분하다. | a7=16.<br>공식 plan 비해당 |
| q03 | **EXEMPT** — 두 등차항 사이 간격이 3인 사실이 문자로 명확하다. | **EXEMPT** — 3d=12→d=4를 얻고 4항을 더하면 된다. | a10=36.<br>공식 plan 비해당 |
| q04 | **EXEMPT** — 원에 내접한 삼각형의 사인법칙 입력은 문장으로 완비돼 있다. | **BENEFICIAL** — 반지름5인 원과 원주 위 ABC를 실제 그려 현 BC=4가 사인법칙의 대상임을 보인다. | 원 반지름5, B(-2,−√21),C(2,−√21),A(0,5) 원 위, BC4, sinA=2/5.<br>공식: `q04-solution.plan.json` |
| q05 | **EXEMPT** — 삼각함수 식의 진폭·위상·이동이 계수로 명확하다. | **BENEFICIAL** — 해설 그래프의 꼭대기2·바닥−4·주기π를 실제 곡선에서 확인한다. | y=3sin(2x−π/4)−1, abc=2·(−4)·π=−8π.<br>공식: `q05-solution.plan.json` |
| q06 | **EXEMPT** — 변 두 개와 cosB가 이미 수치로 명확하게 주어졌다. | **BENEFICIAL** — 엄밀 B(0,0),C(6,0),A(√7,3)인 삼각형에서 끼인각과 두 주어진 변을 보여 면적공식을 돕는다. | AB4 BC6 cosB=√7/4, sinB=3/4, 면적9.<br>공식: `q06-solution.plan.json` |
| q07 | **EXEMPT** — 첫째항·여섯째항의 두 항으로 공차를 찾는다. | **EXEMPT** — 공차3, a10=30을 합 공식에 넣으면 된다. | S10=165.<br>공식 plan 비해당 |
| q08 | **EXEMPT** — 유리화할 연속 근호의 구조가 분모에 직접 표현된다. | **EXEMPT** — 40항이 망원급수로 소거되는 논증은 수식 전개로 충분하다. | Σ_(k=1..40)(√(k+9)−√(k+8))=√49−√9=4.<br>공식 plan 비해당 |
| q09 | **EXEMPT** — S=1/4a²tanB의 등식과 표준 기호 정의만으로 판정할 수 있다. | **BENEFICIAL** — b=c라는 풀이 결론을 등길이 표식으로 표시한 이등변삼각형이 코사인법칙 정리를 돕는다. | a=2c cosB ⇒ b²=a²+c²−2ac cosB=c²; 대표 B(−3,0),C(3,0),A(0,4)는 S=12=1/4·36·(4/3).<br>공식: `q09-solution.plan.json` |
| q10 | **EXEMPT** — 두 합의 선형연립만 주어진다. | **EXEMPT** — A=Σa=8, B=Σb=5의 계산으로 끝난다. | Σ(a−b)=3.<br>공식 plan 비해당 |
| q11 | **EXEMPT** — 외접원 면적, cosA, 변비가 글로 정확히 정의된다. | **BENEFICIAL** — A=60°, AB6, AC16, BC14를 실제 엄밀 삼각형의 각·변에 표시해 넓이식을 확인한다. | R=14/√3, BC14, AB6 AC16, 넓이24√3; B(6,0),C=(8,8√3), A(0,0).<br>공식: `q11-solution.plan.json` |
| q12 | **EXEMPT** — 옳지 않은 선택지를 고를 때는 주어진 tan 함수의 식만으로 판단 가능하다. | **BENEFICIAL** — 해설에서 점근선 x=mπ/2와 중심 이동점 (π/4,3)을 실제 탄젠트 곡선으로 검증한다. | tan(2x−π/2)+3, 기본 주기π/2, 점근선 x=mπ/2.<br>공식: `q12-solution.plan.json` |
| q13 | **EXEMPT** — 합 S_n과 S_(2n)의 비율 항등식으로 충분하다. | **EXEMPT** — r^n=8, r=2 및 짝수항 합은 식으로 바로 구한다. | S_n7,S_2n63 → n3, Σ_(k=1..3) a_(2k)=2+8+32=42.<br>공식 plan 비해당 |
| q14 | **EXEMPT** — S_n을 항으로 환원하는 차분만 필요하다. | **EXEMPT** — a1=14, a_n=8−2n(n≥2)의 부호표를 식으로 정리한다. | Σ_(1..7)\\|a_k\\|=14+4+2+0+2+4+6=32.<br>공식 plan 비해당 |
| q15 | **REQUIRED** — 네 교점 A,B,C,D의 순서와 BOC 삼각형이 발문의 핵심이므로 교점·원점·선분을 실제 표시해야 한다. | **BENEFICIAL** — 네 교점의 정확한 x좌표와 BOC 넓이·AD 길이를 해설 그래프에 표시한다. | x=(2/3,10/3,26/3,34/3), BOC 넓이16/3, AD=32/3, 합16.<br>공식: `q15-problem.plan.json`, `q15-solution.plan.json` |
| q16 | **EXEMPT** — 수열합 S_n의 닫힌 형태로 모든 항이 결정된다. | **EXEMPT** — a_k=2^(k+1), log2(a_k/2)=k를 더하는 계산으로 충분하다. | Σ_(k=1..12)k=78.<br>공식 plan 비해당 |
| q17 | **EXEMPT** — n이 변하는 모든 경우의 교점 수가 정해지지 않아 대표 그림을 문제에 내지 않는다. | **BENEFICIAL** — n=4인 대표 경우의 정확한 사인 절댓값·기울기 직선 교점 16개를 그려 일반 f(n)=4n을 설명한다. | 주기π/2의 2n개 봉우리마다 두 교점(첫 봉우리는 원점 포함); f1+f2+f3+f4=40.<br>공식: `q17-solution.plan.json` |
| q18 | **REQUIRED** — 움직이는 P와 AB·BC에 내린 Q,R의 수직 발이 그림 조건 그 자체여서 문제축에 선분·직각 마크가 필요하다. | **BENEFICIAL** — 최소 때 P가 B의 AC 수선발임을 별도 직각 마크·지름 BP 원으로 구현한다. | B=(0,0), A=(8,0), C=(15/2,15√3/2), AC13, BP_min=60√3/13, QR_min=90/13.<br>공식: `q18-problem.plan.json`, `q18-solution.plan.json` |
| q19 | **EXEMPT** — 부호가 미정인 수열의 절댓값 조건은 도형 없이 명확하다. | **EXEMPT** — 가능한 음수 항 절댓값 합17을 1과16으로 분해하는 계산이 핵심이다. | 63−2T=29 ⇒T17 ⇒ a2=2,a5=−16, 합−14.<br>공식 plan 비해당 |
| q20 | **EXEMPT** — 귀납법의 전제와 결론만 있는 텍스트 계산 문항이다. | **EXEMPT** — 수열합의 차를 식으로 정리하여 n→n+1을 증명한다. | a_n=4/[n(n+1)]의 기초·귀납 단계 검산.<br>공식 plan 비해당 |
| q21 | **EXEMPT** — 주어진 S3,S8 관계는 두 계수 연립으로 충분하다. | **EXEMPT** — S_n=n(12−n)의 정수 n 최대점을 직접 계산한다. | a1=11,d=−2, S_n=n(12−n)→n=6에서 최대36.<br>공식 plan 비해당 |
| q22 | **EXEMPT** — 복합 삼각식은 항등식으로 sinx에 대한 이차부등식이 된다. | **BENEFICIAL** — 기존 실행형 사인 그래프에서 sinx≥1/2의 두 닫힌 구간과 sinx=−1의 고립점을 분리한다. | 해 [π/6,5π/6] ∪ {3π/2} ∪ [13π/6,17π/6].<br>공식: `q22-solution.plan.json` |
| q23 | **EXEMPT** — 세 각의 사인 제곱 관계는 사인법칙을 통해 변에 대한 식으로 변환된다. | **EXEMPT** — cosC=(3a²+b²)/(8ab)≥√3/4의 AM-GM가 도식보다 정확하다. | a/b=1/√3에서 최솟값√3/4; 삼각부등식 충족.<br>공식 plan 비해당 |
| q24 | **EXEMPT** — 귀납 점화식과 주장하는 일반항만 있는 계산 문항이다. | **EXEMPT** — 분모 (2n−1)(2n+1)의 유리식 소거로 귀납 단계가 자족적이다. | a_(n+1)=2−1/(2n+1) 검산.<br>공식 plan 비해당 |

## 축별 수량과 공식 plan 검증

- 24문항 × 2축 = **48축**, REQUIRED **2**, BENEFICIAL **10**, EXEMPT **36** (합계 48).
- 공식 실행형 JSON **12개**, 신규 엄밀 설계 **2개**, 레거시 독립 검토·교정 편입 **10개**. 기존 공식 plan 보존·수정 0개; 본 감사 파일 신규 1개.
- **JSON 파싱 12/12 PASS**, **공식 Schema·엔진 계약 12/12 PASS**, **Shallow lint 12/12 PASS**, **Full lint 12/12 PASS** (공식 `ops/claude-batch/plan-lint.cjs` 실제 실행).
- **STATIC_FIELD_PARITY 12/12 PASS**: 원문 조건·axis 명칭·출처 숫자와 실제 plan 필드 대조. **DRAWN_FEATURE_PARITY 정적 구성요소 12/12 PASS**: `displaySegments`, `displayCircles`, `displayPoints`, `planeMarks`의 실제 엔진 필드·선분 참조·라벨 소유자를 검사. 캡션만 있는 표식을 그림 표식으로 세지 않았다.
- **수학 검산**: 위 모든 행의 원문 조건·선택지·정답·해설 대수 검토 및 근호좌표의 정확한 거리·각도·교점을 SymPy로 재산출했다. 기존 레거시의 형식 PASS를 수학 증명으로 간주하지 않았다.
- **실제 렌더 0/12, RENDER_NOT_RUN 12/12**. `/usr/bin/chromium --version`은 `/usr/lib/chromium/chromium: not found`로 실패. 공식 `production/render-plan.mjs`을 q03-solution에 실제 시도했을 때 Chromium chrome 경로 `/opt/google/chrome/chrome` 부재로 `ARCHIVE_PREFLIGHT_FAIL`. **실제 SVG·PNG·모바일·A4 시각 검수는 모두 NOT_RUN**. 정적 PASS는 시각 검수 PASS가 아니다.
- **ENGINE_CAPABILITY_PENDING 없음.** 원문 수학적 자기모순으로 확정된 **CONTENT_CONFLICT_SOURCE 없음.** 복합함수·짧은 삼각구간의 EXEMPT는 수식으로 자족하여 해당 문항에 미지원 엔진 그림을 억지로 대체하지 않았다.
- `git diff --check` 및 두 폴더만의 변경 확인은 커밋 전 별도 수행한다. PR/병합/원격 SHA 결과는 GitHub 실행 단계에서 확정한다.
