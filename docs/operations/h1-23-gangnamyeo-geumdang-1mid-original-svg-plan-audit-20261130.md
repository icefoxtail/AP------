# 고1 기출 SVG production PLAN_ONLY — 2023 강남여고·금당고 1학기 중간 (2026-11-30)

## 범위·선정과 충돌 확인

- 정확히 두 시험지: `archive/exams/original/high/h1/1mid/23_강남여고_1학기_중간_고1_기출.js`와 `23_금당고_1학기_중간_고1_기출.js`. 직전 2024 한영고·효천고 PR #3918은 재작업하지 않았다.
- 시작 fresh `origin/main` = `7ee1e998f1bf3708a836f0afcd9217fb03a62055`. 두 JS 모두 존재하고 기존 공식 `production/plans/<stem>/` 폴더 및 해당 운영 감사서는 시작 시 **없었다**. 별도 레거시 계획을 공식 plan으로 혼동하지 않았다.
- GitHub 열린 PR 185건의 **변경 파일 목록 184건 조회 성공**, 열거 경로 3,959개 / 고유 3,787개. **#956은 GitHub API 422(diff 생성 시간 초과)**여서 파일 목록 `EVIDENCE_DEBT`; 전체 185/185 확인·무충돌이라고 주장하지 않는다.
- 조회 가능한 184건에서 두 대상 JS·기존 SVG/PNG·이번 공식 plan·VISUAL_AUDIT·감사서와 **동일 경로 변경 0건**. PR #1405의 두 시험지 `archive/data/item-4slot/.../*.4slot.json`은 별도 메타 경로이며 이번 변경 파일과 겹치지 않는다. 본 PR은 그 파일을 쓰지 않는다.
- 적용 정본: 루트 및 `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`와 현행 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 실제 capability 계약. 루트 저장소 `main`을 보존하고 별도 작업 worktree에서 신규 파일만 작성.

## 전 문항 P/S 독립 판정과 기존 그림

| 시험지 | 문항 | P 감사 | S 감사 | 연결 문제 PNG | 연결 해설 SVG | 신규 제작 plan | 문항별 근거 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 강남여고 | 25 | 25 | 25 | 3 (q17,19,20) | 7 (q05,06,13,17,19,20,23) | 0 | `production/plans/23_강남여고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| 금당고 | 21 | 21 | 21 | 1 (q12) | 5 (q06,15,17,20,21) | 1 (q12-S) | `production/plans/23_금당고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| **합계** | **46** | **46** | **46** | **4** | **12** | **1** | **92축** |

- 두 시험지 각각 id 1부터 마지막 문항까지 연속, `standardCourse=수학(상)` **46/46**. P/S 축을 개별 수학·교육적 의미로 검토한 신규 제작 결과는 **REQUIRED 0 / BENEFICIAL 1 / EXEMPT 91 / BLOCKED 0**. 기존 연결 그림이 있는 축의 EXEMPT는 **추가 그림 면제**이며 기존 자산의 부정이 아니다.
- 연결 파일 **16/16 존재**, 해설 SVG **12/12 XML 파싱·`<title>`·`<desc>` 존재**. 미연결 옛 SVG 2개의 메타데이터가 없지만 대상은 학생에게 연결된 v2이며 기존 파일은 수정하지 않는다.
- 실제 PNG q12 금당, q17·19·20 강남 4장을 직접 열어 원문상의 점 이름·함수 개형·관계가 현행 JS와 일치하는지 확인. 기존 해설 SVG는 코드에서 표현한 식·caption·꼭짓점·교점·접선·면적의 의미를 정적으로 대조했다. **렌더 후 배치, 글자 크기, 실제 화소 패리티는 보지 않았다.**
- 전 문항의 수학 검산은 각각의 VISUAL_AUDIT 마지막 열에 식·근·값으로 남겼다. 별도 SymPy 재계산으로 대표적인 서로 다른 인수분해·판별식·근·최대넓이·최솟값 **11/11 PASS**를 확인했다. 나머지 계산은 문항별 직접 전개/대입/경계 경우분리로 검토했다. `sourcePdfPath`가 Windows 경로인 원본은 이 환경에서 재열람하지 못했으며, 사용자가 요구한 원문 비교 범위는 현행 JS와 저장소 연결 PNG/SVG를 사용했다.

## 신규 금당고 q12-S 공식 plan과 독립 정적 패리티

