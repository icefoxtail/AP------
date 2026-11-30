# 26_금당고_1학기_기말_고2_대수_유사 — Visual P/S audit (2026-11-30)

## 범위와 권위

- 원본 JS: `archive/exams/similar/high/h2/1final/26_금당고_1학기_기말_고2_대수_유사.js` @ Git blob `b8c83e01d75197206219f5e9ee0f402f5462bb81`; 21문항, 42축. 현재 `standardCourse=대수` 확인. 현행 `content`, `choices`, `answer`, `solution`, `image`를 직접 확인.
- 기준: `main` 72cd4dcaa0e7d4c817b689b530f4a9b84678b5ca; `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, `production/AUTHOR_GUIDE.md` 최신 원격 판본.
- 충돌 검증: 2026-11-30 GitHub open PR 164건 중 163건의 변경 파일 3,830경로 조회. #956는 GitHub diff 422 발생으로 변경 경로 조회 불가(예외 기록); 확인된 경로에서 이 두 공식 폴더에 닿는 PR은 #3342뿐. #3342 변경 13개는 보존하고, 본 PR은 **그 기존 경로를 변경하지 않음**.
- 본시험지의 `main` 공식 production/plans 폴더는 현재 404(기존 공식 plan 0); JS 옆 `26_금당고_1학기_기말_고2_대수_유사_plans/`은 **레거시 판정/plan**, 공식 production 폴더와 별개다.

## 원본 자산 대조

- 실제 원본 asset 폴더 목록: q04-problem.svg (`bf0f570d9c137a0812b1391b5a7953f9bf30a40c`); q15-problem.svg (`0a45493d415dd699d6d8e991157efe1fd6dd7605`); q19-problem.svg (`dd09ef919880fd80173c19df41b48feb25ba09a3`).
- JS의 `image` 참조는 모두 존재하는 SVG를 가리킨다. 확인된 원본 PNG 0, SVG 3. SVG의 `title`/`desc`, 선·원 등 태그와 Git blob을 읽는 **정적 대조**를 수행했다. 글자가 아웃라인 경로여서 원본 실제 픽셀·라벨 겹침·가독성은 **NOT_RUN**, SVG 원본은 변경하지 않았다.

## 전 문항 P/S 독립 판정 및 수학 검산

`REQUIRED`: 문제를 해석할 필수 그림. `BENEFICIAL`: 풀이 관계를 크게 명확히 하는 그림. `EXEMPT`: 그림이 수식·본문을 반복하거나 문제 정답을 미리 드러냄. `#3342`는 열린 PR의 계획이며 병합·렌더 완료를 뜻하지 않는다.

| qid | Problem (P) | Solution (S) | 수학 재계산·정답 대조 |
| --- | --- | --- | --- |
| q01 | EXEMPT: 코사인함수 식과 보기로 충분 | EXEMPT: 치역 [−6,2]와 주기 2π/3 직접 비교 | ① |
| q02 | EXEMPT: 등차항의 차 | EXEMPT: 3d=12 | 4 |
| q03 | EXEMPT: 사인법칙 반지름 계산 | EXEMPT: 2R=5/sin30° | 5 |
| q04 | BENEFICIAL: ∠C와 두 변 배치, q04-problem.svg 유지; #3342 q04-P | BENEFICIAL: 높이·직각 추가; #3342 q04-S | 10√3 |
| q05 | EXEMPT: 해의 구간을 문제 그림에 미리 표시하면 답 노출 | BENEFICIAL: sin 곡선과 수평선의 열린 두 교점; 신규 q05-S | π/3<x<2π/3 |
| q06 | EXEMPT: 등비항 문턱값 | EXEMPT: 2⁸<500≤2⁹ | 8 |
| q07 | EXEMPT: 시그마 선형성 | EXEMPT: 3·5−2·12 | −9 |
| q08 | EXEMPT: 삼각함수 항등식 | EXEMPT: −cos²C=−1/3 | −1/3 |
| q09 | EXEMPT: 등변사다리꼴 성질이 문장에 명시 | BENEFICIAL: 같은 두 대각선·150°; #3342 q09-S | 8 |
| q10 | EXEMPT: 사인비 관계만으로 계산 | EXEMPT: a:b:c=1:3:3 및 코사인법칙 | 1/6 |
| q11 | EXEMPT: 등비항과 제곱수열 | EXEMPT: 첫 항9/4, 공비4의 합 | (3/4)(4⁸−1) |
| q12 | EXEMPT: 수열 곱의 항 계산 | EXEMPT: r=3, 3+27+243+2187 | 2460 |
| q13 | EXEMPT: 직육면체 길이 조건이 문자식으로 완결 | EXEMPT: x=6, d²=9에서 부피162 | 162 |
| q14 | EXEMPT: 합성함수 치역 구간 식으로 완결 | EXEMPT: sin은 [−π/3,π/3]에서 증가 | −2 |
| q15 | BENEFICIAL: 끼인각과 두 변 배치, q15-problem.svg 유지; #3342 q15-P | BENEFICIAL: AM-GM 등호의 같은 변; #3342 q15-S | 8√3 |
| q16 | EXEMPT: 약수 개수의 정수 계산 | EXEMPT: τ(n)=16의 최소 n 검산 | 120 |
| q17 | EXEMPT: 등차수열 합과 절댓값 | EXEMPT: k=10,d=1,a_m=m−6 | 60 |
| q18 | EXEMPT: 삼각함수 구간이 수식에 주어짐 | BENEFICIAL: 극댓값 2와 x=8의 최솟값 −2; #3342 q18-S | 13 |
| q19 | BENEFICIAL: 대각선 교차·내접 사각형, q19-problem.svg 유지 | BENEFICIAL: CD=8, BD=√85 도출; #3342 q19-S | 2√51/3 |
| q20 | EXEMPT: 유리함수 치역의 정수 합 | EXEMPT: 열린 경계 k<f<3k+10과 정수 개수 식 완결 | k=4 |
| q21 | EXEMPT: 두 합성함수의 대칭·교점 조건이 식으로 완결 | EXEMPT: b∈{1,2,4}, 3<ab≤6에서 모든 경우 분리 | (4,1),(5,1),(6,1),(2,2),(3,2),(1,4) |

