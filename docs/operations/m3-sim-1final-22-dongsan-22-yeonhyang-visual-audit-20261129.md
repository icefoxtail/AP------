# 중3 유사 1학기 기말 — 22 동산중·22 연향중 SVG production plan 전수 감사

- 감사일: 2026-11-29 (Asia/Seoul)
- 저장소: `icefoxtail/AP------`
- 착수 시 원격 `origin/main`: `ca1a164c3d619cddc58044dcf00781105ca3469b`
- 대상 원본: `archive/exams/similar/middle/m3/1final/22_동산중_1학기_기말_중3_유사.js` 및 `archive/exams/similar/middle/m3/1final/22_연향중_1학기_기말_중3_유사.js`
- 최신 JS 직접 평가: 동산중 **25문항**, 연향중 **21문항**, 합계 **46문항·92축(P/S)**.
- 최초 선정 당시 main `9986f89ce7869e9f2771235d5560904e8d2f7129` / 당시 열린 PR 89건·변경 경로 3,597건은 과거 증거로만 취급했다.
- 실제 착수 조사: 열린 PR **88건 전부**, 실제 changed-file 경로 **3,579건 전부**를 각 PR 파일목록 API로 수집(요청 누락·페이지 누락 **0**). 두 stem의 원본 JS, 연결 원본 SVG·이미지, 레거시 `_plans/`, 공식 `production/plans/<stem>/`, 이 문서 경로와 직접 충돌 **0건**. 당시 최신 원격 main Git tree의 두 공식 plan 디렉터리 각 **0개**. 두 원본은 기출 아닌 `archive/exams/similar/middle/m3/1final/` 소속이며 이미 처리한 정확한 파일 경로와 겹치지 않는다.
- 병합 준비 단계의 재검사: 원격 main이 `537eefefb4d6a2b7c5005d5267bb152e27f52a63`으로 이동했으나 신규 3개 경로는 다른 고등학교 사이클의 파일로서 충돌하지 않았다. 갱신한 최신 main으로 작업 브랜치를 fast-forward. 열린 PR **89건**, 변경 파일 **3,594건**을 각 PR 전수 재수집하여 요청 오류·페이지 누락 **0**, 대상 직접 충돌 **0**을 확인했다.
- 격리: 기존 main 체크아웃을 유지하고 별도 worktree `/tmp/apm3-plan-20261129/wt-dongsan` 및 브랜치 `work/m3-sim-1final-22-dongsan-yeonhyang-20261129` 사용. 원본 JS·SVG·이미지, 레거시 plan, 배정 외 시험지, Windows 큐는 변경하지 않았다.
- 직접 참조한 규칙: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `visual-svg.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, `outcome-method-review.md`, geometry-equation `production/AUTHOR_GUIDE.md`.

## 판정 기준과 집계

P는 학생용 문제축, S는 풀이축. **REQUIRED**=원문 이해에 도형 필수, **BENEFICIAL**=그림이 풀이·개념 이해를 실질 보조, **EXEMPT**=실제 도형의 교수적 이익이 낮고 수식·텍스트로 충분, **BLOCKED**=원문·SVG에 해결 전제의 오류·누락·답 선노출. 두 축을 별도 판정했다.

| 시험지 | 문항 | 축 | REQUIRED | BENEFICIAL | EXEMPT | BLOCKED |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 동산중 | 25 | 50 | 0 | 6 | 44 | 0 |
| 연향중 | 21 | 42 | 1 | 8 | 33 | 0 |
| **합계** | **46** | **92** | **1** | **14** | **77** | **0** |

**원문 BLOCKED 0건**은 이 범위에서 독립 검산한 결과이며, 학생 화면·렌더·A4까지 완료했다는 뜻이 아니다. 동산 18·22의 '그림과 같이'는 원본 SVG가 없지만 필요한 길이·넓이/원점·통과점이 텍스트에 모두 제공되어 답이 유일하다. 원문에 없는 그림을 복원한 것처럼 주장하지 않고 P축에 교육용 구성도를 별도 도입했다.

## 동산중 25문항 — P/S 독립 판정과 수학 재풀이

각 EXEMPT 셀은 해당 축 고유의 이유이다. 마지막 열은 원문의 답을 독립 계산한 값 또는 충분한 대수 근거이다. P와 S가 모두 EXEMPT여도 사유를 축별로 명시했다.

| 문항 | P축 | S축 | 독립 재풀이·정답 확인 |
| --- | --- | --- | --- |
| D01 | **EXEMPT**: `x²+3x−28` 계수 비교만 묻고 도형 자료가 없다. | **EXEMPT**: `(x+7)(x−4)` 전개로 합을 바로 증명할 수 있다. | 인수 합 `7−4=3`, ②. |
| D02 | **EXEMPT**: 곱 `−12`의 정수인수쌍을 판별하는 문항이다. | **EXEMPT**: `(±1,∓12),(±2,∓6),(±3,∓4)` 나열이 완결된 풀이이다. | 가능한 합 `±11,±4,±1`, 불가능 6, ④. |
| D03 | **EXEMPT**: `x−4` 치환 인수분해로 해결한다. | **EXEMPT**: 임의 직선·면적 그림은 두 일차식 합의 원리를 드러내지 못한다. | `t²−3t−4=(t−4)(t+1)` → `2x−11`, ①. |
| D04 | **EXEMPT**: 가로 `3a−4`와 넓이 다항식의 나눗셈이 핵심이다. | **EXEMPT**: 직사각형 그림은 미정 기호의 수식 나눗셈에 정보를 더하지 못한다. | `6a²+7a−20=(3a−4)(2a+5)`, 세로 `2a+5`, ⑤. |
| D05 | **EXEMPT**: `x+3y` 치환 식의 기호 연산이다. | **EXEMPT**: `2t²−t−3=(2t−3)(t+1)`을 쓰면 충분하다. | `A=x+3y+1`, ③. |
| D06 | **EXEMPT**: 방정식 차수에 관한 계수 `2a−10`의 영 여부다. | **EXEMPT**: 계수 영·비영 조건만으로 필요충분성을 보인다. | `2a−10≠0` → `a≠5`, ②. |
| D07 | **EXEMPT**: 각 근의 원방정식 대입으로 값이 고정된다. | **EXEMPT**: `2(p²+3p)−(3q²−q)` 식 변형이 시각 자료보다 직접적이다. | `2·4−2=6`, ④. |
| D08 | **EXEMPT**: 두 식의 공통 인수 `x−4`를 찾는 문제다. | **EXEMPT**: 근집합의 교집합을 숫자로 명확히 보인다. | `{4,−3}∩{4,−3/2}={4}`, ①. |
| D09 | **EXEMPT**: 인수분해 후 두 근 대소 비교이다. | **EXEMPT**: `(4x−1)(x+2)`에서 정렬·대입이 완결된다. | `a=1/4,b=−2,4a−b=3`, ⑤. |
| D10 | **EXEMPT**: 중근의 완전제곱식 두 부호를 확인한다. | **EXEMPT**: `(x±5)²`의 계수 대응만 필요하다. | `(k,x)=(−7,5),(13,−5)`, 보기 ③. |
| D11 | **EXEMPT**: 두 근으로 이차다항식 계수를 복원한다. | **EXEMPT**: `(x+2)(4x−3)` 전개가 답 검증이다. | `4x²+5x−6` → `a+b=−1`, ②. |
| D12 | **EXEMPT**: 완전제곱식의 상수 이동만 요구한다. | **EXEMPT**: `(x−4)²=19` 변형으로 p,q가 즉시 정해진다. | `p+q=4+19=23`, ④. |
| D13 | **EXEMPT**: 켤레 두 근의 합·곱만 읽으면 된다. | **EXEMPT**: `(x−4)²−7=0` 전개로 계수 검증을 끝낸다. | `x²−8x+9=0` → `a+b=1`, ①. |
| D14 | **EXEMPT**: 근의 공식에 대한 산술 계산이 목적이다. | **EXEMPT**: `2x²−6x+3=0`의 판별식 `12`로 충분하다. | `x=(3±√3)/2` → `2+3+3=8`, ⑤. |
| D15 | **EXEMPT**: 실근의 개수는 제곱식 우변 부호로 결론난다. | **EXEMPT**: `(x−4)²=k+11>0`만으로 근 둘을 증명한다. | `k>−11`, ③. |
| D16 | **EXEMPT**: 연속 짝수 세 개의 식 세우기가 목표이다. | **EXEMPT**: `n²=8n+20`의 양의 짝수 해 판별에 도형 필요 없다. | `n=10` → 8+10+12=30, ②. |
| D17 | **EXEMPT**: 학생 수와 개당 사탕 수의 곱 관계이다. | **EXEMPT**: `n(n−2)=120`의 양의 정수해가 직접적이다. | `(n−12)(n+10)=0` → 12명, ④. |
| D18 | **BENEFICIAL**: 담장 한 변을 열어 둔 철망 세 변·길이 24·면적 70을 도식으로 구분한다. | **BENEFICIAL**: 가능한 두 세로 길이와 면적 함수의 두 교점을 그래프로 보인다. | `x(24−2x)=70` → `x=5,7`(둘 다 유효), 합 12, ①. |
| D19 | **EXEMPT**: 선택지의 함수 차수를 식으로 판별한다. | **EXEMPT**: `y=3x²+5x−2`만이 이차식이라는 계수 검사로 충분하다. | 유일한 이차함수 ⑤. |
| D20 | **EXEMPT**: `f(0),f(2)` 값 두 개의 단순 대입이다. | **EXEMPT**: 함수 그래프는 정수 대입 1+5의 산술보다 장황하다. | `f(0)=1,f(2)=5` → 6, ③. |
| D21 | **EXEMPT**: 폭 비교 명제가 보기 텍스트로 특정된다. | **BENEFICIAL**: `−3x²`와 `5x²`의 개형을 나란히 제시해 `|−3|<5`와 폭 관계를 확인한다. | `|−3|<|5|` → 앞쪽이 더 넓음, 틀린 보기 ②. |
| D22 | **BENEFICIAL**: 원점 꼭짓점, 알려진 (2,4), 미지 (−3,k)의 기하 위치만 보이고 k는 숨긴다. | **BENEFICIAL**: `y=x²`의 대칭 및 (−3,9)를 풀이 축에서 보인다. | `4=a·2²` → `a=1,k=9`, ①. |
| D23 | **EXEMPT**: 두 학생의 잘못 읽은 계수 구별은 순수 대수 추론이다. | **EXEMPT**: `(x+3)(x−6)` 상수항과 `(x+4)(x+3)` 일차항 수집에 도형이 필요 없다. | 원식 `x²+7x−18`, `(x+9)(x−2)`. |
| D24 | **EXEMPT**: 두 이차방정식 사이 공유 근의 대입 문제이다. | **EXEMPT**: `x=−4` 대입 후 다른 근 `2`의 역대입이 충분하다. | `a=2,b=−2,a+b=0`. |
| D25 | **EXEMPT**: 학생 문제는 축대칭 곡선의 계수 부호와 통과점만으로 유일하다. | **BENEFICIAL**: 두 포물선을 한 좌표계에 놓아 x축 반사 관계와 풀이값을 보인다. | `a=4/3,b=12,ab=16`. |

## 연향중 21문항 — P/S 독립 판정과 수학 재풀이

Y11·Y12·Y18·Y19에는 **원본 학생용 SVG 4개가 이미 존재**한다. P축 EXEMPT는 그 원본을 다른 제작 SVG로 중복·대체하지 않는다는 뜻이며, 기존 그림의 정확성은 별도 원본 검산 표에 남겼다.

| 문항 | P축 | S축 | 독립 재풀이·정답 확인 |
| --- | --- | --- | --- |
| Y01 | **EXEMPT**: 여섯 식의 차수 판별은 항의 상쇄·분모 확인이다. | **EXEMPT**: 이항 정리 후 ㄷ은 일차, ㅂ은 유리식이라는 증명에 그림 불필요하다. | ㄱ·ㄴ·ㄹ·ㅁ은 이차, ㄷ은 `−4x−2=0`, ㅂ은 분모 `x²`, ③. |
| Y02 | **EXEMPT**: `x²` 계수의 소거 여부에 대한 매개변수 판정이다. | **EXEMPT**: `(a−4)(a+3)≠0`로 차수를 판단한다. | `a≠4,−3`, 보기 ④(4). |
| Y03 | **EXEMPT**: 근 3을 대입해 매개변수를 정하는 방정식이다. | **EXEMPT**: `a=2` 후 인수분해는 수식만으로 완결된다. | `2x²−5x−3=(2x+1)(x−3)` → 다른 근 `−1/2`, ②. |
| Y04 | **EXEMPT**: 완전제곱식으로 바꾸는 등식 변형이다. | **EXEMPT**: `(x+2)²=9`에서 p,q를 직접 읽는다. | `pq=2·9=18`, ①. |
| Y05 | **EXEMPT**: 이차방정식 근의 공식과 제곱근 항 비교이다. | **EXEMPT**: `(−3±√(9−2A))/2` 형태 비교가 직접적이다. | `B=−3,A=−2,A−B=1`, ③. |
| Y06 | **EXEMPT**: 중근 조건은 상수항이 `(−12/2)²`인지 판정한다. | **EXEMPT**: `4a−8=36`으로 계산을 끝낸다. | `a=11`, ①. |
| Y07 | **EXEMPT**: 다섯 식의 차수를 판별하는 문항이다. | **EXEMPT**: `y=5x`만 일차이고 다른 보기에는 `x²`항이 있다. | 유일한 비이차함수 ②. |
| Y08 | **EXEMPT**: `−4x²` 개형의 성질을 문장으로 판단한다. | **EXEMPT**: `x<0`에서 증가 여부를 부호로 판별할 수 있다. | `−4x²`는 왼쪽에서 증가, ⑤. |
| Y09 | **EXEMPT**: 여섯 함수의 `x²`계수 부호 짝짓기이다. | **EXEMPT**: 대칭조건 `a`와 `−a`를 수치로 대응한다. | ㄴ `−2x²`, ㄹ `2x²`, ③. |
| Y10 | **EXEMPT**: 여섯 계수 중 절댓값 최대를 고른다. | **EXEMPT**: `5,2,1,2,1/4,1/5`의 대소 비교가 핵심이다. | `|a|` 최대 5인 ㄱ, ①. |
| Y11 | **EXEMPT**: 원본 SVG에 두 포물선과 두 통과점이 이미 제공된다. | **BENEFICIAL**: (1,6),(3,3)에서 서로 다른 계수·폭을 그래프로 해설한다. | `a=6,b=1/3,ab=2`, ④. |
| Y12 | **EXEMPT**: 원본 SVG가 두 곡선, `x=2`, A/B/C의 순서를 이미 제공한다. | **REQUIRED**: `AB=3BC`는 같은 수직선 위 세 교점의 선분 관계이므로 풀이 도형을 명시한다. | `A=(2,16),B=(2,4a),C=(2,0)`; `16−4a=12a` → `a=1`, ④. |
| Y13 | **EXEMPT**: 함수식 계수 비교만으로 평행이동 여부를 판단한다. | **BENEFICIAL**: `(0,0)→(2,5)` 꼭짓점 평행이동과 동일 계수를 두 곡선으로 나타낸다. | `y=(2/3)(x−2)²+5`인 ③. |
| Y14 | **EXEMPT**: 점 `(m,−18)` 대입으로 m값을 구할 수 있다. | **BENEFICIAL**: 평행이동한 포물선과 수평높이 `−18`의 교점 두 개를 표시한다. | `(m−3)²=9` → `m=0,6`, 합 6, ⑤. |
| Y15 | **EXEMPT**: 제2사분면의 꼭짓점 부호, 아래로 볼록 조건이다. | **EXEMPT**: `a>0,p<0,q>0`의 세 부등식이 완전한 논증이다. | (양·음·양), ②. |
| Y16 | **EXEMPT**: `2x²−5`의 대칭축·꼭짓점을 식으로 읽는다. | **EXEMPT**: 축 `x=0` 및 계수 부호·절댓값 판정은 텍스트로 충분하다. | y축 대칭, ①. |
| Y17 | **EXEMPT**: 선택지의 점·축·교점의 참거짓을 대수로 검증한다. | **BENEFICIAL**: `−(x−3)²+4` 개형·꼭짓점(3,4)·y절편(0,−5)를 표시한다. | `y(0)=−5`와 잘못 진술한 ⑤ 비교, ⑤. |
| Y18 | **EXEMPT**: 원본 SVG에 실제 두 영점·y절편·포물선이 이미 있다. | **BENEFICIAL**: 세 점과 근-인수 형태에서 복원한 새 곡선 풀이를 보인다. | `−16=a(4)(−2)` → `a=2,b=4,c=−16`, 합 `−10`, ②. |
| Y19 | **EXEMPT**: 원본 학생용 SVG에 ABCD, 이동점 P/Q 및 길이 표시가 있다. | **BENEFICIAL**: 풀이의 첫 발생 시각 `t=6`에서 `PB=8,BQ=12`인 삼각형을 별도로 그린다. | `(14−t)t=48` → `t=6,8`; 첫 시각 6초. |
| Y20 | **EXEMPT**: 주어진 (3,−3)과 x축 대칭 조건의 대수 대입으로 충분하다. | **BENEFICIAL**: 두 반사 포물선과 (3,−3),(6,12)를 동시에 제시한다. | `a=−1/3`, 반사계수 `1/3` → `k=12`. |
| Y21 | **EXEMPT**: 완전제곱식으로 고치고 성질을 서술하는 서답형이다. | **BENEFICIAL**: (2,3) 꼭짓점과 축 양쪽 증가·감소 구간의 포물선을 보인다. | `y=−(x−2)²/2+3`, 축 `x=2`; `x<2` 증가, `x>2` 감소. |

## 공식 실행형 계획 전수 명세

모든 경로는 저장소 루트 기준이며 **총 15개**이다. 아래 표에서 `D`=`archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/`, `Y`=`archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/`이다. 표의 접두어와 파일명을 결합하면 각각의 **실제 전체 경로**이며, 레거시 `_plans/`나 상태 보고 JSON은 집계하지 않는다.

그리기 필드 수는 그림에 실제 영향을 주는 엔진 소비 항목의 인스턴스 수이다. `mathPlan.nodes`, `displaySegments/Lines/Circles`, `planeMarks.dimensions/pathLabels/regions/textLabels/angles`, `graphPlan.pieces/curves/requiredPoints/overlays.points/lines/segments/regions`를 합산하며, `displayPoints`의 중복 참조, 캡션, 접근성 설명, 원문 메타데이터는 세지 않는다.

| 접두어/실제 파일명 | 축·목적 | 엔진에 결속한 주요 수학조건·점·선·영역 | 실제 그리기 필드 | mappedTo |
| --- | --- | --- | ---: | ---: |
| D/`q18-problem.plan.json` | P, 담장-철망 직사각형 | `mathPlan.nodes` 담장·꼭짓점, `displaySegments` 세 철망 변, `planeMarks` 길이 24·미지 x·면적 70 영역 | 14 | 10 |
| D/`q18-solution.plan.json` | S, 두 해와 면적함수 | `graphPlan.pieces` `y=24x−2x²`, `overlays.points` (5,70),(7,70) 등과 꼭짓점 (6,72) | 5 | 4 |
| D/`q21-solution.plan.json` | S, 계수 절댓값과 폭 | `graphPlan.curves` `−3x²`, `5x²` | 2 | 2 |
| D/`q22-problem.plan.json` | P, 알려진 점과 미지 점 | `graphPlan.curves` 원점 꼭짓점 포물선, `overlays.points` (2,4); 미지 `k`는 어떤 라벨에도 쓰지 않음 | 2 | 2 |
| D/`q22-solution.plan.json` | S, 값을 구한 포물선 | `graphPlan.pieces` `x²`, `requiredPoints` 원점·(2,4), `overlays.points` (2,4),(−3,9) | 5 | 3 |
| D/`q25-solution.plan.json` | S, x축 반사 | `graphPlan.curves` `±(4/3)x²`, 통과점 (3,−12),(3,12) | 4 | 3 |
| Y/`q11-solution.plan.json` | S, 좁고 넓은 포물선 | `graphPlan.curves` `6x²`, `x²/3`, 점 (1,6),(3,3) | 4 | 4 |
| Y/`q12-solution.plan.json` | S, 선분비 | `graphPlan.curves` `4x²`, `x²`, `overlays.lines` `x=2`, A(2,16), B(2,4), C(2,0) | 6 | 6 |
| Y/`q13-solution.plan.json` | S, 평행이동 | `graphPlan.curves` `(2/3)x²`, `(2/3)(x−2)²+5`, 꼭짓점 (0,0),(2,5) | 4 | 4 |
| Y/`q14-solution.plan.json` | S, 평행이동·두 교점 | `graphPlan.pieces` `−2(x−3)²`, (0,−18),(6,−18), 꼭짓점 (3,0) | 5 | 4 |
| Y/`q17-solution.plan.json` | S, 축·절편 | `graphPlan.pieces` `−(x−3)²+4`, 꼭짓점 (3,4), y절편 (0,−5) | 5 | 2 |
| Y/`q18-solution.plan.json` | S, 세 교점으로 식 복원 | `graphPlan.pieces` `2x²+4x−16`, (−4,0),(2,0),(0,−16), 꼭짓점 (−1,−18) | 6 | 4 |
| Y/`q19-solution.plan.json` | S, 직사각형 안의 직각삼각형 | `mathPlan.nodes` A/B/C/D/P/Q, `displaySegments` 7개, `planeMarks` AD24/CD14/PB8/BQ12·면적48·∠B=90° | 20 | 11 |
| Y/`q20-solution.plan.json` | S, 반사된 두 포물선 | `graphPlan.curves` `−x²/3`, `x²/3`, (3,−3),(6,12) | 4 | 4 |
| Y/`q21-solution.plan.json` | S, 꼭짓점 형식 | `graphPlan.pieces` `−x²/2+2x+1`, `requiredPoints` (2,3), (0,1),(4,1) | 5 | 3 |
| **계** | **15개** | 공식 제작 경로 두 디렉터리만 | **91** | **66** |

### 원문 조건과 JSON 소비 필드 대조

- 최신 두 원본 JS의 `questionBank` 46개 각각 `content`·`choices`·`answer`·`solution`을 독립 검토했다. 위 표의 **46/46 문항 재풀이**, 답·해설 불일치 **0건**. P축 S축 판정 92/92.
- 공식 계획 **15/15**의 `sourceQuote`가 대응하는 `questionBank[ordinal−1].content`의 **정확한 부분문자열**인지 검사했다(일치 **15/15**, 불일치 **0**).
- `sourceConditions[].mappedTo` 대상 **66개**를 JSON 객체의 실제 경로로 역참조했다(존재 **66/66**, 부재 **0**). 동일 계수 필드를 서로 다른 조건이 공유한 경우 각각의 결속 관계를 따로 검증했다.
- 이 66개가 실제 기하를 소비하는 `mathPlan.nodes[].args.coordinates`, `displaySegments`, `planeMarks`, `graphPlan.curves/pieces[].coefficients`, `graphPlan.requiredPoints`, `graphPlan.overlays`를 참조하는지 확인했다. 단지 `sourceConditions`/`caption`/`accessibilityDescription`만 작성한 항목을 실행형 계획으로 인정하지 않았다.
- 독립 계산은 각 계획의 계수 다항식에 모든 `graphPlan.overlays.points`·`requiredPoints`의 좌표를 직접 대입하여 **36개 점-곡선 정합성**을 확인하고, `mathPlan.nodes`와 길이·직각·영역 등의 **7개 독립 평면 조건**을 비교했다. 수치 불일치 **0**. Y12의 `x=2`에서 높이 16/4/0과 AB:BC=12:4=3:1, Y19의 `PB=8,BQ=12`·넓이48을 별도로 확인했다.
- 학생용 P 2개(D18·D22)의 텍스트·라벨·접근성 설명·캡션에 해답 `x=5,7`, `k=9`를 노출하지 않았고, `factRole` 미지수 표식은 해답값을 명시하지 않는다. 풀이에서 계산한 정답과 보조좌표는 S축에 사용했다. 기존 학생용 원본 SVG 네 개에서도 `title`·`desc`와 라벨 식별자를 점검했으며 답 자체의 명시적 선노출은 확인되지 않았다.

## 원본 SVG 4개·원문·새 계획 간의 비교

원본 자산의 실제 경로는 모두 `archive/assets/images/22_연향중_1학기_기말_중3_유사/` 접두어 아래에 있다. 두 JS의 전 문항에서 참조·자산을 검사했고 동산중 25문항에는 비교 가능한 원본 SVG가 **0개**다. 원본 SVG 없는 축은 **원본 SVG parity PASS로 처리하지 않는다**.

| 원본 SVG 파일 | XML 구조·점·선·라벨 대응 | 픽셀 좌표 역변환과 독립 검산 | 의도적인 풀이축 차이 |
| --- | --- | --- | --- |
| `q11-problem.svg` | `viewBox=0 0 512 704`, x/y축, 2개의 포물선, 표시점 (1,6),(3,3), 곡선 식별자·`title/desc` 확인 | 원점 픽셀 (256,632), 단위 41.481481481px; 449+301=**750**개 polyline 점이 `y=6x²` 및 `y=x²/3`와 역변환 잔차 0 | 학생 원본에는 `y=ax²`·`y=bx²` 및 주어진 점만; 신규 S는 계산한 계수 6,1/3을 직접 표시 |
| `q12-problem.svg` | `viewBox=0 0 512 704`, 2곡선, `x=2` 수직선과 A·B·C의 상하 순서 및 x축 교점 확인 | 원점 (256,632), 단위 35px; 301+301=**602**개 곡선 점이 `y=4x²`와 `y=x²` 일치; A(2,16),B(2,4),C(2,0)에서 `AB=3BC` | 신규 S에 `a=1`인 둘째 곡선, 숫자 좌표·선분 비율 풀이를 추가 |
| `q18-problem.svg` | `viewBox=0 0 512 776`, 두 영점 (−4,0),(2,0) 및 y절편 (0,−16), 좌표 라벨·`title/desc` 확인 | 원점 (317.333333333,152), x단위 61.333333333px, y단위 30.666666667px; **303**개 곡선 점이 `2x²+4x−16`과 정확히 일치 | 신규 S에서 꼭짓점 (−1,−18)와 계수·도출 수치를 풀이에 명시 |
| `q19-problem.svg` | `viewBox=0 0 440 360`, 직사각형 A/B/C/D·이동점 P/Q·선분 PQ, 길이 AD24/CD14 라벨·`title/desc` 확인 | A(48.868978196,97.998022656), B(48.868978196,262.001977344), C(330.018614804,262.001977344), D(330.018614804,97.998022656), 단위 11.714568192px/cm → AD24/CD14. 원본 P·Q 위치는 AP=3/BQ=6으로 속력 1:2에 일치 | 신규 S는 원본 임의 시점 t=3의 장면을 그대로 복제하지 않고, 처음 면적48인 **t=6**의 장면 P(0,8),Q(12,0)을 의도적으로 추가. PB8/BQ12·∠B90°·색칠된 삼각형·면적48 표시 |
| **합계** | **원본 4개 XML 및 식별자 검토** | **곡선 1,655/1,655개 수학적 일치, 불일치 0** | 원본 그림은 절대 수정하지 않음 |

상기 검산은 **기존 원본 SVG의 직접 XML/픽셀 구조 조사**이다. 새 `*.plan.json`을 공식 엔진으로 실제 SVG 출력·화면에 올려 비교한 것은 아니다. 따라서 새 생산 SVG에 대한 `DRAWN_FEATURE_PARITY`는 **NOT_RUN (PASS 0건 주장하지 않음)**이다. 신규 S의 풀이값 라벨, 꼭짓점 보조점, 직사각형의 수치 치수선·직각 표식·색 영역은 위와 같이 의도적 추가이며, 원본 문제축에 대한 무단 교체가 아니다.

## 공식 lint 전수 결과

검사기: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`. 각각의 두 명령은 위 표의 `D/` 6개와 `Y/` 9개, 총 **15개 실제 파일명 경로**를 `m3_files` 배열로 넘겼으며, 디렉터리만 전달하지 않았다.

