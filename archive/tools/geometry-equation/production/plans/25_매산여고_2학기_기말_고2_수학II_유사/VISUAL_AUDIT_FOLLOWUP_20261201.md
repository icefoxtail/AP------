# 2025 매산여고 고2 2학기 기말 수학Ⅱ 유사 — PLAN_ONLY 후속 P/S 감사 (2026-12-01 KST)

## 정본·중복·보존

- `main` 기준 `63e979560144a38e86ae62e52d110eb738a91708`. 현행 JS `archive/exams/similar/high/h2/2final/25_매산여고_2학기_기말_고2_수학II_유사.js`의 **23문항·46축(P23/S23)**을 문제/보기/답/해설에서 재점검했다. 기존 `VISUAL_AUDIT.md`와 **공식 production 해설 plan 11개**(q03/04/06/08/09/13/14/17/18/20/21-S)는 보존한다.
- 열린 PR **188건**, 실제 변경 파일 목록 **188/188건 대조**, 두 대상 stem과 직접 겹치는 경로 **0건**. GitHub diff 조회가 422로 실패한 #956은 PR `base_sha`/`head_sha`를 Git으로 별도 가져와 실제 변경 **133경로**를 대조해 충돌 0건을 확인했다. #3348·#3883·#3362·#3960 및 그 밖의 Draft, 기존 메타·4-slot·레거시 `_plans`·JS/PNG/SVG·Windows 큐에 쓰지 않는다.
- 유사 JS에 직접 연결된 해설 SVG는 **q03/04/06/08/17의 5개**, 문제 SVG는 **0개**다. 과거 기출의 q16/q22/q23 SVG는 *다른 수식/매개변수* 판본이며, 새 계획의 시각 패리티 PASS 증거가 아니다. 새 계획에 원판의 점·눈금·수식을 복사하지 않았다. 기존 그림에 있던 장식용 흰 캔버스 채움도 계획에 추가하지 않는다.
- 이전 `ENGINE_CAPABILITY_PENDING`이던 q16-S(세 일반 삼차 교점), q22-S(음/양 반직선·k), q23-S(무리수 계수 삼차의 두 면적)을 현재 `multi-curve-figure-v1:EXPRESSION` 계약으로 재평가했다. 그림이 보여 줄 수 있는 *대표 관계*와 풀이의 전체 경우 증명을 구분한다.

## 23문항 × P/S=46축 독립 판단·수학 검산

| Q | 문제 P · 독립 판단 | 해설 S · 독립 판단 | 수학/정답 독립 재확인 |
|---|---|---|---|
| 01 | EXEMPT 두 함수값/미분값이 수식 | EXEMPT 일차연립 계산 | a=2,b=−3 → ab=−6, ② |
| 02 | EXEMPT 정적분식 | EXEMPT 원시함수 끝값 | ∫₀⁶(x/3−4)dx=6−24=−18, ③ |
| 03 | EXEMPT 이차식과 x축 제공 | BENEFICIAL 두 근·음영, 기존 q03-S | f=(x−1)(x−4), 음의 [1,4] 넓이 9/2, ① |
| 04 | EXEMPT 위치/시간 식 | BENEFICIAL 속도 극점·영점, 기존 q04-S | v=−3t²+12t+15; t=5에서 a=−18, ② |
| 05 | EXEMPT f(1),f′(1)만 확정 | EXEMPT 곱 미분식 | g′(1)=4·4−3=13, ④ |
| 06 | EXEMPT 미정 접선 정답 유출 방지 | BENEFICIAL 삼차·접선과 영역, 기존 q06-S | 접선 y=3x−3; 해당 면적 64/3, ⑤ |
| 07 | EXEMPT 함수값과 미분 조건 | EXEMPT 곱 미분 | (fg)′(2)=−4−6=−10, ① |
| 08 | EXEMPT 미정 매개변수 | BENEFICIAL 증가·극점, 기존 q08-S | g′=6t(5−t), 최소 a=11, ② |
| 09 | EXEMPT 도함수 극점 조건 | BENEFICIAL 극대/극소 위치, 기존 q09-S | f(−1)=12, f(2)=−15, ④ |
| 10 | EXEMPT 미적분 기본정리 | EXEMPT 값 대입 | F′(3)=f(3)=22, ② |
| 11 | EXEMPT a의 정수 조건 | EXEMPT 도함수 인수·중근 예외 | 극값 개수의 해당 자연수 a=1,2,3 → 합6, ③ |
| 12 | EXEMPT 두 함수의 미분식 | EXEMPT 합/차 적분 | f(2)=5,g(−2)=7 → 12, ⑤ |
| 13 | EXEMPT 속도/초기위치 식 | BENEFICIAL 속도 부호, 기존 q13-S | ∫₀³(t²−8t)dt=−27; x(3)=−25, ④ |
| 14 | EXEMPT 직선 속도식 | BENEFICIAL t=4 방향전환, 기존 q14-S | [0,4] 거리16 + [4,7] 거리9=25, ⑤ |
| 15 | EXEMPT 적분방정식 | EXEMPT 항별 미분 | f(2)=−1 → a=1/3, ① |
| 16 | EXEMPT 미정 삼차의 형태는 정답 과정 | BENEFICIAL **신규 q16-S** 극대27·극소−5, 두 기준선 | f=x³−6x²+27; f+5=(x−4)²(x+2), y=5 교점3 + y=−5 교점2=5, f(−1)=20, ③ |
| 17 | EXEMPT 구간별 넓이 식 | BENEFICIAL 포물선의 음의 넓이, 기존 q17-S | (x−1)(x−5)의 [1,5] 넓이 32/3, ④ |
| 18 | EXEMPT 접점 미정 | BENEFICIAL 수선/삼각형, 기존 q18-S | S′(x)=0 → x=15/4, ③ |
| 19 | EXEMPT 적분/함수 조건 | EXEMPT F′ 부호 계산 | f=2x²−4x → f(5)=30, ⑤ |
| 20 | EXEMPT 속도식 2개 | BENEFICIAL m=3/6 부호의 분리, 기존 q20-S | (m−3)(m−6)=0 → 3+6=9, ① |
| 21 | EXEMPT a와 극값 조건 | BENEFICIAL 접근근·단순근, 기존 q21-S | f=F′=(x−1)²(x−4), 최대 음수 a=−4, 주관식 |
| 22 | EXEMPT 문제에서 그래프 작도 요구, 해집합 미노출 | REQUIRED **신규 q22-S** 음수 직선·양수 삼차·높이4 | x<0은 −4x=k; x≥0은 2x(x−3)²=k. k=4에서 −1, 2−√3, 2, 2+√3의 4근; 일반 범위 0<k<8 |
| 23 | EXEMPT k를 구하기 전 무리수 그래프 선공개 금지 | BENEFICIAL **신규 q23-S** 양/음 면적 분리 | k=2√6; S1=64√6/3, S2=32√6/3−4 → 합32√6−4 |

