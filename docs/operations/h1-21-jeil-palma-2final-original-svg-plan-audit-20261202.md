# 2021 제일고·팔마고 2기말 고1 원본 SVG PLAN_ONLY 감사

- 기준 main a1a710059a08e73180179847b8c63023657e8cb3. 이전 e4d45b323903ad14c94d2c92cb66b1570074a125 이후 등록기/메타/인덱스 변경을 compare로 확인; 대상 불변.
- 열린 PR 189건 제목/본문, 188건 변경 경로 조회; #956은 diff 422로 EVIDENCE_DEBT 유지. #1405의 두 시험지 4-slot 변경은 범위 밖. 조회 성공 범위 내 직접 충돌 0. #3741/#1442/#1985 보존. 운영 감사서 목록 대조 결과 대상 2기말 완료 기록 없음.
- 제일고 JS c8e8dc388c138144ecfd889449f45940a9bad57c, 팔마고 JS a4bf964fe9296608f0ddb5205adb1171223884bf. 22+21=43문항, 86축. 제일고 수학(상)/(하), 팔마고 수학(하). 인라인 img/svg 없음. PNG 6개 원격 signature/IHDR 확인(픽셀 NOT_RUN), 연결 SVG 25개 XML/title/desc 및 구조 정적 확인. JS/PNG/SVG 불변.
- AGENTS.md, archive/AGENTS.md, docs/agents/visual-svg.md, typebank-figure-plan-execution.md, common.md, outcome-method-review.md, git-evidence.md 및 AUTHOR_GUIDE 관련 절 직접 조회. AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637; 3-40 EXPRESSION/SQRT/LINE/overlay 및 sourceQuote 계약 적용. 전체 문서 완독은 주장하지 않음.
- 기존 plan 제일고 0, 팔마고 q2-S bd2a0859c5c9920ca1916a6d9ecd7d54c5d59b71 및 q6-S 3576367b11762b710e85cb0f84ac8e38ffaff5d8 보존.

## 제일고 44축
| q | P | S | 근거 |
|---|---|---|---|
| 1 | EXEMPT | KEEP | 역함수 합성 k=10 |
| 2 | EXEMPT | BENEFICIAL | k=2 수평, k=3 엄밀 증가; 기존 k=4 예시 보존, 신규 S |
| 3 | EXEMPT | KEEP | 교점 (0,3), a=6 |
| 4 | EXEMPT | KEEP | 2−5/(x+3), 중심 (−3,2), 대칭축 y=−x−1 |
| 5 | EXEMPT | KEEP | x≤1, y≤3; 역함수 1−(x−3)²/4 |
| 6 | EXEMPT | KEEP | fⁿ=x/(1−nx), 제외점 x=1/j; 기존 반복 예시 |
| 7 | KEEP | KEEP | PNG와 SVG, a<0,b<0,c>0으로 제3사분면 |
| 8 | EXEMPT | KEEP | 치역 (2,6), [a,∞) → a=6; k=6 |
| 9 | EXEMPT | KEEP | 2/[x(x−1)] 감소, 1−1/10=9/10 |
| 10 | KEEP | KEEP | 도로 PNG 재사용; 2+9+4+6+6=27 |
| 11 | EXEMPT | KEEP | 사전식 순위 240+1+1=242; 기존 제목 확률나무는 후속 접근성 확인 |
| 12 | EXEMPT | EXEMPT | 지불 경우 167, 금액 127, 차40 |
| 13 | EXEMPT | EXEMPT | (n+1)·nPr=(n+1)P(r+1) |
| 14 | KEEP | KEEP | 직사각형 PNG 재사용; C(16,3)−2C(6,3)−2C(4,3)=512 |
| 15 | EXEMPT | EXEMPT | (n+1)(n+2)=90 → n=8 |
| 16 | EXEMPT | EXEMPT | 약수 합집합 12+12+6−4−1−3+1=23 |
| 17 | KEEP | KEEP | 계단 PNG 재사용; F(8)=34 |
| 18 | EXEMPT | KEEP | 꼭짓점 −3, 양 끝 −4,−2; f(2)=−4 |
| 19 | EXEMPT | KEEP | 이동 중심 (a−10,b+3), a=5,b=2 |
| 20 | EXEMPT | BENEFICIAL | g(9)=4,f(4)=1/7; 기존 x=3 예시 대신 실제 교점, 신규 S |
| 21 | EXEMPT | EXEMPT | 두 자리 3의 배수 27, 짝수 곱 세 수 조합110 |
| 22 | EXEMPT | KEEP | 고정값 0,3의 원상 −3,0,1,3,4, 합5 |

