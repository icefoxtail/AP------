# 중3 1학기 기말 유사 21 신흥중·21 연향중 — SVG production plan 독립 감사 (2026-11-29)

> **결론: 한 사이클 제작 및 정적 검사는 수행했으나, 시험지 전체 완료·큐 체크는 보류.** 원본 수학·그림 BLOCKED 10축, 공식 full lint 글꼴 의존성 15 FAIL, 공식 렌더의 Chrome 본체 부재, 학생 화면·A4 미검증을 각각 구별한다. 이 문서가 원본 JS·SVG·이미지나 레거시 계획의 수정 승인은 아니다.

## 1. 범위·원격 Git·직접 충돌

- 시작 시 새로 clone/fetch한 원격 `main`: `a38e737a48ea99a76ff915efb4ca12c7fce28a73` (PR #3586까지). 작업 중 및 PR 준비 직전 재-fetch한 `origin/main`: `f76aebb14ca9845fdb28451180f5985a8ca40309` (PR #3587까지). 최종 병합 직전 SHA는 정상 PR의 실제 병합 직전에 다시 확인한다.
- 본체의 main checkout `ap-repo`를 보존하고, 분리한 `m3-sim21-wt` / `work/m3-sim-1final-21-shinheung-yeonhyang-20261129`에서 작업했다. main 직접 커밋 없음.
- 열린 PR 실제 changed filenames: **88/88건**, 총 **3,579경로 / 고유 3,438경로**, 수집 오류·페이지 누락 0. 두 후보의 원본 JS, `archive/assets/images/<stem>/`, 레거시 `archive/exams/similar/middle/m3/1final/<stem>_plans/`, 공식 `archive/tools/geometry-equation/production/plans/<stem>/`, 이 문서 이름을 포함하는 관련 감사 문서의 실제 변경 경로와 직접 교집합 **각 0건**이었다. PR 직전 동일 조건으로 **88/88건·3,579경로 / 고유3,438경로, 누락0, 직접 충돌0 재검증**했다. 병합 직전/후 이동은 별도 증거로 남긴다.
- 원격 Git tree의 두 공식 폴더 `git ls-tree -r`는 모두 **plan 0개**였다. 원본 JS와 두 레거시 폴더가 있고, 연결된 원본 P SVG가 신흥중 4·연향중 1개였다. 기존 처리한 정확한 원본 JS 경로와 겹치지 않았다.
- 확인한 운영 규칙: 루트·`archive/AGENTS.md`, `docs/agents/common.md`, `visual-svg.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, `outcome-method-review.md`, 공식 `production/AUTHOR_GUIDE.md`. 원문 BLOCKED는 원본을 교정하지 말라는 이번 작업의 명시적 제한을 우선 적용했다.

**독립 최신 계산:** `21_신흥중_1학기_기말_중3_유사.js` = **23문항, P/S 46축**; `21_연향중_1학기_기말_중3_유사.js` = **22문항, 44축**. 총 **45문항·90축**, 기준은 `window.questionBank`의 JSON 항목 수를 실제 Node 파서로 읽은 결과이다.

| 구분 | REQUIRED | BENEFICIAL | EXEMPT | BLOCKED | 합계 | 작성한 실행형 plan |
|---|---:|---:|---:|---:|---:|---:|
| 21 신흥중 | 5 | 5 | 29 | 7 | 46 | 10 |
| 21 연향중 | 1 | 4 | 36 | 3 | 44 | 5 |
| **합계** | **6** | **9** | **65** | **10** | **90** | **15** |

정의: P=학생 문제, S=해설. REQUIRED는 원본의 필수 그림 또는 서술형의 실제 그리기, BENEFICIAL은 수학적 이해에 도움되나 본문만으로 유일 답이 결정되는 축, EXEMPT는 축마다 아래에 쓰인 서로 다른 수학·교육적 이유로 불필요, BLOCKED는 원본 자체에 누락·모순·무효 증명이 있는 축이다. 정답 문자열과 해설을 검산의 가정으로 사용하지 않았다.

## 2. 23문항 × P/S축 개별 감사·독립 검산 — 21 신흥중

| 번호 | P축 판정 및 해당 축만의 구체적 근거 | S축 판정 및 해당 축만의 구체적 근거 | 독립 재풀이 / 정답 검증 |
|---|---|---|---|
| 01 | EXEMPT — 다섯 식 중 이차항이 남는지 문자의 차수만 비교하는 선택형이다. | EXEMPT — 해설은 각 식의 최고차항 소거 여부를 식 전개로 직접 제시할 수 있다. | 등호 없는 식·최고차항 상쇄·일차항 등을 확인하면 ⑤만 이차방정식 아님; 원답 ⑤와 일치. |
| 02 | EXEMPT — 방정식의 두 근 찾기는 그래프 없이 인수분해의 부호 검산이 가능하다. | EXEMPT — 4x²−29x−24=(4x+3)(x−8)라 기호 계산만으로 완결된다. | x=−3/4,8; 원답 ③과 일치. |
| 03 | EXEMPT — 중근 5는 계수 비교만 필요한 순수 대수 조건이다. | EXEMPT — (x−5)²=x²−10x+25 전개가 중근의 충분·필요조건을 나타낸다. | m=−10, n=25, n−m=35; ⑤ 일치. |
| 04 | EXEMPT — 두 근의 합은 비에타 관계로 바로 얻고 그림상의 위치를 묻지 않는다. | EXEMPT — 두 번째 식에 4를 대입해 k를 찾는 한 줄의 대입이다. | x²−4x−11 두 근 합 4, 16−20+k=0, k=4; ⑤ 일치. |
| 05 | EXEMPT — 완전제곱식 전환은 도형 넓이 모델 없이 분배법칙만 쓰는 문항이다. | EXEMPT — 1/3을 없앤 후 x²+6x−15=0에 9를 보충한다. | (x+3)²=24 ⇒ a+b=27; ④ 일치. |
| 06 | EXEMPT — 유리근의 판별식이 제곱수인지 판정하는 정수론 선택이다. | EXEMPT — 33−4k가 25,9,1인 세 경우를 열거하면 검사 종료된다. | 자연수 k=2,6,8, 합16; ④ 일치. |
| 07 | EXEMPT — 근 2/5와 3이 주어져 근과 계수의 관계를 식으로 계산한다. | EXEMPT — 5(x−2/5)(x−3)의 계수는 p=−17,q=6으로 독립 확인된다. | p+q=−11; ① 일치. |
| 08 | EXEMPT — 소수·분수 있는 방정식을 정리하는 절차가 핵심이고 공간 관계가 없다. | EXEMPT — 근의 공식의 분자 A와 피제곱수 B를 산술 검산할 수 있다. | 2x²+12x−15=0 ⇒ x=(−6±√66)/2, A+B=60; ③ 일치. |
| 09 | REQUIRED — 실제 P SVG의 정오각형 5변과 한 대각선, x·3 라벨이 핵심 조건이다. | **BLOCKED** — 해설의 “대각선 AD와 BC의 교점 F”는 BC가 변이어서 성립하지 않는다. 두 삼각형 닮음 주장의 근거가 존재하지 않는다. | 정오각형의 대각선/변 비 φ=(1+√5)/2; x=3/φ=3(√5−1)/2, ④ 수치만 일치. 증명 오류는 별도 아래에 전개. |
| 10 | EXEMPT — 다섯 자연어 상황에서 직사각형 둘레와 넓이의 차수만 판별하면 된다. | EXEMPT — 길이·둘레·넓이의 함수식을 항별로 전개하는 해설이면 충분하다. | 직사각형의 둘레 y=2(가로+세로)는 일차; ④ 일치. |
| 11 | EXEMPT — f(x) 대입값의 참·거짓을 확인하는 보기 문항이다. | EXEMPT — f(2)=12−8+5=9라는 단일 반례 계산이 해설의 핵심이다. | ②의 주장 f(2)=11은 거짓; ② 일치. |
| 12 | BENEFICIAL — “다음 그림”이라고 하지만 실제 이미지 필드가 없고 원점과 (2,−10)만으로 함수가 유일하므로 포물선 참고 그림을 작성한다. | BENEFICIAL — 원래 곡선과 x축 반사 관계를 두 그래프로 비교하면 부호 전환을 설명한다. | −10=4a⇒a=−5/2, 반사 후 y=5x²/2; ③ 일치. 원본 SVG가 없어 parity는 NOT_VERIFIED. |
| 13 | REQUIRED — P 원본에는 실제 두 포물선, 제1사분면 정사각형 ABCD, 네 점 라벨이 있다. | BENEFICIAL — t=1/3으로 계산된 정사각형 네 점의 수치 좌표는 S에서만 제시한다. | A(1/3,1/9),B(1/3,4/9),C(2/3,4/9),D(2/3,1/9); ① 일치. |
| 14 | REQUIRED — 두 곡선·x=1,3 점선·색칠 영역의 실제 원본 P SVG가 요구된다. | BENEFICIAL — 두 곡선 사이 높이 2가 일정함을 대응점·현으로 시각화한다. | 1≤x≤3에서 (x²+2)−x²=2, 넓이=2×(3−1)=4; ② 일치. |
| 15 | EXEMPT — 꼭짓점이 직선 위에 있다는 대입 조건이며 도형의 위치 식별 자체를 묻지 않는다. | EXEMPT — 꼭짓점 (6,2a)을 y=−x+4a에 대입한 2a=−6+4a로 충분하다. | a=3, ① 일치. |
| 16 | EXEMPT — 그래프의 증가·감소 진위를 꼭짓점식으로 판정하는 선택형이고 좌표 그림은 필수 아니다. | EXEMPT — −(x−3)²+5에서 증가 x<3, 감소 x>3을 부호로 유도한다. | “x>−3이면 감소”는 (−3,3)에서 오히려 증가하므로 ③ 거짓. |
| 17 | EXEMPT — 평행이동한 함수의 특정 입력값만 구하는 대수 연산이다. | EXEMPT — g(x)=f(x−2)+2를 대입하여 g(2)=f(0)+2를 명시하면 된다. | f(0)=−2, g(2)=0, ② 일치. |
| 18 | **BLOCKED** — “다음 그림”의 레일과 O·P 관계를 설명할 실제 이미지가 없고 P가 O 바로 위에 있다는 조건이 없다. | **BLOCKED** — 해설은 증명 없이 P=(0,4)라고 놓아 다른 해를 배제한다. | 꼭짓점이 O 위면 y=x²/3+4⇒x=6 높이16; 꼭짓점이 O에서 1m 옆이면 y=(x−1)²+3⇒O 높이4, x=3 높이7, x=6 높이28. 후자는 선택지에도 없음. |
| 19 | **BLOCKED** — a,b,c 부호·축·x=±1의 곡선 위치를 결정하는 “아래 그림”의 이미지 필드가 없다. | **BLOCKED** — 해설의 a>0,b=4a,c<0과 x=1에서 y>0은 원문 텍스트에서 유도되지 않는다. | y=x²+4x−1이면 ⑤만 거짓; y=x²−4x−1이면 ②·③·④가 동시에 거짓. 선택지 정답이 그림 없이 유일하지 않다. |
| 20 | EXEMPT — 네 사분면 통과의 계수 부등식을 구하는 순수 조건 판정이다. | EXEMPT — a>0 및 왼쪽 반평면에서 음수값 존재 조건 y(0)=9a−4<0을 계산한다. | 0<a<4/9, ① 일치. |
| 21 | **BLOCKED** — “다음 그림”의 6개 타일 배치가 사라져 4cm 잔여 폭만으로 타일 면적이 정해지지 않는다. | **BLOCKED** — 해설의 4w=2h+4, 세로 w+h는 설명되지 않은 특정 배치를 가정한다. | 3열×2행 동일 타일을 왼쪽에 놓고 오른쪽 4cm 공간을 남길 때 (w,h)=(4,5)면 타일20, (2,8)이면 타일16이고 전체 넓이는 두 경우 모두 160이다. |
| 22 | EXEMPT — 학생이 직접 그래프를 **그리는** 서술형이므로 P에 완성 곡선·꼭짓점·절편을 미리 제공하면 정답 선노출이다. | REQUIRED — 완성 그래프, 대칭축, 꼭짓점, y절편을 해설 S에서 실제로 그려야 한다. | y=(x−2)²/2−1, 꼭짓점 (2,−1), (0,1), (4,1), 절편1; 원답 일치. |
| 23 | REQUIRED — 원본 P에 포물선과 A,B,C 삼각형·밑변이 실제로 존재한다. P는 미지 a와 좌표·넓이를 숨긴다. | BENEFICIAL — S에서 a·세 좌표·높이를 추가하면 밑변/높이의 계산 근거가 보인다. | 축 x=−2, 두 근 차6 ⇒ A(−5,0),B(1,0), a=−10, C(−2,−18), 넓이54; 원답 일치. |

## 3. 22문항 × P/S축 개별 감사·독립 검산 — 21 연향중

| 번호 | P축 판정 및 해당 축만의 구체적 근거 | S축 판정 및 해당 축만의 구체적 근거 | 독립 재풀이 / 정답 검증 |
|---|---|---|---|
| 01 | EXEMPT — 등호 유무·차수 판별의 다중선택으로 그림이 정보를 추가하지 못한다. | EXEMPT — 양변 정리 후 ②는 차수2, ④도 차수2인 항등 대조로 끝난다. | ② 3x²−5x+3=0, ④ 3x²+5x=0만 이차, ②·④ 일치. |
| 02 | EXEMPT — 제곱방정식의 근 두 개를 고르는 수식 문항이다. | EXEMPT — (2x−5)²=9의 ± 분기만 해설에 쓰면 된다. | 2x−5=±3⇒x=1,4, ③ 일치. |
| 03 | EXEMPT — 다섯 함수식에서 최고차항 소거를 비교할 뿐 도형 배치가 없다. | EXEMPT — ② 3x(x−2)의 이차항과 ④ 소거 후 일차항을 식으로 드러낸다. | ②만 이차함수, ② 일치. |
| 04 | EXEMPT — x축 대칭은 y에 음수를 붙이는 계수 연산이며 그림이 없어도 일의적이다. | EXEMPT — (x,y)→(x,−y) 변환을 수식으로 보이면 충분하다. | y=−3x²/5, ④ 일치. |
| 05 | EXEMPT — (−3,15)의 함수 대입으로 미지 계수 하나를 구한다. | EXEMPT — 15=9a⇒a=5/3의 분수 약분을 강조하면 완결된다. | ④ 일치. |
| 06 | EXEMPT — 포물선 다섯 식의 a 부호와 절댓값만 비교하는 선택형이다. | EXEMPT — 음수 a 중 |−1/4|가 최소여서 폭이 가장 넓다는 계수 규칙으로 설명한다. | ⑤ 일치. |
| 07 | EXEMPT — 두 이차방정식의 공통 근이 수치로 주어진 대입 연립이다. | EXEMPT — A/9=1, 1/3−B/3−2=0이라는 독립 두 식으로 구한다. | A=9,B=−5⇒A+B=4, ④ 일치. |
| 08 | EXEMPT — 완전제곱 후 해에 있는 근호의 값을 맞추는 기호 일치 문제이다. | EXEMPT — (x−6)²=A+36=5로 각 항을 비교한다. | A=−31, ① 일치. |
| 09 | EXEMPT — 중근 판별은 계수의 완전제곱 조건만 사용한다. | EXEMPT — x²−5x+(8−k)에서 상수항이 25/4임을 검증한다. | k=7/4, ① 일치. |
| 10 | EXEMPT — 두 직선이 공유하는 주어진 점을 각 식에 대입하여 매개변수를 찾는다. | EXEMPT — 첫 식 m=1/2,−2와 둘째 m=0,−2의 교집합 비교이다. | m=−2; ② 일치. |
| 11 | EXEMPT — 자연어의 넓이·부피·거리 관계를 다항식 차수로 분류한다. | EXEMPT — 직사각형 넓이만 y=x(x+3)=x²+3x이고 나머지 지수는 1 또는 3이다. | ③ 일치. |
| 12 | EXEMPT — 축 x=2 등의 서술을 식 y=−(x−2)²/3과 비교한다. | EXEMPT — x<2 구간 증가, 위로 볼록, 폭 비교 등의 속성은 표준형으로 입증된다. | 참 ②만, ② 일치. |
| 13 | EXEMPT — 꼭짓점·축과 한 점이 주어져 이차함수 계수 하나를 정한다. | EXEMPT — y=ax², 3=4a, x=−4에서 16a=12로 산술적으로 완결된다. | 12, ③ 일치. |
| 14 | EXEMPT — 이차함수의 표준형에서 꼭짓점·축·원점 통과 여부를 묻는다. | EXEMPT — f(0)=9/3−3=0이 ⑤의 직접 반례다. | 옳지 않은 문장 ⑤, 일치. |
| 15 | EXEMPT — 분모 통분·인수 전개와 근의 공식만 필요한 방정식이다. | EXEMPT — 3(x+1)(x−3)−2x(x+4)=x²−14x−9의 판별식 232를 명시한다. | x=7±√58, ⑤ 일치. |
| 16 | REQUIRED — 원본 P SVG에 정오각형 변 x·대각선2가 실제 도형으로 제시된다. | **BLOCKED** — 해설은 서로 만나지 않는 AD(대각선)와 BC(변)를 교차시킨 F를 꾸며 닮음의 근거가 없다. | x=2/φ=√5−1; ① 수치만 일치. 증명 문제는 별도 아래 전개. |
| 17 | EXEMPT — 세 점의 좌표가 텍스트로 모두 주어져 원본 그림을 필수로 참조하지 않는다. | BENEFICIAL — 두 x절편과 y절편·꼭짓점을 곡선에 표시하면 인수형→꼭짓점형 전환이 명확해진다. | y=2(x+2)(x−4)=2(x−1)²−18, 꼭짓점 (1,−18), ② 일치. |
| 18 | BENEFICIAL — “다음 그림”의 실제 파일은 없지만 y=3x², B(−4,0), 삼각형 넓이24, A 제1사분면으로 답이 유일하여 참조 그림을 보충한다. | BENEFICIAL — S에서는 계산된 A 좌표와 높이 12를 추가하여 넓이 조건과 포물선 조건을 연결한다. | BO=4, 면적24 ⇒ yA=12; 3x²=12, x>0 ⇒ A=(2,12), ③ 일치. 원본 SVG parity NOT_VERIFIED. |
| 19 | EXEMPT — 서술형 A,B는 근의 공식의 분자와 판별식 수치이지 좌표가 아니다. | EXEMPT — x=(4±√10)/2에서 A=4,B=10을 읽으면 도형의 역할이 없다. | A−B=−6, 원답 일치. |
| 20 | EXEMPT — 두 근과 최고차 계수가 정해졌으므로 인수형 대수 전개만 수행한다. | EXEMPT — 3(x−2)(x+3)=3x²+3x−18을 계수 대조하면 된다. | a=−3,b=−18,b/a=6, 원답 일치. |
| 21 | **BLOCKED** — “다음 그림”의 꼭짓점과 x절편을 읽어야만 a,q가 정해지는데 원본 이미지 필드가 없다. | **BLOCKED** — 해설은 그림의 (0,9), (±3,0)을 원문 텍스트에 없는 사실로 사용한다. | y=−x²+9면 a−q=−10, 반면 y=−x²+4면 a−q=−5이고 둘 다 원문 “y=ax²+q의 그래프”를 만족한다. |
| 22 | EXEMPT — 학생이 서술형 넓이를 직접 계산할 충분한 식·꼭짓점 정의·x절편 정의가 있다. | BENEFICIAL — 계산된 세 점과 삼각형 높이를 한 좌표평면에 제시하여 넓이 27을 검증한다. | y=−(x−2)²+9, A(2,9), x절편 −1과5, 넓이 6×9/2=27, 원답 일치. |

## 4. BLOCKED 축 10개: 실제 반례·증명 무효의 독립 분리

| 원본 | BLOCKED 축 | 정당화 및 임의 복원 금지 |
|---|---|---|
| 신흥 09 | S | SVG의 실제 꼭짓점 순서 A(위),B(우상),C(우하),D(좌하),E(좌상)에서 BC는 **변**이고 AD는 내부 **대각선**이다. 그 두 선분은 만나지 않는데 해설은 교점 F와 삼각형 BFC를 사용한다. BC를 BD 같은 다른 대각선으로 수정한 새 해설은 만들지 않았다. 대각선 길이와 변 비의 황금비로 정답 숫자만 별도 확인했다. |
| 신흥 18 | P,S | 원문에는 O와 포물선 꼭짓점 P가 같은 수평 위치인지 명시하지 않았고 그림도 없다. y=x²/3+4 및 y=(x−1)²+3 모두 (0,4),(3,7)을 통과하고 둘 다 꼭짓점이 있다. 그러나 x=6에서 각각 16,28이다. 해설의 P=(0,4) 단정이 필수 누락 조건이다. |
| 신흥 19 | P,S | 이미지 없이 계수 부호·축·두 x값 부호를 알 수 없다. y=x²+4x−1의 진위열은 (T,T,T,T,F), y=x²−4x−1은 (T,F,F,F,T)이다. 첫 경우만 ⑤가 유일 거짓이고 둘째는 복수 거짓이다. |
| 신흥 21 | P,S | 원래 배치도가 없다. 똑같은 6개 타일을 왼쪽 3열×2행으로 놓고 오른쪽 4cm 잔여 직사각형을 남길 수 있다. 타일 (가로,세로)=(4,5)이면 (12+4)×(2×5)=160, 타일 면적20; (2,8)이면 (6+4)×(2×8)=160, 면적16. 모두 텍스트 조건을 만족한다. 해설의 타일24는 그림 배치가 있어야만 선택된다. |
| 연향 16 | S | 신흥 09와 동일한 구조적 해설 오류다. 원본 SVG에서는 AC가 실제 그려진 대각선이며 BC는 바깥 변이다. AD와 BC 사이에 F라는 교점이 없다. 수치 x=√5−1은 정오각형 황금비에서 독립 유도되므로 답은 맞지만 제공된 증명이 틀리다. |
| 연향 21 | P,S | 이미지가 없어 꼭짓점 (0,9)와 근 ±3은 주어지지 않았다. 예를 들어 y=−x²+9에서 a−q=−10, y=−x²+4에서 a−q=−5. 둘 다 제시한 텍스트의 y=ax²+q 그래프에 해당한다. |

정답만 같더라도 잘못된 작도 증명 S축을 EXEMPT나 PASS로 바꾸지 않는다. 신흥 18·19·21과 연향 21의 빠진 그래프/배치도는 레거시 가정이나 설명 문구를 **실제 원본 P 이미지로 취급하지 않았다**. 각 BLOCKED에 가공한 SVG·선택지·원문 수정 없음.

## 5. 공식 실행형 plan 전체 목록과 실제 소비 필드

아래 경로는 모두 `archive/tools/geometry-equation/production/plans/` 아래 상대 경로이며, 실제 존재하는 `*.plan.json`만 센다. `EXEMPT`·`UNSUPPORTED` status JSON이나 원래 레거시 `<stem>_plans/`는 하나도 계수하지 않았다.

| stem / plan | 축 | 엔진 소비 항목 수¹ | 원본 P SVG 직접 대응 |
|---|---|---:|---|
| `21_신흥중_1학기_기말_중3_유사/q09-problem.plan.json` | 09P REQUIRED | 22 | q09 SVG 1개 |
| `21_신흥중_1학기_기말_중3_유사/q12-problem.plan.json` | 12P BENEFICIAL | 3 | 원본 없음 |
| `21_신흥중_1학기_기말_중3_유사/q12-solution.plan.json` | 12S BENEFICIAL | 3 | S 원본 없음 |
| `21_신흥중_1학기_기말_중3_유사/q13-problem.plan.json` | 13P REQUIRED | 11 | q13 SVG 1개 |
| `21_신흥중_1학기_기말_중3_유사/q13-solution.plan.json` | 13S BENEFICIAL | 11 | S 원본 없음 |
| `21_신흥중_1학기_기말_중3_유사/q14-problem.plan.json` | 14P REQUIRED | 13 | q14 SVG 1개 |
| `21_신흥중_1학기_기말_중3_유사/q14-solution.plan.json` | 14S BENEFICIAL | 15 | S 원본 없음 |
| `21_신흥중_1학기_기말_중3_유사/q22-solution.plan.json` | 22S REQUIRED | 7 | S 원본 없음 |
| `21_신흥중_1학기_기말_중3_유사/q23-problem.plan.json` | 23P REQUIRED | 8 | q23 SVG 1개 |
| `21_신흥중_1학기_기말_중3_유사/q23-solution.plan.json` | 23S BENEFICIAL | 9 | S 원본 없음 |
| `21_연향중_1학기_기말_중3_유사/q16-problem.plan.json` | 16P REQUIRED | 22 | q16 SVG 1개 |
| `21_연향중_1학기_기말_중3_유사/q17-solution.plan.json` | 17S BENEFICIAL | 8 | S 원본 없음 |
| `21_연향중_1학기_기말_중3_유사/q18-problem.plan.json` | 18P BENEFICIAL | 9 | 원본 없음 |
| `21_연향중_1학기_기말_중3_유사/q18-solution.plan.json` | 18S BENEFICIAL | 10 | S 원본 없음 |
| `21_연향중_1학기_기말_중3_유사/q22-solution.plan.json` | 22S BENEFICIAL | 13 | S 원본 없음 |
| **15계획** | **REQUIRED 6, BENEFICIAL 9** | **164** | **P 원본 5개 조사** |

¹ 계수 방식: 파서로 각 JSON의 `mathPlan.nodes[]`, `displayPoints[]`, `displaySegments[]`, `displayLines[]`, `displayCircles[]`, `planeMarks` 도형 표식 행, `graphPlan.pieces[]`, `referenceCurves[]`, `requiredPoints[]`, `regions[]`, `overlays` 각 점·선·면 행, `axisTickValues`의 실제 숫자 표기 항목을 **엔진 소비 항목 발생 횟수**로 더했다. 숨은 작도 보조 노드도 기하 계산에 소비되므로 포함하고, 캡션·접근성·조건 설명·sourceQuote는 제외한다. 따라서 **164는 SVG에 보이는 도형의 개수라는 주장이 아니다**. 필드 종류와 대표 실제 경로는 `mathPlan.nodes[3].args.angleDeg`(정오각형 중심각), `displaySegments[5]`(대각선), `planeMarks.expressionLabels[1]`(대각선 길이), `graphPlan.pieces[0].coefficients`(곡선), `graphPlan.referenceCurves[0].coefficients`(두 번째 곡선), `graphPlan.regions[0]`(띠), `graphPlan.overlays.segments[1]`(점선), `graphPlan.overlays.points[2]`(삼각형 꼭짓점)이다.

- 모든 plan의 `sourceQuote`가 해당 최신 원본 JS의 `content` **정확한 연속 부분 문자열인지 Node 파서로 15/15 검사하여 PASS**.
- 모든 `sourceConditions[].mappedTo`가 해당 JSON의 실제 경로에 존재하는지 1단계씩 역참조하여 **62/62 실제 경로 존재**, 오류 0. 존재 검사는 수학적 타당성 판정과 별개이며, 위의 독립 재풀이 및 아래 원본 역변환으로 개별 대조했다.
- **P 정답 비노출**: 신흥 13P의 D=(2/3,1/9) 등 숫자 라벨은 `coordinates:false`, 신흥 23P의 미지 a/교점/꼭짓점 좌표는 `coordinates:false`·`coordinateBand.hide`, 연향 18P의 A(2,12)는 `coordinates:false`. 그 실제 JSON 좌표는 그리기 모델에만 존재한다. S에서 계산된 수치 좌표를 공개한다. 최종 SVG/접근성/학생 화면에서 다른 자동 라벨이 새어 나오지 않는지는 **렌더 부재로 NOT_VERIFIED**.

## 6. 실제 원본 SVG 5개와 수학 좌표 역검산 / DRAWN_FEATURE_PARITY

원본 파일을 열어 XML의 `line`, `polyline`, `path`, `point`, `data-role`, 라벨과 축 눈금을 직접 읽었다. 독립 역변환에서 x픽셀 `x_px=x0+s_x*x`, y픽셀 `y_px=y0−s_y*y`이다.

| 원본 P SVG | 실제 원본 도형·라벨과 엔진 필드 대응 | 독립 수치 역검산 / 의도적 차이 | 정적 대응 / 실제 신규 SVG parity |
|---|---|---|---|
| 신흥 `q09-problem.svg` | 외곽 sAB,sBC,sCD,sDE,sEA, 대각선 sAC, x·3 레이블 → `displaySegments[0..5]`, `planeMarks.expressionLabels[0..1]`, 72° 간격의 `POLAR_POINT`. | SVG 변 AB=159.260846286 px, 대각선 AC=257.689482676 px, 비=1.61803411627; φ=1.61803398875, 차 1.28×10⁻⁷. 원본과 마찬가지로 꼭짓점 이름은 숨기며 내부 중심 O·방향 R은 그려지지 않는 계산 보조점이다. | 정적 기능 대응 확인 / 신규 SVG **NOT_RUN**, 최종 parity **NOT_VERIFIED** |
| 신흥 `q13-problem.svg` | 두 포물선 f·g, x/y축, 정사각형 다각형, A/B/C/D 이름 → `pieces`, `referenceCurves`, `overlays.points/segments`. | 원점 (120.305554598,355.097520798)px, x/y 0.5 눈금에서 각 단위 297.235451832px. 사각형 네 점 역변환 A(1/3,1/9), B(1/3,4/9), C(2/3,4/9), D(2/3,1/9) (오차 <4×10⁻¹²). 원본 축 눈금 0.5는 새 plan에서는 명시하지 않았고 P 계산 좌표 표기도 숨긴다. | 정적 기능 대응 확인, 눈금·라벨 스타일 일부 의도적 차이 / 신규 SVG **NOT_RUN** |
| 신흥 `q14-problem.svg` | 두 곡선, x=1·3 축 눈금, 실제 영역 `region-S`, 수직 점선 `overlay-segment-L1/L2`, 네 점 → `referenceCurves`, `regions[0]`, `overlays.segments[0..1].dashed`, 네 overlay points. | 원점 (157.121215410,692)px, x단위 81.4545454545px, y단위 40.7272727273px (원본은 비등방 축척). x=1에서 아래·위 y=1,3; x=3에서는 y=9,11로 역산되어 세로 차2·가로 폭2. 해설 S는 두 **대응 현**을 의도적으로 추가했다. 새 그래프의 실제 축척은 검증 전이다. | 정적 기능 대응 확인 / 신규 SVG **NOT_RUN** |
| 신흥 `q23-problem.svg` | x/y축, 포물선, 교점 A/B, 꼭짓점 C, 선분 AB·BC·CA → `pieces`, `requiredPoints`, `overlays.points/segments`. | 원점 (302.184352400,216.340828402)px, AB 픽셀 길이 138.5530572→6 단위, 단위당 23.0921762px. A(−5,0),B(1,0),C(−2,−18)로 독립 역변환(오차 <9×10⁻¹¹). 원본과 같이 P에서 좌표 수치·a·넓이 숨김, S에서 계산 라벨·높이점선 추가. | 정적 기능 대응 확인 / 신규 SVG **NOT_RUN** |
| 연향 `q16-problem.svg` | 정오각형 외곽 5개, sAC 대각선, 변 x 및 대각선2 라벨 → `POLAR_POINT`, `displaySegments`, `planeMarks.expressionLabels`. | SVG AB=159.260821503px, AC=257.689483424px, 비=1.61803437274; φ 오차 3.84×10⁻⁷. 점 이름 없음 유지; 중심·기준 방향 계산점 숨김. | 정적 기능 대응 확인 / 신규 SVG **NOT_RUN** |

**원본 SVG가 없는 모든 S축 및 신흥 12P·연향 18P**: SVG parity **NOT_VERIFIED**, 원본 이미지라고 꾸미지 않았다. 실제 엔진 렌더가 없으므로 P 5축도 **최종 픽셀 parity PASS 아님**. 기하 수치와 실제 엔진 소비 필드의 *정적* 조건 대응만 확인했다.

## 7. 공식 lint·렌더·환경 및 완료 게이트

실제 작성한 **15개 파일 경로**를 각각 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`의 인자로 모두 넘겼다. 경로 모음은 두 공식 폴더에서 `find ... -name '*.plan.json' -type f | sort`로 구한 것(15행)이며, 폴더 인자 대체나 설명용 status JSON 집계가 아니다.

| 검사 | 실제 실행 결과 | 구분 |
|---|---|---|
| `node .../plan-lint.cjs --shallow <15개 각각의 실제 파일 경로>` | **OK/PASS 15, FAIL 0, SKIP 0**, exit 0 | plan 정적 구조 PASS |
| `node .../plan-lint.cjs --json <15개 각각의 실제 파일 경로>` (full) | **PASS 0, FAIL 15, SKIP 0**, exit 1 | 15건 모두 **stage=spec**, `ENOENT` — `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf` 없음. **ENV_BLOCKED**, plan 자체 오류와 구별 |
| 공식 `render-plan.mjs` 직접 실행 | **FAILED**, exit 1, **stage=measure**, `ARCHIVE_PREFLIGHT_FAIL` | **RENDER_NOT_RUN**: 브라우저 본체 부재 |
| 실제 신규 결과 SVG | 0개 | **NOT_RUN** |
| 학생 문제/해설 통합 화면 | 미확인 | **NOT_RUN** |
| A4 인쇄·여백·글자 크기 | 미확인 | **NOT_RUN** |

실제 렌더 명령 (둘 다 저장소 본체 JS의 16번을 가리키는 실제 item JSON을 사용):

```bash
node archive/tools/geometry-equation/production/render-plan.mjs \
  --item /workspace/scratch/21c2ed996179/render-inputs/21-yeonhyang-q16-item.json \
  --plan archive/tools/geometry-equation/production/plans/21_연향중_1학기_기말_중3_유사/q16-problem.plan.json \
  --out /workspace/scratch/21c2ed996179/render-output/21-yeonhyang-q16-P
```

- 최초 시도: sparse checkout에 `archive/engine.html`이 빠져 같은 `ARCHIVE_PREFLIGHT_FAIL`(ENOENT engine.html, exit1); 파일을 원격 Git에서 정상 체크아웃한 뒤 **다시 직접 실행**.
- 최종 직접 실행: `browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`, Playwright가 `npx playwright install chrome` 안내, `stage=measure`, `code=ARCHIVE_PREFLIGHT_FAIL`, exit **1**.
- `/usr/bin/chromium`은 **5,064바이트 POSIX 셸 래퍼**일 뿐이고 `/usr/bin/chromium --version`이 `/usr/lib/chromium/chromium: not found`로 **exit127**. `/opt/google/chrome/chrome`도 없음. 정상 실행 가능한 Chrome/Chromium **본체 미존재**.
- 결과 디렉터리: `attempts.jsonl` **있음**, `21-yeonhyang-q16-P-result.json` **있음**; `*.svg` **0**, 별도 `diagnostic.json` 없음. 이 기록은 실행 자체를 생략하지 않았다는 증거이지 렌더 PASS가 아니다.
- 별도 글꼴/Chrome 설치·엔진 수정·손 SVG 작성·임의 SVG 생성기 사용 없음.

## 8. 적용 범위·완료·큐 처리

- 원본 JS·원본 SVG·이미지·레거시 `<stem>_plans/` **수정 없음**. 기출시험지·고등학교·다른 학년/다른 두 stem의 원본 파일·Windows 큐 **미수정**.
- Windows 로컬 큐: **미접근 / 상태 미확인 / 체크·변경 없음** (별도 승인 없음).
- 이번 범위의 감사 및 15 공식 실행형 JSON 제작·shallow 정적 검사 **수행**, 그러나 원문 BLOCKED **10축**, full lint **환경 실패 15**, 공식 SVG **RENDER_NOT_RUN**, 학생 화면 **NOT_RUN**, A4 **NOT_RUN**. 따라서 **두 시험지 전체 완료 선언과 큐 체크 보류**.
- 이전 21 동산중·21 매산중의 제작 계획을 재작성하지 않았다. 이전 PR #3559의 사후 readback에 대한 감사 문서 반영이 별도 보완 PR로 아직 필요하다는 인수인계 사항도 이번 두 stem 감사 범위 밖이므로 손대지 않았다.

## 9. PR·병합·최종 원격 증거 [병합 후 보완 예정]

다음 항목은 **실제 정상 병합이 허가되고 원격 내용을 각각 다시 읽은 경우에만** 채울 수 있다. 미실행을 완료라고 표기하지 않는다.

| 증거 | 현 상태 |
|---|---|
| 병합 직전 원격 `main` SHA와 열린 PR 전수 changed path 재조사 | **재검증 예정** |
| 제작 PR 번호/병합 SHA | **미정 / 미병합** |
| 필요 시 사후 증거 문서 보완 PR 번호/병합 SHA | **미정 / 미병합** |
| 최종 원격 `main` SHA | **미정** |
| 고유 변경 파일 수 / 개별 원격 blob readback / 일치 / 불일치 | **미정 / NOT_RUN / NOT_RUN / NOT_RUN** |
| 이후 두 후보 선정 및 완전 인수인계문 | **병합·readback 이후 수행** |
