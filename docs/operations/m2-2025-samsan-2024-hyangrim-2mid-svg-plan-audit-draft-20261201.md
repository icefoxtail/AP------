# 중2 2mid 유사 2025 삼산중·2024 향림중 — PLAN_ONLY 원격 감사 및 인계 (2026-12-01)

## 범위·수학

- 기준 원격 `main b68abe3ad25401e42ce6111a4f404c76950dac43`. 정확히 2025 삼산중 q01–q24 + 2024 향림중 q01–q24, **48문항/96 P/S축**.
- JS blob: 삼산 `85640249220521faa4b98926e058ffc228d20726`, 향림 `aa1f3ff7ee75d578193f6f271f2272bdc03bf338`. 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`; repo `AGENTS.md`, `archive/AGENTS.md`, `visual-svg.md`, `common.md`, `typebank-figure-plan-execution.md`, `outcome-method-review.md`, `git-evidence.md` 원격 판본도 확인.
- 두 JS 모두 24문항 연속 qid, `standardCourse=중2`, `curriculum=2015`, 정답·해설 누락 없음, inline `<img>` 0. 48문항 수학 풀이를 개별 대조하고 별도의 JS 산술/열거 검산 **38/38 참**; 이는 공식 저장소 테스트가 아닌 보조 검산.

## P/S 독립 분류

| 시험지 | 문항/P/S축 | 기존 P SVG | KEEP | EXEMPT | PLAN_REVIEW | 신규 공식 JSON |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2025 삼산중 | 24/48 | 11 | 11 | 20 | 17 | 0 |
| 2024 향림중 | 24/48 | 14 | 14 | 19 | 15 | 0 |
| **합계** | **48/96** | **25** | **25** | **39** | **32** | **0** |

- 삼산 REVIEW: P q05/q09/q12/q24; S q01/q02/q04/q05/q07/q08/q09/q10/q13/q14/q21/q22/q24.
- 향림 REVIEW: P q06; S q03/q06/q10/q12/q13/q14/q15/q16/q17/q18/q19/q20/q22/q23.
- 두 `VISUAL_AUDIT.md`에 **48행(각 행 P/S축) 수학 근거**, 32축별 원문 그대로의 12–40자 `sourceQuote` 후보와 `sourceConditions[].mappedTo`/`newVisualInformation` 후보, 도형 표식 요구를 개별 기록. 이것은 JSON 필드 검증이나 plan PASS가 아님.
- 삼산 q12-P **순서도 capability 미판정**, 향림 q22-S **0≤x≤5 이동 범위와 PC/DQ 평행변** 표시 요구. 삼산 q09 BC 연장 방향, 삼산 q13 P 위치, 향림 q18 E–B–C 순서, 향림 q23 B/C 삼등분 각은 후속 도형에서 엄밀 대조. 신규 `BLOCKED_CONTENT` 확정 0.

## 기존 SVG·충돌

- 원본 P SVG **25/25 원격 실재**. SVG root/close·role=img·aria-labelledby·title·desc·id 문자열 정적 검사 **25/25**. SVG `<script>`/원격 외부 참조 패턴 0. **XML 독립 파싱·점 좌표·각도·길이·DRAWN_FEATURE_PARITY 전체 = NOT_RUN**.
- 공식 `archive/tools/geometry-equation/production/plans/<exact-stem>/` 두 폴더는 기준 main 404. JS 인접 레거시 `_plans`는 공식 production plan이 아님. 기존 exact-stem 운영 감사 없음.
- 열린 PR **198개**의 제목·본문·상태 점검, **197개**의 변경 파일 경로 **4080개** 조회에서 정확한 두 stem 직접 충돌 **0**. PR #956은 changed-file API **422**, 별도 base/head 비교 133개 파일에 후보 직접 충돌은 없으나 **EVIDENCE_DEBT** 그대로.
- 이전 #3964/#4014/#4017/#4020/#4023/#4029/#4032 및 다른 브랜치·OPEN 보존. 특히 #4032 왕운 q22의 **A–P–Q–C** 점 순서와 역순 122° 반례는 손대지 않음. #4014 q03-S 축, #4017 왕운 q15, #4023 매산 q10, #4029 왕운 q13의 기존 OPEN 유지.

## 한계·병합 조건

- 허용된 작업 폴더에는 Git 체크아웃이 없음. 거절된 부분 checkout 복원 **재시도/우회 없음**. GitHub API로 원시 파일을 읽고 감사서만 별도 Draft로 보존.
- 신규 공식 plan JSON **0**, shallow/full lint **ENV_BLOCKED/NOT_RUN**, 관련 비렌더 테스트 **NOT_RUN**, independent observer **NOT_RUN**, 전체 정적 DRAWN_FEATURE_PARITY **NOT_RUN**, `git diff --check`·cached diff **NOT_RUN**.
- 공식 엔진 미실행으로 미지원 여부 **NOT_DETERMINED** (`ENGINE_CAPABILITY_PENDING` 실제 오류 코드 확인 0). caption·접근성·sourceConditions 기록은 도형에 실제 표시된 각·같은 길이·직각·영역의 패리티를 대체하지 못한다.
- **금지 작업 NOT_RUN:** 엔진 수정, 렌더·복구, SVG/PNG 생성, JS 이미지 연결, 학생 화면·인쇄·배포 검증.
- 필수 plan·lint·정적 패리티·diff 미완료이므로 **Draft 유지 및 병합 금지**. main 원격 blob SHA 검증도 **NOT_RUN**.

## 다음 작업자 인계

1. #4032의 31 PLAN_REVIEW축을 별도 보존하고 이번 32축과 섞어 덮어쓰지 말 것. 허용된 기존 Git 체크아웃이 생기면 실제 AUTHOR_GUIDE 계약에 맞춰 각 plan을 작성하고 조건별 `sourceQuote`, `mappedTo`, `newVisualInformation` 및 눈에 그려질 표식을 설정.
2. 문제 P에 정답이나 해설에서 도출한 점·숫자를 선공개하지 말고, 해설 S에 결정적 관계를 실제 plan 필드에 표시. 공식 shallow/full lint·관련 비렌더·수학·정적 패리티·git diff를 통과한 뒤에만 PR 정상 전환 및 병합.
3. 병합 가능 조건이 갖춰지면 다른 PR 변화 재확인 및 신규 모든 파일의 main blob SHA readback. 병합·렌더·학생 UI·인쇄/배포 검증은 서로 별도 상태로 보고.
4. **후속 신규 두 시험지 예비 후보: 2026 신흥중·2026 왕운중 중2 2학기 중간 유사**. 최신 main/열린 PR 실제 경로/정확한 stem의 기존 감사·plan 재확인 뒤 적격 시 착수. 2024 매산중·신흥중은 #4023이 담당 중이므로 중복 제외.
