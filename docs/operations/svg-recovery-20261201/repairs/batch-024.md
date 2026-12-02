# SVG batch 24 plan repairs

## 기준·범위

- 배치 원문 `docs/operations/svg-recovery-20261201/batch-024.md`: 렌더 실패 22건, 게시 보류 9건, main 확인 29건. 렌더 기준 SHA `652a0279256cff2a2283e2f76a7a12413f704e06`.
- 수리 기준 main SHA `d34616573a0cedf6b14de6f0ed71db9d65c333b2`. 이 main의 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`와 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 사용했다. main이 작업 중 `49e92e8`에서 `d346165`로 전진했으며, 그 사이 AUTHOR_GUIDE·lint·배치 대상 plan 경로의 변경을 확인한 뒤 최종 shallow/full을 `d346165`에서 다시 실행했다.
- 시작 handoff head `784303f5ed7ee44f5e742473a9b6173eb021417b`. 대상 31건 중 main에 이미 해결된 항목이나 handoff의 다른 수리본은 확인되지 않았다. 원래 batch-024 문서는 수정하지 않았다.
- AUTHOR_GUIDE에서 수직선 POINTS 행 분리와 `within` 기준, 좌표도형 `dimensions[].style:"CURVE"`·`side:"AUTO"`, `planeMarks.textLabels`의 점 기준 배치, 각 라벨의 `labelPlacement:"LEADER"` 계약을 확인했다. 숨긴 SOURCE_POINT 이름을 캡션에 다시 쓰지 않도록 설명문을 조정했다. 문제 캡션·대체 설명에는 구하는 값과 풀이로 얻는 값을 넣지 않았다.
- handoff에 없던 plan 3개(`21_강남여고` q06·q16, `21_매산고` 2학기 q11)는 기준 main에서 가져와 수정했다. 수정 plan 커밋 `33eb3d06ad4d53f71e49bbc9ecd653ef1b05cc8d`.
- 공식 plan-lint로 수정 plan 26개와 남은 항목 확인용 기존 plan 5개를 검사했다. shallow `OK 31/31`, `FAIL 0`, `SKIP 0`, exit 0; full `OK 31/31`, `FAIL 0`, `SKIP 0`, exit 0. 최종 실행은 모두 기준 main SHA `d34616573a0cedf6b14de6f0ed71db9d65c333b2`의 스크립트와 엔진으로 했다. `git diff --check`도 통과했다.
- 초기 탐색 lint에서 숨긴 SOURCE_POINT의 이름을 캡션에 반복한 3건이 실패했으나, 캡션을 이름 없는 설명으로 바꾼 뒤 최종 검사는 통과했다. 해당 탐색 결과를 최종 PASS로 기록하지 않는다.

## 수정 plan

아래 26개 수정본은 모두 shallow/full `OK`다. 기준 SHA는 표의 모든 행에서 `d34616573a0cedf6b14de6f0ed71db9d65c333b2`다. JS 연결·실제 SVG/Chromium 렌더·390/1440 화면 확인은 렌더 담당 범위라 `NOT_RUN`이며, 표의 기존 hold는 이 기록만으로 해제하지 않는다.

| 문항 키 | plan 경로 | 수정 요약 | 기준 main SHA | shallow/full | 남은 사유 |
| --- | --- | --- | --- | --- | --- |
| `21_강남여고_1학기_기말_고1_기출-q6-solution` | `archive/tools/geometry-equation/production/plans/21_강남여고_1학기_기말_고1_기출/q06-solution.plan.json` | 붙어 읽히던 정수 6점을 3점씩 두 POINTS 행으로 나눴다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 수직선 렌더 `NOT_RUN` |
| `21_강남여고_1학기_중간_고1_기출-q16-solution` | `archive/tools/geometry-equation/production/plans/21_강남여고_1학기_중간_고1_기출/q16-solution.plan.json` | 정의역 0~40은 유지하고 x축 프레임을 42까지 늘려 `a(m)` 제목 여백을 뒀다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 그래프 렌더 `NOT_RUN` |
| `21_연향중_2학기_중간_중2_수학-q8-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중2_수학/q08-solution.plan.json` | DF=3 길이 표기를 곡선 치수 `CURVE/AUTO`로 바꿨다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 라벨 귀속 확인 `NOT_RUN` |
| `21_연향중_2학기_중간_중2_수학-q9-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중2_수학/q09-solution.plan.json` | 수선의 발 H 이름을 H 점의 북서쪽 텍스트 라벨로 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_연향중_2학기_중간_중2_수학-q10-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중2_수학/q10-solution.plan.json` | 반지름 2를 곡선 치수로 바꾸고 A·B·E 이름 라벨 방향을 지정했다. 캡션·대체 설명은 숨긴 원문 점 이름을 다시 쓰지 않게 정리했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름·치수 렌더 `NOT_RUN` |
| `21_왕운중_2학기_중간_중2_수학-q15-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_중간_중2_수학/q15-solution.plan.json` | B·C·F 이름 라벨을 각 점 주변의 빈 방향으로 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_왕운중_2학기_중간_중2_수학-q20-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_중간_중2_수학/q20-solution.plan.json` | CE 길이를 곡선 치수로 바꾸고 DF:FC 비 라벨을 F의 동쪽으로 옮겼다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결 및 라벨·삼각형 관계 렌더 `NOT_RUN` |
| `21_왕운중_2학기_중간_중2_수학-q21-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_중간_중2_수학/q21-solution.plan.json` | 대각선 교점 O 이름을 교점의 북동쪽에 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_왕운중_2학기_중간_중2_수학-q22-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_중간_중2_수학/q22-solution.plan.json` | B 이름을 서쪽에 배치하고 AB·BC 길이를 곡선 치수 `AUTO`로 바꿨다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름·치수 렌더 `NOT_RUN` |
| `21_왕운중_2학기_중간_중2_수학-q24-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_중간_중2_수학/q24-solution.plan.json` | 이미 모든 변이 치수로 표시돼 겹치던 둘레 경로 라벨을 제거하고 해설 결론 30을 캡션에 표시했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 해설 그림 확인 `NOT_RUN` |
| `21_이수중_2학기_중간_중2_수학-q16-solution` | `archive/tools/geometry-equation/production/plans/21_이수중_2학기_중간_중2_수학/q16-solution.plan.json` | A 이름을 점의 북서쪽에 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_이수중_2학기_중간_중2_수학-q19-solution` | `archive/tools/geometry-equation/production/plans/21_이수중_2학기_중간_중2_수학/q19-solution.plan.json` | 대각선 교점 O 이름을 교점의 북서쪽에 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_팔마중_2학기_중간_중2_수학-q1-problem` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q01-problem.plan.json` | A 이름을 점의 서쪽에 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_팔마중_2학기_중간_중2_수학-q1-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q01-solution.plan.json` | A 이름을 점의 서쪽에 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_팔마중_2학기_중간_중2_수학-q18-problem` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q18-problem.plan.json` | A·D 이름을 각 점 주변에 배치하고 캡션·대체 설명을 점 이름 없이 기술했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_팔마중_2학기_중간_중2_수학-q18-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q18-solution.plan.json` | A·D 이름을 각 점 주변에 배치하고 캡션·대체 설명을 점 이름 없이 기술했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_팔마중_2학기_중간_중2_수학-q20-problem` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q20-problem.plan.json` | O 이름을 점의 남서쪽에 배치했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 이름 배치 확인 `NOT_RUN` |
| `21_팔마중_2학기_중간_중2_수학-q22-problem` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q22-problem.plan.json` | I 이름을 점 라벨로 배치하고 5k 각 라벨은 각 바깥 지시선 방식으로 옮겼다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 각 라벨 위치 확인 `NOT_RUN` |
| `21_팔마중_2학기_중간_중2_수학-q24-problem` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q24-problem.plan.json` | 여러 선을 가로지르던 BD=20을 왼쪽 곡선 치수로 바꿨다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 치수 렌더 `NOT_RUN` |
| `22_팔마중_2학기_중간_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/22_팔마중_2학기_중간_중3_유사/q10-problem.plan.json` | 대체 설명에 A·B·C가 지면 위 일직선이고 CD가 C에서 지면에 수직임을 명시했다. 높이 값이나 풀이값은 넣지 않았다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | 현재 JS `problemPlanRef`는 시험지 `_plans` 사본을 가리킨다. 참조 정리·실제 대체 설명 확인은 렌더 담당 후속 `NOT_RUN` |
| `22_풍덕중_2학기_중간_중3_유사-q4-problem` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_중간_중3_유사/q04-problem.plan.json` | 대체 설명에 B=90°, A=45°, AB=x, AC=y, BC=7의 귀속을 적었다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 대체 설명 확인 `NOT_RUN` |
| `22_풍덕중_2학기_중간_중3_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_중간_중3_유사/q11-problem.plan.json` | 부분선분 AD 위에 있던 6√3 cm를 전체 AB 치수로 바꾸고 곡선 호를 썼다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 선분 귀속 확인 `NOT_RUN` |
| `22_풍덕중_2학기_중간_중3_유사-q14-problem` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_중간_중3_유사/q14-problem.plan.json` | R 위 부분선분에 붙던 12 cm를 전체 BC 치수로 바꾸고 곡선 호를 썼다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 선분 귀속 확인 `NOT_RUN` |
| `22_풍덕중_2학기_중간_중3_유사-q17-problem` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_중간_중3_유사/q17-problem.plan.json` | D가 있는 부분선분에 붙던 12를 전체 AC 치수로 바꾸고 곡선 호를 썼다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 선분 귀속 확인 `NOT_RUN` |
| `22_풍덕중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_중간_중3_유사/q23-problem.plan.json` | alt·caption·newVisual에서 cos/sin/tan 대응과 0.7660 단서를 제거하고 주어진 OB=0.77 및 미지각 x만 기술했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | JS 연결과 실제 문제 대체 설명 검사 `NOT_RUN` |
| `21_매산고_2학기_중간_고1_기출-q11-solution` | `archive/tools/geometry-equation/production/plans/21_매산고_2학기_중간_고1_기출/q11-solution.plan.json` | 두 패널 제목·캡션·대체 설명을 짧은 학생용 문장으로 바꿔 순열·역상 기호를 반복하지 않고 대응 화살표를 설명했다. | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | STUDENT_LANGUAGE 재검과 SVG 렌더 `NOT_RUN`; 현재 JS 연결도 렌더 담당 후속 |

