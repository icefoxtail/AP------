## 자료 한 건을 앱 전체 배포 없이 공개하는 구조

**추천: Git에서 검수된 원천을 확정하고, 그중 준비된 자료만 독립 발행한다.** 시험지 한 건을 고칠 때 사이트나 전 학년 원장을 다시 만들 이유는 없다. 단, 공통 분류표·검사기·해석 규칙이 바뀌면 그 규칙을 쓰는 범위까지 다시 확인한다. 영향 범위를 증명할 수 없으면 기존 전체 검증으로 돌아간다. 정상 건은 검수된 묶음을 처음 넘긴 뒤 추가 클릭 **0회가 목표**다. 기존 보호 규칙과 사람의 필수 승인까지 자동 통과시키자는 뜻은 아니다.

### 이미 바뀐 부분과 실제로 없앨 단계

[기준 main의 발행 계약](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/docs/architecture/Archive_Main_Merge_Auto_Metadata_CURRENT.md#L9-L17)은 이미 공개 자료를 R2에 둔다. [경로 해시로 나눈 조회표 256개와 불변 객체](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/lib/archive-public-data.mjs#L21-L62), [과목·학년별 검색 조각](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/lib/build-archive2-catalog-shards.mjs#L1-L18), [Worker 번들 경로별 배포](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/.github/workflows/apms-worker-deploy.yml#L7-L24)는 유지한다. 문제는 바뀐 양과 무관하게 **자료 목록을 다시 구성하고 Pages 안의 작은 판본 파일을 바꿔야 한다는 점**이다. [현재는 이 파일의 해시까지 Pages 배포 증명에 포함](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/ci/archive-pages-release-identity.mjs#L163-L188)된다. 단순히 Pages를 건너뛰면 학생이 여전히 구판을 본다.

| 비교 | Git 분할·증분만 | 원천·검수까지 새 DB로 이전 | **권장: 원천은 Git, 발행은 독립** |
|---|---|---|---|
| 한 건 수정 | 일부 계산·Git 충돌 감소. 자료 갱신은 여전히 Pages에 종속 | 자료별 발행 가능 | 자료·그림·영향 색인만 새로 발행. 호환되는 앱은 그대로 |
| 장점 | 전환비가 낮고 되돌리기 쉬움 | 관리 도구를 처음부터 통합 가능 | 검수·Git 복원·오프라인 검사 유지, 앱 배포와 자료 대기열 분리 |
| 비용·위험 | 공통 파일·빌드 대기 재발 | 검수 권한, 기록, 복원·백업, 신규 편집 도구를 동시에 이관해야 함 | 읽기 API와 공개 판본 기록, 보존 정책·복구 훈련을 운영해야 함 |
| 결정 | **지금의 이행 수단** | 중복 정본과 이관 위험으로 보류 | **도착점**. 운영자가 판본을 매번 입력하지 않음 |

### 현행과 목표 흐름

```mermaid
flowchart LR
  subgraph A["현행: 공개판이 사이트에 포함"]
    direction TB
    A1["검수 원천 → main"] --> A2["게시 변경 감지 시 자료 조립과 Pages 패키지 생성"]
    A2 --> A3["R2 자료 검증 · 필요한 Worker 배포 대기"]
    A3 --> A4["Pages 안 판본 파일 교체"]
    A4 --> A5["게시 성공 → 메타 등록"]
    A5 -->|"학생 입력 변경"| A2
  end
  subgraph B["목표: 앱과 자료의 독립 발행"]
    direction TB
    B1["검수 원천 → main"] --> B2["마지막 확정판과 비교 · 영향 범위 계산"]
    B2 -->|"자료"| B3["바뀐 문항·그림·색인 준비"]
    B2 -->|"코드·계약"| B4["필요한 앱만 배포 · 호환성 증명"]
    B3 --> B5["현행 필수 검사 · R2 실제 응답 · 앱 호환 확인"]
    B4 --> B5
    B3 -->|"결함 있는 대상"| B9["이전 정상판 유지 · 원인과 담당 표시"]
    B5 --> B6["한 번에 공개판 전환"]
    B6 --> B7["학생 경로 대조 후 단일 등록기 실행"]
    B7 -->|"보이는 메타만 변경"| B8["색인만 추가 발행 · 원 등록 재호출 금지"]
    B8 --> B10["최종 검색·수업 준비 확인"]
    B7 -->|"표시 변화 없음"| B10
  end
```

**권한의 경계.** Git은 검수 승인된 시험지 JS·필수 자산·UID 이력·승인 메타·4칸·계약·재생성 도구의 원천이다. 현재 의무인 오프라인 검증 자료와 영수증을 임의로 제거하지 않는다. R2는 공개가 허용된 불변 산출물과 조회표를 저장한다. 새 발행 전용 장부는 *어느 산출물 묶음이 지금 공개판인가*만 결정한다. 학생·교사 정보, 배정별 숨김 자료, 비밀키, 비공개 검수 기록은 공개 목록과 캐시에서 분리한다. 임시 빌드 캐시는 폐기해도 복구 가능해야 하고 승인 근거가 아니다.

### 공개판이 섞이거나 뒤집히지 않게 하는 방식

1. **접수와 추적.** 실행 알림은 작업을 깨우는 신호일 뿐이다. [GitHub의 대기 실행은 대체될 수 있다](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency). 실제 목록은 마지막 처리 커밋부터 고정한 대상 main까지의 누적 변경, 미해결 대상, 개별 인수 기록을 대조해 만든다. 전체 변경이 승인된 공개판에 포함되거나, 명시적으로 대체됐거나, 예외 목록에 남기 전에는 처리 지점을 전진시키지 않는다. 동일 입력은 중복 발행하지 않는다. 이미 실행 중인 배포는 취소하지 않는다.
2. **자료 계산.** 시험지·문항·그림에서 이를 참조하는 단원·검색·유사·접근성·4칸 색인으로 이어지는 역방향 목록을 둔다. 이동·삭제에는 전후 참조를 모두 포함한다. 학생 화면에서 읽는 과목 묶음과 빌드 시 재계산 단위를 분리한다. 시험지별로 변경 결과를 만들고 영향받은 상위 조각만 다시 조립한다. 전역 판본·시간을 모든 하위 파일에 박지 않는다. 증명을 재사용할 때는 내용·직접 의존성·검사기·환경·스키마·출력 해시가 전부 일치하고 해당 검사의 현행 재사용 범위도 충족해야 한다. 기존 CI 실행에 한정된 증명을 다른 실행의 PASS로 바꾸지 않는다.
3. **공개 준비.** 대상별로 `접수 → 원천 확인 → 생성 완료 → 검증 완료 → 전환 대기 → 전환 → 학생 경로 확인 → 등록 → 최종 대조`를 기록한다. 필수 자료가 누락되거나 조작됐다면 참조가 연결된 묶음만 격리한다. 수정 중인 시험지는 직전 정상판, 신규 자료는 미공개로 남긴다. 기존판 자체가 부적격·철회 대상이면 차단한다. 무관한 정상 건은 먼저 전환한다. 후보는 포함·제외·이전판 유지 내역을 명시해야 하며 일부만 게시하고 전체 main이 학생에게 공개됐다고 표시하지 않는다.
4. **앱과 자료 분리.** 전환용 앱을 최초 한 번 배포해 Pages와 Worker가 동일한 고정 주소에서 검증된 판본 정보를 읽도록 한다. 승인된 발행자만 새 판본을 만들고, 읽기 주소는 임의 입력 URL을 받지 않는다. 현재 [브라우저 리더](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/archive-data-delivery.js#L107-L165), [Worker 리더와 별도 바인딩 경로](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/apmath/worker-backup/worker/helpers/archive-data-fetch.js#L3-L20), [학생 서비스워커](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/apmath/student/sw.js#L54-L76)를 함께 검증한다. 화면 하나를 여는 작업은 하나의 판본으로 끝낸다. 정보가 없으면 다른 출처나 신구 자료를 임의로 섞지 않는다. 호환되지 않는 옛 화면에는 마지막 호환판과 갱신 안내를 제공한다. 저장·출제 시 서버가 현재 권한과 색인 판본을 다시 확인한다.
5. **한 번의 전환.** 자료판은 `세대 번호·부모 공개판·원천 SHA·실제 포함 목록 해시·공개 객체 목록·이미지 목록·색인 판본·필요 앱 규격·검증 영수증`을 묶는다. 공개 가능한 정보만 서명해 노출한다. 별도 발행 장부(예: 기존 학생 DB와 분리된 D1)에서 **부모 세대·해시·호환 앱·유효 작업권이 여전히 일치할 때만** 다음 세대로 전환한다. 변경된 행이 정확히 1개일 때만 전환 기록과 후속 이벤트가 같은 트랜잭션에 남아야 한다. 비교가 빗나가 0행이어도 SQL 자체는 성공할 수 있으므로 무조건 후속 행을 쓰지 않는다. [D1 일괄 처리](https://developers.cloudflare.com/d1/worker-api/d1-database/)에 조건부 기록 또는 실제 변경 시에만 작동하는 장부 트리거를 결합한다. 판본 확인은 [원본 DB에서 읽고](https://developers.cloudflare.com/d1/best-practices/read-replication/) 중간 캐시를 거치지 않는다. 이 설계는 DB와 R2를 한 트랜잭션으로 묶지 않는다. R2를 먼저 준비하고 검증한 뒤 **장부 한 곳의 참조만** 바꾼다.
6. **경합과 복구.** 뒤늦은 구판은 전환을 거절하고 최신판에 포함됐는지 다시 대조한다. 빠진 변경은 최신 부모 위에서 영향 범위만 재생성한다. 예컨대 A를 고치는 동안 B가 먼저 발행됐다면 A의 구판을 덮어 씌우지 않고 B가 유지된 A+B를 검증한다. 요청 중단 후 성공 여부가 불명확하면 고유 발행 ID와 실제 장부부터 읽는다. 등록은 공개 후 실제 학생 경로에서 같은 판본을 확인한 대상만 기존 단일 등록기에 넘긴다. 등록 이벤트는 고유하게 한 번만 처리하고, 표시 변경이 있다면 색인만 자식 판본으로 발행해 순환을 막는다. 알림 유실은 미완료 장부를 재대조해 복구한다. 승인된 복구 역시 세대 번호를 올려 과거 정상 묶음을 가리키고, 기존 작업권을 무효화해 늦은 작업의 재전환을 차단한다. 이미 등록된 메타·학생 이력은 통째로 과거로 돌리지 않는다.

### 옛 시험지와 그림까지 복원하는 조건

- **원본과 저장본은 다르다.** [직접 열기 계약](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/docs/rules/01_CANONICAL/Archive2_Runtime_Responsiveness_and_Original_Source_Contract_v1.md#L15-L45)의 `engine.html?data=exams/<file>&mode=exam|sol|ans` 주소를 그대로 연다. 새 창을 열기 전에 판본을 내려받거나 브라우저 저장을 강제하지 않는다. 창 안에서만 승인된 논리 경로를 해석한다. [저장본](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/apmath/worker-backup/worker/helpers/archive-saved-papers.js#L547-L574)은 기존 해시·UID 순서·설정·자산과 소유권을 검증하고, [이전 출제 이력](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/apmath/worker-backup/worker/helpers/archive2-history-issue.js#L28-L47)은 당시 출처를 유지한다. 현재 [학생 화면의 교정본 표시](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/apmath/student/current-question-content.js#L1-L10)는 저장본 자체를 바꾸지 않는다. 동일 문항·배점·표시 권한이 맞는 허용 필드만 바꿔 보여 주고 불명확하면 기존 사본을 유지한다. 제출 답안과 채점 이력은 건드리지 않는다.
- **그림은 두 경로다.** [기존 시험 이미지](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/archive-asset-base.js#L174-L184)는 경로 기반 `exams/images/`이며 [해시 기반 공개대상에서 제외](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/archive/archive-data-delivery.js#L63-L74)된다. 이 경로를 그대로 덮어쓰면 옛 그림까지 복구된다고 보장할 수 없다. 새 판본부터는 논리 경로와 불변 그림 해시를 연결하고, 이전 세대용 바이트를 보존한다. 과거 커밋·실자산으로 증명하지 못한 그림은 복원 미확인이다. [R2 직접 읽기와 CDN 응답은 다르므로](https://developers.cloudflare.com/r2/reference/consistency/) 웹 주소에서 404 캐시·해시·길이·MIME·CORS를 점검한다. 삭제는 과거 공개판·저장본·출제본·복구 대상 참조가 없다는 증명과 보존 정책을 충족한 뒤 별도 승인한다.
- **비공개 경계.** 이미 공개된 원본을 URL만 바꿔 비밀 자료로 만들 수 없다. 학생별 숨김 내용은 공개 원본망과 별도 권한 경로에서 필요한 부분만 제공하고, 권한이 없거나 만료되면 과거판과 캐시를 통해서도 새로 전달하지 않는다. 새 공개 목록에 개인별 기록이나 비공개 정답·서버용 키를 넣지 않는다.

### 첫 실험: 이전 판본의 조회표 한 곳이 느려도 전체 재검증으로 번지지 않게

[실제 #5954 배포 준비 로그](https://github.com/icefoxtail/AP------/actions/runs/49798633573/job/153424653005)에서 2026-12-16 22:07:36 KST 이전 공개 객체 증명에 시간 초과가 났다. 재사용 **0개**, 26,217개 전송 계획, 22:17:13 전체 검증까지 약 **9분 37초**였다. 모두 새로 썼다는 뜻은 아니다. [현재 도구](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/ci/archive-public-data-transfer.mjs#L32-L52)는 기존 공개 목록을 대조하는 도중 하나라도 실패하면 전체 재사용 근거를 비운다. 어느 요청이 시간 초과했는지는 이 로그로 확정하지 못한다.

| 순서와 대상 | 통과 기준 | 중단·복구 |
|---|---|---|
| 1. 기존 전송 계획과 조각별 계획을 격리 비교. `tools/ci/archive-public-data-transfer.mjs`, `tools/lib/archive-public-data.mjs` | 같은 원천·도구·환경에서 무변경, 한 문항, 그림 교체, 조회표 하나 지연을 각각 재현한다. 유효한 이전 루트의 검증된 조각만 재사용한다. 미확인 조각은 해당 객체를 다시 확인한다. 새 목록·최종 출력·결함 판정 동일, 무관한 변경 0건 | 이전 루트·서명·규격이 불명확하면 기존 전체 검증을 유지한다. 해시 불일치와 누락을 정상으로 처리하지 않는다. |
| 2. 시험지 단위 증분 생성. `tools/ci/archive-pages-registration-projection.mjs`, `tools/lib/build-archive2-catalog-shards.mjs` | 최신 동일 SHA에서 기존 전체 결과를 독립 기준으로 대조한다. 문항·조회표·검증·누락·충돌 판정 동일. 변경 시험지와 실제 영향 색인 외 객체 변경 0건. 형식이 바뀌면 구형으로 재조립해 대조한다. | [#4986](https://github.com/icefoxtail/AP------/pull/4986)의 동일 용량·7,714개 객체 해시 차이처럼 원인을 밝히지 못하면 전환 금지. 기존 생성기 유지. |
| 3. 이중 읽기와 판본 분리. `archive/archive-data-delivery.js`, `apmath/worker-backup/worker/helpers/archive-data-fetch.js`, `apmath/student/sw.js`, `tools/ci/archive-pages-release-identity.mjs` | 위임된 읽기 전용 표본에서 구·신 결과를 실제 비교하되 구형만 표시한다. 신규·이전 링크, 원본 3모드, 6MB 이상 저장본, 저장소 실패, 권한 철회, 낡은 앱, 404·변조, 충돌·역순 완성, 복구를 Chrome과 격리 환경에서 확인한다. 실제 수업 자료 쓰기 없이 기존 계약과 필수 검사를 모두 통과해야 한다. | 불일치 한 건이라도 있으면 신판 읽기를 끄고 이전 호환 앱·자료 쌍으로 복구한다. 구판 보존·읽기 복구 훈련 전에는 발행자를 바꾸지 않는다. |
| 4. 호환 자료부터 독립 전환. `.github/workflows/archive-pages-release.yml`, `.github/workflows/archive-main-auto-meta.yml` | 현재 필수 검사와 구형 배포를 보존한 채 후보만 계산한다. 전환 시점부터 공개 결정권은 하나다. 호환 자료 변경에서 Worker·Pages 배포 0건, 중복 등록·변경 유실·구판 역전 0건, 학생 공개 후 등록 순서 확인 | 장부 경합과 중단을 주입하고 마지막 성공 지점부터 재개한다. 문제가 있으면 신규 전환만 멈추고 구형 발행자로 되돌린다. 진행 중인 작업을 취소하거나 두 발행자가 동시에 쓰지 않는다. |

냉간·재사용, 같은 실행기와 동일한 검사분모를 나눠 반복 측정한다. 대기·계산·외부 의존·재작업 시간, p50/p95와 표본 수, 프로세스 최대 RSS, 실제 전송·검증 수, Git 순변경·압축량, 사용자가 누른 횟수를 남긴다. 위 표는 **미실행 전환 조건**이며 합성 검증을 운영 완료로 표시하지 않는다.

### 2배·5배·10배 비용의 크기

[동일 실행](https://github.com/icefoxtail/AP------/actions/runs/49798633573/job/153424653005)의 **실측**은 Pages 2,524파일·189,928,156바이트와 **별도** R2 공개 목록 26,022경로·26,217객체·1,205,505,955바이트다. [2억 바이트는 이 저장소의 Pages 패키지 기준](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/archive-pages-release-manifest.json#L1-L10)으로 [공개 자료를 분리한 후 적용](https://github.com/icefoxtail/AP------/blob/e6ad0b0172d54dc8d4c8db1ed417184b64fcfddd/tools/build-archive-pages-site.mjs#L824-L866)한다. GitHub의 [게시 사이트 1GB 제한](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)과 다르다. 여기서 학생 수, 실제 사용 요금이나 최신 공개량은 알 수 없다.

| 가정한 자료 규모 | 현재판 한 벌 | 매일 1%씩 30일치 추가 보존 시 | 매일 1회 전체 검증 시 월 객체 읽기 | 매일 1%만 검증 시 월 객체 읽기 |
|---|---:|---:|---:|---:|
| 2배 | 2.411 GB | 3.134 GB | 1,573,020 | 15,750 |
| 5배 | 6.028 GB | 7.836 GB | 3,932,550 | 39,330 |
| 10배 | 12.055 GB | 15.672 GB | 7,865,100 | 78,660 |

**예시 추정, 요금 보장 아님.** 객체 수와 크기가 같은 비율로 늘고, 변경분 중복 제거가 없다고 가정했다. 추가 보관량은 현행 발행량의 30%이며 삭제 기한을 정한 것이 아니다. 1% 열은 하루 건수를 올림했다. 조회표 추가 읽기·전송 재시도·실제 학생 요청·별도 이미지·장기 보존·비공개 저장·러너는 제외했다. [R2 Standard](https://developers.cloudflare.com/r2/pricing/)의 공개 단가는 저장 GB·월당 $0.015에서 $0.0185로 변경 예정(2027년 1월 신규·재가입, 기존 종량제는 3월 15일), 쓰기 계열 100만 회당 $4.50, 읽기 계열 $0.36이다. 10배 예시가 월간 내내 15.672GB이고 무료 저장 10GB가 온전히 남았다면 올림 후 6GB의 저장비만 $0.09 또는 $0.111이다. 계정 전체 무료분과 과금 단위, [Worker 요청·CPU](https://developers.cloudflare.com/workers/platform/pricing/), [D1 행 읽기·쓰기·저장](https://developers.cloudflare.com/d1/platform/pricing/), 실행기 비용은 따로 합산한다. 운영자는 최초 권한·서명키·보존 정책을 설정하고 이후 오류 건, 비용 경보, 키 교체와 복구 훈련만 맡는다. 매번 자료판을 입력하거나 정상 건을 수동 재시도하지 않는다.
