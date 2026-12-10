# 금당고 1학기 중간 고2 대수 유사 — SVG 전수검수

원문: `archive/exams/similar/high/h2/1mid/26_금당고_1학기_중간_고2_대수_유사.js` (21문항 × 2축 = 42축).
원본 기출 비교: `archive/assets/images/26_금당고_1학기_중간_고2_대수/q08.png`에는 축, 지수곡선, 두 점의 높이·x좌표에 대한 수평·수직 보조점선이 있다. 기존 연결 자산 `archive/assets/images/26_금당고_1학기_중간_고2_대수_유사/q08-audit-rework.svg`는 엔진 출력이 아닌 자유형 polyline이며 무관한 `20` y라벨이 남아 있었다. 새 공식 엔진 plan은 q08 문제축에서 미지수 a,b를 글자 눈금으로, 해설축에서만 a=3,b=5를 숫자로 표시한다. 원본 수치(32·4)와 유사문항 수치(9·5)는 문제 변경에 따른 정당한 차이이다.
22개 production plan의 shallow와 full `plan-lint`는 모두 22 OK, 0 FAIL. 하지만 실제 `render-plan.mjs` 측정 단계에서 브라우저 시작이 `socket() failed: Operation not permitted (1)`로 실패하므로 아래 DRAWN_FEATURE_PARITY는 NOT_RUN으로 보류한다.

| 파일/qid | 축 | 기존결함/판정 | capability | plan경로 | plan-lint shallow/full | DRAWN_FEATURE_PARITY |
|---|---|---|---|---|---|---|
| 26_금당고_1학기_중간_고2_대수_유사.js/q01 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q01 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q02 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q02 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q03 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q03 | 해설 | 기존 엔진 역함수 지수·로그 도식 보전 | exp-log-pair-spike-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q03-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q04 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q04 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q05 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q05 | 해설 | 기존 cos3x+4 도식·최댓값5/최솟값3 가로 점선 보전 | trigonometric-spike-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q05-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q06 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q06 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q07 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q07 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q08 | 문제 | 손제작 q08-audit-rework.svg의 불필요한 20 눈금 제거; 원본 q08.png의 2점·수선·축 보전, a·b 문자 눈금 | exponential-affine-spike-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q08-problem.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q08 | 해설 | P(3,9),Q(2,5)·x=2,3/y=5,9 눈금과 두 점선 수선 | exponential-affine-spike-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q08-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q09 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q09 | 해설 | 과거 미지원: 멀리 있는 점 (30,0), x=3 점근선·로그곡선 | multi-curve-figure-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q09-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q10 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q10 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q11 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q11 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q12 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q12 | 해설 | 과거 미지원: S=r(14-r), 0<r<14, 꼭짓점 (7,49) | polynomial-spike-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q12-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q13 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q13 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q14 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q14 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q15 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q15 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q16 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q16 | 해설 | 기존 엔진 y=x² 곡선·P(√2,2)·OP 동경 보전 | polynomial-spike-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q16-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q17 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q17 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q18 | 문제 | ENGINE_CAPABILITY_PENDING: 아직 미정인 a,b,c 및 모든 실수 t의 좌우 등거리 조건을 상징적으로 구속하는 매개변수 쌍로그 그래프 | ENGINE_CAPABILITY_PENDING | — | N/A | PENDING |
| 26_금당고_1학기_중간_고2_대수_유사.js/q18 | 해설 | 과거 미지원: 대칭 로그 두 곡선과 x=-2 점근선·t=0 수평선·P,Q,R, PR=QR | multi-curve-figure-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q18-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q19 | 문제 | ENGINE_CAPABILITY_PENDING: 미지수 a,k를 갖는 중첩절댓값 지수함수와 y=64의 3교점을 정확히 그리는 엔진 | ENGINE_CAPABILITY_PENDING | — | N/A | PENDING |
| 26_금당고_1학기_중간_고2_대수_유사.js/q19 | 해설 | 가능한 k=-8,-2,4의 정확한 수직선. ENGINE_CAPABILITY_PENDING: g(x)=a^{||x-k|-3|}와 y=64의 3교점 곡선 | number-line-figure-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q19-solution.plan.json | OK/OK | NOT_RUN |
| 26_금당고_1학기_중간_고2_대수_유사.js/q20 | 문제 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q20 | 해설 | EXEMPT — 해당 축은 수식·서술형으로, 현재 연결 SVG가 없고 필수 도판 특징도 없음 | NOT_REQUIRED | — | N/A | N/A |
| 26_금당고_1학기_중간_고2_대수_유사.js/q21 | 문제 | ENGINE_CAPABILITY_PENDING: 아직 미정인 k로 두 지수곡선과 두 실수 t를 표시하는 매개변수 계수·초월수 수선 엔진 | ENGINE_CAPABILITY_PENDING | — | N/A | PENDING |
| 26_금당고_1학기_중간_고2_대수_유사.js/q21 | 해설 | 2개의 실제 지수곡선·x=-3 수선·A,B·길이5/32. ENGINE_CAPABILITY_PENDING: 두 번째 x=log₂(3/8) 수선·표식 | multi-curve-figure-v1 | archive/tools/geometry-equation/production/plans/26_금당고_1학기_중간_고2_대수_유사/q21-solution.plan.json | OK/OK | NOT_RUN |

