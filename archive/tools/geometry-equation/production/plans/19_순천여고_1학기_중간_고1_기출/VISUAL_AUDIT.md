# 2019 순천여고 고1 1학기 중간 원본 기출 — P/S 독립 감사 (PLAN_ONLY)

- 현행 JS: `archive/exams/original/high/h1/1mid/19_순천여고_1학기_중간_고1_기출.js` (`main` blob `cc0d3263111e3b0bfc1ecbdba2b5b11281ff7b1e`). 23문항, qid 1–23 연속.
- **교육과정 혼재 유지:** q05·q13·q20은 각각 JS의 `standardCourse: 수학(하)`(경우의 수·경우의 수·순열), 나머지 **20문항은 수학(상)**. 표제/파일명만으로 일괄 통일하거나 메타를 수정하지 않았다.
- 문제 P: **REQUIRED_EXISTING 2**(q17·21 PNG), EXEMPT 21. 해설 S: **BENEFICIAL_EXISTING 4**(q10·13·20·22 SVG), **BENEFICIAL_PLAN 1**(q12-S), EXEMPT 18. **총 23 P + 23 S = 46축.**

| qid | 문제 P 판정·독립 사유 | 해설 S 판정·독립 사유 | 수학 검산 및 교육과정 |
|---|---|---|---|
| 01 | EXEMPT — 다항식과 선택지의 차수 비교 | EXEMPT — y의 내림차순은 식만으로 확인 | y 기준 2·1·0차 순서; ⑤의 항 배열이 잘못됨 · 상 |
| 02 | EXEMPT — 다항식과 나눗셈 명시 | EXEMPT — 나머지정리 계산 | P(1)=1+3−4−3=−3(①) · 상 |
| 03 | EXEMPT — 세제곱 인수분해 식 완결 | EXEMPT — a,b 계수 비교 | x³−4³=(x−4)(x²+4x+16), a+b=20(⑤) · 상 |
| 04 | EXEMPT — 복소수 두 식 완전 | EXEMPT — 실·허수 부분 제곱 계산 | a=√3,b=1 → a²−b²=2(③) · 상 |
| 05 | EXEMPT — STORY의 서로 다른 다섯 글자 명시 | EXEMPT — 5·4·3 곱의 법칙으로 완결 | 순열 5P3=60(②); **수학(하)** 원문 메타 유지 |
| 06 | EXEMPT — A,B 식으로 X가 지정됨 | EXEMPT — 분배법칙·동류항 계산 | X=2A+B=13x²−16x(②) · 상 |
| 07 | EXEMPT — 허수 단위의 거듭제곱 식 | EXEMPT — 주기 4의 합 계산 | i+i²+i³+i⁴=0, 20항=5주기→0(③) · 상 |
| 08 | EXEMPT — 이차방정식과 역수식 명시 | EXEMPT — 근과 계수의 관계 | α+β=4,αβ=2 → 1/α+1/β=2(④) · 상 |
| 09 | EXEMPT — 전개해야 할 네 인수 제시 | EXEMPT — 세제곱 차 인수분해가 핵심 | (a²−b²)(a⁴+a²b²+b⁴)=a⁶−b⁶(③) · 상 |
| 10 | EXEMPT — 공통점을 정답 좌표로 선공개하면 안 됨 | BENEFICIAL_EXISTING — 기울기가 다른 세 직선의 공통점 S q10-solution.svg | y=k(x−1)+3x+4 → P(1,7),a+b=8(⑤) · 상; 현행 S는 `role=img`이나 XML title/desc 부재 |
| 11 | EXEMPT — 참·거짓인 복소수 계산의 다섯 문항 | EXEMPT — 각 근호의 i 부호 검사 | ①−1≠5,②−2i≠2i,③−√3i,④−√6,⑤2+√6i → ③·④ · 상 |
| 12 | EXEMPT — 매개변수 k의 범위를 먼저 보여 주면 답 추론을 돕는 그림이 됨 | **BENEFICIAL_PLAN** — 실근 조건과 자연수 정수점 여섯 개 S `q12-solution.plan.json` | D=24−4k≥0 → k≤6, k∈ℕ이면 1..6의 **6개**(③) · 상 |
| 13 | EXEMPT — 주사위 순서쌍과 판별식 조건만 제시 | BENEFICIAL_EXISTING — 6×6 순서쌍 표 S q13-solution.svg (`DICE_TABLE`) | D=(a−b)²−8<0 → |a−b|≤2, 6+10+8=24(④); **수학(하)** 유지 |
| 14 | EXEMPT — 인수분해식만 존재 | EXEMPT — 세제곱 차 공식 직접 계산 | (t−2)(t²+2t+4)=t³−8=1 → t³=9(④) · 상 |
| 15 | EXEMPT — 양의 정수 계산식 자체가 완전 | EXEMPT — 합의 세제곱 인수분해만 필요 | (2019³+3³)/(2019²−3·2019+9)=2019+3=2022(②) · 상 |
| 16 | EXEMPT — 켤레와 0이 아닌 조건이 결정적 | EXEMPT — 허수부분 0 및 배제해 계산 | (k+2)(k−1)=0, k=1은 z=0 → k=−2(①) · 상 |
| 17 | REQUIRED_EXISTING — 두 조건의 원문 배열 P q17.png 유지 | EXEMPT — 중근의 식과 h(1)·h(4)로 계산 충분 | h=3(x−2)²; h(1)=3, h(4)=12(②) · 상 |
| 18 | EXEMPT — 두 일차·이차 다항식의 항등식 | EXEMPT — 공유인수 비교로 완결 | f=(x+2)(x−2), g=(x+1)(x−2), g(0)=−2(①) · 상 |
| 19 | EXEMPT — 두 비실근과 함수값 조건 | EXEMPT — 이차식 계수 결정이 핵심 | α+β=3,αβ=5, f=5−(x²−3x+5)=−x²+3x → f(7)=−28(①) · 상 |
| 20 | EXEMPT — 8개 의자·4명·비인접 조건 명시 | BENEFICIAL_EXISTING / A11Y_LABEL_DEBT — 추가 빈자리의 다섯 위치를 5갈래 TREE로 표시한 S q20-solution-v2.svg | 4!·C(5,4)=24·5=120(⑤); **수학(하)** 유지. 단 SVG title은 ‘확률 나무그림’으로 문항 의미와 다름 |
| 21 | REQUIRED_EXISTING — 조건 (가)~(다) 원문 판형 P q21.png 유지 | EXEMPT — 나머지정리·일차 나머지로 직접 계산 | Q=R=2x, P(2)=4·4+4=20 · 상 |
| 22 | EXEMPT — i의 누적합은 학생이 직접 주기를 판단 | BENEFICIAL_EXISTING / A11Y_METADATA_DEBT — f(k) 네 주기 표 S q22-solution.svg | (1−i)/(1+i)=−i, H10=−1−i, H19+H20+H21=−1−i · 상; S XML title/desc 부재 |
| 23 | EXEMPT — 고쳐야 할 계수 정보를 지문으로 완전 제공 | EXEMPT — 근과 계수로 두 계수 교차 복원 | 송이의 합4→b=−4a, 한결이의 곱−3→c=−3a, x²−4x−3=0 → 2±√7 · 상 |

