# 중3 1학기 기말 유사시험지 시각·수학·production plan 전수 감사 — 26_삼산중 / 26_왕운중

- 기준일(한국 시각): **2026-11-29**.
- 저장소: `icefoxtail/AP------`; 시작 시 fetch한 원격 `origin/main`: **`f401c0478d031d765cfc8a39b5d2021dc4595219`**. 기준 직전 PR #3515 병합 SHA `8f34b0c198b56743d678232cd36c77c4df6b99d1`과 구별한다.
- 작업 브랜치: `work/m3-sim-26samsan-26wangun-20261129`, 별도 worktree. 기존 main 체크아웃 변경 없음.
- 확정 대상: `archive/exams/similar/middle/m3/1final/26_삼산중_1학기_기말_중3_유사.js` **24문항**, `archive/exams/similar/middle/m3/1final/26_왕운중_1학기_기말_중3_유사.js` **23문항**. 각각 원격 JS `window.questionBank`를 직접 실행·산출. 총 **47문항·94축**.

## 1. 원격 main·열린 PR 전수 경로·대상 선정 증거

- GitHub의 열린 PR 전수 검색과 각 PR `list_pr_changed_filenames` 전 페이지 수집을 실제 수행했다. 열린 PR **87건**, 전체 파일 경로 **3,573건**(중복 제거 경로 **3,432건**), 조회 실패·누락 **0건**. PR 제목 검색으로 충돌을 대신하지 않았다. 실제 조회한 전체 PR 번호:
  `3457, 3455, 3454, 3453, 3452, 3369, 3368, 3366, 3362, 3359, 3356, 3355, 3348, 3343, 3342, 3341, 3329, 3204, 3200, 3143, 3053, 2961, 2947, 2636, 2404, 2384, 2295, 2283, 2224, 2164, 2018, 1985, 1959, 1933, 1924, 1907, 1905, 1903, 1902, 1900, 1898, 1897, 1896, 1894, 1893, 1892, 1887, 1886, 1882, 1873, 1871, 1865, 1864, 1862, 1817, 1785, 1776, 1763, 1751, 1593, 1571, 1507, 1480, 1455, 1442, 1419, 1405, 1393, 1392, 1385, 1381, 1377, 1361, 1356, 1346, 1243, 1225, 1223, 1135, 1123, 981, 980, 956, 950, 893, 711, 541`.
