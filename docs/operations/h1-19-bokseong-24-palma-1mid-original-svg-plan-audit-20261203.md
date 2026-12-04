# 고1 기출 SVG PLAN_ONLY 18차 — 2019 복성고·2024 팔마고 1중간

## 범위와 중복·충돌 통제

- 시작 main: 46510f10dd1887cdb6268ae3617c3b9b65f73749. 직전 #4241 MERGED 확인.
- 최초 후보 25 매산고 2중간은 이미 main에 2026-11-29 운영 감사 기록 h1-geumdang-maesan-2mid-original-svg-plan-audit-20261129.md 및 기존 production plan 2개가 있어 제외. 20 복성고 2중간은 #1985 원본 JS 직접 충돌로 제외. 같은 장부에서 직전 17차 25 금당고의 과거 감사 이력도 확인됨. 기존 병합은 건드리지 않으며 17차 누계는 사이클 처리 건수이지 고유 시험지 수가 아님.
- 대체 후보 중 19 매산여고 1기말은 production/VISUAL_AUDIT.md의 선행 46축 감사 확인으로 제외. 26 팔마·효천 1기말은 선행 #3796, 23 강남여고 1기말은 #3810 직접 충돌, 23 복성고 1기말은 #3843 직접 충돌 확인. 두 최종 대상은 전체 main 운영 감사 장부 목록·해당 production 디렉터리·PR 검색에서 완료 기록 미발견.
- 열린 PR 183건 중 #956 제외 182건 변경경로를 조회했다. 19 복성고/24 팔마고의 JS·SVG·PNG·production plan 직접 충돌 없음. #1405에는 두 시험지의 별도 4-slot 경로가 있으므로 보존한다. #1985/#3740/#3741/#1442 등 다른 작업 보존. #956 EVIDENCE_DEBT 재접근하지 않음.
- 정확히 두 시험지: archive/exams/original/high/h1/1mid/19_복성고_1학기_중간_고1_기출.js (blob 9fff1e8002b78f1fd50d4a16c160fbdabe40dd02, 23문항); archive/exams/original/high/h1/1mid/24_팔마고_1학기_중간_고1_기출.js (blob e4232a441c02db814dc2c93257a7d4590f38d53f, 23문항).
- 관련 AGENTS.md, archive/AGENTS.md, docs/agents/visual-svg.md, common.md, outcome-method-review.md, typebank-figure-plan-execution.md 및 AUTHOR_GUIDE.md의 현행 blob을 직접 확인. AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637, 3-5 응용 그래프, 3-16 합성 패널, 3-수직선 관련 계약 직접 확인. 장문 전체 완독은 주장하지 않는다.
- PNG 9/9 직접 판독: 복성 q10,12,14,15,16,17,23; 팔마 q15,23. SVG 9/9 원격 구조/제목/요소/종료 확인: 복성 q10,15,16,17; 팔마 q2,14,15,18,23. 복성 q10/q17 합성 내장 이미지의 개별 픽셀 검수는 NOT_RUN. 모든 기존 자산 보존.
- 발문/선택지/해설에 인라인 img 없음. 복성 q12,14,15,17,23 PNG는 도형이 아니라 조건·보기 스캔이다. 그대로 보존하고 별도 문제 그림 생성하지 않는다.

## 2019 복성고 — 46축

