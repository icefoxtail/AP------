# 2024 순천고 고2 1학기 중간 수학Ⅰ 유사 — PLAN_ONLY 후속 P/S 독립 감사 (2026-12-01 KST)

## 잠금 범위와 이전 감사의 계승

- 현행 출처: `archive/exams/similar/high/h2/1mid/24_순천고_1학기_중간_고2_수학I_유사.js`의 **24문항·48축(P 24, S 24)**. 이번 작업 시작 시 `main`은 `dc08b6b42403106bcd39fb92f9d4c110a4fa8b92`였다. 열린 PR 189건 가운데 188건의 실제 changed-filename 목록을 대조했으며, #956은 GitHub `diff is taking too long to generate` 422로 파일 단위 확정 불가. 이 예외를 '충돌 없음'으로 가정하지 않고 병합 직전 재확인한다.
- 기존 완결 감사 `VISUAL_AUDIT.md`의 전 문항 원문/해설/정답 대조와 기출 PNG·기본 SVG·`-v2`·레거시 비교 결과를 독립 체크리스트로 재사용하되, 이번에는 최신 JS의 q18 문제·해설을 다시 읽고 **P와 S를 분리**했다. 기존 q11-S/q19-S/q24-S 공식 JSON 및 해당 감사의 정적 패리티를 변경하지 않는다. #3348/#3883/#3362/#3960, Windows 큐, 원본 JS/SVG/PNG는 변경하지 않는다.
- 대응 **기출**의 q13(반지름 6→현행 9), q17(부피 2⁵→2⁷), q19(로그 계수·거리 차이), q20/q24의 기본형·`-v2` 수식은 **현행 유사본**의 증거가 아니다. 기존 실제 SVG에 현행의 조각함수/지수곡선이 모두 그려졌다는 정적 패리티 주장을 하지 않는다.

## 24문항 × P/S = 48축 독립 판정·수학 검산

판정은 `REQUIRED`/`BENEFICIAL`/`EXEMPT`; `PENDING`은 판정과 별개인 엔진/원문 보류다. P는 문제 독해에 필요한 비정답 시각정보만, S는 해설의 설명적 시각정보를 기준으로 했다.

| 문항 | P 독립 판단 | S 독립 판단 | 수식·정답의 독립 확인 / 공식 정적 증거 |
|---|---|---|---|
| 01 | EXEMPT — 지수 진술만 나열 | EXEMPT — 음수의 거듭제곱근 정의로 종결 | 거짓 ① |
| 02 | EXEMPT — 지수비의 문자 조건 | EXEMPT — (u^2=5) 대입 | (5+1+1/5=31/5), ④ |
| 03 | EXEMPT — 각의 수치만 지정 | EXEMPT — 360° 나머지 비교 | 다른 동경 −870°, ② |
| 04 | EXEMPT — 제4사분면·cos 제시 | EXEMPT — 부호·피타고라스 계산 | tan=−12/5, ⑤ |
| 05 | EXEMPT — 원문에 로그 수치표 내장 | EXEMPT — 표의 소수 덧셈 | 3.1432, ③ |
| 06 | EXEMPT — 로그·근과 계수만 필요 | EXEMPT — 근의 합·차 곱 | 9/2, ① |
| 07 | EXEMPT — 로그 정의역 부등식 | EXEMPT — 인수 부호만 판정 | x<2, ④ |
| 08 | EXEMPT — 네 개의 변환식 완비 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 양/음 두 로그 분기·다른 세 변환의 동축 비교 | ㄱ·ㄴ·ㄹ, ②; \(\log_2x^2\)는 x<0 가지 존재 |
| 09 | EXEMPT — 두 지수 등식 | EXEMPT — 밑변환 계산으로 완결 | **CONTENT_CONFLICT_SOURCE**: \(225^x=9,25^y=81\Rightarrow1/x-2/y=1\)=④, JS `answer`=⑤(2); 원문 미수정 |
| 10 | EXEMPT — 구간/로그 진수 명시 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 감소 로그·이차 진수 합성 | 최대 진수 a+3=9 → a=6, ③ |
| 11 | EXEMPT — 변환의 순서가 글로 완결 | BENEFICIAL — 원곡선/변환곡선/점근선 | 4+4−2+4=10, ①; 기존 `q11-solution.plan.json` FULL |
| 12 | EXEMPT — 지수방정식만 존재 | EXEMPT — x=1 밑 예외·나머지 해 | x=1,4 합 5, ② |
| 13 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING P** — 부채꼴·접반원 실제 접선 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — MH⊥OB 수선/접점 | \(r=(9-r)/2=3\); 넓이 차 9π/4, ④ |
| 14 | EXEMPT — sin/cos를 이차방정식 근으로 지정 | EXEMPT — 근과 계수·항등식 | a²=1/5, 근의 곱 −1/5, ⑤ |
| 15 | EXEMPT — 방정식 집합만 필요 | EXEMPT — 짝수 지수·양음 실근 계산 | 서로 다른 16근, ㄴ·ㄷ, ③ |
| 16 | EXEMPT — 사분면·삼각 비만 제시 | EXEMPT — sin·cos 곱과 세제곱합 | −5√3/9, ① |
| 17 | REQUIRED · **ENGINE_CAPABILITY_PENDING P** — 꼭짓점 AFC의 면대각선 3개 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 정삼각형 증명 | 모서리 \(2^{7/3}\) 그대로 유지, 넓이 \(\sqrt3\cdot2^{11/3}\), 113, ②; 기존 레거시 한 변 6 기각 |
| 18 | BENEFICIAL — 짝함수의 좌우 다섯 조각. **신규 q18-P**, 정답 노출 방지를 위해 g는 의도적으로 미표기 | BENEFICIAL — 다섯 조각과 지수 g의 실제 여섯 곡선. **신규 q18-S** | \(f(0)=g(0)=1\); 음의 세 구간과 양의 세 구간에서 각 1회씩 + 원점 = **7**, ④ |
| 19 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING P** — 풀이 좌표를 유출하지 않는 A/B/C/D 미정 배치 | BENEFICIAL — 두 곡선·사다리꼴 도해 | A(3,4),B(5,4),D(5,8),C(6,8), 넓이 6, ⑤; 기존 `q19-solution.plan.json` FULL |
| 20 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING P** — 세 곡선의 둘러싸인 영역 경계 모호 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 정수점 포함 경계도 모호 | 해설 의도상 x=0,1,2 열 1+2+4=7, ③; **SOURCE_INTERPRETATION_RISK**, 임의 영역 채움 금지 |
| 21 | EXEMPT — 실수 밑 지수 부등식 | EXEMPT — 밑의 크기에 따른 부등호 분기 | 0<x<3, 서답형 |
| 22 | EXEMPT — 정수 범위·로그 조건 | EXEMPT — 진수 부호·정수 대입 | x=4,…,10 총 7, 서답형 |
| 23 | EXEMPT — 25% 감쇠 10회 | EXEMPT — 로그 근삿값 계산 | 정확 \((3/4)^{10}\approx5.63135\%\), 제공 로그는 약 5.636%→5.64%; 근사 차이는 출제값 기준 |
| 24 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING P** — 미정 직선의 비정답 표시 | BENEFICIAL — 두 지수와 중점·삼각형 | A(1,34/9), B(4,7/9), a=41/18, S=43/6, 2S/a=258/41; 기존 `q24-solution.plan.json` FULL |

