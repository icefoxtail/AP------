# 고1 원본 기출 SVG production PLAN_ONLY — 2024 강남여고·금당고 중간 독립 감사 (2026-11-30)

## 선행 후보·중복 회피

- 착수 시 `origin/main=7903190c08115e62da2286c60f7d769110dd893c`. 루트 checkout은 `main` 그대로 두고 `codex/h1-24gangnam-geumdang-1mid-planonly-20261130` 독립 worktree에서 작업. 직전 2019 매산여고·2025 금당고 PR #3888의 보고된 병합/원격 SHA 12/12은 **재작업하지 않는다**.
- PR 준비 직전 `git fetch origin main` 재확인에서 `origin/main=985449424...`로 21경로 전진했으나 이번 두 JS·두 공식 plan 경로·세 신규 감사서 경로와 겹치는 변경은 **0**. 독립 작업 브랜치도 최신 `origin/main`으로 fast-forward하여 그 기준에서 신규 파일만 제출한다.
- 사용자 우선 후보 `archive/exams/original/high/h1/1final/25_매산여고_1학기_기말_고1_기출c.js`와 `25_순천여고_1학기_기말_고1_기출c.js`는 이미 `docs/operations/h1-hyocheon-maesanyeo-1mid-1final-original-svg-plan-audit-20261129.md` 및 `docs/operations/h1-suncheonyeo-palma-1final-original-svg-plan-audit-20261129.md`의 전수 판정·공식 plan 완료 대상. 새 그림을 덮어쓰거나 중복 발행하지 않는다.
- 두 선행 후보의 기존 공식 plan **3개**: `25_매산여고_1학기_기말_고1_기출c/q16-solution.plan.json`, 같은 디렉터리의 `q23-problem.plan.json`, `25_순천여고_1학기_기말_고1_기출c/q21-solution.plan.json`. 내용은 보존하며 현재 공식 shallow **3/3 OK, FAIL 0, SKIP 0**, full **3/3 OK, FAIL 0, SKIP 0**로 재검증했다. 선행 2025 금당고 대상과 2024 금당고 중간은 서로 다른 시험지다.
- GitHub 열린 PR 두 페이지의 **174건**을 확인했다. 173건의 changed-file API는 페이지별 전부 회수(총 3,876 항목, 3,719 고유 경로). API 오류가 발생한 나머지 PR **#956**은 해당 HEAD/BASE compare API로 **133개 항목**을 대체 검증했고 H1 원본 관련 경로가 없었다. 즉 174/174의 직접 변경 경로를 별도 확인했다(두 API의 경로 집계는 서로 다른 조회 결과이므로 단일 고유 수로 합치지 않는다). 기말 미완료 후보 `25_강남여고`, `25_매산고`, `25_순천고`, `25_효천고`의 1final 원본은 열린 **PR #1985**가 이미 변경 중이므로 충돌 회피. 2024년 1final 다수는 기존 감사/plan 완료이며, 불분명한 중복 재작업은 배제한다.
- 겹침 없는 다음 두 적격 원본으로 `archive/exams/original/high/h1/1mid/24_강남여고_1학기_중간_고1_기출.js`와 `24_금당고_1학기_중간_고1_기출.js`를 선택했다. 두 JS·해당 신규 공식 plan 디렉터리·VISUAL_AUDIT·이 운영 감사서에 대한 열린 PR의 **직접 변경 경로 교집합 0건**. 선택은 기말에서 중간으로 확장한 대체이며 *동일 기말 파일의 재작업이 아니다*.

## 원본·전수 P/S 독립 판정

| 구분 | 강남여고 2024 1mid | 금당고 2024 1mid | 합계 |
| --- | ---: | ---: | ---: |
| 실제 JS 문항 | 24 (`수학(상)` 24/24) | 19 (`공통수학1` 19/19) | **43** |
| 문제(P) 독립축 | 24 | 19 | 43 |
| 해설(S) 독립축 | 24 | 19 | 43 |
| REQUIRED / BENEFICIAL | 0 / **1(S)** | 0 / 0 | **0 / 1** |
| EXEMPT / BLOCKED | 47 / 0 | 38 / 0 | **85 / 0** |
| 기존 이미지 참조·Git 추적·존재 | **9/9** (P PNG 2, S SVG 7) | **6/6** (P PNG 1, S SVG 5) | **15/15** |
| 문제·해설 HTML inline `<img>`/`<svg>` | 0 / 0 | 0 / 0 | 0 / 0 |
| 신규 공식 plan | **q13-S 1개** | 0 | **1** |

- 공식 개별 **48축**(강남 24 P+24 S)은 `archive/tools/geometry-equation/production/plans/24_강남여고_1학기_중간_고1_기출/VISUAL_AUDIT.md`의 24행에 수학 검산과 함께 기록. 금당 **38축**은 `.../24_금당고_1학기_중간_고1_기출/VISUAL_AUDIT.md` 19행에 각각 기록. 모든 EXEMPT는 그림 없음의 일괄 판단이 아니라 이미 충분한 SVG·기존 PNG, 또는 독립 문항에 더 선명한 수학적 연산이 있다는 개별 근거를 기록한다.
- 실제 기존 원본 이미지 실물 대조: 강남 q11-P(370×500)·q20-P(595×680), 금당 q13-P(755×810)의 곡선·공통 근·교점·중점/축 표시를 확대 점검. 보유 SVG 12개는 title/desc 및 정적 실제 그래픽 구성 요소로 대조했으며 신규 SVG 출력물 자체를 렌더한 것은 아니다.
- 핵심 독립 수학 검산: 강남 q13은 `A=a²,B=b²,C=c²` 대입 후 `(A−B)(C−A−B)=0`, 즉 **a=b 또는 c²=a²+b²**. 금당 q13은 `h=f−g=−(x+a+2)(x−3a−2)`, `a=1`에서 영점 `−3,5`, 꼭짓점 `(1,16)`이 기존 기출 PNG·SVG 내용과 부합한다. 다른 41문항의 개별 대수·복소수·기하 계산은 각 VISUAL_AUDIT 행에 수치/식으로 남겼다. 강남 q18 보기 ① 문자열 `--7`은 표기 결함 가능성을 보고만 하며 원본 JS는 수정하지 않는다.

