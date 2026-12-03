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

## 2026-12-03 최신 판정 후속 수리

- 최신 기준: `origin/main` `fa85e702f4872a74d885af964ecd089828c8e33a`. 대상 발문·보기·정답·해설은 이 판본의 시험지 JS에서 다시 확인했다. 최신 `peer-i-b034-rerender-final-20261203.md`의 렌더 실패 11건, 보류 중 plan 수정 가능 4건, 그리고 기존 엔진 보류였던 q10-problem을 처리했다.
- 공식 검사: 최신 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`. shallow `16/16 OK`, full `16/16 OK`. 아래 수정 행은 각각 `OK / OK`, `재렌더 대기`다. full lint 첫 호출은 lint worktree에 폰트가 없어 경로 오류로 끝났고, 공유 폰트·모듈 경로로 다시 실행한 결과를 기록했다.
- 이번 16개 외에 앞선 35개 plan은 기존 lint 기록을 유지했고 이번에 다시 실행하지 않았다. 렌더·PNG·학생 화면·JS 및 문항 본문·엔진 변경·main 병합은 `NOT_RUN`이다.
- **기존 엔진 hold 정정:** q10-problem은 현재 실제 파일이 시험지 `*_plans` 경로에 있었다. 공식 plan으로 바꾸고 미지 계수 포물선을 문제 그림에서 생략해 엔진 기능 의존성과 정답 노출을 없앴다. 다만 최신 JS q10에는 `image` 필드가 없으므로 본문 자산 연결은 계속 보류한다.

| 문항·역할 | 원래 실패/보류 사유 | 수정 내용 | shallow / full | 수정 plan 경로 | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `17_경북대도중 q09 solution` | `EQUAL_UNIT_SCALE_MISMATCH` | 한 곡선에 적합한 `piecewise-polynomial`로 전환하고 축척 y=1/20 적용; 식·V(3,105) 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q09-solution.plan.json` | `f07367f88d3763034faef261f538f2e251a76bb7a6368c6d789f217f7a55f54c` |
| `17_경북대도중 q11 solution` | `LAYOUT_INVENTORY_INCOMPLETE:curve-f-equation` | 긴 식 라벨을 `f(x)`로 줄이고 정확한 식은 캡션에 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북대도중_1학기_기말_중3_유사/q11-solution.plan.json` | `cb4eb90e4ea9dd908aa8aef634df421c00689dd50efa16de505bbf1fff453312` |
| `17_경북영신중 q18 solution` | `MEASURED_OWNER_LAYOUT_VORONOI_BOX_FAIL:A-name` | 겹친 V/A 점 중복을 없애 꼭짓점 A를 한 번만 표시; A·B·C 이름과 면적 관계 보존 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q18-solution.plan.json` | `52b22cb03ccfda689e246c72677231cf4c53763fb98092394eb6373cbc850881` |
| `17_경북영신중 q22 solution` | `LAYOUT_INVENTORY_INCOMPLETE:curve-g-equation` | 두 번째 식 라벨을 `g(x)`로 줄이고 전체 식은 캡션에 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q22-solution.plan.json` | `15b9f7b9240755d49a34529f987a16b0e6e8dd9bb81e4c09aebe5fe4f2925cc0` |
| `17_경북영신중 q08 solution` | t=0·8에서 h=0인데 그림의 시작·끝이 축에서 떠 보임 | 운동 구간을 닫힌 [0,8]로 설정하고 y축·x축을 0에서 시작; t=8 눈금 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q08-solution.plan.json` | `da01adf961e57f03bc6b3d0c44757863960b98e1aa012082d2dafdacb9363197` |
| `17_경북창포중 q06 problem` | `LAYOUT_INVENTORY_INCOMPLETE:D-name`; 정답 계수 곡선 노출 | 미지 곡선 y=ax²·y=bx² 제거, 주어진 y=x²·y=16과 A–D 등분점만 남김 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q06-problem.plan.json` | `4f12fbe35d19c0b00806a7deab5d94762235bed1f979abc616a6d6d336dba1e8` |
| `17_경북창포중 q06 solution` | `LAYOUT_INVENTORY_INCOMPLETE:D-coordinates` | A·B·C 좌표는 그림에 두고 D 이름만 표시; D(1,16)·a=4·b=16은 해설 캡션·대체 텍스트에 기록 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q06-solution.plan.json` | `0dce7cafc9dafaf34033ca5a667e2d021a1f34a861666106e11e206745fca197` |
| `17_경북창포중 q10 solution` | y=9 바깥 교점 ±9를 x절편으로 잘못 부름 | y=9의 실제 교점과 두 포물선의 x절편 0을 캡션·대체 텍스트에 정정 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q10-solution.plan.json` | `19d7829a57696c72de2e4f35ca413099a20d13eba004918d872b309772d6d23c` |
| `17_경북창포중 q19 solution` | `LAYOUT_INVENTORY_INCOMPLETE:curve-f-equation` | 긴 포물선 식 라벨을 `f(x)`로 줄이고 일반식·조건은 캡션에 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q19-solution.plan.json` | `14ca0aa0317ac57029fbed767eb2560cb47a4e7324cc47b967848bda5d403383` |
| `17_경북창포중 q20 solution` | 착지 뒤에도 포물선이 음의 높이까지 이어짐 | 정확한 양의 착지근 x=1+√3381/49에서 곡선 종료; 최고점 V(1,6.9) 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q20-solution.plan.json` | `c1026727c038b0f85a728069d37bbe164a2f0419ece5580a28f909c72db83436` |
| `18_연향중 1학기 기말 중2 q09 solution` | `LAYOUT_INVENTORY_INCOMPLETE:dBridge-label,E-name` | E 이름을 명시하고 400m 다리 치수선은 위쪽, 600m 전체 치수선은 아래쪽으로 분리 | OK / OK | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중2_유사/q09-solution.plan.json` | `35deb45c8ea8e1c413cadefb401cd80ab62e104708744a57a6e1f1bd66da83d0` |
| `18_연향중 1학기 기말 중3 q23 solution` | `AXIS_FOLD_TOO_CLOSE:axis-x` | 세로 창 하한을 −2에서 −5로 넓혀 x축 아래 여백 확보 | OK / OK | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q23-solution.plan.json` | `133952f381821b184e5e0015b33775307040e42e20f44523a427a4cb36b7487f` |
| `18_연향중 2학기 기말 중2 q10 solution` | `COMPOSITE_PANEL_NOT_COMPOSED:PANEL_1:dCB-label` | 15cm 치수선을 ABOVE·offset 40으로 옮기고 패널 캔버스를 조정 | OK / OK | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_유사/q10-solution.plan.json` | `abda3d80fd7ee394d4dc1acb4a775829c7c5a102a15d660465ae5f7e77e760f7` |
| `18_연향중 2학기 기말 중3 q03 problem` | `LAYOUT_INVENTORY_INCOMPLETE:P-name` | P 이름 유지, below-right 우선 위치와 20px nudge 지정 | OK / OK | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중3_유사/q03-problem.plan.json` | `817ddc0681e4e923f68add20c6ecf7488be3e3372b517d815d2580c006f5430b` |
| `18_연향중 2학기 중간 중3 q09 problem` | alt가 실제 직각 표시와 달리 ABC·BCD·CDE를 직각이라고 설명 | 캡션·대체 텍스트를 실제 ∠OAB·∠OBC·∠OCD·∠ODE로 정정; 길이 3·3·4·5·6 유지 | OK / OK | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_중간_중3_유사/q09-problem.plan.json` | `5883aff57819870855d35be3b66eac09eee0490370150a4bddb56e1bfa4b9bd3` |
| `17_경북창포중 q10 problem` | 엔진 미지원과 정답 노출: 레거시 plan이 y=(1/9)x² 및 A–D 수치 좌표 표시 | 시험지 `*_plans`의 최신 plan을 공식 multi-curve로 바꾸고 주어진 y=x²·y=9·등간격 A–D만 표시; 미지 곡선·a 값은 그림·대체 텍스트에서 제외 | OK / OK | `archive/exams/similar/middle/m3/1final/17_경북창포중_1학기_기말_중3_유사_plans/q10-problem.plan.json` | `fb294a094cb48e1c261327615c4758d88cf9039bf7cad062ada99e99c9e8d17b` |

