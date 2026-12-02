# SVG 26배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `393d51fd463e3c2e52b21a8b3e0cd1a31e6b974d` (2026-12-02). 현재 `AUTHOR_GUIDE.md`, 공식 `plan-lint.cjs`, 대상 JS·production plan을 대조했다. batch-026 원 렌더 이후 이 대상들의 main plan에 해결본은 없었다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`.
- 공식 main 스크립트: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (위 main SHA).
- 수정 plan 파일 21개(공식 production plan 16개, 현행 JS 참조 plan 동기화 5개): shallow `21/21 OK`, `FAIL 0`, `SKIP 0`, 종료 코드 0; full `21/21 OK`, `FAIL 0`, `SKIP 0`, 종료 코드 0.
- Chromium 렌더·학생 화면·시험지 JS 연결·main 병합: `NOT_RUN` (렌더 담당 범위).
- 원 배치 MD와 다른 작업자의 파일은 수정하지 않았다.

## 수정한 문항과 plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `21_금당중_1학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q11-solution.plan.json` | 꼭짓점 O는 그대로 표시하고 중복 좌표 글자만 숨김. |
| `21_금당중_1학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q15-solution.plan.json` | 긴 두 포물선 식 라벨을 짧은 f(x), g(x)로 바꾸고 파랑·주황으로 대응을 구별함. |
| `21_매산중_1학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/21_매산중_1학기_기말_중3_유사/q09-solution.plan.json` | 도로 폭 표시는 x로 줄이고 폭이 좁은 그림 안의 긴 방정식 글자는 제거; 식은 해설 캡션에 남김. |
| `21_매산중_1학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/21_매산중_1학기_기말_중3_유사/q15-solution.plan.json` | 폭 초과한 곡선식을 f(x), g(x)로 줄이고 색으로 원래/이동 그래프를 구별함. |
| `21_신흥중_1학기_기말_중3_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사/q13-solution.plan.json` | 네 꼭짓점 좌표를 그림 위 좌표 띠로 옮겨 정사각형 주변의 겹침을 줄임. |
| `21_연향중_1학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_1학기_기말_중3_유사/q17-solution.plan.json` | 세 점과 꼭짓점 좌표를 패널에 모으고 좌표와 같은 x축 눈금 중복을 제거함. |
| `21_연향중_1학기_기말_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_1학기_기말_중3_유사/q22-solution.plan.json` | A·B·C 좌표를 패널에 모으고 교점 좌표와 중복되는 x축 눈금을 제거함. |
| `21_왕운중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_1학기_기말_중3_유사/q19-solution.plan.json` | 200m 교점 A·B 좌표를 패널에 모으고 y=200 중복 눈금 및 x=2,8 눈금을 제거함; 기준선과 120m 시작 높이는 유지함. |
| `21_왕의중_1학기_기말_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q23-problem.plan.json` | 발문에 이미 적힌 세 교점의 좌표 눈금을 중복해서 그리지 않고, 풀이에 필요한 꼭짓점 좌표 표시는 숨김. |
| `21_왕의중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q23-solution.plan.json` | 세 절편·꼭짓점 좌표를 패널로 옮기고 축 눈금 중복을 제거함. |
| `21_팔마중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q20-solution.plan.json` | A·B·C 좌표를 패널로 옮기고 같은 숫자의 축 눈금을 제거함. |
| `21_팔마중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q23-solution.plan.json` | 잘리기 쉬운 dCut·dX 치수선을 CURVE/AUTO 배치로 바꿈. |
| `21_신흥중_1학기_기말_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사/q12-problem.plan.json` | 문제 그림 캡션·접근성 설명에서 x축 대칭 답을 언급하지 않고 주어진 포물선과 점만 설명함. |
| `21_연향중_1학기_기말_중3_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/21_연향중_1학기_기말_중3_유사/q18-problem.plan.json` | B 좌표를 패널로 옮기고 화면 창을 해당 삼각형·포물선 범위에 맞춤. A의 좌표는 계속 숨김. |
| `21_풍덕중_1학기_기말_중3_유사-q19-problem` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/q19-problem.plan.json` | 원문에서 명명한 C(5,0)의 좌표를 패널에 옮겨 점 이름 C를 그래프에 남김. |
| `21_금당중_1학기_기말_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q09-problem.plan.json` | 학생용 설명을 날짜 조건을 직접 말하는 자연스러운 문장으로 고침. 수치 조건과 달력 표식은 보존함. |
| `21_신흥중_1학기_기말_중3_유사-q12-problem` | `archive/exams/similar/middle/m3/1final/21_신흥중_1학기_기말_중3_유사_plans/q12-problem.plan.json` | 현행 JS 참조 plan을 위의 공식 설명 수정본과 동기화함. |
| `21_연향중_1학기_기말_중3_유사-q18-problem` | `archive/exams/similar/middle/m3/1final/21_연향중_1학기_기말_중3_유사_plans/q18-problem.plan.json` | 현행 JS 참조 plan에 좌표 패널과 목적 viewport를 동기화함. |
| `21_풍덕중_1학기_기말_중3_유사-q19-problem` | `archive/exams/similar/middle/m3/1final/21_풍덕중_1학기_기말_중3_유사_plans/q19-problem.plan.json` | 현행 JS 참조 plan의 C 좌표 패널을 공식 plan과 동기화함. |
| `21_금당중_1학기_기말_중3_유사-q9-problem` | `archive/exams/similar/middle/m3/1final/21_금당중_1학기_기말_중3_유사_plans/q09-problem.plan.json` | 현행 JS 참조 plan의 학생용 문장과 달력 조건을 공식 plan과 동기화함. |
| `21_왕의중_1학기_기말_중3_유사-q23-problem` | `archive/exams/similar/middle/m3/1final/21_왕의중_1학기_기말_중3_유사_plans/q23-problem.plan.json` | 현행 JS 참조 plan에 중복 눈금 제거와 꼭짓점 좌표 숨김을 동기화함. |

## 남은 이유와 후속 담당

### 렌더 실패 중 계획 수정 없이 남긴 1건

| 문항 키 | plan 경로 | 남은 이유 |
| --- | --- | --- |
| `21_왕의중_1학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q11-solution.plan.json` | 렌더 오류 `PUBLICATION_TEXT_NOT_READY`; 현재 JS에는 이 문항의 `solutionPlanRef`가 없다. main plan에는 이미 한국어 caption과 accessibilityDescription이 있어 plan만으로 더 고칠 근거가 부족하다. publication/참조 경로를 렌더 담당이 확인해야 한다. 이 미수정 plan lint `NOT_RUN`. |

### 게시 보류 6건 중 남은 3건과 렌더 확인

| 문항 키 | plan 경로 | 남은 이유 |
| --- | --- | --- |
| `21_신흥중_1학기_기말_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사/q12-problem.plan.json` | plan 캡션·접근성 설명에서 풀이의 대칭 답을 제거했고 현재 JS 참조 plan도 동기화했다. 다만 배치 hold가 기록한 `final:imageAlt` 차단은 JS의 solutionImageAlt 필드에 남아 있어, plan lint만으로 해제됐다고 할 수 없다. 렌더 담당이 problem SVG desc와 solution 이미지 대체 텍스트의 연결 범위를 확인해야 한다. 수정 plan lint는 PASS. |
| `21_왕의중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/21_왕의중_1학기_기말_중3_유사/q20-problem.plan.json` | plan 자체의 caption/accessibilityDescription은 넓이 답을 쓰지 않지만 현재 JS에는 이 problemPlanRef가 없고 solutionPlanRef만 있다. 기록된 clear-clue가 해설 이미지 alt에서 왔는지 렌더 담당이 source-slot mapping을 확인해야 한다. plan 미수정, lint `NOT_RUN`. |
| `21_풍덕중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/q20-problem.plan.json` | 원 hold가 `USER_DECISION_REQUIRED`로 지정되어 있어 결정 전에는 보류한다. plan 미수정, lint `NOT_RUN`. |

- `21_연향중_1학기_기말_중3_유사-q18-problem`, `21_풍덕중_1학기_기말_중3_유사-q19-problem`, `21_금당중_1학기_기말_중3_유사-q9-problem`은 plan과 현행 JS 참조 복제본을 고쳤다. 렌더·학생 화면 확인은 수행하지 않았으므로 실제 가독성 확정은 렌더 담당이 한다.
