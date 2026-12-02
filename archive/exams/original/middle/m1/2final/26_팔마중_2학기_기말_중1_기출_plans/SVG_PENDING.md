# 2026 팔마중 중1 2학기 기말 — P/S 48축 SVG 후속 장부 (Stage 5)

- 범위: 객관식 1~20, 서술형 21~24, **P 24축 + S 24축 = 48축**.
- 판정 정본: [`05_stage5_svg_audit.json`](./05_stage5_svg_audit.json) (48축의 개별 교육적 이유 포함).
- 원본 JS: `archive/exams/original/middle/m1/2final/26_팔마중_2학기_기말_중1_기출.js`.
- 실제 제작용 plan 위치: `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_기말_중1_기출/`.
- 본 단계 종료: **plan 작성만**. 새 SVG 0, PNG 렌더 0, JS의 `solutionImage` 연결 0, 학생 화면/A4 검수 0.

## P축 감사 (24/24)

원본 PNG는 2, 3, 6, 7, 8, 9, 10, 11, 12, 17, 19, 20, 21, 22번 **14개**를 그대로 보존한다. 문제 그림의 점·선·호·치수·음영이 문제 이해에 필요하지만 이미 실제 PNG에 존재하므로 **새 SVG 교체 plan은 불필요**하다. 14개 PNG가 현재 연결된 사실과 화면에서 정확히 보이는지는 다른 단계의 실물 검수 대상이다.

AP Table Engine은 14, 15, 16, 18, 24번 **5개**를 보존한다. 그림이 없는 1, 4, 5, 13, 23번은 발문·보기만으로 문제가 성립한다. 따라서 **P축 새 제작용 plan 0개**다.

20번의 찢어진 그래프는 보이는 수치와 지문만 사용한다. 숨은 도수분포다각형 선, 찢어진 격자 눈금, 중간 점·값을 어떠한 P/S plan에서도 임의 복원하지 않는다. 원래 PNG의 찢어진 상태가 문제 조건이다.

## S축 감사 (24/24)

| 문항 | 해설 시각정보의 역할 | 제작용 plan | shallow | full | 후속 단계 |
| --- | --- | --- | --- | --- | --- |
| 1 | 육각기둥의 면 2+6 구분 | `q01-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 2 | 평행·이등변 각 30°→120°와 호의 비 | `q02-solution.plan.json` | PASS | ENV_BLOCKED | FONT→FULL→RENDER |
| 3 | 정육각형 내부 120° 부채꼴 | `q03-solution.plan.json` | PASS | ENV_BLOCKED | FONT→FULL→RENDER |
| 5 | 원뿔의 축단면이 이등변삼각형 | `q05-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 6 | 회전체 원기둥의 반지름·높이 | `q06-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 7 | 정사각형에서 렌즈 영역 빼기 | `q07-solution.plan.json` | PASS | ENV_BLOCKED | FONT→FULL→RENDER |
| 8 | 삼각뿔 G-BCD의 밑면·높이 | `q08-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 9 | 옆면 삼각형의 높이 14cm | `q09-solution.plan.json` | PASS | ENV_BLOCKED | FONT→FULL→RENDER |
| 10 | 구의 곡면 3/4 + 반원 절단면 2 | `q10-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 11 | 공 세 개와 원기둥 빈 공간 | `q11-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 12 | 중심 궤적: 직선 셋 + 120° 호 셋 | `q12-solution.plan.json` | PASS | ENV_BLOCKED | FONT→FULL→RENDER |
| 17 | 히스토그램 40km 이상 세 계급 강조 | `q17-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 21 | 원뿔 전개도의 호와 밑면 둘레 대응 | `q21-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |
| 22 | 원뿔 물과 원기둥 물기둥의 부피 보존 | `q22-solution.plan.json` | PASS | PASS | RENDER_NOT_RUN |

