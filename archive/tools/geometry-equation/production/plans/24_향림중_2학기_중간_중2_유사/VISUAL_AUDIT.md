# 2024 향림중 중2 2학기 중간 유사 — P/S 전수 SVG PLAN_ONLY 감사 (2026-12-01)

- 원본: `archive/exams/similar/middle/m2/2mid/24_향림중_2학기_중간_중2_유사.js` (Git blob `aa1f3ff7ee75d578193f6f271f2272bdc03bf338`), 기준 원격 `main b68abe3ad25401e42ce6111a4f404c76950dac43`.
- 현행 원격 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/outcome-method-review.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` (Git blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`) 확인.
- q01–q24 **24문항·48 P/S축**, 정답·해설 존재, `standardCourse=중2`, `curriculum=2015`, 원문 JS `questionBank` JSON 파싱 성공. 아래 각 행은 P와 S를 독립 분류하고 전 문항 답·풀이를 식/기하 논증으로 대조한 결과이다.
- 판정 **KEEP 14 / EXEMPT 19 / PLAN_REVIEW 15**, BLOCKED_CONTENT 확정 0. 기존 P SVG 14개, 해설 SVG 참조 0. `PLAN_REVIEW`는 작업 명세이지 실행 가능한 plan이나 공식 검증 PASS가 아니다.
- 기존 P SVG 14/14개 원격 참조 경로·파일 목록 일치, 루트 SVG·role=img·aria-labelledby·title·desc·ID·닫힘 문자열 정적 검사 통과. 기하 점/각/변 길이의 전체 `DRAWN_FEATURE_PARITY` 및 XML 독립 파싱은 **NOT_RUN**.
- 정확한 `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/`는 기준 main에 없음(404). JS 인접 `_plans`는 레거시로 분리하며 공식 plan으로 세지 않는다. 신규 공식 JSON **0**.

## q01–q24: 발문 P축 및 해설 S축 독립 감사

| qid | 발문 P축 / 근거 | 해설 S축 / 독립 수학 검산 |
| --- | --- | --- |
| q01 | EXEMPT — 절편은 x=0/y=0 대입 계산 | EXEMPT — x절편3, y절편12(③) |
| q02 | KEEP — 기존 q02-problem.svg 보존; 표식의 전체 정합성은 미검증 | EXEMPT — (4+5)/(3−0)=3(①) |
| q03 | EXEMPT — a,b 부호에 따른 지나지 않는 사분면; 정답 그래프 선공개 금지 | PLAN_REVIEW — 제4사분면 미통과 ⇒ a>0,b>0; y=bx−a는 제2사분면 미통과(②) |
| q04 | EXEMPT — 기울기 동등 대수식 | EXEMPT — 5/a=10 ⇒ a=1/2, 절편 달라 평행(④) |
| q05 | EXEMPT — 두 점에서 기울기·절편 대입 | EXEMPT — 기울기 (6+6)/(2+1)=4, y절편−2 ⇒ y=4x−2(⑤) |
| q06 | PLAN_REVIEW — y=x·y=3x·x=5로 둘러싸인 삼각형, P에는 면적 수치/정답 미표시 | PLAN_REVIEW — 교점(0,0),(5,5),(5,15), 밑변10·높이5 ⇒ 넓이25(①) |
| q07 | EXEMPT — 세 점 공선 기울기 비교 | EXEMPT — 두 기울기 (4+2a)/3=(3a−4)/2 ⇒ a=4(③) |
| q08 | EXEMPT — y축 평행에서 x좌표 동등 | EXEMPT — 두 x좌표 5=a+2 ⇒ a=3, y좌표는 달라 직선 유일(②) |
| q09 | EXEMPT — x축 교점에서 y=0 대입 | EXEMPT — 교점 y=0에서 x=−3 ⇒ a=4x=−12(④) |
| q10 | EXEMPT — 보기 5개 연립방정식의 대수 판정 | PLAN_REVIEW — ⑤ 두 직선 기울기 같고 절편 다름(해 없음), ②·④는 중복 일치(⑤) |
| q11 | KEEP — 기존 q11-problem.svg 보존; 표식의 전체 정합성은 미검증 | EXEMPT — 이등변꼭짓점 수선은 밑변 이등분 ⇒ BD=14/2=7(②) |
| q12 | KEEP — 기존 q12-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — B=C=48°, BCD의 두 밑각24°, 외각 BFE=48°(④) |
| q13 | KEEP — 기존 q13-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — ③은 세 각만 같아 닮음이지 합동 불보장, 나머지 RHS/SAS/ASA/RHA(③) |
| q14 | KEEP — 기존 q14-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — AOB=144°, AOC=112°, BOC=360−144−112=104°(①) |
| q15 | KEEP — 기존 q15-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — 외접원 반지름6, 빗변12, 직각이등변 두 직각변 제곱72 ⇒ 넓이36(⑤) |
| q16 | KEEP — 기존 q16-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — BIC=90°+A/2 ⇒ A=72°(②) |
| q17 | KEEP — 기존 q17-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — r=132/33=4, B 접선 길이 BE=(11+25−30)/2=3 ⇒ △IBE=6(①) |
| q18 | KEEP — 기존 q18-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — DE는 D각 이등분, CE∥AD ⇒ △CDE 이등변, CE=CD=11, BE=11−7=4(④) |
| q19 | KEEP — 기존 q19-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — AF⊥CD∥AB ⇒ BAF=90°, EAF=90−27=63°(③) |
| q20 | KEEP — 기존 q20-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — ①~④ 평행사변형 충분, ⑤ 등변사다리꼴 반례 가능(⑤) |
| q21 | EXEMPT — 두 절편이 같은 값이라는 텍스트 조건 | EXEMPT — 점(1,5)에서 a=3, x절편2 위해 3·2+b=0 ⇒ b=−6 |
| q22 | KEEP — 기존 q22-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — PC=20−2x, DQ=4x, y=[(20−2x)+4x]·10/2=100+10x; y=140에서 x=4∈[0,5] |
| q23 | KEEP — 기존 q23-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — A=120° ⇒ B=C=30°, BDC=180−20−(30+50)=80°, BEC=180−10−(30+100)=40° |
| q24 | KEEP — 기존 q24-problem.svg 보존; 표식의 전체 정합성은 미검증 | EXEMPT — 대변동등 4x−5=2x+3 ⇒ x=4, BD=2OD ⇒ 5y+2=2(y+4) ⇒ y=2 |

