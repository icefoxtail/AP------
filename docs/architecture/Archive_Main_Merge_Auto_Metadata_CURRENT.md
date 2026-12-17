# Main 병합, 학생 게시와 자동 메타 등록 — CURRENT v1.3

2026-12-10 사용자 결정에 따라 `main` 병합 → 학생 게시 → 메타 등록 순서로 운영한다. 시험지 수정 작업자는 표적 검증과 `main` 병합으로 마감한다. Pages가 학생용 데이터를 준비하고, 검증을 마친 뒤 공개한다. 메타 등록은 게시 작업을 이어받는다.

**4slot 연결:** 이미 작성·검수되어 `archive/data/item-4slot/`에 병합된 compact는 같은 workflow의 독립 4slot 단계가 UID 결속·검증·색인·등록 영수증 저장을 수행한다. [4slot 자동 등록 CURRENT](Archive_4Slot_Auto_Registration_CURRENT.md)를 따른다. 작성 브랜치의 대량 결과물을 다시 작성하거나 승인 없이 일괄 가져오지 않는다. 기존 의미 메타 오류가 정상 4slot 처리를 취소하지 않으며 4slot-only 변경에는 무관한 의미 메타 전체 빌드를 요구하지 않는다.

## 실행과 책임

등록기는 GitHub Actions의 같은 실행 그룹에서 한 번에 한 건만 쓴다. [대기 설정](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)은 `queue: max`로 두어 일반 자동 재개가 먼저 기다리는 지정 묶음을 취소하지 않게 한다. 그룹에 들어온 순서로 최대 100건이 대기할 수 있다. 소스가 달라진 이전 판본은 실행 시 다시 확인한다. Pages의 발행 대기 설정은 유지한다.

Pages는 공개판과 입력이 같다고 증명된 실행을 먼저 걸러낸다. 나머지는 자료 조립 전에 Worker 배포를 확인한다. Git 이력과 성공한 배포 기록을 대조하며, 배포가 필요한데 확인하지 못하면 조립을 시작하지 않는다. 학생 화면 검사 뒤의 필수 `worker_order`는 새로 확인한다. 사전 확인 결과를 공개 영수증에 쓰지 않는다.

R2 전송기는 공개 성공 영수증과 최상위 목록을 확인한 뒤 경로 구간별 조회표의 해시·형식·소속을 검산한다. 일시 오류는 해당 요청만 한 번 더 시도한다. 일부 조회표가 계속 실패하면 검증된 다른 구간의 근거는 보존하고, 근거 없는 객체와 최상위 목록을 직접 검증한다. 전송 목록과 별개로 전체 후보의 누락·중복을 검사한다. 영수증이 바뀌거나 무효이면 전체 검증이 필요하다. 읽기 제한이나 일시 장애로 재사용 근거 전체를 읽지 못한 경우 대량 조회를 시작하지 않고 이번 게시를 중단한다. 다음 정상 실행이 다시 확인한다. `Archive R2 proof GETs`와 `Archive R2 verification GETs`는 전송 검증기의 요청 횟수다. 업로더·브라우저 요청이나 실제 청구량은 포함하지 않는다.

일반 등록은 저장한 Git 판본을 다시 검증한 뒤 미시도 대기가 남으면 같은 단일 등록기의 다음 소화 실행을 한 번 예약한다. 병합 실행은 기존 잔량을 인계할 수 있고, 소화 실행은 미시도 대상을 처리했거나 새 변경분이 상한을 넘긴 경우에만 이어진다. `continue_from` 판본과 잠금 획득 뒤의 main, 공개 성공 영수증과 시험지 트리를 대조한다. 그 사이 단일 등록기의 허용된 출력만 전진했고 두 대기열 상태 파일이 함께 바뀌었으면 최신 main에서 게시 가능 여부와 등록 입력·출력 지문을 다시 검증한다. 시험지 또는 코드가 바뀌었으면 새 게시가 이어받는다. 이미 보완 사유가 기록된 항목만 남거나 진전이 없으면 중단한다. 중1 지정 묶음은 일반 대기열을 호출하지 않는다. 학생 입력이 바뀐 판본의 Pages 인계와 일일 복구는 유지한다.

