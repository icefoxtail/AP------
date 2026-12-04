# 26_강남여고_1학기_2차_고2_대수_유사 — Visual P/S audit (2026-11-30)

## 범위와 권위

- 원본 JS: `archive/exams/similar/high/h2/1final/26_강남여고_1학기_2차_고2_대수_유사.js` @ Git blob `2039bb2f684409b2d3c3245f4ad8cb0f157378af`; 25문항, 50축. 현재 `standardCourse=대수` 확인. 현행 `content`, `choices`, `answer`, `solution`, `image`를 직접 확인.
- 기준: `main` 72cd4dcaa0e7d4c817b689b530f4a9b84678b5ca; `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, `production/AUTHOR_GUIDE.md` 최신 원격 판본.
- 충돌 검증: 2026-11-30 GitHub open PR 164건 중 163건의 변경 파일 3,830경로 조회. #956는 GitHub diff 422 발생으로 변경 경로 조회 불가(예외 기록); 확인된 경로에서 이 두 공식 폴더에 닿는 PR은 #3342뿐. #3342 변경 13개는 보존하고, 본 PR은 **그 기존 경로를 변경하지 않음**.
- 본시험지의 `main` 공식 production/plans 폴더는 현재 404(기존 공식 plan 0); JS 옆 `26_강남여고_1학기_2차_고2_대수_유사_plans/`은 **레거시 판정/plan**, 공식 production 폴더와 별개다.

## 원본 자산 대조

- 실제 원본 asset 폴더 목록: q03.svg (`474215336e259f7c184e200ead509feedde825fb`); q12.svg (`445f2e0f67cf550cefb604ed78092303391b3833`); q20.svg (`e9683b88c2d45c0abb6e7d0709896d4ddbb407da`).
- JS의 `image` 참조는 모두 존재하는 SVG를 가리킨다. 확인된 원본 PNG 0, SVG 3. SVG의 `title`/`desc`, 선·원 등 태그와 Git blob을 읽는 **정적 대조**를 수행했다. 글자가 아웃라인 경로여서 원본 실제 픽셀·라벨 겹침·가독성은 **NOT_RUN**, SVG 원본은 변경하지 않았다.

## 전 문항 P/S 독립 판정 및 수학 검산

`REQUIRED`: 문제를 해석할 필수 그림. `BENEFICIAL`: 풀이 관계를 크게 명확히 하는 그림. `EXEMPT`: 그림이 수식·본문을 반복하거나 문제 정답을 미리 드러냄. `#3342`는 열린 PR의 계획이며 병합·렌더 완료를 뜻하지 않는다.

| qid | Problem (P) | Solution (S) | 수학 재계산·정답 대조 |
| --- | --- | --- | --- |
| q01 | EXEMPT: 주어진 원 반지름·두 각으로 삼각형이 정해짐 | EXEMPT: B=60°, CA=6sinB 계산 | 3√3 |
| q02 | EXEMPT: 외접원 넓이와 BC 숫자 조건 | EXEMPT: R=5, sinA=8/10 | 4/5 |
| q03 | REQUIRED: 발문이 ‘다음 그림’에 의존; 기존 q03.svg 보존, #3342 q03-P | BENEFICIAL: 둔각의 외부 높이와 직각; #3342 q03-S | 12 |
| q04 | EXEMPT: 일반항 빈칸 수식 | EXEMPT: f(3)=5, g(2)=3 | 8 |
| q05 | EXEMPT: 두 등비항의 직접 계산 | EXEMPT: 2+6 | 8 |
| q06 | EXEMPT: 두 등차항에서 공차 계산 | EXEMPT: d=3, a1=-6, a20=51 | 450 |
| q07 | EXEMPT: S8/S4의 대수 관계 | EXEMPT: r=−2는 a>0 위반, r=2만 남음 | 8/3 |
| q08 | EXEMPT: 시그마 성질 보기 비교 | EXEMPT: 곱의 합은 두 합으로 결정 불가 | ① |
| q09 | EXEMPT: 등차·등비 방정식 | EXEMPT: a=2d, a15/a3=4 | 4 |
| q10 | EXEMPT: 두 삼각형 조건이 수치로 완결 | EXEMPT: 사인·코사인법칙 식 전개로 충분 | 13 |
| q11 | EXEMPT: 호의 비 3:4:5가 문장에 명시 | BENEFICIAL: 세 중심각과 반지름 분할; #3342 q11-S | 3 |
| q12 | REQUIRED: 원내접 사각형 원본 q12.svg 유지 | BENEFICIAL: AC²=147 대각선·맞은편 각; #3342 q12-S | 48√3 |
| q13 | EXEMPT: 등차수열 합의 항등식 | EXEMPT: S4+S12=8(2a+9d) | 112 |
| q14 | EXEMPT: 부분합 차분 항 계산 | EXEMPT: a2+a4+a6=20+80+320 | 420 |
| q15 | EXEMPT: 시그마·등비합 수식 | EXEMPT: 두 합을 독립 계산 | (114,8,6) |
| q16 | EXEMPT: 등차항 절댓값 최솟값 | EXEMPT: n=6,7 두 정수 비교로 충분 | 6 |
| q17 | EXEMPT: 홀·짝 항의 결합 | EXEMPT: a8=−24, a12=−96 | 72 |
| q18 | EXEMPT: 등비수열 조건의 대수식 | EXEMPT: r=4, S12=4¹²−1 | 18 |
| q19 | EXEMPT: 두 적립 조건이 문장·수치로 완결 | EXEMPT: 원리합계 1,809,000원·2,008,000원 | 199000원 |
| q20 | REQUIRED: 교점 순서 파악, 원본 q20.svg 유지; #3342 q20-P | EXEMPT: 두 주기 교점의 일반항을 식으로 계산 | 128 |
| q21 | EXEMPT: 지수의 홀짝 패턴 문제 | EXEMPT: 4항 주기와 잔여 두 항 계산 | −27 |
| q22 | EXEMPT: 삼각형 종류 미지값을 문제에 그리면 답 노출 | BENEFICIAL: c가 빗변인 직각삼각형; #3342 q22-S | ∠C=90° |
| q23 | EXEMPT: S_n의 명시적 이차식 | EXEMPT: a1 예외와 n≥2 부등식 분리 | {2,3,4,5} |
| q24 | EXEMPT: 부분분수 망원급수 | EXEMPT: 첫 분모2·끝 분모26만 남음 | p=2,q=13,p+q=15 |
| q25 | EXEMPT: 귀납법 등식과 순서 지시 | EXEMPT: k→k+1 분수 약분 단계 | 귀납법 성립 |