실행 가능 생산 플랜 10축, 엔진 기능 대기 3축, SVG 불필요 29축, 합계 42/42축.

운영 병합 게이트: 브라우저 검증이 가능한 환경에서 실제 SVG 렌더와 원본 에셋 대비 점선·수선·라벨·그린 곡선·문제축 답 노출을 모두 1:1 검수하고 PASS해야 한다. 그 전에는 main 병합 불가. 기존 SVG/시험지 JS/엔진은 변경하지 않았다.

## 2026-11-30 후속 1사이클 — Draft #3362 유지

- 기준: 최초 비교 시점 `main` `0b72f84573fec401a46f5c1d21d15a6d525d9a6d`, 기존 Draft #3362 선행 head `ec5c7c519cf037133b12a3d4786f6fda0097b975`. 후속 확인 중 `main`이 `923d6f92c8335a6344ed81fff8128b0da305ccb8`(#3923 고1 별도 시험지)로 전진했으며, 추가 변경 5개 파일이 대상과 겹치지 않음을 재대조했다. 병합 #3917은 독립 감사서만 반영했으며 Draft의 10개 생산 plan을 완료로 간주하지 않는다. #3873 병합과 #3342의 별도 미완료 Draft는 작업 범위에서 제외했다.
- 원문 JS에서 길이 12–40자의 **정확한 발췌**로 이 파일군 일반 plan **4개**의 `sourceQuote` 불일치를 바로잡았다. 두 시험지 일반 plan 합계 20/20 원문 exact-match; 수직선 plan 2개는 예외. 감사 지적 `mappedTo`의 q12-S, q21-S를 실제 곡선·점·선 배열로 대응시켰다. `newVisualInformation` 누락 q03-S, q05-S, q16-S에는 각 시각 정보와 이를 정당화하는 `sourceConditions`를 추가했다.
- 공식 `plan-lint.cjs`: `q*.plan.json` 22개를 명시하여 shallow **22 OK/0 FAIL/0 SKIP**, full **22 OK/0 FAIL/0 SKIP**. 기존에 full OK였어도 원문 `sourceQuote`/의미적 `mappedTo` 부채가 있었으므로 lint 통과와 실제 시각 패리티는 구분해야 한다. 잠금 글꼴 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 확인.
- 공식 `render-plan.mjs`: 첫 시도인 상대 시험지 강남 q05-S에서 Chromium 142 `socket() failed: Operation not permitted (1)`로 stage=`measure`, `ARCHIVE_PREFLIGHT_FAIL`. **실제 시도 1개 FAIL, 미시도 21개 NOT_RUN**. 금당 이 파일군 10개는 전부 렌더 **NOT_RUN**, PC/390px/A4 문제·해설 화면 및 학생용 정답 선공개 픽셀 확인도 **NOT_RUN**. q08-P는 수치 해답 3·5를 가시 축 라벨이 아닌 내부 좌표로만 갖는지 정적으로 확인했을 뿐 화면 PASS가 아니다.
- **ENGINE_CAPABILITY_PENDING 문제축 3개**: q18-P(변수 a,b,c,t의 두 로그곡선과 등거리 조건), q19-P(미지수 a,k의 중첩절댓값 지수 그래프·세 교점), q21-P(변수 k와 초월 로그 위치를 갖는 곡선·수선). **해설 도판 부분 부채 2개**: q19-S(수직선의 k 세 값 외 실제 지수곡선/세 교점), q21-S(두 번째 x=log₂(3/8) 수선·표식). 기존 원본 PNG·현재 SVG·시험지 JS·엔진·Windows 큐 수정 없음.
- 열린 PR 변경 파일을 대조한 범위에서 두 대상 `production/plans` 폴더를 직접 소유하는 것은 #3362뿐이다. 다만 열린 PR #956의 대형 diff 조회는 GitHub `422`로 **확인 불가**였으므로 무조건적 전수 중복 부재로 주장하지 않는다. 후속 대상은 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`로 인계한다.
- #3362 Draft 유지. 실제 렌더 22개 및 PC·390px·A4 문제/해설, 원본 자산 대비 도형 정보, 학생 정답 비노출이 검증되기 전에는 main 병합 금지.

