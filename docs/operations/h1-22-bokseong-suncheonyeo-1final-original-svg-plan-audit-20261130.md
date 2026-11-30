# 고1 2022 복성고·순천여고 1학기 기말 기출 SVG production plan 감사 (2026-11-30)

## 선정과 보호 범위

- **PLAN_ONLY, 정확히 두 시험지:** `archive/exams/original/high/h1/1final/22_복성고_1학기_기말_고1_기출.js`(22문항)와 `22_순천여고_1학기_기말_고1_기출.js`(23문항). 기존 2022 매산고·매산여고는 PR #3805, 병합 `ce4607a4ac1581c8bf2ae90af717d7d443a2f68e`로 완료, 재작업 0.
- 착수 시 최신 원격 main `83d10bcd8febafb899f9cbc8b195560600d986b2`. 열린 PR **142/142**의 실제 변경 경로 총 **3,695개**를 직접 조회했고 두 stem의 JS·연결 자산·공식 plan 폴더 및 이 감사서와 직접 경로 충돌 **0**. 새 PR 작성/병합 직전 원격 main·열린 PR 재확인 필요.
- 공식 `production/plans/<stem>` 디렉터리 및 정확한 완료 감사서 없음(착수 SHA에서 확인). 본 사이클 추가 대상 이외 시험지 제작 0. Windows 큐 접근 0.
- 현행 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md` 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `number-line-figure-v1`·`construction-spike-v1/SOURCE_COORDINATE_AXES_v1` 계약에 따라 수행.
- 변경 대상 **신규 실행형 JSON 2 + 시험지별 VISUAL_AUDIT.md 2 + 본 감사서 1 = 5파일**. 기존 시험지 JS·원본 PNG·SVG·레거시·엔진·다른 라인은 변경 0. 원본 학습 내용 변경 0.

## 전 문항 P/S 분리 감사와 수학 대조

| 시험지 | 문항/축 | P REQUIRED(기존 PNG) | P EXEMPT | S BENEFICIAL(기존 SVG) | S BENEFICIAL(신규 plan) | S EXEMPT | 신규 plan |
|---|---:|---:|---:|---:|---:|---:|---:|
| 복성고(2022) | 22 / 44 | 1 | 21 | 14 | 1 | 7 | 1 |
| 순천여고(2022) | 23 / 46 | 4 | 19 | 21 | 1 | 1 | 1 |
| **합계** | **45 / 90** | **5** | **40** | **35** | **2** | **8** | **2** |

- **P/S 90/90축 독립 판정, 미판정 0**. 판정 사유와 독립 수학 계산은 [복성고 22행](../../archive/tools/geometry-equation/production/plans/22_복성고_1학기_기말_고1_기출/VISUAL_AUDIT.md), [순천여고 23행](../../archive/tools/geometry-equation/production/plans/22_순천여고_1학기_기말_고1_기출/VISUAL_AUDIT.md) 참조.
- 수학 검산: **44/45문항 기존 답/해설과 대조 결과 모순 없음, 1/45 CONTENT_RISK**. 순천여고 **q04**는 발문 `k∈ℝ`, `y=3x±k`에서 실제 해 `k=±2√10`인데 기존 ③과 해설은 양수 대표값만 선택한다. 보기의 양수 단독 구성은 k>0이라는 조건을 대신하지 못한다. **JS 수정 금지 범위**이므로 별도 내용 수리 항목으로 보존; 이 1건을 PASS에 포함하지 않음.
- 기존 참조 **40/40 존재**: P PNG 5·S SVG 35. 원본 PNG 5건은 실제 픽셀에서 삼각형·좌표 그래프·선분·직각·점 배치를 확인, 발문과 원시 정보 일치. SVG 35건은 정적 XML과 `<title>`·`<desc>` **35/35** 존재를 확인. 이 검사는 실제 SVG 렌더·학생 화면 검수 PASS가 아님. PNG 5건은 JS `imageAlt`·`imageCaption`이 비어 있음(후속 접근성 개선; 본 PR에서 원본 JS 변경 금지).
- 신규 plan의 P축 정답/풀이 선노출 **0**. 두 신규 계획 모두 **S축 전용**이며 이번에는 실제 JS `solutionImage`에 연결하지 않음.

## 신규 공식 plan·실제 검증

| 시험지 / qid·축 | capability·실제 그리는 핵심 | 원문·정적 조건 | shallow | full | 정적 패리티 |
|---|---|---|---|---|---|
| 복성고 q06 S | `number-line-figure-v1`, SET x>4(4 OPEN), SET x≤5(5 CLOSED), RESULT 교집합 정수점 5 | JS 정확 인용 `$4<x\\le5$이다.`는 **VISUAL_AUDIT**에 보존(이 capability는 최상위 `sourceQuote`를 거절). sourceConditions 3·mappedTo 8 실제 경로 | **PASS** | **PASS** | **PASS** |
| 순천여고 q01 S | `construction-spike-v1`, A(−1,1)→H(−1,5)→B(2,5), 세 변 4·3·5, H 직각 | plan `sourceQuote` JS `solution` 연속 정확 포함. sourceConditions 3·mappedTo 10 실제 경로 | **PASS** | **PASS** | **PASS** |

- JSON 파싱 **2/2**, 원문 연속 인용 **2/2**, sourceConditions **6/6**, mappedTo 실재 및 의미 **18/18**, `caption`·`accessibilityDescription`·`newVisualInformation` **2/2**.
- **DRAWN_FEATURE_PARITY 정적 2/2 PASS**: q06의 부등식 경계·닫힘·정수 5를 독립 부등식 계산과 비교하고, q01의 실제 파생점 (2,5), AB=5, AH=4, HB=3, A−H와 B−H의 내적 0을 계산해 그려지는 필드에 존재함을 확인. 이 판정은 실제 조판 결과의 표시·위치 판정이 아니다.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <2 plans>`: **OK 2/2, FAIL 0, SKIP 0**.
- 공식 `plan-lint.cjs --json <2 plans>`(full): **OK 2/2, FAIL 0, SKIP 0**. 최초 sparse-checkout에서는 모듈 누락으로 실행 차단, 이어 q01에는 정식 NotoSansKR 글꼴 부재. 저장소 의존 디렉터리를 복원하고 현행 `production/setup-spikes.mjs`로 고정된 Python/Node/폰트 의존성을 설치한 뒤 최종 두 plan을 전부 재실행해 통과. 최초 실패를 PASS로 간주하지 않음.
- `ENGINE_CAPABILITY_PENDING`: **0**. 엔진 렌더의 라벨 겹침 여부는 아직 알 수 없음.

