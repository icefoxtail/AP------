# 고1 기출 SVG production PLAN_ONLY — 2023 제일고·충무고 1학기 중간 (2026-11-30)

## 1. 대상 선정·실제 충돌 점검

- 직전 완료 2023 순천여고·여천고 **PR #3925 MERGED** 확인, 보고된 신규 파일 원격 blob SHA 5/5 일치는 직전 결과로 보존하며 **재작업 0**.
- 착수 fresh `origin/main`: **`1457ca311f04d9be9ca57aae8749fd666409e7e9`**. 본 문서의 원문·계산·자산 참조는 이 실물 스냅샷에 결속한다.
- **정확히 두 원본 시험지:** `archive/exams/original/high/h1/1mid/23_제일고_1학기_중간_고1_기출.js`(22문항) 및 `23_충무고_1학기_중간_고1_기출.js`(21문항). ID 연속, 합계 **43문항·86개 독립 P/S 축**.
- 제일고의 **현행 문항별 교육과정**: 공통수학1 q01~09·q19·q20 = **11문항**, 공통수학2 q10~18·q21·q22 = **11문항**. 충무고는 현행 `standardCourse` **수학(상) 21/21**. 연도에서 교육과정 메타를 유추해 바꾸지 않았다.
- Git `main`의 두 공식 `production/plans/<정확한 stem>/`에는 기존 실행형 plan도 VISUAL_AUDIT도 **0건**. 별도 시험지 메타·`*_plans`·`archive/data/item-4slot`을 공식 plan에 포함시키지 않는다.
- 열린 PR을 전체 조회: **184건**(제목·본문 184), paginated changed-filename API **183/184 성공**, **3,956개 경로 / 고유 3,784개**. 성공한 목록에서 두 source JS, 현행 연결 PNG/SVG, 새 공식 plan, VISUAL_AUDIT 및 이 운영 감사서와 **직접 파일 경로 중복 0**.
- **#1405**는 `archive/data/item-4slot/original/high/h1/1mid/23_제일고_...4slot.json`, `23_충무고_...4slot.json`을 변경 중이나 공식 SVG plan이 아닌 4-slot 메타다. 해당 파일 및 PT/TPL 바인딩은 본 PR에서 **변경하지 않음**.
- **#1985**는 다른 `23_여수여고_1학기_중간_고1_기출.js` 및 해당 문제 SVG 2개·설정 2개(**실제 5개 경로**)를 변경 중. 여수여고는 그대로 제외, 그 작업·브랜치·자산 보존.
- **#956**의 changed-filenames API는 재시도에도 **422: diff taking too long to generate**로 조회되지 않음. 본문만으로 변경 파일 없음/충돌 없음이라고 단정하지 않고 **1 PR 경로 `EVIDENCE_DEBT`**로 별도 기재.
- 이번에 직접 읽은 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, `docs/agents/typebank-figure-plan-execution.md`(정적 패리티 규칙), 체크아웃의 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(특히 2·3·3-3·수학 모델·계약 전문). 엔진 validator와 예전 인계 문구를 혼동하지 않았다.

## 2. 전 문항 독립 검수·기존 그림

| 시험지 | 문항/축 | P 결과 | S 결과 | 연결 문제 PNG | 연결 해설 SVG | 신규 공식 plan | 전 qid 근거 |
| --- | ---: | --- | --- | ---: | ---: | ---: | --- |
| 2023 제일고 1중간 | 22/44 | EXEMPT 22 | BENEFICIAL 1, EXEMPT 21 | 1 (q02) | 8 (q12·13·14·15·16·18·21·22) | **q17-S 1** | [VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_제일고_1학기_중간_고1_기출/VISUAL_AUDIT.md) |
| 2023 충무고 1중간 | 21/42 | EXEMPT 21 | BENEFICIAL 1, EXEMPT 20 | 0 | 7 (q01·02·13·15·16·17·21) | **q21-S 1** | [VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_충무고_1학기_중간_고1_기출/VISUAL_AUDIT.md) |
| **합계** | **43/86** | **EXEMPT 43** | **BENEFICIAL 2 / EXEMPT 41** | **1** | **15** | **2** | **P+S 86축** |

