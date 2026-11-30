# 강남여고 1학기 중간 고2 대수 유사2 — SVG 전수검수

원문: `archive/exams/similar/high/h2/1mid/26_강남여고_1학기_중간_고2_대수_유사2.js` (25문항 × 2축 = 50축).
원본 기출 비교: `archive/assets/images/26_강남여고_1학기_중간_고2_대수/q19.png`에는 O,A,B,P,Q와 두 반지름, 안팎 호 및 회색 부채꼴 띠가 있다. 생산 q19 두 플랜은 이들 요소를 1:1 대응하고 θ와 r/2 라벨을 보완했다. 띠의 연한 채움은 면적 문항에 필요한 표시다. 기존 SVG의 흰 캔버스 `<rect fill="#fff">`는 배경으로서 도형 면 채움 결함과 구별한다.
22개 production plan의 shallow와 full `plan-lint`는 모두 22 OK, 0 FAIL. 그러나 실제 `render-plan.mjs`가 브라우저 시작 단계에서 `socket() failed: Operation not permitted (1)`로 실패하므로 아래의 DRAWN_FEATURE_PARITY는 PASS가 아닌 NOT_RUN이다.

| 파일/qid | 축 | 기존결함/판정 | capability | plan경로 | plan-lint shallow/full | DRAWN_FEATURE_PARITY |
|---|---|---|---|---|---|---|
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q01 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q01 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q02 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q02 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q03 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q03 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q04 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q04 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q05 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q05 | 해설 | P(3,-4), 동경·점선 수선·직각·3·4·5 라벨 | construction-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q05-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q06 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q06 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q07 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q07 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q08 | 문제 | ENGINE_CAPABILITY_PENDING: 미지수 m의 지수함수 계수와 두 수평선 사이 정확한 곡선형 면적 띠를 답 노출 없이 구성할 파라미터/영역 엔진 | ENGINE_CAPABILITY_PENDING | — | N/A | PENDING |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q08 | 해설 | 2개 지수곡선·y=1,9 점선·수평거리3. ENGINE_CAPABILITY_PENDING: 정확한 곡선형 띠 면적 경계 | multi-curve-figure-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q08-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q09 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q09 | 해설 | x=3 점근선·(7,5) 좌표·수선 | logarithmic-affine-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q09-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q10 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q10 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q11 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q11 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q12 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q12 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q13 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q13 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q14 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q14 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q15 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q15 | 해설 | tan(2x), 주기 π/2, 수직점근선 | trigonometric-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q15-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q16 | 문제 | 경계 4개·면적 음영, 문제의 정수점 답 누설 없음 | multi-curve-figure-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q16-problem.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q16 | 해설 | 정수 좌표점 11개를 x=1,2,3 열에 1·3·7개 | multi-curve-figure-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q16-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q17 | 문제 | ENGINE_CAPABILITY_PENDING: 기호 a²로 표시한 점 B,C·수선·사다리꼴을 정확히 유지하는 변수 좌표 도형 엔진 | ENGINE_CAPABILITY_PENDING | — | N/A | PENDING |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q17 | 해설 | A,B,C,D 사다리꼴·수선. ENGINE_CAPABILITY_PENDING: 비동일 배율의 직각표식 | logarithmic-affine-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q17-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q18 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q18 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q19 | 문제 | 원본 q19.png의 O,A,B,P,Q, 동심호·띠와 채움; 누락 θ·r/2 라벨 보완 | construction-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q19-problem.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q19 | 해설 | 호·경계선·θ, r/2 길이·둘레·면적 해설, 불필요한 채움 배제 | construction-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q19-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q20 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q20 | 해설 | 둔각 θ, 제2사분면 3:4:5 직각삼각형·보조점선 | construction-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q20-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q21 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q21 | 해설 | cos2x와 y=1, -1/2 교점 2+4개 | trigonometric-spike-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q21-solution.plan.json | OK/OK | NOT_RUN |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q22 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q22 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q23 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q23 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q24 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q24 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q25 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_강남여고_1학기_중간_고2_대수_유사2.js/q25 | 해설 | x/π 수직선의 두 열린 구간과 제외된 1/2 | number-line-figure-v1 | archive/tools/geometry-equation/production/plans/26_강남여고_1학기_중간_고2_대수_유사2/q25-solution.plan.json | OK/OK | NOT_RUN |

실행 가능 생산 플랜 12축, 엔진 기능 대기 2축, SVG 불필요 36축, 합계 50/50축.

운영 병합 게이트: 브라우저 검증이 가능한 환경에서 실제 렌더된 점·지시선·보조선·점선·각·직각·길이·라벨과 원본 이미지 1:1 독립 관측이 PASS할 때까지 main 병합 금지. SVG/시험지 JS/엔진은 이 변경에서 수정하지 않았다.

