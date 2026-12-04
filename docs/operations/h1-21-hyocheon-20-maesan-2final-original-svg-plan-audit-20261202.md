# 고1 원본 SVG PLAN_ONLY 감사 — 2021 효천고·2020 매산고 2기말

- 기준 main a34a3cecc4ff266da8fc5a7a2695599e8b365ff7. 열린 PR 제목/본문 189건, #956 제외 변경 경로 188건 직접 조회 (4,050 경로 중복 포함). #956 이전 API 422 EVIDENCE_DEBT 유지, #1405의 대상 4-slot은 범위 밖으로 보존. 조회 성공 범위에서 대상 JS·이미지·plan 직접 충돌 없음. #3741/#1442/#1985 기존 충돌 대상 보존. 두 후보의 운영 감사서 목록 및 production plan 디렉터리(404) 확인.
- 효천고 JS e1ca9c3bf1148e1b8e7001bd20fe151eb909ebdf, 매산고 JS da83dff0082445202c7081525bc438f7736acafe, 22+20=42문항/84축. 효천고 수학(상)/(하), 매산고 수학(하). 인라인 img/svg 없음. 문제 PNG 2/2 signature/IHDR 및 SHA 직접 확인(픽셀 판독 NOT_RUN): 효천 q16 479×288, 매산 q12 530×390. 연결 SVG 24/24 원격 본문 및 title/desc/요소 구조 정적 조회(매산 q14는 기존 레거시 SVG로 title/desc 없음); 실물 시각 검수 미실행. JS·PNG·SVG·엔진 불변.
- AGENTS.md 6efb525aa526edeb3413845e20d79f5784fbacbf, archive/AGENTS.md ea550cf69dde6fb60817ca1895341b80734908d2, visual-svg 5fe26cf63f2aac18893a4626292e31a899740576, typebank-figure-plan-execution 8119da9a027949776b6f17be26b5ae0de045a375, AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637 관련 절 직접 조회. 직전 동일 판본의 공통 계약 참고. AUTHOR_GUIDE 3-40/3-수직선/3-이차부등식/overlay 실제 계약을 적용. 전체 문서 완독 또는 별도 검수자 수행을 주장하지 않음.

## 효천고 44축
| q | P | S | 근거 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | 평행이동 x+3y−6=0, 원점 대칭 x+3y+6=0. 기존 세 직선. |
| 02 | EXEMPT | EXEMPT | 두 집합 동일 → a=2,b=−1, 합1. |
| 03 | EXEMPT | EXEMPT | 교집합30, 소방만53; 포함배제. |
| 04 | EXEMPT | EXEMPT | 대우 및 인수분해, 근 −3,8 합5. |
| 05 | EXEMPT | KEEP | y=3x만 전단사; 기존 절댓값 반례. |
| 06 | EXEMPT | KEEP | 점근선 x=1,y=−2. |
| 07 | EXEMPT | KEEP | x≤2에서 y≤1, 끝점 (2,1). |
| 08 | EXEMPT | EXEMPT | 360=2³·3²·5 →24. |
| 09 | EXEMPT | EXEMPT | 2!·2!·2!=8. |
| 10 | EXEMPT | EXEMPT | C(8,3)C(5,2)=560. |
| 11 | EXEMPT | KEEP | x절편 a−3/2, a=1만 네 사분면, 합34. 기존 예외 그래프. |
| 12 | EXEMPT | BENEFICIAL | n=1,2,3 이상 교점 4,3,2. n=2의 세 실제 교점 신규. |
| 13 | EXEMPT | KEEP | A(−4,−8), B(8,−4); 90도 회전, OA·OB=0, 넓이40. |
| 14 | EXEMPT | EXEMPT | (1,1),(1,2),(2,1), 3가지. |
| 15 | EXEMPT | EXEMPT | n=7,m=6,n−m=1. |
| 16 | KEEP | KEEP | PNG 대진표 재사용, 7·15·3=315. |
| 17 | EXEMPT | KEEP | 16점 중 일직선 세 점44, 560−44=516. 기존 x+1 이동 산점도(표제 일반형은 추후 접근성 확인). |
| 18 | EXEMPT | EXEMPT | 학년·남학생 인접 각 1회, 순열 전수88. |
| 19 | EXEMPT | EXEMPT | 4!C(5,2)2!=480. |
| 20 | EXEMPT | KEEP | x=4 교점, x=7 예시로 정수열 세기; 누적 N(67)=718,N(68)=737. |
| 21 | EXEMPT | KEEP | u=a²>0, (u−1)²=0, 값 √2/2. |
| 22 | EXEMPT | KEEP | 8회 이동 전수로 양의 대각선 6510; 기존 원점 대칭 도식. |

