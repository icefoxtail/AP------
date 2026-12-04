# 고1 기출 SVG production PLAN_ONLY — 2023 매산고·매산여고 1학기 중간 (2026-11-30)

## 1. 범위·최신 정본·충돌

- **정확히 두 시험지**: `archive/exams/original/high/h1/1mid/23_매산고_1학기_중간_고1_기출.js`와 `23_매산여고_1학기_중간_고1_기출.js`. 직전 PR #3920(2023 강남여고·금당고) 병합을 확인하고 재작업하지 않았다.
- 착수 fresh `origin/main` = `a41c158897078fa910976f48083e3f94a7ac2e91`. 두 시험지 JS 존재, 공식 `production/plans/<정확한 기출 stem>/` 시작 시 없음, 대상 작업 운영 감사서도 없음. 비슷한 이름의 **유사** 시험지 공식 plan, `*_plans` 레거시, 다른 학기 plan은 재사용·복제하지 않았다.
- GitHub 열린 PR **184건**의 실제 변경 파일 목록 **183건 조회 성공**, 열거 경로 **3,956개**, 고유 **3,784개**. PR #956은 API 422 (`Sorry, this diff is taking too long to generate`, `not_available`)로 파일 목록 재조회 실패 ⇒ **EVIDENCE_DEBT 1건**. 확인되지 않은 #956까지 포함한 전수 무충돌은 주장하지 않는다.
- 조회된 183건의 두 JS, 기존 연결 SVG/PNG, 공식 대상 plan/`VISUAL_AUDIT` 및 이 운영 문서와 **동일 파일 경로 충돌 0건**. 열린 #1405에는 해당 두 시험지의 `archive/data/item-4slot/original/high/h1/1mid/*.4slot.json` **2개**가 있으나 **4-slot 메타는 공식 production plan과 다른 저장 경로·책임 범위**이다. 본 변경에는 포함하지 않았다.
- 읽은 정본: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(구현 계약 본문 포함). 루트 `main` 체크아웃은 편집하지 않았고 독립 worktree 브랜치에서 신규 파일만 작성.

## 2. 전체 P/S 독립 감사와 기존 자산

| 시험지 | 현행 문항 | P 독립 판정 | S 독립 판정 | 연결 문제 PNG | 연결 해설 SVG | 신규 공식 제작 plan | 상세 증거 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 매산고 | 20 | 20 | 20 | 1 (q10) | 4 (q10,12,16,20) | 0 | `production/plans/23_매산고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| 매산여고 | 23 | 23 | 23 | 1 (q13) | 6 (q11,12,13,14,18,23) | 1 (q23-S) | `production/plans/23_매산여고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| **총합** | **43** | **43** | **43** | **2** | **10** | **1** | **86축** |

- 두 JS 모두 id 1부터 마지막까지 연속, `standardCourse=공통수학1` **43/43**. 기존 연결 자산 **12/12 존재**. SVG **10/10** XML 파싱·`title`·`desc`·엔진 서명 확인. 구 SVG 및 미연결 이미지도 보존; 연결본과 섞어 개수 부풀리지 않았다.
- 실제 PNG 2개를 열람해 매산고 q10 정사각형·칸막이·외곽 직사각형, 매산여고 q13 두 포물선과 교점 P·Q 및 꼭짓점 Q의 위치를 현행 발문과 확인했다. 기존 해설 SVG의 제목/표식/기존 수학 관계를 **정적 코드/메타**로 대조했다. 새로운 SVG를 렌더하거나 기존 SVG의 화소·배치·가독성을 재판정하지 않았다.
- 각 시험지 `VISUAL_AUDIT`의 qid별 43개 행에 **P와 S의 서로 다른 근거 및 식·근·정답의 계산**을 남겼다. 추가 제작 기준 **REQUIRED 0 / BENEFICIAL 1 / EXEMPT 85 / BLOCKED 0**. `EXEMPT`는 기존 연결 SVG가 필요한 축에 이미 있거나 풀이가 순수 대수 계산이어서 **새** SVG를 제작하지 않는 판정이다.
- 별도 SymPy 독립 검산 **22/22 PASS**: 다항식 전개·인수분해, 접선 면적비, 그래프 극값, 이차 교점·중근, q23에서 `m=3`, `2√2`, `11/3`, `−3`, `4`의 교점 개수를 실제 함수의 조각 정의역으로 세었다. 다른 qid는 상세 판정표에 계산 대입·인수·비에타·주기·예외 경우를 직접 기록했다. 원본 PDF가 로컬에 별도 확인되지 않아 **source PDF 직접 재열람은 NOT_RUN**이며 현행 JS와 연결 PNG/SVG를 기준으로 검수했다.

## 3. 매산여고 q23 해설 보강의 수학·원문·엔진 대응

