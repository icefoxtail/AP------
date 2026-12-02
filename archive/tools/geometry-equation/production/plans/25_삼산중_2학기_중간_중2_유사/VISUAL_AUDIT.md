# 2025 삼산중 중2 2학기 중간 유사 — P/S 전수 SVG PLAN_ONLY 감사 (2026-12-01)

- 원본: `archive/exams/similar/middle/m2/2mid/25_삼산중_2학기_중간_중2_유사.js` (Git blob `85640249220521faa4b98926e058ffc228d20726`), 기준 원격 `main b68abe3ad25401e42ce6111a4f404c76950dac43`.
- 현행 원격 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/outcome-method-review.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` (Git blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`) 확인.
- q01–q24 **24문항·48 P/S축**, 정답·해설 존재, `standardCourse=중2`, `curriculum=2015`, 원문 JS `questionBank` JSON 파싱 성공. 아래 각 행은 P와 S를 독립 분류하고 전 문항 답·풀이를 식/기하 논증으로 대조한 결과이다.
- 판정 **KEEP 11 / EXEMPT 20 / PLAN_REVIEW 17**, BLOCKED_CONTENT 확정 0. 기존 P SVG 11개, 해설 SVG 참조 0. `PLAN_REVIEW`는 작업 명세이지 실행 가능한 plan이나 공식 검증 PASS가 아니다.
- 기존 P SVG 11/11개 원격 참조 경로·파일 목록 일치, 루트 SVG·role=img·aria-labelledby·title·desc·ID·닫힘 문자열 정적 검사 통과. 기하 점/각/변 길이의 전체 `DRAWN_FEATURE_PARITY` 및 XML 독립 파싱은 **NOT_RUN**.
- 정확한 `archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/`는 기준 main에 없음(404). JS 인접 `_plans`는 레거시로 분리하며 공식 plan으로 세지 않는다. 신규 공식 JSON **0**.

## q01–q24: 발문 P축 및 해설 S축 독립 감사

