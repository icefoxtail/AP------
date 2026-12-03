# SVG 25배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `14143f033a70a89e9b61205bae20db2889093b77` (2026-12-02). 이전 lint 기준 `d34616573a0cedf6b14de6f0ed71db9d65c333b2` 이후 main 변경을 확인했다. 이 배치 대상의 JS·plan, `AUTHOR_GUIDE.md`, 공식 plan-lint 및 엔진 코드에는 변경이 없었다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`.
- 공식 main 스크립트: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (위 main SHA).
- 수정한 plan 파일 41개: shallow `41/41 OK`, `FAIL 0`, `SKIP 0`, 종료 코드 0; full `41/41 OK`, `FAIL 0`, `SKIP 0`, 종료 코드 0.
- Chromium 렌더·학생 화면·시험지 JS 연결·main 병합: `NOT_RUN` (렌더 담당 범위).
- 원 배치 MD와 다른 작업자의 파일은 수정하지 않았다.

## 수정한 문항과 plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `21_팔마고_1학기_중간_고1_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/21_팔마고_1학기_중간_고1_유사/q11-problem.plan.json` | 정답을 드러내는 직선 절편·교점 높이를 그리지 않도록 문제 축을 공식 `EXEMPT`로 둠. |
| `21_팔마고_1학기_중간_고1_유사-q11-problem` | `archive/exams/similar/high/h1/1mid/21_팔마고_1학기_중간_고1_유사_plans/q11-problem.plan.json` | 현행 JS가 참조하는 plan도 `EXEMPT`로 맞춰 답이 드러나는 수치 그래프를 중단함. |
| `21_효천고_1학기_중간_고1_유사-q14-problem` | `archive/tools/geometry-equation/production/plans/21_효천고_1학기_중간_고1_유사/q14-problem.plan.json` | 발문에 없는 임의 교점 y좌표를 그리지 않도록 공식 `EXEMPT` plan을 추가함. |
| `21_효천고_1학기_중간_고1_유사-q14-problem` | `archive/exams/similar/high/h1/1mid/21_효천고_1학기_중간_고1_유사_plans/q14-problem.plan.json` | 현행 JS가 참조하는 비공식 그래프 조립 recipe를 `EXEMPT`로 바꿔 임의 y좌표를 제거함. |
| `21_금당고_1학기_기말_고2_수학I_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_금당고_1학기_기말_고2_수학I_유사/q20-solution.plan.json` | 자동 B 이름 배치를 숨기고 점 B에 북쪽 TEXT 라벨을 배치, 숨긴 이름을 캡션·조건 글에서 제거함. |
| `21_금당중_2학기_중간_중3_수학-q7-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_수학/q07-problem.plan.json` | C 이름을 점의 북동쪽 TEXT 라벨로 고정하고 보조점 표기를 숨김. |
| `21_매산고_1학기_중간_고1_유사-q20-solution-k11` | `archive/tools/geometry-equation/production/plans/21_매산고_1학기_중간_고1_유사/q20-solution-k11.plan.json` | 직선 식 라벨을 끝에서 시작점으로 옮기고 A·C의 점·이름은 남긴 채 좌표 패널만 숨김. |
| `21_매산여고_1학기_중간_고1_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/21_매산여고_1학기_중간_고1_유사/q13-solution.plan.json` | 정확한 꼭짓점 V와 이름은 유지하고 혼잡한 좌표 패널만 숨김. |
| `21_순천고_1학기_중간_고2_수학I_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/21_순천고_1학기_중간_고2_수학I_유사/q04-solution.plan.json` | x=−1, 1 눈금을 보존하고 로그 가지 비교에 필요한 x 창을 [−3,3]으로 좁혀 라벨 간격을 확보함. |
| `21_순천고_1학기_중간_고2_수학I_유사-q10-solution` | `archive/tools/geometry-equation/production/plans/21_순천고_1학기_중간_고2_수학I_유사/q10-solution.plan.json` | cos t=2/5 기준선은 유지하고 중복·혼잡한 y=2/5 축 눈금 글자만 제거함. |
| `21_신흥중_2학기_기말_중3_기출-q19-problem` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중3_기출/q19-problem.plan.json` | 원본의 5 간격 산점도 눈금에서 숫자를 10 간격으로 번갈아 표시하도록 조정함. |
| `21_신흥중_2학기_기말_중3_기출-q20-problem` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중3_기출/q20-problem.plan.json` | 원본 산점도 간격을 보존하면서 x·y 눈금 숫자를 번갈아 표시함. |
| `21_신흥중_2학기_중간_중3_수학-q6-problem` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_중간_중3_수학/q06-problem.plan.json` | 길이 표식을 곡선 치수로 바꾸고 A를 북쪽 TEXT 라벨로 배치; 문제 그림 캡션에서 답 숫자를 제거함. |
| `21_신흥중_2학기_중간_중3_수학-q6-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_중간_중3_수학/q06-solution.plan.json` | A 라벨을 배치하고 다섯 삼각비 길이 표식을 곡선 치수로 옮김; 풀이의 값은 해설 그림에서 유지함. |
| `21_신흥중_2학기_중간_중3_수학-q9-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_중간_중3_수학/q09-solution.plan.json` | BC 전체 길이 300을 BC 전체 선분의 아래쪽 곡선 치수로 옮겨 BH의 h와 분리함. |
| `21_연향중_2학기_중간_중3_수학-q2-problem` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중3_수학/q02-problem.plan.json` | 주어진 A 좌표명을 배치하고 OD 길이를 곡선 치수로 옮김; 원본에 제시된 눈금 수치는 유지함. |
| `21_연향중_2학기_중간_중3_수학-q2-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중3_수학/q02-solution.plan.json` | A 이름 및 OD·AB·OB·OD 표식을 곡선 치수로 정돈하고 해설 값은 보존함. |
| `21_연향중_2학기_중간_중3_수학-q6-problem` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중3_수학/q06-problem.plan.json` | A 이름과 주어진 OD 길이를 각각 배치해 수선·접선 개형을 읽기 쉽게 함. |
| `21_연향중_2학기_중간_중3_수학-q6-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중3_수학/q06-solution.plan.json` | A 이름 및 삼각비 길이 표식을 곡선 치수로 배치해 서로 겹치지 않게 함. |
| `21_제일고_1학기_중간_고2_수학I_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/21_제일고_1학기_중간_고2_수학I_유사/q20-problem.plan.json` | 로그 경계와 겹치던 x=2 눈금 글자를 빼고 x=1, 3 및 세 곡선 정의역을 보존함. |
| `21_제일고_1학기_중간_고2_수학I_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_제일고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` | 문제 그림과 같은 경계 눈금을 정리하고 역함수 대칭선과 세 곡선을 유지함. |
| `21_팔마중_2학기_중간_중2_수학-q20-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q20-solution.plan.json` | 점 O의 자동 이름 배치를 보완하고 캡션을 풀이를 드러내지 않는 문장으로 정돈함. |
| `21_팔마중_2학기_중간_중2_수학-q22-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q22-solution.plan.json` | I 이름을 남기면서 북쪽 TEXT 라벨로 고정하고 각의 비 라벨을 지시선 배치로 이동함. |
| `21_팔마중_2학기_중간_중2_수학-q24-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q24-solution.plan.json` | BD=20 치수선을 교차하는 직선 치수에서 CURVE/LEFT 배치로 바꿈. |
| `21_팔마중_2학기_중간_중3_수학-q6-problem` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중3_수학/q06-problem.plan.json` | A 이름과 O–D, A–B, O–B, D–C 길이를 곡선 치수로 조정하고 주어진 삼각비 값을 보존함. |
| `21_팔마중_2학기_중간_중3_수학-q6-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중3_수학/q06-solution.plan.json` | A 이름과 다섯 삼각비 길이 표식을 곡선 치수로 옮겨 원본 값 및 풀이 관계를 보존함. |
| `21_풍덕중_2학기_중간_중2_수학-q15-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중2_수학/q15-solution.plan.json` | A를 숨긴 자동 배치에서 분리해 북서쪽 TEXT 라벨로 고정함. |
| `21_풍덕중_2학기_중간_중2_수학-q17-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중2_수학/q17-solution.plan.json` | BE 길이 라벨을 선분 겹침이 적은 CURVE/ABOVE 치수로 변경함. |
| `21_풍덕중_2학기_중간_중2_수학-q20-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중2_수학/q20-solution.plan.json` | G′ 점 이름은 TEXT 라벨로 유지하고 내부 별칭 Gp는 숨겨 자동 이름 충돌을 제거함. |
| `21_풍덕중_2학기_중간_중2_수학-q24-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중2_수학/q24-solution.plan.json` | A 이름을 북서쪽 TEXT 라벨로 고정하고 캡션의 접근성을 정돈함. |
| `21_풍덕중_2학기_중간_중3_수학-q11-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중3_수학/q11-solution.plan.json` | B 이름을 남서쪽 TEXT 라벨로 배치하고 세 삼각비 길이 표식을 CURVE/AUTO 치수로 변경함. |
| `21_향림중_2학기_중간_중2_수학-q18-solution` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중2_수학/q18-solution.plan.json` | B 이름을 남서쪽 TEXT 라벨로 배치해 자동 이름 겹침을 해소함. |
| `21_향림중_2학기_중간_중3_수학-q3-problem` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_수학/q03-problem.plan.json` | 긴 두 함수식을 그림 안에서 숨기고 발문에 주어진 곡선·수직 선분만 설명; 문제 캡션에서 답 길이 3을 제거함. |
| `21_향림중_2학기_중간_중3_수학-q3-solution` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_수학/q03-solution.plan.json` | 폭 초과하던 곡선 식 라벨을 숨겨 두 곡선 및 풀이 관계의 표시 공간을 확보함. |
| `21_향림중_2학기_중간_중3_수학-q14-problem` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_수학/q14-problem.plan.json` | A 이름을 북쪽 TEXT 라벨로 배치하고 OD·OB 길이 표식을 CURVE/AUTO 치수로 옮김. |
| `21_향림중_2학기_중간_중3_수학-q14-solution` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_수학/q14-solution.plan.json` | A 이름을 배치하고 혼잡한 OD·OB·OA 표식을 곡선 치수로 옮김; 캡션의 점 이름은 정돈함. |
| `21_효천고_1학기_중간_고2_수학I_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/21_효천고_1학기_중간_고2_수학I_유사/q18-problem.plan.json` | 구간의 닫힌 끝점과 축 눈금은 남기고 자동 생성되던 끝 라벨만 숨김. |
| `21_효천고_1학기_중간_고2_수학I_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/21_효천고_1학기_중간_고2_수학I_유사/q18-solution.plan.json` | 끝 라벨만 숨기고 길이 라벨이 놓일 공간을 위해 삼각함수 그림의 공식 `full` 표시 크기를 사용함. |
| `21_풍덕중_1학기_중간_중2_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_중간_중2_유사/q13-solution.plan.json` | 수선의 발 D 자동 이름 대신 동쪽 TEXT 라벨을 두고 캡션·조건 글은 점 이름 없이 정리함. |
| `21_풍덕중_1학기_중간_중2_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_중간_중2_유사/q20-solution.plan.json` | 접점 D·E와 밑변 접점 F를 각각 W·E·S 앵커 TEXT 라벨로 배치하고 숨긴 이름은 캡션에서 제거함. |
| `21_풍덕중_1학기_중간_중2_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_중간_중2_유사/q24-solution.plan.json` | 외심 O에 북쪽 이름 라벨을 두고 내접 반지름 치수를 CURVE/AUTO로 바꿈. |

## 남은 이유와 후속 담당

### 렌더 실패 기록 중 미수리 5건

| 문항 키 | plan 경로 | 남은 이유 |
| --- | --- | --- |
| `21_팔마중_2학기_중간_중2_수학-q23-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q23-solution.plan.json` | 캡처는 `TARGET_HORIZONTAL_OVERFLOW`지만 보고된 그림 상자 x=42.28, 폭=305.42(390px 뷰포트 안), `outsideScreenPx=0`이다. 현재 수치만으로 plan 형상을 더 줄일 근거가 없어 캡처/레이아웃 담당이 실제 화면과 오버플로 판정 원인을 확인해야 한다. plan은 미수정, lint `NOT_RUN`. |
| `21_금당고_1학기_중간_고1_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/21_금당고_1학기_중간_고1_유사/q17-solution.plan.json` | 이 배치의 canonical plan 파일이 main·handoff 양쪽에 없고 현재 JS에 해당 `solutionPlanRef`도 없다. 실제 해설 자산/참조를 렌더 담당이 확인해야 한다. lint `NOT_RUN`. |
| `21_강남여고_1학기_기말_고2_수학I_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/21_강남여고_1학기_기말_고2_수학I_유사/q16-solution.plan.json` | canonical plan 파일과 현재 JS의 해당 `solutionPlanRef`가 모두 없다. stale 렌더 실패 기록의 대상 자산을 렌더 담당이 확인해야 한다. lint `NOT_RUN`. |
| `21_강남여고_1학기_중간_고2_수학I_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/21_강남여고_1학기_중간_고2_수학I_유사/q21-solution.plan.json` | canonical plan 파일과 현재 JS의 해당 `solutionPlanRef`가 모두 없다. stale 렌더 실패 기록의 대상 자산을 렌더 담당이 확인해야 한다. lint `NOT_RUN`. |
| `21_순천여고_1학기_중간_고2_수학I_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/21_순천여고_1학기_중간_고2_수학I_유사/q23-solution.plan.json` | canonical plan 파일과 현재 JS의 해당 `solutionPlanRef`가 모두 없다. stale 렌더 실패 기록의 대상 자산을 렌더 담당이 확인해야 한다. lint `NOT_RUN`. |

### 게시 보류 10건 중 남은 7건

| 문항 키 | plan 경로 | 남은 이유 |
| --- | --- | --- |
| `21_매산고_1학기_중간_고1_유사-q19-problem` | `archive/tools/geometry-equation/production/plans/21_매산고_1학기_중간_고1_유사/q19-problem.plan.json` | 발문 원식 `y=−x²+10x`가 자동으로 꼭짓점형으로 보이면 구할 축·높이가 드러난다. 현재 다항식 capability에는 곡선 계산식과 표시식(원식 유지 또는 식 라벨 숨김)을 분리하는 plan 옵션이 없다. 엔진 담당 기능 요청: **표시식 독립 지정/자동 식 라벨 숨김**. 렌더 기준 오류: question figure answer leakage. |
| `21_동산중_2학기_기말_중3_수학-q24-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_수학/q24-problem.plan.json` | `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`; 현재 JS 이미지와 멀티 이미지 슬롯을 렌더 담당이 대조해야 한다. |
| `21_매산중_2학기_기말_중3_기출-q9-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_기말_중3_기출/q9-problem.plan.json` | `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`; 현재 JS 이미지와 멀티 이미지 슬롯을 렌더 담당이 대조해야 한다. |
| `21_연향중_2학기_기말_중3_수학-s01-problem` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_수학/s01-problem.plan.json` | `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`; 기존 자산과 슬롯 연결을 렌더 담당이 확인해야 한다. |
| `21_연향중_2학기_기말_중3_수학-s02-problem-visual-v2` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_수학/s02-problem-visual-v2.plan.json` | `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`; 기존 자산과 슬롯 연결을 렌더 담당이 확인해야 한다. |
| `21_연향중_2학기_기말_중3_수학-s03-problem-visual-v2` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_수학/s03-problem-visual-v2.plan.json` | `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`; 기존 자산과 슬롯 연결을 렌더 담당이 확인해야 한다. |
| `21_신흥중_2학기_중간_중3_수학-q9-problem` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_중간_중3_수학/q09-problem.plan.json` | `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`; 발문 쪽의 현행 SVG/원본 이미지 매핑을 렌더 담당이 확인해야 한다. |

### 렌더 담당 확인 메모

- `21_효천고_1학기_중간_고2_수학I_유사-q18-solution`은 닫힌 구간 끝 숫자를 숨기고 `displaySize:"full"`을 설정해 plan-level 배치는 수리했다. baseline에 남은 `overlay-segment-BC-length`의 화면 배치는 이번 범위에서 렌더하지 않았으므로 실제 표시 확인은 렌더 담당 몫이다. 삼각함수 그래프에서 축 단위 비를 바꾸지 않고 직각 표식을 확실히 표시하는 방법도 capability 계약에서 별도 확인이 필요하다.
- `21_신흥중_2학기_중간_중3_수학-q9-solution`의 보조 숫자 배치, `21_팔마고...q11`, `21_효천고...q14`의 답 노출은 plan 수리 후 lint를 통과했다. 이 세 게시 보류는 해제 후보이며, 렌더 화면 확정은 렌더 담당이 한다.

## Round2 추가 수리 1차 (2026-12-04)

현행 main `927d8b0f558bebac2319dc4e1f94c49fea8d56b6` 공식 shallow/full lint 각 5/5 PASS, font SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`. 실제 렌더·학생 화면 및 문제 답 누출 재검 대기.

