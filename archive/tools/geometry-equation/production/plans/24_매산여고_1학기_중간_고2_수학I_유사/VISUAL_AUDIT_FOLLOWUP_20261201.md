# 2024 매산여고 고2 1학기 중간 수학Ⅰ 유사 — PLAN_ONLY 후속 P/S 감사 (2026-12-01 KST)

## 기준과 보존 범위

- 이번 기준 `main`: `63e979560144a38e86ae62e52d110eb738a91708`. 현행 JS는 `archive/exams/similar/high/h2/1mid/24_매산여고_1학기_중간_고2_수학I_유사.js`, **24문항·문제 24축·해설 24축**. 2026-12-01 열린 PR **188건의 실제 변경 경로 188/188건**을 확인했고 두 stem의 직접 충돌은 **0**이다. **#956 GitHub diff 조회 422**의 경우 PR의 실제 `base_sha`/`head_sha`를 별도 Git fetch해 `git diff --name-only` **133경로**를 대조했으며 대상 stem 변경은 0이었다. 오래된 PR head와 최신 main의 단순 차이(7만여 경로)는 PR 실제 변경 파일로 오인하지 않았다.
- 기존 `VISUAL_AUDIT.md`의 각 문항 판정과 **공식 production plan 10개**(q04/05/06-P/S/09/15/16/19/21/24-S)를 읽고 현행 JS의 P/S와 재대조했다. 레거시 `_plans/q06-problem.plan.json`은 공식 plan이 아니다. 기존 10개 JSON 및 감사서, 기출·유사 JS, 이미지·SVG와 Windows 큐·다른 Draft는 보존한다.
- 기출 q06 PNG와 기존 기출 SVG 기본·파생형은 **현행 유사판 q06의 수식/눈금 정답 증명으로 사용하지 않는다**. 현행 유사판 연결 자산은 q06-P SVG 1건뿐이며 새로운 q18-S를 기존 렌더 SVG와 동일하다고 주장하지 않는다. 기존 `ORIGINAL_EXAM_PNG_CONFLICT`·`ORIGINAL_EXAM_SVG_VARIANT_CONFLICT`와 판정 부채는 유지한다.
- 이전 감사의 **q18-P/S·q24-P ENGINE_CAPABILITY_PENDING**를 최신 `multi-curve` 계약에서 다시 검토했다. q18 해설에는 n=4와 40 두 *예시*를 서로 다른 확대 화면에 넣는 신규 `q18-solution.plan.json`을 만들었고, 모든 n의 변화와 경계의 열림/닫힘을 한 장에 구현한 것으로 주장하지 않는다. q18-P(미정 n의 비정답 도식), q24-P(미정 a,b,c의 격자 영역)는 별도 capability 대기다.

## 문항별 독립 P/S 판정과 수학 검산

`EXEMPT`는 각 축에서 공간·교점 정보를 더하지 않아도 식으로 완결되는 경우, `BENEFICIAL`은 실제 관계를 더 잘 이해하게 돕는 경우다. **그림의 존재와 수학 정합 판정을 섞지 않는다.**

| Q | 문제 P · 근거 | 해설 S · 근거 | 독립 수학 점검 |
|---|---|---|---|
| 01 | EXEMPT 지수식 | EXEMPT 지수법칙 | (ab)¹²=16·9=144, ② |
| 02 | EXEMPT 로그 정의역 식 | EXEMPT 진수·밑 조건 | a>9, ④ |
| 03 | EXEMPT 지수 등식 | EXEMPT 역수 계산 | 9ˣ=2 → 2−1/2=3/2, ① |
| 04 | EXEMPT 로그식 완전 | BENEFICIAL 감소곡선·점근선, 기존 q04-S | x=−3 점근선, ⑤ |
| 05 | EXEMPT 매개변수 부등식 | BENEFICIAL 지수 수평점근선, 기존 q05-S | x=0에서 4+k≥0 → k_min=−4, ③ |
| 06 | BENEFICIAL 두 그래프의 원래 교차 위치, 기존 q06-P | BENEFICIAL f−g와 자연수 후보, 기존 q06-S | (x−1)(x−6)<0 → 2+3+4+5=14, ① |
| 07 | EXEMPT 일반각 명제 | EXEMPT 360° 나머지 판정 | ㄱ·ㄷ, ② |
| 08 | EXEMPT 삼각함수 방정식 | EXEMPT 주기 적용 | π/6+7π/6=4π/3, ④ |
| 09 | EXEMPT 코사인 범위 | BENEFICIAL 열린/닫힌 교점, 기존 q09-S | π/3<x≤3π/4, ⑤ |
| 10 | EXEMPT 로그 법칙 진술 | EXEMPT 반례·항등식 | 참 ㄷ, ② |
| 11 | EXEMPT 근과 계수 | EXEMPT 유리 지수 | 2^(−1/3), ① |
| 12 | EXEMPT 성장률·시간 | EXEMPT 대수 로그 | log 배수 조건에서 올림 12년, ③ |
| 13 | EXEMPT 지수의 중근 조건 | EXEMPT 판별식 | k=4 및 2^α=4 → 합 8, ⑤ |
| 14 | EXEMPT 로그 순서 비교 | EXEMPT 변수 범위에 따른 크기 | log_a(log_a x)<log_a x<(log_a x)²<x, ① |
| 15 | EXEMPT 사인 함수식 | BENEFICIAL 진폭·중심·주기, 기존 q15-S | −3/4+1=1/4, ④ |
| 16 | EXEMPT 삼각방정식 구간 | BENEFICIAL 위상·두 교점, 기존 q16-S | π/12+3π/4=5π/6, ③ |
| 17 | EXEMPT 반감기 데이터 | EXEMPT 2⁵ 계산 | 250·5=1250년, ② |
| 18 | BENEFICIAL 미정 n을 보이는 반복 로그 개형; **PENDING** | BENEFICIAL 로그 세 조각·두 사례; **신규 q18-S**, 경계 표식은 OPEN | n=4: [1,10),[10,100)에 각각 1교점. n=34…49: 뒤 두 구간에 1교점씩. 총 1+16=17, ⑤ |
| 19 | EXEMPT 조각함수 조건이 식으로 완전 | BENEFICIAL 접합·기준선, 기존 q19-S | a=3, s=3/2·8 → b=19/2, a+2b=22, ④ |
| 20 | EXEMPT 동경과 대칭 글로 명시 | EXEMPT 합동식 | θ=π/3, a+b=4, ③ |
| 21 | EXEMPT 코사인 극점 조건 | BENEFICIAL x=4 최소·x=6 최대, 기존 q21-S | h=4+3cos(π(x−2)/2), ad+bc=34, ① |
| 22 | EXEMPT 부호조건·항등식 | EXEMPT 곱과 거듭제곱 | −55√7/256, 주관식 |
| 23 | EXEMPT 로그·지수 계산 | EXEMPT 치환 계산 | a³=27/5, 주관식 |
| 24 | BENEFICIAL 미정 두 지수곡선의 정수 영역; **PENDING** | BENEFICIAL 확정 네 열의 개수, 기존 q24-S | a=1, b=2, c=5; 열별 2+8+20+44=74, 주관식 |