| qid | 발문 P축 / 근거 | 해설 S축 / 독립 수학 검산 |
| --- | --- | --- |
| q01 | KEEP — 기존 q01-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — C=46°, B=64°, IBD=32°, 내심에서 AB까지 5cm(③) |
| q02 | KEEP — 기존 q02-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — OA=OB, OD 공통, D의 두 직각 ⇒ △OAD≡△OBD(RHS,①) |
| q03 | EXEMPT — 6개의 직각삼각형 조건·선택지를 문자로 모두 제시 | EXEMPT — ㄱ·ㄹ은 빗변 6 및 예각 35°/55°로 RHA(⑤) |
| q04 | KEEP — 기존 q04-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — 직각·빗변 AB=AC 및 예각 대응으로 RHA, AD=6·AE=5·DE=11(②) |
| q05 | PLAN_REVIEW — 내심 I와 세 수선발 D/E/F, 각 AID/BIE/CIF의 원문 비 4:5:6만 표시 | PLAN_REVIEW — ∠AID+∠BIE+∠CIF=180°, 5/15몫 60° ⇒ B=60°(④) |
| q06 | KEEP — 기존 q06-problem.svg 보존; 표식의 전체 정합성은 미검증 | EXEMPT — B의 두 접선 BD=BE, I는 ABC 내심·DEF 외심, AI=CI 일반 거짓(①) |
| q07 | KEEP — 기존 q07-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — AD는 BC의 수직이등분선, BP=CP; CP가 C각 이등분하면 P 내심(③) |
| q08 | EXEMPT — 평행사변형 충분조건을 문장으로 비교; 답 노출 금지 | PLAN_REVIEW — ㄷ 엇각 쌍으로 두 쌍 대변 평행, ㄹ 한 쌍 대변 평행·동등 ⇒ ㄷ·ㄹ(⑤) |
| q09 | PLAN_REVIEW — 평행사변형 ABCD, BC 연장 E, ∠CAD 이등분선 AE와 ∠B=72°,∠ACD=44° | PLAN_REVIEW — C=108°, ACB=64°, CAD=64°, DAE=32°, E=32°(②) |
| q10 | KEEP — 기존 q10-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — 마름모 면적 16×15/2=120, △BCD=60, BP:PC=2:3 ⇒ △DBP=24(④) |
| q11 | KEEP — 기존 q11-problem.svg 보존; 표식의 전체 정합성은 미검증 | EXEMPT — 직사각형 대각선 OB=AC, OB는 반지름7 ⇒ AC=7(①) |
| q12 | PLAN_REVIEW — (가)→(나)/(다) 분기와 사각형 범주를 원문대로 구분하는 순서도 필요; 답인 조건 대응은 가림 | EXEMPT — 가=대각선 서로 이등분(ㄴ), 나=대각선 길이 동일(ㄱ), 다=한 쌍 평행(ㄷ), ② |
| q13 | KEEP — 기존 q13-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — AO=BD/2=7, ∠ODP=32°, ∠PDC=45°−32°=13° ⇒ x+y=20(⑤) |
| q14 | KEEP — 기존 q14-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — △AMD≡△CNB(SAS), AMD=CNB=46°, 일직선 BMD=134°(③) |
| q15 | EXEMPT — 동전 개수 제한을 가진 정수방정식; 평면그림 불필요 | EXEMPT — 0≤x,y,z≤5에서 x+2y+10z=14: z=0 한 가지, z=1 세 가지 ⇒ 4(④) |
| q16 | EXEMPT — 두 자리 짝수 카드 경우 세기; 목록으로 충분 | EXEMPT — 짝수 끝자리0:6개, 2·4·6:각5개 ⇒ 21(②) |
| q17 | EXEMPT — 가위바위보 9순서쌍 중 비패 6개 | EXEMPT — 승리3+무승부3=6(①) |
| q18 | EXEMPT — 5명 중 2명 짝짓기 | EXEMPT — 악수 조합 5·4/2=10(④) |
| q19 | EXEMPT — 남 5·여 3 후보 합의/곱의 법칙 | EXEMPT — 단독대표8+남녀대표15=23(③) |
| q20 | EXEMPT — 학교 경유(3×4)와 직행3 구분 | EXEMPT — 학교 경유 3·4=12, 직행3 ⇒ 15(⑤) |
| q21 | KEEP — 기존 q21-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — B=36°, A=C=72°; BCD·ACD 이등변 각 대응으로 CD=BD=AC=7 |
| q22 | KEEP — 기존 q22-problem.svg 보존; 표식의 전체 정합성은 미검증 | PLAN_REVIEW — (1) 두 대각선 상호 이등분, (2) 두 쌍 대변 동등 ⇒ 각각 평행사변형 |
| q23 | EXEMPT — 주사위 두 눈과 직선 대입식만 필요 | EXEMPT — b=a+3 및 1≤a,b≤6 ⇒ (1,4),(2,5),(3,6) 3가지 |
| q24 | PLAN_REVIEW — 세 비공선 지점과 수직이등분선 교점을 주어진 명칭으로 표시; 외심이라는 답 선공개 금지 | PLAN_REVIEW — 비공선 세 점 등거리점은 세 변 수직이등분선의 교점=도서관, 외심 |

## 신규 그림 후보: 원문 인용과 그려질 관계

아래 `sourceQuote`는 문항 `content`에서 추출한 **원문 그대로의 12–40자 후보**이며, 실제 plan JSON 필드에 기입·lint한 값이 아니다. `mappedTo`는 해당 capability의 실제 필드로 확정해야 하는 **후보**이다. `newVisualInformation`은 그림으로 표현할 사실의 범위로, P축에서는 문제 정답·풀이로 얻은 점/값을 넣지 않는다. 소스 메타와 캡션만으로 실제 도형 표식이 그려졌다고 간주하지 않는다.

