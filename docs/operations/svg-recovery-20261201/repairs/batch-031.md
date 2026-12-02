# SVG 31배치 플랜 수리 기록

## 기준 및 검사

- 기준 main: 59d0f51099ad53ce749cae4ef905ecd7003c5884 (배치 시작과 기록 전 origin/main fetch에서 동일 확인)
- 수리 브랜치 시작점: 78e35f7209ac8f3f2e26ad92ecd9146aaddc5c1a (수리 브랜치 시작점)
- 근거: batch-031.md, 각 현행 시험지 JS와 plan, 현 main의 archive/tools/geometry-equation/production/AUTHOR_GUIDE.md, docs/agents/visual-svg.md.
- 수정: 렌더 실패 21건과 게시 보류 5건의 plan 26개.
- 최신 main에서 이미 해결된 25건은 건너뛰었다. 기존 batch-031.md는 수정하지 않았다.
- 공식 검사: main 59d0f51099ad53ce749cae4ef905ecd7003c5884의 archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs.
  - 최종 shallow: 26개 중 OK 26, FAIL 0, SKIP 0.
  - 최종 full(기본 실행): 26개 중 OK 26, FAIL 0, SKIP 0.
  - 첫 shallow 시도에서 INLINE 치수의 필수 side 필드가 빠진 1건을 발견해 원래 screen-side 값을 복구한 뒤, 변경 대상 26개만 다시 검사했다.
- Chromium 렌더, PNG 확인, 시험지 JS 연결 및 main 병합: NOT_RUN (렌더 담당 범위).

## 수정한 plan

