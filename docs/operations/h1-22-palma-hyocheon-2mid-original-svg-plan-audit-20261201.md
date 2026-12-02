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

- 정확한 기존 파일 `production/plans/22_효천고_2학기_중간_고1_기출/q19-solution.plan.json`의 가상 `PRESERVED_ARCHIVE_BANK`를 실제 `diagram`으로 고쳐 sourceConditions 3/3 `mappedTo` 실재 필드 일치. 원문 연속 33자 “세 함수 $f$, $g$, $h$가 각각 상수함수, 항등함수”는 현행 q19 발문에 존재하며 `sourceConditions.condition`에도 보존됐다. 초기 보완 때 추가한 최상위 `sourceQuote`는 해당 capability가 허용하지 않아 후속 계약 검증에서 제거했다.
- capability `set-diagram-figure-v1` / MAPPING / columns 4개·arrows 9개·arrowGroups f/g/h 3개·highlightPaths 1개, 기존 `newVisualInformation` 5개 보존. f(1,2,3)=(2,2,2), g=(1,2,3), h=(3,2,1)로 원문에서 독립 계산해 화살표 9개 전부와 대조. 정답 6은 해설용에만 존재하며 문제용 plan 없음. `diagram` 매핑은 AUTHOR_GUIDE §3-12의 실재 계약 필드.
- 허용된 로컬 main 체크아웃 `/workspace/scratch/e3873dd6f028/ap-h1-plan`은 Git 연결·Node/npm/Python 존재, 작업트리 clean. 그러나 sparse checkout에서 필요한 `archive/tools/pipeline-core/canonical.mjs`와 대상 SVG/PNG가 누락됐고 외부 `git ls-remote`는 Proxy CONNECT aborted. 거절·차단된 부분 체크아웃 복원을 반복하지 않았다.
- 저장소 공식 `plan-lint.cjs --shallow --json` 및 full 호출은 기존 q19 plan에서도 모두 `ERR_MODULE_NOT_FOUND: pipeline-core/canonical.mjs`로 **ENV_BLOCKED(각 exit 2)**. 수정 후 실제 공식 lint PASS 아님. 따라서 새 q19 plan의 `planLintShallow/Full`은 **NOT_RUN / ENV_BLOCKED**, `DRAWN_FEATURE_PARITY`는 **STATIC_PARTIAL / 검사 미완료**.
- 비렌더 테스트: `tests/svg-accessibility.test.cjs`의 접근성 9/9 PASS, `tests/geometry-solution-image-scale.test.js`의 publisher 항목 2 PASS / geometry module import 항목 4 ENV_BLOCKED (`canonical.mjs` 누락), 총 15건 중 11 통과·4 환경 차단. 기존 JS 4/4 `node --check` PASS. 테스트 완화·의존성 대체·Chromium 구동 없음.
- 이 브랜치의 GitHub compare는 감사서 3개 추가·기존 q19-S plan 1개 수정, **정확히 4경로**만 확인했고 GitHub readback은 **4/4 EXACT MATCH**다. 새 브랜치의 로컬 Git checkout이 없어 이 브랜치의 `git diff --check`·`git diff --cached --check`는 **NOT_RUN** (#4040에서 실행한 diff PASS와 구분). 공식 lint·정적 패리티·의존 테스트가 미완료이므로 ready 전환 및 병합·main blob SHA 확인 **NOT_RUN**. Draft 보존과 운영 품질 완료는 분리.

## 금지 작업과 후속

- Chromium 의존 테스트, 엔진 개발·수정, 렌더·복구, SVG/PNG 생성·교체, JS 이미지 연결, 학생 화면·390px·A4·인쇄·출고·배포 검증 모두 **사용자 금지 / NOT_RUN**.
- 먼저 허용된 **완전한** 작업용 Git 체크아웃+공식 의존성에서 #4040과 이번 Draft의 공식 shallow/full lint·관련 Node 비렌더 테스트·독립 SVG XML/정적 DRAWN_FEATURE_PARITY·git diff/cached diff를 재실행하고 q13-S OPEN을 유지해 수학 표식이 맞는지 판정한다. 기존 거절·취소 접근은 재시도하지 않는다. 게이트 충족 시에만 각 PR을 정상 전환·병합하고 파일별 원격 main blob SHA를 확인한다.
- 다음 후보는 **2023 강남여고·금당고 고1 2학기 중간 기출 정확히 두 시험지**: `23_강남여고_2학기_중간_고1_기출.js` 24문항/48축 (P PNG 5, S SVG 13; blob `4177f98d50338dd052c2cd9ed9d35ecaf0454d72`) + `23_금당고_2학기_중간_고1_기출.js` 21문항/42축 (P PNG 2, S SVG 12; blob `72268c03b007613546ac85a0cbd94fdb4070423`). **45문항/90축 예상**, 현재 main의 두 JS 원격 SHA 일치, 정확 stem의 기존 공식 VISUAL_AUDIT 0, 조사한 199건 열린 PR의 정확 stem 직접 충돌 0. 2022 순천여고는 이미 #4037에서 완료되어 재선정 금지, 2022 순천고 exact JS는 존재하지 않음; 23 매산여고는 #1985 경로 직접 충돌로 제외. 착수 전 다시 최신 main·열린 PR·plan 재대조. 직전 #4040/이번 Draft 및 다른 OPEN을 재작업하지 않는다.


## 후속 원격 정적 재검토 — 2026-12-01

- 확인된 최신 `main` `e47cd34a4628799f0e0b0ba16810d44934118016`: 이 PR 기준점 이후 2커밋·54경로 중 본 PR 4경로와 직접 중복 0. 기존 #956 `EVIDENCE_DEBT / OPEN`과 다른 Draft는 그대로 보존한다.
- 두 현행 JS 각 22개와 감사표 22+22행, P/S **88축 전체**의 `KEEP` 31·`EXEMPT` 57을 실제 `image`/`solutionImage` 연결과 재대조했다. **분류-연결 불일치 0/88**. 팔마고 JS는 유효한 JS이나 중간에 후행 쉼표가 있어 엄격 JSON 추출만 실패하므로, 읽기 전용 메모리 사본에서 쉼표를 정리해 수량을 확인했다. 원본 JS 변경 없음.
- 효천고 q19-S `set-diagram-figure-v1` MAPPING의 현행 `AUTHOR_GUIDE.md` 해당 절과 현행 발문을 재대조했다. 초기 `sourceQuote`의 원문 연속성은 **33자 일치**했지만 최상위 키 허용 여부는 당시 확인하지 못했다(아래 후속 교정 참고). `sourceConditions.mappedTo` **3/3 `diagram`**, `newVisualInformation` 5개, 4열·9화살표·f/g/h 3그룹·강조경로 2→2→2→2 모두 정적 구조 검사에서 불일치 0. 별도 수학 검산은 f=(2,2,2), g=(1,2,3), h=(3,2,1), 합 6; 원문·plan·정답 일치. **이 결과를 공식 lint나 렌더 패리티 PASS로 확대하지 않는다.**
- 효천고 q13-S 기존 자산 `q13-solution-v2.svg` (blob `521ff03ddef17c85cd2d81939cb4edc5b86a12fa`)의 circle 좌표를 SVG 축 원점·동일단위 눈금에 따라 역산했다. A(4,3), B(5,2), A′(0,5), B′(5,−2), P(25/17,50/17), Q(25/7,0), H(2,4), F(5,0), O(0,0)의 **9/9 수치 위치가 오차 10⁻⁶ 미만**으로 발문·해설과 일치. 그러나 아웃라인 글자·선·직각 표식 전체 및 실물 시각 비교가 미완료이므로 q13-S **STATIC_PARTIAL / OPEN 유지**; 독립 전체 `DRAWN_FEATURE_PARITY`는 **NOT_RUN**.
- PR 패치 4파일의 추가 행 113개 말미 공백 0은 **비공식 문자열 검사**. 공식 `git diff --check`·`git diff --cached --check`는 새 브랜치에서 **NOT_RUN**. 로컬 기본 작업 디렉터리에 Git 저장소가 없고, 확인된 별도 중등 sparse 체크아웃에는 고1 소스 및 `archive/tools/pipeline-core/canonical.mjs`가 없어 정상 공식 호출 불가. 현재 GitHub main에는 정본 `canonical.mjs`가 존재하지만 로컬 정식 체크아웃·공식 의존성은 **미확보**. 거절·취소 접근은 반복·우회하지 않았다.
- 공식 q19-S shallow/full lint, 관련 Node 비렌더 테스트의 미완료 4항목은 **ENV_BLOCKED / NOT_RUN** 유지. ready 전환·병합·main 원격 SHA는 게이트 미충족으로 **NOT_RUN**. Chromium 의존 테스트, 엔진·렌더·SVG/PNG·JS 연결·학생 화면·인쇄·배포는 사용자 금지 **NOT_RUN**.

## 후속 capability 계약 검증·정적 교정 — 2026-12-01

- q19-S 기존 Git blob `ab3364bb9344221f1b0d728d2e9dbdcfb351c782`을 별도 읽기용 임시 파일로 정확히 재구성(`git hash-object` 동일). 공식 `plan-lint.cjs`를 보유한 **기존 다른 라인의 읽기 전용 sparse 워크트리**에서 원본 그대로 shallow/full 각각 1/1 `FAIL: SET_DIAGRAM_PLAN_INVALID` (exit 1). 이 워크트리의 엔진은 현재 PR HEAD와 동일하지 않으므로 **현재 버전의 공식 PASS/FAIL로 주장하지 않는다**.
- 근본 원인: 해당 capability의 현행 `production/set-diagram-v1.mjs`의 `PLAIN_KEYS`는 `capability,diagram,caption,sourceConditions,newVisualInformation,accessibilityDescription`만 허용한다. 현행 `plan-lint.cjs`는 이를 호출하면서 `sourceQuote`를 제거하지 않는다. 따라서 `sourceQuote`는 `set-diagram-figure-v1` 단독 plan의 유효 최상위 키가 아니다. `AUTHOR_GUIDE.md` §3-12의 공식 예시도 이를 쓰지 않는다.
- `sourceQuote` 최상위 필드 **1개만 제거**하고 원문 전체 `sourceConditions.condition`, `mappedTo` 3/3, `newVisualInformation` 5/5, 4열·9화살표·3그룹·강조경로 및 캡션은 보존했다. 동일한 오래된 공식 도구로 수정 전 `FAIL/FAIL` → 수정안 shallow/full `OK/OK` (exit 0) 진단. 현재 버전의 실제 `shallow/full lint`와 관련 비렌더 테스트는 여전히 **ENV_BLOCKED / NOT_RUN**: 현재 정확 HEAD의 완전한 승인 작업용 체크아웃이 없고 관련 테스트/이미지 및 정식 의존성이 sparse 누락이다. 다른 라인의 워크트리 수정·체크아웃 복원·거절 접근 재시도 없음.
- 수학 독립 열거: f 상수함수 3가지와 h의 일대일대응 6가지를 조건에 넣어 유일하게 f≡2, g=id, h=(3,2,1), 값 6. 대응도 9/9 화살표 일치. P/S 총 88축 기존 감사·그림 링크는 무변경; 효천고 q13-S `STATIC_PARTIAL / OPEN`, 전체 SVG 실물 표식 `DRAWN_FEATURE_PARITY` **NOT_RUN**, #956 `EVIDENCE_DEBT / OPEN` 유지.
- #4040은 신규 실행형 plan 0개라 공식 plan lint 대상 **0/0 N/A**, 관련 비렌더/전체 SVG 정적 패리티 및 두 Draft의 HEAD 기반 `git diff --check`/`--cached --check`는 적합한 checkout 부재로 **NOT_RUN**. GitHub PR diff 텍스트의 말미 공백 검사만 비공식으로 수행한다. 두 PR은 추가 공식 게이트 완료 전 **Draft 유지 / 병합 NOT_RUN**. 금지된 Chromium·엔진·렌더·이미지 생성·JS 연결·화면·인쇄·배포는 전부 **NOT_RUN**.

## 후속 네 JS 정확 blob 문법·최신 diff 확인 — 2026-12-01

- 2022 매산고·제일고·팔마고·효천고 원본 JS를 GitHub에서 별도 임시 읽기용 파일로 옮긴 뒤 `git hash-object`로 `aca3fa5c25f011483a1be4fbac086e2eda38a857`, `01816b2aff73e64d5f8f1ca75c0c7ec6af189d9a`, `326d36fd5e08020029a86e09fb3dbb5394cd0f29`, `20dc094ef8d1dd0d141a8e6d4173eefe35332cae` **4/4 정확 일치**, `node --check` **4/4 PASS**. 문법 검사이며 비렌더 저장소 테스트의 대체가 아니다.
- 네 원본 총 **86문항/172 P/S축**과 각 `VISUAL_AUDIT.md`의 86행을 다시 파싱해 `KEEP`·`EXEMPT`와 실제 `image`·`solutionImage` 링크 불일치 **0/172**. 두 Draft의 새 그림이나 전체 SVG 실물 정적 `DRAWN_FEATURE_PARITY` PASS가 아니다.
- 최신 GitHub `main` `da583b4cc7612d3474f4d01f072f9996395125df` 대비 본 Draft 분기 상태 `diverged`, PR diff 변경 경로 4개. 이번 교정 이후 PR diff의 추가 130행·삭제 1행, 추가행 말미 공백 및 충돌 표식 각 0인 **비공식 문자열 검토**. 정확 HEAD의 공식 `git diff --check`와 `--cached --check`는 여전히 **NOT_RUN**; 브랜치가 있는 현행 버전 전체 작업용 체크아웃을 확보하지 못했다. 관련 의존 테스트·SVG 전수 패리티 및 금지 검사는 앞 절의 **NOT_RUN** 유지.

## 2026-12-01 현행 원격 plan–SVG 표식 패리티 및 접근성 보완

- 현행 원격 `main` `f7c60115986f240504ca54d54bdc2d8d6384c982`, 검토 시작 Draft HEAD `146b6713478b5b0731a7af86a302f9b860d3e04c`. 두 PR은 Draft·미병합. `main` 분기점 이후 비교 API는 파일 목록 300개 상한에 도달했으므로 전체 경로 무충돌로 단정하지 않는다. #956은 별도 `EVIDENCE_DEBT / OPEN`.
- q19-S 기존 연결 SVG `archive/assets/images/22_효천고_2학기_중간_고1_기출/q19-solution.svg` (원격 blob `679269a04d89ffff65a631a5f66134bf0b615c95`)를 원격 읽기 전용으로 파싱했다. plan의 4열 X·원소 라벨 12/12, f/g/h 그룹 이름 3/3, 9개 화살표의 시작·도착 열/원소 인덱스 **9/9 일치**, 강조 경로의 화살표 인덱스 **1·4·7 일치**. 원격 SVG의 root `role="img"`, 빈 값이 아닌 `title`·`desc`도 확인. 이는 해당 SVG의 `data-*` 표식에 대한 정적 구조 비교이며 XML 전용 파서, 좌표·충돌·색칠·픽셀 전체 검증이 아니다.
- q19-S plan에는 발문과 일치하는 `sourceConditions.condition` 전체를 유지했고 최상위 `sourceQuote`는 없다. `mappedTo` 3/3은 실재 `diagram`에 연결되며 `newVisualInformation` 5개, 4열/9화살표와 수학적으로 유일한 `f≡2, g=id, h=(3,2,1)` 및 값 6을 재검토했다.
- 개선: 허용된 `accessibilityDescription`을 **q19-S 기존 plan에만 추가**해 단순한 '두 집합의 원소 사이' 설명보다 실제 네 열·세 함수·강조 경로를 구체적으로 안내한다. 현재 원본 SVG/JS는 건드리지 않았으며 이번 plan 수정이 학생 화면에 반영됐다고 주장하지 않는다.
- 로컬 중등 WIP 체크아웃 두 곳의 `plan-lint.cjs`, `set-diagram-v1.mjs`, `canonical.mjs`, `AUTHOR_GUIDE.md` blob은 현재 main과 같지만 **`production/phase2.mjs`는 구버전 `5dda4d0b68a6529740312c3f5aa151f6e38b2c9e` vs main `581f9555a864bdf51c8142a2533ef589bf08c420`로 다름**. 두 작업트리는 타 WIP이므로 읽기만 했고 복원·수정·기존 거절 접근 재시도 없음. 이 환경을 현행 완전한 공식 실행 환경이라고 인정하지 않는다.
- 정확한 갱신 HEAD의 현행 공식 shallow/full lint, 관련 Node 비렌더 테스트, 전 SVG XML/기하 정적 `DRAWN_FEATURE_PARITY`, `git diff --check` 및 `git diff --cached --check`는 **ENV_BLOCKED / NOT_RUN**. 미리 있던 다른 버전 lint `OK/OK`는 이 PR의 현행 PASS가 아니다. CI는 확인 시 대기 상태이며 정상 Ready/merge/main blob SHA 검사는 보류. 효천고 q13-S `STATIC_PARTIAL / OPEN`, 다른 Draft/WIP, #956 보존. Chromium·엔진·렌더/복구·SVG/PNG 생성·JS 연결·학생 화면·인쇄·배포는 **금지 / NOT_RUN**.