학생 사이트는 Pages에 화면과 실행 코드를 배포하고, 시험지와 조회 자료는 공개 R2에서 읽는다. Pages 패키지의 작은 데이터 판본 파일이 한 개의 R2 목록을 가리킨다. 각 목록 조각과 자산의 주소에는 SHA-256을 사용한다. Pages와 APMS Worker는 시험지의 기존 논리 경로를 그 판본으로 해석한다.

Pages는 병합된 Git 판본의 시험지와 유효한 메타에서 사이트가 읽는 목록·색인·검증 자료를 격리 작업공간에 만든다. 승인된 공개 자료의 변경 객체를 R2에 올려 바이트와 Pages Origin 응답을 검증한 뒤 데이터 목록의 해시를 배포 영수증에 넣고 화면을 게시한다. 학생 게시는 시험지와 공개 패키지의 실제 검증 결과로 결정한다.

공개 데이터가 누락되면 해당 Pages 게시를 중단한다. 기존 검증판의 R2 객체와 목록은 서로 다른 키라 다음 게시 과정에서도 보존된다. 복구할 때에는 검증된 Pages 산출물과 연결 데이터 목록을 한 쌍으로 사용한다.

`Archive Main Auto Metadata`가 main의 단일 공유 등록 writer다. `archive-registration-writer.mjs`가 고정 main snapshot에서 기존 승인 inbox, AutoMeta, 공유 DB/UID/Catalog, Generated/QID9, 학생용 파생 index, 4slot 중 입력·직접 의존성·출력이 바뀐 단계만 실행한다. AutoMeta는 시험지 JS의 변경 ordinal/UID만 처리한다. 별도 inbox 작성 없이 소스에 **실제로 명시된** 메타와 최신 ACTIVE 정본을 확인하여 UID별 소형 요청·영수증을 자동 생성한다. 기존 공식 ACTIVE validator, runtime summary, native build, 실제 Consumer resolver, race-safe push helper를 재사용한다. 전체 시험지 재검수·무관한 UID 재분류·학생용 JS 쓰기는 하지 않는다.

등록은 `metadataRegistrationStatus=REGISTERED`, 근거는 `MAIN_MERGED_EXPLICIT_METADATA`로 기록한다. 이것은 독립 수학검수 또는 FINAL_QA/REVIEW2의 합성 승인이 아니다. 기존 의미 메타와 문제 내용이 같으면 기존 검토 출처를 보존한다. 실제 분류 또는 문제 내용이 바뀌면 이전 독립검수 상태를 새로운 값에 소급하지 않는다. 최신 source에 결속된 등록값은 기존 usable-meta Consumer 경로로 검증한다. 엄격 canonical QA 승인과 등록 성공은 별도다.

## 델타·누락·실패

- 등록을 끝낸 원본의 수정은 이전 공유 레인의 입력·출력 증명을 실제 Git 트리에서 확인하고 파일·UID·변경 필드를 고른다. DB의 입력이 같으면 DB·UID와 비대상 카탈로그 행을 재사용하고, 바뀐 원본만 평가해 기존 canonical resolver로 source/mixed 검증 shard, 상위 색인과 readiness를 갱신한다. 문항 색인 입력이 바뀌면 해당 생성기만 실행하고, 입력이 같으면 보고서 바이트 합계에 변화량을 반영한다. 메타 shard만 변경된 경우 기존 인벤토리·UID·문항 색인과 메타-UID 위치를 확인하고 메타 이후 단계만 실행한다. 새 원본·이동·문항 수나 UID 변경·DB 입력 변경·공유 입력 또는 출력 증명 불일치는 기존 준비 경로가 처리한다.
- 등록된 유사 시험지의 그림·해설을 갱신할 때도 이전 등록 트리와 UID·문항 순서를 확인한다. 그림 참조로 바뀐 문항 색인 행과 집계를 함께 갱신하고, 생성문항의 실제 승인 원본·출력이 그대로면 이전 생성 결과를 재사용한다. 신규 시험지, 문항 구조·공유 분류 변경, 이전 근거 불일치는 전체 준비 경로로 넘긴다.