| 문항 키 | plan 경로 | 수정 요약 |
|---|---|---|
| 19_동산중_2학기_중간_중2_수학-q15-problem | archive/tools/geometry-equation/production/plans/19_동산중_2학기_중간_중2_수학/q15-problem.plan.json | 내부 대각선 AC·BD 치수를 INLINE으로 바꾸고 유효한 screen-side를 유지해 선 교차를 줄였다. |
| 19_동산중_2학기_중간_중2_수학-q25-problem | archive/tools/geometry-equation/production/plans/19_동산중_2학기_중간_중2_수학/q25-problem.plan.json | BD=6 치수를 도형 아래쪽으로 이동했다. |
| 19_동산중_2학기_중간_중2_수학-q23-solution | archive/tools/geometry-equation/production/plans/19_동산중_2학기_중간_중2_수학/q23-solution.plan.json | 17.5° 각 라벨에 LEADER 배치를 지정하고 캔버스를 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q5-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q05-problem.plan.json | 외심 O와 변의 중점 N이 겹쳐 보이지 않도록, 길이 조건이 없는 삼각형의 대표 좌표를 외심·중점·수선 관계를 유지하며 조정하고 캔버스를 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q10-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q10-problem.plan.json | D/F 접점 이름을 위한 캔버스 여백을 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q10-solution | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q10-solution.plan.json | D/F 접점 이름을 위한 캔버스 여백을 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q20-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q20-problem.plan.json | 교점 E와 선분 라벨의 가독성을 위해 캔버스를 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q23-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q23-problem.plan.json | 캔버스를 넓히고 DC 위의 길이 6 라벨을 D에서 떨어진 위치로 옮겼다. |
| 19_연향중_2학기_중간_중2_수학-q19-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q19-problem.plan.json | 네 평행선 이름 n을 선분에서 벗어난 위치로 옮기고 캔버스를 넓혔다. |
| 19_연향중_2학기_중간_중2_수학-q19-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q19-solution.plan.json | 네 평행선 이름 n을 선분에서 벗어난 위치로 옮기고 캔버스를 넓혔다. |
| 19_연향중_2학기_중간_중2_수학-q6-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q06-solution.plan.json | 내심 I의 이름과 중심각 라벨을 위한 캔버스 여백을 넓혔다. |
| 19_연향중_2학기_중간_중2_수학-q7-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q07-solution.plan.json | 15° 각 라벨에 LEADER 배치를 지정하고 캔버스를 넓혔다. |
| 19_강남여고_1학기_중간_고2_수학I_유사-q7-solution | archive/tools/geometry-equation/production/plans/19_강남여고_1학기_중간_고2_수학I_유사/q07-solution.plan.json | 그래프와 겹치는 y=4 눈금만 제거하고 y=-3은 유지했다. |
| 19_금당고_1학기_중간_고2_수학I_유사-q11-solution | archive/tools/geometry-equation/production/plans/19_금당고_1학기_중간_고2_수학I_유사/q11-solution.plan.json | 점 P/Q 및 수평선과 겹치는 y=4 눈금만 제거하고 x=-2는 유지했다. |
| 19_매산고_1학기_중간_고2_수학I_유사-q3-solution | archive/tools/geometry-equation/production/plans/19_매산고_1학기_중간_고2_수학I_유사/q03-solution.plan.json | 곡선과 겹치는 x=1 눈금만 제거하고 점근선 y=-4는 유지했다. |
| 19_매산고_1학기_중간_고2_수학I_유사-q19-solution | archive/tools/geometry-equation/production/plans/19_매산고_1학기_중간_고2_수학I_유사/q19-solution.plan.json | 곡선과 겹치는 x=-2, y=-3 눈금만 제거하고 나머지 유효 눈금은 유지했다. |
| 19_매산여고_1학기_중간_고2_수학I_유사-q6-solution | archive/tools/geometry-equation/production/plans/19_매산여고_1학기_중간_고2_수학I_유사/q06-solution.plan.json | 공통점 (0,1)과 겹치는 y=1 눈금을 제거했다. |
| 19_매산여고_1학기_중간_고2_수학I_유사-q18-solution | archive/tools/geometry-equation/production/plans/19_매산여고_1학기_중간_고2_수학I_유사/q18-solution.plan.json | 공통점 (0,1)과 겹치는 y=1 눈금을 제거했다. |
| 19_순천여고_1학기_중간_고2_수학I_유사-q19-solution | archive/tools/geometry-equation/production/plans/19_순천여고_1학기_중간_고2_수학I_유사/q19-solution.plan.json | 풀이에 필요한 P 및 5·12·13 치수는 유지하고 충돌하는 기본 축 눈금 라벨을 비웠다. |
| 19_신흥중_2학기_기말_중2_유사-q6-solution | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_기말_중2_유사/q06-solution.plan.json | 내분 자동 라벨 대신 M=3, G=4의 숨긴 정규화 위치와 MG=1, GD=2 구간 표식을 써 점값이 보이지 않게 했다. |
| 19_연향중_2학기_기말_중2_유사-q21-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중2_유사/q21-solution.plan.json | A/G/D와 G′를 두 점 줄에 나눠 같은 눈금에서 보여 D와 G′ 이름이 겹치지 않게 했다. |
| 19_강남여고_1학기_중간_고2_수학I_유사-q26-problem | archive/tools/geometry-equation/production/plans/19_강남여고_1학기_중간_고2_수학I_유사/q26-problem.plan.json | 반원 위쪽에 학생이 볼 수 있는 “예: n=4 (8등분)”을 추가했다. 최소 n이나 정답은 표시하지 않았다. |
| 19_동산중_1학기_기말_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q19-solution.plan.json | 꼭짓점 높이 차이와 계수 비교로 폭이 넓은 이유를 학생용 문장으로 분명히 했다. |
| 19_동산중_1학기_기말_중3_유사-q21-problem | archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q21-problem.plan.json | 부호 조건에 맞는 일반 포물선으로 바꾸고 정확한 계수/꼭짓점 좌표와 점표시를 제거했다. |
| 19_가산중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/19_가산중_1학기_기말_중3_유사/q14-solution.plan.json | 넓은 포물선의 구간을 -3≤x≤3으로 늘려 비교 범위에 맞췄다. |
| 19_연향중_2학기_중간_중2_유사-q18-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_유사/q18-problem.plan.json | CD=3 라벨을 CD 위에서 D 쪽으로 옮겨 CE와 혼동되지 않게 했다. |

## 남은 조치

### 렌더/계획 밖 원인

