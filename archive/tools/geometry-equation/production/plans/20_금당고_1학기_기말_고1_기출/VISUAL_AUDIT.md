# 2020 금당고 고1 1학기 기말 — P/S 독립 SVG production 감사 (PLAN_ONLY)

- 정본: `archive/exams/original/high/h1/1final/20_금당고_1학기_기말_고1_기출.js`, 총 **22문항 / 44축**, `standardCourse=수학(상)`.
- 현행 P 이미지: q11·q14 **PNG 2**. 현행 S 이미지: **SVG 18**(q01–06, q09–10, q12–15, q17–22). 참조 20/20 존재. 이미 있는 SVG·PNG는 보존한다.
- 이 표의 `REQUIRED·기존`, `BENEFICIAL·기존`은 **이미 연결된 이미지**가 해당 축을 채운다는 뜻이며 신규 렌더 PASS가 아니다. `EXEMPT`는 다른 축과 별도로 판단한 그림 불필요 사유다.

| qid | 문제(P) 판정·독립 사유 | 해설(S) 판정·독립 사유 | 원문/정답 독립 검산 핵심 |
|---|---|---|---|
| 01 | EXEMPT — A=−3과 거리 7은 수식만으로 양쪽 두 경우가 분명함 | BENEFICIAL·기존 `q1-solution-v2.svg` — 왼쪽·오른쪽 두 점의 비교 | a=4,−10 → 합 −6(②) |
| 02 | EXEMPT — 외분비와 두 좌표가 모두 주어져 풀이 방향 선택 가능 | BENEFICIAL·기존 `q2-solution-v4.svg`; 새 `q2-solution-v5.plan.json`은 기존 v4 도형 사양 불변의 근거 필드 교정판 | Q=(15/2,11/2), AB:BQ=2:1(⑤) |
| 03 | EXEMPT — 지나는 점·기울기에서 직선이 결정됨 | BENEFICIAL·기존 `q3-solution-v4.svg`; 새 `q3-solution-v5.plan.json`은 기울기 삼각형 그대로 출처 수정 | y=−2x−3(②), 오른쪽 1·아래 2 |
| 04 | EXEMPT — 직선식 두 개만으로 수직 조건 해석 가능 | BENEFICIAL·기존 `q4-solution-v3.svg` — 기울기 곱 −1 시각 보조 | a=1/3, 분자+분모=4(③) |
| 05 | EXEMPT — 원 식·직선 식에서 거리를 계산할 수 있음 | BENEFICIAL·기존 `q5-solution-v3.svg` — 중심-직선 거리와 두 교점 상황 | −5&lt;k&lt;5, 경계 합 0(③) |
| 06 | EXEMPT — '모든 실수'는 완전제곱으로 결정됨 | BENEFICIAL·기존 `q6-solution.svg` — 꼭짓점의 최솟값과 엄격부등식 경계 | a&lt;−9/4(①), 등호 제외 |
| 07 | EXEMPT — 허근의 다항식 성질을 묻고 평면도형 지시가 없음 | EXEMPT — ω²−ω+1=0을 이용한 ㄱ·ㄴ·ㄷ 검증은 대수 전개가 가장 직접적 | 세 진술 모두 참(⑤) |
| 08 | EXEMPT — 완전제곱식 인수분해 | EXEMPT — (x−1)⁴=0의 유일한 근으로 산술 종결 | α+1/α=2(②) |
| 09 | EXEMPT — 두 직선 방정식이 온전히 주어짐 | BENEFICIAL·기존 `q9-solution.svg` — 두 각이등분선 중 음의 기울기 선택 | x+7y−9=0(⑤); 현행 SVG는 `<desc>` 없음(아래 예외) |
| 10 | EXEMPT — 두 직선 교점의 양의 좌표 조건이 주어짐 | BENEFICIAL·기존 `q10-solution-v3.svg` — 1사분면과 매개변수 경계 비교 | −1/5&lt;k&lt;2, 합 9/5(②), k=−3/4 제외 |
| 11 | REQUIRED·기존 `q11.png` — 발문이 **두 포물선 그래프 자체**를 참조 | EXEMPT — 문제 그래프를 그대로 재사용하고 근·교점으로 다섯 학생의 발언을 판단; 해설 그림 중복 불필요 | f 근 2·7, g 근 2·9, 교점 (8,6), 틀린 발언 ⑤ |
| 12 | EXEMPT — 원·A·B가 모두 좌표로 명시됨 | BENEFICIAL·기존 `q12-solution-v3.svg` — 직선 AB와 원에서 높이의 최대·최소 | 중심 (1,−2), 거리 2√2, 넓이 2+6=8(⑤) |
| 13 | EXEMPT — 축 접선·현 길이·중심 직선 조건으로 유일 | BENEFICIAL·기존 `q13-solution-v3.svg` — 현의 반과 반지름 직각삼각형 | r=13/5, k=12/5, 13−5=8(④) |
| 14 | REQUIRED·기존 `q14.png` — 교차 선분과 평행선의 **점 순서**가 발문의 '그림과 같이'에 필수 | BENEFICIAL·기존 `q14-solution-v3.svg` — 닮음비와 두 삼각형의 대응변 | t=1/2, 둘레 12+24=36(④) |
| 15 | EXEMPT — 두 연립방정식의 등식 결합 자체가 풀이 | BENEFICIAL·기존 `q15-solution.svg` — 가능한 (a,b) 분기 비교 | (a,b)=(0,−1),(1,0), 최댓값 1(④) |
| 16 | EXEMPT — 허근 거듭제곱의 주기는 대수적으로 명시됨 | EXEMPT — 3항 묶음 673개와 남는 두 항을 식으로 적으면 충분 | −ω(①) |
| 17 | EXEMPT — 절댓값 부등식의 세 구간을 문장과 식으로 정의 | BENEFICIAL·기존 `q17-solution-v2.svg` — 열린 경계 −7/5,1을 수직선에 연결 | −7/5&lt;x&lt;1; a,b 양수·c 음수 → ㄴ만(②) |
| 18 | EXEMPT — 움직이는 네 중심의 좌표 조건이 식으로 결정됨 | BENEFICIAL·기존 `q18-solution-v3.svg` — 네 사분면 중심·서로 다른 반지름 비교 | r² 합 13+4+1=18(⑤) |
| 19 | EXEMPT — 정사각형의 성질·직선·중점 조건이 모두 주어짐 | BENEFICIAL·기존 `q19-solution-v3.svg` — 회전한 변과 x축 이등분을 비교 | m=1/2, 8m=4(①) |
| 20 | EXEMPT — 중심·반지름·두 꼭짓점 좌표로 완결됨 | BENEFICIAL·기존 `q20-solution-v3.svg` — P에서 직선까지 거리의 1/3인 무게중심 거리 | d(C,AB)=3, min d(G,AB)=1/3 → 4(①) |
| 21 | EXEMPT — 좌표와 각이등분선·면적비 조건이 모두 명시됨 | BENEFICIAL·기존 `q21-solution-v3.svg` — 내심과 AB 위 Q의 분할 위치 | P=(2,2), Q=(32/5,6/5), 합 38/5 |
| 22 | EXEMPT — 접선·지름·이등변 관계가 문장에 명시됨 | BENEFICIAL·기존 `q22-solution-v3.svg` — 접점의 직각과 AP=PQ=2r | r²=8/5, a+b=4/5, ab=−12/25 |

