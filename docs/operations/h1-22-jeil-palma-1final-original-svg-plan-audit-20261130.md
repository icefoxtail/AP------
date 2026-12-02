# 고1 2022 제일고·팔마고 1학기 기말 기출 SVG production plan 감사 (2026-11-30)

## 대상 선정 및 보호

- **PLAN_ONLY, 정확히 두 시험지:** `archive/exams/original/high/h1/1final/22_제일고_1학기_기말_고1_기출.js`(22문항, 공통수학1), `22_팔마고_1학기_기말_고1_기출.js`(22문항, 수학(상)). 2022 복성고·순천여고는 PR #3812, 병합 `1582b2dbe648dc139fe4577ff1b42d908b17c166` 완료로 재작업 0.
- 착수 시 원격 `main` **`13490a59a0fc6554a1713139ad803548abd20c29`**. 열린 PR **143/143**의 제목·본문 및 변경 파일을 전수 열람: 변경 파일 경로 **3,709개(고유 3,561개)**; 두 stem의 시험지 JS·이미지·공식 plan 및 본 감사서 직접 충돌 **0**. 최신 main의 두 공식 plan 폴더·정확한 기완료 감사서 0. Windows 큐 접근 0.
- 현재 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `typebank-figure-plan-execution.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 **number-line-figure-v1 SET/RESULT 허용 필드·sourceConditions 계약**을 확인.
- 변경 파일 **5개**: 각 시험지 공식 `production/plans/<stem>/`의 실행형 JSON 1개와 `VISUAL_AUDIT.md` 1개, 운영 감사서(이 문서) 1개. 기존 JS·PNG·SVG·레거시·엔진·다른 작업 변경 **0**.

## P/S 독립 전수 감사 및 원문·기존 그림 대조

| 시험지 | 문항 / P+S축 | P REQUIRED(기존 PNG) | P EXEMPT | S BENEFICIAL(기존 SVG) | S BENEFICIAL(신규 plan) | S EXEMPT |
|---|---:|---:|---:|---:|---:|---:|
| 제일고 | 22 / 44 | 2 | 20 | 20 | 1 | 1 |
| 팔마고 | 22 / 44 | 0 | 22 | 15 | 1 | 6 |
| **합계** | **44 / 88** | **2** | **42** | **35** | **2** | **7** |

- **문항별 P/S 88/88축** 서로 독립 판정, 미판정 0. [제일고 22행](../../archive/tools/geometry-equation/production/plans/22_제일고_1학기_기말_고1_기출/VISUAL_AUDIT.md), [팔마고 22행](../../archive/tools/geometry-equation/production/plans/22_팔마고_1학기_기말_고1_기출/VISUAL_AUDIT.md)에 원문 조건·교육적 이유·독립 대수·기하 검산을 번호별 기록.
- 현재 문항의 정답·해설과 독립 계산 **44/44 일치, 확인된 CONTENT_CONFLICT 0**. 이 판정은 문항의 현재 계산·조건에 대한 정적 품질 대조이며 원본 시험지 자체의 전면 재편집이 아님.
- 현행 JS가 가리키는 자산 **37/37 존재**(P PNG 2, S SVG 35). 기존 SVG **35/35 XML 파싱 성공**, `<title>`·`<desc>` 포함 **35/35**. SVG title/설명은 현행 풀이의 대상·중요 좌표와 대조; 기존 SVG의 실제 화면 출력/픽셀 패리티는 이 작업에서 검사하지 않았다.
- 제일고 q09 PNG 실제 시각 대조: A(2,3), B(8,−5), C(−2,0), D∈BC 및 A 이등분 각 표시. 제일고 q18 PNG 실제 시각 대조: 원점 중심 반지름 4, 제2사분면 점 P의 양의 기울기 접선. **두 원본 PNG 모두 보존**. 팔마고 문제 슬롯은 기존 그림 참조 0개로, 발문만으로 조건이 완결됨.
- 신규 plan **S축 2개**만 만들었으며 문제용 그림 정답·해설 선공개는 0. 기존 학생용 `solutionImage`에 신규 plan 결과를 가짜로 연결하지 않았다.

## 실행형 계획·원문 근거·정적 패리티

| 시험지 qid/축 | capability·핵심 시각 정보 | sourceQuote 원문 정확 일치 | 조건·경로 | shallow | full | 정적 패리티 |
|---|---|---|---|---|---|---|
| 제일고 **q02 S** | `number-line-figure-v1`: 농도 ≥8%에서 x≥200, ≤12%에서 x≤400, RESULT `[200,400]` | solution 연속 19자 | 3조건, mappedTo 8/8 | PASS | PASS | PASS |
| 팔마고 **q11 S** | `number-line-figure-v1`: 매출 증가 ≥8%에서 `(x−20)(x−80)≤0`, SET x≥20·x≤80, RESULT `[20,80]` | solution 연속 21자 | 3조건, mappedTo 6/6 | PASS | PASS | PASS |

- 두 `sourceQuote`는 각 시험지 `VISUAL_AUDIT.md`에 정확 문자열로 보존. 정본 capability의 최상위 허용 필드에 `sourceQuote`가 **없으므로**, 추가하면 `NUMBER_LINE_FIGURE_PLAN_INVALID`가 되는 JSON에 넣지 않음. 인용 정확성은 실제 JS `solution.includes(quote)`로 **2/2 참**을 실행 확인.
- JSON 파싱 **2/2**. `sourceConditions` 6/6, `mappedTo` 실제 JSON 경로 **14/14 존재** 및 조건 의미와 대응, `caption`·`accessibilityDescription`·`newVisualInformation` 2/2.
- **DRAWN_FEATURE_PARITY 정적 PASS 2/2:** 원문에서 다시 계산한 경계 200·400, 20·80를 각 SET의 CLOSED 경계값과 비교; 상한·하한 반직선 방향, RESULT 행, 매핑 경로, 접근성 설명 필드를 별도 Node 검사로 대조. 이는 최종 SVG의 위치·글자 겹침·실물 가독성 검사 결과가 아님.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <두 plan>`: **OK 2/2, FAIL 0, SKIP 0**. 공식 `plan-lint.cjs --json <두 plan>`(full): **OK 2/2, FAIL 0, SKIP 0**(각 512×434). 초기 sparse checkout의 `ERR_MODULE_NOT_FOUND`/master table 누락은 필요한 현행 의존 파일을 체크아웃으로 확보한 후 최종 명령을 재실행해 통과했으며, 실패를 PASS로 적지 않았다.
- ENGINE_CAPABILITY_PENDING **0**. 별도 엔진 수정을 하지 않았으며 계산하지 않은 좌표·표시 기능을 임의로 주장하지 않음.

