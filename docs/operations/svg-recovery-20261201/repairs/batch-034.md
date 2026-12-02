# SVG 34배치 플랜 수리 기록

## 기준 및 검사

- 기준 main: `3f781e95fcf472e5d2336e501e79e27fb6eb9aae` (origin/main fetch 후 확인; 실제 AUTHOR_GUIDE와 공식 plan-lint도 이 SHA).
- 수리 브랜치 시작점: `7e3e10bb1ff8df88848613ce239fbe815ffc91e9` (작업 시작 시 확인).
- 근거: `batch-034.md`, 각 문항의 현행 JS·plan, 기준 main의 실제 `AUTHOR_GUIDE.md` 관련 capability 계약. 원래 `batch-034.md`는 수정하지 않았다.
- main 확인 22건은 건너뛰었다. 렌더 실패 10건과 게시 보류 중 플랜으로 고칠 수 있는 항목을 반영해 35개 plan을 수정했다.
- 공식 검사: 기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`.
  - 최종 shallow (`--shallow --json`): 35개 중 OK 35, FAIL 0, SKIP 0.
  - 최종 full (`--json`, 깊은 검사): 35개 중 OK 35, FAIL 0, SKIP 0.
  - 아래 표의 각 수정 plan은 shallow/full 모두 `OK / OK`다.
- plan-lint는 모델·스키마·수식 라벨을 확인하며 Chrome 픽셀 배치, 실제 학생 화면, 모바일 팝업 노출은 확인하지 않는다.
- Chromium 렌더, PNG 확인, 시험지 JS 연결, main 병합: `NOT_RUN` (렌더 담당 범위). 따라서 10개 렌더 실패는 plan 수정 후 실제 렌더 재확인이 남아 있다.

## 수정한 plan

| 문항 키 | plan 경로 | 수정 요약 | shallow/full | 남은 사유 |
| --- | --- | --- | --- | --- |
| `17_경북대도중_1학기_기말_중3_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q06-solution.plan.json` | 단일 이차함수 capability로 바꾸고 세로 압축을 적용해 증가하는 오른쪽 가지가 더 넓게 보이도록 했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북대도중_1학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q09-solution.plan.json` | 로켓 그래프에 시간·높이 축과 단위를 넣고 y축을 1/10 배율로 조정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북대도중_1학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q11-solution.plan.json` | 겹친 곡선 방정식 라벨을 숨기고 계산한 식을 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북대도중_1학기_기말_중3_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q13-solution.plan.json` | 그래프 점 이름 A, B, O를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북대도중_1학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q15-solution.plan.json` | a=-1이 경계 예시임을 캡션·접근성 설명에 밝히고 전체 조건 a≤-1을 적었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북대도중_1학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q24-problem.plan.json` | 최적화 판단이나 내부 검수 문구를 빼고 직사각형·포물선의 조건만 설명했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북대도중_1학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q24-solution.plan.json` | 그래프의 꼭짓점 이름 A, B, C, D를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q8-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q08-solution.plan.json` | 조각 다항 그래프로 바꾸어 식을 h(t)=32t-4t²로 표시하고 축에 t(초), h(m)을 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q11-solution.plan.json` | 겹친 y=-2 눈금을 제거했다. 두 꼭짓점 값은 기존 학생용 캡션에 설명되어 있다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q13-solution.plan.json` | x=1의 점쌍이 한 예시임을 캡션·접근성 설명에 밝혔다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q16-solution.plan.json` | 그래프 점 이름 A, B를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q18-solution.plan.json` | 겹친 y=9 눈금을 제거하고 B, C의 높이와 삼각형 넓이를 캡션으로 분명히 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q22-solution.plan.json` | 겹친 두 번째 곡선 식 라벨을 숨기고 두 식과 평행이동을 캡션에 적었다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q23-solution.plan.json` | 수직선 변수 표기를 a로 바꾸고 두 근의 범위가 a의 범위임을 캡션에 설명했다. | OK / OK | 모바일 안내 팝업이 결론을 가리는 문제는 렌더 담당 확인 대기. |
| `17_경북영신중_1학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q24-solution.plan.json` | 이동 좌표 u=x-40을 가로축 변수로 표시하도록 바꿨다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q6-problem` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q06-problem.plan.json` | 좌표 캔버스를 넓히고 D 이름 라벨의 우선 위치를 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q06-solution.plan.json` | 좌표 캔버스를 넓히고 D 좌표 라벨의 우선 위치를 지정했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q8-solution` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q08-solution.plan.json` | 정사각형 꼭짓점 A, B, C, D의 이름을 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q09-solution.plan.json` | y=2x²+3을 대표 예로 명시하고 일반적인 부호 조건과 구분했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q10-solution` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q10-solution.plan.json` | 해설 그래프의 교점 이름 A, B, C, D를 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q15-problem` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q15-problem.plan.json` | 답을 드러내던 포물선을 제거하고 주어진 꼭짓점 V(2,-3), 점 P(0,5)만 좌표축에 표시했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q17-solution.plan.json` | 사각형 꼭짓점 A, B, C, D의 이름을 추가했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q19-solution.plan.json` | 곡선 식 라벨을 숨기고 a=5/4 경계 예시와 일반 조건 a≥5/4를 캡션에 썼다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `17_경북창포중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q20-solution.plan.json` | 식의 변수를 x로 맞추고 축에 x(s), y(m), x=1초·6.9m를 설명했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `18_연향중_1학기_기말_중2_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중2_유사/q09-solution.plan.json` | 짧은 기차 선분 두 곳의 200m 치수선을 확대 callout으로 옮겨 원래 끝점과 연결했다. | OK / OK | 원래 렌더 오류는 Chrome 측정 대상이라 실제 배치 검수는 렌더 담당 대기. |
| `18_연향중_1학기_기말_중2_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중2_유사/q19-solution.plan.json` | a=13 예시의 분수 하한을 3.5로 표기하고 쓰이지 않는 매개변수 선언을 제거했다. | OK / OK | 원래 라벨 높이는 Chrome 측정 대상이라 실제 배치 검수는 렌더 담당 대기. |
| `18_연향중_1학기_기말_중3_유사-q10-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q10-solution.plan.json` | 시간 0부터 10까지 발사·상승·하강 전체를 보이도록 그래프 창을 넓혔다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `18_연향중_1학기_기말_중3_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q13-solution.plan.json` | 세로 창을 -25까지 넓히고 세로 압축을 적용해 제3·4사분면 가지를 보이게 했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `18_연향중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q20-solution.plan.json` | 가로·세로 축 배율을 같게 하고 정사각형 꼭짓점 A, B, C, D를 표시했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `18_연향중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q23-solution.plan.json` | 조각 다항식 함수 이름과 변수 표기를 m(a)로 바꾸고 실제 식 m(a)=-3a-a²/4를 표시했다. | OK / OK | 모바일 안내 팝업이 결론을 가리는 문제는 렌더 담당 확인 대기. |
| `18_연향중_2학기_기말_중2_유사-q10-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_유사/q10-solution.plan.json` | 원래 풀이 그림과 같은 방향으로 분리한 △ABF·△CBF 비교 패널을 추가하고 대응변·각을 표시했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `18_연향중_2학기_기말_중3_유사-q3-problem` | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중3_유사/q03-problem.plan.json` | 캔버스를 넓히고 P 이름 라벨을 왼쪽 위에 우선 배치하도록 했다. | OK / OK | 원래 P 라벨 오류는 Chrome 측정 대상이라 실제 배치 검수는 렌더 담당 대기. |
| `18_연향중_2학기_기말_중3_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중3_유사/q07-solution.plan.json` | (16-8√3)cm 치수선을 잘못 붙었던 OA에서 제거하고 실제 높이 차 AH에 연결했다. | OK / OK | 실제 화면 렌더 재확인 대기. |
| `18_연향중_2학기_중간_중3_유사-q9-problem` | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_중간_중3_유사/q09-problem.plan.json` | 접근성 설명에 OA·AB·BC·CD·DE의 길이와 A–D의 직각 조건을 적었다. | OK / OK | 실제 화면 및 접근성 설명 확인은 렌더 담당 대기. |
| `18_연향중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_중간_중3_유사/q23-problem.plan.json` | BF=6 치수 위치를 바깥쪽 RIGHT로 옮겨 구하는 FM과 분리했다. | OK / OK | 실제 화면 렌더 재확인 대기. |

