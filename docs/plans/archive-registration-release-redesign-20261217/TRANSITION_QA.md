# 전환 검증안 | 학생에게 도착한 판본까지 확인하기

기준은 [원격 main e6ad0b01](https://github.com/icefoxtail/AP------/commit/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd)이다. 아래에서 **기록**은 검사·배포 로그나 코드에서 확인한 값, **계산**은 입력값과 산식으로 구한 값, **목표**는 앞으로 검증할 기준이다. 최초 설계 검토 이후 아래 격리 실험을 수행했다. 운영 발행자·운영 키·학생 데이터는 바꾸지 않았다. 실험에 사용한 판본과 범위 밖의 결과는 추정하지 않는다.

## 격리 실행과 확인 범위

| 항목 | 확인한 내용 |
|---|---|
| R2 전송 | 객체 2개·조회표 2개·최상위 목록 1개를 사용했다. 무변경이면 직접 확인 1개, 개별 조회표 1개 지연 시 격리 경로는 3개, 이전 영수증 또는 최상위 목록 지연 시 5개였다. 전송 목록의 누락·중복과 근거 변조는 거부했다. 현행 발행은 조회표 실패 시 전체 확인을 유지한다. |
| 공개판·복구 | 로컬 SQLite와 Miniflare의 전용 D1·R2에서 전환과 읽기를 확인했다. 구판 유지 시험지의 신판 등록, 잘못된 해시·서명, 늦은 작업, Git 응답 유실, 색인 발행의 등록 재호출을 검사했다. Chrome에서 A→B 전환 후 기존 창은 A의 시험지와 그림을 계속 읽었다. |
| UID·대기 | 기준 Git의 73,580,586바이트 UID 원장 77,478행을 3,735개 조각에서 네 조회표까지 바이트 일치로 복원했다. #4965의 248세트·5,770 UID와 중1 33세트·2,103 UID를 각각 한 문항씩 독립 처리할 수 있다고 놓고 300건씩 모의 배분하면 20회와 8회였다. 실제 승인 묶음·분류·등록 처리율을 측정한 결과로 쓰지 않는다. |
| 기존 경로 | Archive 2.0 런타임 검사와 실제 Chrome의 원본 3모드, 저장소 실패 시 저장본·단원 출력 경로를 확인했다. 기존 등록기의 임시 Git 저장소에서 공개된 UID만 적용하고 같은 배치를 다시 재생했다. |
| 남은 검증 | 실제 운영 발행 장부·키·서비스워커 전환, 운영에서의 등록·사용 권한·수업 이력 복구, 중1 전 건의 최종 RPM 표시, 규모별 반복 부하와 과금은 `NOT_RUN`이다. |

아래 명령은 저장소 루트에서 Node 22.13 이상과 기존 Worker 테스트 의존성을 사용한다. `preflight`의 인수는 실제 확인한 공개 영수증의 40자리 SHA다. Worker 변경이 있으면 GitHub 읽기 권한이 필요하다. 확인되지 않은 경우 종료 코드 2로 계산 보류를 알린다.

```sh
node tools/ci/archive-release-shadow.mjs preflight <LIVE_SHA>
node tools/ci/archive-release-shadow.mjs identity
node tools/ci/archive-release-shadow.mjs queue
node tools/ci/archive-release-shadow.mjs compare <RECEIPT> <PUBLIC_DATA_DIR> <SCOPE>
node --test tests/archive-release-transfer.test.mjs tests/archive-release-transition.test.mjs tests/archive-release-bindings.test.mjs tests/archive-main-meta-batch-replay.test.mjs
```

`compare`는 성공한 기존 `_archive-release.json`, 해당 판본의 공개 객체 디렉터리, 검수한 시험지 범위 JSON을 받는다. `exams` 배열은 항목마다 안정된 `id`, `archive/exams/`로 시작하는 `file`, 원천 `sha256`, 검토 근거의 `review` 해시, 순서대로 나열한 `uids`, 필요한 `images` 경로 목록을 담는다. 최상위 `images` 배열은 경로별 `path`·`sha256`·`bytes`를 담는다. Git에 해당 판본의 UID 투영이 없으면 다른 판본을 대신 쓰지 않는다. 전용 임시 폴더와 일회용 키로 전체 공개 경로를 읽어 대조한 뒤 정리한다. 이 명령에 운영 쓰기 기능은 없다.

신규 자료 변경은 서명한 부모와 `delta`의 경로별 이전 해시·새 해시 및 길이로 검증한다. 새로 게시한 Pages 영수증을 요구하지 않는다. 별도 서비스 연결 시에는 승인된 실행기가 제공한 필수 검사와 변경 범위를 다시 대조하고, 전용 저장소의 실제 웹 주소와 학생 권한으로 확인한 뒤에만 등록한다.

## 1. 지금의 출발점

| 관찰 | 확인한 범위 | 새 설계에서 막을 오판 |
|---|---|---|
| [#4965](https://github.com/icefoxtail/AP------/pull/4965) | 227개 초안에서 248세트·5,770 UID, 새 경로 3,820개(시험지·확장 메타·4칸 각 248, SVG와 plan 각 1,538). | PR 수·파일 수·문항 수·운영자 클릭 수는 서로 다른 값이다. 당시 248세트짜리 PR 한 건은 현재 통합 상한의 일반 사례가 아니다. |
| [같은 병합의 이미지 작업](https://github.com/icefoxtail/AP------/actions/runs/49719748194/job/153160152274) | 병합 04:37:31 UTC → 로그 시작 08:14:37 약 3시간 37분 6초 → 08:15:30 계획 → 08:16:34 업로드 → 08:16:48 대조 완료. 1,538개 전송 구간 약 64초(약 24개/초). | 앞의 지연은 병합부터 첫 로그까지다. 이벤트 전달·동시성 대기·실행기 대기를 로그 없이 전부 순수 대기열로 단정하지 않는다. |
| [같은 병합의 Pages](https://github.com/icefoxtail/AP------/actions/runs/49719748128/job/153161604084) | 04:41:27~05:55:03 약 73분 36초 실행. 14분간 필요한 Worker를 기다리다 필수 조건 실패, 게시 생략. | 14분은 실행 시간에 포함된다. 이미지 작업과 병렬이므로 두 시간을 더해 대량 반입 완료 시각으로 쓰지 않는다. |
| [#5954 이후 성공한 Pages](https://github.com/icefoxtail/AP------/actions/runs/49798633573/job/153424653005) | 카탈로그 316.467초, 4칸 257.469초. 별도 파일 생성 프로세스 누계 314.638초·최대 RSS 3,973,176 KiB. 2,524파일·189,928,156 B, 별도 공개 자료 1,205,505,955 B. 1,602개 이미지 주소 해시 일치. 생성문항 Chrome 점검은 디버깅 포트 미발견으로 경고 1건. | [게시 작업](https://github.com/icefoxtail/AP------/actions/runs/49798633573/job/153455913823)은 성공했지만 경고까지 전부 통과한 것은 아니다. 다른 병합도 포함한 성공이므로 단일 수정의 소요 시간이나 앞선 반입 전체의 메타 완료로 간주하지 않는다. |
| [자동 등록의 실제 보고](https://github.com/icefoxtail/AP------/actions/runs/49787606544/job/153386624819) | 11:43:29~12:45:48 약 62분 19초, 이 중 준비 2,791.982초. 285개 JS·7,967개 대상 중 300건 시도 → 2건 적용, 298건 거절 및 별도 기록, 7,667건 미시도. | 성공한 실행의 시도 수가 등록 수는 아니다. 중1 신규 2,103 UID만의 결과도, 지금 남은 수량도 아니다. 이 실행 전체 기준 시도량은 약 4.8건/분이지 순수 등록 엔진의 처리율이 아니다. |
| [PR 검사 5개 묶음 실패](https://github.com/icefoxtail/AP------/actions/runs/49787386899) | 5개 모두 동일한 왕운중 중2 유사2 요청에서 `inactive/missing TPL`. 기준판의 [왕운중 거절 기록](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/rejected/25_왕운중_1학기_중간_중2_유사2.rejection.json)과 [매산중 별도 거절 기록](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/rejected/25_매산중_1학기_중간_중2_유사2.rejection.json)은 서로 다른 요청이다. | 실패한 검사 5개와 종합 실패를 결함 6건으로 세지 않는다. 동일 요청·판본·원인 1건과 실행 비용을 구분한다. 거절함 이동은 원인 수정이 아니다. |

**현행 기능을 다시 만들지 않는다.** [통합 반입](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/ci/archive-intake.mjs#L49-L90)은 main 중복·점유 경로를 대조하고 통합 PR 2개, 한 묶음 25세트·500파일까지 처리한다(시험지 한 개 예외). 같은 248세트를 모두 새로 처리한다면 단순 계산상 최소 10묶음이고, 파일 수와 원자적 묶음에 따라 더 많다. [기존 감시](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/docs/operations/Archive_Queue.md)는 15분 주기, 7일 관찰 후 별도 활성화다. 가동 여부는 확인하지 않았다. 추가할 부분은 정상 묶음의 자동 재계획, 학생 공개 증거와 UID별 완료까지의 연결이다.

[Pages 한도](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/archive-pages-release-manifest.json#L1-L10)는 저장소가 Pages로 보내는 파일에 정한 200,000,000 B **미만**이다. 이 성공판과의 차이는 10,071,844 B이며, 동일 크기도 실패한다. [빌더](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/build-archive-pages-site.mjs#L823-L866)가 분리한 공개 R2 합계·Git 원장·프로세스 메모리 한도와 다르다.

## 2. 한 줄 요약판과 완료 판정

운영자 화면에는 요청별로 **정상 공개 / 수업 가능 / 메타 확정 / 보완 / 미시도 / 다음 자동 동작과 시각**을 구분한다. 학생 개인 정보 대신 묶음 번호, 시험지, 문항 번호, UID, 해당 판본과 증거 링크로 상세 내역을 연다.

| 단계 | 초록색의 조건 | 초록색이 아닌 경우 |
|---|---|---|
| 원본·검수 | 검수한 입력과 main의 실제 경로·UID·내용·그림 역할이 일치하고 필수 승인 및 검사 근거가 유효하다. | 중복은 해당 판본 영수증에 연결한다. 합계 불일치·필수 해설 누락·의미 미확인 ACTIVE는 영향 범위만 보완으로 보내고 원인과 담당을 표시한다. |
| 그림·공개 자료 | 해당 판본이 참조한 필수 자료의 길이·SHA-256·승인된 공개 주소 응답이 일치한다. | 누락·오래된 응답·감사 불완전 시 관련 시험지를 준비 완료로 표시하지 않는다. 영향 범위를 계산할 수 없으면 해당 공개 후보 전체를 멈춘다. |
| Worker / Pages | 둘을 별도 열로 둔다. 변경이 필요하면 해당 의존성을 포함한 성공판과 호환성을 확인한다. 변경이 없으면 이전 증거와 함께 ‘변경 불필요’다. | 실행 대기·실패·미확인을 구분한다. 빌드 완료는 게시 완료가 아니다. |
| 학생이 읽는 판본 | 실제 제공 주소에서 성공 영수증과 목록 해시를 읽어 대조한다. 대상 UID·순서·선택 가능 여부·필수 자산·해당 화면 경로를 확인한다. | 스테이징·모의 사용자 결과는 별도 표시한다. 권한 있는 학생 경로를 확인하지 못했으면 ‘학생 확인 전’이며 실제 학생 계정으로 임의 출제하지 않는다. |
| 메타 확정 | 학생 공개를 확인한 동일 판본의 **원천→요청·영수증→등록행→최종 학생 카탈로그**가 일치한다. 메타가 노출 자료를 바꾸면 그 차이만 다시 내보내 실제 제공판을 재확인한다. | 후보 검증은 ‘사전 점검’, 쓰기만 끝났으면 ‘반영 확인 중’이다. 의미 승인·독립 검수·등록은 별개다. |

**수업 가능**은 그 판본에서 필요한 출제·열기·풀이·정답·해설이 권한과 해설 공개 정책에 맞게 동작하고 필수 자산·검수가 갖춰졌을 때다. 단원별 검색이 필요한 수업은 그 경로와 메타까지 확인한다. 그 밖에 정상 원본을 직접 쓸 수 있어도 메타 확정 전이면 **원본 사용 가능 / 메타 진행 중**으로 남긴다. 대상별 확정 또는 근거 있는 예외 처분까지 합쳐 최초 분모와 일치해야 하며, 예외를 완료 수에 더하지 않는다.

- 공개 전에는 출처·중복·UID·필수 자산·배점·정답·해설과 PT/TPL의 ACTIVE 관계·과목·교육과정·단원·결속을 판정한다. 후보 메타와 등록 후 영수증을 혼동하지 않는다. 메타만 부족한 항목은 보완으로 분리하고 정상 출고를 막지 않는다. 본문 안전성을 입증하지 못한 시험지는 기존 정상판을 유지한다.
- [현행 필수·참고 검사](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.github/workflows/archive-pages-release.yml#L385-L413)를 보존한다. 개별 이미지와 일부 Chrome 검사는 현재 참고 검사이므로 Pages 성공만으로 위 상태를 만들지 않는다. [실제 공개 영수증](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/ci/archive-pages-live-inputs.mjs#L62-L76)의 `releaseGate`, `registeredMainSHA`, 네 digest, `publicDataManifest`, `r2Pending`, `r2AuditIncomplete` 및 신구 판본 관계를 검사한다. main과 SHA가 달라도 배포에 무관한 변경만 있다는 증거가 있으면 판본 동일로 본다.
- [현행 등록기](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.github/workflows/archive-main-auto-meta.yml#L1-L30)는 일반 main push의 Pages 성공 후 직렬로 처리한다. 별도 정시 복구는 매일 03:43 KST 예약이다. [현재 상한](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/auto/config.json#L5-L10)은 시도 300건이다. 최초 신규 2,103건만 모두 미처리면 최소 8회, 기존 보강 775건은 별도 검토 요청으로 구분한다. 다른 허용량을 소모하는 자료나 거절이 있으면 실제 완료 회차와 다르다.
- ‘다음 회차’는 `ceil(해당 판본의 시도 가능 잔여 UID / 이 그룹에 배정한 실제 회차당 몫)`이다. 미시도·재시도 가능·판정 불가·완료·새 판본으로 대체를 상호 배타적으로 집계한다. 판정 불가는 다음 필요 입력과 담당자를 표시하고 완료 시각은 비운다. 최근 동급 실행의 실제 완료율과 대기시간으로 범위를 갱신한다. 자료가 부족하면 하한과 다음 실행 조건만 적는다.

## 3. 첫 실험과 PR별 인수 기준

첫 실험은 [R2 조회 근거의 격리 비교](DATA_RELEASE.md)다. 이어서 시험지별 증분 생성을 운영에 쓰지 않는 상태로 비교한다. 동일한 기준 SHA에서 검수된 시험지 한 개의 해설 한 줄만 달라진 두 판본을 고른다. 구 빌더와 신 빌더를 같은 도구·사전·입력으로 각각 별도 공간에서 실행한다. **같은 판본의 구·신 결과는 동일해야 하고, 서로 다른 판본을 비교하면 변경 승인 범위만 달라야 한다.** 둘을 혼동하면 정당한 수정을 금지하는 검사가 된다.

| 후보 PR·선행 | 우선 볼 현행 경로 | 수행할 실험과 통과 기준 |
|---|---|---|
| A. 계측 및 읽기 전용 대조, 선행 없음 | `tools/ci/archive-queue.mjs`, `tools/ci/archive-registration-writer.mjs`, `tools/build-archive-pages-site.mjs`, `tools/ci/archive-pages-registration-projection.mjs` | 입력·실행기·시도별 시간, RSS, Git 증가량과 판본별 UID 분모를 기록한다. 동일 실행 재수집 시 중복 0, 영수증을 잃으면 ‘미확인’. |
| B. 분리 반입·자동 이어받기, A 이후 | `tools/ci/archive-intake.mjs`, `tools/ci/archive-pr-registration-proof.mjs`, `tools/ci/archive-registration-assistant.mjs`, `.github/workflows/archive-main-auto-meta.yml` | 248세트 재입력과 정상·누락·총점·ACTIVE·빈 TPL 혼합을 재현한다. 동일 입력 재제출 시 신규 PR·중복 승인 0, 결함은 요청 단위 격리, 정상 건 누락 0. 원자적 승인 묶음의 일부만 임의 적용하지 않는다. |
| C. UID 분할·재조립, A 이후 | `archive/tools/intelligence/sync-question-identity-map-v1.mjs`, `tools/ci/archive-reviewed-source-candidate.mjs`, `tools/check-git-growth.mjs` | 기준 판본의 구형 호환 파일을 재조립해 바이트·SHA-256 일치, UID·아래 4조회표·충돌·폐기 목록 차이 0. 이동 전후 양쪽을 읽지 못하면 삭제 판정 금지. |
| D. 자료 발행 그림자 대조, B·C 이후 | `tools/ci/archive-pages-release-identity.mjs`, `tools/ci/archive-pages-live-inputs.mjs`, `tools/ci/apms-worker-deploy-gate.mjs`, `.github/workflows/archive-pages-release.yml` | 비공개 후보에만 써서 구·신 목록·바이트·권한·노출 정책을 대조한다. 해시별 그림 보존과 전역 판본을 분리한 색인의 구형 바이트 복원을 먼저 확인한다. 자료 한 건에 앱 재배포 0, 무관 자료 변경 0. 앱 의존성 변경 시에는 기존 Worker→Pages 순서와 모든 필수 검사 보존. |
| E. 메타와 실제 경로, D 이후 | `archive/tools/meta-foundation/auto-register-merged-source.mjs`, `archive/tools/pending-rpm-hints.mjs`, `archive/tools/build-archive2-catalog.mjs`, `tools/check-archive2-runtime.cjs` | 2,103개 코호트를 입력·심사·실제 영수증·등록행·학생 제공 목록별로 각각 대조한다. 중복 0, 사라진 UID 0, 부당한 등급·선택 상태 변경 0. |
| F. 소규모 전환과 복구 훈련, A~E 통과 후 별도 승인 | `archive/archive-data-delivery.js`, `tools/ci/archive-pages-release-gate.mjs`, `tests/archive2-interaction-browser-audit.cjs` | 비운영 훈련 → 제한된 시험지 → 과목 → 전체 순서. 자료판과 앱 호환판을 함께 되돌린 뒤 실제 응답·이전 출제 복구를 다시 확인한다. 미검증 상태의 자동 승격 금지. |

### 불일치는 어디까지 허용하는가

1. [UID 정본의 네 조회표](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/intelligence/sync-question-identity-map-v1.mjs#L173-L195)는 `byQuestionUid`, `byLegacyQKey`, `bySourceFileAndOrdinal`, `bySourceFileAndQuestionNo`다. 번호가 비면 번호·과거 키 조회에 넣지 않으며, 중복 번호의 배열과 순서도 일치해야 한다. 문항 4칸은 이 조회표 넷과 별도다. 이동·번호 교환·동일 발문 복제·일부 삭제·폐기 UID 재사용·여러 경로 동시 수정에서 승인/거절 **판정과 사유**도 일치해야 한다.
2. 영향 집합은 변경 전·후의 참조를 합쳐 입력→UID→해당 시험지·그림의 모든 소비자→관련 색인 조각·상위 목록·검증 영수증으로 미리 동결한다. 실험 후 결과를 보고 허용 목록을 넓히지 않는다. 범위 밖의 파일·문항·메타·순서·점수·권한·카탈로그 행 해시 차이 **0건**을 요구한다. 공용 그림은 실제로 참조하는 모든 시험지를 포함한다. 직렬화 시각 등 비결정 값은 출고 바이트에서 분리한다.
3. [중1 RPM](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/pending-rpm-hints.mjs#L73-L108)은 [#5856](https://github.com/icefoxtail/AP------/pull/5856)의 모의 검증과 운영 확인이 다르다. 각 UID마다 승인한 범위의 원본 RPM ID, 해당 기준표의 4단계와 실제 영수증·등록행·카탈로그의 `rpmPrimaryRecordId` 및 `rpmL1…rpmL4`를 대조한다. 원본에 단계 표시가 없으면 승인된 기준표로 대조한다. 기출·다른 학년·기존 승인값을 덮지 않는다. ‘힌트가 보임’은 의미 승인도 선택 가능 판정도 아니다.
4. [화면 계약](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/docs/rules/01_CANONICAL/Archive2_Runtime_Responsiveness_and_Original_Source_Contract_v1.md#L15-L46)을 그대로 적용한다. 실제 크기 카탈로그(최소 1만 문항), 원본 `engine.html?data=exams/<sourceArchiveFile>&mode=exam|sol|ans` 직접 열기, 저장 시험지·기출 이력의 순서와 내용, 6MB 이상 스냅샷, IndexedDB·보조 저장소 차단·용량 초과까지 실제 Chrome에서 검증한다. 최초 반응 100ms는 목표, 지정 선택·배분의 동기 처리 500ms는 상한이다. 테스트 계정·합성 자료로 검증하며 운영 DB 전수 조회는 하지 않는다.

### 장애 주입과 중단선

- **중복·중단:** 같은 요청을 두 번 전달하고 준비 직후·저장 직후·응답 직전에 각각 중단한다. 검증한 산출물과 출처를 재확인하고, 같은 배치의 영수증·커서·대기열 변화 0을 증명한다. [동일 배치 재생](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/meta-foundation/auto-register-merged-source.mjs#L709-L746)과 다음 배치 처리는 다른 검사다. 저장 여부가 불확실하면 먼저 결과를 읽는다. 영구 결함은 입력이나 근거가 바뀔 때만 다시 처리한다.
- **경합·이벤트 누락:** A 실행 중 B, C 접수 → B 이벤트 누락 → C 선완료 → A 지연 완료를 주입한다. 최종 대조는 직전 처리점부터 C까지 전체 변경의 합집합과 실제 C 상태로 한다. 서로 다른 시험지의 변경은 둘 다 남아야 하고 같은 문항의 구판은 신판을 덮지 못한다. 직전 세대와 일치할 때만 다음 세대로 전환하며, 실패하면 최신판에서 다시 계산한다. 진행 중인 배포·필수 검사를 취소하지 않는다.
- **오염·누락:** 객체 1바이트 변경, 길이 불일치, 누락 그림, 잘못된 검사기 또는 목록, 다른 계정의 비공개 자료 요청을 넣는다. 새 후보가 정상으로 보이면 즉시 중단한다. 변경 자료가 같아도 검사기·직접 의존성·권한이 달라졌다면 종전 합격 증거를 재사용하지 않는다.
- **복구:** 이전에 검증한 앱·자료 목록·메타 판본을 한 쌍으로 고정해 둔다. 전환 후 불일치가 생기면 이전 내용을 가리키는 **더 높은 세대**를 조건부 발행하여 늦은 작업의 덮어쓰기를 차단한다. 과거 Git 커밋과 대응 목록을 격리 복원하고 옛 문제·정답·해설·그림·순서를 대조한다. 복구 시도 중에도 옛 제출 기록이나 증거를 삭제하거나 최신판으로 강제 대체하지 않는다.
- **승격 기준(제안):** 세 시나리오 모두에서 신구 불일치·무관 변경·무단 노출·누락·중복·구판 역전 0건, 기존 필수 검사 모두 통과, 복구 모의훈련 성공. 한 건이라도 어기면 신규 전환만 중지하고 기존 경로를 유지한다. 근거가 없는 실행은 `NOT_RUN`이며, 성공률을 높이기 위해 실패 건을 분모에서 빼지 않는다.

## 4. 시간·용량·운영비를 비교하는 법

같은 입력, 실행기 사양·동시성·도구 버전으로 구·신을 번갈아 측정한다. 캐시가 비었을 때와 채워졌을 때를 분리한다. 첫 검증은 조건별 짝지은 5회로 원시값·중앙값·최댓값을 남긴다. 동급 표본 30회 이상부터 p95를 보고한다. 2배·5배·10배는 실제 자료에 합성된 별도 UID의 비운영 자료를 더해 시험한다. 유일한 내용과 중복 내용의 비율도 고정한다.

- 기점은 검수 묶음 접수, 종점은 최초 정상 사용·모든 정상 건 사용·최종 메타 확정 세 가지다. 실행 요청→작업 가능→실행기 시작→각 단계 시작·종료→실제 공개→확정을 수집한다. 동시성 대기·실행기 대기·계산·외부 의존 대기는 겹치지 않게 나누고, 재작업은 같은 입력의 반복 구간에 별도 표시한다. 병렬 벽시계는 가장 긴 의존 경로로, 자원 비용은 모든 작업의 점유 시간 합으로 계산한다.
- 처리량은 시도 UID/분과 실제 확정 고유 UID/분을 별도로 센다. 인력은 검수 묶음 전달, 필수 승인, 재촉·재시도, 예외 처리를 구분한다. 정상 경로 **전달 후 재조작 0회**가 목표다. 기존 필수 승인은 자동으로 생략하지 않는다.
- 용량은 단계별 프로세스 최대 RSS와 전체 하위 프로세스를 포함한 메모리 최고치, Git 변경 경로 수·추가 고유 blob 바이트·동일 기준의 전송 pack 바이트, R2 신규 고유 바이트와 재사용률을 분리한다. JSON 원문 감소율은 Git 압축률이나 빌드 시간 단축률이 아니다.
- **성능 목표(가설):** 단일 해설 수정은 앱 재배포·전체 원장 재작성·무관 시험지 재계산 0회. 10배 자료에서도 같은 1건을 처리할 때 같은 크기의 역참조 범위라면 신방식의 1배 대비 변경 처리 중앙시간과 최고 메모리가 각각 2배 이내인지 검증한다. 대량 건은 248세트의 완료·예외 합계 248, 신규 2,103건의 고유 UID 최종 상태 합계 2,103을 우선 검증한다. 실제 처리 시간·Git 전송량·수동 조작 수가 확인되기 전까지 임의의 절감률은 보고하지 않는다.

### 비용 예시: 계정 청구액이 아니라 규모 비교용

2026-12-17 KST 기준 [R2 Standard 단가](https://developers.cloudflare.com/r2/pricing/)를 적용한다. 사례별 **추가** 객체 수를 임의의 측정 모형으로 놓고, 객체당 PUT 1회와 전체 바이트 재확인 GET 1회를 가정하면 100만 건당 각각 4.50달러와 0.36달러다. 다음은 무료분·월별 올림·다른 호출을 제외한 단가 환산이며 청구액이 아니다.

| 모형 | 신규 객체 수 가정 | PUT+GET 단가 환산 |
|---|---:|---:|
| 해설 단건 | 시험지와 영향 조각·목록 합계 8 | 약 $0.000039 |
| 248세트 | SVG 1,538 + 세트별 조각 3×248 + 공통 8 = 2,290 | 약 $0.01113 |
| 2,103문항의 등록 결과만 | 33파일별 조각 2×33 + 공통 8 = 74 | 약 $0.000360 |

위 숫자는 실제 자료 분할 수가 아니다. 한 번만 쓰는 기존 객체, 별도 호스팅 그림, 목록 조회·검증·재시도·학생 열람을 실제 카운터로 대체해야 한다. 공개 객체 약 1.206GB의 크기가 자료량에 비례하고 서로 겹치지 않는 두 판본을 한 달 내내 유지한다고 단순 가정하면 2배·5배·10배일 때 각각 약 4.82·12.06·24.11GB-월이다. 별도 이미지와 더 오래 보존할 이력은 추가한다. Standard의 월 무료 10GB·A 100만·B 1,000만 및 단위 올림을 계정 전체에 적용한다. 기존 종량제 저장 요금은 계약에 따라 $0.015/GB-월에서 2027년 3월 15일 $0.0185로 전환 예정이며 2027년 1월 1일 이후 신규·재가입에는 새 요금이 적용된다.

별도로 [Workers](https://developers.cloudflare.com/workers/platform/pricing/) 유료 계정 기본료 월 $5와 초과 요청·CPU, [D1](https://developers.cloudflare.com/d1/platform/pricing/) 행 읽기·쓰기·인덱스·저장, 선택 시 [Queues](https://developers.cloudflare.com/queues/platform/pricing/)의 쓰기·읽기·삭제·재시도, [Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions)의 실행기·보관료를 합산한다. 공개 저장소 표준 호스팅 실행기와 자체 실행기의 전력·운영시간을 같은 유료 분당 요금으로 환산하지 않는다. 기존 계약과 포함량을 모르므로 추가 기본료나 절감액은 미확인이다.
