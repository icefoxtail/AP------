# 중3 1학기 기말 유사 22 향림중·21 금당중 — 한 사이클 독립 P/S 감사 (2026-11-29)

## 원격 범위·작업 격리

- 저장소 `icefoxtail/AP------`; 착수 시 `git fetch origin main` 후 최신 **`8703e77a3c0a27be7a921328487ff8571ccc9ed0`**. 인수인계 당시 `b5260746ec8a0c9a34cfff9f9a9fc2286d9a4888`에서 이동했으므로 구 증거를 재사용하지 않았다.
- 원격 JS `window.questionBank.length`를 새로 실행: `22_향림중_1학기_기말_중3_유사.js` **24문항·48축**, `21_금당중_1학기_기말_중3_유사.js` **24문항·48축**. 총 **48문항·96개 P/S축**. 원본 P 이미지 참조 향림 3, 금당 2, S 0.
- 착수 시 GitHub의 열린 PR **88건 전체**, 실제 PR changed-file 경로 **3,579건**, PR 누락·파일 페이지 누락·조회 실패 **0**. 후보별 원문 JS, 동일 stem 원본 SVG·이미지, 레거시 `<stem>_plans/`, 공식 `production/plans/<stem>/`, 해당 감사 문서 경로에 직접 충돌 **0건**. 원격 main tree에서 공식 실행형 plan **각 0개**를 재확인했다.
- **제작 병합 직전** 최신 `origin/main`은 `ab4daa3af8c7164a5a48c090adfc046530f319d2`로 추가 이동. 시작 SHA→병합 직전 SHA의 변경 경로에 두 대상 직접 충돌 0건. 열린 PR **88건의 실제 파일 목록 3,579경로를 두 번째로 전수 재조회**, 모든 페이지 포함 누락·호출 실패 0, 두 stem/관련 감사 경로 신규 직접 충돌 0.
- 독립 worktree `/tmp/apm3-plan-20261129/wt-hyang-geum`, 브랜치 `work/m3-sim-1final-22-hyangrim-21-geumdang-20261129`. 기존 main 체크아웃 미변경; 원본 JS, SVG, 이미지, 레거시 계획, 기출, 고등학교, 배정 외 시험지 및 Windows 큐 미변경.
- 직접 읽은 규칙: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, 공식 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`.

## 전 문항 96축 개별 판정과 독립 수학 재풀이

`R`=REQUIRED, `B`=BENEFICIAL, `E`=EXEMPT, `X`=BLOCKED. **합계 R 5 / B 10 / E 75 / X 6**. 향림 R3/B3/E42/X0; 금당 R2/B7/E33/X6. 모든 `E`는 해당 문항 해당 축의 독립적인 이유로 설명한다. 마지막 열은 원문 정답·해설과 독립 계산 비교이며, `X` 문항은 원문에 없는 그림을 창작해 정답을 정당화하지 않는다.

### 향림중 24문항·48축

| 문항 | 학생 P축 | 해설 S축 | 독립 계산 및 원문 대조 |
|---|---|---|---|
| 01 | E — `4x²+12xy`와 `3x²y+9xy²`의 공통인수는 기호로 완결 | E — `x(x+3y)` 및 `3xy(x+3y)` 분해만 필요 | 공통 다항 인수 `x+3y` (③) |
| 02 | E — 보기 ㄱ~ㄹ의 등식과 차수를 식으로 판정 | E — ㄴ·ㄹ을 0으로 이항해 제곱항 계수 확인 | 이차방정식 ㄴ, ㄹ (③) |
| 03 | E — 근 `x=2`의 대입 판정, 도형 조건 없음 | E — 식에 직접 2를 넣는 대수 검산이면 충분 | `2·4+3·2−5=9≠0` (⑤) |
| 04 | E — 제곱근 이용의 두 근을 계산하는 문항 | E — `(x+2)²=18` 양쪽 제곱근 계산만으로 해결 | `x=−2±3√2` (①) |
| 05 | E — `3(x−2)(x+a)`의 상수 비교 | E — 상수항 `−6a=12` 대조로 충분 | `a=−2` (②) |
| 06 | E — 이항계수와 상수항의 항등조건 비교 | E — `4−a=−4a`인 일차식 풀이가 핵심 | `a=−4/3` (①) |
| 07 | E — 완전제곱식 전개의 계수 대조 | E — `8b=−24`, `a=b²` 계산이면 충분 | `b=−3,a=9,a+b=6` (④) |
| 08 | E — 다섯 인수분해식의 기호 검산 | E — ③의 전개가 `x²−7x−8`이라는 반례 자체가 설명 | 잘못된 식 ③, 올바른 `(x−1)(x+8)` |
| 09 | E — 제곱식의 최고차항 부호와 상수 판별 | E — ④는 음의 이차계수라 실수 일차식 제곱 불가 | 완전제곱식 아닌 것 ④ |
| 10 | E — 두 학생의 전개 중 계수·상수 오기 식 판정 | E — 수정된 합 6·곱8인 양수 2,4를 찾으면 충분 | `(x+2)(x+4)` (①) |
| 11 | E — 직사각형은 가로 `x+3`, 넓이 식이 모두 문자로 지정 | E — `(x+3)(2x−5)`로 높이 추정, 그림 없이 둘레 산출 | `2[(x+3)+(2x−5)]=6x−4` (③) |
| 12 | E — 방정식의 한 근과 계수만 제시된 대수 문제 | E — 근 `−1` 대입 뒤 나머지 인수 구함 | `a=8`, 근 `−1,9`; 다른 근 9 (②) |
| 13 | E — 중근 존재 여부는 완전제곱·판별식 문제 | E — `144−4(4m−4)=0` 계산으로 해결 | `m=10` (⑤) |
| 14 | E — 근의 공식 결과의 수를 판독하는 문항 | E — 제곱완성 `(x−4)²=19`만으로 충분 | `a=−4,b=19,a+b=15` (④) |
| 15 | E — 근의 공식 5단계의 오류를 문자로 고름 | E — 루트 앞 `±` 여부를 대수식만으로 독립 검증 | 잘못된 과정 ⑤ (`±` 누락) |
| 16 | E — 분수계수 방정식 근만 요구 | E — `x²−3x−2=0`에 근의 공식 적용 | `(3±√17)/2` (②) |
| 17 | E — `0.5<a<2.5` 범위에서 절댓값 부호 판정 | E — `|a−.5|−|a−2.5|`의 구간 대입만 필요 | `2a−3` (①) |
| 18 | E — 두 주사위 눈과 완전제곱수의 경우의 수 계산 | E — 36쌍 중 `(2,3),(2,6),(3,4),(5,3),(4,5),(5,6)` 직접 열거가 명확 | `6/36=1/6` (⑤) |
| 19 | **R** — 원본 SVG의 서로 다른 두 정사각형·점 A,P,B·AB=10 구조를 엔진 점·선·영역으로 교체; P에는 x만 | **B** — 해설에서 두 사각형의 실제 7·3 길이를 차원 마크로 표시 | `x²+(10−x)²=58`, 근 3·7 중 `x>5` ⇒ `AP=7` (④) |
| 20 | **R** — 움직이는 P,Q와 OABC, 삼각형 OPQ를 실제 소비 노드·면으로 작성; 숫자 t 비공개 | **B** — `OP=6,OQ=7`, 넓이21인 시각의 S 보조 길이 표시 | `t(10−t)=21` ⇒ 3·7 중 `0<t≤5` ⇒ `t=3` (②) |
| 21 | E — 정수 a,b의 곱 `−10`과 합을 묻는 수론·인수분해 | E — 정수 인수쌍 네 가지를 목록화하면 됨 | `m=a+b∈{−9,−3,3,9}` |
| 22 | E — `x+y`와 `x−y`로 연립된 문자식 문제 | E — 곱셈공식과 역수 유리화로 수학적 관계 완결 | `x+y=√10+3`, `x−y=√10−3`, 결과 `9` |
| 23 | E — 근의 공식의 분자·분모 기호 대조 문제 | E — 판별식 `m²+12`를 37과 대조하면 충분 | `m=−5`, `n=37` |
| 24 | **R** — 기존 십자형 종이 SVG의 네 귀퉁이 2cm 절개, 내부 밑면을 엔진 12점·16선·영역으로 표시; x 수치 비공개 | **B** — 해설에서 밑면11cm·종이15cm 치수 결속 | `2(x−4)²=242`, `x>4` ⇒ `x=15cm` |

### 금당중 24문항·48축

| 문항 | 학생 P축 | 해설 S축 | 독립 계산 및 원문 대조 |
|---|---|---|---|
| 01 | E — 이차식 최고차항 소거 여부는 식에 모두 있음 | E — `5+q≠0`을 변형하는 대수 조건이면 완결 | `q≠−5` (④) |
| 02 | E — 두 일차인수의 0 판정 문제 | E — `3x−4=0` 또는 `x−2=0`을 풀면 충분 | `x=4/3,2` (③) |
| 03 | E — 단일 완전제곱형 근 계산 | E — `(x−2)²=5`에서 직접 제곱근 산출 | `x=2±√5` (①) |
| 04 | E — 지정 한 근과 다른 근의 대수 추론 | E — 대입해 k를 얻고 `(x+2)(x−7)`로 분해 | `k=−14`, 다른 근7 (⑤) |
| 05 | E — 원문 표의 수식 채우기가 문제 자체이며 재그림 불필요 | E — a,b,c,d의 대수적 대응이 표 해설로 완결 | `a=2,b=9,c=11,d=3`, 합25 (②) |
| 06 | E — 공식에 주어진 세 계수 직접 적용 | E — 판별식 `1+12=13` 검산만 필요 | `(1±√13)/6` (④) |
| 07 | E — 근의 공식 기호 a,b 대조 | E — 판별식 41과 분자5를 계산해 충분 | `a+b=5+41=46` (①) |
| 08 | E — 자연수 두 근의 합5 조건 | E — `(1,4),(2,3)` 두 인수쌍을 직접 나열하면 충분 | `a=10,14`, 합24 (③) |
| 09 | **B** — 말로만 언급한 달력의 위아래 두 칸을 `x−7`,`x`로 표시, 날짜 정답 미노출 | E — 하루·일주일의 차이7을 식 `x(x−7)`로 쓰면 시각 보조 없이 완결 | `x(x−7)=260` (②), 참고 `x=20` |
| 10 | **R** — 기존 색칠된 ㄱ자 정사각형 SVG를 길이 `x+2`, 절개2 및 실제 채운 영역으로 작도 | E — 두 제곱 넓이의 차를 전개하면 충분, 새 S 그림은 반복 | `y=(x+2)²−4=x²+4x` (④) |
| 11 | E — 보기 ㄱ~ㅁ의 이차함수 성질은 문자로 완결 | **B** — `4x²`와 `−9x²/2`를 같은 축에 그려 폭과 방향을 시각 비교 | 참 ㄴ·ㄷ만 (①), `4<9/2`이므로 ㄹ 거짓 |
| 12 | E — a,b,c,d 네 실수 대소의 대수 비교 | E — `4>2>−1/3>−3` 순서만으로 설명 가능 | `c>d>b>a` (⑤) |
| 13 | **X** — '아래 그림과 같은 그래프'인데 이미지 참조·삽입·좌표 자체가 없어 식 선택 불가능 | **X** — 정답 ③은 해설에만 있는 `(3,0)`을 외삽하며 원문 그림이 없다 | 원문 미제시 꼭짓점 `(0,6)`만으로도 `−x²+6`(①), `−2x²/3+6`(③) 모두 가능. 이 하위 조건조차 원문에는 없음 |
| 14 | E — `y=3(x−2)²` 식에서 부호·축·꼭짓점 판정 가능 | **B** — 양의 3과 음의 −3 포물선 두 개로 동일 폭 비교 | `|3|=|−3|` (④) |
| 15 | E — 평행이동 수치가 함수식에 직접 있음 | **B** — 기준 `−3x²`와 이동 `−3(x+4)²+5`를 두 실제 곡선으로 표현 | 왼쪽4·위5 ⇒ `(a,b)=(−4,5)` (①) |
| 16 | **X** — 다섯 그래프 (1)~(5)를 지칭하지만 원문 JS에 단 하나도 없음 | **X** — (1)~(5) 중 꼭짓점이 어느 위치인지 검증 불가능 | 그래프 (1)의 꼭짓점을 `(−3,0)`으로 두면 ① 참; (4)를 `(7,−5)`로 두면 ④ 참. 두 배치는 모두 원문 문장에 부합 |
| 17 | E — 주어진 꼭짓점만으로 대칭축 x좌표를 직접 읽음 | E — 수직 축 `x=−4`는 곡선 모양·a값 무관 | 꼭짓점 `(-4,7)` ⇒ 축 `x=−4` (②) |
| 18 | E — 다섯 식만으로 사분면 통과 여부 판정 가능 | E — 각 후보에 x가 음수인 구체 값 대입하면 충분 | ②는 x<0에 y>14, 나머지는 x<0,y<0 반례 존재 ⇒② |
| 19 | E — x축 대칭의 함수식은 문자로 직접 계산 가능 | **B** — x축 대칭 전후 두 그래프와 두 꼭짓점을 병치 | `−[3(x−2)²+5]=−3(x−2)²−5` (⑤) |
| 20 | **X** — 그래프를 보고 a,c,절편 부호 판단하라지만 필수 그래프 누락 | **X** — 원문이 제공하지 않은 왼쪽 절편 −2를 해설이 임의 가정 | `y=x²−4`면 유일 오답 ⑤; `y=−(x+2)(x+1)`이면 유일 오답 ①. 동일 발문에 서로 다른 정답 발생 |
| 21 | E — 꼭짓점과 모든 사분면 통과 조건은 문자로 충분 | E — `a<0` 및 `y(0)=9a+4>0`로 정확한 부등식 완결 | `−4/9<a<0` (③) |
| 22 | E — 판별식 영인 p를 구하는 계산만 요구 | E — `p²−4·9·16=0`과 완전제곱 인수로 해결 | `p=±24`, 중근 각각 `x=∓4/3` |
| 23 | **R** — 원본 P SVG의 포물선·A,B,C 삼각형을 엔진 계수·점·선으로 대응, 학생 좌표 숫자는 숨김 | **B** — S축 꼭짓점·절편 좌표와 삼각형 채움 영역을 추가 | B(−2,0), C(4,0), A(1,18), 넓이 `6·18/2=54` |
| 24 | E — 학생이 꼭짓점·y절편으로 직접 그래프를 **그리는** 서술형: 완성 곡선을 P에 선제공하면 답 누출 | **B** — S에서 실제 `−2x²+8x−5` 곡선 및 꼭짓점(2,3), y절편(0,−5) 표시 | `y=−2(x−2)²+3`; x≤0이면 y≤−5 ⇒ 제2사분면 불통과 |

### 원문 BLOCKED 6축의 독립 반례 및 처리

1. **금당 13 P/S**: `content`에는 '아래 그림'만 있고 `image`·`images`·SVG 참조가 존재하지 않는다. 원문 선택지의 `f₁(x)=−x²+6`(①)과 `f₃(x)=−(2/3)x²+6`(③)은 모두 y축 대칭, 꼭짓점 `(0,6)`이다. `f₁(3)=−3`, `f₃(3)=0`; 둘 중 답을 가르는 점 `(3,0)`은 해설만 주장한다. 원문에서 판단할 수 없으므로 정답③을 승인하지 않았다.
2. **금당 16 P/S**: '(1)~(5)는 폭이 모두 `y=x²`과 같다'는 조건만 있고 다섯 도표 또는 좌표 없음. (1) 꼭짓점 `(-3,0)`·a=1인 배치는 ①을 참으로, (4) 꼭짓점 `(7,-5)`·a=1인 배치는 ④를 참으로 만든다. 나머지는 임의 이동할 수 있어 ④의 유일성을 증명할 수 없다. 누락된 그래프를 만들어 넣지 않았다.
3. **금당 20 P/S**: 그래프가 전혀 없어 계수 부호·절편 판정 불능. `y=x²−4`의 경우 a=1,c=−4, f(1)=−3, f(−2)=0, f(−3)=5이므로 ①~④ 모두 참이고 ⑤만 거짓이다. 그러나 `y=−(x+2)(x+1)=−x²−3x−2`의 경우 a=−1,c=−2, f(1)=−6, f(−2)=0, f(−3)=−2이므로 ①만 거짓이고 ②~⑤는 모두 참이다. **각각 유일 오답이 ⑤와 ①**인 두 그래프가 모두 발문에 부합한다. 원문 정답⑤의 유일성은 검증 불가.

금당 13/16/20은 원문 문제를 고치지 않았고 임의 정답용 그래프·plan을 만들지 않았다. 금당 9번은 달력의 실제 이미지는 없으나 '위아래로 이웃'이라는 명시 문장만으로 차이7과 정답 방정식이 유일하므로 `BLOCKED`가 아니라 P `BENEFICIAL`로 기록했다.

## 공식 실행형 plan 15개 — 전체 경로

`archive/tools/geometry-equation/production/plans/` 아래 **이번 두 stem만** 신규 작성했다. `P=problem`, `S=solution`이며 각 JSON은 `capability` 및 엔진 소비 필드를 갖는다. `sourceConditions`만 적은 상태 JSON·수제 SVG·레거시 EXEMPT는 포함하지 않았다.

| 축 | 공식 `.plan.json`의 상대 경로 |
|---|---|
| 향림19 P | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q19-problem.plan.json` |
| 향림19 S | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q19-solution.plan.json` |
| 향림20 P | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q20-problem.plan.json` |
| 향림20 S | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q20-solution.plan.json` |
| 향림24 P | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q24-problem.plan.json` |
| 향림24 S | `archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q24-solution.plan.json` |
| 금당09 P | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q09-problem.plan.json` |
| 금당10 P | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q10-problem.plan.json` |
| 금당11 S | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q11-solution.plan.json` |
| 금당14 S | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q14-solution.plan.json` |
| 금당15 S | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q15-solution.plan.json` |
| 금당19 S | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q19-solution.plan.json` |
| 금당23 P | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q23-problem.plan.json` |
| 금당23 S | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q23-solution.plan.json` |
| 금당24 S | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q24-solution.plan.json` |

## 실제 그리기 필드·원문 결속 검증

- 15개 `sourceQuote`는 원본 두 JS 각 문항의 `content.includes(quote)`로 직접 확인: **15/15 정확 일치**.
- 모든 `sourceConditions[].mappedTo` 단일 경로·배열 경로를 JSON 안에서 배열 인덱스까지 실제 조회: **64/64 존재**, 누락 **0**. `sourceConditions`·`caption`·`accessibilityDescription` 자체를 그림으로 세지 않았다.
- 엔진 그리기 배열의 실제 개별 **소비 요소 268개**. `mathPlan.nodes`, `displayPoints`, `displaySegments`, `displayLines`, `displayCircles`, `planeMarks.dimensions/regions/textLabels`, `graphPlan.pieces/curves/requiredPoints/overlays.points/segments/polygons`를 요소별로 계수했다. 점의 기하 노드와 표시 참조는 서로 다른 실행 필드로 각각 세며 이는 유일 점 268개란 뜻이 아니다.
- 향림 19·20·24 P/S는 각각 7/6/12개의 수학 점 좌표에 8/7/16개의 실제 선분과 영역·치수 결속. 향림 19 S만 AP7·PB3 숫자 마크, 향림20 S만 OP6·OQ7 숫자 마크, 향림24 S만 종이15 숫자 마크가 있다. P에는 `x`, `2t`, `10−t` 등 문자를 썼다.
- 금당 09 P는 달력 6점·7선분·`x−7`,`x`,`260` 라벨, 10 P는 ㄱ자 6점·6선분·2치수·1색칠 영역. 금당11·14·15·19 S는 두 개씩 독립 이차곡선의 정확한 계수와 대조점·꼭짓점. 금당23 P/S는 원문의 **`y=−2(x+2)(x−4)`를 직접 그리는 coefficients `[16,4,-2]`**, 표시점 A,B,C, 실제 세 선분을 소비하고 P의 `coordinates:false`로 좌표 숫자를 숨겼다. S에만 좌표와 삼각형 색칠을 추가했다. 금당24 S는 coefficients `[-5,8,-2]` 및 `(2,3),(0,-5),(4,-5)`.
- **계획 데이터**의 DRAWN_FEATURE_PARITY는 조건·선·점·라벨 대응을 위와 같이 확인했다. 실제 신규 SVG의 시각 픽셀 parity는 렌더 불가로 **NOT_RUN**. 원본 SVG가 없는 축을 원본 SVG parity PASS라고 표시하지 않는다.

## 실제 원본 SVG 5개 XML·픽셀 역변환

모든 원본 SVG를 XML 파싱했다. 5개 모두 `<title>`과 `<desc>`가 각각 1개 있으며 정답 수치 자체를 명시하지 않는다. 가이드 선·영역과 실제 학생 라벨을 대조했다. 폰트 아웃라인 `<path>`는 수학 곡선으로 세지 않고 실제 `<polyline>`만 역변환했다.

| 원본 SVG | 직접 확인한 실제 피처와 수학 대조 | 공식 plan과 차이·검증 한계 |
|---|---|---|
| 향림 `q19-problem.svg` | `<line>` 11, 점 `<circle>` 3, 사각 영역 2. A x≈86.7025,P≈301.3190,B≈393.2975: 픽셀 기준 `AP:PB=214.6165:91.9785=7:3`, 세로 각 사각형 변도 같은 픽셀 길이. AB10에 대응 | P/S가 A,P,B·두 정사각형을 유지. S에서만 `7,3` 치수 노출; P는 문자로 대체. 원본 치수선 화살표는 엔진 dimension으로 치환, 정확 픽셀 시각 비교는 미실행 |
| 향림 `q20-problem.svg` | `<line>` 11, `<circle>` 6, 정사각형 사변과 P,Q·PQ, 가로/세로10 표식. 한 변 276.4151px ↔10cm. 원본 OP≈165.8491px↔6cm, OQ≈221.1321px↔8cm | 원본 P,Q 위치는 서로 같은 `t`의 속도 조건을 만족하지 않는 **개략도** (`OP/2=3`, `10−OQ=2`). 신규 계획은 OP=6, OQ=7으로 실제 넓이21을 만족시키며 Q 위치를 의도적으로 수정. 미지 시각의 수치 라벨은 P에 미표시. 픽셀 그림 동일 PASS 아님 |
| 향림 `q24-problem.svg` | `<line>` 19, 12조각 십자형 외곽, 내부 정사각형 점선, 절개2cm. 원본 전체 335.7143px / 모서리44.7619px = 7.5 ↔ 15:2 비 | 신규 P/S의 내부 밑면·절개2 및 12점/16선분 구조 대응. 글자윤곽·점선 길이표시는 엔진 dimension·면 채움으로 치환. S에만 15cm 명시 |
| 금당 `q10-problem.svg` | `<line>` 9, ㄱ자 채운 path 1, polygon 화살 2, 직각 polyline 4. 외변228.5714px, 절개변76.1905px, 비3:1 | 신규 P는 `x+2`, `2` 마크 및 한 색칠 면; 원문에서 x값은 지정 안 됐으므로 6:2 크기는 모식 배율, 정답을 숫자로 노출하지 않음 |
| 금당 `q23-problem.svg` | 축선 2·삼각형 선 3·A/B/C 원형 3·포물선 `polyline` **303개 점**. 픽셀 `x=(px−232.9078238)/23.0921762`, `y=(487.659171598−py)/23.0921762`; 303/303이 `−2(x+2)(x−4)`와 일치(최대 오차 **5.20×10⁻¹⁰**, 평균 **1.37×10⁻¹⁰**) | 꼭짓점 A `(1,18)`, B `(−2,0)`, C `(4,0)` 및 삼각형 세 변 원본 대응. P는 보이는 점의 좌표 숫자 비노출; S에만 좌표와 채움 추가. 신규 SVG 픽셀 검증 미실행 |

원본 SVG **5/5** 구조 조사. 실제 수학 곡선 샘플 **303/303** 역변환 대조. 원본에 없는 S 전용 숫자 치수(향림 19·20·24), 금당23 S 채움·좌표, 금당24 S 완성 포물선, 금당11/14/15/19 S 두 곡선은 각각 의도적 추가다. 신규 출력 SVG 자체가 생성되지 않았으므로 화면·시각 품질·A4를 `PASS`라 표시하지 않았다.

## 공식 shallow/full lint와 렌더 직접 실행

작성된 15개 `*.plan.json`을 **실제 파일 경로 그대로** 셸 배열 인수로 전달했다. 초반 `MARK_ID_DUPLICATE`, `MULTI_CURVE_LABEL_INVALID`, `HIDDEN_POINT_STYLE_WITHOUT_HIDDEN_POINTS` 등 plan 자체 오류를 수정하여 전체 재실행했다.

| 검사 | OK/PASS | FAIL | SKIP | 종료 코드 | 결과 |
|---|---:|---:|---:|---:|---|
| `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow "${plans[@]}"` (`plans`=위 15개 파일) | **15** | **0** | **0** | 0 | 최종 실행형 JSON의 정적 엔진 입력 스키마 확인 |
| `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs "${plans[@]}"` | **0** | **15** | **0** | 1 | 15건 모두 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf` `ENOENT`, 환경 글꼴 미설치. 이는 full 실패이며 정적 PASS와 구별 |