## 2026-11-30 후속 2사이클 — 실제 Chromium 158 및 미완료 축 인계

- 기준 `main` `5bff5bea82dcf176448847304786bd014bdf843f`, 검증 시작 전 #3362 head `069cdae52bb89f057c3a580a0ddf6ae973ea042d`. 원격 PR #3873은 병합 완료, #3342는 A4·문제축 일부 미검증 Draft이므로 유지. 타 시험지, 기존 SVG/PNG, 시험지 JS, 엔진 및 Windows 큐는 수정하지 않았다.
- 임시 환경에서 Chromium 158을 실제 실행하고 공식 `production/render-plan.mjs`로 두 시험지 **22개 plan 전부** 렌더를 시도했다. 이 시험지 **10개 최초 결과: 8 `ARCHIVE_BOUND`, 2 `WORKER_TIMEOUT`**. q18-S(대칭 로그 두 곡선), q21-S(지수 두 곡선과 수선)는 공식 허용 `GEOMETRY_WORKER_TIMEOUT_MS=120000` 재시도에서도 각각 **`WORKER_TIMEOUT`**, 따라서 임시 SVG가 아닌 완성본 렌더/독립 관측은 **FAIL**이다. 구조 lint OK를 렌더 성공으로 세지 않는다.
- 이 시험지 **최종 8/10 `ARCHIVE_BOUND`, 2/10 `FAILED`**(q18-S, q21-S). 두 시험지 합계 **19/22 공식 렌더 성공, 3/22 실패**(상대 시험지 q08-S 포함). 수정 후 shallow/full `plan-lint.cjs` 전체 **각 22 OK/0 FAIL/0 SKIP**. 초기 결과와 120초 재시도는 `.tmp/archive/qa3362-20261130/`에 상태별로 남겼다. 이전 Chromium 142 socket EPERM은 이번에 재현되지 않았다.
- 학생 문제 축 **q08-P**를 원본 JS 비변경 메모리 연결로 1440px PC·390px에서 확인: 도판 로딩·칼럼 넘침 없음, P(a,9), Q(2,b), 함수 그래프와 점선이 보이며 **a=3·b=5를 문제 그림에 직접 적지 않음**. 기존 기출 q08.png의 곡선·점·점선과 시각적으로 대조했다. 성공한 해설 **7개**는 동일 방식으로 PC·390px 화면에 모두 로딩되며 그림 칼럼 넘침이 없었다. A4 문제·해설 PDF를 생성해 q08 문제/해설 인쇄 페이지에서 잘림과 라벨을 육안 점검했다. q18-S·q21-S 완성 SVG가 없어 학생 해설 화면은 **NOT_RUN**이다. 검증 서버의 선택적 Archive2 카탈로그 shard JSON 404는 별도 운영 환경 확인 항목이다.
- 실제 `AUTHOR_GUIDE.md`와 감사서를 대조: **ENGINE_CAPABILITY_PENDING 문제축 3개**는 q18-P(미정 a,b,c,t를 보전하는 쌍로그·등거리 조건), q19-P(중첩절댓값 지수함수의 미정 a,k와 세 교점), q21-P(미정 k 및 초월 로그 좌표 두 위치)이며 임의의 답/계수를 확정하지 않았다. **해설 부분 도판 부채 2개**는 q19-S(세 k 값을 표시한 수직선은 성공, 원래 요구된 중첩지수 곡선 미지원), q21-S(두 번째 x=log₂(3/8) 수선/표식 미지원 및 현재 첫 수선 plan마저 120초 시간 초과)다. q18-S 시간 초과도 별도의 신규 운영 차단으로 추가한다. 일반 `regions`/유리수 `overlays`로 미정 기호·초월 좌표를 완전 지원한다고 주장할 근거는 없다.
- 두 시험지의 원문 인용 일반 plan 20/20 exact-match, 수직선 2개 계약 예외, `newVisualInformation` 22/22 존재, `mappedTo` 34개 비어 있지 않음은 계속 유효하다. 그러나 mappedTo 전 항목의 의미/그림 참조, 92개 축 전체의 독립 이미지 1:1 패리티, 실출판 연결의 A4 및 모든 문제축 정답 비노출은 최종 **미승인**. #3362 Draft 유지·main 병합 보류.
- 후속 두 시험지: `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`. #3873 병합분을 재작업하지 말고, #3342의 미검증 A4·문제축은 별도 Draft 소유권/Windows 큐를 보전해 인계한다.
- 마감 직전 `main` 최신값 **`1457ca311f04d9be9ca57aae8749fd666409e7e9`**를 재확인했다. 앞 절의 `5bff5bea` 대비 추가 2커밋/5파일은 고1 순천여고·여천고 별도 생산 plan 및 문서로 이 시험지 경로와 겹치지 않는다.