## 2026-11-30 후속 1사이클 — Draft #3362 유지

- 기준: 최초 비교 시점 `main` `0b72f84573fec401a46f5c1d21d15a6d525d9a6d`, 기존 Draft #3362의 선행 head `ec5c7c519cf037133b12a3d4786f6fda0097b975`. 후속 확인 중 `main`이 `923d6f92c8335a6344ed81fff8128b0da305ccb8`(#3923 고1 별도 시험지)로 전진했으며, 새 변경 5개 파일은 본 두 폴더와 겹치지 않음을 재대조했다. 병합된 #3917은 **독립 감사서**에 한정되므로 여기의 12개 생산 plan을 완료로 승격하지 않는다. #3873은 별도 시험지에서 병합되었고, #3342는 별도 Draft로 보존한다.
- #3917 감사 지적의 `sourceQuote` 원문 일치/12–40자 결함을 이 파일군 **10개** 생산 plan에서 보정했다. 두 시험지 전체 20개 일반 plan의 인용문을 실제 시험지 JS 문자열에 대조해 20/20 exact-match를 확인했다. 수직선 2개는 규약상 `sourceQuote` 예외다.
- 감사 지적의 `mappedTo` 결함 중 강남 q15-S, q16-S, q17-S, q19-S, q20-S, q25-S의 경로/식별자를 실제 plan의 점·선·호·행과 대응시켰다. 특히 q19-S의 고리 둘레 조건은 `planeMarks.arcs`와 `displaySegments` **양쪽**을 가리킨다. `newVisualInformation`은 원래 모두 존재했다. 임의의 미해결 기호값을 숫자로 확정하는 변경은 하지 않았다.
- 공식 `plan-lint.cjs`: 명시적 `q*.plan.json` 22개 입력으로 shallow **22 OK/0 FAIL/0 SKIP**, full **22 OK/0 FAIL/0 SKIP**. 앞선 감사가 지적한 필드의 실제 원문 불일치가 full lint의 OK에도 남았다는 사실은 별개다. 여기의 OK는 구조 검사이지 인용/도판/수학/화면 패리티의 증명은 아니다. 잠금 글꼴 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 확인.
- 공식 `render-plan.mjs` 실제 **1회 시도/실패**: q05-S를 `--item/--plan/--out`으로 호출했으나 `ARCHIVE_PREFLIGHT_FAIL`(stage=`measure`), Chromium 142 실행에서 `socket() failed: Operation not permitted (1)` 발생. 문제 plan 결함으로 단정할 수 없는 환경 차단이다. **나머지 21개 plan 렌더는 NOT_RUN**. PC·폭 390px·A4의 문제/해설 최종 화면 및 픽셀 기반 정답 선공개 검사도 **NOT_RUN**. q16-P, q19-P 및 타 시험지 q08-P의 정답 노출 여부는 구조·라벨 정적 검토에 한하며 화면 PASS로 인정하지 않는다.
- **ENGINE_CAPABILITY_PENDING 문제축 2개**: q08-P(미정 지수계수 m 및 곡선형 음영 띠), q17-P(기호 a²에 의존하는 변수 좌표/수선/도형). **부분 도판 부채 2개**: q08-S(정확한 곡선형 면적 띠), q17-S(직각 표시). 기존 원본 PNG·현재 SVG·시험지 JS·geometry 엔진·Windows 큐는 수정하지 않았다.
- 소유 범위의 수정은 기존 Draft 브랜치와 파일 이력을 유지하는 후속 커밋으로만 납품한다. 문제/해설 실렌더, 원본 대비 1:1 특징, 390px/A4 및 문제축 정답 비노출이 PASS하기 전에는 #3362의 Draft 해제·main 병합 금지.

## 2026-11-30 후속 2사이클 — 실제 Chromium 158 렌더 및 학생 화면