- 원격 Git tree에서 두 원본 JS 존재 확인; 두 stem의 `archive/tools/geometry-equation/production/plans/<stem>/` 기존 실행형 파일 **각각 0건**. 과거 완료 PR #3514/#3515, #3505/#3506, #3502 및 지정된 이전 PR 대상과 정확한 파일 경로가 다르다.
- 실제 PR 변경 경로에 대해 (i) 원본 JS, (ii) `archive/assets/images/<stem>/`의 SVG·이미지, (iii) `archive/exams/similar/middle/m3/1final/<stem>_plans/` 레거시, (iv) `archive/tools/geometry-equation/production/plans/<stem>/` 공식, (v) 본 감사 문서의 일치/하위경로 충돌을 검사하여 **두 대상 각각 0건**, 따라서 재선정 없이 원배정 2건을 확정했다. 원본 SVG **각각 6개**가 원격 Git tree 및 별도 worktree에 존재했다.
- 적용 규칙: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `visual-svg.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, `outcome-method-review.md`, production `AUTHOR_GUIDE.md`. 원본·레거시 수정 금지라는 이번 요청이 일반 보수 제안보다 우선했다.

## 2. 전체 94축 판정 합계

| 상태 | 삼산중 P/S 합계 | 왕운중 P/S 합계 | 총계 |
|---|---:|---:|---:|
| REQUIRED | 6 | 6 | **12** |
| BENEFICIAL | 6 | 7 | **13** |
| EXEMPT | 36 | 33 | **69** |
| BLOCKED | 0 | 0 | **0** |
| 전체 | 48 | 46 | **94** |

**원본 BLOCKED 0축**은 원본에 의도적으로 누락된 정답이나 복수해를 발견하지 못했다는 수학적 판정이다. 실제 렌더가 미검증이므로 시험지 전체 완료 판정과 구별한다. 원본 학생용 SVG 12개 `title`, `desc`, 점/축 라벨을 검사했고 주어진 값 외의 미지 정답·답 숫자를 선노출하는 항목은 발견하지 못했다. 아래 검산은 각 문제의 정답 표기를 독립적으로 확인한 47건이며, P와 S를 별도 사유로 독립 판정했다.

## 3. 47문항·94축 전수 판정 및 문항별 독립 수학 검산

### 26_삼산중 — 24문항 / 48축

| 문항 | 문제축 P: 판정 및 축별 교육적·수학적 근거 | 해설축 S: 판정 및 별도 근거 | 독립 수학 재풀이 / 정답 검산 |
|---|---|---|---|
| 01 | **EXEMPT** — 다섯 선택지는 모두 등호·차수만 구분하면 되므로 좌표·도형 정보가 주어지지 않는다. | **EXEMPT** — ②를 x²−2x−8=0으로 전개하고 ⑤의 두 x²를 지우는 문자식 비교가 결정적이다. | ②. x(x−2)=8만 이차방정식이고 ⑤는 x² 소거로 0=5. |
| 02 | **EXEMPT** — 각 보기의 근의 개수는 주어진 인수식과 판별식으로 완결되어 그래프 판독을 요구하지 않는다. | **EXEMPT** — ⑤의 판별식이 0이고 ①·②·③·④는 두 실근임을 인수분해로 대조한다. | ⑤ (3x−1)²=0의 근 1/3이 중복된다. |
| 03 | **EXEMPT** — 다섯 식의 최고차수가 모두 본문 문자열에 주어져 함수 그래프를 추가할 실익이 없다. | **EXEMPT** — y가 x의 단일값인지와 x²항 계수가 0이 아닌지의 식 검사로 ①을 정한다. | ① y=x²−4x만 x의 이차함수. |
| 04 | **EXEMPT** — 표준형에 꼭짓점 좌표가 직접 나타나므로 완성된 포물선 정보는 정답 식별을 늘리지 않는다. | **EXEMPT** — (x−p)²+q의 p=2,q=−5 치환이 해설 근거이고 추가 표시점이 없다. | y=(x−2)²−5의 꼭짓점 (2,−5), ③. |
| 05 | **EXEMPT** — 주어진 두 근과 최고차항 4만으로 계수 비교가 되며 좌표 관계는 없다. | **EXEMPT** — 근을 대입해 얻은 a=−11,b=6은 계수 전개로 재검산한다. | 4(x−3/4)(x−2)=4x²−11x+6, a−b=−17. |
| 06 | **EXEMPT** — 두 독립 이차방정식의 양수 해를 수치식으로 합하는 문항이라 길이 도해에 해당하지 않는다. | **EXEMPT** — 제곱근 부호 선택과 양수 조건은 정확한 근호 대수로 점검한다. | a=√7/3, b=(1+2√7)/3, 합=(1+3√7)/3. |
| 07 | **EXEMPT** — 근의 공식에서 판별식 89가 직접 드러나 그래프 위치 정보가 필요 없다. | **EXEMPT** — 5x²+3x+k의 근 공식 분모 10과 판별식을 비교해 k를 검증한다. | 9−20k=89 ⇒ k=−4. |
| 08 | **EXEMPT** — 비교 대상의 계수가 명시되어 폭 관계를 절댓값 크기 3>1로 판정할 수 있다. | **EXEMPT** — 꼭짓점(0,0)·y축 대칭과 x=1에서 3>1을 이용해 잘못된 진술을 가린다. | a=3>1이므로 y=3x²는 y=x²보다 폭이 좁고 위로 열린다; 오답 ②. |
| 09 | **EXEMPT** — x축 대칭과 주어진 점(2,−1)을 식에 바로 대입하므로 도형이 신규 조건이 아니다. | **EXEMPT** — 대칭 후 함수 −ax²에 x=2를 넣어 −4a=−1로 독립 재계산한다. | −4a=−1 ⇒ a=1/4. |
| 10 | **EXEMPT** — 본문 <보기>의 계수 표본을 부호·절댓값으로 세는 문제라 실제 곡선 6개를 그릴 필요가 없다. | **EXEMPT** — 위로 볼록 4개와 비교폭 3개를 각 계수의 부호와 크기로 따로 센다. | 음수 이차항 계수 4개, 절댓값 3 초과 3개, m+n=7. |
| 11 | **EXEMPT** — 평행이동 3,−2와 통과점 (4,3)이 숫자로 완전히 주어져 미지 그래프가 필요 없다. | **EXEMPT** — 평행이동 식에 점을 대입한 3=a−2만 풀면 계수 5가 확정된다. | y=a(x−3)²−2, (4,3) 대입 a=5. |
| 12 | **EXEMPT** — 두 표준형의 꼭짓점을 문장 그대로 추출할 수 있어 그림에서 이동량을 다시 읽지 않는다. | **EXEMPT** — x방향 −3, y방향 −4 벡터를 성분별로 빼는 대수 확인이 충분하다. | 꼭짓점 (1,3)→(−2,−1), p=−3,q=−4,p+q=−7. |
| 13 | **EXEMPT** — 완전제곱 전개가 꼭짓점의 y좌표를 직접 결정하므로 별도 좌표축의 값 추가가 없다. | **EXEMPT** — 3x²−12x+k=3(x−2)²+(k−12)의 상수항을 0에 맞춘다. | 3(x−2)²+k−12의 꼭짓점 y=0 ⇒ k=12. |
| 14 | **EXEMPT** — 두 점의 위치가 변수 a,b를 포함해도 기울기 식 하나로 관계가 확정된다. | **EXEMPT** — 분모 b−2≠0은 기울기 1 조건에 내포되고, 3−a=b−2로 계산한다. | 꼭짓점 (2,a),(b,3)의 이은 직선 기울기1 ⇒ (3−a)/(b−2)=1, a+b=5. |
| 15 | **REQUIRED** — 그림 속 A,C와 꼭짓점 B 및 채워진 삼각형이 넓이의 밑변·높이를 정의해 학생용 실제 그림이 필요하다. | **BENEFICIAL** — 해설에서 B(1,−9), AC=6, 높이9를 표시하면 넓이 27을 검산할 수 있다. | 근 −2,4, y절편 −8 → y=x²−2x−8, 꼭짓점 B(1,−9), 삼각형 넓이27. |
| 16 | **EXEMPT** — 함수식을 제곱 완성하는 문항이며 시각적 좌표 조건을 묻지 않는다. | **EXEMPT** — a=−3,p=2,q=7의 대입 합 6을 전개식으로 독립 확인한다. | −3x²+12x−5=−3(x−2)²+7, a+p+q=6. |
| 17 | **REQUIRED** — 원본 3×3 분할 정사각형이 두 직사각형 6x와 작은 6² 조각의 배치를 규정한다. | **BENEFICIAL** — 작은 정사각형 넓이36과 완전제곱 121을 분리 표시해 ㉠~㉣의 도형 유도를 밝힌다. | x²+12x+36=(x+6)²=121, x=5. |
| 18 | **EXEMPT** — 세 정사각형의 변 차이 2와 5가 식으로 모두 주어져 실제 배치가 방정식에 영향을 주지 않는다. | **EXEMPT** — 면적식 3x²+14x−145=0을 인수분해하고 양수 길이 x=5를 택한다. | x²+(x+2)²+(x+5)²=174 ⇒ (x−5)(3x+29)=0, x=5. |
| 19 | **REQUIRED** — 두 부호가 다른 포물선·점 A,B,C,D,O·수직 구간과 삼각형이 계수 부호 및 비를 전달한다. | **BENEFICIAL** — ABO 삼각형과 B,D,C 수직 선분 위 a=3,b=−4를 표시해 넓이·비 계산을 분리 검증한다. | AB=2, 삼각형 넓이3 ⇒ a=3; BD:CD=3:4 ⇒ b=−4; a+b=−1. |
| 20 | **REQUIRED** — 오른쪽 원본 그래프의 하향 곡률, x절편 −2와 점선 대칭축이 선택지 진위의 필수 정보다. | **BENEFICIAL** — 해설에 다른 근4와 a+b+c=−9a>0 등의 부호 관계를 표시할 수 있다. | 근 −2,4 및 축 x=1, a<0 ⇒ b=−2a>0,c=−8a>0; 참은 ③. |
| 21 | **EXEMPT** — 두 서술형 방정식의 모든 수치가 본문에 있고 별도 기하 모델의 조건이 없다. | **EXEMPT** — 해 x=−5/2,4/3 및 x=1±√5/2를 각 인수·제곱근 계산으로 대조한다. | 6x²+7x−20=(2x+5)(3x−4), (x−1)²=5/4. |
| 22 | **REQUIRED** — 네 3×3 모서리 절단과 접는 선이 밑면 (x−6)×(x−2) 및 높이3을 규정한다. | **BENEFICIAL** — 해설에서 절단 후 밑면과 부피 관계를 보이며 x=16, 원래 세로20을 산출한다. | 3(x−6)(x−2)=420 ⇒ (x−16)(x+8)=0 ⇒ 세로 20. |
| 23 | **REQUIRED** — 이차함수 식이 원문에 없고 오직 그래프 눈금 −2,2,8이 함수식 결정 조건이다. | **BENEFICIAL** — 두 x절편과 y절편을 토대로 y=a(x+2)(x−2) 및 a=−2를 시각적으로 대응한다. | 근 −2,2 및 y절편8에서 a=−2, y=−2x²+8. |
| 24 | **EXEMPT** — 꼭짓점(3,−4)과 사분면 조건은 함수식 및 y절편 부호로 계산된다. | **EXEMPT** — x<0에서 y=a(x−3)²−4≥0을 요구해 a≥4/9, b,c 계수를 전개 검산한다. | b=−6a,c=9a−4, 제III사분면 회피는 a≥4/9. |

### 26_왕운중 — 23문항 / 46축

| 문항 | 문제축 P: 판정 및 축별 교육적·수학적 근거 | 해설축 S: 판정 및 별도 근거 | 독립 수학 재풀이 / 정답 검산 |
|---|---|---|---|
| 01 | **EXEMPT** — 보기의 등호와 x²항 유무가 텍스트에 있어 그래프는 판별 조건을 늘리지 않는다. | **EXEMPT** — ㄱ·ㄴ의 식을 정리해 이차항이 남는지만 확인하고 나머지 보기의 소거를 구분한다. | 보기 ㄱ·ㄴ만 x에 대한 이차방정식이며 정답 ①. |
| 02 | **EXEMPT** — 계수 1,−7,12가 본문에 명시된 순수 인수분해 문제다. | **EXEMPT** — 곱12·합7의 두 수 3,4를 인수로 검산한다. | x²−7x+12=(x−3)(x−4), 두 해 3,4. |
| 03 | **EXEMPT** — 한 근과 계수가 모두 문자식에 주어져 좌표 교점 그림이 조건이 아니다. | **EXEMPT** — −2를 대입한 뒤 나머지 인수 3x+1=0에서 다른 해를 산출한다. | x=−2 대입 k=2, (3x+1)(x+2)=0 ⇒ 다른 근 −1/3. |
| 04 | **EXEMPT** — 중근 판별식과 m>0을 식에서 직접 처리할 수 있다. | **EXEMPT** — m²=25의 두 부호 가운데 양수 5만 조건에 부합한다. | 판별식 (2m)²−100=0 ⇒ 양수 m=5. |
| 05 | **EXEMPT** — 주어진 근 공식의 분자 √73과 판별식의 관계가 직접 대수 정보다. | **EXEMPT** — 3x²+5x+k에서 Δ=25−12k를 73과 같게 두어 계산한다. | 판별식 25−12k=73 ⇒ k=−4. |
| 06 | **EXEMPT** — 세 학생이 쓴 대수 풀이 단계의 오류 식별이며 원본에 그려야 할 기하 도형이 없다. | **EXEMPT** — 지수의 판별식 수치 오산과 서연의 인수 나눗셈에서 잃은 해를 별도로 검산한다. | 올바른 풀이 학생은 민준만, ②. |
| 07 | **EXEMPT** — 꼭짓점 이동을 포함한 식이라도 해 간격을 제곱근 식으로 바로 읽을 수 있다. | **EXEMPT** — x=−2±√(a/5)에서 두 근의 거리 조건을 부과한다. | 근 차=2 ⇒ 2√(a/5)=2, a=5. |
| 08 | **EXEMPT** — 두 후보 해와 부등식 경계는 숫자 대입으로만 판정 가능하다. | **EXEMPT** — −2의 2(x+2)<k+1은 k>−1, 5의 배제는 k≤13으로 비교한다. | 이차방정식 근 −2,5; 선형부등식 −2만 통과 ⇒ −1<k≤13. |
| 09 | **EXEMPT** — 근 사이 정수 개수를 정확한 근호 범위로 판정할 수 있다. | **EXEMPT** — 근이 약 −3.121과 1.121이므로 −3,−2,−1,0,1을 직접 센다. | 2x²+4x−7=0, 근 −1±3√2/2; 사이 정수 5개. |
| 10 | **EXEMPT** — 두 자연수 해의 대칭성이 완전제곱식에 나타나 조합 조건 도식이 불필요하다. | **EXEMPT** — t=1..4를 k=2t²−1에 넣고 서로 다른 양의 자연수 해 조건을 대조한다. | 자연수 해 5±t, t=1,2,3,4; k=1,7,17,31의 합56. |
| 11 | **EXEMPT** — 함숫값 두 개의 직접 대입 연산이라 그래프는 부가조건을 만들지 않는다. | **EXEMPT** — 3(−1)²−2(−1)+5=10, 3·4−4+5=13을 독립 계산한다. | f(−1)=10,f(2)=13, 차 −3. |
| 12 | **EXEMPT** — 곡률·대칭·꼭짓점은 계수4와 x² 짝함수 성질로 판독된다. | **EXEMPT** — f(−x)=f(x), f(x)≥0, f(1)=4를 이용해 잘못된 설명을 가린다. | y=4x²의 대칭축은 y축이므로 x축 대칭 진술 ④가 거짓. |
| 13 | **EXEMPT** — 주어진 점(−3,a) 및 대칭 식으로 계수 계산이 끝난다. | **EXEMPT** — −2·9=−18과 부호 반대 계수2를 차례로 대입해 답을 검산한다. | a=−18, x축 대칭에서 b=2, a−b=−20. |
| 14 | **REQUIRED** — 문제는 원본 그림의 두 표시점만으로 미지 계수 a를 결정하므로 그림이 계산 조건이다. | **BENEFICIAL** — 해설에 −3=4a를 표시해 x축 방향 평행이동과 a값을 대응시킨다. | 꼭짓점(2,0), 점(0,−3)에서 a=−3/4. |
| 15 | **REQUIRED** — 원문에는 함수식이 없고 SVG의 x절편·y절편 눈금 3개가 필수 주어진 데이터다. | **BENEFICIAL** — 해설에서 a(x+3)(x−3), −9=−9a, f(4)=7 순서를 그래프 점과 연결한다. | 근 −3,3, y절편−9이므로 f=x²−9, f(4)=7. |
| 16 | **REQUIRED** — 두 포물선·수평선 y=1/2·교점 A,B,C,D의 대응 순서가 합길이의 본질이다. | **BENEFICIAL** — 같은 높이의 대응 선분 AC,BD에 이동량4를 각각 표시해 합 8을 설명한다. | 포물선 중심 −1→3으로 수평 4 이동, AC=BD=4, 합8. |
| 17 | **EXEMPT** — 속력–제동거리 표가 본문에 수치로 들어 있어 추가 도표·그래프가 필수는 아니다. | **EXEMPT** — 비례상수 1/100을 표에서 구하고 60²/100=36으로 별도 재계산한다. | y=x²/100, x=60 대입 36m. |
| 18 | **REQUIRED** — 두 그래프의 위아래 관계와 수직선 AB,BH,CD,DE가 비례식을 형성한다. | **BENEFICIAL** — 좌측 C,D,E의 수직 높이 비교와 우측 A,B,H의 3:1 비를 나눠 그려 a와 CE를 유도한다. | AB=3BH에서 a=1/4, ED=1/2 ⇒ x_C²=2, CE=2. |
| 19 | **EXEMPT** — 위치 조건은 a<0과 y절편 9a+4>0의 부등식으로 완전히 환원된다. | **EXEMPT** — a<0에서 최대값4이고 x=0에서 9a+4>0이어야 제I사분면을 지난다. | 꼭짓점(−3,4), 전 사분면 통과 조건은 −4/9<a<0. |
| 20 | **REQUIRED** — 그림(1)(2)의 두 패널과 각각의 색칠한 직사각형이 넓이비의 정확한 기하 범위다. | **BENEFICIAL** — 해설에 원래 가로4와 이동 후 가로4+p를 보이고 4(4+p)=48을 연결한다. | 꼭짓점 P(1,4),Q(5,4),R(5+p,4): 넓이16,4(4+p), p8. |
| 21 | **EXEMPT** — 미지 두 수의 연속성과 곱은 식으로 주어져 크기 모델 도형이 없다. | **EXEMPT** — n²+n−132=(n−11)(n+12), 자연수 n=11만 선택한다. | 연속 자연수 n(n+1)=132 ⇒ n=11, 다음 12. |
| 22 | **EXEMPT** — 문제 본문이 함수식과 두 점의 정의를 모두 제공하므로 문제축에 새 그래프를 주면 풀이를 선행 노출한다. | **BENEFICIAL** — 해설축 신규 삼각형 ABO를 그려 밑변 OB=21, 수평 높이2, 넓이21을 연결한다. | A(−2,25), B(0,21), O(0,0); 삼각형 넓이21. |
| 23 | **REQUIRED** — 데카르트의 AB⊥AC, C중심 원, E=BC∩원과 BE=x가 도형 기반 해법의 주어진 관계다. | **BENEFICIAL** — 해설에서 CE=AC=p/2, BC=BE+EC=x+p/2와 피타고라스 식을 실제 원·선분에 대응한다. | 직각삼각형 ABC에서 q+(p/2)²=(x+p/2)², 양수 해 x=(−p+√(p²+4q))/2. |

## 4. 공식 실행형 production plan과 그리기 필드 결속

- 새 파일은 지정된 두 공식 production/plans 폴더의 **25개 `*.plan.json`뿐**이다(삼산 P 6·S 6 =12, 왕운 P 6·S 7 =13). 일반 상태 설명 JSON, 레거시 EXEMPT JSON, 손 SVG 생성 **0개**.
- 실제 소비되는 기하 원시 항목의 *JSON 배열 원소*를 정의대로 계산하면 **415개**(삼산 **250개**, 왕운 **165개**; 그래프 `pieces/curves/requiredPoints/overlays`, 구성 `mathPlan.nodes/displayPoints/displaySegments/displayCircles/rightAngles/planeMarks`, 실제 축 눈금 포함). 한 수학점을 노드와 표시점에 각각 선언한 경우에는 **필드 인스턴스 두 개**로 세며 기하학적 서로 다른 점 수와 혼동하지 않는다.
- 별도 원문 조건 매핑인 `sourceConditions[].mappedTo`는 **335/335**가 실제 존재하는 그리기 필드 경로 또는 그 값 필드에 대응하고 중복 매핑 **0건**이다. 설명용 `caption`, `accessibilityDescription`, `sourceConditions` 그 자체는 그리기 항목 수에 포함하지 않는다. 모든 `sourceQuote`는 원본 JS `content`의 실제 부분 문자열로 **25/25 일치**(인용 없는 plan 0).
- P축에는 미지 a,b,p, x의 수치 정답이나 도출된 넓이·높이의 수치를 출력하지 않는다. 원본 곡선의 내부 샘플 계수와 위치 좌표는 엔진 필드에만 두고 `requiredPoints[].marker:"NONE"`, `coordinates:false`, 무수치 보조선 이름 등을 적용했다. S축은 해당 해설에 필요한 값만 표시한다.
- 실행형 계획 전체 목록(상대경로는 저장소 루트 기준, 우측 수치는 원문 `mappedTo` 항목 수):

| 실제 JSON 파일 경로 | 실제 필드 매핑 수 |
|---|---:|
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q15-problem.plan.json` | 10 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q15-solution.plan.json` | 10 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q17-problem.plan.json` | 23 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q17-solution.plan.json` | 24 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q19-problem.plan.json` | 14 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q19-solution.plan.json` | 14 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q20-problem.plan.json` | 6 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q20-solution.plan.json` | 6 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q22-problem.plan.json` | 35 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q22-solution.plan.json` | 36 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q23-problem.plan.json` | 5 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q23-solution.plan.json` | 5 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q14-problem.plan.json` | 4 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q14-solution.plan.json` | 4 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q15-problem.plan.json` | 5 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q15-solution.plan.json` | 5 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q16-problem.plan.json` | 10 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q16-solution.plan.json` | 10 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q18-problem.plan.json` | 13 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q18-solution.plan.json` | 13 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q20-problem.plan.json` | 22 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q20-solution.plan.json` | 22 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q22-solution.plan.json` | 9 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q23-problem.plan.json` | 13 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q23-solution.plan.json` | 13 |