## 엔진·렌더 담당 인계

| 문항 키 | plan 경로 | 남은 오류 / 필요한 기능 | 검사 상태 |
| --- | --- | --- | --- |
| `17_경북창포중_1학기_기말_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q10-problem.plan.json` | 정확한 미지 계수 `y=ax²` 포물선과 등간격 교점을 정답값을 대입하지 않고 그릴 기능이 필요하다. 현재 main plan은 계수 1/9와 좌표를 넣어 답을 그림에 노출한다. 올바른 기호 계수 지원 없이는 plan 수정 불가; 현재 plan은 게시 보류를 유지하고 엔진 담당에 요청한다. | 수정본 lint NOT_RUN (기능 부재) |
| `18_동산중_1학기_기말_중3_유사-q26-solution` | `archive/tools/geometry-equation/production/plans/18_동산중_1학기_기말_중3_유사/q26-solution.plan.json` | 모바일 안내 팝업이 풀이 결론을 덮는다. 실제 페이지에서 팝업을 닫고 결론 노출을 확인해야 하므로 plan 미수정. | NOT_RUN (JS/화면 원인) |
| `18_연향중_1학기_기말_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q22-solution.plan.json` | plan caption은 이미 `예: k=-6`과 일반 조건을 명시한다. 학생 해설 화면에 문구가 안 보이는 원인은 JS/렌더 표시 경로 확인이 필요해 plan 미수정. | NOT_RUN (JS/화면 원인) |

## 남은 조치

- 실제 렌더 담당은 이 기록의 35개 수정 plan을 Chromium/학생 화면에서 재확인해야 한다. 특히 원래 `LAYOUT_INVENTORY_INCOMPLETE`·`NUMBER_LINE_LABEL_TOO_LARGE` 실패는 plan-lint가 화면 배치를 측정하지 않으므로 lint `OK`가 렌더 성공을 뜻하지 않는다.
- `17_경북창포중 q10 problem`은 숫자 계수 1/9가 정답을 직접 드러내므로 엔진 기능 전까지 게시 보류를 유지한다.
- `17_경북영신중 q23 solution`의 a축 표기 plan 수정 후에도 모바일 안내 팝업이 결론을 가리는 원인은 남았다.
- 원격 README의 배치 집계와 신규 배치 상태는 원문을 보존하고 배치별 수리 기록만 추가한다.

## 인계 상태

- 학생용 문제 그림에서 주어진 정보·정답 노출 여부를 재검했다. q10 problem의 미지 계수 포물선은 기능 부재로 보류했다.
- lint에서 처리하지 않는 시각 배치·학생 화면·모바일 상태를 `PASS`로 기록하지 않았다.
- 시험지 JS·렌더 코드·자산 수정, Chromium/PNG 검수, main 병합: `NOT_RUN`.
