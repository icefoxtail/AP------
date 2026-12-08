# 시작 판본과 분모 근거

- 기준 운영판: `ecbaaaee1fbb17086f0cdf4ffefbe9a6e176dcf8`. 검수 대상이 되는 운영판과 검수 파일을 저장하는 브랜치는 서로 다르다. 열린 PR의 미병합 내용은 이 분모에 더하지 않는다. 시작 시 발견한 관련 PR 후보는 별도 표에 남겼으며 실제 문항 중첩은 후보 검수 시 파일·UID로 확인한다.
- Archive: `archive/db.js`의 3,043개 항목을 `archive/data/question_identity_map.json`과 source+ordinal로 대조. `archive/tools/build-archive2-catalog.mjs`가 같은 입력을 사용하며 기준 카탈로그의 UID·경로·ordinal 63,045개와 일치. 기출 20,377, 유사 32,913, 유형 5,425, 교재 4,330. 운영 목록에 등록됐으나 UID가 확인되지 않은 위치 0개. 확인된 8개 추가 map 행은 테스트 fixture이며 제외 표에 보존.
- ALIVE/Generated: `archive/data/generated-lite-consumer/v1/index.json`의 READY·mainSourceAvailable·비활성 아님 1,536개. Archive UID와 중복 0, 등록 원본/소비 샤드 blob은 기준 Git tree와 일치. `archive/generated-bank.html` → `archive/problem-bank-meta.js`에서 직접 열기 가능한 189개(consumerSelectable=false, mainSourceAvailable=true)도 포함한다. 소비자 ordinal과 원본 parent 번호는 `generated-consumer-links.tsv`에 따로 보존한다. 원본 샤드의 배열 순번은 실제 문항 UID로 확인한다.
- `archive/exams/textbooks/비상_미적분1/`의 미등록 JS 12개는 `archive/data/textbook-source-manifest-v1.json` 및 빌더와 소비 경로에 따라 제외했다. 등록본 경로는 `비상교육_미적분1`이다. 두 경로가 현재 동일 바이트라고 판정하지 않았다.
- 같은 UID의 소비용 투영은 더하지 않는다. 64,581은 **시작 판본** 분모다. 종료 때 cutoff의 신규·변경·삭제 UID를 다시 검증한다.
- 목록 대조와 순번 추출은 문항을 정독한 검수로 세지 않는다. 빈 교육과정 값은 목록에 확정 근거가 없다는 뜻이며 문항별 검수에서 확정한다.