- 경로: `archive/tools/geometry-equation/production/plans/23_금당고_1학기_중간_고1_기출/q12-solution.plan.json`. 기존 q12 문제 PNG는 보존. 이 계획은 **해설용**이므로 현행 정답 `k=3`을 수치 예시로 넣어도 문제의 정답 선공개가 아니다.
- 풀이: 교점 `x²=2x+k` ⇒ `x=1±√(1+k)`. 세로 사다리꼴의 넓이 `2(k+2)√(1+k)=20`. 자연수 `k` 가운데 `3`을 대입하면 `2·5·2=20`. 교점 `B(−1,1),A(3,9)`, 수선의 발 `C(−1,0),D(3,0)`. BC=1, AD=9, CD=4 ⇒ 넓이 `(1+9)·4/2=20`.
- `multi-curve-figure-v1`로 포물선·직선의 정확한 계수, 교점과 면적 사다리꼴을 선언. `polygons.fill=LIGHT`는 **넓이가 수학적 대상**인 경우에 한해 사용했다. 기존 PNG는 `k`를 변수로 보여 주므로 새로운 해설은 정수해의 교점 위치·넓이 산출 길이를 추가한다(`newVisualInformation`).
- `sourceQuote`는 q12 발문에서 복사한 연속 **21자**(문항 문자열 포함 확인). 이 capability는 해당 필드를 가진 그래프 plan을 공식 lint에서 받아들였다. `sourceConditions[].mappedTo`는 `graphPlan.curves/overlays`의 실제 JSON 경로 **8/8 유효**. `newVisualInformation` **2/2 실질 내용 존재**. 정적 DRAWN_FEATURE_PARITY(곡선 2·교점 2·수선발 2·평행 수직변 2·간격 4·넓이 20)는 독립 계산과 plan 데이터의 일치로 검증했다.
- 도형 수치 검산과 plan-lint는 **소스/구조** 검사다. 레이아웃 관측·실제 SVG 파일 생성 및 학생 시각 검증을 대체하지 않는다.

## 검사·보존·종료 상태

- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <q12-S>`: **OK 1 / FAIL 0 / SKIP 0**.
- 공식 `PYTHONPATH=archive/tools/geometry-equation node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <q12-S>` full: **OK 1 / FAIL 0 / SKIP 0**. sha256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`인 기존 잠금 한글 폰트와 저장소 정본 MathJax 의존성을 **읽기 전용 외부 캐시로 지정**해 실행했다. 처음 부분 체크아웃에서 의존 모듈·폰트가 누락되어 lint가 실패한 시도는 작업환경 복원 후 정상 재실행한 것이며 테스트를 완화하지 않았다.
- `sourceQuote` 원문 연속성·21자, `sourceConditions[].mappedTo` 실재 **8/8**, `newVisualInformation` **2/2**, 정적 패리티: **PASS**.
- `git diff --check` / `git diff --cached --check`: **PASS / PASS**. 새 파일만 정확히 4개, 193줄 추가. 변경 허용 대상은 이 운영 감사서·두 VISUAL_AUDIT·q12-S 신규 JSON **4개**뿐. 기존 JS·SVG·PNG·엔진·자료·Windows 큐·타 PR 파일은 **미변경**.
- 신규 SVG 렌더·PNG 생성·PC·390px·A4·인쇄·학생 화면·픽셀 패리티: **전부 NOT_RUN (PLAN_ONLY)**. 이 산출물을 학생에게 게시하거나 렌더 품질 PASS로 주장하지 않는다.
- PR, 병합, 원격 `main`의 파일별 blob SHA: **PENDING**. 검증·보호 규칙을 만족한 뒤 결과가 확인되면 갱신한다. CI·배포 결과는 별도 상태다.

## 다음 1사이클 인계 후보(이번 범위 밖)

1. `archive/exams/original/high/h1/1mid/23_매산고_1학기_중간_고1_기출.js`
2. `archive/exams/original/high/h1/1mid/23_매산여고_1학기_중간_고1_기출.js`

둘 다 시작 `main`에 존재하며 해당 공식 production plan과 운영 감사는 발견되지 않았다. 조회 성공 PR 중 관련 변경은 #1405의 별도 4-slot 메타뿐이다. 다음 실행 시작 시 fresh `main`·전체 열린 PR 변경 경로·기존 감사·공식 plan을 다시 확인하고, #956의 경로 미확인을 그대로 증거 부채로 남기거나 API가 회복되면 해소한다.