## 2026-11-30 후속 3사이클 — q18-S·q21-S 공식 렌더 회복, 패리티 부채 보존

- 기존 Draft #3362 head `99fa516ba52337267224905f5a7201e439122578`, 최종 원격 확인 `main` `0f75c96c4489913d65b1e4ea255f455ada7042b5`. 최신 `main` 엔진에는 이미 공간 인덱스 탐색 가속이 있어 **실험용 Python 엔진 소스는 원격 변경에 포함하지 않는다**. q18-S의 원본 460+460 곡선표본 구성은 임시 최적화 후 독립 `build` 약 12초, 현행 main 엔진 단독 `build` 약 3.2초에 종료. 단, main 전용 임시 Browser 작업공간은 필수 Archive 파일 부족/연속 지연으로 공식 출판 크로스체크 **NOT_RUN/환경 차단**; 본문의 `ARCHIVE_BOUND`는 원래 PR 엔진에 임시 최적화를 적용한 작업공간에서 확인한 값이다.
- **q18-S**: 원래 무제한에 가깝던 로그 곡선의 표시 범위를 좌우 점근선 부근으로 좁히되 원문 `x=-2` 반사 대칭, f의 P(-5/3,0), g의 Q(-7/3,0), R(-2,0), `PR=QR=1/3`를 보존. 겹치는 축 눈금/중복 y=0 보조선은 x=-2 자동선 라벨 및 실제 x축으로 대체하고, 짧은 PR/QR 위에 분수 숫자를 직접 놓아 `LAYOUT_INVENTORY_INCOMPLETE`가 난 것을 공식 `overlays.callouts`(각 점에 연결한 `PR=1/3`, `QR=1/3`)로 이동했다. 재렌더 **`ARCHIVE_BOUND`**(기본 배치 실패 후 `AXIS_SQUEEZE`, `LAYOUT_LAST_RESORT` 공식 복구 경유). 완성 SVG 이미지에서 두 곡선, P/Q/R, 대칭축, 두 독립 길이 지시선을 직접 확인했다. 등거리 관계는 x좌표 차 1/3을 독립 계산해 확인했다.
- **q21-S**: `f(x)=2^x`, `g(x)=2·4^x+1/4`, 첫 위치 t=-3의 A(-3,1/8), B(-3,9/32), `AB=5/32`를 보존. x 표시를 `[-4,-1]`의 해설 핵심 구간으로 한정하고 `axisScale:{x:1,y:16}`으로 짧은 세로 선분을 읽을 수 있도록 벌렸다. `x=-3` 자동선 라벨과 중복되던 눈금을 제외하고, 길이값의 직접 선분 라벨 실패를 **A점에 연결된 공식 콜아웃 `5/32`**으로 해소. 재렌더 **`ARCHIVE_BOUND`**, 최종 SVG 이미지를 열어 A/B, 함수 방향, 수직선과 값 표시 확인. 다른 성립 위치 `t=log₂(3/8)`는 곡선 정의역에는 들어가지만 **정확한 수직선과 초월 로그 라벨은 아직 그리지 못해 부분 패리티**다.
- 전체 `q*.plan.json` 22개 공식 shallow/full `plan-lint` 각각 **22 OK/0 FAIL/0 SKIP**. 앞서 실패했던 강남 q08-S와 본 시험지 q18-S/q21-S 3개를 수정 후 공식 렌더 각각 통과; 기존 성공 19개도 같은 Chromium 158/임시 최적화 환경에서 전수 다시 렌더해 **19/19 `ARCHIVE_BOUND`**, 합계 **22/22**. 유사 문항 변수·원문 계산과 미정 계수는 고정하지 않았다. `LAYOUT_INVENTORY_INCOMPLETE`를 PASS로 세지 않은 중간 시도 기록도 본 사이클의 실패 이력이다.
- **원본 수학·문제/해설 미지원 및 인쇄 게이트:** q18-P(미정 a,b,c와 임의 t의 공통 대칭), q19-P(미지수 a,k 중첩절댓값 지수 3교점), q21-P(미정 k·초월수 위치) **3개 문제축은 ENGINE_CAPABILITY_PENDING** 그대로. q19-S는 3개 k값 수직선 외 곡선 부분, q21-S는 두 번째 초월수 수선이 **해설 부분 부채 2개**다. 학생 q08-P의 기존 PC/390 화면 비노출 검증 이력은 보존하지만, 새 q18-S·q21-S를 실제 시험지 JS의 해설 화면에 연결한 PC/390·A4 최종 페이지는 **NOT_RUN**. 42축 전체의 원본 그림/실출판 1:1 패리티·전 문제축 정답 선공개는 미승인. #3362 Draft/미병합; #3873 병합 완료 및 #3342 별도 Draft, 다른 파일·Windows 큐 보존. 다음 두 시험지는 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`로 인계하며 #3342 소유 13개 plan을 복제하지 않는다.

