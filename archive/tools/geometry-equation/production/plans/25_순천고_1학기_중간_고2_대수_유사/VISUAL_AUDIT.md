# 2025 순천고 1학기 중간 고2 대수 유사 — P/S 전수 감사

- 원본: `archive/exams/similar/high/h2/1mid/25_순천고_1학기_중간_고2_대수_유사.js` (`window.questionBank` 24문항).
- 범위: **24문항 × P(문제)/S(해설) = 48축**; REQUIRED 2(P 2), BENEFICIAL 8(S 8), EXEMPT 38(P 22/S 16).
- 새 공식 production plan: **8개**, 모두 해설 축(`q05, q06, q07, q08, q09, q18, q21, q24`); 기존 SVG를 대체하지 않음.
- 기존 엔진 SVG 대조: `archive/assets/images/25_순천고_1학기_중간_고2_대수_유사/q13-problem.svg`의 동심 부채꼴·호 길이 3π/π·색칠 환대와 `q24-problem.svg`의 f/g 곡선·직선·A/B/C를 실제 PNG로 열어 발문과 비교. 두 파일의 연결을 유지하며 원본 자산 무수정.
- 수학: 24/24 문항의 정의역·식 변형·경우 나눔·선택지/기술형 결론을 독립 검산. 원본 오류·표현 문제는 아래 별도 기록하고 JS를 고치지 않음.

| 문항 | P 독립 판정·근거 | S 독립 판정·근거 | 독립 검산 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 거듭제곱 명제의 참거짓만 판별 | EXEMPT — 근호와 음수 지수 규칙으로 충분 | ②, 5^(2/3)=∛25 |
| 02 | EXEMPT — 두 로그의 합 | EXEMPT — 곱셈 법칙만 적용 | log₆(216)=3 |
| 03 | EXEMPT — 상용로그 숫자표가 텍스트 표로 완비 | EXEMPT — 행/열 조회와 지표 덧셈 | log 23=1.3617 |
| 04 | EXEMPT — 각도·사분면을 모두 수치로 정의 | EXEMPT — 2π 동경 주기 환산 | ③만 제4사분면 |
| 05 | EXEMPT — 점·점근선 좌표가 명시됨 | BENEFICIAL — 지수곡선과 (0,6), y=−3 · `q05-solution.plan.json` | a=−2,b=−3,ab=6 |
| 06 | EXEMPT — 밑/진수의 대수 부등식 | BENEFICIAL — 열린 구간 및 x=−1 제외 · `q06-solution.plan.json` | 정수 0..6, 합 21 |
| 07 | EXEMPT — 로그부등식 수식 | BENEFICIAL — 열린 양 끝을 수직선으로 표시 · `q07-solution.plan.json` | 5/2<x<3 |
| 08 | EXEMPT — 직선·정의역으로 동경 결정 | BENEFICIAL — 제2사분면 직각삼각형, θ와 좌표 · `q08-solution.plan.json` | cos θ=−1/2 |
| 09 | EXEMPT — 로그 그래프의 선택지 텍스트 완결 | BENEFICIAL — 로그·역지수·y=x 대칭 비교 · `q09-solution.plan.json` | ③, x>2, 점근선 x=2 |
| 10 | EXEMPT — 근호 연산식 | EXEMPT — 밑 2의 지수 합으로 완결 | a=2^(1/4), b=8 |
| 11 | EXEMPT — 제곱근·세제곱근 명제 | EXEMPT — 정의와 실근 개수 비교 | ① |
| 12 | EXEMPT — |log|의 유한 구간 최댓값 | EXEMPT — t∈[−3,2]의 절댓값 | 최대 4+최소 1=5 |
| 13 | REQUIRED — 호 AB/CD·색칠 환대·중심 O가 기존 엔진 SVG로 실제 표현됨, 유지 | EXEMPT — 호 길이와 환대 넓이 두 공식 | R+r=12, θ=π/3 |
| 14 | EXEMPT — 삼각비 최댓값 대수식 | EXEMPT — sin 2θ≤1 | 최대 1 |
| 15 | EXEMPT — 지수함수와 이차식 수식 | EXEMPT — g(x)=(x−2)²−2와 0<a<1 | a=1/3,m=1/9, 합 4/9 |
| 16 | EXEMPT — 지수법칙의 밑 집합 | EXEMPT — A=ℝ\\{0}, B=(0,∞) | 거짓 명제 ② |
| 17 | EXEMPT — 시간 경과 식·근사 로그 조건 모두 텍스트 | EXEMPT — 지수 부등식 계산으로 충분; **근삿값/실제 역치 불일치** | 문제의 log2=0.3 적용: 2020; 정확한 (5/4)^10<10: 2021 |
| 18 | EXEMPT — 두 부등식과 교집합 수식 | BENEFICIAL — A, B의 정수 구간과 교집합 · `q18-solution.plan.json` | A={1..5}, B={3,4}, 합 7 |
| 19 | EXEMPT — 지수치환·이차 부등식 수치 | EXEMPT — t≥2, 판별식과 최소값 | 허용 k=3,4, 합 7 |
| 20 | EXEMPT — 겉보기/절대 등급 공식 제공 | EXEMPT — 두 별 차의 로그비 | M_B−M_A=3 |
| 21 | EXEMPT — 동경의 대칭 조건을 글로 정의 | BENEFICIAL — 225°와 315°의 y축 대칭 동경 · `q21-solution.plan.json` | θ=5π/4, tan(5π/3)=−√3 |
| 22 | EXEMPT — 자연수 집합의 수식 조건 | EXEMPT — a_k=a₁^k로 귀납 | 2+…+10=54 |
| 23 | EXEMPT — 지수 등식·자연수 조건 | EXEMPT — (m−8)(n−1)=8의 약수 | (m,n) 네 개 |
| 24 | REQUIRED — 원본의 지수·로그 그래프/교선/교점은 기존 엔진 SVG로 표현됨, 유지 | BENEFICIAL — a=2 후 정확한 좌표와 대칭축·중점 추가 · `q24-solution.plan.json` | M=(4,3), A=(3,4), B=(5,2), a=2 |