공식 직접 렌더를 생략하지 않고 다음 명령을 실행했다. `--item`의 실제 임시 JSON은 `sourcePath=archive/exams/similar/middle/m3/1final/22_향림중_1학기_기말_중3_유사.js`, `ordinal=19`, `dir=hyangrim-q19-problem`:

```bash
node archive/tools/geometry-equation/production/render-plan.mjs --item /tmp/apm3-plan-20261129/hyang-render-item.json --plan archive/tools/geometry-equation/production/plans/22_향림중_1학기_기말_중3_유사/q19-problem.plan.json --out /tmp/apm3-plan-20261129/hyang-render-output
```

- 관측 `status=FAILED`, **`stage=measure`, `code=ARCHIVE_PREFLIGHT_FAIL`, 종료 코드 1**. Playwright가 `/opt/google/chrome/chrome`의 Chrome distribution을 찾지 못함. Chrome/Chromium 실행 래퍼의 존재와 실제 브라우저 본체 설치는 구별했으며 본체가 없어 **RENDER_NOT_RUN**.
- 렌더 출력에는 `hyangrim-q19-problem-result.json`, `attempts.jsonl` 생성, SVG **없음**, 신규 실제 학생 P 화면 **NOT_RUN**, S 화면 **NOT_RUN**, A4 인쇄 **NOT_RUN**. 정적 lint를 렌더 성공으로 대체하지 않는다.

