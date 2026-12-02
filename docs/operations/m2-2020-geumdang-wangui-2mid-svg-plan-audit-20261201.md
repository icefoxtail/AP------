# 2020 금당중·왕의중 중2 2학기 중간 유사 SVG PLAN_ONLY — 2026-12-01

## 기준·충돌 조회·보존 범위

- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 해당 capability 계약을 읽었다. 기존 JS·P SVG·레거시 `_plans`·엔진·타 작업은 읽기 전용이며 이번 변경은 공식 `production/plans`와 본 운영 감사 문서에 한정한다.
- 시작 최신 원격 `main`은 **`a7e99a647cc71b32d966eb78cfb7562ce573c79f`**로 직전 연향·이수 중간 유사 **PR #3994 병합**을 포함한다. 제출 직전 원격 `main`이 **`8708ed2b1`**로 전진해 #3995의 고1 금당·효천 공식 계획 7개·운영 감사와 저장소 메타 등록 변경이 추가됨을 확인했다. 이번 두 중2 시험지·계획·감사 경로와 교차하지 않으므로 작업 기준을 최신 `main`으로 재정렬한다. 선행 감사의 신규 파일 **원격 blob SHA 12/12 일치 보고**는 선행 증거로만 참고했으며 다시 쓰지 않는다.
- 대상 JS는 `archive/exams/similar/middle/m2/2mid/20_금당중_2학기_중간_중2_유사.js` (blob **`c14f926d0df75b23480feeb75b28e147988ff1f0`**)와 `20_왕의중_2학기_중간_중2_유사.js` (blob **`e6cfccc98d42f5f96a1105b5b731bd12f18dcab6`**). 실제 문항 수는 **각 24개**이다. 두 정확한 stem의 공식 production plan·감사서는 작업 전 없었고, 레거시 `_plans`는 공식 production 산출물로 간주하지 않았다.
- 최신 조회에서 열린 PR **189개**, #956 이외 **188개** 변경 파일 목록 **4,005경로/고유 3,823경로** 조회 성공, 이번 두 JS·기존 SVG·새 공식 plan 폴더·운영 감사 경로의 직접 교차 **0**. #3991은 다른 경로만 변경한다. #1985의 변경 파일 목록은 3쪽 확인하여 공유 엔진과 타 시험지 관련 파일임을 확인했고 이번 정확한 stem 교차는 없었다. **#956** 파일 조회 첫 쪽은 200이나 둘째 쪽은 계속 **422** `diff is taking too long to generate`이므로 **`EVIDENCE_DEBT`** 유지: #956 전체 파일 무충돌을 단언하지 않는다.
- **Draft #3964**는 여전히 OPEN·draft로 보존한다. 기존 **2018 동산 2중간 q06**, **2019 이수 2중간 q23**, **2019 신흥 2기말 q09**, **2019 연향 2기말 q20**, **2020 신흥 2기말 q05·q24**의 각각의 OPEN 상태·원문·기존 자산 역시 그대로 둔다. 어떤 기존 PR도 수정하거나 닫지 않았다.

## 총 48문항 / P·S 독립 96축 전수 감사

| 시험지 | 문항 | P축 독립 판정 | S축 독립 판정 | 현행 P SVG 정적 검증 | 신규 S plan |
| --- | ---: | --- | --- | ---: | ---: |
| 2020 금당중 2중간 유사 | 24 | KEEP 20 · EXEMPT 3 · BLOCKED_CONTENT 1 | PLAN 5 · EXEMPT 18 · BLOCKED_CONTENT 1 | 21/21 | 5 |
| 2020 왕의중 2중간 유사 | 24 | KEEP 9 · EXEMPT 15 | PLAN 4 · EXEMPT 18 · BLOCKED_CONTENT 2 | 9/9 | 4 |
| **합계** | **48** | **KEEP 29 · EXEMPT 18 · BLOCKED_CONTENT 1** | **PLAN 9 · EXEMPT 36 · BLOCKED_CONTENT 3** | **30/30** | **9** |

