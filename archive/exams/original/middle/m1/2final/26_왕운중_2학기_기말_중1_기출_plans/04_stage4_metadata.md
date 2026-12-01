# 2026 왕운중 중1 2기말 — Stage 4 공식 메타/4-slot 및 Stage 5 인계

## 범위와 불변 조건

- 2026학년도 1학년 2학기 2차 수학 시험지 5쪽, 전체 **23문항**(객관식 20 + 서술형 3).
- Stage 1 발문·보기·정답, Stage 2 `solution`(한 줄 한 단계), Stage 3 **17 PNG와 AP Table Engine 3표**를 그대로 보존한다. 이 단계에서 바뀌는 JS는 분류 메타·태그와 상단 작업 상태 주석뿐이다.
- 학생 화면용 표 및 그림의 변경이나 신규 SVG 제작은 이 단계의 작업이 아니다. Draft PR #4094의 기존 브랜치를 유지하고 **병합하지 않는다**.
- **q07** 원본의 호·음영 경계 의미 대조 **보류**, **q18** 사용자가 일부를 깨끗하게 지운 히스토그램의 보이지 않는 막대·눈금 복원 **보류**. q18의 학생 답 **④(11명)**은 보존한다. 원본 상태를 스캔 훼손으로 단정하지 않는다.

## 기준 문서와 결정 원칙

- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/question-js-flow.md`, `docs/agents/metadata.md`, `docs/agents/outcome-method-review.md`.
- `docs/rules/RULEBOOK_CURRENT.md`, `docs/rules/02_PIPELINES/JS_Archive_2.0_Codex_Fast_Lane_CURRENT_v1.md`, `docs/rules/01_CANONICAL/JS아카이브_표준단원키_마스터테이블.md`, `docs/rules/01_CANONICAL/JS아카이브_difficultyBucket_5단계_운영규칙_v1.3.md`.
- 읽기 전용 최신 main의 `archive/data/meta-foundation/compiled/taxonomy_registry.json`, `curriculum_bindings.json`, `concept_registry.json`, `archive/data/meta-foundation/crosswalks/rpm-primary-v1.0/middle1.json`와 `archive/data/meta-foundation/canonical/metadata_rules.json`을 권위 자료로 확인한다.
- 4-slot은 `docs/architecture/4slot/term-dictionary-v1.6.json` 및 `tools/4slot/build-4slot-runtime.cjs`에 따른 `archive-meta-4slot-compact-v1`; 사전에 없는 term ID를 만들지 않는다.
- 교육과정은 2022 개정, 과정은 `M1-2`이다. 표준 소단원 명칭은 실제 공식 키와 완전 일치시키고, PT/TPL은 **ACTIVE 부모/자식 관계·2022 중1 바인딩**을, RPM은 별도 주 유형 경로를 택한다. RPM crosswalk의 넓은 family 범위와 직접 등록된 TPL의 세부 표현이 서로 다른 경우 검수상 차이를 명시한다.
- `difficultyBucket`은 1~5, `difficultyConfidence`, `difficultyBoundaryFlag`, `legacyLevelCompatibility`, `crossConceptKeys`, `conditionKeys`, `integrationPattern`을 모두 명시한다. 금지된 레거시 `level`이나 `rpmPrimary{}` 중첩 필드, 임의 미등록 PT/TPL은 넣지 않는다.

## 문항별 핵심 분류/난이도 근거

`M1-06` 평면도형의 성질 / `M1-07` 입체도형의 성질 / `M1-08` 자료의 정리와 해석. 아래의 RPM은 전부 `rpmPrimaryRecordId`이며 PT/TPL의 **정식 전체 키는 JS 각 문항에서 확인**할 수 있다.

| qid | 공식 소단원 키 | RPM 주 경로 | 난이도 | 유형·판단 근거 |
| --- | --- | --- | --- | --- |
| 01 | `M1-06-POLYGON_CIRCLE` | `M1-RPM-194` | 1 | 오각형 내각 합에서 나머지 내각 직접 계산 |
| 02 | `M1-06-POLYGON_CIRCLE` | `M1-RPM-195` | 2 | 외각의 합을 구하고 이웃한 내각으로 전환 |
| 03 | `M1-06-PLANE_FIGURE_MEASURE` | `M1-RPM-205` | 3 | 부채꼴 넓이→반지름→호 길이→두 바퀴 이동거리 |
| 04 | `M1-07-SOLID_FIGURE` | `M1-RPM-209` | 2 | 정삼각형이 모이는 개수로 정다면체 진위 판별 |
| 05 | `M1-07-SOLID_FIGURE` | `M1-RPM-207` | 2 | 육각뿔대·오각기둥·육각뿔 꼭짓점 수 비교 |
| 06 | `M1-06-POLYGON_CIRCLE` | `M1-RPM-201` | 3 | 같은 중심각의 호·현과 삼각형 부등식 구분 |
| 07 | `M1-06-PLANE_FIGURE_MEASURE` | `M1-RPM-206` | 4 | 육각형의 부채꼴·정삼각형 겹침과 음영 합성; **시각 검증 보류** |
| 08 | `M1-06-POLYGON_CIRCLE` | `M1-RPM-201` | 3 | 호 비→중심각→이등변삼각형 각 관계 |
| 09 | `M1-07-SOLID_FIGURE` | `M1-RPM-212` | 2 | 회전체의 축을 포함하는 평면의 사다리꼴 단면 |
| 10 | `M1-06-POLYGON_CIRCLE` | `M1-RPM-195` | 2 | 내부 점을 이은 삼각형의 각 합으로 외각 합 설명 |
| 11 | `M1-06-POLYGON_CIRCLE` | `M1-RPM-198` | 3 | 정이십각형 4개 인접 정점 중복 대각선 제외 |
| 12 | `M1-07-SOLID_FIGURE_MEASURE` | `M1-RPM-219` | 4 | 구의 부분 부피→반지름→곡면·절단면 겉넓이 |
| 13 | `M1-07-SOLID_FIGURE_MEASURE` | `M1-RPM-220` | 3 | 회전체 원뿔·원기둥·반구의 합성 부피 |
| 14 | `M1-07-SOLID_FIGURE_MEASURE` | `M1-RPM-215` | 3 | 사각뿔대 물에 닿는 밑면과 사다리꼴 옆면 합 |
| 15 | `M1-08-DATA_INTERPRETATION` | `M1-RPM-229` | 1 | 한 계급 도수/전체 도수로 상대도수 직접 계산 |
| 16 | `M1-08-DATA_INTERPRETATION` | `M1-RPM-229-S2P-DEF2` | 2 | 두 학급의 상대도수 합과 도수를 역산 |
| 17 | `M1-08-DATA_INTERPRETATION` | `M1-RPM-229` | 1 | 상대도수 정의·합·집단 간 비교의 단일 오개념 판단 |
| 18 | `M1-08-DATA_ORGANIZATION` | `M1-RPM-231` | 3 | 히스토그램의 누락 도수와 부분집합 비율로 역산; **시각 검증 보류** |
| 19 | `M1-08-DATA_INTERPRETATION` | `M1-RPM-232` | 3 | 두 상대도수 다각형에서 총개수 역산 후 차 계산 |
| 20 | `M1-08-DATA_INTERPRETATION` | `M1-RPM-223` | 4 | 중앙값·유일 최빈값 조건의 정수 도수 경우 분기 |
| 21/서1 | `M1-06-POLYGON_CIRCLE` | `M1-RPM-197` | 3 | 이등변삼각형이 이어진 각 추적, 서술형 6점 |
| 22/서2 | `M1-07-SOLID_FIGURE_MEASURE` | `M1-RPM-219` | 2 | 속이 빈 원기둥의 부피/분당 용량, 서술형 7점 |
| 23/서3 | `M1-08-DATA_ORGANIZATION` | `M1-RPM-231` | 2 | 도수분포다각형의 누적순위·도수·상대도수, 3개 소문항 |

### PT/TPL 및 RPM 교차표 판정

- 23개 `problemTypeKey`, `templateKey`는 각각 공식 taxonomy에서 **ACTIVE**, 모든 TPL의 `parentProblemTypeKey`가 해당 PT와 일치하며, PT의 교육과정/대단원/소단원 ACTIVE binding도 존재한다.
- RPM 기록 23개는 모두 2022 `M1-2`의 유효한 엔트리다. 넓은 family RPM으로 묶인 **q17**은 `M1-RPM-229`의 직접 TPL 투영이 지정돼 있지 않아 실제 ACTIVE 상대도수 판정 TPL을 사용한다. **q21**은 `M1-RPM-197`의 개념 범위(삼각형 각 관계)는 같지만, 실제 ACTIVE PT를 연쇄 이등변 각 추적으로 세분화했다. 이것은 완전한 일대일 RPM↔PT 투영 판정이 아니며 의도적으로 기록한다.
- **q10**의 `M1-RPM-195` 직접 투영에는 `DIRECT_BINDING_GAP` 표시가 있으나 해당 PT/TPL 및 2022 교육과정 binding은 현재 공식 레지스트리에서 별도 ACTIVE 검증을 통과한다. 소스 crosswalk의 과거 투영상태를 임의 수정하지 않는다.
- `crossConceptKeys`와 `conditionKeys`는 선언된 공식 식별자만 사용하며, 복합 도형·도수 조건 등 꼭 필요한 문항에만 추가한다. 통합 패턴은 `NONE` / `SEQUENTIAL` / `INTERDEPENDENT` / `CASE_BRANCH` 등 공식 허용값에 한정한다.

## 4-slot 등록 인계

- 위치: `archive/data/item-4slot/original/middle/m1/2final/26_왕운중_2학기_기말_중1_기출.4slot.json`.
- **23문항/23엔트리**에 고유한 `ordinal`·`format`과 `given`, `goal`, `method`, `condition` 배열을 각각 부여한다. 목표/방법은 비워두지 않으며 `candidates`는 신규 미확정 단어를 만들지 않도록 빈 배열이다.
- 2026-11-15 `term-dict-v1.6`의 사전 term ID만 사용한다. `sourceArchiveFile`와 `sourceGitBlobSha`는 Stage4 최종 JS 원본 및 Git blob과 정확히 대응시킨다. `evidence`는 현 브랜치의 Stage4 분류 검수 기록 커밋을, `reviewedBy`는 실제 작업 주체를 기록한다.
- compact 정적 검사(`validateCompact`, `validateItem`)는 공식 런타임을 직접 호출한다. 전체 4-slot 빌드/등록과 학생 화면 렌더는 메인 병합 전 단계에서 별도 검증이 필요하며 현재 Draft의 메타 등록과 혼동하지 않는다.

## Stage 5 P/S SVG 대상별 작업 목록

`P`는 문제 본문 도형/표(원본 17 PNG·3표 유지), `S`는 풀이용 소형 칠판 도형이다. **P/S 모두 먼저 공식 SVG 감사**를 하고, 필요하다고 판정된 것만 plan/엔진으로 제작한다. 새 SVG로 원본을 임의 교체하지 않는다.

| qid | P 원본 및 감사 | S 예상 감사·제작 후보 | 검수 기준/보류 |
| --- | --- | --- | --- |
| 01 | 오각형 PNG 유지 | 내각 540° 합 각 표시 | 90/125/110/105/x 일치 |
| 02 | 외각 오각형 PNG 유지 | 4외각 합 280°와 x 보각 | 외각·내각 위치 혼동 금지 |
| 03 | 부채꼴·직선 PNG 유지 | 반지름 2변+호 1회 구름 구성 | 호 30°, 2회, 직선 방향 |
| 04 | 텍스트만 유지 | 정삼각형 3·4·5개 꼭짓점 모임 필요성 검토 | 정이십면체와 정십이면체 구별 |
| 05 | 세 입체 PNG 유지 | 꼭짓점 12·10·7의 계수 표시 선택 | 숨은 모서리·밑면 다각형 보존 |
| 06 | 원·중심각 PNG 유지 | 중심각 같음과 현/삼각형 부등식 비교 | 사용자 확인 답 ⑤ 유지 |
| 07 | 육각형 두 음영 PNG 유지 | 6꽃잎·부채꼴 겹침 해설 후보 | **P/S 음영 수학적 동치 검증 보류**, 임의 재구성 금지 |
| 08 | 반원 A/P/Q/B PNG 유지 | 호 비·중심각과 이등변 각 표시 | AP/QB 같은 길이 표식 |
| 09 | 사다리꼴 회전 PNG 유지 | 회전축 단면 2개 사다리꼴 | 상·하 밑변 14/10, 높이 6 |
| 10 | 본문 수식 유지 | 다각형 내부점 P와 삼각형 분할 | 내부 360°, (n−2) 조건 |
| 11 | 정이십각형 일부 PNG 유지 | 네 연속 꼭짓점 대각선 중복 감사 | 4점 사이 대각선 3개가 두 번 세어짐; 68−6=62 |
| 12 | 절단 구 PNG 유지 | 구의 7/8·새 절단면 단면 구분 | 3개의 사분원 면과 구의 곡면 |
| 13 | 회전체 PNG 유지 | 원뿔/원기둥/반구 3부분 분할 | r=3, 축 높이 3+6+3 |
| 14 | 사각뿔대 수면 PNG 유지 | 네 사다리꼴+밑면 물 접촉면 | 5/3/4cm, 윗면 제외 |
| 15 | AP Table Engine 표 유지 | 수치 계산만으로 충분, S SVG 면제 후보 | 8/40=0.2 |
| 16 | 병합헤더 AP 표 유지 | 누락 값 역산만으로 충분, S SVG 면제 후보 | (A)(B)(C) 위치 |
| 17 | 본문 선지 유지 | 상대도수 정의만으로 충분, S SVG 면제 후보 | 합 1의 원리 |
| 18 | 사용자가 일부 지운 그래프 PNG 유지 | 도수 10/11 산식, 필요시 조건만 표시 | **소실 막대의 임의 복구 금지·시각 검증 보류** |
| 19 | 두 과수원 다각형 PNG 유지 | 0.28/56과 총도수 비교 표시 후보 | A/B 그래프 점 연결·상대도수 점검 |
| 20 | AP Table Engine 표·조건 유지 | 수치 경우분류, S SVG 면제 후보 | 최빈값 39 유일성·중앙값 확인 |
| 21/서1 | 이등변 삼각형 PNG 유지 | 75°→각 연쇄 보조선/각표기 | AD=AC=BD 세 표식 |
| 22/서2 | 속 빈 원기둥 PNG 유지 | 반지름 차 단면/체적차 후보 | 내반지름5, 외반지름15, 높이30 |
| 23/서3 | 도수분포다각형 PNG 유지 | 누적순위·계급 도수와 상대도수 표시 후보 | 15~21초 구간, 합계25 |

Stage 5는 `docs/agents/visual-svg.md`와 `production/AUTHOR_GUIDE.md`에 따라 **P/S별 render-needed 판정 → plan JSON/공식 엔진 → plan-lint·시각 대조 → 사용 승인** 순서로 수행한다. q07·q18은 시각 보류가 풀리기 전에는 대응하는 SVG를 확정하지 않는다. Stage 6에서 시험지 원본 대조와 1440px/390px 학생 화면 실기기 시각 검사를 수행한다.
