# 중2 2학기 기말 유사 2020 신흥중·연향중 — SVG production PLAN_ONLY 운영 감사

기준일: 2026-12-01 KST / 최초 감사 baseline `origin/main` `6b45a49e8d527e23f0cc570c73d7c7628de6219e`, PR 생성 직전 재조회 main `1a1627b5b26adad629d347409b68c04deb305e32`.
이번 사이클은 정확히 두 시험지이며, 직전 2021 신흥중·연향중 미완료 Draft #3964(h `935d21557e89efe2bc7ffce65e6ab1bb0b5d2063`)와 경로를 분리한다.

## 대상·충돌·중복

| 항목 | 2020 신흥중 | 2020 연향중 |
| --- | ---: | ---: |
| JS | `archive/exams/similar/middle/m2/2final/20_신흥중_2학기_기말_중2_유사.js` | `archive/exams/similar/middle/m2/2final/20_연향중_2학기_기말_중2_유사.js` |
| JS Git blob | `4d8029752c95bb0d7be6546aeead39663fa1e6d8` | `77b89128a633d1f7f679f91594330c5ce1e99ad1` |
| 문항/점수 | 24 / 100 | 23 / 100 |
| P/S 독립 축 | 48 | 46 |
| P SVG 연결·존재·XML title/desc | 13/13 PASS | 17/17 PASS |
| 현행 S SVG | 0 | 0 |
| 레거시 `_plans` 항목 | 13 | 17 |
| 대상 공식 production plan 선행 | 0 | 0 |
| 열린 PR 변경 경로 직접 충돌 | 0 | 0 |

- 열린 PR 192건의 제목·본문을 확인했다. 파일 목록 191/192 성공, **4013 파일 경로/고유 3829개**. 예외 PR #956은 GitHub 422 `diff is taking too long to generate`로 실제 변경 파일 목록이 미확인(UNKNOWN)이며 직접 충돌 0이라는 단정의 예외다. 재조회 실패가 실제 충돌 없음의 증거는 아니다.
- #3761은 2023 매산중 중2 유사의 별도 직접 경로 충돌로 확인했으나 이번 두 stem과 다른 범위다. #1862(신흥중 중3 기말 유사)·#1893(풍덕중 중3 기말 유사)은 서로 다른 학년·시험지 의미 충돌이며 이번 중2 JS·plan 경로의 직접 충돌로 세지 않았다.
- #1405의 `archive/data/item-4slot/original/...` 원본 4-slot 변경은 이번 `similar/middle/m2/2final` 공식 제작 plan이 아니다.
- 본문의 2020 두 시험지에 대응하는 **공식** 디렉터리 `archive/tools/geometry-equation/production/plans/<stem>/`는 baseline에 없었다. `archive/exams/similar/.../<stem>_plans/`와 `*.4slot.json`은 레거시·메타이며 공식 production plan으로 세지 않는다.
- 이전 병합 #3961과 직전 Draft #3964의 파일은 변경·재기입하지 않는다.
- 감사 후 main 전진을 `compare/6b45a49...5778633`(6커밋/7경로)과 `compare/5778633...1a1627b`(4커밋/8경로) 두 번 실제 변경 경로로 확인했다. 변경은 다른 고1 plan/감사, RPM 테스트, CI, 테스트 인벤토리에 한정되며 본 두 중2 시험지 원문·30개 SVG·공식 plan 대상 경로와 중복되지 않는다. PR 분기는 재조회 `1a1627b`에서 시작한다.

## 전수 수학·시각 감사