| 문항 키 | plan 경로 | 관측 오류 | 다음 조치 / 필요한 기능 |
|---|---|---|---|
| 19_신흥중_2학기_중간_중2_수학-q14-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q14-problem.plan.json | TARGET_HORIZONTAL_OVERFLOW, viewport 390, outsideScreenPx=0 | 그림 바깥 잘림이 아니라 Archive phone/page target overflow 판정 문제로 보인다. 렌더 담당이 target template/status 계산을 확인한다. |
| 19_연향중_2학기_중간_중2_수학-q14-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q14-problem.plan.json | POLICY_PROVENANCE_MISMATCH: POLICY_NOT_DERIVED_FROM_EVIDENCE | capture/provenance가 근거 증거에서 도출되도록 렌더 담당이 evidence 결속을 고친다. |
| 19_연향중_2학기_중간_중2_수학-q14-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q14-solution.plan.json | POLICY_PROVENANCE_MISMATCH: POLICY_NOT_DERIVED_FROM_EVIDENCE | 위 문항과 같은 capture/provenance 원인. plan 변경 대상이 아니다. |
| 19_이수중_2학기_중간_중2_유사-q23-problem | archive/tools/geometry-equation/production/plans/19_이수중_2학기_중간_중2_유사/q23-problem.plan.json | POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH | composite SVG와 capture fingerprint/provenance를 렌더 담당이 재확인한다. |
| 19_이수중_2학기_중간_중2_유사-q24-problem | archive/tools/geometry-equation/production/plans/19_이수중_2학기_중간_중2_유사/q24-problem.plan.json | TARGET_HORIZONTAL_OVERFLOW, viewport 390, outsideScreenPx=0 | Archive phone/page target overflow 판정을 렌더 담당이 확인한다. |

### 게시 보류 중 계획 수정 불가/기존 그림 매핑

| 문항 키 | plan 경로 | 남은 사유 / 필요 조치 |
|---|---|---|
| 19_금당고_1학기_중간_고2_수학I_유사-q9-problem | archive/tools/geometry-equation/production/plans/19_금당고_1학기_중간_고2_수학I_유사/q09-problem.plan.json | 원뿔 전개도 부채꼴 채움은 plan의 highlights 없이 엔진이 기본 채움을 그리며, CONE net에는 fill 제거 plan 옵션이 없다. 엔진에 원뿔 전개도의 면/부채꼴 채움을 끄는 선택 기능이 필요하다. plan은 복사/수정하지 않았다. |
| 19_동산중_1학기_기말_중3_유사-q20-problem | archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q20-problem.plan.json | 현 plan은 교차 x=0을 경계로 [-2,0], [0,2] 두 영역으로 나눠 두 곡선 사이를 지정하며 AUTHOR_GUIDE 계약에 맞다. 출력 띠가 원점 부근으로 축소되는 문제는 엔진 영역 경계/채움 처리 후속이다. |
| 19_풍덕중_2학기_기말_중2_기출-q21-problem | archive/tools/geometry-equation/production/plans/19_풍덕중_2학기_기말_중2_기출/q21-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING. 기존 이미지/복수 그림 연결 확인이 필요하다. plan 수정 및 lint 대상 아님. |
| 19_풍덕중_2학기_기말_중2_기출-q23-problem | archive/tools/geometry-equation/production/plans/19_풍덕중_2학기_기말_중2_기출/q23-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING. 기존 이미지/복수 그림 연결 확인이 필요하다. plan 수정 및 lint 대상 아님. |

### 발견된 원문 값 모순

19_동산중_2학기_중간_중2_수학 q15 발문은 평행사변형에서 AC=8, BD=12, BC=10을 동시에 준다. 대각선 반쪽 길이 4와 6의 합이 BC=10과 같아 삼각형 BOC가 퇴화하므로 비퇴화 평행사변형과 양립하지 않는다. plan의 치수 배치 오류는 고쳤지만 원문 문항/해설 정합성은 이 작업의 plan 범위 밖이라 source 담당 확인이 필요하다. 학생 그림 렌더 완료로 보지 않는다.
