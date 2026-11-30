# 2022 순천여고 고1 1학기 중간 기출 — P/S 독립 SVG 감사

- 기준: 원격 main 6e071ed3fc3beeaafe751675ca807ca715a5bae3. 현행 JS 23문항, 문항별 standardCourse 모두 수학(상), 46축 전수 판정.
- 범위: PLAN_ONLY. JS·PNG·SVG·레거시 _plans·4-slot 메타·엔진은 변경하지 않는다. 렌더·신규 PNG·PC·390px·A4·인쇄·학생 화면은 모두 NOT_RUN.
- P: REQUIRED(기존 연결 그림) 5, EXEMPT 18. S: BENEFICIAL(기존 SVG) 9, BENEFICIAL(신규 공식 plan) 1, EXEMPT 13. 미판정 0, BLOCKED 0.
- 현재 연결된 문제 그림 5/5 존재: q16·19·20·21 PNG 4장, q18-readable-v3.svg 1장. 연결된 해설 SVG 9/9 존재. SVG 10/10은 XML 구문·title·desc 정적 확인. 기존 PNG 네 장은 실제 이미지에서 원·직사각형, 포물선·직선·세로 수선, 표의 행 4개, 이차함수의 두 영점 −3·1을 직접 대조하였다.
- 현행 JS 문제 그림 5개의 imageAlt와 imageCaption은 비어 있다. 이번 원본 JS 불변 범위에서는 보존하고 후속 접근성 개선 항목으로 기록한다. 기존 이미지가 보인다는 사실과 학생 화면의 가독성 검증 완료는 다르다.
- 기존 archive/exams/original/high/h1/1mid/22_순천여고_1학기_중간_고1_기출_plans/q18-readable-v3.visual.json은 레거시 시각 메타이며 공식 production/plans/<stem>/qNN-*.plan.json이 아니다. 공식 폴더에는 착수 당시 실행형 계획과 VISUAL_AUDIT가 없었다.

