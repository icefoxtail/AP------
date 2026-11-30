# 고1 기출 SVG production PLAN_ONLY — 2024 한영고·효천고 1학기 중간 (2026-11-30)

## 대상·정본·보존

- 정확히 두 시험지: `archive/exams/original/high/h1/1mid/24_한영고_1학기_중간_고1_기출.js`, `24_효천고_1학기_중간_고1_기출.js`. 직전 2024 여수고·제일고 PR #3914(병합)와 이전 완료 시험지는 재작업하지 않았다.
- 시작 `origin/main`: `05ebdfafde48b4f87742be8bec64f681863ab5e1`. 공식 plan 폴더와 해당 운영 감사는 시작 시 둘 다 없었다. 한영고 q11의 `archive/exams/.../24_한영고_..._기출_plans/` JSON 2개는 **레거시**이며 공식 production plan으로 세거나 변경하지 않았다.
- 적용 문서: 루트/아카이브 `AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 현재 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` (특히 §3-수직선의 strict top-level 계약 및 최하단 계약 전문).
- 변경은 이 운영 감사서·두 공식 폴더의 `VISUAL_AUDIT.md`·효천고 q19 해설용 엔진 plan 1개뿐이다. 원본 JS, 연결/미연결 SVG, PNG, 레거시 JSON, 엔진, Windows 큐, 타 작업은 보존한다. 신규 SVG를 직접 작성하지 않는다.

## 최신 PR 변경 파일과 중복 검증

- GitHub 열린 PR **185건**에서 변경 파일 184건 조회 성공, **3,959개 경로·3,787개 고유 경로** 대조. #956은 GitHub API 422 `diff is taking too long`로 변경 파일 **UNVERIFIED**. 따라서 전체 185/185 무충돌이라고 주장하지 않는다.
- 조회 성공 184건 중 정확한 대상 JS·기존 자산·신규 공식 plan·VISUAL_AUDIT·이 문서와 **동일한 변경 파일 경로 0건**. #1405는 두 대상의 별도 `archive/data/item-4slot/.../*.4slot.json`만 포함하며 이번 변경 파일과 다르다.
- 저장소의 기존 2024 중간 운영 감사는 강남여고·금당고, 매산고·매산여고, 순천고·순천여고, 여수고·제일고였고 두 후보는 해당 감사·공식 plan 모두 없음. 신규 브랜치는 별도 작업용 체크아웃으로 운영한다.

## 독립 P/S 감사·기존 그림·수학

