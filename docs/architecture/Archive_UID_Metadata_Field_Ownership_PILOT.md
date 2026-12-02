# Archive UID 메타 필드 소유권 파일럿

[동기화 개편 계획](Archive_UID_Current_Main_Synchronizer_Reform_PLAN_20261202.md)의 P2 전환 규칙이다. 기존 JS와 메타 샤드가 모두 쓰인 이유를 확인하고, 한 UID의 값으로 투영했을 때 어떤 값이 유지되거나 보충되는지 읽기 전용으로 비교한다.

## 현재 작성 경로와 전환 후 수정 위치

| 값 | 현재 코드의 작성·조회 경로 | 전환 후 수정 위치 |
| --- | --- | --- |
| 발문·보기·정답·해설·그림 참조, 원본의 `originalCategory`, JS 표시·호환용 `category`·`tags`·`level` | 제작·수정은 시험지 JS를 바꾼다. 카탈로그는 JS의 옛 단원·난이도 표시값을 별도 슬롯에 읽는다. | 원본·수정 작업자가 JS에서 편집한다. 새 문항의 난이도 판정은 정수 `difficultyBucket`에 쓴다. 과거 샤드의 호환용 사본은 보존한다. |
| `curriculum`, `standardUnitKey`·`subUnitKey`, PT·TPL, 보조 개념·조건·통합, 난이도 네 칸, `rpmPrimaryRecordId` 및 판정 근거·선택 범위·소단원 보조값 | 신규 제작 JS에 판정이 들어가며, 자동 등록은 이를 샤드에 옮긴다. 유형 판정·난이도 채움·검수 정정은 JS를 그대로 두고 샤드 행을 갱신할 수 있다. 카탈로그의 등록 의미 메타는 샤드 행에서 읽는다. | 메타 작업자가 해당 UID의 `archive/data/question-metadata/v1/<시험지 경로 SHA-256>.json` 행을 편집한다. 신규 UID의 최초 판정도 같은 곳에 쓴다. 전환 전 JS에만 있는 선언은 한 번 읽어서 옮길 후보로 기록한다. |
| `standardCourse`·`standardUnit`·`standardUnitOrder`·`subUnit`, `rpmL1`–`rpmL4` | 단원 표의 해당 키에 적힌 라벨·순서를 쓴다. RPM 라벨은 등록기가 번호로 찾은 크로스워크 행에서 빈 칸을 채우며 기존 값 차이는 기록한다. | 단원·소단원 키와 RPM 번호를 편집한다. 표시값은 해당 정본의 정확한 일치 행에서 가져온다. 미리보기는 기존 JS 단원 라벨의 복사를 후보로 보고한다. |
| 레거시 `curriculumKey`·`courseKey`·`L1`–`L4`·`rpmPrimaryId`·`rpmPrimaryPath`, 역사적 승인·검토 필드 | 이전 생산 방식에 따라 같은 키 이름에 다른 의미의 라벨이 들어 있다. 샤드의 나머지 필드는 별도 등록·감사 경로가 작성한다. | 기존 등록값을 보존한다. 새 사본과 역사적 상태를 자동 생성하지 않는다. RPM 경로에서 번호나 TPL을 역산하지 않는다. |
| 4칸, 생성문항 QID9, 특수 지정표와 레지스트리 키 정의 | 각 compact, 생성물, 지정표, 정본 레지스트리가 별도로 소유한다. | 각 기존 소유 위치에서 편집한다. |

현행 근거는 [작성 필드 안내](../agents/metadata.md), [JS 자동 등록](../../archive/tools/meta-foundation/auto-register-merged-source.mjs), [유형 판정 등록](../../archive/tools/meta-foundation/register-type-judgment.mjs), [난이도 등록](../../archive/tools/meta-foundation/register-difficulty5.mjs), [검수 메타 등록](../../archive/tools/meta-foundation/reviewed-exam-registration-v2.mjs), [RPM 번호의 라벨 채움](../../archive/tools/meta-foundation/reviewed-rpm-provenance.mjs), [샤드 입출력](../../archive/tools/meta-foundation/question-metadata-format.mjs), [카탈로그 의미 메타 읽기](../../archive/tools/build-archive2-catalog.mjs)에 있다.

## 상태별 투영

| 입력 상태 | 전환 미리보기 결과 |
| --- | --- |
| 미선언, `null`, 빈 문자열, 난이도 네 칸의 기존 `UNKNOWN` | 상태를 따로 기록한다. 샤드가 비어 있으면 의미가 연결되는 JS 값이 보충 후보가 된다. JS가 비어 있고 샤드 값이 있으면 샤드가 유지된다. 양쪽이 비어 있으면 기존 행의 모양을 유지한다. |
| `[]`, `NONE`, `false` | 각각 실제 값으로 읽는다. 예를 들어 기존 `conditionKeys: []`와 다른 JS 배열은 충돌로 기록하고 기존 배열을 유지한다. |
| 두 구체 값이 다름 | 샤드 등록값을 투영하고 UID·필드·양쪽 값을 예외 목록에 낸다. 이 목록은 기존 데이터 전환 때 해당 필드의 차이를 확인하는 데 쓴다. |
| JS의 값만 구체적이나 기존 샤드의 관련 키와 충돌 | 상위 키에서 보충을 막은 사유는 중간 키가 비어 있어도 그 판단에 종속되는 값에 이어진다. 예를 들어 교육과정이 다르면 그 교육과정의 PT, TPL, 풀이 근거, 조건, RPM 번호 보충을 함께 제외한다. 이미 채운 등록값과 독립적인 난이도·선택 설정은 그대로 처리한다. 활성 레지스트리에서 확인한 단원 직결의 `subUnitKey: null`과 등록된 `NO_SEPARATE_L4`도 유지한다. |
| 명시적 삭제 | 샤드 행의 `clearedMetadataFields`에 필드명을 넣고 저장 필드는 `null` 또는 미선언으로 둔다. 투영에서 `null`을 낸다. 그 필드 또는 그 판단에 종속된 자식 값에 오래된 JS 사본을 보충하지 않는다. 필드를 다시 채울 때는 같은 편집에서 삭제 표시를 빼고 값을 쓴다. 표시와 구체 값이 함께 있으면 값을 보존하며 모순을 보고한다. |