## 기존 자산·정적 패리티

- 현행 문제 PNG **2/2** 및 해설 SVG **4/4** Git 존재와 PNG 헤더를 확인. 연결 SVG 4개 XML 파싱 및 root `role=img` 확인. q13은 `DICE_TABLE`, q20은 `TREE`이고 5갈래 노드의 라벨은 `왼끝·틈1·틈2·틈3·오른끝`으로 현행 풀이의 추가 빈자리 다섯 곳과 일치한다. q20의 그림 내용은 ‘확률’이 아니라 **의자 배치 경우의 수**다.
- **q10·q22-S A11Y_METADATA_DEBT / OPEN**: SVG의 `title`/`desc` 없음(기존 연결 자산 보존). **q20-S A11Y_LABEL_DEBT / OPEN**: 실제 다섯 갈래는 맞으나 title `확률 나무그림`, desc `사건이 일어나는 경우`는 좌석 문제를 정확히 설명하지 못함. PLAN_ONLY에서 직접 SVG 재작성/교체 없음.
- q12-S는 공식 `number-line-figure-v1`로 자연수 1..6을 확정된 **해설**에만 표시한다. 최상위 `sourceQuote`는 capability에서 금지되므로 생략하고 `sourceConditions.mappedTo`는 `numberLine.rows[0].pieces[0]`·`integerPoints`의 실제 표시 필드에 결속한다.
- 원시 PDF·스캔 지면 직접 비교는 `EVIDENCE_DEBT`. 정적 XML 구조·PNG 헤더 점검은 실제 렌더/픽셀 동등성 증거가 아니며 SVG·PNG 생성, 엔진 수정, JS 연결, 학생 화면·모바일·A4·인쇄·배포·시각 `DRAWN_FEATURE_PARITY`는 **NOT_RUN**.
