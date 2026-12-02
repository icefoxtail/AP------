# 고1 기출 SVG PLAN_ONLY 17차 — 2025 금당고·2026 강남여고 2중간

- 직전 #4211 MERGED 및 main 확인. 작성 기준 main aca75a2f0c18c3fd105a8ccb280db99c1f76aa85.
- 최초 후보 2026 매산여고·팔마고 2중간은 열린 #1985에서 양쪽 JS, 문제 SVG 및 config/plan 경로 직접 충돌이 확인되어 제외. 원래 PR·자산을 보존한다. 범위 내 대체로 2025 금당고·2026 강남여고 2중간을 선택. 원격 PR 검색에서 두 대체 시험지의 이전 PLAN_ONLY 완료 기록 미발견; 각 production plan 디렉터리 404 확인.
- 열린 PR 183건 목록과 #956 제외 182건 변경경로 전수 조회, 대체 두 stem 직접 충돌 0. #956 EVIDENCE_DEBT 재접근 금지 보존. #1405 및 #1985/#3740/#3741/#1442 기존 작업 변경 없음.
- 원본 JS: 25 금당고 e3e797d996e1507d79adeb63c4a9b95469fa90b2 (22문항), 26 강남여고 4ca840df2e64ba8504a50fa594f1a06e761f99ef (24문항). 합계 46문항/92축. JS 발문 및 보기 inline 이미지 없음.
- 문제 PNG 3/3 직접 판독: 금당 q14 삼각형·두 수선·교점 H, 강남 q20 대칭점과 두 외접원, q24 포물선과 현·삼각형. 원래 제공한 관계와 일치하며 기존 PNG 보존.
- 기존 해설 SVG 45/45 원격 본문·요소·viewBox·닫힘 확인. 금당 22/22, 강남 23/23. 강남 q15와 q16 합성 SVG는 내부 image 2/4개, title 누락이며 내부 픽셀 및 화면 검수 NOT_RUN. 현행 SVG 유지, 접근성 후속 점검 후보로 기록. 강남 q03 해설 그림 없음/순수 개념.
- 현재 AGENTS.md 6efb525aa526edeb3413845e20d79f5784fbacbf, archive/AGENTS.md ea550cf69dde6fb60817ca1895341b80734908d2, visual-svg 5fe26cf63f2aac18893a4626292e31a899740576, common 48df1d7db6e91e8f087bad9fb8ce6a05106ff702, outcome-method-review 909dfdc6a30abcc9625a2450e55765796f65ec82, typebank-figure-plan-execution 8119da9a027949776b6f17be26b5ae0de045a375 및 AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637 현재 판본 직접 확인. 직전과 동일 blob. AUTHOR_GUIDE 2절·3-수직선(1332~1345) 관련 계약 전문과 실제 선행 plan을 확인. 전체 장문 가이드 및 모든 필독문서 완독은 주장하지 않는다.

## 2025 금당고 — 44축
| qid | P | S | 독립 수학 및 시각 판단 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | P(2,7), 합9 |
| 02 | EXEMPT | KEEP | y=2x+5, 합7 |
| 03 | EXEMPT | KEEP | 중심(2,0), r²=6 |
| 04 | EXEMPT | KEEP | 절편 ±10, 합0 |
| 05 | EXEMPT | KEEP | 이동 중심(-2,3), r=1, 합2 |
| 06 | EXEMPT | KEEP | 이동(7,-2), 대칭(-2,7), a=2,b=-2 |
| 07 | EXEMPT | KEEP | 6x−4y+1=0과 y=2x+1, P(-3/2,-2), 합−7/2 |
| 08 | EXEMPT | BENEFICIAL | 3k²+4≤25, 1≤k≤√7, 자연수1,2; 새 수직선 |
| 09 | EXEMPT | KEEP | C=(0,4/3), G=(4/3,1), 작은 무게중심(4/9,16/9), 비4 |
| 10 | EXEMPT | KEEP | C(3,7),D(7,4), CD 절편37/4 |
| 11 | EXEMPT | KEEP | |k+7|>10, 자연수 최소4; 기존 경계·외부 평행선 |
| 12 | EXEMPT | KEEP | 접선 교점(5,-1), G=(10/3,-2/3) |
| 13 | EXEMPT | KEEP | (2a−1)²/4=4, 양수 a=5/2 |
| 14 | KEEP | KEEP | 두 수선 y=x+1, y=−2x+16, H(5,6), 넓이3/2 |
| 15 | EXEMPT | KEEP | C(3,2), r²=8, 접선 기울기 최대 √(8/(9−8))=2√2 |
| 16 | EXEMPT | KEEP | PC=8,r=5, 접선 길이√39, 넓이5√39 |
| 17 | EXEMPT | KEEP | a−3b=6, 양수 해 a=9,b=1, 합10 |
| 18 | EXEMPT | KEEP | d²=2 또는8, k=16,40,4,52, 합112; 네 공통현 기존 표시 |
| 19 | EXEMPT | KEEP | 직각 위치별 P 높이 −8,4,−12,3; 넓이24,12,36,9; 합45 |
| 20 | EXEMPT | KEEP | 외공통 기울기1/2, 내공통0,4/3, 최대4/3 |
| 21 | EXEMPT | KEEP | PC=√45, AM=6/√5, PM=36/√45, 넓이72/5 |
| 22 | EXEMPT | KEEP | C=(x−1)²−1,C′=−(x−5)²+7, 접점(3,3), k=−1,3,7; a=4,b=6 |

