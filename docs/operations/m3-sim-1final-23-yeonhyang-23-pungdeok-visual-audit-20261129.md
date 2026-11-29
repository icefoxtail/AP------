# 중3 유사 1학기 기말 23_연향중·23_풍덕중 공식 SVG production plan 전수 감사 (2026-11-29)

## 0. 상태·범위·최종 완료 게이트

- 원격 최신 기준 시작 `origin/main`: `44dea9d6ca3c5e3988618eb2113bbaef0e3698df`; 본 문서는 이번 두 대상 **한 사이클만** 다룬다.
- 대상: `archive/exams/similar/middle/m3/1final/23_연향중_1학기_기말_중3_유사.js` 24문항 및 `.../23_풍덕중_1학기_기말_중3_유사.js` 24문항. 원본 `window.questionBank` 직접 실행해 **48문항 / P·S 96축** 확인.
- **축별 합계: REQUIRED 7 / BENEFICIAL 13 / EXEMPT 73 / BLOCKED 3 = 96.** 문제축은 R7/E39/X2, 해설축은 B13/E34/X1. BLOCKED는 연향 18 P/S, 23 P. 독립 수학 재풀이 **48/48문항**. 원본에 있는 8개 SVG를 실제 읽고 조사.
- 변경 가능 범위: 두 stem의 **공식 실행형 production plan 20개 + 이 감사 문서**. 원본 JS·SVG·이미지, 레거시 plan, 다른 시험지, 고등학교·기출, Windows 큐 수정 없음.
- 계획·정적검증은 아래 실제 결과만 완료로 표기. 원문 BLOCKED와 실렌더 미검증이 남으므로 **시험지 전체 완료·큐 완료 체크는 보류**.
- Windows 큐: **미접근 / 상태 미확인 / 체크·변경 없음**. 실제 화면, 인쇄, 큐 상태를 추정하지 않음.

## 1. Git 원격·열린 PR 전수 충돌 증거

- 시작 remote SHA `44dea9d6ca3c5e3988618eb2113bbaef0e3698df`; 기존 main 체크아웃은 변경하지 않고 `work/m3-sim-23yeonhyang-23pungdeok-v2-20261129` 전용 브랜치와 별도 sparse worktree에서 제작.
- GitHub 열린 PR 검색 전체 페이지 수집 후 **각 PR 87/87건**에 대해 `github_list_pr_changed_filenames`의 실제 file 경로 전체 조회. 누락 **0**. PR별 변경 경로 합계 **3,573건**, 중복 제거 **3,432개**. PR 제목 검색/표본이 아님.
- 전체 PR 번호와 각 **실제 변경 파일 개수**(괄호; 누락 없이 전수): #541(9) · #711(25) · #893(9) · #950(1) · #956(133) · #980(9) · #981(2) · #1123(1) · #1135(1) · #1223(4) · #1225(317) · #1243(24) · #1346(9) · #1356(2) · #1361(9) · #1377(1) · #1381(15) · #1385(13) · #1392(11) · #1393(7) · #1405(359) · #1419(74) · #1442(12) · #1455(2) · #1480(3) · #1507(1) · #1571(93) · #1593(2) · #1751(324) · #1763(2) · #1776(1) · #1785(2) · #1817(48) · #1862(2) · #1864(1) · #1865(2) · #1871(3) · #1873(4) · #1882(51) · #1886(48) · #1887(3) · #1892(51) · #1893(52) · #1894(47) · #1896(3) · #1897(3) · #1898(49) · #1900(3) · #1902(3) · #1903(49) · #1905(3) · #1907(3) · #1924(57) · #1933(4) · #1959(99) · #1985(282) · #2018(1) · #2164(89) · #2224(332) · #2283(8) · #2295(133) · #2384(98) · #2404(1) · #2636(7) · #2947(120) · #2961(56) · #3053(7) · #3143(8) · #3200(5) · #3204(5) · #3329(31) · #3341(12) · #3342(13) · #3343(15) · #3348(19) · #3355(23) · #3356(7) · #3359(21) · #3362(24) · #3366(31) · #3368(27) · #3369(19) · #3452(20) · #3453(24) · #3454(27) · #3455(24) · #3457(19).
- 두 JS 존재 확인; 원격 main `git ls-tree` 상 `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/` 및 `.../23_풍덕중_1학기_기말_중3_유사/` 각각 **0개**. 이전 완료 stem과 다름. 둘 모두 m3/1final 중3 유사시험지.
- 각 stem 원본 JS **0**, `archive/assets/images/<stem>/` 및 관련 SVG·이미지 **0**, `<stem>_plans/` 레거시 **0**, 공식 `production/plans/<stem>/` **0**, 관련 `docs/operations/` **0**의 열린 PR 실제 경로 직접 충돌. 모두 main 기준 공식 plan 부재. 따라서 배정 대상 유지.
- **병합 직전 새 fetch**: `origin/main`이 시작 SHA에서 `3e8eaa48fa9b96f33c8c91a585537a245e532452`로 이동. `git diff`의 두 원본 JS·이미지·레거시/공식 계획·이 문서 대상 경로 **변경 0건**. 변경은 다른 업무의 파일에만 존재.
- **병합 직전 열린 PR 전체 재수집**: **88/88** 파일 조회 완료, 변경 경로 합계 **3,579건**(고유 **3,438개**), 실패·누락 **0**, 두 대상 다섯 경로 그룹 모두 신규 직접 충돌 **0**. 다음 후보 22_매산·22_신흥도 직접 충돌 각0. 추가된 열린 PR #3536의 변경6건을 포함함.
- 병합 직전 열린 PR 번호·각 실제 변경 경로 개수(전체 88건): #541(9) · #711(25) · #893(9) · #950(1) · #956(133) · #980(9) · #981(2) · #1123(1) · #1135(1) · #1223(4) · #1225(317) · #1243(24) · #1346(9) · #1356(2) · #1361(9) · #1377(1) · #1381(15) · #1385(13) · #1392(11) · #1393(7) · #1405(359) · #1419(74) · #1442(12) · #1455(2) · #1480(3) · #1507(1) · #1571(93) · #1593(2) · #1751(324) · #1763(2) · #1776(1) · #1785(2) · #1817(48) · #1862(2) · #1864(1) · #1865(2) · #1871(3) · #1873(4) · #1882(51) · #1886(48) · #1887(3) · #1892(51) · #1893(52) · #1894(47) · #1896(3) · #1897(3) · #1898(49) · #1900(3) · #1902(3) · #1903(49) · #1905(3) · #1907(3) · #1924(57) · #1933(4) · #1959(99) · #1985(282) · #2018(1) · #2164(89) · #2224(332) · #2283(8) · #2295(133) · #2384(98) · #2404(1) · #2636(7) · #2947(120) · #2961(56) · #3053(7) · #3143(8) · #3200(5) · #3204(5) · #3329(31) · #3341(12) · #3342(13) · #3343(15) · #3348(19) · #3355(23) · #3356(7) · #3359(21) · #3362(24) · #3366(31) · #3368(27) · #3369(19) · #3452(20) · #3453(24) · #3454(27) · #3455(24) · #3457(19) · #3536(6).

