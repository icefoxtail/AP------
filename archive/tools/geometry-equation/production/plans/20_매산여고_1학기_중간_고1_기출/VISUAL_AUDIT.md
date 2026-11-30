# 매산여고 2020 고1 1학기 중간 — P/S 독립 시각 감사 (PLAN_ONLY)

- 현행 JS: `archive/exams/original/high/h1/1mid/20_매산여고_1학기_중간_고1_기출.js` (Git blob `effb402c9197e67cb9337f0dbc0839eb55ca4d0c`). **22문항 / P 22·S 22 = 44축**, QID 1–22 연속, 문항마다 `standardCourse: 수학(상)`.
- 최신 main `d65ca5578ffee4793da40502aae24b36d3acdd54`, 기존 공식 `production/plans/<기출 stem>` 0건. `*_유사` 경로의 기존 plan 및 #1405 4-slot 메타는 범위 밖 별도 산출물이므로 공식 기출 plan으로 세지 않는다.
- 집계: P 기존 원본 PNG 3(q01·14·22) / EXEMPT19; S 기존 SVG 5(q11·14·15·17·22) / 신규 계획 1(q19) / EXEMPT16. **44축**. 원본 PNG는 PNG 파일 형식·크기 확인만, 학생이 보는 실제 픽셀·원본 PDF 육안 대조는 **NOT_RUN**. 연결 해설 SVG 5개는 XML 파싱과 `<title>`·`<desc>` 존재 확인, 렌더·픽셀 시각 검수는 **NOT_RUN**.

