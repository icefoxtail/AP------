# 일요일 배치 통합 지시서 보충 (엔진 견고화 작업자, 2026-11-23 밤)

기준: PR #2771·#2775·#2777(서로 쌓은 3개, 아직 main 병합 전일 수 있음) 적용 코드. 줄 번호는 그 코드 기준이니 시작할 때 `git log origin/main -20 -- archive/`로 이동 여부를 확인한다.

## ① 지시서 사실 정정
- **"equal-slot은 태그·wide가 없는 시험지만"은 틀림.** 시험지 렌더 입구가 태그를 먼저 지운다(`engine.html:2564`, `mixed_engine.html:2272` → `render-state-normalizer.js:71 renderQuestionLayout`, 남는 건 `layoutForce`). 그 뒤 `exam-render-executor.js:210`이 `usesEqualSlots(qpp, data, deps, true)`(정의 `:64-72`, allowSpan=true)를 부르므로 **쪽당 4면 태그·wide:true 유무와 무관하게 항상 equal-slot**. 태그로 갈리는 건 반 합성 `renderComposed`(`exam-render-executor.js:473`, allowSpan=false, `equal-slot-engine.js:26-31 enabled`)뿐이다. "2up 하나로 시험지 전체가 옛 갈래" 문제는 11-18 이후 이미 사라졌다.
- **"0.52배 조용한 축소"는 시험지 렌더에서는 없다.** 글자 실효 10.8px 하한·한 단 전체 자동 승격은 이미 있다: `equal-slot-engine.js:201`(minScale), `finalize :295-319`(승격 반복 상한 `MAX_PROMOTION_PASSES=6`, `:10`), 가로 넘침만 10.8 아래로(`:225-231`, LAYOUT_OVERFLOW). 하한 없는 옛 배율은 `renderComposed`(반 합성, 오답 엔진 `apmath/wrong_print_engine.html:2002`)에만 남았다.
- **layout-authority 갈래의 조건**: 태그가 아니라 쪽당 4가 아닐 때(또는 `?slotEngine=legacy`) `exam-render-executor.js:236`의 `layoutPlannerMode()==='authority'`(기본, `screen-runtime-adapter.js:557`) → `renderExamPlan`(`:559`) → `layout-materializer.js exam`(승격 반복 `pass<3` `:136`, `planLegacyProductionLayout` 호출 `:138`, 정의 `layout-authority.js:195`). **mixed는 `mixed_engine.html:3556`에서 `'observed'`로 고정**이라 쪽당 4 아닐 때 executor 옛 사다리(`exam-render-executor.js:262 buildSlotPages`, `fallbackLadder :18`, 반복 `:431`)를 쓴다. 즉 qpp 2·6·8의 E와 M은 서로 다른 계획기다.
- 정규식 `/full|wide/`는 문제 모드가 아니라 `layout-authority.js:30 impliedFullWidth`(해설 계획 쪽 이름)다. 지우기 전에 해설 경로 사용 여부를 확인한다.
- 그림 크기는 55%/60%가 아니라 문제 0.75·해설 0.80·가로 긴 그림 폭 1.0 x 높이 0.45 (`figure-size.css:25-28`).
- **17 서울가산중 1중간 중3은 지금 열린다**(시험지 6쪽·해설 16쪽, 4.2초 이하). 22번만 `LAYOUT_OVERFLOW` 알림. 좋은 확인점은 "계속 열리고 22번이 한 단 전체로 읽히는가"로 바뀐다.

## ② 세 갈래와 호출 지점
- C equal-slot: `usesEqualSlots` `exam-render-executor.js:64`; 호출 `:210`(시험지·E·M 공통), `:473`(반 합성). 엔진 `equal-slot-engine.js` `plan :35`, `fitPages :185`, `buildPages :247`, `render :283`, `finalize :295`, `audit`.
- A authority: `screen-runtime-adapter.js:557-559` → `layout-materializer.js exam` → `layout-authority.js planLegacyProductionLayout`.
- B executor 옛 사다리: `exam-render-executor.js:236` 이후(`buildSlotPages :73`, 반복 `:431`).
- HTML 안 옛 사본: `engine.html:2291 renderExamLegacy`(`authority==='legacy'` 또는 공유 실행기 없을 때 `:2565-2567`), `mixed_engine.html:2269 renderExam`의 `executor=legacy`/`buildContext` 없음 분기(`:2274` 이하). 해설 쪽 사본(`renderSolLegacy`)은 이번 범위 밖.

