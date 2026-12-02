# 고1 2021 복성고·순천고 2기말 원본 SVG PLAN_ONLY 전수 감사

## 선정 근거 및 범위

- 기준 main `c26db03687b70d7df096fad010c37f6bd4740a9b`. 열린 PR 189건 제목·본문 및 #956 제외 188건 변경경로 직접 재조회. #1405는 두 시험지 4-slot 파일만 변경, 비대상. JS·이미지·plan 직접 충돌 0. #956 EVIDENCE_DEBT 및 기존 22 매산고·순천여고 #3741, 22 복성고 #1442·#3741, 22 팔마고 및 23 매산여고 #1985 보존.
- 복성고 JS blob `4bf59955880b3d7bc2946ba4aa017cf8305e1f33`, 순천고 `cefcd8d384241ab6f876bb789aae708ef820de6d`. 수학(하), 각각23/22문항, 총45문항/90축. 인라인 img/svg 0. 기존 공식 plan 디렉터리 둘 다 404, 해당 운영 감사 완료 기록 없음.
- 문제 PNG 6/6 실제 확인(복성 1,7,10; 순천 10,20,21). 해설 SVG 19/19 원격 XML/title/desc 확인(복성11/순천8); 픽셀·글리프 검수 미실행. 순천 q20 기존 SVG의 일반 확률나무 title/desc 및 q21 단순 경로 전제는 후속 검토 기록이며 원본 변경 없음.
- AGENTS `6efb525aa526edeb3413845e20d79f5784fbacbf`, archive/AGENTS `ea550cf69dde6fb60817ca1895341b80734908d2`, visual-svg `5fe26cf63f2aac18893a4626292e31a899740576`, typebank-figure-plan-execution `8119da9a027949776b6f17be26b5ae0de045a375`, common `48df1d7db6e91e8f087bad9fb8ce6a05106ff702`, outcome-method-review `909dfdc6a30abcc9625a2450e55765796f65ec82`, git-evidence `f5fa338effb79333c1df62f74c2d644f013e651f`, AUTHOR_GUIDE `20ffcaf22119e78134ba6cd307d3a0351afd8637` 직접 조회. 같은 판본의 이전 계약 확인 및 3-40 재조회. 필독 문서 전체 완독·정규 로컬 체크아웃은 미완료.
- 기존 JS·PNG·SVG·엔진·타 WIP 불변. 신규 해설 plan 2개 및 감사서 1개 추가.

## P/S 전수 장부

KEEP=현행 연결 자산 유지 또는 기존 문제 그림 재사용(새 연결 완료 의미 아님), EXEMPT=추가 그림 불필요, BENEFICIAL=선택 보완. REQUIRED=0.

### 복성고
`{"KEEP":15,"EXEMPT":30,"BENEFICIAL":1,"BLOCKED":0}`

| qid | P | S | 근거/검산 |
|---|---|---|---|
| 01 | KEEP | KEEP | PNG 대응 f(2)=3, f⁻¹(5)=1, 합4. 기존 그림 재사용. |
| 02 | EXEMPT | KEEP | f(-2)=1, g(1)=4. 기존 합성 그림. |
| 03 | EXEMPT | KEEP | 점근선 x=3/2,y=-2, 곱 -3. |
| 04 | EXEMPT | KEEP | 4-2x≥0, x≤2; y≤4. 기존 끝점 그림. |
| 05 | EXEMPT | EXEMPT | 각 나머지 2개씩, 3×2×2=12. |
| 06 | EXEMPT | EXEMPT | 여학생 블록, 4!×2!=48. |
| 07 | KEEP | KEEP | PNG f(d)=c,g(d)=e. 역합성 g∘f⁻¹(c)=e; 기존 그림 재사용. |
| 08 | EXEMPT | EXEMPT | h=-2x+2, h(f(x))=-2x-2a+2, a=-1,b=-2, 곱2. |
| 09 | EXEMPT | EXEMPT | f(3)=4,h=4,f(1)=3,f(4)=1,f(2)=2, 합8. |
| 10 | KEEP | KEEP | PNG 점근선 x=2,y=-3, x절편1. f=(-3x+3)/(x-2), c=-2,f(4)=-9/2, 곱9. |
| 11 | EXEMPT | BENEFICIAL | t≥0, (t-1)²=5-2k → 2≤k<5/2, 곱5. 기존 대표 그림 보존, q11-S에 실제 두 경계 비교 추가. |
| 12 | EXEMPT | KEEP | f=2√(x-a)+3, 증가함수 고정점 조건 x²-10x+9+4a=0, D=0 → a=4, 접점(5,5). 기존 접점 그림. |
| 13 | EXEMPT | KEEP | 2→1/3→-1/2→-3→2, 4주기 합 -7/6, 6회 반복 -7. 기존 반복 경로 그림. |
| 14 | EXEMPT | EXEMPT | a≤7, a≥b≥c≥1, 합15. 전수 열거 7개. |
| 15 | EXEMPT | EXEMPT | 계단 수열 F(n)=F(n-1)+F(n-2), F(0)=F(1)=1, F(10)=89. |
| 16 | EXEMPT | KEEP | u=2x-1이면 g(u)=-u²/2+4u-3, 꼭짓점 (4,5), 합9. 기존 이차함수 그림. |
| 17 | EXEMPT | KEEP | 왼쪽 치역 (-∞,-2], 오른쪽 ((a-3)/2,-1), 비중첩 iff -1≤a<1. a=-1,f(5)=-3/2, 곱3/2. 기존 조각 그림. |
| 18 | EXEMPT | KEEP | 고정점 -3,3; f(k)=-3 또는3에서 k=-3,0,2,3, 최대3. 기존 고정점 그림. |
| 19 | EXEMPT | EXEMPT | 짝수 여섯 개로 최소6집합; 홀수1,7,11은 6곳, 3,9는 서로 다른 4곳, 5는 5곳. 6³×4×3×5=12960. |
| 20 | EXEMPT | EXEMPT | 서로 다른 숫자 0…8의 세 자리 9배수 전수 열거52. |
| 21 | EXEMPT | EXEMPT | 4^4 초콜릿 배정 중 한 사람 3개 이상인 52가지 제외, 204. 독립 전수 일치. |
| 22 | EXEMPT | KEEP | B=(t,√t), C=(9t,3√t), AB=2√t,AC=8t. t=1, 넓이8. 기존 그림의 1,3,9 눈금 보존. |
| 23 | EXEMPT | EXEMPT | 7P4=840,C(7,4)=35,4^4=256, 홀수합 (7^4-(3-4)^4)/2=1200. |

