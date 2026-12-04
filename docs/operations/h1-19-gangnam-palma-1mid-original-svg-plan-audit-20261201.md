# 2019 강남여고·팔마고 고1 1학기 중간 원본 SVG production — PLAN_ONLY 1사이클 (2026-12-01)

## 기준선·우선순위·열린 작업과의 분리

- 착수 `origin/main` **`b43f173f0b5879ad110e3479d143053b42fd7e1d`**에서 직전 2019 금당고·효천고 PR #3995의 후속으로 **이번 두 원본만** 독립 선정했다. #3995의 **MERGED**(merge `8708ed2b1be9094a1ada6bc91643356524a1ea97`)는 별도 확인했으며 신규 7파일 원격 blob 일치의 직전 보고를 보존한다. PR 직전 원격 main은 **`f9bd74ffe066a24760271d18b5cd8d6d7d8f09fe`**로 전진했으나 그 사이 신규 변경 **10경로는 대상 JS·공식 plan·감사와 모두 불일치**해 충돌이 없음을 재검증했다. 이전 7파일을 건드리지 않았다.
- 정확한 원본은 `archive/exams/original/high/h1/1mid/19_강남여고_1학기_중간_고1_기출.js` (**26문항**, blob **`82d37fcd328d38e41d395d6054bbe8eda65e3bbc`**)와 `archive/exams/original/high/h1/1mid/19_팔마고_1학기_중간_고1_기출.js` (**21문항**, blob **`981031846d579888d61d1ac98e14ed74fa5d86ba`**)다. 양쪽 id는 각각 연속·중복 없음, `standardCourse: 수학(상)` **47/47**. 원본 JS·메타는 수정하지 않았다.
- 두 exact stem 모두 착수 main의 `archive/tools/geometry-equation/production/plans/<stem>/`에 기존 공식 plan과 `VISUAL_AUDIT.md` **0**, 동일 캠페인 운영 감사 **0**이었다. `_plans`, 4-slot, 독립 figure ledger는 공식 production plan으로 오인하지 않았다. 현행 `production/AUTHOR_GUIDE.md`의 capability별 스키마 및 공통/시각 규범, 상위 최신 작업 지침을 대조했다.
- PR 직전 열린 PR **190/190**의 실제 제목·본문과 전체 changed-files 경로 재조회: **189/190 성공**, 총 **4,009 경로 / 고유 3,825 경로**. 이번 **신규 6경로와 조회 성공 PR 직접 겹침 0**. #1405는 두 대상 stem의 `archive/data/item-4slot/original/high/h1/1mid/*.4slot.json` **메타 경로**를 건드리지만 공식 plan·감사와 별개 소유이므로 수정하거나 충돌로 단정하지 않았다. #3999·#4000 추가 공개 PR을 포함해 재조회했으며 #1985·#3930 등 타 업무 보존.
- **#956 = EVIDENCE_DEBT / OPEN**: GitHub changed-files API가 `HTTP 422: diff is taking too long to generate`로 실패. 190/190 전수 changed-files PASS라고 기재하지 않고 이 예외를 기존 OPEN 그대로 유지한다. 미조회 PR 충돌 불가능성도 증명했다고 주장하지 않는다.

## 전 문항 P/S 분리 감사와 독립 수학 검산

| 대상 | 문항 / P+S 축 | P 기존 PNG / EXEMPT | S 기존 충분 / 새 BENEFICIAL / EXEMPT | 링크된 S SVG |
|---|---:|---:|---:|---:|
| 2019 강남여고 1mid | 26 / 52 | 1 / 25 | 6 / **2** / 18 | 7 (q12 기존 자산은 보완 대상) |
| 2019 팔마고 1mid | 21 / 42 | 1 / 20 | 3 / **1** / 17 | 3 |
| **합계** | **47 / 94** | **2 / 45** | **9 / 3 / 35** | **10** |

