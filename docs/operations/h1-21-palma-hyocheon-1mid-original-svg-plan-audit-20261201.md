# 고1 2021 팔마고·효천고 1학기 중간 기출 — SVG production PLAN_ONLY 1사이클 감사

- 기준일: **2026-12-01 KST**.
- 착수 원격 `main`: `337bb668eae79b307755c23076ccd1f7dabc73ae` (PR #3962 MERGED 확인). 재조회 원격 `main`: `2e81c3aab316e5ab8cde642d1382352d84eed750`; 그 사이 4개 커밋 변경은 모두 테스트 관련 5개 경로로 이번 JS·자산·신규 plan과 직접 충돌하지 않음.
- 범위: 정확히 **두 시험지, 43문항, 독립 P 43 / S 43 = 86축**. 직전 2021 순천고·제일고(#3962)는 재작업하지 않음.
- 실제 참조 문서: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 현재 `production/AUTHOR_GUIDE.md` 및 실제 solid-figure-v1 계약. 원본·메타·엔진 수정 없이 plan/draft 감사만 수행한다.

## 1. 선행 적격성·충돌·보존

| JS 정확한 경로 | Blob SHA | 문항 / 현행 교과 | 연결 P PNG | 연결 S SVG | 기존 공식 plan/감사 |
|---|---|---|---|---|---|
| `archive/exams/original/high/h1/1mid/21_팔마고_1학기_중간_고1_기출.js` | `6088545a67ecffd60e2f9444a04c4978bf987705` | 21 / 전부 `수학(상)` | q11 1개 | q06·11·18·19·20·21 6개 | 0 |
| `archive/exams/original/high/h1/1mid/21_효천고_1학기_중간_고1_기출.js` | `83378212a00060ca3b5b37a534ce1d10f450e7fa` | 22 / 전부 `수학(상)` | q14 1개 | q07·09·10·14·21 5개 | 0 |

- 두 JS를 원격 main에서 직접 가져와 `window.questionBank`를 문항 객체로 파싱했다. ID 연속성 **43/43**, `content`·`choices`·`answer`·`solution`·`standardCourse` 및 `image`·`solutionImage`를 문항별로 확인했다.
- 원격 GitHub contents 디렉터리 목록에서 JS 연결 **PNG 2/2·SVG 11/11 존재** 및 Git blob을 확인했다. SVG 11개 텍스트의 `<svg>`, `<title>`, `<desc>`, 닫는 `</svg>`을 확인했으나 완전 XML 파서·실제 렌더·원본 PDF 실물/PNG 픽셀 판독은 **NOT_RUN / EVIDENCE_DEBT**다. 디렉터리의 사용하지 않는 구버전 SVG는 11개에 포함하지 않는다.
- 열린 PR 검색 양 끝에서 **191개** 고유 오픈 PR을 수집하고 실제 changed-file 파일 목록 191개를 각각 조회했다. **190건 성공**, 총 4,007 changed entries / 고유 3,822경로; **#956 한 건만 422** `diff is taking too long`. 이 결과는 착수 시점의 스냅샷이다.
- #1405 actual paths에 **두 후보의 `archive/data/item-4slot/.../*.4slot.json`** 존재. 이것은 문제은행 4-slot 분류 메타이고 `production/plans/<stem>/` 공식 도형 plan과 별개다. 두 4-slot 파일은 보존·비수정.
- #1985 **282개 실제 변경 경로**와 #3930 **6개 배포 경로**를 대조했다. 이번 두 JS·현행 PNG/SVG·신규 plan·감사 경로와 직접 충돌은 **0**. #956 조회 불가 때문에 전체 오픈 PR의 완전 충돌 없음 판정은 할 수 없으므로 **EVIDENCE_DEBT OPEN**을 유지한다.
- 이 두 시험지의 legacy `*_plans`는 현행 1mid 디렉터리에 없고, 공식 `production/plans/<exact stem>`도 기존 경로가 없다. 기존 서술 감사 이력은 현재 공식 생산 plan으로 간주하지 않는다.

## 2. 독립 P/S 86축 감사 및 계산 검증

- 팔마고 `production/plans/21_팔마고_1학기_중간_고1_기출/VISUAL_AUDIT.md`: **21행**. P 기존1 / EXEMPT20, S 기존6 / EXEMPT15 = 42축.
- 효천고 `production/plans/21_효천고_1학기_중간_고1_기출/VISUAL_AUDIT.md`: **22행**. P 기존1 / EXEMPT21, S 기존5 / 신규 계획1(q12) / EXEMPT16 = 44축.
- 합계: 문제 P 기존2·EXEMPT41, 해설 S 기존11·신규 계획1·EXEMPT31 → **86축**. 문제 단계에서는 아직 풀이로 얻어야 하는 길이·정답·접점 등을 공개하지 않는다.
- 각 행은 문제축과 해설축을 서로 독립 판정하고 정답/식 대입/인수분해/판별식/근·계수·나머지 연산을 한 줄씩 재확인했다. 수학 검산은 텍스트 연산과 원문 해설 간의 논리적 일치 확인이며 별도 CAS·원본 시험지 PDF 바이트 대조는 NOT_RUN이다.
- **팔마고 q12**: 발문 `a≤0`와 분모 `2a` 및 `√(-a)`의 충돌로 `a=0`에서는 식이 정의되지 않는다. 현행 해설은 `a<0`에서 값을 `-2`로 계산한다. source-condition 경계의 결함 후보를 **OPEN/EVIDENCE_DEBT**로 기록하고 기존 JS를 수정하거나 해결로 처리하지 않는다.

## 3. 신규 공식 production plan (1개, 현 단계 미검증)

- `archive/tools/geometry-equation/production/plans/21_효천고_1학기_중간_고1_기출/q12-solution.plan.json`: `solid-figure-v1`의 원기둥과 바닥 반지름 `r`, 높이 `h` 치수선. 해설의 `(x+2)^2(x+5)π`에서 `r=x+2,h=x+5`를 얻고, `2πr(r+h)`로 겉넓이 `2π(x+2)(2x+7)`을 검산한다. `a=b=2`, 답 `ab=4`. **해설 전용**이다.
- `sourceQuote`: 현행 JS의 연속 텍스트 **31자 / 정확 포함 / 권장 12–40자 충족**.
- `sourceConditions[].mappedTo`: `solids[0].kind`, `dims[0].label`, `dims[1].label`의 존재를 파싱으로 확인한 **정적 3/3**. `newVisualInformation` 2건은 실제 `dims` 반지름·높이 치수 필드에 각각 연결된다.
- `DRAWN_FEATURE_PARITY`: 신규 plan 데이터 수준의 **정적 필드 대조 완료**(원기둥·r·h, 답 선공개 없음). 그러나 공식 엔진 렌더·독립 SVG 관측기는 NOT_RUN이므로 완성 PASS가 아님.

## 4. 환경 사고와 필수 미완료 관문

- 경량 `git --filter=tree:0` 체크아웃에서 원본 JS·필독 문서 및 공식 엔진 파일 확보에 성공했으나, 문항 자동 검사를 시작한 직후 **실행 환경 연결이 끊겨 unavailable** 상태가 되었다.
- 따라서 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow`, 공식 full lint, `git diff --check`, `git diff --cached --check`, `node --check`의 **정식 로컬 실행 결과는 전부 NOT_RUN/ENV_BLOCKED**다. 정적 수동 확인을 공식 lint PASS로 바꿔 쓰지 않는다. GitHub remote Draft 제안만 가능하며 **병합/출고 불가**.
- **NOT_RUN**: 신규 SVG 렌더, PNG 생성/대체, Chromium PC, 390px 모바일, A4, 인쇄, 학생 문제·해설 화면, 실제 픽셀 패리티, 학생 `image`·`solutionImage` 바인딩, Windows 큐. 원본 JS·SVG·PNG·엔진·메타·레거시·기존 production 계획·타 PR 파일을 변경하지 않는다.
- 병합 전 재개 필수: 실행 환경 회복 → 실제 JS·기존 자산 확인 → 신규 plan 공식 shallow/full 각각 **OK 1 / FAIL 0 / SKIP 0** 확보 → 정적 패리티의 엔진 필드 재대조 → Git diff 두 방식 검사 → Draft를 정상 PR로 전환해 검수 통과 뒤 `main` 병합 → 신규 파일마다 원격 blob SHA를 로컬 Git blob과 개별 비교한다.
- **OPEN 유지**: #956 조회 예외 / 2022 효천고 **q14-S 매핑 부채**. #1405·#1985·#3930 경계는 본 PR에서 건드리지 않는다.

## 5. 다음 두 후보 (이번 사이클 작업 범위에 미포함)

1. `20_매산고_1학기_중간_고1_기출.js`: 20문항, `수학(상)`, ID 연속, 연결 문제1/해설5. 현행 공식 plan 디렉터리 없음; 열린 PR #1405는 별도 4-slot 메타만.
2. `20_매산여고_1학기_중간_고1_기출.js`: 22문항, `수학(상)`, ID 연속, 연결 문제3/해설5. 현행 공식 plan 디렉터리 없음; 열린 PR #1405는 별도 4-slot 메타만.

두 후보는 **다음 작업용 잠정 적격**일 뿐 이번 2시험지 분모·감사·제출에 넣지 않았다. 착수 시 최신 `main`과 모든 열린 PR 실제 changed paths/기존 공식 plan을 다시 확인해야 하며 #956 예외를 보존한다.

## 6. 후속 재개 검증 (2026-12-01 KST)

- 기존 4개 신규 파일·원문·자산은 보존했다. 최신 `main` `6b45a49e8d527e23f0cc570c73d7c7628de6219e`와 Draft head `bb84adac42386e6a7aeda9a0d16fea0f2395de0f`를 재조회했다. 기준 base `2e81c3aab316e5ab8cde642d1382352d84eed750` 이후 main의 변경 3경로는 이 4경로와 겹치지 않았다.
- 열린 PR 총 192건: 본 PR 제외 191건의 실제 변경 경로 조회에서 190건 성공(4,009 entries, 3,825 unique), #956만 조회 예외로 **EVIDENCE_DEBT OPEN**. #1405는 4-slot 메타, #1985·#3930은 이번 신규 파일과 직접 충돌 0.
- 효천고 q12-S: 현행 발문에서 `sourceQuote` 31자 연속 일치, `mappedTo` 3/3 실제 필드 확인, `newVisualInformation` 2개는 `dims[].radius/height`와 `r/h`에 대응한다. `x=1,2,5` 대입, 인수분해 `(x+2)^2(x+5)`, `2π(x+2)(2x+7)`, `ab=4`를 독립 대조했다. 새 문제 그림은 없어서 문제축 정답 선공개 없음.
- 공식 명령 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <q12-solution.plan.json> --shallow` → **OK 1 / FAIL 0 / SKIP 0**. `--shallow` 없이 실행한 full lint도 **OK 1 / FAIL 0 / SKIP 0**.
- base→Draft `git diff --check` PASS. base tree를 임시 인덱스에 읽고 신규 4파일을 staging한 `git diff --cached --check`도 PASS. 두 검사 모두 실제 4파일·184행을 검사했으며 기존 파일 변경은 0.
- 신규 엔진 SVG 렌더·PNG·기존 PNG 픽셀 대조·학생 화면·PC·390px·A4·인쇄·배포는 **NOT_RUN**. 기존 SVG의 정적 텍스트 구조 확인을 실제 픽셀·시각 패리티 PASS로 바꾸지 않는다. 2022 효천고 q14-S 매핑 부채와 #956 조회 예외는 계속 **OPEN**.
