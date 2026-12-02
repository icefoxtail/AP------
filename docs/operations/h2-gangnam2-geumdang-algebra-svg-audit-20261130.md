# 고2 유사 SVG production 1사이클 운영 감사 — 2026-11-30

## 결정 및 재작업 금지

- 기준 원격 `main`: `05ebdfafde48b4f87742be8bec64f681863ab5e1`. 직전 금당고 대수 유사2·매산고 기하 유사 #3916은 이미 병합 및 원격 blob 2/2 일치 보고되었으므로 범위에서 제외했다.
- 최초 지정된 2026 강남여고 1학기 중간 고2 대수 유사2(25문항, P/S 50축), 2026 금당고 1학기 중간 고2 대수 유사(21문항, P/S 42축)를 **감사 전용** 2건으로 확정했다.
- 열려 있는 PR 185건의 변경 경로를 조회하여 184건의 파일 목록(3,959개 변경 경로)을 대조했다. PR #956은 GitHub API 422로 목록 확보가 불가해 **EVIDENCE_DEBT**로 남긴다.
- 두 공식 plan 폴더의 원래 생성 계획 및 `DRAWN_FEATURE_PARITY_AUDIT.md`는 열린 **Draft #3362**(head `ec5c7c519cf037133b12a3d4786f6fda0097b975`) 소유다. #3362에서 관리 중인 JSON 22개와 parity 감사서 2개를 이번 PR에서 건드리지 않는다. 다른 선택지의 기존 공식 감사 및 열린 PR과도 중복 작업하지 않는다.
- 실제 변경 경로는 두 신규 `VISUAL_AUDIT.md`와 이 운영 감사서 **3개 텍스트 파일뿐**. JS, SVG, PNG, 공통 엔진, 공식 JSON plan, Windows 큐, #3366·#3368·#3873·#3910 및 그 밖의 PR 파일은 보존한다.

## 읽은 공식 지침과 독립 감사 범위

