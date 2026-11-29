# 중3 유사 1학기 기말 — 왕의중·팔마중 공식 SVG production plan 독립 감사

> 2026-11-30 KST. 정확히 두 JS만 감사·제작. 기존 JS·SVG·이미지·레거시 계획과 Windows 큐 미수정. 정적 판정은 실제 신규 SVG 렌더 PASS가 아니다.

## 원격 증거와 범위

- 착수 origin/main SHA: **62ba752690800da717934a6188f230c1be42362d**. 이전 인계의 99b3eca2를 최신으로 가정하지 않고 fetch. 브랜치 work/m3-sim-1final-21-wangui-palma-20261130의 격리 worktree만 사용. 원래 main checkout은 수정 없이 보존.
- 현행 AGENTS.md, archive/AGENTS.md, docs/agents/{common,visual-svg,typebank-figure-plan-execution,git-evidence,outcome-method-review}.md 및 실제 archive/tools/geometry-equation/production/AUTHOR_GUIDE.md의 관련 공식 capability 계약을 직접 읽음.
- 실제 JS window.questionBank 재파싱: 왕의중 id1~24 **24문항/48축**, 팔마중 id1~25 **25문항/50축**, 합계 **49문항/98축**. 둘 다 archive/exams/similar/middle/m3/1final의 유사 JS이며 기출·고등 시험지 아님.
- 열린 PR을 created<2026-11-20와 created>=2026-11-20으로 분할 검색하여 최대100건 결과 제한을 회피, **124/124** PR 수집. 123개 PR changed-file 경로를 GitHub 모든 파일 페이지에서 **4,460개** 회수. PR **#956**은 API가 HTTP422(too long to generate diff)를 반복 반환해 같은 PR의 GitHub 확인 base SHA 053329c40948e8d18a4c0121bf4c7d9be6ef7c3b와 head SHA 2464f200c8dedba00918f254206b876df9c7d07c를 직접 fetch하여 **git diff --name-only base...head**에서 133경로 회수(해당 PR 메타 changed_files=133과 일치). 최종 **4,593경로/고유4,393/누락0**. GitHub API 오류는 감추지 않으며 133경로는 로컬 Git 역산 증거다.
- 두 후보 정확한 원본 JS·팔마 q23 SVG/이미지·레거시 폴더·공식 plan 폴더·이번 감사 문서의 열린 PR 직접 충돌 각각 0. 최신 원격 Git tree 공식 production/plans/<stem>/ **plan 각 0개**. 기존 정확한 JS 처리 경로 중복 0. 레거시는 왕의 q23 P 1개, 팔마 q19·q20·q23·q24 P 4개, 합계5로 공식 실행형 신규 plan 집계에서 제외.
- 왕의 원본 P SVG 0개. 팔마 원본 P SVG archive/assets/images/21_팔마중_1학기_기말_중3_유사/q23-problem.svg **1개 실재**. 다른 “그림” 언급은 문제별 수학 조건 완전성에 따라 X 또는 R로 분리.

## 전 문항 × P/S축 독립 판정

**R REQUIRED, B BENEFICIAL, E EXEMPT, X BLOCKED**. P·S는 별개 판정이다. 각 E에는 해당 문항과 축에 고유한 수학·교육적 사유가 있으며, 정답을 그림으로 먼저 노출할 우려가 있는 P는 E로 둔다.

