# 2021 이수중 중2 2학기 중간 유사 — 독립 P/S SVG 감사 (PLAN_ONLY)

- 기준: `archive/exams/similar/middle/m2/2mid/21_이수중_2학기_중간_중2_유사.js`; 현행 26문항, 각 `standardCourse=중2`·`curriculum=2015`. 정확한 `_유사` stem의 공식 production plan 작업 전 0개. 시험지 옆 `_plans`는 레거시 P 그림 plan으로 구별했다.
- 기존 P SVG 18개는 실제 저장소 경로 존재, XML·루트 이미지 역할·title/desc·ARIA 참조를 **18/18 PASS**. 발문 조건과 SVG의 정적 설명을 대조했으며 발견된 직접 모순은 없다. 렌더/화소·실측 패리티는 수행하지 않았다.
- `KEEP`=기존 P 이미지 유지, `EXEMPT`=문제·기존 그림에서 관계 명료, `PLAN`=필요한 해설 관계의 새 공식 plan.

| qid | P축 독립 감사 | S축 독립 감사·검산 |
| --- | --- | --- |
| 01 | EXEMPT — 그래프와 일차방정식의 식 비교 | EXEMPT — 4x−3y+6=0 → y=(4/3)x+2 |
| 02 | EXEMPT — 수평선의 정의 | EXEMPT — (−4,5)를 지나는 x축 평행선 y=5 |
| 03 | EXEMPT — 연립방정식의 교점 대입 | EXEMPT — (b,2), b+2=5→b=3; 3a−2=4→a=2; 합 5 |
| 04 | EXEMPT — 두 일차함수의 교점·절편이 전부 계산 가능 | EXEMPT — A(−1,3), B(−2,0), C(2,0), 넓이 4×3/2=6 |
| 05 | EXEMPT — 이등변삼각형 설명의 참거짓 | EXEMPT — 이등변삼각형이 모두 정삼각형인 것은 아님(⑤) |
| 06 | KEEP — AB=AC·BD 이등분선·BC=5·C=72° | EXEMPT — A=36°, ABD=36°, BDC=72°, BD=BC=5, AD=BD=5 |
| 07 | KEEP — AB=AC·밑변 중점 M·BAM 28° | EXEMPT — AM⊥BC, B=90−28=62° |
| 08 | KEEP — 18-24 직각삼각형·E와 DE 수직 | **PLAN `q08-solution`** — BC=30, CE=24 → BE=6; DE=8, BDE 직각 → BD=√(6²+8²)=10. 유리수 좌표에서 E=(72/5,96/5), D=(8,24) 검산 |
| 09 | KEEP — 두 직각삼각형의 합동조건 보기 | EXEMPT — ③ AAA는 닮음만 보장, 합동 불충분 |
| 10 | KEEP — 외심 O·변 중점 D,E,F·수직이등분선 | EXEMPT — 외심의 세 꼭짓점 거리 동일, 변까지 거리는 일반적으로 같지 않음(⑤) |
| 11 | KEEP — OA=OB=OC·분할각 24°·29° | EXEMPT — BAO+OBC+OAC=90° → OAC=37° |
| 12 | KEEP — AB=AC·외심 O·내심 I·A=48° | EXEMPT — B=66°, IBC=33°, BOC=96°, OBC=42° → OBI=9° |
| 13 | KEEP — I를 지나는 BC 평행선 DE·BD7 CE5 | EXEMPT — 평행선과 두 각이등분선에서 DI=BD=7, IE=CE=5 → DE=12 |
| 14 | KEEP — BIC 116°인 내심 I | EXEMPT — BIC=90°+A/2 → BAI=A/2=26° |
| 15 | KEEP — 평행사변형 A=115°·ADB28° | EXEMPT — C=115°, ABD=180−115−28=37° → 152° |
| 16 | KEEP — 평행사변형의 대각선 AC10 BD14·AB7 | EXEMPT — AO5, BO7, AB7 → 둘레 19 |
| 17 | KEEP — AB10 AD14·각 A,D 이등분선 | **PLAN `q17-solution`** — BF=AB=10, CE=CD=10, BC=14 → E,F의 겹침 길이 EF=6. 유리수 좌표 A(0,0), B(6,8), C(20,8), D(14,0), E(10,8), F(16,8) 검산 |
| 18 | KEEP — 평행사변형 내 두 이등분선·면적90 | EXEMPT — AE=AB=11, CF=CD=11 → ED=BF=15−11=4, 넓이 90×4/15=24 |
| 19 | KEEP — 직사각형 대각선·BDC58° | EXEMPT — OD=AC/2=7, ODA=90−58=32°, OA=OD → OAD=32°, 합 39 |
| 20 | KEEP — 마름모·대각선 BD·A에서 CD로 내린 수선 | EXEMPT — B=2×27=54°, D=54°, HAD=90−54=36° |
| 21 | KEEP — 정사각형 AC·ABE14° | EXEMPT — ABE=ADE=14° (SAS), 외각 CED=45+14=59° |
| 22 | EXEMPT — 대각선 성질의 옳고 그름 | EXEMPT — 마름모의 대각선은 수직이등분, 길이가 항상 같지는 않음(②) |
| 23 | EXEMPT — 두 점을 지나는 일차함수의 식 | EXEMPT — 기울기 (4+2)/(3−1)=3, 절편 −5 → y=3x−5 |
| 24 | EXEMPT — 고도·기온 비례 변화의 언어 문제 | EXEMPT — 100 m당 −0.6°C → y=15−0.006x; 2000 m는 3°C |
| 25 | KEEP — PQR의 두 밑각·P의 이등분선 PM | EXEMPT — QPM=RPM, PMQ=PMR, PM 공통 → ASA, PQ=PR |
| 26 | KEEP — 9-12-15 직각삼각형·내접원 I | **PLAN `q26-solution`** — 삼각형 면적 9×12/2=54, 반둘레 18 → r=3, IBC 넓이 12×3/2=18. 내심 I=(3,3), 직각변 BC까지 거리 3 |

## 경계·보존

- P SVG 18/18은 기존 이미지를 그대로 유지한다. 새 plan은 q08-S·q17-S·q26-S 세 개로, 기존 문제 이미지가 주지 않는 해설의 분할·높이·중간값을 더한다. 문제축 신규 plan·정답 선공개 0.
- 유리수 좌표 모델은 조건에 맞는 기하 관계를 독립적으로 확인하는 수단이지 원시 이미지의 화소/구도를 복제한다는 보증이 아니다. 새 SVG·학생 화면·모바일·출력 확인은 `NOT_RUN`.
- 2019 이수중 2중간 q23의 선행 OPEN은 학교 이름이 같더라도 다른 연도 시험지이므로 그대로 보존한다. #956 조회 예외, Draft #3964 및 다른 시험지 내용 OPEN도 보존.