- 최신 확인 `main`은 `5bff5bea82dcf176448847304786bd014bdf843f`, 검증 시작 전 #3362 head는 `069cdae52bb89f057c3a580a0ddf6ae973ea042d`. 다른 시험지/열린 PR의 파일을 수정하지 않았다. `@sparticuz/chromium@158.0.0` 실행 파일을 임시 검증 공간에 마련해 Playwright의 실제 브라우저 시작과 페이지 로딩에 성공했고, 공식 `production/render-plan.mjs`를 `GEOMETRY_BROWSER_EXECUTABLE=/tmp/chromium`으로 실행했다. 잠금 글꼴 SHA-256은 앞 절과 동일. 이전 Chromium 142 `socket EPERM` 기록은 당시 실패 이력으로 남기되 현재 환경 차단으로 오인하지 않는다.
- 최초 22개 전수 공식 렌더 중 이 시험지 12개는 **8 `ARCHIVE_BOUND` / 3 `WORKER_TIMEOUT` / 1 `LAYOUT_INVENTORY_INCOMPLETE`**였다. 기본 10초 작업자 제한으로 실패했던 q08-S, q16-P, q16-S를 지원 설정 `GEOMETRY_WORKER_TIMEOUT_MS=120000`으로 재시도했다. q08-S는 **120초에서도 `WORKER_TIMEOUT`**; q16-P/S는 계산 후 `tick-y-1-label` 자리 충돌이 확인됐다. q21-S는 `tick-x-2π/3`, `tick-x-5π/3`, `tick-y-−1/2` 배치 실패였다.
- 최소 수정: **q16-P 및 q16-S의 y=1 보조 눈금만 삭제**(곡선/경계/실제 좌표는 보존). 두 축 모두 공식 재렌더 **`ARCHIVE_BOUND`**. 문제축은 경계와 내부 색칠만 있고 정수점 11개 및 정답 개수는 표시하지 않는다. 해설축에는 x=1·2·3 열의 1+3+7점과 11점 설명을 보존했다. **q21-S는 충돌하는 보조 눈금 2π/3·5π/3·−1/2를 지정 목록에서 제거**; `axisTickPiStep` 자동 추가 방식도 동일 충돌로 한 차례 실패하여 적용하지 않았다. π/3·π·4π/3와 y=1 눈금, 두 수평선, 2+4 교점 6개, 원문 해설의 여섯 근 값은 유지되며 마지막 공식 재렌더 **`ARCHIVE_BOUND`**. 화면에서 A4 q21의 6개 교점과 근 열거를 직접 확인했다. 보조 눈금 생략을 전체 패리티 자동 승인으로 간주하지 않는다.
- **최종 공식 plan 결과: 11/12 `ARCHIVE_BOUND`, 1/12 `FAILED`(q08-S 작업자 120초 시간 초과).** 최초 22개 배치와 각 재시도 결과 JSON·SVG·독립 검증 임시 화면은 로컬 `.tmp/archive/qa3362-20261130/`에 기록했다. `plan-lint.cjs` full은 수정 후에도 이 시험지 **12/12 OK**, 전체 대상 **22/22 OK**; shallow도 전체 **22/22 OK**. 이 lint 수치는 실제 SVG 렌더/의미·패리티의 합격 수가 아니다.
- 학생용 브라우저 검증은 원본 시험지 JS를 **파일 변경 없이 메모리에서만** 후보 `image`/`solutionImage`로 연결하여 수행했다. **q16-P·q19-P**는 1440px PC·390px 시험 화면에서 이미지 로딩, 칼럼 넘침·잘림 없음 확인; q16은 정수점/정답 비표시, q19는 O,A,B,P,Q·내외호·회색 띠 및 θ·r/2가 보이고 숫자 정답은 노출되지 않는다. 공식 성공 해설 **9개**는 1440px·390px 해설 화면에서 전부 이미지 로딩·영역 넘침 검사 통과. q08-S는 최종 SVG가 없어 화면 **NOT_RUN**이다.
- A4 문제·해설 PDF를 실제 생성했고 q19 문제/해설 및 q21 해설 인쇄 페이지를 열어 도판·라벨·쪽 테두리 배치를 육안 점검했다. **전체 페이지의 독립 1:1 원본 패리티 및 최종 배포 바인딩은 여전히 미승인**이다. 검증 로컬 서버에 없는 Archive2 카탈로그 shard JSON은 404로 남았으나 검증한 SVG의 로딩을 막지는 않았다. 이 미제공 보조 자료까지 포함한 운영 환경 테스트는 따로 필요하다.
- 실제 `AUTHOR_GUIDE.md` 계약과 감사 대조 후 **q08-P**(미정 m과 수평 y 범위의 곡면 띠), **q17-P**(변수 a²에 따른 점·사다리꼴)를 `ENGINE_CAPABILITY_PENDING`으로 유지. q08-S의 정확한 곡선형 띠 및 q17-S의 비동일 배율 직각표식도 **부분 도판 부채**다. `multi-curve`의 현행 `regions` x-구간 기능을 가로 y=1~9 띠의 정확한 대체로 오인하지 않는다. 원본 PNG·기존 SVG·시험지 JS·공통 엔진·Windows 큐를 변경하지 않았다.
- #3362는 **Draft 및 미병합 유지**. q08-S 실렌더 실패, 부분/미지원 4축, 전축 독립 도판 패리티와 최종 출판 검증이 남으므로 정상 병합 승인 범위에 도달하지 않았다.
- 마감 직전 `main`이 추가 2커밋으로 **`1457ca311f04d9be9ca57aae8749fd666409e7e9`**까지 전진한 것을 재확인했다. `5bff5bea` 대비 변경 5개는 `23_순천여고`·`23_여천고`의 별도 plan/감사 및 운영 문서이며 이 시험지 파일과 겹치지 않는다.