| 왕의 번호 | P축 개별 판정·근거 | S축 개별 판정·근거 |
|---|---|---|
| 01 | E: 이항 전개로 계수만 추출, 공간 정보 없음 | E: 3x²−10x+20의 계수 합은 직접 계산 |
| 02 | E: 다섯 보기의 후보 근 대입이 핵심 | E: 각 식의 대입값을 나열하면 완전한 검산 |
| 03 | E: f(−1)=2에 a를 대입하는 한 단계 | E: a−7=2는 수식만으로 충분 |
| 04 | E: 실생활 관계의 함수 차수를 보기별 구별 | E: 거리·둘레 일차, 다각형·표면적·면적 이차의 식 비교 |
| 05 | E: 중근 여부의 인수분해 판정 | E: (x−5)²=0과 판별식 부호로 명확 |
| 06 | E: (x+p)²=q의 해 비교 문제 | E: p=5와 q=7의 계수 대응만 필요 |
| 07 | E: −2 대입으로 a, 다른 근 b를 결정 | E: x²−2x−8 인수분해 설명이 충분 |
| 08 | E: 41−4a의 홀수 완전제곱 열거 | E: a=4,8,10의 합 22는 정수 경우 나열 |
| 09 | E: 판별식이 홀수 제곱인 정수 개수 계산 | E: 5²·7²·9²·11²·13² 목록이 핵심 |
| 10 | E: 시간 t에 따른 변 길이는 본문에 완결 | E: 3t(t−15)=0, 0<t<20 범위 선택 |
| 11 | E: P에서 감소 구간 그래프를 강조하면 답 노출 | B: 아래로 열린 y=−5x²/3의 우측 감소 개형 |
| 12 | E: 다섯 그래프 폭을 P에 겹치면 정답① 누설 | E: 계수 절댓값 4,3,2/3,1,7/2 비교 |
| 13 | E: a 미지인 함수 실곡선을 그리면 a=2 누설 | E: 18=9a의 직접 대입 한 줄 |
| 14 | E: ①~⑤ 그래프 성질을 학생이 판별 | B: y=3x²에서 y=3x²−4로 수직 이동 시각화 |
| 15 | E: P 이동 꼭짓점에 m,n이 노출될 수 있음 | B: 4x²와 4(x+3)²−5의 꼭짓점 이동 비교 |
| 16 | E: a,b를 직선 두 점에서 먼저 풀어야 함 | B: 해설의 −3(x−3)² 개형과 꼭짓점 |
| 17 | E: k 결정 이전의 수치 접점 P는 선노출 | B: k=−7일 때 x=3에서 x축 접하는 곡선 |
| 18 | E: 공통 꼭짓점 그림에서 a,b 답이 직접 드러남 | B: 두 반대 방향 포물선의 공통 꼭짓점 (2,10) |
| 19 | E: 꼭짓점·y절편이 글에 이미 제시됨 | B: y=−2x²+2x+2의 부호 선택지를 그래프로 검산 |
| 20 | R: A 꼭짓점·B y절편·O 원점의 삼각형 실제 구성 | B: A(2,−1),B(0,3)와 밑변·높이 제시 |
| 21 | E: 소수 계수를 10배 한 뒤 인수분해 | E: (3x−2)(x−1)=0 두 근을 수식으로 |
| 22 | E: 계수와 상수항 교환의 순수 대수 문제 | E: a=−1, 근의 공식 3±√10으로 충분 |
| 23 | R: 원본 아래 그래프는 없지만 세 교점이 모두 주어져 유일 복원 가능 | B: x²−2x−8 및 꼭짓점(1,−9)으로 재검증 |
| 24 | E: 두 절편 거리10과 대칭축은 완전한 텍스트 조건 | B: S에서 A(−2,0), B(8,0)과 축 x=3 비교 |

왕의 **R2/B10/E36/X0**, 공식 plan 12개.

| 팔마 번호 | P축 개별 판정·근거 | S축 개별 판정·근거 |
|---|---|---|
| 01 | E: 등식 정리해 이차항 존재를 고르는 보기 | E: ①④만 이차방정식이라는 차수 검산 |
| 02 | E: 3x²−x−4의 단순 인수분해 | E: (3x−4)(x+1)=0이면 완결 |
| 03 | E: −4 대입 뒤 a,b만 계산 | E: a=6, b=−2 직접 인수분해 |
| 04 | E: 근 두 개를 A<B로 배치해 차 계산 | E: 근 −4,6의 차 −10으로 충분 |
| 05 | E: a>0인 중근 판별식 계산 | E: a=3/2, b=−3의 제곱인수 확인 |
| 06 | E: a−1/a=4의 역수 대수 조작 | E: 제곱해 18만 계산, 공간개념 없음 |
| 07 | E: (x−3)²=16의 제곱근 경우 분리 | E: x=7 또는 −1을 직접 나열 |
| 08 | E: 완전제곱식 (x−2)²=11/4 | E: a/b=−8/11의 분수 계산 |
| 09 | E: 계수 분모 제거·근의 공식 | E: 판별식41로 분자 a=−3,b=41 확인 |
| 10 | E: 두 방정식 공통근을 인수분해로 확인 | E: x=3을 세 번째 식에 대입해 k=15 |
| 11 | E: 후보 a마다 판별식이 유리수 제곱인지 검사 | E: a=3일 때 17이 제곱수가 아님 |
| 12 | E: P 그래프 폭 비교는 정답⑤를 선노출 | B: S에서 y=5x²와 y=x²/3의 폭 비교 |
| 13 | E: 주어진 점 대입으로 a를 결정 | E: 18=9a로 끝나는 계수 검산 |
| 14 | E: 두 함수의 공통 성질을 학생이 보기 판별 | B: 두 포물선의 원점·y축 대칭 비교 |
| 15 | E: x축 대칭으로 계수 부호만 반전 | E: −5x²/4 식으로 충분한 설명 |
| 16 | E: a를 결정하기 전 y=ax²−3 그림 선노출 우려 | E: 5=4a−3에서 a=2 바로 계산 |
| 17 | E: m+n을 묻는 P에서 이동 좌표 수치 노출 위험 | B: (4,−5) 꼭짓점과 이동한 곡선 |
| 18 | E: 보기 ㉠~㉤의 참거짓은 학생 스스로 판단 | B: 꼭짓점(−2,4)과 y절편−8의 곡선 |
| 19 | X: “오른쪽 그림” 원본 image 없음, 계수의 부호 조건 부족 | X: a>0,c>0,p>0,q<0을 해설이 누락 그림에서 가정 |
| 20 | R: “오른쪽” SVG 없지만 함수식으로 삼각형 ABC 유일 작도 | B: 세 교점과 AB=6·높이8의 넓이 검산 |
| 21 | E: 꼭짓점·y절편 수치가 원문에 제시 | B: S에서 x<0일 때 y>5인 개형으로 III사분면 제외 |
| 22 | E: 지정된 인수분해/근 공식 풀이만 요구 | E: 두 별도 방정식의 근을 수식으로 확인 |
| 23 | R: 실제 P SVG의 외곽12선·접는 점선4개·2cm·x/x+5 표시 필요 | B: S 전개도에 밑면12×7, 높이2, x=11을 보조 표시 |
| 24 | X: “다음 그림과 같은 그래프” 필수 접점·y절편 없고 asset 없음 | X: 해설 (3,0),(0,3)은 보이지 않는 그림에서 임의 추론 |
| 25 | E: 표준형·꼭짓점을 묻기에 P 그래프 완성은 정답 선노출 | B: S에서 y=−(x−3)²+4, 축 x=3을 시각화 |

