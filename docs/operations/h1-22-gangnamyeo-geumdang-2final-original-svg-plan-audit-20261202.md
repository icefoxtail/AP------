# 고1 2022 강남여고·금당고 2기말 원본 SVG PLAN_ONLY 감사

## 범위와 원격 근거

- 기준 main `ee405dc95ab28ef2f2e277e8fb51908ecbbe17ab`. 열린 PR 191건 제목·본문, 190건 변경 경로(4,126개 중복 포함) 조회. #956 기존 EVIDENCE_DEBT 보존, #1985 기존 23 매산여고 충돌 보존. #1405 두 시험지 4-slot 변경은 비대상. 확인된 대상 JS/자산/plan 경로 충돌 0.
- 기존 완료 감사서 목록에서 두 대상의 2기말 감사 없음. 공식 production plan 디렉터리 각각 404(미존재). 현행 수학(하), JS 인라인 img/svg 없음.
- 강남여고 JS blob `01eb785c01b9a1e937fa4dce2e4fb1b96d543e3f`, 금당고 JS blob `a020ee5594e647622bbb8df6269438916651ad43`. 24+21=45문항, P/S 90축.
- 문제 PNG 6개(강남 q3/17/18/23, 금당 q14/16) 모두 실제 원본 이미지 확인. 해설 SVG 21개 모두 원격 XML과 title/desc 또는 기존 데이터 그래프 속성 직접 조회. SVG 실제 픽셀/글리프/학생 화면 검수는 NOT_RUN.
- AGENTS `6efb525aa526edeb3413845e20d79f5784fbacbf`, archive/AGENTS `ea550cf69dde6fb60817ca1895341b80734908d2`, visual-svg `5fe26cf63f2aac18893a4626292e31a899740576`, typebank-figure-plan-execution `8119da9a027949776b6f17be26b5ae0de045a375`, common `48df1d7db6e91e8f087bad9fb8ce6a05106ff702`, outcome-method-review `909dfdc6a30abcc9625a2450e55765796f65ec82`, git-evidence `f5fa338effb79333c1df62f74c2d644f013e651f`, AUTHOR_GUIDE `20ffcaf22119e78134ba6cd307d3a0351afd8637` 직접 조회. AUTHOR_GUIDE 3-14, 3-40, 수직선 요약 및 해당 정본 계약 확인. 긴 문서 전부의 완독 및 로컬 체크아웃 확인 미완료.
- 기존 PNG·SVG·JS·엔진·타 WIP 모두 보존. 신규 해설 plan 3개, 문제 plan 0개.

## P/S 판정

KEEP은 연결 자산 유지 또는 기존 문제 이미지 재사용 판단(학생 화면 연결 완료를 뜻하지 않음), EXEMPT는 추가 그림 불필요, BENEFICIAL은 기존 그림을 보존하는 선택 보완. REQUIRED 0.

강남여고 `{"KEEP":15,"EXEMPT":32,"BENEFICIAL":1,"BLOCKED":0}`

