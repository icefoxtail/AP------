# H1 2024 순천고·순천여고 1학기 중간 기출 SVG production PLAN_ONLY 감사 (2026-11-30)

## 선정·충돌 대조

- 시작한 `origin/main` SHA **`8f4203aac5529f3ab214c9723da4111473fa4e59`**. 직전 2024 매산고·매산여고 PR **#3901은 MERGED**(`cac416fa5dd41787eb32860bf29aa81ef0e07f8f`)로 직접 조회했고 재작업하지 않았다.
- 정확히 두 대상: `archive/exams/original/high/h1/1mid/24_순천고_1학기_중간_고1_기출.js`(**23문항**, `standardCourse=공통수학1` 23/23)과 `archive/exams/original/high/h1/1mid/24_순천여고_1학기_중간_고1_기출.js`(**23문항**, `standardCourse=수학(상)` 23/23). 두 JS 모두 01~23 번호 연속.
- 조회 시 열린 PR **179건(중복 페이지 경계 #3368 제거)**. 제목·본문 전건을 확인했고 변경 파일 API를 페이지 순회했다. **178/179건은 전체 페이지 확인**, 총 **4,111 변경 경로 조회/고유 3,835경로**. PR **#956**은 첫 페이지 100파일까지 확인했으나 둘째 페이지가 GitHub diff 조회 오류로 실패하여 뒷부분 **EVIDENCE_DEBT**다. 이를 179/179 전체 무충돌 PASS라고 주장하지 않는다.
- 현재 조회 가능한 변경 파일에서 두 정확한 stem의 경로는 #1405의 **별도 4slot JSON 각 1개뿐**이다. 두 JS, 기존 PNG/SVG, `archive/tools/geometry-equation/production/plans/<각 stem>/` 및 본 운영 감사서는 **직접 경로 겹침 0(확인 가능 범위)**. #1405 4slot, #956 및 다른 PR 파일·Windows 큐는 수정하지 않았다.
- 두 후보 공식 plan 폴더의 기존 파일 **각 0개**, 동일 이름의 기존 `VISUAL_AUDIT.md` **각 0개**, 완료 운영 감사서 없음. 변경 및 기존 분류가 명확해 대체 없이 **이 두 시험지**를 처리했다.

## 읽은 정본·원본·수학 감사

- 현재 저장소의 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, 관련 `typebank-figure-plan-execution.md` 및 **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(특히 §3-3 조각함수·§3-수직선 필드 계약과 plan 계약 전문)를 확인했다.
- 양쪽 현행 `window.questionBank`의 **46문항 문제·보기·답·해설을 한 문항씩 대조**하고 이차함수·근과 계수·복소수·인수분해·나머지정리 등 수학을 직접 검산했다. 별도 원문 스캔 PDF의 전체 OCR·화소 원본 대조는 수행하지 않았으며, 현행 JS와 연결된 보유 원본 자산을 기준으로 감사를 마쳤다. P/S 각각의 판정·개별 사유·구체적 독립 계산은 각 공식 `VISUAL_AUDIT.md` 23행에 있다.
- 기존 연결 그림은 **21/21 파일 실재**, P PNG **3개**(순천고 q20 1010×570, q23 460×410; 순천여고 q16 720×475)와 S SVG **18개**. PNG 세 파일을 직접 열어 도형·기호·길이·문항 배치와 맞는지 확인했다. SVG 18개에는 `<title>`·`<desc>`가 **18/18 존재**하고, 현행 JS의 alt/caption·함수식·주요 점/축에 정적으로 대응하는지 검토했다. SVG를 새로 렌더해 픽셀을 비교했다는 뜻이 아니다. 예전 버전의 미연결 SVG도 그대로 보존.
- **총 46문항/92축: REQUIRED 0 / BENEFICIAL 2 / EXEMPT 90 / BLOCKED 0**. P는 46/46 EXEMPT, S는 BENEFICIAL 2 + EXEMPT 44. 그림이 이미 있더라도 그 축의 추가 제작 여부는 별도로 판단했다. BENEFICIAL 두 건은 기존 S와 다른 학습 정보를 제공한다.

## 신규 실행형 plan 두 개

1. `archive/tools/geometry-equation/production/plans/24_순천고_1학기_중간_고1_기출/q15-solution.plan.json`
   - 기존 q15-S v2는 `k=4` 사례의 아래로 열린 이차함수와 극값 10/−8을 보여 준다. 신규 `number-line-figure-v1`은 **서로 독립적인 두 제약**과 교집합을 해설용 수직선에 구현한다.
   - 수학: `y=−2(x−3)²+10`, x=3 포함 ⇒ `k≥3`; `y(k)≥−8` ⇒ `−2k(k−6)≥0`, k≥0과 합쳐 `k≤6`; 교집합 **`3≤k≤6`**, α+β=9. `numberLine.rows`의 SET 2줄에 각각 닫힌 끝 3과 6을 두었고 RESULT는 엔진이 교집합을 계산한다. 정답·결정적인 관계는 문제(P) 그림이 아닌 해설(S)에만 포함된다.
   - **수직선 capability의 현재 최상위 허용 키에 `sourceQuote`는 없다.** 실제 `AUTHOR_GUIDE.md` §3-수직선의 필드 계약을 따라 **의도적으로 생략**, `sourceConditions` 3개와 실제 구조 `mappedTo` 7개로 조건 출처를 명시했다. `sourceQuote`를 억지로 추가해 lint 규칙을 위반하지 않았다.
2. `archive/tools/geometry-equation/production/plans/24_순천여고_1학기_중간_고1_기출/q19-solution.plan.json`
   - 기존 q19-S는 대표값 `a=1`일 때의 원래 `x`에 대한 포물선 및 [2,3] 구간을 보여 준다. 신규 `piecewise-polynomial-spike-v1`은 **매개변수 a에 따른 h(a)=a+b의 전체 3구간**을 별도 그래프로 보인다.
   - 계산: a<2일 때 `h=a²−3a+10`; 2≤a≤3일 때 `h=a+6`; a>3일 때 `h=a²−5a+15`. 접합점 **B(2,8), C(3,9)**, 첫 조각의 최저점 **V(3/2,31/4)**. 전역 최소 31/4는 두 경계값 8,9보다 작고 오른쪽은 증가함을 독립 검산했다. `pieces` 3개·`breakpoints` 2개·`requiredPoints` 3개·정확한 좌표가 실제 plan에 있다. `nameVariable=a`, `axisTitles.x=a`를 사용해 원문의 x와 매개변수 a를 구별한다.
   - 현행 q19 `solution`에 실제 포함된 연속 인용 **`sourceQuote` 40자(PASS)**; 4개 `sourceConditions`가 계수·접합점·최저점 경로 11개에 매핑된다. 해설용 제작 plan이며 현재 JS 이미지 연결 변경은 없다.

## 검증 게이트와 범위 분리

| 게이트 | 직접 확인한 결과 |
| --- | --- |
| `sourceQuote` | **PASS 1/1 적용 대상**(q19 길이 40, 현행 JS S에 연속 포함). q15 수직선은 계약상 `NOT_APPLICABLE`, 허용되지 않는 필드 미작성 |
| `sourceConditions[].mappedTo` | **PASS 18/18 구조 경로**(q15 7, q19 11). 실제 JSON 오브젝트의 배열 인덱스와 객체 키 존재 검사 |
| 수학·`DRAWN_FEATURE_PARITY` 정적 검사 | **PASS 2/2 (STATIC)**. q15의 닫힌 3·6, SET/RESULT 교집합과 q19의 세 다항식·2/3 접합·V 좌표를 원문과 별도로 계산해 확인 |
| 공식 `plan-lint.cjs --shallow` | **PASS 2/2**, `FAIL 0 / SKIP 0 / OK 2` |
| 공식 `plan-lint.cjs` full | **PASS 2/2**, `FAIL 0 / SKIP 0 / OK 2`. 첫 시도는 잠긴 Noto Sans KR 폰트 누락으로 실패. 이후 공식 `setup-spikes.mjs`로 잠금 npm/Python/폰트 의존성을 복원(폰트 SHA-256 검증 포함)하고 재실행 성공. 임의 대체 폰트·검사 완화 없음 |
| `git diff --check`·`git diff --cached --check`·base..HEAD 변경 범위 | 제출/커밋 직전과 뒤에 실행해 실제 종료 보고에서 결과 확정 |
| 새로운 SVG·PNG 실제 생성, 기존 SVG 교체, JS/엔진/자산 수정 | **0개** (오직 신규 공식 plan 2개, `VISUAL_AUDIT.md` 2개, 본 운영 감사서 1개) |
| 신규 SVG 실제 렌더·PNG·PC·390px·A4·인쇄·학생 화면 | **전부 NOT_RUN (사용자 지정 PLAN_ONLY)** |
| 실제 화면/픽셀 `DRAWN_FEATURE_PARITY` 및 배포 결과 | **NOT_RUN**, 정적 검산·lint PASS와 혼동하지 않음 |

## 제출·다음 작업 인계

- 저장소 루트 `main`은 읽기 전용이며 별도 작업 워크트리의 `codex/h1-24suncheon-suncheonyeo-1mid-planonly-20261130` 브랜치에만 5개 파일을 작성했다. 기존 JS·PNG·SVG·4slot·레거시·엔진·타 작업·Windows 큐 변경 0개.
- PR의 번호·정상 병합 상태·병합 SHA, 병합 후 원격 `main`의 **5개 blob SHA**는 실제 GitHub 반환 결과가 나왔을 때만 종료 보고에 기록한다. 이 문서 작성 시점에 실행하지 않은 것을 사전 PASS로 표시하지 않는다.
- 다음 사이클 우선 후보 두 건(착수 전 최신 main·열린 PR 재검사 필수):
  1. `archive/exams/original/high/h1/1mid/24_여수고_1학기_중간_고1_기출.js`
  2. `archive/exams/original/high/h1/1mid/24_제일고_1학기_중간_고1_기출.js`
- 후속 SVG 렌더 담당: **두 신규 S plan만** 공식 엔진으로 실제 렌더하고 PNG·PC·390px·A4에서 좌표/끝점/라벨 및 수학적 패리티를 검수한 뒤, 기존 S 그림의 보완 방식·학생 화면 연결 여부를 결정한다. 지금은 `PLAN_ONLY`이므로 연결·게시 완료가 아니다.
