# PLAN_ONLY — 2024 매산여고·강남여고 고2 1학기 중간 확률과통계 유사 (2026-12-01)

## 범위와 기준선

- 저장소 `icefoxtail/AP------`; 작업 기준 `origin/main` **`8708ed2b1be9094a1ada6bc91643356524a1ea97`**. 2026-11-30 병합 보고를 포함해 최신 main을 가져온 뒤, 본 작업 도중 한 번 더 전진한 main을 `--ff-only`로 반영했다. 이 문서는 PR 제안 직전의 사전 감사다.
- 실제 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `typebank-figure-plan-execution.md`, `outcome-method-review.md`, `git-evidence.md` 및 **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `PLANE_FIGURE_v1`, `POLAR_POINT`, `planeMarks.textLabels`, `stat-chart-figure-v1`, `number-line-figure-v1` 계약을 읽어 적용. 공식 plan 위치는 오직 `archive/tools/geometry-equation/production/plans/<stem>/`.
- 첫 후보 두 개의 판정: `24_매산여고_1학기_중간_고2_확률과통계_유사`는 감사와 기존 세 plan이 있으나 **q17-P의 실제 6등분 원판**을 이전 감사가 미지원으로 남겨 신규 작업 1개가 성립해 유지. `25_매산여고_2학기_중간_고2_수학II_유사`는 23문항·46축 감사, 공식 세 plan과 2026-11-30 사이클 감사가 이미 있고 q13-P의 정의역 기능은 현행 계약으로 여전히 미지원이므로 **기완료/ENGINE_CAPABILITY_PENDING으로 이번 범위 제외**.
- 대체 후보 `26_효천고_1학기_중간_고2_확률과통계_유사2`는 처음 새 작업 후보로 보았으나 `origin/main`의 `DRAWN_FEATURE_PARITY_AUDIT.md`, **기존** `q05-solution.plan.json`과 `q17-solution.plan.json`을 최종 Git 트리 검사에서 발견해 **기완료로 배제**. 임시 변경 둘은 원본 blob과 동일하게 복원했으며 해당 시험지에 변경 파일 **0개**.
- 최종 두 번째 후보 `24_강남여고_1학기_중간_고2_확률과통계_유사`: 24문항·48축 기존 감사, 기존 공식 세 plan. 과거 `q11-P` 다각형별 좌석 도식 `ENGINE_CAPABILITY_PENDING`을 현행 `PLANE_FIGURE_v1`로 정적 명세할 수 있어 이번 신규 plan 1개를 작성. **기출 PNG의 육각형·직사각형을 현행 정오각형·정사각형에 재사용하지 않음**.

## 열린 PR·기존 작업 보존

