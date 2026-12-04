# 고1 2022 복성고·순천여고 2mid 기출 — SVG production PLAN_ONLY 1사이클 감사 (2026-12-01 KST)

## 선정과 최신 원격 중복·충돌 확인

- 기준 `origin/main` 출발 SHA: `b68abe3ad25401e42ce6111a4f404c76950dac43`. 직전 #4024(2021 팔마고·효천고)와 #4030(2022 강남여고·금당고)는 GitHub에서 **MERGED** 확인; 그 작업의 신규 9파일은 재작성하지 않았다.
- 선택 정확히 두 시험지: `archive/exams/original/high/h1/2mid/22_복성고_2학기_중간_고1_기출.js`(blob `82e7c25e4965da14bc16c9b184b80a148187d648`), `.../22_순천여고_2학기_중간_고1_기출.js`(blob `ec21cfda6b11994084ba45cd2a5cdc839b54d6d8`). 각각 **22문항/44축, 23문항/46축**. 전체 **45문항/90 P/S축**. 원본 JS의 모든 id·content·answer·solution 확인. 순천여고 q22의 `수학(상)`은 나머지 `수학(하)`와 혼재된 그대로 보존했다.
- `main`에서 두 정확한 stem의 `production/plans/<stem>/` 파일은 모두 **0**; 다른 학기·유사·레거시 `_plans` 및 시험지 자산/4-slot과 혼동하지 않음. 기존 같은 stem 운영 감사서도 없음. `docs/operations/h1-22-gangnam-geumdang-2mid-original-svg-plan-audit-20261201.md`는 다음 타깃 제시만 하고 있다.
- GitHub의 열린 PR **198건**, #956 외 **197건의 실제 변경 파일명 4,080경로(고유 3,898)** 조회. 두 원본·정확한 production plan 폴더·이번 운영 감사서에 직접 중복된 경로 0. #956의 실제 changed-file API는 `422 / diff not_available`이므로 **`EVIDENCE_DEBT / OPEN`** 유지, 전체 충돌 0이라는 허위 선언 금지.
- 작업은 `main`이 아닌 격리된 `plan/h1-22-bokseong-suncheonyeo-2mid-planonly-20261201` 작업용 worktree에서만 작성. 기존 Draft·OPEN·다른 작업자 브랜치는 변경하지 않는다.

## 정본과 P/S 전수 독립 감사