팔마 **R2/B8/E36/X4**, 공식 plan 10개. **합계 R4/B18/E72/X4=98축**, 신규 공식 plan **22개**. 각 R/B축은 문제·해설 기능과 별도로 실질 그림 소비 필드를 갖는다.

## 독립 수학 재풀이 — 전체 49문항

정답 문자열의 선택 번호를 먼저 참이라 가정하지 않고, 대입·인수분해·그래프 성질로 결론을 도출했다. X는 원문 발문에 없는 정보를 해설이 이용한다는 반례다. 모든 식의 해·분모·양수 조건을 다시 점검했다.

| 왕의 qid | 독립 계산과 선택지·답 검증 |
|---|---|
| 01 | 3x²−6x=4x−20 → (a,b,c)=(3,−10,20) → 합13=③ |
| 02 | ①−2, ②0, ③−2, ④60, ⑤−5를 각 LHS에 대입한 값으로 ②만 0 |
| 03 | f(−1)=−3−4+a=a−7=2 → a=9=⑤ |
| 04 | ①50x·③4πx는 일차, ②x(x−3)/2·④24x²·⑤x²−4x는 이차 → ①③ |
| 05 | ③x²−10x+25=(x−5)²만 중근; ①±2, ②0·4, ④실근 없음, ⑤D=77 |
| 06 | 근 중심−5와 반폭√7 → p=5,q=7,p+q=12=④ |
| 07 | x=−2 대입 4−2a−8=0 → a=−2, 나머지 근4 → a+b=2=② |
| 08 | D=41−4a≥0, 홀수 제곱 후보 25·9·1 → a=4,8,10, 합22=④ |
| 09 | 4a+9=(2x+3)², 13<4a+9<209에서 5²·7²·9²·11²·13² 5가지 → ② |
| 10 | (20−t)(15+3t)=300 → 3t(15−t)=0, 0<t<20이므로 t=15=④ |
| 11 | y=−5x²/3에서 x>0의 증가 x에 대한 y 감소 → ③ |
| 12 | 폭은 |a|의 역순. 4가 3,2/3,1,7/2보다 크므로 ① |
| 13 | x축 대칭 y=2x², x=−3일 때 k=18=① |
| 14 | 3x²−4의 축 x=0, 꼭짓점(0,−4), 양의 계수; 이동 방향 y축 −4이므로 거짓⑤ |
| 15 | 4(x−m)²+n =4(x+3)²−5 → m=−3,n=−5,m−n=2=④ |
| 16 | 직선 (0,3),(1,0)에서 a=−3,b=3 → y=−3(x−3)², 꼭짓점(3,0), 위로 볼록① |
| 17 | −2x²/3+4x+k+1=−2(x−3)²/3+k+7; 꼭짓점 y=0 → k=−7=⑤ |
| 18 | 첫 꼭짓점(2,a−4), 둘째(b/2,b²/4+6) 일치 → b=4,a=14,ab=56=③ |
| 19 | (1/2,5/2),(0,2)에서 a=−2,b=2,c=2. ab=−4, 4a+2b+c=−2, b/c=1, a+b+c=2, abc=−8; 거짓⑤ |
| 20 | A(2,−1), B(0,3), O(0,0) → 1/2×OB3×수평거리2=3=② |
| 21 | 0.3x²−0.5x+0.2=0 → (3x−2)(x−1)=0 → x=2/3,1 |
| 22 | 바꾼 식 9+3a+6a=0 → a=−1, 원래 x²−6x−1=0 → x=3±√10 |
| 23 | 근 −2,4이므로 y=a(x+2)(x−4), y(0)=−8=−8a → a=1 → x²−2x−8 |
| 24 | 두 근의 중점이 축 x=3, 차10 → 근−2,8; 근의 곱 k=−16 |