- 변경 원본 검증과 등록 일치 검사·카탈로그 검사·readiness 및 부모 연결 검사를 통과한 뒤에만 준비를 완료한다. 부분 준비가 실패하면 해당 레인의 허용된 출력만 복구하고 기존 레인이 다시 준비한다. 실행 보고서는 범위·UID·실제로 선택한 준비 명령을 기록한다.

- 기준은 `auto/state.json`의 마지막 처리 commit이며 이벤트 하나의 HEAD^가 아니다. 여러 병합/누락 이벤트를 누적 대조한다. UID/ordinal/문항번호/실제 fingerprint를 확인하고 재배치·불명확한 식별은 해당 UID만 후보완으로 분리한다.
- 소스에 없는 필드는 정상 sidecar를 지우지 않는다. 바뀐 필드만 새 소스 선언을 적용한다. 정확한 ACTIVE 과정/과목/단원/PT 바인딩, TPL 부모, CC/Condition 및 난이도 필드가 필요하다. 없는 키나 의미 근거를 발명하지 않는다.
- 등록 가능한 UID는 진행하고 불가능한 UID는 원인과 입력 서명을 pending에 기록한다. 같은 입력의 같은 의미 결함을 매시간 재검하지 않으며 소스·관련 메타·registry가 바뀌면 재시도한다. 신규 누락 메타의 내용 작성은 여전히 의미 검토 작업이며 빈값을 승인 처리하지 않는다.
- 동일 UID·source/메타·registry 판본은 동일 request ID다. 기존 요청 내용이 다르면 덮어쓰지 않는다. 영수증은 immutable, Consumer 검증 결과는 `last-verification.json`으로 분리한다.
- 배치 상한은 실제 시도한 UID 수에 적용한다. 첫 쓰기의 report는 선택한 UID/ordinal과 이전 source commit, 처리 후 metadata/identity, source bytes, ACTIVE registry, 설정, 대기열/cursor 및 생성한 요청·영수증을 결속한다. `--replay-report`는 그 배치만 다시 공식 planner로 판정하고 새 적용·출력·대기열 변경이 모두 0인지 검사한다. 같은 pending 입력을 건너뛰고 다음 UID를 선택하는 일반 재호출은 다음 배치이며 재실행 검증으로 사용하지 않는다. 다음 배치는 영속 pending에 남고 이후 정상 writer가 처리한다.
- 원본/비대상 메타 보존, UID별 sidecar/runtime/Consumer 값 대조, 두 번째 실행의 중복 없음이 통과한 뒤 생성물·대기열·cursor를 **한 커밋**으로 저장한다. 실패한 단계의 미검증 생성물과 cursor를 먼저 게시하지 않는다. 미완료·실패는 해당 등록 단계의 근거에 남긴다.
- 기존 reviewed/AutoMeta concurrency group에서 직렬 실행한다. 병행 PR이 main을 전진시키면 기존 helper로 최신 main에서 재생성·재검증 후 최대 2회(재생성 1회) 비강제 push하고, 또 지면 push 없이 끝내 다음 푸시·복구 실행에 넘긴다. 매 candidate의 정확한 parent..head에 기존 Git footprint 검사를 실행한다. 실행 증거와 단계별 실패를 남기며 매일 03:43 KST에 예약된 복구 실행이 마지막 저장 커서부터 재시도한다.
- 등록기가 학생용 입력을 갱신해 저장한 경우 그 판본을 Pages에 전달한다. 자동 소화 중 후속 실행 예약까지 성공한 중간 묶음만 합쳐서 마지막 저장판에 대해 발행한다. 다음 예약이 실패하면 이번 저장판을 기존 경로로 전달한다. 후속 작업이 중단돼도 각 묶음의 검증된 커밋은 보존되며 3시간 간격의 Pages 정시 실행이 최신판을 대조한다. 봇 push에는 일반 `push` 실행이 생기지 않으므로 실제 저장 SHA를 수동 실행 입력 `registered_main_sha`로 넘긴다. 이 배포는 등록기를 다시 호출하는 일반 병합 게시의 대상에서 제외한다.