| qid | P | S | 수학·시각 판단 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 29≡1 mod 28, 나머지1 |
| 02 | EXEMPT | EXEMPT | 세제곱 차의 인수분해, 2018 |
| 03 | EXEMPT | EXEMPT | 두 비는 −i,i, 100제곱의 합2 |
| 04 | EXEMPT | EXEMPT | 허근의 3주기 및 ω+ω²=−1, ④가 거짓 |
| 05 | EXEMPT | EXEMPT | 항별 정리 −x³−2x²+7x+4 |
| 06 | EXEMPT | EXEMPT | xy=2, 차의 세제곱20 |
| 07 | EXEMPT | EXEMPT | 세 근 2±i,−6, 계수 a=−19,b=30; 결과7−i |
| 08 | EXEMPT | EXEMPT | 판별식의 k 계수와 상수항, a=−2 |
| 09 | EXEMPT | EXEMPT | f−a=(x−1)(x−2)(x−3), a=14 |
| 10 | KEEP | KEEP | a+b+c=9, ab+bc+ca=16, AG²=49; 문제 직육면체 및 기존 해설 자산 |
| 11 | EXEMPT | EXEMPT | f(1),f(−1) 평균32 |
| 12 | KEEP | EXEMPT | z=실수(0 제외), ㄱㄴㄷ 실수; 보기 스캔 보존 |
| 13 | EXEMPT | EXEMPT | xy+yz+zx=−10, (x+y+z)(xy+yz+zx)−xyz=−4 |
| 14 | KEEP | EXEMPT | N(a²,b²)=−2 ⇒ a=±bi, ㄴ 참. PNG에는 N=2 ⇒ a=±b로 다른 조건이 인쇄되어 있으나 두 버전 모두 ㄴ만 참. 중복 텍스트 차이는 원본/JS 정합성 후속 점검, 현재 수정하지 않음 |
| 15 | KEEP | KEEP | 양수 인수로 (가)에서 a=b, c²=2a², 지름20, 넓이100; 조건 PNG 및 기존 해설 원/직각 삼각형 |
| 16 | BLOCKED | BLOCKED | PNG의 왼쪽 절편 표기가 −3으로 판독되고 그림상 원점 기준 좌우 간격도 약 3:1이나, JS 해설·기존 SVG·plan은 −2,1을 사용. −3,1이면 꼭짓점 높이8로 두 수평선 y=7,−1과 각각 두 교점(4개); −2,1이면 높이9/2로 두 교점(2개). 발문 그림과 저장 답 불일치 가능성을 기록하고 기존 q16-S plan (blob 0d5044f02d62d7cb0e825d5b3b6fde2e8611b6ad) 및 JS·PNG·SVG 보존. 기존 mappedTo=PRESERVED_ARCHIVE_BANK도 확인되므로 내용 정합성 교정 이후 실제 모델 경로에 연결할 것. 이번에는 다른 plan과 함께 렌더 대상으로 보내지 않음 |
| 17 | KEEP | KEEP | 후보 2(x−3)²−10, −2(x−3)²+8, 후자와 y=4x−2가 x=2에서 접함, 근의 곱5. 조건 PNG·기존 합성 SVG 유지 |
| 18 | EXEMPT | EXEMPT | P(x)=(x²+x−2)/2, P(2x)의 근 합−1/2 |
| 19 | EXEMPT | EXEMPT | f(1)=0 ⇒ n=1,4; f(−1) 통과 둘 다, 합5 |
| 20 | EXEMPT | EXEMPT | x+y=4 또는−2, (x−y)²=32 또는44, 최소−2√11 |
| 21 | EXEMPT | EXEMPT | a²=3, b=2±√2, 최대−3+4√2 |
| 22 | EXEMPT | EXEMPT | 나머지 8(x−1)²/9+x−4=(8x²−7x−28)/9 |
| 23 | KEEP | BENEFICIAL | m=3,13,23 후보, m²>180을 충족하는 것은23; 조건 PNG 유지, 후보 통과/탈락 수직선 신규 |

복성 KEEP 9 / EXEMPT 34 / BENEFICIAL 1 / BLOCKED 2.

## 2024 팔마고 — 46축

