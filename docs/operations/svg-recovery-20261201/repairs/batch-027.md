# SVG 27배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `13399e2dc931a9bab98919e6389dbc2163d0654c` (2026-12-02). 현재 `AUTHOR_GUIDE.md`, 공식 plan-lint, 대상 JS와 production plan을 대조했다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`. 최신 main에서도 이 배치 대상 production plan은 렌더 기준 이후 바뀌지 않았다.
- 공식 main 스크립트: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (위 main SHA).
- 검사 중 main은 `744b7f70c2c17ea442a778e10c72b08595fb6796`에서 위 SHA로 이동했다. AUTHOR_GUIDE와 plan-lint는 바뀌지 않았고 배치 27 대상 plan 변경도 없어, shallow/full 최종 재검을 최신 SHA에서 완료했다.
- 수정 파일 37개: canonical production plan 26개와 현행 JS `problemPlanRef` 사본 동기화 11개.
- **shallow:** 37/37 OK, FAIL 0, SKIP 0, 종료 코드 0.
- **full:** 37/37 OK, FAIL 0, SKIP 0, 종료 코드 0.
- 첫 shallow 실행에서 canonical q23 problem/solution 2개가 패널 plan 내부의 금지 `caption` 필드로 실패했다. 이를 제거한 뒤 q23 active `problemPlanRef` 사본까지 포함한 37개 재실행에서 canonical 2개와 사본 1개가 바깥 패널 caption 24자 초과로 실패했다. outer caption을 24자 안으로 줄여 사본도 다시 동기화한 뒤 shallow/full 최종 재실행 37/37이 통과했다.
- Chromium 렌더·학생 화면·시험지 JS 연결·main 병합: `NOT_RUN` (렌더 담당 범위).
- 원 `batch-027.md`와 다른 작업자 파일은 수정하지 않았다.

