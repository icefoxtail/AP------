# 고1 2022 매산고·매산여고 1학기 기말 기출 SVG production plan 감사 (2026-11-30)

## 범위·선정·변경 경계

- 요청 모드 **PLAN_ONLY**, 고1 기출 시험지 **정확히 두 건**: `archive/exams/original/high/h1/1final/22_매산고_1학기_기말_고1_기출.js`(20문항)와 `22_매산여고_1학기_기말_고1_기출.js`(22문항). 두 JS의 교육과정 `standardCourse`는 수학(상), 원본·보기·답·해설·이미지 참조는 그대로 보존한다.
- 착수 fresh 원격 `main` SHA: `6545874753a8d6ff28d84093b7742213d702c0ca`. 이전 PR #3801의 2022 강남여고·금당고, PR #3796의 2026 팔마고·효천고는 재작업하지 않는다.
- 열린 PR `140/140`의 제목·본문 및 **PR별 실제 변경 파일 목록 140/140건** 조회. 대상 두 JS, 공식 plan 폴더, 연결 자산 폴더, 새 감사 문서와 직접 경로 충돌 **0**. 열린 PR은 시작 시점의 목록이며 이후 병합 시점 재확인 대상이다.
- 이번 두 stem의 기존 공식 `production/plans/<stem>/` 디렉터리와 완료 감사서가 모두 **0**임을 최신 트리·운영 감사 파일명에서 확인. 새 plan이 실제 도움이 되는 축만 만든다.
- 현행 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, 실제 `production/AUTHOR_GUIDE.md`의 typed scalar·sourceConditions·접근성·capability 계약을 읽고 적용. Windows 로컬 큐 접근 **0**.
- 변경 범위는 **공식 plan JSON 1개 + 시험지별 VISUAL_AUDIT.md 2개 + 이 운영 감사서 1개 = 4파일**뿐. 새/기존 JS·SVG·PNG·엔진·다른 라인 변경 **0**.

## 전 문항 P/S 감사·독립 수학 검산

| 시험지 | qid | P REQUIRED(기존 PNG) | P EXEMPT | S BENEFICIAL(기존 SVG) | S BENEFICIAL(신규 plan) | S EXEMPT | 공식 신규 plan |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2022 매산고 | 20 | 3 | 17 | 18 | 0 | 2 | 0 |
| 2022 매산여고 | 22 | 1 | 21 | 19 | 1 | 2 | 1 |
| **합계** | **42** | **4** | **38** | **37** | **1** | **4** | **1** |

- **42문항 × P/S 2축 = 84/84축 독립 판정**. 근거 없는 그림 추가와 P축 정답 선공개를 배제. `ENGINE_CAPABILITY_PENDING` **0**, 축 미판정 **0**, `EXEMPT` 문서와 실행형 plan 혼동 **0**.
- 문항별 수학 대입·경계 경우 검산과 두 축의 분리된 판단: [매산고 상세 20행](../../archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고1_기출/VISUAL_AUDIT.md), [매산여고 상세 22행](../../archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_기출/VISUAL_AUDIT.md).
- 기존 학생용 직접 참조 **41/41 파일 존재**: 매산고 P PNG **3**·S SVG **18**, 매산여고 P PNG **1**·S SVG **19**. 네 PNG의 원래 곡선·직각·선분·좌표를 실제 픽셀로 각각 확인했고, SVG 37개는 정적 XML 도형·`<title>`·해설 역할을 검토했다. *이번 41건은 실물 재렌더·학생 화면 검수의 PASS가 아니다.*
- 기존 접근성 잔여: 문제 PNG 4건은 JS의 `imageAlt`/`imageCaption`이 빈 값; 매산고 S q11과 매산여고 S q01 SVG에는 루트 `<title>`/`<desc>` 없음. 매산고 S q11은 `solutionImageCaption`도 없음. 기존 학생 JS의 S `solutionImageAlt` 자체는 37/37 존재. **개선 후속 6축(중복 q11 포함), 기존 자료 변경은 금지 범위이므로 이번 PR에서 수행하지 않음.**