## 5. 원본 SVG 독립 역변환·DRAWN_FEATURE_PARITY·의도적 차이

원본 학생용 SVG는 **12파일**, 해설축 원본 SVG는 **0파일**. 따라서 아래 픽셀 검증은 **원본 P축**에 대한 검증이며, S축 신규 도형의 원본 SVG parity를 PASS라고 부르지 않는다. 원본 graph 축은 그래프/패널 **10개**(2축씩 20개), 포물선 polyline **15개**, 점 마커 **44개**(중복 required-point 포함), 구성선 `삼산17:12 + 삼산22:16 + 왕운23:4 = 32`, 원 **1개**. 각 SVG의 실제 `viewBox`·`data-role`·`id`·`points`·`cx/cy`·접근성 문구를 읽고 비교했다.

| 원본 SVG (모두 `archive/assets/images/<stem>/qXX-problem.svg`) | 원본 점·선·곡선·라벨 대응 및 실제 수치 검증 | 곡선 원본 픽셀 독립 역산 |
|---|---|---:|
| 삼산 q15 | x축·y축, 포물선, A(−2,0), C(4,0), Y0(0,−8), B(1,−9), △ABC의 채움·외곽선 대응. 역변환 중심 (206.2222,184), 단위 x/y 49.7778px. | **303/303** |
| 삼산 q17 | 원본 `s01...s58` 12개 수평/수직 분할선 ↔ 3×3 plan 12 `displaySegments`; 원본 픽셀 분할폭 142.857:85.714 = 10:6, 내부 예시 x=10, 작은 변6. P에서는 빈칸 ㉠=36 미표시. | 곡선 없음(해당 없음) |
| 삼산 q19 | y=3x², y=−4x²의 곡선 2; O,A,B,C,D와 AB/AO/BO/BD/DC, 보조 직선 x=1 및 y=−4를 대응. 원점(256,372), x 111.30435px/y 55.65217px의 **원본 이축 배율 차이**를 인지. P의 y=−4 숫자 라벨은 정답 b 선노출을 막기 위해 h로 대체. | **602/602** |
| 삼산 q20 | 하향 포물선, x절편 −2, 점선 축 x=1, `tick-x--2` 및 P1 대응. 원본 픽셀 451개를 x축/점선에서 재구성해 실제 샘플 a=−1/2, y=−(x+2)(x−4)/2를 복원; 내부 plan 계수 [4,1,−1/2]. 학생용 a의 숫자 라벨 미표시. | **451/451** |
| 삼산 q22 | 원본 외곽 `sAB,sBC,sCD,sDA` 4개·절단선 8개·접기선 4개 = **16선분**을 내부 좌표 가로12·세로16·절단3의 동일 비율로 대응; `x`, `x+4` 치수선 및 잘라낼 작은 사각형 범위를 재구성. P의 x=16 답 비노출. 원본 지시선/화살촉의 렌더 후 배치 일치는 NOT_RUN. | 곡선 없음(해당 없음) |
| 삼산 q23 | x축 눈금 −2,2, y축 눈금 8, x절편 둘과 Y0, 포물선 정확 일치. 원점(256,401.43095), x 82.28730px/y 41.14365px. | **303/303** |
| 왕운 q14 | 꼭짓점(2,0)·y절편(0,−3), 두 축·두 눈금과 y=−3(x−2)²/4 정확 일치. 원점(142.41967,152.63444), 등배율 84.42755px. | **450/450** |
| 왕운 q15 | x절편 −3,3, y절편 −9, 두 축·세 눈금과 y=x²−9 정확 일치. 원점(256,154.56905), x 54.85820px/y 36.57213px. | **303/303** |
| 왕운 q16 | 두 포물선 y=−x²−2x+3, y=−x²+6x−5와 수평선 1/2, 교점 A/B/C/D. 역변환 시 중간 두 점 B,C의 실제 근호 좌표(−1+√14/2, 3−√14/2)를 확인. 추가 AC,BD 선분은 해설 이해를 위한 *의도적 보조선*. | **606/606** |
| 왕운 q18 | 곡선 y=x², y=x²/4, 수직 구간 AB/BH/CD/DE와 A(2,4),B(2,1),H(2,0), **왼쪽** C(−√2,2),D(−√2,1/2),E(−√2,0)를 원본 역변환과 일치. 원점(256,455.66667), 등배율 61.33333px. | **750/750** |
| 왕운 q20 | 원본 SVG의 내장 base64 **두 패널을 각각 독립 디코딩**. 패널(1) P(1,4),Q(5,4), 2곡선·회색 직사각형; 패널(2) P(1,4),R(13,4), 2곡선·회색 직사각형. 각 패널 606픽셀; 원점 (150.4,212.8)/(104.470588,158.941176), 등배율 35.2/21.64706. 공식 `composite-panels-v1`의 `multi-curve-figure-v1` 패널은 **원본 화면과 같은 꼭짓점 주변 국소 호만 잘라 그림**(`curves[].domain`), 원문의 전 실수 이차함수 자체를 바꾸는 것은 아님. 선분·닫힌 색칠영역도 실제 overlays로 생성. | **1,212/1,212** |
| 왕운 q23 | 원본 AB·AC·BE·EC **4선분**, C중심 원 1개, A의 직각표시 1개, A/B/C/E 네 점·원본 지시선 2개 대응. 원본 AB:AC=3:4, 내부 plan은 같은 비의 정수배 모형 15:20, E(12,4)·반지름20으로 정규화(원본의 p,q 실제 수치가 아닌 **대표 그림**, 학생 정답 수치 미노출). | 곡선 없음(해당 없음) |