- `21_신흥중_2학기_중간_중3_수학-q6-problem` plan SHA-256 `a71951033d964d475406b30d7b7db801009c81f81ffeced09ccfb541142c04c4`.
- `21_신흥중_2학기_중간_중3_수학-q6-solution` plan SHA-256 `5822a7644a1d581e678c7cb992e7451d729f696e517ae47eb44ac85d31ffb890`.
- `21_연향중_2학기_중간_중3_수학-q6-problem` plan SHA-256 `cc438a3c43132f6538b3eaf7099d4349e1fc0e4e678ba86a1eb1efb6a60731bb`.
- `21_연향중_2학기_중간_중3_수학-q6-solution` plan SHA-256 `fda5242810c057cf502991babcb056dd9a8362cef28c686f1208876f541d849a`.
- `21_매산여고_1학기_중간_고1_유사-q13-solution` plan SHA-256 `e0850b4778f0cde74287773b6169045b58d3aa5c99017dcbf02e40a7f3b74510`.

- 금당고 q20 solution: 숨겨진 B 점명과 별도 임의 텍스트를 공식 점명으로 복원, 720×600 적용. plan SHA-256 `d8afb5a8a02387fc9d799349a0c48522fc025352e5d6120e916788b8286ce7ed`; 927d shallow/full PASS, 재렌더 및 점·치수 소유 검수 대기.

