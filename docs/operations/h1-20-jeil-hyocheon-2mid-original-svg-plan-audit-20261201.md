# 2020 제일고·효천고 고1 2학기 중간 원본 SVG production PLAN_ONLY 감사 — 2026-12-01

## 범위·원격 선정

- 시작 `origin/main`: `1f52681d417ac461eb0489bcf6a662e75ce0c948`. 직전 2020 매산여고·순천고 [PR #4009](https://github.com/icefoxtail/AP------/pull/4009)는 GitHub에서 MERGED 직접 확인. 그 8개 새 파일·이전 작업은 수정하지 않는다.
- 대상 정확히 **2시험지**: `archive/exams/original/high/h1/2mid/20_제일고_2학기_중간_고1_기출.js`와 `archive/exams/original/high/h1/2mid/20_효천고_2학기_중간_고1_기출.js`. 각각 `window.questionBank` 22문항(id 1~22)으로 합계 **44문항, 문제 P/해설 S 88축**. 두 시험지의 문항별 `standardCourse`는 현행 **수학(하) 22+22**이고, 다른 연도·학기 메타를 가져오지 않았다.
- 두 exact stem의 기존 공식 production plan·VISUAL_AUDIT 0/0. 기존 다른 연도/학기의 감사·레거시 `_plans`·4-slot과 구분했다.
- GitHub 열린 PR **188건**의 실제 파일 경로 전수 조회를 시도. **187/188** changed filenames 성공, 총 **4,004 경로 항목/고유 3,822 경로**. 두 JS·9개 현행 연결 자산·두 신규 production plan 디렉터리·운영 감사서의 직접 경로 중복 **0**(조회된 187건 기준). **#956은 changed-files GitHub 422** `diff is taking too long to generate`로 별도 `EVIDENCE_DEBT/OPEN`; 조회 불능 한 건의 무충돌을 단정하지 않는다. 같은 PR의 제목·본문의 암시만으로 실제 변경을 대체하지 않는다.
- 실제 읽은 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`. `number-line-figure-v1`·`set-diagram-figure-v1`·`polynomial-spike-v1`의 현재 계약을 적용하고, 문제정답 선공개 금지·해설 풀이정보 우선·white background 기본을 지켰다.

## 원본·기존 자산·전수 P/S 결과

| 시험지 | 문항 / P+S 축 | 현행 P image | 현행 S SVG | 새 BENEFICIAL / REQUIRED | EXEMPT / BLOCKED |
|---|---:|---:|---:|---:|---:|
| 2020 제일고 | 22 / 44 | 0 | 3 (q05,q16,q18) | 2 / 0 | 42 / 0 |
| 2020 효천고 | 22 / 44 | 0 | 6 (q10,q11,q13,q15,q20,q21) | 3 / 0 | 41 / 0 |
| **합계** | **44 / 88** | **0** | **9** | **5 / 0** | **83 / 0** |

- 각 exact stem의 `VISUAL_AUDIT.md`에 **44행×(P 근거·S 근거·수학 검산)**를 기록했다. P는 44/44 모두 발문 자체의 단순 조건·미지 답 노출 위험·도형 부재 등을 개별 판단한 EXEMPT. S는 기존 SVG의 실질 풀이 관계와 새 시각정보를 독립 판단했고 39 EXEMPT, 5 BENEFICIAL이다. `EXEMPT`를 미실행·렌더 실패의 대체로 사용하지 않았다.
- JS의 인라인 `<img>` 0/0. 연결 SVG **9/9 XML parse 및 role=img PASS**, **8/9 title/desc 구비**. 효천 q15-S는 기존 XML에 `<title>`과 `<desc>`가 모두 없어 **ACCESSIBILITY_OPEN** (원본 수정 금지). 연결 자산의 내장 SVG `<image>` 5개(제일 q05 2, 효천 q10 2·q13 1)는 정적 태그 수만 확인, 내장 화소가 의미상 정확한지는 **NOT_RUN**. 비연결 과거 SVG 4개는 그대로 보존.
- 현행 JS가 참조하는 PNG는 **0**이며 기존 원본 PDF/스캔을 별도 내려받아 화소 대조한 일은 **NOT_RUN / EVIDENCE_DEBT**. SVG 파일의 정적 구조 존재는 화면·픽셀 패리티를 입증하지 않는다.
- 두 JS 44문항의 정답·풀이를 직접 읽고 문항별 수치·조건을 독립 대입/역산/반례로 검산했다(상세는 두 VISUAL_AUDIT 표의 마지막 열). 추가 **비렌더 Node 완전열거**: 제일 q02 X 4종, q03 자연수 k 9개, q05 교집합 최소3·최대15, q07 k최대8, q20 조건을 만족하는 A/B 원소배치 4종 모두 같은 Bᶜ·A∩B; 효천 q16 최댓값301, q17 가능한 순열 7! 중 2종(합식 둘 다 −4), q18 5! 중 1종(결과 19), q19 유한 U의 A/B 2⁹×2⁹ 중 1종(정답 B 일치), q21 r=3.5의 각 변 2교점과 r=4의 중복 끝점, q22 g의 3주기와 2020 mod3. 수학 감사 **44/44**의 문항별 근거를 확보했으나 형식증명·실제 렌더 판정은 아니다.

## 새 공식 제작용 solution plan — 정확히 5개

| exact stem / qid | 현행 capability | 실제 그려질 결정적 새 관계 |
|---|---|---|
| `20_제일고_2학기_중간_고1_기출/q03-solution.plan.json` | `number-line-figure-v1` | 40.5 CLOSED, 50 OPEN 및 사이 정수 41~49 표시 |
| `20_제일고_2학기_중간_고1_기출/q21-solution.plan.json` | `number-line-figure-v1` | P=(1,9], a=9의 Q와 b=13의 R을 같은 눈금에서 대비; 9 포함·제외 경계 |
| `20_효천고_2학기_중간_고1_기출/q18-solution.plan.json` | `set-diagram-figure-v1` / MAPPING | X의 다섯 원소에서 Y로의 유일 일대일대응과 3↔9 역방향 추적 |
| `20_효천고_2학기_중간_고1_기출/q20-solution.plan.json` | `polynomial-spike-v1` | k=64, y=(x−8)²과 x축의 접점 T(8,0); 기존 k=70 양의 꼭짓점 예시 보완 |
| `20_효천고_2학기_중간_고1_기출/q22-solution.plan.json` | `set-diagram-figure-v1` / MAPPING | g의 1 고정점과 2→3→4→2 순환 화살표 |

- 새 plan 5개 모두 `caption`, `accessibilityDescription`, 개별 `sourceConditions`/실제 `mappedTo`, `newVisualInformation`을 가진다. 수직선 2·대응도 2의 최상위 `sourceQuote`는 **현행 capability 계약에 금지되어 4/4 미기재**; polynomial 1개만 현행 해설의 연속 원문 **12~40자** `sourceQuote`를 둔다. 2025 construction plan의 quote 규칙을 다른 capability에 복사하지 않는다.
- q03의 정수점·q21의 열린/닫힌 끝점·q18의 화살표·q20의 이차곡선 접점·q22의 순환 화살표를 `numberLine`/`diagram`/`graphPlan`의 **실제 그려지는 필드**로 두었다. 문구·caption만으로 `DRAWN_FEATURE_PARITY`를 충족했다고 보지 않는다. 수학계산·원본-필드 정적 대조와 실제 SVG 픽셀 검증은 서로 다른 단계다.
- 새 `ENGINE_CAPABILITY_PENDING` **0**: 현행 정식 capability 계약 안에서 5개 plan의 shallow/full lint 모두 OK이며, 단 실제 렌더·라벨 배치·픽셀은 NOT_RUN이므로 추후 엔진 미지원이 발견될 가능성까지 없다고 주장하지 않는다.

## 검증 영수증

| 항목 | 검증 상태·증거 |
|---|---|
| 원본 JS 구문 / id·course | `node --check` **2/2 PASS**, 44개 id 1~22/1~22 각 파일 중복 0, `수학(하)` 44/44 |
| 수학 검산 | `44/44 문항별 근거`, 상기 독립 열거 실행 PASS |
| 신규 plan JSON 구문 | **5/5 PASS**, Node JSON.parse |
| `sourceQuote` capability 계약 / 실제 원문 | **5/5 PASS**: polynomial 1/1 원문 완전 일치·27자, number-line/set-diagram 4/4 금지 준수 |
| `sourceConditions.mappedTo` 경로 / `newVisualInformation` | **14 sourceConditions·32/32 실제 JSON 경로 PASS·10 visual notes** (5개 plan 각 2개) |
| 새 plan 정적 DRAWN_FEATURE_PARITY / 수학 관계 | **5/5 정적 모델·필드 PASS**: `solveNumberLineFigure` 2, `solveDiagram` 2, polynomial 계수·접점 유리수 검산 1. SVG 실제 그려진 화소의 parity는 NOT_RUN |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **5 OK / 0 FAIL / 0 SKIP** |
| 공식 `ops/claude-batch/plan-lint.cjs` full | **5 OK / 0 FAIL / 0 SKIP**; 정본 글꼴 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`, MathJax svg.js SHA-256 `62f886e9250cf7f4ee87289e5e5394fac96829b9bb6d987543020d45bea8612c`; 둘 다 Git 미추적 `.tmp` 의존성 |
| 관련 비렌더 테스트 | `node --test archive/tools/geometry-equation/tests/plan-lint-notes.test.mjs` **7/7 PASS**, FAIL/SKIP 0 |
| `git diff --check` / staged `git diff --cached --check` | **PASS / PASS**; 신규 텍스트 8파일 외 변경 없음 |
| 신규 파일 원격 main blob SHA | 병합 이전 **NOT_RUN**; 병합 성공 시 최종 인계에 신규 파일별 원격 SHA를 실측 기록 |

**명시적 NOT_RUN:** 엔진 개발·수정, 실제 SVG 렌더·복구, PNG/SVG 신규 생성·변환, JS image/solutionImage 연결, 학생 화면 PC/모바일·390px·A4·PDF·인쇄·출고·배포, 기존 내장 raster 화소 의미 대조, 신규 SVG 픽셀/실물 DRAWN_FEATURE_PARITY. **PLAN_ONLY / RENDER_NOT_RUN**은 lint PASS와 무관하게 유지한다.

## 기존 OPEN·보존 및 인계

- **#956 changed-files 422** = `EVIDENCE_DEBT/OPEN`. 변경 경로가 조회되지 않은 예외이며 승인된 접근 우회·무충돌 단정 없음.
- **2019 복성고 2mid q16-S `STATIC_PARITY_OPEN`** = ㄱ 행 원명제/역 표기 뒤바뀜, title/desc 부재 및 원명제·역·대우 3열 비교의 **ENGINE_CAPABILITY_PENDING**. 기존 내용·정적 패리티 OPEN을 이번 두 시험지의 0 BLOCKED로 덮지 않는다.
- 기존 금당 q18-S, 복성 q17/q19-S, 2022 효천 q14-S, 2020 순천고 1mid 등의 매핑·내용 OPEN, 2021 중등 Draft #3964 및 타 라인의 미병합 Draft, 직전 #4009 신규 5개 plan의 렌더·연결 OPEN을 보존한다. 새 효천 q15-S title/desc 결여도 별도 OPEN. 다른 시험지·JS·메타·자산·테스트 기준을 수정하지 않았다.
- 이 사이클은 위 5개 plan과 두 VISUAL_AUDIT, 이 감사서 **신규 8개 텍스트 파일만** 작업한다. `main` 병합과 원격 blob readback의 실제 결과는 검증 후 기록한다.
- 다음 우선 후보(이번엔 미착수): `archive/exams/original/high/h1/2mid/21_강남여고_2학기_중간_고1_기출.js`와 `archive/exams/original/high/h1/2mid/21_금당고_2학기_중간_고1_기출.js`. 착수 당시 tree의 정확한 stem에 기존 공식 plan·별도 감사 0, 열린 PR 187건 성공 조회 경로 직접 충돌 0. **후속은 최신 main·전체 열린 PR·현행 JS·자산을 반드시 재검사**하고 완료·충돌 시 비충돌 두 시험지로 대체한다.