## 수정한 문항과 canonical plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `21_풍덕중_1학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/q24-solution.plan.json` | A(8,0)의 좌표와 겹치는 x=8 눈금을 제거했다. |
| `21_동산중_2학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q24-problem.plan.json` | 혼잡한 각 라벨을 LEADER로 배치하고 작도 캔버스를 넓혔다. |
| `21_동산중_2학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q24-solution.plan.json` | 각·호 라벨을 LEADER로 배치하고 작도 캔버스를 넓혔다. |
| `21_동산중_2학기_기말_중3_유사-q2-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q02-problem.plan.json` | 대체 설명에 O, A·B·C, M·N, 주어진 길이와 OM=ON을 적고 중점이라는 풀이 결과는 제거했다. |
| `21_동산중_2학기_기말_중3_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q02-solution.plan.json` | M·N의 직각 라벨을 바깥 지시선으로 옮기고 점 이름 공간을 넓혔다. |
| `21_동산중_2학기_기말_중3_유사-q3-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q03-problem.plan.json` | 대체 설명에 중심 O, 반지름 OC, 현 AB, 교점 H, 주어진 길이를 구체적으로 적었다. |
| `21_동산중_2학기_기말_중3_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q03-solution.plan.json` | 직각 라벨을 LEADER로 배치하고 OH 치수 곡선을 OA와 반대편으로 옮겼다. |
| `21_동산중_2학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q09-solution.plan.json` | AB 전체와 AH 절반 길이를 양 끝이 분명한 자동 단 치수 곡선으로 분리했다. |
| `21_동산중_2학기_기말_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q10-problem.plan.json` | 교점 P, 주어진 호 비와 각, 구할 각의 위치가 드러나도록 대체 설명을 고쳤다. |
| `21_동산중_2학기_기말_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q12-problem.plan.json` | 지름 AB, 할선 교점 P, 주어진 중심각과 구할 각을 대체 설명에 적었다. |
| `21_동산중_2학기_기말_중3_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q12-solution.plan.json` | CD 호의 값 라벨에 자기 호에서 시작하는 LEADER를 적용했다. |
| `21_동산중_2학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q15-solution.plan.json` | 혼잡한 AC·DE 길이를 AUTO 쪽 치수 곡선으로 명시했다. |
| `21_신흥중_2학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중3_유사/q18-solution.plan.json` | 산점도 축 제목을 ‘주행거리’, ‘남은 연료’로 줄였다. |
| `21_연향중_2학기_기말_중3_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q03-solution.plan.json` | 긴 높이 ET 값을 양 끝을 지정한 m 단위 치수 곡선으로 옮겼다. |
| `21_연향중_2학기_기말_중3_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q07-solution.plan.json` | 수선 CE의 길이를 끝점 C·E가 분명한 치수 곡선으로 바꿨다. |
| `21_연향중_2학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q20-solution.plan.json` | 인접한 중심각에서 10° 각 라벨을 LEADER로 분리했다. |
| `21_왕운중_2학기_기말_중3_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_기말_중3_유사/q05-solution.plan.json` | y축 제목을 ‘2학기’로 줄여 프레임을 벗어나지 않게 했다. |
| `21_팔마중_2학기_기말_중3_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_기말_중3_유사/q06-solution.plan.json` | 같은 결론 각을 두 번 그리던 중복 표식을 없애고 각각 74°, 32°를 표시했다. |
| `21_풍덕중_2학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_기말_중3_유사/q17-solution.plan.json` | 산점도 축 제목을 ‘물 섭취량’, ‘소변 배출’로 줄였다. |
| `21_금당중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q23-problem.plan.json` | 전체 현 AB와 부분 AH=x를 서로 다른 쪽의 끝점 치수 곡선으로 표시했다. 패널 안의 금지 caption을 제거하고 24자 이내 바깥 caption으로 옮겼으며, 문제 캡션은 H가 중점임을 미리 말하지 않게 고쳤다. |
| `21_금당중_2학기_중간_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q23-solution.plan.json` | AB와 AH=9를 서로 다른 쪽의 끝점 치수 곡선으로 표시했다. 패널 내부 caption을 제거하고 24자 이내 바깥 caption을 썼다. |
| `21_금당중_2학기_중간_중3_유사-q7-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q07-problem.plan.json` | 길이 1 표시를 부분 BD가 아닌 전체 반지름 OD의 끝점 치수 곡선으로 바꿨다. |
| `21_금당중_2학기_중간_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q10-problem.plan.json` | 접근성 설명·캡션에서 풀이로 구해야 하는 A(-3,0) 좌표를 제거하고 점·각의 위치만 설명했다. |
| `21_금당중_2학기_중간_중3_유사-q19-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q19-problem.plan.json` | AB=7cm, CD=8cm를 각 전체 변의 끝점에 연결한 치수 곡선으로 바꿨다. |
| `21_매산중_2학기_기말_중3_유사-q21-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_기말_중3_유사/q21-problem.plan.json` | 발문에 정의되지 않고 해설에서 처음 쓰는 m,n 표시를 문제 그림에서 제거했다. |
| `21_왕의중_2학기_기말_중3_유사-q2-problem` | `archive/tools/geometry-equation/production/plans/21_왕의중_2학기_기말_중3_유사/q02-problem.plan.json` | x를 부분선분이 아닌 A부터 B까지 현 전체의 끝점 치수 곡선으로 바꿨다. |

## 현행 JS 참조 plan 사본 동기화

아래 `problemPlanRef` 사본 11개는 위 canonical 수정본과 같게 맞췄다. JS 파일과 solutionPlanRef는 바꾸지 않았다.

- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q02-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q03-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q10-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q12-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q24-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_매산중_2학기_기말_중3_유사_plans/q21-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_왕의중_2학기_기말_중3_유사_plans/q02-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q07-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q10-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q19-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q23-problem.plan.json`

## 남은 사유와 후속 담당

### 렌더 담당 확인이 남은 수정본

위 수정본의 실제 PNG·학생 화면 확인은 수행하지 않았다. plan-lint 통과는 화면에서의 라벨 가독성 확정을 뜻하지 않으며, 렌더 담당이 재렌더한 뒤 확인해야 한다. 그림별 수학 값은 현행 발문·해설에서 가져왔고, 문제 그림은 구하는 값·풀이 결과가 대체 설명이나 라벨에 드러나지 않게 했다.

### 계획 수정 없이 남긴 1건

| 문항 키 | plan 경로 | 남은 이유 / lint |
| --- | --- | --- |
| `21_풍덕중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/q19-solution.plan.json` | 현재 canonical plan에는 O,A,B,C 점과 대각선 OB가 이미 선언돼 있다. 현행 JS에 solutionPlanRef가 없어서 이 plan만 고쳐도 실제 해설 그림에 적용되지 않는다. JS 연결은 렌더 담당 범위이므로 plan은 수정하지 않았고, 이 미수정 plan의 lint는 `NOT_RUN`. |

## Round 2 후속 (2026-12-03 최신 재렌더 결과)

- 대상: `peer-f-b027-rerender-final-20261203.md` (source `f9eea9817291d94ca1b94c0b359cea820380e0ad`, repair `d02f250777994b0264984ee398032ad914662de1`). 최신 보고의 main 반영 7건은 제외했다. 남은 렌더 실패 10건과 기존 그림/게시 보류 9건을 현재 `origin/main`의 발문·보기·정답·해설에 대조했다.
- 최종 lint 기준 `origin/main`: **`d41efbc08dbce98be89c841778f7f0ec50e7591e`**. 매 재검 때 main을 fetch했다. 마지막 확인 구간의 PR #4294는 다른 배치 plan·문항 JS만, PR #4295는 `docs/agents/visual-svg.md`의 좌표 라벨 보정 지침만 변경했다. geometry engine, 공식 plan-lint, AUTHOR_GUIDE, 이 배치의 대상 JS에는 변경이 없었다. 최신 실제 `AUTHOR_GUIDE.md`(SHA `4097697b1e8b9b359d68a2109cc32a91d58e3da278a2eeeb0663fef46b336a17`)와 최신 `visual-svg.md`의 `coordinatePlacement:"PANEL"`/`coordinatePanel` 지침을 확인했다. B27의 남은 오류는 좌표 라벨 배치 오류가 아니어서 좌표 띠 기능은 적용 대상이 아니다.
- 19개 수정 plan은 최종 main 공식 lint에서 **shallow 19/19 OK (FAIL 0, SKIP 0)**, **full 19/19 OK (FAIL 0, SKIP 0)**. Chromium 렌더·화면 확인은 이 작업 범위에 없어 실행하지 않았다. 모두 **재렌더 대기**다.

| 문항·역할 | 원래 실패/보류 사유 | 수정 내용 | Shallow / Full | 수정 plan 경로 | SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| `21_동산중_2학기_기말_중3_유사 q24 solution` | `LAYOUT_INVENTORY_INCOMPLETE`: `O-name`, `Q-name`, `arcBD-label` unresolved | O·Q 점 이름과 BD 호 라벨에 서로 떨어진 방향 힌트를 추가하고 해설 관계를 학생용 설명으로 정리 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q24-solution.plan.json` | `24110339186F882EF6E90005AC4133985BE4D6121585EDCA9C516C2DF37FDB61` | 재렌더 대기 |
| `21_동산중_2학기_기말_중3_유사 q2 solution` | `LAYOUT_INVENTORY_INCOMPLETE`: `M-name`, `rM-label`, `rN-label` unresolved | M 이름과 두 직각 라벨에 분리 배치 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q02-solution.plan.json` | `8D2747DE0FE1CFFABE058355FD65B39BC1723D01038CA5CBDE07868505154D69` | 재렌더 대기 |
| `21_동산중_2학기_기말_중3_유사 q3 solution` | `LAYOUT_INVENTORY_INCOMPLETE`: `rH-label` unresolved | 직각 표시 라벨에 바깥쪽 위치 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q03-solution.plan.json` | `27EDF012F93CE546FD6A36822A20F6F935383205CFC9C041CD311B71830BB3FF` | 재렌더 대기 |
| `21_동산중_2학기_기말_중3_유사 q9 solution` | `DIMENSION_LABEL_AMBIGUOUS_OWNER:AH6:AB12`; 치수선 `AH6`, `OH8`이 원·OA·내원·직각호를 가로지름 | AH·HB·AB 길이와 OH 반지름을 주 도형 밖 callout 선분으로 분리해 끝점과 길이 소속을 고정 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q09-solution.plan.json` | `CEEDA2976C64E5BBBAB299F3355CC2EE660D9FD77E764FA6091DFDDECF1231CF` | 재렌더 대기 |
| `21_동산중_2학기_기말_중3_유사 q15 solution` | `LAYOUT_INVENTORY_INCOMPLETE`: `AC6-label` unresolved | AC=6 치수 라벨에 변에서 벗어나는 배치 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q15-solution.plan.json` | `7867558593EEB477F86E45FF8763308A8E6ECB5F08304AB9C2FA5CDEB679B7EC` | 재렌더 대기 |
| `21_동산중_2학기_기말_중3_유사 q24 problem` | 보류: x·y와 ∠AQC=80° 표기가 해당 각의 내부·꼭짓점에서 떨어져 어느 각인지 불명확 | x·y·80° 라벨에 각 꼭짓점을 가리키는 지시선 배치를 지정하고 캡션/대체 설명을 발문 조건만 담도록 정리 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q24-problem.plan.json` | `7F3927B0F3AD6CF9D1D006864BE97203CBDE39F73A0788324DB7AA9C65C21C57` | 재렌더 대기 |
| `21_동산중_2학기_기말_중3_유사 q10 problem` | 보류: 발문에 없는 풀이 변수 u·4u를 표시했고 75° 각의 정점 소속이 모호함 | 호의 `u`, `4u` 문자를 제거하고 75°·x 각의 라벨 위치를 정리; 문제 대체 설명은 주어진 비와 각만 언급 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q10-problem.plan.json` | `A746C8B064D0E902540037711D8213EE2159FB0F8BD65D6E078A32C03928A5B9` | 재렌더 대기 |
| `21_동산중_2학기_기말_중3_유사 q12 solution` | 보류: 대체 텍스트에 내부 표현 “엔진으로”가 포함됨 | 지름 AB, 호 CD=60°, 외부 교점 P와 60° 교각을 학생이 읽는 문장으로 설명 | OK / OK | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q12-solution.plan.json` | `993550657240E80E977DB2F6260952E26C2CF866EF140782D77C7722664E1765` | 재렌더 대기 |
| `21_연향중_2학기_기말_중3_유사 q3 solution` | `LAYOUT_INVENTORY_INCOMPLETE`: `ETheight-label` unresolved | ET 높이 치수의 좌우 위치와 바깥 라벨 방향을 조정하고 학생용 alt/caption은 풀이 설명으로 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q03-solution.plan.json` | `57FC4C0F0ACC91D9E52EF053F25DD7DF56EDC3BD4B6D73F299804C12442382F9` | 재렌더 대기 |
| `21_연향중_2학기_기말_중3_유사 q7 solution` | 복합 패널 0에서 `CEheight-label` unresolved | 긴 CE 높이를 패널 오른쪽의 별도 callout 선분으로 표시해 끝점과 길이 소속을 분명히 함 | OK / OK | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q07-solution.plan.json` | `A87A767932EAF18F33BDE4B8D43E43871FF8A8AC6C0D1C9C07CABDD4597FC5AC` | 재렌더 대기 |
| `21_연향중_2학기_기말_중3_유사 q20 solution` | `LAYOUT_INVENTORY_INCOMPLETE`: `COD10-label` unresolved | 작은 ∠COD=10° 라벨을 중심에서 떨어진 위치로 안내 | OK / OK | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q20-solution.plan.json` | `0D8CE40DBE59032896811F8E8B9FB43B167BCEC4182F44AC4E4E997EB5B05E09` | 재렌더 대기 |
| `21_왕운중_2학기_기말_중3_유사 q5 solution` | `STAT_LABEL_OUT_OF_BOUNDS`: y-title 상자(593×377 안에서 x=44.83, y=11.77, 62.33×38.23) 경계 오류 | 축 제목을 문항에서 정의한 좌표변수 `y`로 줄이고 alt에서 y가 2학기 봉사 시간임을 설명 | OK / OK | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_기말_중3_유사/q05-solution.plan.json` | `4087F4575838850B05DECF809EB26E31DC4F250AE116F1E97710B2AB8D0BC899` | 재렌더 대기 |
| `21_왕의중_2학기_기말_중3_유사 q2 problem` | `LAYOUT_INVENTORY_INCOMPLETE`: `wholeABx-label`, `eOT` unresolved | 현 AB 전체의 x 라벨과 주어진 OT=6 라벨을 각각 소속 선분에서 떨어져 읽히도록 배치 힌트 추가; 직각 표식은 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/21_왕의중_2학기_기말_중3_유사/q02-problem.plan.json` | `E8019A774A65BDBD52B3C938DAC4D23D81B1EDC71BC046972F17A664D06B005B` | 재렌더 대기 |
| `21_신흥중_2학기_기말_중3_유사 q18 solution` | 보류: 대체 텍스트에 내부 표현 “공식 엔진”이 포함됨 | 주행거리 증가와 남은 연료 감소를 말하는 학생용 산점도 설명으로 교체 | OK / OK | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중3_유사/q18-solution.plan.json` | `5B0A5935E7E186BDE5493A4D794EBCDFFE6167B44D18D1C21457FEF4E54E50E0` | 재렌더 대기 |
| `21_팔마중_2학기_기말_중3_유사 q6 solution` | 보류: `LANG_OR_ALT_FAIL` | “공식 엔진” 등 내부 표현을 제거하고 오각형, AB 연장선 X, 주어진 각 및 대응 각의 관계로 학생용 설명 작성 | OK / OK | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_기말_중3_유사/q06-solution.plan.json` | `2BF7E60F4796227B597B59C08E72FE7E2B2A58EA85DF71AF8B4D5DE3C4DD230F` | 재렌더 대기 |
| `21_금당중_2학기_중간_중3_유사 q23 problem` | 보류: 둘째 현에 x가 없고 18·7 cm 길이 소속이 불명확 | 둘째 도형의 CD에 x를 표시하고, 두 패널에서 18·7 cm, AH=x와 중심-현 거리 라벨을 서로 다른 쪽으로 배치 | OK / OK | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q23-problem.plan.json` | `B2752DC043BDB43911C2C87B6B10116C94B6CE8E781F1EBEB5B67734D9CE6A91` | 재렌더 대기 |
| `21_금당중_2학기_중간_중3_유사 q23 solution` | 보류: 두 패널의 현 길이 18·7 cm 라벨이 수선 근처에 겹쳐 소속 선분이 혼동됨 | 전체 현·반쪽 현과 두 7 cm 현의 라벨을 패널별로 분리하는 방향 힌트 추가; 정답값을 해설에만 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q23-solution.plan.json` | `EF18D3BFEB09E8A1AB73C87645AA7E0021FEE7F75AC0EB295E0411D06E66D8B4` | 재렌더 대기 |
| `21_금당중_2학기_중간_중3_유사 q7 problem` | 보류: 그림의 O,A,C가 일직선이 아니어서 풀이의 직각삼각형 OCD 관계가 성립하지 않음 | C를 OA 연장선과 CD⊥OD가 만나는 정확한 점으로 옮기고 OC를 표시해 그림의 원주·수선 관계를 복원 | OK / OK | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q07-problem.plan.json` | `17FA7DF5D857974A659153CF8F0447D8AB3F6E96AC992915528A4D9FB04EDE69` | 재렌더 대기 |
| `21_금당중_2학기_중간_중3_유사 q10 problem` | 보류: 일차함수의 전체 직선 대신 절편 A, B 사이 선분만 그림 | A, B를 지나는 `LINE_THROUGH`를 그려 축 밖으로 이어지는 전체 직선으로 수정 | OK / OK | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q10-problem.plan.json` | `D340747A1FEF5F85BEA1B8D60248F2D2D3151F168C06A218B536D3B8515EC177` | 재렌더 대기 |