## Round2 추가 수리 2차 (2026-12-04)

현행 main 927d8b0f55 공식 shallow/full 각 6/6 PASS. 실제 렌더·학생 화면 및 문제 답 누출 검수 대기.

- `21_풍덕중_2학기_중간_중2_수학-q15-solution` plan SHA-256 `ad3a5ff9c1af6d752be3f0030a24769ef1c606ee6e92ee0878843bc89a4e1009`.
- `21_풍덕중_2학기_중간_중2_수학-q20-solution` plan SHA-256 `e0a3ff4320ba94d1a9c0c88b76505451120ec4bc3d39259363a711bb399e07f8`.
- `21_풍덕중_2학기_중간_중2_수학-q24-solution` plan SHA-256 `a75362b933bb61f45039ca34dafbd07600ec4d8bfaca65d423d4805f340b4820`.
- `21_풍덕중_2학기_중간_중3_수학-q11-solution` plan SHA-256 `d865503b997b5aa0101b2249e2130189751ad0e4c8594aef2eac2a8c38f7071c`.
- `21_향림중_2학기_중간_중2_수학-q18-solution` plan SHA-256 `da01a31284c221d99c5557769879d4917391f3586b930e9d28a7a2875ea7a271`.
- `21_금당중_2학기_중간_중3_수학-q7-problem` plan SHA-256 `990b50961f09374500a52affa64bf716bdd0565adfb737ce4e064726abc83006`.

