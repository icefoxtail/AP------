# 중등 유사 SVG PLAN_ONLY — 이수중 2023·풍덕중 2022 중2 2final 1사이클

## 선정·충돌 / 범위

- 확인한 원격 `main`: `8f0591846da04d5e4bf3190c62852a031762ca52` (2026-11-30, #3953 merge). **직전 #3953의 삼산중 2025·금당중 2023, 신규 8개 파일**은 병합·원격 blob 8/8 완료 보고를 존중하여 이번 변경 대상에서 제외한다.
- 열린 PR **189건**의 번호를 원격 API에서 재수집한 뒤 실제 changed-file endpoint를 **189회** 조회. **188 PR의 경로 4,004개**를 확인했고, 두 대상 JS/기존 자산/공식 plan 폴더/신규 감사 경로와 일치하는 변경 경로는 **0개**. 단 `#956`은 GitHub API **422 `diff_not_available`**라 변경 경로 조회 자체가 불가했다. 제목/본문을 파일 경로 증거로 대체하지 않으며, '무충돌'은 조회 가능한 188 PR에 한정한다.
- 별개의 중3 2final 이슈 `#1862`(2025 신흥중, Draft)·`#1893`(2025 풍덕중)은 여전히 열려 있다. 두 PR의 후보 메타/실제 RPM·PT·TPL 바인딩과 원문 의미 충돌이 **확정 해소되었다는 근거는 확인되지 않음**. 본 M2 두 대상과 바꿔치기하지 않으며 중3 파일을 수정하지 않는다.
- 대상 확정: `archive/exams/similar/middle/m2/2final/23_이수중_2학기_기말_중2_유사.js` **24문항** + `22_풍덕중_2학기_기말_중2_유사.js` **24문항**. 정확히 **48문항 / P·S 96축**. 둘 다 해당 공식 production plan 폴더에 기존 plan이 없었고 동일 시험지에 대한 이전 운영 감사 완료 기록이 없음.
- 레거시 구별: 각 JS의 `*_plans/` 및 기존 문제 `problemPlanRef`는 이수중 **8개**, 풍덕중 **5개**인 시험지 옆 _plans다. **공식** plan은 `archive/tools/geometry-equation/production/plans/<시험지>/qNN-solution.plan.json`이며 이번 5개만 신규 작성한다. 레거시 파일을 공식 계획/실제 렌더 결과로 집계하지 않는다.

## 규칙·P/S 독립 전수 감사·수학 검산

- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`와 **현행 실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 capability 계약을 확인했다. 실제 JS의 원문·선지·정답·해설과 기존 P SVG를 근거로 각 문항 P/S를 **따로** 판정. 문항별 계산 및 판정 근거는 두 공식 plan 폴더의 `VISUAL_AUDIT.md` 전 48행 참조.
- 이수중 P: `KEEP 8 / TEXT 15 / HOLD 1`; S: `PLAN 3 / TEXT 20 / HOLD 1`. 풍덕중 P: `KEEP 5 / TEXT 19`; S: `PLAN 2 / TEXT 22`. 합계 **기존 P SVG 유지 13, 신규 S 제작 plan 5, 의미 보류 2축(이수중 q20 한 문항), TEXT 76** = 96축. 빈 plan을 EXEMPT로 가장하지 않고 기존 SVG를 그대로 보존했다.
- 이수중 q20: A 명중률 3/4, B 명중률 2/3만 있고 두 사격 사건의 **독립성은 명시되지 않았다**. 해설의 답 11/12는 독립 가정 시의 조건부 계산이며, 주변확률만으로 결합확률을 확정할 수 없다(`SOURCE_SEMANTIC_DEBT`, P/S 각각 HOLD). 임의로 독립 가정/새 자료를 JS·plan에 삽입하지 않았고 수리 대상은 문항 제작/수정 라인에 별도 인계한다.
- 주요 재계산: 이수중 q21 `13²−5²=144 ⇒ h=12`, 원뿔 부피 `π·25·12/3=100π`; q22 한 시행의 A/B 각각 1/2이고 세 번째에 처음 모두 채우는 경로는 `AAB`,`BBA` 두 개 → **2/8=1/4**; q24 `x+y=5,2x−y=4 ⇒ x=3`과 32개의 앞/뒤 열거 중 표적 위치 4 도착 **10개 = 5/16**. 풍덕중 q14의 P 경유 최단 경로는 금지 전 **3×2=6개**, 금지 간선 제외 후 전수 열거 **3개**; q21 A 최종승 `1/2+1/4=3/4`, B `1/4` → 80달러 `60:20`. 나머지 검산은 문항별 감사표의 산식·답·서술형 대입 결과 참조.

## 신규 공식 계획 5건 / 지원 계약

| 경로(공식 `production/plans/` 이하) | 역할 | 핵심 새 시각 정보 | 근거 조건 |
|---|---|---|---|
| `23_이수중_2학기_기말_중2_유사/q21-solution.plan.json` | S | 삼각형 AC 회전축 → 원뿔 높이12/반지름5 | `solid-figure-v1`, sourceQuote 정확 |
| `23_이수중_2학기_기말_중2_유사/q22-solution.plan.json` | S | 세 시행 8가지 경로 중 AAB/BBA 2개 강조 | `stat-chart-figure-v1` TREE |
| `23_이수중_2학기_기말_중2_유사/q24-solution.plan.json` | S | 앞면 횟수별 6개의 가능 최종 수직선 좌표 | `number-line-figure-v1` POINTS |
| `22_풍덕중_2학기_기말_중2_유사/q14-solution.plan.json` | S | P 오른쪽 막힌 길과 A-P 3·P-B 1 경로 | `lattice-path-figure-v1`, sourceQuote 정확 |
| `22_풍덕중_2학기_기말_중2_유사/q21-solution.plan.json` | S | 2:1에서 종료까지 승리 분기와 확률 3:1 | `stat-chart-figure-v1` TREE |

- `sourceQuote`는 이를 지원하는 solid/lattice **2개 모두** 해당 JS `content`의 **12~40자 정확 부분문자열**로 검증. `stat-chart-figure-v1` 2개와 `number-line-figure-v1` 1개는 해당 capability에 없는 임의 `sourceQuote` 키를 넣지 않고, 실제 원문 조건·감사서·`sourceConditions`로 추적했다.
- `sourceConditions[].mappedTo`: 5개 plan의 모든 **21개** 경로를 각 JSON의 실제 키/배열 요소에 해석, **21/21 유효**. `newVisualInformation`: 각 **2개**, 총 10개, 학생 풀이에 추가되는 관계를 기록. 문제 P축 정답 선공개 계획 **0개**(신규 5개 전부 S).
- 수학 독립 반례 열거: 풍덕 q14 격자 경로 순회→3, 이수 q22 세 시행 8열 열거→AAB/BBA 둘, 이수 q24 동전 5회 32열 열거→표적 4 도착 10열. 풍덕 q21의 종료 시나리오는 즉시 A, B 다음 A, B 다음 B 세 종료 잎으로 분리.

## 실제 검사 범위와 보존

- **공식 lint** (`archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`): 파일별 명시 glob 5개, `--shallow --json` **5 OK / 0 FAIL / 0 SKIP**; `--json` full **5 OK / 0 FAIL / 0 SKIP**. 최초 `SOLID_CAPTION_INVALID`를 계약의 24자 제한에 맞춰 고친 후 모두 재실행. 폴더 자동 수집(`*.plan.json` 미포함)이 아니라 각 파일을 직접 인자로 제공했다. 잠금 `dependency-lock.json`의 Noto Sans KR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 일치 폰트와 공유 잠금 node 모듈 경로 사용. Lint는 렌더·시각 PASS의 대체물이 아니다.
- 기존 두 대상 자산 폴더의 **P SVG 8+5=13개**에 대해 기존 Git blob 로드·XML 파싱 13/13 성공, 루트 `viewBox` 13/13, `role=img` 13/13, 직계 `title`/`desc` 13/13, 내부 중복 ID 0/13. 새 작업 diff는 이 13개·JS·이미지·기존 production plan 모두 0변경이며 기준 main blob과 **13/13 동일**. 이것은 **정적** 패리티이지 PNG의 픽셀·배치 결과가 아니다.
- 작업 차단/미실행: 실제 `render-plan.mjs` 렌더 **NOT_RUN**, 렌더 실패 복구 **NOT_RUN**, 학생 화면 **NOT_RUN**, 모바일/390px **NOT_RUN**, A4 **NOT_RUN**, 인쇄 **NOT_RUN**. 결과 SVG·PNG를 만들거나 연결·게시하지 않았다.
- 보존: JS·문제 SVG·PNG·메타/4-slot·레거시 `*_plans`·기존 공식 plan·엔진·다른 학년·Windows 큐·publication follow-up·진행 중인 PR/타 작업 파일을 편집/삭제하지 않는다. 이번 diff 대상은 **신규 공식 plan 5개 + 문항별 P/S 감사서 2개 + 본 운영 감사서 1개 = 총 8개**로 한정한다.

## 다음 작업 후보 / 인계

- **다음 사전 후보(본문 미감사):** `23_신흥중_2학기_기말_중2_유사.js`, `23_연향중_2학기_기말_중2_유사.js`. 현재 main에 두 JS가 존재하고 해당 이름의 공식 production plan/동일 운영 감사 완료 기록이 보이지 않으며, 새 PR 경로 조회에서 188개 읽힌 PR 중 직접 변경 경로 충돌이 없다(`#956` 예외 유지). 당초 23 매산중도 검토했으나 열린 **#3761이 해당 JS·SVG·공식 q21 plan을 직접 변경 중**이므로 다음 후보에서 제외했다. 다음 사이클은 최신 PR과 자료 의미를 다시 검사하여 적격성을 확정하고 중복이면 대체해야 한다. 두 후보의 원문 P/S 수학 감사가 완료됐다고 주장하지 않는다.
- 다음 인계: “직전 이수중 2023·풍덕중 2022 중2 2final PLAN_ONLY 사이클의 신규 8파일을 재작업하지 않는다. 최신 main 및 열린 PR 전 변경 경로, #956 422 예외, #1862/#1893 중3 의미 충돌, #3761 매산중 직접 경로 충돌, 기존 감사/공식 plan을 다시 확인한다. 우선 **2023 신흥중·2023 연향중** 중2 2final을 적격 조사하고 정확히 두 건에 대해 전 문항 P/S 독립 감사·원문 수학 검산, 필요한 공식 plan과 감사서를 작성한다. sourceQuote·mappedTo·newVisualInformation·기존 SVG 정적 패리티·공식 shallow/full lint를 확인하고 렌더/실패 복구/PC/모바일/A4/인쇄는 NOT_RUN으로 유지한다. 원본 JS·SVG·자산·레거시·Windows 큐·publication follow-up·타 작업을 보존하고 정상 PR 병합 뒤 신규 파일별 원격 blob SHA를 대조한다.”