이번 후속에서 수정한 19건은 모두 린트를 통과해 재렌더 대기다. 실제 렌더·PNG 검수 및 문항 JS/엔진 수정은 실행하지 않았다. 최신 보고에서 plan-level 보류로 남은 항목은 없으며, 결과는 재렌더 때 화면으로 확인해야 한다.

## 운영 병합 #4307

독립 화면 검수 APPROVE, merge `7f43954400c6705d8b36e49b8ad3ba37d4f9a1d0`. 배포 결과 별도 확인.

- `21_동산중_2학기_기말_중3_유사-q12-solution`: plan SHA-256 `993550657240e80e977db2f6260952e26c2cf866ef140782d77c7722664e1765`; SVG SHA-256 `7e10406b1ce273ef90ab470dd6d0e1ab1fdfcbe855cd2c326d8dcade9c19e28b`.
- `21_신흥중_2학기_기말_중3_유사-q18-solution`: plan SHA-256 `5b0a5935e7e186bde5493a4d794ebcdffe6167b44d18d1c21457fef4e54e50e0`; SVG SHA-256 `19c164d20c4931bdf2e0043746441eb82d3a9896a5fcb8acacfc9a5794002b92`.
- `21_연향중_2학기_기말_중3_유사-q3-solution`: plan SHA-256 `57fc4c0f0acc91d9e52ef053f25dd7df56edc3bd4b6d73f299804c12442382f9`; SVG SHA-256 `5ebe5d7b8426b7a0fd4bf03b4fc25573db8ef5207bd21ceb76c33d1021bd8faf`.
- `21_왕운중_2학기_기말_중3_유사-q5-solution`: plan SHA-256 `4087f4575838850b05decf809eb26e31dc4f250ae116f1e97710b2ab8d0bc899`; SVG SHA-256 `00f9600afb226a9b15ff93ca69d74c46db1ce492ad67f489da53a81a275f6fc9`.

