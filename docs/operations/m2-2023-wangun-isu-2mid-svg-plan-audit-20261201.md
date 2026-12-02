# 중2 2학기 중간 유사 — 2023 왕운중·이수중 원격 PLAN_ONLY 감사·후속 설계 (2026-12-01)

## 선정·원본
- 최신 조회 main `fe0c011b062dd4cbcf98342b8ae0886a180f73a1`; #4014 기준 main `44dcec8c02ea31142996f7f9e9bfe486fa3bfde9`에서 2개 커밋(+8 변경 경로)만 반영되었고 #4014 대상 경로 중첩 없음.
- #4014 원격 Draft head `4f18971e69734e361f4d9115fc3d3ed518352d19` 및 4파일 보존. q03-S의 정확한 26자 sourceQuote, mappedTo 5/5, newVisualInformation 2항, `50×18=150×(18−12)=900`은 원격 JSON/JS 기준 독립 구조·산술 검토 PASS. 공식 lint는 아니다. q03-S axisScale(0.02)와 눈금 병용은 AUTHOR_GUIDE G18c 사용 주의가 있어 공식 검증에서 최종 판정 필요.
- #4014의 PLAN_REVIEW 7축은 동일한 current contract에 비추어 설계 후보로 계속 유지: 신흥 q07-P, q12-P, q20-S / 연향 q02-S, q08-P, q11-P, q21-P. capability의 문서상 표현 경로 확인, 실제 지원 여부/거절 코드는 plan-lint로 미확정. 확정 `ENGINE_CAPABILITY_PENDING` 0건.
- 다음 신규 대상 정확히 두 시험지: `archive/exams/similar/middle/m2/2mid/23_왕운중_2학기_중간_중2_유사.js` (blob `4cae057b504e264bf93e5138c91f3993b773b726`), `23_이수중_2학기_중간_중2_유사.js` (blob `5a936401f736cfc735e9d45fb5cc812cf2a08e09`). 모두 중2·2015, 24문항, 정답·해설 공란 0; 48문항·96축.
- 완전한 AGENTS.md, archive/AGENTS.md, visual-svg/common/outcome-method-review/git-evidence/typebank 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 해당 기능군을 원격으로 확인. 별도 `_plans`를 공식 `production/plans`로 계산하지 않음.

## 열린 PR 실경로 충돌
- 현재 열린 PR 검색 반환 189건. #956 제외 188건 **변경 파일명 조회 188/188 성공**, 합계 4,008 경로; 두 신규 대상의 현행 JS·원본 asset·정확 stem의 공식 production plan과 직접 중첩 0.
- #956은 앞선 원격 감사에서 변경 목록 첫 100경로만 읽혔고 나머지 33경로는 422 `diff_not_available`로 미조회; 이 단계에서는 거절된 조회를 우회하지 않으며 **EVIDENCE_DEBT**로 유지. 경로 충돌 '완전 없음'이라고 단언하지 않음.
- Draft #3964(2021 신흥·연향 2기말)는 독립 미완료 작업이므로 접근·수정·병합하지 않음. #4014는 원격 리뷰 댓글만 추가하고 head 파일 4개·상태를 변경하지 않음.

## 96축 결과
| 대상 | P 24축 | S 24축 | 판단 |
| --- | --- | --- | --- |
| 2023 왕운중 | KEEP 19 / EXEMPT 4 / BLOCKED_CONTENT 1 | EXEMPT 19 / PLAN_REVIEW 4 / BLOCKED_CONTENT 1 | q15 P/S 조건 미결정. q07·q14·q22·q23 S가 후속 계획 후보 |
| 2023 이수중 | KEEP 23 / EXEMPT 1 | EXEMPT 20 / PLAN_REVIEW 4 | q04·q21·q22·q23 S가 후속 계획 후보 |
| **합계** | **KEEP 42 / EXEMPT 5 / BLOCKED 1** | **EXEMPT 39 / PLAN_REVIEW 8 / BLOCKED 1** | **KEEP 42, EXEMPT 44, PLAN_REVIEW 8, BLOCKED_CONTENT 2** |

