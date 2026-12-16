# 배포와 등록 실행기 배치

저장소 관리자만 실행기 상태와 실제 호스트의 CPU·메모리·디스크 공유 여부를 확인한 뒤 변수를 변경한다. 이름이 다른 두 WSL 실행기가 같은 PC에 있을 수 있다. 같은 호스트에 라벨만 더해 전용 용량으로 계산하지 않는다. 별도 장비나 유료 실행기를 자동으로 추가하지 않는다.

| 작업 | 선택 변수 | 비어 있을 때 |
|---|---|---|
| Pages 검증 빌드 | PAGES_BUILD_RUNNER | ubuntu-latest |
| Pages 게시 | PAGES_DEPLOY_RUNNER | MAIN_RUNNER, 이후 ubuntu-latest |
| 메타 등록 | ARCHIVE_REGISTRATION_RUNNER | MAIN_RUNNER, 이후 ubuntu-latest |
| Worker 검증 및 배포 | APMS_DEPLOY_RUNNER | ubuntu-latest |
| main 이미지 복사 | R2_COPY_RUNNER | ubuntu-latest |

각 값은 온라인 상태인 신뢰된 Linux 실행기 전용 라벨 하나다. 운영 권한이 있는 작업은 PR 실행기와 격리한다. 등록과 게시가 같은 슬롯에서 기다리지 않도록 먼저 등록을 별도 자원에 배치한다. Pages가 Worker를 기다리는 동안 같은 단일 슬롯에 Worker를 배치하면 교착이 생긴다. 독립적인 슬롯을 확인할 수 없다면 Worker는 기존 GitHub 호스팅을 유지한다. 사설 실행기는 GitHub의 Node, Chromium, Wrangler, rclone 의존성과 설치 권한을 점검한 뒤 사용한다.

하나씩 적용하고 다음 정상 main 게시의 Actions jobs에서 runner_name과 실제 시작 시각, Worker 배포 결과와 공개 _archive-release.json의 registeredMainSHA를 대조한다. 실행기를 찾지 못하면 변수를 지우고 다음 실행에서 기본값 복귀를 확인한다. 이미 실행 중인 등록과 배포는 중단하지 않는다. 라벨이 존재하지 않아도 GitHub는 다른 라벨로 자동 전환하지 않는다.