## 2. 48문항 × 독립 P/S축 96개 수학·교육 판정

표의 P와 S는 별도 축 판정이다. EXEMPT 칸마다 **그 문항·그 축의 구체적 수학적 이유**를 개별 작성하였다. 마지막 열은 원본 정답·해설을 독립 재풀이한 계산 기록이며, BLOCKED는 반례를 추가한다.

### 23_연향중 — 24문항·48축

| 번호 | P 판정·독립 사유 | S 판정·독립 사유 | 독립 수학 재풀이·원문 정답 대조 |
|---:|---|---|---|
| 01 | **EXEMPT** — 이차방정식·일차방정식·삼차방정식을 차수로 판별하며 점·축이 필요하지 않음 | **EXEMPT** — ①의 최고차항 소거 후 15x=0 등의 정리는 식 전개로 충분 | 차수 판정으로 ③. |
| 02 | **EXEMPT** — a−1이 x²의 계수인지 확인하는 순수 대수식 판별 | **EXEMPT** — 해설은 (a−1)x²−x+16=0에서 a≠1을 증명하므로 그래프 불요 | a−1≠0 ⇒ a≠1, ①. |
| 03 | **EXEMPT** — x=1/2 대입으로 참인 방정식을 찾는 산술 검증 | **EXEMPT** — ② 대입 시 2·1/4+5/2−3=0을 계산해 비교 | x=1/2는 ②를 만족. |
| 04 | **EXEMPT** — (x−3)²−(x−2)=−1은 인수분해만으로 풀림 | **EXEMPT** — x²−7x+12=(x−3)(x−4)로 두 근을 검증 | 해 3,4 ⇒ ④. |
| 05 | **EXEMPT** — 주사위 눈 a,b는 이산 순서쌍이며 좌표 그래프는 교육적 이득이 적음 | **EXEMPT** — a²=4b를 만족하는 (2,1),(4,4)의 2쌍을 36표본에서 계산 | 2/36=1/18 ⇒ ⑤. |
| 06 | **EXEMPT** — 두 무리근이 주어진 이차방정식의 계수 문제는 근 제곱 전개 | **EXEMPT** — (x−3)²=11을 풀어 a=−6,b=−2로 합 −8 | a+b=−8 ⇒ ③. |
| 07 | **EXEMPT** — 근의 공식의 근호 비교에서 도표가 오히려 계산 집중을 방해 | **EXEMPT** — x=(4±√10)/2이므로 2a−4=√10을 대수식으로 판별 | 2a−4=√10 ⇒ ①. |
| 08 | **EXEMPT** — 주어진 두 근으로 단위 최고차 방정식을 복원하는 곱셈 | **EXEMPT** — (x−3)(x+7)=x²+4x−21을 확인하여 ab=−84 | ab=−84 ⇒ ④. |
| 09 | **EXEMPT** — 원 넓이 πx²를 다른 함수 차수와 대조하는 개념 검사 | **EXEMPT** — 2πx는 일차·x³은 삼차이고 πx²만 이차임을 해설 식으로 설명 | πx² ⇒ ②. |
| 10 | **EXEMPT** — f(3)을 수치 대입하는 문항에 함수 그래프는 필수가 아님 | **EXEMPT** — 9−15+4=−2의 계산 결과는 그래프 도식 없이 검증 | f(3)=−2 ⇒ ⑤. |
| 11 | **EXEMPT** — y=ax²의 폭을 \|a\| 비교로 판정, 보기에 그래프가 요구되지 않음 | **EXEMPT** — \|a\|=1/4,1,4,3,7/2 중 최대 4를 직접 정렬 | 최협 그래프 \|a\|=4 ⇒ ③. |
| 12 | **EXEMPT** — 음의 계수 −4인 원점 꼭짓점 포물선 속성은 서술 비교로 충분 | **EXEMPT** — 축 x=0, 꼭짓점 (0,0), 개구 방향을 계수 부호로 검증 | ㄴ,ㄷ 참 ⇒ ②. |
| 13 | **EXEMPT** — x축 반사 후 지정점 대입으로 끝나는 한 단계 계산 | **EXEMPT** — 반사 y=−4x²에 x=−3 대입하여 −36 확인 | k=−36 ⇒ ④. |
| 14 | **EXEMPT** — 정해진 두 평행이동량을 주어진 식으로 비교하는 계수 문항 | **EXEMPT** — y=3(x+2)²−5에서 (m,n)=(-2,-5)로 합 −7 | m+n=−7 ⇒ ①. |
| 15 | **EXEMPT** — 포물선 식 자체가 주어져 폭·축·개구방향 비교만 묻는 문항 | **EXEMPT** — −(x−2)²+5와 −x²가 동일 폭임을 계수 −1로 검증 | 폭 같음 ⇒ ⑤. |
| 16 | **EXEMPT** — 완전제곱식 정리는 x²−6x의 항등변형으로 완결 | **BENEFICIAL** — 축·꼭짓점 추출을 (-3)² 보정 그래프에 실증 | y=(x−3)²/3+2, 꼭짓점(3,2) ⇒ ③. |
| 17 | **REQUIRED** — 원본 SVG의 꼭짓점·통과점·포물선 개형이 문제 조건 자체 | **BENEFICIAL** — 두 점과 축에서 a=1 및 그래프를 되짚어 검증 | V=(-2,1),P=(0,5) ⇒ a=1, y=x²+4x+5 ⇒ ②. |
| 18 | **BLOCKED** — ‘아래 그림’이 원본 JS/자산에 없어 a,b,c 부호를 정할 자료 부재 | **BLOCKED** — c의 부호가 바뀌는 두 반례가 존재하여 원문 해설의 ① 단정 불가 | (x−2)²−5는 ①, (x−2)²−1은 ③; 둘 다 a>0,b<0,축 x=2. |
| 19 | **EXEMPT** — 두 점의 같은 y와 꼭짓점 높이를 식으로 이미 명시하여 그림은 필수 아님 | **BENEFICIAL** — 축 x=2와 주어진 두 점을 이어 p=3을 확인하는 보조 그래프 | y=3(x−2)²−24=3x²−12x−12, p−q+r=3 ⇒ ④. |
| 20 | **REQUIRED** — 서로 평행이동한 두 포물선과 ABCD의 결합 원본 그림이 관계 파악에 필수 | **BENEFICIAL** — A,B,C,D 계산 좌표와 평행사변형 수선 높이를 해설에 표시 | B(-3,2),C(3,2),A(0,13/2),D(6,13/2), 6·9/2=27 ⇒ ⑤. |
| 21 | **EXEMPT** — 이차방정식 근의 공식으로 완결되는 계산형 서술 | **EXEMPT** — 2x²−6x−3=0의 짝수 근 공식 전개만으로 답 검증 | x=(3±√15)/2. |
| 22 | **REQUIRED** — 원본 3차원 접힌 철판 투영과 너비·양쪽 x 조건이 필요 | **BENEFICIAL** — x(40−2x)=150의 가능한 물리 해를 3차원 모식도에 대응 | x=5 또는15, 40−2x>x 때문에 5cm만 허용. |
| 23 | **BLOCKED** — ‘그래프를 그리시오’인데 학생용 원본 SVG에 완성된 y=3(x−2)²−5 곡선이 선노출 | **BENEFICIAL** — 해설축만 완전제곱된 포물선·꼭짓점·대칭점을 추가 작도 | y=3(x−2)²−5, V(2,-5), 축 x=2, Y(0,7). |
| 24 | **EXEMPT** — 넓이를 결정할 A,B,O 정의가 식으로 모두 주어져 원본 그림 불필요 | **BENEFICIAL** — 좌표 A(2,3),B(0,7),O(0,0)를 삼각형으로 그려 넓이 확인 | 밑변 OB=7, x방향 높이2 ⇒ 넓이7. |