- 두 `VISUAL_AUDIT.md`는 **qid 01–24를 각각 한 행씩**, P축과 S축 각각에 판단 사유를 기록했다. 매 문항의 발문·선택지·정답·해설을 개별 검토하고 수학적으로 검산했다. 단순 산술·논리로 충분한 축은 SVG 추가 없이 `EXEMPT`; 기존 문제 SVG로 충분한 축은 `KEEP`; 본문이 성립하지 않는 축은 `BLOCKED_CONTENT`다.
- 현행 P SVG **30개**는 JS 참조 경로 존재, XML 파싱, 루트 `role="img"`, 비어 있지 않은 `<title>`·`<desc>`, `aria-labelledby` ID 참조를 모두 확인했다. 기존 SVG의 주어진 도형·표식과 문제 조건을 정적으로 대조했으며 기존 파일은 수정하지 않았다. 이는 렌더/화소/화면 비교가 아닌 **정적 구조·의미 패리티 검사**이며, 금당 q17의 원본 내용 오류는 이 PASS에 포함된 적이 없다.
- 새 내용상 OPEN 3문항(원본·정답·해설·기존 SVG 무변경):
  - **금당 q17:** P·Q가 각각 AD·BC 중점이어도 표기 순서 `APQC`가 일반적으로 평행사변형이 아니다. 예 A(0,0), B(2,0), C(2,2), D(0,2), P(0,1), Q(2,1)에서 PQ와 CA는 (1,1)에서 교차한다. 발문·보기·답 ④ 및 풀이의 판정 논리를 별도 내용 수리 필요로 기록, P/S 양축 `BLOCKED_CONTENT`.
  - **왕의 q20:** 토요일·일요일 무강수 확률을 0.8×0.6으로 곱하려면 두 사건의 **독립** 조건이 필요하다. 주어진 주변확률에서 교집합은 0.4–0.6 범위이므로 48% 답이 유일하지 않다. S `BLOCKED_CONTENT`.
  - **왕의 q24:** A 성공률 3/4, B 성공률 4/5에서 정확히 한 명만 성공할 확률 7/20은 **독립**일 때만 성립한다. 일반적인 가능한 범위는 1/20–9/20이다. S `BLOCKED_CONTENT`.
- 이 세 내용 오류를 엔진 미지원과 혼동하지 않으며 임의 수정을 가하지 않았다. 추후 JS·정답·해설 수리 권한을 별도로 얻은 담당자가 수정 및 양축 재감사를 수행해야 한다.

## 공식 production plan 9개와 독립 수학 검산

| 시험지 | S축 | 파일 | 실제 도형/곡선에 새로 담은 결정적 관계와 계산 |
| --- | --- | --- | --- |
| 금당 | q06 | `q06-solution.plan.json` | P(−4,0), Q(0,6), R(6,0), O(1,1), 수직이등분선의 세 직각과 F(1,0): PF=FR=5 |
| 금당 | q07 | `q07-solution.plan.json` | 세 중심각 124°·132°·104°와 같은 반지름, 세 밑각 24°·38°·28°의 합 90° |
| 금당 | q12 | `q12-solution.plan.json` | 둔각 이등변 반례 A(−3,0), B(3,0), C(0,2)의 외심 O(0,−5/4) — 삼각형 외부 |
| 금당 | q21 | `q21-solution.plan.json` | 8-15-17 직각삼각형 내심 I(3,3), 세 접점·세 직각·같은 접선 쌍; r=(8+15−17)/2=3 |
| 금당 | q23 | `q23-solution.plan.json` | 직사각형에서 공통 변·같은 대응 변·두 직각의 SAS 합동으로 PR=SQ |
| 왕의 | q04 | `q04-solution.plan.json` | `ab>0`, `bc<0`가 뜻하는 음의 기울기·양의 y절편에 대해 **대표 예시** y=−x+1을 제시; 원래 미지수의 실제 값이라고 주장하지 않음 |
| 왕의 | q06 | `q06-solution.plan.json` | A(0,0), B(−5,8), C(8,5): AB=AC=√89, 수선 BD=8·CE=5, RHA 대응 DA=5·AE=8, DE=13 |
| 왕의 | q11 | `q11-solution.plan.json` | 중심각 3:4:5 → 90°·120°·150°, 대응 원주각 ACB=45° |
| 왕의 | q12 | `q12-solution.plan.json` | 내심의 각이등분·DE∥BC에서 DB=DI=51/8, EC=EI=3, DE=DB+EC |