| 축 | sourceQuote 후보 | sourceConditions[].mappedTo 후보 | newVisualInformation에 허용할 시각 정보 | 현재 상태 |
| --- | --- | --- | --- | --- |
| q01-S | `점 $I$가 $\triangle ABC$의 내심이고 ` | `mathPlan`/`planeMarks` (후보) | C=46°, B=64°, IBD=32°, 내심에서 AB까지 5cm(③) | JSON/린트 미작성 |
| q02-S | `점 $O$가 예각삼각형 $ABC$의 외심이고, 점 $O$에서 세 변 ` | `mathPlan`/`planeMarks` (후보) | OA=OB, OD 공통, D의 두 직각 ⇒ △OAD≡△OBD(RHS,①) | JSON/린트 미작성 |
| q04-S | `$\angle A = 90^\circ$인 직각이등변삼각형 $ABC$(` | `mathPlan`/`planeMarks` (후보) | 직각·빗변 AB=AC 및 예각 대응으로 RHA, AD=6·AE=5·DE=11(②) | JSON/린트 미작성 |
| q05-P | `예각삼각형 $ABC$의 내심 $I$에서 세 변 $AB$, $BC$, ` | `mathPlan`/`planeMarks` (후보) | 내심 I와 세 수선발 D/E/F, 각 AID/BIE/CIF의 원문 비 4:5:6만 표시 | JSON/린트 미작성 |
| q05-S | `예각삼각형 $ABC$의 내심 $I$에서 세 변 $AB$, $BC$, ` | `mathPlan`/`planeMarks` (후보) | ∠AID+∠BIE+∠CIF=180°, 5/15몫 60° ⇒ B=60°(④) | JSON/린트 미작성 |
| q07-S | `$\overline{AB} = \overline{AC}$인 이등변삼각` | `mathPlan`/`planeMarks` (후보) | AD는 BC의 수직이등분선, BP=CP; CP가 C각 이등분하면 P 내심(③) | JSON/린트 미작성 |
| q08-S | `다음 <보기> 중에서 사각형 $ABCD$가 평행사변형인 것만을 있는 ` | `panels[].plan`/`planeMarks` (후보) | ㄷ 엇각 쌍으로 두 쌍 대변 평행, ㄹ 한 쌍 대변 평행·동등 ⇒ ㄷ·ㄹ(⑤) | JSON/린트 미작성 |
| q09-P | `평행사변형 $ABCD$에서 $\angle CAD$의 이등분선과 변 ` | `mathPlan`/`planeMarks` (후보) | 평행사변형 ABCD, BC 연장 E, ∠CAD 이등분선 AE와 ∠B=72°,∠ACD=44° | JSON/린트 미작성 |
| q09-S | `평행사변형 $ABCD$에서 $\angle CAD$의 이등분선과 변 ` | `mathPlan`/`planeMarks` (후보) | C=108°, ACB=64°, CAD=64°, DAE=32°, E=32°(②) | JSON/린트 미작성 |
| q10-S | `마름모 $ABCD$에서 ` | `mathPlan`/`planeMarks` (후보) | 마름모 면적 16×15/2=120, △BCD=60, BP:PC=2:3 ⇒ △DBP=24(④) | JSON/린트 미작성 |
| q12-P | `사각형을 분류하는 순서도에서 조건 (가)에 ‘예’이면 평행사변형·직사` | capability: 미판정 (순서도 지원 확인 필요) | (가)→(나)/(다) 분기와 사각형 범주를 원문대로 구분하는 순서도 필요; 답인 조건 대응은 가림 | JSON/린트 미작성 |
| q13-S | `$\overline{BD} = 14\text{ cm}$인 정사각형 ` | `mathPlan`/`planeMarks` (후보) | AO=BD/2=7, ∠ODP=32°, ∠PDC=45°−32°=13° ⇒ x+y=20(⑤) | JSON/린트 미작성 |
| q14-S | `평행사변형 $ABCD$에서 두 변 $AB$, $CD$의 중점을 각각 ` | `mathPlan`/`planeMarks` (후보) | △AMD≡△CNB(SAS), AMD=CNB=46°, 일직선 BMD=134°(③) | JSON/린트 미작성 |
| q21-S | `$\overline{AB} = \overline{BC}$인 이등변삼각` | `mathPlan`/`planeMarks` (후보) | B=36°, A=C=72°; BCD·ACD 이등변 각 대응으로 CD=BD=AC=7 | JSON/린트 미작성 |
| q22-S | `다음 (1), (2)의 조건을 만족시키는 사각형 $ABCD$가 평행사` | `mathPlan`/`planeMarks` (후보) | (1) 두 대각선 상호 이등분, (2) 두 쌍 대변 동등 ⇒ 각각 평행사변형 | JSON/린트 미작성 |
| q24-P | `지수는 지도에서 한 직선 위에 있지 않은 세 지점(우체국, 서점, 공` | `mathPlan`/`planeMarks` (후보) | 세 비공선 지점과 수직이등분선 교점을 주어진 명칭으로 표시; 외심이라는 답 선공개 금지 | JSON/린트 미작성 |
| q24-S | `지수는 지도에서 한 직선 위에 있지 않은 세 지점(우체국, 서점, 공` | `mathPlan`/`planeMarks` (후보) | 비공선 세 점 등거리점은 세 변 수직이등분선의 교점=도서관, 외심 | JSON/린트 미작성 |