## 2026-11-30 후속 3사이클 — q08-S 시간 초과 해소, 독립 병합 게이트 유지

- 기준 Draft #3362 기존 head `99fa516ba52337267224905f5a7201e439122578`. 원격 `main`의 현시점 확인 값 `0f75c96c4489913d65b1e4ea255f455ada7042b5`이며 이 시점에도 #3873은 병합 완료, #3342는 별도 열린 Draft다. 최신 `main`의 `visual_engine/label_layout.py`에는 이미 정적 장애물 공간 인덱스와 탐색 가속이 존재한다. 따라서 이 사이클의 **실험용 엔진 변경은 PR에 포함하지 않는다.** 다른 시험지·Windows 큐·기존 SVG/PNG·시험지 JS 수정 없음.
- q08-S 원인 재현: 원래 플랜은 `8·2^x`를 x=4까지 그려 실제 y=128로 높이 9의 목표 구간을 멀리 벗어나고, 두 곡선 각 수백 표본선분에 대해 라벨 충돌을 반복 탐색했다. Python `build`의 병목을 구분했으며 일시적인 넓은-범위 필터 최적화와 기존 렌더 엔진의 수학/충돌 판정은 유지했다. 현행 `main` 엔진으로 별도 Python 도판 구성도 확인했지만 그 별도 작업공간의 Archive 필수 파일 미비로 *브라우저 공식 크로스체크*는 **환경 차단/중단**이며 성공으로 세지 않는다.
- 승인 가능한 이 플랜의 최소 조정: f의 x 구간을 `[-5,13/4]`, g를 `[-5,1/4]`로 제한. 두 곡선의 `1≤y≤9` 부분 및 가로 차 3을 한 점도 자르지 않는다. `y=1` 수평선의 자동 식 라벨과 충돌하던 **중복 y축 눈금 1개만 제거**. `y=9` 선·축 눈금, F1(0,1), G1(-3,1), 폭 3, `2^x`·`8·2^x` 관계를 유지한다. 공식 `render-plan.mjs`가 Chromium 158에서 `ARCHIVE_BOUND`; 생성 SVG를 이미지로 열어 곡선 방향/높이/선분/라벨을 독립적으로 육안 확인했다.
- 전체 22개 대상으로 공식 `plan-lint.cjs` **shallow 22 OK/0 FAIL, full 22 OK/0 FAIL**. 수정된 실패 3축과 나머지 19축을 동일한 임시 최적화 환경에서 **새로 각각** 공식 `render-plan.mjs` 실행하여 모두 `ARCHIVE_BOUND`(**강남 12/12, 금당 10/10**). 이 수치는 출판 엔진의 도판 생성·기본 관찰 성공이다. 시간 초과 시절의 **19/22** 기록을 지우지 않고 이번 최종 재시험 결과로 갱신한다. 엔진의 단위 라벨 관련 Python 테스트 **172/172 OK**.
- **미해결/병합 차단 유지:** 문제 q08-P는 *미정 m*과 y=1~9 사이 정확한 곡선형 면적 띠를 함께 보일 지원이 없고, q17-P의 기호 `a²`에 종속된 도형도 엔진 기능 대기. 해설 q08-S는 점선과 수평거리 3을 제대로 보이지만 **정확한 곡선형 띠 채움이 미구현**이며, q17-S의 정확한 직각표식도 잔여 부채. 문제축에 해설의 m=8·면적 24·기호값을 이식하지 않았다. 이번 3축 새 완성 SVG에 대한 학생 PC·390px 화면 실제 바인딩, 최종 A4 문제/해설 전체 페이지 및 원본 대비 모든 50축의 독립 1:1 패리티는 **NOT_RUN/미승인**. 앞선 2사이클에서 통과한 일부 PC/390/A4 표본만 이력으로 보존한다.
- **결론:** q08-S 공식 렌더 실패 해소와 22/22 생성 성공을 전체 기능/정답 비노출/출판 패리티 완료로 바꾸지 않는다. #3362는 Draft/미병합, 별도 기출·PR 및 Windows 큐는 보존한다.

