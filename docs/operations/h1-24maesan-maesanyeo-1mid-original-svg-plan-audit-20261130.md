# H1 2024 매산고·매산여고 1학기 중간 기출 SVG production PLAN_ONLY 감사 (2026-11-30)

## 범위·선정 근거

- 시작 기준 `origin/main`: `187c0e7853b2e15c42d2bfc122811636b0aaa5d5`. 직전 PR **#3894 MERGED** 및 이전 2024 강남여고·금당고 작업은 보존·재작업하지 않았다.
- 2024 매산고 `archive/exams/original/high/h1/1mid/24_매산고_1학기_중간_고1_기출.js`: `window.questionBank` **20문항**, `standardCourse=수학(상)` 20개, P 20/S 20축.
- 2024 매산여고 `archive/exams/original/high/h1/1mid/24_매산여고_1학기_중간_고1_기출.js`: **23문항**, `standardCourse=공통수학1` 23개, P 23/S 23축. 파일명 정확히 일치.
- 열린 PR **174건** 제목·본문 조회. 변경 파일은 **173/174건** 전체 페이지 수집해 **3,882경로/고유 3,723경로** 대조했다. **#956** `list_pr_changed_filenames`이 GitHub `422 diff is taking too long`으로 거절되어 1건은 전수 확인 예외다. 별도 REST 첫 페이지 **100파일**은 확인했으나 두 번째 페이지는 동일 오류여서 전체 파일 범위를 알 수 없다. 이 예외를 `무충돌 174/174 PASS`로 표현하지 않는다.
- 두 후보 이름을 포함한 확인 가능 PR 파일은 #1405의 `archive/data/item-4slot/original/high/h1/1mid/<정확한 stem>.4slot.json` **각 1개**뿐이다. 원본 JS·자산·공식 `production/plans/<stem>/`·본 운영 감사서와 **직접 경로 충돌 없음(확인 가능 173건)**. #1405의 4slot·다른 PR·Windows 큐는 변경하지 않는다.
- 최신 `main`에서 두 대상의 공식 plan 폴더·동일한 `VISUAL_AUDIT.md`는 **각 0개**였고, 이 범위의 완료 감사서가 존재하지 않았다. 기존 공식 plan을 삭제·대체·덮어쓴 작업은 0개. 따라서 **정확히 이 두 시험지**를 선택했다.

## 읽은 기준과 독립 원문 검토

- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, 관련 `typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(특히 `polynomial-spike-v1`, `piecewise-polynomial-spike-v1`, `number-line-figure-v1`의 **현재** 허용 필드·오류 계약) 기준으로 작업했다.
- 양쪽 JS의 **43문항 문제 본문·보기·정답·해설을 각각 읽고** 대수 풀이를 검산했다. 감사 대상은 원문 정본의 현행 JS와 참조 그림; 본 사이클은 별도 스캔 PDF와 현행 JS를 화소 단위 OCR 원본 대조했다고 주장하지 않는다.
- 두 시험지의 판정 근거는 각 공식 `VISUAL_AUDIT.md`에 **43행 × P/S 두 독립 열**로 남겼다. 각각의 행에 별도 수학 검산 핵심을 적었다. 합계 **86축 = REQUIRED 0 / BENEFICIAL 2 / EXEMPT 84 / BLOCKED 0**. `EXEMPT`는 해당 P/S축에서 새 SVG가 중복·장식임을 기술적으로 판단한 결과다.
- 연결된 기존 시각자료는 **15/15 참조 경로 실재**: 매산고 문제 PNG q15 1, 해설 SVG q06·q11-v2·q12·q15·q16·q17-v2·q20 7, 매산여고 해설 SVG q10-v2·q11-v2·q15-v2·q16·q18-v2·q22-v2·q23-v2 7. 다른 버전의 미연결 SVG도 삭제하지 않았다. q15 원본 PNG **1005×690 실물 직접 열람**: 두 포물선과 A/B/C/D/직각/좌표축 표시 일치. 기존 SVG 14개 `<title>`/`<desc>`·경로/선/표시와 현행 해설·caption을 **정적** 대조했으며 픽셀 검증으로 간주하지 않았다.

## 신규 공식 제작 plan 정확히 2개

1. `archive/tools/geometry-equation/production/plans/24_매산고_1학기_중간_고1_기출/q15-solution.plan.json`
   - 기존 q15 P 원본 PNG 및 S SVG는 **a를 결정하고 f·g·CD를 연결하는 단계**를 설명한다. 신규 S plan은 마지막 최댓값·최솟값을 보이는 별도 **h(t)=4f(t)−3g(t)**의 제한구간 포물선을 보완한다.
   - 정적 독립식: `f=(x+3)²/4−4`, `g=−2(x−3)²/3+12`, `h(t)=3t²−6t−25=3(t−1)²−28`. `coefficients=[−25,−6,3]` 및 `sourceDomain=[−4,3]` 일치. 실제 그려지는 `requiredPoints`는 **L(−4,47), V(1,−28), R(3,−16)**; V에서 최소, L에서 최대. 세 점의 정확 좌표와 전개식을 SymPy로 독립 검증했다.
   - `sourceQuote` **24자**, 현행 q15 `solution`의 연속 부분문자열. 조건 4개, `mappedTo` 필드 참조 7개가 실제 존재. 정답 공개는 해설(S)에만 허용, 문제(P) 그림은 신규 작성하지 않았다.
2. `archive/tools/geometry-equation/production/plans/24_매산여고_1학기_중간_고1_기출/q15-solution.plan.json`
   - 기존 q15-S v2는 **치환 뒤 t축**의 `y=−t²+6t−3` 포물선이다. 신규 S plan은 **치환 전 x축 f(x)** 두 조각의 경계·치역을 시각화하는 별개 그림이다. 연결 자산을 교체하지 않는다.
   - 왼쪽 `x²+2x−1` on [−1,0], 오른쪽 `x²−2x−1` on (0,2]; `pieces` 2개, `breakpoints` B(0,−1) 1개, `requiredPoints` **A(−1,−2), B(0,−1), C(1,−2), D(2,−1)**. 각 점·곡선의 실제 값과 치역 **[−2,−1]**을 SymPy로 독립 검증했다. 이것이 기존 t-그래프에 사용한 구간의 출처다.
   - `sourceQuote` **16자**, 현행 q15 `solution`의 연속 부분문자열. 조건 4개, `mappedTo` 필드 참조 10개가 실제 존재. 함수·구간·경계·중요점은 캡션만이 아니라 `graphPlan` 필드에 들어 있다.

## 정적 검증과 실행 분리

| 관문 | 결과·근거 |
| --- | --- |
| `sourceQuote` 원문 연속 12~40자 | **PASS 2/2**, 실제 `solution.includes` 및 길이 24·16 재검사 |
| `sourceConditions[].mappedTo` 구조 참조 | **PASS 17/17**, 두 plan을 객체 경로로 재해석해 존재 확인 |
| 수학·정적 `DRAWN_FEATURE_PARITY` | **PASS 2/2 (STATIC)**. 두 계획의 함수 계수/조건/구간/점 좌표가 원본·해설과 일치하며 `requiredPoints`·`pieces`·`breakpoints`로 표시됨. 실제 렌더 관찰이 아님 |
| 공식 `plan-lint.cjs --shallow` | **PASS 2/2**, `FAIL 0 SKIP 0 OK 2` |
| 공식 `plan-lint.cjs` full | **PASS 2/2**, `FAIL 0 SKIP 0 OK 2`. 초기 표준 폰트·npm 모듈 미설치 중간 실패는 환경 설정 후 재실행. 고정 폰트 원본의 SHA-256을 `dependency-lock.json`과 일치 확인, 공식 `setup-spikes.mjs`로 의존성 복원. 대체 폰트/해시 우회 없음 |
| `git diff --check` / 예상 변경 파일 제한 | 커밋 전 최종 실행 결과를 아래 Git 검증 요약에서 구분 기록 |
| 원본 JS·PNG·SVG·엔진·4slot 변경 | **0건**. 오직 두 신규 공식 plan, 두 `VISUAL_AUDIT.md`, 운영 감사서만 추가 |
| 실제 렌더·PNG 새 생성·PC·모바일 390px·A4·인쇄·학생 화면 | **모두 NOT_RUN (요청된 PLAN_ONLY)** |
| 실제 SVG 출력·픽셀·화면 `DRAWN_FEATURE_PARITY` | **NOT_RUN**, 정적 일치와 별도임 |

수직선 `number-line-figure-v1`의 공식 최상위 허용 키 목록은 `capability`, `numberLine`, `pointNames`, `numberLineCaption`, `caption`, `accessibilityDescription`, `sourceConditions`, `newVisualInformation`으로 **`sourceQuote`가 없다**(실제 `AUTHOR_GUIDE.md` §3-수직선). 기존 매산고 q16은 연결된 수직선 **SVG**만 정적 감사했으며, 이를 신규 수직선 plan으로 옮겨 억지 `sourceQuote`를 추가하지 않았다. 본 사이클 신규 두 plan은 각각 그래프 capability라 `sourceQuote`를 실제 작성·검증했다.

## Git 제출·보호 병합·원격 blob

- `main` 체크아웃은 읽기 전용으로 유지하고 격리 작업 브랜치 `codex/h1-24maesan-maesanyeo-1mid-planonly-20261130`에서만 작업. Windows 로컬 큐 사용 **0**.
- 변경 경로 **5개만 추가**, 기존 경로 수정/삭제 0. `git diff --check`, `git diff --cached --check`, base..HEAD 변경 목록 및 원격 변경 경로를 제출 전 검사한다.
- PR·병합 SHA 및 병합 후 원격 main 5파일의 Git blob SHA 일치는 이 **제출 시점 문서가 아닌 종료 보고**에서 실제 GitHub 조회 결과로 확인한다. 원격 검증을 하지 않은 SHA를 사전 기입하지 않는다.

## 다음 사이클 제안 (재검사 전제)

- 다음 우선 2건: `archive/exams/original/high/h1/1mid/24_순천고_1학기_중간_고1_기출.js`와 `24_순천여고_1학기_중간_고1_기출.js`. 현재 base의 두 JS 모두 존재, 공식 plan 폴더 0건. 확인 가능 PR의 직접 겹침은 #1405의 **별도 4slot** 각 1개뿐. 착수 직전 다시 최신 `main`/열린 PR 전건 및 실제 JS·자산·기존 감사 대조 후 충돌·기완료 시 대체해야 한다.
- 후속 SVG 담당은 두 신규 q15-S plan을 **공식 엔진으로 렌더→PNG/PC/390px/A4 실제 시각 패리티→필요 시 plan 수리→학생 화면 연결 여부 판단**할 것. 이번 PR은 PLAN_ONLY이므로 학생 화면 연결·배포 성공을 주장하지 않는다.
