# SVG 35배치 플랜 수리 기록

## 기준 및 검사

- 기준 main: `39122d3ea8ffa00c01fb9cfc3810e4d717d67412` (origin/main fetch 후 확인; 실제 AUTHOR_GUIDE와 공식 plan-lint도 이 SHA).
- 수리 브랜치 시작점: `ca81c4644667686977929a13c747ab7456a46f05` (작업 시작 시 확인).
- 근거: `batch-035.md`, 7개 시험지의 현재 JS 대상 문항·plan, 기준 main의 실제 `AUTHOR_GUIDE.md` capability 계약. 원래 `batch-035.md`는 수정하지 않았다.
- main 확인 28건은 건너뛰었다. 대상 32건의 plan은 기준 main에서 렌더 기준 SHA와 같았고, 수리 브랜치에 다른 수리본도 없었다. 시험지 JS 7개는 렌더 기준 뒤 이미지/plan 연결이 바뀌었지만 대상 문항의 발문·보기·정답·해설은 모두 동일했다.
- 렌더 실패 13건과 게시 보류 중 plan으로 수리 가능한 18건을 반영해 총 31개 plan을 수정했다.
- 공식 검사: 기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`.
  - 최종 shallow (`--shallow --json`): 수정 plan 31개 중 OK 31, FAIL 0, SKIP 0 (32개 합산 재검에서도 동일).
  - 최종 full (`--json`, 깊은 검사): 수정 plan 31개 중 OK 31, FAIL 0, SKIP 0 (32개 합산 재검에서도 동일).
  - 실제 렌더 사유가 `NATIVE_PREVIEW_FAILED`인 미수정 q20 problem도 main plan을 진단 lint했다: shallow/full 모두 OK. 최종 최신 main 재검은 수정 31개와 진단 1개를 합쳐 shallow/full 각 32/32 OK였다. 이 lint는 preview 실패를 재현하지 않는다.
- plan-lint는 모델·스키마·수식 라벨을 확인하지만 Chrome 픽셀 배치와 학생 화면의 실제 이미지 표시를 검사하지 않는다.
- Chromium 렌더, PNG/학생 화면 확인, 시험지 JS 연결, main 병합: `NOT_RUN` (렌더 담당 범위). 원래 13개 렌더 실패는 plan 수정 후 실제 렌더 재확인이 남아 있다.

## 수정한 plan

| 문항 키 | plan 경로 | 수정 요약 | shallow/full | 남은 사유 |
| --- | --- | --- | --- | --- |
| `17_경북환호여중_1학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q09-solution.plan.json` | 혼잡한 첫 곡선 식 라벨을 숨기고 두 함수 식과 꼭짓점 대응을 캡션에 적었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q12-solution.plan.json` | 초·미터의 서로 다른 축 단위에 `applicationAxes`와 시간·높이 축 제목을 적용했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q15-solution.plan.json` | 두 포물선의 혼잡한 방정식 라벨을 숨기고 이동 전후 식을 캡션에 넣었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q18-solution.plan.json` | 겹친 둘째 포물선 식 라벨을 숨기고 두 식과 공통 꼭짓점을 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q20-solution.plan.json` | D 좌표 라벨의 첫 위치를 왼쪽 아래로 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q21-solution.plan.json` | 제2사분면 영역 라벨의 첫 위치를 왼쪽 위로 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q23-solution.plan.json` | 혼잡한 곡선 식 라벨을 숨기고 로켓의 식·최고 시각·높이를 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q11-solution.plan.json` | x축 끝 라벨의 첫 위치를 오른쪽 아래로 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q14-solution.plan.json` | 셋째 포물선 식 라벨을 숨기고 구하는 함수식과 교점 조건을 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q18-solution.plan.json` | A, B와 겹치는 y=4 눈금을 제거했다. 높이는 캡션과 표시된 점으로 확인된다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q25-solution` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q25-solution.plan.json` | x=-2, x=4, y=8 눈금 라벨의 첫 배치 방향을 각각 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_신흥중_2학기_기말_중3_유사-q8-solution` | `archive/tools/geometry-equation/production/plans/17_신흥중_2학기_기말_중3_유사/q08-solution.plan.json` | AH의 20√3cm 식 라벨을 제거하고 A-H 선분에 치수선으로 연결했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `16_가람중_1학기_기말_중3_유사-q6-problem` | `archive/tools/geometry-equation/production/plans/16_가람중_1학기_기말_중3_유사/q06-problem.plan.json` | 정확 좌표를 공개하지 않고 꼭짓점 V 이름을 표시해 학생이 읽을 수 있는 값으로 만들었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q23-problem.plan.json` | 풀이 중간식 y=a(x-2)²-1 라벨을 숨기고 발문 그래프의 꼭짓점·y절편만 설명했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q09-problem.plan.json` | 사다리꼴에서 y절편 B를 점 이름과 좌표로 함께 표시하도록 pointNames를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q22-problem.plan.json` | t=2와 내부 검수 표현을 빼고 P-Q의 수평 관계만 학생용 캡션·대체 설명에 남겼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q23-problem.plan.json` | 주어지지 않은 높이 2와 최대 여부 문구를 빼고 삼각형·직각·길이 조건만 설명했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_연향중_1학기_기말_중3_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q11-problem.plan.json` | 수직 비율을 1/2로 줄여 그래프를 넓게 배치하고 다섯 곡선을 굵은 실선으로 표시했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q09-problem.plan.json` | 문제용 포물선은 유지하고 자동 함수식 라벨만 숨겨 정답 계수를 문자식으로 노출하지 않았다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_풍덕중_1학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/17_풍덕중_1학기_기말_중3_유사/q24-problem.plan.json` | 문제용 포물선과 주어진 두 점은 유지하고 답인 꼭짓점형 식 라벨을 숨겼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `16_가람중_1학기_기말_중3_유사-q22-problem` | `archive/tools/geometry-equation/production/plans/16_가람중_1학기_기말_중3_유사/q22-problem.plan.json` | 문제용 포물선과 주어진 꼭짓점·y절편은 유지하고 답인 함수식 라벨을 숨겼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q09-solution.plan.json` | “평행변”을 “평행한 두 변”으로 바꾸고 사다리꼴 넓이 계산을 쉬운 문장으로 정리했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_연향중_1학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q24-problem.plan.json` | 색칠한 두 포물선 사이 영역을 짧고 쉬운 캡션·대체 설명으로 바꿨다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q14-solution.plan.json` | 조각 다항 그래프에 m(k) 표기와 k, m 축 제목을 넣었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_연향중_1학기_기말_중3_유사-q25-solution` | `archive/tools/geometry-equation/production/plans/17_연향중_1학기_기말_중3_유사/q25-solution.plan.json` | 조각 다항 그래프의 수식을 S(t)로 표시하고 세로축 표기를 넓이 S로 통일했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북환호여중_1학기_기말_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/17_경북환호여중_1학기_기말_중3_유사/q22-solution.plan.json` | 꼭짓점에서 x축까지 대칭축 안내선을 추가하고 x=3 눈금을 표시했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q17-solution.plan.json` | 삼각형 ACE의 꼭짓점 A, C, E 이름을 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구동도중_1학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q24-solution.plan.json` | 최대 넓이 과정값 PB=7/2cm, BQ=7cm를 해당 선분에 치수선으로 연결했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q16-solution.plan.json` | 접근성 설명을 실제와 맞춰 위로 열린 포물선이라고 바로잡았다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q18-solution.plan.json` | 사각형 ABOC와 수선의 발 H에 대응하는 점 이름 A, B, O, C, H를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_대구오성중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/17_대구오성중_1학기_기말_중3_유사/q19-solution.plan.json` | 정사각형 꼭짓점 A, B, C, D의 이름을 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |

## 보류·렌더 담당 인계

| 문항 키 | plan 경로 | 현재 상태 | 검사·다음 조치 |
| --- | --- | --- | --- |
| `17_대구동도중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/17_대구동도중_1학기_기말_중3_유사/q20-problem.plan.json` | NATIVE_PREVIEW_FAILED는 렌더 기준 작업에서 발생했으나 plan 자체 오류로 특정되지 않았다. 계획을 불필요하게 바꾸지 않았다. | 기준 main의 기존 plan-lint shallow/full 모두 OK. native preview/Chromium 확인은 NOT_RUN; 렌더 담당이 preview 환경·JS 연결을 확인한다. |

## 남은 조치

- 렌더 담당이 이 기록의 31개 수정 plan을 Chromium·학생 화면에서 재확인해야 한다. 계획 lint 통과는 라벨 위치, 실제 모바일 표시, 또는 native preview 성공을 뜻하지 않는다.
- q20 problem은 `NATIVE_PREVIEW_FAILED` 원인이 plan 형식이 아닌 미리보기/렌더 경로에 있는지 렌더 담당이 확인한다.
- 문제용 포물선 4건은 답을 직접 쓰는 공식 라벨을 감추고, 발문에서 주어지는 점·꼭짓점·절편 및 포물선 형태는 유지했다.

## 인계 상태

- 문제 그림에서 주어진 정보만 남기고 답을 직접 표시하는 함수식 라벨을 숨겼다. 해설 그림에는 필요한 과정값과 이름을 보완했다.
- 학생용 화면에서 아직 확인하지 않은 라벨 위치·캡션 노출·preview 상태를 `PASS`로 쓰지 않았다.
- 시험지 JS·렌더 코드·자산 수정, Chromium/PNG 검수, main 병합: `NOT_RUN`.

