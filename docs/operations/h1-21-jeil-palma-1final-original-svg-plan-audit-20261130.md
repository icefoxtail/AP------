# 고1 기출 SVG production PLAN_ONLY — 2021 제일고·팔마고 1학기 기말 (2026-11-30)

## 최신 원격·충돌·완료 판정

- 처리한 시험지는 **정확히 두 개**: `archive/exams/original/high/h1/1final/21_제일고_1학기_기말_고1_기출.js`, `21_팔마고_1학기_기말_고1_기출.js`. 직전 2021 복성고·순천고 [PR #3840](https://github.com/icefoxtail/AP------/pull/3840)의 병합 및 원격 6/6 SHA 일치 보고를 인계받고, 그 두 시험지는 재작업하지 않았다.
- 착수 시 최신 원격 `main`: `968c68acd0ca3e5bdc26f1ee2e13867fcb9cdcf5`. 열린 PR **149건**의 제목·본문 및 변경 파일 경로를 확인했다. 일반 변경 파일 목록 **3,746개** + 별도 복구한 PR #956 **133개** = **3,879개 파일 경로**(149개 PR, 중복 PR #1902은 한 번만 계산). 이 두 exact JS·공식 production plan stem·운영 감사 경로와 직접 충돌 **0**. 새로 열린 #3842도 포함했다.
- #956의 통상 `list_pr_changed_filenames`은 GitHub 422(`diff is taking too long`)여서 **미확인/PASS가 아님**. REST `pulls/956/files?per_page=20&page=1..7`로 **20+20+20+20+20+20+13 = 133/133**개 실제 파일명을 읽어 충돌 0을 확인했다.
- 두 정확한 stem 모두 `main`에 공식 production plan·`VISUAL_AUDIT.md` 폴더가 없었고, 기존 고1 완료 감사에도 해당 정확한 2021 시험지명이 없었다. 동명 학교의 2022~2026 다른 시험지는 기완료 증거로 혼동하지 않았다.
- 원문 JS blob SHA: 제일고 `1abf1e94cc65f4e3f864c48d66fd161cb1d1aa01`(22문항, `수학(상)`), 팔마고 `d6d7031d8bc170bc9c4f2e154aefdf4fe259d2c1`(21문항, `수학(상)`).
- 읽고 적용한 정본: 루트·archive `AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `number-line-figure-v1` 계약과 코드. Windows 로컬 큐 없음.

## 43문항·86축 독립 감사 결과

| 시험지 | 문항/P+S | 기존 P PNG | 기존 P SVG | P EXEMPT | 기존 S SVG | 새 S BENEFICIAL_PLAN | S EXEMPT |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2021 제일고 | 22 / 44 | 4 | 0 | 18 | 19 | 1 | 2 |
| 2021 팔마고 | 21 / 42 | 3 | 1 | 17 | 13 | 3 | 5 |
| **합계** | **43 / 86** | **7** | **1** | **35** | **32** | **4** | **7** |

- **86/86** P/S 각각의 개별 판단과 이유를 두 공식 `VISUAL_AUDIT.md`에 문항별로 남겼다. 기존 연결로 충족한 시각 축 40(문제 8·해설 32), 새 제작 계획 4(해설만), 근거 있는 EXEMPT 42, 미충족 REQUIRED 0. BENEFICIAL_PLAN은 렌더 완료가 아니다.
- 전체 43문항에서 발문·보기 또는 서술형 답·해설을 서로 독립적으로 읽고 해의 범위, 좌표, 분기 및 부호를 다시 계산하여 **정답/해설 불일치 0**을 확인했다. 추가 독립 정수 열거/산술 검사 **8/8 통과**: 제일고 q01 해 정수, q16 원 반지름, q20 매개변수 양끝 포함 경계; 팔마고 q05 정수 28개, q06 다섯 정수, q11 기울기 두 값의 곱, q14 x=9와 x=15의 넓이 경계, q19 정수 k=0. 이는 별도로 실제 화면 검증을 뜻하지 않는다.
- 주요 결정 관계: 제일고 q07 절댓값 합≥7과 공집합에서 a=1, q13 평행 k=6/−1·공점 k=18, q18 두 판별식에서 k=−1, q21 넓이 12의 이등분에서 k=−6; 팔마고 q04 각의 이등분 BD:DC=13:5, q05 k∈[1,9]∪[81,99], q11 현 길이 동일로 m=1±√2, q18 중심대칭의 고정점(−1/2,1), q21 도로에 내린 수선 거리 12/√13.
- 현행 연결 파일 **40/40 존재**: 원본 PNG **7/7 실제 이미지 대조**, 문제 SVG 1 + 해설 SVG 32 = **33/33 XML·`role=img`·title/desc 정적 검증**. 두 자산 폴더의 미연결 구버전까지 포함한 SVG **62/62 XML 파싱**. 팔마고 q04/q14 원본 스캔의 일부 낮은 대비는 학생 화면 가독성 판단에 **EVIDENCE_DEBT**로 남겼으며 원본 자산은 보존했다. q21 문제 SVG의 H/P/R/S 좌표와 도로 사선도 정적 인벤토리로 확인했다. 기존 그림 XML은 새 렌더·픽셀 패리티 증거가 아니다.

## 공식 제작형 plan 4개·계약 예외

1. `archive/tools/geometry-equation/production/plans/21_제일고_1학기_기말_고1_기출/q01-solution.plan.json` — 첫 SET x≥1(닫힘), 둘째 SET x<2(열림), RESULT 정수 x=1.
2. `archive/tools/geometry-equation/production/plans/21_팔마고_1학기_기말_고1_기출/q05-solution.plan.json` — `s(s+12)≥0`의 두 분기에서 유한 SET `[1,9]` 및 `[81,99]`, 정수 9+19=28개. **28개 정수점을 전부 표시하면 25개 한도 초과**이므로 두 실제 범위만 그린다.
3. `archive/tools/geometry-equation/production/plans/21_팔마고_1학기_기말_고1_기출/q06-solution.plan.json` — x≥−2 / x<3의 SET 둘과 RESULT 정수 −2,−1,0,1,2.
4. `archive/tools/geometry-equation/production/plans/21_팔마고_1학기_기말_고1_기출/q19-solution.plan.json` — `12(k−1)(k+1)<0`의 열린 −1,1 사이에 정수 k=0만 표시. 첫 판별식과 이차항 k+2≠0을 별도 재검산.

- 실제 `numberLine.rows[*]`의 열린/닫힌 끝·유한 분리 구간·RESULT 또는 SET `integerPoints`와 조건을 대조하여 **DRAWN_FEATURE_PARITY 정적 4/4 PASS**. 새 문제 그림 0으로 정답 선공개 없음. `sourceConditions` **10/10**, 정확한 `mappedTo` 경로 **13/13**; `caption`이나 접근성 설명만으로 실제 도형 요소를 대체하지 않았다.
- 원문 `sourceQuote` 연속 발췌 **4/4 PASS**, 각각 **37·32·23·31자**(정확한 내용은 개별 `VISUAL_AUDIT.md`). 그러나 `number-line-figure-v1` 최상위 필드 계약은 **`sourceQuote`를 허용하지 않는다**. 이 키를 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`이므로 JSON에는 넣지 않고 감사서에서 길이·원문 일치 검증을 보존했다. **JSON 안의 sourceQuote 충족은 0/4(기능 비지원)**로 별도 기록한다. 엔진·린터·검사 기준을 바꾸지 않았다.

## 실행한 기술 검사 vs. PLAN_ONLY 미실행

| 검증 | 실제 결과 |
|---|---|
| 43문항 원문·답·풀이와 P/S 86축 독립 감사 | 43/43 직접 계산상 정답 일치, 86/86 판정 기록 |
| 기존 이미지 | PNG 7/7 직접 대조, 연결 SVG 33/33 접근성·XML, 자산폴더 모든 SVG 62/62 XML |
| sourceQuote 원문 연속 검증 / JSON 필드 지원 | 4/4 PASS / **비지원 0/4** |
| sourceConditions / mappedTo 실제 경로 / 정적 패리티 | 10/10 PASS / 13/13 PASS / 4/4 PASS |
| `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow` | 4 OK, 0 FAIL, 0 SKIP |
| 같은 `plan-lint.cjs` full | 4 OK, 0 FAIL, 0 SKIP |
| 신규 공식 SVG 렌더·PNG 생성·Chromium·기존/신규 픽셀 일치·PC·390px 학생 화면·A4 PDF·쪽수/잘림·JS 연결·게시 | **NOT_RUN — 사용자 지정 PLAN_ONLY** |

- JS·기존 SVG/PNG·원본 서술·레거시 계획·공유 메타·엔진·테스트·다른 라인 작업은 그대로 보존했다. 이번 변경은 해당 정확한 두 `production/plans/<stem>/`의 실행형 JSON 4개와 감사서 2개, 이 운영 감사서 **총 7개 신규 파일**뿐이다.
- 이 문서는 **PR 병합 전 검증 기준의 정적 감사서**다. PR 번호·보호 병합 결과·원격 blob SHA 일치는 실제 원격 확인 후 종료 보고에서 별도로 남긴다. 렌더 이후의 학생 가독성·축척·라벨 겹침·정량적 패리티는 후속 공장 담당이다.

## 다음 사이클 후보 (제3시험지 감사·제작 없음)

1. `archive/exams/original/high/h1/1final/20_금당고_1학기_기말_고1_기출.js` — 22문항/44축, P PNG 2·S SVG 18. 기존 공식 plan `q2-solution-v4.plan.json`, `q3-solution-v4.plan.json` **2개를 보존·재검증**할 필요가 있다.
2. `archive/exams/original/high/h1/1final/20_매산고_1학기_기말_고1_기출.js` — 20문항/40축, P PNG 4·S SVG 18, exact stem 기존 공식 plan·완료 감사 없음.

두 후보 모두 `main`에 있고 열린 PR 149건 변경 파일과 exact JS/plan/감사 경로 충돌 **0**으로 확인했다. 사전순 앞의 2021 효천고는 열린 **PR #1985가 정확한 JS 파일을 변경 중**이므로 다음 후보에서 제외했다. 다음 착수에서는 최신 main·열린 PR 전체·기완료 여부를 다시 확인한다.
