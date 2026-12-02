# 2019 순천고 고1 1학기 중간 원본 기출 — P/S 독립 감사 (PLAN_ONLY)

- 현행 JS: `archive/exams/original/high/h1/1mid/19_순천고_1학기_중간_고1_기출.js` (`main` 기준 blob `459205af7e23304069204b28e61f068dedccba1a`). 21문항, qid 1–21 연속, `standardCourse` 수학(상) 21/21.
- 문제 P: **REQUIRED_EXISTING 3**(q15·16·18 PNG), **EXEMPT 18**. 해설 S: **BENEFICIAL_EXISTING 13**(q02·03·05·06·07·10·11·12·15·16·18·20·21 SVG), **BENEFICIAL_PLAN 1**(q19-S), **EXEMPT 7**. **총 21 P + 21 S = 42축.**
- `BENEFICIAL_PLAN`은 공식 JSON 제작 계획이지 렌더·자산 생성·학생 연결의 완료가 아니다. `EXEMPT`는 문제·해설 각 축의 독립 판단이며, 기존 SVG가 있다고 다른 축까지 자동 면제하지 않는다.

| qid | 문제 P 판정·독립 사유 | 해설 S 판정·독립 사유 | 현재 발문·해설에서 독립 검산한 관계 |
|---|---|---|---|
| 01 | EXEMPT — 켤레근을 이미 식으로 명시 | EXEMPT — 근과 계수의 관계가 전부 | 근 1±√3i → 합 2, 곱 4; a=−2,b=4, a+b=2(④) |
| 02 | EXEMPT — 구간과 이차식이 정확히 명시 | BENEFICIAL_EXISTING — 꼭짓점·양 끝점의 높이를 비교하는 S q2-solution-v2.svg | −2(x−1)²+5, f(−2)=−13, f(3)=−3 → 최솟값 −13(②) |
| 03 | EXEMPT — 꼭짓점 위치를 묻는 발문 | BENEFICIAL_EXISTING — 계수 결정 후 V(2,9)를 보이는 S q3-solution-v2.svg | −(x−a)²+a²+b → a=2,b=5(②) |
| 04 | EXEMPT — 사차식과 두 근이 문자로 주어짐 | EXEMPT — 인수정리·비에타 계산을 그림으로 중복하지 않음 | (x−1)(x−2)(x²+cx+d)에서 c−3=−3 → 나머지 두 근 합 0(③) |
| 05 | EXEMPT — 두 식만으로 원과 직선이 지정됨 | BENEFICIAL_EXISTING — 원과 직선의 접점 S q5-solution-v2.svg | 2x²+2x−a−1=0, D=8a+12=0 → a=−3/2, T(−1/2,1/2)(①) |
| 06 | EXEMPT — 연립부등식의 두 식을 이미 제시 | BENEFICIAL_EXISTING — 해집합이 겹치는/비는 예 S q6-solution-v2.svg | x≥−1, x<3−a; 공집합 조건 a≥4 → 최소 정수 4(④); 연결 S는 a=2·6 예시이지 경계 a=4의 완전한 도판은 아님 |
| 07 | EXEMPT — 미지 k의 최댓값을 그래프로 먼저 노출하지 않음 | BENEFICIAL_EXISTING — 포물선·직선 교점 수 비교 S q7-solution-v2.svg | x²+2x+k−2=0, D=12−4k≥0 → k≤3(④) |
| 08 | EXEMPT — 두 복소수 표현만 필요 | EXEMPT — 켤레복소수 곱 계산으로 완결 | (4−i)/(3−2i)=(14+5i)/13, |z|²=17/13 → 17+13=30(①) |
| 09 | EXEMPT — 나머지정리의 식이 완전 | EXEMPT — 다항식 나눗셈 직접 계산 | Q=x²−2x−2, f=x³−3x²+7=(x²−1)(x−3)+(x+4) → h(3)=7(⑤) |
| 10 | EXEMPT — 복소 제곱근의 실수 조건을 먼저 결론 내지 않음 | BENEFICIAL_EXISTING / STATIC_PARITY_GAP — S q10-solution-v2.svg는 공통 [1,2]를 보이지만 첫째 조건의 고립값 x=4 표기가 빠짐 | 첫째 x≤2 또는 x=4, 둘째 1≤x<3 → [1,2], √(x−2)²+|x+1|=3(⑤); 비연결 q10-solution.svg는 첫째 조건을 텍스트로 보존 |
| 11 | EXEMPT — 미지 계수를 도표로 미리 고정하지 않음 | BENEFICIAL_EXISTING — 접점 P(2,1) S q11-solution-v2.svg | f−(2x−3)=(x−2)² → a=−2,b=1,a−b=−3(①) |
| 12 | EXEMPT — 모든 a에 대한 공통 접선을 정답 없이 표현 | BENEFICIAL_EXISTING — 서로 다른 a의 접점 비교 S q12-solution-v2.svg | Δ=4a(m−2)+m²+4n≡0 → m=2,n=−1,m+n=1(③) |
| 13 | EXEMPT — 실수 a,b의 대수 조건 자체가 전부 | EXEMPT — 제곱합 0의 항등식을 다시 그릴 이유가 없음 | u=2a,v=2b,w=1; u³+v³+w³−3uvw=0, u=v=w=1 → a+b=1(②) |
| 14 | EXEMPT — 이항 전개식이 전부 주어짐 | EXEMPT — 짝수차 합은 t=±1 대입으로 확인 | 두 식 더해 2Σa₂j=2³⁰−2 → Σa₂j=2²⁹−1(⑤) |
| 15 | REQUIRED_EXISTING — 두 x절편 거리와 위치를 담은 P q15.png | BENEFICIAL_EXISTING — x절편 간 거리 S q15-solution.svg(그림 제목은 예시임) | |α−β|=√(k²−16)=2√5, 양수 k=6(④); S 그림 예시값과 확정값 구별 |
| 16 | REQUIRED_EXISTING — ‘오른쪽 그림’ 직사각형의 점 대응 P q16.png | BENEFICIAL_EXISTING — 대칭축과 수평 윗변 S q16-solution-v2.svg | 양 끝 x=t,6−t, P=−2(t−2)²+20 최대; t=2, 밑변 2·높이 8 → 넓이 16(③) |
| 17 | EXEMPT — 두 다항식의 나머지 조건이 모두 명시 | EXEMPT — 나머지 R의 계수 연립이 직접적인 풀이 | R=x+3+c(x²−x+1), R(−1)=1 → c=−1/3, R(2)=4(①) |
| 18 | REQUIRED_EXISTING — 포물선 조형물·조명·지면 배치를 담은 P q18.png | BENEFICIAL_EXISTING — 접점과 경계 광선 S q18-solution-v2.svg | y=−x²+7x, L(0,16), 접선 기울기 −1, T(4,12), C(16,0) → AC=16 m(③) |
| 19 | EXEMPT — 제4사분면 조건과 두 일차식만 제공 | **BENEFICIAL_PLAN** — x>0·y<0을 a의 구간으로 바꾸어 교집합 S `q19-solution.plan.json` | x=1−a, y=−a−2; a<1 및 a>−2 → **−2<a<1** |
| 20 | EXEMPT — 미정 이차식과 교점 조건을 기재 | BENEFICIAL_EXISTING — 두 교점·끝값 비교 S q20-solution-v2.svg | f=ax²−4ax+8a+4, f(4)=8a+4=−4 → a=−1, f=−x²+4x−4 |
| 21 | EXEMPT — 그래프는 학생이 직접 그릴 조건, 답 좌표 선공개 금지 | BENEFICIAL_EXISTING — 두 직선과 밑변·높이 S q21-solution-v2.svg | f=x+1, P=(t,t+1), −1≤t≤0; S=2(t+1)≤2, t=0에서 실현 |

