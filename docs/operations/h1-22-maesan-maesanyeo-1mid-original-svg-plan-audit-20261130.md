# 2022 매산고·매산여고 1학기 중간 고1 기출 SVG production 감사 — PLAN_ONLY

**기준일:** 2026-11-30 (KST)
**저장소:** `icefoxtail/AP------`, 기준 `origin/main` `70c6aa92b66fc6c5b900ac497a2a409677e95380`
**범위:** 정확히 두 시험지, 신규 제작용 공식 plan 2개와 시험지별 P/S `VISUAL_AUDIT.md` 2개, 본 운영 감사서 1개 — 총 신규 파일 5개. 기존 JS·PNG·SVG·엔진·4-slot 메타·Windows 큐·타 PR의 변경은 전부 보존.

## 1. 원격 선택 및 충돌 판정

1. 직전 **#3935**는 closed/merged이며 merge SHA `999bb6168888bedf2ae30d27759f496793676388`. 2022 강남여고·금당고 5개 신규 파일은 재작업하지 않았다.
2. 이번 두 JS `22_매산고_1학기_중간_고1_기출.js`, `22_매산여고_1학기_중간_고1_기출.js`는 최신 main에 존재한다. 각각 20문항, 22문항이며 id 연속. 해당 정확한 stem의 공식 `archive/tools/geometry-equation/production/plans/<stem>/`과 운영 감사서는 **사전 부재**. 원본 기존 자산이나 다른 학기 plan은 기완료 판정 근거가 아니다.
3. 열린 PR **190건**을 GitHub 실제 changed-files API로 조회해 **189건 성공**; 반환 변경 경로 3,995개·고유 경로 3,810개. 이번 두 JS, 두 신규 plan, 두 `VISUAL_AUDIT.md`, 운영 감사서, 두 대상 기존 이미지 디렉터리와 **성공 응답의 직접 경로 충돌 0**. 유일하게 **#956**은 changed-files API `422 / diff not_available / Sorry, this diff is taking too long to generate`로 목록 조회가 실패하여 **EVIDENCE_DEBT**(190/190 무충돌 확정 아님).
4. 열린 **#1405**는 이 두 stem의 `archive/data/item-4slot/original/high/h1/1mid/<stem>.4slot.json`을 포함한다. **4-slot 메타와 공식 `production/plans/`는 다른 계약과 다른 경로**이며 메타에 쓰지 않는다.
5. 열린 **#1985 Draft**의 `23_여수여고_1학기_중간_고1_기출.js`, q16·q17 문제 SVG 및 config가 실제 변경 파일에 있다. 따라서 **2023 여수여고는 다음 후보에서 제외**한다. 이번 2022 매산고·매산여고의 경로와는 무충돌.
6. 열린 **#3930 Draft**는 `.github/workflows/archive-pages-release.yml`, 테스트 2개, 배포 도구 3개 총 **6개 경로**. 본 다섯 파일과 경로가 겹치지 않으며 배포/학생 화면 완료 근거로 사용하지 않는다.

## 2. 42문항 / P·S 84축 독립 감사

| 현행 JS | 과목(현행 문항별 필드) | P 축 | S 축 | 직접 연결 기존 자산 | 신규 제작용 공식 plan |
| --- | --- | --- | --- | --- | --- |
| 2022 매산고 1mid 기출 | 수학(상) 20/20 | EXEMPT 20 | EXEMPT 19, BENEFICIAL q15 | P q18 PNG 1, S q07·11·12·18·20 SVG 5 | `q15-solution.plan.json` |
| 2022 매산여고 1mid 기출 | 공통수학1 22/22 | EXEMPT 22 | EXEMPT 21, BENEFICIAL q15 | P q02 PNG 1, S q06·07·11·12·15·16·17·21·22 SVG 9 | `q15-solution.plan.json` |
| **합계** | **42문항** | **EXEMPT 42** | **EXEMPT 40 / BENEFICIAL 2** | **PNG 2 / SVG 14 = 16** | **2개** |

- **REQUIRED 0, BENEFICIAL 2, EXEMPT 82, BLOCKED 0**, 두 시험지별 qid마다 P/S 독립 판단·근거·개별 수학 계산은 각 `VISUAL_AUDIT.md`에 남겼다. 이미 제공한 원본 음영·표·기존 SVG를 새 plan으로 복제하지 않는다. EXEMPT는 추가 plan 면제이지 기존 그림 무효화가 아니다.
- 현행 두 JS `node --check` 통과(2/2). 직접 연결 이미지 경로 **16/16** 실존, 기존 SVG **14/14** XML 파싱 및 루트 `role="img"`·`title`·`desc` 존재 확인. PNG q18(매산고: 음영 PQRS와 중점 Q·평행 PS/QR), q02(매산여고: 조립제법 표 b, −1, d, a)는 파일을 직접 열어 위치·조건을 확인했다.
- 독립 SymPy 1.14.0 검산: q15 두 사례의 `f−g` 인수분해·교점·곡선 꼭짓점, 매산고 q18 `20t−15t²` 최대 `20/3`, q20 공통근 y=6·k=38·최종 51, 매산여고 q17 매개변수 해의 합 2, q22 세 변수식의 정확 인수분해를 검사했다. 나머지 qid 역시 현행 발문·보기·답·해설의 계산을 행별로 직접 대조했다.
- 원본 2022 출제 PDF의 **실바이트 대조 자료는 현 checkout에 없음** → `EVIDENCE_DEBT`. 승인된 현행 JS와 실제 연결 자산을 교육·수학적 판정의 중심으로 사용하며 출제 PDF와 바이트 동일하다고 주장하지 않는다.
- 매산고 q03의 발문 뒤 무관한 `(단, a, b, c은 상수)`는 시각자료 판단에 영향 없는 원문 소견이다. 요청된 PLAN_ONLY 범위를 넘어 JS를 고치지 않았다.

