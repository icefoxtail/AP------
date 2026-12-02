# 2024 연향중 중2 2학기 중간 유사 — 발문 P / 해설 S 전축 감사 (2026-12-01, PLAN_ONLY 원격 DRAFT)

## 2026-12-01 현행 후속 — PLAN_REVIEW 19/19 공식 JSON 작성, 검증/병합 보류

- 기준 plan 커밋: `73593d99c5451096b6bb1eec92fd0998881f4c54`. 기존 2개(`q16-S`, `q17-P`) + 후속 신규 17개 = **연향중 19/19축 작성, 잔여 0**. 과거 아래 절의 "17축 미작성"·"0개"는 이전 시점의 이력이며 현재 제작 상태가 아니다.
- 이번 신규 17개: q03-P/S, q04-P/S, q09-S, q12-S, q13-P/S, q14-P/S, q19-S, q20-P/S, q21-P/S, q22-P/S. **다른 왕운중 14축 PLAN_REVIEW는 이번 작성 범위가 아니며 기존 미작성 상태**이다.
- 원격 HEAD에서 공식 JSON **19/19 구문 파싱**, Git blob/작성 내용 **19/19 확인**, `sourceQuote` **79/79**(원문 연속 12–40자), `mappedTo` **237/237**(실제 JSON 경로) 확인. 사용한 모든 노드 유형(SOURCE_POINT/POLAR_POINT/MIDPOINT/LINE_INTERSECTION/DIVISION_POINT/ANGLE_BISECTOR/PERPENDICULAR_THROUGH/PARALLEL_THROUGH 등)의 독립 수치 모델에서 점·선분·직각·같은 길이·평행·각도·다각형 넓이 및 같은 넓이 **19/19축 불일치 0**. 이는 **현행 엔진 실행 또는 공식 lint PASS가 아니라 별도 정적 검산**이다.
- P 결론 비노출: q03의 BAO:OAC는 `x:4x`, q14의 구하는 ∠A 수치는 미표기, q13의 AOB 넓이 22는 S에만, q20의 AF=35/4와 q21의 DB+DE=12 및 q22의 겹친 넓이 16은 S에만 표기. q20은 주어진 접기 조건에서 A/E 수직이등분선으로 F를 작도했고, q21은 EC=6을 만족하는 정확한 근호 좌표계를 사용했다.
- **ENV_BLOCKED / NOT_RUN**: 현재 작업 폴더에 프로젝트 Git checkout이 없고 로컬 `gh auth`가 로그인되지 않았다. 이전에 거절·취소된 복원은 재시도/우회하지 않았다. 따라서 현행 공식 shallow/full plan-lint, 관련 비렌더 테스트, 출력 관측기·DRAWN_FEATURE_PARITY, 정규 `git diff --check` 및 `git diff --cached --check`는 **NOT_RUN**. GitHub 원격 파일 검사·수치 정적 검산을 그 검사의 대체 PASS로 기록하지 않는다.
- CI(현 plan HEAD): CI/SVG Engine Tests pending, Problem Bank Shared Meta/Archive2 Runtime Guard queued. 본 PR은 **Draft 유지**, Ready·병합·main SHA 확인 **NOT_RUN**. #956 EVIDENCE_DEBT, #4032 왕운중 q22 A–P–Q–C, 삼산중 q12-P ENGINE_CAPABILITY_PENDING 및 다른 Draft·OPEN·WIP 모두 보존. 엔진·렌더·SVG/PNG 생성·JS 연결·화면·인쇄·배포는 미실행·미변경.

## 2026-12-01 후속 공식 plan 작성 (Draft 유지)

