# 25 매산여고 2mid 고2 수학Ⅱ 유사 — SVG production plan 재감사 (2026-11-30)

## 범위·출처·중복 확인

- 원격 `main` `408882bfc344c6f1c7044879d74bb4d507b2c0b0`의 `archive/exams/similar/high/h2/2mid/25_매산여고_2학기_중간_고2_수학II_유사.js`: **23문항**, 교육과정 2015, 과목 `수학II`, 문제/해설 합계 **46축**.
- 열린 PR 제목/본문 152건 및 변경 파일을 조회한 151건의 경로 3,762개에서 이 시험지·공식 폴더 직접 충돌 0. PR #956은 GitHub의 대형 diff 422로 파일 경로 미확인(`EVIDENCE_DEBT`); CI workflow 제목·본문만 근거로 기록한다.
- 최신 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,typebank-figure-plan-execution,common,git-evidence,outcome-method-review}.md`, `production/AUTHOR_GUIDE.md`의 그래프·다중곡선·정확식·입력 필드 계약을 읽고 현행 JS/기출 PNG·SVG/유사 SVG/레거시와 대조했다. Windows 로컬 큐 미사용.
- 기존 `VISUAL_AUDIT.md`, 공식 `q02-problem.plan.json`·`q15-solution.plan.json`, `_유사_plans/` 레거시, 기존 모든 JS·SVG·PNG를 **그대로 보존**했다. 기존 2개 공식 plan은 도형 사양·수치·표시·조건·접근성 불변으로 `sourceQuote`만 보강했다.

## 전 문항 독립 P/S 필요성 판정

`R=REQUIRED`, `B=BENEFICIAL`, `E=EXEMPT`. 문제는 원문에 없는 해법·정답을 보이지 않고, 해설은 답을 이끄는 식/그래프 관계가 실제로 중요할 때만 제작한다. 표의 수학 판정은 유사 JS를 직접 읽고 기존 감사의 P/S 각각을 재확인한 결과다.

| Q | 문제 P | 해설 S | 판정 근거·제작 연결 |
|---|---|---|---|
| 01 | E | E | 인수분해 뒤 x→−2 직접대입 |
| 02 | R | E | 두 열린 끝의 일방 극한을 개형에서 읽음 → `q02-problem.plan.json` |
| 03 | E | E | x=1 경계의 좌우 연속 조건 하나 |
| 04 | E | E | f(1−), f(1) 차이는 g(1)=0의 대수 조건 |
| 05 | E | E | 이차함수 도함수 대입 |
| 06 | E | E | 1/2·f′(5)로 즉시 계산 |
| 07 | E | E | 구간별 변화량 합산으로 평균변화율 계산 |
| 08 | E | E | 점 g(1)·접선 기울기와 곱의 미분법만 사용 |
| 09 | E | E | x=1에서 연속/미분계수 연립; 원 기출 q9 SVG는 다른 조각식 |
| 10 | E | E | |x³−8|의 x=2 좌우 부호 분리 |
| 11 | E | E | 극한 명제 4개의 계산·반례로 참거짓 구별 |
| 12 | E | E | f(2)=0, f′(2)=3, f(3)=8 대입 |
| 13 | R | E | y=√3x/(x−1), 두 수평선과 AH·BH 위치를 한 축으로 확인 → **신규** `q13-problem.plan.json` |
| 14 | E | E | √(9x²+6x+1)=3x+1 (충분히 큰 양의 x) |
| 15 | E | B | y=(4x+1)/(x+2)=4−7/(x+2)의 치역에서 y=4가 빠지는 관계 → `q15-solution.plan.json` |
| 16 | E | E | 직선과 V형 두 조각의 교점 수는 기울기 3,5 경계 비교 |
| 17 | E | E | x=1 유리식 발산을 소거할 (x−1)² 인수 조건 |
| 18 | E | E | f(2)=f′(2)=0, 삼차식의 중근과 h′(2)=9로 결정 |
| 19 | E | E | f′의 대칭축 x=2, f(−1)=f′(−1)=0의 계수 연립 |
| 20 | E | E | 0<k<1, 1≤k<2를 나눠 평균변화율 조건 산술 검증 |
| 21 | E | E | 3차 최고계수와 x=2 근·도함수값으로 다항함수 완성 |
| 22 | E | E | 4차 계수와 f(1), f′(1), f′(−1) 연립 |
| 23 | E | E | 연속 역함수 단조성, 세 대응점과 계수 연립 (기출 q23 SVG와 서로 다른 유사판 값) |

- **집계:** 문제축 `R2/B0/E21`, 해설축 `R0/B1/E22`, 전체 `R2+B1+E43=46`. 문제/해설 각각 23/23을 확인했으며 필요/유익 3축 모두 실행형 plan을 둔다.
- 원 기출 PNG `q2.png`·`q13.png`를 실제 확인했고, 기출 q2·9·13·15·16·20·23 SVG와 직접 연결된 유사판 `q02-problem.svg`의 도형 관계·라벨·수치 충돌을 조사했다. 특히 기출 q2 좌극한은 −1이지만 유사 q02는 2이며, 기출 q13의 함수·기준 높이는 √2x/(x−1)·y=2이고 유사는 √3x/(x−1)·y=3이다. 실제 유사판 조건으로 계산·작도한다.
- 독립 계산: q02 좌극한 2, 우극한 −1; q13은 x(s)=s/(s−√3), `AH/BH → (3−√3)²/√3 = 4√3−6`, 따라서 a+b=−2 (문제 plan에는 없음); q15는 y=4가 치역에서 제외되어 해설상 a=12. q13 신규 plan의 대표 t=4에서 A=(4/(4−√3),4), B=(3/(3−√3),3), H=(4/(4−√3),3)가 **원 곡선·두 수평선·수선의 발**을 정확히 만족함을 SymPy 독립 검산했다.

## Q13 미지원 재평가 (기존 감사 보존)

- 기존 `VISUAL_AUDIT.md`의 q13 `ENGINE_CAPABILITY_PENDING:RATIONAL_IRRATIONAL_COEFFICIENT_RESTRICTED_DOMAIN_AND_HORIZONTAL_LEVELS`는 예전 `rational-spike-v1`로 단독 곡선과 정의역 제한·수평선 둘을 넣으려다 거절된 기록이다.
- 현재 실제 `AUTHOR_GUIDE.md` §3-40은 `multi-curve-figure-v1`의 **정확식 `EXPRESSION`** 곡선과 `LINE` 여러 개를 지원한다. 신규 q13 plan은 `sqrt(3)*x/(x-1)`을 정확한 문법으로 기록하고, 본래 정의역 x>1의 유한 표현 범위 `4/3≤x≤5`와 t=4인 하나의 *명시적 예시*로 y=4·y=3, A·B·H·AH·BH를 놓는다. 분자 계수를 유리수로 근사하거나 임의 수작업 SVG를 만들지 않았다.
- `graphPlan.viewport`와 구간이 유효한지 실제 공식 shallow/full lint로 모두 확인했다. 단, **Chrome 관문을 통과한 렌더는 아직 없으므로 렌더 수준의 지원·실물 정상 표시로 단정하지 않는다**. q13 학생 JS의 `image` 참조도 아직 없고, 이 사이클에서 원본 JS를 바꾸지 않았다.

## plan 검증·제약·미실행 기록

| 항목 | 확인 결과 |
|---|---|
| 공식 산출물 | 기존 plan 2개에 `sourceQuote`만 추가, 신규 실행형 q13 문제 plan 1개, 감사서 1개 |
| 원문 발췌 | `sourceQuote` 3/3, 12~40자이며 해당 qid 현행 JS 본문/해설의 실제 연속 부분 문자열 |
| 출처 매핑 | `sourceConditions[].mappedTo` 필드 경로 10/10 실제 존재 |
| 시각 새 정보 | `newVisualInformation` 3/3, q02·q13 문제 그림의 정답/극한값 선공개 없음 |
| 사양 불변성 | 기존 2개 plan에서 `sourceQuote`만 빼면 원격 원본 JSON과 2/2 동일 |
| 정적 패리티 | q02의 열린 끝·좌우 접근, q13의 √3 함수·정확한 교점/수선, q15의 유리함수·y=4를 검산하여 `STATIC_FIELD_PARITY 3/3 PASS` |
| 공식 plan-lint | shallow **3/3 OK**, 잠금 글꼴/의존성으로 full **3/3 OK**; 실패·건너뜀 없음 |
| 공식 렌더 시도 | 신규 q13에 `production/render-plan.mjs --item ... --plan ... --out ...` **실제 실행**: `FAILED / stage=measure / code=ARCHIVE_PREFLIGHT_FAIL`; 세부 오류 `Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`. `/usr/bin/chromium --version`도 실제 바이너리 부재로 127. |
| 다른 렌더/픽셀 비교 | q02·q15는 이번 사이클 `RENDER_NOT_RUN`; 3개 전체의 최종 새 SVG·PNG·화소의 `DRAWN_FEATURE_PARITY` 및 학생 PC/390px/A4는 `NOT_RUN`, PASS 아님 |

- full lint는 사전 설치된 공식 글꼴(`NotoSansKR.ttf`, SHA256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`)과 격리 npm 의존성을 읽기만 했다. 엔진·검사 기준·타 라인 자산은 변경하지 않았다.
- 직접 유사 q02 SVG의 전체 흰 `rect`는 `ENGINE_CAPABILITY_PENDING:TRANSPARENT_CANVAS_OPTION`으로 기존 기록 그대로 OPEN. 엔진 확장/PNG 수정은 이번 두 production 계획 폴더 범위를 벗어나므로 하지 않는다.
- 이 사이클은 plan 완성·정적 검증이지 `ARCHIVE_BOUND`나 학생 게시 완료가 아니다. 기출/유사판 PNG·SVG, JS, 레거시와 다른 라인의 작업은 유지했다.
