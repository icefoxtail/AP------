# 중2 2학기 기말 유사 2019 신흥중·연향중 — 공식 SVG production PLAN_ONLY

기준일: 2026-12-01 KST. 최초 기준 main `1bdfdda3a69f38a5d88f78eaceac9ec71a0d009f`(PR #3969 병합). 정확히 아래 두 시험지에 한정하며 기존 JS·SVG·PNG·원본·메타·4-slot·레거시 `_plans`·엔진·Windows 큐와 다른 PR을 보존한다.

## 선정 및 중복/충돌 대조

| 항목 | 2019 신흥중 | 2019 연향중 |
| --- | --- | --- |
| JS | `archive/exams/similar/middle/m2/2final/19_신흥중_2학기_기말_중2_유사.js` | `archive/exams/similar/middle/m2/2final/19_연향중_2학기_기말_중2_유사.js` |
| main JS Git blob | `85374f80243f1caaaa56a35ba9de024f86bba58a` | `3488748e2699d96b4b139bc5b8662a51778d727a` |
| 문항·점수·P/S 축 | 23·100·46 | 24·100·48 |
| JS P SVG 연결/실물/정적 XML | 15/15/15 PASS | 12/12/12 PASS |
| JS S SVG 연결 | 0 | 0 |
| 레거시 문제 `_plans` | 15 (비공식) | 12 (비공식) |
| 최초 공식 production plan | 0 | 0 |
| 신규 공식 S plan | 3 | 2 |
| 열린 PR **확인된 실제 파일 경로** 직접 충돌 | 0 | 0 |

- 조사 시점 열린 PR 190건 제목·본문 조사, 파일 목록 189/190 성공(총 4006 경로/고유 3823). #956은 GitHub `422 diff not_available`이므로 **경로 미확인 UNKNOWN**이며 직접 충돌 없음의 근거에 포함하지 않는다. #3761은 **2023 매산중 중2 2final의 직접 경로 충돌**로 별도 관리한다. #1862(중3 신흥중), #1893(중3 풍덕중)는 중3 유사 의미 충돌이나 이번 중2 두 stem의 직접 변경 경로는 아니다.
- 작업 도중 재조회한 `origin/main` `1ddccc3f07576bcd07e2c123caa2ca14a0ff20f4`는 기준 `1bdfdda` 이후 4커밋 전진했으며 실제 변경 경로는 `docs/rules/MANIFEST.md`, `tests/test-inventory.json`, `tools/run-tests.js`의 3개뿐이었다. 이번 8개 신규 파일과 직접 충돌하지 않았다. 최종 병합 시점의 main은 다시 조회해야 한다.
- `*.4slot.json`과 `archive/exams/similar/middle/m2/2final/<stem>_plans/`의 레거시 문제 plan은 `archive/tools/geometry-equation/production/plans/<stem>/` 공식 제작 plan과 분리했다. 이미 main에 있는 2020년 두 시험지 감사·plan·SVG는 수정하지 않았다.
- 병합 완료 #3969에서 기록한 **2020 신흥중 q05 P/S의 회전영역 조건 오류와 q24 S의 면적·정답 오류**는 OPEN 그대로다. 2021 신흥중·연향중 미완료 Draft #3964 head `935d21557e89efe2bc7ffce65e6ab1bb0b5d2063`의 7개 파일·검증 대기도 그대로 두었다.

## 47문항·94축 독립 전수 감사

- `production/plans/19_신흥중.../VISUAL_AUDIT.md`에서 q01~q23을, `production/plans/19_연향중.../VISUAL_AUDIT.md`에서 q01~q24를 각각 P/S 분리 판정했다. 두 JS의 연속 id·중2·100점, 각 문제·보기·정답·해설을 읽어 중선 비·피타고라스·확률·경우의 수를 풀이와 독립적으로 계산했다.
- **P 47축**: `KEEP` 27, `EXEMPT` 20, 새 plan 0. **S 47축**: `PLAN` 5, `EXEMPT` 40, `BLOCKED_CONTENT` 2. 총 94축의 합계는 KEEP 27 / EXEMPT 60 / PLAN 5 / BLOCKED 2.
- 기존 P SVG 27개 모두 JS 참조와 실제 파일 존재를 확인하고 표준 XML 파서로 SVG 루트·title·desc를 확인했다. 각 title/desc와 주어진 기하의 점·중선·직각·원/정사각형·음영·인접 경계·길이를 현행 발문과 대조했다. **정적 의미 패리티 27/27 확인**. 정적 파일 검사이지 렌더·픽셀 확인을 뜻하지 않는다.
- **2019 신흥 q09 CONTENT_MATH_OPEN**: 주어진 세 정사각형의 꼭짓점 배치는 P에 존재하나 네 삼각형이 같은 넓이라는 해설은 거짓. A(0,0),B(b,0),C(0,c),E(0,−b),I(−c,0)에서 [EBA]=[ABF]=[BFJ]=b²/2, [EBC]=b(b+c)/2, [BCI]=c(b+c)/2. EBC는 일반적으로 앞 세 개와 같지 않아 ⑤를 '나머지 넷과 유일하게 다른' 하나로 고를 수 없다. **해설 S 계획 차단**, JS 내용 수리는 범위 밖.
- **2019 연향 q20 CONTENT_UNDERDETERMINED OPEN**: A,B 신호 정답 사건의 독립 조건 없음. 주어진 P(A)=2/3, P(B)=1/5만으로 P(하나만)=13/15−2P(A∩B), 값은 7/15부터 13/15까지 가능. 해설의 3/5는 독립을 가정했을 때만 맞음. **해설 S 계획 차단**, 독립 조건을 임의 추가하지 않음.
- 두 차단 건은 미실행 또는 엔진 미지원으로 바꿔 표기하지 않았다. 기술 capability를 실험하다 거절된 실제 문항은 없으므로 이번 `ENGINE_CAPABILITY_PENDING` 건수는 0이다.

## 신규 정식 제작 plan 및 계약

| production JSON | 용도 / 검산 | capability |
| --- | --- | --- |
| `19_신흥중.../q06-solution.plan.json` | AD 상대 6등분: M=3,G=4,D=6 → MG:GD=1:2, 전체 넓이36 | `number-line-figure-v1` |
| `19_신흥중.../q19-solution.plan.json` | 두 직선 y=x / y=x+2의 주사위 순서쌍 6+4=10 | `stat-chart-figure-v1` |
| `19_신흥중.../q23-solution.plan.json` | 정사각형 이동 a+b≡2 mod4 → 합2/6/10의 1+5+3=9쌍 | `stat-chart-figure-v1` |
| `19_연향중.../q12-solution.plan.json` | x+2y>15 여사건 4쌍, 만족 32쌍 | `stat-chart-figure-v1` |
| `19_연향중.../q21-solution.plan.json` | 중선 AD=27에서 G=18,G′=24 → AG′=24 | `number-line-figure-v1` |

- 실제 `production/AUTHOR_GUIDE.md`를 확인했다. 이번 `stat-chart-figure-v1` 3개와 `number-line-figure-v1` 2개는 최상위 `sourceQuote` **비허용** 계약이므로 5개 모두 의도적으로 생략했다(인용 조건 12~40자를 억지로 삽입하지 않음).
- `sourceConditions.mappedTo`는 실제 JSON 트리를 따라가며 **19/19 존재**를 독립 확인했다. `newVisualInformation`은 각 plan에서 시각적으로 새로 드러내는 관계(두 조건의 주사위 위치, 여사건 4칸, 중선 비)를 명시한다. 신규 P 도판 0건으로 문제 정답의 새 선공개도 0이다.
- 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`의 **shallow 5/5 `OK`**, **full 5/5 `OK`**, 실패·SKIP 0. 해당 5개만을 명시적 파일 입력으로 실행했다. 이 검사는 렌더·라벨의 실제 픽셀 배치를 증명하지 않는다.
- 관련 정적 검사: node `--check` JS 2/2, XML parse/title/desc 27/27, JS의 연속 id·학년·점수·이미지 경로, 독립 주사위 36쌍 전수 열거, plan의 mappedTo/newVisualInformation/sourceQuote, JSON 형식 확인. 기존/신규 SVG 물리 렌더 파일은 생성하지 않았다.

## PLAN_ONLY 경계와 인계

- 변경은 이 감사서 1개, 문항별 `VISUAL_AUDIT.md` 2개, 공식 S plan JSON 5개 — **신규 8파일만**. 기존 JS·자산·메타·4-slot·레거시 `_plans`·엔진·Windows 로컬 큐·publication follow-up·다른 작업 브랜치는 변경하지 않는다.
- 다음 행위는 범위 밖이므로 **NOT_RUN**: 엔진 개발/수정, `render-plan.mjs` 렌더, 실패 복구, PNG/SVG 제작, JS `image`/`solutionImage` 연결, Chrome 학생 PC·모바일 390px·A4·인쇄·픽셀 패리티 검증, 등록·게시·배포.
- 추후 별도 수리 라인에서 2019 신흥 q09와 2019 연향 q20의 내용을 바로잡고 수학 검산 후 해설 그림 필요성을 다시 평가해야 한다. 2020 신흥 q05·q24 및 2021 Draft #3964는 별도 OPEN을 유지한다.
- 다음 사이클 **잠정 후보 두 건**: `archive/exams/similar/middle/m2/2final/18_연향중_2학기_기말_중2_유사.js`, `archive/exams/similar/middle/m2/2mid/18_동산중_2학기_중간_중2_유사.js`. 다른 2018 중2 2final 유사 JS 후보가 보이지 않아 중2 2mid로 넓힌 것이며, 실제 착수 시 최신 main/열린 PR 실제 경로·감사/공식 plan 중복을 먼저 재검토해야 한다. 적격·비충돌 확정 전에는 완결 대상으로 선포하지 않는다.
