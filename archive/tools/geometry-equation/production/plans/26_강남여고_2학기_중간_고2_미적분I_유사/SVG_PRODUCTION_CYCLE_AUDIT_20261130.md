# 고2 유사 SVG production 재감사 — 26 강남여고 미적분I

- 재감사: 2026-11-30, 최초 기준 `main` `bdff7a466908eb3f1b4ef20ef4dc40a610bbe116`; PR 직전 갱신 `35f08b885db3c81fe177e459cc32be69ad1ecce6`. 두 SHA 사이 본 두 source/plan 폴더 및 AGENTS/지침/가이드 변경 경로 0개.
- source: `archive/exams/similar/high/h2/2mid/26_강남여고_2학기_중간_고2_미적분I_유사.js` (25문항)
- official plans: 현재 디렉터리의 `q*.plan.json` 8개. 기존 `DRAWN_FEATURE_PARITY_AUDIT.md`(2026-11-27)와 기존 기하 사양을 **그대로 보존**하고 출처 메타데이터만 보강.
- 우선순위 확인: 완료 보고된 PR #3824의 제일고 기하 유사2/강남여고 수학II 유사는 이번 범위에서 제외. open PR 146개 가운데 파일 목록 반환된 145개는 변경 경로와 본 source/plan 경로 무충돌. 파일 API가 422였던 #956도 PR 기준 base SHA `053329c`와 head `2464f20`의 Git tree를 직접 비교해 두 대상 경로 차이 0개 확인.
- 감사 수준: `STATIC_SPEC_MATCH`는 원문·원도형·엔진 입력 의미의 정적 패리티 판정이며 픽셀/렌더 통과를 뜻하지 않는다.

## P/S 전수 독립 판정

행의 **P**(문항)·**S**(해설)는 별개로 판정했다. `PLAN`은 기존 production plan의 유지·검증, `EXEMPT`는 별도 그림으로 의미 증분 없음, `PENDING`은 엔진 한계로 비승격을 뜻한다.

| q | P 독립 감사 | S 독립 감사 |
|---|---|---|
| 01 | EXEMPT — 약분 후 극한 | EXEMPT — 인수분해 전개 |
| 02 | PLAN `q02-problem` — 도약, 좌우 열린 끝점, -3 눈금 | EXEMPT — 일방극한의 수치 대입 |
| 03 | EXEMPT — 미분계수 식 | EXEMPT — 다항식 도함수 대입 |
| 04 | EXEMPT — 평균변화율 식 | EXEMPT — 두 함수값 차 |
| 05 | EXEMPT — 유리화 극한 | EXEMPT — 대수 유리화 |
| 06 | EXEMPT — 중간값 정리의 부호 | EXEMPT — 구간 양단 평가 |
| 07 | EXEMPT — 도함수 부호 선지 | EXEMPT — 선지별 식 판정 |
| 08 | EXEMPT — 유리식과 보기 | PLAN `q08-solution` — x=-1 수직/y=-2 수평 점근선과 두 가지 |
| 09 | PLAN `q09-problem` — f'의 -2 교차 및 3 접점 | EXEMPT — 해당 그래프 부호를 글로 판정 |
| 10 | PLAN `q10-problem` — f/g 두 패널, x=0·1 열린/닫힌 점 | EXEMPT — 극한 곱·몫 계산 |
| 11 | EXEMPT — 조각함수 연속 조건 | EXEMPT — 계수 연립 |
| 12 | **PENDING** — 원본의 4개 극점·x=c 접점·x=a 점선을 동일한 매끈한 곡선으로 재현할 capability 부재. 삼차 임시안 사용 금지 | EXEMPT — f' 부호·접선의 기울기 대조 |
| 13 | EXEMPT — 미분계수 극한 | EXEMPT — 계수 계산 |
| 14 | EXEMPT — 함수값과 미분값 일치 | EXEMPT — 연립방정식 |
| 15 | EXEMPT — 평균값 정리 | EXEMPT — 구간 끝점 |
| 16 | PLAN `q16-problem` — 포물선·접선 l·OP·수선 CR·직각·A/B/C/P/R | EXEMPT — 길이비의 식 계산 |
| 17 | PLAN `q17-problem` — x=2의 불연속 열린/닫힌 점과 양측 값 | EXEMPT — 절댓값 곱의 극한 |
| 18 | EXEMPT — 연속·미분가능 식 | EXEMPT — 계수와 함수값 판정 |
| 19 | EXEMPT — 나머지정리 | EXEMPT — R(a)/a 대입 |
| 20 | EXEMPT — 곡선·접선 정의만으로 충분 | PLAN `q20-solution` — 두 접선의 직각·AB 지름 원 |
| 21 | EXEMPT — 판별식과 극값 부등식 | EXEMPT — 정수 범위 |
| 22 | EXEMPT — 이차식·극한 | EXEMPT — 계수와 함수값 |
| 23 | EXEMPT — 조각함수 연속 | EXEMPT — 인수분해 대입 |
| 24 | EXEMPT — 곱함수 미분법 | EXEMPT — 미분값 계산 |
| 25 | EXEMPT — 곡선·접선 식 | PLAN `q25-solution` — 평행 접선 l/m과 A/B/C, BC |