| qid | P | S | 근거 및 검산 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | A={11,13,17,19}; ㄱㄹㅁ 참. 원소/부분집합 판정. |
| 02 | EXEMPT | EXEMPT | -2 대입으로 a=1, 나머지 근 b=3, 합 4. |
| 03 | KEEP | KEEP | PNG 점근선 x=2,y=-3, x절편 1. a=-2,b=-3,c=3, 합 -2. 기존 그래프. |
| 04 | EXEMPT | EXEMPT | 인접 두 작품을 한 블록으로 5!×2=240. |
| 05 | EXEMPT | KEEP | A∩(Bᶜ∪C)=A-(B-C). 기존 벤 SVG. |
| 06 | EXEMPT | KEEP | P∩Q=∅, P-Q=P. 기존 벤 SVG. |
| 07 | EXEMPT | EXEMPT | 4n(n-1)=80, n=5; 도로 선택 곱셈. |
| 08 | EXEMPT | EXEMPT | 고정 두 명 선택 C(5,2), 나머지 세 명 완전순열 2, 20. |
| 09 | EXEMPT | EXEMPT | 양수 둘 ⇔ 합과 곱 양수. 나머지 반례로 판정 가능. |
| 10 | EXEMPT | KEEP | f(2)=8,f(3)=5,f(4)=6, 곱 30. 기존 대응 SVG. |
| 11 | EXEMPT | KEEP | 증가함수의 역함수 교점은 y=x, √(x-1)=x-1에서 x=1,2, 거리 √2. 기존 대칭 SVG. |
| 12 | EXEMPT | EXEMPT | 7!-3600=1440=5!e(e-1), 짝수 e=4, 홀수 3. |
| 13 | EXEMPT | EXEMPT | t=√ab, t²+2t≤8, t≤2, ab≤4; a=b=2 가능. |
| 14 | EXEMPT | KEEP | f(x)는 0 또는 1이고 모두 유리수, f∘f=1. 기존 벤 SVG. |
| 15 | EXEMPT | KEEP | f=1+1/(x-2), 중심 (2,1), 두 대칭축 y=x-1,y=-x+3. x<0이면 y>0이므로 ㄱ 거짓. 기존 그래프. |
| 16 | EXEMPT | EXEMPT | (n-r)/(r+1)=3/2, (n-r-1)/(r+2)=4/3 → r=13,n=34, 합47. |
| 17 | KEEP | KEEP | PNG 육각형 인접관계 직접 확인. 독립 DFS 첫 이동 2/3/4별 8/8/2, 총18. 해설에서 문제 그림 재사용 충분. |
| 18 | KEEP | KEEP | PNG Pk,Qk 세로 차, 기존 해설 x=1,2 사례. 합 √32-1=4√2-1, ab=-4. |
| 19 | EXEMPT | EXEMPT | 7P3+6P3-5P3=270. |
| 20 | EXEMPT | BENEFICIAL | 합성방정식 x²+(a-3)x+4=0, 제외점은 근 아님, D=(a-7)(a+1), a=7,k=-2, 합5. 기존 고정점 그림 유지, q20-S의 보조 이차곡선 세 경우 추가. |
| 21 | EXEMPT | EXEMPT | Aᶜ∩(B∪C)={1,24}, 합25. |
| 22 | EXEMPT | KEEP | √a=4, a=16; 역함수 x²/2+4x, x≥-4. 기존 대칭 SVG. |
| 23 | KEEP | KEEP | PNG에서 서로 마주보는 4쌍, 4×3×4!×2!=576. 원 문제 이미지 재사용 충분. |
| 24 | EXEMPT | EXEMPT | 9개 공 사이 8틈에서 6개 경계 선택 C(8,6)=28; 순수 조합. |

금당고 `{"KEEP":13,"EXEMPT":27,"BENEFICIAL":2,"BLOCKED":0}`

| qid | P | S | 근거 및 검산 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | 점근선 x=2,y=-1, 합1. 기존 그래프. |
| 02 | EXEMPT | KEEP | √(a-1)=1, a=2. 기존 시작점 그림. |
| 03 | EXEMPT | EXEMPT | 일의 자리 2 또는4, 십의 자리 나머지3개, 6. |
| 04 | EXEMPT | EXEMPT | 6P4=360. |
| 05 | EXEMPT | EXEMPT | 파스칼 항등식 C(10,5), C(7,5), a=5,b=7, 합12. |
| 06 | EXEMPT | KEEP | 역함수 (2x-1)/(x-3), 합 -2. 기존 대칭 SVG. |
| 07 | EXEMPT | EXEMPT | 1/((x+2)(x+3))=1/(x+2)-1/(x+3); 1/3-1/21=2/7. |
| 08 | EXEMPT | KEEP | 두 역함수 교점 (1,1),(2,2), d=√2,m=1. 기존 그래프. |
| 09 | EXEMPT | KEEP | 중심 (2,3), a=-2,b=3,c=-4, 절댓값합9. 기존 중심 대칭. |
| 10 | EXEMPT | EXEMPT | 사용 상자 C(5,3), 전사 배정 3^5-3·2^5+3=150, 총1500. |
| 11 | EXEMPT | EXEMPT | n(n-1)(n+3)(n+2)/120=18; 양의 증가로 n=6 유일. |
| 12 | EXEMPT | EXEMPT | H 한 개면 가운데 고정 24, H 두 개면 비인접 6패턴 중 HCCCH 제외, 5×24=120; 총144. |
| 13 | EXEMPT | BENEFICIAL | x<0의 u=-x 기울기 최솟값 -3+2√2, x∈(0,1)에서 m<-1, x>1에서 0<m<1. 기존 대표 직선 그래프 유지; q13-S 여집합 두 수직선 추가. |
| 14 | KEEP | KEEP | PNG 인접 6영역: 위 삼각형 인접관계와 아래 4-cycle 공유. 독립 4^6 색 배정 전수 504; 문제 그림 재사용. |
| 15 | EXEMPT | KEEP | u=x-2∈[1,2], 양의 u²로 나누면 a≤4/u³≤b. M=1/2,m=4, 합9/2. 기존 두 포물선·유리곡선. |
| 16 | KEEP | KEEP | PNG 좌석 인접쌍 (4,5),(5,6),(7,8). 독립 3좌석 조합 7/7/5, 19×12=228. 문제 그림 재사용. |
| 17 | EXEMPT | BENEFICIAL | 오른쪽 교점 항상 하나, 왼쪽 교점 iff t<1/2 및 t(2t+3)≤0. 범위 [-3/2,0], 답3. 기존 t=0 그래프 유지; q17-S에 t=-3/2 시작점 공통점 추가. |
| 18 | EXEMPT | KEEP | x²+n=6y,y²+n=6x → x=y, x²-6x+n=0, n=9일 때 (3,3) 접촉. 기존 두 경우 그림. |
| 19 | EXEMPT | EXEMPT | C(13,3)-C(3,3)-C(3,2)·10=255; 평행쌍 제외 계산. |
| 20 | EXEMPT | KEEP | c+5ΣS=55, 공통원소 하나; 비트마스크 순서쌍 전수 독립 계수72. 기존 벤 다이어그램. |
| 21 | EXEMPT | KEEP | f=1+1/(x-1/2), 좌표이동 XY=1. p=k/√2>2, 중심 (p,p),(p,-p) 반지름제곱 p²−2,p²+2. 두 접점 조건과 x>0 확인, 차4π. 기존 두 원 그림. |

