# 38배치 복합 그림의 패널 캡션

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 브랜치 `c5dd9036c60ea1636a16b3145895f7d29b5b7774`; 대상 `비상_대수_수열_익힘책_고2-q26-solution`. 현행 JS의 타일 세 경우 및 남은 길이 n+1, n을 대조했다.
- 당시 `COMPOSITE_CAPTION_TYPESET_ERROR/MISSING_KOREAN_GLYPH`가 보고된 패널 제목의 원문자·화살표·Unicode 아래첨자를 없애고 한글과 기본 문자로 같은 타일 종류와 남은 길이를 표시한다. 본문·접근성 설명을 이에 맞추었다. 수열 점화식은 기존 최상위 caption에 보존된다.
- 공식 `plan-lint.cjs --shallow --json <q26-solution.plan.json>` OK, FAIL 0, SKIP 0; 공식 `plan-lint.cjs --json <q26-solution.plan.json>` OK, FAIL 0, SKIP 0. 최신 main과 동일한 엔진·linter 코드 사용.
- 정식 재렌더, 글꼴 재측정, 학생 화면 및 독립 실물 검수 NOT_RUN. 해결 여부는 재렌더에서 글자 누락·패널 배치를 확인한 후 판정한다.
