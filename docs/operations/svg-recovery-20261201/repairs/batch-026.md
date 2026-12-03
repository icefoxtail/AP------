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

## Round2 최신 미해결 판정 (2026-12-03)

- 최신 기준 `origin/main`: `2d44846a5b45f97146cb1b71645dc35493c16475`. #4296 이후 다시 fetch해도 geometry engine, 실제 `AUTHOR_GUIDE.md`, 공식 `plan-lint.cjs`, `docs/agents/visual-svg.md`, 아래 대상 시험 JS에는 추가 변경이 없었다. 실제 AUTHOR_GUIDE SHA-256은 `4097697b1e8b9b359d68a2109cc32a91d58e3da278a2eeeb0663fef46b336a17`.
- 최신 main JS 원문과 발문·보기·정답·해설을 직접 대조했다. 관련 blob: 금당중 `12bb4dcab76bad53076a7a6462404a86be286370`, 신흥중 `a828e94889cde8be38a6a6bb99141019dd5ec6e3`, 팔마중 `5d908f6a7b2242cff54f0c67c64aa8569af40ba2`, 매산중 `a0d0358ab93785396d347d39e4338f8f32788b71`, 왕운중 `a362b40ecbe7f52513a95f4e782ebd6dc8c201b1`, 풍덕중 `bdf7cb8fdb41d811a4eb7013cc2f013935098125`, 연향중 `e285fe9f0f19f9866a5223dd911c935e9594c270`.
- 최신 재렌더 판정의 미해결 8건(실패 3·보류 5)을 처리했다. main 반영 8건과 기존 그림 유지 판정은 건드리지 않았다. 수정 플랜 7개는 공식 main `plan-lint.cjs`의 shallow `7/7 OK` 및 full `7/7 OK` (각 `FAIL 0`, `SKIP 0`, 종료 코드 0). 엔진 기준은 최신 `origin/main` `2d44846a5b45f97146cb1b71645dc35493c16475`. 렌더는 요청 범위에서 제외해 `NOT_RUN`.

| 문항·역할 | 원래 최신 실패·보류 사유 | 수정 내용 / 남은 조치 | shallow / full | 수정 plan 경로 · SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- |
| `21_금당중_1학기_기말_중3_유사 q11 solution` | `LAYOUT_INVENTORY_INCOMPLETE`, unresolved `O-name` | `labelHints`에서 O 이름을 위쪽 왼편으로 이동 | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q11-solution.plan.json` · `05E18C17F11FBB56541F1E09B6CFDBD8E6F90B93AB14A38D4FE7D92CAEE9A178` | 재렌더 대기 |
| `21_신흥중_1학기_기말_중3_유사 q13 solution` | `LAYOUT_INVENTORY_INCOMPLETE`, unresolved `C-coordinates`, `D-coordinates` | A·B 좌표 패널은 유지하고 C·D의 겹치는 그래프 좌표 글자는 빼는 대신 네 꼭짓점의 정확한 좌표를 해설 caption에 모두 보존; 점 이름·정사각형 변은 유지 | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_신흥중_1학기_기말_중3_유사/q13-solution.plan.json` · `3A122D7C53F984BAE6793BD22AF2223B16A78599EC84B4FD9C0F84802398BD5D` | 재렌더 대기 |
| `21_팔마중_1학기_기말_중3_유사 q23 solution` | `LAYOUT_INVENTORY_INCOMPLETE`, unresolved `baseH` | 7cm 밑면 변 라벨에 공식 `labelHints`와 지시선을 지정; 2cm 절단·11cm 세로·12×7cm 밑면은 그대로 유지 | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_팔마중_1학기_기말_중3_유사/q23-solution.plan.json` · `39BA37406486585F5B819815DEADB2F67DFFB15AD4B9031491D1905391DE5F5B` | 재렌더 대기 |
| `21_금당중_1학기_기말_중3_유사 q9 problem` | `LANG_OR_ALT_FAIL` (원 판정에 세부 오류 코드 없음) | 캡션·대체 설명을 달력의 위 날짜 `x−7`, 아래 날짜 `x`, 곱 260의 자연스러운 설명으로 정리; 답 20은 넣지 않음 | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_금당중_1학기_기말_중3_유사/q09-problem.plan.json` · `540B60197780F4193F9DB78375FFAC28A793B9750A185E28E2FE6538FD747D7C` | 재렌더 대기 |
| `21_매산중_1학기_기말_중3_유사 q9 solution` | `LANG_OR_ALT_FAIL` (원 판정에 세부 오류 코드 없음) | caption을 조건을 만족하는 도로 폭 4m로 간결하게 고치고 대체 설명은 그림의 16m·12m·x·96m² 표지만 묘사 | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_매산중_1학기_기말_중3_유사/q09-solution.plan.json` · `86D2846B32634EE12CE28792FAD7B4C307C67C7ABEC8875BED3D229A66E26BB3` | 재렌더 대기 |
| `21_왕운중_1학기_기말_중3_유사 q19 solution` | 200m 교점 A·B와 2–8초 구간이 그래프에서 좁게 보여 구간이 불명확; 원 판정은 해설 수식의 화면 줄바꿈 붕괴도 보고 | 창을 `t=0…12`, `y=0…260`으로 지정하고 2·8초, 120m 눈금을 표시해 구간을 펼침. 최신 main 해설 본문의 수식 화면 조판 교정/확인은 이 플랜 작업에 포함하지 않아 문항은 게시 보류 | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_왕운중_1학기_기말_중3_유사/q19-solution.plan.json` · `09076FD77E9FC7CDFDC71088323FD088D8B20864AD0966E3FE281B14E3443A93` | 재렌더 대기; 본문 조판 후속 보류 |
| `21_풍덕중_1학기_기말_중3_유사 q19 problem` | `HOLD`: 주어진 점 C(5,0)의 이름이 그래프에서 빠짐 | C 좌표 패널 계약은 유지하고 `C-name` 위치 힌트를 추가 | PASS / PASS | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/q19-problem.plan.json` · `437309D0FC421AFF3DA53B18BAC93C021AE8E25088143CA87103F7D5F97D6535` | 재렌더 대기 |
| `21_연향중_1학기_기말_중3_유사 q18 problem` | `HOLD`: 삼각형·포물선이 작고 B 이름도 빠짐. 최신 main 발문·선택지·정답에서 A는 정답 좌표 `(2,12)`임을 확인했는데 현행 plan도 문제 그림에 A를 정확히 `(2,12)`에 두어 답을 드러냄 | 계획은 수정하지 않음. 필요한 엔진 기능과 근거를 `engine-upgrade-candidates-20261203.md`에 등록. 현재 plan lint `NOT_RUN` | NOT_RUN / NOT_RUN | `archive/tools/geometry-equation/production/plans/21_연향중_1학기_기말_중3_유사/q18-problem.plan.json` · 기존본 유지, SHA 기록 생략 | 보류 · 엔진 후보 |

- 플랜 상태는 7건 모두 `재렌더 대기`(shallow/full 통과)다. 문항 게시상 후속 보류 2건은 q18 problem의 엔진 기능 공백과 q19 solution의 해설 본문 화면 조판 확인이다. Chromium 재렌더 및 PNG 확인은 `NOT_RUN`.

- 신흥 q13 solution: 네 좌표를 그림에서도 보존하는 plan SHA-256 `b69527f53d56f1020779d68b984f0a5e803af99b1e01316b33c59aa64a3aa63f`; SHARED overlay의 D는 곡선 밖이어서 requiredPoints PANEL 미지원, 네 점 지시선 대안 적용. 5b9 shallow/full PASS, 학생 화면 소유·가독성 검수 대기.

## 운영 병합 #4307

독립 화면 검수 APPROVE, merge `7f43954400c6705d8b36e49b8ad3ba37d4f9a1d0`. 배포 결과 별도 확인.

- `21_매산중_1학기_기말_중3_유사-q9-solution`: plan SHA-256 `86d2846b32634ee12ce28792fad7b4c307c67c7abec8875bed3d229a66e26bb3`; SVG SHA-256 `919c4a2a339d67edd9d75bc7de8bea0a40b89e37baeaa4c3f9494305ce7f507b`.

## Fourth 967 실렌더 실패 후 재수리 (2026-12-04)

현 967139ee1d 공식 shallow/full lint 각 PASS, 폰트 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`. 결과는 실제 compose·학생 화면 재검 대기이며 lint만으로 성공이 아니다.