| 시험지 | 문항 | P | S | 연결 P | 연결 S | 신규 공식 plan | 전 문항 증빙 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 한영고 | 21 | 21 | 21 | SVG 1 | SVG 6 | 0 | `production/plans/24_한영고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| 효천고 | 23 | 23 | 23 | 0 | SVG 8 | 1 (q19-S) | `production/plans/24_효천고_1학기_중간_고1_기출/VISUAL_AUDIT.md` |
| **합계** | **44** | **44** | **44** | **1** | **14** | **1** | **88축** |

- JS 44/44 모두 `standardCourse=공통수학1`, 문항 id 연속. 문제·정답·해설의 수학 관계를 문항별로 따로 계산하고, P/S 축에 **각각** 구체적 판정과 사유·수학 핵심식을 VISUAL_AUDIT 표 44행에 기록했다.
- 신규 제작 판정 `REQUIRED=0, BENEFICIAL=1, EXEMPT=87, BLOCKED=0`. P는 EXEMPT 44/44(기존 한영 q11-P는 유지), S는 BENEFICIAL 1/44(효천 q19), EXEMPT 43/44. 이 판정은 **신규 제작 필요성**이지 기존 그림이 불필요하다는 뜻이 아니다.
- 현행 연결 SVG **15/15 실재·XML 파싱**. 그중 직접 루트 `<title>`·`<desc>`가 모두 있는 파일은 **14/15**. 효천 q19-S `q19-solution-graph.svg`는 기존 합성 SVG에 둘 다 없고 JS alt도 일반적이어서 이후 렌더·접근성 작업의 개선 후보로 기록했다. **이 사이클에서 그 SVG를 수정하지 않았다.**
- 정적 소스 비교: 한영 q06 접선 판별식, q07 원과 직선 교점, q11 함수 f·g 및 y=2g, q16 정수해 2·3, q17 실근 두 사례, q20 직사각형의 닮음. 효천 q07 복소 제곱근 범위, q08 최대·최소, q10 꼭짓점, q11 면적 상한, q13 치환 구간, q16 직선 다발, q19 포물선 경계 사례, q22 두 꼭짓점 위치 사례. 기존 연결 SVG와 해설을 보존하는 데 수학적 충돌은 발견하지 못했다.
- 독립 SymPy 계산 **17/17 PASS**: 인수분해, 판별식, 동근·나머지 정리, 복소수 주기, 포물선 최대·최소 등 서로 다른 유형의 항등식·근·극값 검산을 포함했다. 나머지 문항은 각 감사표에 문항별 식과 해를 전개해 검산했다. 수학 검산은 정적 소스/식 비교이며 **실제 픽셀 시각 품질 판정이 아니다**.

## 신규 효천 q19-S: 실제 공식 엔진 계획

- 경로: `archive/tools/geometry-equation/production/plans/24_효천고_1학기_중간_고1_기출/q19-solution.plan.json`.
- 직접 검산: `x²+2x+a=0`이 서로 다른 실근을 가지면 `D=4(1−a)>0 ⇒ a<1`; 축 `x=−1<2`이므로 두 근이 모두 2보다 작을 추가 조건 `f(2)=8+a>0 ⇒ a>−8`. 따라서 **−8<a<1, 정수 a는 −7~0 여덟 개**. 양 끝 값은 각각 중근/근 x=2 경계이므로 `OPEN`.
- `number-line-figure-v1`의 `numberLine.variable:"a"`, 하나의 `SET` 구간 `lo=−8,hi=1` (양끝 OPEN), `integerPoints:true`가 실제 그려지는 정보다. 기존 q19-S 합성 포물선이 보이는 경계 사례와 달리 **허용 a의 수직선 구간 및 정수 여덟 개**가 신규 정보다. 문제용 계획은 없고 문제의 답 선공개를 유발하지 않는다.
- `sourceConditions` 3개, `mappedTo` **6/6이 실제 필드**에 존재함을 JSON 경로로 확인했다. `newVisualInformation` 2개가 기존 그림에 없는 정보를 구체적으로 설명한다. 계약에 없는 면 채움·지원되지 않는 필드 없음.
- `AUTHOR_GUIDE.md` §3-수직선에서 `number-line-figure-v1`의 최상위 허용 키에는 **`sourceQuote`가 없다**. 비지원 키를 삽입하지 않고 `sourceConditions.condition`에 원문 해설 조건을 기록했다. 이는 누락 오류가 아니라 실제 strict 계약 준수다.
- 정적 수학 `DRAWN_FEATURE_PARITY`: 열린 끝점 2개, 정수 8개, 매개변수 축 a 및 출처 매핑 **PASS**. 실제 렌더링 후 보이는 정수·라벨의 위치, 겹침, 크기, 화면·화소 패리티는 **NOT_RUN**.

## 검사·운영 종료

- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <q19-S>`: **OK 1 / FAIL 0 / SKIP 0**.
- 공식 `PYTHONPATH=archive/tools/geometry-equation node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <q19-S>` full: **OK 1 / FAIL 0 / SKIP 0**. 현재 `number-line-figure-v1` 경로는 해당 full lint를 렌더·PNG 없이 통과했다. 검사용 부분 체크아웃의 누락된 엔진/도구 소스만 복원했으며 추적 파일은 수정하지 않았다.
- `git diff --check` 및 `git diff --cached --check`: **PASS**. 신규 4파일만 추가(총 164줄), JS·기존 SVG/PNG·엔진·Windows 큐 변경 0.
- Chrome/SVG 렌더, 신규 PNG, PC, 390px, A4, 인쇄, 학생 화면, 실제 화소 패리티: **모두 NOT_RUN (PLAN_ONLY)**. 렌더 후 수정 또는 시각 PASS를 주장하지 않는다.
- PR 및 main 병합과 원격 파일별 Git blob 확인: **PENDING**. 보호 규칙·검사 결과 확인 후 사실대로 후속 기재한다.

## 다음 1사이클 후보(이번에 작업하지 않음)

- `archive/exams/original/high/h1/1mid/23_강남여고_1학기_중간_고1_기출.js`
- `archive/exams/original/high/h1/1mid/23_금당고_1학기_중간_고1_기출.js`
- 시작 main에서 두 JS 존재, 해당 공식 production plan·운영 감사 없음. 확인 가능한 열린 PR에서는 #1405의 **별도 4-slot JSON**만 관련되며 공식 plan/감사와 직접 충돌 없음. 단, #956은 경로 미확인이므로 다음 착수 시 fresh main·PR 전수 재검토가 필요하다.