- 기존 문제 SVG 19+23=42개는 JS 참조와 원격 파일 목록 42/42 일치. 파일 원문을 읽고 role/img·title·desc·aria-labelledby 참조·실제 element id 유일성·닫는 SVG 태그를 **42/42 문자열 기반 PASS**로 확인. SVG XML 파서나 도형의 실제 그려진 특징 패리티 PASS를 뜻하지 않음.
- 각 qid의 P축·S축·수학 관계 독립 검산 근거는 두 `VISUAL_AUDIT.md`에 기재. 자동 수학·원본 도형 픽셀 테스트는 실행하지 않음.
- **왕운중 q15 내용 OPEN:** 주어진 `∠CBH=24°`를 `∠CBE=24°`로 바꾸는 정당화가 없고 길이비를 바꾼 두 실제 평행사변형 반례에서 `∠ADH`가 약 44.216°와 21.796°로 달라짐. 답 48°를 유일값으로 보여 주는 새 도판 금지. 내용 정정은 범위 외로 인계.
- 이수중 q21은 외심이 삼각형 내부에 있다는 무조건적인 모양을 전제하지 않도록 후속 S plan에서 별도 검토할 것(정답 148°·127°는 중심각·내심각 공식으로 검산).

## 공식 plan 계약·실행 게이트
- 주요 후보는 `construction-spike-v1`의 `PLANE_FIGURE_v1`, `planeMarks`, `POLAR_POINT`, `MIDPOINT`, 수선·평행, 필요한 경우 면적 분할 기능을 검토한다. **문서상 가능성이 실제 lint/엔진 PASS를 보장하지 않는다.**
- 신규 공식 JSON plan **0개**. 다음 8축은 설계 및 수학 조건만 확정했고 공식 lint 실행 가능 환경이 없어 임의의 미검증 JSON은 만들지 않음. `sourceQuote`(12–40자), `mappedTo` 실제 경로, `newVisualInformation`과 P축 정답 누설 방지는 계획 제작 시 확인할 체크리스트이며 현 단계는 N/A.
- 확정 `ENGINE_CAPABILITY_PENDING` 0건. 향후 사용 중 공식 오류로 한계가 확인되면 `qid`·P/S·필요 연산·재현 코드와 오류 코드를 명세하고 엔진 수정은 별도 작업으로 넘긴다.
- 허용된 로컬 작업공간에는 Git 체크아웃이 없음. 이전에 정책상 거절된 부분 체크아웃 복원은 재시도·우회하지 않음. 공식 `plan-lint` shallow/full, Node 비렌더 테스트, XML 파싱·DRAWN_FEATURE_PARITY, `git diff --check`·cached diff, 수학 자동 검사 = **NOT_RUN**. 따라서 이번 원격 감사 Draft는 정상 전환·병합할 수 없음.
- 엔진 개발·수정, 렌더·복구, PNG/SVG 생성, JS 이미지 연결, 학생 화면/모바일/A4/인쇄/배포 검증 = **NOT_RUN**. 기존 JS·SVG·PNG·메타·4-slot·레거시 `_plans` 보존.

## 후속 두 시험지 후보
- ① `23_향림중_2학기_중간_중2_유사.js`: blob `90e2c6a73dc0c2918503877459c51d481c3a3ba4`, 24문항·48축, 기존 문제 SVG 참조 13개.
- ② `24_금당중_2학기_중간_중2_유사.js`: blob `a1d84dfa10274fa57bdc6a226c2fccdaca9f380f`, 25문항·50축, 기존 문제 SVG 참조 10개.
- 둘 다 원격 JS의 중2·2015·문항 수·이미지 참조만 예비 확인. **착수 전** fresh main/열린 PR 실제 변경 경로/선행 감사·정확 stem 공식 plan/원본 이미지/전 문항 답·해설을 재확인해 충돌·기완료 시 두 건을 적격 대체할 것.

## 다음 작업자 순서
1. 먼저 #4014의 공식 lint 미완료와 README 아닌 실제 AUTHOR_GUIDE 3-40 축 배율 제약을 해결할 승인된 작업용 체크아웃의 존재를 확인한다. 거절된 복원을 재시도하지 않는다. q03-S shallow/full·관련 비렌더·정적 패리티·diff가 PASS 되기 전 병합 금지.
2. 이번 두 신규 감사의 PLAN_REVIEW 8축에서 실제 그림 필요와 정확한 P/S 조건을 재판정, sourceQuote/mappedTo/newVisualInformation 계약이 확인되는 공식 plan을 제작한다. q15는 content OPEN으로 별도 유지한다.
3. #956 EVIDENCE_DEBT, #3964와 남의 브랜치·기존 OPEN은 유지하고, 모든 필수 검사가 PASS 되었을 때만 정상 PR 병합 후 새 파일의 원격 main blob SHA 일치를 개별 확인한다.
