# 2026 효천고 고2 1학기 중간 대수 유사 — P/S 전수 감사

- JS: `archive/exams/similar/high/h2/1mid/26_효천고_1학기_중간_고2_대수_유사.js`
- 기준 `main`: `13490a59a0fc6554a1713139ad803548abd20c29`; JS blob: `c65f6eff3f9649d006ecd5659f1a4c51b5266bc0`
- PR 준비 직전 최신 원격 `main`은 `df3bb723fcc8aee23e2dc27c5b63b6e262cf5a3b`로 이동했으나, 같은 JS blob과 공식 대상 폴더의 부재를 다시 확인했다.
- 원문 23문항·46축(P/S 각각 독립). 기존 `<stem>_plans` 안에는 EXEMPT/UNSUPPORTED 스텁과 일부 기존 엔진 실행 근거가 있으나 **새 공식 production plan/감사 완료로 집계하지 않는다**.

| qid | 문제 P — 독립 판정·근거 | 해설 S — 독립 판정·근거 | 수학 검산·조건 대조 |
|---|---|---|---|
| 01 | EXEMPT — 지수법칙 문자식 | EXEMPT — 지수 더하기 | `3−4/3+1/3=2` |
| 02 | EXEMPT — 지수·로그 선지 비교 | EXEMPT — 항등식 참거짓 연산 | ⑤ `log₉(1/3)=−1/2≠−2` |
| 03 | EXEMPT — 상용로그 주어진 값 | EXEMPT — 진수 비를 계산 | `log(x/4.35)=−2` → x=0.0435 |
| 04 | EXEMPT — 두 각의 단위 변환 | EXEMPT — 180°=π 한 줄 적용 | a=3/5, b=75, ab=45 |
| 05 | EXEMPT — 삼사분면·코사인 조건 | EXEMPT — 5:12:13 비와 부호 계산 | sinθ=−12/13, tanθ=12/5 |
| 06 | EXEMPT — 구의 부피·근호 조건 | EXEMPT — 구 부피와 지수 변환 | r³=32, m/n=5/3 → m−n=2 |
| 07 | EXEMPT — 정수 지수 조건 | EXEMPT — 약수 교집합 | n∈{1,2,4,6}, 합 13 |
| 08 | EXEMPT — 로그 밑변환 조건 | EXEMPT — 밑변환 사슬 산술 | `(1+abc)/(a(1+b))` |
| 09 | EXEMPT — 3시간·80% 감소 조건 | EXEMPT — 로그부등식 한 줄 | `0.8^(x/3)≤1/4`, log2=0.3 → x≥18 |
| 10 | EXEMPT — 제2사분면·사인코사인 합 | EXEMPT — 항등식·부호 대입 | `2sinθcosθ=−3/4` → 차 √7/2 |
| 11 | EXEMPT — 세 지수 공통값과 abc | EXEMPT — 지수 역수합 환원 | 64^(1/x+1/y+1/z)=32 → 5/6 |
| 12 | EXEMPT — A/B/C 정의와 면적 서술로 완결 | **EXISTING SVG** — 수직 AC와 OB, 점근선 y=−4 | a^t=8, t=6, a=√2 → a·OB=6√2; 기존 SVG A(6,4), B(6,0), C(6,−4) 일치 |
| 13 | EXEMPT — 로그 자연수 범위 조건 | EXEMPT — 합동식·거듭제곱 나열 | m=1,4,7,10 → n=2,8,32,128, 합 170 |
| 14 | EXEMPT — 실근 곱의 정의와 한 자리 n | EXEMPT — n 홀짝별 부호 계산·극값 비교 | n=1 → −8 최솟값, n=8 → 8+3^(3/8) 최댓값; 차 16+3^(3/8), a+b+c=139/8 |
| 15 | EXEMPT — 로그 두 곡선·중점직선 모두 정의 | **PLAN `q15-solution`** — 두 교점과 중점을 한 축에 겹쳐 표시 | a=5/3에서 x=−4,−1, y=0,2, M(−5/2,1); 2x−3y+8=0 직접 대입 확인 |
| 16 | EXEMPT — 조각 함수와 실근 방정식 명시 | **PLAN `q16-solution`** — f의 두 지수 가지와 y=8·16 경계 | f=n 또는 n+3, n=8,13,14,15 → 합 50; 경계 x=3은 왼쪽 가지에 포함 |
| 17 | EXEMPT — 두 조각식과 a,b 범위가 모두 문자화 | **ENGINE_CAPABILITY_PENDING** — k로 연결되는 지수·로그 두 조각함수의 정확한 표시와 정수 b 세기 | 일대일 조건의 k≈−1.96122665(독립 수치 검산); a=−2,−1,0,1에서 b가 각 2,5,4,5개 → 16. k를 임의 유리수로 그린 plan은 원문 관계를 훼손하므로 작성하지 않음 |
| 18 | EXEMPT — 코사인·탄젠트 부호 | EXEMPT — 사분면 부호표면 충분 | cos<0, tan>0 ⇒ sin<0, 제3사분면 |
| 19 | EXEMPT — 네 로그 비교 수치 지정 | EXEMPT — 밑 2로 환산 후 비교 | `3/2>2/3>1/3>−1/3` |
| 20 | EXEMPT — 밑 1/2와 부등식 문자화 | **PLAN `q20-solution`** — 두 열린 해집합 경계 | 진수 3x−1>0, 감소함수이므로 3x−1<4 → 1/3<x<5/3 |
| 21 | EXEMPT — 지수방정식 근의 비 | EXEMPT — t와 t²의 비에 따른 인수분해 | `(t−2)(t²+t+1)=0` → t=2, k=2 |
| 22 | EXEMPT — 0<a<b<1 조건 문자화 | EXEMPT — p=logₐb∈(0,1) 정렬 | 1/p>p>p/2>p−1 |
| 23 | EXEMPT — 직선·두 역함수·삼각형 위치 모두 명시 | **EXISTING SVG** — y=x 대칭과 BC 수평 선분 | A=(2,4), B=(4,2), C=(1,2) 확인, `2^α−α=2`, `2^α−log₂α=3`의 차 1; 기존 SVG 기울기 −1/수평선 일치 |