## 보존·검증 경계

- P SVG 경로: q01: assets/images/25_삼산중_2학기_중간_중2_유사/q01-problem.svg; q02: assets/images/25_삼산중_2학기_중간_중2_유사/q02-problem.svg; q04: assets/images/25_삼산중_2학기_중간_중2_유사/q04-problem.svg; q06: assets/images/25_삼산중_2학기_중간_중2_유사/q06-problem.svg; q07: assets/images/25_삼산중_2학기_중간_중2_유사/q07-problem.svg; q10: assets/images/25_삼산중_2학기_중간_중2_유사/q10-problem.svg; q11: assets/images/25_삼산중_2학기_중간_중2_유사/q11-problem.svg; q13: assets/images/25_삼산중_2학기_중간_중2_유사/q13-problem.svg; q14: assets/images/25_삼산중_2학기_중간_중2_유사/q14-problem.svg; q21: assets/images/25_삼산중_2학기_중간_중2_유사/q21-problem.svg; q22: assets/images/25_삼산중_2학기_중간_중2_유사/q22-problem.svg.
- 기존 SVG·PNG·JS·메타/4-slot·레거시 `_plans`는 변경·삭제 0. 풀이 중 새 점·선·패널이 필요한 경우에도 기존 P 그림을 수정하지 않고 S/P 공식 plan만 별도 설계한다.
- 공식 plan-lint `--shallow` / full, 관련 비렌더 테스트, 전체 정적 `DRAWN_FEATURE_PARITY`, 독립 geometry observer, `git diff --check`와 cached diff **ENV_BLOCKED/NOT_RUN** (허용된 로컬 Git 체크아웃 없음; 거절된 복원 재시도·우회 없음).
- 엔진 능력 자체가 실행되지 않아 `ENGINE_CAPABILITY_PENDING` 확정 코드 0, 미지원 여부 **NOT_DETERMINED**. 확정은 실제 AUTHOR_GUIDE 계약 + 공식 오류 코드 + 필요한 기능/점·선 표식에 한정. q12-P 순서도는 공식 도식 capability를 먼저 확인해야 하며 억지 평면도형·수기 SVG로 대체하지 않는다.
- 렌더·복구, SVG/PNG 생성, 엔진 수정, JS 이미지 연결, 학생 화면·인쇄·배포 검증 **NOT_RUN** (사용자 명시 금지).
- 감사 기록은 새로운 plan의 parity PASS 또는 렌더 품질 PASS를 뜻하지 않는다. 기존 내용 OPEN·Draft #3964/#4014/#4017/#4020/#4023/#4029/#4032 및 타 작업을 보존한다. 특히 #4032 왕운중 q22의 A–P–Q–C 순서 근거를 다른 점 순서로 바꾸지 않는다.

## 2026-12-01 후속 공식 plan 제작 (Draft 유지)

