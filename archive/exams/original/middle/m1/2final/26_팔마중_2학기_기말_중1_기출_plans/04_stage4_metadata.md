# 2026 팔마중 중1 2기말 — 4단계 정식 메타 판정·등록 인계

## 범위 / 보호된 원본
- Draft PR **#4099**, 브랜치 `work/palma-m1-2final-2026-stage1-20261201`, 시작 원격 HEAD `14699b66f5db9977a31d3fc3567b71e4193a006b`.
- 시작 JS Git blob `4491bbf36ec02173ebfa9ed2a07dc8d2caa0020d`, 이 단계의 메타 수정 JS blob `0ac23aaaae45b4c120225c559933c611bbdf46fd`.
- 검사 시작 당시 main `c9c465edad399a893ddbaf7c2b5bc36d5ed64d78`; 최신 main 및 충돌 재검은 배포 직전에 다시 수행한다.
- 원본 5쪽의 객관식 20문항(80점), 서술형 4문항(20점). **content, choices, answer, solution, image, layoutTag, wide** 변경 금지. PNG 14개·AP 표 5개 유지. SVG 제작·렌더 금지.
- 원본 필기·동그라미 답은 판정 근거에서 제외. 20번 훼손된 상대도수 그래프의 보이지 않는 수치는 복원하지 않는다.