- 두 `VISUAL_AUDIT.md`의 각 qid 행에서 P와 S를 독립 판정했다. **47문항/94축 전수**, 현행 JS의 연속 id·학년 `중2`·시험지별 100점·정답 필드 존재 확인, `node --check` 두 파일 PASS.
- P 47축: 기존 SVG 보존 30, 텍스트로 완결 16, 내용 조건 차단 1(신흥 q05). S 47축: 공식 신규 plan 3, 텍스트/기존 P로 완결 42, 내용 차단 2(신흥 q05·q24). 따라서 전체 축 KEEP 30 / EXEMPT 58 / PLAN 3 / BLOCKED 3.
- 30개 기존 SVG는 Python 표준 XML 파서로 각각 읽고 루트 title·desc와 주어진 도형·점·라벨·길이의 의미를 현행 JS와 정적으로 대조했다. SVG는 수정하지 않았다. 이 검사는 **정적 패리티**이지 시각·픽셀 패리티가 아니다.
- 신흥 q05: 현재 발문은 직선 `y=-4x/3+8`의 그래프 자체를 x축 둘레로 회전한다고만 한다. 해설의 `128π`는 x·y축과 직선으로 둘러싸인 제1사분면의 유한 삼각 영역을 회전할 때의 원뿔 부피이고 그 영역이 발문에 없다. `CONTENT_CONDITION_OPEN` (P/S). 기존 JS 수정은 PLAN_ONLY 밖이다.
- 신흥 q24: `A(0,0), B(12,0), C(12,16), D(0,16)`이면 `O(6,8)`. 대각선 `BD`에 수직이고 `O`를 지나는 직선이 `AD`와 만나는 `E(0,7/2)`이므로 `EO=15/2`, `OD=10`, `[EOD]=75/2`. 따라서 현행 정답 `200/3` 및 `EO=40/3`는 성립하지 않는다. `OH=6`은 맞다. `CONTENT_MATH_OPEN` (S), 해설 도판 무단 작성 금지.
- 그 외 검산은 선택지 번호·연립방정식·닮음 대응·무게중심 비·피타고라스·넓이를 독립 계산하여 두 시험지 `VISUAL_AUDIT.md`에 문항별 기록했다. 남은 45개 문항에서 위 두 유형의 확정 내용 오류는 발견하지 못했다. 화면 검증을 수행한 뜻은 아니다.

## 신규 공식 production plan

| 파일 | 축 | 의미 | capability / sourceQuote |
| --- | --- | --- | --- |
| `20_신흥중.../q02-solution.plan.json` | 신흥 q02-S | 기울기·두 양의 절편·사분면 | `piecewise-polynomial-spike-v1` / 원문 23자 |
| `20_신흥중.../q06-solution.plan.json` | 신흥 q06-S | 두 직선과 공통 교점 (-2,3) | `piecewise-polynomial-spike-v1` / 원문 22자 |
| `20_연향중.../q16-solution.plan.json` | 연향 q16-S | 두 중첩 무게중심의 2:1 내분 | `number-line-figure-v1` / 최상위 금지로 생략 |

- `sourceQuote`: 첫 두 plan에 현행 발문 그대로 발췌한 12~40자; `number-line-figure-v1`은 해당 capability의 허용 최상위 키에 `sourceQuote`가 없으므로 계약대로 생략.
- `sourceConditions.mappedTo`: 실제 plan 트리 경로 **8/8 존재**. `newVisualInformation`은 3개 plan 모두 비어 있지 않고, 해설에서 얻은 관계만 담는다. 문제 축의 정답 선공개 0.
- 공식 plan-lint shallow: **3/3 PASS**, `status=OK`, 실패·SKIP 0.
- 공식 plan-lint full: **3/3 PASS**, `status=OK`, 실패·SKIP 0. 잠금 `NotoSansKR.ttf`의 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 확인, 저장소 `runtime-package-lock.json`으로 offline `npm ci`, Python `sympy 1.14.0`·`mpmath 1.3.0` 조건에서 `plan-lint.cjs` 정식 shallow/full 실행.

## 변경 경계·미실행

- 예정 변경은 두 `VISUAL_AUDIT.md`, 해설 plan JSON 3개, 운영 감사서 1개 **신규 총 6파일**뿐이다.
- JS·문제/해설 SVG·PNG·이미지·원본·Meta·4-slot·레거시 `_plans`·엔진·Windows 큐·publication follow-up·타 브랜치·타 PR은 변경하지 않는다.
- **PLAN_ONLY**: `render-plan.mjs` 렌더, 실패 복구, 실물 PNG, 학생 PC, 390px 모바일, A4, 인쇄, 픽셀 패리티, 게시·배포 = **NOT_RUN**. shallow/full lint는 렌더가 아니므로 별도 기술 검증이다.
- 정상 PR 병합·main 원격 신규 blob SHA 재조회는 관련 lint 및 git 검증 완료 뒤에만 결과를 기록한다. 실행 전 PASS로 쓰지 않는다.

## 다음 후보와 인계

다음 1사이클 우선 후보: `19_신흥중_2학기_기말_중2_유사.js`와 `19_연향중_2학기_기말_중2_유사.js`. 본 기준 main에 두 JS가 존재하고 같은 stem의 공식 production plan 디렉터리는 없으며, 현재 열려 있는 조회 성공 PR의 실제 경로에도 해당 stem은 없었다. 시작 시 최신 main·신규 열린 PR·감사서를 다시 확인하고 충돌/완료이면 대체한다.

2020 신흥 q05와 q24의 발문/정답·해설 내용 결함은 JS 권한을 가진 별도 수정 라인의 OPEN 인계로 보존한다. Draft #3964는 독립적으로 lint·미작성 기하 plan을 완료하기 전 정상 병합 불가다.