- 삼산중 q02-S, q07-S **공식 production plan JSON 2개 신규**. 향림 q06-P/S 및 q10/q14/q15/q16-S 포함 이 Draft의 제작분은 **8축**, 초기 PLAN_REVIEW 32축 중 **잔여 24축(삼산 15·향림 9)**이다. 위 초기 감사의 미작성 설명은 당시 기록이다.
- q02-S: 예각삼각형 `A(-6,0),B(6,0),C(0,8)`에 외심 `O(0,7/4)`, 수선발 `D(0,0)`, 반지름 `25/4`를 둔다. OA=OB=OC=25/4 및 OD⊥AB를 독립 거리·내적 검산하고 실제 원/같은 길이/두 직각 표식으로 `△OAD≡△OBD` RHS를 보여 준다.
- q07-S: `A(0,3), B(-4,0), C(4,0), D(0,0), P(0,4/3)`는 AB=AC=5, PB=PC, PD⊥BC이며 ㄷ의 **추가 조건**인 ∠ACP=∠PCD도 만족한다. 두 각은 각각 약 18.43494882°이며 한 사례의 조건임을 캡션에 명시해 임의의 P가 항상 내심인 것처럼 표현하지 않는다.
- 신규 2 JSON의 원문/해설/보기 연속 `sourceQuote` **8/8**(12~40자), 실제 `mappedTo` **16/16**, `newVisualInformation` **2/2**와 독립 수학 검산 일치. 원격 readback **2/2 exact**: q02 `735862ae55575df2ff1def4e655e99dc536d9b82`, q07 `f37e81850cddd364a0ed277aad282cd64c2dee9b`.
- 이전 WIP 엔진으로 **예비 shallow 2/2 OK**(현행 전체 의존성과 동일함을 확인하지 못한 검사). **현행 공식 shallow/full lint·비렌더 Node 테스트·정규 git diff --check·cached diff·출력 SVG observer 및 최종 DRAWN_FEATURE_PARITY NOT_RUN**. 이전 엔진의 full 테스트에는 `NotoSansKR.ttf`가 없다.
- 렌더·엔진·JS·SVG/PNG·화면·인쇄·배포 변경 없음. #956 EVIDENCE_DEBT, #4032 q22 A–P–Q–C 및 타 Draft·OPEN·WIP 보존. **Draft 유지, Ready/merge/main blob NOT_RUN**.

## 2026-12-01 PLAN_ONLY 후속 3차 — 삼산 16/17축, 기능 대기 1축

- 기존 q02-S·q07-S 2개와 신규 q01/q04/q08/q10/q13/q14/q21/q22-S, q05-P/S, q09-P/S, q24-P/S의 14개를 합해 16/17축 공식 plan 작성. 잔여 q12-P 1축.
- q05-P·q09-P·q24-P는 문제 정답을 선공개하지 않았다. q01-S 내심각32°·거리5cm, q04-S RHA·DE=11, q05-S 내심각비 4:5:6, q08-S ㄷ·ㄹ 비교, q09-S E각32°, q10-S 넓이24, q13-S x+y=20, q14-S BMD134°, q21-S AC=7, q22-S 두 평행사변형 충분조건, q24-S 외심의 등거리 관계 정적 검산.
- ENGINE_CAPABILITY_PENDING q12-P: 조건 노드 (가)(나)(다), 예/아니오 분기 간선, 평행사변형·직사각형·마름모·정사각형·사다리꼴·기타 분류 결과를 연결하는 결정 순서도 기능이 필요하다. P축에서는 ㄱ/ㄴ/ㄷ 정답 대응을 숨겨야 한다. 현재 AUTHOR_GUIDE와 계약 전문에서 해당 공식 capability를 확인하지 못했다. 가짜 평면도형 plan/수기 SVG로 대체하지 않았고 엔진 수정은 사용자 금지 범위이다.
- 두 시험지 합산 이번 신규 JSON 23/23 원격 exact, sourceQuote 56/56, mappedTo 151/151, 선분·표식 정적 참조 불일치 0, 독립 좌표·각·길이·영역 산술 불일치 0. 공식 lint/observer PASS 주장 아님.
- ENV_BLOCKED / NOT_RUN: 현행 공식 shallow/full lint, 대상 비렌더 테스트, git diff --check 및 cached 검사, 출력 SVG observer·최종 DRAWN_FEATURE_PARITY. 이 세션에는 checkout과 현행 의존·글꼴이 없고 디스크 여유 약 17GB이다. 이전 거절·취소된 접근 재시도·우회 없음.
- Draft 유지, Ready/merge/main blob SHA NOT_RUN. 원본·엔진·JS·SVG/PNG·렌더·학생화면·인쇄·배포 미변경. #956 EVIDENCE_DEBT, #4032 A–P–Q–C, 타 Draft·OPEN·WIP 보존.

