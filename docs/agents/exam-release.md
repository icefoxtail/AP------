# 시험지 출고·main 운영병합

> 2026-10-30 루트 `AGENTS.md`에서 옮긴 원문이다. 문구는 그대로 두고, 링크 경로만 이 폴더 기준으로 고쳤다. 본문 속 백틱 경로는 저장소 루트 기준이다.
> 이 영역 작업을 시작할 때 읽는다. 공통 규칙과 작업별 안내는 루트 [AGENTS.md](../../AGENTS.md)에 있다. 새 지시는 루트 `AGENTS.md`가 아니라 이 문서에 추가한다.

## 대량 반입과 개별 작업 보존

- GPT·닷·코덱스와 외부 제출자는 대량 반입의 개별 시험지를 먼저 원격 작업 브랜치에 저장한다. 각 시험지마다 초안 PR을 만들지 않는다. 사용자가 특정 PR 방식을 지정하면 그 지시를 따른다.
- 통합 담당자는 신뢰하는 전체 Git 체크아웃에서 검수된 순서대로 외부 JSON 배열을 관리한다. 한 항목은 한 시험지 또는 분리할 필요 없는 작은 묶음이다. 예시는 `[{"branch":"work/intake-a","base":"<분기점 40자리 SHA>","head":"<검수한 40자리 SHA>","review":"<검수 근거 식별자>","status":"approved"}]`다. approved가 아닌 입력은 대기시킨다. review는 담당자가 원문과 대조한 인계 참조이며 자체 승인이나 검사 PASS가 아니다. 비밀이나 학생 정보는 입력하지 않는다.
- `node tools/ci/archive-intake.mjs <목록.json>`으로 계획을 확인하고 제출 권한이 있을 때만 `--submit`을 붙인다. origin은 공식 저장소, Git과 gh는 동일한 제출자 계정을 사용한다. PR 검사가 작동하는 계정으로 실행한다. 이 도구는 코드·혼합 변경을 제출하지 않으며 실행 중인 브랜치를 체크아웃하지 않는다.
- 같은 목록을 재사용한다. `identical`은 main에 이미 존재하는 변경, `held`는 범위·충돌·중복 등으로 별도 확인할 항목, `pending`은 차례를 기다리는 항목이다. 열린 통합 PR이 닫히면 목록과 근거를 재확인해 다시 실행한다. 한 번에 열린 통합 PR은 2개, 각 25세트·500파일 이내이며 하나의 시험지만으로 500파일을 넘으면 분할하지 않는다. 통합 PR은 기존 검사와 병합 절차를 그대로 거친다.
- 동시 제출은 전용 임시 ref `automation/archive-intake-lock` 선점으로 차단한다. 중단 시 다른 실행이 끝났는지와 잠금 SHA를 대조한 뒤 담당자가 해당 잠금만 해제한다. 제출 도중 main이나 PR이 변하면 재계획한다. 보류·철회한 입력은 목록에서 빼고, 열린 PR을 자동으로 닫거나 병합하지 않는다.

## CURRENT — 병합 → 학생 게시 → 메타 등록 (2026-12-10)