## Fourth 967 실렌더 실패 후 재수리 (2026-12-04)

현 967139ee1d 공식 shallow/full lint 각 PASS, 폰트 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`. 결과는 실제 compose·학생 화면 재검 대기이며 lint만으로 성공이 아니다.

- `21_동산중_2학기_기말_중3_유사-q15-solution`: 최신 plan SHA-256 `26403a6a2df50e82027af2194a2177eb3222990aa64ed247d8c3da6c1935dace`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_동산중_2학기_기말_중3_유사-q2-solution`: 최신 plan SHA-256 `5d57b6134c9621beaaee93b3c51bbb1998574681647b78271ea73e97565550bb`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_동산중_2학기_기말_중3_유사-q24-solution`: 최신 plan SHA-256 `da68ad3532ecad0ea16d933100bc018a02031401c9522613f8cd882035a33517`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_동산중_2학기_기말_중3_유사-q3-solution`: 최신 plan SHA-256 `68919291d458107a0e636150fcbe1dd64a56c773c5878e344599123ada0142de`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_동산중_2학기_기말_중3_유사-q9-solution`: 최신 plan SHA-256 `c4a184603886e06936a0c213d908407d4a602cf1d9905858c776f60533d91ad2`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_연향중_2학기_기말_중3_유사-q20-solution`: 최신 plan SHA-256 `f43ffebb12d392e5979d6a2e7f306099f8a5b7f9394cc7ff3aeecca1d7f2d6c3`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_연향중_2학기_기말_중3_유사-q7-solution`: 최신 plan SHA-256 `d4d8058495c956bf2b92986c4b37b5f6a61b909778eed4ce77354bf1f1f6519d`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_왕의중_2학기_기말_중3_유사-q2-problem`: 최신 plan SHA-256 `8ade1b2f3c972cc3b3cd7c09888eec8c0fad96c5a232c4d4ad715eb6b563fffe`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.