## 발문·해설 정합과 구현 경계

1. **q17 CONTENT_ISSUE / 원본 유지**: `log 2=0.3` 근사치를 문제에서 지시하고 해설은 `log(5/4)=0.1`로 계산하여 2020년이라 하지만 실제 `(5/4)^10=9.313225746…<10`; 2020년 1000억 미만, 2021년 최초 초과. 근사값을 사용하는 학교식 풀이와 현실의 ‘처음으로 이상’ 판정이 엇갈린다. 수정 권한이 없는 JS는 그대로 둠.
2. **q09 SOLUTION_WORDING_ISSUE / 원본 유지**: 정답 ③은 맞다. 다만 해설 ①·②·④·⑤는 실제 거짓 선택지를 문장 그대로 검토하는 대신 *올바른 정정 명제*를 작성하고 그 끝에 ‘(거짓)’을 표기한다. 예: 실제 ① ‘(2,0)을 지난다’는 거짓이고 해설 ‘(3,0)을 지난다’는 참. 학생에게 혼동 소지가 있다.
3. q24-S의 실제 그려지는 추가 정보는 좌표·곡선·대칭축·중점이다. 선분비 2:3은 원본 수식/풀이로 검산하되 도형에 수치 비율 마크를 추가했다고 주장하지 않는다.

## 공식 필드·검사

- `sourceQuote`: 해당 capability가 허용하는 5개 계획은 JS의 연속 원문 문자열로 입력. `number-line-figure-v1` 계획 `q06/q07/q18`은 스키마가 최상위 `sourceQuote`를 허용하지 않으므로 생략, 아래의 원문 근거·조건은 감사에 기록.
  - q06 원문: `\\log_{x+2}(-x^2 + 2x + 35)`
  - q07 원문: `\\log_{\\frac{1}{2}}(-x + 3) > 1`
  - q18 원문: `x^{x^2 + 4} \\le x^{7x - 6}`
- `sourceConditions[].mappedTo`: 조건마다 실제 JSON 필드를 가리키며, 원문 조건·정확한 점/축/구간과 그림 값이 서로 맞는지 별도 정적 확인.
- `DRAWN_FEATURE_PARITY`: 8개 계획 모두 **FULL(정적 의미/좌표/조건 대응)**. 실제 엔진 출력물의 글자 겹침·A4 크기·시인성은 별도 렌더 전에는 판정하지 않는다.
- 금지 경계: 공식 두 폴더 밖 코드/시험/기존 이미지 수정 없음; 수작업 SVG·Windows 큐 없음.

## 최종 실행 결과 (2026-11-30)

- 공식 `ops/claude-batch/plan-lint.cjs --shallow` **8/8 PASS**, 동일 CLI full lint **8/8 PASS** (전체 두 시험지 합계 각각 **10/10 PASS**). JSON 파싱 및 mappedTo/quote 대조 **8/8 PASS**.
- 공식 `production/render-plan.mjs`의 `renderPlan`으로 이 계획 **8/8 실제 실행 시도**. 결과는 전부 `FAILED` / `measure` / `ARCHIVE_PREFLIGHT_FAIL`: Playwright의 Chrome `/opt/google/chrome/chrome` 부재. 해당 브라우저 실행 파일이 제공되지 않아 실물이 생성되지 않았으므로 **RENDER_NOT_RUN 8/8**; 390px·A4·겹침·스크린샷 비교 **NOT_RUN**. 정적 FULL과 시각 품질 PASS는 동의어가 아니다.
- `ENGINE_CAPABILITY_PENDING` 없음(대수 계획에 한함). 다만 위 q17 내용 오류 및 q09 해설 문구는 별도 원본 개선 과제로 남음.