## 2026-11-30 후속 4사이클 — 최신 main 공식 교차 렌더·학생 PC/390/A4 재검증

- 시작 원격 `main` `70c6aa92b66fc6c5b900ac497a2a409677e95380`, 후속 원격 `main` `6e071ed3fc3beeaafe751675ca807ca715a5bae3`(추가 9개는 다른 시험지 plan·감사에 한정; 공식 엔진 및 현재 대상 파일 불변). 기존 #3362 head `8c1b6c970bb93e27a46ca6a74f77a8af9f56e315`, 원격 기존 22개 plan·2개 감사서의 Git blob SHA 시작 일치 24/24. 이 사이클은 다른 시험지·Windows 큐·기존 원본 JS·SVG/PNG·공통 엔진을 변경하지 않는다.
- 최신 `main` 공식 엔진의 `plan-lint.cjs` shallow/full **22/22 OK**, 잠금 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`. 20개 일반 `sourceQuote`의 원문 정확 매칭 20/20, 수직선 2개는 예외. `mappedTo` 매핑 조건 34개 모두 비어 있지 않으며 `newVisualInformation` 22/22. 독립 수학값 재검산: q18의 `abc=9`, q19의 경우분해 `k=-8,-2,4`, q21의 `k=2`, 근 `1/8,3/8`. 이는 이미 알려진 해설 값의 일치 확인일 뿐 미지 계수 문제 도판에 값을 쓰라는 허가가 아니다.
- `production/render-plan.mjs`를 Chromium 158과 `GEOMETRY_WORKER_TIMEOUT_MS=120000`으로 **22개 전부 최신 main 코드에서 새로 실렌더: 22/22 `ARCHIVE_BOUND`(금당 10/10)**. 이전 임시 엔진 최적화에서만 통과했던 q18-S·q21-S도 최신 main 공식 렌더 통과. 첫 부분 checkout에선 강남 q20-S의 PC만 실패했으나 누락한 공통 CSS·JS를 `main` 그대로 복원한 뒤 전체 재실행에서 성공했다. 누락 자산의 검증 환경 실패 이력은 강남 감사서에 분리 기록했다.
- 학생용 실제 `archive/engine.html`에 임시 후보를 메모리 연결해 금당 **문제 q08-P, 해설 9개**를 한 시험지로 함께 검증했다. PC 1440px/390px × 문제/해설 **4/4 PASS**: 21문항 전수 존재, 대상 SVG 1+9개 로드, target 가로 넘침·브라우저 수평 넘침·문항 조판 실패 0. 문제 q08-P에는 원문 상수·미정 기호 a,b, P,Q와 보조선이 보이고 해설 정답값이 나타나지 않음을 도판에서 확인했다. A4 PDF 문제 **6쪽**, 해설 **10쪽** 실제 생성, 전 페이지 축소 시트 육안 관찰에서 목표 SVG의 명백한 누락·잘림 없음. 추적 가능한 누락 CSS/JS는 복원했으나 선택적 Archive2 카탈로그 shard 2종 404가 남아 완전한 운영 데이터 경로 검증은 아니다.
- **여전히 3 문제축 미지원:** q18-P는 미정 `a,b,c`와 모든 t에 관한 쌍로그 대칭, q19-P는 미정 `a,k` 중첩 절댓값 지수 3교점, q21-P는 미정 k 및 초월수 두 위치. 모두 실제 계약의 `ENGINE_CAPABILITY_PENDING`; 임의 계수/근 대입 도판으로 대체할 수 없다. **해설 2축 부분 부채:** q19-S는 k 세 값 수직선만, 중첩지수 곡선·3교점 빠짐; q21-S는 두 번째 `x=log₂(3/8)` 수선·표식 빠짐. 새 공식 렌더의 통과는 이 5축의 독립 1:1 패리티나 전체 42축 출판 승인을 의미하지 않는다.
- **판정:** 실행 가능한 플랜의 엔진 생성·결합 학생 화면은 PASS; 수학·원본의 전체 1:1 도판/전축 정답 비노출/실제 출판은 **미승인**, 남은 엔진 기능·해설 구성은 **BLOCKED**. #3362 Draft·미병합, #3873 완료분·#3342 별도 Draft·타 PR·Windows 큐 보존. 다음 두 시험지는 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`로 인계하되 #3342 소유 13개 플랜을 복제하지 않는다.