## 신규 제작용 공식 plan — 매산여고 q02 해설

- 경로: `archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_기출/q02-solution.plan.json`.
- `construction-spike-v1 / SOURCE_COORDINATE_AXES_v1`의 `SOURCE_LINE` 두 개와 계산된 y절편 점 두 개. 평행 경우 a=−2를 원래 두 직선에 대입해 얻은 `−2x+2y+1=0`, `x−y+1=0`을 정확한 계수로 표현. 두 직선의 기울기는 모두 1, 절편은 각각 −1/2·1이므로 **평행하지만 일치하지 않는다**. 반면 a=1은 원래 두 식 모두 `x+2y+1=0`으로 일치하여 제외됨을 학생용 캡션/대체 설명에서 구별.
- `sourceQuote`는 q02 현행 `solution`의 정확한 연속 부분 문자열. `sourceConditions` **2/2**, `mappedTo` **14/14**는 실제 경로 존재·의미 확인. `newVisualInformation` **2/2**는 실제 표시 대상 직선 2·절편 점 2에 연결됨. `caption`·`accessibilityDescription` 공백 아님.
- 정적 `DRAWN_FEATURE_PARITY` **1/1 PASS**: 법선 행렬식 0, 일치하지 않는 절편, 두 점의 각 직선 위 포함을 독립 계산으로 대조. **실제 그림의 라벨 배치·선 가독성·가시 영역 렌더 PASS를 의미하지 않는다.**

## 검사와 실행 경계

| 검사 | 결과 |
|---|---|
| JS 문항·2축·원본 `standardCourse` | 42문항 / 84축, 42/42 수학 검산 기록 |
| 현행 이미지 참조·정적 내용 | 41/41 파일 존재, PNG 4 직접 픽셀 비교, SVG 37 정적 XML 비교 |
| 계획 JSON 파싱·정확 `sourceQuote` | **1/1 PASS** |
| `sourceConditions`·`mappedTo` | **2/2 조건**, **14/14 경로** 일치 |
| `DRAWN_FEATURE_PARITY` 정적 | **1/1 PASS** (2 line, 2 point; 그림 물리 관측과 별개) |
| 공식 `plan-lint.cjs --shallow` | **1/1 OK**, FAIL 0, SKIP 0 |
| 공식 `plan-lint.cjs` full | **1/1 OK**, FAIL 0, SKIP 0. 초기 도구 preflight는 sparse checkout의 모듈 및 공식 Noto 글꼴 의존성 부재로 실패했고, 저장소 모듈 복원·`production/setup-spikes.mjs`로 정확한 고정 의존성 설치 후 최종 재실행 통과 |
| 엔진 SVG 실제 렌더·신규 PNG | **NOT_RUN** — 사용자 PLAN_ONLY 제한 |
| Chromium·PC·390px 학생 화면·A4 | **NOT_RUN** — 사용자 PLAN_ONLY 제한 |
| 학생 화면 JS 연결·운영 시각 게시 | **NOT_RUN** — 신규 plan만 작성; 실제 게시 완료 아님 |

## 병합·다음 사이클 인계

- PR은 **Draft → Ready → 정상 병합**하고 병합 후 `main`의 이번 4파일에 대해 Git blob SHA를 파일별로 재조회한다. 보호 규칙 우회나 force push는 허용하지 않는다. **이 감사 문서 자체는 병합이나 운영 게시가 끝났다는 영수증이 아니다**; PR 번호·병합 SHA는 외부 완료 보고에 실측으로 기록한다.
- 다음 예비 후보는 같은 범위의 `22_복성고_1학기_기말_고1_기출.js`, `22_순천여고_1학기_기말_고1_기출.js`. 이번 착수 트리에서 두 후보의 정확한 공식 plan 폴더·완료 감사 일치가 없었고, 열린 PR 변경 경로에서도 두 stem 충돌이 없었다. **다음 차수는 새 원격 main·열린 PR 전건에서 반드시 재선정**하며 지금 제작하지 않는다.
