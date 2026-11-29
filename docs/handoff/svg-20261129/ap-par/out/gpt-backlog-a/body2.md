GPT SVG 보류 장부(B·D 기타) 항목을 현재 엔진(`render-plan.mjs --accept-scored 1`)으로 다시 렌더해 ARCHIVE_BOUND이고 칸이 비어 있던 그림 10장(11개 시험지 JS)을 게시합니다.

- 해설: b021(23 매산여고 수I 유사 q21), d046(24 금당고 고1 유사 q13), d047(25 순천고 고1 유사2 q19), d052(21 순천고 수I 유사 q18), d054(21 향림중 중3 q20), d134(비상 기하 벡터 q15), d137·d138(비상 공통수학2), d140(비상 미적분1 q12, 같은 시험지 사본 두 곳 모두 연결)
- 문제: d045(백발백중 공통수학2 P94 — 중심 (1,-1)은 발문 값, 정답 노출 없음)
- 제외: d055·d139(발문에 이미 그림 있음), d044(영역 A·B 미표시 → 엔진 공백 기록)
- PNG 표본을 발문·정답과 대조. JS는 해당 필드만 추가(파싱 비교로 다른 필드 불변 확인), 언어 계약 위반 0
- 테스트: archive-question-image-map-regression 5/5, archive-asset-base 11/11. archive-inline-image-inventory는 이 PR과 무관한 24 순천여고 확통 q12 단언 1건 실패(내 파일 아님)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