- 추가된 공식 production plan 2개: `q17-problem.plan.json` (원격 blob `32645a42c76f37f99200d05ec12a990057c081e8`), `q16-solution.plan.json` (blob `ac43a33be1e56f44cf1eb43f201f4831fa24722b`). 기존 19 PLAN_REVIEW축 중 2축 작성, 17축 미작성. 아래의 '공식 JSON 0개'는 최초 감사 시점의 기록이다.
- q17-P: A=(4,√20), B=(0,0), C=(9,0), H=BC 위 A의 수선발로 작도. BH=4, HC=5, AB⊥AC 내적 0을 독립 검산. 주어진 관계만 표시하고 AB=6 정답 수치는 문제 그림에 표시하지 않음.
- q16-S: 직사각형 A(0,0), B(0,9), C(12,9), D(12,0), O=AC 중점. O에서 AC에 수직인 직선과 AD/BC 교점 P/Q를 엔진 연산으로 정의. O=(6,9/2), P=(75/8,0), Q=(21/8,9), AO=15/2, BC=12, AP=75/8 및 닮음비 5/8 독립 검산.
- 두 plan 원문 연속 인용 10/10, 실제 `mappedTo` 경로 18/18, 이름 중복 0, `newVisualInformation` 2/2 정적 확인. 원격 UTF-8 readback 2/2 exact. 이는 현행 공식 lint·수학 엔진·렌더·DRAWN_FEATURE_PARITY의 PASS가 아니다.
- **ENV_BLOCKED / NOT_RUN**: 현재 세션 작업 폴더에 Git checkout이 없고 `/workspace/.git`은 빈 디렉터리이며 로컬 `gh` 인증도 없다. 작업용 기존 Git checkout이 확인되지 않았으므로 공식 shallow/full plan-lint, 관련 비렌더 Node 테스트, `git diff --check`·`--cached --check`, 출력 observer와 DRAWN_FEATURE_PARITY는 실행하지 않았다. 앞서 거절·취소된 checkout 복원은 재시도하거나 우회하지 않음. 해당 단계의 검증·CI·충돌·병합 조건 충족 전까지 Draft 유지.
- #956 EVIDENCE_DEBT, #4032 왕운중 q22 A–P–Q–C, 다른 Draft·OPEN·WIP 보존. 엔진·JS·SVG/PNG·렌더·화면·인쇄·배포 미변경.


- 정확한 원문: `archive/exams/similar/middle/m2/2mid/24_연향중_2학기_중간_중2_유사.js`; Git blob `9451544bb6c1ba5a332c85c46c2f2704241816ab`; 기준 원격 `main ed008d546c1c10d391c8a5dfb8fe1da4035f7fab`.
- `window.questionBank` **23문항 / 46축**, qid 연속, 전 문항 `standardCourse=중2`, `curriculum=2015`, 정답·해설 누락 0; 원문·정답·JS·자산을 수정하지 않음.
- JS의 P SVG `13`개 원격 파일 **13/13 존재**, 루트 `<svg>`, `role="img"`, `aria-labelledby`, `<title>`, `<desc>`, 고유 ID 및 닫는 태그의 **원격 원문 문자열 검사 PASS**. 독립 XML parse, 개별 선·점·마크 실재, `DRAWN_FEATURE_PARITY`와 DOM 유사 렌더는 **NOT_RUN**. S SVG 참조 **0**.
- JS 인접 `*_plans`의 P plan 13건은 **레거시**; 정확한 stem의 공식 `archive/tools/geometry-equation/production/plans/24_연향중_2학기_중간_중2_유사/`는 main에서 404, 공식 JSON 0건. 실제 정본 `AUTHOR_GUIDE.md` SHA `0eadbdb…`의 3-8 `PLANE_FIGURE_v1`, `planeMarks`, 3-9 영역, 3-16 복합 패널 계약을 확인함.
- 축별 합계: **KEEP 13 / EXEMPT 14 / PLAN_REVIEW 19**, 총 46축; 여기의 KEEP는 기존 정적 P SVG를 유지하겠다는 문서 판정으로 **도형 표식/시각적 패리티 PASS의 뜻이 아님**. 계획/검증 완료를 뜻하지도 않음.

## 전 문항 P/S 개별 감사와 수학적 검산