## 남은 보류

| 문항·역할 | 원래 최신 사유 | 필요한 후속·근거 | 현재 plan 경로 / lint |
| --- | --- | --- | --- |
| `17_경북영신중 q23 solution` | `LANG_OR_ALT_FAIL`, peer 보고에 세부 진단 없음 | plan 설명은 m(a)=−(a+6)²/4+9, V(−6,9)로 최신 풀이와 일치. 실패 payload가 없어 추측 수정하지 않고 rendered alt/language 데이터와 JS/렌더 출력을 대조해야 함 | `archive/tools/geometry-equation/production/plans/17_경북영신중_1학기_기말_중3_유사/q23-solution.plan.json` / NOT_RUN (미수정) |
| `17_경북창포중 q09 solution` | 두 너비에서 `Alternate text differs`로 capture 실패 | 실제 학생 alt와 기대 alt 비교 자료가 없어 plan 수정 근거가 없음; 두 폭에서 caption/alt 생성 경로를 대조해야 함 | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q09-solution.plan.json` / NOT_RUN (미수정) |
| `17_경북창포중 q15 problem` | ref-impact hold: plan은 포물선·꼭짓점·주어진 점을 보이나 후보 자산은 축·두 점만 표시 | 최신 main q15 발문은 “오른쪽 그림”을 요구하지만 questionBank 항목에 image 필드가 없음. 정확한 포물선 자산 연결을 문항 JS에서 해야 함 | `archive/tools/geometry-equation/production/plans/17_경북창포중_1학기_기말_중3_유사/q15-problem.plan.json` / NOT_RUN (미수정) |
| `18_연향중 1학기 기말 중3 q10 solution` | 학생 화면에는 120m 부근의 작은 꼭대기만 보이고 출발·하강 곡선이 안 보임 | 현재 plan은 x=0..10, y=0..130 및 h=50x−5x² 전체 구간을 포함한다. 최신 main JS에 image/solutionImage 필드가 없어 실제 연결·화면 경로 확인과 캡처가 필요 | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q10-solution.plan.json` / NOT_RUN (미수정) |
| `18_연향중 1학기 기말 중3 q13 solution` | 화면에서 곡선이 x축 바로 아래 잘려 제3·4사분면 가지가 안 보임 | 현재 plan viewport는 y=−25..10으로 핵심 가지를 포함한다. 최신 main JS에 image/solutionImage 필드가 없어 실제 연결·화면 경로 확인이 필요 | `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q13-solution.plan.json` / NOT_RUN (미수정) |
| `17_경북창포중 q10 problem` | 기존 엔진 보류는 새 plan으로 해소됐지만 최신 JS q10 발문에 `image` 필드가 없음 | 문항 JS의 문제 그림 연결이 필요하다. plan은 lint 통과로 재렌더 대기지만 게시 전 본문 연결 및 실화면 검수가 필요 | `archive/exams/similar/middle/m3/1final/17_경북창포중_1학기_기말_중3_유사_plans/q10-problem.plan.json` / OK / OK |
| `18_동산중 q26 solution` | 기존 batch-034 판정: 모바일 안내 팝업이 풀이 결론을 가림 | plan/화면 UI 수정 또는 팝업을 닫은 뒤 학생 결론 노출 확인 필요. 기존 장부 production plan 경로는 현 checkout에서 찾지 못함 | 기존 경로 `archive/tools/geometry-equation/production/plans/18_동산중_1학기_기말_중3_유사/q26-solution.plan.json` (현 checkout 없음) / NOT_RUN |
| `18_연향중 1학기 기말 중3 q22 solution` | 기존 batch-034 판정: plan caption은 예시·일반 조건을 갖췄으나 학생 화면에 안 보임 | caption 내용은 정확하므로 최신 JS/렌더의 표시 경로 확인 필요. 기존 장부 plan 경로는 현 checkout에서 찾지 못함 | 기존 경로 `archive/tools/geometry-equation/production/plans/18_연향중_1학기_기말_중3_유사/q22-solution.plan.json` (현 checkout 없음) / NOT_RUN |

