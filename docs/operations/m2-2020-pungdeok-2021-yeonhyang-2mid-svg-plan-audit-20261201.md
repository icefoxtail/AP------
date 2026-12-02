# 2020 풍덕중·2021 연향중 중2 2학기 중간 유사 — SVG PLAN_ONLY 감사 (2026-12-01)

## 기준·경로 충돌·보존

- 현행 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md` 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 작도·평면도형 `PLANE_FIGURE_v1` 계약을 확인했다. 기존 JS·SVG·레거시 `_plans`는 읽기 전용으로 두고, 신규 공식 production plan과 감사 문서만 작성했다.
- 시작 기준 `origin/main`: `b43f173f0b5879ad110e3479d143053b42fd7e1d` (선행 2020 금당중·왕의중 PR **#3996** 병합 포함). 선행 신규 원격 blob SHA **12/12 일치**는 이전 보고를 참고할 뿐 이번 검증으로 재선언하지 않는다.
- 정확한 대상: `archive/exams/similar/middle/m2/2mid/20_풍덕중_2학기_중간_중2_유사.js` **24문항**, `21_연향중_2학기_중간_중2_유사.js` **21문항**. 두 JS 모두 중2·2015 교육과정. 해당 `_유사` stem의 **공식** production plan은 사전 0개. 같은 학교의 `_수학` 공식 plan 및 시험지 인접 `_plans`는 다른 소유물이다.
- 열린 PR **188건**의 제목·본문 및 실제 변경 파일 조회: **187건 성공 / #956 1건 422 실패**; 변경 경로 **4,004개/고유 3,822개**, 두 대상 JS·SVG·새 plan 디렉터리·본 감사 경로의 직접 중복 **0**. #956은 GitHub `diff is taking too long to generate`의 `EVIDENCE_DEBT`로 남겨 전체 무충돌이라고 단언하지 않는다.
- 기존 **Draft #3964**는 2021 신흥중·연향중 **2학기 기말** 유사이며 중간고사 작업과 별개다. 기존 OPEN(2018 동산중 2중간 q06, 2019 이수중 2중간 q23, 2019 신흥중 2기말 q09, 2019 연향중 2기말 q20, 2020 신흥중 2기말 q05·q24, 선행 2020 금당중 q17·왕의중 q20·q24)을 그대로 보존한다.

## 전 문항 P/S 독립 감사

| 시험지 | 문항·축 | P축 | S축 | 기존 P SVG 구조 검사 | 신규 해설 plan |
| --- | ---: | --- | --- | ---: | ---: |
| 풍덕중 2020 | 24 · 48 | KEEP 11 / EXEMPT 12 / BLOCKED_CONTENT 1 | PLAN 4 / EXEMPT 19 / BLOCKED_CONTENT 1 | 12/12 | 4 |
| 연향중 2021 | 21 · 42 | KEEP 17 / EXEMPT 4 | PLAN 3 / EXEMPT 18 | 17/17 | 3 |
| **합계** | **45 · 90** | **KEEP 28 / EXEMPT 16 / BLOCKED 1** | **PLAN 7 / EXEMPT 37 / BLOCKED 1** | **29/29** | **7** |

- `plans/<정확한-stem>/VISUAL_AUDIT.md` 두 문서에 **q01부터 마지막 qid까지 각 한 행**, 문제축과 해설축의 별도 수학 검산·판정 사유를 기록했다. `EXEMPT`는 그림이 부족하다는 판단을 피하는 형식적 PASS가 아니라 문제의 텍스트/기존 문제 SVG가 이미 결정적 정보를 담는 경우다.
- 기존 SVG **29/29**는 JS 연결 경로와 저장소 파일 존재, XML 파싱, 루트 `role="img"`, 제목·설명·ARIA의 ID 결합을 정적으로 검증했다. 표시 구조와 원문 조건을 대조했으며 **풍덕 q13은 구조 검사를 통과해도 내용 패리티 실패**다. 렌더·화소 패리티·화면 가독성은 수행하지 않았다.
- **새 CONTENT OPEN — 풍덕 q13:** 기존 SVG의 A,B,C 각은 90°,53.1301°,36.8699°이고 D,E,F는 53.1301°,36.8699°,90°다. 따라서 `△DEF∼△BCA`이지 현행 풀이의 `△DEF∼△ABC`가 아니다. DE/BC=6/15라면 DF/BA=6/15이고 DF=18/5 cm(선택지 없음)이다. 현행 답 ③(8 cm)·풀이와 충돌하므로 P/S **BLOCKED_CONTENT**로 두고 거짓 해설 그림을 만들지 않는다. 원본·도판·답은 이번 범위에서 무수정.
- **별도 검토 메모:** 풍덕 q01 풀이의 일반 일차방정식 정의에서 a≠0,b≠0가 모두 필수라는 서술은 지나치게 제한적이다(보통 a,b가 동시에 0이 아니면 된다). 연향 q03의 ㄹ(두 직각변 6·8)도 ㄴ·ㅁ과 6-8-10 합동이지만 ② 선택지가 실제로 서술한 두 쌍은 모두 참이므로 오류로 과장하지 않았다.

## 공식 신규 S-plan 7개와 실제 수학 검산

| 시험지 | 파일 | 새 그림의 결정적 관계·독립 계산 |
| --- | --- | --- |
| 풍덕 | `q14-solution.plan.json` | D를 기준으로 BD=4, AD=8, DC=16, AD²=BD×DC=64, △ABC 넓이 80 |
| 풍덕 | `q19-solution.plan.json` | 이중 무게중심 G와 G′: AG=18, GD=9, G′D=3 |
| 풍덕 | `q20-solution.plan.json` | 중선·무게중심·GC 중점에서 전체 72, △GDC 12, △EDC 6 |
| 풍덕 | `q24-solution.plan.json` | EF∥BC, P는 중선 중점, G는 무게중심; AP:PG:GD=3:1:2, GD=6이면 AP=9 |
| 연향 | `q10-solution.plan.json` | 9-12-15 직각삼각형 내접원의 r=(9+12−15)/2=3, 정사각형 DBEI 넓이 9 |
| 연향 | `q20-solution.plan.json` | 2:1 직사각형의 두 정사각형 중심 P,Q, MPNQ 네 등변·네 직각 |
| 연향 | `q21-solution.plan.json` | AO=5, OP⊥AC, △APO∼△ACD, OP:6=5:8 → OP=15/4 |

- capability: **`construction-spike-v1` + `PLANE_FIGURE_v1` 7/7**. 원시 좌표에서 길이의 제곱·직각 내적·넓이·중점·무게중심·평행을 독립 **유리수 연산 7/7 PASS**로 확인했다. 이것은 엔진 자체가 사용한 모델 결과만 다시 읽은 검사가 아니다.
- `sourceQuote`: 작도 capability 계약상 필수인 **7/7**, 현재 JS 발문 또는 해설의 연속 **12–40자** 정확 일치. `sourceConditions[*].mappedTo`: **28/28**, plan 내 실제 객체·배열 경로 존재 확인. `newVisualInformation`: **14개(7×2)**가 새로운 기하 관계·해설 차례를 구체적으로 지정. P축 신규 plan·정답 선공개 **0**.

## 공식 비렌더 검증과 비실행 경계

| 항목 | 결과 | 한계 |
| --- | --- | --- |
| 공식 `plan-lint.cjs --shallow` (명시적 `.plan.json` 경로 7개) | **7 OK · 0 FAIL · 0 SKIP** | 구조·엔진 모델·spec 검사 |
| 공식 `plan-lint.cjs` full | **7 OK · 0 FAIL · 0 SKIP** | Python 모델·라벨 준비 검사, Chromium 렌더 아님 |
| `author-guide.test.mjs`, `author-guide-coverage.test.mjs`, `plan-lint-notes.test.mjs` | **19 PASS · 0 FAIL** | 관련 비렌더 회귀 |
| JS 구문·기존 P SVG XML/접근성 구조·7개 좌표 수학·문구 계약 | **2/2 · 29/29 · 7/7 · quote 7/7 / map 28/28** | q13 내용 오류는 별도 BLOCKED |
| `git diff --check` 및 `git diff --cached --check` | **PASS / PASS** | 신규 10파일만 추가, 공백·패치 검사 |

- full lint에 사용한 고정 의존성은 동일 잠금 SHA를 가진 NotoSansKR.ttf (`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`), Cindy.js (`7f022f77a3fb702c2f00ec96339e8bd6c609d583d717be455a7795c3493f2fc4`), MathJax svg.js (`62f886e9250cf7f4ee87289e5e5394fac96829b9bb6d987543020d45bea8612c`) 및 SymPy 1.14.0을 읽기 전용 임시 경로에서 사용했다. Git 관리 밖 의존성만 재사용했고 production 엔진 파일은 변경하지 않았다.
- 이번 7 plan에서 확인된 **`ENGINE_CAPABILITY_PENDING 0`**. 풍덕 q13은 엔진 기능 부족이 아니라 원문·정답·해설의 `BLOCKED_CONTENT`다. 추후 발견되는 미지원은 원문에 필요한 시각 요소·기능 이름·P/S축을 명시하여 새 OPEN으로 남길 것.
- 사용자 범위에 따라 **NOT_RUN**: 엔진 개발·수정, 렌더·복구, 신규 PNG/SVG 생성, JS 이미지 연결, 실제 생성 SVG의 `DRAWN_FEATURE_PARITY`, 브라우저·학생 화면·모바일·390px·A4·인쇄·배포/실제 학습 검증. 29개 기존 SVG의 정적 검사는 신규 생성 그림의 화면 품질 인증이 아니다.
- 변경 집합은 **신규 공식 plan 7개 + 시험지별 `VISUAL_AUDIT.md` 2개 + 본 감사서 1개 = 신규 10개 파일**. JS·SVG·자산·Windows 큐·타 PR·학생 화면 코드·엔진은 무변경. 정상 병합 후 신규 10개 파일의 원격 `main` blob SHA와 로컬 Git blob SHA를 별도 확인할 것.

## 다음 사이클 잠정 후보·인계

1. `archive/exams/similar/middle/m2/2mid/21_왕운중_2학기_중간_중2_유사.js`
2. `archive/exams/similar/middle/m2/2mid/21_이수중_2학기_중간_중2_유사.js`

각 후보는 현재 `main` 트리에 JS가 있고, 이 감사 중 정확한 `_유사` stem의 신규 공식 plan·감사 경로를 확인하지 못한 **잠정 후보**다. 다음 착수 시 latest `main`·열린 PR 전체의 실제 변경 경로·기완료 감사·공식 plan·원문 조건·자산 실재를 다시 확인하고 충돌/기완료면 비충돌 두 건으로 교체한다. **#956 조회 예외, Draft #3964, 이전 및 이번 내용 OPEN을 보존**하고 PLAN_ONLY에서 벗어나지 않는다.
