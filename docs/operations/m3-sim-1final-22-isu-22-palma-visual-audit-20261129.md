# 중3 유사 1학기 기말: 22 이수중·22 팔마중 P/S 독립 시각 감사 (2026-11-29)

## 범위·원격 재확인

- 저장소 `icefoxtail/AP------`; 시작 `origin/main` SHA: `1f7e61e4362ef7fa9a7009897c2b04e7f187c47d` (당초 인수인계 `7a97e3c934c67f604eaf715dfb75f7e3faf11e0e` 이후 원격 이동 확인).
- 이번 두 원본: `archive/exams/similar/middle/m3/1final/22_이수중_1학기_기말_중3_유사.js` **24문항**, `archive/exams/similar/middle/m3/1final/22_팔마중_1학기_기말_중3_유사.js` **25문항**. 최신 JS의 `window.questionBank.length`를 각각 직접 계산했다. 총 **49문항·98 P/S축**.
- 착수 시 GitHub에서 열린 PR **88건 전부** 및 각 PR의 실제 변경 파일 목록 **3,579경로** 수집, 페이지·PR 누락 **0**, 수집 실패 **0**. 제목만 검색하거나 샘플링하지 않음.
- Git tree에 두 원본이 존재하고 공식 `archive/tools/geometry-equation/production/plans/<stem>/` 각각 **0개**였다. 원본 JS, 동일 stem 원본 SVG·이미지, 레거시 `<stem>_plans/`, 공식 plans, 이 감사 문서의 88개 PR changed-path 직접 충돌 **각각 0개**. 기출·고등학교나 이미 처리한 다른 정확한 경로는 제외했다.
- 별도 작업 브랜치 `work/m3-sim-1final-22-isu-palma-20261129`, 격리 worktree에서 작성. 기존 main에 직접 커밋하지 않음. 원본 JS·SVG·이미지, 레거시 계획, 다른 시험지·Windows 큐 변경 **없음**.
- 병합 직전 원격 SHA·PR 전수 재검사와 실제 PR/merge SHA, 최종 blob readback은 아래 **병합 증거** 절에서 갱신한다. 이 문서의 선행 lint/렌더 증거는 정상 PR 병합 여부와 무관하다.

## 개별 98축 판정과 49문항 독립 재풀이

기준: `R`=REQUIRED, `B`=BENEFICIAL, `E`=EXEMPT, `X`=BLOCKED. 각 표의 P/S는 **별개** 판정이며 모든 E에 해당 축·문항만의 이유를 적었다. 수학 검산의 결과와 원문 `answer`·`solution`을 대조했다. **합계 R 2 / B 20 / E 76 / X 0** (이수: R0/B10/E38/X0; 팔마: R2/B10/E38/X0). 이 분류는 정적 설계 판정으로서 실제 화면 합격을 뜻하지 않는다.

### 22 이수중 (24문항·48축)