- 연향 q2 문제·해설: 원 그림의 0.82·0.57·0.70과 단위 눈금을 표시하고 A 정식 이름을 복구. 927d shallow/full 각 2/2 PASS; 해당 눈금 및 문제 화면 실제 가독성/답 노출 재검 대기.
  - q2 problem plan SHA-256 `c9f08d1b38eb0fcea3889dab0d4b3c16184e896a980393ca89238f63a0bb75c9`.
  - q2 solution plan SHA-256 `7a03a8efa9d7071fbeacd4e1b6aff1b60ea2ac75c077681a4374ca160c56ca2f`.

## Round2 추가 수리 3차 (2026-12-04)

현행 main 927d8b0f55 공식 shallow/full 각 6/6 PASS. 팔마 원본 q20/q22 답·해설 공란, 새 그림 수학·가독성은 독립 확인 필요. 전체 실제 렌더 및 학생 화면 대기.

- `21_팔마중_2학기_중간_중2_수학-q20-solution` plan SHA-256 `89a46664616006ecc3a5da20aa689bbfa2e90d7dc1d4a57eceabc8002cf7d1b2`.
- `21_팔마중_2학기_중간_중2_수학-q22-solution` plan SHA-256 `51d285bf1a48710c8fbba5727218fa3c4d6f36534b72bb0174c36f1600e373df`.
- `21_풍덕중_1학기_중간_중2_유사-q13-solution` plan SHA-256 `95b11fbd21964f27e03746f589ad4c8bce19dc1771add617fda9ce518c3567d9`.
- `21_풍덕중_1학기_중간_중2_유사-q20-solution` plan SHA-256 `02e7577d2b382733bce6d1560744ab044505def7883ccee243ee6a2767609a07`.
- `21_풍덕중_1학기_중간_중2_유사-q24-solution` plan SHA-256 `37b283619156c6212660a4e48b311ccd4daff3bc59dbcb829c0a82a237681fa3`.
- `21_향림중_2학기_중간_중3_수학-q14-solution` plan SHA-256 `e5bccb6824d1181644eac9ac099d1408280da9d317780bc433d5802f24263824`.

