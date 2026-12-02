# 중2 2학기 기말 유사 — 2021 신흥중·2021 연향중 SVG PLAN_ONLY 감사 (미완료 Draft)

## 대상·main·열린 PR

- 목표 시험지 정확히 두 건: `archive/exams/similar/middle/m2/2final/21_신흥중_2학기_기말_중2_유사.js`(24문항), `.../21_연향중_2학기_기말_중2_유사.js`(21문항). **45문항·90축** P/S 전수 감사. 두 시험지 모두 100점·`standardCourse=중2`.
- 초기 기준 main SHA: `337bb668eae79b307755c23076ccd1f7dabc73ae`. Draft PR 생성 시 main `2e81c3aab316e5ab8cde642d1382352d84eed750`로 이동(4커밋, 5변경 경로는 테스트·인벤토리만, 대상·엔진·가이드 직접 겹침 0). PR #3963 신규 변경 3경로 역시 두 대상과 무충돌. 직전 PR #3961은 병합된 것으로 확인하고 그 2022 연향중·2021 왕운중 9개 파일은 변경하지 않았다.
- 열린 PR 190건 제목·본문과 실제 변경 경로 재검사: 파일 조회 **189/190 성공**, 4,004경로·고유 3,821경로, 이번 두 stem과 직접 충돌 0(조회 성공 범위). #956은 GitHub 422 `not_available`이므로 `EVIDENCE_DEBT`, 경로 무충돌 확정에 포함하지 않는다.
- #3761은 **2023 매산중 중2 2final** JS·문제 SVG·공식 plan 3경로의 직접 충돌(이번 두 시험지는 직접 중복 없음). #1862 **2025 신흥중 중3** 및 #1893 **2025 풍덕중 중3**는 JS/메타 의미 충돌 미해결로 중3 후보에서 제외한다. 다른 학년·연도를 이번 대상과 혼동하지 않는다.
- 현재 `main`에서 이 두 stem의 `production/plans/<stem>/` 기존 공식 plan·VISUAL_AUDIT 0. JS 옆 `_plans`는 각각 신흥중 11개·연향중 12개의 레거시 **문제용** plan으로 공식 제작 완료 수가 아니다. 4-slot·meta 요청도 별개다.

## 전 문항 감사와 원시 검산

- 신흥중 24문항×P/S, 연향중 21문항×P/S의 각 축 판정 및 각 문항 계산은 다음 감사서 45행에 있다.
  - `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/VISUAL_AUDIT.md`
  - `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/VISUAL_AUDIT.md`
- 현행 JS에 연결된 기존 문제 SVG 23개(신흥중 11·연향중 12)는 원격 Git blob 내용을 직접 읽고 `<svg>`·`<title>`·`<desc>` 유무를 정적으로 확인했다. **구조 태그 존재 23/23**, XML 파서 검증·픽셀 패리티는 NOT_RUN. **의미 전체 PASS는 아님.**
- 심각한 비일치: 신흥 q19 발문은 시계방향 정오각형 `A,B,C,D,E`, 현재 SVG는 `set-diagram-figure-v1`의 A→B→C→D 대응도만 있어 E·오각형·둘레 이동이 누락. P=`MISMATCH_EXISTING`, **필수 문제축 수정/엔진 plan 미완료**; 이 Draft는 학생 페이지 연결을 변경하지 않는다.
- 신흥 q12는 집→서점 3, 서점→공원 5의 추상 대응도(현행 SVG 텍스트 값은 발문과 일치)이나, 발문에는 같은 지점 반복 방문 금지가 있어 실제 연결 도로망 없이 3×5가 모든 경로인지 확인할 수 없다. S=`SOURCE_CONDITION_DEBT`.
- 연향 q13은 8개 직각삼각형 연쇄의 빗변 길이 `√9=3` 계산은 맞지만 실제 연속 배치 그림이 없다. P=`SOURCE_VISUAL_GAP`; 임의 기하 배치를 만들어 채우지 않는다.
- 연향 q14는 3세트에서 정확히 2승할 확률 `3·(2/3)^2·(1/3)=4/9`가 **시행 독립**을 가정한다. 발문에는 독립성을 명시하지 않아 `CONDITION_GAP`. 그림으로 가정을 숨기지 않는다.
- 연향 q21의 분수 유한소수 문제는 정확 계산 `(8+20−2)/60=13/30`이지만 JS `category=지수법칙`은 실제 확률 문항과 불일치. 범위 밖 원문/메타 직접 수정은 하지 않았다.

## 신규 제작용 production plan과 검증 상태

- 신규 `stat-chart-figure-v1` 해설 DICE_TABLE 4개: 신흥 q13(14칸), q19(7칸), q20(7칸), 연향 q18(8칸). 두 주사위의 **36개 순서쌍을 각 조건으로 별도 전수 열거**했고 강조칸의 중복·범위 오류 0.
- 현행 AUTHOR_GUIDE에서 통계 capability의 최상위 `sourceQuote`는 **허용되지 않으므로 0개**. 네 plan에 `sourceConditions` 8개, `mappedTo` 16개(커스텀 객체 경로 정적 확인 16/16 존재), `newVisualInformation` 8개. 이 수치는 **공식 lint가 아님**.
- **BLOCKED / NOT_RUN:** 도중 로컬 실행 환경이 unavailable 상태로 변경되어 공식 `plan-lint.cjs --shallow`와 full, `node --check`, `git diff --check`, XML 파서와 기존 SVG 정적 geometry 관측 검사를 수행하지 못했다. 이 Draft의 plan은 아직 공식 검증되지 않았다. 관련 S 기하 plan 16축 및 신흥 q19-P 복원 plan도 미완료이며, 이를 `EXEMPT`·`PASS`로 계산하지 않는다.
- 기존 JS·SVG·PNG·meta/4-slot·레거시 `_plans`·엔진·Windows 큐·publication follow-up·타 PR 파일은 변경하지 않는다. 신규 plan 4개 + VISUAL_AUDIT 2개 + 이 운영 감사서 1개 = **7개 신규 파일**(Draft 범위).
- **PLAN_ONLY / NOT_RUN (사용자 금지):** 공식 렌더 및 렌더 실패 복구, 학생 PC·모바일·A4·인쇄, 픽셀 및 실제 화면 패리티, SVG·PNG 생성·게시/등록/배포.

## 마감 게이트와 다음 후보

1. executor 복구 뒤 공식 plan 4개 shallow/full lint를 실행하고 실패 시 plan만 수정한다. 나머지 필요 S 16축 및 신흥 q19-P는 현행 capability와 수학 조건에서 공식 plan을 작성한다. SVG 정적 XML/의미 패리티와 diff 두 종류도 재실행한다.
2. 정확히 두 시험지의 P/S 90축 장부 분모 유지, 문제 P 정답 선공개 없음·해설 결정적 관계·독립 계산·sourceQuote 허용 계약을 재검수한 뒤에만 Draft→정상 PR, 보호 병합한다.
3. 병합 후 새 파일 각각 원격 main Git blob SHA를 실제 재조회해 확인한다. **현재는 미병합이므로 원격 main SHA readback NOT_RUN.**
4. 다음 잠정 후보의 JS 파일 존재와 이번 열린 PR의 직접 충돌 0을 추가 확인했다. 후보는 같은 중2 2final 유사 `20_신흥중` 및 `20_연향중`으로 하되, 파일 존재·최신 main/열린 PR·기존 감사·공식 plan을 다음 사이클 착수 때 다시 확인한다. 충돌·기완료 시 즉시 대체하고 중3 #1862/#1893, 중2 #3761 및 #956 조회 예외를 재확인한다.
