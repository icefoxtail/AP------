# 고1 2022 팔마고·효천고 2mid — SVG production PLAN_ONLY 감사 (2026-12-01 KST)

## 기준·경로 충돌·기존 작업 보존

- 정확한 두 원본: `archive/exams/original/high/h1/2mid/22_팔마고_2학기_중간_고1_기출.js` (Git blob `326d36fd5e08020029a86e09fb3dbb5394cd0f29`)와 `.../22_효천고_2학기_중간_고1_기출.js` (Git blob `20dc094ef8d1dd0d141a8e6d4173eefe35332cae`). 각 22문항, 합계 44문항/88 P·S축. 효천고의 수학(상)·수학(하)는 문항별 원문을 유지한다.
- 비교 시작 main `391de7fd4d5913bae7738c80f47f225aab6601b7`에서 최신 main `7f9b04021f873acdc0b95a27e01c315ee9601dc8`까지 두 번 재대조했다(최초 4커밋/52경로, 이후 2커밋/18경로 추가). 정확 stem 직접 충돌 0. Draft 브랜치 분기점은 `a1dcbf377d710897da164c6ec4c80064ac598870`; PR 생성 당시 main `980dcbcc3e10d757c5701a681246566433a74012`까지 추가 2커밋/2경로도 정확 stem 직접 충돌 0.
- 열린 PR 200건은 GitHub 검색 결과를 생성일 양 방향 100+100으로 합집합 확인했다. 이 중 **#956은 기존 422 조회 거절을 재시도하지 않아 EVIDENCE_DEBT/OPEN**이고, 나머지 199건의 실제 변경 경로 4,118개(고유 3,940개) 전수 대조: 팔마고·효천고의 정확한 JS와 공식 production plan·신규 감사 경로 직접 충돌 **0**. #4040은 자기 감사 경로 3개만 변경, 별도 Draft로 그대로 보존.
- 직전 Draft [#4040](https://github.com/icefoxtail/AP------/pull/4040): HEAD `67c58952660aedc6c839d7aaa1daa7756ef0d823`, 매산고·제일고 42문항/84축 감사 3파일의 원격 SHA 3/3 일치 재확인; 기준 커밋 대비 `git diff --check`와 독립 임시 index의 `git diff --cached --check` 모두 PASS. JS `node --check` 2/2 PASS. 공식 plan 0이므로 lint 0/0 N/A. 실제 기존 SVG 전수 수학 표식 패리티와 일부 관련 테스트가 미완료라 #4040은 Draft 유지, ready·merge NOT_RUN.
- 적용 지침: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{common,visual-svg,typebank-figure-plan-execution,outcome-method-review,git-evidence}.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `set-diagram-figure-v1` MAPPING 및 4열 대응도 계약. 레거시 _plans나 다른 학기 stem과 혼합하지 않는다.

## 문항별 P/S 독립 감사 및 수학 검산

| 시험지 | 문항/P·S축 | P KEEP | S KEEP | P EXEMPT | S EXEMPT | 공식 plan 변경 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2022 팔마고 | 22/44 | 2 | 13 | 20 | 9 | 0 |
| 2022 효천고 | 22/44 | 3 | 13 | 19 | 9 | 기존 q19-S 수정 1 |
| **합계** | **44/88** | **5** | **26** | **39** | **18** | **신규 0, 수정 1** |

- 문항별 두 축의 별개 이유·간단 독립 수학 계산은 `production/plans/22_팔마고_2학기_중간_고1_기출/VISUAL_AUDIT.md` 및 `production/plans/22_효천고_2학기_중간_고1_기출/VISUAL_AUDIT.md`에 **각 22행/44축** 기록. 합계 KEEP 31, EXEMPT 57. 기존 SVG가 있다는 사실만으로 정적 패리티 PASS 처리하지 않았다.
- 주요 별도 검산: 팔마 q03 `a<3`, q07 최소·최대 교집합 2/12, q12 면적 5, q17 세 근 합 −20/3, q18 격자점 8, q19 전사 조건 a∈{1,5,6,7}, q22 고정점 조건 `2≤k<9/4`; 효천 q05 최솟값4, q10 교집합 6/23, q12 대칭차 a=2, q13 반사점 A′(0,5)·B′(5,−2), P/Q 순서와 최솟길이 √74, q17 대칭축 6+2, q19 함수 f≡2·g=id·h=(3,2,1), q21 좌표변환 (u,v)→(v−1,3−u), q22 유일값 a=5. 기존 PNG에 의존한 형상 판단은 원문 실물 검증 부채로 구분.
- 기존 자산은 GitHub 본문에서 **전체 59/59 읽기**: 직전 매산고·제일고 28, 이번 팔마고·효천고 31. 모두 양의 길이, PNG 8개는 시그니처, SVG 51개는 루트·title·desc·role 문자열 확인. 인용 속 수치·좌표가 실제 아웃라인 경로에 전부 그려졌는지의 독립 `DRAWN_FEATURE_PARITY`는 **EVIDENCE_DEBT / NOT_RUN**. 로컬 sparse checkout에는 대상 이미지가 없고 GitHub의 SVG는 다수 글자가 path outline이므로 단순 SVG 텍스트 검사는 패리티 증명이 아니다.
- **효천고 q13-S STATIC_PARTIAL / OPEN** 유지. 기존 해설 SVG의 수학 결론 √74 자체는 계산과 일치하나, 정적 표식 전체 보존은 완료라고 하지 않는다. #956 및 다른 OPEN/ENGINE_CAPABILITY_PENDING·Draft·타 작업은 무변경.

## 공식 q19-S plan 보완과 검증 한계

- 정확한 기존 파일 `production/plans/22_효천고_2학기_중간_고1_기출/q19-solution.plan.json`을 보완: 원문 연속 33자 `sourceQuote` = “세 함수 $f$, $g$, $h$가 각각 상수함수, 항등함수” (현행 q19 content 포함 확인); 가상 `PRESERVED_ARCHIVE_BANK`를 실제 `diagram`으로 고쳐 sourceConditions 3/3 mappedTo 실재 필드 일치.
- capability `set-diagram-figure-v1` / MAPPING / columns 4개·arrows 9개·arrowGroups f/g/h 3개·highlightPaths 1개, 기존 `newVisualInformation` 5개 보존. f(1,2,3)=(2,2,2), g=(1,2,3), h=(3,2,1)로 원문에서 독립 계산해 화살표 9개 전부와 대조. 정답 6은 해설용에만 존재하며 문제용 plan 없음. `diagram` 매핑은 AUTHOR_GUIDE §3-12의 실재 계약 필드.
- 허용된 로컬 main 체크아웃 `/workspace/scratch/e3873dd6f028/ap-h1-plan`은 Git 연결·Node/npm/Python 존재, 작업트리 clean. 그러나 sparse checkout에서 필요한 `archive/tools/pipeline-core/canonical.mjs`와 대상 SVG/PNG가 누락됐고 외부 `git ls-remote`는 Proxy CONNECT aborted. 거절·차단된 부분 체크아웃 복원을 반복하지 않았다.
- 저장소 공식 `plan-lint.cjs --shallow --json` 및 full 호출은 기존 q19 plan에서도 모두 `ERR_MODULE_NOT_FOUND: pipeline-core/canonical.mjs`로 **ENV_BLOCKED(각 exit 2)**. 수정 후 실제 공식 lint PASS 아님. 따라서 새 q19 plan의 `planLintShallow/Full`은 **NOT_RUN / ENV_BLOCKED**, `DRAWN_FEATURE_PARITY`는 **STATIC_PARTIAL / 검사 미완료**.
- 비렌더 테스트: `tests/svg-accessibility.test.cjs`의 접근성 9/9 PASS, `tests/geometry-solution-image-scale.test.js`의 publisher 항목 2 PASS / geometry module import 항목 4 ENV_BLOCKED (`canonical.mjs` 누락), 총 15건 중 11 통과·4 환경 차단. 기존 JS 4/4 `node --check` PASS. 테스트 완화·의존성 대체·Chromium 구동 없음.
- 이 브랜치의 GitHub compare는 감사서 3개 추가·기존 q19-S plan 1개 수정, **정확히 4경로**만 확인했고 GitHub readback은 **4/4 EXACT MATCH**다. 새 브랜치의 로컬 Git checkout이 없어 이 브랜치의 `git diff --check`·`git diff --cached --check`는 **NOT_RUN** (#4040에서 실행한 diff PASS와 구분). 공식 lint·정적 패리티·의존 테스트가 미완료이므로 ready 전환 및 병합·main blob SHA 확인 **NOT_RUN**. Draft 보존과 운영 품질 완료는 분리.

## 금지 작업과 후속

- Chromium 의존 테스트, 엔진 개발·수정, 렌더·복구, SVG/PNG 생성·교체, JS 이미지 연결, 학생 화면·390px·A4·인쇄·출고·배포 검증 모두 **사용자 금지 / NOT_RUN**.
- 먼저 허용된 **완전한** 작업용 Git 체크아웃+공식 의존성에서 #4040과 이번 Draft의 공식 shallow/full lint·관련 Node 비렌더 테스트·독립 SVG XML/정적 DRAWN_FEATURE_PARITY·git diff/cached diff를 재실행하고 q13-S OPEN을 유지해 수학 표식이 맞는지 판정한다. 기존 거절·취소 접근은 재시도하지 않는다. 게이트 충족 시에만 각 PR을 정상 전환·병합하고 파일별 원격 main blob SHA를 확인한다.
- 다음 후보는 **2023 강남여고·금당고 고1 2학기 중간 기출 정확히 두 시험지**: `23_강남여고_2학기_중간_고1_기출.js` 24문항/48축 (P PNG 5, S SVG 13; blob `4177f98d50338dd052c2cd9ed9d35ecaf0454d72`) + `23_금당고_2학기_중간_고1_기출.js` 21문항/42축 (P PNG 2, S SVG 12; blob `72268c03b007613546ac85a0cbd94fdb4070423`). **45문항/90축 예상**, 현재 main의 두 JS 원격 SHA 일치, 정확 stem의 기존 공식 VISUAL_AUDIT 0, 조사한 199건 열린 PR의 정확 stem 직접 충돌 0. 2022 순천여고는 이미 #4037에서 완료되어 재선정 금지, 2022 순천고 exact JS는 존재하지 않음; 23 매산여고는 #1985 경로 직접 충돌로 제외. 착수 전 다시 최신 main·열린 PR·plan 재대조. 직전 #4040/이번 Draft 및 다른 OPEN을 재작업하지 않는다.