## Round2 추가 수리 4차 (2026-12-04)

현행 main 927d8b0f55 공식 shallow/full 각 3/3 PASS. 팔마 문제 답 노출 및 세 그림 실제 화면 검수 대기.

- `21_팔마중_2학기_중간_중3_수학-q6-problem` plan SHA-256 `d0970a5a35210b1650f68f8cfc8f34f70ece6242b37b83d8d4651a10ef93db3d`.
- `21_팔마중_2학기_중간_중3_수학-q6-solution` plan SHA-256 `04b01408c74f090cf3fd806ccf70b0ce69d66c8655cdbb40b02858e78fce7555`.
- `21_향림중_2학기_중간_중3_수학-q3-solution` plan SHA-256 `1f5cbfffb9d4b5683f530cfec1e8c27f2c7bbfa4a67a9a90d8cee5da13a1158f`.

- 순천고 q4 solution 기존 plan SHA-256 `7bccf4839caa75b8062844c2f4e6edb5b4161ebc8fc6f40dca9c69d5058e2ab8`는 현 927d shallow/full PASS. 이전 엔진의 x=±1 눈금 레이아웃 실패가 현재 tick leader에서 해소되는지 기존 plan 그대로 재렌더 대기. 눈금 삭제 안 함.

## 39행 범위 및 판정 정산 (2026-12-04)

최신 원 보고 `peer-e-b025-rerender-final-20261203.md`: source pin `f9eea9817291d94ca1b94c0b359cea820380e0ad`, repair pin `d02f250777994b0264984ee398032ad914662de1`, 4건 운영 merge `e6b0b87eba888e7e764561e261f9a67afe4761e6`. 현 문항·엔진 기준 `927d8b0f558bebac2319dc4e1f94c49fea8d56b6`. sourcePath·문항 ordinal·problem/solution 역할로 39행 모두 고유하며, 아래 범주는 서로 겹치지 않는다.

