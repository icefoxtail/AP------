# Archive UID 증분 동기화 섀도 실행

로컬 Git의 두 커밋에서 대상 시험지 JS, 메타 샤드, 4slot compact를 비교한다. 명령은 표준 출력에 JSON을 내보낸다. 기존 운영 writer와 배포는 별도로 동작한다.

```powershell
$from = (git rev-parse 'HEAD~1').Trim()
$to = (git rev-parse HEAD).Trim()
node tools/ci/archive-uid-sync-shadow.mjs --from $from --to $to --enrolled > shadow-first.json
node tools/ci/archive-uid-sync-shadow.mjs --state-in shadow-first.json --to $to > shadow-next.json
```

두 SHA는 전체 Git 커밋 해시로 지정한다. `--enrolled`는 두 커밋에서 UID 전환이 등록된 파일을 선택하며, 이어서 실행하면 이전 범위도 유지한다. 특정 시험지를 진단하려면 새 실행에서 `--enrolled` 대신 `--source original/.../시험지.js`를 파일별로 반복한다. 저장한 JSON에는 시험지와 메타 값이 담겨 있으므로 로컬 증거로 보관한다.

- `files[].changed`는 커밋 사이의 Git 변경과 앞뒤 blob을, `uidChanges`는 추가·갱신·보존·retire를 보여준다. 아직 미등록인 소스에서는 시작 커밋의 기존 UID·메타를 보존하고 현재 compact의 작성값을 UID 추정 없이 별도로 기록한다.
- JS와 identity map이 같은 커밋에서 이동했더라도 새 위치에 샤드 행이 도착할 때까지 확인된 기존 발행 행을 유지한다. 현행 샤드가 양쪽에서 빠진 구간에는 마지막 정상 메타를 이어 쓴다. 한 UID가 현재 두 샤드에 동시에 있으면 해당 파일을 재시도 대상으로 남긴다. 한 곳에만 정본 행이 있으면 기존 메타 소유권과 명시적 필드 삭제 규칙을 적용한다.
- 명시 UID가 범위 안에서 이동하면 기존 작성 compact를 같은 UID에 유지한다. `sourceArchiveFile`은 문항의 현 위치이고 `compactPath`는 작성 원본의 경로다. 같은 UID의 compact가 여러 곳에 있거나 출처가 범위 밖이면 해당 UID의 마지막 정상 4칸을 유지하고 재시도 대상을 남긴다.
- 구형 `archive-meta-4slot-v0`는 작성값을 원형 그대로 관측하고 4slot 재시도를 남긴다. 지원하지 않는 compact나 깨진 JSON도 UID·메타 투영과 별도로 처리한다. 처음에 JS를 읽지 못해도 기존 발행 UID와 메타를 확인할 수 있으면 보존하고, JS 투영은 재시도한다.
- `state.cursor`는 읽은 목표 SHA다. 실패한 파일은 `state.retry`로 별도 추적한다. 현재 입력을 읽거나 투영하지 못하면 해당 파일의 마지막 정상 투영이 유지된다. 다음 SHA에 해당 파일의 변경이 없어도 재시도한다. 이어서 실행할 때는 저장한 범위와 증거 SHA가 해당 cursor의 이력과 일치하는지 확인한다.
- `retirements`는 이전에 명시 확인된 UID가 정상 파싱한 JS에서 빠지거나 Git에서 파일이 삭제된 경우를 보여준다. 이동이 의심되면 해당 후보를 보류한다. 기본 실행은 후보를 표시한다. `--max-retire <개수>`를 지정하면 확인된 후보 전체가 지정한 상한 이내인 경우에만 섀도 활성 상태에서 제외하고 전체 기존 행을 `state.retired`에 남긴다. 이 상한은 로컬 시뮬레이션 입력이다.
- 이 실행의 범위는 지정 시험지와 대응 입력이다. 레지스트리 참조 상태는 메타 투영의 `registry`에 표시한다. 전체 DB·카탈로그·4slot 인덱스 재생성과 학생 화면 검증은 해당 운영 단계에서 따로 다룬다.

## 운영 2호기에서 대표 시험지 비교

`Archive UID Shadow`가 `main`에서 2024 강남여고 고1 2학기 기말 유사 시험지의 JS·메타 샤드·4칸 입력 변경을 감지하면, `archive-registration-pilot` 라벨의 2호기에서 해당 push 전후의 커밋을 읽는다. 기존 등록기의 공용 출력 저장과 Pages 게시는 기존 워크플로가 담당한다. 두 실행기는 워크플로에 지정된 Git 판본을 사용한다.

Actions의 실행 요약에서 비교한 두 SHA, 대상 UID 수, 현재 위치, 카탈로그와 4칸 차이를 확인한다. 자료가 먼저 병합되고 공용 산출물이 나중에 저장될 수 있으므로, 산출물이 참조하는 입력 판본도 함께 읽는다. 저장 후 재비교하려면 `main`에서 `Archive UID Shadow`를 수동 실행하고 `before_sha`에 자료 병합 직전 SHA, `after_sha`에 등록기가 산출물을 저장한 SHA를 지정한다.

대표 자료의 최초 UID 전환은 기존 등록기가 `.archive-meta-register/auto/config.json`의 `explicitQuestionUidEnrollments`에 지정된 시험지를 읽어 수행한다. 이후에는 UID 맵의 `explicitSourceFiles`가 전환된 파일을 기록한다. 운영 상태를 확인할 때는 설정값과 실제 UID 맵을 함께 확인한다.
