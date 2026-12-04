# 2022 금당고 1학기 중간 고1 기출 — P/S 독립 SVG 감사 (PLAN_ONLY)

- 기준 `main`: `0f75c96c4489913d65b1e4ea255f455ada7042b5`; 원본 JS `archive/exams/original/high/h1/1mid/22_금당고_1학기_중간_고1_기출.js`: **21문항 / P 21축 + S 21축**, 현행 `standardCourse` **수학(상) 21/21**.
- `EXEMPT`는 도판이 없음이 아니라 **추가 신규 SVG 없이도 P 또는 S 각각 전달 가능**하다는 의미다. `BENEFICIAL`은 기존 해설의 관계를 새 도판으로 더 명확히 할 수 있다는 독립 판정이다.
- 문제 연결 PNG **0개**, 해설 연결 SVG **5개**(q04·q07·q10·q11·q21). 현행 5/5 경로 존재, SVG XML 파싱·`role="img"`·`title`·`desc` 확인. 원본 PDF 바이트는 이번 범위에 없어 PDF 대조는 `EVIDENCE_DEBT`; JS의 P/S와 현재 실제 연결 자산을 대조했다.

| qid | 문제 P 독립 판정 및 이유 | 해설 S 독립 판정 및 이유 | 수학 검산·현행 도판 대조 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 다항식의 항 계수 추출 | EXEMPT — 차수별 계수 합산 | 요구 계수 `6` |
| 02 | EXEMPT — 인수·나머지 조건이 문자로 명시 | EXEMPT — 나머지정리 대입 | `P(1)=10` |
| 03 | EXEMPT — 복소수 켤레 찾기 | EXEMPT — 허수부 부호 반전 한 단계 | `5−2i` |
| 04 | EXEMPT — 이차식 극값 조건 | EXEMPT — 연결 SVG가 포물선 꼭짓점·최솟값을 설명 | 완전제곱으로 최소 `4`; 연결 해설 도판의 극점 관계와 일치 |
| 05 | EXEMPT — 세제곱의 대칭식 | EXEMPT — 세제곱 전개만으로 충분 | `x³−y³=81` |
| 06 | EXEMPT — 항등식의 계수 비교 | EXEMPT — 대입·비교로 충분 | `k=−2` |
| 07 | EXEMPT — 함수의 대칭과 구간 조건이 문자로 주어짐 | EXEMPT — 연결 SVG가 그래프 위치관계를 표시 | `k=7`; S의 기존 SVG 보존 |
| 08 | EXEMPT — 다항식 나머지 | EXEMPT — 일차 나머지 결정 | `R(x)=x+2`, `R(2)=4` |
| 09 | EXEMPT — 복소수 항등 조건 | EXEMPT — 실수부·허수부 대조 | `(a,b)=(1,−2)`, `a²+b²=5` |
| 10 | EXEMPT — 실근 조건을 문자로 제시 | EXEMPT — 연결 SVG가 이차함수와 판별식 경계를 시각화 | `b=4a²`, `D=4−16a≥0` → `a≤1/4` |
| 11 | EXEMPT — 교점·최댓값을 수식으로 줌 | EXEMPT — 연결 SVG에 포물선·직선과 두 교점 구조가 있음 | `P=(−1,−4)`, `a=2`, 근 `−3,1` → 절댓값 합 `4` |
| 12 | EXEMPT — 허근의 대수 성질 | EXEMPT — 근의 정의식 환원 | `ω²−7ω=−17` |
| 13 | EXEMPT — 함수 합성·제곱의 연산 | EXEMPT — 항등식으로 충분 | `f=x²−2x`, `g=f²`, `g(3)=9` |
| 14 | EXEMPT — 순서쌍 정수 개수 | EXEMPT — 가능한 정수쌍 열거 | `(1,5),(5,1),(2,4),(4,2)`의 **4개** |
| 15 | EXEMPT — 실수 계수 관계 | EXEMPT — 연립·대입 | `a=4/5` |
| 16 | EXEMPT — 근의 합·곱의 제약 | EXEMPT — 비에타와 계수 계산 | `k=−2`, 요구 제곱합 `−3` |
| 17 | EXEMPT — `f(x)=g(x)`의 서로 다른 실근 1,2가 텍스트로 주어짐 | **BENEFICIAL** — 중근 위치가 다른 세 경우를 기존 연결 SVG 없이 장황하게 나열한다. 신규 `q17-solution.plan.json`에 세 차이함수의 그래프, 공통 영점, x=3 기준점과 x=4 분기를 시각화 | `h=f−g`: `−2(x−1)(x−2)`, `−(x−1)²(x−2)`, `−2(x−1)(x−2)²`. `h(3)=−4`, `h(4)=−12,−18,−24` → 요구 최소 `12` |
| 18 | EXEMPT — 켤레근을 이용한 계수 결정 | EXEMPT — 근과 계수로 충분 | 근 `(6±3i)/5`, `a=−12/5`, `b=9/5` → `a/b=−4/3` |
| 19 | EXEMPT — 허근의 거듭제곱 패턴 | EXEMPT — 주기 3으로 경우 분류 | `ω³=1`, 세 인수 곱 `2`; `n=21,23` |
| 20 | EXEMPT — 다항식 나누기와 나머지 | EXEMPT — 조립·계수 계산으로 충분 | `f=−x³+6x²−9x+6`, `R=x²−2x+3`, `R(−1)=6` |
| 21 | EXEMPT — 주어진 이차함수·직선과 교점만으로 충분 | EXEMPT — 연결 SVG가 실제 교점·접선 관계를 설명 | `a=2,b=−16`, `ab=−32`; 현재 연결 해설 그림 유지 |

## 합계·신규 plan 정적 DRAWN_FEATURE_PARITY

- P: `EXEMPT 21 / REQUIRED 0 / BENEFICIAL 0 / BLOCKED 0`. S: `EXEMPT 20 / BENEFICIAL 1`(q17) `/ REQUIRED 0 / BLOCKED 0`. **42축 = EXEMPT 41 / BENEFICIAL 1**.
- q17-S `multi-curve-figure-v1`의 세 `EXPRESSION` 경로는 **동일한 근 집합 `{1,2}`**이지만 1 또는 2의 중근 위치가 다르다. 세 식 모두 실제 plot 경로에 존재하고 x=3에서 −4, x=4에서 −12/−18/−24인 좌표가 별도 plot 항목으로 표시된다. `sourceQuote`, `sourceConditions[].mappedTo`, `newVisualInformation`이 실제 드로잉 필드를 가리키며, `f,g`의 원함수를 임의로 고정한다고 주장하지 않는다. **정적 패리티 PASS**.
- 기존 JS, SVG 링크, 메타 및 자산은 변경하지 않았다. **신규 렌더·PNG·Chromium·PC·390px·A4·인쇄·학생 화면·실물 픽셀 패리티는 전부 NOT_RUN**. PLAN_ONLY를 배포 완료로 해석하지 않는다.