| 작업 경계 | 실제 상태 |
|---|---|
| 신규 SVG 엔진 렌더·신규 PNG 생성 | **NOT_RUN** — 사용자 PLAN_ONLY |
| Chromium·PC·390px 학생 화면·A4 | **NOT_RUN** — 사용자 PLAN_ONLY |
| 신규 SVG 게시·학생용 JS 이미지 연결 | **NOT_RUN** — PLAN_ONLY |
| 기존 SVG 학생 실물·픽셀 패리티 | **NOT_RUN** — XML·메타 정적 확인과 구별 |
| GitHub PR·정상 병합·원격 파일별 Git blob | 실제 GitHub 응답을 별도 확인하여 최종 보고; 감사서의 사전 계획 자체로 병합 완료를 선언하지 않음 |

## 다음 사이클 예비 후보 — 이번에는 제작하지 않음

1. `archive/exams/original/high/h1/1final/22_효천고_1학기_기말_고1_기출.js` — 착수 기준 22문항, P 참조 0·S 참조 18.
2. `archive/exams/original/high/h1/1final/21_강남여고_1학기_기말_고1_기출.js` — 착수 기준 27문항, P 참조 4·S 참조 17.

두 후보는 이번 원격 main의 정확한 기존 공식 plan/완료 감사 일치 0, 열린 PR 143건의 변경 경로에서 직접 충돌 0. **다음 사이클 착수 때 다시 최신 `main`·열린 PR 전체·기존 감사/plan·원본 JS를 확인하고 충돌/기완료 시 교체**한다. 이번 사이클 세 번째 시험지 제작 0.