## 2026-11-30 후속 5사이클 — 변경 없는 금당 후보 학생 화면 교차검증

- 최신 원격 `main` `a3d79d2039f42be95d55e576e5596c91b2b00866`까지 확인. 이 기준의 추가 6커밋은 두 시험지·시각화 공통 엔진과 무관. #3362 시작 head `df350be316da8a06c8dfac3dbb19b0af14702b44`; 본 사이클 **금당의 10개 production plan은 변경하지 않았다**. #3873 완료, #3342 별도 열린 Draft, 다른 PR/Windows 큐는 보존.
- 전체 22개 plan의 공식 full lint **22/22 OK**. 본 사이클 실제 공식 렌더는 상대 강남 q17-S **1개만 새로 실행/통과**했으며, 금당 10개 SVG는 직전 4사이클의 `ARCHIVE_BOUND` 후보를 그대로 사용했다. 새 렌더를 금당 10/10 수행했다고 주장하지 않는다.
- 변경하지 않은 학생 `archive/engine.html`의 메모리 후보 연결에서 금당 PC 1440px·390px × 문제/해설 **4/4 PASS**: 21문항 전수 로드, 문제 q08-P 1개·해설 9개 전부 표시, 수평 넘침·문항 대체 오류 없음. A4 문제 **6쪽**, 해설 **10쪽**을 재생성해 전 페이지 축소 시트를 확인, 명백한 SVG 잘림/누락 없음. 해설 마지막 10쪽은 q21의 해설 문단이 넘어간 페이지여서 인쇄 구성의 추가 세밀 검토가 필요하다. `main` blob과 동일한 정적 CSS/JS·접근성 자료를 복원했지만 Archive2 선택 shard 2개 404는 남았다.
- 미지원 **문제 3축** q18-P(기호 a,b,c와 전 구간 대칭), q19-P(미정 a,k 중첩절댓값 지수 3교점), q21-P(기호 k·두 초월좌표); **해설 2축** q19-S(실제 중첩 곡선), q21-S(정확한 x=log₂(3/8) 두 번째 수선)가 그대로 **BLOCKED**. 원문·원본 PNG·시험지 JS 불변. 독립 원본 전체 축 패리티와 실제 배포의 정답 비노출은 **미승인**이며 #3362 전체 병합 금지. 후속 시험지 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`는 이번에 시작하지 않았다.

## 2026-11-30 후속 6사이클 — q19-S·q21-S 독립 공식 보완 도판, 출판 연결 미승인