### 23_풍덕중 — 24문항·48축

| 번호 | P 판정·독립 사유 | S 판정·독립 사유 | 독립 수학 재풀이·원문 정답 대조 |
|---:|---|---|---|
| 01 | **EXEMPT** — 항등식·차수·분모 조건을 판별하는 기호식 비교 | **EXEMPT** — 최고차항 소거 여부와 x가 분모에 있는지 정리해서 ④ 선택 | 정리 후 이차인 ④. |
| 02 | **EXEMPT** — x=2 대입의 성립과 이차 조건만 묻는 계산형 | **EXEMPT** — (x−3)(x+2)=−4를 정리한 x²−x−2=0의 근2 확인 | x=2는 ①의 근. |
| 03 | **EXEMPT** — x(x−7)=0의 영곱법칙은 그래프로 읽을 필요 없음 | **EXEMPT** — 두 인수 0 조건에서 x=0,7을 직접 복원 | 두 근0,7 ⇒ ③. |
| 04 | **EXEMPT** — y=ax²와 −ax²의 대칭 축에 대한 서술 선택 | **EXEMPT** — 부호 반전은 x축 대칭이지 y축 대칭이 아님을 대수적 대응 | ②의 y축 대칭 주장이 거짓. |
| 05 | **EXEMPT** — 3(x−2)²+5의 꼭짓점·y절편 계산형 | **EXEMPT** — y절편 f(0)=17, 축 x=2를 직접 대입해 ⑤ 판별 | y절편 17 ⇒ ⑤ 거짓. |
| 06 | **EXEMPT** — 인수/완전제곱으로 근의 부호 오류를 검출 | **EXEMPT** — (x+2)²=7의 해는 −2±√7으로 ①의 표기 대조 | ①의 2±√7 부호 오류. |
| 07 | **EXEMPT** — 짝수 근의 공식 알gebra 조작의 정의형 문항 | **EXEMPT** — 계수 p,q,r 공식에서 분자·분모에 1/2 인자를 정리 | 짝수 근 공식 선택지④. |
| 08 | **EXEMPT** — 순환소수를 유리수로 변환하는 사칙연산 과제 | **EXEMPT** — 2/9,7/9,3/9를 적용한 2x²+7x+3=0 인수분해 | (2x+1)(x+3)=0 ⇒ ②. |
| 09 | **EXEMPT** — 치환 t=x²−5x의 두 방정식을 푸는 계산 | **EXEMPT** — t=6,−4에서 각각 x=6,−1,1,4 검산 | 근 집합{−1,1,4,6}, −4는 아님 ⇒ ③. |
| 10 | **EXEMPT** — 반사·평행이동을 식에 순차 적용하는 함수 변환 | **EXEMPT** — −3x²을 왼쪽2 위5 이동한 식 −3(x+2)²+5 | ⑤. |
| 11 | **EXEMPT** — 주어진 식의 꼭짓점·두 근·y절편을 서술로 비교 | **EXEMPT** — −(x−2)²+9의 x절편 −1,5임을 계산해 ② 오류 확인 | x절편−1,5 ⇒ ② 틀림. |
| 12 | **EXEMPT** — (x−1)(x−7)의 축과 최솟값을 인수 대칭으로 판별 | **EXEMPT** — 두 근 평균4, f(4)=−9로 꼭짓점 확인 | V(4,-9) ⇒ ④. |
| 13 | **REQUIRED** — 원본 포물선과 두 좌표의 상대 배치가 y=ax² 계수 추론 조건 | **BENEFICIAL** — 두 점의 대입으로 a=2 및 열린 방향 검증 | V(-2,-4),P(0,4) ⇒ y=2(x+2)²−4 ⇒ ①. |
| 14 | **EXEMPT** — 두 x절편과 y절편이 숫자로 주어져 필수 그림 아님 | **BENEFICIAL** — 두 근과 y절편이 정하는 포물선·꼭짓점의 위치 시각화 | a=−2, y=−2(x+3)(x−1), V(-1,8) ⇒ ③. |
| 15 | **REQUIRED** — 세 포물선과 색칠된 영역 경계가 면적 문제의 핵심 시각 조건 | **BENEFICIAL** — 상하 곡선 간 단면 함수 24−12\|x\|로 좌우 넓이 계산 보조 | 오른쪽 넓이 1/2·2·24=24, 전체48 ⇒ ⑤. |
| 16 | **EXEMPT** — 한 이차방정식 두 근의 차를 근호 형태로 직접 계산 | **EXEMPT** — −2±√5의 차 절댓값 2√5는 수직선 그림 없이 산출 | \|α−β\|=2√5 ⇒ ③. |
| 17 | **EXEMPT** — D/4=4−2a≥0 및 a≠0 두 부등식의 해집합 판단 | **EXEMPT** — a≤2 와 a≠0의 교집합을 부등식으로 정확히 표시 | a≤2,a≠0 ⇒ ①. |
| 18 | **REQUIRED** — 정오각형 ABCDE와 교차 대각선의 닮음 삼각형이 필수 원본 그림 | **BENEFICIAL** — AP=2, CP=x와 오각형 닮음에서 x²−2x−4=0 도형 비례 보조 | x²=2(x+2), 양의 x=1+√5 ⇒ ④. |
| 19 | **REQUIRED** — 원본 두 직선의 기울기·위치에서 계수의 부호를 읽어야 함 | **BENEFICIAL** — a<0,b<0,c>0에서 아래로 열리고 축은 왼쪽임을 비교 | a<0,b<0,c>0 ⇒ 축 −b/(2a)<0 ⇒ ②. |
| 20 | **EXEMPT** — 두 포물선·직선이 수식으로 모두 주어진 좌표 넓이 문항 | **BENEFICIAL** — 세 점 A(0,-3),B(3,3),C(0,3)을 보조 연결 | 밑변 AC=6, 높이3 ⇒ 넓이9 ⇒ ⑤. |
| 21 | **EXEMPT** — 판별식으로 실근 개수의 기준을 기술하는 설명형 서술 | **EXEMPT** — D>0,=0,<0의 2·1·0개와 제시식 D1=0,D2=−8을 기호 검증 | 각각 실근1개,0개. |
| 22 | **EXEMPT** — 세 조건을 ax²+bx+4의 연립식으로 푸는 계산형 | **EXEMPT** — a+b=1,a−b=5를 풀면 a3,b−2 | y=3x²−2x+4. |
| 23 | **EXEMPT** — 일반식 px²+qx+r의 완전제곱 일반 증명 | **EXEMPT** — p(x+q/2p)² + r−q²/4p로 축 및 꼭짓점 도출 | 축−q/(2p), V(−q/2p,r−q²/4p). |
| 24 | **EXEMPT** — 근과 계수 관계 공식 없이 직접 근을 구하는 대수 서술 | **EXEMPT** — 근−2±√5의 합−4 곱−1, 새 방정식3(x+4)(x+1) 전개 | a=15,b=12,a+b=27. |