- 저장소 최신 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, 공통 제작 지침, git 증거/결과 검토/figure-plan 실행 문서, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`를 읽고 조항을 대조했다.
- 현행 두 JS 문항과 해설 총 **46문항 / 92개 P/S 축**을 각기 독립 판정했고, 계산·그래프·도형 표시값을 검산했다. 문제축에서 정답 숫자·해설을 선공개하지 않는 원칙을 적용했다.
- 판정은 강남여고 D 12 / ENGINE_CAPABILITY_PENDING 2 / E 36, 금당고 D 10 / ENGINE_CAPABILITY_PENDING 3 / E 29. D는 Draft 실행형 plan 존재를 뜻할 뿐 **렌더 PASS가 아니다**.
- 원본 강남여고 `q19.png`(blob `1cb3191f1b115806229f2b4d8384b7a671610bee`)와 현행 `q19-problem.svg`를 래스터로 실제 확인했다. 현재 SVG는 주요 호·점·회색 영역을 갖지만 θ 및 r/2 라벨은 빠져 있다.
- 금당고 기출 `q08.png`(blob `6143c401c2ac7b4258e435472119ea168002eb8e`)와 현행 `q08-audit-rework.svg`를 래스터로 실제 확인했다. 문제의 두 점·증가곡선·보조점선은 있으나 현행 SVG에는 불필요한 y=20 눈금이 남아 있다. 기존 q03/q05/q08/q16 해설 SVG 연결은 보존했다.

## Draft #3362 plan 정적 증거 검사

| 지표 | 강남여고 | 금당고 | 합계 |
| --- | ---: | ---: | ---: |
| 기존 실행형 JSON | 12 | 10 | **22** |
| 최상위 sourceQuote 적용 일반 plan | 11 | 9 | **20** |
| 해당 JS 동일 qid에서 정확한 12~40자 연속 인용 | 1 | 5 | **6** |
| sourceQuote 불일치/길이 위반 | 10 | 4 | **14** |
| mappedTo 실제 필드·ID 해석 EVIDENCE_DEBT | 6 | 2 | **8** |
| newVisualInformation 누락 | 0 | 3 | **3** |
| ENGINE_CAPABILITY_PENDING 독립 축 | 2 | 3 | **5** |

- `number-line-figure-v1`인 강남 q25-S와 금당 q19-S의 최상위 `sourceQuote`가 없는 것은 해당 공식 계약상 **정상**이다. 누락 14건에 넣지 않았다.
- 일부 Draft plan에 여전히 필수 실제 그림 정보가 부족하다: 강남 q08-S 곡선 사이 띠, q17-S 직각 표식, 금당 q19-S 겹절댓값 지수곡선 및 3교점, q21-S 두 번째 점 수선. `mappedTo`가 구체 모델 ID인지 또는 의미적 별칭인지 문서만으로 입증되지 않는 경우는 PASS 대신 EVIDENCE_DEBT로 분리했다.
- #3362의 이전 shallow/full lint 22/22 통과 기록은 과거의 엔진 형식 검사다. 이번 정적 출처 계약 및 실물 그림 검증 통과 증거로 승격하지 않는다.

## 이번 환경 실행 로그와 미충족 게이트

- 공식 lint 프로그램: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`. 기존 Draft JSON 22개를 원격 원본과 분리한 **읽기 전용 검사 사본**으로 두고 실행했다. 저장소의 엔진 JS/Python 모듈을 로컬에 복구한 뒤 **shallow 22/22 OK, FAIL 0, SKIP 0, exit 0**. 이 형식 통과는 원문/도판 증거 결함을 면제하지 않는다.
- 동일 22개 대상의 공식 **full lint 실행 결과: OK 2, FAIL 20, SKIP 0, exit 1**. 실패 20건 모두 계획 거절 자체가 아니라 검사 환경에 고정 폰트 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf`가 없어 발생한 `ENOENT`다. 공식 dependency-lock은 특정 폰트 SHA-256(`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`)을 고정하므로 대체 시스템 폰트로 PASS 처리하지 않는다. **이번 사이클의 full lint는 ENV_BLOCKED / NOT_PASS**이며, 과거 #3362의 22/22 통과와 구별한다.
- 실제 공식 `render-plan.mjs`를 금당 q08-P에 호출했으나 부분 체크아웃에서 `construction-archive-capture-v1.mjs` 모듈을 읽지 못해 Node import 단계 `ERR_MODULE_NOT_FOUND`로 종료했다(exit 1). 따로 `/usr/bin/chromium --version`도 실행하여 실제 `/usr/lib/chromium/chromium` 부재(exit 127)를 확인했다. Chrome 경로 또한 차단되어 있다. 기존 SVG의 Inkscape 래스터 확인을 **공식 새 plan 렌더 성공**으로 적지 않는다.
- 학생 화면 390px·PC, A4 페이지, 텍스트/라벨 충돌, 새 plan과 원본 1:1 drawn-feature parity는 **NOT_RUN/NOT_PASS**다. Windows 큐 변경·자동 승인·학생 배포는 없다.
- #3362는 원문 인용과 mappedTo를 해당 PR 내에서 수리하고, missing visual fields 및 5개 엔진 기능 대기를 처리한 후 Chrome 가능한 환경에서 전 JSON을 실제 렌더하여 390px/PC/A4/학생 화면을 확인하기 전까지 병합하면 안 된다.

## 독립 감사의 범위와 다음 인계

- 이 3개 감사 문서는 92축 정적 독립 판정·원본 이미지 비교의 기록으로서만 정상 PR 병합 대상이다. 공식 JSON 22개의 제작 완료를 주장하지 않는다.
- 다음 두 검증 대상(중복 제작 금지): `26_강남여고_1학기_2차_고2_대수_유사`와 `26_금당고_1학기_기말_고2_대수_유사`. 열린 Draft **#3873**의 46문항/92축 감사와 금당 q05-S 추가 plan은 이미 존재한다. 두 건은 **공식 shallow/full lint 복구와 실제 렌더·P/S 학생 패리티 감사**가 다음 단계이며, #3873 및 #3342의 기존 경로와 충돌하는 신규 파일을 만들지 않는다.
- #3366의 31 계획, #3368의 27 JSON, #3910의 3 JSON, #3873의 3파일, Windows 큐는 별도 보존·별도 게이트다.

## 실행 후 검증/병합 사실 기록

- 공식 검사 실행: shallow **22/22 PASS**, full **2 OK / 20 환경 의존성 실패**, 공식 렌더 **모듈 단계 중단**; 390px/PC/A4·학생 화면·실물 parity **NOT_RUN**. 로컬 `git diff --cached --check` PASS, 추가·수정 3개 Markdown만 확인했다.
- PR 번호·정상 병합 SHA·`main`의 파일별 원격 blob SHA는 원격 실행을 마친 후 별도로 갱신한다. 미확인 항목을 성공으로 기록하지 않는다.