**15개 포물선의 원본 픽셀 샘플 4,980/4,980**을 독립 역산해 원본 함수식 또는 (삼산20처럼 수치 미지 계수의 경우) 축·근·대칭·개형의 정확한 예시 계수와 비교했다. 일반 함수 잔차는 **2×10⁻¹⁰ 미만(수학 좌표 단위)**이며 삼산20은 샘플 예시계수 피팅 잔차 **2.3×10⁻⁹픽셀 미만**이었다. 샘플값은 원본 SVG의 픽셀을 역변환한 값이지 새로운 SVG 렌더 결과가 아니다. 원본에 없는 보조선(왕운16 대응거리 선분 등), 숫자를 숨기기 위해 바꾼 라벨(삼산19), 별도 해설 삼각형(왕운22), 원본 대표값과 같은 비율의 정수 좌표 정규화(왕운23)를 모두 차이로 기록했다. **원본 SVG 대응 검증 12/12파일**은 원본에 대한 정적·독립 검사이며 실제 제작 SVG 시각 PASS가 아니다.

## 6. 공식 lint·렌더 직접 실행·완료 게이트

실제 작성된 25개의 완전한 파일 경로를 glob 확장으로 각각 넘겨 아래 두 실행을 완료했다.

```bash
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow \
  archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/*.plan.json \
  archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/*.plan.json
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs \
  archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/*.plan.json \
  archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/*.plan.json
```

