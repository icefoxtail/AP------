# 중2 유사 SVG PLAN_ONLY — 2018 연향중 2기말·동산중 2중간

기준: 2026-12-01 KST. **작업 범위는 정확히 두 시험지의 독립 P/S 감사와 신규 공식 production plan뿐**이다. 원본 JS/4-slot/메타/레거시 `_plans`/기존 SVG·PNG/엔진/Windows 큐/타 작업은 변경하지 않는다.

## 1. 선정·중복·충돌 근거

| 항목 | 2018 연향중 2학기 기말 유사 | 2018 동산중 2학기 중간 유사 |
| --- | --- | --- |
| 현행 JS | `archive/exams/similar/middle/m2/2final/18_연향중_2학기_기말_중2_유사.js` | `archive/exams/similar/middle/m2/2mid/18_동산중_2학기_중간_중2_유사.js` |
| 실제 문항·P/S | 24문항 / 48축 | 24문항 / 48축 |
| 교육과정 | 전 문항 `중2`, `2015` | 전 문항 `중2`, `2015` |
| 기존 문제 SVG 연결·실물 | 19/19 | 12/12 |
| 기존 해설 SVG 연결 | 0 | 0 |
| 선행 공식 production plan | 0 | 0 |
| 선행 동일 stem VISUAL_AUDIT·운영 감사 | 0 | 0 |
| 레거시 `_plans` | 존재, 공식 plan과 별도 | 존재, 공식 plan과 별도 |
| 이 사이클 신규 S plan | q03·q10·q18 | q22 |

- `origin/main`: `dc08b6b42403106bcd39fb92f9d4c110a4fa8b92` (작업 전·검증 후 원격 재조회 동일). 직전 2019 신흥중·연향중 2기말 유사 PR #3971은 **MERGED**로 조회했다. 기존 8개 신규 파일을 재작업하지 않았다.
- 열린 PR 189건의 목록·제목·본문을 확인하고, 파일 목록 188/189건에서 실변경 경로 합계 4,005, 고유 3,822를 확인했다. 두 대상 stem의 JS·자산·공식 plan·동일 감사 경로 직접 충돌 0. #956은 API 422 `diff not_available`로 파일 목록 **UNKNOWN/EVIDENCE_DEBT**(충돌 없음 주장에 포함하지 않음).
- #3761의 2023 매산중 2기말 직접 경로 충돌은 본 두 stem 밖. #1862·#1893의 중3 관련 의미 충돌은 별도. 2021 신흥·연향중 2기말 Draft #3964는 OPEN 보존; 중복 작업 금지.
- 비슷한 이름의 `18_연향중_2학기_기말_중2_수학`, `18_동산중_2학기_중간_중2_수학` 공식 plan은 **서로 다른 stem의 기출/수학**이며 이번 유사 plan을 대신하지 않는다.

## 2. 96축 독립 감사

- 전수 상세 표: [연향중 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_유사/VISUAL_AUDIT.md) · [동산중 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/18_동산중_2학기_중간_중2_유사/VISUAL_AUDIT.md). 현행 JS 발문·보기·정답·해설을 문항별로 읽고 문제 P와 해설 S를 독립 판단했다.
- 합계: **48문항 / 96축**. P `KEEP 30 / EXEMPT 17 / BLOCKED_CONTENT 1`; S `PLAN 4 / EXEMPT 40 / BLOCKED_CONTENT 4`. `ENGINE_CAPABILITY_PENDING 0` (내용 오류를 엔진 미지원으로 바꾸지 않음).
- 해설 정보 우선: q03 넓이 보존·등적변형, q10 보조 교점 G와 길이 10:15, q18 평행선 닮음으로 PQ=6, 동산 q22 측정점·선형 외삽점을 각 plan의 도형 요소로 추가한다. 문제축에 정답을 선공개하는 신규 plan은 0개.
- 독립 검산: SymPy 정확 산술에서 연향 q03 `[DBE]=12`, `[ADEC]=[DEF]=16`; q10 `AB²=BC²=225`, `BE²=BF²=BG²=100`, `BD²=625`; q18 `15×2/5=6`. 동산 q22 변화율 `3/10`, `x=100`, q23 조합 `10/56/10/46`. 나머지 행은 삼각형 각·닮음·접선·확률·넓이 등 현행 조건에서 독립 수식 대조.
- 기존 P SVG 31/31 경로 실재, XML 파싱·루트 title/desc 31/31. 질문의 위치·점명·평행/수직·길이·원·각의 정적 의미를 검사했으며 연향 q15의 길이 조건 오류는 별도 차단으로 분리. **실제 pixel parity·레이아웃 판정은 하지 않음.**