S축 면제 10개: **4, 13, 14, 15, 16, 18, 19, 20, 23, 24번**. 해당 문항마다 면제 사유는 JSON 장부에 있다. 기존 표나 그래프를 그대로 반복하는 그림, 숫자 계산만 다시 적는 그림은 교육적 이득이 부족하다. 19번은 상대도수 두 다각형을 이미 원본 PNG로 비교하고 작은칠판이 0.20+0.05를 명시한다. 20번은 파손 영역의 복원 위험이 있어 SVG에서 제외한다.

## 검사 진실값

- **공식 shallow**: `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <14개 각 plan 경로>` → **14/14 PASS**.
- **공식 full**: 같은 명령에서 `--shallow` 제외 → **9/14 PASS**, **5/14 ENV_BLOCKED** (`q02, q03, q07, q09, q12`; `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf` 없음). 별도 글꼴로 검사 기준을 바꿔 PASS로 표기하지 않는다.
- JSON parse / 공식 capability & schema / sourceQuote 대조: plan 14개에서 sourceQuote를 지원하는 13개는 현행 JS 문장과 정확히 일치. 통계 capability q17은 공식 허용 필드에 `sourceQuote`가 없어 출처 문장은 장부/`sourceConditions`에 기록했다.
- **DRAWN_FEATURE_PARITY**: 원문 대조 기반 plan 필드 정적 검토까지. 실제 SVG 출력 속 호·음영·표식·치수가 그려졌다는 주장은 **NOT_RUN**.
- SVG 파일 렌더, 결과 PNG 열람, 아카이브 학생 화면·모바일·A4 검수, `solutionImage` 게시 연결: 모두 **NOT_RUN (사용자 지정 다음 단계)**.
- 본 Stage 5에서 기존 JS·14개 PNG·5개 표·정답·작은칠판·메타·4-slot을 수정하지 않았다.

## Codex 렌더·마감 단계 인계

1. 이 시험지의 `SVG_PENDING.md`, `05_stage5_svg_audit.json`, 14개 `qNN-solution.plan.json`과 **현재 체크아웃의** `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `production/AUTHOR_GUIDE.md`를 읽는다.
2. 기계 검사 환경에 공식 `NotoSansKR.ttf`와 필요한 Python/MathJax/Chromium 의존성을 준비한다. 평면 5개는 **full lint를 다시 실행**하고 실패하면 plan 및 필요한 경우 공통 엔진 기능을 고친다. 나머지 9개도 렌더 단계의 정적·레이아웃 검사는 재확인한다.
3. `sourceConditions[].mappedTo`에 적힌 **실제 그리는 필드**가 원본 및 현재 JS의 각 관계·각도·치수·호·음영·그래프 도수와 일치하는지 원문-필드 대조한다. 특히 `q02` 반원/평행, `q03` 부채꼴, `q07` 렌즈 외부 음영, `q08` G-BCD 절단면, `q12` 3개의 외각 원호, `q21` 전개도, `q22` 물기둥만의 모델을 집중 검수한다.
4. 공식 엔진으로만 SVG를 렌더하고 독립 관측기 결과·렌더 영수증을 얻는다. 손제작 SVG, PNG 모방·임의 복구, 원본 문제 PNG 무단 교체는 하지 않는다.
5. SVG→PNG 표본을 **실제로 직접 보고** 겹침·라벨·분해색·외곽선·A4·휴대폰 390px의 가독성을 원본·학생 해설과 대조한다. 틀린 치수·보이지 않는 표식·절단면 구조는 엔진 plan 또는 엔진을 수정해 재렌더한다.
6. 검수된 **S축 14개만** 학생용 `solutionImage`에 연결한다. P축은 기존 PNG 14개와 AP 표 5개를 유지한다. 20번 손상된 그래프의 안 보이는 곳을 만들지 않는다. `image`, 발문·보기·배점·정답·작은칠판·메타·4-slot을 보존하고 변경 영향 검사를 수행한다.
7. 공식 렌더 결과(ARCHIVE_BOUND 등), 시각검수, SVG 언어/접근성 검사, JS·표·이미지 연결 검사, 원격 HEAD/blob·main 충돌 확인을 각기 기록한다. Draft PR #4099의 후속 커밋으로 저장하고 사용자가 지정하지 않은 `main` 병합·배포는 하지 않는다.