금당 KEEP22/EXEMPT21/BENEFICIAL1.

## 2026 강남여고 — 48축
| qid | P | S | 독립 수학 및 시각 판단 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | 내분점(2,-1), 합1 |
| 02 | EXEMPT | KEEP | 중심(-3,4),r=3, 결과7 |
| 03 | EXEMPT | EXEMPT | 공집합 ㄴㄷㅁ, 3개 |
| 04 | EXEMPT | KEEP | (a+1)²+1=(a−2)²+4, a=1 |
| 05 | EXEMPT | KEEP | 7m²+6m−1=0, 음수 근−1 |
| 06 | EXEMPT | KEEP | 원점 대칭 3x−4y−5=0 |
| 07 | EXEMPT | KEEP | 이동(-4,-1), a=5,b=2, 곱10 |
| 08 | EXEMPT | KEEP | m+n=4,mn=−1, 제곱합18 |
| 09 | EXEMPT | KEEP | k=2±15, 합4 |
| 10 | EXEMPT | KEEP | a=2b, b²=8/5, 곱16/5 |
| 11 | EXEMPT | KEEP | AB=5,BC=10, D(5,2), BD=4, 넓이4π |
| 12 | EXEMPT | KEEP | (9−a)²=36, a=3 |
| 13 | EXEMPT | KEEP | 17회 규칙 직접 반복, (0,1) |
| 14 | EXEMPT | KEEP | BD∥AC, D(3/2,0), 기울기8/9 |
| 15 | EXEMPT | KEEP | 중심거리5, a=2,M=9, 합11; 합성 내부 픽셀 NOT_RUN |
| 16 | EXEMPT | KEEP | 원소 소속 4가지 전수 진리표 ㄴㄹ 참, 2개; 합성 내부 픽셀 NOT_RUN |
| 17 | EXEMPT | KEEP | 거리4, 반현 a, 넓이4a, a=2√5 |
| 18 | EXEMPT | KEEP | B=(3,5), G=(3,7/3), 곱105 |
| 19 | EXEMPT | BENEFICIAL | d²−5=20(k−2)(k−8)/(16+k²); 1+2+2+1+0=6; 새 수직선 |
| 20 | KEEP | KEEP | OA=OC=√(a²+4), OA⊥OC, 반지름 곱(a²+4)/√2, a²=34 |
| 21 | EXEMPT | KEEP | 합집합8, 교집합4, 차4 |
| 22 | EXEMPT | KEEP | a[(x)²+(x−2)²]=1의 중근, a=1/2 |
| 23 | EXEMPT | KEEP | 중심(t,t+1), t²−12t+20=0, 두 중심 거리8√2 |
| 24 | KEEP | KEEP | 넓이=(x−1)(3−x), x=2 최대1 |

강남 KEEP24/EXEMPT23/BENEFICIAL1.
전체 KEEP46/EXEMPT44/BENEFICIAL2/BLOCKED0. 신규 문제 plan 없음. 이는 필요성 분류이며 기존 SVG의 실물 렌더 PASS가 아니다.

## 신규 plan 및 검산
- 금당 q8-S: 기존 두 원 예시에는 정확한 상한 √7의 수직선 표현이 없다. 닫힌 범위 [1,√7]과 자연수 1,2를 실제 SET/정수점 필드로 표현. k=1,2,3에서 반지름 제곱 7,16,31 비교.
- 강남 q19-S: 기존 5개 직선의 원 그림에 더해 매개변수 전체의 열린 구간, 양 끝 접선 경계, 바깥 구간을 3줄로 구분한다. 자연수 조건에서 0 제외. k=1,2,3,4,6,8,9,10 대입으로 d²−5와 인수분해식의 일치, 지정 다섯 k의 교점 수 및 합을 V8 실행 확인.
- 정확한 JS 해설 원문 인용 2/2 (number-line 최상위 sourceQuote는 허용되지 않아 sourceConditions.condition에 원문 보존), mappedTo 8/8 실제 경로 존재, JSON round-trip 2/2.
- 정답 독립 산술 V8 대조 41/41 일치, 좌표·방정식·복합 서답 5/5 수식 및 정답 대조. 46/46 수학 일치. 별도 독립 검수자 실행 NOT_RUN.
- 현재 실행 환경 완전 Git checkout 없음. 공식 shallow/full lint, 비렌더 테스트, 독립 SVG 관측기, 정규 git diff --check, 신규 렌더/PNG/학생 화면/A4/JS 연결 NOT_RUN. 두 plan의 정적 계약·수학 확인과 실제 렌더 검증은 별개다. 공식 엔진 실행/렌더는 후속 Codex. 기존 JS·SVG·PNG·엔진·다른 WIP 보존. 신규 해설 plan 두 개와 본 장부만 추가.