## 분류와 체크아웃

병합 뒤 시작한 Pages 작업의 성공이 일반 등록 실행의 시작점이다. 등록기는 main의 이력과 기준 판본의 변경 전 시험지·메타 blob을 먼저 가져온다. 저장 전 Git 용량 검사는 이력의 파일 식별자로 재사용 여부를 판정하고 변경 경로의 파일 크기를 확인한다. 이전 판본을 확인할 수 없거나 대기열을 처리하는 실행은 전체 이력을 가져온다.

## 문항·그림 결함과 학생 게시

기존 유사 문항의 메타는 현재 UID와 검수 판본의 문항을 하나씩 대조해 등록한다. 해설만 바뀌고 메타가 결속된 내용과 검수 근거가 유지되면 기존 판정을 사용한다. 실제 불일치는 해당 UID와 검사 결과를 이슈에 OPEN으로 남기고 정상 문항은 같은 실행에서 계속 등록한다. 해당 UID가 같은 검사를 통과하면 이슈를 닫는다.

의미 메타 소화 실행은 처리할 수 없는 문항의 경로·번호·사유와 입력 서명을 기존 `auto/state.json`에 남긴다. 다음 실행은 판정 근거가 달라진 건과 아직 판정하지 못한 건을 계속 처리한다. 검수 요청의 최종 반영 검사에서 특정 요청의 결함을 확인하면 그 요청을 기존 `rejected` 또는 `pending-supplement` 장부에 남기고 남은 요청으로 같은 판본에서 검사를 다시 수행한다. 등록 결과와 함께 공용 산출물의 무결성도 확인한다.

정본 단원 연결 보완 요청은 현재 ACTIVE registry가 그 요청이 승인받은 판본과 일치할 때 적용한다. 판본이 달라진 요청은 경로·SHA·문항 UID와 번호를 `auto/writer-state.json`의 `canonicalParentOpen`에 남긴다. 등록기는 이어서 적용할 수 있는 요청 또는 일반 등록을 처리한다.

등록 중 SVG 접근성 검사에서 특정 그림의 한국어 제목·설명 등 결함을 확인하면 검사한 커밋, 경로, 문항 UID(확인된 경우), 역할과 오류 코드를 실행 증거에 기록한다. 등록기는 그 그림의 잘못된 파생 접근성 행만 제외하고 검증된 행을 저장한다. 그림 파일과 시험지 JS는 배포에 포함하며 해설 화면은 기존 문항 설명을 사용한다.

등록·Pages 진단은 같은 UID 또는 경로, 역할, 오류 코드의 이슈를 갱신한다. 같은 검사가 수정된 판본에서 통과하면 닫고, 다른 실행이 성공해도 미수리 결함은 열린 상태로 둔다. Pages는 SVG 검사 결과와 R2 이미지 접근 결과를 실행 번호·시도 번호·아티팩트 ID·등록 SHA에 묶어 진단기로 보낸다. 진단기는 일치하는 결과를 확인하고 이슈를 갱신한다. 이슈 API 오류는 진단 실행에 기록한다. 게시 결과는 배포 작업과 공개 영수증에서 확인한다.

## PR 기술검사와 게시 경계