## 매산고 40축
| q | P | S | 근거 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | 2x+3=3 →0; 기존 역함수 대응 예시. |
| 02 | EXEMPT | KEEP | a=−1,b=11,c=14, 곱−154. |
| 03 | EXEMPT | KEEP | y=−1/x의 양수 입력은 음수. |
| 04 | EXEMPT | KEEP | 평행이동 시작점(−1,3), 최솟값3. |
| 05 | EXEMPT | KEEP | y=−2−6/(x−1), 점근선과 대칭축 y=−x−1; 참 ㄱ,ㅁ. |
| 06 | EXEMPT | EXEMPT | C(7,4)=35. |
| 07 | EXEMPT | EXEMPT | 4!+4−1=27. |
| 08 | EXEMPT | BENEFICIAL | S=5r+1/r≥2√5, r=1/√5의 실제 삼각형 신규. |
| 09 | EXEMPT | EXEMPT | 공약수>1인 쌍 전수41. |
| 10 | EXEMPT | KEEP | 0<a<3, 증가일 때 a+2b=3, 감소일 때 a+2c=9. 기존 감소 예시. |
| 11 | EXEMPT | KEEP | 정의역 제외−1, 치역 제외4, b=−8, 합−3. |
| 12 | KEEP | KEEP | PNG 경계 인접 재사용, 두 삼각형 C 공유, 4·3·2·3·2=144. |
| 13 | EXEMPT | EXEMPT | 2명 조60, 3명 조360, 합420. |
| 14 | EXEMPT | BENEFICIAL | 음수 x 교점 항상 하나, 양수 x 조건 3a²−9a+4≤0, 근 합3. 기존 대표 SVG 유지, 매개변수 경계 신규. |
| 15 | EXEMPT | EXEMPT | 101~759 자리 숫자 상이, 일의 자리 홀수 전수237. |
| 16 | EXEMPT | EXEMPT | C(8,4)·4·3·2=1680. |
| 17 | EXEMPT | BENEFICIAL | u²+36/u²≥12, 두 등호 점과 중심 거리 신규. |
| 18 | EXEMPT | BENEFICIAL | h(t)=3 ↔−1<t<4, g(t)=1 ↔t<−4 또는 −2<t<18, 공통 정수 신규. |
| 19 | EXEMPT | KEEP | D=(k−1)²+2>0, 모든 k에서 2·3·4사분면, 1사분면 없음. |
| 20 | EXEMPT | KEEP | −√a<b<0, n=−b, n²<a≤40 →149. |

합계 KEEP 23 / EXEMPT 56 / BENEFICIAL 5 / BLOCKED 0. KEEP=기존 연결 자산 유지 또는 P PNG 재사용 권고(연결 변경 아님), EXEMPT=추가 그림 불필요, BENEFICIAL=선택적 해설 보완. 신규 P 없음.

## 신규 plan 5개 및 실제 검산
- 효천 q12-S: n=2에서 |x|=32 또는 0; 대입하여 세 점 모두 y=2. n=1/2/≥3의 교점 수 4/3/2. 가로 범위가 넓어 세로 축척 6배, 눈금 없음. 기존 n=1 SVG 유지.
- 매산 q8-S: P=(1,2), Q=(√5,−2√5)로 등호 성립 한 예. 각 곡선 대입, 삼각형 행렬식 절댓값/2=2√5, X=((5−√5)/2,0)이 PQ 위임을 별도 계산. 축 기준의 한 예임을 명시.
- 매산 q14-S: 3a²−9a+4≤0의 두 근 (9±√33)/6 양수, 양 끝 F(3a)=a. 음수 x 교점 항상 하나, 양수 x 교점은 끝점 차가 0 이상. 공식 chain에 계수/부등호/정의역만 선언하여 엔진이 근과 닫힌 구간 계산.
- 매산 q17-S: g=(x−3)/(x+3), A=(−3,1), P/Q=(−3±√6,1∓√6). 두 곡선 대입 잔차0, AP²=AQ²=12. 최소거리 등호 성립 두 점.
- 매산 q18-S: h=3의 범위 (−1,4), g=1의 범위 (−∞,−4)∪(−2,18). RESULT가 공통 정수 0,1,2,3을 산출. 직접 t=−100…100 열거와 대수 해집합 일치.
- 추가 독립 V8 검산: 효천 q17 일직선44, q18 순열88, q20 누적718/737, q22 이동 DP6510; 매산 q9 공약수41, q12 색칠144, q15 수237, q20 정수쌍149. 다른 문항은 위의 수학적 재검토로 기록. 외부 검수자 아님.
- JSON 5/5 round-trip, mappedTo 26/26 실제 필드 또는 PRESERVED_ARCHIVE_BANK. 원문 인용 5/5 일치; strict top-level capability인 quadratic-inequality-chain-v1 / number-line-figure-v1은 현행 구현 onlyKeys에서 sourceQuote를 허용하지 않으므로 원문 인용을 sourceConditions 및 아래 감사 기록에 둔다(다른 3개는 sourceQuote 정상). 
- 21_효천고_2학기_기말_고1_기출 q12 18자: "$n=2$이면 $|x|=0$이므로" (sourceQuote)
- 20_매산고_2학기_기말_고1_기출 q8 26자: "\\(r=1/\\sqrt5\\)일 때 등호가 성립하며" (sourceQuote)
- 20_매산고_2학기_기말_고1_기출 q14 20자: "\\(3a^2-9a+4\\le0\\)이다." (strict capability: sourceConditions 인용)
- 20_매산고_2학기_기말_고1_기출 q17 22자: "\\(u^2=6\\)일 때 등호가 성립하므로" (sourceQuote)
- 20_매산고_2학기_기말_고1_기출 q18 26자: "세 치역에 모두 속하는 \\(-1<t<4\\)이다." (strict capability: sourceConditions 인용)
- 공식 shallow/full lint, 비렌더 테스트, 공식 DRAWN_FEATURE_PARITY observer, 정규 git diff --check, SVG 렌더·PNG 픽셀·학생 화면·A4: NOT_RUN. 원격 GitHub/V8 정적 환경에서 정식 실행·렌더는 후속 Codex 담당. PLAN_ONLY 병합은 렌더·연결·게시 완료가 아니다.
- 추가 파일: plan 5개와 감사서 1개만. 기존 자산·JS·엔진·타 WIP 보존. 보호 규칙 우회 없음.