- 이 배치의 현행 집계: plan 수정 16건, shallow/full 각각 16/16 통과, 후속 보류 8건. 16개 pass plan은 모두 `재렌더 대기`이며 q10-problem은 문항 JS 그림 참조도 필요하다. 렌더·JS·엔진·학생 화면 확인 및 main 병합은 `NOT_RUN`.
### 후속 수리 후보 (2026-12-03)

- `17_경북창포중_1학기_기말_중3_유사-q6-solution`: 가로 축척을 2배로 하여 점 이름 간격 확대; 값과 가로 비율 보존. plan SHA-256 `fd87091c6f33879e10247c832b06d603e5c1dd3c8ff216f41e42b93141267883`.
- `18_연향중_1학기_기말_중3_유사-q23-solution`: axisFold false로 축 접기 제거, 꼭짓점과 눈금 유지. plan SHA-256 `9d497b2ca56f5e3f0f07f4cb9fc8124e1ca5eb497302178d3a0987bd502153f7`.
- 5b9d259f 공식 shallow/full 각 7/7 OK. 재렌더·두 크기 학생 화면 및 점 이름 소유 확인 NOT_RUN.
- 18 연향 2기말 q3 문제: P 이름 미배치에 정사각형 네 기준점을 90° 강체 회전해 각·호·수선 관계 보존(4/4 좌표 대조), 답은 미표기. SHA-256 `5ca5091cd956199f12b1251e51c0401b7ea67a96581deb6e34691f1da1b05225`.
- 17 경북대도 q9 해설: 독립 화면 검수에서 정상 입력 domain [0,6]이 piecewise OVERVIEW 단계에서 약 [2.553,3.447]로 바뀌어 포물선이 꼭짓점의 짧은 조각만 보였다. 같은 식·시간축·V(3,105)를 공식 multi-curve plan의 [0,6] 구간으로 재구성했다. SHA-256 `66bb38edc68c5681c75b4e3316fbb54bf1b7cdd80fd49542e2d8c419f058fde9`, 5b9d259f 공식 shallow/full 각 1/1 OK. 실제 상승·하강 곡선 및 점 위치 화면 재검 NOT_RUN.