- 등록기 PR의 운영 입력 점검은 현재 체크아웃의 정본에서 컴파일한 registry를 같은 러너에서 사용한다. 준비가 끝난 뒤 읽기 전용 점검이 Git 내용에 추가 변경을 내지 않았는지 확인한다.
- CI가 PR의 임시 projection과 등록 기술검사를 한 번 수행하고 metadata proof artifact를 남긴다. 같은 러너의 `run-tests`가 같은 PR/base/head/checkout·입력·검사기·CI 실행/attempt에 결속된 proof만 재사용해 중복 카탈로그 빌드를 건너뛴다. 변조·실패·판본 차이는 통과시키지 않는다. 필수 direct Chrome 검사(원본 시험지 접근)는 `Problem Bank Shared Meta`가 `archive/**` PR에서 수행한다(2026-11-07: Archive Registration Sync 제거, Chrome 검사는 Problem Bank Shared Meta, 등록 데이터 검사는 CI). META_V2·검색 보완 진단은 실제 임시 projection이 있는 CI에서 기존 advisory 정책으로 실행한다. PR branch commit/push와 main repair PR 생성은 하지 않는다. 고정 event base와 실제 checkout을 검사하며 이후 무관한 main 이동은 그 결과를 무효화하지 않는다. 실제 merge 충돌과 보호 규칙은 병합 시 별도로 확인한다.
- `.archive-meta-register/auto/writer-state.json`은 기존 단계의 입력·직접 의존성·검사기·출력 digest와 미완료 상태를 저장하는 작은 실행 cursor다. 새로운 승인 기록이 아니다. 입력이 달라지면 실제 native 검사/생성을 다시 수행하고 이전 PASS에 새 digest만 붙이지 않는다. 동일 유효 입력은 commit 없이 NO_OP다.
- Pages는 정확한 `main` SHA와 그 판본의 실행 YAML을 확인한다. 사이트에 필요한 데이터는 별도 작업공간에서 조립하고, 검증한 패키지 바이트를 게시 영수증에 결속한다. Git에 등록 결과를 저장하는 역할은 단일 등록기에 있다.
- Pages는 먼저 공개 학생 사이트의 성공 영수증에서 실제 게시 SHA를 읽는다. 동일 판본이거나 Git 변경이 비게시 문서와 패키지에 포함되지 않은 등록 커서 두 파일에 한정되고 R2·Worker와 검사기 판본도 일치하면 패키지 조립 전에 NO_OP로 종료한다. 나머지는 기존 패키지 비교로 넘긴다. 실제 학생 패키지 bytes와 외부 R2 이미지·Worker 입력이 게시 receipt와 같으면 NO_OP다. 검사기·비게시 입력이 달라졌으면 이전 검증 PASS를 재사용하거나 새 receipt를 발행하지 않는다. 후보 SHA가 이미 게시된 SHA의 과거이면 SUPERSEDED로 끝내며 새 검증 PASS로 표현하지 않는다. 유효한 게시 SHA와 판본 관계가 불명확하면 게시하지 않는다. 게시 receipt가 없거나 조회되지 않으면 checkout 때 고정한 원격 main과 정확히 같은 snapshot만 전체 기술검사 뒤 게시할 수 있다.
- Pages는 패키지 파일 목록과 해시를 한 번 계산한다. 공개 판본 비교에 실패하면 게시 순서를 확인한 뒤 이 목록으로 배포를 계속한다. 패키지·용량·실제 Chrome 열기·공개 R2 데이터·Worker 준비·게시 순서를 검증한다.
- R2 이미지 누락과 바이트 불일치는 경로별 이슈로 남긴다. 미확인 경로는 공개 영수증에 이어서 기록하고 다음 Pages 실행에서 재확인한다. 정상 자료는 같은 실행에서 배포된다. 등록기 상태 파일만 바뀐 경우 기존 공개 입력을 재사용한다.
- 등록 복구는 매일 03:43 KST, Pages 복구는 3시간마다 예약되어 있다. 두 작업은 각자의 수동 실행을 지원한다.
- Git 공백 검사는 유지한다. 기존 QID9 SVG는 공식 import manifest의 source와 현재 normalizer로 구한 전체 bytes가 staged 출력과 같고, 지적된 줄도 source에서 그대로 상속됐을 때만 `INHERITED_SOURCE_WHITESPACE`로 구분한다. 원시 Git exit·파일·줄 수를 summary/증거에 남기며 raw `git diff --check` 성공으로 기록하지 않는다. 새 공백·다른 경로·충돌 표식·기존의 더 엄격한 Git 공백 규칙은 계속 차단한다.
- 구 Reviewed workflow의 수동 실행은 단일 writer로 전달한다. 봉인 legacy Apply의 non-main 복구는 유지하지만 main 직접 쓰기는 차단한다. main 입력은 기존 PR/inbox 경로로 전달한다.

