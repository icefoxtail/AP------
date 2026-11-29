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

- 병합 직전 최종 원격 main SHA: `99ec2e8c498cf9d954000ad2f1db78d9e8f89c98`. 제작 브랜치 시작 SHA는 `537eefefb4d6a2b7c5005d5267bb152e27f52a63`이고 중간 main 이동의 신규 변경 경로 15개는 타 고등학교 시험지이므로 직접 충돌 0건.
- 제작 PR 병합 직전 마지막 열린 PR 전수: **89 PR / 실제 변경 파일 3,595경로 / 파일목록 누락 0 / 다른 PR의 이번 stem·자산·감사 문서 직접 충돌 0** (본 제작 PR #3546의 16개 경로만 자기 변경).
- 제작 PR: [#3546](https://github.com/icefoxtail/AP------/pull/3546), 정상 squash 병합 SHA `a7db547fa18b7be0ede193b852417ede1b510c42`.
- 제작 병합 후 원격 main `a7db547fa18b7be0ede193b852417ede1b510c42` 직접 fetch·개별 blob readback 완료: 고유 파일 16, 직접 재읽기 16, SHA 일치 **16**, 불일치 **0**.
- 문서 증거 보완 PR 및 최종 원격 main SHA: 이 절을 보완하는 후속 정상 PR의 최종 결과는 별도 최종 실행 보고에도 기록.
- 고유 변경 파일: 공식 plan 15개 + 감사 문서 1개 = **16개**(다른 파일 변경 금지).
- 아래 표는 제작 로컬 commit `17632aa440bb1e558229eb969368f6ed092f71b7`의 `git rev-parse HEAD:<path>`와 제작 병합 직후 원격 `origin/main:<path>`의 Git blob을 **한 파일씩 `git cat-file blob ... | git hash-object --stdin`으로 다시 읽어** 비교한 결과이다.

| 고유 변경 파일 경로 | 로컬 blob SHA | 원격 readback blob SHA | 결과 |
| --- | --- | --- | --- |
| `archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/q18-problem.plan.json` | `07d14feac943624b2786607735751c2f709d4de3` | `07d14feac943624b2786607735751c2f709d4de3` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/q18-solution.plan.json` | `7c2f6ddc3b23731cf10dd1b6aa646553d7161acc` | `7c2f6ddc3b23731cf10dd1b6aa646553d7161acc` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/q21-solution.plan.json` | `b2a2d2a6b627e1a1a4129859674b04a76fd276b5` | `b2a2d2a6b627e1a1a4129859674b04a76fd276b5` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/q22-problem.plan.json` | `684967224ed2632d92887ea963c865eaaca689bd` | `684967224ed2632d92887ea963c865eaaca689bd` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/q22-solution.plan.json` | `3a7284e27c9cfbf9f7febd5070a6dba3db7da060` | `3a7284e27c9cfbf9f7febd5070a6dba3db7da060` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_동산중_1학기_기말_중3_유사/q25-solution.plan.json` | `0492bb39ab229793bc78a4f5c29754b47908e158` | `0492bb39ab229793bc78a4f5c29754b47908e158` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q11-solution.plan.json` | `1422a1eea2c2f62988290963b343fb74384fe729` | `1422a1eea2c2f62988290963b343fb74384fe729` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q12-solution.plan.json` | `79c132e124f0743ab005201fc66734cca87d5752` | `79c132e124f0743ab005201fc66734cca87d5752` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q13-solution.plan.json` | `fb93ecba92d9470d0f92a98a85f2ff2f54cecfd3` | `fb93ecba92d9470d0f92a98a85f2ff2f54cecfd3` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q14-solution.plan.json` | `d2f5f17400bf64e51f8d593f1dbcea9c8757f6b7` | `d2f5f17400bf64e51f8d593f1dbcea9c8757f6b7` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q17-solution.plan.json` | `dcd7453d43e330995790ea3a0fd9cdd46a2e6fc8` | `dcd7453d43e330995790ea3a0fd9cdd46a2e6fc8` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q18-solution.plan.json` | `06ff59c861a5c32bd140186e4d5c77f54591a6f1` | `06ff59c861a5c32bd140186e4d5c77f54591a6f1` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q19-solution.plan.json` | `fa2a9547ea7cf7d8ec11c340017f0886f3373c88` | `fa2a9547ea7cf7d8ec11c340017f0886f3373c88` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q20-solution.plan.json` | `56854c761b435f9db984c21112f4ca3e01fde23e` | `56854c761b435f9db984c21112f4ca3e01fde23e` | 일치 |
| `archive/tools/geometry-equation/production/plans/22_연향중_1학기_기말_중3_유사/q21-solution.plan.json` | `16065f14fa4f2e378ea2c7904e6f516dc8103dcc` | `16065f14fa4f2e378ea2c7904e6f516dc8103dcc` | 일치 |
| `docs/operations/m3-sim-1final-22-dongsan-22-yeonhyang-visual-audit-20261129.md` | `817fd07f0811c2cd23908d70fa334fefdd7a7f31` | `817fd07f0811c2cd23908d70fa334fefdd7a7f31` | 일치 |

## 그다음 1사이클 선정 (선정만; 제작 0개)

제작 병합 후 main `a7db547fa18b7be0ede193b852417ede1b510c42`의 Git tree를 확인하고, 열린 PR **88건**의 실제 changed-file 경로 **3,579건**을 각 PR별 전수 수집했다(누락·에러 **0**).

1. `archive/exams/similar/middle/m3/1final/22_이수중_1학기_기말_중3_유사.js` — 원격 원본 존재, JS id **24문항·48축**, 공식 `production/plans/22_이수중_1학기_기말_중3_유사/` **0개**, 원본·자산·레거시·공식 계획·감사 문서 관련 열린 PR 직접 충돌 **0**.
2. `archive/exams/similar/middle/m3/1final/22_팔마중_1학기_기말_중3_유사.js` — 원격 원본 존재, JS id **25문항·50축**, 공식 `production/plans/22_팔마중_1학기_기말_중3_유사/` **0개**, 같은 충돌 검사 **0**.

두 후보는 이전 제작과 정확한 파일 경로가 다르며 중학교 3학년의 `similar/middle/m3/1final` 시험지다. **예상 49문항·98축**이지만 다음 호출 착수 시 최신 JS에서 반드시 다시 계산한다. 이 두 후보에 이번 사이클에서 생성한 계획은 **0개**다.

### 다음 호출용 완전한 독립 실행 인수인계 프롬프트

> 저장소: `icefoxtail/AP------`. **한 호출 = 정확히 한 사이클**, 반드시 아래 두 중3 1학기 기말 유사시험지만 실행한다:
>
> 1. `archive/exams/similar/middle/m3/1final/22_이수중_1학기_기말_중3_유사.js` — 선정 당시 24문항·48축.
> 2. `archive/exams/similar/middle/m3/1final/22_팔마중_1학기_기말_중3_유사.js` — 선정 당시 25문항·50축.
>
> 예상 **49문항·98 P/S축**. 선정 당시 원격 main은 `a7db547fa18b7be0ede193b852417ede1b510c42`이고 두 공식 `production/plans/<stem>/` 각 plan 0, 열린 PR 88건·실제 changed paths 3,579건 전수에서 두 stem·원본·SVG·레거시·감사 문서 직접 충돌 0이었다. 이 근거는 과거 시점이므로 **착수 시 최신 원격으로 반드시 모두 다시 확인**한다.
>
> 직전 처리: 22 동산중 25문항/22 연향중 21문항의 **46문항·92축**, REQUIRED 1 / BENEFICIAL 14 / EXEMPT 77 / BLOCKED 0. 공식 JSON plan 15개, shallow PASS15/FAIL0/SKIP0, full PASS0/FAIL15/SKIP0(`NotoSansKR.ttf` 의존성 부재), 실제 그리기 필드91개, `sourceQuote` 15/15, `sourceConditions[].mappedTo` 66/66, 원본 SVG 4개·곡선 픽셀 1,655/1,655 수학 검산, 46문항 독립 재풀이. 공식 렌더는 `stage=measure`, `ARCHIVE_PREFLIGHT_FAIL`, 종료1, 브라우저 본체 없어 RENDER_NOT_RUN; 새 SVG·학생 화면·A4 NOT_RUN. 전체 완료·큐 체크 보류, Windows 큐 미접근/상태 미확인/변경 없음. 제작 PR #3546 병합 SHA `a7db547fa18b7be0ede193b852417ede1b510c42`; 증거 보완 PR 및 최신 main은 Git과 최종 보고 대조. 이전 처리된 22 동산·연향·매산·신흥, 23 연향·풍덕, 26 팔마·삼산·왕운, 23 매산, 24 연향·신흥·왕운, 25 풍덕·연향·왕운 및 기 제작 PR의 원본 파일 경로를 **중복하지 않는다**.
>
> **1. 원격·규칙·격리:** `git fetch origin main`. 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, 관련 공통 품질 게이트, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 직접 읽기. 기존 main 체크아웃 깨끗이 보존하고 별도 브랜치·worktree 사용. 열린 PR **전부**의 실제 changed-file 경로 **모든 페이지** 조회(제목 검색/샘플링 금지). 두 원본 JS, 모든 연결 SVG·이미지, 레거시 `<stem>_plans/`, 공식 `production/plans/<stem>/`, 관련 감사 문서 충돌 검사. 최신 remote tree에 공식 plan0과 JS 존재·문항 수 재계산. 이미 완료/충돌 시 같은 조건을 만족하는 다른 중3 유사 1학기 기말 시험지 **정확히 두 건**을 직접 재선정·증거 기록.
>
> **2. 독립 감사:** 각 문항의 P축·S축을 **별도로** REQUIRED / BENEFICIAL / EXEMPT / BLOCKED 판정하고 모든 EXEMPT 축에 해당 문항 고유의 구체적 수학·교육적 이유 기재. 원문 수학 오류·조건 부족/모순·필수 그림·표·선택지 누락·정답·해설 불일치·복수 정답 또는 정답 부재·학생용 SVG의 제목·설명·접근성 텍스트·라벨·그림 자체의 정답 선노출은 BLOCKED로 분리해 직접 계산·독립 증명·실제 반례 작성. 원본을 임의 보정하거나 선택지를 만들지 않기. **전 문항 수학 독립 재풀이**.
>
> **3. 공식 제작:** 생성은 `archive/tools/geometry-equation/production/plans/22_이수중_1학기_기말_중3_유사/`와 `archive/tools/geometry-equation/production/plans/22_팔마중_1학기_기말_중3_유사/` 두 디렉터리로 한정(정식 재선정 때만 대체). 필요한 그림만 geometry-equation 공식 **JSON 실행형** plan으로 제작. 실제 원문 조건을 `mathPlan.nodes`, `displayPoints/Segments/Lines/Circles`, `planeMarks`, `graphPlan.pieces/requiredPoints/overlays/regions`, `chart.points/regions` 및 공식 수직선 엔진 소비 필드에 결속. `caption`/`accessibilityDescription`/`sourceConditions`만으로 도형 작성 판정 금지. 설명용 상태 JSON·손 SVG·임의 SVG 생성기·엔진 우회·레거시 EXEMPT 계획 수 집계 금지. P축에 답·숨은 좌표/길이/각/통계값 선노출 금지; 풀이값·보조작도는 S에.
>
> **4. parity·검산:** 전 문항 최신 JS와 실제 원본 SVG 대조. 모든 `sourceQuote` 원문 정확한 부분문자열, 모든 `sourceConditions[].mappedTo` 실재 JSON 필드 여부와 결속 수학값 독립 확인, DRAWN_FEATURE_PARITY, 점·좌표·선·원·호·각·영역·통계 마커/개수/순서·원본 식별자/라벨·학생 답 비노출 확인. 원본 SVG 픽셀 좌표 역변환으로 함수 곡선·점 실제 식 검산. 원본에 없는 보조점·선·치수·라벨 의도적 추가 개별 기록. 원본 SVG 부재나 비교 미실행을 parity PASS로 표시하지 않기.
>
> **5. 공식 검사와 렌더:** `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 작성된 모든 `*.plan.json`의 **실제 파일 경로**를 인자로 주어 `--shallow`/full 각각 전수 실행. 계획 수, PASS/FAIL/SKIP 합과 오류·수정 후 재실행 대조. 의존 글꼴/엔진 실패는 FAIL/환경 BLOCKED로 정직하게 표시, 정적 lint PASS를 SVG 렌더 PASS로 바꾸지 않기. `node archive/tools/geometry-equation/production/render-plan.mjs --item <실제 item JSON> --plan <실제 plan JSON> --out <출력 경로>`를 실제 계획 1개 이상 직접 실행해 정확한 명령·stage·코드·명령 종료코드·Chrome/Chromium 본체·결과 SVG·진단 JSON/로그 존재 여부 기록. 본체 없어 실행 불가면 RENDER_NOT_RUN, 실제 SVG·학생 화면·A4 미검증은 각각 NOT_RUN.
>
> **6. 문서·PR·readback:** 이번 두 시험지만의 `docs/operations/` 감사 문서 새로 작성: 착수/병합 직전 main SHA, 열린 PR 전체·changed paths·누락/충돌, 전 문항×P/S 개별 판정·EXEMPT 축 이유·BLOCKED 반례, 공식 plan 전경로·실제 그리기 필드 수와 mappedTo, sourceQuote, 원본 SVG 점/곡선/영역/라벨 및 의도적 차이, 독립 수학 재풀이, shallow/full 결과, 렌더 명령·로그·오류, 학생 화면·A4·완료 보류, 정상 PR 및 Git blob 증거. 병합 직전 최신 main 이동과 열린 PR **전체 파일 경로 재검사**. 별도 브랜치 정상 PR을 보호 규칙에 따라 병합, main 직접 커밋·제한 우회 금지. 병합 후 모든 고유 변경 파일 각각의 로컬 Git blob SHA와 원격 main에서 **실제 파일별 readback**한 SHA 독립 비교, 일치·불일치 수·모든 PR 번호/병합 SHA/최종 main 기록. 병합 뒤 나온 증거는 같은 사이클 정상 문서 보완 PR로 남겨도 됨.
>
> **7. 완료 게이트·다음 선정:** 원문 BLOCKED 또는 실제 렌더·학생 화면·A4 미검증 하나라도 남으면 시험지 전체 완료·큐 체크 **보류**. Windows 큐 **미접근 / 상태 미확인 / 체크·변경 없음**. 기출, 고1·고2·고3, 배정 외 시험지, 원본 JS·SVG·이미지, 레거시 plan, Windows 큐 무단 변경 금지. 최종 보고에 49문항 예상 대비 최신 확인 수·92/98축 아님 실제 P/S축 수, 네 판정 수, 공식 plan, shallow/full PASS/FAIL/SKIP, 실제 그리기 필드, 원문/SVG 대응·독립 검산 건수, 렌더 상태·코드, 모든 PR·병합 SHA·최종 main·파일별 remote readback 일치/불일치 기록. 마지막에 최신 원격 Git tree와 열린 PR 전수 실제 변경 경로에서 **다음 중3 유사 1학기 기말 두 시험지의 공식 plan 0·직접 충돌 0**을 확인해 선정하고 완전한 독립 인수인계 프롬프트 작성. **그다음 두 시험지는 선정만, 제작하지 않는다.**