## 2026-11-30 후속 4사이클 — 최신 main 공식 교차 렌더·학생 PC/390/A4 재검증

- 검증 시작 `main` `70c6aa92b66fc6c5b900ac497a2a409677e95380`, 재검증 중 최신 원격 `main` `6e071ed3fc3beeaafe751675ca807ca715a5bae3`; 두 커밋 사이 추가 파일 9개는 다른 학교의 plan·감사 문서에만 있으며 공식 엔진 코드·`archive/engine.html`·이 두 시험지 파일에는 변경이 없다. 기존 Draft #3362 head는 `8c1b6c970bb93e27a46ca6a74f77a8af9f56e315`에서 시작했다. 원격 원본 플랜 22개와 감사서 2개(합계 24개)는 시작 시 파일별 Git blob SHA가 일치했다.
- 공식 `plan-lint.cjs`는 shallow **22/22 OK**, 잠금 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`를 갖춘 full **22/22 OK**. 20개 일반 `sourceQuote`는 원본 JS와 **20/20 정확히 일치**, 수직선 2개는 계약상 예외. `mappedTo` 비어 있는 조건 0개(총 34개), `newVisualInformation` 22/22 존재는 별도 정적 검사 결과이며 픽셀 관측을 대신하지 않는다.
- 최신 `main` 공식 `production/render-plan.mjs`, Chromium 158, `GEOMETRY_WORKER_TIMEOUT_MS=120000`으로 22개를 새로 실렌더했다. **전체 22/22 `ARCHIVE_BOUND`(강남 12/12, 금당 10/10)**. 최초 부분 checkout 검증 때 강남 q20-S는 PC에서 `TARGET_SVG_LOAD_FAIL`/`ACTUAL_LOADED_ASSET_SHA_MISMATCH`로 **실패**했고 390px에서는 통과했다. PC의 해당 문항은 긴 문항 자리표시로 대체됐다. 이후 `main`에 추적되는 공통 CSS·JS를 정확히 복원한 동일 엔진 재시험에서 q20-S도 **`ARCHIVE_BOUND`**; 처음 실패를 plan 결함이나 최종 PASS로 지워 기록하지 않는다. 최신 `main`과 시작 main의 공식 엔진 코드/Archive HTML은 동일하다.
- 원본 JS·SVG 파일을 쓰지 않고 임시 시험지 후보에 **문제 q16-P·q19-P, 해설 10개**를 결합해 학생용 `archive/engine.html`을 재로드했다. 1440px PC·390px의 문제/해설 **4/4 화면 PASS**, 25문항 전부 존재, 해당 SVG 2+10개 모두 로드, 대상 칼럼 넘침·문항 자리표시 오류 0, 페이지 외 가로 스크롤 0. 실제 `mode=exam` 문제 화면의 두 도판은 해설 답(정수점 11개·반지름 합 12)을 별도 글자/표식으로 표시하지 않으며 q19는 원본 `q19.png`의 O,A,B,P,Q, 동심 호·연회색 띠와 대조했다. 이것은 미구현 q08-P·q17-P의 비노출 PASS가 아니다.
- 문제 A4 **7쪽**, 해설 A4 **7쪽**을 브라우저 인쇄 PDF로 생성하고 모든 페이지 축소 시트를 직접 확인했다. 대상 SVG의 페이지 내 누락/명백한 잘림 없음. 원본 대비 전 50축 수학·도판의 독립 1:1 판정, 페이지별 세밀한 수식/간격 측정, 실제 출판 바인딩은 **미승인**이다. 로컬 검증에서 소스 추적 가능한 스타일·스크립트는 복원했지만 보조 Archive2 카탈로그 shard 2종은 404여서 실제 운영과 동일한 완전 데이터 환경이라고 말할 수 없다.
- **해결하지 못한 계약 부채:** q08-P의 미지 m과 y=1~9 사이 정확한 수평 곡면 띠, q17-P의 변수 a² 좌표 사다리꼴은 `ENGINE_CAPABILITY_PENDING` 2축. q08-S의 정확한 영역 채움 및 q17-S의 그래프 비등방 배율에서의 직각표식은 **해설 부분 도판 2축**으로 유지한다. 현재 `graphPlan.regions`의 x-구간 띠나 숫자값 대입은 두 문제의 적법한 대체가 아니다. 미지원 문제 축의 수학값을 정답으로 노출시키거나 손그림 SVG·공통 엔진 패치를 생산에 포함하지 않았다.
- 따라서 공식 렌더/학생 화면 **부분 게이트는 통과**, 전체 도판 계약·미지원 문제/해설·출판 게이트는 **BLOCKED**. #3362 Draft·미병합 유지. #3873의 완료분, #3342 별도 Draft, 다른 열린 PR과 Windows 큐는 보존. 다음 두 시험지는 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`이며 이 두 시험지의 계획 작성은 이번 변경에서 실행하지 않았다.

