# 수동 SVG 폴백 현행 장부 — 엔진 기능 보완 대기

> 사용자 결정 2026-12-02. 학생용 그림이 실제로 준비된 것과 엔진 capability가 구현된 것은 별개의 축이다. `MANUAL_ACTIVE_ENGINE_PENDING`은 수동 SVG가 존재·연결됐고 엔진 구현은 아직 필요하다는 뜻이다. 일괄 엔진 교체를 지시하지 않는다. 제작·스타일·검증 규칙: [수동 SVG 폴백 가이드](../agents/manual-svg-fallback.md).

## 경로 규칙

아래 표의 `N`은 유사시험지 번호 `1`·`2`·`3`, `QQ`는 `06`·`09`·`18`이다.

- JS: `archive/exams/similar/middle/m3/2final/26_왕운중_2학기_기말_중3_유사N.js`
- 플랜: `archive/exams/similar/middle/m3/2final/26_왕운중_2학기_기말_중3_유사N_plans/qQQ-problem.plan.json`
- 학생 발문 SVG: `archive/assets/images/26_왕운중_2학기_기말_중3_유사N/qQQ-problem.svg`
- SVG 마커: `data-manual-exception="wangun-m3-2final-20261202"` (`data-manual-polish="20261202-v2"`는 후속 미관 교정 버전 표식).
- 현재 플랜: 9건 전부 `ENGINE_CAPABILITY_PENDING` 및 `neededCapability` 필드 존재. **플랜 상태를 임의로 PASS로 고치지 않는다.**

## 현재 9축

| 시험지 | 축 | 대기 중인 엔진 기능 | 학생 그림 | 상태 |
| --- | --- | --- | --- | --- |
| 유사1 | Q06-P | 시계 문자판 숫자 1~12·시침·분침·원주 위 점 | `q06-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사1 | Q09-P | L자형 직각자 폭·90° 도구와 2단계 회전 활동 패널 | `q09-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사1 | Q18-P | 양궁 표적 A/B 각 9발·2개 히스토그램 동시 배치 | `q18-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사2 | Q06-P | 시계 문자판 숫자 1~12·시침·분침·원주 위 점 | `q06-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사2 | Q09-P | L자형 직각자 폭·90° 도구와 2단계 회전 활동 패널 | `q09-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사2 | Q18-P | 사격 표적 A/B 각 9발·2개 히스토그램 동시 배치 | `q18-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사3 | Q06-P | 시계 문자판 숫자 1~12·시침·분침·원주 위 점 | `q06-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사3 | Q09-P | L자형 직각자 폭·90° 도구와 2단계 회전 활동 패널 | `q09-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 유사3 | Q18-P | 다트 표적 A/B 각 9발·2개 히스토그램 동시 배치 | `q18-problem.svg` | `MANUAL_ACTIVE_ENGINE_PENDING` |

## 검증·병합 이력과 다음 행동