합계 `{"KEEP":28,"EXEMPT":59,"BENEFICIAL":3,"BLOCKED":0}`, 90축.

## 신규 plan 및 검산

- `archive/tools/geometry-equation/production/plans/22_강남여고_2학기_기말_고1_기출/q20-solution.plan.json`: 해설의 보조식 x²+(a-3)x+4에서 a=6,7,8 대표값의 판별식 -7,0,9. a=7 중근 -2, a=8 근 -4,-1. 곡선 3개, 교점 3개 직접 필드, 각 식에 대입 검산. 정의역 제외 검증은 기존 해설 보존(보조식이지 원 합성함수의 그래프가 아님).
- `archive/tools/geometry-equation/production/plans/22_금당고_2학기_기말_고1_기출/q13-solution.plan.json`: x<0에서 u=-x, m=(1-u)/(u(u+1)), 등호 u=1+√2에서 -3+2√2≈-0.171572875. 0<x<1의 m<-1 및 x>1의 0<m<1을 합치면 교점 존재 (-∞,-1)∪[-3+2√2,∞). 여집합 [-1,-3+2√2). 수직선 두 SET 행의 OPEN/CLOSED를 정반대로 구성. 공식 radical endpoint 파서의 실제 실행은 후속.
- `archive/tools/geometry-equation/production/plans/22_금당고_2학기_기말_고1_기출/q17-solution.plan.json`: t=-3/2에서 g=√(x+3)+3/2. P=(-3,3/2), f(-3)=6/4=3/2=g(-3). 왼쪽 가지 f 감소, g 증가로 추가 왼쪽 교점 없음. 오른쪽은 x=2에서 f=4>√5+3/2, x=3에서 f=3<√6+3/2이고 단조성이 반대이므로 유일 교점, 표시창 안. 오른쪽 정확 좌표를 임의로 쓰지 않음. 기존 t=0 사례와 다른 닫힌 경계를 보여 준다.
- 독립 V8 열거: 강남 q17 육각형 인접 그래프 DFS 8/8/2, 금당 q14 4^6 색 배정 504, q16 좌석 조합 7/7/5와 228, q20 2^10×2^10 순서쌍 필터 72. 수학/정적 필드 확인은 작성자 독립 재계산이지 외부 검수자 검토가 아니다.
- 신규 JSON 3/3, sourceQuote 3/3 (22/26/15자), mappedTo 16/16 실제 경로 확인. 신규 plan의 곡선·점·수직선·경계 상태가 실제 필드에 들어 있음. 공식 observer 기반 DRAWN_FEATURE_PARITY는 NOT_RUN.
- 공식 shallow/full lint, 비렌더 테스트, 정규 로컬 git diff --check, 엔진 렌더·PNG 실물·학생 화면·A4: NOT_RUN. 공식 체크아웃/엔진 실행 미확보, 사용자 지시에 따라 후속 Codex 담당. 이번 작업의 원격 병합은 PLAN_ONLY이며 SVG 게시/교체를 뜻하지 않는다.