## 3. 새 발견 CONTENT OPEN — 이 PLAN_ONLY에서 JS 수정 금지

1. **연향 q15:** 접기 조건에서 `AE=DE=10`, `EC=8`, `DC=12`가 정삼각형과 양립하지 않는다. 변=18이면 좌표 `B(0,0), C(18,0), A(9,9√3), D(6,0), E(14,4√3)`이고 `DE²=112≠100`. P/S `BLOCKED_CONTENT`; 정답 7.5를 재확정할 수 없다.
2. **동산 q05:** 윷가락 개별 앞·뒷면 배열은 16, 도·개·걸·윷·모 결과 종류는 5. 구별 수준이 주어지지 않아 정답 ⑤ 또는 ③으로 달라짐. S `BLOCKED_CONTENT`.
3. **동산 q06:** 서로 다른 숫자 카드 6장 중 2장을 뽑으면서 같은 숫자 중복을 허용한다는 단서가 실물 추출과 충돌. 복원 추출 `10/30=1/3`, 비복원 추출 `8/25`. S `BLOCKED_CONTENT`.
4. **동산 q10:** 두 사수의 빗나갈 주변확률 `1/3`, `1/5`만으로 결합확률은 `0~1/5`; 정답 `1/15`는 독립 전제가 있어야 한다. S `BLOCKED_CONTENT`.

이미 별도 OPEN인 **2019 신흥중 q09·연향중 q20**, **2020 신흥중 q05·q24**, **Draft #3964**는 수정·재검수·병합 대상에 넣지 않았다. 본문의 네 신규 발견과 서로 다른 장부 항목이다.

## 4. 공식 도구·계약·테스트

- 읽은 현행 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 및 해당 `PLANE_FIGURE_v1`·`piecewise-polynomial-spike-v1` 계약.
- 공식 `ops/claude-batch/plan-lint.cjs --shallow`: **4/4 OK**, FAIL 0, SKIP 0. 저장소 공식 `setup-spikes.mjs`로 고정 의존성 설치 후 같은 파일의 **full lint 4/4 OK**, FAIL 0, SKIP 0.
- `sourceQuote`: 네 plan 모두 해당 현행 JS의 연속 부분문자열 **4/4**, 길이 20/26/29/19자로 허용 범위 12~40 내; 허용하지 않는 다른 capability에 임의 필드 복사하지 않았다.
- `sourceConditions[].mappedTo`: 실제 JSON 객체 경로 존재 **15/15**. `newVisualInformation`: 도형 요소로 연결된 2개씩, **8개**. 수학 검산과 JSON 구조를 각각 별도 확인.
- 기존 JS `node --check` **2/2 PASS**. 31 SVG XML·title·desc 구조 **31/31 PASS**.
- `node --test` 공식 계약 관련 `author-guide.test.mjs`, `author-guide-coverage.test.mjs`, `plan-lint-notes.test.mjs` **19/19 PASS**(렌더·출력 테스트 아님).
- `git diff --check`, `git diff --cached --check`, 정확한 추가 파일 외 수정·삭제 없음, PR/head·main blob 대조는 병합 직전에 다시 확인할 종료 게이트다.

## 5. 명시적 NOT_RUN·인계

- `NOT_RUN`: 엔진 개발/수정, Chromium 렌더·실패 복구, PNG/SVG 생성, JS 그림 연결, 학생 PC·모바일·A4·인쇄·픽셀 패리티, 출고·등록·게시·배포. 이 문서의 lint PASS를 화면 품질 PASS로 바꾸지 않는다.
- 다음 우선 후보(현재 원격 main/열린 PR 경로 대조상 직접 충돌 0, 선행 동일 stem 공식 plan·감사 0): `archive/exams/similar/middle/m2/2mid/19_동산중_2학기_중간_중2_유사.js`(25문항/P이미지20), `archive/exams/similar/middle/m2/2mid/19_신흥중_2학기_중간_중2_유사.js`(23문항/P이미지21). 합계 예상 **48문항/96축**, 착수 때 새 main·PR 경로·현행 JS와 이미 완료된 대상 재검사 필수.