- 최신 렌더 실패 25 중 24: 새 plan 수리 23, 기존 plan 유지·927d 재렌더 대기 1(순천고 q4). 24건 모두 927d shallow/full lint PASS이며 실제 compose·학생 화면·운영 병합은 아직 확인 전이다.
- 현재 HOLD 6: 실패 중 팔마중 중2 q24 solution phone `TARGET_HORIZONTAL_OVERFLOW` 1건(영상 상자 outsideScreenPx=0과 판정 불일치 확인 필요); 별도 기존 그림/근거 HOLD 5건은 신흥중 q9 solution 문제 이미지 확인, 제일고 q20 problem·solution 초월 교점 소유, 향림중 q3·q14 problem 기존 이미지/슬롯 확인이다. 제일고 2건은 엔진 지원 인계.
- 기존 그림 유지 3: 매산고 q20 solution-k11 및 신흥중 기출 q19·q20 problem. 원 보고에서 기존 그림 교체 필요성이 확인되지 않은 상태다.
- 이전 main 반영 4, EXEMPT 2. 위 24+6+3+4+2=39이며 보류 6에는 overflow가 이미 포함되어 있다. CI/학생 배포는 별도 확인.

이 정산은 pinned 원 보고의 상태와 현재까지의 plan/lint를 기록한다. 이후 실제 재렌더 또는 이미지/엔진 증거가 나오면 해당 행만 다시 판정한다.

- 별도 261 후보 목록과 B25 신규 24를 `(sourcePath, ordinal, role)`로 비교: 중복 0, 합집합 285 고유 후보. 실제 렌더·게시 통과 개수가 아니다.

## 기존 이미지 실물 재확인 (2026-12-04)

현 main `927d8b0f558bebac2319dc4e1f94c49fea8d56b6`의 원 문제 JS와 연결된 Git blob을 확인하고, 일치하는 로컬 원본 파일을 직접 열었다. 브라우저 학생 캡처는 `NOT_RUN`.

- 향림중 중3 q3 문제의 기존 `q03.png` blob `fc9f930a93c0c442492ea5427b9db46f1b1c4769`: 두 이차함수와 y축에 평행한 AB가 발문과 맞는다. 미확인 이미지 HOLD에서 기존 자산 유지로 갱신한다.
- 같은 시험 q14 문제의 기존 `q14.png` blob `80cbe439e60965c7eae57a00a4f0104ff116c603`: 사분원, 48°, 1.11·0.75·0.67이 발문·해설과 연결된다. 미확인 이미지 HOLD에서 기존 자산 유지로 갱신한다.
- 신흥중 중3 q9 문제의 기존 `q09.png` blob `4fccb20720863176534284bf23356c0b6766c7ac`: 45°·60°·BC=300m가 현 JS와 맞고 main에 존재함을 확인했다. 다만 기존 학생 캡처의 로드 실패가 해결됐다는 증거는 아니므로 해당 해설 화면 HOLD는 유지하고 추후 올바른 자산 경로로 캡처한다.
- 팔마중 중2 q24 solution의 `TARGET_HORIZONTAL_OVERFLOW`는 imageRect가 390px 내부이고 outsideScreenPx=0인 기존 영수증 외 해소 증거가 없어 HOLD를 유지한다.

이에 따라 위 39행의 최신 분류는 **후보 24 + HOLD 4 + 기존 자산 유지 5 + 이전 main 반영 4 + EXEMPT 2 = 39**이다. 상태 갱신된 두 행은 모두 문제 역할이며 별도 해설 역할 수리 후보의 검수는 그대로 진행한다.

## 정식 300bc 재수리 (2026-12-04)

공식 300bc shallow/full 각 PASS. 실제 compose·독립 화면·문제 역할 누출 검수 전이며 이전 HOLD는 그때까지 유지한다.

- `21_신흥중_2학기_중간_중3_수학-q6-problem` plan SHA-256 `4819f18b560205edf0ce0b51587ec04a35d701a5da3f58f51de7d9b292687d29`.
- `21_신흥중_2학기_중간_중3_수학-q6-solution` plan SHA-256 `0bfa1b8032935099729921be50b44cedebf089e62ff64a20295a3b529a217f4b`.
- `21_연향중_2학기_중간_중3_수학-q6-problem` plan SHA-256 `d997be5b9a42eb6fb0b7b9c28fa1cdf1cb554b71ec10335a7abe92790441aac1`.
- `21_연향중_2학기_중간_중3_수학-q6-solution` plan SHA-256 `6c40fff77e834d58a5e1fa15699729dbb591f84cf7c02658fe69239a6db14029`.
- `21_연향중_2학기_중간_중3_수학-q2-problem` plan SHA-256 `17cd2e3d25a8b764feb5ae5757b07ebd50fb6c34f272770e2997c61b85f35b42`.
- `21_연향중_2학기_중간_중3_수학-q2-solution` plan SHA-256 `d18e128896d5999e7f12cf374346c413fc578fcd0134958d98f19a9554c545e4`.
- `21_매산여고_1학기_중간_고1_유사-q13-solution` plan SHA-256 `dfd7f083fcd0962a5f54fa6429fb026d22ef11b72093a75f1948a2e5bebf8e29`.
- `21_제일고_1학기_중간_고2_수학I_유사-q20-problem` plan SHA-256 `f6e514520bf5298d95faecdc7a965ac4f1acbca0a910e319b82254e4bef08aea`.
- `21_제일고_1학기_중간_고2_수학I_유사-q20-solution` plan SHA-256 `fa4a578d5d42a486a8d1b8ab2b5b6b1dff1a5fe8fc6b47463d39ef92f5136e00`.