- CI의 Pages/Reviewed 종료 `workflow_run`에 따른 이동 main 전체 재검은 퇴역했다. 원래의 plan/test 체크 이름, 고정 PR/push/manual snapshot 검사와 writer의 매 candidate Git footprint 검사는 유지한다. 메타·출력·등록 도구는 직접 Consumer 검사만 선택하고, 미분류 또는 공통 의존 변경은 기존 전체 기술검사를 유지한다. 제외는 NOT_APPLICABLE이며 PASS로 합산하지 않는다.

## 실행 요약에서 볼 수 있는 숫자 (계측, 동작 변화 없음)

writer가 실행마다 남기는 `report.json`(커밋되지 않는 증거)과 `GITHUB_STEP_SUMMARY`에 다음 숫자가 나온다. 어느 레인이 도는지, 무엇을 등록·거절하는지, 커밋되는 파일은 이 숫자에 영향받지 않는다.

- **시간:** 레인별 시간과 semantic 레인 안의 단계별 시간(compile, materialize, build_db 1·2회차, auto-register, verify, 테스트, replay). `archive-main-auto-meta-pass.sh`가 단계마다 `stage-times.jsonl` 한 줄을 쓰고 writer가 모은다.
- **이번 실행의 자동 등록:** 대상·시도·등록(UID·요청·영수증 파일 수)·이미 등록됨·거절·변경 없음으로 건너뜀·배치 상한 때문에 못 본 건수, 시험지 파일별 상위 20개.
- **밀린 것:** pending 총수, 서명 없는 미시도 수, 시도 후 거절 수, 사유별 건수(한 항목이 여러 사유를 가질 수 있어 합이 항목 수보다 크다), 가장 오래된 baseCommit과 그 건수.
- **이번 병합 대 밀린 것:** `lastProcessedCommit..HEAD`의 시험지 diff에서 온 문항 수와 대기열에서 온 문항 수, 그리고 배치 상한 때문에 이번에 못 본 "이번 병합 유래" 문항 수.
- **원본이 바뀌어 건너뛴 검수 payload:** `materialize-meta-v2-payloads`가 payload에 적힌 시험지 blob과 현재 원본이 달라 조용히 적용하지 않은 payload 수·문항 수·파일(상위 20). 도구가 자기 출력 JSON에 이미 내는 `stalePayloads`를 올린 것이며 판정은 바꾸지 않는다. auto-register의 native 영수증 재사용 검사(`nativeReviewReceipt`)가 영수증과 원본이 안 맞아 재사용하지 않는 경우는 건수를 따로 내지 않고 거절 사유(예: `NATIVE_SOURCE_REVIEW_REVALIDATION_FAILED`) 건수로만 보인다.

`report.instrumentation`은 `replayBatch` 밖에 있어 replay 비교·`state.json`·`writer-state.json`에 들어가지 않는다.

## 병합 실행과 소화 실행 (2026-11-18)

writer가 `ARCHIVE_REGISTRATION_MODE`를 한 번 정해 모든 하위 명령에 넘긴다. main 병합의 Pages 실행에서 시작하면 `merge`, 정시(`schedule`)·수동(`workflow_dispatch`)·로컬·테스트는 `digest`다. 환경 변수에 두 값 중 하나가 이미 있으면 그 값을 따르고 다른 값은 오류다. 이유: main에 병합될 때마다 밀린 pending 전체를 다시 시도하느라 병합 한 건이 12~17분 걸렸고, 방금 병합한 시험지가 밀린 것과 같은 100건 예산을 다퉜다.