- **REQUIRED 0 / BENEFICIAL 2 / EXEMPT 84 / BLOCKED 0**. EXEMPT는 반드시 문항·해설을 직접 읽고 그 수치·그래프·기하를 검산한 뒤의 그림 추가 필요성 판정이다.
- 현행 JS 연결 참조 **16/16 존재**, 원본 PNG 1개(900×322 RGB) 직접 열어 조립제법 계수·빈칸·음수 순서 확인. 연결 SVG 15/15 XML 구문 통과; 연결 자산 중 기존 루트 접근성 메타 완비 **13/15**, 누락 **2**: 제일고 q12 `q12-solution.svg`, 충무고 q01 `q1-solution.svg`. 검색된 미연결 예전 SVG까지 포함한 대상 두 자산 폴더의 XML **35/35 파싱**도 확인. 모든 SVG가 한국어 의미 설명에 합격했다고 주장하지 않는다.
- **독립 SymPy 1.14.0 수학 검사 43/43 PASS**. JS 정답 복사만 비교하지 않고 다항식 전개·mod 나머지·복소수 주값·판별식·근 계수·좌표 거리·분기 최솟값·내심 높이·구간별 교점을 독립 계산했다. 전 문항의 수치 증거는 두 VISUAL_AUDIT의 각 qid 표에 남겼다.
- 중요한 교차검증: 제일고 q17 거리 제곱은 `2(k+1)²+32`로 k=−1에서 32; 제일고 q21 교점 `(-6/13,48/13)`과 중점 `(-2,0)`에서 중선 `12x−5y+24=0`; 제일고 q22 A 후보 `(-2,-4)`는 제1사분면 아님. 충무고 q12에서는 제곱근 주값과 실수 부호를 구별했고, q17은 `AF=2√2`, `BC=3√2`, 넓이비 49/100으로 `49√2/20` 확인. q21의 `t=-4`는 세 가지의 정의역을 모두 확인하면 **k=3 한 점뿐**.
- 내용 메모: 충무고 q14에서 원문은 `부등식`이라고 부르지만 실제 수식은 `=`인 항등식이다. 계산 자체는 일치하여 이번에는 source JS를 수정하지 않음; 한정 범위 밖 편집 후보로만 전달한다. 기존 SVG의 접근성 누락 두 건도 별도 자산 수리 대상으로 남기며 이를 새 plan의 수학적 실패로 섞지 않는다.

## 3. 신규 두 official executable plan·정적 패리티

1. [제일고 q17-S](../../archive/tools/geometry-equation/production/plans/23_제일고_1학기_중간_고1_기출/q17-solution.plan.json): `polynomial-spike-v1`, `coefficients=[34,4,2]`, 도출점 V(−1,32), 실수 전체 도메인, 가로변수 k. 원래 두 점 거리의 제곱 그래프를 새로 보여 주며 √32는 caption에서 실제 거리로 설명. 문제 P의 정답은 공개하지 않음.
2. [충무고 q21-S](../../archive/tools/geometry-equation/production/plans/23_충무고_1학기_중간_고1_기출/q21-solution.plan.json): `piecewise-polynomial-spike-v1`, 3조각 계수 `[5,-2,1]`, `[4,-4]`, `[5,-6,1]`, 접속점 (−1,8)·(1,0), 꼭짓점 (3,−4). 기존 연결 S는 교점 두 개 표본이므로, 새 도판은 y=−4와 **유일한 한 접점**을 정확히 추가한다. 이 capability에서 가로축 `axisVariable`은 금지라 그림의 x가 원문 k에 대응한다는 내용을 caption·접근성 설명에 명시했다.
- 두 capability는 현재 계약에서 **최상위 `sourceQuote` 지원**: 현행 발문 연속 인용 **27자/25자, 2/2 PASS**. 각 `sourceConditions[].mappedTo`의 실제 JSON 필드 경로 재귀 확인 **10/10 PASS**, `newVisualInformation` 실질 정보 **4/4 PASS**. number-line/stat-chart의 top-level sourceQuote 금지 계약을 이 두 그래프에 잘못 적용하지 않았다.
- 원문 값과 plan에서 실제 그려지는 계수·점·경계·교점 개수를 별도 SymPy로 계산해 **DRAWN_FEATURE_PARITY 정적 2/2 PASS**. 이는 새 SVG의 실제 배치·선 끝·라벨·시각적 출력 검사 PASS와 다르다.

## 4. 공식 검증과 PLAN_ONLY 경계

