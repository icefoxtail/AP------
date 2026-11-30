# 2023 부영여고 1학기 중간 고2 수학Ⅰ 유사 — P/S 전수 시각 감사

- 기준 source: `archive/exams/similar/high/h2/1mid/23_부영여고_1학기_중간_고2_수학I_유사.js`, 원격 `main` 시작 SHA `60d8edc959c273a7e8fe8f247cec835db9f3082a`.
- 분모: **21문항 × 문제(P)/해설(S) = 42축**. 각 축은 독립 판단한다. 판정은 `REQUIRED`(관계가 필수), `BENEFICIAL`(학습상 유익), `EXEMPT`(식·언어로 완결)이다.
- 원본 연결 SVG **11개**: 문제 q03 1개, 해설 q02·03·05·06·11·15·16·18·19·21 10개. 모두 기존 자산 보존. 공식 production plan **12개**: 레거시 엔진 JSON 12개의 그리기 필드를 변경하지 않고 공식 위치에 보존하며, 지원 capability 10개에는 정확한 원문 발췌 `sourceQuote`를 추가하였다.
- 수직선 `number-line-figure-v1`의 q02-S, q21-S는 `sourceQuote` 최상위 필드를 추가하면 `NUMBER_LINE_FIGURE_PLAN_INVALID`로 거절된다. 해당 필드는 넣지 않고 원문 정확 발췌를 아래 별도 증거로 보존한다. 이는 sourceQuote 지원 이슈이지 수직선 자체의 lint 실패가 아니다.
- 선정 대조: 지정 2025 제일고 2mid·강남여고 2final은 이미 공식 `VISUAL_AUDIT.md`와 실행형 plan이 있어 중복 제외. 열린 PR **157건**, 변경 경로 확인 **156건·3,789건(고유 3,634)**. PR #956은 GitHub 422 `diff not_available`로 실제 파일 목록 확인 불가(`EVIDENCE_DEBT`), 제목/본문상 CI workflow 범위이나 충돌 0으로 단정하지 않는다. PR #3454는 이 시험지 **레거시** `_plans/q13-solution.plan.json`만 변경하므로 이번 공식 production 경로와 직접 겹치지 않는다. 작업 중 원격 `main`은 `e70770780305d9f6843a78d55eb53b2373769c1a`로 이동했으며, 그 시점에도 두 공식 폴더는 존재하지 않고 직접 경로 중복 0이다.

| 번호 | P 독립 판정·근거 | S 독립 판정·검산과 실제 plan |
| --- | --- | --- |
| 01 | EXEMPT — 세제곱근 합의 계수만 묻는다 | EXEMPT — `2+3+1=6`으로 식에서 완결 |
| 02 | EXEMPT — 로그 정의역과 부등식이 명시됨 | BENEFICIAL — `2<x<6`, 정수 `3,4,5`를 수직선으로 보여 주는 `q02-solution.plan.json` |
| 03 | REQUIRED — 감소 곡선과 닫힌 `x=2,4` 끝점 `q03-problem.plan.json` | REQUIRED — 끝점 값 `9,6`, 차 `3`을 별도 표시 `q03-solution.plan.json` |
| 04 | EXEMPT — 지수비 등식의 변형 | EXEMPT — `3^{2x}=2`로부터 `9^x−9^{-x}=3/2` |
| 05 | EXEMPT — 호 길이와 넓이가 수치로 주어짐 | BENEFICIAL — `r=9`, `θ=2π/3`, 부채꼴·호·치수의 별도 소유 필드 `q05-solution.plan.json` |
| 06 | EXEMPT — `θ`의 제3사분면과 `tanθ`가 텍스트로 충분 | BENEFICIAL — `(-12,-5)` 예시, `5–12–13` 삼각형과 `sinθ=−5/13` `q06-solution.plan.json` |
| 07 | EXEMPT — n제곱근 참·거짓 선택 | EXEMPT — 짝수·홀수와 실수 존재 조건의 논리 분류 |
| 08 | EXEMPT — 로그 법칙 참·거짓 선택 | EXEMPT — 곱·몫·거듭제곱 식만으로 판단 |
| 09 | EXEMPT — 연 증가 8%와 로그값이 수치로 제공됨 | EXEMPT — `n≥log2/log1.08≈9.01`, 최소 10년 계산 |
| 10 | EXEMPT — 네 거듭제곱의 크기 비교 | EXEMPT — 지수 `−2/3`이 최대, `M^{-3}=9` |
| 11 | EXEMPT — 역함수 두 식 자체가 정의역·치역 조건 | REQUIRED — `f(x)<3`, `g(x)>10`과 정수 `3…10` 비교 `q11-solution.plan.json` |
| 12 | EXEMPT — 삼각함수 항등식에서 계수 판정 | EXEMPT — `a=1,b=2`를 대입으로 검산 |
| 13 | EXEMPT — 주기·최대점 조건만 주어짐 | BENEFICIAL — 진폭 `4`, 주기 `2π/3`, 위상 `3π/4`, 최솟값 `9`의 과정 `q13-solution.plan.json` (현재 JS SVG 미연결) |
| 14 | EXEMPT — 상호로그 조건을 역수관계로 처리 | EXEMPT — `ab=1`, `13+12a+3/a≥25`, 등호 `a=1/2` |
| 15 | EXEMPT — 두 로그 진수조건은 발문에서 읽힘 | BENEFICIAL — `2<x<10`, `16−(x−6)²`의 정점/영점 `q15-solution.plan.json` |
| 16 | EXEMPT — 삼각함수 치환만으로 범위 결정 | BENEFICIAL — `t=cos x∈[-1,1]`, 꼭짓점 `(-1/2,13/4)`과 `(1,1)` `q16-solution.plan.json` |
| 17 | EXEMPT — 이차방정식 두 근과 거듭제곱 | EXEMPT — 근과 계수 관계로 지수합 `−1/6` |
| 18 | EXEMPT — 구간·함수·부등호가 텍스트로 정확 | REQUIRED — `θ=x−π/6`, `sinθ∈[-1,−1/2]`, `x∈[-2π/3,0]` `q18-solution.plan.json` |
| 19 | EXEMPT — 원문 함수와 방정식이 완결, 문제 그림에 정답 개수 노출 주의 | REQUIRED — `|sin πx|`와 `x/5`의 원점 1개+양수 교차 9개 `q19-solution.plan.json` |
| 20 | EXEMPT — 동치 지수·로그 조건 | EXEMPT — `1/z=1/y−1/(2x)`, `a=5/√3`, `a²=25/3` |
| 21 | EXEMPT — 정수 n의 부등식·합은 텍스트로 주어짐 | BENEFICIAL — 연속 정수 `4,5,6,7`, `a=1,b=8` `q21-solution.plan.json` |

