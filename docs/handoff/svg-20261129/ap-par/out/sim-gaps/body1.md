## 무엇
plan이 아예 없던 유사 문항(그림 필요: 원본 기출 같은 번호에 그림이 있거나 발문이 그림을 가리킴)의 문제 그림 19장을 채웠다. 10개 시험지.
- 같은 번호 원본 기출 plan(production/plans) 또는 다른 유사의 plan을 복사해 유사 문항 값(길이·좌표·식)으로 바꿨다. 색은 적지 않았다.
- 저장소 엔진 `render-plan.mjs --exam-batch 4 --accept-scored 1`로 렌더, 19/19 ARCHIVE_BOUND, svg-language-contract 통과.
- 각 문항: `archive/assets/images/<stem>/qN-problem.svg` + `<exam>_plans/qNN-problem.plan.json` + JS `image`/`imageAlt`/`imageCaption`/`imageSize`.

## 확인
- PNG 표본을 발문·정답과 대조(정답 노출 없음): 20_향림중 q8·q14·q24, 20_금당중 q2, 19_동산중 q13, 26_제일고 기하 유사2 q10, 25_매산고 대수 유사2 q11, 26_팔마고 대수 유사2 q2·q13, 26_매산고 유사2 q15, 26_효천고 유사2 q15.
- 관련 테스트: archive-question-image-map-regression, archive-asset-base, archive-inline-image-readiness 통과. archive-inline-image-inventory 실패는 다른 라인이 공유 폴더에서 고치는 원본 `24_순천여고_1학기_중간_고2_확률과통계.js` q12 건으로, 이 PR 파일과 무관(이 PR은 그 파일을 포함하지 않음).
- 전체 테스트: NOT_RUN(지시대로 관련 테스트만).

🤖 Generated with [Claude Code](https://claude.com/claude-code)