## 2026-12-01 현행 AUTHOR_GUIDE 재대조 — q12-P 조건 분기 순서도

- 확인 근거: 현행 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` Git blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`의 §3-11·§3-12. §3-11 `stat-chart-figure-v1`의 `chart.kind:"TREE"`는 `root.children`의 가지 `label`, 선택적 확률 `p`, 자식 가지로 경우를 나열한다(깊이 최대 3, 끝 가지 최대 12). §3-12 `set-diagram-figure-v1/MAPPING`은 유한집합 원소 사이 대응 화살표다. 두 계약에는 **조건 질문 노드**, 노드와 별개의 **예/아니오 간선 라벨**, 분류 결과 노드를 함께 갖는 **결정 순서도** 형식이 없다. 엔진 코드·렌더 실행 없이 확인한 문서상 미지원 판정이므로 런타임 오류 코드를 꾸며 내지 않는다.
- 원문에서 유지할 정확한 연결: `(가) --예--> (나)`, `(가) --아니오--> (다)`, `(나) --예--> 직사각형·정사각형`, `(나) --아니오--> 평행사변형·마름모`, `(다) --예--> 사다리꼴`, `(다) --아니오--> 그 외 사각형`. `(가)`의 예 경로는 평행사변형 계열 네 종류를 포괄한다. **문제 P축에서 (가)/(나)/(다)와 ㄱ/ㄴ/ㄷ의 대응, 정답 번호를 그림에 쓰면 안 된다.**
- 필요 엔진 기능(구현은 현재 작업 범위 밖): 가칭 `decision-flowchart-figure-v1` 또는 동등한 공식 capability. `nodes:[{id,type:"DECISION"|"RESULT",label}]`, `edges:[{from,to,answer:"예"|"아니오"}]` 같은 서로 구별된 노드/간선 의미 구조, 다중 단계의 이진 분기, 결과 묶음 노드, 읽는 순서와 접근성 설명이 필요하다. 정적 validator/독립 observer는 각 조건의 **예·아니오 각각 1개**, 연결 대상의 존재, 순환·미도달 노드 없음, 출력의 화살표 끝·간선 라벨·노드 모양과 문자열, P축 정답 비노출을 검사해야 한다. 이 필드명은 **요구사항 예시**이며 현행 지원 필드가 아니다.
- `TREE`의 가지 라벨에 `(가): 예` 등을 섞거나 `MAPPING` 화살표로 흉내 내면 조건 노드와 간선의 독립 의미가 사라지므로 대체 plan을 작성하지 않는다. **q12-P = ENGINE_CAPABILITY_PENDING**, q12-S = EXEMPT, 본 Draft 공식 plan **31/32**, 신규 q12-P JSON **0**.
- 이번 read-only 원격 정적 대조: 이 Draft 31 plan JSON 파싱 **31/31**, 원문 연속 `sourceQuote`(발문·해설·보기) **91/91**, 실제 `mappedTo` **209/209**, 비어 있지 않은 `newVisualInformation` **31/31**, 확인 가능한 참조 미해결 **0**. 이는 도형 수학적 전체 패리티나 공식 lint 결과가 아니다.
- 현행 로컬 체크아웃·의존성 부재로 공식 shallow/full lint·관련 비렌더 Node 테스트·`git diff --check` 및 `--cached --check`·출력 observer·DRAWN_FEATURE_PARITY **NOT_RUN**. 현행 엔진 수정, 실제 렌더, SVG/PNG·JS 연결·학생/인쇄/배포 작업 없음. #956, #4032 왕운중 q22 A–P–Q–C, 다른 Draft·OPEN·WIP 보존. Draft 유지, 병합 보류.