- 제일고 q20 두 역할은 새 namedIntersections 계약으로 각 곡선쌍 A/B/C의 이름만 표시한다. 좌표·답은 문제 그림에 쓰지 않으며 실제 검수로 확인해야 한다.

## 운영 병합 #4312

독립 화면 검수 APPROVE, merge `41cb284ca7edce4c23d3c66f907cceed4429bb18`. 배포 결과 별도 확인.

- `21_풍덕중_2학기_중간_중2_수학-q15-solution`: plan SHA-256 `ad3a5ff9c1af6d752be3f0030a24769ef1c606ee6e92ee0878843bc89a4e1009`; SVG SHA-256 `5fda45c102bbf60db280cd985cff77e17ff8bad885f803685fac4e2e4705f432`.

- #4312 이후 B25 최신 39행: 재렌더 후보 23, HOLD 4, 기존 자산 유지 5, 운영 병합 5(이전 4+이번 1), EXEMPT 2. 총 39이며 후보에서 q15 승인 1건을 이동했다.

## 정식 300bc 추가 재수리 (2026-12-04)

300bc 공식 shallow/full 각 PASS, 렌더·독립 학생 화면 미확인.

- `21_팔마중_2학기_중간_중2_수학-q20-solution`: plan SHA-256 `9b693fafef0f063ead761017cc6d53229e441d8b6d4bfeb381543c1555d8996c`.
- `21_팔마중_2학기_중간_중2_수학-q22-solution`: plan SHA-256 `2c4f26293e60e507a3077459109026e4792e8360474554611626df3208763215`.
- `21_풍덕중_1학기_중간_중2_유사-q13-solution`: plan SHA-256 `50e521219b21e48162f92bf4c3254a210b2e36e59f655562233e03729fbfa567`.
- `21_풍덕중_1학기_중간_중2_유사-q20-solution`: plan SHA-256 `abd50570c833e3239a9870d3d46a3eee0c7316bf7a37df69ca3105ebe99c8719`.
- `21_풍덕중_1학기_중간_중2_유사-q24-solution`: plan SHA-256 `cd7b207d3212ac243ecc0cb0fddd184e397c33253ab29bd08c6d6a3584effcf5`.
- `21_팔마중_2학기_중간_중3_수학-q6-problem`: plan SHA-256 `6227d92bad641d8b84b36f74737ce6d936bd05270afddc4c215d1abe2b0ca106`.
- `21_팔마중_2학기_중간_중3_수학-q6-solution`: plan SHA-256 `b774ed08e5d01d43ac5f0bb08d253440e47fe1448eb685b5edb492b3e4654ce0`.
- `21_향림중_2학기_중간_중3_수학-q14-solution`: plan SHA-256 `0988a25cd35fe0c503112711b137a1f7d45621d282bc995431ecaf5438a64976`.
- `21_향림중_2학기_중간_중3_수학-q3-solution`: plan SHA-256 `968cf279dfecb76e8f5378ccd363dcc91bfa91116a484023f2bdc1f22ff51817`.
- `21_풍덕중_2학기_중간_중3_수학-q11-solution`: plan SHA-256 `c772a6943e1db2e952f101b2d0ed518e6b493148a0a8c939b222621559dd1ca2`.

- 향림 q14의 원 PNG가 주는 y축 0.75, 1, 1.11과 x축 0.67, 1을 복원했다. 실제 축·점선·각 표식 검수가 필요하다.

## 300bc 검증된 점 이름·눈금 배치 엔진 후보 (2026-12-04)

아래는 300bc 정식 sixth compose에서 이전과 같은 범주의 배치 오류가 반복된 6행이다. 사용자에게 필요한 점명·눈금·표식은 삭제하지 않았다. 엔진의 점 이름 소유 지시선 또는 곡선과 만나는 축 눈금 지시선의 합법적 배치를 평가하며, 가능한 plan-only 대안도 계속 검토한다.