## 완료 판단·큐 보호·병합 증거

- 전 문항 독립 계산 **48/48** (금당13·16·20은 주어진 원문만으로 정답 확정 불능이라는 반례를 각각 별도 증명); 96축 전수 판정.
- 원문 **BLOCKED 6축**, full lint 환경 **BLOCKED 15개**, 공식 실제 렌더 **RENDER_NOT_RUN**, 학생 화면·A4 **NOT_RUN**. 두 시험지 전체 완료 **미완료**. 큐 체크 **보류**.
- Windows 큐 **미접근 / 상태 미확인 / 체크·변경 없음**.
- 병합 직전 `origin/main`과 열린 PR 전체 변경 경로를 다시 조사하고, 정상 PR 병합 뒤 **각 변경 파일의 Git blob 실제 원격 내용 readback**을 수행한다. 아래 Git 증거는 병합 뒤 동일 사이클의 정상 문서 보완 PR로 확정·기록한다.

### 정상 제작 PR #3554 병합·개별 Git blob 증거

- 정상 PR **[#3554](https://github.com/icefoxtail/AP------/pull/3554)**. PR head `43018acca622d675db96c3eb138a102c3ea51090`; 보호 규칙에 의한 squash 병합 **`ee2e870dd27af11ee42116b7dfcabaf95c3b9ef7`**. main 직접 커밋 없음. 승인·충돌 우회 없음.
- 제작 직전 GitHub에서 재수집: **열린 PR 88건 / 실제 변경 경로 3,579개 / 누락 0**. 제작 PR 생성 직후에는 **89건 / 3,595개**(본인 PR 16경로 포함), 기타 88 PR의 실제 경로에는 이번 두 stem의 원본·이미지·공식 계획·감사 문서 충돌 **0개**.
- 병합 뒤 `git fetch origin main`에서 `ee2e870dd27af11ee42116b7dfcabaf95c3b9ef7` 확인. 고유 변경 파일 **16개**(실행형 JSON15 + 감사 MD1), 각 로컬 `git rev-parse HEAD:<path>` blob SHA와 **원격 Git blob 본문 전체**를 `git cat-file blob origin/main:<path> | git hash-object --stdin`으로 **파일마다 독립 재읽기**. 원격 readback **16/16**, 일치 **16**, 불일치 **0**.

아래 SHA는 제작 PR #3554 직후 **원격 내용과 로컬 작성본이 일치한 개별 Git blob SHA**다. 이 문서만 보완 PR에서 수정되므로 원본 감사 MD의 현재 SHA는 최종 보완 병합 후 새 값이 된다(마지막 readback 결과에 따름). 아래 나머지 plan 15개의 SHA는 그대로 유지한다.

| 파일 (표의 상대 경로는 공식 디렉터리 아래) | 로컬 작성본 = #3554 직후 원격 blob SHA |
|---|---|
| `21_금당중_1학기_기말_중3_유사/q09-problem.plan.json` | `352750e08848e7d1828b525b0886749ef7d56af1` |
| `21_금당중_1학기_기말_중3_유사/q10-problem.plan.json` | `df31f638ed62fe34d554a5fe7d0f8707880633c5` |
| `21_금당중_1학기_기말_중3_유사/q11-solution.plan.json` | `cf013f10c138068f3e576395d07f00c2e772e893` |
| `21_금당중_1학기_기말_중3_유사/q14-solution.plan.json` | `9e9c22a5af7ae80aa0cab13e3926a999a8696b98` |
| `21_금당중_1학기_기말_중3_유사/q15-solution.plan.json` | `55d352c173c6446edfc6776e027e99cdb5ace968` |
| `21_금당중_1학기_기말_중3_유사/q19-solution.plan.json` | `3ee338614b6313ac43e29fbf8f2fabe533d9cd25` |
| `21_금당중_1학기_기말_중3_유사/q23-problem.plan.json` | `6ee73c9ef03cce17b3799c4174bd7aa7925f21ae` |
| `21_금당중_1학기_기말_중3_유사/q23-solution.plan.json` | `6417849edc9c2c1b5daf4ac39573d4753b3e3398` |
| `21_금당중_1학기_기말_중3_유사/q24-solution.plan.json` | `594cb0fc8d2a7b03b796e122cee0099a339d8100` |
| `22_향림중_1학기_기말_중3_유사/q19-problem.plan.json` | `a9f622ca71737cc7e3125f9c37142ac63d0bdf34` |
| `22_향림중_1학기_기말_중3_유사/q19-solution.plan.json` | `768ae452920cc41bfc362d29d2a8e23a6d98f609` |
| `22_향림중_1학기_기말_중3_유사/q20-problem.plan.json` | `962cb41de29be4d83841a37481b4dc603a3af142` |
| `22_향림중_1학기_기말_중3_유사/q20-solution.plan.json` | `09c79b84d9faa05f09ca9c84d7cabb3b03a019dc` |
| `22_향림중_1학기_기말_중3_유사/q24-problem.plan.json` | `509af3523f1144564158f91e5f28abd64ba24953` |
| `22_향림중_1학기_기말_중3_유사/q24-solution.plan.json` | `3bbfe641f75ab3f522936993298b6f0929d48b88` |
| `docs/operations/m3-sim-1final-22-hyangrim-21-geumdang-visual-audit-20261129.md` | `e15c615e705c3ebb2b38816696017ed6dab0f17b` (제작 PR 시점) |

### 다음 중3 유사 1final 두 시험지 — 선정만, 제작하지 않음

제작 병합 직후 원격 `main=ee2e870dd27af11ee42116b7dfcabaf95c3b9ef7` Git tree를 직접 조사하고, 본 사이클 전수 수집한 기타 열린 PR **88건·실제 파일 3,579경로**와 비교했다.

1. `archive/exams/similar/middle/m3/1final/21_동산중_1학기_기말_중3_유사.js`: 원격 JS `window.questionBank.length` **25문항**, 예상 **50축**, 학생 P 이미지 참조 **2건**; 공식 `production/plans/21_동산중_1학기_기말_중3_유사/` 원격 Git tree **0개**. 원본·이미지·레거시·공식 계획·감사 문서 관련 열린 PR 실제 경로 직접 충돌 **0**.
2. `archive/exams/similar/middle/m3/1final/21_매산중_1학기_기말_중3_유사.js`: 원격 JS **24문항**, 예상 **48축**, P 이미지 **2건**; 공식 `production/plans/21_매산중_1학기_기말_중3_유사/` 원격 Git tree **0개**. 같은 범위 직접 충돌 **0**.

합계 선정 당시 예상 **49문항·98축**, P 이미지4. 정확한 JS 경로는 이번 향림·금당 및 직전 제작된 다른 연도의 학교 JS와 다르다. `22_풍덕중`은 이전에 확인한 PR #2947의 직접 충돌 때문에 선정하지 않는다. 선정은 **미래 사이클의 예약**일 뿐, 이번 사이클은 다음 두 시험지의 원본·계획·큐를 제작·수정하지 않았다.

#### 다음 호출용 완전한 독립 실행 인수인계 프롬프트

```text
# 독립 실행 인수인계 — 중3 유사 1학기 기말 SVG production plan 정확히 다음 1사이클

저장소: icefoxtail/AP------

이번 확정 후보 정확히 두 시험지:
1. archive/exams/similar/middle/m3/1final/21_동산중_1학기_기말_중3_유사.js — 선정 시 25문항·50 P/S축, 원본 P 이미지 2건.
2. archive/exams/similar/middle/m3/1final/21_매산중_1학기_기말_중3_유사.js — 선정 시 24문항·48 P/S축, 원본 P 이미지 2건.
예상 49문항·98축. 최신 원격 JS의 실제 수를 착수 시 재계산할 것. 한 호출에서는 정확히 두 시험지만 제작, 그다음 두 개는 선정만 한다.

직전 대상은 22_향림중_1학기_기말_중3_유사.js 및 21_금당중_1학기_기말_중3_유사.js이다. 48문항·96축을 R5/B10/E75/BLOCKED6으로 감사. 공식 실행형 plan15개, shallow 15 PASS/0 FAIL/0 SKIP, full 0 PASS/15 FAIL/0 SKIP(NotoSansKR.ttf ENOENT), 실제 소비 필드268개, sourceQuote15/15·mappedTo64/64, 원본 SVG5개, 금당23 원곡선 픽셀303/303 역변환, 48문항 독립 수학 검산. 금당13/16/20 P/S 총6축은 필수 그래프 누락이므로 BLOCKED. 직접 렌더는 stage=measure, ARCHIVE_PREFLIGHT_FAIL, exit1, Chrome 본체 부재로 RENDER_NOT_RUN. 신규 실제 SVG·학생 화면·A4 NOT_RUN, 전체 완료 및 큐 체크 보류, Windows 큐 미접근/상태 미확인/체크·변경 없음.
제작 PR #3554 squash 병합 SHA ee2e870dd27af11ee42116b7dfcabaf95c3b9ef7; Git 증거 보완 PR과 최종 SHA는 본 인수인계가 작성된 뒤 변동 가능하므로 최신 main을 직접 재검증한다. 제작 병합 직후 고유 변경16개 원격 Git blob 실제 개별 readback16/16 일치, 불일치0. 전용 감사 문서 docs/operations/m3-sim-1final-22-hyangrim-21-geumdang-visual-audit-20261129.md.
이미 처리한 22_향림중·21_금당중·22_이수중·22_팔마중·22_동산중·22_연향중·22_매산중·22_신흥중, 23_연향중·23_풍덕중·23_매산중, 26_팔마중·26_삼산중·26_왕운중, 24_연향중·24_신흥중·24_왕운중, 25_풍덕중·25_연향중·25_왕운중 및 기존 정상 제작 PR 대상의 정확한 원본 JS 경로는 재제작 금지.

후보 선정 당시 기준: 원격 main ee2e870dd27af11ee42116b7dfcabaf95c3b9ef7, Git tree 원본 두 JS 실재·공식 plan 0개씩, 열린 다른 PR88건의 실제 changed-file 경로3579개 전수(누락0), 두 stem 원본·이미지·레거시·공식 계획·감사 문서 직접 충돌 각0. 이 증거는 과거 시점이다. 착수 즉시 origin/main 최신 fetch, 열린 PR 전체 실제 파일 전 페이지를 새로 수집하고 재확인. 후보가 완료·충돌한 경우 공식 plan0/직접 충돌0/기존 정확 경로와 다른 중3 유사 1final 두 개를 새로 선정한다.

루트 AGENTS.md, archive/AGENTS.md, docs/agents/common.md, docs/agents/visual-svg.md, docs/agents/typebank-figure-plan-execution.md, docs/agents/git-evidence.md, 관련 품질 게이트 및 archive/tools/geometry-equation/production/AUTHOR_GUIDE.md를 직접 읽고 준수한다. 기존 main은 깨끗하게 유지하고 별도 작업 branch/worktree를 사용; main 직접 커밋 금지.

문항 수를 최신 JS window.questionBank에서 직접 산출. 모든 문항 P/S를 독립적으로 REQUIRED/BENEFICIAL/EXEMPT/BLOCKED 판정하고 모든 EXEMPT에 문항·축 고유 수학적/교육적 이유 작성. 원문 수학 오류, 조건·필수 그림/표/보기 누락, 정답/해설 불일치, 복수정답 또는 선택지 없음, 학생 SVG 제목·설명·접근성·라벨·그림의 답 선노출은 BLOCKED; 실제 계산·독립 증명·반례를 남기며 원본 보정/누락 선택지 창작 금지. 전 문항 수학 독립 재풀이.

신규 공식 geometry-equation 실행형 plan은 필요한 그림만 다음 두 디렉터리에 작성:
archive/tools/geometry-equation/production/plans/21_동산중_1학기_기말_중3_유사/
archive/tools/geometry-equation/production/plans/21_매산중_1학기_기말_중3_유사/
재선정할 때만 그에 대응하는 두 새 디렉터리 사용. 실제 수학 조건을 mathPlan.nodes, displayPoints/displaySegments/displayLines/displayCircles, planeMarks, graphPlan.pieces/requiredPoints/overlays/regions, chart.points/regions, 공식 수직선 capability의 실제 엔진 소비 필드에 결속. caption/accessibilityDescription/sourceConditions만으로 그렸다고 판정 금지. 상태 JSON을 실행형 집계하거나 손 SVG·임의 SVG 생성기·엔진 우회·레거시 EXEMPT plan 집계 금지. P에 미지 답·좌표·길이·각도·통계 정답 선노출 금지; 풀이값·보조작도는 S에만.

최신 원문 JS와 모든 실제 원본 SVG를 대조: sourceQuote 원문 정확 부분문자열 일치, sourceConditions[].mappedTo 실제 JSON 경로 존재, 원문 조건과 엔진 소비 필드의 수치/식 독립 대조, DRAWN_FEATURE_PARITY, 점·좌표·선·원·호·각·영역, 통계 마커·순서·개수, 원본 식별자/라벨 대응, 학생 비노출. 가능한 원본 SVG 픽셀을 수학 좌표로 역변환하여 곡선/점을 함수식과 비교; 원본에 없던 보조점·선·치수·라벨은 의도적 추가별 기록. 원본 SVG 없거나 비교 안 한 축을 SVG parity PASS로 표기 금지.

공식 archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs에 작성한 모든 *.plan.json 실제 파일 경로를 인자로 넘겨 --shallow와 full 각각 전수 실행; PASS/OK·FAIL·SKIP 수 전수 기록, 계획 자체 오류 수정 후 전체 재검. 의존성/글꼴 실패는 FAIL·환경 BLOCKED로 투명하게 기록.

공식 archive/tools/geometry-equation/production/render-plan.mjs를 실제 item JSON·plan JSON·out 경로로 하나 이상 직접 실행: node archive/tools/geometry-equation/production/render-plan.mjs --item <실제 item> --plan <실제 plan> --out <실제 out>. 실패 명령·stage·code·exit·Chrome 래퍼/본체·결과 SVG/진단 JSON/로그 유무 기록. 본체 부재면 RENDER_NOT_RUN, 신규 SVG·학생 화면·A4 검증 못 하면 각각 NOT_RUN. 이전 실패만으로 시도 생략 금지.

docs/operations/에 이번 두 시험지만의 전용 감사 문서를 작성: 시작·병합 직전 main SHA, 열린 PR 전체 및 실제 changed paths 수/누락, 대상 충돌 검사, 전 문항×P/S 판정과 모든 E 이유 및 BLOCKED 독립 증명, 공식 실행형 plan 전경로, 소비 필드 수/매핑, quote/mappedTo 검증, 원본 SVG 픽셀·점·선·곡선·영역·라벨 parity 및 의도적 차이, 전 문항 수학 재풀이, shallow/full 실측, 실제 렌더 명령·오류·로그, 학생/A4 상태, 완료·큐 체크 보류 사유, 정상 PR·최종 개별 원격 Git blob readback 증거.

병합 직전 origin/main을 재fetch하고 열린 PR 전부 실제 changed-file 경로를 다시 전수 확인; 충돌 없을 때 별도 branch에서 정상 PR 생성, 보호 규칙 준수해 main 병합. 권한·리뷰·충돌 우회 및 main 직접 커밋 금지. 병합 뒤 최신 main 재fetch, 고유 변경 파일 모든 전체 경로 확정, 각 로컬 Git blob SHA와 원격 main의 실제 개별 파일을 각각 읽어 계산한 Git blob SHA를 1:1 대조. PR 번호·각 병합 SHA·최종 main SHA·고유 파일 수·readback 수·일치/불일치 수 보고. 필요한 Git 증거는 동일 사이클 정상 문서 보완 PR 허용.

원문 BLOCKED 또는 실제 SVG·학생 화면·A4 미검증이면 전체 시험지 완료 및 큐 체크 보류. Windows 큐는 별도 명시 승인 없이 열거나 변경하지 않고 반드시 미접근/상태 미확인/체크·변경 없음으로 명시. 기출·고1~3·이번 두 시험지 외 시험지·원본 JS/SVG/이미지·레거시 계획 변경 금지.

마지막 최종 보고는 완료/BLOCKED/NOT_RUN/미완료/접근불가·미확인 구분. 문항/축 수, R/B/E/X, 공식 plan 수, shallow/full PASS/FAIL/SKIP, 실그리기 소비 필드 수, 원문/원본 SVG 대응 수, 전 문항 검산 수, 공식 렌더 상태/code, 모든 PR 번호·병합 SHA·최종 main SHA, 파일별 readback 일치·불일치를 반드시 포함한다. 최신 main Git tree 및 열린 PR 전체 파일 경로를 다시 확인하여 계획0개·직접 충돌0·기존 정확 JS 경로와 중복 없는 그다음 중3 유사 1final 두 시험지를 선정하고 완전한 독립 실행 프롬프트로 인계한다. 그다음 두 시험지는 선정만, 제작하지 않는다. 한 호출=정확히 한 사이클.
```