전환을 마친 UID는 `projectUidMetadata(..., { migration: false })`에서 샤드의 현재 값과 삭제 표시를 곧바로 반영한다. 예전 JS 사본과 반복 비교하거나 기존 승인 상태·영수증·발문 지문으로 통과 여부를 판단하는 단계가 없다. 운영 writer가 연결되기 전에 어느 UID가 전환을 마쳤는지와 신규 작성 도구의 샤드 쓰기 경로를 함께 확정해야 한다.

## 실행

기본 CLI는 지정한 시험지를 HEAD에서 읽는다. UID가 이미 명시된 JS는 P1 UID 투영을 사용한다. P1에 명시 UID 파일로 등록되기 전에는 기존 identity map의 UID·번호·순번과 일치하는 경우만 관측한다. 오래된 시험지는 비교할 Git SHA를 `--legacy-snapshot`으로 명시하고, 같은 커밋의 JS·identity map·샤드를 사용한다. 순번으로 확인한 행에는 `identityBasis: "legacySnapshotOrdinal"`을 표시한다. 이 결과는 지정 스냅숏을 비교한 근거로만 쓴다. 정본 레지스트리는 선택 SHA와 동일한 체크아웃에서 조회한다.

파일 이동 후 기존 샤드를 읽으려면 새 파일이 P1에 등록되어 있어야 한다. 같은 커밋에서 이전 파일이 삭제되었거나, 명시 UID 파일로 남아 있고 이전 위치에서 해당 UID가 실제로 사라졌는지도 확인한다. 이전 파일이 CLI 입력에서 빠졌더라도 검사하며, UID가 양쪽에 있거나 이동을 확인할 수 없으면 해당 파일은 `errors`에 남긴다.

```powershell
node archive/tools/meta-foundation/uid-metadata-projection.mjs `
  --legacy-snapshot e2f430dd04e072615cd67952c33b04f31bca12bc `
  --source 'original/middle/m3/2final/22_매산중_2학기_기말_중3_기출.js'
node --test tests/archive-uid-metadata-projection.test.mjs
```

시험지마다 `--source`를 추가하고, 필요하면 stdout을 저장소 밖으로 보낸다. 원본·샤드·정본은 읽기만 한다. 한 시험지를 읽거나 UID를 확인하지 못하면 보고서 `errors`에 남기고 다른 지정 시험지는 계속 투영한다.

## 기준 커밋에서 확인한 현상

`e2f430dd04e072615cd67952c33b04f31bca12bc`에서 원본 7개와 유사 1개, 총 194문항을 읽었다. 기존 샤드 194행과 모두 UID로 연결되었다. 샤드 원시 데이터와 결과를 다시 대조한 결과 기존 구체 값의 변경이나 소실은 0건이었다.

| 확인 경로 | 문항 | 빈 칸 보충 후보 | 서로 다른 두 구체 값 | 관련 메타와 달라 보충 제외 | 읽기 오류 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 명시적 UID가 있는 2019 강남여고 고1 기말 | 25 | 201 | 17 | 24 | 0 |
| 기준 스냅숏의 레거시 순번 연결 | 169 | 534 | 225 | 239 | 0 |

- 2022 매산중 중3 2학기 기말 6번은 JS의 `PT_H22A_05_TRIANGLE_AREA`와 샤드의 `PT_TRIG_RATIO_APPLICATION`이 다르다. 샤드의 PT와 TPL을 유지했고 JS 값도 충돌에 남겼다.
- 2026 팔마중 중2 2학기 중간 6번은 JS의 `PT_QUADRILATERAL_PROPERTIES`와 샤드의 `PT_MOVE_FOLDING_REFLECTION`이 다르다. 등록 PT와 TPL 조합을 유지했다.
- 2019 동산여중 중3 2학기 기말 1번의 단원은 JS `M3-05`, 샤드 `RAW-삼각비`다. 이미 등록된 값을 보존하고 단원 불일치를 보고했다.
- 2023 강남여고 고2 1학기 중간 수학I 1번은 JS PT·TPL이 `null`이다. 샤드의 `PT_EXPONENT_CALCULATION`·`TPL_EXPONENT_RATIONAL_POWER_OPERATION`은 유지했다.
- 2026 동산중 중1 2학기 기말은 기준 SHA에 이미 샤드 24행이 있다. 샤드 없이 존재하는 UID의 초기 보충 동작은 집중 테스트의 별도 fixture에서 확인했다.