- 동산 q9의 원문에 없는 임의 반지름 8cm를 r로 교정; 연향 q20은 원문 반원을 A–B–C–D 세 호로 보존.

## 운영 병합 #4309

독립 화면 검수 APPROVE, merge `f5ce180af0e62007b4be4023564cc125d8fcab7c`. 배포 결과 별도 확인.

- `21_팔마중_2학기_기말_중3_유사-q6-solution`: plan SHA-256 `2bf7e60f4796227b597b59c08e72fe7e2b2a58ea85df71af8b4d5de3c4dd230f`; SVG SHA-256 `853924b0691bc27320fe4514ff8fe0b183eb592978567bab2c2272feb8f8f014`.

## 2026-12-04 seventh 재시도 후보

공식 엔진 `300bc6f91b9808b3c28d1f2766822d31cc607cfc` shallow/full lint 각 PASS. 렌더·학생 화면 검수 및 문제 역할 증명은 대기 중이다.
- `21_동산중_2학기_기말_중3_유사-q15-solution`: 이전 plan `26403a6a2df50e82027af2194a2177eb3222990aa64ed247d8c3da6c1935dace`; 후보 plan SHA-256 `daedc57f4451218c5215c1c2a9a9796d4070d3e4d3bc99277db71e9e2c33c26d`.
- `21_동산중_2학기_기말_중3_유사-q3-solution`: 이전 plan `68919291d458107a0e636150fcbe1dd64a56c773c5878e344599123ada0142de`; 후보 plan SHA-256 `59952eae96b1ef48cbe497574be7b1e57f350e43a789e44d556a5768258f4a1e`.
- `21_동산중_2학기_기말_중3_유사-q9-solution`: 이전 plan `c4a184603886e06936a0c213d908407d4a602cf1d9905858c776f60533d91ad2`; 후보 plan SHA-256 `eda05447a3b93e977ca4f995033d6e71b67deafda3a0f51bdd73b9a77ad8d859`.

## 2026-12-04 운영 반영 #4317

- `archive/exams/similar/middle/m3/2final/21_연향중_2학기_기말_중3_유사.js`, q20 `solution`: plan SHA-256 `f43ffebb12d392e5979d6a2e7f306099f8a5b7f9394cc7ff3aeecca1d7f2d6c3`; SVG SHA-256 `b869733143a8c7a03b5f37bf6b0aae548a03a9a6ff6d2627ecf56085d32289f8`.
- `archive/exams/similar/middle/m3/2final/21_연향중_2학기_기말_중3_유사.js`, q7 `solution`: plan SHA-256 `d4d8058495c956bf2b92986c4b37b5f6a61b909778eed4ce77354bf1f1f6519d`; SVG SHA-256 `f1c67bdfe008aac34b6fa56711568ebf0d93ee9af4f1b28fcf6806e886445cf3`.
- PR #4317 merge `6890878426b37a3e35dc03c7c59fbb62637583f0`. CI·학생 배포 결과는 별도 확인 대상.
