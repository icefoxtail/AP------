# AGENTS.md — 작업 안내판

링크 문서는 직접 읽는다. 이 안내판과 충돌하면 해당 영역 문서가 우선한다.

## 첫걸음

1. 최신 지시의 대상·작업 종류·종료 조건을 확인한다. 한정 수정은 지정 대상과 필수 직접 의존 부분만 고친다. 범위 밖은 보고만 하고 확장에는 사용자 승인을 받는다.
2. [공통 판단 계약](docs/agents/outcome-method-review.md)과 표의 해당 영역 문서만 끝까지 읽는다. 시험지·메타·ALIVE·출고는 범위 판단과 수정 책임을 다룬 [common.md](docs/agents/common.md)도 읽는다.
3. 하위 폴더에 `AGENTS.md`가 있으면 그 범위에서 함께 따른다.

## 모든 작업 공통

- **목표·방법 재검토:** 사용자가 기술 설계까지 책임질 필요는 없다. 명시한 결과·고정 요구는 지키고 제안된 방법은 근거로 검토한다. 판단 계약은 읽은 판본을 재사용하고 접근 실패 시 미적용 범위를 기록한다.
- **쉽게·넓게·빠르게·변화하게:** 기존 값을 활용하고 실제 결함만 막는다. 절차를 늘리면 문항을 쓰기 어렵다. 기존 시험지는 수정 프로토콜 → 작업자 재량 → 필요 시 원본 참고 순으로 고친다. 바이트·내용 고정 검사나 원본 오류 보류로 문항·그림·해설의 수정을 막지 않는다.
- **학생 결과 우선:** 문항·정답·해설·이미지/SVG 검수는 현행 JS와 실제 자산으로 학생이 문제를 풀고 해설을 이해할 수 있는지, 수학·교육적 정확도를 우선 판단한다. 원본은 필요할 때 사실·출처를 대조하는 근거이지 동일성 자체가 합격 기준은 아니다. 승인된 교정·생성본은 원본과 다르다는 이유만으로 되돌리지 않는다.
- **난이도는 정수 1~5만 쓴다:** 새 문항에 하/중/상(`level`)을 쓰지 않는다. 이유: 두 칸이 어긋나게 채워졌다. 상세: [docs/agents/metadata.md](docs/agents/metadata.md#난이도는-정수-15만-2026-11-18-21시-kst부터-적용)
- **해시와 검수 유지:** SHA·해시는 버전·출처·검증 대상을 잇는 근거로 유지하되 승인된 변경으로 값이 바뀔 수 있으므로, 차이만으로 오류를 확정하지 않는다. 각 영역의 승인·보호 필드·무결성·필수 자산 요구를 지킨다. 실제 오류와 필수 자산 누락은 반드시 검수한다.
- **운영 DB 전체 읽기·전수 진단 금지.**
- **정직한 기록:** 실행하지 않은 검사는 `NOT_RUN`, 근거가 부족한 판단은 `EVIDENCE_DEBT`로 남긴다. 근거 없는 PASS, 추정 메타값, 가짜 `NONE`을 쓰지 않는다.
- **아카이브 결과물 메타:** 기출·유사·ALIVE·교과서·문제집·교재/평가 문항을 작성·검수할 때는 [메타 안내](docs/agents/metadata.md)의 공통 계약에 따라 JS·확장 메타·4칸·작성/검토 기록을 함께 인계한다.
- **검사·검수 유지:** 테스트·런타임·R1/R2 전 qid 검수를 포함한 필수 검사를 생략·격리하거나 분모를 줄이지 않는다. 검증·검수·보안 기준의 삭제·우회·완화를 금지한다.
- **새 테스트는 목록의 한 칸에 둔다:** `tests/test-inventory.json`의 run(`tests/` 바로 아래 `*.test.{js,mjs,cjs}`는 자동)·elsewhere·notRun 중 하나에 둔다([상세](docs/agents/token-efficiency.md)). 이유: 실행기에 없는 테스트가 수백 개 꺼져 있었다.
- **병합과 배포:** 각 라인이 사용자 승인 범위와 필수 검사·병합 조건을 지켜 검수 완료 자료를 병합한다. main에서 이어받은 CI 실패는 병합을 막지 않고 자기 변경의 실패만 수리 대상으로 삼는다. 보호 규칙 우회·강제 push·타인 브랜치 이력 재작성 금지. CI·Pages·학생 배포 결과는 병합과 따로 기록하고 학생 게시 뒤 메타를 등록한다.
- **Git에는 운영물만 둔다:** 운영 소스·자산·런타임·빌드/테스트 도구·현행 계약만 커밋한다. 원시 이력·캡처·로그·렌더 출력 같은 증거는 Drive에 둔다(허용된 cold root와 절차: `docs/agents/git-evidence.md`).
- **루트 폴더는 main 전용:** 본 체크아웃에서 커밋·브랜치 전환·파일 편집 금지. 무관한 미추적 파일은 보존하고 매번 보고하지 않는다. 안전한 작업용 체크아웃을 재사용하고 충돌·격리 필요 시에만 worktree를 만든다. 병합한 일회용 worktree는 [안전 조건](docs/agents/git-evidence.md)을 확인해 정리한다. 진행 중인 재사용 공간·남의 작업·미병합 커밋은 지우지 않는다.
- **공유 데이터 고정값:** 원본 시험지 JS·공유 크로스워크·생성문항 Meta를 바꾸면 `docs/agents/common.md` "공유 데이터 고정값" 절을 따르고, PR CI의 실패는 병합을 막지 않고 수리 목록으로 넘긴다(먼저 병합, 수리는 마지막에 관제가: 같은 문서 맨 위 절). 이유: 해시 고정값이 정상 수정에 깨져 main CI·배포가 막힌 적이 있다.
- **SVG는 실제 AUTHOR_GUIDE 직접 확인:** SVG plan 작성·수정·검수 시 **현재 체크아웃의 실제 파일 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`를 열어 해당 capability 계약을 읽는다.** 오래된 스킬·요약·인계 문구로 대신하지 않는다. 신규 SVG는 엔진 우선. 삽화형·엔진 미지원 필수 그림은 [수동 폴백](docs/agents/manual-svg-fallback.md)으로 제작·추적하고 추후 엔진으로 교체한다. plan-only 작업과 실제 Chromium 렌더·화면 검수는 현재 사용자 지시와 작업 단계에 따라 구분한다.
- **Archive 2.0 코드:** 화면·검색·출력·저장 코드를 바꾸면 먼저 `docs/rules/01_CANONICAL/Archive2_Runtime_Responsiveness_and_Original_Source_Contract_v1.md`를 읽는다. 병합 전에 `node tools/check-archive2-runtime.cjs`를 통과시키고, 흐름을 바꿨으면 실제 Chrome으로 확인한다. 원본 기출은 `engine.html?data=exams/<file>&mode=exam|sol|ans`로 바로 열리게 유지한다.

## 토큰 효율

세부 기준과 소요 시간은 [토큰 효율 안내](docs/agents/token-efficiency.md)를 따른다.

- 추가로 하는 전수 측정은 사용자가 요청했거나 개수 자체가 결과물일 때만 한다. 기본은 대표 표본 몇 개로 확인한다.
- 무거운 검사는 시간 측정이 흔들리지 않게 한 번에 하나씩 단계당 한 번 돌린다. 전체 테스트는 병합 직전에 한 번, main과 비교할 때는 실패한 테스트만 main에서 다시 돌린다.
- 코드 검토자는 바뀐 부분을 읽고 관련 테스트만 다시 돌린다. 문서 작업과 단순 병합은 별도 검토를 생략한다.
- 새 테스트는 계속 늘어나는 운영 데이터의 정확한 개수 대신 결함 조건(누락·중복·깨진 참조 0 등)을 검사한다.
- 긴 명령은 백그라운드로 돌리고 끝날 때까지 기다린다. 진행 확인은 필요한 줄만 본다.

## 작업별 안내

| 작업 | 먼저 읽을 문서 |
| --- | --- |
| 현행 규칙 한 권 (우선 적용) | [RULEBOOK](docs/rules/RULEBOOK_CURRENT.md) |
| 문항 JS 한 흐름 (발문→게시) | [정본](docs/agents/question-js-flow.md) |
| 시험지 제작·검수 (CREATE·R1~R3) | [exam-pipeline](docs/agents/exam-pipeline.md) |
| 시험지 출고, `main` 운영병합 | [exam-release](docs/agents/exam-release.md) |
| GPT 사후 FINAL QA | [실행 카드](docs/operations/JS_Archive_FINAL_QA_EXECUTION_CARD_CURRENT.md) |
| GPT 예약 프롬프트 개설·수정 | [gpt-reservation](docs/agents/gpt-reservation.md) |
| GPT 유사세트 난도 믹서 | [운영계약](docs/agents/gpt-similar-difficulty-mixer.md) |
| GPT 유사 실행 | [프롬프트](docs/agents/gpt-similar-exam-execution-prompt.md) |
| 문항 메타데이터 | [metadata](docs/agents/metadata.md) |
| ALIVE Generated 제작·출시 | [alive-generated](docs/agents/alive-generated.md) |
| 유사·생성 문항 보기와 정답 번호 | [similar-choices](docs/agents/similar-choices.md) |
| 문제·해설 그림 (SVG 엔진) | [visual-svg](docs/agents/visual-svg.md) |
| 유형은행 그림 plan | [지침](docs/agents/typebank-figure-plan-execution.md) |
| AI Studio 유사 생성·반입 | [aistudio-similar](docs/agents/aistudio-similar.md) |
| 시험지 표 (AP Table Engine) | [table-engine](docs/agents/table-engine.md) |
| Archive 2.0 화면·엔진 코드 | [archive2-code](docs/agents/archive2-code.md) |
| Archive 2.0 세부 기능 | [문장 검색](docs/agents/archive2-natural-search.md) · [학교별 출제 경향](docs/agents/archive2-school-trend.md) · [문제지 회차·이력](docs/agents/archive2-worksheet-series.md) |
| Git·Drive 증거·이력 정리 | [git-evidence](docs/agents/git-evidence.md) |
| 범위 판단·수정 책임(OWN_AND_FIX) | [common](docs/agents/common.md) |
| 도메인 이전 | [이전 계획](docs/operations/WangjiEdu_Domain_Migration_Plan_v1.md) |
| 토큰 효율 상세 | [token-efficiency](docs/agents/token-efficiency.md) |

## 이 파일 관리

- 새 사용자 지시와 캠페인 규칙은 해당 영역 문서에 추가한다. 모든 라인에 필요한 간결한 공통 우선순위는 `모든 작업 공통` 절에 둘 수 있다. 이 파일에는 날짜별 지시(`CURRENT TOP` 등)나 진행 현황을 쌓지 않는다. 여러 실행기의 공통 진입 문서이기 때문이다.
- 끝난 캠페인 규칙은 지운다. 이력은 git에 남는다.
- 규칙 추가 시 이유 한 줄을 붙여 불필요한 재조사를 줄인다.
- 크기 상한, 날짜별 지시 금지, 링크 존재는 `tests/agents-md-budget.test.js`가 검사한다.