## 정적 자산 점검과 잔여 한계

- 현행 링크 문제 PNG **3/3**, 해설 SVG **13/13**이 `main`에 존재. PNG 헤더/규격과 연결 SVG XML·`role=img`·title/desc·패널 태그를 정적 확인. 같은 폴더의 비연결 `qNN-solution.svg`와 `-v2.svg`는 구별했다.
- **q10-S STATIC_PARITY_GAP / OPEN**: 첫째 식은 `x≤2 ∪ {4}`이나 연결된 v2의 제목과 첫째 해집합은 `x≤2`만 기재. 최종 교집합 `[1,2]`은 맞아도 원 조건의 한 점이 빠짐. 기존 SVG·JS 변경 금지이므로 해결했다고 보고하지 않음.
- **q06-S LIMITED_EXAMPLE / OPEN**: 연결 v2는 a=2와 a=6 예시로 경계를 비교하나, 정확히 a=4에서 해가 없어지는 접합 순간은 직접 표시하지 않음. 결과 판정은 JS 대수에서 확인했으며 추가 도판·교체는 이번 범위 아님.
- 새 q19-S는 공식 `number-line-figure-v1`, 최상위 `sourceQuote` **비허용**이므로 미사용; `sourceConditions.mappedTo`는 실제 해집합 행·조각으로 연결. P축에는 정답 또는 풀이 점 추가 없음.
- 원시 PDF·스캔 지면과의 직접 비교는 `EVIDENCE_DEBT`. SVG/PNG 렌더·복구·추가 생성·엔진 수정·JS 연결·시각/픽셀 `DRAWN_FEATURE_PARITY`·학생 화면·390px·A4·인쇄·배포는 **NOT_RUN**. 기존 SVG의 실제 픽셀 패리티를 PASS로 확대하지 않는다.