- 모든 **47 qid의 P·S 서로 다른 이유·정답 대조·계산 결과**는 각 exact stem의 `VISUAL_AUDIT.md`에 행별 기록했다. 47문항 자동 증명이라 주장하지 않으며, 별도 독립 **SymPy 21그룹 PASS**(강남 q03·07·08·09·11·12·16·19·21·22·24·25·26의 13그룹; 팔마 q07·10·14·15·16·19·20·21의 8그룹)를 교차 계산했다. 남은 행 역시 원문·해설의 산술·보기·근과 계수 비교를 직접 감사했다.
- 현재 연결 P PNG 강남 **q21.png 505×545 RGB**, 팔마 **q4.png 1350×265 RGB**, **2/2** 경로 및 파일/PNG 구조 확인. 현재 연결 S SVG **10/10** 경로 존재, XML 파싱, SVG 루트 `role="img"`, `<title>` 및 `<desc>` 확인. 팔마 q07·14·18의 세 v2 SVG에는 `<image>`가 **각 2개** 있어 XML 헤더만으로 내용의 실제 곡선·수치·픽셀 패리티는 입증되지 않는다. 예전·비연결 SVG도 보존했다.
- **강남 q12-S 발견:** 현행 연결 `q12-solution.svg` 제목은 `k=2`의 **두 교점 예시**다. 원문의 '오직 한 쌍'을 만족하는 값은 **`k=3`**, 접점은 **`T(1,2)`**. 현행 그림을 정답 조건 도식으로 간주하지 않으며 새 보완 *plan*을 추가했다. 원 SVG 교체 및 JS 재연결은 본 사이클에서 하지 않아 **해당 기존 자산 시각 보완 OPEN**으로 남는다.
- 원본 PDF/스캔 직접 대조는 이번 재료에 없으므로 **EVIDENCE_DEBT**. 파일 구조 검사·정적 모델의 PASS를 실제 렌더된 글자·이미지 품질의 PASS로 올려 쓰지 않는다.

## 신규 공식 solution plan 3개와 capability별 증거

아래 JSON 경로는 모두 `archive/tools/geometry-equation/production/` 기준. 문제축 신규 제작 **0**, 해설축 **3**.

| exact stem / JSON | capability | 실제 선언한 시각 관계 |
|---|---|---|
| `plans/19_강남여고_1학기_중간_고1_기출/q10-solution.plan.json` | `number-line-figure-v1` | `D=28−4k≥0`, 자연수 `1..7`의 **0 열린점·7 닫힌점** 및 정수점 7개 |
| `plans/19_강남여고_1학기_중간_고1_기출/q12-solution.plan.json` | `polynomial-spike-v1` | 포물선 `y=−x²+x+2`, `k=3` 직선 `y=3−x`, 접점 `T(1,2)`와 접선 기울기 `−1`; 기존 `k=2` 예시를 보완 |
| `plans/19_팔마고_1학기_중간_고1_기출/q20-solution.plan.json` | `number-line-figure-v1` | 허수부가 0인 두 후보 `−2±2√2` 및 `k>0`을 별도 행에 배치, 음수 후보 제외·양수 후보 포함 판정 |

- 공식 `AUTHOR_GUIDE.md` 계약에 따라 **`polynomial-spike-v1`에는** 정확한 원문 연속 인용 `sourceQuote` **1/1, 29자**를 두었고 JS에 그대로 존재함을 확인. 반대로 **`number-line-figure-v1` top-level은 `sourceQuote`를 금지**하므로 수직선 2/2에는 미기재했다. 허용 키를 capability 사이에서 혼용하지 않았다.
- `sourceConditions` **7/7**이 근거 식과 유도 경계를 명시한다. 그 안의 `mappedTo` **16/16** 경로는 최종 JSON 실존 필드를 가리킨다. `newVisualInformation` **6항목**은 각 도형으로 추가로 읽히는 조건을 서술하며 `caption`/접근성 텍스트만으로 근거 필드를 대체하지 않는다.
- 공식 정적 수직선 solver: 강남 q10은 **`1,2,3,4,5,6,7`** 실제 정수점 및 `(0,7]` 끝점, 팔마 q20은 정확한 두 무리수의 수치 순서(약 −4.828, +0.828)와 `within`에 따른 음수 CROSS / 양수 포함 표시를 확인했다. 공식 Python `frame_graph → graph → specFor`: 강남 q12 이차식 계수 **`[2,1,−1]`**, `POINT (1,2)` 및 직선 계수 **`[−1,−1,3]`** 확인. 원식 대입과 미분 `f′(1)=−1`도 일치한다.
- 이번 세 plan에서 새로 확인된 엔진 미지원 **0**. 기능 부재를 임의 SVG나 다른 도형으로 속여 대체하지 않는다. 기존 **ENGINE_CAPABILITY_PENDING**은 아래처럼 열어 둔다. 화소 수준 **DRAWN_FEATURE_PARITY = NOT_RUN**.