## 2026-11-30 후속 5사이클 — q17-S 직각표식 실생성·화면 재시험, Draft 게이트 유지

- 원격 작업 시작 확인: `main` `e25bea8092f0dd764f1fb647c9b8b29cc1f8ea20`, #3362 Draft head `df350be316da8a06c8dfac3dbb19b0af14702b44`. 마감 재확인 `main` `a3d79d2039f42be95d55e576e5596c91b2b00866`(6커밋 전진)은 다른 시험지 계획·운영 및 테스트 파일 10개 변경뿐이어서 본 두 시험지·공식 시각화 엔진·학생 `archive/engine.html`과 겹치지 않는다. #3362 원격 head는 업로드 전까지 동일했다. 원본 JS·PNG·기존 SVG, 공통 엔진 및 Windows 큐에 손대지 않았다.
- **q17-S 실제 해결 범위:** 기존 공식 `logarithmic-affine-spike-v1`에서 `graphPlan.equalUnits:true`, 448×569 plotCanvas, `overlays.rightAngles`의 B(BC⊥BD)·C(CA⊥CB) 직각 두 개를 구성했다. 해설의 수학 점 A(1,0)·B(4,2)·C(4,0)·D(0,2), 넓이 7, 원문 `y=log₂x`는 유지. 공식 `plan-lint.cjs` 전체 full **22/22 OK**; 변경 q17-S만 `production/render-plan.mjs` + Chromium 158로 새로 실행해 **`ARCHIVE_BOUND`**. 산출물의 `overlay-rightangle-rb`와 `overlay-rightangle-rc`가 존재하고, SVG 원본을 Chromium으로 화면화하여 B·C 직각과 축의 실제 동일 단위 길이를 육안 확인했다. 이 확인은 해설의 직각표식 부채 1개만 해소하며 원본 전축 패리티 인증이 아니다.
- 신생 작업트리의 `/usr/bin/chromium` 래퍼 오류(`ARCHIVE_PREFLIGHT_FAIL`)와 부분 checkout의 MathJax 누락(`MATH_TYPESET_INCOMPLETE`)을 실패 이력으로 남긴다. 테스트 자산을 복원하고 `/tmp/chromium`을 지정하여 같은 q17-S 공식 렌더에 성공했다. 이 사이클에 나머지 21개 계획을 **새로 렌더하지는 않았고**, 직전 4사이클의 21개 `ARCHIVE_BOUND`·SHA 일치 후보를 재사용했다. 따라서 '신규 렌더 22/22'라는 주장은 하지 않는다.
- 후보 전체를 변경하지 않은 학생 `archive/engine.html`에 **메모리에서만** 결합해 강남 PC 1440px/390px × 문제/해설 **4/4 PASS**(두 시험지 합계 8/8): 25문항 전수 존재, 연결 문제 SVG 2개 및 해설 SVG 10개 모두 로드, 문항 자리표시·대상 칼럼/페이지 수평 넘침 0. 보조 CSS/JS와 접근성 index를 `main`의 Git blob SHA와 일치하는 파일로 복원한 뒤 서버 404는 **선택적 Archive2 catalog shard 2개**로 감소; 이 404는 미해결이며 운영 환경 전동일 검증이 아니다. 문제 화면에는 해설 q08의 m=8이나 q17의 a=2를 신규 도판으로 노출하지 않았다. **그러나 미구현 문제 q08-P·q17-P의 도판 비노출 인증이 아니라 그림 자체가 없는 상태**다.
- A4 문제 **7쪽**, 해설 **7쪽**을 다시 인쇄하고 전 페이지 PNG contact sheet를 육안 확인: 새 q17-S 도판은 해설 5쪽에 보이고 도판 누락·명백한 경계 잘림 없음. 원본 도판과 전체 50축의 1:1 수학·시각 동등성, 문항별 세밀 수식 간격, 실제 배포 바인딩은 **NOT_RUN/미승인**이다.
- **남은 문제축 5개:** 본교 q08-P(미정 m·두 곡면 사이 수평 띠), q17-P(미정 a² 사다리꼴), 금당 q18-P(미정 a,b,c의 쌍로그), q19-P(미정 a,k의 중첩절댓값 지수 3교점), q21-P(미정 k·초월좌표)는 모두 `ENGINE_CAPABILITY_PENDING`. **남은 부분 해설 3개:** 본교 q08-S(정확한 곡선형 면적 띠), 금당 q19-S(중첩지수 곡선·3교점), 금당 q21-S(두 번째 x=log₂(3/8) 정확한 수선). 기호·영역/초월좌표 지원은 별도 엔진 확장과 엔진 테스트·가이드 교차검증이 필요하다. 임의 숫자 대입·손그림 SVG나 타 학교 작업을 이번 PR에 섞지 않았다.
- **판정:** 이번에 검증한 q17-S 수정은 Draft 내부의 제한적 정상 변경 가능 범위이나, 전체 production 패리티·정답 비노출·출판 게이트가 남아 **#3362의 `main` 병합은 금지**. #3873 병합분, #3342 별도 Draft, 다른 열린 PR 및 Windows 큐 보존. 다음 시험지 2개(`26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`)는 이번 작업에서 신규 진행하지 않았다.