| 팔마 qid | 독립 계산과 선택지·답 검증 |
|---|---|
| 01 | ①x²−3x−5=0·④5x²+2x=0만 이차; ②와③은 일차,⑤ 등호 없음 → ①④ |
| 02 | 3x²−x−4=(3x−4)(x+1), 근−1,4/3=④ |
| 03 | x=−4 대입 16−4a+8=0 → a=6, 근−2가 b → 합4=③ |
| 04 | x²−2x−24=(x+4)(x−6), A=−4<B=6 → 차−10=① |
| 05 | D=(4a)²−4(2a+6)=0 → 2a²−a−3=0 → a=3/2(양수), 중근 b=−3 → 합−3/2=① |
| 06 | a²−4a−1=0과 a≠0에서 a−1/a=4 → 제곱하여 a²+1/a²=18=⑤ |
| 07 | (x−3)²=16 → x=−1,7=⑤ |
| 08 | 4x²−16x+5=0 → (x−2)²=11/4 → a=−2,b=11/4, a/b=−8/11=① |
| 09 | 2x²+3x−4=0 → x=(−3±√41)/4 → a+b=−3+41=38=④ |
| 10 | 첫 근−7,3; 둘째 근3,5 → 공통근3. 세 번째에 대입 30−2k=0 → k=15, 합18=③ |
| 11 | D=29−4a: a=1→25, a=3→17(유리수 제곱 불가), 13/4→16,5→9,25/4→4 → ② |
| 12 | 아래로 볼록인 양의 계수 1/3,5 중 |5| 최대 → y=5x², ⑤ |
| 13 | (−3,18)을 y=ax²에 대입 → a=18/9=2=④ |
| 14 | 두 포물선 y=−4x²·y=x²/3은 원점 통과·y축 대칭, 폭㉢·항상 음수㉣은 공통 거짓 → ㉠㉡=② |
| 15 | x축 대칭으로 y=−(5/4)x²=① |
| 16 | 이동 후 식 y=ax²−3에 (2,5) 대입 → 4a−3=5 → a=2=③ |
| 17 | −x²+8x−21=−(x−4)²−5, m=4,n=−5 → m+n=−1=② |
| 18 | −3(x+2)²+4의 꼭짓점(−2,4), y(0)=−8, 축−2. ㉠㉡㉣만 참=② |
| 19 | **X 반례 아래**: 첨부 없는 “오른쪽 그래프”의 a,c,p,q,b 부호 미결정 |
| 20 | −x²−2x+8=−(x+4)(x−2) → A(−4,0),B(2,0),C(0,8) → 1/2×6×8=24=④ |
| 21 | 꼭짓점(2,−3),y절편5 → y=2(x−2)²−3. x<0이면 y>5이므로 제3사분면 미통과=③ |
| 22 | (1) x(x+7)=0 → 0,−7. (2) 2x²−6x+1=0 → (6±√28)/4=(3±√7)/2 |
| 23 | 원래 가로 x+5, 세로 x; 절단2씩 → 밑면 (x+1)(x−4), 높이2 → 2(x+1)(x−4)=168 → (x−11)(x+8)=0, x>4 → x=11 |
| 24 | **X 반례 아래**: 접점(3,0)·y절편(0,3)이 원문 텍스트에 없어 함수 미정 |
| 25 | −x²+6x−5=−(x−3)²+4 → 꼭짓점(3,4), 축 x=3 |

## BLOCKED 4축 독립 반례 및 내용과 그림을 분리한 판정

