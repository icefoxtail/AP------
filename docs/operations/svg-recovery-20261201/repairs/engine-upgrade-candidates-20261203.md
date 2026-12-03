# SVG 복구 캠페인 — 엔진 업그레이드 후보 (2026-12-03)

이 목록은 작업 중 plan-only 범위로 해결할 수 없고 엔진 또는 학생 페이지 표시 계층의 변경이 필요한 항목만 모은다. 항목은 원인 근거와 학생 화면에서 필요한 결과를 함께 적는다. 문항 JS 수정 등 엔진과 무관한 보류는 각 배치 장부에 둔다.

## 신규 후보

| 출처 배치·문항 | 관찰된 막힘 | 업그레이드에서 필요한 결과 | 현 상태 |
| --- | --- | --- | --- |
| B28 · `20_풍덕중_2학기_기말_중2_기출 q8 problem` | 다섯 그래프 선택지의 축 숫자와 보기 번호가 390px 화면에서 읽기 어렵다. 현재 복합 패널 plan 계약은 모바일 breakpoint별 레이아웃을 지정하지 못한다. | 모바일에서 읽을 크기를 확보하도록 패널을 세로로 재배치하거나 표시 크기를 조정하는 방법을 제공한다. 다섯 선택지, 축 눈금, 그래프의 대응은 그대로 보존한다. | 업그레이드 검토 대기; plan-only로는 해결 보장 불가. |

## 최신 엔진 기준 확인

- 최종 fetch는 `origin/main` **`eba198e747136ec846c7ce4c46b80fe98488b89d`**다. `c296f737bd6fa77e5b994eaf089205138e0d3c59` 이후 PR #4250 `svg-shared-pair-extremum`과 PR #4256 `svg-capture-output-key`가 병합됐다. 최신 `AUTHOR_GUIDE.md`는 `piecewise-discontinuous-spike-v1`에서 두 곡선을 같은 축에 그리는 `layout:"SHARED"`, 둘째 함수의 DASHED/ACCENT 표기와 각 함수 내부 극점 검증을 추가한다. 실제 최신 가이드를 확인하고 B28의 9개 plan을 eba198e에서 다시 shallow/full lint했다(각 9/9 OK). 이 추가 capability는 B28의 그래프 선택지 모바일 가독성 문제를 해결하지 않는다.
- `docs/agents/visual-svg.md`는 이번 fetch 구간에서 변경되지 않았다. `MATH_TYPESET_INCOMPLETE` 보류는 최신 main 시험 JS의 이미지 alt/caption에 수식 구분자가 닫히지 않은 근거가 있어 엔진 후보로 올리지 않았다. 해당 JS 필드 복구는 별도 데이터 작업이다.

## 후속 main 재확인 (2026-12-03)

- main은 이후 `5f873d98075811186659e4eadc966267008a6afe`를 거쳐 **`d41efbc08dbce98be89c841778f7f0ec50e7591e`**로 갱신됐다. PR #4295는 `docs/agents/visual-svg.md`에 좌표 라벨 겹침 시 `coordinatePlacement:"PANEL"`/`coordinatePanel`을 쓰는 지침을 추가했지만, geometry engine·AUTHOR_GUIDE·plan-lint에는 변화가 없었다. 현재 AUTHOR_GUIDE SHA는 `4097697b1e8b9b359d68a2109cc32a91d58e3da278a2eeeb0663fef46b336a17`이다.
- 이 지침은 기존 B28 모바일 합성 그래프 가독성 후보를 대체하지 않는다. B27의 좌표 치수·각·대체 텍스트 오류에도 적용되지 않았다. B28의 마지막 9/9 shallow/full lint 결과는 코드 변경이 없어 계속 유효하다.

## B26 후속 main 재확인 및 신규 후보 (2026-12-03)

- `origin/main`을 다시 fetch한 최신 SHA는 `2d44846a5b45f97146cb1b71645dc35493c16475` (#4296 main snapshot). `71f9589cabb2e5918a8aed9f33841f115ea63fae` 이후 geometry engine, 실제 AUTHOR_GUIDE, 공식 plan-lint, `docs/agents/visual-svg.md`, B26 대상 JS는 바뀌지 않았다. AUTHOR_GUIDE SHA는 `4097697b1e8b9b359d68a2109cc32a91d58e3da278a2eeeb0663fef46b336a17`로 동일하다. 최신 2d448에서 B26의 7개 수정 plan은 shallow/full 모두 7/7 통과했다.
- 기존 B28 모바일 가독성 후보의 해결 여부는 이 fetch로 바뀌지 않았다.

| 출처 배치·문항 | 관찰된 막힘 | 업그레이드에서 필요한 결과 | 현 상태 |
| --- | --- | --- | --- |
| B26 · `21_연향중_1학기_기말_중3_유사 q18 problem` | 문제 조건은 포물선 `y=3x²` 위의 미지점 A와 B(-4,0), O가 이루는 삼각형 넓이 24다. 최신 main 정답은 A(2,12)인데 현행 problem plan이 A를 바로 (2,12)에 두어 답을 그림에 노출한다. 임의의 다른 숫자 좌표도 실제 조건과 답을 왜곡한다. 현재 graph plan은 미지 좌표 점을 정확한 숫자 없이 곡선 위에 놓고 선분 AB·AO를 연결할 기능이 없다. | 주어진 곡선 위에 해를 특정하지 않는 점 A를 표시하고 고정점 B·O와 필요한 선분을 연결하는 symbolic/free-point 기능을 제공한다. 문제 그림과 대체 설명에서 A의 좌표·넓이 풀이 결과를 노출하지 않는다. | 엔진 기능 설계 후보; plan-only 보류. 현행 plan을 그대로 재렌더하지 않는다. |