## 2026-11-30 후속 6사이클 — q08-S 정확한 면적의 공식 보완 도판, 출판 연결 미승인

- 시작 원격 `main` `d0eceef6f3e10322c8432e5dc1101b6ea583ace2`, 새로 전진한 `main` `c0c5978b3a13616b87b49fb5760ce4a2d2c891fb`를 대조했다. 전진분은 다른 기출 plan·감사서와 CI·inventory 변경으로 본 두 시험지/공식 시각화 엔진과 중복되지 않는다. Draft #3362의 작업 시작 head는 `689f8deed6af50645e68078764638b6f420ce6a1`이며, 기존 22개 plan·두 감사서를 삭제하거나 교체하지 않았다. #3873 병합분과 #3342 별도 Draft, 다른 PR·시험지 및 Windows 큐는 수정하지 않았다.
- 현행 `AUTHOR_GUIDE.md`의 `multi-curve-figure-v1` `EXPRESSION` 곡선·`regions.between` 계약으로 **추가 해설 후보** `q08-solution-area.followup.plan.json`을 작성했다. 원문 `y=2^x`, `y=8·2^x` 사이 `1≤y≤9`의 면적을 좌표 맞교환 `(u,v)=(y,x)`으로 옮겨, 정확한 두 경계 `v=log₂u`, `v=log₂u−3` 및 `1≤u≤9` 곡면 띠를 채웠다. 좌표교환은 넓이를 보존하므로 `∫₁⁹ 3 du=24`다. 이 그림의 화면 가로축 기본 글자 `x`는 변환 좌표 `u`에 해당하며 캡션에서 명시한다. 종전 q08-S 원래 지수함수 그림도 보존한다. **두 그림을 시험지 해설 슬롯에 동시 바인딩하지는 않았다**; 따라서 이 보완을 실제 q08-S 출판 패리티 PASS로 승인하지 않는다.
- 두 시험지의 **기존 22개 + 보완 후보 3개 = 25개**를 최신 `main` 공식 엔진의 `plan-lint.cjs`로 명시적으로 검사: shallow **25/25 OK**, full **25/25 OK**, FAIL·SKIP 0. 잠금 NotoSansKR 글꼴 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`, Chromium 158 및 `GEOMETRY_WORKER_TIMEOUT_MS=120000`으로 **새 q08 보완 후보 1개만** `render-plan.mjs` 공식 재생성해 `ARCHIVE_BOUND`, SVG PNG 열어 곡선 경계·영역 채움·눈금·라벨을 직접 확인했다. 기존 22개를 이 사이클에 새로 렌더하지는 않았다. 초기에 필수 MathJax·CSS·JS checkout 부족으로 이 후보에서 `ARCHIVE_PREFLIGHT_FAIL/MATH_TYPESET_INCOMPLETE` 및 한 번의 자산 로드 실패가 있었고, `main`에서 해당 추적 자산을 복원한 뒤 공식 렌더 성공했다. 선택적 Archive2 catalog shard JSON 두 개의 로컬 404는 남는다.
- **해결되지 않은 문제축** q08-P의 미정 `m` 및 정확한 원좌표 수평 면적 띠, q17-P의 미정 `a²`에 종속된 기하 위치는 여전히 `ENGINE_CAPABILITY_PENDING`이다. 현행 `EXPRESSION`은 자유변수 `x`만 평가하므로 문제의 `m`·`a`를 해결값으로 대입하거나 해설 결과에서 문제로 역유출하는 것은 계약 위반이다. 필요한 미정 기호/변수 도형 엔진 확장은 기존 Draft에 혼입하지 않았다. 별도 계약·테스트·공식 렌더를 갖춘 확장 작업은 **NOT_RUN**이며 이 사유로 미지원 축을 완료 처리할 수 없다.
- 이 사이클의 새 후보에 대해 원본 문제·해설 전체의 PC 1440px·390px 학생 화면, A4 문제·해설 PDF 및 50축 독립 원본 1:1 관측은 **NOT_RUN**이다. 과거 5사이클까지의 부분 검증을 이번 후보의 검증으로 재사용하지 않는다. 해설 보완 SVG는 `ARCHIVE_BOUND`이지만 미연결이며, q08-P/q17-P는 미지원, 문제축 정답 비노출의 최종 배포 게이트도 **BLOCKED**다. #3362의 Draft 해제·`main` 병합 금지. 다음 두 시험지는 이전과 동일하게 유지한다.

## 2026-11-30 후속 7사이클 — q08 보완 해설 SVG 연결 및 학생 화면 제한적 실검증

- 최신 `main` 확인값 `fd41ebee43cc3bae8c97d6395bff9a6bce3b9816`은 선행 `e6d0ae6a0b4a0494f0bbde6b818dea767893737d` 이후 다른 시험지 파일만 변경해 본 작업과 겹치지 않았다. 기존 #3362 Draft head `2d252b0a4d004ec511f1d76874eb50de37e27312`를 부모로 **기존 이력을 보존한 후속 커밋**을 만들었다. 제한적 엔진 확장 `xLog`는 별도 **Draft #3960**으로 격리했고, 이것이 미정 문제축의 일반 엔진 지원을 뜻하지 않음을 명시했다.
- 기존 `q08-solution-area.followup.plan.json`의 좌표교환 `(u,v)=(y,x)`을 유지하되 화면의 축 이름을 기본 `x/y` 대신 **`u/v`**로 지정했다. `1≤u≤9`, 두 경계 `v=log₂u`, `v=log₂u−3` 사이의 거리 3, 넓이 `8×3=24`를 독립 계산하고 공식 `renderPlan` + Chromium 158로 **`ARCHIVE_BOUND`**를 새로 얻었다. 공식 SVG를 PNG로 변환해 축 이름·음영·경계·눈금을 실제 육안 확인했다. 첫 재실행의 `SOURCE_SCOPE` 실패는 sparse checkout에 해당 시험지 JS가 빠졌기 때문이며 추적 원본을 복원한 뒤 성공했다. 원래 q08-S plan/기존 파일은 삭제·수정하지 않았다.
- 생성한 `q08-solution-area-followup.svg`를 새로운 별도 자산명으로 보존하고, 시험지 JS의 **q08 `solutionImage`에만** 연결했다. 독립 문제 `image`와 `content` 및 선택지·정답은 변경하지 않았다. 학생용 실제 `archive/engine.html`을 변경하지 않은 채 PC **1440px / 390px × 문제 / 해설 4/4** 재실행: 25문항 존재, q08 도판 해설에 로드, 문제에 미노출, 대상의 넘침·자리표시 오류 0. 시험 A4 **7쪽**, 해설 A4 **6쪽** PDF를 생성하고 전 페이지 축소 시트와 q08 해설 **2쪽**을 직접 확인했다. 대상 SVG 누락·명백한 잘림 없음. 이 시험지는 다른 12개 생산 계획을 이 사이클에 다시 전수 렌더하지 않았으며, q08의 새 도판은 기존 q08-S 원본 그래프와 **단일 `solutionImage` 슬롯을 공유해 동시 표시되지 않는다**.
- 두 시험지 총 25개 plan에 대한 공식 `plan-lint.cjs` **full 25/25 OK / FAIL 0 / SKIP 0**, 본문 JS `node --check` PASS. 새 q08을 포함한 해설 보완 3개만 이번 사이클에서 공식 재렌더 **3/3 `ARCHIVE_BOUND`**. 현재 #3362 원격 변경 파일 **32/32 blob SHA를 로컬과 직접 일치 확인**했다. 화면 확인 당시 선택적 `archive2-catalog-shards-v1` JSON 2건의 404는 남는다. 따라서 완전 운영 데이터 경로나 전 50축 원본 도판의 독립 1:1 패리티를 보증하지 않는다.
- **미지원 문제축 q08-P·q17-P는 여전히 `ENGINE_CAPABILITY_PENDING`**: 미지 `m`으로 정해지는 원좌표 띠, 미정 `a²`에 의존하는 사다리꼴을 해결값으로 고정해 문제 그림에 내보낼 수 없다. 이 문제 두 축은 도판 자체가 없으므로 최종 출판 정답 비노출/도판 패리티는 **BLOCKED**. #3362와 #3960 모두 Draft·`main` 미병합, #3873 완료분·#3342 별도 Draft·타 작업·Windows 큐는 변경하지 않았다. 다음 대상은 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`로만 인계한다.