- capability는 **`construction-spike-v1` / `PLANE_FIGURE_v1` 8개**, **`multi-curve-figure-v1` 1개**. 실제 `mathPlan` 점 좌표·직각·중점·등변·합동 및 대표 곡선의 계수·부호를 독립 수치/기호 재계산으로 **9/9 PASS**. P축에 답을 선공개하는 신규 plan은 없다.
- `sourceQuote`: 작도 capability 8개 **8/8**을 원본 JS의 실제 평가된 발문·풀이 문자열 내 **연속 12–40자**로 확인. multi-curve q04는 그 capability 계약상 별도 `sourceQuote` 의무가 없다. `sourceConditions[*].mappedTo`: **44/44** 실제 계획 객체 경로·배열 인덱스 존재 확인. `newVisualInformation`: **9/9 계획 × 최소 2항목 = 18개**, 실제 점·선·각·길이·곡선 정보와 대응. 문자열 검사와 필드 존재 확인을 시각적 렌더 검증으로 확대 해석하지 않는다.

## 공식 검사 및 실행하지 않은 범위

| 검사 | 결과 | 해석 |
| --- | --- | --- |
| 공식 `plan-lint.cjs --shallow` | **9 OK / 0 FAIL / 0 SKIP** | 신규 공식 계획 9개 전부 |
| 공식 `plan-lint.cjs` full | **9 OK / 0 FAIL / 0 SKIP** | 신규 공식 계획 9개; 잠금 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`, 잠금 npm 의존성 및 Python 라이브러리를 Git 미추적 임시 의존성 경로에서만 사용 |
| `author-guide.test.mjs`, `author-guide-coverage.test.mjs`, `plan-lint-notes.test.mjs` | **19 PASS / 0 FAIL / 0 SKIP** | 관련 비렌더 회귀 테스트만 실행 |
| JS 구문·기존 P SVG 정적 구조·신규 plan 수학 불변식 | **2/2 · 30/30 · 9/9 PASS** | 기존 파일 무변경, 렌더 없이 정적으로 확인 |
| `sourceQuote` / `mappedTo` / 새 시각 정보 | **8/8 · 44/44 · 18항목** | capability별 원문 근거 및 객체 필드 존재 계약 |

- 이 범위에서 확인된 엔진 미지원 기능은 **`ENGINE_CAPABILITY_PENDING 0`**. 추후 실환경에서 미지원 기능 발견 시 요구 시각정보·실패 코드·P/S축을 `ENGINE_CAPABILITY_PENDING`으로 명세하고 엔진을 수정하지 않고 다음 사이클에 넘긴다.
- **`NOT_RUN`**: 엔진 개발·수정, 렌더·복구, PNG/SVG 신규 생성, JS 이미지 연결, 학생 화면·브라우저, 모바일, A4, 인쇄, 배포/production 검증, 렌더 픽셀 패리티. 공식 full lint는 렌더 자체가 아니며 실제 화면·인쇄 상태를 보증하지 않는다.
- 의도한 변경은 **신규 공식 plan JSON 9개 + `VISUAL_AUDIT.md` 2개 + 본 감사 1개 = 12개 신규 파일**뿐이다. PR 병합 시 최신 `main`·변경경로·충돌을 재확인하고, 병합 이후 원격 `main` 각 신규 파일의 blob SHA를 로컬 파일과 비교한다. 그 검증이 끝나기 전에는 병합·SHA 일치를 완료로 기재하지 않는다.

## 다음 PLAN_ONLY 사이클 잠정 후보 및 인계

1. `archive/exams/similar/middle/m2/2mid/20_풍덕중_2학기_중간_중2_유사.js` — 기존 P SVG 12개, 시작 기준 같은 stem 공식 plan 0개.
2. `archive/exams/similar/middle/m2/2mid/21_연향중_2학기_중간_중2_유사.js` — 기존 P SVG 17개, 시작 기준 같은 stem 공식 plan 0개.

위 순서는 잠정적이다. 다음 사이클 시작 시 **최신 `main`과 열린 모든 PR의 실제 변경 파일 목록**, 감사·공식 production 계획·원본 JS blob·기존 SVG를 재조회하고 선행/충돌/기완료이면 다른 적격 두 시험지로 교체한다. **#956 EVIDENCE_DEBT, Draft #3964, 기존 및 이번 CONTENT OPEN**을 보존한다. 여전히 PLAN_ONLY여야 하고 엔진·JS·렌더·배포는 범위 밖이다.