| 번호 | P축 개별 판정·사유 | S축 개별 판정·사유 | 독립 계산·정답 대조 |
|---|---|---|---|
| 01 | E: 두 일차식의 곱을 읽는 대수식으로 공간적 도해 불필요 | E: 계수 분배 네 항만 전개하면 충분, 그래프 불필요 | `6x²−11xy−10y²`의 두 제곱 계수 합 `−4` (①) |
| 02 | E: 다섯 전개 등식의 옳고 그름을 대수적으로 선택 | E: 각각 직접 곱해 검증하는 식 검산이며 도형 추가 의미 없음 | `(x−3)(x+5)=x²+2x−15` (④) |
| 03 | E: 두 완전제곱식의 차 자체가 그림 없는 계산 | E: 항별 상쇄로 `8xy`, 시각 보조 불필요 | `(2x+y)²−(2x−y)²=8xy` (④) |
| 04 | E: 네 항의 묶어 인수분해를 묻는 순수 기호 문제 | E: `p(a−b)−q(a−b)` 공통인수 단계가 충분 | `(a−b)(p−q)` (⑤) |
| 05 | E: 완전제곱식의 빠진 계수 한 칸, 도형 조건 없음 | E: `2·3·4=24`에서 제곱계수 `4²` 계산 가능 | `9x²+24xy+16y²=(3x+4y)²` (①) |
| 06 | E: 계수와 두 인수의 합·곱 대조 문제 | E: 곱 `−10`, 합 `−3`인 두 수 `2,−5`로 해결 | `(x+2)(x−5)` (②) |
| 07 | E: 이차항 소거 여부를 보기식 자체로 판정 | E: 항등 변형 후 차수 비교가 전부, 좌표평면 불필요 | ⑤는 `x²`가 상쇄되어 일차방정식 |
| 08 | E: 이차방정식 근 선택에 그래프 지시 없음 | E: 인수분해 `2x−1`, `3x−4`로 근 직접 계산 | `x=1/2,4/3` (③) |
| 09 | E: 근의 공식 아래 근호 내부 수를 구하는 계산 | E: 판별식 `36−8=28`의 제곱근 정리로 충분 | `(3±√7)/2`, `a=7` (②) |
| 10 | E: 주어진 높이 함수·시간 문장이 완결되어 필수 그림 없음 | B: 투사체의 높이-시간 포물선과 높이 75m의 두 시각을 엔진에 표시 | `40t−5t²=75` ⇒ `t=3,5`초 (③) |
| 11 | E: 이차함수 정의와 보기식 차수 판별 | E: 식 정리만으로 ③ `y=2x−x²`, 그래프 추가 불필요 | 정답 ③ |
| 12 | E: 기존 `q12-problem.svg`에 두 곡선과 기준 `y=−x²`가 있으므로 학생 그림 신규 생성 불필요 | B: `−1<a<0`를 기준곡선과 해설용 `a=−2/5` 실제 곡선으로 비교 | 폭이 넓고 아래로 열림 ⇒ `a=−2/5` (⑤) |
| 13 | E: `y=−3x²`의 방향·폭에 관한 문장 선택 | E: 계수 부호·절댓값 비교가 해설 핵심, 추가 축 불필요 | `|−3|>1`, 아래로 열리고 기준보다 좁음 (⑤) |
| 14 | E: 함수 세 값의 합과 차만 요구 | E: 세 대입값 `3,8,9`의 차를 계산, 곡선의 형태 불필요 | `f(−1)=3,f(0)=8,f(1)=9` ⇒ `2` (④) |
| 15 | E: 두 통과점 좌표가 이미 문장에 있음 | B: 풀이에서 `y=−2x²` 및 두 통과점 좌표를 실제 그래프에 고정 | `4a=−8` ⇒ `a=−2`, `b=−2`, `ab=4` (④) |
| 16 | E: 세로 평행이동·통과점이 문자로 완결 | B: 높이 이동을 `y=−x²/2+11` 및 점 `(−4,3)`으로 표현 | `3=−8+q` ⇒ `q=11` (③) |
| 17 | E: 기존 `q17-problem.svg`에서 꼭짓점과 x=4 표시를 제공 | B: 해설에서 아래로 열린 `−(x−4)²`와 꼭짓점 `(4,0)` 결속 | 축 `x=4`, 꼭짓점 `(4,0)`, 아래로 열림 (①) |
| 18 | E: 기존 `q18-problem.svg`에 꼭짓점·y절편이 시각 제공됨 | B: 풀이에서 꼭짓점형 계수 `a=2`와 점 `(0,5)`를 실제 곡선에 결속 | `5=4a−3` ⇒ `y=2x²−8x+5` (②) |
| 19 | E: 두 지정점이 문제 문장에 명시됨 | B: 해설에서 곡선의 두 점 `(1,0),(-2,-9)`을 표시해 대입 관계 시각화 | `a=5,b=−9`, `a−b=14` (①) |
| 20 | E: 원본 `q20-problem.svg`에 주탑·포물선·수직 케이블이 이미 있음 | B: 해설에서 교량 400m·높이 40m를 `y=x²/1000`, `x=100`의 길이 10으로 결속 | `40=a·200²` ⇒ `a=1/1000`, 케이블 `10m` (②) |
| 21 | E: 곱셈 전개와 A,B,C 계수 비교의 서술형 | E: 도형이 아닌 전개 과정 자체를 평가; 세 항 계수 비교면 충분 | `A=15,B=14,C=−8` ⇒ `A−B−C=9` |
| 22 | E: 수식 `√(75²−25²)`와 지정 인수분해 방식 완결 | E: `75²−25²=(75−25)(75+25)`만 보이면 됨 | `√5000=50√2` |
| 23 | E: 기존 `q23-problem.svg`가 24×18 땅, 교차도로 두 폭 x와 면적 조건을 표현 | B: 풀이의 동치 영역 재배치로 `(24−x)(18−x)`와 `315m²`, 풀이값 x=3 결속 | `x²−42x+117=0`, 근 3·39 중 `0<x<18` ⇒ `x=3m` |
| 24 | E: 두 축 평행이동은 문장 수치 4·3으로 완결 | B: 원포물선과 평행이동 포물선을 독립 곡선으로 비교 | `−2(x−4)²+3=−2x²+16x−29`, 합 `−15` |

