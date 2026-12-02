# 고1 기출 SVG production PLAN_ONLY — 2019 순천고·팔마고 1학기 기말 (2026-11-30)

## 범위·원격 선정

- 직전 2019 금당고·매산고 PR #3875는 `main` 병합 SHA `04a7e69c5c3524aa8372b252cc1e05509e5bc382`, 4/4 원격 blob SHA 검증 완료. 그 네 파일은 건드리지 않았다.
- 이번 **정확히 두 시험지**: `archive/exams/original/high/h1/1final/19_순천고_1학기_기말_고1_기출.js`(21문항, 원본 Git blob `9dcdc2c660609ecfc35694e3c66e916dca9b7e77`)와 `19_팔마고_1학기_기말_고1_기출.js`(21문항, blob `0456cdc8c2548b5353af1defc27ccf86f7b104a3`). 각 id 1–21 연속, 각 `standardCourse=수학(상)` 21/21. 두 원본 JS는 수정하지 않았다.
- 선정 기준 `main=04a7e69c…`에서 두 exact-stem의 공식 `production/plans` 폴더와 완료 운영 감사 일치 항목이 없음을 확인했다. 기존 2019 금당고·매산고·강남여고 감사/plan을 새 작업으로 세지 않는다. 최신 열린 PR **168건의 실제 변경 경로 3,977개**를 확인해 이번 두 JS/PNG/SVG/공식 폴더/운영 감사서와 직접 경로 충돌 0. 새 PR #3878(5경로)·#3879(2경로)도 확인했고, PR #956의 일반 files API 빈 결과는 133개 compare 경로로 복원해 포함한다.
- 직접 읽은 계약: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`와 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 중 수직선 full 계약. Windows 큐·타 브랜치·JS·이미지 자산·엔진 파일 변경 없음.

## P/S 독립 판정과 실제 원본 그림

| 시험지 | 문항 | 문제 P REQUIRED/EXEMPT | 해설 S BENEFICIAL/EXEMPT | 기존 문제 PNG | 기존 해설 SVG | 신규 공식 실행 plan |
|---|---:|---:|---:|---:|---:|---:|
| 2019 순천고 | 21 | 1 / 20 | 19 / 2 | 1 (q12) | 18 | 1 (q09-S) |
| 2019 팔마고 | 21 | 2 / 19 | 17 / 4 | 2 (q11,21) | 17 | 0 |
| **합계** | **42** | **3 / 39** | **36 / 6** | **3** | **35** | **1** |

- **전체 84축:** REQUIRED 3(이미 원본 P 제공), BENEFICIAL 36(S 35개 기존 SVG+S q09 신규 계획), EXEMPT 45, BLOCKED 0. 현재 시각 완료로 오인하지 않는다: 신규 순천고 q09-S는 `SVG_TO_CREATE / NOT_RUN`이며 실제 rendered SVG/학생 연결 없음. 기존 연결 SVG 35개 전부 현재 JS 경로에서 존재, 문제 PNG 3개 전부 존재.
- 두 `VISUAL_AUDIT.md`의 qid별 42행은 P와 S를 별개로 판정하고 각각 독립 수학 검산값을 기록했다. 원본 PNG 3개를 실제 열어 확인: 순천고 q12 ABCD의 폭 6·높이 12·대각선 E, 팔마고 q11 금속판 양끝 접기와 직사각형 물받이 단면, q21 AB 6·BC 4·BE 15°·접힌 C′ 및 BD. 이미지에 풀이값/최종 정답을 선공개하지 않는다.
- 기존 SVG는 XML/텍스트의 점·선·좌표·구간과 해설 계산값을 정적으로 대조했다. **순천고 구형 15개(q03,05,06,07,08,11,12,14,15,16,17,18,19,20,21)의 `title`·`desc` 누락**은 기술 부채다. 팔마고 S 17개는 `role=img`·`title`·`desc`가 존재한다. 원본 자산 교체 금지; 정적 구조 확인을 픽셀 가독성 PASS로 쓰지 않는다.

## 수학 검산 주요 경계와 공식 plan

- 순천고 q09: 교점 `x=(4m+5)/(m−1)`, `y=−3(2m+1)/(m−1)`이며 `m=1`은 교점 없음. x<0 ⇔ −5/4<m<1, y<0 ⇔ m<−1/2 또는 m>1, 교집합 `−5/4<m<−1/2`. 신규 `q09-solution.plan.json`은 `number-line-figure-v1`, SET 두 개와 RESULT 하나; 열림 경계 4개·서로 떨어진 두 조각·서로 다른 선색을 실제 numberLine 필드로 지정. S 전용이며 문제의 답 선공개가 아니다.
- 수직선 capability의 최상위 허용키에 `sourceQuote`가 **없음**(`production/number-line-v1.mjs`의 `onlyKeys`). JS q09 원문 연속 인용 `제 3사분면 위에서 만나도록 하는 실수`(21자)를 **이 감사서 및 개별 감사서에 보존**하고 JSON에 금지 키를 넣지 않는다. `sourceConditions` 3개·`mappedTo` 5개의 실제 JSON 경로·2개 `newVisualInformation`과 SET/RESULT의 수학적 대응을 확인. 독립 부호표본 7개로 교집합을 재검산했다.
- 별도 고난도 검산: 순천고 q14 회전/대칭 최단 AA′=5√2, q20 접하는 두 원의 반지름 제곱합 3+4√5, q21 근 차이 2와 추가식에서 `a=−1,b=−7` → 9. 팔마고 q17 판별식의 정수 `−4…1` 합 −9, q18 비삼각형 조건 `m∈{−1,2,−2/5}` 합 3/5, q19 두 열린 근구간에서 정확히 한 정수 조건 `[-1,0)∪(2,∞)`, q21 접힘각 30°와 C′에서 BD까지 수선거리 `(6√3−4)/√13`. 나머지 35문항도 개별 감사표에서 계산 결과를 기록했다.

## 게이트와 미실행

| 게이트 | 결과 |
|---|---|
| 원본 JS 2개·qid 42개·P/S 84축·실제 원본 PNG 3개 | 확인 |
| 기존 연결 SVG 35개 파일 존재·태그/수학 관계 정적 점검 | 확인, 구형 a11y 누락 15건 분리 |
| 신규 q09 공식 plan-lint `--shallow` | **PASS 1/1** |
| 신규 q09 공식 plan-lint full | **PASS 1/1** |
| sourceQuote 수직선 비지원 계약·21자 원문·mappedTo 5/5·DRAWN_FEATURE_PARITY | **PASS (JSON 정적 범위)** |
| Git diff `--check`, staged `--check`, 범위 외 파일 변경 0 | 병합 전 최종 확인 |
| 신규 SVG·PNG, Chromium, 기존 렌더, 학생 PC·390px, A4, 픽셀 패리티, 게시·JS 연결 | **NOT_RUN (PLAN_ONLY)** |
| PR 정상 병합·병합 후 원격 `main` 파일별 Git blob SHA | 작업 완료 시 별도 확인 |

새 제작물은 공식 `production/plans/<exact-stem>`의 두 VISUAL_AUDIT와 순천고 q09-S plan, 이 운영 감사서뿐이다. 기존 SVG의 화면 품질을 미검증 상태로 남기고 실제 렌더 담당 라인에 넘긴다.