| qid | 문제 P — 표시 조건·판정 | 해설 S — 독립 수학 대조·판정 |
| --- | --- | --- |
| q01 | KEEP — 등변 ABC의 같은 밑각·AB,AC | EXEMPT — 7x−8=3x+8 → x=4(④) |
| q02 | KEEP — 직각 C·이등분선 BD·∠DBC | EXEMPT — ∠B=54°, ∠A=90−54=36°(③) |
| q03 | PLAN_REVIEW — 빗변 BC 중점 O·직각 A 및 BAO:OAC=1:4를 제시할 도형 필요 | PLAN_REVIEW — ∠BAO=90/5=18°, OA=OB이므로 ∠BOA=180−36=144°(①); 반각과 외심 반지름 |
| q04 | PLAN_REVIEW — 내심 I를 지나는 DE∥BC와 D,E 위치를 보여야 함 | PLAN_REVIEW — DB=DI, EC=EI로 ADE 둘레=AB+AC=24; BI=CI는 일반적으로 거짓(②); 평행·등각·등변 강조 |
| q05 | KEEP — 외심 O의 조건 후보 도형 | EXEMPT — 세 꼭짓점 등거리와 두 변 수직이등분선 교점 ②·⑤ |
| q06 | KEEP — 5-12-13 직각삼각형과 내접원 | EXEMPT — 넓이 5×12/2=30, 반둘레15 → r=2(①) |
| q07 | KEEP — 예각 ABC 외심 O의 두 중심각/밑각 | EXEMPT — ∠OAC=(180−124)/2=28°, 2x+128=180 → x=26°(③) |
| q08 | KEEP — 평행사변형의 두 대각선과 각 | EXEMPT — ∠DCA=58°, ∠BCD=133−x, ∠DAB=58+y ⇒ x+y=75°(④) |
| q09 | KEEP — 평행사변형의 E 중점과 AE·DC 연장 F | PLAN_REVIEW — △ABE≡△FCE, CF=AB=7, DC=7 ⇒ DF=14cm(②); 맞꼭지각·연장 관계 |
| q10 | KEEP — 평행사변형의 수직 대각선 O와 합동 빈칸 | EXEMPT — AO 공통·BO=DO·끼인 직각 → SAS이지 RHS 아님(⑤) |
| q11 | EXEMPT — 사각형 포함관계 문장 판별 | EXEMPT — 정사각형⊂직사각형, 마름모⊂평행사변형, 직사각형 대각선 같음 → ① |
| q12 | KEEP — 마름모 대각선과 P의 BC 분할 | PLAN_REVIEW — 마름모 넓이=14×30/2=210, △ABC=105, △APC=105×4/7=60cm²(③); 높이·비 |
| q13 | PLAN_REVIEW — 사다리꼴 대각선 O 및 넓이 84,62 부분 위치 필요 | PLAN_REVIEW — △OCD=84−62=22, 평행 AD∥BC로 △AOB=△OCD=22cm²(④); 같은 넓이 분리 |
| q14 | PLAN_REVIEW — 이등변 ABC의 C 이등분선 CD와 AA 대응을 그림으로 | PLAN_REVIEW — ∠B=∠C=x, ∠A=x/2, 180−2x=x/2 ⇒ x=72, ∠A=36°(②) |
| q15 | EXEMPT — 두 원의 반지름 비와 한 원의 넓이만 주어져 도형 불필요 | EXEMPT — 넓이비 3²:4²=9:16, 원 O의 넓이=80π×9/16=45πcm²(⑤) |
| q16 | KEEP — 9-12-15 직사각형의 AC 수직이등분선 P,Q | PLAN_REVIEW — AO=15/2, △AOP∼△CBA, AP/15=(15/2)/12 ⇒ AP=75/8cm(③); 대응 강조 |
| q17 | PLAN_REVIEW — 직각 A에서 빗변 BC에 내린 높이 AH와 분할 4,5 필요 | EXEMPT — BC=4+5=9, AB²=BH×BC=36 ⇒ AB=6cm(①) |
| q18 | KEEP — 높이 10+5인 원뿔의 평행 단면 | EXEMPT — 단면 반지름=12×10/(10+5)=8cm(④) |
| q19 | KEEP — 중점 P,Q,R과 PR·AQ·DQ 교점 M,N | PLAN_REVIEW — PR∥BC, MN=BC/2, Q~PR 거리 h/2 ⇒ △MQN=평행사변형/8, 전체=72cm²(②); 높이·면적비 |
| q20 | PLAN_REVIEW — 정삼각형 접기 D,F→E, 종이 겹침 구조 시각화 필요 | PLAN_REVIEW — AD=DE=7, AB=15, CE=10, △BDE∼△CEF, EF=AF=7×10/8=35/4cm(⑤); 접기 대응 |
| q21 | PLAN_REVIEW — 직각이등변 ABC와 D,E 수선의 위치가 중요한 서답형 | PLAN_REVIEW — △ACE≡△ADE(RHS), DE=CE=6, △BDE 직각이등변 ⇒ DB=6, 합12cm |
| q22 | PLAN_REVIEW — 중심 O를 공유한 겹친 두 정사각형·P,Q의 교점 위치 필수 | PLAN_REVIEW — △OCQ≡△OBP(ASA), 사각형 OPCQ=△OBC=8²/4=16cm²; 겹침 영역 |
| q23 | KEEP — D∈AB와 △ABC·△ACD 닮음의 대응선 | EXEMPT — AB:AC=12:8=3:2, BC:CD=15:10 ⇒ CD=10 |