1. **팔마 q19 P/S**: 유일한 수학 식은 y=ax²+bx+c, 그리고 “오른쪽 그림과 같다”뿐. JS image/solutionImage 없음; 원본 SVG·PNG 경로도 Git tree에서 발견되지 않음. 예를 들어 **f₁(x)=(x−2)²−1 = x²−4x+3**은 a>0,c>0,p=2>0,q=−1<0,b<0으로 보기⑤만 거짓이다. 반면 **f₂(x)=(x+2)²−1 = x²+4x+3**은 a>0,c>0,p=−2<0,q=−1<0,b>0이어서 보기③만 거짓이다. 같은 문장에 두 다른 정답이 가능하므로 원문 조건으로는 ⑤를 증명할 수 없다. 해설의 제4사분면 꼭짓점이라는 전제가 빠진 그림에서만 등장한다. P·S 각각 **BLOCKED**, 그림 재창작·원본 수정 없음.
2. **팔마 q24 P/S**: 본문은 “다음 그림과 같은 그래프”만 제시하며 함수식·꼭짓점·접점·절편이 없고 image/solutionImage도 없다. **g₁(x)=(x−3)²/3**은 해설의 꼭짓점 (3,0), y절편 (0,3), 계수합4/3을 준다. **g₂(x)=(x−3)²**는 꼭짓점 (3,0)은 같아도 y절편 (0,9), 계수합 1−6+9=4를 준다. **g₃(x)=(x−1)²**는 꼭짓점 (1,0)인 또 다른 유효 이차함수다. 빠진 그림을 모르면 답이 하나로 결정되지 않는다. P·S 각각 **BLOCKED**, 해설 값을 원문 필수 조건으로 창작하지 않음.
3. **왕의 q23 P**의 “아래 그래프” SVG 부재 및 **팔마 q20 P**의 “오른쪽” SVG 부재는 별도로 인정한다. 두 경우는 원문이 x/y절편 세 점 또는 정확한 함수식을 이미 명시하므로 계산이 유일하다. 각각 해당 P를 REQUIRED로 도식화했으나 이를 **원본 SVG를 실제 비교한 PASS로 표시하지 않음**.

## 원본 P SVG 식별자·픽셀 수학 좌표 역변환·의도적 차이

- 원본 존재는 **팔마 q23 P 1개**뿐. XML 직접 읽기: viewBox 500×400, 12개의 sAB~sLA 외곽 직선, 4개의 fCL/fFI/fCF/fLI 접는 선(모두 stroke-dasharray), 치수 label dCut=2cm, dX=x cm, dW=(x+5)cm; 다른 수치 11cm·7cm는 원본 텍스트로 표시되지 않는다. 원본 title·desc의 부피168은 발문에 주어진 사실이다.
- 원본 픽셀 좌표: A=(99.976441753,120.119951561), B=(99.976441753,272.016467347), C=(143.375446264,272.016467347), D=(143.375446264,315.415471857), E=(403.769473325,315.415471857), F=(403.769473325,272.016467347), G=(447.168477835,272.016467347), H=(447.168477835,120.119951561), I=(403.769473325,120.119951561), J=(403.769473325,76.720947051), K=(143.375446264,76.720947051), L=(143.375446264,120.119951561).
- 절단 치수 BC 픽셀 길이 143.375446264−99.976441753=**43.399004511px**, 실제 2cm이므로 **21.6995022555px/cm**. 수학 좌표 역변환 x=(px−99.976441753)/21.6995022555, y=(315.415471857−py)/21.6995022555; 각각 A(0,9), B(0,2), C(2,2), D(2,0), E(14,0), F(14,2), G(16,2), H(16,9), I(14,9), J(14,11), K(2,11), L(2,9). 가로 347.192036082px/scale=**16cm**, 세로 238.694524806px/scale=**11cm**, 밑면(16−4)×(11−4)=12×7, 2×12×7=168. 12개 원본 식별자·4개 점선과 신규 S plan의 SOURCE_POINT 노드·displaySegments를 1:1 정적 수학 대조.
- **신규 P plan 의도적 차이**: P는 답 x=11을 도면의 축척으로 역으로 읽을 가능성을 피하려고 내부 스케치 가로14·세로9(절단2)를 썼다. 원본과 **비례축척은 다르지만** 12 외곽변의 연결, 4 접는 점선, 절단2, 문자 x 및 x+5 치수선을 동일 역할 필드에 결속했다. 새 P 제목·접근성·치수선은 x=11, 밑면12×7, 부피 계산을 선노출하지 않는다. **S plan**에만 실제 원본 픽셀 비율16:11의 좌표·정답 x11·밑면12×7 값을 부가했다.
- 왕의 q11·14·15·16·17·18·19·20·23·24 및 팔마 q12·14·17·18·20·21·25의 그래프는 원본 P SVG가 없어 **원본 SVG parity NOT_COMPARABLE**. 원문 수식·좌표와 신규 plan의 소비 필드 간 정적 관계는 REVIEWED이나 **새 SVG 미생성으로 실제 pixel/학생 화면 parity는 NOT_RUN**. 원본 없는 문항을 SVG parity PASS라 하지 않는다.
- 의도적으로 새로 더한 것: 해설 전용 곡선 비교(q14·q15·q18 왕의, q12·q14 팔마), 해결된 꼭짓점·축·좌표(왕의 q16~20·23·24, 팔마 q17·18·20·21·25), 세 교점을 이용한 삼각형 변(왕의20·팔마20), 팔마23 S의 12×7·11cm 표식. 이 추가는 원본 P에 없던 **해설 정보**이고 P에는 넣지 않는다.

