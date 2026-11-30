# 2026 효천고 1학기 기말 고2 대수 유사 — P/S 독립 SVG 감사

2026-11-30 · PLAN_ONLY / 타 PR 경로 보존

## 기준

- 현행 JS: `archive/exams/similar/high/h2/1final/26_효천고_1학기_기말_고2_대수_유사.js`, `main` `8d084988c804f1f7917947018d87adfb48aee8d8`. 2022 대수 23문항, 문항/해설 46축을 독립 검토.
- 확인 지침: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 해당 capability·sourceCondition 계약.
- REQUIRED 4축 / BENEFICIAL 9축 / EXEMPT 33축. 필요 그림 13축은 열린 Draft PR #3355(`acd82876517675b94cf3b3cb1bf41866d3463fed`)의 **기존 공식 plan 13개와 정확히 대응**한다. 본 감사에서 중복 신규 plan 0개. #3355와 JS·SVG·원본 자산·레거시·엔진·Windows 큐는 변경하지 않는다.

## 전 문항 P/S 판정·수학 검산

| qid | P 판정 | S 판정 | 독립 재계산·그림의 결정적 관계 |
| --- | --- | --- | --- |
| 01 | EXEMPT | EXEMPT | 부채꼴 S=10·4π/2=20π |
| 02 | EXEMPT | EXEMPT | 주기 π,π,π,π/2,2π → ④ |
| 03 | EXEMPT | BENEFICIAL q03-S | 넓이 8·5·(3/5)/2=12; 높이·직각 |
| 04 | EXEMPT | EXEMPT | 공차 4, a15=46 |
| 05 | EXEMPT | EXEMPT | 100+10+12=122 |
| 06 | EXEMPT | BENEFICIAL q06-S | tan 점근선 0·π·2π; 해 (0,3π/4]∪(π,7π/4] |
| 07 | EXEMPT | EXEMPT | a_n=2n+4<41 → 1≤n≤18 |
| 08 | EXEMPT | EXEMPT | 공비 4, 첫째항 1, a4=64 |
| 09 | EXEMPT | BENEFICIAL q09-S | 수직선 y=−2x, P(1,−2), sinθcosθ=−2/5 |
| 10 | EXEMPT | REQUIRED q10-S | b=1/2, c=−2π/3, a=4, 합 9/2−2π/3; 곡선 위 정확한 π 점 두 개는 미지원 |
| 11 | EXEMPT | BENEFICIAL q11-S | 7차 소거 후 513번째 원항, 값 131 |
| 12 | EXEMPT | BENEFICIAL q12-S | |cos(πx/2)|=1/4, 4주기에서 교점 8개 |
| 13 | EXEMPT | EXEMPT | g−f=n(n+1)(n+5)/6, b/a=30 |
| 14 | REQUIRED q14-P | BENEFICIAL q14-S | BC=CD=5, cosθ=5/7, R=35√6/24 |
| 15 | EXEMPT | BENEFICIAL q15-S | R=4, cosB=3/8, AD=55/8 |
| 16 | EXEMPT | EXEMPT | A_k=[3k−2,5k] (원항 번호), p=2…7, 합 27 |
| 17 | REQUIRED q17-P | BENEFICIAL q17-S | CE=12, DE=EB=18, BD=27, AD=3√46 |
| 18 | EXEMPT | EXEMPT | r=3, a_n=3^(n−1) |
| 19 | EXEMPT | EXEMPT | a5=2+2(1+2+3+4)=22 |
| 20 | EXEMPT | EXEMPT | 제2사분면, sinθ−cosθ=√17/3 |
| 21 | EXEMPT | EXEMPT | 둘레 8+4θ, 넓이 8θ → θ=3 |
| 22 | REQUIRED q22-P | BENEFICIAL q22-S | OD=4, OC=√10, cos∠ODC=11/16, R=8√6/9 |
| 23 | EXEMPT | EXEMPT | a2=24, a1=72 또는 22, 합 94 |