### 22 팔마중 (25문항·50축)

| 번호 | P축 개별 판정·사유 | S축 개별 판정·사유 | 독립 계산·정답 대조 |
|---|---|---|---|
| 01 | E: 보기 방정식에서 이차항 소거 여부만 확인 | E: ②에서 같은 `x²`를 지워 일차식 도출, 시각화 불필요 | `5+x²=x²−2x` ⇒ `2x+5=0` (②) |
| 02 | E: 두 방정식의 공통근을 묻는 순수 식 문제 | E: 각 근집합 교집합 `{−2}`만 산출하면 충분 | `A=−2`, `2A−6/A=−1` (③) |
| 03 | E: 완전제곱형 근을 비교하는 대수 문제 | E: 대칭 중심과 반경 비교로 p,q 추출 가능 | `p=−2,q=9·5=45`, 합 `43` (①) |
| 04 | E: 한 근과 다른 근·계수의 관계를 묻는 문항 | E: 근의 합 2, 주어진 근−3으로 나머지5를 구함 | `a=−15`, 다른 근 `5`, 합 `−10` (④) |
| 05 | E: 인수분해형 근 계산만 필요 | E: 두 정수의 합·곱으로 풀이 완결 | `(x+6)(x−1)=0` ⇒ `−6,1` (②) |
| 06 | E: 지정된 두 근으로 계수 비교 | E: `3(x+1)(x−2)` 확장 과정이면 충분 | `a=−3,b=−6`, `a−b=3` (④) |
| 07 | E: 중근·완전제곱 판별식이 핵심 | E: `x²−3x−10−a=0` 판별식 영으로 산출 | `x=3/2,a=−49/4`, 합 `−43/4` (③) |
| 08 | E: 근의 공식에 주어진 기호 비교 문제 | E: 판별식과 분자상수 대조로 충분 | `A=3,B=−1`, 합 `2` (①) |
| 09 | E: 판별식이 정수 제곱인지 찾는 수론적 계산 | E: `41−8a∈{25,9,1}`만 열거, 차트 불필요 | 자연수 `a=2,4,5`, 합 `11` (⑤) |
| 10 | B: 별도 원본 SVG 없이 화단 10×6·바깥 폭 x·길 넓이 36을 실제 영역·치수로 표현; 학생에게 x 값 숨김 | B: 12×8 바깥·10×6 안쪽으로 도로 넓이 36, 해설에서 x=1 표시 | `(10+2x)(6+2x)−60=36` ⇒ `x=1m` (②) |
| 11 | E: 다섯 함수의 계수 절댓값 비교를 묻는 식 선택 | E: 음수 중 절댓값 최소 `−1/3`만 대조 | 가장 넓은 아래로 열린 그래프 `a=−1/3` (①) |
| 12 | E: 한 이차함수의 단조 구간을 말로 고르는 문제 | E: `x<0`에서 x가 증가하면 y가 감소하는 성질로 충분 | `y=x²/4`는 음의 x구간에서 감소 (⑤) |
| 13 | E: 주어진 x축 대칭과 통과점이 말로 완결 | B: 원함수 `4x²`·대칭 `−4x²` 및 점 `(2,−16)`을 별도 곡선으로 표시 | `k=−4·2²=−16` (①) |
| 14 | E: 꼭짓점의 y좌표가 0인지 보기식만 비교 | E: 제곱식의 상수항 0 여부만 보면 되는 복수 선택 | ① `−2(x+3)²`, ③ `(x−1/3)²` (①·③) |
| 15 | E: 함수식의 제곱항 계수를 보고 평행이동 가능성 판정 | B: `−3x²`와 `−3(x−2)²+5`를 쌍곡선 아닌 정확한 두 포물선으로 비교 | 최고차항 `−3` 유지하는 ⑤ |
| 16 | E: 기존 `q16-problem.svg`에 두 포물선 꼭짓점 A,B와 선분 AB가 있음 | B: S에서 두 곡선과 A(−2,0),B(4,0)·실제 AB 선분을 추가 | `A(−2,0),B(4,0)` ⇒ `AB=6` (③) |
| 17 | E: 1차·상수 계수를 완전제곱식으로 바꾸는 문제 | B: S에서 `−4(x−2)²+5`와 꼭짓점(2,5)를 그래프로 표시 | `a=−4,m=2,n=5`, 합 `3` (⑤) |
| 18 | E: 곡선의 축·근·최솟값은 식에 주어짐 | B: S에서 근 `(−7,0),(−1,0)`, 꼭짓점 `(−4,−9)`을 동시에 표시 | `(x+4)²−9` ⇒ 옳은 설명 ④·⑤ |
| 19 | E: 방향·꼭짓점 위치·y절편 부호라는 세 정성 조건 | E: `a<0`, 축 `−b/(2a)>0`에서 `b>0`, `c>0`; 특정 임의 곡선 오히려 답 왜곡 | 부호 `(−,+,+)` (②) |
| 20 | E: 축과 두 x절편 사이 거리로 근을 산출하는 문장 조건 | B: 실제 축 x=2, 근 −1·5와 곡선 `−x²/2+2x+5/2`를 결속 | `a=1,b=5/2`, `ab=5/2` (④) |
| 21 | E: 원점 O·점 A(4,0)와 꼭짓점 P 정의가 문장에 있음 | B: S에서 O,A,P 및 삼각형 OPA 세 변·실제 채움 영역을 곡선과 함께 구성 | `a=−1,P(2,−1)`, 삼각형 넓이 `4·1/2=2` (④) |
| 22 | E: 제곱근법·완전제곱식법 각각 지정한 순수 방정식 | E: 지정 풀이법 문장·식 전개로 완결, 그래프는 채점 핵심 아님 | `(1) ±√7`; `(2) x=−2±√7` |
| 23 | E: 근의 합·곱으로 새로운 방정식 작성하는 대수 서술 | E: `M=4,N=−7`에 1 더한 새 근 5,−6의 곱·합 계산이면 충분 | `x²+x−30=0` |
| 24 | E: 기존 `q24-problem.svg`에서 x=3 축과 (5,0) 점 및 포물선 제공 | B: S에서 꼭짓점(3,3), 점(5,0) 및 `−3/4(x−3)²+3` 결속 | `p=3,q=3` |
| 25 | R: 원문이 좌표평면에 그래프 개형을 나타내라 요구하나 원본 P SVG 없음; x=2 축·주어진 (0,−4) 점만 그리고 답 포물선·접점 숨김 | R: 원문이 완성 그래프·꼭짓점·함수식의 서술형을 요구하므로 해설 S에는 완성 곡선 필요 | `V(2,0), a=−1`, `y=−(x−2)²=−x²+4x−4` |

