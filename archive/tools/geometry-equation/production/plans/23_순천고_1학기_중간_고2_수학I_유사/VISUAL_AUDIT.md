# 2023 순천고 1학기 중간 고2 수학Ⅰ 유사 — P/S 전수 시각 감사

- 기준 source: `archive/exams/similar/high/h2/1mid/23_순천고_1학기_중간_고2_수학I_유사.js`; 시작 `main` SHA `60d8edc959c273a7e8fe8f247cec835db9f3082a`.
- 분모: **22문항 × 문제(P)/해설(S) = 44축**. P/S는 각각 `REQUIRED`/`BENEFICIAL`/`EXEMPT`로 판정하고 기존 그림 유무만으로 양쪽을 동일 처리하지 않았다.
- 기존 JS 연결 SVG **9개**: P q03·17·19·22(4개), S q02·04·05·11·15(5개). 모두 보존·XML 파싱 정상. 공식 production plan **16개**: 기존 레거시 plan 14개의 그리기 사양 불변 + 순천고 q21의 정사각형·삼각형 넓이 관계만 독립적으로 설계한 문제/해설용 2개.
- q21 신규 2개는 축 없는 `construction-spike-v1` 도식이다. 도식의 길이 3:4는 실제 지수함수 교점 좌표를 가장한 값이 아니라 `2S₂=3S₁`에 부합하는 길이의 **정규화 비례 예시**다. 곡선 자체는 표현하지 않고, 문제축에서는 `DE=4h/3` 등 풀이 결과를 숨겼다. 해설축에만 `h`, `4h/3` 치수를 표시한다. 실제 지수함수 그래프·초월좌표의 렌더 증거는 없음을 유지한다.
- 선정 대조: 최초 우선 지정 2025 제일고 2mid·강남여고 2final은 현행 공식 감사/plan 기완료로 제외. 열린 PR **157건**, 그중 **156건**의 변경 경로 **3,789건(고유 3,634)** 실조회. #956 변경 파일 API는 422 `diff not_available`로 검증 예외(`EVIDENCE_DEBT`). #3452는 이 시험지의 **레거시** `_plans/q19-solution.plan.json`만 대상으로 하여 공식 폴더 직접 경로 충돌이 아니다. 작업 중 원격 `main`은 `e70770780305d9f6843a78d55eb53b2373769c1a`로 이동했으며 두 신규 공식 폴더와의 직접 경로 교차는 없었다.

| 번호 | P 독립 판정·근거 | S 독립 판정·검산 및 실제 plan |
| --- | --- | --- |
| 01 | EXEMPT — 거듭제곱근 수치 계산 | EXEMPT — `5−2×3=−1` |
| 02 | EXEMPT — 보기의 진위는 식 자체로 판단, 그림의 `y=4` 점근선이 정답 선공개 가능 | BENEFICIAL — `3^{x−2}+4`, 점근선 `y=4` `q02-solution.plan.json` |
| 03 | REQUIRED — 감소 로그곡선·수평선·`y=x`와 기준점 `q03-problem.plan.json` | REQUIRED — 교점의 x좌표 `a=1/√3`를 풀이 후 표시 `q03-solution.plan.json` (현행 S 이미지 미연결) |
| 04 | EXEMPT — `f(x)=log(x²)`의 진위를 보기에서 고름 | BENEFICIAL — `x=0` 제외, 좌우 로그 가지와 y축 대칭 `q04-solution.plan.json` |
| 05 | EXEMPT — `−510°`의 사분면만 질문해 문제 그림은 답 선공개 우려 | BENEFICIAL — `−510°+720°=210°`, QIII 동경·각호 `q05-solution.plan.json` |
| 06 | EXEMPT — 각·호도법 관련 진위 선택 | EXEMPT — 부호 및 `π/180` 환산 |
| 07 | EXEMPT — 제곱근·n제곱근 진위 | EXEMPT — 음수의 짝수근은 실수 없음 |
| 08 | EXEMPT — 음의 정수 a, 자연수 n 조건 충분 | EXEMPT — `−a>0`, ㄱ만 참으로 1개 |
| 09 | EXEMPT — 쌍곡선형 제곱근 항등 계산 | EXEMPT — `7^{1/4}`로 환원 후 네제곱 7 |
| 10 | EXEMPT — 보기의 함수 변형·대칭이동의 진위 문제 | EXEMPT — ㄱ·ㄴ·ㄷ은 대칭·평행이동, ㄹ은 밑 변경 |
| 11 | EXEMPT — 로그 치환한 원함수의 극댓값 식 | BENEFICIAL — `t=log x`, `−t²+6t−2`의 꼭짓점 `(3,7)` `q11-solution.plan.json` (원래 `y(x)` 그래프가 아님을 명시) |
| 12 | REQUIRED — 두 로그곡선·평행 직선 사이 영역이 핵심 `q12-problem.plan.json` (현행 이미지 미연결) | EXEMPT — 같은 P 관계 위에서 평행이동 `(3,−4)`의 길이 5, 직선 거리 3으로 넓이 15를 수식 검산; 독립 새 그림은 중복 |
| 13 | EXEMPT — 밑 `0<x<1`과 `x>1`의 부등호 변화는 식으로 완결 | EXEMPT — 지수차 `2x+4>0`, 따라서 `x>1` |
| 14 | EXEMPT — 삼각함수 식만 존재 | EXEMPT — `cos²θ=sin²θ=1/2`, 전체 값 2 |
| 15 | EXEMPT — 그래프를 먼저 그리면 정수 a의 답 개수 노출 | BENEFICIAL — `F(t)=−t²+at+5`, 최대가 `9` 초과·`27` 미만 `q15-solution.plan.json` (대표 a=6) |
| 16 | EXEMPT — 증기압력 로그의 부호·증감 비교 | EXEMPT — `b<0`, `P<10^a`와 단조성 식 대조 |
| 17 | BENEFICIAL — 반감기의 지수 감소와 수평 `1/5`만 그려 해답 연수는 숨김 `q17-problem.plan.json` | EXEMPT — 동일 그래프에 `u=t/5700`, 로그방정식으로 `t=13300` 계산 |
| 18 | EXEMPT — 미지 밑 a가 있어 구체 곡선 선공개 불가 | REQUIRED — 원의 지름조건 `x₁+x₂=17/4`, `x₁x₂=1`, `Q=(4,1)`, `a=4` `q18-solution.plan.json` (미연결) |
| 19 | REQUIRED — 두 원·외부 P의 접선·직각이 발문의 핵심 `q19-problem.plan.json` | REQUIRED — `OP∈[(n−1)√2,(n+1)√2]`, `f(n)=1/(n²−1)`, 홀수 n 망원합 `1/10` `q19-solution.plan.json` (미연결) |
| 20 | EXEMPT — 지수 지시식의 동치변형 | EXEMPT — `6/5=1/3+k/6`, `15k=78` |
| 21 | BENEFICIAL — 정사각형 ABCD·연장선 E의 상대 배치를 보이는 새 `q21-problem.plan.json` | REQUIRED — `S₂=h²`, `S₁=h·DE/2`, `DE=4h/3`를 그리는 새 `q21-solution.plan.json` (두 축 모두 미연결) |
| 22 | REQUIRED — 곡선 `y=5/x`, 동경 OP, QI 각호를 문제 조건으로 제시 `q22-problem.plan.json` | REQUIRED — 극값 달성 `x=y=√5`, `θ=π/4`, `sinθ+cosθ=√2` `q22-solution.plan.json` (S 미연결) |

