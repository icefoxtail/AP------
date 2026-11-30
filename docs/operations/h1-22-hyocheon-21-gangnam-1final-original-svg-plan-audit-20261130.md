# 고1 2022 효천고·2021 강남여고 1학기 기말 기출 SVG production plan 감사 (2026-11-30)

## 선정·선행 작업·충돌 회피

- **PLAN_ONLY / 정확히 두 시험지:** `archive/exams/original/high/h1/1final/22_효천고_1학기_기말_고1_기출.js`(22문항)와 `21_강남여고_1학기_기말_고1_기출.js`(27문항). 직전 2022 제일고·팔마고는 병합된 PR **#3817**, 원격 파일별 blob SHA **5/5 검증 완료**로 보아 이번 변경 0.
- 착수 시 최신 원격 `main`: **`e71e0e07880e5caf9e87156996e1fa8033335fd4`**. 열린 PR **146/146**의 변경 경로를 조회하여 두 시험지의 JS·이미지·공식 plan·감사서 직접 충돌 **0** 확인. PR **#956**은 GitHub changed-files API 422였으므로 그 PR의 base/head 커밋을 직접 `git diff --name-only`로 대조하여 `.github/workflows/` 두 파일 변경만 확인, 해당 예외를 무시하고 145건으로 줄여 세지 않음.
- 같은 `main`의 두 stem에 해당하는 공식 `production/plans/` 결과물 및 정확한 기완료 감사 0. 선행 감사서 `h1-22-jeil-palma-1final-original-svg-plan-audit-20261130.md`가 지정한 후속 후보와 일치. 다른 시험지로 임의 확장 0.
- PR 직전 다시 확인한 원격 `main`은 **`643c9f97ea99483d246cdd30c991d02dd6649c02`**로 전진했으나 최초 기준과의 `git diff --name-only`에서 두 시험지·다음 후보·본 감사서 관련 경로가 **0개**. 열린 PR 수는 **146건 유지**(종료된 #3816 대신 신규 #3822, 변경 파일 `tests/archive-pages-chrome-startup.test.cjs`), 신규 PR도 직접 충돌 **0**. 따라서 변경 전 최신 main을 부모 커밋으로 사용한다.
- 현재 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, `docs/agents/typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 및 `production` 코드의 construction/number-line 계약을 확인. Windows 큐 사용 0.
- 변경 대상으로 확정한 파일은 **7개**뿐: 공식 plan 4개, 두 `VISUAL_AUDIT.md`, 본 운영 감사 1개. 기존 시험지 JS·PNG·SVG·레거시·엔진·기존 자산·타 작업 변경 0.

## P/S 별도 판정·수학 검산·기존 자산

| 시험지 | 문항 / P+S | P REQUIRED(기존 PNG) | P EXEMPT | S BENEFICIAL(기존 SVG) | S BENEFICIAL(신규 plan) | S EXEMPT |
|---|---:|---:|---:|---:|---:|---:|
| 2022 효천고 | 22 / 44 | 0 | 22 | 18 | 1 | 3 |
| 2021 강남여고 | 27 / 54 | 4 | 23 | 17 | 3 | 7 |
| **합계** | **49 / 98** | **4** | **45** | **35** | **4** | **10** |

- [효천고 22행 문항별 독립 감사](../../archive/tools/geometry-equation/production/plans/22_효천고_1학기_기말_고1_기출/VISUAL_AUDIT.md), [강남여고 27행 문항별 독립 감사](../../archive/tools/geometry-equation/production/plans/21_강남여고_1학기_기말_고1_기출/VISUAL_AUDIT.md): **49/49문항·98/98 P/S축**, 각 P의 문제에 선공개되면 안 될 정보 여부, 각 S의 교육적 이득, 기존 이미지 또는 EXEMPT 이유, 원문 풀이와 별도 계산한 수학적 정합성을 기록. 미판정 0, 확인된 CONTENT_CONFLICT 0. 예시 좌표를 원문에서 확정한 값처럼 적지 않음.
- JS가 실제로 참조하는 자산 **39/39 존재**(P PNG 4, S SVG 35). SVG **35/35**의 `<svg>`, `<title>`, `<desc>` 정적 검증. 두 디렉터리에서 보유한 SVG **64/64** XML 파싱 성공. 이 확인은 SVG의 실제 학생 화면 렌더 PASS 판정과 명확히 구분.
- 강남여고 기존 **P PNG 4개 원본을 직접 시각 대조**: q16은 g1의 −3/8 절편과 g2의 −7/−3 점선, q17은 A-Q-P와 오른쪽 아래 원의 배치, q19는 포물선의 −3 최솟값, q25는 O-A-B-C 평행사변형의 위상을 확인. 신규 PNG 생성은 하지 않았고 네 파일 모두 그대로 둠. 효천고 문제 PNG 참조는 원래 0.
- 대표 수학 독립 검산: 효천고 q07 중선정리 `AB²+AC²=2(AM²+BM²)`, q14 두 반지름 `9/4`,`3/8` 합 `21/8`, q22 시각 `t=3`의 거리 `2√13`; 강남여고 q06 교집합 정수합 27, q09 `[-3,4]`의 정수 8개, q14 `1/5<2/3<3/2`에 따른 `x₂<x₁<x₃`, q25 내분점 `(11,10/3)`. 나머지 문항의 수치·부호·분기 결과는 위 각 `VISUAL_AUDIT.md`에 기재.

## 새 공식 실행형 plan·출처·검증

| 신규 S축 | capability·실제 필드·의미 | 원문 정확 인용(12~40자) | 조건 수 / mappedTo 경로 | shallow | full | 정적 parity |
|---|---|---|---:|---|---|---|
| 효천고 q07 | `construction-spike-v1` : B-M-C 대칭과 AM 중선, `MIDPOINT` 노드 및 `displaySegments`; 수치 배치는 설명된 예시 | `중점 $M$을 원점으로 두면 $B$와 $C$의 좌표가` | 3 / 9 | OK | OK | PASS |
| 강남여고 q06 | `number-line-figure-v1` : `[-5,7] ∩ [2,8]`, 엔진 `RESULT` 및 정수 POINTS 2~7 | `두 범위의 교집합은\n$2\leq x\leq7$이다.` | 3 / 7 | OK | OK | PASS |
| 강남여고 q09 | `number-line-figure-v1` : `x≥-3`, `x≤4`, 엔진 `RESULT`와 양끝 포함 정수 POINTS | `세 구간을 합치면\n$-3\leq x\leq4$이다.` | 3 / 7 | OK | OK | PASS |
| 강남여고 q14 | `number-line-figure-v1` : `a=0,b=30`으로 표기한 예시 배치 A-Q-P-B-R; 값은 숨기고 순서만 그림 | `$\dfrac15<\dfrac23<\dfrac32$이므로` | 4 / 6 | OK | OK | PASS |

- 정확 인용 **4/4**는 `questionBank[id].solution.includes(quote)`로 검증. q06/q09 표의 `\n`은 **실제 원문 개행 1개**를 의미. 효천고 q07의 `sourceQuote`는 허용된 최상위 JSON 필드에 기록. **수직선 capability는 최상위 `sourceQuote`가 허용되지 않으므로** q06/q09/q14의 실제 정확 인용은 이 문서와 문항별 감사에만 보존하며 JSON 스키마를 오염시키지 않음.
- JSON 파싱 **4/4**; `caption`·`accessibilityDescription`·`newVisualInformation` **4/4**. `sourceConditions` **13개**, `mappedTo`로 가리키는 실재 JSON 경로 **29/29**. 수치·부등호·끝점·정수 합 및 예시와 원문의 구분을 독립 Node 검사로 대조한 **DRAWN_FEATURE_PARITY 정적 PASS 4/4**. 정적 패리티는 실제 SVG 출력을 관찰한 결과가 아님.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <JSON 4개를 개별 인자로 명시>`: **OK 4/4, FAIL 0, SKIP 0**. 같은 네 인자로 `--shallow` 없이 실행한 **full lint OK 4/4, FAIL 0, SKIP 0**. 린터의 폴더 자동 검색은 `*.plan.json`을 수집하지 않으므로 **4개 파일을 명시**해 0개 검사를 통과로 오인하지 않음. 초기 로컬 sparse checkout에서 의존 파일·고정 글꼴·Node 모듈이 없어 나온 로딩 오류 및 SKIP은 엔진 파일을 수정하지 않고 현재 원장의 지정된 파일과 잠금된 의존성을 로컬 임시 폴더에 공급한 뒤 최종 재검사하여 0건이 됨. 잠금 글꼴 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 일치.
- `ENGINE_CAPABILITY_PENDING` 0. 신규 plan 결과를 기존 JS의 `solutionImage`에 연결하지 않음. 가짜 SVG 성공·학생용 품질 확보를 주장하지 않음.

## PLAN_ONLY 경계

| 구분 | 결과 |
|---|---|
| 신규 SVG 엔진 렌더 / 신규 PNG 생성 | **NOT_RUN** — 사용자 지정 PLAN_ONLY |
| Chromium·PC·390px·A4 학생용 표시 테스트 | **NOT_RUN** — 사용자 지정 PLAN_ONLY |
| 신규 그림 파일 게시·학생용 JS 이미지 연결 | **NOT_RUN** — 미실행 계획만 추가 |
| 기존 SVG 실물/픽셀 패리티 | **NOT_RUN** — 정적 XML/메타 검사와 구별 |
| 기존 문제 PNG 시각 검토 | 기존 네 파일 직접 열람 완료, 새 이미지 생성 0 |
| GitHub PR / 정상 병합 / 원격 파일별 blob SHA | 최종 GitHub 응답과 원격 git tree를 작업 인계에서 확인; 이 사전 감사서만으로 병합 완료 선언하지 않음 |

## 다음 사이클의 예비 후보 — 이 사이클에서 제작하지 않음

1. `archive/exams/original/high/h1/1final/21_고흥고_1학기_기말_고1_기출.js`
2. `archive/exams/original/high/h1/1final/21_금당고_1학기_기말_고1_기출.js`

착수 시 `main`의 두 stem에 대한 공식 plan 및 명시적 완료 감사 0, 열린 PR 146건에서 같은 파일 stem 직접 변경 충돌 0. 후속 작업 시작 때 **원격 최신 main·열린 PR 전체·기존 감사·공식 plan·실제 원본 JS를 다시 확인하고**, 기완료/충돌이면 다음 적격 두 건으로 교체한다. 이번에 세 번째 시험지 제작 0.