**BLOCKED 0**: 전 49문항의 정답 번호·서술 정답을 독립 전개/대입/판별식/근과 계수/기하식으로 재풀이했다. 원문 누락·수학 모순·중복 정답·학생 SVG 텍스트의 명시적 정답 선노출은 현재 읽은 소스에서 확인되지 않았다. 이는 실제 신규 학생 화면 검증을 대신하지 않는다.

## 공식 실행형 plan 전체 경로 (22개)

전부 `geometry-equation` 공식 `capability`(`piecewise-polynomial-spike-v1`, `multi-curve-figure-v1`, `construction-spike-v1`)의 실제 실행형 JSON이다. 설명용 상태 JSON·레거시 EXEMPT를 포함하지 않았다. 작성·수정한 plan은 아래 두 공식 디렉터리에 한정한다. 문제 P의 미지 정답·완성 곡선은 제외하고, 풀이 S에만 계산 결과 및 보조점을 붙였다.

| 축 | 전체 파일 경로 |
|---|---|
| 이수10 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q10-solution.plan.json` |
| 이수12 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q12-solution.plan.json` |
| 이수15 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q15-solution.plan.json` |
| 이수16 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q16-solution.plan.json` |
| 이수17 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q17-solution.plan.json` |
| 이수18 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q18-solution.plan.json` |
| 이수19 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q19-solution.plan.json` |
| 이수20 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q20-solution.plan.json` |
| 이수23 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q23-solution.plan.json` |
| 이수24 S | `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q24-solution.plan.json` |
| 팔마10 P | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q10-problem.plan.json` |
| 팔마10 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q10-solution.plan.json` |
| 팔마13 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q13-solution.plan.json` |
| 팔마15 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q15-solution.plan.json` |
| 팔마16 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q16-solution.plan.json` |
| 팔마17 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q17-solution.plan.json` |
| 팔마18 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q18-solution.plan.json` |
| 팔마20 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q20-solution.plan.json` |
| 팔마21 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q21-solution.plan.json` |
| 팔마24 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q24-solution.plan.json` |
| 팔마25 P | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q25-problem.plan.json` |
| 팔마25 S | `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/q25-solution.plan.json` |

