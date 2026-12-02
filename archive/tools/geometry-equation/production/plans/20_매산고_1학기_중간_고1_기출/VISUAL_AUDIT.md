# 매산고 2020 고1 1학기 중간 — P/S 독립 시각 감사 (PLAN_ONLY)

- 현행 JS: `archive/exams/original/high/h1/1mid/20_매산고_1학기_중간_고1_기출.js` (Git blob `94d6a2b33f15bce29426e511c2620d3bacbcb603`). **20문항 / P 20·S 20 = 40축**, QID 1–20 연속, 각 문항 `standardCourse: 수학(상)`.
- 최신 착수 main: `d65ca5578ffee4793da40502aae24b36d3acdd54`. 기존 공식 `production/plans/<기출 stem>` 파일은 0건, 비슷한 이름의 `*_유사` plan과 #1405 4-slot 메타는 별도이며 중복·완료 근거가 아니다.
- 문제 P는 발문 단계 정답/풀이 선공개 여부, 해설 S는 수학적 핵심 관계의 공간적 이해를 각각 별도로 판단했다. 연결 문제 PNG 1개(q08)와 해설 SVG 5개(q06·13·16·18·20)는 파일 실재 및 형식을 확인하고 보존했다. 원본 PDF 픽셀·기존 PNG 육안 판독·렌더·학생 화면은 **NOT_RUN**이다.
- 집계: P 기존1 / EXEMPT19; S 기존5 / 신규 plan1(q11) / EXEMPT14. **40축**. 기존 연결 SVG는 XML 파싱 및 `<title>`·`<desc>` 존재를 확인했으나 렌더된 시각 패리티 PASS의 근거로 삼지 않는다.

| QID | 문제 P — 독립 판정·이유 | 해설 S — 독립 판정·이유 | 수학 검산 핵심 | 현행 연결 그림 |
|---|---|---|---|---|
| 01 | EXEMPT — 다항식 계수의 선형 결합 | EXEMPT — 동류항 합산이 충분 | x계수 3+4+1=8 | — |
| 02 | EXEMPT — 일차식 나머지정리 | EXEMPT — f(1) 대입만 필요 | f(1)=5 | — |
| 03 | EXEMPT — 두 근이 미지인 관계를 그림에 미리 놓지 않음 | EXEMPT — 근의 합·곱으로 완결 | b=-6, a=5, a+b=-1 | — |
| 04 | EXEMPT — 인수분해 선택지 대조 | EXEMPT — 항별 전개 비교 | ③의 x²계수 1≠2 | — |
| 05 | EXEMPT — 나눗셈 항등식 | EXEMPT — 제수의 2배 변환 | 몫 Q/2, 나머지 R | — |
| 06 | EXEMPT — 모든 k에 접하는 곡선의 결과를 문제에 선공개하지 않음 | BENEFICIAL_EXISTING — 기존 접선 해설 SVG 유지 | Δ=4ak+a²+4b-4≡0 → a=0,b=1 | S: q6-solution-v3.svg |
| 07 | EXEMPT — 두 이차방정식 근·계수 | EXEMPT — 합·곱 연립이 핵심 | a=-3,b=6, ab=-18 | — |
| 08 | BENEFICIAL_EXISTING — 조립제법 표 원본 PNG 유지 | EXEMPT — 계산 절차가 표와 풀이에 제시됨 | k=1/3, Q=x²+x+2, R=7 → 5 | P: q8.png |
| 09 | EXEMPT — 켤레복소수 크기 | EXEMPT — 노름 계산으로 완결 | (z z̄)²=25, z z̄=5 | — |
| 10 | EXEMPT — 삼차근의 대칭식 | EXEMPT — 세제곱 항등식 사용 | αβγ=-305 → 구하는 값 915 | — |
| 11 | EXEMPT — 어떤 변이 빗변인지는 풀이로 결정하므로 문제에서 암시하지 않음 | BENEFICIAL_NEW_PLAN — 직각·같은 변·빗변의 소속을 신규 해설 도형으로 보임 | a=b=4, c=4√2, ab/c=2√2 | 신규 S: q11-solution.plan.json |
| 12 | EXEMPT — 복소수 참·거짓 보기 | EXEMPT — 실수부·허수부 판정 | a=-1/2, ㄱ·ㄷ 참 | — |
| 13 | EXEMPT — k 조건을 그림에서 선공개하지 않음 | BENEFICIAL_EXISTING — 두 그래프 접촉·두 교점 해설 SVG 유지 | D₁=4(k-7)(k+1), D₂=4(k-2), k=7 | S: q13-solution-v3.svg |
| 14 | EXEMPT — 자연수의 피타고라스형 등식 | EXEMPT — 대입 반례·조건 판정 | a²=c²+4b², ㄱ만 참 | — |
| 15 | EXEMPT — 복소근에 대한 이차식 | EXEMPT — α²=α-1로 식 소거 | p=q=-3, p²+q²=18 | — |
| 16 | EXEMPT — 미지 매개변수의 답을 그래프로 미리 노출하지 않음 | BENEFICIAL_EXISTING — 경계·부호 해설 SVG 유지 | Δ=(a-1)(a-9)<0, 최댓값 8 | S: q16-solution-v3.svg |
| 17 | EXEMPT — 홀함수·짝함수 계수 비교 | EXEMPT — f,g 형태가 대수식으로 완결 | B+E=-5 → f(2)+2g(5)=114 | — |
| 18 | EXEMPT — 미지 두 공통접선의 모양을 문제에 보이지 않음 | BENEFICIAL_EXISTING — 삼각형 영역 해설 SVG 보존 | 접선 y=0,y=x, x=8에서 넓이 32 | S: q18-solution-v3.svg |
| 19 | EXEMPT — 네차식 인수분해 | EXEMPT — 가능한 a의 세 경우 표본계산 | Q(3a)=8,-20,-175 → 합 -167 | — |
| 20 | EXEMPT — 매개변수·정수해를 문제에 노출하지 않음 | BENEFICIAL_EXISTING — 연립부등식 해집합 SVG 유지 | α=4, β=-2, k=-2,p=1; n=-3…1의 합 -5 | S: q20-solution-v3.svg |

## 신규 해설 production plan 및 경계

- `q11-solution.plan.json`: `construction-spike-v1 / PLANE_FIGURE_v1`. C의 직각, BC=CA 같은 길이 눈금과 a·b·c 실제 선분 소속을 각각 그려지는 필드에 매핑했다. 좌표 A(4,0), B(0,4), C(0,0)에서 BC=CA=4, AB=4√2, 넓이 8이므로 수학적 대표 좌표와 해설이 일치한다.
- 두 신규 해설 플랜 모두 공식 shallow/full lint **OK 2 / FAIL 0 / SKIP 0**(잠금 NotoSansKR SHA 확인 후 full). 해당 q11 plan은 실제 SVG 렌더·PNG·독립 픽셀 패리티 **NOT_RUN**으로 제작 완료가 아닌 계획 승인 상태이다.
- 기존 JS·PNG·SVG·자산·메타·엔진·레거시 plan·Windows 큐 비수정. #956 변경 파일 조회 예외와 2022 효천고 q14-S 매핑 부채 **OPEN** 유지.
