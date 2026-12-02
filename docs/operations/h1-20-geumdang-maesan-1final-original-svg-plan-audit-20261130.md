# 고1 기출 SVG production PLAN_ONLY — 2020 금당고·매산고 1학기 기말 (2026-11-30)

## 착수 확인: 정확히 두 시험지, 충돌·기완료 없음

- 대상: `archive/exams/original/high/h1/1final/20_금당고_1학기_기말_고1_기출.js`와 `20_매산고_1학기_기말_고1_기출.js` **2개만**. 직전 2021 제일고·팔마고 [PR #3845](https://github.com/icefoxtail/AP------/pull/3845) 완료 보고를 재작업하지 않았다.
- 착수 당시 `origin/main=408882bfc344c6f1c7044879d74bb4d507b2c0b0`. 열린 PR **151건**의 제목·본문·실제 변경 경로 조회. 통상 파일 목록 **150건/3,752경로**, PR **#956**은 통상 목록 API 422(`diff is taking too long`)이었으나 `pulls/956/files?per_page=20&page=1..7`에서 **133/133개** 실제 파일명을 별도로 복원했다. 합계 **3,885개 경로(고유 3,711개)**, 두 시험지의 정확한 JS·공식 plan stem 및 신규 감사 경로와 직접 충돌 **0**.
- exact stem에 대한 기존 완료 운영 감사 없음. 금당고에는 공식 v4 2개(`q2-solution-v4.plan.json`, `q3-solution-v4.plan.json`)가 있어 **불변 보존·재검증**했고, 매산고에는 공식 plan 폴더가 없었다. 다른 연도·다른 학교나 레거시 계획을 같은 완료로 간주하지 않았다.
- 출처 JS Git blob: 금당고 `52977a33b6043d5ed7e0523d6b4eb9bd40a744dd`(22문항), 매산고 `24ba5ea6fd090d97de81de968f0d9e895a49cc7a`(20문항). 둘 다 `수학(상)`; 문항 ID 순차·중복 없음.
- 실제 읽은 정본: 루트/`archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review}.md`, **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(작도 및 수직선 계약). Windows 로컬 큐 미사용. 다른 작업자 checkout·브랜치 무변경.

## 전 문항 독립 감사: 42문항 × 2축 = 84축

| 시험지 | 문항 / P+S | 기존 P PNG(문항/파일) | 기존 S SVG | P EXEMPT | S EXEMPT | 신규 시각 축 |
|---|---:|---:|---:|---:|---:|---:|
| 2020 금당고 | 22 / 44 | 2 / 2 | 18 | 20 | 4 | 0 |
| 2020 매산고 | 20 / 40 | 5 / 6 (q15 인라인 2 포함) | 18 | 15 | 2 | 0 |
| **합계** | **42 / 84** | **7 / 8** | **36** | **35** | **6** | **0** |

- 문항별 P와 S의 **서로 다른 이유**·개별 수학 결론은 각 `production/plans/<stem>/VISUAL_AUDIT.md`에 **84/84축** 전수 기록. 기존 연결로 시각 의미가 충족된 축 **43(P 7 + S 36)**, 근거 있는 EXEMPT **41**, 미충족 REQUIRED **0**. 신규 그림의 계획이 없다는 것은 기존 그림의 렌더 품질을 새로 PASS했다는 뜻이 아니다.
- 전체 **42/42문항** 발문·보기/서술형 답·풀이를 한 문항씩 직접 다시 풀어 수학적 결론과 경계·부호·점 순서를 확인했으며 정답/해설 불일치 **0**. 별도 SymPy 정확 산술 확인은 **33항목**: 초기 32/33에서 시험용 `G17` 검산식 부호 오기를 바로잡고 해당 항목 1/1 재검증하여 33/33. 내용 변경은 없었다. 주요 교차검산: 금당고 q02 Q=(15/2,11/2), q10 −1/5&lt;k<2, q13 반지름 13/5, q14 닮음비 1/2, q17 열린 −7/5&lt;x<1, q18 네 원의 r² 합 18, q22 ab=−12/25; 매산고 q09 정수 k=1..5, q14 둘레 4(√6+√2), q15 ad/e=15√3, q18 (3√5)/2&lt;k≤3√2, q19 BP=56/17, q20 닫힌 시작점 (√2,√2).
- 문제 PNG **8/8 직접 이미지 열람**: 금당고 q11 두 포물선 근·교점, q14 교차하는 두 삼각형의 평행 대응; 매산고 q14 네 원의 상대 배치, q15 정삼각형·좌표형 인라인 두 장, q16 가운데 PQR, q18 두 원과 직선, q19 접기 전/후. 실제 이미지의 점 이름·핵심 획과 원문 조건이 대응한다. 모바일·A4 축소 시 흑백 가는 획의 명료성은 `EVIDENCE_DEBT`이며 PASS로 보고하지 않는다.
- 학생 JS가 가리키는 자산 **44/44 존재**. 연결 SVG **36/36 XML·`role=img`·title**, `desc` **35/36**: 금당고 `q9-solution.svg`에 `<desc>`가 없어 **접근성 메타 미충족 1건**, 기존 자산 보존 제약으로 이 사이클에서 미변경. 양쪽 자산 폴더의 미연결 구버전까지 포함하면 SVG **84/84 XML 파싱**, PNG **8/8** 존재. XML·메타 검사는 정적 검사이며 픽셀 일치가 아니다.

## 기존 공식 plan 보존, 후속 계약 교정 2개

1. `archive/tools/geometry-equation/production/plans/20_금당고_1학기_기말_고1_기출/q2-solution-v5.plan.json`: **v4 유지**, 동일 mathPlan 및 A–B–Q 외분 3:1의 선분·2t:t 라벨·좌표 라벨을 그대로 보존. v4 `sourceConditions`에 잘못 섞인 **q14 설명**, 그림 필드를 가리키지 않는 매핑과 `sourceQuote` 누락을 별도 v5에서 시정.
2. 같은 stem의 `q3-solution-v5.plan.json`: **v4 유지**, P(−2,1), 가로 +1·세로 −2, 직선·직각·라벨 등 동일. 출처 추적 필드를 보완.

- 기존 v4 2개와 새 v5 2개를 **정확한 4개 파일 경로**로 지정해 lint 실행. **shallow 4/4 OK, FAIL 0, SKIP 0; full 4/4 OK, FAIL 0, SKIP 0**. 폴더만 넘기면 `plan-lint.cjs` 수집기가 `*-v4.plan.json`·`*-v5.plan.json`을 자동 탐색하지 않으므로, **0개 OK를 PASS로 집계하지 않았다**.
- v5 `sourceQuote` 연속 원문 **35자×2 → 2/2 PASS**, `sourceConditions` **5/5 실제 발문 또는 해설 부분문장 일치**, `mappedTo` **15/15 실제 JSON 도형 경로 존재**, `newVisualInformation`은 실제 선·점·라벨의 의미를 서술. 기존 v4 `sourceQuote`는 **0/2 누락**, `mappedTo` 품질 미달로 별도 기록하며 예전 파일을 임의 덮어쓰지 않았다. 신규 v5와 v4의 도형 사양 필드 13종 동일성 **2/2**, 수학 좌표·기울기 검산 및 `DRAWN_FEATURE_PARITY` 정적 **2/2 PASS**.
- **수직선 계약 주의:** 공식 `number-line-figure-v1`은 최상위 허용 키가 `capability`, `numberLine`, `pointNames`, `numberLineCaption`, `caption`, `accessibilityDescription`, `sourceConditions`, `newVisualInformation`뿐이다. `sourceQuote`를 JSON에 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`이므로 원문 발췌 일치는 별도 감사에서만 남겨야 한다. **이번 후속 v5 두 개는 `construction-spike-v1`**라 `sourceQuote`가 허용되며 수직선 예외를 새 plan의 형식 위반으로 만들어서는 안 된다.
- 매산고에는 q01·q02 해설이 대수식만으로 충분하고 나머지 필요한 축에는 이미 현행 도형이 있어 새 그림 plan을 중복 생성하지 않고 `VISUAL_AUDIT.md`만 작성했다.

## 실제 기술 검증 / PLAN_ONLY 경계

| 항목 | 증거·결과 |
|---|---|
| 42문항 독립 수학·84개 P/S 개별 사유 | 직접 검산 42/42, 전수 84/84 기록 |
| 기존 원본 PNG·연결 SVG | PNG 8/8 직접 열람; 연결 SVG 36/36 XML/role/title, desc 35/36(1건 미충족) |
| `sourceQuote` / `sourceConditions` / `mappedTo` (신규 v5) | 2/2 / 5/5 / 15/15 PASS |
| 기존 v4 보존 / v5 도형 불변·정적 패리티 | v4 2/2 바이트 보존; 사양 2/2 PASS |
| `plan-lint.cjs` explicit 4 paths shallow / full | 각 4 OK, FAIL 0, SKIP 0 |
| 신규 SVG 렌더·PNG, Chromium, 새/기존 픽셀 패리티, PC·390px 학생 화면, A4 PDF/잘림, JS 연결·게시 | **NOT_RUN — 사용자 지시 PLAN_ONLY** |

- 변경 범위는 **5개 신규 파일**: 금당고 v5 JSON 2개·금당고 `VISUAL_AUDIT.md`·매산고 `VISUAL_AUDIT.md`·이 운영 감사서. 기존 JS·자산·엔진·테스트·타 작업은 수정하지 않았다. 신규 렌더·학생 가독성·A4를 완료로 표시하지 않는다.
- 본문은 PR 병합 전 정적 감사와 범위 경계를 기록한다. PR 번호·병합 SHA·원격 파일별 blob 일치는 실제 원격 조회 후 종료 보고에서만 확정한다.

## 다음 사이클 우선 후보 (제3시험지 제작·전수 감사 없음)

1. `archive/exams/original/high/h1/1final/20_매산여고_1학기_기말_고1_기출.js` — 사전 조회 22문항(예상 44축), `수학(상)`, exact 공식 plan·완료 감사 없음, 현재 열린 PR 대상 stem 직접 경로 충돌 0.
2. `archive/exams/original/high/h1/1final/20_순천여고_1학기_기말_고1_기출.js` — 사전 조회 23문항(예상 46축), `수학(상)`, exact 공식 plan·완료 감사 없음, 현재 열린 PR 대상 stem 직접 경로 충돌 0.

합계 예상 **45문항/90축**이며 착수 시 다시 최신 main·PR 전건·완료 이력·실제 이미지/문항 수를 검사한다. 2021 제일고·팔마고와 이번 금당고·매산고는 재작업하지 않는다.