### 실제 엔진 그리기 필드와 원문 결속

- 원본 두 JS의 `questionBank[문항번호−1].content.includes(plan.sourceQuote)`를 각 plan마다 직접 실행: **22/22 일치**. 멀티라인 25번도 정확한 부분문자열 일치.
- 모든 `sourceConditions[].mappedTo` 경로를 `[i]` 배열 인덱스를 해석해 실제 JSON 객체에서 독립 조회: **111/111 필드 존재**, 없는 경로 **0**. `caption`이나 `sourceConditions` 자체를 그리기 실적으로 세지 않았다.
- 실질 엔진 소비 배열 요소 **196개**: `mathPlan.nodes`, `displayPoints`, `displaySegments`, `displayLines`, `displayCircles`, `planeMarks`의 각 마크, `graphPlan.pieces/curves/requiredPoints/overlays.points/lines/segments/polygons/guides/regions`의 **개별 엔트리**를 합계. 같은 점의 기하 노드와 표시 참조는 명세상 별도 소비 필드로 각각 계산하며, 수학적으로 서로 다른 점이 196개라는 주장은 아니다. 축별 원자료·대응 필드는 위 22개 JSON의 `sourceConditions`에 전경로 제공.
- 계수·좌표 자체도 별도 수학 검산: 이수10 `40t−5t²`, 12 `−x²` 대 `−2x²/5`, 15 `−2x²`, 16 `−x²/2+11`, 17 `−(x−4)²`, 18 `2(x−2)²−3`, 19 `x²+4x−5`, 20 `x²/1000`, 23 `21×15=315`, 24 `−2(x−4)²+3`; 팔마10 `12×8−10×6=36`, 13 `±4x²`, 15 평행이동, 16 꼭짓점 A/B, 17 `−4(x−2)²+5`, 18 `(x+4)²−9`, 20 `−(x+1)(x−5)/2`, 21 `x²/4−x`와 △OPA, 24 `−3(x−3)²/4+3`, 25 `−(x−2)²`.
- 이수20 S의 `graphPlan.overlays.segments`는 주탑 두 개·가로 다리·수직 케이블을 실제 그리며, 팔마16 S는 AB 선분, 팔마21 S는 삼각형 세 변과 영역을 실제 그린다. 이수23 S는 평면 `mathPlan.nodes`·길이 마크·315m² 영역, 팔마10 P/S는 화단·길의 안팎 두 영역 및 폭 치수선을 소비한다. 팔마25 P는 좌표축·x=2 보조축·원문 `(0,−4)` 라벨만 소비하며, 미지 접점이나 포물선 계수는 노출하지 않는다.
- **DRAWN_FEATURE_PARITY 상태**: 원문 수학 피처와 엔진 소비 *계획 데이터*의 정적 대응은 위와 같이 확인. **신규 SVG 결과물을 직접 보며 비교하는 시각 parity는 NOT_RUN**이다. 원본 SVG의 피처 조사와 역변환 검산은 아래 별도 결과이며 이 둘을 혼동하지 않는다.

## 원본 학생용 SVG 7개 실제 XML·좌표 역변환

원본 각 SVG를 직접 XML 파싱하여 `title`·`desc`의 정답 직접 노출을 조사하고, 축선 원점·틱·점 픽셀에서 `x=(px−ox)/sx`, `y=(oy−py)/sy`를 역산했다. 아래 개수는 **원본 SVG의 polyline 샘플 수**이지 신규 plan 렌더 결과가 아니다. 원문에 없는 S전용 보조 곡선·풀이 좌표·추론 치수와 원래 P의 시각 차이를 따로 적는다.