## 팔마고 42축
| q | P | S | 근거 |
|---|---|---|---|
| 1 | EXEMPT | EXEMPT | 계수 비교 a=5,b=−2, 합3 |
| 2 | EXEMPT | KEEP | 0≤x≤1/2, 정수0 하나; 기존 수직선 plan |
| 3 | EXEMPT | KEEP | −3+5/(x+1), 대칭축 y=x−2, 제2사분면 존재 |
| 4 | EXEMPT | KEEP | 2−√(1−2x), x≤1/2; 역함수 1/2−(x−2)²/2 |
| 5 | EXEMPT | KEEP | 3+7/(x−2), 역함수 2+7/(x−3), 이동(1,−1) |
| 6 | EXEMPT | KEEP | 원 중심(−2,−2), y=x 대칭, 기울기곱1; 기존 plan 유지, 현 추가 검토 |
| 7 | EXEMPT | EXEMPT | a₂=2, a₁=3 또는4 각각3가지 →6 |
| 8 | KEEP | KEEP | 색칠 PNG 재사용; C4에 4색 3⁴+3=84 |
| 9 | EXEMPT | EXEMPT | 파스칼 항등식 r,n−r,nCr |
| 10 | EXEMPT | EXEMPT | r·nCr=n·(n−1)C(r−1) |
| 11 | EXEMPT | EXEMPT | A=72,B=80,C=24 → B>A>C |
| 12 | EXEMPT | EXEMPT | nCr=10,nP(n−r)=60 → n=5,r=2 |
| 13 | EXEMPT | KEEP | C(3,2)C(4,2)=18; 기존 산점도 제목은 후속 접근성 확인 |
| 14 | KEEP | KEEP | PNG와 SVG, a<0,b>0,c<0 → 제4사분면 |
| 15 | EXEMPT | KEEP | a=4,m=−5, 합−1 |
| 16 | EXEMPT | EXEMPT | C(5,3)=10, P(5,3)=60 |
| 17 | EXEMPT | EXEMPT | 사전식 순위 48+12+2+1=63 |
| 18 | EXEMPT | EXEMPT | 6!−2·5!=480 |
| 19 | EXEMPT | KEEP | 상보 집합 2⁶−1−6−1=56 |
| 20 | EXEMPT | KEEP | t≥0, 2±2√(−k−1); k<−2 또는 k=−1 |
| 21 | EXEMPT | KEEP | −2/[x(x+1)] 증가, a=−1,b=−1/6 |

KEEP 33 / EXEMPT 51 / BENEFICIAL 2 / BLOCKED 0 =86. KEEP은 기존 자산 또는 P PNG 재사용, EXEMPT는 추가 그림 불필요, BENEFICIAL은 해설 개선. PNG 제일고 q7/10/14/17, 팔마고 q8/14. 신규 문제 plan 없음. 팔마고 q6-S는 두 현이 실제 그려지지 않으나 대칭과 원, 기존 풀이로 핵심 성립; 정확한 사차 교점과 가지를 함께 표현할 capability 지원 여부는 미확정(EVIDENCE_DEBT). 근삿값으로 현을 만들거나 기존 plan을 덮어쓰지 않음.

## 신규 plan·정적 검산
- 제일고 q2-S: k=2/3 좌우 기울기 (0,4)/(1,5), 경계 y=2,7/2; k=2에서 x=0,1 동일값, k=3 엄밀 증가. 유한 plot은 전체 실수의 수학적 판단을 설명하는 예시.
- 제일고 q20-S: g(x)=√(2x−2)와 y=4의 교점 (9,4), x축 투영. 합성 정의역 x≥3/2, 9 유효.
- V8 별도 계산: q2 경계/기울기, q20 대입, 제일고 q11/12/14/17/21 및 팔마고 q7/8/17 열거와 팔마고 q18 정확 조건 열거 통과. 나머지는 위 수학식 직접 재검토(별도 블라인드 검수자 없음). sourceQuote 2/2, mappedTo 9/9, JSON round-trip 2/2, 분류 합계/분모 PASS. 신규 P 없음.
- 공식 shallow/full lint, 비렌더 엔진 테스트, DRAWN_FEATURE_PARITY, SVG/PNG 픽셀/학생 화면, 로컬 git diff --check: NOT_RUN. 원격 GitHub/V8 환경으로 완전한 로컬 체크아웃/엔진 실행 환경 없음. 후속 Codex 담당. PLAN_ONLY 운영병합은 그림 렌더·배포 완료가 아님.
- 신규 plan 2개와 감사서 1개만 변경. 보호 규칙 우회 없음.