## 신규 그림 후보: 원문 인용과 그려질 관계

아래 `sourceQuote`는 문항 `content`에서 추출한 **원문 그대로의 12–40자 후보**이며, 실제 plan JSON 필드에 기입·lint한 값이 아니다. `mappedTo`는 해당 capability의 실제 필드로 확정해야 하는 **후보**이다. `newVisualInformation`은 그림으로 표현할 사실의 범위로, P축에서는 문제 정답·풀이로 얻은 점/값을 넣지 않는다. 소스 메타와 캡션만으로 실제 도형 표식이 그려졌다고 간주하지 않는다.

| 축 | sourceQuote 후보 | sourceConditions[].mappedTo 후보 | newVisualInformation에 허용할 시각 정보 | 현재 상태 |
| --- | --- | --- | --- | --- |
| q03-S | `$0$이 아닌 두 상수 $a$, $b$에 대하여 일차함수 $y=ax+b$` | `mathPlan` 또는 `graphPlan` (후보) | 제4사분면 미통과 ⇒ a>0,b>0; y=bx−a는 제2사분면 미통과(②) | JSON/린트 미작성 |
| q06-P | `두 일차함수 $y=x$, $y=3x$의 그래프와 직선 $x=5$로 둘` | `mathPlan` 또는 `graphPlan` (후보) | y=x·y=3x·x=5로 둘러싸인 삼각형, P에는 면적 수치/정답 미표시 | JSON/린트 미작성 |
| q06-S | `두 일차함수 $y=x$, $y=3x$의 그래프와 직선 $x=5$로 둘` | `mathPlan` 또는 `graphPlan` (후보) | 교점(0,0),(5,5),(5,15), 밑변10·높이5 ⇒ 넓이25(①) | JSON/린트 미작성 |
| q10-S | `다음 연립방정식 중 해가 없는 것은? [4점]` | `mathPlan` 또는 `graphPlan` (후보) | ⑤ 두 직선 기울기 같고 절편 다름(해 없음), ②·④는 중복 일치(⑤) | JSON/린트 미작성 |
| q12-S | `$\overline{AB}=\overline{AC}$인 이등변삼각형 ` | `mathPlan`/`planeMarks` (후보) | B=C=48°, BCD의 두 밑각24°, 외각 BFE=48°(④) | JSON/린트 미작성 |
| q13-S | `$\angle C=\angle F=90^\circ$인 두 직각삼각형 ` | `mathPlan`/`planeMarks` (후보) | ③은 세 각만 같아 닮음이지 합동 불보장, 나머지 RHS/SAS/ASA/RHA(③) | JSON/린트 미작성 |
| q14-S | `예각삼각형 $ABC$의 외심을 $O$라 하자. ` | `mathPlan`/`planeMarks` (후보) | AOB=144°, AOC=112°, BOC=360−144−112=104°(①) | JSON/린트 미작성 |
| q15-S | `$\angle C=90^\circ$, $\angle A=45^\circ$` | `mathPlan`/`planeMarks` (후보) | 외접원 반지름6, 빗변12, 직각이등변 두 직각변 제곱72 ⇒ 넓이36(⑤) | JSON/린트 미작성 |
| q16-S | `점 $I$가 $\triangle ABC$의 내심이고 ` | `mathPlan`/`planeMarks` (후보) | BIC=90°+A/2 ⇒ A=72°(②) | JSON/린트 미작성 |
| q17-S | `점 $I$가 $\triangle ABC$의 내심이고, 점 $I$에서 ` | `mathPlan`/`planeMarks` (후보) | r=132/33=4, B 접선 길이 BE=(11+25−30)/2=3 ⇒ △IBE=6(①) | JSON/린트 미작성 |
| q18-S | `평행사변형 $ABCD$에서 $\angle D$의 이등분선과 변 $BC$` | `mathPlan`/`planeMarks` (후보) | DE는 D각 이등분, CE∥AD ⇒ △CDE 이등변, CE=CD=11, BE=11−7=4(④) | JSON/린트 미작성 |
| q19-S | `평행사변형 $ABCD$에서 꼭짓점 $A$로부터 두 변 $BC$, $CD$` | `mathPlan`/`planeMarks` (후보) | AF⊥CD∥AB ⇒ BAF=90°, EAF=90−27=63°(③) | JSON/린트 미작성 |
| q20-S | `다음 중 $\square ABCD$가 평행사변형이 되는 조건이 **아` | `mathPlan`/`planeMarks` (후보) | ①~④ 평행사변형 충분, ⑤ 등변사다리꼴 반례 가능(⑤) | JSON/린트 미작성 |
| q22-S | `[서·논술형 2] $\overline{BC}=20\text{ cm}$` | `mathPlan`/`planeMarks` (후보) | PC=20−2x, DQ=4x, y=[(20−2x)+4x]·10/2=100+10x; y=140에서 x=4∈[0,5] | JSON/린트 미작성 |
| q23-S | `[서·논술형 3] $\overline{AB}=\overline{AC}$` | `mathPlan`/`planeMarks` (후보) | A=120° ⇒ B=C=30°, BDC=180−20−(30+50)=80°, BEC=180−10−(30+100)=40° | JSON/린트 미작성 |