- 병합 담당자는 기존 최종 검수·인계 자료의 판본·경로·UID를 실제 입력과 연결한다. 불일치는 판본 불일치로 남기며, 재풀이·R1/R2/R3·해설/SVG 의미 재검수나 이전 PASS의 새 SHA 결속으로 해결하지 않는다. 새 수동 증명서를 요구하지 않는다.
- **SVG 운영병합:** [SVG 출고 범위](visual-svg.md#svg-출고-범위)에 따라 대상 UID·그림 역할의 인계 근거와 공식 게시 도구의 변경 범위 검사 결과를 사용한다. 같은 시험지의 다른 UID가 먼저 반영되어 전체 해시가 바뀌어도 대상의 검수 근거는 재사용한다. 대상 파일·자산의 Git 충돌과 병합 후 원격 반영은 실제로 확인한다.
- PR은 읽기 전용 기술검사다. 필요한 projection은 격리 runner에서 임시 생성하고, 고정 입력·직접 의존성·검사기 판본에 결속된 실제 성공 증거만 재사용한다. PR 봇의 파생 commit/push는 하지 않는다. GitHub 보호 규칙과 required check 이름은 유지한다.
- `main`에 병합되면 Pages가 해당 Git 판본의 시험지와 유효한 메타에서 학생 자료를 조립하고 검증해 먼저 게시한다. 게시 이후 단일 등록기가 메타와 파생 자료를 저장한다. [학생 게시와 자동 메타 등록](../architecture/Archive_Main_Merge_Auto_Metadata_CURRENT.md)
- 일상 콘텐츠 병합 담당자의 종료는 사용자 지시대로 main 반영·원격 readback까지다. 등록·배포 자동화 자체를 수정한 담당자는 해당 경로의 실제 등록·게시와 판본 연결까지 확인하고, 미확인은 별도로 남긴다. [운영 정본](../architecture/Archive_Main_Merge_Auto_Metadata_CURRENT.md)을 따른다.

## GPT 발전형 유사 JS 직접 출고 (2026-11-24 사용자 지시)

- 사용자가 GPT `EXAM_FOLLOWUP/SOURCE_BALANCED` 유사1~N의 **JS 직접 제작 및 main 운영병합**을 명시하면 일체형 Markdown 제작·Drive 이관을 필수 선행 조건으로 추가하지 않는다. 시험지명/경로 규칙의 새 `..._유사.js`(유사1) 또는 `..._유사N.js`(유사2 이상)와 전 문항 발문·보기·정답·해설·배점·최신 메타 지원 필드를 프로덕션 JS에, 4칸과 판정·검토·출처 기록은 지원되는 동반 파일에 결속한다. 원본·기존 유사는 덮어쓰지 않는다.
- 출고 전 문제·해설 **2축** 시각 필요성 판정을 남긴다. 두 축이 모두 `EXEMPT`이면 이미지 파일·엔진 렌더가 없어도 출고할 수 있다. 필요한 축은 공식 plan→엔진 SVG→실물 검수→실제 자산 참조를 갖춰야 한다. 신규 빈 그림 파일·거짓 `RENDER_PASS`를 만들지 않는다. 필요한 그림이 누락된 것은 면제하지 않는다.
- 기존 [GPT 난도 믹서](gpt-similar-difficulty-mixer.md)의 원본 L3/난도·기존 유사 중복·정답 유일성·오답 경로 검수와 [메타 계약](metadata.md)의 직접 PT/TPL·4칸 검사를 먼저 끝낸다. 작업 브랜치→PR→GitHub가 허용하는 main 병합·원격 JS/sidecar readback을 수행하고, CI/배포 상태는 별도로 기록한다. 이 규칙은 외부 AI Studio 생성본의 기존 반입 절차를 자동 변경하지 않는다.

## 신규 결과물 메타 인계 확인

신규 결과물을 수납할 때 [확장 메타·4칸·기록 메타 공통 요건](../architecture/JS_Archive_Metadata_Required_On_Create_Edit_Review_CURRENT_v1.md)에 따라 대상 UID 분모, JS·소형 메타·4칸·작성/검토 기록의 위치와 최종 판본 결속, 누락·미검토·후속 담당을 확인한다. 이유: JS만 받고 메타 파일이나 검토 기록을 놓치지 않기 위해서다. 인계 완성 여부와 등록/배포 상태를 별도로 남기고, 기존 승인 문항을 4칸 누락만으로 운영 차단하거나 전수 재검하지 않는다. 의미 재검은 변경·열린 결함·직접 의존 범위이며 기존 유효 증거를 재사용한다.

## CURRENT TOP — 사용자 지정 시험지 출고: 상태값만으로 전건 보류 금지 (2026-10-19)

- 사용자가 범위·examUid를 지정해 `main` 운영병합을 명시하면, **지정 감독·출고 실행자 Codex/Work/ROOT가 실제 R3/MASTER 패킷 검토·표적 결함 수리·PR/main 병합·요청된 Drive DONE 마감까지 직접 수행**한다. `SUPERVISORY_REVIEW_REQUIRED`, `PENDING_SUPERVISOR_DECISION`, `R3_REVIEWED`, `readyForUnattendedMerge=false`, `qualityPass=false`, `NOT_RUN`이라는 상태명 **단독**으로 승인자 부재를 이유 삼아 0건 PR·전건 중단 보고하는 것은 금지한다. `readyForUnattendedMerge=false`는 사용자 승인 없는 무인 자동 병합 금지이지 사용자 직접 지정한 감독 실행 금지가 아니다.
- 기존 검수 실증거를 승계하되 진짜 open qid/원본 충돌/JS·에셋 손상 등 직접 차단은 해당 시험지에서 **최소 확인·수정·영향 재확인**(원본 충돌도 원본 확인을 기다리지 않고 수정 프로토콜 → 작업자 재량 순으로 최소 수정: [common.md](common.md) 맨 위 절), 해결 불가하면 해당 시험지만 정확한 근거로 분리. 품질 PASS/검사 실행을 꾸미지 말고 나머지는 병합을 계속한다. GitHub 보호 규칙 우회 및 범위 밖/공통 CI 수리/전면 R1~R3 재시작 금지.
- HIGH_DYNAMIC 출고 입력은 [Google Drive RELEASE_HUB](https://drive.google.com/drive/folders/1DQigbs29hiuvwxbS-6i7w6hK6iziNk57)의 대상 PENDING revision이며 구 ChatGPT Library 허브가 아니다. 병합 후 원격 `main` SHA·대상 blob SHA 확인, **같은 revision만** Drive DONE+PR/SHA 기록/readback. main 병합만 요청된 경우 `GIT_MAIN_MERGED`와 CI/Pages 검증 상태를 분리한다.
- **운영병합 세부 정본:** [Archive MAIN_FIRST / CI_DEFERRED — 2026-10-19 감독 인수 override](../../docs/operations/Archive_MAIN_FIRST_CI_DEFERRED_CURRENT.md). 이 상단 조항이 출고 상태만으로 별도 관리자 인증을 기다리게 하는 구 해석에 우선하며, 예약 CREATE/R1/R2/R3·MASTER의 Git writer 금지는 불변이다.

## CURRENT TOP — 명시적 MAIN 운영병합은 CI 후속 수리와 분리 (2026-10-18, user-directed)

- 사용자가 시험지/산출물의 `main` 운영병합을 지시하면 **인가된 출고 담당 GPT Work/Codex/ROOT는 병합부터 실행한다.** `CI` pending/fail/not_run이나 무관한 오래된 테스트 실패를 선행 승인·중단 게이트로 해석하지 않는다. GitHub가 허용하는 PR 병합을 CI 완료 전에 시도하고 실제 원격 main SHA 및 파일을 readback한다.
- **CI 결과와 병합은 독립 장부**: `GIT_MAIN_MERGED`는 실제 병합만 뜻하며 CI/Pages/학생 배포 PASS를 뜻하지 않는다. CI 오류는 `CI_DEFERRED/CI_FAIL_FOLLOWUP`으로 사실대로 남기고 **사용자가 따로 지시하기 전에는 CI 수리·공통 도구/워크플로 수정·재검수·게이트 완화를 하지 않는다.**
- branch protection/required checks가 실제 GitHub 병합 API를 거절하면 강제 push나 보호 해제는 금지하며, PR·정확한 오류를 남긴다. 기존 시험지의 정답/필수 자산 실제 결함도 거짓 PASS로 우회하지 않고 해당 대상만 분리한다. 예약 CREATE/R1/R2/R3 Git writer 금지는 유지한다.
- **공통 실행 정본:** [Archive MAIN_FIRST / CI_DEFERRED](../../docs/operations/Archive_MAIN_FIRST_CI_DEFERRED_CURRENT.md). 명시적 “main 병합만”은 전체 학생 사이트 배포 및 콘텐츠 재검수 지시가 아니다.