## ③ 오늘 밤 넣은 것
- 진단 한 객체 `window.apRenderReport = {engine, page, mode, file, viewport{width,height}, errorCount, warnCount, entries[{file, questionNo, part, code, stage, severity, message, excerpt}]}`, ready 값 `diagnostics`(`screen-runtime.js`), 텍스트 `apRenderReportText()`, 띠 "복사" 단추. `window.apRenderDiagnostics`는 severity=error만(예전 모양). 사유 코드 표 `render-diagnostics.js CODES`: MATH_*, QUESTION_IMAGE_*, LAYOUT_CANNOT_FIT(error), LAYOUT_OVERFLOW·HTML_UNBALANCED·RENDER_TIME_BUDGET(warn).
- **사다리 뒤 안전망**: `render-diagnostics.js guardOverflow/replaceUnfit` — 쪽이 공통 게이트(S12)·`assertLayoutReady` 기준으로 넘칠 때만 범인 문항 하나를 "번호 + 너무 길어 담지 못했습니다" 자리 표시로 바꾼다. 호출: `equal-slot-engine.js finalize`, `exam-render-executor.js render` 끝, `layout-materializer.js exam/solution` 끝, `solution-render-executor.js render` 끝. engine.html 해설은 계획기 예외 `MEASURED_SOLUTION_CHUNK_EXCEEDS_PAGE`를 잡아 단계 축소 후 재계획. **새 계획기가 승격까지 하고도 못 넣는 문항은 이 함수를 그대로 쓰면 된다**(통합 후에도 유지).
- 시간 예산 `APRenderLoop.bounded/fontsReady`(`mathjax_render_loop.js`): MathJax 60초, 글꼴 10초, 초과는 계속 + `__AP_RENDER_BUDGET_HITS__`. 정지 뒤 조판은 표식으로만.
- 승격 범위: 쪽당 4에서 한 칸 → 한 단 전체(span 2) → 10.8px 하한 → 자리 표시까지 확인(본문 15줄은 한 칸, 25~45줄 한 단 전체 12.7px, 55줄 하한 10.8px+알림, 70줄 자리 표시). 쪽당 2·6·8도 E·M 모두 ready·번호 유지.
- 새 테스트: `archive-render-engine-robust`, `archive-render-html-budget`(Chrome, 합성 픽스처 `tests/fixtures/engine-robust-*.js`), `archive-layout-planners-compare`(Node).

## ④ 남은 `while(true)`·무한 대기 (모두 유한 종료 확인, 통합 때 정리 대상)
`solution-render-executor.js:396·766`(칸을 넘기며 줄이다 한 상자뿐이면 분할, 칸 수만큼), `layout-authority.js:1181`(칸 이동 후 빈 칸이면 분할), `exam-render-executor.js:431`(`pass > ladder.length+1`), `equal-slot-engine.js:302`(`pass<6`), `layout-materializer.js:136`(`pass<3`), 옛 사본 `engine.html:2684`·`mixed_engine.html:2603`(`while(true)`)·`mixed_engine.html:2671`(`while(!placed)`)·`engine.html:1291`·`mixed_engine.html:1547`(글자 6.5px 하한), `screen-runtime.js:257 whenIdle`(do-while: 꼬리 약속이 바뀌는 동안, 새 요청이 계속 오면 길어짐). 시간 예산 없이 남은 대기: `deps.raf`(대체 타이머 있음), 그림(`question-image-readiness`, 5~15초 있음), `engine.html:3102`·`mixed_engine.html:2949`의 `fonts.ready`(인쇄 래스터 쪽, 예산 없음).

## ⑤ 계획기 비교 하네스
`node --test tests/archive-layout-planners-compare.test.js`(Node만, 수십 ms). 일반·한 단 전체 조합 254가지를 A·B·C에 넣어: 읽는 순서 번호순, **쪽 구성 셋 동일**, A=B 단·행까지 동일, C는 꽉 찬 쪽만 A와 동일(덜 찬 쪽은 A·B가 ceil(n/2)씩 두 단, C는 왼쪽 단부터 — 통합 때 하나로 정하고 마지막 단언을 고친다). 실제 화면 전후 비교 스크립트(저장소 밖): `D:\AI_WS\tmp\engine-robust\compare.cjs`(`BASE_REF=origin/main ENGINE=E|M node compare.cjs <태그> <archive 기준 data 경로...>` — 바뀐 엔진 파일만 `git show`로 덮은 서버와 작업 폴더 서버에서 `#print-area` 해시·쪽 수·ready·진단을 비교, 다르면 두 HTML 저장). `playwright-core`는 같은 폴더 `node_modules`, Chrome 테스트는 `NODE_PATH=D:/AI_WS/tmp/engine-robust/node_modules`로 `require('playwright')` 대체. 작업 폴더 경로가 스크립트에 박혀 있으니(`root`) 새 워크트리에 맞게 바꾼다.