| 검사 | 결과와 근거 |
| --- | --- |
| `node --check` 두 원본 JS | PASS 2/2, source는 변경하지 않음 |
| 공식 `plan-lint.cjs ... --shallow` (신규 JSON 두 파일 명시) | **OK 2 / FAIL 0 / SKIP 0** |
| 공식 `plan-lint.cjs ...` (full) | **OK 2 / FAIL 0 / SKIP 0**. 초기 부분 체크아웃에는 엔진 읽기 의존성·`visual_engine`·폰트가 없어 FAIL; 소스 트리의 필요한 원본 모듈을 복원하고 SHA 검증된 잠금 의존성을 읽기 전용 재사용한 **최종 재실행 결과만 PASS**로 세었다. |
| 고정 환경 | NotoSansKR.ttf SHA-256 **`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`**; `mathjax-full` 3.2.2 / `opentype.js` 1.3.4 / `cindyjs` 0.0.5, `Cindy.js` / MathJax 파일 digest는 `production/dependency-lock.json`과 일치. SymPy 1.14.0. |
| sourceQuote / mappedTo / newVisualInformation / 정적 패리티 | **2/2 / 10/10 / 4/4 / 2/2 PASS** |
| `git diff --check` / `git diff --cached --check` | 최종 staging·커밋 직전에 실행해 PR 본문에 종료 결과와 변경 파일만 기록 |
| 실제 신규 렌더·PNG·브라우저·PC·390px·A4·인쇄·학생 화면·새 SVG의 픽셀/시각 패리티 | **NOT_RUN**. `PLAN_ONLY` 경계, full lint를 렌더/게시 PASS로 간주 금지 |

신규 JS 연결, 기존 PNG/SVG 수정, 엔진 수정, 4-slot 메타 변경, 타 PR·Windows 로컬 큐·publication follow-up 조작, 등록/Pages/배포: **모두 0건·NOT_RUN**. 향후 도판 출고 시 q17 및 q21의 실제 렌더·두 폭 학생 검수와 루트 언어·가독성 검수를 별도 필수로 둔다.

## 5. 다음 두 적격 후보·인계

이번 작업 뒤 **정확히 두 다음 후보**를 최신 `main` 파일 목록과 열린 PR의 실제 183개 성공 변경 파일 목록으로 다시 조회했다.

1. `archive/exams/original/high/h1/1mid/23_팔마고_1학기_중간_고1_기출.js`: **22문항**, 본 시점 공식 production plan·VISUAL_AUDIT·운영 감사 0, 직접 경로 충돌 0(조회 성공 183건 기준).
2. `archive/exams/original/high/h1/1mid/23_한영고_1학기_중간_고1_기출.js`: **21문항**, 본 시점 공식 production plan·VISUAL_AUDIT·운영 감사 0, 직접 경로 충돌 0(조회 성공 183건 기준).

두 후보의 #1405 `*.4slot.json`은 공식 plan이 아니며 변경하지 않는다. **#956 EVIDENCE_DEBT**, **#1985 여수여고 충돌**을 다음 착수에 재확인한다. 다음 담당자는 최신 main이 본 문서의 SHA에서 움직인 상태일 수 있으므로 항상 fresh fetch·실제 문항수·course·연결 자산·열린 변경 경로부터 다시 확인한다.

```text
icefoxtail/AP------ 고1 기출 SVG production PLAN_ONLY 다음 1사이클을 실행해. 직전 2023 제일고·충무고의 병합 PR과 원격 blob SHA 검증이 완료된 파일은 재작업하지 마. 우선 archive/exams/original/high/h1/1mid/23_팔마고_1학기_중간_고1_기출.js와 23_한영고_1학기_중간_고1_기출.js를 최신 main·열린 PR 실제 변경 경로·기존 감사·공식 production plan에 대조하여 정확히 두 적격 시험지를 선택하고, 충돌·기완료면 대체해. #1405의 4-slot 메타를 공식 plan과 구별하고 #956 파일 조회 422 EVIDENCE_DEBT·#1985 여수여고 JS/SVG 충돌을 다시 확인해. 최신 AGENTS.md, archive/AGENTS.md, visual-svg, common, git-evidence, outcome-method-review 및 실제 production/AUTHOR_GUIDE.md를 읽고 전 문항 P/S 독립 감사·수학 검산·현행 JS와 기존 PNG/SVG 대조를 수행해. 필요한 공식 plan·VISUAL_AUDIT·운영 감사서를 작성하고 sourceQuote 지원 계약·mappedTo·newVisualInformation·정적 패리티·공식 shallow/full lint·git diff를 검증해. 기존 JS·자산·엔진·4-slot·타 PR·Windows 큐를 보존하고 새 SVG 렌더·PNG·PC·390px·A4·인쇄·학생 화면·픽셀 패리티는 NOT_RUN으로 기록해. 정상 PR 병합 후 원격 main의 신규 파일별 blob SHA를 검증하고 다음 적격 두 시험지와 인계문을 제출해.
```