### #4296 운영 반영 확인 (2026-12-03)

- PR #4296 merge `71f9589cabb2e5918a8aed9f33841f115ea63fae`; 출고 영수증의 승인 plan·SVG SHA-256을 기록한다. CI·배포는 별도 확인.
- `18_연향중_2학기_기말_중2_유사-q10-solution`: plan `abda3d80fd7ee394d4dc1acb4a775829c7c5a102a15d660465ae5f7e77e760f7`; SVG `ab429d7b07484fdc4d43d2808f42ee883aaa1dec3be657ed9e020a7272a0ebd6`.

## 추가 재수리와 독립 화면 지적 (2026-12-03)

공식 5b9d259f shallow/full lint PASS. 렌더·학생 화면은 대기 중이며 실제 결과로 갱신한다. plan commit `fc1f310ec0`.

- `17_경북창포중_1학기_기말_중3_유사-q06-solution`: blob `32011a19f138fe1d2fda14ac7c016fa2b54428a8`, SHA-256 `9b8fa333e7463cfba5a3f0c108ace911d040cf0b10e484563d7e4d178b08b88c`. 재렌더 대기.
- `18_연향중_1학기_기말_중3_유사-q23-solution`: blob `ef8b163208f3b039fe50f4386596f73239a1730a`, SHA-256 `c506c5467fd3b6895587b1258ce1c993143072cebbbe904e063639f9c7155c3d`. 재렌더 대기.

- `18_연향중_1학기_기말_중3_유사-q23-solution`: 좁은 꼭짓점 호만 보인 기존 화면 HOLD를 반영해 근 사이 전체 곡선을 표시하도록 변경. 실제 재렌더·독립 화면 확인 대기.