| 원본 SVG | 원본 그래프/표식과 좌표 역변환 | 수학 대응·의도적 변경 및 한계 |
|---|---|---|
| 이수12 `q12-problem.svg` | 두 곡선 샘플 **449+301=750점**; 기준 `−x²`, 예시 미지곡선 `−x²/2`; `ox=256,oy≈105.2483,sx=sy≈39.17931`; 최대 잔차 `1.86e−10` | P 예시의 미지 곡선은 해설 선택지 `−2x²/5`와 **계수가 다르다**. 주어진 폭·방향은 일치하며 S에서 올바른 후보계수를 의도적으로 새로 그린다. 이를 픽셀 완전 동일이라 주장하지 않음. |
| 이수17 `q17-problem.svg` | 곡선 **301점**, `−(x−4)²`, 꼭짓점 픽셀 `(266,72.5)`; `sx=58.5`, 함수와 곡선 일치하는 `sy≈19.6681`, 최대 잔차 `1.15e−10` | S는 꼭짓점 이름·계수 설명 추가, P 원본 그래프 방향·x=4 유지 |
| 이수18 `q18-problem.svg` | 곡선 **302점**, `2(x−2)²−3`; 꼭짓점 `(2,−3)`·주어진 점 `(0,5)` 두 표시; `sx=112,sy=56`, 최대 잔차 `3.7e−11` | P 원본 꼭짓점·통과점 정확. S의 `a=2`는 풀이 추가 |
| 이수20 `q20-problem.svg` | 곡선 **449점**, `y=x²/1000`, 좌우 타워 `(±200,40)`, 중심 `(0,0)`, x=100 케이블 10m; `ox=256,oy=130.4,sx=sy=0.92`, 최대 잔차 `7.1e−10` | P 원본 주탑 두 선·케이블 수직선 및 점/라벨을 확인. S에는 높이 10m·엔진 선분을 풀이 정보로 추가 |
| 이수23 `q23-problem.svg` | 실제 SVG의 직사각형 외곽 선·직각 마크·두 교차 도로·영역·24·18·x 표식 조사. 픽셀 단위 `15.5608953px/m`, 가로 `24m`, 세로 `18m`, 두 도로 밴드 폭 각 `3m`; 잔여 면적 직접 `315m²` | **의도적 그림 차이**: S는 교차 십자형을 좌하단 두 길로 동치 재배치해 남은 `21×15` 영역을 표시. 모양 자체 parity는 미충족·미검증; 면적 동치만 증명. P SVG는 `3` 숫자를 명시하지 않고 `x`로 표시하므로 숫자 정답 텍스트 선노출 없음. |
| 팔마16 `q16-problem.svg` | 두 곡선 **301+301=602점**, `(x+2)²`와 `(x−4)²`, 꼭짓점 `A(−2,0),B(4,0)` 및 원본 AB선; `sx=sy≈26.2857143`, 최대 잔차 `2.51e−10` | S에서 곡선·A/B·AB 선분(길이 6) 실제 필드로 구성. 정답 길이 추가는 S축에만 |
| 팔마24 `q24-problem.svg` | 곡선 **451점**, `−3(x−3)²/4+3`; 꼭짓점 `(3,3)`, 축 `x=3`, 점 `(5,0)`; `sx=sy≈69.3110192`, 최대 잔차 `5.1e−11` | S의 `p=q=3` 라벨은 풀이 전용. P 원본 축·점 일치 |

합계 곡선 픽셀 **2,855/2,855**를 원문 수학식 또는 해당 SVG에만 쓰인 예시곡선의 수식으로 검산했다. 최대 절대 함수값 잔차 **7.1×10⁻¹⁰**(부동소수 좌표 반올림 오차 수준). 7개 중 곡선 SVG 6개, 순수 기하 SVG 1개. 원본 7개 구조 검토 **7/7**. 원본 SVG가 없는 다른 P/S축을 원본 parity PASS라고 **기록하지 않는다**. 원본 점·축·선·영역·식별자와 S에서의 추가 곡선/점/선/치수는 위와 같이 따로 기록했으며, 신규 실제 출력 SVG 검증은 하지 못했다.

## 공식 두 lint 전수 및 렌더 직접 실행

대상: 위 공식 22개 `*.plan.json` **각각 실제 파일 경로 자체**를 `plan-lint.cjs`의 CLI 인자로 전달(`*.plan.json` 셸 확장으로 22개 실파일 인수). 계획 자체의 첫 shallow FAIL을 정점 `requiredPoints`, 정확한 분수계수, 차원 마크 `side`·`factRole`, 영역 fill 등으로 수정 후 **전수 재실행**했다.

