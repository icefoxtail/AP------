# 고1 기출 SVG PLAN_ONLY 15차 감사 — 2019 팔마고 2기말·2026 금당고 2중간

- 최초 main 0718c18fb791993db1ebaf44a09bf621ef47b311 (#4181 MERGED). 커밋 기준 main 819b810110f14f4b9ca786131ac629ced0194f97. 사이 17커밋의 변경 경로 비교: 두 대상 JS/자산/plan/관련 계약 변경 미발견. 새 #4183의 변경 2경로는 construction capture 및 관련 test뿐, 직접 충돌 없음.
- 초기 열린 PR 188개 제목·본문 및 #956 제외 187개 변경경로를 분할 조사했다. #956은 기존 EVIDENCE_DEBT로 보존, 재접근하지 않았다. 2019 금당고 2기말 JS는 #1985, 대체 후보 2023 강남여고 2기말 JS·자산·plan은 #3740과 직접 충돌하므로 제외했다. 고1 기출 전체 범위에서 2026 금당고 2중간을 대신 선정. #1405의 2019 팔마고 4-slot 경로만 별도 변경 중, 보존. 다른 직접 대상 JS/asset/plan 경로 충돌 미발견. 기존 #3741/#1442/#1985 충돌 보존.
- 이전 완료 이력 검색에서 두 대상의 2final/2mid 완료 기록 미발견; 두 production plan 디렉터리 404. 2019 팔마고 1기말·2중간은 기존 완료로 구분. 2026 금당고 2중간은 1학기 작업과 구분.
- JS: 팔마고 c6ed2e0417ff9d6d91eabc58da23a0ffcd82719c (21문항, 수학(하)), 금당고 9ac52354cc8009d9b6e3766def04425d0de8b569 (20문항, 공통수학2). 합계 41문항/P/S 82축. 발문·해설 inline img/svg 없음, 팔마 q12 보기 inline PNG 5개.
- 팔마 연결 문제 PNG 3 및 보기 PNG 5, 총 8/8 실제 판독: q9 그래프 대응, q10 3주기 대응도, q12 점근선·절편 및 다섯 보기 개형 모두 확인. 금당 문제 PNG 없음. 연결 해설 SVG 팔마 13/13, 금당 18/18 원격 본문·요소·title/desc 구조 확인. 금당 q1/q11/q14/q19/q20은 합성 패널에 image가 포함되어 있으므로 내부 픽셀/렌더 판독은 NOT_RUN. q1/q19 기존 루트 a11y 누락은 후속 개선 후보, 현 JS/SVG는 보존.
- 현행 AGENTS.md 6efb525aa526edeb3413845e20d79f5784fbacbf, archive/AGENTS.md ea550cf69dde6fb60817ca1895341b80734908d2, visual-svg 5fe26cf63f2aac18893a4626292e31a899740576, AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637, typebank-figure-plan-execution 8119da9a027949776b6f17be26b5ae0de045a375 관련 규칙 및 number-line/multi-curve 계약 직접 확인. 전체 필독문서 완독과 외부 독립 검수자 실행은 주장하지 않는다.

## 팔마고 42축
| 문항 | P | S | 수학·자산 판정 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | 항등 5, 상수 3, 합 8 |
| 02 | EXEMPT | KEEP | x=0에서 −1이 공역 밖 |
| 03 | EXEMPT | KEEP | f(−1)=−7,f(3)=1, a=2,b=−5, 합 −3 |
| 04 | EXEMPT | KEEP | 끝점 (1,−3), a+b=−2 |
| 05 | EXEMPT | EXEMPT | z'=0,1,2에서 9+4+1=14 |
| 06 | EXEMPT | EXEMPT | 5!·3!=720 |
| 07 | EXEMPT | EXEMPT | 15+30+10=55 |
| 08 | EXEMPT | BENEFICIAL | 기울기 3±a; −3<a<3, 정수 최대 2; 신규 수직선 |
| 09 | KEEP | KEEP | 원본 점선 대응 f(c)=b,f(d)=c, 역함수 두 번 d |
| 10 | KEEP | KEEP | 원본 3→2→1→3, 150 mod 3=0, 200 mod 3=2, 차 2 |
| 11 | EXEMPT | KEEP | 수평 점근선 2, 0<x<1에서 y<0 |
| 12 | KEEP | KEEP | 원본 점근선 x=1,y=6, 절편3; a=−1,b=6,c=−3, 시작점 (2,−1), 보기② |
| 13 | EXEMPT | EXEMPT | 6n(n−1)=180, n=6 |
| 14 | EXEMPT | EXEMPT | 50−1=49, 금액 1~34, 차15 |
| 15 | EXEMPT | EXEMPT | 나머지 0,1,2 각 하나; 0 포함 8, 미포함12, 합20 |
| 16 | EXEMPT | KEEP | 치역 (1,5)와 [a,∞), a=5, f(0)=7,f(k)=2, k=7 |
| 17 | EXEMPT | KEEP | f(1)=1, f(a)^2=f⁻¹(a²), 고정점 ab; ㄴㄷ |
| 18 | EXEMPT | EXEMPT | 7·C(7,5)=147 |
| 19 | EXEMPT | BENEFICIAL | a≤3 후보 −10,5; a>3 후보 −9,4; −10과 4 신규 비교 |
| 20 | EXEMPT | BENEFICIAL | h(k)=(k+2)(k−1)/(k−2); k∈[−2,1], 두 시작점 교차 신규 |
| 21 | EXEMPT | EXEMPT | 3·3·(2·3+2·2)=90 |

## 금당고 40축
| 문항 | P | S | 수학·자산 판정 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | r²=9−(k−2)²>0, 정수 0~4, 5개 |
| 02 | EXEMPT | KEEP | 공집합과 공집합 원소 하나인 집합 구별; ③ |
| 03 | EXEMPT | KEEP | −2a+15=13, a=1 |
| 04 | EXEMPT | KEEP | (−2,3)→(−1,7), a−b=−6 |
| 05 | EXEMPT | KEEP | 중심(−2,3), r=4, 결과 −1 |
| 06 | EXEMPT | KEEP | G=(2,1), 합3 |
| 07 | EXEMPT | KEEP | 수직 기울기3/4, a=7 |
| 08 | EXEMPT | EXEMPT | a²−5a=6, 후보 −1,6 중 6만 A=B |
| 09 | EXEMPT | KEEP | AP:PB=4:5, P=(5,−4), 합1 |
| 10 | EXEMPT | KEEP | P=(2,4), 거리25/5=5 |
| 11 | EXEMPT | KEEP | 평행 a=2/3, 수직 b=2, 곱4/3 |
| 12 | EXEMPT | KEEP | a=5,b=−4,c=2, 거리3·반현4·r5, d=−20, 합−17 |
| 13 | EXEMPT | KEEP | 12m²−8m−3=0, 근의 곱−1/4 |
| 14 | EXEMPT | KEEP | A′=(−3,−2), P=(1,1), Q=(17/5,14/5), 10S=21 |
| 15 | EXEMPT | KEEP | 중심(2,3), r=√10, 접선 x+y=5+2√5, 결과−6 |
| 16 | EXEMPT | EXEMPT | n=8, 4로 나눈 나머지3인 최댓값 7개 및15, 합624 |
| 17 | EXEMPT | KEEP | s+t=4/3, PQ²=5+5(s−t)², s=t=2/3, m+n=5/6 |
| 18 | EXEMPT | KEEP | C=(3,1), |c+1|=5, c=4, y절편2 |
| 19 | EXEMPT | KEEP | 세 끝점 쌍, 각 8개; 합84+112+140=336 |
| 20 | EXEMPT | BENEFICIAL | k=10, g(t)=2 iff (3,8)∪(8,12), (10,12) 최대; 신규 실제 수직선 |

합계 KEEP 30 / EXEMPT 48 / BENEFICIAL 4 / BLOCKED 0. 기존 자산 유지·추가 불필요·선택적 보완 구분이며 새 문제 plan 없음.

## 신규 plan 및 검산
- 팔마 q8-S: 두 기울기의 합 6이므로 엄격한 일대일대응은 둘 다 양수일 때뿐. a<3, a>−3 교집합의 정수 −2,−1,0,1,2. 3줄 SET/RESULT에 실제 매핑. a=±3에서 한 기울기 0으로 제외.
- 팔마 q19-S: 분기 경계 a=3. 첫 식에 −10과 5를 대입하면 둘 다 63이지만 −10만 a≤3. 둘째 식에 −9와 4를 대입하면 둘 다 63이지만 4만 a>3. 두 범위 및 두 POINTS 행의 within으로 실제 판정한다.
- 팔마 q20-S: f(−2)=g_{−2}(−2)=2, f(1)=g_1(1)=−1. 두 경우 모두 오른쪽 가지 x>2에서 h가 엄격히 감소하고 2.1에서 양수, 23에서 음수; 각 한 교점. 왼쪽 교점은 시작점에서 한 개. 기존 k=0 대표 그림에 없는 두 경계의 실제 SQRT 곡선 시작점 추가. 세 곡선, x창 [−4,23]은 두 오른쪽 교점도 포함한다. k∈[−2,1] 이외의 경우는 기존 해설의 단조성과 부호 조건으로 제외.
- 금당 q20-S: k=10, t=3,8,12에서 g(t)=1, t=4,7.9,9,10,11.9에서 g(t)=2. 두 열린 구간 (3,8),(8,12) 및 길이2인 (10,12) 비교. 기존 기호 R을 수치 12로 확정하고 10·8 경계 보존.
- 위 신규 수학은 실제 V8 대입 및 정수 열거 실행. 기타 문항은 표의 독립 수식·원본 조건 검토. JSON round-trip 4/4, 원문 인용 4/4(18/13/16/13자), mappedTo 21/21 실제 존재. 엄격 number-line 최상위 sourceQuote는 계약상 금지되므로 sourceConditions.condition에 인용 보존. multi-curve는 sourceQuote 적용.
- 공식 shallow/full lint, 비렌더 테스트, 독립 DRAWN_FEATURE_PARITY 관측기, 정규 git diff --check, 렌더·픽셀·학생 화면·A4·JS 연결: NOT_RUN. 공식 실행 및 렌더는 후속 Codex. 기존 JS·SVG·PNG·엔진·타 WIP 보존. 신규 해설 plan 4 및 감사서 1만 추가.