| QID | 문제 P — 독립 판정·이유 | 해설 S — 독립 판정·이유 | 수학 검산 핵심 | 현행 연결 그림 |
|---|---|---|---|---|
| 01 | BENEFICIAL_EXISTING — 조립제법 원본 표 PNG가 조건 | EXEMPT — 표의 단계가 풀이에 완결 | 몫 2x²-x+1, 나머지 0, 잘못된 c 진술 ③ | P: q1.png |
| 02 | EXEMPT — 나머지정리 대입 | EXEMPT — 사칙연산 중복 그림 불필요 | 5f(3)-2g(3)=6 | — |
| 03 | EXEMPT — 다항식의 나눗셈 항등식 | EXEMPT — 계수 나눗셈으로 완결 | A=x²+x-2 | — |
| 04 | EXEMPT — 항등식의 계수 비교 | EXEMPT — y²·y·상수 계수 연립 | a=-1,b=4,c=1 → 합 4 | — |
| 05 | EXEMPT — 복소수 유리화 | EXEMPT — 수식 계산으로 완결 | a+bi=5+5√3i, a²+b²=100 | — |
| 06 | EXEMPT — 이등변 여부를 문항에 미리 표시하지 않음 | EXEMPT — (a-b)×양수=0만으로 이등변 결론이 명확 | a=b → 이등변삼각형 | — |
| 07 | EXEMPT — 복소수 실수부·허수부 연립 | EXEMPT — 근호와 i 계산 | x=-2,y=8 → -4-2i | — |
| 08 | EXEMPT — 두 근의 비의 계수 관계 | EXEMPT — 근과 계수 연립 | (5k-8)(k-10)=0, 정수 k=10 | — |
| 09 | EXEMPT — 켤레복소수 진술 선택 | EXEMPT — 대수적 반례 판정 | ㄱ·ㄴ·ㄹ 참, ㄷ 거짓 | — |
| 10 | EXEMPT — 모든 k에 중근인 판별식 | EXEMPT — 항등식 계수 조건으로 완결 | a=-3/2,b=1,c=-9/4 → -9 | — |
| 11 | EXEMPT — k 경계를 문제 그림으로 미리 주지 않음 | BENEFICIAL_EXISTING — 포물선·직선 위치 해설 SVG 보존 | 최소 차 23/4-k>0 → k최대 5 | S: q11-solution-v3.svg |
| 12 | EXEMPT — 자연수 완전제곱 배수 | EXEMPT — 소인수 지수 판별 | a최소 12,b=6, 합 18 | — |
| 13 | EXEMPT — 근과 계수·유리식 | EXEMPT — 분모 변환 및 분수 계산 | α+β=1, αβ=-3 → -5 | — |
| 14 | BENEFICIAL_EXISTING — 직각삼각형과 내접 직사각형 원본 PNG | BENEFICIAL_EXISTING — 닮음·넓이 최대 해설 SVG 보존 | y=8-(2/5)x, x=10,y=4, 둘레 28 | P: q14.png; S: q14-solution-v3.svg |
| 15 | EXEMPT — 미정 a에서 그래프의 교점 선공개 불필요 | BENEFICIAL_EXISTING — 판별식 경계 해설 SVG 보존 | D=37-8a≥0, 자연수 a=1~4 네 개 | S: q15-solution-v2.svg |
| 16 | EXEMPT — 교점 조건은 두 근으로 이미 제공 | EXEMPT — 계수 비교로 m,n 확정 | m=-1,n=1 → 2m+3n=1 | — |
| 17 | EXEMPT — 최댓값 위치를 문제에서 선공개하지 않음 | BENEFICIAL_EXISTING — 제한구간 꼭짓점·끝점 해설 SVG 보존 | a=6, y(-1)=11, y(3)=3 | S: q17-solution-v3.svg |
| 18 | EXEMPT — 나머지정리 | EXEMPT — x=3 직접 대입으로 완결 | R(3)=P(3)=5 | — |
| 19 | EXEMPT — 직육면체를 글로 충분히 특정하며 숫자 길이는 미정 | BENEFICIAL_NEW_PLAN — 서로 직각인 세 변과 공간대각선 위치를 해설로 시각화 | a+b+c=9, ab+bc+ca=25 → d²=31 | 신규 S: q19-solution.plan.json |
| 20 | EXEMPT — 복소수의 실수 조건 | EXEMPT — z z̄=1 소거로 완결 | z z̄=1 → 식의 값 2 | — |
| 21 | EXEMPT — 인수분해 계수 비교 | EXEMPT — 정수 제곱 조건으로 경우 계산 | n=6,16,30,48,70,96 → 6개 | — |
| 22 | BENEFICIAL_EXISTING — 구부린 철판·단면 원본 PNG | BENEFICIAL_EXISTING — 폭·높이·단면 넓이 SVG 보존 | S=x(12-2x)=-2(x-3)²+18 | P: q22.png; S: q22-solution-v3.svg |

## 신규 해설 production plan 및 경계

- `q19-solution.plan.json`: `solid-figure-v1` 직육면체 `PRISM`, 서로 직각인 모서리 a·b·c, 밑면 대각선 및 공간대각선 d를 `segments`·`dims`로 따로 매핑. 투영의 수치 비례는 가능한 예 a=4, b=(5+√5)/2, c=(5−√5)/2를 근사한 것으로, 원문이 세 길이를 유일하게 정했다는 주장은 아니다. 그림에서 확인할 항등식은 d²=a²+b²+c²이다. 독립 검산은 `a+b+c=9`, `ab+bc+ca=25`, 따라서 d²=(a+b+c)²−2(ab+bc+ca)=31이다.
- 공식 shallow/full lint는 두 신규 plan 합계 각각 **OK 2 / FAIL 0 / SKIP 0**. q19는 `sourceQuote`·`mappedTo`·실제 `segments/dims`를 확인했다. 실제 SVG 렌더·PNG·독립 픽셀 패리티·학생 화면은 **NOT_RUN**.
- 기존 파일·4-slot 메타·레거시 `_plans`·엔진·자산·Windows 큐 비수정. #956 GitHub changed-file 예외와 2022 효천고 q14-S 매핑 부채 **OPEN** 유지.