- **merge(병합 실행):** 처리 대상은 `lastProcessedCommit..HEAD`의 시험지 diff 문항과 pilot뿐이다. pending은 대상에도 시드에도 넣지 않고 한 글자도 바꾸지 않는다. 기준은 직전 병합이 아니라 영속 cursor라서 중간 push 실행이 동시성 그룹에서 사라져도 문항이 빠지지 않는다. 대상이 0이면 `archive-main-auto-meta-pass.sh`가 compile·materialize 뒤 `--plan`(쓰기 없음)으로 확인하고 build_db 없이 `NO_TARGETS`를 한 줄 낸 뒤 끝낸다. `state.json`은 바이트 그대로다. 대상이 1건 이상이면 이전과 같은 전체 단계(build_db 2회, verify, 테스트, replay)를 모두 돈다.
- **digest(소화 실행):** 이전 동작 그대로 pending 전체를 대상으로 하되, 병합 실행이 상한을 넘겨 못 본 "이번 병합분"을 먼저 시도한다. 시도해 결과(등록이든 거절이든)가 나오면 표식을 지운다. 한 번 처리량(`maxQuestionsPerRun`)은 현재 300이다(아래 "한 번 처리량" 절).
- **미처리 병합분 표식:** 병합 실행이 상한(`maxQuestionsPerRun`, 현재 300)을 넘겨 못 본 문항은 pending에 `origin:"merge"`, `mergeHead:<그 실행의 HEAD>`로 저장된다. cursor 전진과 같은 `state.json` 한 번의 쓰기라 병합분이 사라지지 않는다. 필드가 없는 기존 항목은 일반 backlog다(옛 판본도 새 필드를 버리지 않고 그대로 두며 오류가 나지 않는다). report와 실행 요약에 `mergeNotReached`(이번 병합분 미처리), `mergeBacklog`(표식이 남은 수), `backlogRemaining`(pending 총수)을 따로 보인다.
- **"남은 일"과 "지금 돌 필요"는 다르다.** 병합 실행은 입력이 바뀐 때만 semantic 레인을 돌린다(`assess`가 병합 모드에서는 `needsContinuation`만으로 이 레인을 필요로 보지 않는다). 돌지 않거나 `NO_TARGETS`로 끝난 레인도 writer-state의 `needsContinuation`을 기존 값으로 이어받고(또는 pending이 남았는지로 계산해) pending이 남았으면 `true`를 유지한다. 그래서 병합 실행 요약은 `NO_OP_WITH_BACKLOG`/`PREPARED_WITH_BACKLOG`, `--check`는 `REGISTERED_WITH_BACKLOG`로 "이번엔 필요 없지만 남은 일이 있음"을 표시하고 "완료"로 쓰지 않는다. 실행 요약의 등록 상태는 등록기의 진단에 사용한다. `needsContinuation`을 `false`로 되돌리는 것은 소화 실행이 pending 전체를 훑은 뒤뿐이다.
- **소화 방법:** 정시 실행(매일 03:43 KST)이 `maxQuestionsPerRun`건(현재 300)씩 소화한다. 즉시 더 돌리려면 `Archive Main Auto Metadata`를 `workflow_dispatch`(입력 없음)로 실행한다. 병합이 더는 backlog를 줄이지 않으므로 소화 속도는 정시·수동 실행 횟수로 정해진다.
- **fourSlot 단계 시간:** `archive-four-slot-pass.sh`도 semantic 패스와 같은 단계 기록(`build-write`, `check-full-rebuild`, `replay-reuse-cache`, `receipt-proof`, `git-diff-guards`, `path-allowlist`)을 남기고 writer가 요약에 싣는다. 명령 줄은 바꾸지 않았다.
- **롤백:** 이 변경을 되돌려도 `origin`·`mergeHead`가 든 state는 그대로 읽힌다(옛 코드는 필드를 보존하고 새 의미를 쓰지 않는다).

## 한 번 처리량 (2026-11-18)

`.archive-meta-register/auto/config.json`의 `maxQuestionsPerRun`은 300이다(이전 100, 코드 상한 500, 넘으면 `BATCH_LIMIT_INVALID`). 이유: 병합 실행이 밀린 대기열을 줄이지 않게 된 뒤 소화 속도는 소화 실행 횟수 x 한 번 처리량으로만 정해지는데, 100건이면 한 번도 시도 안 된 약 9,100건을 한 번 훑는 데 약 42일이 걸려 선생님이 병합한 시험지 메타가 등록 대기에서 늦게 나온다. 300으로 올리고 한두 번 관찰한 뒤 500을 검토한다.