합계 **48축 = BENEFICIAL 13 / EXEMPT 35 / REQUIRED 0**; 판정은 문제 24·해설 24를 분리했다. 현행 JS 정답·해설과 위 검산의 확정 수치 충돌은 이 재검사 범위에서 **0**. `EXEMPT`를 검증 미실행이나 그림 미지원의 대체로 사용하지 않았다.

## 신규 q18-S 계약·정적 패리티와 남은 범위

- `composite-panels-v1` 안에서 허용된 **2개의 multi-curve 패널**을 사용한다. 각 패널의 두 `LOGARITHMIC` 조각은 밑 10, y 이동 0/−1 또는 −1/−2이며, `LINE`은 각각 y=3−x/4·y=3−x/40이다. 각 직선은 자기 패널에 포함된 두 증가 로그 조각과 **서로 다른 두 내부 교점**을 만든다(끝점 등식으로 교점을 임의 생성하지 않음).
- 원문과 일치하는 `sourceQuote` 한 개, `sourceConditions[].mappedTo` 실제 필드 경로 5개, `newVisualInformation` 두 항목을 작성했다. 기존 q06 SVG의 포물선이나 본래 q18의 미정 n에 대한 수치를 문제 그림에 공개하지 않는다.
- **STATIC_FIELD_PARITY: 예시 두 경우 FULL / 전체 n 분류 PARTIAL**. 로그 조각의 원래 정의역 오른쪽 열린 끝 표식은 현재 계획의 `LOGARITHMIC` 계약에서 명시적으로 그리지 않으므로 **ENGINE_CAPABILITY_PENDING: LOG_FRACTIONAL_STEP_ENDPOINT_OWNERSHIP**, q18-P는 `PARAMETRIC_LOG_FRACTIONAL_PROBLEM_NONANSWER`, q24-P는 `UNKNOWN_EXPONENTIAL_PARAMETER_INTEGER_REGION`으로 보존. 기존 q18 S의 전체 교점 개수를 그림 하나만으로 증명하지 않는다.
- **검증 실행(2026-12-01)**: 공식 `ops/claude-batch/plan-lint.cjs`의 `--shallow --json`과 정규 full `--json`을 신규 4계획에 각각 실행해 **4/4 OK**, 이 시험지 q18-S 패널 크기는 **512×584**로 통과했다. `sourceQuote`는 현행 유사 JS에 정확 일치, `sourceConditions[].mappedTo`는 q18-S **5/5** 실제 경로 존재, `newVisualInformation`은 2건. 관련 비렌더 테스트 `node --test archive/tools/geometry-equation/tests/plan-lint-notes.test.mjs` **7/7 PASS**. 별도 기존 SVG 정적 대조는 현재 연결 q06-P 1건의 존재·종전 기출과 유사판의 조건 차이를 확인한 것이며, 신규 q18-S가 그 SVG를 복제한다는 뜻은 아니다.
- **NOT_RUN**: 엔진 개발·수정, 렌더·복구, PNG/SVG 생성, JS 이미지 연결, 학생 화면, 모바일, A4, 인쇄, 배포 검증. **정적 패리티를 픽셀/학생 실화면 PASS로 승격하지 않는다.**