## 확인한 공식 정본
- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/question-js-flow.md`, `docs/agents/exam-pipeline.md`, `docs/agents/metadata.md`.
- `docs/architecture/JS_Archive_Metadata_Required_On_Create_Edit_Review_CURRENT_v1.md`, `docs/architecture/JS_Archive_Small_JSON_Meta_Write_Contract_CURRENT_v1.md`, `docs/architecture/JS_Archive_Item_4Slot_Term_Contract_CURRENT_v1.md`.
- `docs/rules/01_CANONICAL/JS아카이브_표준단원키_마스터테이블.md`.
- 메타 실등록부: `archive/data/meta-foundation/compiled/taxonomy_registry.json`, `curriculum_bindings.json`, `condition_registry.json`, RPM 중1 정본 `crosswalks/rpm-primary-v1.0/middle1.json`.
- 4칸 사전 `docs/architecture/4slot/term-dictionary-v1.6.json`.
- 중1 2022 과정 `M1-2`. 표준단원: `M1-06` 평면도형의 성질, `M1-07` 입체도형의 성질, `M1-08` 자료의 정리와 해석. 소단원은 마스터에 있는 명칭만 사용한다.

## 발문·풀이 독립 판정 결과
단원·소단원은 공식 키/라벨의 부모 관계로, PT/TPL은 **ACTIVE 부모·자식·동일 중1 2022 바인딩**으로 확인했다. RPM은 **독립 등록부의 2022 M1-2 Primary**를 따로 선택했다. 크로스워크의 FAMILY_ACTIVE는 자동 TPL 결속이 아니라 해당 RPM 경로의 범위를 뜻한다.

| JS id | 소단원 | PT / TPL의 핵심 | RPM Primary | 난이도 | 판단 근거 |
| ---: | --- | --- | --- | ---: | --- |
| 1 | `M1-07-SOLID_FIGURE` | `PT_M1_POLYHEDRON_COMPONENT_COUNT` / `TPL_M1_POLYHEDRON_COMPONENT_COUNT_CORE` | `M1-RPM-207` | 1 | 밑면 두 개·옆면 직사각형으로 각기둥을 식별한 뒤 면 수 n+2=8을 적용한다. |
| 2 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_CIRCLE_ANGLE_SECTOR_MEASURE` | `M1-RPM-202` | 3 | 평행선 동위각→이등변삼각형 밑각→120° 중심각→호 길이 비례를 연쇄 적용한다. |
| 3 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_CIRCLE_ANGLE_SECTOR_MEASURE` | `M1-RPM-203` | 2 | 정육각형 한 내각 120°를 부채꼴 중심각으로 연결한다. |
| 4 | `M1-07-SOLID_FIGURE` | `PT_M1_POLYHEDRON_EDGE_FACE_RELATIONS` / `TPL_M1_POLYHEDRON_EDGE_FACE_RELATIONS_FACE_PROPERTY_AUDIT` | `M1-RPM-209` | 2 | 정다면체의 면 종류와 한 꼭짓점의 내각합 360° 미만 여부를 각각 판별한다. |
| 5 | `M1-07-SOLID_FIGURE` | `PT_M1_ROTATION_SOLID_PROPERTIES` / `TPL_M1_ROTATION_SOLID_AXIS_SECTION` | `M1-RPM-212` | 2 | 회전축을 지나는 단면을 원뿔·원기둥·반구 등과 대조한다. |
| 6 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_STANDARD_MEASURE` | `M1-RPM-214` | 2 | 회전축에서 반지름·높이를 읽어 옆넓이와 두 밑넓이를 합산한다. |
| 7 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_CIRCLE_ANGLE_SECTOR_MEASURE` | `M1-RPM-206` | 4 | 두 90° 원부채꼴에서 직각삼각형을 빼 흰 렌즈를 만든 후 정사각형에서 뺀다. |
| 8 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_STANDARD_MEASURE` | `M1-RPM-215` | 3 | 직육면체 윗면의 절반 삼각형을 밑면으로 삼고 직육면체 높이를 곱해 1/3을 적용한다. |
| 9 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_STANDARD_MEASURE` | `M1-RPM-215` | 2 | 정사각형 밑넓이와 같은 삼각형 옆면 네 개를 합한다. |
| 10 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_COMPOSITE_SURFACE` | `M1-RPM-219` | 4 | 구 곡면 3/4과 절단으로 드러난 반원 두 면을 독립 계산해 더한다. |
| 11 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_VOLUME_DIFFERENCE` | `M1-RPM-219` | 3 | 구 지름에서 원기둥 높이와 반지름을 알아낸 뒤 원기둥 부피에서 구 3개 부피를 뺀다. |
| 12 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_M1_CIRCLE_COMPOSITE_ARC_PERIMETER` | `M1-RPM-205` | 4 | 각 변에서 직진 60cm, 세 꼭짓점 외각합 360°만큼 반지름 4의 원호 8π를 합산한다. |
| 13 | `M1-08-DATA_INTERPRETATION` | `PT_M1_CENTRAL_TENDENCY` / `TPL_M1_CENTRAL_TENDENCY_CONSTRAINT_RECONSTRUCTION` | `M1-RPM-224` | 2 | 최빈값 조건으로 x=80을 결정한 후 오름차순으로 가운데 값을 찾는다. |
| 14 | `M1-08-DATA_INTERPRETATION` | `PT_M1_CENTRAL_TENDENCY` / `TPL_M1_CENTRAL_TENDENCY_DATASET_CLAIM_COMPARISON` | `M1-RPM-226` | 3 | A,B 각각 평균·중앙값·최빈값을 계산해 ㄱ~ㄹ을 검증한다. |
| 15 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_STEM_LEAF_AUDIT` | `M1-RPM-227-STEM-LEAF-CLASS-AUDIT-20261113-S2P-2FF5` | 2 | 줄기·잎을 16개 값으로 읽어 5번째 최댓값 등 모든 진술을 검증한다. |
| 16 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_MISSING_FREQUENCY` | `M1-RPM-228` | 2 | 합계에서 A를 복원하고 계급에 속하는 값의 정확한 범위와 누적 순위를 판별한다. |
| 17 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_FREQUENCY_AUDIT` | `M1-RPM-231` | 2 | 막대별 도수 합 25, 40km 이상 인원 6으로 24%임을 판단한다. |
| 18 | `M1-08-DATA_INTERPRETATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_MULTI_CELL_RECONSTRUCTION` | `M1-RPM-229` | 2 | 상대도수=도수/400과 상대도수 총합 1로 A,B,C,D를 독립 복원해 합산한다. |
| 19 | `M1-08-DATA_INTERPRETATION` | `PT_M1_DATA_CATEGORY_PERCENTAGE` / `TPL_M1_DATA_CATEGORY_PERCENTAGE_DISTRIBUTION_GRAPH_COMPARISON` | `M1-RPM-232` | 3 | 상대도수의 비율과 실제 학생 수 비교를 분리해 10권 이상 비율 25%만 확정한다. |
| 20 | `M1-08-DATA_INTERPRETATION` | `PT_M1_DATA_CATEGORY_PERCENTAGE` / `TPL_M1_DATA_CATEGORY_PERCENTAGE_FREQUENCY_FROM_RELATIVE` | `M1-RPM-229` | 4 | 인쇄되어 확인된 계급 비율과 45cm 이상 30%로 40~45cm의 26%를 역산해 13명을 구한다. 찢어진 부분 임의 복원 금지. |
| 21 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_NET_MEASURE` | `M1-RPM-216` | 3 | 원뿔 밑면 둘레=전개한 부채꼴 호 길이로 중심각 144°를 찾는다. |
| 22 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_VOLUME_CONSERVATION` | `M1-RPM-216` | 2 | 원뿔 24π와 원기둥 4πx를 부피 보존식으로 같게 둔다. |
| 23 | `M1-08-DATA_INTERPRETATION` | `PT_M1_CENTRAL_TENDENCY` / `TPL_M1_CENTRAL_TENDENCY_CONSTRAINT_RECONSTRUCTION` | `M1-RPM-222` | 4 | 중앙값 후보를 5개로 분기하고 자연수 x 및 정렬 검산으로 3,8을 확정한다. |
| 24 | `M1-08-DATA_INTERPRETATION` | `PT_M1_DATA_CATEGORY_PERCENTAGE` / `TPL_M1_DATA_CATEGORY_PERCENTAGE_FREQUENCY_FROM_RELATIVE` | `M1-RPM-229` | 3 | 15분 이상 20%→5명, 15~20분 4명, 5~10분 12명으로 역산하여 0.48을 구한다. |

## 확장 분류·4-slot
- JS 24문항의 `category`, `curriculum`, `courseKey`, `standardUnitKey`/`standardUnit`, `standardUnitOrder`, `subUnitKey`/`subUnit`, `subUnitClassificationDepth`, `subUnitConfidence`를 기입했다.
- `problemTypeKey`, `templateKey`, `rpmPrimaryRecordId`, `difficultyBucket`(1~5), 난도 보조 3필드, `crossConceptKeys`, `conditionKeys`, `integrationPattern` 기록. 서술형 3번(JS id 23)의 실제 자연수 제약은 정식 ACTIVE `COND_NATURAL_NUMBER`를 사용하며 기타 CC/COND는 정식 근거가 없는 키를 넣지 않는다.
- `04_stage4_semantic_judgments.json`은 **24/24** 독립 의미 판정·난도 근거·4-slot 구조·선택 이유·원본 쪽수 및 UID 미발급 상태를 기록한다. `questionUid`를 시험지 번호로 임의 생성하지 않았다.
- `archive/data/item-4slot/original/middle/m1/2final/26_팔마중_2학기_기말_중1_기출.4slot.json`은 사전 v1.6의 기존 ACTIVE ID만 쓰는 24문항 compact 입력이다. 4칸을 PT/TPL 키에서 기계 변환하지 않았고 각각 발문/해설의 결정단계로 판정했다.
- 4-slot은 자체 점검까지, 별도 독립 검수는 **UNREVIEWED**. 운영상 등록·Consumer 반영과 구분한다. 공용 대형 `question_metadata.json`을 직접 수정하지 않는다.

## 5단계 인계 — 24문항 × P/S 2축 = 48축 사전 감사
P는 문제 학생 화면의 그림·표 축, S는 작은칠판 해설의 시각 축이다. **여기서는 작업 목록만 인계하며 SVG plan 정식 작성은 5단계, 렌더·UI QA·최종 마감은 Codex 담당**이다.

- **그림 P 원본 유지 및 대조(14문항)**: 2 반원 호·평행 표시, 3 정육각형 중심각 음영, 6 직사각형 회전 축, 7 정사각형 두 원호/렌즈 음영, 8 직육면체 절단면, 9 정사각뿔 높이, 10 1/4 절단 구, 11 구 3개를 넣은 원기둥, 12 정삼각형 둘레에 따른 원 중심 이동, 17 히스토그램 도수, 19 두 상대도수 그래프, 20 훼손된 그래프 **보이는 영역만**, 21 원뿔 전개도, 22 부피 이동 원뿔→원기둥.
- **인쇄 표 P 엔진 유지(5문항)**: 14 점수 비교표, 15 줄기와 잎, 16 읽은 책 도수표, 18 키 상대도수표, 24 통학시간 도수표. 통계표는 SVG 복제 필요성 먼저 감사.
- **텍스트 전용 P 축(나머지)**: 그림 필요성을 독립 판단해 NONE 가능; 무근거 이미지 추가 금지.
- **S 전수 감사(24문항)**: 계산만으로 충분한 축은 NO_SVG 근거 기록. 도형 보조선·면 분해·입체 부피차·중심 경로·그래프 눈금의 이해가 필요한 축은 공식 S plan 후보. 원래 답안과 다른 시각적 의미를 만들지 않는다.
- 정식 plan은 `docs/agents/visual-svg.md`, `production/AUTHOR_GUIDE.md`, 등록된 primitive 및 plan-lint 계약을 따른다. P/S 각각 NEED/NO_NEED/HOLD 및 근거·PNG 비교·표 엔진 보호·소실 부분 비복원을 기록한다.

## 검증·등록 단계의 책임 경계
- 정식 키 원본의 상태가 `ACTIVE`인지, TPL→PT 부모, PT→2022 M1 소단원, RPM 독립 2022 M1-2 존재 여부를 **24/24 확인**했다.
- `sourceGitBlobSha`와 공개 소스 변경 바이트는 publish 시 재대조한다. 이 단계에서의 24개 UID는 본문/메타 독립판정 번호이며, 공식 identity map/등록기 UID 결속은 등록기 담당이다.
- 공식 등록기 `node archive/tools/meta-foundation/auto-register-merged-source.mjs --plan`을 **쓰기 없이 실행**했다. 선별 sparse checkout 환경의 자동 등록 config/UID/projection 미탑재로 결과는 `{"status":"DISABLED","processed":0,"results":[]}`이며 **대상 문항 등록 PASS가 아니다**. 정식 UID 연결과 main 병합 Actions 등록은 `REGISTER_PENDING`, Consumer/Search·Pages는 `NOT_RUN`으로 인계한다.
- `04_stage4_checks.json`에 본문 24/24 보호, JS 문법, PNG 14개 연결, 공식 AP 표 5개(FAIL 0), PT/TPL/2022 바인딩/RPM 24/24 및 4-slot 24/24(185용어 참조, 오류 0)와 등록 경계를 검사별로 분리 기록한다.
- 이번 Draft PR은 병합하지 않는다. 메타 등록/4slot compact의 실제 공유 인덱스 materialization은 승인된 Actions 기술 담당이 소유한다. 독립 reviewer/UID 결속/등록까지 끝났다는 과장된 PASS 금지.
