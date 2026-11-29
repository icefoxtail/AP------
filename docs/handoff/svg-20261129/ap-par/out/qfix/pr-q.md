SVG 장부(SVG_BACKLOG_ENGINE_FOLLOWUP_CURRENT) b038·b043의 원문 모순을 수정 프로토콜(최소 수정·재검산)로 고치고 문제 그림을 엔진으로 새로 그렸습니다.

- **22_신흥중_2학기_중간_중3_유사 q13**: △ABC 조건(AB=6, BC=4√3, ∠B=150°)은 AC²=156, △ACD 조건(CD=8, DA=10, ∠D=60°)은 AC²=84를 요구해 사각형이 존재하지 않음 → BC를 2√3으로 바꿔 두 삼각형 모두 AC²=84. 넓이 3√3+20√3=23√3, 보기(20√3·21√3·23√3·25√3·26√3)·정답 ③·해설 재작성. 원본 기출과 같은 "대각선으로 나눈 두 삼각형 넓이" 유형 유지.
- **22_연향중_2학기_중간_중3_유사 q19**: "∠C=90°인 두 직각삼각형 ABC"와 "∠ACB=45°"가 같은 각을 두 값으로 적음 → 직각을 ∠ABC=∠DCB=90°로 정정(해설이 이미 쓰던 배치). 정답 12−4√3 유지, 해설을 한 줄 한 단계로 다시 씀(깨진 `\sqrt{3},\overline` 표기도 정리).
- 두 문항 모두 PLANE_FIGURE_v1 plan 새로 작성 → render-plan.mjs ARCHIVE_BOUND, PNG 직접 확인(문제 값만, 정답 표시 없음), `image`로 연결.

검산: q13 AC²=36+12+2·6·2√3·(√3/2)=84=64+100−80, 볼록 사각형 확인. q19 E=(12(√3−1), 12−4√3) 좌표로 EH 확인.
검사: plan-lint OK 2/2, 렌더 ARCHIVE_BOUND 2/2, JS eval 파싱. verify_similar_exam 하네스는 main에서도 이미 실패하는 항목(다른 문항 plan 누락 등) 그대로 — 이 PR이 만든 것은 meta blob 불일치(발문 변경, 의도). 전체 테스트 NOT_RUN.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