합계 **46축 = REQUIRED 1 / BENEFICIAL 13 / EXEMPT 32**, P23/S23 별도 판정. 기존 감사의 산술을 그대로 SVG 도형이라고 간주하지 않고, 신규 q16·q22·q23의 다항식·극점·교차·적분 구간은 독립 계산으로 확인했다. 앞서 확인한 현행 JS 발문·정답·해설의 확정 **CONTENT_CONFLICT_SOURCE 0**을 유지한다. 교육과정은 현행 문항별 `standardCourse=수학II`를 보존한다.

## 신규 해설축 3개: 허용 capability와 DRAWN_FEATURE_PARITY(정적)

| 공식 계획 | 수학적 필드 대응과 패리티 | 계약상의 남은 주의점 |
|---|---|---|
| `q16-solution.plan.json` | 정확한 `EXPRESSION` x³−6x²+27, 높이 +5/−5 두 `LINE`, 극대 (0,27)·극소 (4,−5)·중복근 (−2,−5) → **STATIC FULL** | 높이 +5의 세 근 좌표는 불필요한 수치 근사 대신 **실제 곡선/직선의 교차**로 보인다. 렌더 검증은 하지 않았다. |
| `q22-solution.plan.json` | x<0에 y=−4x `LINE`(0을 OPEN), x≥0에 정확한 `EXPRESSION` 2x(x−3)², k=4 예시 `LINE`과 극대(1,8)·극소(3,0) → **STATIC FULL(예시)** | 모든 k에 대한 교점 수 변화는 해설의 부호/극값 증명이 담당한다. 예시 k=4의 4근은 인수분해로 독립 확인. |
| `q23-solution.plan.json` | `EXPRESSION` (x²−4)(x−2√6), `regions` 두 구간 [-2,2]·[2,2√6]의 경계는 실제 `axis`와 h에 연결 → **STATIC FULL** | 원 기출 SVG의 k·면적 값을 이식하지 않았다. 면 채움은 두 수학적 적분 영역에만 사용. |

- 세 plan 모두 최신 JS의 **문자열 그대로인 `sourceQuote`**, 엔진 plan의 실제 `mappedTo` 경로, 독립된 `newVisualInformation`을 기록한다. q16의 교점 수 3+2, q22 k=4의 루트 네 개, q23의 SymPy 기호 적분 `64√6/3+(32√6/3−4)=32√6−4`로 자체 교차검산했다.
- 이전의 q16·q22·q23 `ENGINE_CAPABILITY_PENDING`은 이 신규 공식 `EXPRESSION` **도식의 정적 범위에서만 해결 후보**다. 현재 구현의 충실도는 공식 lint 및 이후 별도 렌더/독립 시각 관측에서 확정한다. 렌더하지 않았으므로 이전 상태를 최종 SVG 제작 완료로 승격하지 않는다.
- **검증 실행(2026-12-01)**: 공식 `ops/claude-batch/plan-lint.cjs`의 `--shallow --json`과 정규 full `--json`을 신규 4계획에 각각 실행해 **4/4 OK**(이 시험지 q16·q22·q23-S **3/3**). 세 plan의 `sourceQuote`는 현행 유사 JS에 정확 일치, `sourceConditions[].mappedTo` 실제 경로 **12/12**, 각 `newVisualInformation` 2건. 관련 비렌더 테스트 `node --test archive/tools/geometry-equation/tests/plan-lint-notes.test.mjs` **7/7 PASS**. 기존 유사판 q03/04/06/08/17-S SVG 5개는 파일·참조의 존재만 정적 확인했고, 새 함수 3종의 기존 기출 SVG와 수식·계수 충돌을 일치로 오인하지 않았다.
- **NOT_RUN**: 엔진 개발·수정·복구, 렌더, PNG/SVG 생성, JS 이미지 연결, 학생 화면, 모바일, A4, 인쇄, 배포 검증. **기존 11개 공식 계획과 유사판 SVG 5개의 픽셀 패리티 PASS로 확대 해석하지 않는다.**