## 보존·검증 경계

- P SVG 경로: q02: assets/images/24_향림중_2학기_중간_중2_유사/q02-problem.svg; q11: assets/images/24_향림중_2학기_중간_중2_유사/q11-problem.svg; q12: assets/images/24_향림중_2학기_중간_중2_유사/q12-problem.svg; q13: assets/images/24_향림중_2학기_중간_중2_유사/q13-problem.svg; q14: assets/images/24_향림중_2학기_중간_중2_유사/q14-problem.svg; q15: assets/images/24_향림중_2학기_중간_중2_유사/q15-problem.svg; q16: assets/images/24_향림중_2학기_중간_중2_유사/q16-problem.svg; q17: assets/images/24_향림중_2학기_중간_중2_유사/q17-problem.svg; q18: assets/images/24_향림중_2학기_중간_중2_유사/q18-problem.svg; q19: assets/images/24_향림중_2학기_중간_중2_유사/q19-problem.svg; q20: assets/images/24_향림중_2학기_중간_중2_유사/q20-problem.svg; q22: assets/images/24_향림중_2학기_중간_중2_유사/q22-problem.svg; q23: assets/images/24_향림중_2학기_중간_중2_유사/q23-problem.svg; q24: assets/images/24_향림중_2학기_중간_중2_유사/q24-problem.svg.
- 기존 SVG·PNG·JS·메타/4-slot·레거시 `_plans`는 변경·삭제 0. 풀이 중 새 점·선·패널이 필요한 경우에도 기존 P 그림을 수정하지 않고 S/P 공식 plan만 별도 설계한다.
- 공식 plan-lint `--shallow` / full, 관련 비렌더 테스트, 전체 정적 `DRAWN_FEATURE_PARITY`, 독립 geometry observer, `git diff --check`와 cached diff **ENV_BLOCKED/NOT_RUN** (허용된 로컬 Git 체크아웃 없음; 거절된 복원 재시도·우회 없음).
- 엔진 능력 자체가 실행되지 않아 `ENGINE_CAPABILITY_PENDING` 확정 코드 0, 미지원 여부 **NOT_DETERMINED**. 확정은 실제 AUTHOR_GUIDE 계약 + 공식 오류 코드 + 필요한 기능/점·선 표식에 한정. q22-S의 운동 범위 0≤x≤5와 두 평행변 PC/DQ를 표시해야 하며 P 문제 그림에는 계산된 y=140 또는 시간4를 미리 넣지 않는다.
- 렌더·복구, SVG/PNG 생성, 엔진 수정, JS 이미지 연결, 학생 화면·인쇄·배포 검증 **NOT_RUN** (사용자 명시 금지).
- 감사 기록은 새로운 plan의 parity PASS 또는 렌더 품질 PASS를 뜻하지 않는다. 기존 내용 OPEN·Draft #3964/#4014/#4017/#4020/#4023/#4029/#4032 및 타 작업을 보존한다. 특히 #4032 왕운중 q22의 A–P–Q–C 순서 근거를 다른 점 순서로 바꾸지 않는다.