| qid | 문제 P — 개별 판단 | 해설 S — 개별 판단 및 독립 수학 검산 |
|---|---|---|
| 01 | EXEMPT — 두 다항식과 항등식으로 값이 고정됨. | EXEMPT — X=A+3B=−3x²+3y², a+b+c=0; 대수 전개 완결. |
| 02 | EXEMPT — 인수정리의 값 대입만 필요. | EXEMPT — P(−1)=−a−2=0, a=−2. |
| 03 | EXEMPT — 항등식 계수비교만 필요. | EXEMPT — a=2, b=3, ab=6. |
| 04 | EXEMPT — 복소수의 실·허수부 비교. | EXEMPT — 2x/(1−i)=x+xi, x=1, y=−2, 합 −1. |
| 05 | EXEMPT — 근과 계수의 관계 문제. | EXEMPT — α+β=−2, αβ=−1, (α³+β³)/(αβ)=14. |
| 06 | EXEMPT — 네 일차식의 곱을 대수적으로 묶음. | EXEMPT — (x²+5x+5)²−1+k에서 k=1; 추가 그림 중복. |
| 07 | EXEMPT — 복소수 명제의 참·거짓 구별. | EXEMPT — ㄱ·ㄷ은 켤레의 합·곱으로 참, ㄴ은 z=i 반례로 거짓. |
| 08 | EXEMPT — 포물선과 직선의 방정식이 모두 주어짐. | BENEFICIAL(기존 SVG) — 접점 조건 (k+2)²=8, k=−2±2√2, 합 −4. |
| 09 | EXEMPT — 두 부등식과 정수 a의 최솟값을 식으로 제시. | BENEFICIAL(기존 SVG) — 정수해 −1,…,m, 합 −1+m(m+1)/2=5, m=3, a=6 또는 7, 최솟값 6. |
| **10** | **EXEMPT** — 삼각형의 세 변과 하나의 다항식 관계가 전부 문자로 주어짐. 풀이가 정하는 직각을 문제 그림에 선공개하지 않음. | **BENEFICIAL(신규 q10-solution.plan.json)** — 식=(a+2b)(a²+b²−c²), a+2b>0이므로 a²+b²=c². 피타고라스 정리의 역으로 c가 빗변, C가 직각인 비례 예시 도식. |
| 11 | EXEMPT — 함수식과 닫힌 구간 −2≤x≤1이 직접 주어짐. | BENEFICIAL(기존 SVG) — 꼭짓점 x=−1, 끝점 최솟값 k−3=−1, k=2, 최댓값 3. |
| 12 | EXEMPT — 실계수 삼차방정식의 복소근 조건. | EXEMPT — (x²−2x+5)(x−2)=x³−4x²+9x−10, a+b=5. |
| 13 | EXEMPT — i의 거듭제곱 주기 산술. | EXEMPT — 4항 합 0, 51=48+3, 남은 합 −1+i. |
| 14 | EXEMPT — 삼차방정식과 켤레허근. | EXEMPT — (x+2)(x²−2x+2), ω=1±i, |ω−3|²=5. |
| 15 | EXEMPT — 이차방정식 근과 제곱근의 대수. | EXEMPT — 두 근 모두 음수, √α√β=−2, α+β−2√α√β=−5. |
| 16 | REQUIRED(기존 PNG) — 원에 내접한 직사각형의 대각선·중심·모서리 배치는 그림이 명시하는 원시 조건. | BENEFICIAL(기존 SVG) — 대각선 4√5, a+b=12, a²+b²=80, ab=32, 두 변 4·8. |
| 17 | EXEMPT — f(x+1)f(x+2)의 인수정리. | EXEMPT — f(−1)=−4, f(0)=−1−2a=0, a=−1/2, f(1)=6. |
| 18 | REQUIRED(기존 문제 SVG) — A·B·C·P·Q·R, ∠A=90°, ∠B=60°, AB=5, 수선과 평행선을 그림으로 확인해야 함. | BENEFICIAL(기존 SVG) — A(0,0),B(5,0),C(0,5√3), P(p,0), R(0,√3p), Q((p+15)/4,√3(5−p)/4); 면적=5√3/8·(p+3)(5−p), 최대 10√3. |
| 19 | REQUIRED(기존 PNG) — 두 곡선 교점 A(1사분면)·B(2사분면), x축 수선 C·D, 원점 O를 그림으로 지정함. | BENEFICIAL(기존 SVG) — S1=u³, S2=v³, u:v=2:1, uv=2, (u,v)=(2,1), 기울기 계수 a=2. |
| 20 | REQUIRED(기존 PNG) — 가격 100·120·140·160과 판매량 2000·1900·1800·1700의 표가 문제 조건. | BENEFICIAL(기존 SVG) — 이익 20t(2000−100t)=−2000(t−10)²+200000, 최대 200000원. |
| 21 | REQUIRED(기존 PNG) — 그림에서만 확인되는 근 −3, 1을 읽어야 함. | BENEFICIAL(기존 SVG) — f(x)=a(x+3)(x−1), 축 −1, f(−1)=−4a=−2, a=1/2, f(3)=6. |
| 22 | EXEMPT — 곡선·직선의 식과 교점 곱 15가 직접 주어짐. | BENEFICIAL(기존 SVG) — a²+2a=15, a=−5 또는 3; 판별식 −8a>0이므로 a=−5, b=2a=−10. |
| 23 | EXEMPT — 두 다항식의 나눗셈식·나머지 조건. | EXEMPT — 나머지 차수 조건에서 deg g=1, 선도계수 2, g=2x−1, f=4x³−2x²+x, f(−1)=−7. |

## 신규 q10 해설 제작 plan과 수학·도판 패리티

- 신규 공식 JSON: production/plans/22_순천여고_1학기_중간_고1_기출/q10-solution.plan.json. capability construction-spike-v1, 실제 AUTHOR_GUIDE의 PLANE_FIGURE_v1, 좌표축 없이 SOURCE_POINT C(0,0), A(4,0), B(0,3)를 **예시 비례 배치**로 놓는다.
- 현행 JS solution의 연속 정확 인용 37자: **피타고라스 정리의 역에 따라 빗변의 길이가 $c$인 직각삼각형이다.** JSON의 sourceQuote 필드 지원 대상이며, 예시 숫자는 주어진 길이가 아니라는 표시를 caption·accessibilityDescription·sourceConditions에 기록한다.
- 독립 정적 패리티: CA=4, CB=3, AB=5의 예시 비를 사용하되 원문 a,b,c의 실제 길이라고 하지 않는다. CA·CB의 방향벡터 내적 0, ∠ACB=90°. 실제 표시 선분 sBC(a), sCA(b), sAB(c), rightAngles rC, labels 3개 존재; c는 직각의 맞은편 선분. 원문 인수분해 항등식도 기호 전개로 검산.
- c1~c3 sourceConditions의 mappedTo는 실제 그려지는 선분·문자 라벨·직각 표시 필드다. 문제축에는 정답 도형을 공개하지 않고 해설축만 제작한다.
- 공식 shallow/full lint와 정적 DRAWN_FEATURE_PARITY, 최종 main 반영 증거는 운영 감사에 별도 기록한다. 출판 SVG·픽셀·학생 화면 검증은 NOT_RUN이며 lint 통과로 대체하지 않는다.