- 축 분모: P 21 + S 21 = 42. P 필요 3, S 필요 6, EXEMPT 33; 각 행마다 근거를 별도로 기록했다. 수학 검산은 현행 발문과 해설·보기/정답을 독립 계산해 대조했으며 **확인 범위에서 새 수학 불일치 0건**. 별도의 블라인드 검수자 검증은 NOT_RUN.

## 계획과 품질 상태

- #3342에서 보호할 신규 공식 plan (7개): `q04-problem.plan.json`, `q04-solution.plan.json`, `q09-solution.plan.json`, `q15-problem.plan.json`, `q15-solution.plan.json`, `q18-solution.plan.json`, `q19-solution.plan.json`. 해당 PR은 draft이며 파일을 수정·복사하지 않았다.
- #3342 7개 계획에 대해 JSON 구조의 `sourceConditions[].mappedTo`가 실제 plan 필드로 연결되는지 정적으로 확인했다. 13개 전체 합계 **mappedTo 57/57 경로 존재**, `newVisualInformation` 13/13 비어 있지 않음. 단 **최상위 `sourceQuote` 0/13 (FAIL)**: 기존 PR에서 추가 필요. 13개는 엔진 lint·실물 패리티를 이번 작업의 PASS로 이월할 수 없다.
- 문제축 정답 선공개: 새로운 문제 plan을 작성하지 않았고 #3342의 문제축에 확정 답 수치를 넣지 않는 구조를 정적으로 검토했다. 수치/도형의 실제 렌더 패리티는 NOT_RUN.
- 본 환경은 로컬 20GB 디스크가 가득 찼고 소스 clone은 `No space left on device`로 실패한 뒤 실행 환경이 unavailable로 전환되었다. 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow` / full 및 `production/render-plan.mjs` 실행 **NOT_RUN (ENV_BLOCKED)**. 실제 Chromium, SVG/PNG 출력, 학생 화면, 390px, A4, `DRAWN_FEATURE_PARITY` **NOT_RUN**. 과거 PR의 lint 보고를 이번 PASS로 세지 않는다.
- 기존 시험지 JS·SVG·이미지·레거시 폴더·엔진·Windows 큐 변경 0. 손 SVG 생성 0.
- 새 공식 후보 `q05-solution.plan.json`: sourceQuote `$0 \le x < 2\pi$일 때, 부등식` (원문 정확 포함, 24자), mappedTo 4/4 실제 필드, newVisualInformation 존재, JSON parse 정적 PASS. 그래프는 `INTERVAL_PI [0,2)`, 두 교점 `π/3,2π/3`과 열린 원, `y=√3/2`를 지정. 엔진 shallow/full·렌더는 위 ENV_BLOCKED로 아직 검증되지 않았으므로 **운영 품질 PASS 아님**.

## 후속 필수 게이트

1. #3342의 원문 그대로인 `sourceQuote` 13개를 원 소유 PR에서 보완하고 계획별 shallow/full lint 및 수학·정적 도형 관계를 재확인한다.
2. 본 PR의 신규 plan이 있다면 공식 shallow/full lint, `render-plan.mjs`, 원본 대비 실제 SVG·PNG·390px·A4 검증을 수행해 오류를 고친다.
3. 렌더 전후 기능 불일치·라벨 오류는 `ENGINE_CAPABILITY_PENDING`으로 qid/정확한 누락 기능을 기록한다. 검증 전엔 시각 PASS나 게시 완료를 선언하지 않는다.
4. 정상 검증 후에만 draft 해제·병합·두 공식 폴더 원격 전체 Git blob SHA 일치를 확인한다.

## 재개 실행 검증 (2026-11-30, 실행 기준 main `e8d4f23b123c7f9e5be83ca14d1e276904181d15`)

- 후속 최신 main `8d084988c804f1f7917947018d87adfb48aee8d8`까지 `git diff --name-status` 재확인: 본 시험지 JS·기존 plan·지침 및 본 PR 3개 경로 변경 **0건**. 추가된 파일들은 다른 학년·시험지 소유다.

- 앞의 `ENV_BLOCKED / NOT_RUN`은 **PR 최초 제출 당시 이력**이다. 후속 실행에서는 20GB `/workspace`가 여전히 가득 찼지만, 별도의 `/tmp`에 원격 filtered/sparse checkout을 만들고 `production/setup-spikes.mjs`로 공식 잠금 Node·Python·NotoSansKR 의존성을 정상 설치했다. 엔진·JS·이미지·Windows 큐는 바꾸지 않았다.
- 신규 `q05-solution.plan.json`: 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <해당 plan>` **OK 1 / FAIL 0 / SKIP 0**. 동일 명령에서 `--shallow`를 제거한 공식 **full OK 1 / FAIL 0 / SKIP 0**. 이것은 추정 PASS가 아니라 후속 환경에서 실제 실행한 결과다.
- 독립 정적 검산: `sourceQuote` 24자 및 현행 JS `content.includes(sourceQuote)` **true**; `sourceConditions[].mappedTo` 4/4 실제 경로 존재; `newVisualInformation` 존재. `sin(π/3)=sin(2π/3)=√3/2`이며 `sin(π/2)=1>√3/2`, `sin(0)=0<√3/2`: 해는 **π/3<x<2π/3**. 범위 `[0,2π)`, 두 교점 `intersectionMarker:OPEN`, 교점 수 2는 원문·해설에 합치한다. 이것은 **수학적 STATIC_FIELD_PARITY PASS**이지 렌더된 그림의 `DRAWN_FEATURE_PARITY PASS`가 아니다.
- 공식 `node archive/tools/geometry-equation/production/render-plan.mjs --item <q05 item> --plan <q05 plan> --out <임시 경로>` 실제 **시도**: `FAILED / stage=measure / code=ARCHIVE_PREFLIGHT_FAIL`. `browserType.launch`: `/opt/google/chrome/chrome` 미존재. 별도 Playwright Chromium 설치 시도도 `cdn.playwright.dev` HTTP 403으로 차단. 따라서 SVG 출력·PNG·실제 라벨·기존 그림 1:1 패리티·PC·390px·A4 **NOT_RUN**, 시각 품질은 OPEN. 원본 변경·새 SVG 게시 없음.
- #3342의 13개 plan 경로는 그대로 보존한다. 그 PR의 `sourceQuote` 0/13 누락은 **여전히 FAIL**이며 원 PR 파일을 수정하지 않았다. 다음은 현행 JS의 발문에 정확 포함되는 **인용 보완 제안**으로, #3342 소유자가 원 계획에 붙인 뒤 다시 검증해야 한다. 같은 qid의 P/S에는 같은 발췌문을 쓸 수 있다.