## 신규 공식 plan·출처·정적 패리티

- 신규 **1개**: `archive/tools/geometry-equation/production/plans/24_강남여고_1학기_중간_고1_기출/q13-solution.plan.json`. `composite-panels-v1`의 두 `construction-spike-v1`/`PLANE_FIGURE_v1` 패널이다. 문제 P에서는 정답 노출을 피하고 해설 S에서만 이등변·직각의 두 가능한 경우를 보여 준다. 기존 원본·기존 공식 plan에 대한 변경은 0.
- 원문 `solution`의 **연속 23자** `따라서 $A=B$ 또는 $C=A+B$이다.`를 `sourceQuote`에 그대로 인용. Node JS 실제 `solution.includes(sourceQuote)` **1/1 PASS**, 길이 12~40 충족. `sourceConditions` **3/3**, `mappedTo` **6/6 경로 존재** 및 의미 실재 필드 대응 확인(`panels[0/1].plan.displaySegments`, `planeMarks.equalLengths`, `planeMarks.expressionLabels`, `rightAngles`). 단순 문장 캡션으로 그리기 조건을 대신하지 않는다.
- 정적 `DRAWN_FEATURE_PARITY` **1/1 PASS**: 제1 패널 3변 AB/BC/CA, BC=CA=√13인 A(−2,0)·B(2,0)·C(0,3), 두 변 공통 눈금 1묶음, `a/b/c` 변 라벨; 제2 패널 3변, C(0,0)·A(3,0)·B(0,4), BC=4·CA=3·AB=5, C의 직각 표식과 AB의 c 라벨. 수치 좌표는 문제에 제시되지 않은 **대표 모양**임을 캡션에 명시했다. 각 패널 두 개를 실제 그리기 필드로 독립 구성하였고 판정에 필요한 표식이 모두 존재한다.
- `number-line-figure-v1` 실제 엔진 `production/number-line-v1.mjs` 최상위 키 허용 목록(1123행)에는 **`sourceQuote`가 없어** 넣을 경우 `NUMBER_LINE_FIGURE_PLAN_INVALID`다. 기존 2025 매산여고 q16-S는 출처 필드를 지원하는 `PLANE_FIGURE_v1` 대체 작도로 보존되어 있으며 위의 shallow/full 재검증이 통과했다. 이번 신규 q13은 수직선이 아닌 두 삼각형이고 `sourceQuote`를 정상 지원한다. 엔진의 계약을 바꾸거나 미지원 키를 PASS 처리하지 않았다.

## 재현 가능한 검증 실측

| 검사 | 결과 |
| --- | --- |
| `JSON.parse` 공식 신규 plan | **1/1 PASS** |
| `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <신규 plan>` | **1/1 OK**, FAIL 0, SKIP 0 |
| `PYTHONPATH=archive/tools/geometry-equation node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <신규 plan>` (full; `--full` 옵션은 존재하지 않음) | **1/1 OK**, FAIL 0, SKIP 0 |
| 우선 후보 보유 공식 plan 3개 shallow/full | **각 3/3 OK**, FAIL 0, SKIP 0 |
| `sourceQuote` 원문 12~40자 / `mappedTo` 실제 경로 | **1/1 PASS**(23자) / **6/6 PASS** |
| 정적 두 패널 변·표식·좌표 기하 / 수학 | **1/1 PASS** / **43문항 개별 식 기록** |
| 원본 이미지 경로·Git 추적·파일 존재 / 인라인 `<img>`·`<svg>` | **15/15 PASS** / **0** |
| 신규 SVG 엔진 렌더·PNG 생성 | **NOT_RUN / NOT_RUN — PLAN_ONLY** |
| 학생 PC·모바일 390px·A4·프린트 화면 및 픽셀 비교 | **모두 NOT_RUN — PLAN_ONLY** |
| GitHub Actions·배포·Windows 큐 | **NOT_RUN**(Windows 큐 미사용) |
| `git diff --check` / `git diff --cached --check` | 커밋 직전 별도 수행하여 최종 보고에 실측 |

공식 full lint 실행을 위해 `production/dependency-lock.json`의 해시가 맞는 서체를 작업트리의 **ignored `.tmp` 경로**에 설치하고 `runtime-package-lock.json`의 런타임 패키지를 동일 임시 경로에서 설치했다. 이는 공식 plan lint의 환경 제공이며 렌더/PNG 생성이 아니고, tracked 파일 수정도 아니다. 기존 JS·assets·SVG·엔진·다른 시험지 작업은 보존했다.

## 변경 경계·병합 후 증거

- 이번 변경 대상은 **신규 q13 plan 1, 강남 VISUAL_AUDIT 1, 금당 VISUAL_AUDIT 1, 이 운영 감사 1 = 4파일**. 기존 공식 plan·기출 JS·SVG/PNG·엔진 0 변경.
- 이 문서는 PR 이전의 감사 기록이다. 실제 PR 번호·병합 commit·원격 `main` 파일별 blob SHA와 `git diff --check` 실측값은 커밋/병합 뒤 최종 인계에 기재한다. 머지되지 않은 상태를 `MERGED`로 기록하지 않는다.