## 3. 신규 두 plan의 계약과 도형 정보

- 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`와 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`를 확인. `piecewise-polynomial-spike-v1`의 연속 한 조각과 이차 `referenceCurves[0]`가 두 포물선을 실제 좌표계에 그리는 계약을 사용했다.
- 매산고 q15-S: 기존 연결 해설 그림 없음. `a=3,b=28` 대표 사례의 `f=x²−12x`, `g=−x²+6x−28`와 교점 `A(2,−20)`, `B(7,−35)` 및 꼭짓점 `V(6,−36)`, `G(3,−19)`를 그린다. `f−g=2(x−2)(x−7)`로 근의 차 5를 별도 검산. 이 **대표 그림만으로 ㄴ의 전칭 진위나 ㄷ을 증명했다고 주장하지 않는다**.
- 매산여고 q15-S: 기존 연결 `q15-solution-v3.svg`는 `a=3,b=28` 일반 사례. 이를 보존하면서 새 plan은 **ㄷ의 경계 a=5,b=100**을 보여 준다. `f−g=2(x−5)(x−10)`이고 `A(5,−75)`는 g 꼭짓점, `B(10,−100)`은 f 꼭짓점이며 `g(α)−f(β)=25=5a²−b`가 실제 성립한다.
- `sourceQuote`는 현행 발문과 **글자 그대로 일치**: 매산고 14자 / 매산여고 12자(`12~40` 지원 범위). 이 capability에서 필드가 지원되며 수직선처럼 별도 예외 계약을 적용하지 않는다.
- `sourceConditions[].mappedTo`: **8/8 + 8/8 = 16/16 모두 실제 plan 필드 존재**. `newVisualInformation`은 각각 실제 `referenceCurves`, `requiredPoints`, `sampleNote`의 그려지는 정보에 묶여 있고, 캡션만으로 패리티를 주장하지 않는다. 정답을 암시할 수 있는 수치·교점은 오직 **해설(S)** plan에 기재한다. 면 채움 없음.
- 별도 정적 `DRAWN_FEATURE_PARITY`: 두 함수의 정확한 계수·꼭짓점·교점·차 5를 현행 JS와 독립 대조하여 2/2 PASS. **실제 SVG 픽셀 품질이나 글자 배치 검수로 확대하지 않는다**.

## 4. 검사 결과 및 미실행 경계

| 게이트 | 실행 범위 | 결과 |
| --- | --- | --- |
| JS 파싱 (`node --check`) | 현행 두 원본 JS | PASS 2/2 |
| 연결 자산 경로 | PNG 2 + SVG 14 | PASS 16/16 |
| 기존 SVG XML·접근성 | 연결 SVG 14 | PASS 14/14 |
| `sourceQuote` 길이·실문장 / `mappedTo` | 공식 plan 2개 | PASS 2/2 및 16/16 |
| 수학·정적 DRAWN_FEATURE_PARITY | 공식 q15-S 2개 | PASS 2/2 |
| 공식 `plan-lint.cjs --shallow` | 신규 plan 2개 | OK 2 / FAIL 0 / SKIP 0 |
| 공식 `plan-lint.cjs` full | 잠금 폰트 SHA-256 `194018e6b2b2…`와 SymPy 1.14.0 사용, 신규 plan 2개 | OK 2 / FAIL 0 / SKIP 0 |
| `git diff --check`, `git diff --cached --check` | 신규 파일 5개 | 커밋 전 별도 실행·기록 |

**NOT_RUN:** 신규 SVG 렌더, 새 PNG 생성, Chromium, PC·390px 학생 문제/해설 화면, A4·인쇄, 픽셀·실물 시각 패리티, Windows 큐, 실제 게시·배포. 본 작업은 **PLAN_ONLY**이며 원본 이미지 직접 열람과 SVG XML 검사는 그 이후 단계의 PASS가 아니다.

## 5. 다음 사이클 후보·인계

1. `archive/exams/original/high/h1/1mid/22_복성고_1학기_중간_고1_기출.js` — 현행 22문항, 이미지 디렉터리의 기존 파일 15개. 별도 공식 production plan·운영 감사 부재; 성공 조회된 열린 PR과 정확한 JS/공식 plan/자산 변경 경로 충돌 없음.
2. `archive/exams/original/high/h1/1mid/22_순천여고_1학기_중간_고1_기출.js` — 현행 23문항, 이미지 디렉터리의 기존 파일 18개. `archive/exams/original/.../22_순천여고..._plans/q18-readable-v3.visual.json`은 **레거시 파일**이지 이번 범위의 공식 production plan이 아니다. 성공 조회된 열린 PR과 정확한 경로 충돌 없음.

다음 시작 시 실제 최신 `main`/열린 PR 변경 경로 전체/기존 감사/공식 plan/JS·이미지 링크를 재확인한다. **#956 changed-files 422 EVIDENCE_DEBT**, **#1405 4-slot 별개**, **#1985 여수여고 제외**, **#3930 Draft 별개**를 계승하되 새 사실이 나오면 갱신한다. 정확히 두 적격 시험지를 선택하여 P/S 독립 전수 감사, 독립 검산, 공식 plan·VISUAL_AUDIT·운영 감사와 shallow/full lint 후 PR/정상 병합/원격 blob SHA를 재검증한다. 신규 렌더·PNG·PC·390px·A4·인쇄·학생 화면은 별도 승인 전 `NOT_RUN`으로 유지한다.