| 실행 | OK/PASS | FAIL | SKIP | 종료 코드 | 설명 |
|---|---:|---:|---:|---:|---|
| `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <위 22개 실제 plan JSON 경로>` | **22** | **0** | **0** | 0 | 최종 버전 전수 정적 엔진 스키마 OK |
| `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <위 22개 실제 plan JSON 경로>` | **0** | **22** | **0** | 1 | 전 건 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf` ENOENT, 환경 의존성 BLOCKED. 계획 자체의 22개 렌더 PASS로 간주할 수 없음 |

직접 실행한 **정확한** 명령(실제 item JSON은 원본 이수10 `sourcePath`와 `ordinal:10`을 기록한 임시 JSON; 산출물은 repo 밖 `/tmp` 경로):

```bash
node archive/tools/geometry-equation/production/render-plan.mjs --item /tmp/apm3-plan-20261129/isu-q10-item.json --plan archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/q10-solution.plan.json --out /tmp/apm3-plan-20261129/render-isu-q10
```

- 첫 시도는 sparse checkout으로 누락됐던 `archive/engine.html`에서 `stage=measure`, `ARCHIVE_PREFLIGHT_FAIL`, 종료 코드 **1**. 이 원격 추적 파일을 SHA 그대로 sparse worktree에 재현해 동일 명령을 **재실행**했다. 원본을 변경한 것은 아니다.
- 최종 직접 재시도: `status=FAILED`, `stage=measure`, **`code=ARCHIVE_PREFLIGHT_FAIL`**, **종료 코드 1**, 세부 `browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`.
- `/usr/bin/chromium` 래퍼는 존재하나 `/usr/bin/chromium --version` 실행 시 `/usr/lib/chromium/chromium: not found`(종료 **127**). 실제 Chrome/Chromium 본체 부재. **RENDER_NOT_RUN**(측정 단계 전제 실패), 렌더 성공 0.
- 결과물 위치 `/tmp/apm3-plan-20261129/render-isu-q10/`: `attempts.jsonl` 로그 **있음**, `isu-q10-result.json` 진단 **있음**. 출력 `*-solution.svg` **없음**, `*-state.json` **없음**. Chrome 복구/설치나 비공식 엔진 우회는 하지 않음.
- 신규 **실제 SVG 점검 NOT_RUN**, **학생 화면 NOT_RUN**, **A4 인쇄 NOT_RUN**. 정적 lint/원본 SVG 역변환 결과를 렌더·화면·인쇄 PASS로 전용하지 않는다.

## 완료·큐 결정

- 수학·원문 감사 **49/49 완료**, P/S 정적 분류 **98/98 완료**, 공식 실행형 plan **22개 작성**, sourceQuote **22/22**, mappedTo **111/111**, 그림 소비 필드 **196개**, 원본 SVG **7개 조사**, 원본 곡선 샘플 **2,855/2,855** 역검산.
- 원문 `BLOCKED` **0**이나 full lint 환경 FAIL **22**, 렌더·실제 SVG·학생 화면·A4가 **NOT_RUN**. 따라서 **시험지 전체 완료 선언 보류**, **Windows 큐 체크 보류**. 상태를 억지로 완료라고 표시하지 않는다.
- Windows 큐: **미접근 / 상태 미확인 / 체크·변경 없음**.

## 정상 PR·원격 Git 증거

제작 PR 병합 직전 `git fetch origin main` 재확인: `origin/main=1f7e61e4362ef7fa9a7009897c2b04e7f187c47d` (착수 SHA와 동일). GitHub에서 열린 PR **88건을 다시 전수 열람**하고 각각의 실제 changed filenames를 다시 조회: **3,579경로**, 페이지·PR 조회 누락 **0**, 실패 **0**. 이번 두 JS·원본 SVG/이미지·레거시·공식 plan 두 디렉터리·본 문서에 대한 직접 변경 파일 충돌 **0**. PR 정상 생성·병합 뒤 제작 PR 번호/merge SHA 및 전체 변경 파일별 **로컬 Git blob SHA ↔ 최종 `origin/main` 대응 blob 실제 readback**은 동일 사이클 감사문서 보완 PR로 기록한다. 보호 규칙·리뷰·권한 제한을 우회하거나 main 직접 커밋하지 않는다.