## 기존 그림 대조·정적 증거와 잔여 사항

- q11 `q11.png`: 위로 열린 f(근 2·7), 아래로 열린 g(근 2·9), 교점 (8,6) 및 x축 수치를 실제 원본 PNG로 대조. q14 `q14.png`: E–C–B와 D–C–A 교차·평행 l,m·점 이름을 원본 PNG에서 확인. PNG 2/2 직접 열람; 모바일 축소 시 가는 회색 선의 명료성은 `NOT_RUN/EVIDENCE_DEBT`.
- 연결 SVG **18/18 XML 파싱·role=img·title**, `desc`는 **17/18**. **q09 기존 SVG에 `<desc>` 없음**: 기존 자산 무변경 조건에 따라 이 감사에서 고치지 않으며, 신규 SVG가 접근성 계약을 통과했다는 주장을 하지 않는다. 자산 폴더의 과거 버전 포함 SVG **48/48 XML 파싱**, PNG 파일 **2/2** 존재·규격 확인.
- 기존 공식 plan `q2-solution-v4.plan.json`, `q3-solution-v4.plan.json` **바이트 보존**; shallow/full lint 둘 다 OK. 다만 v4의 `sourceQuote` **0/2**, 실제 그림 경로를 가리키지 않는 `mappedTo`, q02에 섞인 무관한 q14 문장은 근거 추적 품질 실패다. v5 두 개는 기존 도형·선·라벨·캡션 등 drawing spec **동일성 2/2**, 원문 발췌 **35자×2**, sourceConditions **5/5 원문 일치**, mappedTo **15/15 실제 필드**, 정적 DRAWN_FEATURE_PARITY **2/2** 확인. 신규 렌더 결과는 없다.
- 문제 22축: REQUIRED·기존 2, EXEMPT 20. 해설 22축: BENEFICIAL·기존 18, EXEMPT 4. 미충족 REQUIRED 0; 신규 시각 축 0(새 plan 2는 **기존 그림의 provenance 교정본**). 독립 정답 재검산 22/22에서 정답/해설 충돌 없음.
- `number-line-figure-v1` 정본의 최상위 허용 키에는 `sourceQuote`가 **없음**. 그 capability로 새 plan을 쓸 경우 원문 발췌는 별도 감사서에서만 대조하고 JSON에 강제로 넣지 않는다. **이번 v5 두 개는 `construction-spike-v1`**로 sourceQuote를 허용한다.
- 실제 신규 SVG·PNG 렌더, 픽셀 패리티, PC·390px 학생 화면, A4 PDF/잘림, JS 재연결 및 게시: **NOT_RUN (PLAN_ONLY)**. 기존 JS·이미지·엔진·메타·타 라인 변경 없음.