### BLOCKED 증명·반례

1. **23_연향중 18 P/S — 필수 포물선 그림 누락.** 발문은 “아래 그림과 같을 때” 계수 `a,b,c`의 부호를 정하라 하나, JS q18에 `image` 참조가 없고 원본 `archive/assets/images/23_연향중_1학기_기말_중3_유사/`에도 q18 SVG/이미지가 없다. 답지/해설은 근거 없이 `a>0,b<0,c<0`(①)로 특정한다. `f(x)=(x−2)^2−5=x²−4x−1`은 ①, `g(x)=(x−2)^2−1=x²−4x+3`은 ③이고 두 그래프 모두 **아래로 볼록·축 x=2>0**, 그러나 y절편 부호가 다르다. 주어진 텍스트만으로 둘을 구별할 수 없음. **임의 그림을 제작해 ①을 정당화하지 않았으며 q18 P/S 공식 plan 미작성.**
2. **23_연향중 23 P — 학생용 답안 그래프 선노출.** 발문은 `y=3x²−12x+7`을 완전제곱하고 **꼭짓점·축을 구해 직접 그래프를 그리라**고 요구하지만, `q23-problem.svg`의 `f-branch-0`에 이미 포물선 전체 **303/303 표본**이 실제로 그려져 있다. 픽셀 역변환으로 꼭짓점 `(2,−5)`와 정확한 `y=3(x−2)²−5`임을 독립 확인. 학생은 그리기 답을 원본 SVG에서 직접 볼 수 있다. 새 학생용 P 계획을 중복 제작하지 않고 **P=BLOCKED**, 해설축 S만 실행형 plan 작성. 제목/접근성뿐 아니라 **실제 그려진 곡선** 자체가 답 선노출인 유형.

## 3. 공식 실행형 plan 전체 목록

20개 모두 `capability`가 `construction-spike-v1` 또는 `piecewise-polynomial-spike-v1`이고, 순수 설명/레거시 EXEMPT JSON은 0개.

- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q17-problem.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q17-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q20-problem.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q20-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q22-problem.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q22-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q23-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q24-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q16-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q19-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q13-problem.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q13-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q15-problem.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q15-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q18-problem.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q18-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q19-problem.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q19-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q20-solution.plan.json`
- `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q14-solution.plan.json`

### 실제 그리기 필드 및 원문 결속

- 이번 20개 plan에 대해서만 **실제 실행형 그리기 필드 항목 270개**(아래 항목별 합산, 중복 기록하는 `mathPlan.nodes` 및 `displayPoints`는 서로 다른 소비 필드이므로 각각 계산). 0인 항목도 명시.
- 20/20 `sourceQuote`가 해당 원본 JS `questionBank[n-1].content`의 실제 부분문자열과 정확히 일치.
- **193/193 `sourceConditions[].mappedTo`**가 같은 plan의 실제 JSON 경로에 존재(매핑 설명문 자체에만 있는 값 없음). 항목을 각 plan별로 독립 열람/수집. 수학적 값도 포물선 계수·꼭짓점·포물선 교점·색칠 상하 경계·정오각형 비·판 너비/접힘 길이와 대조.
- 공식 렌더를 소비하지 않는 `caption`, `accessibilityDescription`, `sourceConditions`, `newVisualInformation` 항목은 **270에 포함하지 않았다**. 특히 `graphPlan.pieces`, `graphPlan.referenceCurves`, `graphPlan.regions`, `mathPlan.nodes`, `displaySegments`, `planeMarks.dimensions/regions` 등의 값에 실제 수학 사실 결속.
- `sourceConditions` 193건을 곧 193개 서로 다른 그리기 필드라고 주장하지 않음: 같은 필드가 복수 원본 조건을 받을 수 있고, 270은 별도의 실제 소비 필드 계수임.

| 엔진 소비 필드 | 실제 엔트리 수 |
|---|---:|
| `nodes` | 50 |
| `displayPoints` | 50 |
| `displaySegments` | 50 |
| `displayLines` | 0 |
| `displayCircles` | 0 |
| `planeDimensions` | 8 |
| `planeRegions` | 2 |
| `graphPieces` | 14 |
| `graphReferenceCurves` | 5 |
| `graphReferencePieces` | 4 |
| `graphRequiredPoints` | 23 |
| `graphBreakpoints` | 0 |
| `graphRegions` | 4 |
| `graphOverlayPoints` | 42 |
| `graphOverlaySegments` | 14 |
| `graphOverlayPolygons` | 4 |
| `graphOverlayLines` | 0 |
| **합계** | **270** |

수학적 값의 독립 대조 핵심:
- 연향17 `y=x²+4x+5`, V(-2,1), (0,5), 축 `x=−2`; 연향20 원/평행이동 `f=(x+3)²/2+2`, `g=(x−3)²/2+2`, 교점 x=0, 정점 B(−3,2),C(3,2), A(0,13/2), D(6,13/2), 넓이27.
- 연향22 P는 **원본 투영 비례를 따라**, 해설축은 x5를 적용한 실제 접힘 단면으로 각각 12점·14모서리와 바닥 영역·40/x 치수를 도형 필드에 대응. P의 비례 모식도는 **길이 x의 정답 치수를 직접 표시하지 않음**. 해설은 x(40−2x)=150에서 5 또는15 중 바닥이 더 길다는 조건으로 x5 채택.
- 연향23 S 완전제곱 `3(x−2)²−5`의 정점(2,−5), y절편(0,7), 대칭점(4,7); 연향24 S 삼각형의 수직 밑변7, 수평 높이2로 넓이7.
- 풍덕13 `2(x+2)²−4`의 두 원본 점; 풍덕14 `−2(x+3)(x−1)`의 두 x절편과 y절편, 정점(−1,8); 풍덕15 **원본 3 포물선** `f=3x²−12`, `g_L=3(x+2)²`, `g_R=3(x−2)²`, x=0에서 이어지는 상부 곡선 및 `[-2,0],[0,2]` 두 채색 영역, 면적48.
- 풍덕18 정오각형 A..E의 좌표를 **AP=2에 맞추어** 정규화한 길이 모델. 독립 삼각함수 좌표 검산으로 다섯 변 각각 `3.2360679775`, `AP=1.9999999999999996`, `CP=3.23606797749979`; 이론값 `CP=1+√5`와 오차 **0(표시 정밀도)**. 실행형 SOURCE_POINT는 분모 `10^12`의 유리수 근삿값으로 저장하므로 수치/원본 픽셀의 정확한 닮음 불변과 명시적 근삿값 오차를 구분.
- 풍덕19 원본은 기호 `a,b,c` 부호만 결정하는 두 직선, **구체적 계수 원문 부재**. 계획은 음의 기울기·양의 y절편의 직선과 음의 상수 수평선을 같은 위상으로 표시한 정규화 **모식도**. 정해지지 않은 절편의 수학적 수치 패리티 PASS는 주장하지 않음. P 제목/설명에서는 `a,b,c` 부호의 답을 문자로 설명하지 않음.
- 풍덕20 S `A(0,−3),B(3,3),C(0,3)`, 삼각형 넓이 `6×3/2=9`; 원문 두 포물선은 `f=3x²−3`, `g=−3(x−3)²+3`, 양자의 실제 교점이 없으므로 `referenceCurves.intersectionX=[]`로 정확히 기재.

## 4. 원본 SVG 8개: 원본 점·선·색칠·라벨과 픽셀 역변환

**원본 SVG 존재 범위: 연향 17·20·22·23(4), 풍덕 13·15·18·19(4) = 8개.** 원본이 없는 축/신규 S 보조 도형은 “원본 SVG 대응 PASS”로 기록하지 않았다. 원본 별도의 해설축 SVG 파일은 확인되지 않음.

| 원본 파일 | 원본 점(circle) | 선분(line) | 포물선·직선(polyline) | 영역 | 직접 대응·차이 |
|---|---:|---:|---:|---:|---|
| 연향 q17 | 2 | 0 | 1 | 0 | V(-2,1), P(0,5), 포물선; plan은 점 이름 V/Y로 해설상 구별 |
| 연향 q20 | 4 | 4 | 2 | 0 | A,B,C,D와 AB,BC,CD,DA, 두 포물선; plan 평행사변형 LIGHT 음영 추가(넓이 영역 강조), P 좌표 라벨 비공개 |
| 연향 q22 | 0 | 14 | 0 | 1 | 원본 `sAB,sBC,sCD,sDA,sEF,sFG,sGH,sHE,sEEt,sHHt,sFFt,sGGt,sEtHt,sFtGt` 14개에 맞춰 재제작, 바닥 `EFGH` LIGHT 색칠과 `40`·`x` 치수; 원본 원근·점선은 엔진 평면 투영의 차이로 남음 |
| 연향 q23 | 0 | 0 | 1 | 0 | 원본 곡선이 답을 이미 그림; P BLOCKED, S에만 동일 함수 해설 신규 계획 |
| 풍덕 q13 | 2 | 0 | 1 | 0 | V(-2,-4),P(0,4) 및 `y=2(x+2)²−4` 대응 |
| 풍덕 q15 | 4 | 0 | 3 | 1 | 원본 교점/정점 네 점 및 세 포물선, 원래 한 채색 영역을 **동일한 합집합인 좌·우 두 영역으로 의도적 분할** |
| 풍덕 q18 | 6 | 8 | 0 | 0 | 정오각형 A..E,P 6점, AB,BC,CD,DE,EA,AP,PC,BE 8 원본 선분; 엔진은 BE를 BP+PE로 분할하여 총9 선분(기하 위치 동일), AP=2·CP=x 보존 |
| 풍덕 q19 | 0 | 0 | 2 | 0 | y=b 수평선, y=ax+c 음의 경사선; 수치 계수 원문 없음, 기호·위상만 대응. 엔진 추가 보조점 이름 L1/R1/L2/R2/Y/H/I은 **원본에는 없는 의도적 추가** |

원본 SVG 좌표 `<line id="x-axis">`의 y0와 `<line id="y-axis">`의 x0를 추출하고, 원본 표기된 곡선 위 점·꼭짓점·축 절편에서 **독립 스케일 sx,sy**를 복원해 `x=(pixel_x−x0)/sx`, `y=(y0−pixel_y)/sy`로 모든 점을 재투영. 수학식 `f(x)`와 역변환 y의 차이를 픽셀 잔차로 확인. 원문에서 숫자 없이 기호만 있는 풍덕19는 실제 주어진 기울기 부호와 선의 직선성/수평성만 검증하고 **가상의 계수 수치 대조라고 주장하지 않는다**.

| 원본 그래프 | polyline 수 | 전수 픽셀 수 | 일치 | 최대 픽셀 잔차(표시 자리) | 복원된 축 배율 sx, sy |
|---|---:|---:|---:|---:|---|
| 23_연향 17 | 1 | 301 | 301 | 0 | 113.718254, 75.812169 |
| 23_연향 20 | 2 | 898 | 898 | 0 | 21.747289, 21.747289 |
| 23_연향 23 | 1 | 303 | 303 | 0 | 74.666667, 7.293447 |
| 23_풍덕 13 | 1 | 303 | 303 | 0 | 64.367816, 9.431182 |
| 23_풍덕 15 | 3 | 905 | 905 | 0 | 20.740741, 20.740741 |
| 23_풍덕 19 | 2 | 601 | 601 | 0 | 직선 기울기·부호만 |
| **계** | **10** | **3311** | **3311** | **불일치 0** | |

포물선 5개 SVG의 픽셀 **2,710/2,710**는 구체적 함수식·역변환 일치, 풍덕19의 두 기호 직선 픽셀 **601/601**는 직선성·수평성·부호 일치: 전체 **3,311/3,311**. 단 표본을 모두 검산했다는 말은 실제 신규 plan의 SVG 렌더 검증을 뜻하지 않음.

의도적 보조 작도/신규 시각 정보: 연향20 평행사변형 내부 음영, 연향22 평면 엔진의 입체 투영 재구성/해설 x=5 재비례, 연향23 S에 원본 없는 꼭짓점 대칭점(4,7) 좌표, 연향24 S 삼각형 ABO, 연향16·19 S 추가 꼭짓점·동고점, 풍덕14 S 네 핵심 좌표, 풍덕15 두 색칠 부분으로 분할, 풍덕18 BE 선분 분할과 AP=2 정규화, 풍덕19 원본 없는 보조 원점·끝점 이름, 풍덕20 S 새 삼각형 ABC. 원본과 정확히 같은 SVG 픽셀을 만들어 냈다고 주장하지 않음.

## 5. 공식 lint 실제 실행 결과 및 렌더 직접 실행

모든 20개 경로가 정확히 `production/plans/23_연향중_1학기_기말_중3_유사/*.plan.json` 및 `.../23_풍덕중_1학기_기말_중3_유사/*.plan.json` 두 glob을 **셸 확장한 실제 파일**로 CLI에 전달됐다(디렉터리 단독 인자 아님).

```bash
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/*.plan.json archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/*.plan.json
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/*.plan.json archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/*.plan.json
```

- Shallow: 계획20, **OK/PASS 20, FAIL 0, SKIP 0**, 종료0.
- Full: 계획20, **OK/PASS 20, FAIL 0, SKIP 0**, 종료0.
- 초기 누락 sparse checkout 파일·폰트, 일부 JSON 필드 오류를 공식 모듈 복원·수정해 전수 재실행. 위 숫자는 최종 결과만, 초기 FAIL을 숨기거나 PASS로 치환하지 않음. Full lint도 **정적 유효성**, 공식 SVG 렌더 PASS가 아니다.

실제 다음 명령을 공식 렌더 파일로 직접 실행:

```bash
node archive/tools/geometry-equation/production/render-plan.mjs --item .tmp/render-yeon-q20-item.json --plan archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q20-problem.plan.json --out .tmp/render-yeon-q20-output
```

`--item` 실제 JSON 내용: `{"sourcePath":"archive/exams/similar/middle/m3/1final/23_연향중_1학기_기말_중3_유사.js","ordinal":20}`.

재현 로그 핵심: `{"status":"FAILED","stage":"measure","code":"ARCHIVE_PREFLIGHT_FAIL","detail":"browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome"}`. **프로세스 종료 코드 1**. `/opt/google/chrome/chrome` 본체 존재 검사 실패. 출력 디렉터리에 `figure-result.json` 및 `attempts.jsonl` 진단만 생성, **실제 SVG 0개**. 따라서 공식 렌더 **RENDER_NOT_RUN** (실렌더 시작 불가), 원본 학생 화면 확인 **NOT_RUN**, A4 출력/인쇄 확인 **NOT_RUN**, 신규 SVG 시각 픽셀 패리티 **NOT_RUN**. 이 실패는 계획 JSON의 full lint PASS를 무효화하지도, 렌더가 PASS되었다는 뜻도 아니다.

## 6. 병합 전후 Git blob 증거

- 제작용 별도 브랜치와 정상 PR 경유, **main 직접 커밋 없음**.
- 병합 직전 `origin/main` SHA `3e8eaa48fa9b96f33c8c91a585537a245e532452`; PR **88/88**, 실제 파일 경로 **3,579** 전수 재수집, target 직접 충돌0; 시작 SHA와 달라진 새 main에서도 배정 두 공식 plan 0개를 Git tree에서 재확인.
- 제작 **PR #3538**, 정상 squash 병합 SHA **`4424c0195c46cf41752dfa4b7e15850e6a326d28`**. 이 PR의 실제 변경 파일 조회 **21건**과 로컬 고유 파일 목록 **21건** 일치.
- 제작 병합 직후 원격 `origin/main=4424c0195c46cf41752dfa4b7e15850e6a326d28` fetch. 아래 21개 모든 파일마다 `git hash-object <로컬 작성본>`, `git rev-parse origin/main:<경로>`, `git show origin/main:<경로> | git hash-object --stdin`에 상당하는 **실제 바이트별 원격 readback**을 각각 독립 실행. **21/21 일치, 불일치0**. 원격 Git blob SHA 하나만 읽은 것이 아니라 해당 경로 본문을 재읽고 다시 해시함.
- Git 증거 보완 PR은 정상 작업 브랜치/PR로 이 문서 자체를 추가 수정하고, 그 보완 PR의 병합 SHA 및 최종 readback은 동일 사이클 최종 보고에 명시한다. 최종 원격 main SHA는 보완 PR 병합 후 확정한다.

| 고유 변경 파일 경로 | 로컬 작성본 Git blob SHA | 제작 병합 후 원격 main blob SHA | 검증 |
|---|---|---|---|
+| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q16-solution.plan.json` | `35ddb252f58c55aa788a24dc2147f73afa39c211` | `35ddb252f58c55aa788a24dc2147f73afa39c211` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q17-problem.plan.json` | `42db979cba43452c67694430805330d8d49c4bf9` | `42db979cba43452c67694430805330d8d49c4bf9` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q17-solution.plan.json` | `f310828d088629570e6046eadbb25989d04d0f88` | `f310828d088629570e6046eadbb25989d04d0f88` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q19-solution.plan.json` | `598cbbfb9314f22b128a02b0bcdafd4c98332e06` | `598cbbfb9314f22b128a02b0bcdafd4c98332e06` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q20-problem.plan.json` | `e1c7272738e32a0e135ccf40a73913e712a4cbed` | `e1c7272738e32a0e135ccf40a73913e712a4cbed` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q20-solution.plan.json` | `f59917273e8db1dc83b51b858c2e813adf43d778` | `f59917273e8db1dc83b51b858c2e813adf43d778` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q22-problem.plan.json` | `1adae79cfb63b75dd30c5caa7734832d791977f5` | `1adae79cfb63b75dd30c5caa7734832d791977f5` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q22-solution.plan.json` | `dc1480ff61ad649abc7887531989762719409bd9` | `dc1480ff61ad649abc7887531989762719409bd9` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q23-solution.plan.json` | `53be24edd6241756378d31a2b229e2fea4c1ca29` | `53be24edd6241756378d31a2b229e2fea4c1ca29` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_연향중_1학기_기말_중3_유사/q24-solution.plan.json` | `a589691b52fb2d35f93dd53bc8a5d21ca53fe272` | `a589691b52fb2d35f93dd53bc8a5d21ca53fe272` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q13-problem.plan.json` | `10356c97e7596b8c56f3ff9dad469fa9277ad97b` | `10356c97e7596b8c56f3ff9dad469fa9277ad97b` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q13-solution.plan.json` | `13941cd51f20217f79d74685341dacc03d08f9df` | `13941cd51f20217f79d74685341dacc03d08f9df` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q14-solution.plan.json` | `83ea4177127eab461368cfbd5e3b90c315eaae71` | `83ea4177127eab461368cfbd5e3b90c315eaae71` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q15-problem.plan.json` | `38d29333a5ab27f8ad1da17899bbdd27b640d608` | `38d29333a5ab27f8ad1da17899bbdd27b640d608` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q15-solution.plan.json` | `d68b1a578eef2cdd3b0d53d6ed2d8449b8a9e54e` | `d68b1a578eef2cdd3b0d53d6ed2d8449b8a9e54e` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q18-problem.plan.json` | `daf54f24f95db5951eb4697af209c6db7a12acbe` | `daf54f24f95db5951eb4697af209c6db7a12acbe` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q18-solution.plan.json` | `d4f9711935aa65933021e9f5788f620185e84ce4` | `d4f9711935aa65933021e9f5788f620185e84ce4` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q19-problem.plan.json` | `9221fd1fd8af39572a8b820f7eb19fbf846b13f8` | `9221fd1fd8af39572a8b820f7eb19fbf846b13f8` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q19-solution.plan.json` | `442f6a12878ffd0c831a469b1746e4c3cbbdd7e5` | `442f6a12878ffd0c831a469b1746e4c3cbbdd7e5` | 일치 |
| `archive/tools/geometry-equation/production/plans/23_풍덕중_1학기_기말_중3_유사/q20-solution.plan.json` | `f285fffe481dd0b90ea1042126543aa61bce363a` | `f285fffe481dd0b90ea1042126543aa61bce363a` | 일치 |
| `docs/operations/m3-sim-1final-23-yeonhyang-23-pungdeok-visual-audit-20261129.md` | `af8717d2fd4baf4ac926c53d4a157df22f61d871` | `af8717d2fd4baf4ac926c53d4a157df22f61d871` | 일치 |
- 완료 게이트: 원본 BLOCKED 3축 및 렌더·학생/A4 NOT_RUN이 남아 시험지 전체 **미완료**, Windows 큐 **미접근 / 상태 미확인 / 체크·변경 없음**.

## 7. 선정만 한 그다음 두 중3 유사시험지

다음 후보는 `archive/exams/similar/middle/m3/1final/22_매산중_1학기_기말_중3_유사.js` (**24문항**)와 `.../22_신흥중_1학기_기말_중3_유사.js` (**23문항**). 선정 시점 `44dea9d6ca3c5e3988618eb2113bbaef0e3698df`의 원격 Git tree 두 JS 파일 존재·공식 `production/plans/<stem>/` 각각0, 전수 열린 PR 87개 3,573 실제 경로와 stem 직접 충돌 각각0, 과거 완료된 정확한 파일 경로와 다름. `docs/operations/`의 기존 이 라인 감사 문서 명단에도 같은 두 stem 완료 항목 없음. **이 둘은 선정만 했으며 production plan 제작/JS 수정/큐 변경을 일절 시작하지 않았다.** 다음 창은 최신 재검증 후 진행.

## 8. 새 창 독립 실행용 완전 후속 프롬프트

# 후속 독립 실행 인수인계 — 중3 유사 1학기 기말 SVG production plan 정확히 한 사이클

저장소 `icefoxtail/AP------`; 이번에 **선정만** 한 다음 두 대상:
1. `archive/exams/similar/middle/m3/1final/22_매산중_1학기_기말_중3_유사.js` (선정 시 24문항).
2. `archive/exams/similar/middle/m3/1final/22_신흥중_1학기_기말_중3_유사.js` (선정 시 23문항).
예상 47문항·94축. 최신 원격 원본으로 재확정할 것. 2026-11-29 선정 시 원격 main Git tree 파일 존재, 각 공식 production/plans/<stem>/ 0개, 당시 87개 열린 PR의 실제 3,573 변경 경로 전체와 각 직접 충돌 0건, 별도 유사시험지임을 확인. **과거 증거이므로 시작 시 반드시 최신 갱신.**

직전 처리한 23_연향중/23_풍덕중 및 26_팔마중/23_매산중, 26_삼산중/26_왕운중, 24_연향중/24_신흥중, 25_풍덕중/24_왕운중, 25_연향중/25_왕운중과 PR #3531/#3530/#3522/#3515/#3514/#3506/#3505/#3502 및 #3499,#3494,#3491,#3489,#3487,#3486,#3480,#3476,#3473,#3469,#3467,#3464,#3460,#3450,#3447,#3442,#3441,#3436 대상은 중복 금지.

## 필수 실행(한 호출=이 두 시험지 정확히 한 사이클)
1. 최신 `origin/main` fetch 및 원격 SHA 확인. 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `visual-svg.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, 관련 품질 게이트와 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`를 직접 읽고 적용. 기존 main 작업트리를 깨끗하게 두고 별도 작업 브랜치와 별도 worktree 생성.
2. **열린 PR 전체**를 페이지 빠짐없이 조회해 각 PR의 실제 변경 파일 경로 전부 수집. 두 stem 원본 JS, `archive/assets/images/<stem>/`, 레거시 `<stem>_plans/`, 공식 `production/plans/<stem>/`, 관련 감사 문서 경로를 직접 충돌 대조; 원격 main Git tree 공식 plan 0건 재검사. 완료 중복/충돌 시 중3 유사 중 plan 0·경로 무충돌 2건만 대체 선정하고 증거 기록.
3. 최신 원격 JS에서 문항 수와 P/S 전체 축 산출. 각 축 독립 REQUIRED/BENEFICIAL/EXEMPT/BLOCKED 판정, 모든 EXEMPT 축별 별도의 구체적 수학·교육 사유. 원문 오류·모순·필수 도형/보기 누락·복수/무정답·풀이 불일치·학생 SVG 제목/설명/라벨 답 선노출은 BLOCKED 및 독립 수치 계산/실제 반례, 원본 임의 보정 금지.
4. 필요한 것만 공식 `archive/tools/geometry-equation/production/plans/22_매산중_1학기_기말_중3_유사/`, `.../22_신흥중_1학기_기말_중3_유사/`의 실행형 JSON plan 작성. 설명 상태 JSON/수제 SVG/임의 생성기/엔진 우회/레거시 EXEMPT 집계 금지. `mathPlan.nodes`, `displayPoints/Segments/Lines/Circles`, `planeMarks`, `graphPlan.pieces/requiredPoints/overlays/regions`, `chart.points/regions` 등의 **실제 렌더 소비 필드**에 수학적 조건을 결속. 학생 P축 정답·숨은 좌표·값 선노출 절대 금지, S축만 계산값·보조 작도.
5. 원본 JS·실제 SVG 전수 sourceQuote 원문 부분문자열, `sourceConditions[].mappedTo` 존재/수학값, DRAWN_FEATURE_PARITY(점·좌표·선·원·호·영역·통계 마커·식별자·라벨·순서), SVG 픽셀 역변환 및 전 문항 독립 수학 재풀이. 의도적 추가/차이 명시, 원본 SVG 없는 축에는 원본 parity PASS 금지.
6. 모든 실제 *.plan.json **파일 경로**를 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`에 넘겨 `--shallow`, 옵션 없는 full 각각 전수 실행, PASS/FAIL/SKIP 총수 대조 및 FAIL 수정.
7. `node archive/tools/geometry-equation/production/render-plan.mjs --item <item.json> --plan <실제 plan> --out <dir>` 직접 실행. stage·error code·exit code·Chrome 존재·결과 SVG 파일 확인. 브라우저 부재면 RENDER_NOT_RUN, SVG/학생 화면/A4 미검증 각각 NOT_RUN.
8. `docs/operations/`에 이 두 시험지만의 감사 문서 작성: 시작/병합전 원격 SHA, 열린 PR 파일 전수 수량, 선정/충돌 근거, P/S 1축씩 사유표, BLOCKED 증명, 공식 계획 전경로, 실제 그리기 필드 및 mappedTo 수, sourceQuote 및 원본 SVG 점/곡선/영역 대응, 독립 47문항 재풀이, shallow/full 로그, 렌더 실패 로그, 학생/A4 상태, 완료 보류 사유, 다음 두 후보.
9. 병합 직전 origin/main 이동/열린 PR 전체 실제 경로 충돌 재검사. 정상 PR 생성·보호 규칙대로 main 병합, 병합 후 **모든 고유 변경 파일별** 로컬 Git blob SHA vs 원격 main 각 경로 blob SHA readback, 일치/불일치 기록. 병합 후 문서 증거는 정상 보완 PR 가능; main 직접 커밋 금지.
10. 원문 BLOCKED나 실제 렌더/학생/A4 미검증이 남으면 **시험지 전체 완료·큐 체크 보류**. Windows 큐 **미접근/상태 미확인/체크·변경 없음**. 기출·고1/2/3·타 시험지·원본 JS/SVG/이미지·레거시 계획·Windows 큐 무단 수정 금지. 최종 보고는 완료/BLOCKED/NOT_RUN/미완료/접근 불가·미확인 구분, 총 문항·축 R/B/E/X, plan·lint, 실제 그리기 필드, 원문/SVG 대응, 수학 재검산, 렌더 코드, 모든 PR/병합 SHA/최종 원격 SHA, 개별 blob readback 숫자. 마지막에는 그다음 두 건 **선정만** 하고 동일한 완전 후속 프롬프트 작성; 제작은 시작하지 않음.
