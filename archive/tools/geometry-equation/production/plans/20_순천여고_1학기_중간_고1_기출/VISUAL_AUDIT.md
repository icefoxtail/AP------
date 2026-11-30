# 2020 순천여고 고1 1학기 중간 원본 기출 — P/S 독립 감사 (PLAN_ONLY)

- 기준 JS: `archive/exams/original/high/h1/1mid/20_순천여고_1학기_중간_고1_기출.js`; **23문항**, qid 1–23 연속, `standardCourse: 수학(상)` 23/23.
- P(문제) **REQUIRED_EXISTING 2**(q18 PNG, q22 PNG), EXEMPT 21, 신규 0. S(해설) **BENEFICIAL_EXISTING 8**(q06,08,11,12,16,18,22,23), **BENEFICIAL_PLAN 1**(q15), EXEMPT 14. **P 23 + S 23 = 46축**.
- 신규 공식 plan은 해설용 수직선 입력만 기록한다. 다른 기존 SVG가 존재하거나 학생용 링크가 없다는 이유만으로 P/S를 한 번에 면제하지 않았다.

| qid | 문제축 P: 독립 판정·사유 | 해설축 S: 독립 판정·사유 | 별도 수학 검산 및 현행 연결 |
|---|---|---|---|
| 01 | EXEMPT — 두 다항식·연산이 완전 | EXEMPT — 다항식 분배 계산으로 종료 | `3A−(A−B)=2A+B=3x²−5x+7`, ① |
| 02 | EXEMPT — 복소수 등식의 성분이 완전 | EXEMPT — 실수부·허수부 비교 | `a=6,b=2` → `a+b=8`, ③ |
| 03 | EXEMPT — 나누는 다항식의 비율 명시 | EXEMPT — 몫의 배율만 조정 | `2x−1=2(x−1/2)` → 몫 `Q/2`, 나머지 `R`, ④ |
| 04 | EXEMPT — 두 근의 관계만 요구 | EXEMPT — 근과 계수 공식의 한 줄 계산 | `α+β=5,αβ=2` → `(α−1)(β−1)=−2`, ② |
| 05 | EXEMPT — 한 치환식의 인수분해 | EXEMPT — 치환해 전개하는 것으로 충분 | `t=x−3y`, `t²−2t−3=(t−3)(t+1)`, ② |
| 06 | EXEMPT — 함수식·닫힌 구간이 명시 | BENEFICIAL_EXISTING — 꼭짓점과 두 끝점 비교가 교육적 | `f(1)=7,f(4)=4` → 최솟값 `4`, ③; S `q6-solution.svg` |
| 07 | EXEMPT — 복소수 거듭제곱만 주어짐 | EXEMPT — 8제곱 주기 비교 | `(1±i)^8=16` → 합 `2²⁵`, ⑤ |
| 08 | EXEMPT — k의 접선 값을 미리 선으로 암시하지 않음 | BENEFICIAL_EXISTING — 두 교점 예와 실제 접점의 대비 | `x²−2x+k−3=0`, `D=16−4k=0` → `k=4`, ④; S `q8-solution-v2.svg` |
| 09 | EXEMPT — 두 나머지 평가점만 필요 | EXEMPT — 일차 나머지 직접 결정 | `R(−2)=0,R(1)=3` → `R=x+2,R(−1)=1`, ② |
| 10 | EXEMPT — 근호의 정의 조건이 문자로 완전 | EXEMPT — a,b 양수 확인과 근호 정리 | `a,b>0`, `√(ab)=√a√b`, `√(9a²)=3a` → `0`, ① |
| 11 | EXEMPT — 꼭짓점 위치·최솟값을 미리 그림에 고정할 필요 없음 | BENEFICIAL_EXISTING — `x=3`에서 `−5`인 꼭짓점 확인 | `a=−3,b=4,a+b=1`, ④; S `q11-solution-v2.svg` |
| 12 | EXEMPT — 아직 모르는 유리수 계수의 구체 그림은 답 암시 | BENEFICIAL_EXISTING — 무리수 켤레근 쌍의 형태를 예시로 비교 | 근 `2±√3`, `a=1,b=3,a+b=4`, ④; S `q12-solution.svg`(예시 도판, 실제 두 근의 숫자 라벨 완전성은 별도 후속) |
| 13 | EXEMPT — 삼차식·두 허근 조건이 명시 | EXEMPT — 비실수 근을 실수 좌표 그림에 억지로 나타내지 않음 | `(x−1)(x²−x+3)`, `α+β=1,αβ=3` → `α³+β³=−8`, ① |
| 14 | EXEMPT — 모든 k에서 x축 접촉은 미지 계수 결정 단계 | EXEMPT — 판별식 k항등식만으로 완결 | `D/4=−(2a+4)k+a²−b` → `a=−2,b=4,a+b=2`, ⑤ |
| 15 | EXEMPT — 두 연립식으로 실수 해 존재 조건을 충분히 제시 | **BENEFICIAL_PLAN** — 경계 11/2와 최초 자연수 6을 수직선에 비교 | `x²+y²≥(x+y)²/2=9/2` → `k≥11/2`; `k=6`에서 `(x,y)=(1,2)` 가능, ③; **`q15-solution.plan.json`** |
| 16 | EXEMPT — 부등식의 양쪽 경계를 모두 발문에 제시 | BENEFICIAL_EXISTING — `3≤x<a+1`의 공집합 경계를 시각화 | 해 없음 ↔ `a+1≤3` → 정수 a 최댓값 `2`, ⑤; S `q16-solution.svg` |
| 17 | EXEMPT — a<0, 절댓값 범위가 문자로 완결 | EXEMPT — 음수로 나눌 때 부등호 반전과 양 끝 비교가 핵심 | `4/a=−2` → `a=−2,b=1,ab=−2`, ① |
| 18 | REQUIRED_EXISTING — 내접 직사각형·삼각형의 대응 관계에 원본 그림 필요 | BENEFICIAL_EXISTING — 위쪽 닮음 삼각형과 넓이 포물선을 함께 비교 | `y=4−2x/3`, `S=−2(x−3)²/3+6`, `a=3,b=6,f(3)=2` → `36`, ④; P `q18.png`, S `q18-solution.svg` |
| 19 | EXEMPT — 대수 제약과 목표식 명시 | EXEMPT — 비음수 제곱항 비교가 가장 직접적 | `x=2−y²`; 목표 `y⁴+2y²−1≥−1`, `y=0` 가능 → `−1`, ② |
| 20 | EXEMPT — 다항식·제수·나머지 표현 명시 | EXEMPT — t=x−3의 상수항·일차항 대조 | `9+3a+b=0,6+a=3` → `a=−3,b=0,a−b=−3`, ① |
| 21 | EXEMPT — 허근 조건과 근호식 명시 | EXEMPT — a>4와 이차방정식의 부호 추림이 전부 | `a>4`, `a²−9a−200=0` → `a=(9+√881)/2`만 허용 |
| 22 | REQUIRED_EXISTING — 원문 '아래 그림'의 A,B,C와 대칭축 위치가 필수 | BENEFICIAL_EXISTING — 근 대칭과 y절편 조건을 두 패널에서 비교 | `AB=6,x_A+x_B=2` → `A(−2,0),B(4,0)`; `f(x)=(x+2)(x−4)/2`; P `q22.png`, S `q22-solution.svg` |
| 23 | EXEMPT — 미지 함수값·구간 끝점을 정답으로 선공개하지 않음 | BENEFICIAL_EXISTING / **ILLUSTRATIVE_ONLY** — 현행 v2는 a=1 예시를 표시하므로 실제 도출값 a=2와 구별해야 함 | `f=a(x+1)²−4a`, `min g(p)=−3a=−6` → `a=2`, `f=2(x+1)²−8`; S `q23-solution-v2.svg` |