## 공식 신규 실행형 production plan 전수

아래 22건만 신규 공식 plan에 집계한다. 경로는 저장소 루트 기준이며 모두 실제 JSON의 엔진 소비 그리기 필드가 있는 실행형이다. 기존 레거시 계획 5개는 포함하지 않는다.

| 시험지 | 공식 계획 전체 경로 |
| --- | --- |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q11-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q14-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q15-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q16-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q17-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q18-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q19-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q20-problem.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q20-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q23-problem.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q23-solution.plan.json |
| 왕의 | archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q24-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q12-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q14-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q17-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q18-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q20-problem.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q20-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q21-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q23-problem.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q23-solution.plan.json |
| 팔마 | archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q25-solution.plan.json |

### 실소비 필드·원문 결속 독립 검증

- 22개 JSON 전수 파싱 및 최신 JS content 비교: sourceQuote **22/22** 연속 부분문자열 정확 일치. 임의 해설 문구를 sourceQuote에 사용하지 않았다.
- sourceConditions 항목의 mappedTo 실제 JSON 존재 경로: **65/65**, 누락 0. 경로는 graphPlan.pieces, graphPlan.referenceCurves, graphPlan.requiredPoints, graphPlan.overlays, mathPlan.nodes, displaySegments, planeMarks 등 실제 엔진 소비 필드를 지목한다.
- 엔진 소비 그리기 항목(노드, 선·점선, 필수 점, 곡선·오버레이·도형 마크를 별개 항목으로 계수): **183개**. 텍스트 메타데이터는 산입하지 않았다.
- 팔마 q23: 12개 mathPlan.nodes, 12개 외곽 displaySegments, 4개 접는 점선 displaySegments, 2cm·x·x+5 planeMarks를 원문과 연결. P 스케치는 원본의 축척 자체를 해답으로 사용하지 않도록 비례를 의도적으로 변경했고, S만 해결된 길이와 부피를 표시한다.
- 정적 DRAWN_FEATURE_PARITY: 원문 조건 대비 소비 필드 수학 관계 **정적 REVIEWED**, 원본 q23 SVG의 외곽변·점선·라벨 대응도 **정적 REVIEWED/축척 차이 기록**. 엔진 신규 SVG 미생성으로 **실제 SVG 렌더 parity NOT_RUN**, 원본 SVG 부재 축은 **원본 비교 NOT_COMPARABLE**. 정적 검토를 SVG parity PASS로 주장하지 않는다.
- P 노출 감사: 학생 P에 미지수 x=11, 원본 픽셀에서 파생한 16cm·11cm, 팔마 q20의 풀이점, 왕의 q23의 해결 꼭짓점 등 미제공 정답을 새 라벨·제목·접근성 설명에 표시하지 않았다. 실제 학생 화면 시각·스크린리더 최종 검증은 NOT_RUN.

## 공식 검사기의 실제 전수 결과

검사기: archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs. 위 **22개 실제 파일 경로 자체**를 shell 배열 원소로 넘겼다. 첫 full 시험에서 일부 원점 눈금 문자열이 INVALID_AXIS_TICK_VALUE로 지적되어 관련 계획 축 눈금 배열 수정 후 다시 전수 실행. 이후 팔마 q23의 원본 식별자 좌표를 맞춘 후 shallow/full 두 모드를 **22개 전수 반복**했다.

| 최종 모드 | 입력 | PASS/OK | FAIL | SKIP | 종료 | 원인/의미 |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| --shallow | 22 | **22** | 0 | 0 | 0 | JSON·공식 plan 정적 lint OK |
| full (--shallow 없음) | 22 | 0 | **22** | 0 | 1 | 전 계획에서 NotoSansKR.ttf **ENOENT**, ENV_BLOCKED |