## 원본·수학·정적 패리티

- 실제 JS 문항 21개와 정답·해설 21개를 독립 확인. 위 행의 직접 계산·부호·경계·정수 개수와 해설이 일치한다. P축은 문제에 없는 최종값을 새로 쓰지 않는다. SVG 링크와 레거시 plan은 각 qid별로 대조하되 레거시 및 기존 에셋은 수정하지 않았다.
- 원본 SVG 11/11 XML 구조 정상(각 `<title>`·`<desc>` 확인). q02-S와 q21-S는 내부에 래스터 `<image>`가 있는 합성 SVG라 XML 구조 검사만으로 픽셀/점 개수를 검증할 수 없다. **원본 그림↔공식 plan 정적 요소 대응은 나머지 9개에 한정**하며 두 합성 SVG는 `EMBEDDED_RASTER_EVIDENCE_DEBT`로 남긴다.
- 기존 plan의 `graphPlan`·`mathPlan`·`numberLine`·`display*`·`planeMarks`·`sourceConditions`·`newVisualInformation`을 바꾸지 않았다. 새 plan 12개 모두 실제 그리기 필드 소유 관계를 정적 대조했다. 단, **정적 대응은 렌더된 SVG를 관찰했다는 뜻이 아니다.** 세부 판정은 `DRAWN_FEATURE_PARITY_AUDIT.md`.
- `sourceQuote` 예외 원문 발췌: q02-S `부등식 $\log_2(2x - 4) < 3$을 만족시키는 자연`; q21-S `[서술형 3] 두 자연수 $a, b$에 대하여 부등식 $b <`. 둘 다 JS 문자열의 정확한 부분문자열로 대조했다.
- `standardCourse`·`courseKey`는 원 JS에서 빈 문자열, `curriculumKey=2015` 및 `standardUnitKey`는 존재. 이번 PLAN/공식 폴더 한정 변경에서 메타 또는 JS를 임의 수정하지 않는다.

## 검사 상태

- 공식 `plan-lint.cjs --shallow`: **12/12 PASS**. 공식 `plan-lint.cjs` full: **12/12 PASS** (정식 잠금 폰트·패키지 복원 후 실행). 두 수직선의 `sourceQuote` 추가 시 실패한 실험을 최종 PASS로 덮어 쓰지 않고 지원 예외로 기록했다.
- 기존 원본 SVG 확인: **11/11 파일 존재·XML 정상**, `STATIC_FIELD_PARITY` 12/12; SVG 내 도형의 픽셀 위치·텍스트 실견은 미검증. 문제 SVG와 해설 SVG 중 실제로 연결된 자산을 목록에서 구분했다.
- 공식 렌더: 순천고 q21-S로 명령을 **실제로 시도**했으나 `/opt/google/chrome/chrome` 없음 및 `/usr/bin/chromium` wrapper의 실제 실행 파일 부재로 `ARCHIVE_PREFLIGHT_FAIL` (다른 시험지 plan을 성공 렌더했다는 뜻 아님). 부영여고 자체 plan의 공식 렌더 **NOT_RUN**. 신규 PNG·PC·390px·A4 **NOT_RUN**.