## 원본·수학·정적 패리티

- 각 qid 발문·정답·풀이를 실제 JS에서 분리하여 읽고 위의 대수·함수·도형 조건을 검산했다. q15는 `9<F_max<27` 양쪽 엄격부등호(접점에서 해 개수가 변함), q18은 원의 지름 조건과 로그 밑의 양수성을, q19는 최근/최원거리 극값을, q21은 넓이 비가 맞는 정규화 길이를 독립 체크했다.
- 기존 연결 SVG 9/9는 XML 파싱·`<title>`·`<desc>` 확인. 실제 그린 엔진 벡터 원소가 있으며 q03·17·19·22의 **문제축 정답 비노출** 설명과 q02·04·05·11·15 해설의 최종 관계를 개별 대조했다. 기존 SVG·PNG·JS는 한 바이트도 수정하지 않았다.
- 레거시 14개의 `graphPlan`·`mathPlan`·`display*`·`sourceConditions` 등 기하/표현 사양은 불변이고 sourceQuote 12~40자만 추가했다. 신규 q21 P/S 2개는 완전 별도 작성하여 점 배치·수직/정사각 관계·치수 소유 필드를 정적 검토했다. `DRAWN_FEATURE_PARITY`는 **원문 ↔ 실제 JSON 그리기 필드의 정적 대응**이지 엔진 산출 SVG의 픽셀 일치가 아니다(`DRAWN_FEATURE_PARITY_AUDIT.md`).
- `standardCourse`·`courseKey`는 현재 JS에서 공란, `curriculumKey=2015`, 단원 키는 존재한다. 공식 plan 범위 밖 원본 메타는 변경하지 않는다.

## 검사 상태

- 공식 `plan-lint.cjs --shallow` **16/16 PASS**, full **16/16 PASS** (원본 레거시 14개와 신규 P/S 2개 모두). 출처 인용 정확한 부분문자열·12~40자 검증 16/16, 실제 `mappedTo` 경로 참조와 `newVisualInformation` 필수정보 확인.
- 기존 SVG **9/9 XML 정상**, 직접 렌더 결과와의 도형 동등성은 **RENDER_NOT_RUN**. 새 q21 P/S 파일은 공식 engine plan이고 SVG 자체는 미생성이다.
- 공식 렌더 명령을 **q21-S에 실제 실행**: 먼저 `archive/engine.html` 희소 체크아웃 부재로 실패했고, 의존 파일을 포함한 재시도에서 `ARCHIVE_PREFLIGHT_FAIL` / `browserType.launch` / `/opt/google/chrome/chrome` 없음. `/usr/bin/chromium`으로 재시도해도 실행 배포판이 없어 실패. **1개 시도·0개 성공**, 이 시험지의 나머지 plan은 `RENDER_NOT_RUN`. 신규 PNG·PC·390px·A4 **NOT_RUN**. 실패는 lint PASS로 가리지 않는다.
