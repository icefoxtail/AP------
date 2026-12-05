# 유사시험지 반입 장부

이 브랜치에서 반입 상태를 관리한다. 다른 작업자는 `ledger.csv`를 기준으로 이어서 작업한다.

- `ledger.csv`는 전체 장부다. Drive 파일 ID·원본 경로·해시, 보관 JS 경로·커밋, 변환본과 아카이브 대조 결과를 기록한다.
- `remaining-intake.csv`와 `merged-excluded.csv`는 전체 장부의 작업용 목록이다. 장부를 수정한 커밋에서 두 목록도 함께 갱신한다.
- `baseline.csv`는 첫 수집 목록이다. `after-delta.json`은 바로 다음 조회의 변경 기록이다. 새 수집 건은 Drive ID와 내용 해시로 대조하고 장부에 추가한다. 같은 ID의 내용이 바뀌면 이전 판본의 기록도 보존한다.

최초 수집 당시 아카이브 대조 기준은 `b8f8028c56017e9db37b2f74c7453c82b86097a8`이다.
`draft_title`은 제안이며, 실제 반입은 검수와 최신 main·열린 PR 대조 후 `archive_path_after`에 기록한다.
원본 JS는 상위 `baseline/`, 변환 JS는 `converted/` 아래에 있다. main 자료 PR에는 검수 완료 운영 파일을 담는다.


원문 MD 926개는 상위 `source-md/`에 있다. 장부의 `source_md_snapshot_path`와 `converted_snapshot_path`로 각각 연다. 변환 오류가 있는 MD도 원문 경로를 제공한다.

## 검수·반입 순서

학생이 최신 기출부터 활용할 수 있도록 `exam_year`가 큰 해부터 검수하고 자료 PR을 병합한다. 같은 해에서는 원 기출이 명확하고 JS가 보관된 자료, 나머지 보관 JS, MD 수리 자료 순으로 처리한다. `remaining-intake.csv`는 이 순서로 정렬하며 완료·보류와 근거는 해당 Drive 행에 기록한다. 판정이 어려운 자료가 있으면 같은 해의 다음 처리 가능한 시험지를 진행한다. 이미 병합한 자료의 등록·운영 학생 화면 확인은 끝까지 마감한다. 이전 연도에 검수만 끝낸 자료는 장부의 검수본 브랜치·커밋에 보관하고 그 연도 차례에 반입한다.

## 문항 대조와 운영 확인

정확 일치 대조의 기준 커밋은 각 행의 `inspection_main_sha`에 있다. `question-overlap.csv`는 같은 시험 후보를 문항 단위로 비교한 표다. 공백·줄바꿈·끝의 배점 표기와 일부 동등한 TeX 표기를 정규화한 뒤 비교했다. `qid_pairs`의 예로 `3>5=`는 원천 3번과 대조본 5번의 발문·보기 순서가 일치한다는 뜻이다. `~`는 보기의 순서가 달라진 경우, `!`는 보기 내용에 차이가 있는 경우다. 원천 간에는 발문 일치가 반 이상인 쌍을 상세표에 실었다. 정답·해설·그림·배점까지 확인한 결과는 별도 검토 기록을 사용한다.

`changed-question-reviews.csv`에서 발문·보기가 같은데 정답·해설·배점 비교에서 차이가 난 문항의 독립 풀이와 차이 원인을 확인할 수 있다. `existing-set-reviews.csv`에는 기존 아카이브 세트에 연결한 자료와 필수 그림 결함으로 보류한 자료의 문항별 풀이와 그림 판정을 기록한다.

`merged-excluded.csv`의 `EXCLUDED_ALREADY_MERGED`는 첫 대조에서 제외한 11건, `IMPORTED_THIS_CAMPAIGN`은 이번 작업에서 병합한 원천 파일, `LINKED_TO_EXISTING`은 내용 검토 후 기존 경로에 연결한 원천 파일이다. 같은 시험지의 MD와 JS는 각각 한 행을 유지한다. `operation_merge_sha`, `registration_result`, `live_student_result`에서 자료 병합·등록기·운영 학생 화면의 결과를 각각 확인한다. 판정 상태 `NOT_RUN`은 해당 검사를 실행하지 않았음을 뜻한다.