- 실제 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{common,visual-svg,outcome-method-review,git-evidence,typebank-figure-plan-execution}.md` 및 **현행** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 좌표 작도/`SOURCE_LINE`/`SOURCE_POINT`/`hiddenPointNames`·출처 매핑 계약 확인. 스킬 요약을 계약 대신 사용하지 않았다.

| 시험지 | 문항/P+S축 | KEEP | 신규 PLAN | EXEMPT | 기존 문제 PNG | 기존 해설 SVG |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 22 복성고 | 22 / 44 | 18 | 1 (`q04-S`) | 25 | 5 | 13 |
| 22 순천여고 | 23 / 46 | 20 | 0 | 26 | 4 | 16 |
| **합계** | **45 / 90** | **38** | **1** | **51** | **9** | **29** |

- P축 합계 KEEP 9/EXEMPT 36, S축 합계 KEEP 29/PLAN 1/EXEMPT 15: 두 분모 각각 45. 단일 qid마다 문제/해설을 독립 기술한 22+23행은 각 `production/plans/<stem>/VISUAL_AUDIT.md`에 있다. `EXEMPT`는 추가 그림을 만들지 않는 교육적 이유이지 검사 불능의 대용이 아니다.
- 기존 연결 PNG 9/9 경로·비어 있지 않은 실제 PNG signature 확인; 복성 q04·q19와 순천여 q02·q07·q09는 기존 파일을 읽어 조건/점 연결을 대조. 기존 연결 SVG 29/29 실제 존재, XML parser 29/29, SVG 루트 `role="img"`, 비어 있지 않은 `<title>`·`<desc>` 모두 **29/29**. **이 검사는 기존 SVG의 실제 수학 도형값·화면 픽셀 패리티 PASS가 아니며, 렌더·학생 화면은 NOT_RUN**.
- 문항별 독립 계산과 반례 검산: 복성 q11 `k>0`인 두 교점 원점대칭, q13 거리 `√2/3`, q15 `a=3, b=5`, q17 `a=-3,b=2`, q18 `-1<a<2`, q19 주기 3, q20 서로 다른 근 -2·1, q21 약수 후보 6/10/12/18/20의 `A-B` 합 4/11/20/31/35 및 최종 k 합 48, q22 `k=87/16`. 순천여 q03 성공 후보 x=-1, q04 포함배제 a=42/b=12, q09 역순환 4, q11 일대일대응 5! 전수열거에서 조건부 유일해 `f=(5,1,4,2,3)`, q12 최소 a=7, q14 세 근→7개, q17 최솟값 a=-2, q18 다섯 해 합 5, q19 최대 넓이의 변 4·3, q20 정수 높이별 점 2+2+3+2=9, q22 계수 (-3,0,2), q23 `a=-4,b=1`. 나머지 qid도 감사 표의 발문·정답·풀이와 별도 비교했다.

## 신규 정식 제작 plan과 실제 검증

- 단일 신규 `production/plans/22_복성고_2학기_중간_고1_기출/q04-solution.plan.json`: 문제용 `q04.png`를 그대로 두고, 해설용 좌표 작도에서 보기 ①의 다섯 점 `(1,1),(2,2),(2,4),(3,1),(4,3)`과 검사 직선 `x=2`를 실물 필드 `mathPlan.nodes`/`displayPoints`/`displayLines`로 표현. 점의 임의 이름은 `hiddenPointNames`로 숨김. 수직선에 놓인 점은 정확히 `(2,2),(2,4)` 두 개. 문제 그림에 정답을 노출하지 않음.
- `construction-spike-v1`, `SOURCE_COORDINATE_AXES_v1`, `SOURCE_POINT` 5, `SOURCE_LINE` 1, `lineLabels` 1. 풀이의 정확한 33자 `sourceQuote` **1/1 PASS**(허용되는 top-level 필드), `sourceConditions` **2/2**, 실존 `mappedTo` **13/13**, `newVisualInformation` **2/2**. 좌표를 원문 보기에서 독립 추출하고 선의 방정식으로 교차 여부를 별도 계산한 **`DRAWN_FEATURE_PARITY_STATIC` 1/1 PASS**. 실제 렌더 후 선·점 관측은 NOT_RUN.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs ... --shallow --json` **1/1 PASS**, `--json` 공식 **full 1/1 PASS**. 공식 `setup-spikes.mjs`로 잠금 npm/pip·고정 NotoSansKR 글꼴 설치 성공(`INSTALLED`), Chromium 설치/실행·렌더 없음.
- 관련 비렌더 Node 테스트: `author-guide.test.mjs`(3), `plan-lint-notes.test.mjs`(7), `construction-node-fields.test.mjs`(4), `hidden-point-coordinates.test.mjs`(8) = **22/22 PASS**. 현행 두 JS `node --check` **2/2 PASS**. 작업 파일 JSON.parse PASS, PNG signature 9/9, SVG XML/접근성 구조 29/29.
- 신규 파일 **4개만**: 두 `VISUAL_AUDIT.md`, 복성 q04-S 공식 plan JSON, 본 운영 감사서. 기존 JS·PNG/SVG·확장 메타/4-slot·레거시 계획·엔진·다른 PR 경로 변경/삭제 0. `git diff --check`/`git diff --cached --check`와 원격 병합 후 blob SHA는 별도 Git 단계 결과로 기록한다.

## 진행 제한·OPEN·후속 두 시험지

- **모두 NOT_RUN**: Chromium 의존 테스트, 렌더·복구·SVG/PNG 생성, 공식 실제 렌더 그림의 `DRAWN_FEATURE_PARITY`, JS 이미지 연결, 학생 화면·모바일·A4·인쇄·출고·배포 및 엔진 개발·수정. PLAN_ONLY Git 병합은 학생용 시각 자료 출고와 다르다.
- 종전 #956 `EVIDENCE_DEBT`, 복성고 q16-S 정적 패리티/엔진 범위 OPEN, 효천고 q14-S·q15-S, 2021 효천고 q13-S `STATIC_PARTIAL`, 매산고 q20-S 및 기존 미완료 Draft/OPEN/타 라인은 이 4파일 PR로 수정·종결하지 않는다. 순천여 q07의 가는 스캔 획은 렌더/학생 가독성 검사가 없으므로 실물 품질 PASS라고 판정하지 않는다.
- 다음 후보 **정확히 2시험지**: `22_매산고_2학기_중간_고1_기출.js`(20문항/40 P/S축)와 `22_제일고_2학기_중간_고1_기출.js`(22문항/44 P/S축), 합계 예상 **42문항/84축**. 현재 main에 두 JS가 있으며 정확한 공식 plan 폴더 0개, 조회 가능한 197개 열린 PR 경로와 직접 중복 0. 다음 착수 시 fresh main·열린 PR의 실제 경로·기존 감사·공식 plan 재검사 및 충돌/완료 시 적격 대체 필수.