합계 **REQUIRED 1 / BENEFICIAL 14 / EXEMPT 33**, 원문·답·해설 수학 정합 23/24, q09 확정 충돌 1. **ENGINE_CAPABILITY_PENDING 10축**: q08-S, q10-S, q13-P/S, q17-P/S, q19-P, q20-P/S, q24-P. q18-P/S는 이전 감사의 여섯-곡선 제한 판단을 최신 `EXPRESSION` 엔진 계약으로 재검토하여 pending에서 제외하되, 다른 미지원 항목을 해결했다고 주장하지 않는다.

## 신규 공식 plan 2종: 정적 DRAWN_FEATURE_PARITY

| 축/파일 | sourceQuote·mappedTo·newVisualInformation | 기존 SVG 정적 패리티·범위 |
|---|---|---|
| **q18-P** `q18-problem.plan.json` | 발문에서 `f(-x)=f(x)` 직접 인용; 5개 `sourceConditions[].mappedTo`가 실제 `graphPlan.curves[*]`의 식/정의역에 도달; 신규 시각정보 2개 | **PARTIAL(의도적)**: 정확한 f의 짝대칭·5조각은 필드로 구현, 교점 정답을 드러낼 g는 표시하지 않음. 기존 원본 SVG를 복사하지 않음 |
| **q18-S** `q18-solution.plan.json` | 해설의 y축 대칭 직접 인용; 6개 대응 경로 검증; 신규 시각정보 2개 | **FULL(정적)**: [-7,7]의 f 다섯 구간과 `2^(-x/4)` 한 곡선을 실식 `EXPRESSION` 6개로 구현. 교점 수 7은 해설 및 독립 구간검산으로만 증명하며 실물 교점 가시성은 검수하지 않음 |

- `sourceQuote`는 최신 JS의 해당 `content` 또는 `solution`에 **문자열 그대로** 존재하며, `mappedTo`는 11/11 실제 필드를 참조한다. 각 curve의 `expression`, `domain`은 질문의 대칭/구간/밑을 정확히 수식화한다. 끝점에 값을 공유하는 조각은 정적 계약상 닫힌 구간으로 표현했으나, 원문 함수값과 불연속·중복되지 않는 연결이다.
- 기존 기출 SVG 기본형·`-v2`, 레거시 q17 파일 및 기존 q11/q19/q24 해설 plan의 필드를 새 q18 도형으로 둔갑시키지 않았다. 위 `FULL`/`PARTIAL`은 **JSON 정적 충실도**로, 렌더된 SVG의 시각 품질 PASS가 아니다.
- 공식 `plan-lint.cjs --shallow` **2/2 OK**, 동일 도구 기본(full) **2/2 OK, SKIP 0**; `sourceQuote`·경로 자체 검사 PASS, 조각함수 매듭점 부호(+,−,+,−,0,−,+,−,+) 및 지수곡선 기울기 절댓값 상한 0.583<1로 **7개 교점** 독립 검산 PASS. 비렌더 `plan-lint-notes.test.mjs` **7/7 PASS**, `git diff --cached --check` **PASS**. 글꼴과 Node/Python 의존성은 잠금 해시의 기존 설치본을 실행 환경에서 재사용하며 엔진 소스를 수정하지 않는다.
- **NOT_RUN**: 엔진 개발/수정, 복구, 렌더, PNG/SVG 생성·시각 검수, JS 이미지 연결, 학생 화면·모바일·A4·인쇄·배포/출고 검증. 기존 #3348/#3883의 렌더·출고 조건을 이 문서로 충족했다고 선언하지 않는다.