- 학생용 수동 SVG 신규 생성·JS 연결: [PR #4106](https://github.com/icefoxtail/AP------/pull/4106), 병합 `85ba1f21f366e81cebe5c59f0528d62a028b1c2f`.
- 디자인 보완(시계 숫자·직각자 패널 제목·히스토그램 인접 막대): [PR #4107](https://github.com/icefoxtail/AP------/pull/4107), 병합 `09ea61c06fd33373d6639bf4e25bac934b2d16f5`.
- 2026-12-02 정적 수학·SVG XML·PNG 렌더·3종 시각 비교: 9/9 확인. **R2/Pages 실제 학생 배포 및 Chromium 학생 화면: NOT_VERIFIED**, 원격 CI: `CI_DEFERRED`(기존 PR 수행 당시).
- 엔진 작업자는 기능 종류 3개로 묶어 예제 plan·테스트·골든 게이트를 추가한다. 엔진 그림의 P/S 수학 패리티와 모바일·인쇄 품질이 수동 그림 이상임을 확인한 다음 실제 학생 참조를 교체한다.
- 교체 완료 시 해당 행의 상태를 `ENGINE_REPLACED`로 바꾸고 엔진 capability, 교체 PR·병합 SHA 및 자산 Readback을 함께 적는다. 그 전에는 SVG 파일과 JS 연결을 보존한다.

## 2026 복성고 고1 2학기 기말 기출

| 문항 | 축 | 대기 중인 엔진 기능 | 학생 그림 | 상태 |
| --- | --- | --- | --- | --- |
| 11 | P | 카드 앞면 네 장을 같은 크기와 간격으로 놓는 `CARD_ROW_ILLUSTRATION` | [q11.svg](../../archive/assets/images/26_복성고_2학기_기말_고1_기출/q11.svg) | `MANUAL_ACTIVE_ENGINE_PENDING` |

- [문항 JS](../../archive/exams/original/high/h1/2final/26_복성고_2학기_기말_고1_기출.js)와 [대기 plan](../../archive/tools/geometry-equation/production/plans/26_복성고_2학기_기말_고1_기출/q11-problem.pending.json). SVG 마커는 `20261203-bokseong-h1-q11-P`다.
- 기존 카드 PNG와 320px 폭 Chromium PNG를 대조했다. 카드 네 장의 순서·외곽선·글자 대비를 확인했다. 같은 시험지의 공식 1번 문제 대응도와 흰 바탕·어두운 전경·균등 배치를 대조했다.

## 2026 복성고·팔마고 고1 2학기 기말 유사 1·2·3

| 시험지 | 축 | 대기 중인 엔진 기능 | 학생 그림 | 대기 플랜 | 상태 |
| --- | --- | --- | --- | --- | --- |
| 복성고 유사1 | [Q11-P](../../archive/exams/similar/high/h1/2final/26_복성고_2학기_기말_고1_유사.js) | four-card-logic-panel | [q11.svg](../../archive/assets/images/26_복성고_2학기_기말_고1_유사/q11.svg) | [q11-problem.pending.json](../../archive/tools/geometry-equation/production/plans/26_복성고_2학기_기말_고1_유사/q11-problem.pending.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 복성고 유사1 | [Q11-S](../../archive/exams/similar/high/h1/2final/26_복성고_2학기_기말_고1_유사.js) | four-card-logic-panel | [q11-solution.svg](../../archive/assets/images/26_복성고_2학기_기말_고1_유사/q11-solution.svg) | [q11-solution.pending.json](../../archive/tools/geometry-equation/production/plans/26_복성고_2학기_기말_고1_유사/q11-solution.pending.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 복성고 유사2 | [Q11-P](../../archive/exams/similar/high/h1/2final/26_복성고_2학기_기말_고1_유사2.js) | four-card-logic-panel | [q11.svg](../../archive/assets/images/26_복성고_2학기_기말_고1_유사2/q11.svg) | [q11-problem.pending.json](../../archive/tools/geometry-equation/production/plans/26_복성고_2학기_기말_고1_유사2/q11-problem.pending.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 복성고 유사2 | [Q11-S](../../archive/exams/similar/high/h1/2final/26_복성고_2학기_기말_고1_유사2.js) | four-card-logic-panel | [q11-solution.svg](../../archive/assets/images/26_복성고_2학기_기말_고1_유사2/q11-solution.svg) | [q11-solution.pending.json](../../archive/tools/geometry-equation/production/plans/26_복성고_2학기_기말_고1_유사2/q11-solution.pending.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 복성고 유사3 | [Q11-P](../../archive/exams/similar/high/h1/2final/26_복성고_2학기_기말_고1_유사3.js) | four-card-logic-panel | [q11.svg](../../archive/assets/images/26_복성고_2학기_기말_고1_유사3/q11.svg) | [q11-problem.pending.json](../../archive/tools/geometry-equation/production/plans/26_복성고_2학기_기말_고1_유사3/q11-problem.pending.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 복성고 유사3 | [Q11-S](../../archive/exams/similar/high/h1/2final/26_복성고_2학기_기말_고1_유사3.js) | four-card-logic-panel | [q11-solution.svg](../../archive/assets/images/26_복성고_2학기_기말_고1_유사3/q11-solution.svg) | [q11-solution.pending.json](../../archive/tools/geometry-equation/production/plans/26_복성고_2학기_기말_고1_유사3/q11-solution.pending.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 팔마고 유사1 | [Q04-P](../../archive/exams/similar/high/h1/2final/26_팔마고_2학기_기말_고1_유사.js) | HETEROGENEOUS_COORDINATE_GRID_2X2: four independent equal-unit coordinate panels mixing isolated points, a full circle, infinite straight lines, polynomial/radical curves, and a sideways parabola; preserve all branches and continuation arrows. | [q04.svg](../../archive/assets/images/26_팔마고_2학기_기말_고1_유사/q04.svg) | [q04-problem.plan.json](../../archive/tools/geometry-equation/production/plans/26_팔마고_2학기_기말_고1_유사/q04-problem.plan.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 팔마고 유사2 | [Q04-P](../../archive/exams/similar/high/h1/2final/26_팔마고_2학기_기말_고1_유사2.js) | HETEROGENEOUS_COORDINATE_GRID_2X2: four independent equal-unit coordinate panels mixing isolated points, a full circle, infinite straight lines, polynomial/radical curves, and a sideways parabola; preserve all branches and continuation arrows. | [q04.svg](../../archive/assets/images/26_팔마고_2학기_기말_고1_유사2/q04.svg) | [q04-problem.plan.json](../../archive/tools/geometry-equation/production/plans/26_팔마고_2학기_기말_고1_유사2/q04-problem.plan.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 팔마고 유사3 | [Q04-P](../../archive/exams/similar/high/h1/2final/26_팔마고_2학기_기말_고1_유사3.js) | HETEROGENEOUS_COORDINATE_GRID_2X2: four independent equal-unit coordinate panels mixing isolated points, a full circle, infinite straight lines, polynomial/radical curves, and a sideways parabola; preserve all branches and continuation arrows. | [q04.svg](../../archive/assets/images/26_팔마고_2학기_기말_고1_유사3/q04.svg) | [q04-problem.plan.json](../../archive/tools/geometry-equation/production/plans/26_팔마고_2학기_기말_고1_유사3/q04-problem.plan.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |

- 복성고 카드 그림은 기출 Q11 카드 배치와 Q01 공식 엔진 대응도의 흰 바탕·선·안전 여백을 대조했다. 고정 Noto Sans KR 윤곽을 사용했으며, 해설의 밑줄은 계획에 명시된 카드만 표시한다.
- 팔마고 Q04 3장은 패키지 자산과 기존 `image` 연결을 그대로 사용했다.
- 9개 SVG의 XML·언어 계약·연결과 Chromium PNG를 확인했다.

## 2022 순천고 고2 수학Ⅱ 기말 11번 해설

| 상태 | JS·문항 | SVG | 필요한 엔진 기능과 검수 |
|---|---|---|---|
| MANUAL_ACTIVE_ENGINE_PENDING | [기출 11번](../../archive/exams/original/high/h2/2final/22_순천고_2학기_기말_고2_수학II.js) | [이등분 그래프](../../archive/assets/images/22_순천고_2학기_기말_고2_수학II/q11-solution-equal-area.svg) | [대응 플랜](../../archive/tools/geometry-equation/production/plans/22_순천고_2학기_기말_고2_수학II/q11-solution-equal-area.engine-pending.json). 양의 세제곱근을 두 그래프의 교점·기울기·영역 끝점에 공유한다. 전체 넓이 8/3, 위·아래 각 4/3을 검산했다. 공식 MathJax 윤곽을 사용했고 Chromium에서 해설 슬롯 연결과 축소 그림을 확인했다. |

## 2019 복성고 고1 2학기 중간 16번 해설

[16번 해설](../../archive/exams/original/high/h1/2mid/19_복성고_2학기_중간_고1_기출.js)의 [명제표](../../archive/assets/images/19_복성고_2학기_중간_고1_기출/q16-solution-v2.svg)는 ㄱ의 원명제와 역을 구분하고 반례 (0, 1, 1)을 표시한다. ㄴ의 역만 참이므로 정답은 ②이다. 공용 수식·한글 조판기로 표를 제작하고 휴대폰과 A4 인쇄 크기에서 확인했다. 현재 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이며, 명제·역·판정·반례를 원문에 연결하는 기능은 [대응 플랜](../../archive/tools/geometry-equation/production/plans/19_복성고_2학기_중간_고1_기출/q16-solution.pending.json)에 기록했다.

## 고2 기하 유형은행 196번 유형, 4번 문제 그림

[문항](../../archive/exams/types/high/h2/기하_196_삼각형의무게중심의입체도형활용_고2_유형은행1.js)의 [세 구 그림](../../archive/assets/images/기하_196_삼각형의무게중심의입체도형활용_고2_유형은행1/q04-problem-three-tangent-spheres-v2.svg)은 중심 A, B, C와 평면 α, 반지름 8, 18, r을 표시한다. 세 구의 외접과 평면 접촉은 작도 좌표로 대조했다. 세 구의 배치에 모식도 표기를 붙이고 C의 반지름을 문자로 표시했다. 엔진에서 이 배치를 지원하기 전까지 수동 SVG를 사용한다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/기하_196_삼각형의무게중심의입체도형활용_고2_유형은행1/q04-problem.plan.json)

공식 입체 엔진의 원호·숨은선·치수선 규칙과 MathJax 글리프를 사용했다. 문제용 흑백 규칙을 적용하고 실제 시험 화면과 휴대폰 표시를 확인했다.

## 고2 미적분II 유형은행 171 유형 3번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_171_기울기가주어질때접선의방정식의활용_고2_유형은행1.js)의 [수동 SVG](../../archive/assets/images/미적분II_171_기울기가주어질때접선의방정식의활용_고2_유형은행1/q03-problem-manual.svg)에 탄젠트 곡선의 한 가지와 점근선, 예시점 P 및 삼각형 ABP를 표시했다. 엔진 조판기로 점근선과 예시점의 두 분수 라벨을 세로 조판했다. 엔진 그래프와 학생 화면의 선과 라벨을 대조했다. 엔진 교체는 대기 중이다. manual-calc-exact-20261206 [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_171_기울기가주어질때접선의방정식의활용_고2_유형은행1/q03-problem.plan.json)

## 고2 미적분II 유형은행 117 유형 4번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q04-problem-manual.svg)에 사분원·지수곡선과 수직선에서 Q, R, T의 관계를 표시했다. 공용 MathJax 조판과 그래프 선 스타일을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q04-problem.plan.json)의 추적 표시는 `calc117-q04-manual-review-20261206`이며 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다.

Chrome에서 PC와 폭 390px 문제·정답·해설을 확인했다.

## 고2 미적분II 유형은행 117 유형 5번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q05-problem-manual.svg)에 사분원·로그곡선과 같은 높이의 H, Q, P를 표시했다. 공용 MathJax 조판과 그래프 선 스타일을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q05-problem.plan.json)의 추적 표시는 `calc117-q05-manual-review-20261206`이며 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다.

Chrome에서 PC와 폭 390px 문제·정답·해설을 확인했다.

## 고2 미적분II 유형은행 266 유형 4번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_266_곡선과y축으로둘러싸인도형의넓이_고2_유형은행1.js)의 [로그 그래프](../../archive/assets/images/미적분II_266_곡선과y축으로둘러싸인도형의넓이_고2_유형은행1/q04-problem-manual.svg)에 두 절편의 좌표와 높이 1에서 3까지의 음영 영역을 표시했다. 파란 실선과 검정 점선으로 곡선·경계를 구분하고, 절편 좌표는 짧은 지시선으로 점과 연결했다. 엔진의 MathJax 윤곽과 그래프 선 스타일을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_266_곡선과y축으로둘러싸인도형의넓이_고2_유형은행1/q04-problem.plan.json)의 추적 표시는 `calc266-q04-manual-review-20261206`이며 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다.

Chrome에서 PC와 폭 390px 문제·정답·해설을 확인했다.

## 고2 미적분II 유형은행 190 유형 1·2번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_190_함수의그래프_고2_유형은행1.js)의 [1번](../../archive/assets/images/미적분II_190_함수의그래프_고2_유형은행1/q01-problem-manual.svg)과 [2번](../../archive/assets/images/미적분II_190_함수의그래프_고2_유형은행1/q02-problem-manual.svg)에 각각 다섯 그래프를 같은 번호의 보기와 연결했다. 공식 MathJax와 고정 한글 윤곽 조판을 쓰고, 1번의 보기 분수 두 개를 세로 조판했다. 기존 엔진의 그래프 선과 점근선 스타일을 적용했다. PC와 폭 390px의 문제·정답·해설을 확인했다.

독립된 다섯 축과 열린 끝점을 한 그림에 결합하는 엔진 기능은 [1번 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_190_함수의그래프_고2_유형은행1/q01-problem.plan.json)과 [2번 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_190_함수의그래프_고2_유형은행1/q02-problem.plan.json)에 남겼다. 추적 표시는 `calc190-choice-graphs-20261206`이며 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다.

## 고2 기하 유형은행 163 유형 9번 문제 그림

[문항](../../archive/exams/types/high/h2/기하_163_정사영의넓이1_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/기하_163_정사영의넓이1_고2_유형은행1/q09-problem-manual.svg)에 세 반평면의 순서와 두 정사영을 표시했다. 그림의 β 위치 조건을 발문에도 명시했다. 입체 엔진의 선과 고정 수식·한글 글리프를 사용했다. PC 및 폭 390px 학생 화면을 확인했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/기하_163_정사영의넓이1_고2_유형은행1/q09-problem.plan.json)과 추적 표시 `typebank-geometry-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다.

## 고2 기하 유형은행 153 유형 4번 문제 그림

[문항](../../archive/exams/types/high/h2/기하_153_삼수선의정리의활용-여러가지도형_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/기하_153_삼수선의정리의활용-여러가지도형_고2_유형은행1/q04-problem-manual.svg)에 PQ가 그리는 고리와 조건 삼각형, 평면까지의 수선을 함께 그렸다. 고리의 길이 5는 해당 선분에 짧은 지시선으로 연결했다. 입체 엔진의 선과 고정 수식·한글 글리프를 사용했다. PC 및 폭 390px 학생 화면을 확인했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/기하_153_삼수선의정리의활용-여러가지도형_고2_유형은행1/q04-problem.plan.json)과 추적 표시 `typebank-geometry-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다.

## 고2 기하 유형은행 153 유형 6번 문제 그림

[문항](../../archive/exams/types/high/h2/기하_153_삼수선의정리의활용-여러가지도형_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/기하_153_삼수선의정리의활용-여러가지도형_고2_유형은행1/q06-problem-manual.svg)에 두 밑면의 지름과 삼각형을 표시하고, 위에서 본 두 지름으로 주어진 60°를 표시했다. 입체 엔진의 선과 고정 수식·한글 글리프를 사용했다. PC 및 폭 390px 학생 화면을 확인했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/기하_153_삼수선의정리의활용-여러가지도형_고2_유형은행1/q06-problem.plan.json)과 추적 표시 `typebank-geometry-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다.

## 고2 기하 유형은행 142 유형 7번 문제 그림

[문항](../../archive/exams/types/high/h2/기하_142_공간에서위치관계_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/기하_142_공간에서위치관계_고2_유형은행1/q07-problem-manual.svg)에 사면체의 실제 두 면 무게중심과 숨은 모서리를 표현했다. P, Q의 이름은 중심에서 시작하는 짧은 지시선으로 연결했다. 같은 계열 엔진의 선과 고정 MathJax·한글 윤곽을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/기하_142_공간에서위치관계_고2_유형은행1/q07-problem.plan.json)과 추적 표시 `geo-layout-fallback-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 281 유형 12번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_281_x축에수직인평면으로자른단면이주어진입체_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_281_x축에수직인평면으로자른단면이주어진입체_고2_유형은행1/q12-problem-manual.svg)에 x축에 수직인 이동 단면과 접기 전 두 경계에 대응하는 곡선·직선을 표시했다. 단면의 두 변을 문자식으로 나타냈다. 같은 계열 엔진의 선과 고정 MathJax·한글 윤곽을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_281_x축에수직인평면으로자른단면이주어진입체_고2_유형은행1/q12-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-281-q12`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 203 유형 2번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_203_최대최소의활용부피_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_203_최대최소의활용부피_고2_유형은행1/q02-problem-manual.svg)에 열린 윗면과 밑면의 두 변, 높이를 표시했다. 입체 엔진의 투영·선 스타일과 고정 수식 글리프를 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_203_최대최소의활용부피_고2_유형은행1/q02-problem.plan.json)과 추적 표시 `calc203-q02-open-top-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 203 유형 7번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_203_최대최소의활용부피_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_203_최대최소의활용부피_고2_유형은행1/q07-problem-manual.svg)에 지수곡선과 직선, 수선의 발을 표시했다. 파란 실선과 주황 점선, 공용 수식 윤곽을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_203_최대최소의활용부피_고2_유형은행1/q07-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-203-q07`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 기하 유형은행 123 유형 11번 문제 그림

[문항](../../archive/exams/types/high/h2/기하_123_평면벡터의내적-성분표시형_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/기하_123_평면벡터의내적-성분표시형_고2_유형은행1/q11-problem-manual.svg)에 두 좌표점과 x축 위의 열 점을 동일한 단위로 그리고, 예시점 A₇에 두 선분을 연결했다. 점 이름의 아래첨자는 MathJax 윤곽 조판을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/기하_123_평면벡터의내적-성분표시형_고2_유형은행1/q11-problem.plan.json)과 추적 표시 `geo-123-q11-source-exact-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 174 유형 4번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_174_두접선이이루는예각의크기_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_174_두접선이이루는예각의크기_고2_유형은행1/q04-problem-manual.svg)에 두 접선을 주황 점선과 검정 점선으로 구분하고 검정 실선으로 A와 B를 이었다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_174_두접선이이루는예각의크기_고2_유형은행1/q04-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-174-q04`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 279 유형 6번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_279_밑면과평행한평면으로자른단면의한변의길이_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_279_밑면과평행한평면으로자른단면의한변의길이_고2_유형은행1/q06-problem-manual.svg)에 수면까지의 깊이와 전체 높이를 서로 다른 치수선으로 표시했다. 수면의 한 변은 원문의 문자식으로 나타냈다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_279_밑면과평행한평면으로자른단면의한변의길이_고2_유형은행1/q06-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-279-q06`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 173 유형 5번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_173_함수y=eˣy=lnx의접선의방정식_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_173_함수y=eˣy=lnx의접선의방정식_고2_유형은행1/q05-problem-manual.svg)에 두 곡선을 파란 실선과 주황 점선으로 구분했다. 각 곡선을 원점에서 그은 접선과 대응시키고 수식 앞에 같은 색과 선 모양을 표시했다. 로그식의 분수를 공용 수식 윤곽으로 세로 조판했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_173_함수y=eˣy=lnx의접선의방정식_고2_유형은행1/q05-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-173-q05`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 193 유형 3번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_193_함수fx=xe⁻ˣ의그래프개형_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_193_함수fx=xe⁻ˣ의그래프개형_고2_유형은행1/q03-problem-manual.svg)에 곡선 위의 점 P와 두 축으로 내린 수선, 직사각형을 표시했다. 주어진 함수와 점 이름은 공용 수식 윤곽으로 조판했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_193_함수fx=xe⁻ˣ의그래프개형_고2_유형은행1/q03-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-193-q03`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 273 유형 8번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q08-problem-manual.svg)에 곡선과 직선의 색을 구분하고 왼쪽 영역 A와 오른쪽 영역 B의 이름을 표시했다. 원문의 넓이 조건으로 경계 위치를 검산했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q08-problem.plan.json)과 추적 표시 `calc-symbolic-cuts-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 274 유형 3번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_274_도형의넓이를이등분하는경우_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_274_도형의넓이를이등분하는경우_고2_유형은행1/q03-problem-manual.svg)에 두 수직 경계와 수평 이등분선을 표시하고 식에 있는 분수는 공용 윤곽으로 세로 조판했다. 원문의 넓이 조건으로 경계 위치를 검산했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_274_도형의넓이를이등분하는경우_고2_유형은행1/q03-problem.plan.json)과 추적 표시 `calc-symbolic-cuts-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 274 유형 4번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_274_도형의넓이를이등분하는경우_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_274_도형의넓이를이등분하는경우_고2_유형은행1/q04-problem-manual.svg)에 곡선 아래의 영역 A, B와 원문의 두 수직 경계를 표시했다. 원문의 넓이 조건으로 경계 위치를 검산했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_274_도형의넓이를이등분하는경우_고2_유형은행1/q04-problem.plan.json)과 추적 표시 `calc-symbolic-cuts-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 203 유형 8번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_203_최대최소의활용부피_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_203_최대최소의활용부피_고2_유형은행1/q08-problem-manual.svg)에 색과 선 모양으로 두 곡선을 구분하고 원점에서 접선을 그어 예각을 표시했다. 공용 수식 윤곽을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_203_최대최소의활용부피_고2_유형은행1/q08-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-203-q08`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 203 유형 12번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_203_최대최소의활용부피_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_203_최대최소의활용부피_고2_유형은행1/q12-problem-manual.svg)에 함수와 역함수를 색과 선 모양으로 구분하고, 같은 단위의 축에 대칭선과 공통접점을 표시했다. 공용 수식 윤곽을 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_203_최대최소의활용부피_고2_유형은행1/q12-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-203-q12`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 273 유형 1번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q01-problem-manual.svg)에 코사인 곡선과 같은 넓이를 만드는 수평선의 두 영역을 색과 이름으로 구분했다. 원문의 수학 조건을 계산으로 대조했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q01-problem.plan.json)과 추적 표시 `calc-273-q01-solution-position-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 277 유형 2번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_277_역함수를직접구하지않고넓이구하기_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_277_역함수를직접구하지않고넓이구하기_고2_유형은행1/q02-problem-manual.svg)에 곡선의 끝점과 축으로 내린 수선, 원문 좌표를 표시했다. 곡선은 파란 실선, 두 보조선은 회색 점선으로 구분했다. 원문의 수학 조건을 계산으로 대조했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_277_역함수를직접구하지않고넓이구하기_고2_유형은행1/q02-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-277-q02`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 271 유형 6번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_271_곡선과접선으로둘러싸인도형의넓이_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_271_곡선과접선으로둘러싸인도형의넓이_고2_유형은행1/q06-problem-manual.svg)에 곡선과 원점에서 그은 접선을 색과 선 모양으로 구분하고 P 앞쪽의 영역을 표시했다. 원문의 수학 조건을 계산으로 대조했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_271_곡선과접선으로둘러싸인도형의넓이_고2_유형은행1/q06-problem.plan.json)과 추적 표시 `ap-typebank-87-calc-271-q06`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 기하 유형은행 156 유형 3번 문제 그림

[문항](../../archive/exams/types/high/h2/기하_156_삼수선의정리의활용-실생활활용_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/기하_156_삼수선의정리의활용-실생활활용_고2_유형은행1/q03-problem-manual.svg)에 지면 위의 원과 수직인 게양대, 주어진 두 길이와 각을 표시했다. 각 라벨은 각 표식과 짧은 지시선으로 연결했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/기하_156_삼수선의정리의활용-실생활활용_고2_유형은행1/q03-problem.plan.json)과 추적 표시 `geo156-q03-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 281 유형 11번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_281_x축에수직인평면으로자른단면이주어진입체_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_281_x축에수직인평면으로자른단면이주어진입체_고2_유형은행1/q11-problem-manual.svg)에 밑면 위 P와 Q를 두 끝점으로 하는 수직 반원 단면을 표시했다. 지름의 문자식을 선분과 짧은 지시선으로 연결했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_281_x축에수직인평면으로자른단면이주어진입체_고2_유형은행1/q11-problem.plan.json)과 추적 표시 `calc281-q11-attached-slice-20261206`의 상태는 `MANUAL_ACTIVE_ENGINE_PENDING`이다. PC 및 폭 390px 학생 화면에서 표시를 확인했다.