Full 실패 공통 실제 경로: .tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf. Full FAIL로 계수하며 shallow PASS만으로 그래픽 렌더·시각 parity PASS가 아니다.

## 공식 render-plan 직접 시도·환경·산출물

실제 item은 비추적 임시 파일 .tmp/m3-wgpal-render-item.json(현재 팔마 원본 JS sourcePath, ordinal=23)이며 실제 계획은 신규 q23-problem.plan.json. 직접 실행 정확한 명령:

    node archive/tools/geometry-equation/production/render-plan.mjs --item .tmp/m3-wgpal-render-item.json --plan archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q23-problem.plan.json --out .tmp/m3-wgpal-official-render

- 최초 sparse 체크아웃에서 archive/engine.html이 없어 실행 전 검사가 실패했다. 원본을 수정하지 않고 저장소 버전 engine.html을 sparse 읽기 범위에 추가한 후 **동일 공식 렌더를 직접 재실행**했다.
- 최종 실행 **exit code 1**, **stage=measure**, **code=ARCHIVE_PREFLIGHT_FAIL**. 원인 browserType.launch: Chrome distribution 'chrome' executable doesn't exist at /opt/google/chrome/chrome.
- /usr/bin/chromium 셸 래퍼 존재(약 5KB), /usr/lib/chromium/chromium 실행 본체 없음. /opt/google/chrome/chrome 본체도 없음.
- 생성 결과: 공식 진단 JSON .tmp/m3-wgpal-official-render/21_palma_q23_production_probe-result.json **존재**, attempts.jsonl 로그 **존재**, 실제 새 SVG **없음**, **RENDER_NOT_RUN**.
- 학생 화면 품질검사 **NOT_RUN**, A4 인쇄 **NOT_RUN**, 실제 신규 SVG 픽셀 parity **NOT_RUN**. 정적 lint는 실행 검증을 대체하지 않는다.

## 전체 완료·Windows 큐

- 원문 BLOCKED: 팔마 q19 P/S·q24 P/S, **4축**. 필수 그래프가 없어 정답 확정 불가능한 축을 계획으로 가상 복원하지 않았다.
- 신규 SVG **RENDER_NOT_RUN**, 학생 화면 **NOT_RUN**, A4 **NOT_RUN**; 두 시험지 **전체 완료 미선언/보류**.
- Windows 큐: **미접근 / 상태 미확인 / 체크·변경 없음**. 별도 승인 없이 열거나 변경하지 않았다.

## Git 원격 병합·사후 증거

- 작업 브랜치: work/m3-sim-1final-21-wangui-palma-20261130, 별도 worktree. 기존 main 체크아웃 유지, main 직접 커밋 없음.
- 착수 origin/main: 62ba752690800da717934a6188f230c1be42362d.
- 정상 PR 직전 origin/main 재fetch SHA: **5e2e89d91d58819535d87b7d114b793dc90aa14f**. 시작 SHA 이후 20개 파일 이동 중 두 대상 관련 직접 경로 변경 0.
- 열린 PR 전수 재검사: **126/126건**, 실제 changed-file **4,587경로(고유 4,385)**, 누락 **0**. 그중 GitHub PR#956의 diff API는 422로 응답하므로 PR의 실제 base 053329c40948e8d18a4c0121bf4c7d9be6ef7c3b와 head 2464f200c8dedba00918f254206b876df9c7d07c 간 Git diff **133경로**를 읽어 API가 밝힌 changed_files=133과 일치시켰다. 두 대상 원본 JS·SVG·이미지·레거시·공식 plan·감사 문서 직접 충돌 **각 0**.
- 제작 PR **#3766 정상 MERGED**, 병합 SHA **a9512318fe4bbb17a4b4eb398fc2671ea2b904eb**. 정상 보호 규칙을 따른 GitHub PR 병합이며 main 직접 커밋·강제 반영·규칙 우회 없음.
- 병합 직후 remote main **a9512318fe4bbb17a4b4eb398fc2671ea2b904eb** fetch. 이번 사이클 고유 변경 파일 **23개**(공식 plan 22, 감사1). 원격 main에서 전체 경로 **23개를 개별 fetch_file로 본문까지 재조회**, 각 로컬 git hash-object Git blob SHA와 GitHub content blob SHA를 대조: **23/23 SHA·본문 일치, 불일치0, 누락0**.
- 아래 내용은 병합 시점의 Git blob 파일별 증거다. 이 DOC_ONLY 증거 반영으로 감사 문서 자체 blob은 변경되므로 최종 보완 PR 병합 후 다시 **23개 전수 개별 readback**하고 결과를 최종 보고에 별도 기록한다.

