# 2020 순천고 고1 1학기 중간 원본 기출 — P/S 독립 감사 (PLAN_ONLY)

- 기준 JS: `archive/exams/original/high/h1/1mid/20_순천고_1학기_중간_고1_기출.js`; **23문항**, qid 1–23 연속, `standardCourse: 수학(상)` 23/23.
- P(문제) **REQUIRED_EXISTING 2**(q02 PNG, q15 PNG), EXEMPT 21, 신규 0. S(해설) **BENEFICIAL_EXISTING 8**(q02,11,12,13,14,15,22,23), **BENEFICIAL_PLAN 3**(q17,19,20), EXEMPT 12. **P 23 + S 23 = 46축**.
- EXEMPT는 그 축의 계산·정보가 이미 문자와 식으로 충분하거나 불필요한 그래프가 풀이를 선공개한다는 개별 판정이다. `BENEFICIAL_PLAN`은 **입력 JSON만 작성**했으며 이미지·학생 연결 완료를 의미하지 않는다.

| qid | 문제축 P: 독립 판정·사유 | 해설축 S: 독립 판정·사유 | 별도 수학 검산 및 현행 연결 |
|---|---|---|---|
| 01 | EXEMPT — A,B와 선형결합 식이 전부 | EXEMPT — 분배법칙 계산이 핵심 | `2A−B=4x²−2x+1`, ① |
| 02 | REQUIRED_EXISTING — '그림과 같은' 직육면체의 AG 위치가 필수 | BENEFICIAL_EXISTING — 모서리 a,b,c와 공간대각선을 연결 | `a+b+c=5,ab+bc+ca=8`, `AG²=25−16=9` → **3**, ③. P `q2.png`, S `q2-solution.svg` |
| 03 | EXEMPT — 항등식의 두 계수 조건 | EXEMPT — 연립식으로 a,b 결정 | `a+b=2,ab=1` → `a=b=1`, `a³+b³=2`, ② |
| 04 | EXEMPT — 인수 후보와 다항식 명시 | EXEMPT — 인수정리 직접 대입 | `P(a+1)=0`, 인수 `x−a−1`, ④ |
| 05 | EXEMPT — 복소수 식만 존재 | EXEMPT — 허수 단위 주기 4 | 분수 `−i,i`; 100제곱의 합 `2`, ④ |
| 06 | EXEMPT — ω 관계가 보기로 완전 | EXEMPT — `1+ω+ω²=0`으로 판별 | `ω+conj(ω)=−1`, 거짓 ③; 15제곱 합 `1` |
| 07 | EXEMPT — 판별식 조건이 정확 | EXEMPT — 부등식 한 줄이면 충분 | `D=4(6−2k)>0` → `k<3`, ⑤ |
| 08 | EXEMPT — 모든 k라는 조건이 핵심 | EXEMPT — k에 대한 항등식 계수 비교 | `D/4=(2a+4)k+a²+2a` → `a=−2`, ① |
| 09 | EXEMPT — 허근을 포함한 근의 식 | EXEMPT — 제곱근 주값·근과 계수로 계산 | 두 근 모두 음수, `√α√β=−1` → `−6`, ⑤ |
| 10 | EXEMPT — 역수 두 근의 식 완전 | EXEMPT — 근의 합·곱 계산 | 역수의 합 `1`, 곱 `3` → `x²−x+3=0`, ② |
| 11 | EXEMPT — 조건 a를 미리 그래프로 특정하지 않음 | BENEFICIAL_EXISTING — 포물선과 x축 두 교점의 관계 | `4−4a>0` → `a<1`, ②; S `q11-solution.svg` |
| 12 | EXEMPT — k를 구해야 하므로 접선의 결정적 위치 선공개 금지 | BENEFICIAL_EXISTING / **STATIC_PARITY_GAP** — 현행 v2는 두 교점·무교점 예시만 보이고 결정적 접선은 빠짐 | `x²+2x−k=0`, `D=4+4k=0` → `k=−1`, ②. 현행 S `q12-solution-v2.svg`; 같은 폴더의 **비연결** `q12-solution.svg`에는 T(−1,−2) 접선 설명 존재. 자산·JS 수정 금지, 연결 정정은 후속 |
| 13 | EXEMPT — 단일 이차함수 최솟값 | BENEFICIAL_EXISTING — 꼭짓점 높이를 시각화하되 현행 v2는 정확한 수치 라벨이 제한적 | `(x+2)²−6` → 최솟값 `−6`, ①; S `q13-solution-v2.svg` |
| 14 | EXEMPT — 원 조건·목표식으로 범위 정해짐 | BENEFICIAL_EXISTING — 제한 구간의 왼쪽 끝/꼭짓점/오른쪽 끝 높이 비교 | `−2≤x≤2`, `−2(x−1)²+10`; `M=10,m=−8,M+m=2`, ③; S `q14-solution-v2.svg` |
| 15 | REQUIRED_EXISTING — 제시된 조건과 문제 PNG의 배치를 유지 | BENEFICIAL_EXISTING — 두 교점과 구간 내 꼭짓점의 관계를 두 패널에 표시 | `f=a(x−3)²−6a−1`, `−6a−1=−13` → `a=2`, ④; P `q15.png`, S `q15-solution.svg` |
| 16 | EXEMPT — 두 연립식이 좌표를 규정 | EXEMPT — 대입·두 경우 열거가 도해 없이 완결 | `(x+5)(x−3)=0`; `(3,5), (−5,−3)`, `8+(−8)=0`, ③ |
| 17 | EXEMPT — 부등식 자체로 세 경우를 분류 가능 | **BENEFICIAL_PLAN** — 엄격 경계·가능한 정수 다섯 개를 수직선에 표시 | `−2<x<4`, 정수 `−1,0,1,2,3`; `a+b=2`, ⑤; **`q17-solution.plan.json`** |
| 18 | EXEMPT — 근호·절댓값이 발문에 포함 | EXEMPT — 두 일차 부등식의 교집합 직접 계산 | `x+4>|2x−1|` → `−1<x<5`, ① |
| 19 | EXEMPT — 연립부등식 두 식을 모두 표시 | **BENEFICIAL_PLAN** — 열린/닫힌 끝과 교집합 세 줄 | `x>−2`와 `−4≤x≤−1` → `−2<x≤−1`, `a+b=−3`, ②; **`q19-solution.plan.json`** |
| 20 | EXEMPT — 생산 속도·기간을 모두 문제 문장에 기재 | **BENEFICIAL_PLAN** — 수량 두 구간의 교집합과 자연수 점을 그림으로 확인 | `203<N≤210`, `198<N≤207`; `N=204..207`, 하루 10대면 `21`일, ⑤; **`q20-solution.plan.json`** |
| 21 | EXEMPT — 나머지정리 평가점만 필요 | EXEMPT — 일차 나머지 계수 연립 | `R(1)=3,R(3)=7` → `R=2x+1` |
| 22 | EXEMPT — 문제에 최종 네 교점 위치를 먼저 그리면 경계 k의 추론을 노출 | BENEFICIAL_EXISTING — 절댓값의 세 조각과 예시 수평선으로 네 교점을 구분 | `k=|x²+x−6|+2x`, 가운데 꼭짓점 `25/4`, 오른 끝 `4` → `4<k<25/4`; S `q22-solution-v2.svg` |
| 23 | EXEMPT — 두 실근 위치의 정답 구간 선공개 방지 | BENEFICIAL_EXISTING — 표본 포물선과 x=−2 경계 비교 | `t=x+2`, `t²−8t+(k+8)=0`, 판별식·곱·합 → `−8<k<8`; S `q23-solution.svg` |