## 공식 production plan 미작성 축의 출처·필드·표식 요구 명세

아래의 `sourceQuote`는 **각 문항의 현재 `content`(P) 또는 `solution`(S)에 포함된 정확한 12–40자 문자열**이다. `mappedTo` 칸은 실제 production plan의 **제안 대상 필드**이며 JSON 속성으로 작성되어 lint된 사실이 아니다. `newVisualInformation`은 P에 원문 외 새로운 사실을 허용하지 않고 S에 원문 해설의 도출 사실만 허용하는 **제작 규칙 초안**이다. 나열된 선분·점·각·평행·등변·직각·색칠·캡션·hiddenPointNames는 실제 plan 작성 후 존재/값/순서 및 `DRAWN_FEATURE_PARITY`를 검사해야 하며 **현재 전부 NOT_RUN**. 겹침 넓이만 필요시 `regions`를 쓰고 면 색을 기본으로 깔지 않는다.

| 축 | sourceQuote (현 원문 그대로) | mappedTo 후보(실제 작성 전) | newVisualInformation 허용 범위 | 도형 표식·수학 증거 |
| --- | --- | --- | --- | --- |
| q03-P | `$\angle A=90^\circ$인 직각삼각형 $ABC$에서 점` | `mathPlan.displaySegments; planeMarks.rightAngles; planeMarks.angles` | 없음 — 발문 공개 조건만 | 빗변 BC 중점 O·직각 A 및 BAO:OAC=1:4를 제시할 도형 필요 |
| q03-S | `$\angle A=90^\circ$이고 $\angle` | `planeMarks.angles; planeMarks.equalLengths` | ∠BAO=90/5=18°, OA=OB이므로 ∠BOA=180−36=144°(①); 반각과 외심 반지름 (해설에서만) | ∠BAO=90/5=18°, OA=OB이므로 ∠BOA=180−36=144°(①); 반각과 외심 반지름 |
| q04-P | `$\overline{AB}=14\text{ cm}$,` | `mathPlan.displaySegments; planeMarks.parallels; planeMarks.angles` | 없음 — 발문 공개 조건만 | 내심 I를 지나는 DE∥BC와 D,E 위치를 보여야 함 |
| q04-S | `$I$가 내심이므로 $\angle DBI=\angle IBC$,` | `planeMarks.parallels; planeMarks.equalLengths; planeMarks.angles` | DB=DI, EC=EI로 ADE 둘레=AB+AC=24; BI=CI는 일반적으로 거짓(②); 평행·등각·등변 강조 (해설에서만) | DB=DI, EC=EI로 ADE 둘레=AB+AC=24; BI=CI는 일반적으로 거짓(②); 평행·등각·등변 강조 |
| q09-S | `$\overline{AB}\parallel\overline{DF}$이므로` | `planeMarks.parallels; planeMarks.equalLengths; planeMarks.angles` | △ABE≡△FCE, CF=AB=7, DC=7 ⇒ DF=14cm(②); 맞꼭지각·연장 관계 (해설에서만) | △ABE≡△FCE, CF=AB=7, DC=7 ⇒ DF=14cm(②); 맞꼭지각·연장 관계 |
| q12-S | `마름모 $ABCD$의 넓이는 $\dfrac{1}{2}\times` | `planeMarks.equalLengths; planeMarks.expressionLabels` | 마름모 넓이=14×30/2=210, △ABC=105, △APC=105×4/7=60cm²(③); 높이·비 (해설에서만) | 마름모 넓이=14×30/2=210, △ABC=105, △APC=105×4/7=60cm²(③); 높이·비 |
| q13-P | `$\overline{AD}\parallel\overline{BC}$인` | `mathPlan.displaySegments; planeMarks.parallels` | 없음 — 발문 공개 조건만 | 사다리꼴 대각선 O 및 넓이 84,62 부분 위치 필요 |
| q13-S | `$\triangle OCD=\triangle DBC-\triangle` | `mathPlan.displaySegments; planeMarks.parallels; planeMarks.expressionLabels` | △OCD=84−62=22, 평행 AD∥BC로 △AOB=△OCD=22cm²(④); 같은 넓이 분리 (해설에서만) | △OCD=84−62=22, 평행 AD∥BC로 △AOB=△OCD=22cm²(④); 같은 넓이 분리 |
| q14-P | `$\overline{AB}=\overline{AC}$인 이등변삼각형` | `mathPlan.displaySegments; planeMarks.equalLengths; planeMarks.angles` | 없음 — 발문 공개 조건만 | 이등변 ABC의 C 이등분선 CD와 AA 대응을 그림으로 |
| q14-S | `$\overline{AB}=\overline{AC}$이므로` | `planeMarks.equalLengths; planeMarks.angles` | ∠B=∠C=x, ∠A=x/2, 180−2x=x/2 ⇒ x=72, ∠A=36°(②) (해설에서만) | ∠B=∠C=x, ∠A=x/2, 180−2x=x/2 ⇒ x=72, ∠A=36°(②) |
| q16-S | `$PQ$가 $\overline{AC}$를 수직이등분하므로` | `planeMarks.rightAngles; planeMarks.equalLengths; planeMarks.expressionLabels` | AO=15/2, △AOP∼△CBA, AP/15=(15/2)/12 ⇒ AP=75/8cm(③); 대응 강조 (해설에서만) | AO=15/2, △AOP∼△CBA, AP/15=(15/2)/12 ⇒ AP=75/8cm(③); 대응 강조 |
| q17-P | `$\angle A=90^\circ$인 직각삼각형 $ABC$에서 꼭짓점` | `mathPlan.displaySegments; planeMarks.rightAngles; planeMarks.expressionLabels` | 없음 — 발문 공개 조건만 | 직각 A에서 빗변 BC에 내린 높이 AH와 분할 4,5 필요 |
| q19-S | `$P$, $R$가 각각 $\overline{AB}$,` | `planeMarks.parallels; planeMarks.expressionLabels` | PR∥BC, MN=BC/2, Q~PR 거리 h/2 ⇒ △MQN=평행사변형/8, 전체=72cm²(②); 높이·면적비 (해설에서만) | PR∥BC, MN=BC/2, Q~PR 거리 h/2 ⇒ △MQN=평행사변형/8, 전체=72cm²(②); 높이·면적비 |
| q20-P | `정삼각형 모양의 종이 $ABC$를 변 $AB$ 위의 점 $D$와 변` | `mathPlan.displaySegments; planeMarks.equalLengths; planeMarks.angles` | 없음 — 발문 공개 조건만 | 정삼각형 접기 D,F→E, 종이 겹침 구조 시각화 필요 |
| q20-S | `접은 부분의 길이가 같으므로 $\overline{DA}=\overline` | `planeMarks.equalLengths; planeMarks.angles; planeMarks.expressionLabels` | AD=DE=7, AB=15, CE=10, △BDE∼△CEF, EF=AF=7×10/8=35/4cm(⑤); 접기 대응 (해설에서만) | AD=DE=7, AB=15, CE=10, △BDE∼△CEF, EF=AF=7×10/8=35/4cm(⑤); 접기 대응 |
| q21-P | `[서술형 1] $\angle C=90^\circ$,` | `mathPlan.displaySegments; planeMarks.rightAngles; planeMarks.equalLengths` | 없음 — 발문 공개 조건만 | 직각이등변 ABC와 D,E 수선의 위치가 중요한 서답형 |
| q21-S | `(1) $\triangle ACE$와 $\triangle ADE$에서` | `planeMarks.rightAngles; planeMarks.equalLengths` | △ACE≡△ADE(RHS), DE=CE=6, △BDE 직각이등변 ⇒ DB=6, 합12cm (해설에서만) | △ACE≡△ADE(RHS), DE=CE=6, △BDE 직각이등변 ⇒ DB=6, 합12cm |
| q22-P | `[서술형 2] 한 변의 길이가 $8\text{ cm}$인 두 정사각형` | `mathPlan.displaySegments; planeMarks.rightAngles; planeMarks.regions` | 없음 — 발문 공개 조건만 | 중심 O를 공유한 겹친 두 정사각형·P,Q의 교점 위치 필수 |
| q22-S | `(1) 정사각형 $ABCD$의 대각선 성질에 의해` | `planeMarks.equalLengths; planeMarks.regions` | △OCQ≡△OBP(ASA), 사각형 OPCQ=△OBC=8²/4=16cm²; 겹침 영역 (해설에서만) | △OCQ≡△OBP(ASA), 사각형 OPCQ=△OBC=8²/4=16cm²; 겹침 영역 |