```bash
mapfile -d '' m3_files < <(find archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사 archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사 -name '*.plan.json' -type f -print0)
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow "${m3_files[@]}"
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs "${m3_files[@]}"
```

| 검사 | 실제 plan 총수 | PASS/OK | FAIL | SKIP | 종료/원인 |
| --- | ---: | ---: | ---: | ---: | --- |
| Shallow 전수 | 15 | **15** | **0** | **0** | 성공 |
| Full 전수 | 15 | **0** | **15** | **0** | 환경 BLOCKED: 모든 항목 `ENOENT .tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf`; 종료 코드 1 |

초기 lint에서 D22 S의 원점 requiredPoint 누락과 D18 S의 기하 overlay 충돌(`AXIS_FOLD_ELEMENT_IN_FOLD`)을 바로잡은 후 전체 파일을 다시 검사했다. 최종 full FAIL 15건은 모두 폰트 의존성 오류이고 **PASS로 바꾸어 기재하지 않는다**. 글꼴이 없어 전체 엔진 단계가 진행되지 않았으므로 렌더링·시각검사의 성공을 의미하지 않는다.

## 공식 렌더 직접 호출과 실제 상태

실제 item: `.tmp/render-y12-item.json` (내용: `dir=m3-22-yeonhyang-q12-solution`, `ordinal=12`, `sourcePath`는 해당 연향중 JS). 실제 plan: 위의 `Y/q12-solution.plan.json`. 실행 명령:

```bash
GEOMETRY_BROWSER_EXECUTABLE=/usr/bin/chromium node archive/tools/geometry-equation/production/render-plan.mjs --item .tmp/render-y12-item.json --plan archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q12-solution.plan.json --out .tmp/render-y12-out
```

- 출력 JSON: `status=FAILED`, `stage=measure`, `code=ARCHIVE_PREFLIGHT_FAIL`, 명령 **종료 코드 1**.
- `/usr/bin/chromium` 래퍼는 있지만 실제 실행 본체 `/usr/lib/chromium/chromium`이 없으므로 브라우저 기동이 **종료 코드 127**로 실패. 이는 계획 SVG의 실제 렌더 결과가 아니라 환경 preflight 실패다.
- 진단 파일 `.tmp/render-y12-out/m3-22-yeonhyang-q12-solution-result.json` 및 `attempts.jsonl`은 **생성**, 실제 SVG 파일 **없음**. `.tmp`는 임시 진단이며 PR 산출물로 포함하지 않는다.
- **렌더 RENDER_NOT_RUN**(직접 명령 실행은 했으나 브라우저 단계 진입 불가), 신규 실제 SVG 검증 **NOT_RUN**, 학생 화면 **NOT_RUN**, A4 인쇄 **NOT_RUN**.
- 완료 게이트: 현재 원문 BLOCKED는 **0**이나 full lint 환경 FAIL·렌더·학생 화면·A4 미검증이 남으므로 **두 시험지 전체 완료 선언과 Windows 큐 체크 보류**.
- Windows 큐: **미접근 / 상태 미확인 / 체크·변경 없음**.

## PR·원격 readback 및 다음 사이클 증거 (병합 후 기록)

- 병합 직전 원격 main SHA: `537eefefb4d6a2b7c5005d5267bb152e27f52a63` (최종 재확인 대상).
- 병합 직전 열린 PR 전수·실제 변경 경로·신규 직접 충돌: **89 PR / 3,594 경로 / 누락 0 / 대상 충돌 0** (병합 직전 최종 재확인 대상).
- 제작 PR 및 병합 SHA: **후속 기입**.
- 문서 증거 보완 PR 및 병합 SHA: **후속 기입**.
- 최종 원격 main: **후속 기입**.
- 고유 변경 파일: 공식 plan 15개 + 감사 문서 1개 = **16개**(다른 파일 변경 금지).
- 로컬 Git blob SHA와 원격 main의 **경로별** Git blob 읽기 비교: **병합 후 수행 예정**.
- 다음 두 시험지 선정: 최종 원격 main·열린 PR 변경 경로를 다시 확인한 후 근거와 독립 인수인계 프롬프트를 **후속 기입**. 다음 두 시험지는 선정만 하고 계획 작성 금지.
