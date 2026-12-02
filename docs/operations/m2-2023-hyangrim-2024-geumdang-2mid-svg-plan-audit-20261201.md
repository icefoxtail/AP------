# 중2 2학기 중간 유사 — 2023 향림중·2024 금당중 PLAN_ONLY 원격 감사 및 검증 인계 (2026-12-01)

## 기준·선정

- 최신 조회 `main 2dfe80142abcb8970371c5a46e1e4d0131f37641` (선행 #4018 이후 추가 2커밋; 비교 결과 신규 변경 파일은 학생 포털 GitHub Actions workflow 1개, 대상 경로와 무관).
- 정확히 두 시험지:
  1. `archive/exams/similar/middle/m2/2mid/23_향림중_2학기_중간_중2_유사.js` — blob `90e2c6a73dc0c2918503877459c51d481c3a3ba4`, 중2·2015, 24문항/48축, 문제 SVG 13.
  2. `archive/exams/similar/middle/m2/2mid/24_금당중_2학기_중간_중2_유사.js` — blob `a1d84dfa10274fa57bdc6a226c2fccdaca9f380f`, 중2·2015, 25문항/50축, 문제 SVG 10.
- 합계 **49문항·98축**, 정답/해설 공란 0. 실제 JS 본문 49문항과 P/S를 독립 읽고 계산 검산. `production/plans/<정확 stem>` 공식 기존 plan 0(두 디렉터리 404); JS 인접 레거시 `_plans` 13+10=23개는 공식으로 세지 않음. 기존 P SVG 23/23 원격 실물·참조 일치.
- 읽은 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, `outcome-method-review.md`, 실제 `production/AUTHOR_GUIDE.md` 3-8 / 3-40 / capability 필드 계약. 사용자 `PLAN_ONLY` 금지 범위를 우선.

## 선행 미완료 Draft 보존·정적 검토

- [#4014](https://github.com/icefoxtail/AP------/pull/4014) **DRAFT 유지**: head `4f18971e69734e361f4d9115fc3d3ed518352d19`, 4파일 보존. q03-S `multi-curve-figure-v1` 원격 JSON과 현행 신흥 JS를 직접 대조: `sourceQuote` 26자 원문 정확 포함, `sourceConditions.mappedTo` 5개 실제 JSON 필드 경로, `newVisualInformation` 2항, 두 직선 `50t`와 `150(t-12)`의 교점 (18,900) 수학 계산 PASS(문서·산술 수준). **계약 주의**: `graphPlan.axisScale:{x:1,y:0.02}`와 `axisTickValues` 동시 지정은 실제 AUTHOR_GUIDE 3-40 G18c의 '눈금 숫자를 쓰지 않는 그림에만' 축 배율 지침과 긴장된다. 이어지는 통계 그래프 예시는 눈금 병행도 설명하므로 직접 금지 오류 코드라고 확정하지 않는다. 공식 lint·관측기에서 레이아웃/가독성 확인 필수. 추가 PLAN_REVIEW 7축(신흥 q07-P,q12-P,q20-S / 연향 q02-S,q08-P,q11-P,q21-P) 현상 유지.
- [#4017](https://github.com/icefoxtail/AP------/pull/4017) **DRAFT 유지**: head `8c895e59919bd92be536b0aa5fcf8b2be060404d`, 감사서 3파일/왕운·이수 48문항·96축, PLAN_REVIEW 8축. 신규 production plan JSON 0개이므로 실제 lint할 파일이 없다. 왕운 q15 P/S `BLOCKED_CONTENT`와 반례 `∠ADH≈44.216°` 또는 `21.796°`(원문 조건 같음)를 **OPEN**으로 보존. 원문·JS·정답 임의 수정 금지.
- [#3964](https://github.com/icefoxtail/AP------/pull/3964) **DRAFT 유지**; 별도 2021 신흥·연향 중2 2기말 미완료 plan 4개와 기존 OPEN 보존.
- 세 Draft 모두 공식 shallow/full lint, 비렌더 Node 테스트, XML 파서, 엔진 정적 DRAWN_FEATURE_PARITY, git diff는 이번에도 **NOT_RUN**: 허용된 현재 작업공간에 Git 체크아웃/의존 실행환경이 없고 이전 거절된 부분 체크아웃 복원을 재시도하거나 우회하지 않았음. 병합 조건 미충족.

## 열린 PR 실경로 대조

- 조회 시 열린 PR **192건** 목록 확보; GitHub GitHub `list_pr_changed_filenames`으로 **191/192건, 변경 경로 합계 4,033개** 확인. 두 신규 stem의 JS·assets·공식 production plan 및 운영 보고서 직접 충돌은 **확인된 경로에서 0**.
- [#956](https://github.com/icefoxtail/AP------/pull/956)은 API 응답 오류로 실제 전 경로 조회 **실패/EVIDENCE_DEBT**. 이를 전수 충돌 없음으로 바꾸지 않음. 이전 조사에서 보고된 미조회 33경로는 별도 미해소로 보존.
- #4014·#4017·#3964의 변경 파일과 새 파일 경로는 서로 직접 중복 없음. 새 계획은 공식 `production/plans`에만 작성, 레거시와 공유 자산 수정하지 않음.

## 98축 결과·실물 감사

| 시험지 | 문제 P | 해설 S | 합계 |
| --- | --- | --- | --- |
| 2023 향림중 24문항 | KEEP 13 / EXEMPT 10 / PLAN_REVIEW 1 | EXEMPT 20 / PLAN_REVIEW 4 | 48 |
| 2024 금당중 25문항 | KEEP 10 / EXEMPT 13 / PLAN_REVIEW 2 | EXEMPT 18 / PLAN_REVIEW 7 | 50 |
| **전체** | **KEEP 23 / EXEMPT 23 / PLAN_REVIEW 3** | **EXEMPT 38 / PLAN_REVIEW 11** | **KEEP 23, EXEMPT 61, PLAN_REVIEW 14, BLOCKED_CONTENT 0** |

- P 그림 23/23 원격 원문에서 role/img·title·desc·aria-labelledby 참조·element ID 유일성·닫는 SVG 태그의 **문자열 검사 PASS**. XML 파서, 실제 그림 표시/좌표/표식 패리티, 눈금/가독성, 픽셀 검사 **NOT_RUN**(lexical PASS와 혼동 금지).
- 향림 q14는 외심 O가 삼각형 내부인 조건이 기존 P SVG의 `title/desc`에 표현되어 있고, `2(x+32+35)=180` 계산은 **해당 그림 조건을 전제로** 맞다. 원문 텍스트 단독으로 O 위치를 보충하지 말 것.
- 시각 제작 후보: 향림 **q13-P**, **q13/q14/q20/q24-S** (5축); 금당 **q03/q05-P**, **q06/q07/q08/q09/q10/q22/q23-S** (9축). 세부 qid별 수학 관계·P/S 이유는 각 `VISUAL_AUDIT.md` 참고.
- 현재 공식 production plan **신규 0개**: 선택한 후보는 그려야 할 조건은 정리했지만 허용된 렌더/검증기 체크아웃이 없어 미검증 JSON을 배포 가능한 plan으로 선언하지 않음. 현 단계 `sourceQuote`/실제 `mappedTo`/`newVisualInformation` 신규 plan 필드 검증은 N/A. 후속 생산 시 12~40자 현행 원문 인용과 실제 그림 필드 매핑, P 정답 누설 방지·S 결정 관계, 정적 feature parity를 각 qid에 검증.
- `ENGINE_CAPABILITY_PENDING` **확정 0**: 엔진 미지원 오류가 실제로 관측되지 않았기 때문(지원 PASS도 아님). 금당 q10-S 접기·반사 및 q07/q09 면적 표식 등은 guide·lint 후 실제 미지원이면 `qid/축/필요 연산/실제 오류 코드/기대 시각 효과`를 기록해야 함. 임의 오류 코드는 만들지 않음.

## 실행·병합 상태

| 게이트 | 결과 | 근거 |
| --- | --- | --- |
| 원격 최신 main·JS·기존 plan/레거시 확인 | PASS | 지정 JS blob, 49 qid, production 404 |
| 열린 PR 경로 충돌 | PARTIAL | 191/192, #956 EVIDENCE_DEBT |
| 전 49문항 P/S 수학·필요성 감사 | DOCUMENTED | 98축 각각 기록, 문서 산술 검산 |
| SVG 존재·접근성 문자열 검사 | PASS 23/23 (lexical) | 실제 자산 원문 |
| `sourceQuote`·`mappedTo`·`newVisualInformation` (신규 plan) | N/A | 신규 plan 0 |
| 공식 shallow/full lint·관련 비렌더 Node·독립 수학 자동 테스트 | NOT_RUN | 실행 가능한 저장소/의존성 없음 |
| XML parser·정적 DRAWN_FEATURE_PARITY·`git diff --check`·cached diff | NOT_RUN | 같은 차단 사유 |
| 정상 PR 전환·병합·main blob SHA | NOT_RUN | 필수 검증과 #956 해소 전 병합 금지 |
| 엔진 수정·렌더·복구·PNG/SVG 생성·JS 이미지 연결·학생 화면·인쇄·배포 | NOT_RUN | 사용자 명시 제외 |

## 후속 두 시험지 예비 후보

1. `24_매산중_2학기_중간_중2_유사.js` (main JS blob `66ce46a55d5e0756a73b1f44ea72a8fc866c8290`).
2. `24_신흥중_2학기_중간_중2_유사.js` (main JS blob `0b1e91675d06c6c02c2df82d2d82dc4a586156ce`).

두 건은 JS 존재만 확인한 **예비** 후보. 착수 전 fresh main, 모든 열린 PR의 실제 경로, 정확 stem 기존 공식 plan/감사와 소스·원본 SVG를 재검사하여 충돌·기완료 시 대체한다. Windows 로컬 큐를 선정 근거로 쓰지 않음.

## 인계

1. 거절된 부분 체크아웃 복원은 재시도·우회하지 않는다. 허용된 기존 작업용 체크아웃이 제공되면 먼저 #4014 q03-S의 `axisScale`·`axisTickValues` 공식 shallow/full lint 및 관련 비렌더/정적 패리티, #4017 PLAN_REVIEW 8축 지원 판단을 수행한다. #4017 q15 P/S는 내용 OPEN 유지.
2. 본 14축 PLAN_REVIEW는 실제 AUTHOR_GUIDE capability 계약에 맞게 **필요한 공식 plan만** 작성하고 sourceQuote/mappedTo/newVisualInformation, 수학/featureParity, shallow/full lint, 관련 비렌더 테스트 및 git diff/cached diff 확인. 오류가 확인될 때만 ENGINE_CAPABILITY_PENDING에 실제 증거 명세.
3. #956 EVIDENCE_DEBT 해소 또는 보호 병합 담당자에게 별도 미조회 위험 승인 받기 전 '완전 무충돌' 주장 금지. #3964·#4014·#4017, 기존 SVG와 타 작업 보존. 모든 필수 게이트가 충족된 건만 Draft→정상 PR→보호 병합→main 신규 blob별 원격 SHA 대조.