| 실행 범주 | 이번 사이클 결과 |
|---|---|
| 실제 엔진 SVG 렌더 / 신규 PNG | **NOT_RUN** — 사용자 PLAN_ONLY |
| Chromium·PC·390px 학생 화면·A4 인쇄 | **NOT_RUN** — 사용자 PLAN_ONLY |
| 신규 SVG 게시·학생 JS 연결 | **NOT_RUN** — PLAN만 작성, 운영 그림 게시와 분리 |
| GitHub PR·병합·원격 blob readback | **외부 실행 완료 보고에서만 실측** — 이 감사서 자체를 병합 증빙으로 쓰지 않음 |

## 다음 사이클 예비 후보(이번에는 미착수)

1. `archive/exams/original/high/h1/1final/22_제일고_1학기_기말_고1_기출.js` — 22문항.
2. `archive/exams/original/high/h1/1final/22_팔마고_1학기_기말_고1_기출.js` — 22문항.

착수 당시 main의 두 후보에 대한 정확한 공식 plan/완료 감사 일치 **0**, 열린 PR 142건의 실제 변경 파일에서 두 stem 충돌 **0**. **다음 착수 시 최신 main·열린 PR 전체로 재확정**하고 이미 완료되었거나 충돌하면 대체. 세 번째 시험지 제작은 이번 사이클에서 하지 않음.