축 합계: 50축 = `PLAN` 8 + `PENDING` 1 + `EXEMPT` 41. 새 도형/수작업 SVG/기존 JS 수정 0건.

## 독립 수학 검산 (문항별)

| q | 재계산 핵심 |
|---|---|
| 01 | (x²+2x−15)/(x−3) → x+5 → **8** |
| 02 | 좌극한 1, 우극한 −3, 합 **−2** |
| 03 | f'(2)=**−1** |
| 04 | 평균변화율 조건에서 a=**4** |
| 05 | 유리화 결과 a=b=2 |
| 06 | 끝점 부호 변화로 (1,2)에 근 존재 |
| 07 | 도함수 부호 조건을 각 보기와 대조, 참인 보기 ①만 |
| 08 | −2+3/(x+1), 점근선 x=−1·y=−2 |
| 09 | f'가 −2에서 부호를 바꾸고 3에서 x축에 접함 |
| 10 | 두 그래프의 좌우 극한으로 곱 −4, 몫 −1 |
| 11 | 연결식으로 a=−6, 구한 합 −3 |
| 12 | 원본 f'(0)>0, f'(a)<0, f'(b)>0, f'(c)=0 — 임시 삼차곡선 대체는 틀림 |
| 13 | a=12, b=20 → 합 **32** |
| 14 | a=3,b=1,c=3 → 합 **7** |
| 15 | 평균값 정리의 a=**−5** |
| 16 | 접선과 수선 길이비·극한 계산 → **64** |
| 17 | x=2 좌 2·우 −4로 절댓값 연산 → a=**−6** |
| 18 | 미분가능성에서 k=−2, f(0)/3=**6** |
| 19 | R(x)=50(x−3), a=−2 → R(a)/a=**125** |
| 20 | a=1/6, B=(2,−2/3), AB²=40/9, 원 넓이 **10π/9** |
| 21 | 가능한 정수 a=1,2, 합 **3** |
| 22 | 계수 결정 뒤 f(6)=**80** |
| 23 | 연속 조건 a=−10, f(2)=**11** |
| 24 | 곱 미분과 미분계수 관계로 **5** |
| 25 | B=(−2,0), C=(−1,3), BC²=**10** |

## 원본 그림·정적 패리티

- 원본 PNG 대조: `archive/assets/images/26_강남여고_2학기_중간_고2_미적분I/`의 `q02.png`, `q09.png`, `q10.png`, `q12.png`, `q16.png`, `q17.png`. q02의 빈/찬 끝점과 왼/오른 구간, q09의 부호 교차/접촉, q10의 이중 패널, q12의 다중 극점, q16의 접선과 수선, q17의 불연속 표식을 소스의 변형 수치에 맞추어 대조.
- 원본 그림이 없는 q08-S·q20-S·q25-S는 해설에 필요한 시각 요소만 새로 표현한 기존 계획을 유지. 원본에 없는 정답 정보가 문항축으로 유출되지 않는지 독립 확인.
- 모든 8개 실행 plan에 12–40자 **원문 그대로**의 `sourceQuote` 보유, 각 `sourceConditions[].mappedTo`는 실제 JSON 경로 배열을 가리킴. `newVisualInformation` 기록 유지·보강. 그래프의 수치/도형 속성은 이번 사이클에 변경 없음.
- 기존 `DRAWN_FEATURE_PARITY_AUDIT.md`의 결정 및 기존 8개 plan 도형 데이터 보존. q12 `ENGINE_CAPABILITY_PENDING`, 타원·입체류의 배경 불투명 `TRANSPARENT_BACKGROUND_OPTOUT` 이슈는 해결/픽셀 검증으로 과장하지 않음.

## 재현 가능한 실행·중지 기준

1. `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow archive/tools/geometry-equation/production/plans/26_강남여고_2학기_중간_고2_미적분I_유사/*.plan.json`
2. 같은 명령에서 `--shallow` 제거하여 full lint. 의존성은 `node archive/tools/geometry-equation/production/setup-spikes.mjs` 공식 설치만 사용.
3. `node archive/tools/geometry-equation/production/render-plan.mjs --item <일치하는 question item JSON> --plan <qNN-surface.plan.json> --out <임시 출력 폴더>` (공식 가이드 형식); 정상 Chrome 실행 바이너리가 있을 때 실물 렌더·가독성 검증.
4. 정적 패리티에서 `sourceQuote` 원문 문자 단위·`mappedTo` 실경로·`newVisualInformation` 존재와 메타데이터 외 계획 불변성을 별도 검증. 원본 이미지가 있는 문항은 PNG 비교 필수.

현재 결과: shallow **8/8 PASS**, full **8/8 PASS**, 메타데이터·원문·정적 **8/8 PASS**. 렌더 **NOT_RUN**: 실제 시도했으나 Playwright가 호출한 `/usr/bin/chromium` 래퍼가 `/usr/lib/chromium/chromium` 부재로 실행 불가(`ARCHIVE_PREFLIGHT_FAIL`). 실물 이미지·픽셀 패리티 **미판정**. Windows 큐 전송/수작업 SVG/JS·SVG·이미지 수정 없음.