수학: 현행 원문 `content`, 보기, `answer`, `solution`을 직접 읽고 분수·SymPy 독립 검산 **23/23 PASS**. q14·15·17·22의 코사인/사인법칙, q10 점근선·함숫값, q16 구간 교집합, q23 역점화 사례를 포함한다. 별도 2차 블라인드 검수자는 NOT_RUN. P 원본 그림이 있어도 S를 EXEMPT 처리하지 않았다.

## 원본 SVG 실견·정적 대조

| P 그림 | main Git blob SHA-1 | 기존 그림에서 실제 확인한 조건 |
| --- | --- | --- |
| q14 | `a269688c4ee499083da67e40101b390c6e12e440` | 원내접 ABCD, AB=4·AC=7·AD=6, A의 동등한 각 표시; 반지름 정답은 P에 미표시 |
| q17 | `f5634606c753be523382e76ec5ddd29e5403c85c` | 평행사변형과 접힌 선, A/B/C/D/E·AB=30, 접힌 선과 기존 점선 구분; CE·EB·BD는 P에 미표시 |
| q22 | `87ea99b4a11c14a7091cf2de86524df5a12f6731` | 평행사변형 ABCD·대각선 교점 O, BC=6·CD=4·BD=8, 외접원 정답은 P에 미표시 |

세 파일은 JS의 `image` 참조와 일치했고, 임시 PNG로 변환해 시각 실견했다. 다른 20개 P의 `image`와 23개 S의 `solutionImage`는 없음. 원본 SVG는 보존; 원본 이미지를 대체하는 새 수동 SVG/PNG 없음.

## #3355 기존 공식 plan과 남은 게이트

- #3355 소유 13개: `q03-S`, `q06-S`, `q09-S`, `q10-S`, `q11-S`, `q12-S`, `q14-P/S`, `q15-S`, `q17-P/S`, `q22-P/S`. 모든 파일에 `sourceConditions`·`newVisualInformation`가 있으며, 현행 `mappedTo` 경로는 실제 필드 또는 `mathPlan.nodes`의 id에 대응한다.
- **sourceQuote: 13/13 MISSING.** P는 정확한 `content` 일부, S는 `solution`의 결정적 12~40자 일부를 인용해야 한다. 이 감사는 원 PR JSON을 고치지 않는다.
- **ENGINE_CAPABILITY_PENDING**: `q10-solution.plan.json`에서 tan 곡선 위 점 `x=7π/6`, `x=8π/3`을 정확한 π의 유리수배 `graphPlan.overlays.points.curveX`로 표시하는 기능(`TRIG_OVERLAY_PI_X_POINT`)이 필요하다. 현재 plan은 점근선·π 눈금은 표현하나 두 점 표식을 빠뜨린다. 소수 근사 금지. 엔진 공용 코드 수정은 이 감사의 범위 밖.
- #3355의 이전 기록: shallow/full lint **23/23 PASS(이전 PR 실행 결과)**. 이번 검증 세션에서 13개 전체의 공식 lint 재실행은 시작했으나 환경 종료로 **결과 미확인(EVIDENCE_DEBT)**이며 과거 PASS를 현재 PASS로 바꿔 쓰지 않는다.
- **실물 렌더·생성 SVG·DRAWN_FEATURE_PARITY·학생 화면/PC/390px/A4: NOT_RUN.** Chromium 배포 바이너리 부재, 공식 `render-plan.mjs`의 `measure/ARCHIVE_PREFLIGHT_FAIL` 상태. 기존 원본의 눈검사만으로 신규 plan 시각 패리티를 합격시키지 않는다.

## 인계

1. #3355 원 PR에서 효천고 13개 `sourceQuote`를 원문 정확 인용으로 추가하고, 팔마고 유사2 계획도 자체 점검한다. 공식 shallow/full lint 및 sourceQuote/mappedTo를 다시 검증한다.
2. q10-S 정식 엔진 capability 추가 또는 정확한 대체 작도 증명 후 두 주어진 점 표식을 복원한다.
3. 실행 가능한 Chromium과 독립 관측기로 #3355의 효천 13개를 실제 렌더, 원문·원본 자산 대비 선·각·라벨·점근선·채움·가독성 1:1 대조한다. 실패·미실행은 PASS가 아님.
4. 본 감사는 내용·정적 설계 기록일 뿐 #3355 병합 게이트를 해제하지 않는다.