- `21_금당고_1학기_기말_고2_수학I_유사-q20-solution` source SHA `62276ea36194957811ee94d8e18e265c349c9a9116cacfd326b92303a3075d86`, plan SHA `d8afb5a8a02387fc9d799349a0c48522fc025352e5d6120e916788b8286ce7ed`: `LAYOUT_INVENTORY_INCOMPLETE` `B-name`. 이전 오류: compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairBName"],"suppressed":[]}}. 현 정식 결과 SHA `b959b930144e856e17609d31fa562c46ea560ccf29232a41bed615c435f36dd1`.
- `21_금당중_2학기_중간_중3_수학-q7-problem` source SHA `0eba1e84b7817a56cff83c7697670029c1745a345da74a57c46bcc60d0bd19b3`, plan SHA `990b50961f09374500a52affa64bf716bdd0565adfb737ce4e064726abc83006`: `LAYOUT_INVENTORY_INCOMPLETE` `C-name`. 이전 오류: compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairCName"],"suppressed":[]}}. 현 정식 결과 SHA `0bc538c4175ec456428370113d14629b39200d1e176d02f615dad1169b28ecd2`.
- `21_순천고_1학기_중간_고2_수학I_유사-q4-solution` source SHA `cce0482fd83da144dd11c7a213652314d5fc5dd4a907e0edb6943c6e8b9df4ee`, plan SHA `7bccf4839caa75b8062844c2f4e6edb5b4161ebc8fc6f40dca9c69d5058e2ab8`: `LAYOUT_INVENTORY_INCOMPLETE` `tick-x--1-label,tick-x-1-label`. 이전 오류: compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x--1-label","tick-x-1-label"],"suppressed":[]}}. 현 정식 결과 SHA `36a1d405fa84ecfeb570aa6870f52c1f023cb683ab84878b2c2fde630e32440e`.
- `21_풍덕중_2학기_중간_중2_수학-q20-solution` source SHA `8547affe51e6685f5bab56d596d322d78cab1b0abfda41d599f0f395f312f883`, plan SHA `e0a3ff4320ba94d1a9c0c88b76505451120ec4bc3d39259363a711bb399e07f8`: `LAYOUT_INVENTORY_INCOMPLETE` `Gp-name`. 이전 오류: compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairGpName"],"suppressed":[]}}. 현 정식 결과 SHA `ab035ec8bc65cd5d476bc2f658db0979484018bd6b1ad3e479d6c6adf45588e1`.
- `21_풍덕중_2학기_중간_중2_수학-q24-solution` source SHA `8547affe51e6685f5bab56d596d322d78cab1b0abfda41d599f0f395f312f883`, plan SHA `a75362b933bb61f45039ca34dafbd07600ec4d8bfaca65d423d4805f340b4820`: `LAYOUT_INVENTORY_INCOMPLETE` `A-name`. 이전 오류: compose / TEXT_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["TEXT_LABEL_TOO_FAR:repairAName"]}}. 현 정식 결과 SHA `2e84625cd9e0d5dda327a482bdbdd61829180868f0d2a5ce6aa93154705ffa75`.
- `21_향림중_2학기_중간_중2_수학-q18-solution` source SHA `8903073ac09f001ec132473dd608dc92ef5d1b0750bd7e7d540e7f6a8ca8e7ac`, plan SHA `da01a31284c221d99c5557769879d4917391f3586b930e9d28a7a2875ea7a271`: `LAYOUT_INVENTORY_INCOMPLETE` `B-name`. 이전 오류: compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairBName"],"suppressed":[]}}. 현 정식 결과 SHA `cd166e10b7c8853903f4912a3e9af59a0c79fe056707b45b0ecaa78316077f0f`.

## 2026-12-04 운영 반영 #4317

- `archive/exams/original/middle/m3/2mid/21_팔마중_2학기_중간_중3_수학.js`, q6 `solution`: plan SHA-256 `b774ed08e5d01d43ac5f0bb08d253440e47fe1448eb685b5edb492b3e4654ce0`; SVG SHA-256 `5adf337b5045b3eb848340809e974e194330d338e12e2bedb74a10c131557baa`.
- `archive/exams/original/middle/m3/2mid/21_향림중_2학기_중간_중3_수학.js`, q3 `solution`: plan SHA-256 `968cf279dfecb76e8f5378ccd363dcc91bfa91116a484023f2bdc1f22ff51817`; SVG SHA-256 `a1946f93dcd4c20990c9ecf0058d4d104964ceb771757fa4882d91502807d6d0`.
- `archive/exams/similar/high/h2/1mid/21_제일고_1학기_중간_고2_수학I_유사.js`, q20 `solution`: plan SHA-256 `fa4a578d5d42a486a8d1b8ab2b5b6b1dff1a5fe8fc6b47463d39ef92f5136e00`; SVG SHA-256 `90eef6a758a89df9b260865fb6c1eb87e23863ffffd16fe4c10d204c745e998b`.
- PR #4317 merge `6890878426b37a3e35dc03c7c59fbb62637583f0`. CI·학생 배포 결과는 별도 확인 대상.