- 신규 파일: `archive/tools/geometry-equation/production/plans/23_매산여고_1학기_중간_고1_기출/q23-solution.plan.json`. 기존 q23-S 연결 SVG는 `m=3` 예시(서로 다른 교점 **4개**)인데 문제는 **교점 3개**인 m의 모든 값을 묻는다. 본문과 독립 검산에서는 `m=2√2`와 `m=11/3`의 두 경계를 확정했다. 새 공식 plan은 후자의 실제 **3교점**을 그릴 실행 사양으로, 기존 SVG/JS는 바꾸지 않는다.
- `piecewise-polynomial-spike-v1`: 조각 [4,4,1] (바깥 f), [10,0,−1] (안쪽 g), [4,4,1] (바깥 f); 경계 `(−3,1)`, `(1,9)`는 좌우 식에서 일치하고 안쪽 꼭짓점 `(0,10)`이다. `y=(11/3)x+12`와 `f`의 교점은 x=−3,8/3, `g`의 교점은 x=−3,−2/3이다. 열린 안쪽 정의역은 `−3`을 제외해 서로 다른 세 점 x=−3,−2/3,8/3만 남는다. 해설 정답의 곱 `2√2·(11/3)=22√2/3`과 일치한다.
- 문제(P) plan은 작성하지 않았다. 해설의 경계값·교점을 문제 그림으로 옮겨 정답을 선공개하지 않으며, 새 plan의 `sourceQuote`는 **현행 q23 원문 연속 29자**, `sourceConditions[].mappedTo`는 실재 JSON 필드 **7/7**, `newVisualInformation`은 기존 m=3 그림에 없던 정답 경계·중복 교점 제거를 가리키는 **2/2**이다. `accessibilityDescription`은 세 조각과 경계 중복 제외를 설명한다.
- 정적 `DRAWN_FEATURE_PARITY`: 세 조각 다항식 원문 동일, 경계값 두 개 검산, 좌표 3개 원식 대입, 외부 두 근·내부 한 근, 중복점 제외, 풀이 식과 답 일치. **정적 수학·구조 확인이지 신규 그림의 픽셀·라벨 배치 PASS가 아니다.**

## 4. 검사·보존·종료

- 공식 `plan-lint.cjs --shallow` (new plan q23-S): **OK 1 / FAIL 0 / SKIP 0** (`PYTHONPATH=archive/tools/geometry-equation`, 필요한 모듈을 부분 체크아웃에 복원). 초기 불완전 부분 체크아웃에서 발생한 `ERR_MODULE_NOT_FOUND`, 자료 누락 및 `visual_engine` 누락은 plan 오류가 아니라 의존성 미설치였고, 검사를 약화하지 않고 복구했다.
- 공식 full lint: `PYTHONPATH=archive/tools/geometry-equation node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <q23-S>` **OK 1 / FAIL 0 / SKIP 0**. 기존 읽기 전용 외부 캐시의 잠금 한글 폰트 `NotoSansKR.ttf` **SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`** 및 의존성 캐시 경로를 `GEOMETRY_KOREAN_FONT`/`GEOMETRY_NODE_MODULES`로 지정했다. 처음 폰트 파일 누락으로 실패한 시도는 올바른 잠금 자산을 가리키도록 실행 환경을 복원해 재검한 것이다. full lint OK는 렌더·가독성/학생 화면 검증이 아니다.
- `sourceQuote` 연속성과 12~40자 조건: PASS (29자). `mappedTo`: PASS (7/7). `newVisualInformation`: PASS (2/2). 독립 SymPy: PASS (22/22). 정적 parity: PASS.
- `git diff --check` / `git diff --cached --check`: **PASS / PASS**. 신규 **4파일, 183줄 추가**(운영 감사서, 양쪽 VISUAL_AUDIT, 매산여고 q23-S JSON) 이외 수정 없음. 현행 JS·기존 PNG·SVG·공통 엔진·#1405 4-slot·타 PR·Windows 로컬 큐 보존.
- **신규 렌더·SVG/PNG 생성·PC·390px·A4·인쇄·학생 화면·픽셀 패리티: 전부 NOT_RUN (PLAN_ONLY)**. 공식 full lint가 통과하더라도 실제 출력·배포가 완료되었다고 주장하지 않는다. 연결·게시·실물 품질 별도 작업.
- PR 작성/병합, 원격 main 파일별 Git blob SHA: **PENDING**. 실제 완료 단계에서 PR 번호·merge commit 및 파일별 SHA 대조 결과를 보고한다. CI/Pages/실제 배포는 별개 상태다.

## 5. 다음 적격 후보(이번 작업 범위 밖)

1. `archive/exams/original/high/h1/1mid/23_부영여고_1학기_중간_고1_기출.js` — 현재 `main`에 22문항, `standardCourse=수학(상)`, 대응 공식 production plan 및 동일 운영 감사 없음. 열린 조회 성공 PR의 해당 stem 경로는 #1405 **별도 4-slot**뿐.
2. `archive/exams/original/high/h1/1mid/23_순천고_1학기_중간_고1_기출.js` — 현재 `main`에 23문항, `standardCourse=수학(상)`, 대응 공식 production plan 및 동일 운영 감사 없음. 열린 조회 성공 PR의 해당 stem 경로는 #1405 **별도 4-slot**뿐.

두 후보 모두 다음 착수 시 fresh `main`·열린 PR 전체 변경 경로·기존 plan/감사·실제 자산을 **다시** 조회하고 충돌·기완료이면 다른 두 대상으로 교체한다. #956의 API 422를 만능 무충돌 PASS로 바꾸지 않는다.