## 2026-12-01 후속 공식 plan 제작 (원격 Draft 보존)

- 기존 초기 감사 시점의 **신규 공식 plan 0**은 위 표의 기준 상태이며, 후속으로 정확한 q06-P/S **2개**를 실제 `*.plan.json`으로 추가했다. 두 파일은 각각 `q06-problem.plan.json`·`q06-solution.plan.json`이며, 새로운 감사 문서 파일은 만들지 않았다.
- q06-P: `multi-curve-figure-v1`의 실제 `graphPlan.curves`로 `y=x`, `y=3x`을, `graphPlan.overlays.lines`로 `x=5`를, `graphPlan.regions`로 두 곡선 사이 `0≤x≤5`의 삼각형만 표시한다. 원문에 없는 교점 좌표·넓이 25·정답은 P에 쓰지 않았다.
- q06-S: 동일 경계에 교점 `(0,0)`, `(5,5)`, `(5,15)` 및 세로 선분을 추가하고, 밑변 `15−5=10`, 높이 `5`, 넓이 `10×5/2=25`를 실제 원문 해설·정답 ①과 대조했다. 면 채움은 문제의 면적 구분에 필요한 부분만 적용했다.
- 신규 JSON 독립 정적 확인: 원문 연속 `sourceQuote` **10/10**, 12–40자 길이 **10/10**, 실제 `mappedTo` 경로 **12/12**, `newVisualInformation` **2/2**, 수학 교점/삼각형 넓이 일치. 원격 내용 readback **2/2 exact** (P blob `b636d83f2959717c67a0fea2ad776e52013fc263`, S blob `8a58e2fa3ff3a428fe0bc431a30ffad49c6b6cb7`).
- 이번 작업환경의 공식 shallow/full `plan-lint`, 대상 비렌더 Node 테스트, 최종 SVG observer 및 `DRAWN_FEATURE_PARITY`, 로컬 `git diff --check`·cached 검사는 **ENV_BLOCKED/NOT_RUN**. 정적 수학·필드 점검은 현행 공식 검사의 PASS 대체가 아니다. 기존 나머지 **30 PLAN_REVIEW축**과 모든 원본·타 Draft·OPEN·#956·#4032 A–P–Q–C를 보존한다. **Draft 유지 / Ready·merge 금지**.

## 2026-12-01 후속 공식 plan 제작 2차 (Draft 유지)