## 자산·정적 패리티 및 경계

- 현행 링크 P PNG **2/2**, S SVG **8/8** 실재. XML 파싱·`title`/`desc` 및 포함된 패널의 정적 설명을 검사했다. 같은 폴더에 있는 구버전은 현재 링크가 아니므로 현행 자산 숫자에 넣지 않았다.
- q23-S의 `-v2`는 **a=1인 예시**임을 내부 패널에서 명시한다. 실제 답은 **a=2**이므로 예시를 실제 함수 그래프/정답 도식으로 잘못 읽지 않아야 한다. 수학적 반례는 아니지만 최종 관계의 완전한 정적 도판 패리티는 **EVIDENCE_DEBT**; 비연결 `q23-solution.svg`에는 구간 [−2,0]의 균형 설명이 있다.
- q12-S는 켤레근을 설명하는 별도 사례가 중심이다. 실제 근 `2±√3`은 현행 JS 해설에서 검산했으나 SVG의 해당 수치 전수 표시를 주장하지 않는다.
- 신규 q15-S는 공식 `number-line-figure-v1`. 이 capability는 최상위 `sourceQuote` 필드 **비허용**이며 `sourceConditions.mappedTo`는 실제 `numberLine.rows[0].pieces`·`integerPoints`를 가리킨다. 한 도형의 위치로 **자연수 최솟값 6**을 해설에서만 확인한다.
- 정적 XML·패널 메타 검사는 픽셀 `DRAWN_FEATURE_PARITY`가 아니다. 신규 그림 렌더·PNG/SVG 생성, 엔진 개발/수정, 복구, JS 연결, 학생 PC·모바일·A4·인쇄·배포는 **NOT_RUN**. 원본 PDF/스캔의 실물 대조는 **EVIDENCE_DEBT**. 기존 JS·원본 이미지·메타·Windows 큐는 유지한다.