- 작업 시점 열린 PR 검색: **189건**; 변경 파일 열거 **188건 성공, 1건(#956) GitHub diff API 422 응답**, 성공 응답 4,005개 경로/중복 제거 3,823개. 경로를 저장한 188건에서 최종 두 시험지 stem, 기존 plan, 신규 감사 경로에 직접 겹침 **0**. #956은 `PR_DIFF_LISTING_EVIDENCE_DEBT`로 기록하며 미확인을 충돌 없음으로 간주하지 않는다. PR #956은 구버전 CI 큰 diff 때문에 API 목록을 반환하지 않았고 Git fetch head로 존재만 재확인했다.
- 두 시험지의 기존 `VISUAL_AUDIT.md`, 레거시 `<stem>_plans`, Draft, 현행 5개 직접 연결된 SVG, 원본/유사 JS 및 다른 폴더는 변경하지 않는다. 신규 파일은 **각각 q17-P와 q11-P 정식 plan, 그리고 기존 감사를 보완하는 추가 사이클 감사서**뿐이다.
- `q09` 강남여고 사건은 이전 감사의 `CONTENT_CONFLICT_SOURCE`: 현행 도로 그림 간선 동적 계획법 계산 **49**와 JS 정답·해설 **54** 불일치. 신규 plan은 여기를 고치지 않았고 오류를 해소했다고 보고하지 않는다. 이는 별도 문항 콘텐츠 수정/리뷰 대상이다.

## 두 시험지 P/S 독립 감사와 수학 검산

| 시험지 | 문항 | P 독립 | S 독립 | 계산·검증 요지 | 해당 파일 |
|---|---:|---:|---:|---|---|
| 매산여고 확통 유사 | 23 | 23/23 | 23/23 | 기존 감사의 문항별 조합·확률 전체를 현행 JS와 재대조; q17 유리한 순서쌍 12/36=1/3 | 기존 `VISUAL_AUDIT.md`와 이번 `SVG_PRODUCTION_CYCLE_AUDIT_20261201.md` |
| 강남여고 확통 유사 | 24 | 24/24 | 24/24 | q11 원순열 10!/5 ÷ (8!/4)=72; q09 49≠54 소스 충돌 지속; 24문항 각각 별도 수학·축별 표 | 기존 `VISUAL_AUDIT.md`와 이번 `SVG_PRODUCTION_CYCLE_AUDIT_20261201.md` |

두 시험지 **문항 47, 독립 P/S 94축 감사**. EXEMPT는 계산 가능한 글 정보가 충분하다는 뜻이며, 그림 추가 생산 실적에 넣지 않는다. 문제축은 정답·풀이 값을 드러내지 않고 해설축은 수학 관계를 별개로 판정했다. 현행 JS의 새 내용과 충돌할 수 있는 기출 PNG 수치를 옮기지 않는다.

## 신규 capability별 출처·필드·정적 parity

| 정확한 대상 | capability / sourceQuote | sourceConditions → 실존 mappedTo | newVisualInformation 및 정적 근거 | 상태 |
|---|---|---|---|---|
| 매산여고 q17-P | `construction-spike-v1`, `PLANE_FIGURE_v1`; JS 연속 인용 **34자/일치** | `mathPlan.nodes[*].args.angleDeg`, `displaySegments`, `displayCircles`, `planeMarks.textLabels` | 중심·원주·6개 반지름과 60° 간격·각 부채꼴 숫자 1~6. 기존 직접 연결 SVG는 주사위 6×6 표라 현행 발문과 안 맞고, 기출 PNG는 8구획 | **STATIC_FIELD_PARITY_PASS**, 렌더는 `NOT_RUN` |
| 강남여고 q11-P | `construction-spike-v1`, `PLANE_FIGURE_v1`; JS 연속 인용 **28자/일치** | `mathPlan.nodes[*].args.angleDeg/coordinates`, `displaySegments`, `planeMarks.textLabels` | 정확한 정오각형 5변·정사각형 4변, 각 변에 `○ ○` 표식(10석·8석). 현재 기출 그림은 다른 모양으로 재사용 불가 | **STATIC_FIELD_PARITY_PASS**, 렌더는 `NOT_RUN` |

- `sourceConditions` 전체 **6개**, 참조한 JSON 경로 총 **22개**를 실제 객체로 readback해 모두 존재 확인. `newVisualInformation` 각 plan에 두 가지 구체 사유가 있음. 사용자에 의해 금지된 신규 출력 이미지에 대한 픽셀·가독성·`DRAWN_FEATURE_PARITY` PASS를 주장하지 않음.
- 다른 capability를 편의상 잘못 사용하지 않음. 이번 두 신규 plan의 현재 공식 계약 단계에서 필요한 기초 구성요소는 모두 있으므로, 기존 q17-P/q11-P의 *정적 명세 가능 여부*를 재판정. 대조 시험지 `25_매산여고…수학II` q13-P의 제한 정의역은 여전히 `ENGINE_CAPABILITY_PENDING`; 강남여고 q09-S는 `CONTENT_CONFLICT_SOURCE`로 별개 유보. 기존 Draft·계획 판정을 삭제하거나 고쳐 쓰지 않음.
- 현재 직접 연결된 기존 SVG **5개**(매산여고 2, 강남여고 3)를 main blob에서 다시 읽어 `<svg>`/`</svg>` 루트 확인. 2024 매산여고 q17-P의 연결 그림이 원판이 아니라 표라는 사실을 그대로 기록. 실제 SVG 품질 통과는 아님.

## 공식 사전 게이트 / 명시적 비실행

- 검증: `node --check`로 두 시험지 정본 JS **2/2 PASS**. 기존 `production/setup-spikes.mjs`로 공식 full lint의 임시 의존성을 구성하고 고정 폰트 `NotoSansKR[wght].ttf` SHA-256 **`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`** 일치 검증.
- `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <2 new plans>` → **OK 2, FAIL 0, SKIP 0**. 동일 명령에서 `--shallow`을 뺀 full → **OK 2, FAIL 0, SKIP 0**. `git diff --check` 및 원본 JS 비수정·신규 plan 읽기 테스트도 통과. 렌더를 이용한 검사로 확대 해석하지 않는다.
- 아래는 계획 작업의 경계이며 **각각 `NOT_RUN`**: 엔진 개발/수정, 엔진 렌더/복구, 새 PNG 생성, 새 SVG 생성, 기존 PNG/SVG 수정, 유사 시험 JS의 `image`·`solutionImage` 연결, 학생용 PC 화면, 모바일/390px, A4, 인쇄, 배포. 실제 새 SVG를 보지 못했으므로 두 plan의 `DRAWN_FEATURE_PARITY`와 학생 가독성/색·자리 배치도 **NOT_RUN**. 기존 자산 정적 점검만 실행.
- PR 변경 계획: 신규 **JSON 2 + 추가 감사 Markdown 3 = 총 5파일**, 기존 파일 수정 0. 최종 원격 병합/신규 blob SHA는 PR 작업 후 **별도 실제 원격 readback**으로 검증해 인계할 것. 미검증 상태를 PASS로 예약하지 않음.