- 향림중 **q10-S·q14-S·q15-S·q16-S 4개 공식 production plan JSON 신규**. 선행 q06-P/S 포함 향림 6개, 삼산 0개; 처음 PLAN_REVIEW 32축 중 제작 6축, **남은 26축(향림 9·삼산 17)**. 앞선 30축 잔여 문구는 당시 상태이다.
- q10-S: 보기 ⑤의 `y=x/2-3/2`, `y=x/2+5/6`의 기울기가 같고 절편은 다른 평행 관계; 0 축 눈금 오류를 수정했다.
- q14-S: 동일 반지름 및 중심각 144°·112°·104°의 `POLAR_POINT`·각 호·같은 길이 표식. q15-S: 직각이등변삼각형의 외접원 반지름 6·빗변 12·넓이 36. q16-S: 내심각 126°와 꼭짓각 72°, 밑각 이등분 27°를 실제 작도 관계로 구성했다. 좌표·각·면적은 독립 삼각법으로 검산했다.
- 신규 4 JSON의 원문/해설/보기 연속 `sourceQuote` **17/17**(12–40자), 실제 `mappedTo` 경로 **30/30**, `newVisualInformation` **4/4** 정적 일치. 신규 원격 blob readback **4/4 exact**: q10 `62decbca06eb210b0d8bd8865de54336f4ed2b81`, q14 `1516571a462812090b1cd4d66245ed6a19910714`, q15 `93a7a6f7d5a7362c00202efec3c3efaeaa2b25f0`, q16 `14abdd7f5bd43214344c23d0e2b2481273c77f29`.
- 과거 WIP의 엔진(현행 전체 의존성과 동일하다고 검증되지 않음)으로 예비 shallow **q10/q14/q16 3/3 OK**. q15의 `dimensions.style:"CURVE"`는 현행 AUTHOR_GUIDE §3-8에 허용되지만 이전 엔진에서 `DIMENSION_STYLE_INVALID`로 거절되므로 **현행 결함 판정 보류**. q10 예비 full은 `NotoSansKR.ttf` 누락 ENOENT. 현행 공식 shallow/full·비렌더 테스트·`git diff --check`·cached diff·출력 SVG observer 및 최종 DRAWN_FEATURE_PARITY **전부 NOT_RUN**.
- 엔진·JS·SVG/PNG·렌더·화면·인쇄·배포 변경 없음. #956 EVIDENCE_DEBT, #4032 q22 A–P–Q–C, 다른 Draft·OPEN·WIP 보존. **Draft 유지, Ready/merge/main blob NOT_RUN**.

## 2026-12-01 PLAN_ONLY 후속 3차 — 향림 15/15축 작성

- 선행 q06-P/S 및 q10/q14/q15/q16-S 6개를 보존하고, q03/q12/q13/q17/q18/q19/q20/q22/q23-S 공식 plan 9개를 추가했다. 초기 PLAN_REVIEW 15축 중 15/15 작성, 잔여 0.
- 독립 수학 검산: q12 외각 48°, q13 닮음이나 합동이 아닌 반례, q17 접선 BE=3·내접원 반지름4·넓이6, q18 E–B–C 순서·BE=4, q19 27°+63°=90°, q20 등변사다리꼴 반례, q22 4초 시점 면적140, q23 BDC80°·BEC40°. q03은 a=b=1인 대표 예시임을 명시했다.
- 두 시험지 합산 이번 신규 23개 sourceQuote 56/56 및 mappedTo 151/151 실재 경로, 선분/표식 정적 참조 0건 불일치, 원격 JSON readback 23/23 exact. 현행 공식 lint PASS나 SVG DRAWN_FEATURE_PARITY PASS를 뜻하지 않는다.
- ENV_BLOCKED / NOT_RUN: 허용된 Git checkout이 이번 세션에 없고 디스크 여유 약 17GB이며 20GB 환경 조건을 충족하지 못한다. 현행 shallow/full lint, 대상 비렌더 Node 테스트, git diff --check 및 cached 검사, SVG observer·최종 패리티는 실행하지 않았다. 이전 거절·취소된 체크아웃 복원은 재시도하거나 우회하지 않았다.
- PLAN_ONLY 범위와 #956 EVIDENCE_DEBT, #4032 왕운중 q22 A–P–Q–C, 다른 Draft·OPEN·WIP 보존. Ready/merge/main blob 검증은 필수 검사 미충족으로 NOT_RUN.
