# 2021 연향중 중2 2학기 중간 유사 — 독립 P/S 감사 (PLAN_ONLY)

- 기준 JS: `archive/exams/similar/middle/m2/2mid/21_연향중_2학기_중간_중2_유사.js`; 실제 21문항, 2015 교육과정 중2. 정확한 `_유사` stem의 공식 production plan 작업 전 0개. `_수학` 원본 plan과 레거시 `_plans`는 별개다.
- `KEEP`=기존 문제 SVG 유지, `EXEMPT`=시각 정보가 불필요하거나 현재 P 그림으로 충분, `PLAN`=새로운 해설 그림. P 이미지 17개에 대한 XML/`role=img`/title·desc/ARIA 정적 검사 17/17 적합. 렌더·픽셀·화면 패리티는 `NOT_RUN`.

| qid | P축 독립 판정·근거 | S축 독립 판정·수학 검산 |
| --- | --- | --- |
| 01 | KEEP — 직각이등변삼각형 | EXEMPT — 두 밑각 (180−90)/2=45° |
| 02 | EXEMPT — 항상 닮음인 도형 판단 | EXEMPT — 정삼각형과 원만 항상 닮음, ①·④ |
| 03 | KEEP — 여섯 직각삼각형 비교도 | EXEMPT — ㄴ·ㅁ RHS, ㄱ·ㄷ RHA (10의 빗변과 35°); ㄹ도 6-8-10으로 ㄴ·ㅁ과 합동이지만 선택지 ②의 두 쌍 진술은 참 |
| 04 | EXEMPT — 외심의 정의 | EXEMPT — 외심은 세 꼭짓점까지 같은 거리, ⑤의 변까지 거리는 내심 |
| 05 | KEEP — 대각선 AC·평행한 AD/BC | EXEMPT — SAS의 공통변 AC, 엇각 DAC=BCA, 합동 BAC=DCA |
| 06 | KEEP — 평행사변형의 대각선 교점 | EXEMPT — OA=OB → AC=BD → 직사각형, BDC+DBC=90° |
| 07 | KEEP — 닮은 평행사변형 둘 | EXEMPT — 3:4 닮음비에서 AB=9, EH=8 |
| 08 | KEEP — 두 닮은 삼각형 | EXEMPT — 6:9=5:DF → DF=15/2 |
| 09 | KEEP — 두 각이 같은 삼각형 내부 | EXEMPT — AA 닮음, AD:AC=AE:AB=5:10, AC=8 |
| 10 | KEEP — 9-12-15 직각삼각형과 내접원 | PLAN `q10-solution` — r=54/18=3, 접점 D,E와 내심 I가 만드는 정사각형 DBEI 넓이 9 |
| 11 | KEEP — 내심·두 꼭짓각 | EXEMPT — A=68°, AIC=122°, BIC=124°, 합 246° |
| 12 | KEEP — 외심과 분할각 | EXEMPT — AOB=180−2×39=102°, OAC=90−39−24=27°, 차 75° |
| 13 | EXEMPT — 평행사변형의 직사각형 판정 | EXEMPT — 대각선과 한 변 AB=AC 조건만으로 직사각형 강제 불가 |
| 14 | KEEP — 평행사변형 대각선 이등분 | EXEMPT — 2x+1=3x−4 → x=5, AO+OC=22 |
| 15 | EXEMPT — 성질의 참·거짓 | EXEMPT — 직각 하나의 평행사변형은 직사각형(②) |
| 16 | KEEP — 정사각형과 교차선 AF/DE | EXEMPT — SAS 합동과 GFC=90°+EDC → EDC=25° |
| 17 | KEEP — DE∥BC인 삼각형 | EXEMPT — 6:4=x:3 → x=9/2 |
| 18 | KEEP — 닮은 원기둥 두 개 | EXEMPT — 높이비 2:3, 밑면넓이비 4:9 → 36π |
| 19 | KEEP — 이등변삼각형의 내·외심 | EXEMPT — B=68°, OBA=46°, OBC=22°, IBC=34°, IBO=12° |
| 20 | KEEP — 두 정사각형 안의 중점과 교점 | PLAN `q20-solution` — AD=2AB, 양쪽 정사각형의 대각선 교점 P,Q; MPNQ 네 변·네 직각의 동시 관계 |
| 21 | KEEP — 대각선 AC와 수직이등분선 PQ | PLAN `q21-solution` — AO=5, AD=8, CD=6; APO∼ACD, OP:6=5:8 → OP=15/4 |

## 경계·보존

- q03의 ㄹ도 6-8-10임을 내용 메모로 남긴다. 이것만으로 ②가 오답이거나 다른 선택지가 정답이 되는 것은 아니므로 `BLOCKED_CONTENT`로 과장하지 않았다.
- 새 공식 plan 3개는 q10/q20/q21 **해설 축**에만 적용하며 기존 17개 P SVG와 모든 원본 텍스트·선택지·정답은 변경하지 않는다.
- 타 사이클의 Draft #3964(연향중 **2학기 기말** 유사)는 동일 학교라 해도 다른 시험지이므로 중복 대상이 아니다. 기존 내용 OPEN, #956 파일 목록 조회 예외는 운영 감사서에서 별도 유지한다.
