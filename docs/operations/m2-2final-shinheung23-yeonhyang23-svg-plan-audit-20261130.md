# 중2 2학기 기말 유사 SVG — 2023 신흥중·연향중 PLAN_ONLY 1사이클 감사

## 대상·선정

- 기준 원격 `main`: `e6d0ae6a0b4a0494f0bbde6b818dea767893737d` (2026-11-30 UTC 확인). 해당 커밋을 분리된 worktree의 작업 기준으로 삼음.
- 직전 PR #3955는 **MERGED**, merge SHA `09ce7bb7355379bb7185a28e3fb5a44dac41c370`; 2023 이수중·2022 풍덕중 및 #3953 2025 삼산중·2023 금당중 범위 재작업 없음.
- 열린 PR 제목·본문과 **실제 변경 파일 경로**를 GitHub에서 확인: 181건, 변경 파일 조회 성공 180건, 조회 경로 총 3,879개/고유 3,691개. 현재 두 대상 stem을 포함하는 조회 가능 직접 경로 **0**. #956은 `422 not_available`이므로 1건은 파일 경로 확인 불가(`EVIDENCE_DEBT`, ‘0 충돌 확정’에 포함하지 않음).
- #3761은 `23_매산중_2학기_기말_중2_유사.js`, 문제 SVG, production plan 등 **3개 직접 충돌**이 확인되어 매산중은 작업 대상에서 제외. #1862(2025 신흥중 중3 2final JS/메타)·#1893(2025 풍덕중 중3 2final JS/메타 등)은 아직 OPEN이고, 현행 main과 의미 충돌 해결 증거가 없어 `SEMANTIC_CONFLICT_UNRESOLVED`로 유지. 이번 중2 2023 신흥중·연향중 경로와 직접 중복은 없음.
- 두 target의 공식 `archive/tools/geometry-equation/production/plans/<stem>/`은 `main`에서 없음. 원본 JS 인접 `_plans/`는 각각 신흥 18개, 연향 13개이나 **레거시 문제용 plan**이며 공식 production plan·완료 판정으로 세지 않음. 4-slot/메타 JSON도 production plan이 아님.

## 지침·원시 자료

- 직접 확인한 현행 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 해당 capability·계약 및 공식 `ops/claude-batch/plan-lint.cjs`.
- 실제 JS는 `archive/exams/similar/middle/m2/2final/23_{신흥중,연향중}_2학기_기말_중2_유사.js`의 `window.questionBank`를 읽어 확인: 신흥 23, 연향 24, 총 **47문항/94축**, 문항 id 고유·`standardCourse=중2` 확인. 두 시험지 모두 inline `<img>`·본문 PNG/SVG 별도 참조 0. `image` 연결 P 18+13=31, `solutionImage` 0, 연결 P 자산 파일 누락 0.
- 행 단위 전수 원시 발문·선택지·정답·해설 계산과 P/S 판정은 각 `VISUAL_AUDIT.md`에서 재현한다. 전수 결과 요약:

| 대상 | 문제 P | 해설 S | 독립 검산상 보완·미결 |
|---|---|---|---|
| 2023 신흥중 23문항 | KEEP 18 / TEXT 5 | PLAN 2 / TEXT 20 / REVIEW 1 | q05 풀이에서 서로 같지 않은 각을 같다고 한 근거 오류; q07 F∈BD는 SVG 이미지가 지정(본문만으로 미정) |
| 2023 연향중 24문항 | KEEP 13 / TEXT 11 | PLAN 2 / TEXT 18 / CONFLICT 1 / REVIEW 1 / EVIDENCE_DEBT 2 | q01 무게중심·중선 모순, q02 무게중심이라고 한 설명 오류, q20·q24 독립성 누락 |
| **합계 47문항** | **KEEP 31 / TEXT 16** | **PLAN 4 / TEXT 38 / CONFLICT 1 / REVIEW 2 / EVIDENCE_DEBT 2** | **94축 모두 개별 판정 기록** |