## 자산·정적 패리티 및 경계

- 현행 링크 P PNG **2/2**, S SVG **8/8** 파일 존재. 연결 SVG 8개를 XML로 구문 분석하고 `title`·`desc`·패널 포함 여부를 정적으로 확인했다. 동일 폴더에 존재하는 구버전/`-v2`는 **현행 JS가 가리키는 것만** 집계한다.
- q12-S의 **연결 v2** 내부 두 패널 제목은 '두 교점이 있는 예', '교점이 없는 예'로, 실제 해설의 **접점 T(−1,−2)**을 표시한다는 근거가 없다. 기존 비연결 `q12-solution.svg`에는 해당 접점 설명이 있다. 따라서 **STATIC_PARITY_GAP/OPEN**. 이번 범위에서는 수정·복구·연결하지 않으며 기존 그림 전체의 픽셀 패리티를 PASS라고 기록하지 않는다.
- q13·q14-S의 연결 v2는 꼭짓점·구간 경계를 예시적으로 보여 준다. 수학적 최종 숫자는 JS 해설에서 검산했으며, SVG 내부의 최종 수치 라벨 완전성은 실물 렌더 없이 주장하지 않는다.
- 신규 q17/19/20은 공식 `number-line-figure-v1`; capability 허용 최상위 키에 **`sourceQuote` 없음**. 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`이므로 생략. `sourceConditions.mappedTo`는 실제 `numberLine.rows[i]` 및 `pieces`·`integerPoints`의 렌더 필드, `newVisualInformation`은 구간·끝점·정수점을 가리킨다. **문제축에 정답 공개 없음**.
- 기존 자산의 시각/픽셀 패리티, 신규 SVG·PNG, 엔진 개발/수정, 복구, JS 연결, PC·모바일·A4·인쇄·배포는 모두 **NOT_RUN**. 원시 PDF/스캔 지면 바이트 미확보는 **EVIDENCE_DEBT**; `STATIC_PARITY_GAP`은 렌더 후 확인할 후속 항목이다.