### 순천고
`{"KEEP":11,"EXEMPT":32,"BENEFICIAL":1,"BLOCKED":0}`

| qid | P | S | 근거/검산 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | ⑤는 실제 (x-2)/x이므로 오답. |
| 02 | EXEMPT | KEEP | a=2,b=3, 곱6. 기존 점근선 그림. |
| 03 | EXEMPT | EXEMPT | 여학생 블록 5!×2!=240. |
| 04 | EXEMPT | EXEMPT | 20-10=10. |
| 05 | EXEMPT | EXEMPT | n(n-1)=110, n=11. |
| 06 | EXEMPT | EXEMPT | C(9,2)=36. |
| 07 | EXEMPT | EXEMPT | C(7,3)C(4,2)/2=105. |
| 08 | EXEMPT | BENEFICIAL | y≥0, (y-1)²=5-2k → 2≤k<5/2, a+2b=7. 기존 내부값 그림 보존, q08-S 경계 비교. |
| 09 | EXEMPT | KEEP | a>0에서 x≥0, a<0에서 x≤0. 치역 y≤0, 원점 대칭 y=√(-ax). ㄴㄹ. 기존 대표 방향 그림. |
| 10 | KEEP | KEEP | PNG 시작점 (6,-4), y절편2. c=-4,b=36,a=-6, 합26. 기존 그래프. |
| 11 | EXEMPT | KEEP | 증가함수 고정점 x=3,4, 거리√2. 기존 역함수 그림. |
| 12 | EXEMPT | EXEMPT | 첫 자리 3,4,5,6, 4×5!=480. |
| 13 | EXEMPT | EXEMPT | A의 두 끝 자리 선택, 2×8P4=3360. |
| 14 | EXEMPT | EXEMPT | C(9,4)=126. |
| 15 | EXEMPT | EXEMPT | 함숫값 6,1 인접 고정 블록, 5!=120. |
| 16 | EXEMPT | EXEMPT | a=4…8, b=1…a-1, c=1…b, 합6+10+15+21+28=80. |
| 17 | EXEMPT | EXEMPT | 서로 다른 0…9 세 자리, 자리합 짝수 전수328. |
| 18 | EXEMPT | KEEP | t=x², t²-5t+k²=0, 근비1:9 → t=1/2,9/2, k=3/2. 기존 원-유리함수 그림. |
| 19 | EXEMPT | EXEMPT | 홀수1개/짝수4개 2100, 홀수3개/짝수2개 2400, 합4500. 20C5 전수 일치. |
| 20 | KEEP | KEEP | PNG 부전승1팀/세 경기. 부전승과 같은 쪽 경기 2팀, 남은4팀 두 쌍(쌍 순서 무시), 7×15×3=315. 기존 SVG 노드 7팀·부전승1팀 등 확인, 일반 확률나무 title/desc는 부정확하나 내용 구조 보존. |
| 21 | KEEP | KEEP | PNG AB3, BC4, AC3. 각 방향 단순 경로로 세는 현행 풀이에서 3(2+12)+12(3+6)=150. 중간 지점 재방문 허용 여부는 발문에 명시되지 않았으므로 단순 경로 관례를 명시하고 JS 보존. |
| 22 | EXEMPT | KEEP | 2→-1/3→-5→2, 3주기; 600≡0 mod3 →2. 기존 반복 경로 그림. |

합계 `{"KEEP":26,"EXEMPT":62,"BENEFICIAL":2,"BLOCKED":0}`.

## 신규 plan 및 정적 검산

- 복성 q11-solution.plan.json: y=√(4-2x), y=-x+2, y=-x+5/2. k=2에서 (2,0),(0,2), k=5/2에서 (3/2,1) 접점. 두 직선과 원 곡선에 대입 잔차 모두0. y≥0과 판별식 조건으로 2≤k<5/2.
- 순천 q08-solution.plan.json: y=√(2x+4), y=x+2, y=x+5/2. k=2에서 (-2,0),(0,2), k=5/2에서 (-3/2,1) 접점. 대입 잔차 모두0. 두 plan 모두 기존 내부 대표값 그림 유지, 공식 곡선·점 필드로 경계의 차이를 구현.
- V8 독립 열거: 복성 q14 삼각형 7, q20 9배수 52, q21 배정204; 순천 q17 카드328, q19 집합4500. 작성자 재계산이며 외부 검수자 검토 아님.
- 신규 JSON 2/2, sourceQuote 2/2(25/19자), mappedTo 14/14 실제 경로 확인. 수학 및 정적 필드 검토 완료. 공식 shallow/full lint, 비렌더 테스트, 정규 로컬 git diff --check, 공식 DRAWN_FEATURE_PARITY observer, 렌더/픽셀/학생 화면/A4 검수: NOT_RUN. 후속 Codex 담당. PLAN_ONLY 병합은 SVG 제작·게시 완료 아님.
