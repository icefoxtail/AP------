# 2020 매산여고·순천고 고1 2학기 중간 원본 SVG production PLAN_ONLY 1사이클 — 2026-12-01

## 최신 main·원본·소유 경로

- 착수 `origin/main` **`851f44eb73d3c785b55cb0d65b16c4f187eb2c7a`** (fresh partial clone). 직전 [PR #4005](https://github.com/icefoxtail/AP------/pull/4005) **MERGED**, merge commit `a262dba2a416c70356fb8b1873e28a61ff5e5586`를 GitHub PR에서 직접 확인했다. 제출 직전 main은 **`78f7dd22e155a0e6006a35c534fcc34383b905ad`**로 1파일(`.archive-meta-register/auto/writer-state.json`)만 이동하여 두 exact stem·자산·감사 경로와 직접 충돌 0, 전용 브랜치는 fast-forward 완료.
- 우선 요청한 **정확히 두 시험지**, 경로 `archive/exams/original/high/h1/2mid/20_매산여고_2학기_중간_고1_기출.js`(22문항·44축) 및 `archive/exams/original/high/h1/2mid/20_순천고_2학기_중간_고1_기출.js`(21문항·42축)만 처리. 두 JS의 id는 각각 1~22, 1~21 중복 없이 존재한다.
- `standardCourse` 현행 값은 매산여고 **수학(상) 8 / 수학(하) 14**, 순천고 **수학(상) 14 / 수학(하) 7**로 혼재한다. 과목을 임의 통일하거나 JS·4-slot·메타를 바꾸지 않았다. 레거시 `_plans`·메타 슬롯은 공식 `production/plans/<exact stem>/`과 별개다.
- 두 exact stem의 기존 공식 plan·VISUAL_AUDIT.md는 **0/0**. 기존 운영 감사 중 2025학년도 제일고·효천고, 2019 팔마고·2020 매산고 등 이미 처리한 정확한 다른 stem은 건드리지 않았다.
- 적용 지침: 실제 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 수직선·집합 capability 및 최상위 schema를 읽었다. 사용자의 렌더 금지 `PLAN_ONLY`가 이번 작업의 고정 범위다.
- 열린 PR **188건** 제목·본문과 실제 changed filenames 전건 조회 시도. **187/188 파일 조회 성공**, 경로 총 **4,004개/고유 3,822개**. 현재 두 JS·기존 이미지·신규 정확한 plan/audit/운영 문서 경로의 직접 중복 **0건**. **PR #956은 GitHub changed-files 422**(`diff is taking too long to generate`)라 그 경로만 `EVIDENCE_DEBT/OPEN`, 경로 충돌 없음으로 단정하지 않는다. #1985 등 타 시험지/4-slot 경로, 기존 Draft를 보존한다.

## 전 문항 문제 P / 해설 S 독립 판정

| 시험지 | 문항/축 | P 기존 PNG / EXEMPT | S 기존 SVG만 / 새 BENEFICIAL / EXEMPT | S 실제 기존 SVG 연결 |
|---|---:|---:|---:|---:|
| 2020 매산여고 | 22 / 44 | 3 / 19 | 10 / **4** / 8 | 10 (새 q12·q14·q16·q18-S는 미연결) |
| 2020 순천고 | 21 / 42 | 2 / 19 | 20 / **1** / 0 | 21 (q10-S는 기존 SVG에 새 plan 보완) |
| **계** | **43 / 86** | **5 / 38** | **30 / 5 / 8** | **31** |

- 각 exact stem의 `VISUAL_AUDIT.md`에는 **43개 qid 전부의 P와 S를 독립 판정**하고, 교과값·주어진 조건·개별 EXEMPT 이유·결정적인 수학 풀이를 한 행씩 적었다. S에 기존 SVG가 있더라도 새 정보가 가치 있는 순천 q10은 BENEFICIAL 보완으로 집계하고, 실제 연결 S의 전체 수 31은 별도로 유지한다.
- 별도 **독립 SymPy/정수·유한집합/논리 검산 43/43 PASS**. 전 문항마다 발문에서 도출되는 식·참거짓·값을 다시 계산한 1개 이상의 식/반례/원소 검사가 통과했다(매산여고 22, 순천고 21). `node --check` 원본 2/2 PASS. 이는 실제 생성 SVG의 그림·시각품질 검증과 다르다.
- P PNG **5/5** 실재·PNG signature·IHDR: 매산 q3 350×255, q4 440×470, q13 460×480; 순천 q13 540×470, q20 315×370. S SVG **31/31** 실재·XML 파싱·루트 `role=img`·비어 있지 않은 title/desc. **SVG 내장 raster `<image>` 7개**: 매산 q1 2개·q13 2개, 순천 q14 2개·q16 1개. 태그 존재는 확인했으나 실제 이미지/픽셀 의미·원본 화소 대조는 NOT_RUN.
- 원본 시험지 PDF·스캔을 다운로드하여 바이트/시각적으로 대조한 것은 아니므로 그 부분은 **EVIDENCE_DEBT**. 현재 JS·수학·기존 연결 정적 정보에 대한 확인 결과와 구분한다.

## 신규 제작 가능 공식 plan — 5개 모두 solution 축

| 정확한 stem/qid | capability | 새 도형 필드로 보이는 정보 |
|---|---|---|
| 매산여고 `q12-solution.plan.json` | `number-line-figure-v1` | `a∈[1/2,2)`의 **CLOSED/OPEN** 대조: r→p는 참, q→p는 거짓 |
| 매산여고 `q14-solution.plan.json` | `number-line-figure-v1` | `k=8` 경계 사례에서 p `[-8,8]`, q `[2,8]` 두 줄·오른쪽 CLOSED 끝점 일치, q⊂p |
| 매산여고 `q16-solution.plan.json` | `set-diagram-figure-v1` / VENN | P·Q **disjoint**와 P 밖의 Q 영역 색칠; `P^c∩Q=Q` 관계 |
| 매산여고 `q18-solution.plan.json` | `set-diagram-figure-v1` / VENN | 유효 `a=-2`의 A-only `{2}`, 교집합 `{5}`, B-only `{-3,10}` 및 대칭차 두 영역 색칠 |
| 순천고 `q10-solution.plan.json` | `number-line-figure-v1` | `k<5`의 왼쪽 무한 반직선과 k=5의 **OPEN** 퇴화 경계(기존 단일 원 예시 보완) |

- 실제 최신 GUIDE capability 계약에서는 **number-line/set-diagram 최상위 `sourceQuote`가 금지**되어 5/5 **의도적으로 미기재**. 허용되는 다른 capability의 12~40자 인용 계약을 이 schema에 강제하지 않았다. `sourceConditions` **11항**, `mappedTo` 실제 JSON 경로 **17/17**, `newVisualInformation` **10항**을 독립 순회 검사했다. 문자열 `caption`·`accessibilityDescription`은 모두 채웠으며 필드 실재·수학 결과는 아래 정적 모델로 재검증했다.
- q12와 순천 q10의 끝점 상태, q14의 두 구간과 경계, q16의 `DISJOINT` 및 Q 선택 음영, q18의 각 원자 영역·색칠을 `solveNumberLineFigure`·`solveDiagram` 모델에서 **5/5 정적 PASS**. q16에 그려지지 않는 빈 교집합을 별도 숫자·원소로 채우지 않았다. 이 정적 PASS는 생성 SVG의 DRAWN_FEATURE_PARITY PASS가 아니다.
- 새 **ENGINE_CAPABILITY_PENDING 0**: 다섯 plan은 현행 지원 capability로 실제 lint/정적 모델이 통과한다. 렌더 이후의 라벨 간격·획·내장 raster·휴대폰 가독성은 판정하지 않았고 미완료 OPEN이다.

## 검사 증거·범위 격리

| 실행 항목 | 결과 |
|---|---|
| 현행 JS `node --check` | **2/2 PASS**, id 43개 중 해당 파일 내 중복 0 |
| SymPy·원소·명제 조건 독립 검산 | **43/43 PASS** (각 문항 1그룹 이상, 형식증명·픽셀 검수와 구분) |
| 공식 production `ops/claude-batch/plan-lint.cjs --shallow` | **5 OK / 0 FAIL / 0 SKIP** |
| 공식 production `ops/claude-batch/plan-lint.cjs` full | **5 OK / 0 FAIL / 0 SKIP** |
| 관련 비렌더 `node --test archive/tools/geometry-equation/tests/plan-lint-notes.test.mjs` | **7/7 PASS**, FAIL 0, SKIP 0 |
| 소스조건 경로·정적 엔진 모델 | **11 conditions / 17/17 mappedTo / 10 visual notes / 5/5 model PASS** |
| 정적 기존 이미지 | P PNG **5/5**; S SVG **31/31** (XML·role/title/desc), embedded raster 7개 실물 패리티 NOT_RUN |
| `git diff --check` 및 `git diff --cached --check` | 커밋 직전에 실행·결과 확정; 변경은 **5 plan JSON+2 VISUAL_AUDIT.md+이 운영 감사 1 = 8개 새 텍스트 파일**만 |

**명시적 NOT_RUN:** 엔진 개발·수정, 공식 또는 임의 렌더·복구, 신규 PNG/SVG 생성·교체, JS 그림 연결, 학생 PC/모바일/390px·A4/PDF·인쇄·배포, 신규 SVG의 실제 `DRAWN_FEATURE_PARITY`/픽셀 패리티. `PLAN_ONLY / RENDER_NOT_RUN`으로 유지한다. 실물에서 빠진 선·라벨·접점 여부를 정적 구조 검사로 대신 PASS 처리하지 않는다.

## OPEN 보존·다음 후보·병합 조건

- **#956 변경 파일 조회 422/EVIDENCE_DEBT OPEN** 유지. **2019 복성고 2mid q16-S `STATIC_PARITY_OPEN`**: 기존 SVG의 ㄱ 행 원명제/역 표기가 뒤집히고 title/desc 누락; 원명제·역·대우를 3열로 나란히 보여 주는 표는 `ENGINE_CAPABILITY_PENDING`. 금당 q18-S, 복성 q17/q19-S, 2022 효천 q14-S와 2020 순천고 1mid 등의 누적 OPEN/드래프트 및 직전 #4005 신규 4해설 plan의 렌더·연결 OPEN을 계속 보존한다. 이번 다섯 plan도 미렌더·미연결 **OPEN**.
- **다음 사이클 우선 후보(미착수)**: `archive/exams/original/high/h1/2mid/20_제일고_2학기_중간_고1_기출.js`(22문항·44축·P 0/S 3)와 `archive/exams/original/high/h1/2mid/20_효천고_2학기_중간_고1_기출.js`(22문항·44축·P 0/S 6). 현재 두 exact stem의 공식 production plan/기존 별도 감사 0, 187건 조회 성공 OPEN PR에서 stem 직접 변경 경로 0. **후속 실행 시 최신 main·전체 열린 PR·원문·자산을 다시 조회하고 충돌/기완료 시 대체**할 것.
- PR 제출 직전 최신 main SHA·파일 8개 직접 충돌, `git diff --check`와 staged diff를 재확인한다. 보호 규칙을 우회하지 않고 검증/권한이 충족될 때만 정상 plan PR을 병합한다. 병합 후 새 8파일별 **원격 main blob SHA**를 로컬 SHA와 1:1 대조하며 실패는 OPEN으로 인계한다.
