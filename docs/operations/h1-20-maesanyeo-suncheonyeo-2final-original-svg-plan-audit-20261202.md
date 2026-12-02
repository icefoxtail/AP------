# 고1 기출 SVG PLAN_ONLY 감사 — 2020 매산여고·2020 순천여고 2기말

- 감사 기준 main 49e92e80b8a1d8e7d0fbce04ffae5cf94c08b645, 커밋 base c8bb4e292b09d53815fcda36edcbc82f07c7fef8. 사이에 4커밋 52경로 차이 조회(등록기/색인 및 중등 2시험지 plan), 대상 JS/asset/plan/계약 변경 없음. 최신 JS SHA 재대조 일치.
- 열린 PR 188건 제목·본문 조회, #956 제외 187건 변경경로 4,025개 조회(중복 포함). #956 기존 422 EVIDENCE_DEBT 유지. #1405 두 대상 4-slot만 별도 변경 중, 보존. 직접 JS/asset/plan 경로 충돌 없음. #3741/#1442/#1985 기존 충돌 보존. 감사서 목록에 해당 신규 사이클 미발견, 두 production plan 디렉터리 404.
- 매산여고 원문 eadbe82b18af8702560c4b41d9ce62acb06dc62c, 순천여고 원문 150fea7626f7fa05b4f69b58641516448ab7f650. 22+23=45문항, 90축. 인라인 img/svg 없음. 연결 문제 PNG 8/8 원격 base64 헤더·IHDR·SHA 확인; 픽셀 판독 NOT_RUN. 연결 해설 SVG 31/31 원격 본문 title/desc·요소 구조 또는 기존 표 내용 조회; 실제 렌더/화면 검수 NOT_RUN. 레거시 표 SVG 접근성 보완은 후속.
- AGENTS.md 6efb525aa526edeb3413845e20d79f5784fbacbf, archive/AGENTS.md ea550cf69dde6fb60817ca1895341b80734908d2, visual-svg 5fe26cf63f2aac18893a4626292e31a899740576, typebank-figure-plan-execution 8119da9a027949776b6f17be26b5ae0de045a375, AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637, common 48df1d7db6e91e8f087bad9fb8ce6a05106ff702, outcome-method-review 909dfdc6a30abcc9625a2450e55765796f65ec82, git-evidence f5fa338effb79333c1df62f74c2d644f013e651f 관련 절 직접 재확인. AUTHOR_GUIDE 3-40 및 3-수직선 적용. 전체 필독문서 완독 및 외부 검수자 수행은 주장하지 않음.

## 매산여고 44축
| q | P | S | 근거 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 정의역 두 점 일치 a=1,b=3, 값−1. |
| 02 | EXEMPT | KEEP | f(0)=1, f(3)=8, f(−2)=1/16 조건. 대응도. |
| 03 | EXEMPT | KEEP | 두 단조 경우 끝점, 최대11/2. |
| 04 | EXEMPT | KEEP | h(1)=g(0)=3. |
| 05 | KEEP | KEEP | 원본 그래프 보존, 순환 1→4→3→1, 고정2, 값3. |
| 06 | EXEMPT | KEEP | h(t)=6t+19, 합44. |
| 07 | EXEMPT | KEEP | a≥2, f(a)=a, a=6. |
| 08 | KEEP | KEEP | 원본 조건 a<0,b>0,c<0, 무리함수 제3·4사분면.  |
| 09 | EXEMPT | KEEP | 중심(−1/2,−2), 대칭축 기울기 ±1, 값−4. |
| 10 | EXEMPT | KEEP | 제한 [0,4] 끝값 3/2,5/2, 합4. |
| 11 | EXEMPT | EXEMPT | 포함배제 양끝 고정, 전수864. |
| 12 | EXEMPT | KEEP | a=−4, 치역 (−∞,−8] 및 (−8,−2), k=−2. |
| 13 | EXEMPT | BENEFICIAL | k>6 및 0<k<9, 공통 열린 범위와 정수7,8 신규. |
| 14 | EXEMPT | EXEMPT | 720−2!4!=672. |
| 15 | KEEP | KEEP | PNG와 분류표 재사용. 호 간격 전수 60/120/40, 값140. |
| 16 | KEEP | KEEP | PNG와 인접표, C4 인접 그래프 색칠84. |
| 17 | EXEMPT | KEEP | C(9,4)−C(7,2)=105; 이진 문자열 열거 일치. |
| 18 | EXEMPT | KEEP | 역함수 (5x+2)/(x+3), 점근선 x=−3,y=5. |
| 19 | EXEMPT | EXEMPT | 인접 +4 정확히 한 번, 전수192. n+1∈A인 n=1…5 해석. |
| 20 | EXEMPT | EXEMPT | 순열 내림차순 50번째59713,100번째19537, 차40176. |
| 21 | EXEMPT | KEEP | P=(1/4,1/2), H=(−1/8,7/8), 넓이3/8. 기존 등호점 정적 확인. |
| 22 | EXEMPT | KEEP | 치역 [2,3(2a+3)²+2), a=3/4 자연수 개수243/363, 최솟값4. |

