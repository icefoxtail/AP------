# 해설 원본 변경 전 공식 전체 카탈로그·배포 묶음 검증

제일고 2022 수학Ⅰ 중간 20번(W3 782)의 수정은 5π/4에서 좌우가 모두 −√2/2라는 해설 한 문장뿐이다. 정답 13과 경계 포함은 유지한다. 기준 원본 blob `99e26430e3f7e765c934bda2e80f5dffbbd2b75c` 및 공식 formatter 390px 검증 후보 `62541726a9fee97ba216b8d5df007cb36618a857`. UID `qid_v1_7b33fae9f5855aa7031895aeae87af70079fb5672af52d57697d5d0b70210186`.

## 확인 결과

- 정확한 수정 브랜치 기준 `b75a8190b004841e8517feb162d8f43548113f5f`, 전체 체크아웃 113,661 경로 및 격리 복제 통과. 목록 재생성 3,080 시험지, UID 63,882(변경 없음), 문항 색인 62,171(중복 0) 완료.
- 전체 ready catalog의 `build-archive2-catalog.mjs` 단계가 Node 힙 2560 MiB 상태에서 외부 SIGKILL로 중단됐다. 종료 원인은 확인하지 못했다. 기준판이 완성되지 않았으므로 후보는 전체 공식 산출물에 적용하지 않았고 Pages/R2 패키지·용량·배포 결과는 없다.
- 이후 `3b43e1db03250ac895ee57c9b8cbf77d5ec4ec62`의 차이는 Core와 네 HTML뿐이고 원본·데이터·빌더는 동일했다. 기존 여섯 원본 수정과 모두의 일반 검색 복구를 포함하는 최신 수정 브랜치를 다음 검증에 쓴다.

## Codex에서 이어서 검증

1. Node 22/Python 3.12 및 충분한 메모리·디스크가 있는 검수 러너에서 최신 수정 브랜치의 깨끗한 기준 SHA와 해설 한 줄만 다른 로컬 후보 SHA를 각각 준비한다. 두 작업의 임시 경로는 분리한다. 등록 leaf, 일부 source scope, 이전 projection 재사용, 수동 해시 덮어쓰기는 하지 않는다.
2. 각 SHA로 `node tools/ci/archive-pages-registration-projection.mjs prepare-student-worktree <SHA> <proof.json>`을 실행한다. 배포 워크플로와 같은 `GITHUB_WORKSPACE`, `RUNNER_TEMP`, `GITHUB_ENV`, `GITHUB_OUTPUT` 환경을 로컬 임시 경로로 지정한다. 이 단계의 공식 student projection이 전체 원본·정식 메타·카탈로그를 조립한다.
3. 배포 없이 `tools/build-archive-pages-site.mjs`의 공식 workflow 옵션으로 로컬 Pages/R2 산출물과 보고서를 만든다. 기준판과 후보의 정규 packed/runtime, 기존 여섯 원본과 모든 확정 검색 보정, 일반/엄격/단원/유형 및 4슬롯을 비교한다. 승인·UID·검색이 그대로인지, 대상 해설과 필요한 파생 지문만 바뀌었는지, 정식 descriptor와 사이트 용량 한도, 390px 표시를 확인한다.
4. 브랜치에서 수동 비배포 `archive2-runtime-guard.yml`로 별도 runtime 검증은 가능하지만 전체 Pages/R2 패키징을 대체하지는 않는다. 이번에는 워크플로 실행·PR·main 병합·배포를 하지 않았다. 공식 전체 검증을 통과하기 전에는 위 해설 수정 원본을 단독 반영하지 않는다.