- `21_금당중_1학기_기말_중3_유사-q11-solution`: 최신 plan SHA-256 `8724035582b9b37c32f721cd36f601a00c8ce0b66810e6640a2210058c89cd82`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_팔마중_1학기_기말_중3_유사-q23-solution`: 최신 plan SHA-256 `8e4c602ccaa8c2f6c741edcfd9310c4fe47be1750418c8f1a0b7338a9908794d`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_풍덕중_1학기_기말_중3_유사-q19-problem`: 최신 plan SHA-256 `8e3cee2ab8db8914a1ff4e364be4af5d1336386f347b357813a169d1a3070953`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_신흥중_1학기_기말_중3_유사-q13-solution`: 최신 plan SHA-256 `eb6f5269a006d9682e53687ea958b889dfe5d6d3a0ae7ca4b1912d1b58367e31`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.

- 신흥 q13은 SHARED overlay 점 네 개 전체를 requiredPoints PANEL로 올릴 공식 계약이 없어 이름은 그림에, 정확 좌표는 caption에 보존. 실제 caption과 소유 확인 필요.

## 운영 병합 #4314

문제 역할 preflight 및 독립 화면 검수 확인, merge `e8c6c97419a1e7abbce9fa41aa19c5b3f327fe72`. 배포 결과 별도 확인.

- `21_금당중_1학기_기말_중3_유사-q9-problem`: plan SHA-256 `540b60197780f4193f9db78375ffac28a793b9750a185e28e2fe6538fd747d7c`; SVG SHA-256 `08230deeac3c305d4b55b54391952ef080c15633dbd2f642a7911cb58aa4037d`.

## 2026-12-04 운영 반영 #4317

- `archive/exams/similar/middle/m3/1final/21_신흥중_1학기_기말_중3_유사.js`, q13 `solution`: plan SHA-256 `eb6f5269a006d9682e53687ea958b889dfe5d6d3a0ae7ca4b1912d1b58367e31`; SVG SHA-256 `cddb164e61a78ee312439dc259db0d3473014b0ed6aa608adc3362c509887c67`.
- PR #4317 merge `6890878426b37a3e35dc03c7c59fbb62637583f0`. CI·학생 배포 결과는 별도 확인 대상.