## 이유 있는 보류

아래 5개는 최신 main의 현재 plan도 shallow/full 모두 `OK`였다. 오류가 학생 화면 캡처, 활성 자산, 또는 공식 plan 계약에 없는 조정에 있어 plan을 추정 변경하지 않았다.

| 문항 키 | plan 경로 | 현재 plan 수정 | 기준 main SHA | shallow/full | 남은 사유·인계 |
| --- | --- | --- | --- | --- | --- |
| `21_연향중_2학기_중간_중2_수학-q10-problem` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_중간_중2_수학/q10-problem.plan.json` | 없음 | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | `TEXT_CLIPPED` 세부 행이 배치 원문에서 잘려 잘린 텍스트의 ID·위치를 알 수 없다(`EVIDENCE_DEBT`). 캔버스·라벨을 추정 변경하지 않았고, 렌더 담당이 캡처 오류 상세를 확인해야 한다. |
| `21_이수중_2학기_중간_중2_수학-q26-solution` | `archive/tools/geometry-equation/production/plans/21_이수중_2학기_중간_중2_수학/q26-solution.plan.json` | 없음 | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | `TEXT_CLIPPED` 세부 행이 원문에서 잘려 잘린 텍스트의 ID·위치를 알 수 없다(`EVIDENCE_DEBT`). 실제 캡처의 잘린 항목을 확인한 뒤 plan을 조정할지 판단한다. |
| `21_팔마중_2학기_중간_중2_수학-q23-problem` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중2_수학/q23-problem.plan.json` | 없음 | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | 휴대폰 검사에서 `TARGET_HORIZONTAL_OVERFLOW`, 기록된 imageRect는 x=42.28, 너비 305.42px, 화면 밖 0px다. 이 증거만으로 plan 기하를 바꿀 근거는 부족하다. 렌더 담당이 실제 캡처와 페이지 overflow 기준을 확인해야 한다. |
| `21_제일고_1학기_중간_고1_기출-q19-problem` | `archive/tools/geometry-equation/production/plans/21_제일고_1학기_중간_고1_기출/q19-problem.plan.json` | 없음 | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | hold는 SVG desc와 최종 imageAlt의 정답 단서다. 현재 문항 JS는 이 문제의 `problemPlanRef`를 두지 않고, production plan 설명에는 구하는 대각선 길이·정답이 없다. 활성 자산/대체 설명을 렌더 담당이 확인해야 한다. |
| `21_매산고_1학기_중간_고1_기출-q19-problem` | `archive/tools/geometry-equation/production/plans/21_매산고_1학기_중간_고1_기출/q19-problem.plan.json` | 없음 | `d34616573a0cedf6b14de6f0ed71db9d65c333b2` | OK / OK | 발문은 y=−x²+12x인데 그림 식은 완전제곱형으로 꼭짓점·축을 드러낸다. AUTHOR_GUIDE의 polynomial capability에는 식 표기를 바꾸거나 공식 라벨을 숨기는 plan 옵션이 없다. 엔진 담당에게 polynomial 식 라벨의 원문형 보존 또는 숨김 옵션을 인계하고, 현재 JS에는 `problemPlanRef`가 없어 활성 자산 경로도 렌더 담당이 확인해야 한다. |

## 렌더·게시 미실행

- 사용자 지시에 따라 Chromium/화면 캡처, JS 연결, 엔진 변경, main 병합은 하지 않았다. 모두 `NOT_RUN`이다.
- 26 plan 수정은 공식 lint 통과 상태이며 학생 화면의 최종 수정/hold 해제는 렌더 담당이 실제 엔진 산출물과 자산으로 확인해야 한다.