| qid | P | S | 수학·시각 판단 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | x 계수−12+3=−9 |
| 02 | EXEMPT | KEEP | x축에 (2,0), 직선에 (1,1)에서 접함; 기존 그래프 |
| 03 | EXEMPT | EXEMPT | a=4/3,b=14/3, a+4b=20 |
| 04 | EXEMPT | EXEMPT | 켤레근 −1±i, x²+2x+2=0 |
| 05 | EXEMPT | EXEMPT | 1−i, a−b=2 |
| 06 | EXEMPT | EXEMPT | x² 계수24−6=18 |
| 07 | EXEMPT | EXEMPT | 근의 합3/2, 곱2, 세제곱 합−45/8 |
| 08 | EXEMPT | EXEMPT | (x−1)² 나머지가2면 x−1 나머지도2; ② |
| 09 | EXEMPT | EXEMPT | P(−1)=−2, 나머지6 |
| 10 | EXEMPT | EXEMPT | 4주기 합산 −10+9i |
| 11 | EXEMPT | EXEMPT | ω²=ω−1 및 ω+켤레=1, 결과3 |
| 12 | EXEMPT | EXEMPT | a²+3b²<25, 양의 정수쌍 4+3=7; 표 없이도 열거 충분 |
| 13 | EXEMPT | EXEMPT | t=x+1에서 (t²+t+3)(t²−t+3), 차 절댓값 |2x+2| |
| 14 | EXEMPT | KEEP | a²+b²=c², 30·60·90도, 길이2√3,2,4, 둘레6+2√3 |
| 15 | KEEP | BENEFICIAL | S=−2(x−6)²+72, 가로6·세로12, 둘레36; 기존 문제/해설 도형은 보존하고 넓이 최대 그래프 신규 |
| 16 | EXEMPT | EXEMPT | (x+2y+3)(x+3y+k), 상수항에서 k=3 |
| 17 | EXEMPT | EXEMPT | 허근의 실수부1, 허수부 제곱2, a=−2,b=3, 곱−6 |
| 18 | EXEMPT | BENEFICIAL | k=1,3 실제 두 구간에서 최소1, 최대10, 합11. 기존 k=2 대표 그림 대신 실제 두 구간 비교 plan 신규 |
| 19 | EXEMPT | EXEMPT | α²=α−1, α⁴=−α, p=q=4, 최솟값0 |
| 20 | EXEMPT | EXEMPT | 우변 (1+3i)/2, x+y=1/2, x−y=3/2, x=1,y=−1/2 |
| 21 | EXEMPT | EXEMPT | k=5, (x−1)(x²−x+5), 1,(1±i√19)/2 |
| 22 | EXEMPT | EXEMPT | f(−1)=6,f(−3)=0, 나머지3x+9 |
| 23 | KEEP | KEEP | BE²=BD·BC=4r+4, BE/BC=r/6, 양의 해 r=3; 기존 반원/접선 도형 |

팔마 KEEP 5 / EXEMPT 39 / BENEFICIAL 2 / BLOCKED 0.
합계 KEEP 14 / EXEMPT 73 / BENEFICIAL 3 / BLOCKED 2 = 92축.

## 신규 공식 plan 및 검증

- 복성 q23-S: number-line-figure-v1. 세 후보와 판별식 적용 후 탈락 두 점/통과 한 점.
- 팔마 q15-S: polynomial-spike-v1. 서로 다른 단위의 응용 그래프, x=6에서 넓이72. 닫힌 그래프 표시 구간의 양끝은 퇴화 한계값으로 캡션에 명시.
- 팔마 q18-S: composite-panels-v1. 동일 이차함수의 실제 k=1,3 제한 구간과 최댓점·최솟점.
- sourceQuote 1/1 (다른 두 capability는 해당 출처 조건으로 정확한 해설 인용), 정확한 인용 3/3, mappedTo 14/14 실재, JSON roundtrip 3/3, 신규 plan 수학값 직접 검산.
- 46문항 수학 검토: V8 수치 대조 31건(그 중 복성 q16은 저장된 전제에 한정), 기호/서답 15건 수동 독립 계산. 45문항 저장 답 및 조건 일치; q16 원본 PNG와 저장 전제 불일치 가능성으로 별도 BLOCKED 처리. 별도 검수자 세션 NOT_RUN.
- 공식 shallow/full lint, 비렌더 테스트, 독립 SVG 관측기, 정규 git diff --check 및 렌더/PNG/학생 화면/A4/연결은 현행 완전 Git checkout이 없는 실행환경에서 NOT_RUN. 정적 계약 검토와 실물 렌더는 구별한다. 신규 3개 해설 plan만 후속 Codex 렌더 후보. 기존 복성 q16 plan은 보존하고 내용 정합성 처리 전 실행 대상에서 제외. 기존 JS·SVG·PNG·엔진·다른 WIP 무변경.