- 대상 **19축**, `qNN-problem.plan.json`/`qNN-solution.plan.json` 파일은 **0개 작성**. `caption`, `accessibilityDescription`, `sourceConditions[].condition/mappedTo`, `sourceQuote`, `newVisualInformation`을 실 JSON으로 확정하고, P에는 해답 파생점/값 노출 금지. 임의 좌표로 관계를 맞추거나 표식을 보충하지 않음.
- `ENGINE_CAPABILITY_PENDING` **확정 0건**. 엔진을 돌린 적 없어 기능 지원 여부는 **NOT_DETERMINED**. 향후 실제 계약상 미지원 또는 공식 오류가 확인되면 qid/축, 필수 도형 기능, 재현 조건, **실제 오류 코드**를 그대로 기록하며, 추측한 오류 코드를 만들지 않음.
- 수학 검산은 문서의 항등식·닮음·각도·면적·합동을 문항별 별도 대조했으며 총 47문항 중 38개 주요 산술 등식은 별도 JS 식 평가에서 38/38 참. 이는 공식 Node 테스트 또는 독립 렌더 관측기가 아님.

## 검증 및 보존 경계

- PR 공개 경로 조사: 열린 PR 195개, #956 제외 194개의 변경 파일 경로 총 4,055개를 확인; 이 정확한 stem과 직접 경로 충돌 0. **#956 = 422 `diff_not_available` → `EVIDENCE_DEBT`**; 모든 열린 PR 무충돌이라고 단정하지 않음.
- `AUTHOR_GUIDE.md`를 참조했으나 checkout 없음: 공식 shallow/full lint, 비렌더 Node 테스트, 공식 math/geometry observer, 독립 XML parse, `DRAWN_FEATURE_PARITY`, 정적 feature parity, `git diff --check`/cached diff --check = **ENV_BLOCKED / NOT_RUN**. 원격 Git Blob 일치 검사는 별도로 수행.
- **PLAN_ONLY:** 엔진 수정, 렌더·복구, SVG/PNG 생성, JS 이미지 연결, 학생 화면/인쇄/배포 검증 전부 **NOT_RUN**. 기존 Draft #3964, #4014(q03-S 축 배율), #4017(왕운중 q15 P/S 내용 OPEN), #4020, #4023(매산중 q10 CONTENT_WORDING_OPEN), 타 작업 보존. 거절된 부분 checkout 복원은 재시도/우회하지 않음.
- 이 문서는 **감사 및 재개 지점이지 병합 적격성 증거가 아님**; 공식 plan·표식 검증·lint·비렌더·diff를 충족할 때까지 Draft와 main을 분리 유지.