- q01 연향: N은 AB 중점인데 AN은 중선이 아니며, M은 BC 중점인데 CM은 중선이 아니다. `G=AN∩CM`과 무게중심을 동시 만족하는 일반 삼각형이 없어 **CONTENT_CONFLICT_SOURCE**. 답 ③(19)은 잘못 기술된 중선의 의미를 바꿔야만 도출 가능. 임의로 점을 이동하거나 해설 SVG를 만들지 않음.
- q02 연향: P,Q는 대각선 BD의 삼등분점이 맞으나 해설이 부른 삼각형 ABC/ACD의 무게중심은 아님. 독립 좌표 계산으로 오각형 넓이 24를 확인. **SOURCE_SOLUTION_LOGIC_DEFECT**.
- q05 신흥: 정사각형이 아닌 12×16 직사각형에서 `∠EDO=∠BDC`는 성립하지 않음. 독립 좌표·수선 계산으로 EO=15/2, 정답은 유지. **SOURCE_SOLUTION_LOGIC_DEFECT**.
- q07 신흥: 현재 SVG의 `<title>`·`<desc>`에는 F가 하단 BD 위의 교점으로 지정된다. 이 정보를 같이 읽으면 EF=6. 본문에는 F의 위치가 없어 텍스트 독립성은 부족함(`IMAGE_DEPENDENT_CONDITION`), 자산을 삭제하거나 누락 조건을 추정하지 않음.
- q20·q24 연향: 개별 정답확률/세트별 승률만으로 **독립적 결합확률**은 정해지지 않음. 각각 독립이라고 추가 가정했을 때만 13/15와 44/125. 실제 독립성 선언이 없어 `SOURCE_SEMANTIC_DEBT`로 표시하고 이를 사실로 그린 plan은 만들지 않음.
- 위 기존 JS/해설 교정은 이번 **PLAN_ONLY 범위가 아니므로 수행하지 않았음**. 그림으로 오류를 은폐하거나 원문에 없는 확률·기하를 끼워 넣지 않음.

## 신규 제작용 공식 plan·정적 검증

- 신흥 q16-S `stat-chart-figure-v1/DICE_TABLE`: `|a−b|=2` 8쌍, `|a−b|=5` 2쌍 → 총 10쌍.
- 신흥 q17-S `stat-chart-figure-v1/DICE_TABLE`: 정오각형 A→D에 해당하는 합 3은 2쌍, 합 8은 5쌍 → 총 7쌍. 기존 P 정오각형 도형을 보존하면서 S에서 두 주사위 경우의 수만 보강.
- 연향 q13-S `stat-chart-figure-v1/DICE_TABLE`: 합 4·8·12 순서쌍 수 3+5+1=9.
- 연향 q19-S `stat-chart-figure-v1/DICE_TABLE`: `2x−y=3`을 만족하는 (2,1),(3,3),(4,5) → 3/36. 기존 P 직선 그림을 보존.
- 각 plan은 `sourceConditions[]`가 실제 필드에 `mappedTo`하며, `newVisualInformation` 2항목씩 보유. 공식 통계 capability는 `sourceQuote` 최상위 필드를 허용하지 않아 **0/4 생략(계약 준수)**. 인용을 강제로 추가하지 않았으며 출처 조건은 현행 JS와 표의 칸을 대조했다.
- 4개 `chart.highlightGroups[0].cells`는 모델이 산출한 답을 복사하지 않고 `1≤a,b≤6`의 36쌍을 독립 열거하여 각각 10/7/9/3과 정확히 일치함을 검사. 새 plan은 S축만 있어 문제 그림에 정답을 미리 노출하지 않음.
- 기존 P SVG 31개: XML 파싱, 루트 SVG, `viewBox` 4값, `role=img`, `<title>`·`<desc>`, `aria-labelledby` 대상 존재, 중복 ID 0, 로컬 Git blob = 기준 main Git blob을 **31/31** 정적 대조. 기존 파일 편집 0. 픽셀·렌더링·실물 형상 패리티를 확인했다고 주장하지 않음.
- 공식 lint (`node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <4개 명시 plan>`): **shallow 4/4 OK, full 4/4 OK; FAIL 0, SKIP 0**. Git 경로와 JSON은 명시적 파일 분모로 검사. `mappedTo` 경로·소스 관계·신규 정보 2건/plan은 별도 정적 검증.

## 실행 경계 및 후속

- **NOT_RUN:** 실제 공식 렌더, 렌더 실패 복구, 새 SVG/PNG 출력, 학생 PC/390px, A4, 인쇄, 실물 픽셀 패리티. 이번 지시가 PLAN_ONLY이므로 이 단계는 실행하지 않음. Shallow/full lint와 원시 SVG 정적 검사를 실제 렌더 PASS로 확대 해석하지 않음.
- 유지: 현행 JS·기존 P SVG/PNG·메타·4-slot·레거시 `_plans`·Windows 큐·publication follow-up·타 작업 파일/PR. 엔진 소스 변경 없음. 새 파일만 commit/PR에 포함.
- 제안하는 다음 **잠정 적격 두 후보**: `22_연향중_2학기_기말_중2_유사.js`(23문항/P SVG 10)와 `21_왕운중_2학기_기말_중2_유사.js`(24문항/P SVG 13). 현재 180개 조회 가능한 열린 PR에서 대상 직접 경로 겹침 0, main 공식 production plan 및 VISUAL_AUDIT 0. 다음 사이클 착수 시 fresh main/열린 PR 전체 재검사 필수. #956은 계속 조회 예외.
- 이 문서는 렌더·학생 사이트 검수·게시 완료의 증거가 아니다. PR 정상 병합 뒤 신규 파일별 원격 `main` blob SHA 재조회 결과를 별도로 기록해야 한다.