- **상한은 "시도한 건수"다.** 이미 같은 입력으로 거절돼 `변경 없음으로 건너뛴` 항목은 예산을 쓰지 않는다. 그래서 상한만큼은 항상 아직 판정 안 된 항목에 쓰인다.
- **replay 결속:** 배치 결속(`replayBatch`)의 해시에는 config 전체가 들어가므로(`configSha256`) 값이 바뀌면 그 값으로 만든 배치와 다른 값으로 다시 검증할 수 없다. 그러나 replay는 같은 실행 안의 보고서(`head`가 현재 HEAD와 같아야 함)만 받으므로 config를 바꾸는 커밋 앞뒤의 배치는 서로 replay되지 않고, `--verify`와 `last-verification.json`은 config를 읽지 않는다. 값을 바꾼 첫 실행은 새 값으로 배치를 새로 만들고 그 안에서 replay한다.
- **소화 속도(추정):** 시도 가능한 미시도 약 9,100건 / (300건 x 하루 평균 2.2회 성공) = 약 14일(100건이면 약 41일, 500건이면 약 8일). 정시 실행이 매시 도는데도 하루 2.2회만 성공한다는 실측이 병목이므로, 성공 횟수가 늘면 같은 비율로 짧아진다. 등록되는 건(APPLY)이 늘면 `question_metadata.json`·런타임 팩·영수증 쓰기와 뒤 레인(shared·fourSlot)이 돌아 한 번이 길어진다(아래).
- **실행 시간(추정, CI 실측 기반):** 소화 실행의 거의 전부는 건수와 무관한 고정 비용(build_db 2회 약 5~7분)이고 건당 비용은 auto-register 약 0.12초 + replay 약 0.05초(거절 위주)다. 100건일 때 semantic 레인 약 5.5~7분 → 300건 약 +35초, 500건 약 +70초. 등록이 있는 배치는 뒤 레인까지 돌아 14~17분(기존 실측)이며 300건 모두 등록돼도 semantic 명령 하나가 writer의 명령 제한(25분) 안에 들 것으로 본다.
- **병합 실행에도 같은 상한이 적용된다.** 한 병합이 300문항을 넘게 바꾸면 넘친 문항은 `origin:"merge"` 표식으로 소화 실행이 먼저 시도한다.

## 시범 및 운영 경계

초기 기준 main은 config에 고정하고 이미 병합된 동산중 2022 중3 q01 한 문항만 pilot target으로 지정한다. 같은 시험지 나머지 24문항과 장부 73건 전체를 소급 처리하지 않는다. 새 source 변경은 이후 정상 자동 처리한다. 실제 pilot 성공 증거는 Actions 로그·remote main·자동 영수증·Consumer 확인으로 남긴다.

메타 의미 판단 정본, 기존 canonical 정의, REVIEW2/FINAL_QA 독립 품질 게이트는 유지한다. 기존 수동 inbox와 META_V2 payload 경로도 유지하며 이 경로의 생성물은 해당 자동 writer 책임이다. 이 문서가 자동 등록 동작의 정본이고 다른 문서에는 포인터만 둔다.

## 롤백

`auto/config.json`의 `enabled`를 false로 바꾸면 의미 메타 자동 적용을 멈춘다. 4slot 단계는 `fourSlotEnabled:false`로 별도 중단한다. 이미 등록한 원본 및 기존 검토 증거는 지우지 않는다. 오등록 수리는 해당 UID의 before/after 소형 요청으로 수행하고 공용 JSON 전체를 과거 판본으로 되돌리지 않는다. PR job은 읽기 권한만 갖는다. writer `--check`는 정본을 수정하지 않으며 `prepare`는 격리 runner에서만 stage한다. 전환 롤백은 이번 workflow/code PR 단위로 수행하고, 구·신 writer를 동시에 활성화하거나 원본·과거 영수증을 덮어쓰지 않는다.