## 순천여고 46축
| q | P | S | 근거 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 11−x=7, y=1, xy=4. |
| 02 | EXEMPT | KEEP | g(x)=2x−6, g(2)=−2. |
| 03 | EXEMPT | EXEMPT | 홀짝 교차 9+6=15. |
| 04 | EXEMPT | EXEMPT | 분자 −2x+5, 합3. |
| 05 | EXEMPT | KEEP | f(2)=−1, (f∘g)⁻¹(−1)=3/2, 최종1. |
| 06 | EXEMPT | EXEMPT | C(10,3)=120. |
| 07 | EXEMPT | EXEMPT | 3·2·3!=36. |
| 08 | EXEMPT | KEEP | f(−2)=1,f(1)=−2, a=b=−1, 곱1. |
| 09 | KEEP | KEEP | 원본과 대응표, 역함수 두 번 1→2→3. |
| 10 | EXEMPT | EXEMPT | 6P4=360. |
| 11 | EXEMPT | KEEP | a=5, x=−4에서 최대5. |
| 12 | EXEMPT | KEEP | 음수 x에서 k≤3이면 분자·분모 음수, k=3 경계. |
| 13 | EXEMPT | KEEP | a=−3,b=2, 차5. |
| 14 | EXEMPT | EXEMPT | 주사위 순서쌍 전수20. |
| 15 | KEEP | KEEP | 원점 대칭 P,Q, 길이6/t,2t, 넓이6. |
| 16 | EXEMPT | KEEP | u+v=2, 기울기1/(u+v+2)=1/4, 기존 중점. |
| 17 | EXEMPT | EXEMPT | C(6,3)−4=16. |
| 18 | EXEMPT | EXEMPT | z⁴=w⁴=−1, 36제곱 합−2. |
| 19 | EXEMPT | BENEFICIAL | D=(m−n−5)²−12(n+2), n≤−2. 접점 및 반례 신규. |
| 20 | KEEP | KEEP | 직각변 길이1/3, (k−1)/(k+1)=1/3, k=2. |
| 21 | KEEP | KEEP | a=b=2; x=y 또는 x+y=2, 후자 불가, 교점 3−√7. |
| 22 | EXEMPT | KEEP | 가운데 치역 [−5,4]이고 감소, f=(x−2)²−5. |
| 23 | EXEMPT | KEEP | 고정점/2순환 수 1+10+15=26, 전수 일치. |

합계 KEEP 37 / EXEMPT 51 / BENEFICIAL 2 / BLOCKED 0. KEEP=기존 자산 유지, EXEMPT=추가 그림 불필요, BENEFICIAL=기존 SVG를 보존하는 선택적 해설 보완. 신규 P 없음.

## 신규 계획 및 검산
- 매산여고 q13-S: k>6과 0<k<9 교집합 (6,9), 정수 7,8. SET 두 줄과 RESULT 실제 필드 매핑. 기존 k=7 예시 보존. strict number-line-figure-v1은 top-level sourceQuote 금지, 원문 인용 sourceConditions: "정수 $k$는 $7,8$ 두 개이다." (20자).
- 순천여고 q19-S: n=−2이면 D=(m−3)², m=3에서 x=0 중근, T=(0,−2). n=−1,m=4일 때 D=−12로 교점 없음. 유리함수와 경계 접선 및 반례 직선 비교. 원문 인용 "$D_{\\min}=-12(n+2)$이다." (22자).
- 이전 동일 세션 V8 열거/대입 실제 실행: 매산 q11 864, q15 호 간격 60/120/40, q16 색칠84, q17 문자열105, q19 순열192, q20 순열 차40176, q22 자연수 개수243/363; 순천 q14 20, q17 16, q21 교점 대입, q23 involution 26. 신규 plan 두 경계 대입 검산. 기타 문항은 위 표 수학 검토. PNG 의존 관계는 해설에 명시된 조건에 의거(픽셀 미검사).
- 매산 q21 기존 SVG 실제 좌표계: O=(145.6,440.2), 단위73.6px, P=(164,403.4)→(1/4,1/2), H=(136.4,375.8)→(−1/8,7/8). 기존 등호 성립 도형 유지.
- JSON round-trip 2/2, 원문 인용 2/2, mappedTo 9/9 실제 필드 또는 PRESERVED_ARCHIVE_BANK. 공식 shallow/full lint, 비렌더 테스트, DRAWN_FEATURE_PARITY 관측기, 정규 git diff --check, 실제 SVG/PNG 렌더·학생 화면·A4: NOT_RUN. 원격 정적 환경, 공식 실행·렌더 후속 Codex 담당. 새 파일 2 plan+감사서만, JS·SVG·PNG·엔진·타 WIP 보존. 보호 규칙 우회 없음.