## 고2 미적분II 유형은행 273 유형 4번 문제 그림

[문항](../../archive/exams/types/high/h2/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1.js)의 [문제 그림](../../archive/assets/images/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q04-problem-manual.svg)에 지수곡선과 직선, 교점 좌우의 영역 A와 B를 표시했다. 두 곡선의 원래 식과 유일한 교점의 위치로 경계를 산출했고, 식과 영역 이름에 공식 조판 글리프를 사용했다. [대응 플랜](../../archive/tools/geometry-equation/production/plans/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q04-problem.plan.json)과 추적 표시 ap-typebank25-calc-273-q04-equal-area-20261207의 상태는 MANUAL_ACTIVE_ENGINE_PENDING이다.

## GPT-PRO 유사시험지 2026-12-07 — 해설 3축

검수본 `56d163c5b02c826633dee20d0941c564c9e229b7`을 승계한 해설 전용 그림이다. 문제 화면에는 표시하지 않는다. 공식 렌더의 기능 제약을 확인한 뒤 현행 엔진 SVG 스타일과 공용 수식 윤곽을 사용했다.

| 시험지 | 축 | 문항 JS | 실제 SVG | 대응 plan | 상태 |
| --- | --- | --- | --- | --- | --- |
| 23_한영고_1학기_중간_고2_수학I_유사 | Q19-S | [JS](../../archive/exams/similar/high/h2/1mid/23_한영고_1학기_중간_고2_수학I_유사.js) | [SVG](../../archive/assets/images/23_한영고_1학기_중간_고2_수학I_유사/q19-solution.svg) | [plan](../../archive/tools/geometry-equation/production/plans/23_한영고_1학기_중간_고2_수학I_유사/q19-solution.plan.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 23_한영고_1학기_중간_고2_수학I_유사2 | Q19-S | [JS](../../archive/exams/similar/high/h2/1mid/23_한영고_1학기_중간_고2_수학I_유사2.js) | [SVG](../../archive/assets/images/23_한영고_1학기_중간_고2_수학I_유사2/q19-solution.svg) | [plan](../../archive/tools/geometry-equation/production/plans/23_한영고_1학기_중간_고2_수학I_유사2/q19-solution.plan.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |
| 22_팔마고_1학기_중간_고2_수학I_유사2 | Q22-S | [JS](../../archive/exams/similar/high/h2/1mid/22_팔마고_1학기_중간_고2_수학I_유사2.js) | [SVG](../../archive/assets/images/22_팔마고_1학기_중간_고2_수학I_유사2/q22-solution.svg) | [plan](../../archive/tools/geometry-equation/production/plans/22_팔마고_1학기_중간_고2_수학I_유사2/q22-solution.plan.json) | `MANUAL_ACTIVE_ENGINE_PENDING` |

- 225 Q19: 두 주기의 탄젠트 곡선과 수평선 `y=1`, 교점과 열린·닫힌 경계를 갖는 세 해 구간을 함께 표시한다. 공식 전체 구간 렌더는 `NON_CANONICAL_NUMBER`에서 멈췄다.
- 226 Q19: 두 주기의 탄젠트 곡선과 `y=√3`, 포함되는 교점과 제외되는 점근선의 두 해 구간을 표시한다. 같은 기능 제약을 공유한다.
- 317 Q22: 두 로그 곡선과 `y=4`의 교점 A·B, 같은 x 좌표의 C·D를 연결한다. x축을 비선형으로 압축했음을 학생 화면에 명시했다. 공식 로그 쌍은 상징적 밑·큰 좌표 범위를 표현하는 계약이 없어 `EXP_LOG_PAIR_PLAN_INVALID`로 기록했다.
- 모든 plan은 `ENGINE_CAPABILITY_PENDING`과 `neededCapability`를 유지한다. SVG 마커는 `data-manual-exception="gpt-pro-high2-20261207"`다. 공식 스타일 증거는 `ARCHIVE_BOUND` SVG의 축·곡선·보조선 규격 및 27.2px 수식 윤곽이다.
- 실제 `archive/engine.html`의 390px 시험지/해설 화면 6회와 높이 240·280px 제한 화면을 확인했다. 작성 에이전트와 부모 에이전트가 세 해설 그림을 직접 보아 수식·점·경계·범례와 문제/해설 분리를 확인했다. 엔진 기능 PASS나 운영 등록을 의미하지 않는다.
- 원본 SVG SHA256, 정확한 수학 spec, 실패 결과, 스타일 증거, 실제 화면·판정 원장은 최종 인계 증거 묶음의 `audit/high2/manual-svg-entries.json`에 보존한다. 원격 학생 배포와 main 병합은 이 작업 범위에 포함하지 않는다.

## 2026-12-14 팔마고 고2 미적분I 2학기 기말

기출과 유사 1~3은 아래 문제 그림을 공유한다. JS는 `archive/exams/{original,similar}/high/h2/2final/26_팔마고_2학기_기말_고2_미적분I_{기출,유사,유사2,유사3}.js`에 있다. 아래 NN은 문항 번호다.

- plan은 `archive/exams/original/high/h2/2final/26_팔마고_2학기_기말_고2_미적분I_기출_plans/qNN-problem.plan.json`이다.
- SVG는 `archive/assets/images/26_팔마고_2학기_기말_고2_미적분I_기출/qNN.svg`이다. 수동 보완 ID는 `palma26-calc-final-qNN`이다.
- 05·22·23 P는 AP_GRAPH_PRINT_V1_1_DRAFT의 그래프에 식을 노출하지 않는 함수 이름을 보완했다. 23에는 무리수 좌표 ±√3을 추가했다. 12 P는 아래로 놓인 반구 안의 수면과 높이 방향을 보완했다.
- Chromium에서 극점·접점·분기점·반지름과 라벨 간격을 대조했다. 05의 곡선과 함수 라벨을 분리하고 23의 우측 가지를 연장했다. manualSvgStatus=RENDERED_AND_LINKED, engineCapabilityStatus=PENDING. 08은 엔진 출력이다.

## 2026-12-17 매산고 고2 미적분I 2학기 기말

기출과 유사 1~3은 아래 문제 그림을 공유한다. JS는 `archive/exams/{original,similar}/high/h2/2final/26_매산고_2학기_기말_고2_미적분I_{기출,유사,유사2,유사3}.js`에 있다. 아래 NN은 05, 08, 21이다.

- plan은 `archive/exams/original/high/h2/2final/26_매산고_2학기_기말_고2_미적분I_기출_plans/qNN-problem.plan.json`이다.
- SVG는 `archive/assets/images/26_매산고_2학기_기말_고2_미적분I_기출/qNN.svg`이다. 수동 보완 ID는 `maesan26-calc-final-qNN`이다.
- 05 P는 AP_GRAPH_PRINT_V1_1_DRAFT가 그린 다항함수 곡선에 도함수 이름 y=f′(x)와 원점 O를 보완했다. 08 P는 엔진 한도인 네 구간을 넘는 여덟 구간의 속도 그래프를 그렸다. 21 P는 포물선과 직사각형, 평행선, 치수선, 이동 화살표를 한 그림에 배치했다.
- Chromium에서 원본과 가로 280px 축소본의 극점, 속도 그래프의 꼭짓점과 점선, 치수 및 라벨 간격을 대조했다. manualSvgStatus=RENDERED_AND_LINKED, engineCapabilityStatus=PENDING.

## 2026-12-18 순천여고·강남여고 2학기 기말

발문 그림은 기출과 유사 1~3에서 공유한다. 해설의 삼차곡선은 판본마다 다르다. 각 시험 JS와 같은 이름의 폴더를 기준으로 플랜은 시험 경로의 `_plans/qNN-problem.plan.json`, 발문은 `archive/assets/images/시험명/qNN.svg`에 있다.

- 순천여고 미적분Ⅰ tri26-s-q09, q13은 도함수의 세 근과 속도 그래프의 시각별 안내선을 표시한다.
- 순천여고 공통수학2 tri26-c-q01, q06은 네 좌표평면을 한 보기에 놓고 무리함수의 시작점 및 축의 눈금을 표시한다.
- 강남여고 미적분Ⅰ tri26-k-q01, q09, q16은 닫힌구간 끝점과 극점, 다섯 구간의 속도, 직육면체의 대각 단면과 숨은 모서리를 표시한다.
- 강남여고 해설 tri26-k-{0,1,2,3}-q22-sol은 `q22-solution.plan.json`과 `q22-sol.svg`에 수평접선의 위치와 증감 방향을 그렸다.
- Chromium 280px 축소본에서 점선, 숫자, 좌표와 그래프의 교차를 확인했다. manualSvgStatus=RENDERED_AND_LINKED, engineCapabilityStatus=PENDING.