- **Shallow 25 OK / 0 FAIL / 0 SKIP, 종료 코드 0. Full 25 OK / 0 FAIL / 0 SKIP, 종료 코드 0.** 중간 발생한 `REQUIRED_POINT_MARKER_INVALID`, `REFERENCE_CURVE_VERTEX_NOT_IN_REQUIRED_POINTS`, `FEATURES_BELOW_RESOLUTION`, `CURVE_TOO_NARROW`, `OVERLAY_POINT_ID_CONFLICT`은 엔진 계약에 맞게 수정한 후 전체 전수 재실행에서 해소했다.

공식 렌더 **실제 실행 명령**:

```bash
node archive/tools/geometry-equation/production/render-plan.mjs \
  --item .tmp/m3-samsan-q15-item.json \
  --plan archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q15-problem.plan.json \
  --out .tmp/m3-26-samsan-q15-render
```

- `--item` 내용: `{"sourcePath":"archive/exams/similar/middle/m3/1final/26_삼산중_1학기_기말_중3_유사.js","ordinal":15}`.
- **실제 재현:** 출력 `{"status":"FAILED","stage":"measure","code":"ARCHIVE_PREFLIGHT_FAIL"}`, **프로세스 종료 코드 1**. 세부 오류 `browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`. Chrome 실행 본체 부재로 측정 이전에 중단. 출력 디렉터리에는 추적 JSONL `attempts.jsonl`과 상태 JSON `figure-result.json`만 존재; **SVG 0개**, 실제 이미지 0개.
- 공식 상태 **RENDER_NOT_RUN**(실제 SVG 생성 미시작). **제작 SVG 실물 비교 NOT_RUN / 학생 화면 NOT_RUN / A4 인쇄·페이지 나눔 NOT_RUN**. 원본 SVG 샘플과 정적 lint 통과를 학생용 실화면 통과로 대체하지 않는다.

