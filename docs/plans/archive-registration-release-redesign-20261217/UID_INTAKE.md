# 문항 신원과 자동 등록: 원장은 작게, 과거 판본은 그대로

**결정안.** 시험지와 문항에 한 번 부여한 ID는 바꾸지 않는다. 시험지 경로와 문항 번호는 특정 판본에서의 **주소**이지 ID가 아니다. Git에는 검수된 원본·신원 조각·변경 근거를, 비공개 발행 저장소에는 불변 판본과 재생성 가능한 색인을 둔다. 자료의 승인 근거는 Git, 학생에게 보이는 판본의 기준은 검증된 발행 목록을 가리키는 단 하나의 현재 포인터다. 이 둘을 혼동하지 않는다.

## 현재 어디까지 됐나

기준 [main e6ad0b01](https://github.com/icefoxtail/AP------/commit/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd), 2026-12-17 00:15:07 KST 커밋. 아래는 Git에서 확인한 상태이며 운영 DB나 실제 학생 계정의 조회 결과가 아니다.

- **신규 중1.** [#5951](https://github.com/icefoxtail/AP------/pull/5951)의 변경 목록 중 `archive/exams/` 아래 JS 33개의 경로를 [자동 등록 상태 파일의 pending](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/auto/state.json#L1-L33841)과 교차했다. 학교별 유사 20파일 476건과 연습 13파일 1,627건, **2,103건 전부가 대기**다. 각 파일의 순번은 1부터 끝까지 중복·빈칸 없이 이어지며 시도 서명·거절 사유가 없다. 따라서 '2,103건 오류', '학생에게 전부 미노출', '미등록 UID를 실서비스에서 전수 확인' 중 어느 뜻도 아니다.
- **같은 시점의 저장된 대기 목록.** 231파일의 경로+순번 키 6,767건이다. 위 2,103건을 **포함**한다. 이전 관측의 285개 JS는 변경된 파일 범위이지 현재 대기 수가 아니다. [한 차례 최대 300건](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/auto/config.json#L5-L11)에서 모두 단 한 번씩 시도하고 대기열이 바뀌지 않는다면 중1만 전용 처리해도 최소 8회(7×300+3), 저장된 6,767건만 처리하면 최소 23회(22×300+167)다. 이는 **가정하의 처리 회차**이지 일정·성공 보장 또는 실측 처리량이 아니다. [writer-state](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/auto/writer-state.json#L11-L19)의 semantic.needsContinuation은 true다. 별도 상위 근거 재시도 목록의 REGISTRY_DRIFT 19요청(고유 UID 66개)은 범위가 다르므로 합산하지 않는다. [최근 검증 1건](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/auto/last-verification.json)은 고1로, 중1 완료 증거가 아니다.
- **다음 실행의 실제 후보.** [등록기 기준점](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/auto/state.json#L1-L4)은 `6071abb3`이다. 기준 main에 같은 등록기의 `selectTargets`를 소화 모드로 읽기 전용 실행하면 기존 6,767주소 외에 변경분·시범 입력에서 8,278주소가 추가되어 중복 제거 후 15,045주소가 선택된다. 아직 UID와 결속을 확인할 후보 수다. 예를 들어 [#5959](https://github.com/icefoxtail/AP------/pull/5959)의 여수여고 수학Ⅰ 기말 21문항은 저장된 대기 목록 이후에 들어왔다.
- **분류 이력.** [#4680](https://github.com/icefoxtail/AP------/pull/4680)의 `inventoryFirst`는 대조한 항목을 `inventoryNotes`로 분리한다. 기준판의 58,228건에는 과거 분류 사유가 있는 24,054건과 대조 기록이 함께 있다. 자동 대기·실패·승인 건수에 일괄 합산하지 않는다. 보완할 때는 UID·기존 판단·수정된 입력에 해당하는 항목만 재선택한다.
- **기존 중1 보강은 다른 대기열.** [#5206](https://github.com/icefoxtail/AP------/pull/5206)은 기존 775문항에 대한 검토 요청 81개다. 별도 사본의 대조와 main 반영은 확인되지만 이 사실만으로 775개의 운영 검색이 보장되지는 않는다. 위 신규 2,103건과 더해 같은 300건 상한으로 나누지 않는다.
- **중2의 오류 사례.** [64df4e11](https://github.com/icefoxtail/AP------/commit/64df4e1151dee6120bcffc07aa694047df7978f1)에서 [거절 폴더](https://github.com/icefoxtail/AP------/tree/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.archive-meta-register/rejected)로 분리한 2025년 1학기 중간 중2 유사2 요청 네 건의 원본·거절 기록을 대조했다. 94개 고유 UID 중 `items[].after.templateKey`가 빈 문자열인 것은 매산중 17/24, 삼산중 21/24, 연향중 20/23, 왕운중 23/23으로 81개였다. 요청 네 건의 거절 사유는 모두 `inactive/missing TPL`이다. **과거 거절 기록**이지 현재 미해결 수가 아니며 #5206의 ‘81요청’과 무관하다. 나머지 13개도 다른 조건을 통과했다고 간주하지 않는다.
- **UID 원장 한도.** [#5953](https://github.com/icefoxtail/AP------/pull/5953)은 당시 71,742,957바이트가 64MiB(67,108,864바이트)를 넘은 문제에 국한된다. [Git 검사](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/check-git-growth.mjs#L9-L17), [등록 후보 읽기](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/ci/archive-reviewed-source-candidate.mjs#L273-L274), [마이그레이션 읽기](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/intelligence/migrate-question-identity-map-v1.mjs#L43-L52)의 해당 원장만 96MiB로 올렸다. 다른 일반 파일의 64MiB와 변경 합산 512MiB는 그대로다. Pages 공개 용량과는 별개다.
- **제공된 메모리 실험.** 69,605 UID 원장 66,457,983바이트를 경로 해시 조각 3,454개와 헤더로 나누면 28,713,820바이트(약 56.8% 감소), 최대 59,926바이트였고 조회표 재조립 SHA-256이 일치했다고 보고됐다. 위 71,742,957바이트와 다른 입력이다. 압축된 Git 전송량, 배포 속도, 실제 메모리 상한은 이 수치로 추정하지 않는다. 같은 크기 분포가 유지돼도 5배에서 약 144MB, 10배에서 약 287MB가 되므로 **분할 후 다시 한 파일로 커밋하는 방법은 버린다.**

## 어떤 자료를 보존하고 무엇을 다시 만드는가

| 대상 | 정본·처리 원칙 | 수정 1건의 영향 |
|---|---|---|
| 시험지와 문항 | 검수된 Git 원본, 시험지 고정 ID와 명시 UID, 판본별 순번·표시번호·근거. 기존 UID는 그대로 이관하고 신규 할당값은 발급 즉시 확정한다. | 해당 시험지 조각만. 경로 해시는 과도기 위치 키로만 허용한다. |
| 변경 이력 | 옛 주소↔새 주소, 승인된 이동·분할·폐기와 근거를 추가 전용으로 보관한다. 출처가 다르지만 내용이 같은 문항도 별개다. | 이동·폐기된 주소, 해당 UID와 파생 관계만 갱신. |
| 조회표 | [현재 생성기](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/intelligence/sync-question-identity-map-v1.mjs#L170-L195)의 `byQuestionUid`, `byLegacyQKey`, `bySourceFileAndOrdinal`, `bySourceFileAndQuestionNo`는 다시 만들 수 있는 파생물이다. | 시험지별 순번·번호표와 UID/구키 해시 구간에서 변경 전후 키만 교체한다. 충돌 후보 배열의 순서와 다중값도 보존한다. |
| 공개 산출물 | 문항·해설·정답·그림·4칸·카탈로그 조각을 판본별 내용 해시로 묶고 발행 목록에 입력 버전, 생성기, 검증 영수증 및 접근 범위를 기록한다. | 변경된 조각과 참조 색인, 해당 경로의 상위 해시만 갱신한다. 공개 금지 자료는 공개 버킷이나 공개 색인에 넣지 않는다. |
| 저장 시험지·학습 이력 | 새 저장은 `(시험지ID, UID, 자료판본, 순서, 원본·해설·정답·그림 해시)`에 고정한다. 기존 참조 형식은 해석기를 두고 보존한다. | 저장 시점 원본을 연다. 채점 기준·그림·해설을 최신 것으로 몰래 교체하지 않는다. |
| 작업 데이터 | DB는 작업 임대·진행 상태와 현재 발행판 포인터를 담당한다. 캐시는 입력·생성기·규칙 해시가 모두 같을 때 쓰며 삭제해도 재구축 가능해야 한다. | 중간 처리 재시작과 포인터 전환만. 정본의 승인 근거를 대신하지 않는다. |

**경계 판정.** [현재 조회 계약](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/intelligence/question-identity-contract.mjs#L69-L101)과 [명시 UID 등록·충돌 방지](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/intelligence/sync-question-identity-map-v1.mjs#L305-L385)를 유지한다.

1. UID가 주어지면 그 UID로만 읽는다. 미확인 UID를 번호로 대체하지 않는다. UID가 없는 옛 기록은 **저장된 판본 안에서** 출처와 순번을 쓴다. 유효한 순번이 주어졌지만 조회에 실패하면 그 자리에서 미확인으로 끝낸다. 순번 자체가 없을 때만 유일한 옛 번호를 쓴다. 판본이 없고 후보가 여럿이면 원자료를 보존하고 복구 대상으로 분리한다. 현행 해석기와 상태·후보 집합이 달라지면 전환을 멈춘다.
2. 경로를 바꿀 때는 명시 UID 또는 검증된 일대일 이동표로 연결한다. 순번/표시번호 변경은 주소만 변경한다. 신규 문항으로 대체하면 새 UID를 부여한다. 삭제는 현재판에서만 제외하고 폐기 표시와 역사 조회를 남긴다. 폐기 UID 재사용, 다대일 이동, 동일 판본 내 중복 UID, 근거 없는 순번 재사용은 차단한다.
3. 발문·보기의 메타 결속 지문과 전체 학생용 판본 해시를 분리한다. 해설이나 그림만 바뀌어도 학생용 판본·관련 4칸은 재검증하되 무관한 승인 내용은 재작성하지 않는다. [현행 결속 기준](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/meta-foundation/auto-register-merged-source.mjs#L394-L425)을 따른다.
4. 옛 URL은 승인된 별칭을 거쳐 같은 판본의 원본 시험·정답·해설 각각으로 연결한다. 현재판 직접 열기와 구판 저장본 열기를 따로 시험한다. 참조가 남은 옛 객체는 자동 삭제하지 않는다. 과거 커밋 복원은 당시 생성기·입력·그림·규칙의 고정 목록에서 격리 재조립하고, 누락 시 다른 판본으로 대체하지 않는다.

## 정상 건은 반복 클릭 없이, 예외는 이유와 해결 방법까지

**Pages 운영 경로.** [등록 워크플로](../../../.github/workflows/archive-main-auto-meta.yml)는 병합 실행이 남긴 미시도 목록을 단일 등록기의 소화 실행에 넘긴다. [후속 실행 판정](../../../tools/ci/archive-registration-continuation.mjs)은 검증하고 저장한 뒤의 대기열을 읽는다. 처리 전후에 미시도 항목이 줄었거나 새 변경분이 처리 상한을 넘겼을 때 다음 실행 하나만 요청한다. 동시에 등록 결과만 바뀌면 최신 main에서 검증을 다시 수행한다. 시험지나 코드가 바뀌거나 현재 공개판과 시험지가 다르면 이전 요청으로 등록하지 않는다. 다음 실행을 실제로 예약한 자동 소화의 중간 판본은 마지막 판본과 함께 Pages에 전달한다. 입력이 같은 거절 건은 연속 실행의 근거가 되지 않는다. 전용 발행 장부의 묶음 배분과 독립적으로 동작한다.

현행 [자동 등록 워크플로](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.github/workflows/archive-main-auto-meta.yml#L1-L30)는 main push에 따른 Pages 성공 뒤 변경분을 처리하며, 수동·일일 실행(UTC 18:43, 한국 03:43)은 밀린 항목까지 읽는다. [변경분과 누적분 선택](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/meta-foundation/auto-register-merged-source.mjs#L628-L676), [재실행·영수증 검증](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/ci/archive-main-auto-meta-pass.sh#L232-L256), [요청 유실 방지](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/ci/archive-registration-writer.mjs#L373-L383)는 유지한다. [현재 재실행과 재발행 조건](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.github/workflows/archive-main-auto-meta.yml#L84-L135)은 모든 잔량을 연속 소진한다는 보장이 아니다.

**제안하는 처리 순서**

1. **접수 한 번.** 원본·검수 근거·현재 승인 지문·의존성을 고정하고 main, 열린 요청, 처리 이력에서 같은 판본을 제거한다. 같은 UID의 다른 변경은 선후관계를 확인하거나 충돌로 분리한다. 총점 불일치, 필수 해설 누락, 필수 승인·그림·UID 무결성 실패는 그 시험지의 공개를 차단한다. 새로 작성해 검수한 해설은 작성 출처를 보존한다. 원천 해설이 없었다는 사실만으로 재차 차단하지 않는다. 의미가 확인되지 않은 ACTIVE는 해당 분류 승인을 막고, 본문과 필수 출고 요건의 충족 여부를 별도로 확인한다.
2. **등록 전 판정.** 빈 PT/TPL, 비활성 정의, TPL의 부모 PT, 개정·과목·단원·소단원 단일 일치, 정의 소유 팩과 실제 실행 팩, 현재 등록 근거·지문을 [정식 판정기](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/meta-foundation/auto-register-merged-source.mjs#L317-L338)와 동일하게 확인한다. 공용 기준표 자체가 불일치하면 영향 범위 전체를 차단하고, 개별 요청 오류는 그 요청과 의존 요청만 격리한다. 원래 시험지 단위로 승인된 요청을 임의로 잘라 승인하지 않는다. 현행 정책상 보완 가능한 부가 메타만 ‘문제 공개 가능 / 메타 미완’으로 표시한다.
3. **공정한 자동 재개.** 변경분·기존 대기·보완 완료를 독립 대기열로 둔다. 초기 실험값은 300건 예산을 150/100/50으로 배분하고 빈 몫은 다른 준비 건에 돌린다. 각 대기열 안에서는 오래된 시험지 순으로 순환하고 대기 시간이 임계치를 넘으면 우선권을 높인다. 검증 단위가 잔여 예산보다 크면 다음 회차에 우선 배정한다. 300건을 초과하는 원자 요청은 조각별 검증 결과를 임시로 모으고 전체 승인 경계에서 한 번만 확정한다. 쪼개 검증할 수 없으면 별도 대용량 처리 규칙이 확정될 때까지 사유를 표시한다.
4. **중복 실행 방지.** 작업 키는 `(최초 요청 ID, UID, 입력 판본, 규칙·등록기 버전, 단계)`로 고정하고 동일 의미의 중복 요청은 정규화된 내용 키로 기존 작업에 연결한다. 임대 만료 시 마지막 검증 지점부터 재개하되 이전 임대 토큰의 늦은 결과는 거절한다. Git 등록 결과·영수증·대기열·처리점은 한 Git 커밋에 저장한다. 별도 발행 장부에서 포인터·이력·학생 확인 이벤트를 한 거래로 확정한다. 두 저장소 사이는 원격 조회와 작업 키로 중복을 제거한다. 정상 잔량이 있으면 즉시 다음 회차를 예약한다. 일일 대조는 누락 복구용이다. 일시 오류만 제한된 지수 지연으로 다시 시도하고 영구 오류는 수정된 입력·근거가 도착해야 재개한다.
5. **학생 공개와 메타 확정 분리.** 공개 전에는 후보 등록행과 색인까지 검증한다. 권한·배포 기준을 통과한 정확한 발행판을 읽어 확인한 뒤 그 판본에만 등록을 확정한다. 이후 메타가 검색 결과를 바꾸면 해당 색인 조각만 새 판본으로 발행·재검증한다. 늦게 끝난 구판은 기존 이력에만 기록하고 현재 포인터를 바꾸지 않는다. 구판에서 재사용할 때도 새 판본에 대한 결속 검증은 필요하다.

**공개 범위로 제한하는 방법.** A·B·C 모두 신판이 main에 있어도 B가 구판 유지라면 A와 C의 공개된 UID만 전달한다. `registrationTargets`는 유지·제외 목록을 빼고 원천 경로와 해시·순번·UID·그림 및 검토 근거를 묶는다. 단일 등록기의 선택 목록과 교집합을 취하고 실제 파일이나 UID가 바뀌면 새 판본에서 다시 계산한다. 처리점 이후 변경 중 이번에 처리하지 않는 것은 영속 대기에 보존한다. 같은 규칙을 자동·정시·수동 재개에 적용한다. 기존 CLI는 그대로 두고 격리한 호출만 이 입력을 전달한다.

**자동 재개.** 전환 호스트가 승인 단위별로 묶은 `groupTargets`를 제공하면 [배치 처리기](../../../tools/ci/archive-release/registration.mjs)가 전체 공개 대상과 대조한 뒤 대기 몫을 순환 배분한다. 정적 시험지에서는 전후 순번·UID와 문항 전체 값을 대조해 변경 후보를 좁힌다. 그 밖의 시험지는 기존 판정기의 확인을 거친다. 임대 만료 전과 Git 저장 직전에 현재 작업권을 확인한다. 각 묶음의 원격 저장이 확인돼야 다음 묶음으로 넘어가고, 중단 후에는 이미 저장한 묶음을 재사용한다. 상한을 넘는 단일 승인 묶음은 별도로 표시하고 나머지는 계속 처리한다. 기존 운영 등록기에 이 실행 경로를 자동 연결하지 않는다.

**중1 RPM의 완료 증거.** [#5856](https://github.com/icefoxtail/AP------/pull/5856)에서 신규 2,103개의 격리 실행과 모의 등록 증거로 경량 카탈로그 연결을 검사했다. [등록기 검증](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/meta-foundation/auto-register-merged-source.mjs#L1062-L1086)은 RPM 보존과 소비자 PT/TPL 등을 검사하지만, 실제 공개된 네 단계의 표시까지 보증하지는 않는다. 아래 연결을 **동일 UID·판본마다** 확인한다.

> 원본의 RPM ID·개정·단원 → 실제 영수증의 학생용 해시·ID·L1~L4 → 등록행과 실행 팩의 동일 값 → [카탈로그 적용 지점](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/build-archive2-catalog.mjs#L816-L819)의 `metadataAssignmentEvidence.rpmMetadata` → 실제 공개판의 해당 UID와 네 단계. [표시 조건](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/tools/pending-rpm-hints.mjs#L73-L107)이 맞지 않으면 실패 항목을 분리한다. 표시 성공과 독립 검수 등급·선택 가능 여부는 별개다.

대시보드는 접수한 시험지·UID 분모, **UID 미확정 주소 수**, 성공·준비·실행·재시도·영구 보완·대체된 판본을 구분한다. 현재 공개판과 목표판, 마지막 성공 지점, 차단 사유와 수정 위치, 다음 자동 동작, 예약 몫 기준 예상 회차를 표시한다. 진행률에는 승인 전 후보와 대체된 구판을 중복 산입하지 않는다.

## 전환 실험과 중단선

| 제안 PR | 대상과 검증 | 중단·복구 |
|---|---|---|
| U1. 읽기 전용 대조 | `archive/tools/intelligence/{sync-question-identity-map-v1,question-identity-contract,migrate-question-identity-map-v1}.mjs`, `tests/archive-question-identity-*.test.mjs`. 같은 커밋·생성기·정렬 조건으로 기존 원장→시험지 조각→4개 조회표와 헤더 재조립. 기준 바이트·SHA-256과 모든 정상/모호/거절 판정 비교. | 차이 1건, 무관한 시험지 조각 변경 1건, 구판 읽기 실패 1건이면 중단. 이 단계에서 운영 읽기·쓰기 경로를 바꾸지 않는다. |
| U2. 증분 이중 생성 | U1 뒤에 시험지 1개, 경로 이동·번호 재배치·삭제·중복·그림 단독·변조·과거 커밋을 재생한다. `archive/data/item-4slot/`, `archive/data/question-metadata/v1/`, 원본·해설·정답 직접 열기, 저장본과 학습 이력 복원을 대조한다. | 잘못된 UID 연결, 무관한 4칸·카탈로그·영수증 변화, 공개 권한 확대가 한 건이라도 있으면 구 경로 유지. 참조가 있는 구판 삭제 금지. |
| Q1. 접수·예외 분리 | U1과 병행 가능. `tools/ci/register-reviewed-meta-requests.mjs`, `archive/tools/meta-foundation/auto-register-merged-source.mjs`, `tools/ci/archive-registration-writer.mjs`에서 오류 4요청·정상 대조 요청·충돌 쌍을 그림자 실행한다. | 무관한 요청 차단, 허위 승인, 중복 확정 또는 유실이 1건이라도 생기면 새 접수기를 끈다. 기존 등록기·거절 기록은 보존한다. |
| Q2. 공정 처리·공개 검증 | Q1 및 판본 검증 뒤 `.github/workflows/archive-main-auto-meta.yml`, `tools/ci/archive-meta-backlog-overview.mjs`, `archive/tools/{pending-rpm-hints,build-archive2-catalog}.mjs`. 2,103개 대기표에 일부 실패·중복 이벤트·처리 중 중단·신구판 역순 완료를 주입해 자동 소진 및 네 단계 대조를 검증한다. | 정상 잔량이 있는데 후속 예약 없음, 이중 확정, 구판 역전, 누락 판본의 공개 성공 판정이면 중단. 새 임대 발급만 멈추고 실행 중 검사를 보존한다. 직전 검증된 포인터로 **새 세대 번호**를 발행한 뒤 기존 처리점과 영수증에서 미확정분만 대조한다. |

측정은 동일 입력의 1·2·5·10배 격리 자료를 사용하고 신규 UID와 충돌 사례를 별도로 만든다. 동일 실행기에서 캐시 유무를 나눠 단계별 시간·최대 RSS·실제 Git pack 증분·변경 파일/바이트·저장소 요청 수·성공 UID/분·최장 대기·재시도·수동 조작을 기록한다. 1건 수정의 정상 경로에서 전체 원장 재생성과 무관한 시험지 변경은 0건이 목표다. 전수 재조립은 전환·감사 대조용이지 매 발행의 필수 단계가 아니다.