- 축 분모: P 25 + S 25 = 50. P 필요 3, S 필요 4, EXEMPT 43; 각 행마다 근거를 별도로 기록했다. 수학 검산은 현행 발문과 해설·보기/정답을 독립 계산해 대조했으며 **확인 범위에서 새 수학 불일치 0건**. 별도의 블라인드 검수자 검증은 NOT_RUN.

## 계획과 품질 상태

- #3342에서 보호할 신규 공식 plan (6개): `q03-problem.plan.json`, `q03-solution.plan.json`, `q11-solution.plan.json`, `q12-solution.plan.json`, `q20-problem.plan.json`, `q22-solution.plan.json`. 해당 PR은 draft이며 파일을 수정·복사하지 않았다.
- #3342 6개 계획에 대해 JSON 구조의 `sourceConditions[].mappedTo`가 실제 plan 필드로 연결되는지 정적으로 확인했다. 13개 전체 합계 **mappedTo 57/57 경로 존재**, `newVisualInformation` 13/13 비어 있지 않음. 단 **최상위 `sourceQuote` 0/13 (FAIL)**: 기존 PR에서 추가 필요. 13개는 엔진 lint·실물 패리티를 이번 작업의 PASS로 이월할 수 없다.
- 문제축 정답 선공개: 새로운 문제 plan을 작성하지 않았고 #3342의 문제축에 확정 답 수치를 넣지 않는 구조를 정적으로 검토했다. 수치/도형의 실제 렌더 패리티는 NOT_RUN.
- 본 환경은 로컬 20GB 디스크가 가득 찼고 소스 clone은 `No space left on device`로 실패한 뒤 실행 환경이 unavailable로 전환되었다. 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow` / full 및 `production/render-plan.mjs` 실행 **NOT_RUN (ENV_BLOCKED)**. 실제 Chromium, SVG/PNG 출력, 학생 화면, 390px, A4, `DRAWN_FEATURE_PARITY` **NOT_RUN**. 과거 PR의 lint 보고를 이번 PASS로 세지 않는다.
- 기존 시험지 JS·SVG·이미지·레거시 폴더·엔진·Windows 큐 변경 0. 손 SVG 생성 0.
- 추가 신규 plan 0: 이 시험지의 다른 시각 필요축은 열린 #3342 계획 또는 보존 원본 SVG로 연결되며, 중복 작성하지 않았다.

## 후속 필수 게이트

1. #3342의 원문 그대로인 `sourceQuote` 13개를 원 소유 PR에서 보완하고 계획별 shallow/full lint 및 수학·정적 도형 관계를 재확인한다.
2. 본 PR의 신규 plan이 있다면 공식 shallow/full lint, `render-plan.mjs`, 원본 대비 실제 SVG·PNG·390px·A4 검증을 수행해 오류를 고친다.
3. 렌더 전후 기능 불일치·라벨 오류는 `ENGINE_CAPABILITY_PENDING`으로 qid/정확한 누락 기능을 기록한다. 검증 전엔 시각 PASS나 게시 완료를 선언하지 않는다.
4. 정상 검증 후에만 draft 해제·병합·두 공식 폴더 원격 전체 Git blob SHA 일치를 확인한다.

## 재개 실행 검증 (2026-11-30, 실행 기준 main `e8d4f23b123c7f9e5be83ca14d1e276904181d15`)

- 후속 최신 main `8d084988c804f1f7917947018d87adfb48aee8d8`까지의 변경 파일을 `git diff --name-status`로 재확인: 이 시험지의 JS·기존 plan·지침 및 본 PR 3개 경로 변경 **0건**. 신규 병합은 다른 학년·시험지 폴더만 건드렸다.

- #3873 제출물 3파일은 #3342의 13개 신규 JSON과 파일 단위로 **겹치지 않음**을 다시 확인했다. 최초 감사의 디스크 실패와 lint·렌더 `NOT_RUN`은 당시 기록으로 보존한다. 후속 실행에서는 임시 체크아웃과 공식 `production/setup-spikes.mjs`의 잠금 의존성을 이용하여 같은 PR의 금당고 q05-S 공식 shallow **1/1 PASS**, full **1/1 PASS**를 얻었다. 이 강남여고 폴더에는 신규 실행 plan이 없으므로 강남여고 측 lint 분모는 0개다.
- 후속 공식 렌더 시도 결과는 `ARCHIVE_PREFLIGHT_FAIL`(Chromium 실행 파일 부재), 설치 경로의 CDN HTTP 403. 이 시험지의 #3342 도형 6개는 변경하지 않았고 해당 원 PR의 렌더·패리티를 대신 검증한 것이 아니다. 이 시험지 SVG/PNG·PC·390px·A4·DRAWN_FEATURE_PARITY는 **NOT_RUN**이다.
- #3342 13개 plan에 최상위 `sourceQuote`가 없다는 기존 결함은 그대로 **FAIL**. 아래는 이 시험지 현행 JS 발문에서 발췌한 **원문 일치 보완 제안**이며, 기존 PR이 이 표를 참고해 원 JSON을 수정해야 한다. 이 PR은 #3342 소유 파일을 변경하지 않는다.

| #3342 plan 대상 | 원문 그대로인 `sourceQuote` 제안 |
| --- | --- |
| q03 P·S | `다음 그림과 같은 삼각형 $ABC$의 넓이를 구하면? [3점]` |
| q11 S | `반지름의 길이가 $4$인 원 위의 세 점` |
| q12 S | `그림과 같이 원에 내접하는 사각형 $ABCD$` |
| q20 P | `함수 $y = \sin \pi x$` |
| q22 S | `[서술형 1] 삼각형 $ABC$에 대하여` |

- **병합 판단:** #3873의 q05-S lint·정적 검산은 후속 PASS지만 실제 렌더/시각 패리티가 없어 **Draft 유지**. #3342의 기존 계획 6개에 lint·렌더 PASS를 임의로 이월하지 않는다. 병합·원격 blob 확인은 아직 수행하지 않았다.

## 고정 Chromium production 후속 실측 (2026-11-30, main `bc722cb` 기준)

- 기존 #3342 소유 계획 **강남여고 6개**를 원 PR 변경 경로로 구분하고 보존했다. 원문 `sourceQuote`를 #3342에 보완한 뒤 공식 shallow/full lint **각 6 OK / 0 FAIL / 0 SKIP**를 직접 실행했다. `mappedTo`, `newVisualInformation`은 유지하고 수학 관계를 재검산했다.
- NotoSansKR.ttf 잠금 해시 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`, 실제 Chromium **158.0.8127.0**에서 공식 `production/render-plan.mjs`로 6축을 렌더했다. 최초 q11-S는 `LAYOUT_INVENTORY_INCOMPLETE: O-name`으로 실패했다. 원의 세 구간에 대응하는 90°/120°/150° 표기를 중심부 호에서 바깥 원호 라벨로 옮기고 캔버스를 720×600으로 조정한 수정본이 **ARCHIVE_BOUND**로 재검증되었다. 그 외 5개도 **ARCHIVE_BOUND**. 최종 **6/6**.
- 각 계획의 공식 Capture `protectedParity`, network/asset/bank/naturalSize/displayScale/layout, **PC 학생 해설 화면 및 390px phone**이 모두 PASS. 실제 캡처를 육안 대조하여 삼각형·원호·사인 곡선의 선/보조선/라벨을 확인했다. #3342 최종 13개 blob 중 해당 6개 **원격 SHA 6/6 MATCH** (q11 수정 커밋 `6b17b1f01e55adbea6f3203f894b92f2f85e4d8d`).
- **범위 한계:** 공식 `render-plan.mjs`의 Archive 대상은 `SOLUTION_VISUAL`이므로 `q03-problem`, `q20-problem`의 실제 문제 화면 배치·정답 선공개 문제 여부는 별도 문제축 실물 검수 **NOT_RUN**. 현장 게시/`qualification`도 **NOT_RUN**. 기존 시험지 JS/SVG, 엔진, Windows 큐 변경 없음. 이 두 문제축 게이트 없이 #3342를 최종 출판 PASS로 선언하지 않는다.