### 제작 PR #3766 병합 원격 파일별 Git blob readback (SHA 40자리)

| 파일 전체 경로 | 로컬 Git blob SHA | 원격 main 실제 Git blob SHA | 판정 |
| --- | --- | --- | --- |
+| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q11-solution.plan.json | 34219a3a18e490e1d10bb71a8260178c60fe0eba | 34219a3a18e490e1d10bb71a8260178c60fe0eba | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q14-solution.plan.json | 9316ea85b976bd8275bd271d1905d6f31dcadcbc | 9316ea85b976bd8275bd271d1905d6f31dcadcbc | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q15-solution.plan.json | 09b4b8745ddb8d5b2225d06322221b8bc9f9ea26 | 09b4b8745ddb8d5b2225d06322221b8bc9f9ea26 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q16-solution.plan.json | 5b07792544b2ae08f2de35af1ba0a54299044bd9 | 5b07792544b2ae08f2de35af1ba0a54299044bd9 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q17-solution.plan.json | ef8156a3abf6ce91c96107aac161c4d45ea745f1 | ef8156a3abf6ce91c96107aac161c4d45ea745f1 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q18-solution.plan.json | 9f3709c6e189cd02da6c21bfbc53a8ad8980d475 | 9f3709c6e189cd02da6c21bfbc53a8ad8980d475 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q19-solution.plan.json | 2a013ed09bb2fd0d18af9d9ce9fcaebd2247850a | 2a013ed09bb2fd0d18af9d9ce9fcaebd2247850a | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q20-problem.plan.json | 90067b7b7cbb8290891e4294422d530cfade07f8 | 90067b7b7cbb8290891e4294422d530cfade07f8 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q20-solution.plan.json | ffc2d866ca1fa135e37fc050552d5ee89b36fbe5 | ffc2d866ca1fa135e37fc050552d5ee89b36fbe5 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q23-problem.plan.json | 2278ca8a4872ecb8866ab1bf023a82d20267cc7b | 2278ca8a4872ecb8866ab1bf023a82d20267cc7b | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q23-solution.plan.json | 3725d4e13e96b563e6cefc12f84ca77194d6415c | 3725d4e13e96b563e6cefc12f84ca77194d6415c | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q24-solution.plan.json | 0d74855b95e0a9ef19f12aad8f1df166c576774e | 0d74855b95e0a9ef19f12aad8f1df166c576774e | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q12-solution.plan.json | d709708ae9de1bd86382993d23b0521557a0b9c1 | d709708ae9de1bd86382993d23b0521557a0b9c1 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q14-solution.plan.json | 15d6d0dd796a5165b92000914dec5eb33045352d | 15d6d0dd796a5165b92000914dec5eb33045352d | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q17-solution.plan.json | 39656b3dfaaef15fec8f87e30fbb867fad56ed7b | 39656b3dfaaef15fec8f87e30fbb867fad56ed7b | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q18-solution.plan.json | 1f1b4950e83c747f273e01ee09db725ab80e83ed | 1f1b4950e83c747f273e01ee09db725ab80e83ed | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q20-problem.plan.json | 11121dba2371f45c7590ff7691bc635202f0db4a | 11121dba2371f45c7590ff7691bc635202f0db4a | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q20-solution.plan.json | ab3b40423f0f75a72a1017d195e9e891855fd170 | ab3b40423f0f75a72a1017d195e9e891855fd170 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q21-solution.plan.json | e354b908e1f8706e97fc4c2e4b04feb076e15915 | e354b908e1f8706e97fc4c2e4b04feb076e15915 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q23-problem.plan.json | 4bcff125d973dd2c172cb392f80f64eeb06b7197 | 4bcff125d973dd2c172cb392f80f64eeb06b7197 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q23-solution.plan.json | a4832da227b50e87963ae9f5ae0836b70a69e663 | a4832da227b50e87963ae9f5ae0836b70a69e663 | SHA·본문 일치 |
| archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q25-solution.plan.json | da4ab1690c62eea938698abce4131b9c6079827b | da4ab1690c62eea938698abce4131b9c6079827b | SHA·본문 일치 |
| docs/operations/m3-sim-1final-21-wangui-21-palma-visual-audit-20261130.md | 4a0113318da93d9298ef0a00c6442e4abc2c5846 | 4a0113318da93d9298ef0a00c6442e4abc2c5846 | SHA·본문 일치 |