| #3342 plan 대상 | 원문 그대로인 `sourceQuote` 제안 |
| --- | --- |
| q04 P·S | `삼각형 $ABC$에서 $a = 8$, $b = 5$` |
| q09 S | `두 대각선이 이루는 각의 크기가 $150^\circ$` |
| q15 P·S | `삼각형 $ABC$의 넓이가 $12\sqrt{3}$` |
| q18 S | `자연수 $n$에 대하여 $0 \le x \le n$` |
| q19 S | `원 $O$에 내접하는 사각형 $ABCD$` |

- **병합 판단:** 공식 lint·수학 정적 검사는 PASS, **Chromium 실물 렌더 및 DRAWN_FEATURE_PARITY 미완료**로 #3873은 Draft 유지. #3342의 누락 인용도 별도 원 PR 보완 대상이다. 병합 SHA·원격 `main` blob SHA는 아직 존재하지 않으며 PASS로 기록하지 않는다.

## 추가 독립 검증 (2026-11-30, `main` 187c0e7853b2e15c42d2bfc122811636b0aaa5d5)

- 같은 `q05-solution.plan.json`을 별도 sparse Git checkout에서 **공식 `plan-lint.cjs --shallow` 1/1 OK, full 1/1 OK**로 재검증했다. `dependency-lock.json`에 지정된 NotoSansKR.ttf의 실제 SHA-256은 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`로 잠금 값과 일치한다. Node의 잠금 의존성도 엔진 로더의 해시 검사를 사용했다. 검사 기준 완화·폰트 대체 없음.
- Google Chrome for Testing `142.0.7444.175` 실행 파일을 새로 확보하고 버전 출력을 확인했다. 단독 `--headless --no-sandbox` 실행에서 `chrome/browser/process_singleton_posix.cc:292: socket() failed: Operation not permitted (1)`로 종료됐다. 이는 이전의 `Chrome executable missing`과 구별되는 **실행 환경 권한 차단**이다.
- 실제 공식 `production/render-plan.mjs --item .tmp/q05-item.json --plan <q05-S> --out .tmp/q05-render-retry`도 위 바이너리를 `GEOMETRY_BROWSER_EXECUTABLE`로 지정하여 재시도했다. 결과는 **FAILED / measure / ARCHIVE_PREFLIGHT_FAIL**; `figure-result.json`의 Chrome stderr에 같은 `socket(): Operation not permitted (1)`와 `SIGABRT`가 기록되었다. 결과 SVG·PNG가 없으므로 **DRAWN_FEATURE_PARITY, PC·390px·A4·인쇄는 NOT_RUN**이다. 실행 가능한 Chrome과 실제 화면 관측이 복구될 때까지 정상 병합 금지.
- 현재 `q05-S`의 원문 인용·mappedTo 4/4·엄격부등식 해 구간 검산은 변함없이 정적 PASS. #3342의 기존 plan 13개는 읽기 전용 대조만 했고 `sourceQuote` 누락 **13/13**을 직접 재확인했다. 이 PR에서 #3342의 파일을 수정하지 않는다.

## 고정 Chromium production 후속 실측 (2026-11-30, main `bc722cb` 기준)

- 독립 수정 대상 `q05-solution.plan.json`은 원문 인용 24자, `mappedTo` 4/4, `newVisualInformation` 및 `\pi/3<x<2\pi/3`의 수학 해가 일치한다. 공식 shallow/full lint **각 1/1 OK**. 고정 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 실제 Chromium **158.0.8127.0**에서 공식 `render-plan.mjs`를 재실행해 **ARCHIVE_BOUND**. 과거의 `ARCHIVE_PREFLIGHT_FAIL`은 이 실행에서는 재현되지 않았다.
- 공식 Archive Capture: `protectedParity: PASS`, network/asset/bank/naturalSize/displayScale/layout **모두 PASS**, PC 해설 학생 화면 및 390×844 phone **PASS**, `outsideScreenPx=0`. 생성 SVG의 `intersection-h-1/2`는 `data-state=OPEN`이고 실제 PC·390px 화면에서 열린 교점·높이 `\sqrt3/2`·`\pi/3, 2\pi/3` 눈금을 직접 확인했다.
- 별도 실제 Chromium **print-media A4 PDF** 생성 및 첫 페이지 실견: **6쪽**, 각 **594.96×841.92pt(A4)**, 원래 시험지 21문항 해설의 2열 인쇄 레이아웃에서 q05 그림·설명·여백을 확인했다. 이것은 출력 PDF 검증이며 현장 게시/`qualification`이 아니다. `publication: NOT_RUN`, `qualification: NOT_RUN`.
- 관련 #3342 소유 금당고 **7개**도 인용 보완 후 공식 shallow/full lint **각 7/7 OK**, 실물 official render **7/7 ARCHIVE_BOUND**, PC·390px 학생 해설 Capture와 protected parity PASS. 원 PR 최종 13개 중 금당 7개 blob **원격 SHA 7/7 MATCH**. 공식 렌더는 `SOLUTION_VISUAL`이므로 `q04-problem`, `q15-problem`의 실제 문제 화면 배치/정답 노출 최종 게이트는 **NOT_RUN**.
- 범위 밖 JS·SVG·레거시 plan·엔진·Windows 큐 수정 없음. #3342의 문제축 미검증과 실제 publication은 별도 게이트로 남겨야 하며 본 PR의 q05 해설 렌더 성공과 혼동하지 않는다.