- 최초 `main` `d0eceef6f3e10322c8432e5dc1101b6ea583ace2`, 마감 전 재조회 `c0c5978b3a13616b87b49fb5760ce4a2d2c891fb`: 전진한 변경은 다른 기출의 plan/감사 및 CI·inventory이며 본 두 시험지·공식 엔진과 겹치지 않는다. Draft #3362 시작 head `689f8deed6af50645e68078764638b6f420ce6a1`을 보존한 후속 작업이다. #3873 완료분, #3342 별도 Draft, 다른 열린 PR/Windows 큐/시험지 JS/기존 SVG·PNG/공통 엔진을 수정하지 않았다.
- **q19-S 보완 후보** `q19-solution-curve.followup.plan.json`: 현행 `multi-curve-figure-v1`의 정확한 네 지수 조각을 이어, 해설에서 성립하는 하나의 경우 `a=4,k=-2`의 `g(x)=4^{||x+2|-3|}`를 제작했다. 중첩 절댓값의 꺾임 `x=-5,-2,1`, 수평선 `y=64`, 세 교점 `(-8,64),(-2,64),(4,64)`를 표시한다. `g(-2)=4³=64`, 교점은 정확히 세 개다. 기존 q19-S의 세 가능한 `k=-8,-2,4` 수직선 도판을 **그대로 보존**하고, 새로운 곡선은 추가 해설 후보로만 둔다. 단일 학생 해설 슬롯의 두 그림 바인딩은 **NOT_RUN**이므로 원본 정보 전체의 최종 패리티는 미승인이다.
- **q21-S 보완 후보** `q21-solution-u.followup.plan.json`: `u=2^t>0`, `F(u)=u`, `G(u)=2u²+1/4`를 같은 축에 그려 해설 `k=2`의 두 값 `u=1/8,3/8`에서 세로 거리 `G-F=5/32`를 정확한 유리수 점 네 개와 두 수직선으로 표시했다. 원래 `t`는 `−3`, `log₂(3/8)`이므로 종전 도판에서 누락된 **두 번째 해를 수학적으로 포함**한다. 화면 가로축의 기본 `x`가 치환 `u`임을 캡션으로 구별한다. 종전 q21-S의 원래 `t` 지수함수 그래프는 변경하지 않았다. 두 그림의 복합/화면 바인딩은 **NOT_RUN**이다.
- 강남 12개+금당 10개 기존 plan, 두 시험지 보완 3개를 최신 `main` 엔진 `plan-lint.cjs`로 검사: shallow/full 각각 **25/25 OK, FAIL·SKIP 0**. 잠금 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`, Chromium 158, `GEOMETRY_WORKER_TIMEOUT_MS=120000`으로 금당 **새 2개만** 공식 `production/render-plan.mjs` 실행해 각각 `ARCHIVE_BOUND`. 두 결과 SVG를 Chromium PNG로 만들어 곡선·세 교점·두 세로 거리·라벨을 직접 확인했다(q19는 엔진의 합법적 `AXIS_SQUEEZE` 복구 적용). 기존 금당 10개를 이번 사이클에 신규 렌더했다고 주장하지 않는다. 최초 부분 checkout의 MathJax/CSS 누락 등으로 공식 렌더 환경 실패가 있었으나 추적 자산 복원 후 성공했고, 선택적 Archive2 shard 2종 로컬 404는 남는다.
- **문제 3축은 계속 ENGINE_CAPABILITY_PENDING:** q18-P의 자유기호 `a,b,c`와 모든 `t`에 대한 공통 점근선·등거리, q19-P의 미정 `a,k` 및 세 교점, q21-P의 미정 `k`와 원래 `t`의 두 초월좌표를 현행 `x`-전용 표현식/유리수 좌표 엔진으로 정확히 나타낼 수 없다. 이 해설 후보의 이미 결정된 `a=4,k=-2` 또는 `k=2`를 문제 그림에 옮기면 정답 선공개다. 별도 심볼릭-변수 엔진 계약·테스트·공식 렌더 확장은 **NOT_RUN**이고, 미지원 문제가 해결됐다고 기록하지 않는다.
- **출판 게이트 미승인:** 이번 추가 해설 그림을 실제 학생 화면에 연결한 1440px PC·390px 문제/해설 및 A4 인쇄 PDF는 **NOT_RUN**. 42축 전체 원본 도판과의 독립 1:1 검수, 복합 그림의 화면 수용성, 최종 문제축 정답 비노출도 **NOT_RUN/미승인**. 이전 5사이클의 표본 화면 결과는 변경 없는 기존 plan에만 해당한다. #3362는 Draft·미병합 유지. 다음 대상은 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`로 인계하고 이번에는 시작하지 않았다.

## 2026-11-30 후속 7사이클 — q19·q21 해설 보완 SVG 연결, 출력 확인