## 운영 병합 #4299

독립 화면 검수 APPROVE, merge `babf027ba121b78058c220246ac879027630424a`. 배포 결과 별도 확인.

- `17_경북영신중_1학기_기말_중3_유사-q8-solution`: plan SHA-256 `da01adf961e57f03bc6b3d0c44757863960b98e1aa012082d2dafdacb9363197`; SVG SHA-256 `ee758a4a79207c2c0e817e9f5d50fbe3efb58952c85ce59c76229e31d6f24726`.
- `17_경북영신중_1학기_기말_중3_유사-q18-solution`: plan SHA-256 `52b22cb03ccfda689e246c72677231cf4c53763fb98092394eb6373cbc850881`; SVG SHA-256 `11a5e39bf0a1a14594708b04cde9b5d5ccb49289e9cf41d323bb0b5be63f9429`.
- `17_경북영신중_1학기_기말_중3_유사-q22-solution`: plan SHA-256 `15b9f7b9240755d49a34529f987a16b0e6e8dd9bb81e4c09aebe5fe4f2925cc0`; SVG SHA-256 `c1a5259904d1d2abc5de49ce643619c8607694d1ae9c9d41cf7dd61089829ffc`.
- `17_경북창포중_1학기_기말_중3_유사-q10-solution`: plan SHA-256 `19d7829a57696c72de2e4f35ca413099a20d13eba004918d872b309772d6d23c`; SVG SHA-256 `59e706942ee961aa1c9a80f3ebe7fa10c5fffc6da8005c1c3fe7e4c3bea564f5`.
- `17_경북창포중_1학기_기말_중3_유사-q19-solution`: plan SHA-256 `14ca0aa0317ac57029fbed767eb2560cb47a4e7324cc47b967848bda5d403383`; SVG SHA-256 `2972c4ec2eb2a334fdb3c0cabb75f42a87af981b0ea1030137f13ebce71eda88`.
- `17_경북창포중_1학기_기말_중3_유사-q20-solution`: plan SHA-256 `c1026727c038b0f85a728069d37bbe164a2f0419ece5580a28f909c72db83436`; SVG SHA-256 `bc2d52bd1daf9584f87b5bbd868e36827269531e9387f28fcc676989736ae64a`.
- `18_연향중_1학기_기말_중2_유사-q9-solution`: plan SHA-256 `35deb45c8ea8e1c413cadefb401cd80ab62e104708744a57a6e1f1bd66da83d0`; SVG SHA-256 `5f62fa5044669a328abd49b9879b07df268267b4ebf1025a846ba13cd031a476`.

## 운영 병합 #4308

독립 화면 검수 APPROVE, merge `d246e02bd857f2414cdf4be541fb043e2faaf118`. 배포 결과 별도 확인.

- `18_연향중_1학기_기말_중3_유사-q23-solution`: plan SHA-256 `c506c5467fd3b6895587b1258ce1c993143072cebbbe904e063639f9c7155c3d`; SVG SHA-256 `212415138ae86866321c1431c8ac304d81b9080c03ddb4e965d01b2e2e48c1f0`.

## Fourth 마지막 실패 재수리 (2026-12-04)

967 공식 shallow/full PASS, 실제 재렌더·점 이름 소유 검수 대기.

- `17_경북창포중_1학기_기말_중3_유사-q6-solution` plan SHA-256 `308c78123e23a4aeb669adefc6ee32d756d47f9d81b172a801332bd566170707`.

## 운영 병합 #4309

독립 화면 검수 APPROVE, merge `f5ce180af0e62007b4be4023564cc125d8fcab7c`. 배포 결과 별도 확인.

- `17_경북대도중_1학기_기말_중3_유사-q11-solution`: plan SHA-256 `cb4eb90e4ea9dd908aa8aef634df421c00689dd50efa16de505bbf1fff453312`; SVG SHA-256 `d8152b8fd15fb9a58264dba47e820666544c72d3ae1de6fa8dba5a5fb6b8fdaf`.