**게이트:** 공식 실행형 plan 작성·정적검증까지는 완료. **BLOCKED 0**이지만 실렌더·학생 화면·A4는 NOT_RUN이므로 시험지 **전체 완료 선언 미완료·보류**, **큐 완료 체크 보류**. Windows 큐 **미접근 / 상태 미확인 / 체크·변경 없음**. 이번 지정 외 시험지, 기출, 고등학교, 원본 JS/SVG/이미지, 레거시 계획 파일 변경 **0건**.

## 7. 병합 직전 확인·PR·병합 후 원격 파일별 Git 증거

- **병합 직전 재조회 1차 결과:** 원격 `main`은 시작 시 `f401c0478d031d765cfc8a39b5d2021dc4595219`에서 **`50582128ffc8bfbd9b10bd83cbee7c5b00239cd7`**로 이동했다. `git fetch origin main` 후 `git diff --name-only`로 확인한 이동 경로는 **고1 유사시험지 공식 계획 7파일**뿐이며 두 중3 대상 경로·본 감사 문서와 교집합 **0개**. 작업 브랜치를 최신 `origin/main`으로 정상 rebase했다.
- 병합 직전 열린 PR 재전수: **87개 PR의 실제 변경 경로 3,573개(고유 3,432개)**, 각 PR 파일 경로 조회 누락·실패 **0개**, 삼산·왕운 두 stem 및 감사 문서와 직접 충돌 **0건**. 최초 전수와 숫자는 같지만 **새로 87개를 다시 독립 조회**한 결과다. 원격 main에서 두 공식 plan 폴더 파일 여전히 각 **0개** 확인.
- **병합 직전 재조회 2차 결과:** PR 생성 도중 `main`은 다시 **`8a139cf3f36368069e727e7e30e3ce4fb71ba0bc`**로 이동했다. `50582128...`에서 이동한 변경 파일 **24개는 전부 고2 대수 관련 공식 계획/감사**였고 본 두 중3 stem과의 일치 **0건**. 원격 공식 plan 각 0개 재확인. 열린 PR은 자체 제작 #3522 포함 **88개**였고, 자체 PR을 제외한 **87개의 실제 변경 경로 3,573개(고유 3,432개)를 또 전수 조회**했다. 실패 0개, 직접 충돌 0건. #3522는 GitHub에서 정상 병합 가능 상태로 확인; 보호 규칙 우회 및 main 직접 커밋 없음.
- **제작 PR [#3522](https://github.com/icefoxtail/AP------/pull/3522): 정상 main squash 병합 완료.** 병합 SHA **`152253f0e7bc8e8fb508d6c7d9269a9d8db26e9b`**. 첫 병합 직후 원격 main SHA 동일. 변경 고유 파일 **26개**(plan 25 + 본 감사문서 1).
- **원격 파일별 독립 readback:** GitHub `fetch_file(ref=main,path=<각 26개 실제 경로>)`를 **26회** 호출하고 각 결과의 원격 Git blob SHA와 로컬 작성본 `git ls-tree HEAD`의 blob SHA를 파일별로 대조했다. **26/26 일치, 0 불일치, 조회 실패 0건**. 표는 첫 PR 직후의 개별 값이다. 이 문서의 blob은 뒤이은 *문서 보완 PR*에서 새로 바뀌므로, 보완 병합 후 **26개 전부를 최종 main에서 다시 readback**해야 한다.
- **Git 증거 보완 PR [#3523](https://github.com/icefoxtail/AP------/pull/3523)**은 이 표와 차기 2건의 선정 근거를 기록하는 **동일 사이클의 문서 단독 수정**(변경 파일 1개)이다. #3523의 병합 SHA·최종 main SHA 및 최종 26파일 일치/불일치 수는 실제 보완 병합 뒤 확정하여 최종 보고한다. 병합 전 완료 체크 없음.

### #3522 병합 직후 원격 main의 고유 26파일 개별 Git blob SHA readback

| 실제 파일 경로 | 로컬 작성본 Git blob SHA | 원격 main 파일별 Git blob SHA | 결과 |
|---|---|---|---|
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q15-problem.plan.json` | `08093520491321760421efc66157beeda7d21892` | `08093520491321760421efc66157beeda7d21892` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q15-solution.plan.json` | `614ba73a757fd7462c782d7b1d98710d13359a6e` | `614ba73a757fd7462c782d7b1d98710d13359a6e` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q17-problem.plan.json` | `a09963554ba1ac4c2d99edd4480b1bc0ebd6830e` | `a09963554ba1ac4c2d99edd4480b1bc0ebd6830e` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q17-solution.plan.json` | `d23c4ec9c8ef5eeae4719ef78655c167ffea0e4e` | `d23c4ec9c8ef5eeae4719ef78655c167ffea0e4e` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q19-problem.plan.json` | `0b618f80e5a08e074d501d59a068304dc3bd2e12` | `0b618f80e5a08e074d501d59a068304dc3bd2e12` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q19-solution.plan.json` | `1a49843d0260751504b5aef8e685e0fc0176e610` | `1a49843d0260751504b5aef8e685e0fc0176e610` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q20-problem.plan.json` | `0bbdef62502f9f60a95d9b36728478f4a325032c` | `0bbdef62502f9f60a95d9b36728478f4a325032c` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q20-solution.plan.json` | `22808ed36cb4fb308159cfbaf470785fe6e63065` | `22808ed36cb4fb308159cfbaf470785fe6e63065` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q22-problem.plan.json` | `9ed5977ab091dab675f7b09993057c8dbbbd231b` | `9ed5977ab091dab675f7b09993057c8dbbbd231b` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q22-solution.plan.json` | `21e297c226b55b8e4b0d35a3c9b198de8a8cf8b5` | `21e297c226b55b8e4b0d35a3c9b198de8a8cf8b5` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q23-problem.plan.json` | `951615cb6dd39546a2f62c64730a8475b97c9f8b` | `951615cb6dd39546a2f62c64730a8475b97c9f8b` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q23-solution.plan.json` | `ec4e3e12716d17707847f12fbe9cd29e56c54ad5` | `ec4e3e12716d17707847f12fbe9cd29e56c54ad5` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q14-problem.plan.json` | `0028a3471b24127958802586ccd99c0b0a69a784` | `0028a3471b24127958802586ccd99c0b0a69a784` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q14-solution.plan.json` | `ed9ed65069d5dfeb3c0a7bee217bab8eabcc0234` | `ed9ed65069d5dfeb3c0a7bee217bab8eabcc0234` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q15-problem.plan.json` | `a7ce15846c527d7dce40793ca6f34438755f6793` | `a7ce15846c527d7dce40793ca6f34438755f6793` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q15-solution.plan.json` | `9aaa012338d0b3fbe15f800ca5f36a1ece888c70` | `9aaa012338d0b3fbe15f800ca5f36a1ece888c70` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q16-problem.plan.json` | `759fb224ccd916b564e3f68af7c92054ede05164` | `759fb224ccd916b564e3f68af7c92054ede05164` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q16-solution.plan.json` | `575c17ca882d3c57552f743c30323afe63c9e7c0` | `575c17ca882d3c57552f743c30323afe63c9e7c0` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q18-problem.plan.json` | `4d8323bcd02f0b5950eba4e0701b9d618142b939` | `4d8323bcd02f0b5950eba4e0701b9d618142b939` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q18-solution.plan.json` | `06d07d080d6eb3288e13541c17f9c5c7f8ab9fd5` | `06d07d080d6eb3288e13541c17f9c5c7f8ab9fd5` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q20-problem.plan.json` | `81494872b7422062901086bd1089c985e0cb35fe` | `81494872b7422062901086bd1089c985e0cb35fe` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q20-solution.plan.json` | `d7b00e22a6e0318c2a5361b0b430271a5310e2da` | `d7b00e22a6e0318c2a5361b0b430271a5310e2da` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q22-solution.plan.json` | `8d3b4a4d1dc59e265d84b018a22672b02a5d203f` | `8d3b4a4d1dc59e265d84b018a22672b02a5d203f` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q23-problem.plan.json` | `13dabedebfcd488be992dfea642cd7a42c73e406` | `13dabedebfcd488be992dfea642cd7a42c73e406` | 일치 |
| `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q23-solution.plan.json` | `3f1ebf7ce8d9a2d78fa17c45b9e91e08438643a3` | `3f1ebf7ce8d9a2d78fa17c45b9e91e08438643a3` | 일치 |
| `docs/operations/m3-sim-1final-26-samsan-26-wangun-visual-audit-20261129.md` | `99f50b9926c287ced4a64cc13be07067f875b2a9` | `99f50b9926c287ced4a64cc13be07067f875b2a9` | 일치 |

## 8. 다음 사이클 두 건은 선정만 수행(제작 없음)

- 다음 후보 1: `26_팔마중_1학기_기말_중3_유사.js` — 원격 main JS 존재, **24문항**, 공식 production plan **0개**, 작업 시작 당시 열린 87개 PR의 실제 경로 직접 충돌 **0건**.
- 다음 후보 2: `23_매산중_1학기_기말_중3_유사.js` — 원격 main JS 존재, **27문항**, 공식 production plan **0개**, 같은 PR 경로 직접 충돌 **0건**.
- 두 건은 중3 `similar/middle/m3/1final`에 있는 서로 다른 경로이며 이번 확정 대상과 과거 완료 대상의 정확한 경로와 다르다. 원격 `git ls-tree`, `git show origin/main:<JS>`의 실제 `questionBank` 개수, PR 실경로 3,573개를 확인했다. **다음 두 건의 제작·커밋·큐 체크 0건**.

## 9. 새 창 독립 실행 후속 인수인계 프롬프트

# 독립 실행 인수인계 — 중3 유사 1학기 기말 SVG production plan 정확히 다음 1사이클

저장소: `icefoxtail/AP------`. 이번 확정 후보는 정확히 다음 두 JS다.

1. `archive/exams/similar/middle/m3/1final/26_팔마중_1학기_기말_중3_유사.js` — 후보 확인 시 24문항.
2. `archive/exams/similar/middle/m3/1final/23_매산중_1학기_기말_중3_유사.js` — 후보 확인 시 27문항.

예상 51문항·102개 P/S축이다. 작업 시작 시 **최신 원격 JS를 다시 조회**해 수량을 확정하고 정확히 두 시험지 한 사이클만 수행한다. 두 후보는 이 인수인계의 선정 시점에 원격 main 파일 존재, 공식 `production/plans/<stem>/` 각 0개, 당시 열린 PR 87건의 실제 변경 경로 3,573건 대조에서 직접 일치 0건이었다. 이 수치는 과거 증거이므로 반드시 새 fetch 및 열린 PR 파일 전수 재조회로 검증한다. 이미 완료됐거나 충돌하면 중3 유사시험지 중 공식 계획이 없는 안전한 두 건으로 대체하고 이유를 기록한다. 이전 제작 PR **#3522**(본 사이클), #3514/#3515, #3506/#3505, #3502 및 #3499, #3494, #3491, #3489, #3487, #3486, #3480, #3476, #3473, #3469, #3467, #3464, #3460, #3450, #3447, #3442, #3441, #3436 대상과 중복하지 않는다. 이번 26_삼산중·26_왕운중도 이미 처리했으므로 다음 사이클에 다시 건드리지 않는다.

필수 순서:

1. 최신 `origin/main` fetch; 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `visual-svg.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, 관련 품질 게이트, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`를 직접 읽는다. 기존 main 체크아웃을 깨끗이 두고 별도 브랜치·worktree를 만든다.
2. 열린 PR **전체**를 조회해 각 PR의 **실제 변경 파일 경로 전부**를 페이지 누락 없이 모은다. 각 후보의 원본 JS, SVG/이미지, 레거시 `<stem>_plans/`, 공식 `production/plans/<stem>/`, 관련 감사 문서의 충돌을 대조한다. 원격 main Git tree의 공식 계획 0건도 직접 검증한다. PR 제목 검색이나 샘플링은 허용하지 않는다.
3. 최신 원격 JS의 모든 문항에 대해 P/S축을 **독립**으로 REQUIRED / BENEFICIAL / EXEMPT / BLOCKED 판정한다. EXEMPT는 축마다 상이한 구체적 수학·교육 사유를 적는다. 수학 오류, 필수 그림/표/보기 누락, 조건 모순·부족, 복수정답·정답 부재, 해설 불일치, 학생용 SVG 접근성/라벨 정답 선노출은 BLOCKED로 분리하고 직접 계산·반례를 붙인다. 원본을 임의 보정하지 않는다.
4. 필요한 도형은 오직 공식 geometry-equation JSON **실행형** plan을 확정 대상의 두 `archive/tools/geometry-equation/production/plans/<stem>/`에 쓴다. 임의 SVG, 설명용 상태 JSON, 엔진 우회, 레거시 EXEMPT를 공식 계획으로 세지 않는다. `mathPlan.nodes`, `displayPoints/Segments/Lines/Circles`, `planeMarks`, `graphPlan.pieces/requiredPoints/overlays`, `chart.points/regions` 등 실제 렌더 소비 필드에 수학 조건을 결속한다. P축에 정답·숨길 수치 노출 금지, S축에만 풀이값·보조 작도.
5. 원문 JS·원본 SVG를 문항별로 대조: sourceQuote 원문 부분문자열, `sourceConditions[].mappedTo` 실제 JSON 필드 존재·수치 적합, DRAWN_FEATURE_PARITY, 점/좌표/선/원/호/영역/통계 마커/라벨·순서, 원본 SVG 곡선·점 픽셀 좌표 역변환, 모든 문항 독립 수학 재풀이. 원본 없는 축은 원본 SVG parity PASS라고 부르지 않고 신규 작도 증명을 쓴다. 의도적 차이·보조선도 기록한다.
6. 작성한 **모든 실제 `*.plan.json` 경로 자체**를 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`에 넘겨 `--shallow`와 옵션 없는 full lint를 각각 실행한다. PASS/FAIL/SKIP와 총수 대조, 실패 수정 후 재실행. 정적 PASS는 실렌더 PASS가 아니다.
7. `node archive/tools/geometry-equation/production/render-plan.mjs --item <실제 item JSON> --plan <실제 plan> --out <출력 경로>`를 직접 호출한다. stage/오류코드/종료코드/Chrome 본체/생성 SVG를 확인한다. 브라우저 미설치면 **RENDER_NOT_RUN**; 실제 SVG·학생 화면·A4 검사 불가 시 각각 NOT_RUN으로 구분한다.
8. `docs/operations/`에 두 대상 전용 새 감사 문서를 작성한다. 원격 main SHA, 열린 PR 전수 숫자·경로, 선정 근거, P/S 전수표와 모든 EXEMPT 사유, BLOCKED 반례, 모든 공식 plan 경로와 실제 그리기 필드 수, 원문·SVG·수학 결속, shallow/full 실제 로그, 렌더 직접 시도·학생/A4 NOT_RUN, 완료 보류 근거를 포함한다.
9. 병합 직전 `origin/main` 및 열린 PR 변경 경로를 다시 확인한다. 정상 PR로 main 병합하고 모든 **고유 변경 파일**에 대해 로컬 Git blob SHA와 병합 후 **원격 main의 경로별 blob SHA를 파일 하나씩** readback하여 일치/불일치를 기록한다. 병합 후 SHA·PR 증거는 동일 사이클의 정상 문서 보완 PR로 추가 가능하나 main 직접 커밋 금지.
10. 원문 BLOCKED가 남거나 공식 실렌더·학생 화면·A4 미검증이면 시험지 전체 완료 및 큐 체크 보류. Windows 큐는 **미접근 / 상태 미확인 / 체크·변경 없음**으로 기록한다. 기출, 고등학교, 타 시험지, 원본 JS/SVG/이미지, 레거시 plan, Windows 큐는 별도 승인 없이 수정하지 않는다. 최종 보고에서 완료(공식 plan·정적검증·병합·readback), BLOCKED, NOT_RUN, 미완료, 접근 불가·미확인을 구별하며 수량·각 PR 병합 SHA·개별 원격 SHA 일치 수를 적는다.

마지막에는 같은 무충돌/공식 계획 0건 기준으로 그 **다음** 중3 유사 두 건을 선정하고 완전한 새 인수인계 프롬프트를 쓴다. 그 둘은 선정만 하며 제작은 시작하지 않는다. **한 호출 = 정확히 한 사이클.**