- 기존 #3362 Draft head `2d252b0a4d004ec511f1d76874eb50de37e27312`와 최신 `main` `fd41ebee43cc3bae8c97d6395bff9a6bce3b9816`의 중첩을 확인했다. 두 학교 계획은 기존 25개 및 감사 2개를 보존한 채 원본 Draft 후속 커밋으로 갱신한다. 미정 문제축 5개의 일반 엔진 계약과 달리, 이미 풀린 해설의 확정 로그 좌표 하나를 검증하는 `xLog` 엔진 확장은 **별도 Draft #3960**(Python overlay 12/12, Node 4/4, 생성 가이드 검사 PASS)으로 격리했다. 그 계약의 q21 원래 `t` 도판에 두 번째 `t=log₂(3/8)` 수직선을 메모리 추가한 공식 렌더는 `ARCHIVE_BOUND`였으나, 해당 원래 `t` 계획 변경·학생 화면 바인딩은 이 커밋에 포함하지 않았다.
- `q19-solution-curve.followup.plan.json`의 **이미 결정된 사례** `a=4,k=-2`에서 `g(x)=4^{||x+2|-3|}`와 `y=64`의 교점 `x=-8,-2,4`를 독립 재계산하고 공식 `renderPlan`의 `ARCHIVE_BOUND` SVG 및 PNG에서 네 곡선 조각·3교점을 직접 확인했다. 원래 해설의 전체 가능한 `k=-8,-2,4`와 혼동하지 않도록 새 `solutionImageCaption`에 **한 사례**라고 명시했다. 원래 k 세 값 수직선 `q19-solution.plan.json`은 보존하지만 단일 학생 `solutionImage` 슬롯에 **두 도판 동시 표시되지 않는다**.
- `q21-solution-u.followup.plan.json`의 `u=2^t`, `F(u)=u`, `G(u)=2u²+1/4`에서 두 해 `u=1/8,3/8`과 각각 `G-F=5/32`, 원래 값 `t=-3`, `log₂(3/8)`을 독립 확인했다. 공식 `ARCHIVE_BOUND` SVG의 두 수직 거리·분수 눈금·곡선을 PNG로 직접 확인했고, 학생 해설 캡션에 **k=2를 먼저 푼 뒤의 좌표 변환**임을 밝혔다. 기존 q21-S 원좌표 계획을 변경하지 않으며, 이 보완은 원래 `t` 그래프의 두 번째 수선을 **직접 그린 것과 동등하지는 않다**.
- 생성 SVG 두 개는 기존 자산을 덮어쓰지 않는 `q19-solution-curve-followup.svg`, `q21-solution-u-followup.svg`로 추가하고 시험지 JS의 각 `solutionImage`에만 연결했다. 본문의 **문제 `image`·`content`·`choices`·`answer`는 변경하지 않았다**. 실제 학생용 `archive/engine.html`에서 PC **1440px / 390px × 문제 / 해설 4/4**: 21문항 존재, 새 2 SVG 모두 해설에서 로드·문제에 미노출, target 넘침·문항 대체 오류 0. A4 문제 **6쪽**, 해설 **9쪽** PDF 전체 축소 시트와 해설 7쪽(q19)·9쪽(q21)을 육안 확인했고, 목표 SVG 누락·명백한 잘림 없음. 선택적 Archive2 카탈로그 shard JSON 2개 로컬 404는 남으며 완전 운영 동등 경로 인증은 아니다.
- 두 학교의 **25개 plan full lint 25/25 OK**, 세 보완 공식 재렌더 **3/3 `ARCHIVE_BOUND`**, 본문 JS 구문 검사 PASS, #3362 원격 변경 파일별 **32/32 Git blob SHA 일치**. 이번 사이클의 화면 검증은 **새로 연결한 3개 보완 도판** 대상이며 기존 22개 공식 plan·두 시험지 92축의 독립 1:1 패리티를 전수 재확인한 것이 아니다.
- **문제 q18-P·q19-P·q21-P는 `ENGINE_CAPABILITY_PENDING`**. 자유 미지 `a,b,c,k`를 해설의 결과값으로 문제 그림에 대입하면 답이 드러나므로 금지다. 해당 세 도판의 비노출/패리티를 PASS로 세지 않는다. #3362와 #3960 Draft·미병합 유지, #3873 완료·#3342 별도 Draft·타 PR/Windows 큐 보존. 다음 두 시험지는 `26_강남여고_1학기_2차_고2_대수_유사`, `26_금당고_1학기_기말_고2_대수_유사`로 인계하며 이번에는 시작하지 않았다.