## 기존 그림 및 공식 실행형 plan

- 현행 연결 **2개 S SVG**(`q12-solution.svg`, `q23-solution.svg`)를 Git blob에서 읽고 `<title>`·`<desc>`와 핵심 점/곡선/밑변·높이를 원문과 대조했다. 일반적인 설명문(`<desc>`)은 유지하며 이번 범위에서 SVG 바이트를 수정하지 않는다. 기존 SVG 실물 픽셀 가독성 승인은 별도다.
- 신규 제작 plan 3개는 전부 해설축이다. `q15`: `graphPlan.curves[0..2]`의 두 로그곡선과 중점 직선, `overlays.points`의 A/B/M. `q16`: `curves[0..3]`의 조각별 지수 가지와 높이 8·16, `overlays.points` 경계. `q20`: `numberLine.rows[0].pieces`에 열린 해구간.
- `q17`은 중요 해설 그림이지만, 두 조각 경계 k가 초월방정식으로 정해지는 비유리수이며 각 a에서 로그·지수로 정해지는 상하 y값 사이의 정수점 개수도 나타내야 한다. 공식 엔진의 `multi-curve-figure-v1`은 유한 정확 수/상수 표현 구간을 쓰므로 이 원문 전체를 정확히 표현하는 합성 plan은 현행 계약으로 입증하지 못했다. 임의 경계값의 도식·무관한 계산 표로 완료 처리하지 않는다. 요구 기능: 초월방정식의 연속 조건으로 지정한 정확한 조각 경계·열림/닫힘 및 해당 가지의 정수 수평선 교점/포함 판정을 한 번에 표현하고 독립 관측할 수 있어야 한다. 엔진 기능 확장·독립 도형 검수 후 후속 plan 필요. **ENGINE_CAPABILITY_PENDING 1축**이다.
- 한 줄 계산과 단순 부호를 반복하는 별도 그림은 교육적 정보가 없어 EXEMPT. 실물에 연결되지 않은 `*_plans`의 `UNSUPPORTED`/`EXEMPT` 상태 파일은 제작용 plan과 분리한다.
- 독립 계산 표본: q14는 n=1~9를 직접 수치 열거해 극값 순서를 확인, q17은 k를 수치적으로 풀어 해설의 경우 분리를 검산했다. 나머지 21문항도 원문 식·선지·정답·해설 값을 차례로 대입했다.

## 검증 기록

- 공식 `plan-lint.cjs --shallow`: **PASS 3/3**, FAIL 0, SKIP 0 (전체 배치 4/4 OK).
- 공식 `plan-lint.cjs` full: **PASS 3/3**, FAIL 0, SKIP 0 (전체 배치 4/4 OK). 공식 잠금 글꼴 SHA256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 npm 런타임으로 실제 검증.
- sourceQuote 연속 인용 **PASS 3/3**(각 33, 24, 17자; 수직선 q20은 엔진 계약 때문에 `sourceConditions[0].sourceQuote`에 기록). mappedTo 실제 경로 **PASS 10/10**, 정적 `DRAWN_FEATURE_PARITY` **PASS 3/3**. 해설 q17은 계획 미제작/미완료로 별도 분모.
- 공식 `render-plan.mjs`로 q15를 실제 **시도했으나 `ARCHIVE_PREFLIGHT_FAIL`**: `browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`. 따라서 3 plan의 생성 SVG/PNG·실제 렌더 및 PC·390px·A4 시각 검수 **NOT_RUN**, JS 게시 연결 **NOT_RUN/UNCHANGED**.
- 원격 PR 감사: 기준 시점 열린 PR 143건의 제목·본문·변경 경로 전수 확인(기본 조회 142건 3,709개 경로 + #956의 133개 경로 페이지별 재조회); 이 시험지 및 공식 plan 경로와 직접 충돌 0.
- 수작업 SVG·Windows 로컬 큐·원본 JS/기존 SVG/레거시 수정 없음.