## 공식 검증·변경 범위·PLAN_ONLY 경계

| 검사 | 결과 |
|---|---|
| 대상 JS `node --check`, qid·과목·연결경로, 인라인 그림 슬롯 | **2/2 PASS**; 유일 id 47, 수학(상) 47/47, P2+S10 연결 **12/12** 존재, `<img>`·`<svg>`·`[그림:]` 인라인 새 슬롯 **0** |
| 신규 JSON 파싱, capability별 `sourceQuote`, `sourceConditions`/`mappedTo`/`newVisualInformation` | **3/3**; 인용 허용 1·금지 누락 2; **7/16/6** |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **3/3 OK**, FAIL 0, SKIP 0 |
| 공식 `ops/claude-batch/plan-lint.cjs` (full) | **3/3 OK**, FAIL 0, SKIP 0. 공식 `setup-spikes.mjs`의 잠금 의존성 및 NotoSansKR.ttf SHA256 **`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`** 확인 |
| 관련 비렌더 `number-line-surd-ends`, `graph-overlays`, `plan-lint-notes`, `polynomial-notation` 테스트 | **16/16 PASS**, FAIL 0, SKIP 0 |
| 정적 구조·모델 / 독립 검산 | 기존 P PNG **2/2**, 기존 SVG **10/10** XML+접근성 구조, 신규 solver/spec **3/3**, 별도 SymPy **21그룹 PASS** |
| `git diff --check`, `git diff --cached --check`, 변경 파일 목록 및 PR 게이트 | **양쪽 diff 체크 PASS**, staged 변경 **신규 6파일/255삽입**, 다른 추적 파일 수정 0; 원격 merge와 blob 비교는 별도 게이트 |

**절대 NOT_RUN (요청 범위 밖):** 엔진 개발·수정, Chromium/공식 SVG 렌더·복구, PNG/SVG 생성·교체, JS 이미지 연결, 학생 화면/PC·모바일·390px·A4·PDF·프린터·인쇄·실배포 검증, 렌더 화소/이미지의 눈 검사. 이번 산출물은 **신규 plan JSON 3 + 시험지별 `VISUAL_AUDIT.md` 2 + 본 운영 감사서 1 = 텍스트 6개**뿐이다. 기존 JS·SVG·PNG·메타·테스트·타 PR 파일은 보존한다.

## OPEN 이관·다음 인계

- **OPEN 보존:** #956 422; 2022 효천고 1mid **q14-S** mapping debt; 2020 순천고 **q12-S** 접점·순천여고 **q23-S** 경우 분리; 2019 순천고 **q06-S·q10-S** 정적 관계 및 순천여고 **q10·q22-S** title/desc·**q20-S** title 의미; 2019 매산고 **q05-S**·매산여고 **q23-S** 이전 계획의 미렌더 후속; 2019 매산여고 **q13-S** 12³ 외피/10³ 내부 격자 **ENGINE_CAPABILITY_PENDING**. 여기에 이번 강남 q12-S `k=3` 접점 새 보완 plan의 **미렌더/미연결 후속 OPEN**을 추가한다. 타 업무·기존 OPEN을 해결 표시하지 않는다.
- **다음 예비 후보(미착수·다음 사이클 재확정 필수):** `archive/exams/original/high/h1/2mid/19_금당고_2학기_중간_고1_기출.js`와 `archive/exams/original/high/h1/2mid/19_복성고_2학기_중간_고1_기출.js`. 다음 담당자는 최신 main, 실제 OPEN PR 변경 경로(#956 예외 포함), 정확 stem 공식 plan·감사를 먼저 재검증하고 충돌·기완료면 동등한 고1 시험지 두 개로 바꾼다. 두 후보를 이번 47문항 감사·검증 집합에 넣지 않았다.
- 새 plan의 정적 검증 PASS는 SVG 완성이나 웹 화면 검증을 뜻하지 않는다. PR 병합이 보호 규칙에 의해 허용될 때에만 진행하고 병합 후 **6개 각각의 원격 main Git blob SHA**를 비교한다.