## ⑥ 전후 비교용 대표 시험지 30개 (`D:\AI_WS\tmp\engine-robust\picks.json`, 전부 `archive/exams/original/` 아래; 현재 시험지·해설 60건 모두 ready, 인쇄 사전 점검 통과)
실측 분포: 836개 중 752개가 layoutTag 보유(grid·fullwidth·full·wide·subjective-2up·vertical 등), wide:true 40개, **태그 0개는 84개뿐**(입구가 태그를 지우므로 태그 유무 구분은 시험지 모드에서 의미 없음). 고른 이유와 경로:
- 2up: middle/m3/2final/17_팔마중_2학기_기말_중3_수학(10문항), m2/2final/25_삼산중_…_중2_기출(2up 9 + 그림 17), m2/2final/25_왕운중_…_중2_기출(2up 7)
- fullwidth/full/wide 태그: m3/2final/19_왕운중_…_중3_기출(fullwidth 20), m2/2final/23_매산중_…_중2_기출(18), high/h2/2mid/21_금당고_2학기_중간_고2_수학II(wide 7), h2/1final/22_매산고_1학기_기말_고2_수학I(wide 6), h1/1final/19_금당고_1학기_기말_고1_기출(full 2)
- wide:true 필드: m3/2mid/20_신흥중·21_왕운중·21_신흥중_2학기_중간_중3_수학(22~24문항)
- 그림 많음(24장): m3/2final/23_순여중·23_순천여중_2학기_기말_중3_기출, m1/2mid/25_풍덕중_2학기_중간_중1_기출, m1/2mid/26_신흥중(fullwidth 4)
- 서술형 많음: m2/1final/19_금당중_1학기_기말_중2_수학(18), m3/1final/16_가람중_1학기_기말_중3_수학(15, vertical 18)
- 표·긴 본문: h2/2final/23_매산여고·23_강남여고_2학기_기말_고2_확률과통계(표 13·10), m2/2mid/21_왕운중·21_이수중_2학기_중간_중2_수학(긴 본문 11 + 그림 19)
- 태그 없음: m3/1mid/26_연향중_1학기_중간_중3_수학, m2/1mid/23_신흥중_1학기_중간_중2_수학, h2/1final/23_매산고_1학기_기말_고2_수학I·확률과통계
- 최신 고등: h2/1final/26_강남여고_1학기_2차_고2_대수, 26_금당고_1학기_기말_고2_대수, h1/1final/26_광양제철고_1학기_기말_고1_기출
- 옛 사고 표본: m3/1mid/17_서울가산중_1학기_중간_중3_수학(2up 2, 22번 LAYOUT_OVERFLOW), m1/2final/23_왕운중_2학기_기말_중1_기출(그림 17)
추가 확인: `26_제일고_2학기_중간_고2_확률과통계` 20번은 본문 `<u>` 안 닫힘이라 `data-ap-html-warn` 속성이 붙어 해시가 다르다(의도). 합성 결함(70줄 본문 등)은 `D:\AI_WS\tmp\engine-robust\fixtures\`.

## ⑦ 통합 때 깨질 테스트
`equal-slot-engine.test.js`, `equal-slot-engine-browser.cjs`(+`fixtures/equal-slot-preview.html`), `archive-exam-render-executor-slot-layout.test.cjs`, `archive-layout-hint-demotion.test.js`, `exam-layout-reading-order.test.js`(A·B 직접 호출), `layout-authority.test.js`, `archive-render-authority-adapter.test.js`, `archive-layout-planners-compare.test.js`(마지막 단언), `archive-header-cache-browser.cjs`, `tools/check-m3-e052-q5-problem-browser.cjs`, `tests/fixtures/layout-promotion-harness.html`, `archive-registration-writer.test.mjs`(엔진 파일 목록 참조), `tools/ci/archive-ci-scope.mjs`·`tools/archive-pages-release-manifest.json`(파일 이름 목록). 새 파일을 만들면 이들의 파일 목록과 `?v=`(engine·mixed·`apmath/wrong_print_engine.html`의 render-diagnostics·mathjax_render_loop·common-fast-runtime은 서로 같아야 한다는 `apmath-wrong-print-render-notice.test.js`)을 같이 맞춘다. 내 3개 PR의 Chrome 테스트(`archive-render-engine-robust`·`archive-render-html-budget`·`archive-render-one-item`·`archive-render-image-fault`)는 계획기 이름을 안 쓰고 결과 성질만 보므로 통합 뒤에도 그대로 통과해야 한다.
