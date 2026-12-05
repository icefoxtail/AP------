# 유사시험지 반입 장부

이 브랜치에서 반입 상태를 관리한다. 다른 작업자는 `ledger.csv`를 기준으로 이어서 작업한다.

- `ledger.csv`는 전체 장부다. Drive 파일 ID·원본 경로·해시, 보관 JS 경로·커밋, 변환본과 아카이브 대조 결과를 기록한다.
- `remaining-intake.csv`와 `merged-excluded.csv`는 전체 장부의 작업용 목록이다. 장부를 수정한 커밋에서 두 목록도 함께 갱신한다.
- `baseline.csv`는 첫 수집 목록이다. `after-delta.json`은 바로 다음 조회의 변경 기록이다. 새 수집 건은 Drive ID와 내용 해시로 대조하고 장부에 추가한다. 같은 ID의 내용이 바뀌면 이전 판본의 기록도 보존한다.

현재 아카이브 대조 기준은 `b8f8028c56017e9db37b2f74c7453c82b86097a8`이다.
`draft_title`은 제안이며, 실제 반입은 검수와 최신 main·열린 PR 대조 후 `archive_path_after`에 기록한다.
원본 JS는 상위 `baseline/`, 변환 JS는 `converted/` 아래에 있다. main 자료 PR에는 검수 완료 운영 파일을 담는다.


원문 MD 926개는 상위 `source-md/`에 있다. 장부의 `source_md_snapshot_path`와 `converted_snapshot_path`로 각각 연다. 변환 오류가 있는 MD도 원문 경로를 제공한다.
