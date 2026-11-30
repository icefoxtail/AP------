# 2019 매산고·매산여고 고1 1학기 중간 원본 SVG production — PLAN_ONLY 1사이클 (2026-12-01)

## 최신 기준·대상 선정

- 착수 `origin/main` **`63e979560144a38e86ae62e52d110eb738a91708`**. 직전 2019 순천고·순천여고 PR **#3975 MERGED**(merge SHA `003c48b0cd22700943fff527282aee84ec295c7a`) 확인. 직전 시험지·plan·자산 재작업 0.
- 대상은 정확한 `archive/exams/original/high/h1/1mid/`의 `19_매산고_1학기_중간_고1_기출.js` (**20문항**, source blob `0bb75ee5e9f5b9b87ff764a8e7dbee4f5b9e2335`)와 `19_매산여고_1학기_중간_고1_기출.js` (**23문항**, blob `8637545f422ac8dff34faf4f5c3478edb1186491`) 두 시험지.
- **43문항 / P·S 86축**. 매산고 전 20문항은 수학(상); 매산여고 **q13만 수학(하)**, 나머지 22개는 수학(상). 원본의 혼재를 수정하지 않고 qid별 보존. `questionBank`·해설·선택지·실제 `image`/`solutionImage`와 각 에셋을 확인.
- 정확한 두 stem의 `archive/tools/geometry-equation/production/plans/<stem>/`에 공식 제작 plan·`VISUAL_AUDIT.md`가 **기존 0**임을 Git tree로 확인. 레거시 `_plans` 및 4-slot은 공식 plan으로 세지 않는다.
- 최신 열린 PR **188건** 제목·본문을 열거하고 각 PR 실제 변경파일 조회를 시도. **187/188건 파일목록 완결**, 조회한 파일 경로 **4,104건/고유 3,910건**(단, #956은 100개 부분 조회 포함). 이번 5개 신규 경로와 직접 충돌 **0건**. #1405는 두 stem의 별도 `archive/data/item-4slot/original/high/h1/1mid/*.4slot.json` 수정 중이나 공식 plan/감사서와 경로가 다르다. #1985·#3930에서도 이번 추가 경로 충돌 없음.
- **#956 EVIDENCE_DEBT / OPEN**: 첫 파일목록 페이지 100개 조회 후 후속 페이지에서 GitHub API 422 `diff is taking too long to generate` 재현. 188건 전부의 실제 변경 경로를 빠짐없이 검증했다고 주장하지 않는다. 제목/본문·조회 성공 경로와 이 예외를 분리 기록한다.

## 전 문항 P/S 독립 감사

| 시험지 | 문항 | 문제 P 기존 PNG / EXEMPT | 해설 S 기존 SVG / EXEMPT / ENGINE_CAPABILITY_PENDING | 기존 S 보강 공식 plan | 전축 |
|---|---:|---:|---:|---:|---:|
| 19 매산고 1mid | 20 | 6 / 14 | 5 / 15 / 0 | **q05-S 1** | 40 |
| 19 매산여고 1mid | 23 | 6 / 17 | 3 / 19 / **q13-S 1** | **q23-S 1** | 46 |
| **합계** | **43** | **12 / 31** | **8 / 34 / 1** | **2개** | **86** |

위의 기존 연결 S 8축 가운데 **2축은 보강 plan과 겹친다**. 보강 계획을 제3의 축이나 기존 SVG 교체 완료로 중복 계산하지 않는다. 개별 43문항의 발문·보기·정답·해설 수학 검산 및 P/S 두 축의 판단 근거는 다음 두 별도 감사서에서 qid당 한 줄씩 기록했다.

1. `archive/tools/geometry-equation/production/plans/19_매산고_1학기_중간_고1_기출/VISUAL_AUDIT.md`
2. `archive/tools/geometry-equation/production/plans/19_매산여고_1학기_중간_고1_기출/VISUAL_AUDIT.md`

독립 검산은 전 문항의 핵심 항등식·근·판별식·범위·복소수/나머지/인수 논리를 풀이와 분리해 확인했다. 추가 SymPy/열거 **8그룹 PASS**: 매산고 q05 판별식·접점, q20 네 인수 조합과 `f(1)`·`f(7)`, 매산여고 q13 `10³` 셈, q17 보간 이차식, q18 접선 경우, q23 두 접선의 미분계수·접점 대입. 이 산술 체크를 43문항 자동 증명으로 과장하지 않는다.

## 신규 공식 제작용 계획 2개

| plan | 시각 보강의 필수 결정적 관계 | 실제 capability/필드 |
|---|---|---|
| `plans/19_매산고_1학기_중간_고1_기출/q05-solution.plan.json` | `D=4(a+3)`의 **경계 a=-3**에서 포물선 `y=x²+x+3`과 `y=5x-1`이 T(2,9)에서 접한다. 기존 v2 SVG는 2개/0개 교점 예시만 있음 | `polynomial-spike-v1`; `coefficients`, `requiredPoints` T, `lines[].tangentAt` T |
| `plans/19_매산여고_1학기_중간_고1_기출/q23-solution.plan.json` | 주어진 P(0,8)을 공유하는 `y=-2x+8`, `y=6x+8` 두 접선이 각각 T(4,0), U(-4,-16)에서 원래 포물선에 접한다. 기존 연결 SVG는 포물선과 P만 그림 | `polynomial-spike-v1`; `coefficients`, `linePoints` P, `requiredPoints` T/U, `lines` 두 개와 `tangentAt` 두 개 |

상기 `plans/` 경로는 모두 `archive/tools/geometry-equation/production/` 기준 상대경로이다. 두 계획은 **해설축만**, 문제축 정답 선공개 신규 0. 공식 AUTHOR_GUIDE의 `polynomial-spike-v1` 관련 계약을 확인하고 `sourceQuote` 각각 **25·36자, 현행 JS 발문과 정확히 일치**, `sourceConditions` **6/6**, `mappedTo` 실제 JSON 필드 **18/18**, `newVisualInformation` **4항목**, 한국어 `caption`·`accessibilityDescription`을 확인했다. `mappedTo`·`newVisualInformation`만 적고 실제 도형에 빠뜨리는 방식이 아닌지 독립 정적 모델에서 점·직선 객체로 재확인했다.

## 기존 SVG 정적 패리티 / OPEN

- JS 연결 P PNG **12/12** 파일·PNG 헤더 정상, S SVG **8/8** 파일·`<svg>`·`role="img"`·`<title>`·`<desc>` 존재. 비연결 구판 SVG 3개(매산고 q05, 매산여고 q18·q23)는 보존하되 연결 수에 포함하지 않는다. 복합 SVG 내부 패널 title을 별도로 읽었다.
- **매산고 q05-S STATIC_PARITY_GAP / OPEN**: 기존 v2는 ‘두 점에서 만남’·‘만나지 않음’ 패널만 있다. **한 점 접촉** 경계가 누락되어 신규 보강 plan을 작성. 원본 교체/렌더는 하지 않음.
- **매산여고 q23-S STATIC_PARITY_GAP / OPEN**: 현행 v2 SVG는 포물선 polyline과 P(0,8) 한 점, `<line>`은 x/y 축 2개뿐으로 **두 접선과 접점은 없음**. 보강 plan은 정적 엔진 spec에서 `line-L [-2,-1,8]`, `line-M [6,-1,8]`, T(4,0)·U(-4,-16)·P(0,8)를 확인. 원본 교체/렌더는 하지 않음.
- **매산여고 q13-S ENGINE_CAPABILITY_PENDING / OPEN**: 12×12×12 작은 큐브 격자의 한 층 두께 외피를 떼고 내부 10×10×10 코어를 보여 주려면, `solid-figure-v1`에 격자 subdivision·외피/내부 절단·코어 강조·개수 검증 기능이 필요하다. 현재 계약에 없는 기능을 임의 SVG나 일반 정육면체 모양으로 대체하지 않았다. **생산 가능한 공식 JSON은 미작성**, 렌더 담당 엔진 확장 및 이후 plan을 인계.
- **이전 사이클 OPEN 그대로**: #956 changed-files EVIDENCE_DEBT; 2022 효천고 고1 1mid q14-S mapping debt; 2020 순천고 q12-S 접점; 2020 순천여고 q23-S 사례 구분; 2019 순천고 q06-S 경계 사례·q10-S 고립점 누락; 2019 순천여고 q10·q22-S title/desc·q20-S title 의미 문제. 이번 변경과 별개이며 해소했다고 주장하지 않는다.

## 실제 실행 검증과 엄격한 범위 경계

| 검사 | 결과 |
|---|---|
| 두 원본 JS `node --check` | **2/2 PASS** |
| 문항 id·과목·현행 이미지 링크·정적 SVG/PNG 헤더 | **43/43**, P 12/12, S 8/8 |
| 신규 JSON 파싱, exact `sourceQuote`, `mappedTo`, `newVisualInformation` | **2/2, 2/2, 18/18, 4항목 PASS** |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **2/2 OK**, FAIL 0, SKIP 0 |
| 공식 `ops/claude-batch/plan-lint.cjs` full | **2/2 OK**, FAIL 0, SKIP 0; 공식 임시 글꼴·Python·MathJax 의존성 설치 후 실행 |
| 비렌더 엔진 `graph-overlays.test.mjs` + `plan-lint-notes.test.mjs` | **11/11 PASS** |
| 독립 다항함수/접선 정적 spec | **2/2 검증**; 실제 렌더 도판 패리티는 NOT_RUN |
| SymPy/조합·접선 계산 | **8그룹 PASS** |
| `git diff --check`, `git diff --cached --check`, `git diff origin/main...HEAD --check` | 최종 단계에서 PASS, 공백·패치 오류 0 |

**PLAN_ONLY / NOT_RUN**: 엔진 개발·수정, 공식 Chromium 렌더, SVG/PNG 신규 생성·교체·복구, 기존 JS `image`/`solutionImage` 연결, 학생 PC·모바일 390px·A4·인쇄·PDF·게시·배포 검수, 화소/육안 DRAWN_FEATURE_PARITY는 모두 **NOT_RUN**. 본인 인증/운영 배포를 건드리지 않았다. `sourceQuote`·정적 spec·lint PASS를 실제 렌더 PASS로 바꾸지 않는다. 원본 PDF/스캔 원바이트·화소 직접 대조는 **EVIDENCE_DEBT**, 없는 값은 짐작해 적지 않았다.

**변경 5개 신규 텍스트 파일만**: 공식 plan JSON 2개, 시험지별 `VISUAL_AUDIT.md` 2개, 이 운영 감사서 1개. 기존 JS·PNG·SVG·엔진·4-slot 메타·타 PR·Windows 큐 파일 수정 0. 병합 후 개별 Git blob SHA로 `main` 반영만 확인하고 출고로 보고하지 않는다.

## 다음 사이클 인계 후보

- `archive/exams/original/high/h1/1mid/19_금당고_1학기_중간_고1_기출.js`
- `archive/exams/original/high/h1/1mid/19_효천고_1학기_중간_고1_기출.js`

금당고 **22문항/44축·수학(상) 22·P6/S1 기존 이미지**, 효천고 **22문항/44축·수학(상) 22·P1/S4 기존 이미지**로 현재 JS를 읽어 확인했다. 두 정확한 stem의 공식 제작 plan/운영 감사는 검색되지 않았다. **후보이지 고정된 다음 작업이 아니다.** 다음 작업 시작 시 fresh origin/main·열린 PR 실제 경로(#956 예외 포함)·새 감사·문항 수·과목·기존 그림·정확한 stem을 다시 조사하고 충돌/기완료면 적격 두 시험지로 교체한다. 새 제작은 여전히 PLAN_ONLY로 진행한다.
