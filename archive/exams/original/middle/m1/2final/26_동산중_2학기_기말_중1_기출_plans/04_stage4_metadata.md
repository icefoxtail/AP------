# 2026 동산중 중1 2학기 기말 — 4단계 교육과정·RPM·PT/TPL·난이도·4-slot 판정

## 보호한 범위와 버전

- PR **#4102 OPEN/DRAFT** · 브랜치 `work/dongsan-m1-2final-2026-stage1-20261201` 고정. 기준 HEAD `f7e81bbc5024720cb0e638d8314b8203ffc8e53d`.
- 시작 JS blob `598461324e5edb73acaf7f41109b1ed4b0b2455e` → 4단계 JS blob `93b0f727d5f50a07146ad14096edbe6d476d48c4`. 원본 4쪽 인쇄 텍스트, 객관식 21/서술형 3, 보기·정답·해설·배점, 모든 기존 JS 필드 24/24 동일.
- PNG 16개 및 파이프 표 4개는 그대로 보존. SVG 제작·렌더, main 병합은 실시하지 않음.
- 2026-12-01 확인한 main `aad28ba8761a0d3320b13fe42562dd847a3b3507`. 등록부 SHA는 `04_stage4_checks.json` 기록.

## 읽은 최신 정본

- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/question-js-flow.md`, `docs/agents/metadata.md`.
- `docs/architecture/JS_Archive_Metadata_Required_On_Create_Edit_Review_CURRENT_v1.md`, `JS_Archive_Small_JSON_Meta_Write_Contract_CURRENT_v1.md`, `JS_Archive_Item_4Slot_Term_Contract_CURRENT_v1.md`.
- 표준 단원 마스터 `archive/data/master_tables/js_archive_tag_master.json`; 현재 `taxonomy_registry.json`, `curriculum_bindings.json`(compiled는 읽기 전용); RPM `crosswalks/rpm-primary-v1.0/middle1.json`; 4칸 사전 `term-dictionary-v1.6.json`.

## 개별 판정 기록

모든 문항 `curriculum=2022`, `courseKey=M1-2`. 표준 단원은 `M1-06` 평면도형의 성질 / `M1-07` 입체도형의 성질 / `M1-08` 자료의 정리와 해석. 소단원 한국어 라벨은 마스터 정확 표기를 사용.

| 문항 | 마스터 소단원 키 | ACTIVE PT / TPL | RPM Primary / 대응 | 난이도 1~5 | 결정적 풀이 근거 |
| ---: | --- | --- | --- | ---: | --- |
| 01 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_CIRCLE_ANGLE_SECTOR_MEASURE` | `M1-RPM-202` (DIRECT) | 2 | 중심각 30°와 두 호의 길이 비로 x를 구하고, 직각 호의 길이 y를 정한다. |
| 02 | `M1-06-POLYGON_CIRCLE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_CIRCLE_ANGLE_DEFINITION_CLAIM_AUDIT` | `M1-RPM-201` (FAMILY) | 2 | 반지름·지름·중심각·활꼴의 정의를 하나씩 대조해 부채꼴과 활꼴의 차이를 판별한다. |
| 03 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_CIRCLE_ANGLE_SECTOR_MEASURE` | `M1-RPM-206` (DIRECT) | 4 | 겹치는 두 부분의 넓이가 상쇄되는 점을 이용해 부채꼴에서 직각삼각형을 뺀 넓이를 두 배 한다. |
| 04 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_M1_CIRCLE_COMPOSITE_ARC_PERIMETER` | `M1-RPM-205` (FAMILY) | 3 | 세 접선 부분 12cm에 원호를 합친 4πcm를 더해 최소 끈 길이를 구한다. |
| 05 | `M1-07-SOLID_FIGURE` | `PT_M1_POLYHEDRON_EDGE_FACE_RELATIONS` / `TPL_M1_POLYHEDRON_EDGE_FACE_RELATIONS_FACE_PROPERTY_AUDIT` | `M1-RPM-209` (DIRECT) | 1 | 정삼각형 네 면이 한 꼭짓점에 모이는 정다면체는 정팔면체임을 적용한다. |
| 06 | `M1-07-SOLID_FIGURE` | `PT_M1_POLYHEDRON_COMPONENT_COUNT` / `TPL_M1_POLYHEDRON_COMPONENT_COUNT_CORE` | `M1-RPM-207` (DIRECT) | 2 | n각뿔대에서 밑면 2개와 옆면 n개를 세어 면의 개수 n+2를 확정한다. |
| 07 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_STANDARD_MEASURE` | `M1-RPM-215` (FAMILY) | 2 | 정사각형 밑넓이 36과 삼각형 옆넓이 120을 합산한다. |
| 08 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_ROTATION_SOLID_PROPERTIES` / `TPL_M1_ROTATION_SOLID_IDENTIFY_FROM_SECTIONS_MEASURE` | `M1-RPM-212-S2P-F278` (DIRECT) | 3 | 수직 단면 원의 넓이 36π와 축단면 직사각형의 넓이 12h를 같게 놓는다. |
| 09 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_MEASURE_SPHERE` | `M1-RPM-218` (FAMILY) | 2 | 구 겉넓이 4πr²=100π에서 r=5를 구한 뒤 구 부피 공식에 대입한다. |
| 10 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_VOLUME_CONSERVATION` | `M1-RPM-216` (FAMILY) | 2 | 원뿔 12π와 원기둥 96π의 부피를 구해 부피 보존에 따른 8번을 판단한다. |
| 11 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_COMPOSITE_SURFACE` | `M1-RPM-220` (FAMILY) | 3 | 접합면을 빼고 반구의 곡면 18π, 원기둥 옆넓이 30π, 밑넓이 9π를 더한다. |
| 12 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_NET_MEASURE` | `M1-RPM-216` (FAMILY) | 4 | 겉넓이로 모선 15를 복원해 원뿔 전개도 중심각 120°를 구하고 세 번 굴러 360°를 채운다. |
| 13 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_VOLUME_DIFFERENCE` | `M1-RPM-220` (FAMILY) | 3 | 원기둥 용적에서 구 3개의 체적을 빼 물 160π를 구한 후 밑넓이 16π로 나눈다. |
| 14 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_COMPOSITE_SURFACE` | `M1-RPM-219` (FAMILY) | 4 | 원래 구 표면의 5/6과 절단되어 드러난 세 평면의 넓이 합을 계산한다. |
| 15 | `M1-08-DATA_INTERPRETATION` | `PT_M1_CENTRAL_TENDENCY` / `TPL_M1_CENTRAL_TENDENCY_CONSTRAINT_RECONSTRUCTION` | `M1-RPM-224` (DIRECT) | 2 | 7이 단독 최빈값이 되도록 x=7을 확정해 자료를 정렬한 후 중앙값을 계산한다. |
| 16 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_STEM_LEAF_AUDIT` | `M1-RPM-227-STEM-LEAF-CLASS-AUDIT-20261113-S2P-2FF5` (DIRECT) | 1 | 줄기와 잎을 105부터 내림차순으로 읽어 여섯 번째인 99를 고른다. |
| 17 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_FREQUENCY_AUDIT` | `M1-RPM-231` (FAMILY) | 2 | 계급 수, 각 계급의 도수, 누적 도수를 구별해 ㄱ과 ㄹ만 참임을 판단한다. |
| 18 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_MISSING_FREQUENCY` | `M1-RPM-228` (DIRECT) | 2 | 30곳의 20%인 B=6을 구하고 도수 합계 30에서 A=3을 역산한다. |
| 19 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_CUMULATIVE_CUTOFF` | `M1-RPM-231` (FAMILY) | 2 | 히스토그램에서 첫 계급 도수 4명과 다음 계급 6명으로 누적 열 번째의 계급을 찾는다. |
| 20 | `M1-08-DATA_ORGANIZATION` | `PT_M1_FREQUENCY_DISTRIBUTION_READING` / `TPL_M1_FREQUENCY_DISTRIBUTION_READING_FREQUENCY_AUDIT` | `M1-RPM-231` (FAMILY) | 2 | 도수분포다각형의 6개 계급 도수 6,9,12,7,5,1과 구간폭을 검토한다. |
| 21 | `M1-08-DATA_INTERPRETATION` | `PT_M1_DATA_CATEGORY_PERCENTAGE` / `TPL_M1_DATA_CATEGORY_PERCENTAGE_RELATIVE_FREQUENCY_RATIO` | `M1-RPM-230-S2P-27B4` (DIRECT) | 2 | 각 마을의 500kWh 이상 가구 비율 0.25와 0.22를 서로 비교한다. |
| 22 | `M1-06-PLANE_FIGURE_MEASURE` | `PT_CIRCLE_ANGLE_RELATIONS` / `TPL_M1_CIRCLE_COMPOSITE_ARC_PERIMETER` | `M1-RPM-205` (FAMILY) | 3 | 240°의 안팎 두 호 길이와 반지름 차이만큼의 선분 두 개를 합한다. |
| 23 | `M1-07-SOLID_FIGURE_MEASURE` | `PT_M1_SOLID_FIGURE_MEASURE` / `TPL_M1_SOLID_FIGURE_FRUSTUM_SURFACE` | `M1-RPM-219` (FAMILY) | 4 | 큰 원뿔에서 작은 원뿔을 제거해 원뿔대 옆넓이와 부피를 각각 차로 계산한다. |
| 24 | `M1-08-DATA_INTERPRETATION` | `PT_M1_DATA_CATEGORY_PERCENTAGE` / `TPL_M1_DATA_CATEGORY_PERCENTAGE_FREQUENCY_FROM_RELATIVE` | `M1-RPM-229-S2P-DEF2` (DIRECT) | 4 | 여학생 50회 이상 도수는 150×0.12, 남학생 전체 수는 52÷(1−0.74)로 구한다. |

## 4-slot/의미 증거

- `archive/data/item-4slot/original/middle/m1/2final/26_동산중_2학기_기말_중1_기출.4slot.json`에 24문항의 `given/goal/method/condition` 정식 용어 번호를 기록. 용어 사전 v1.6의 실제 61개 번호에 속하며 슬롯별 중복 0, goal·method 공란 0.
- 같은 시험지 `04_stage4_semantic_judgments.json`에 실제 발문 인용, 문항마다 결정적 풀이 단계, 2022 단원/RPM/PT/TPL/난도, 4칸 판정 및 원본 쪽수를 기록했다. 인쇄 발문·보기 fingerprint/UID는 별도 공식 등록기에 맡기며 시험지 순번으로 UID를 지어내지 않았다.
- `RPM` 10건은 `DIRECT_ACTIVE` 행의 PT/TPL까지 정확 일치. 14건은 `FAMILY_ACTIVE` 행의 PT에 결속한 뒤 해설의 결정 단계에 따라 ACTIVE 자식 TPL을 직접 선택했다. 모든 24건에 실제 중1 2022 단원·소단원 PT 바인딩이 있다. RPM_ONLY/바인딩 갭 0건.
- `crossConceptKeys`, `conditionKeys`는 입증 없는 임의 키를 만들지 않아 빈 배열; `integrationPattern`은 `NONE` 또는 `SEQUENTIAL`. 난이도 보조 3필드까지 공식 허용 스키마로 기입.
- 이 결과는 단일 모델의 `DRAFT_SINGLE_MODEL` 자기 검산이며, `UNREVIEWED`; 제3자 독립 검수나 운영 메타 등록 PASS를 주장하지 않는다. 컴팩트 4칸의 번호·구조·문항 대응은 로컬 검증했으나, 인용별 raw evidence를 쓰는 **공식 4-slot 검수/가져오기 도구는 미실행**이다.

## 검사 결과

- `node --check` PASS.
- `node stage4_validate.cjs`(로컬 임시 검사기) PASS: 24문항, 100점, 해설 146줄, 원본 필드 24/24 보존, PNG 16개 PNG signature, 통계표 4개, 공식 단원·PT/TPL·바인딩·RPM 24/24, 사전 4칸 24/24, 인쇄 인용 24/24, 검증 오류 0.
- 공식 `node tools/check-ap-tables.cjs --files ...`: `static: 1 files scanned, 0 skipped, 4 tables, 0 FAIL`.
- `04_stage4_checks.json`에 입력/출력 Git blob 및 정확한 분모를 기록.

## 후속 단계(실행 금지 상태)

- 공식 UID/발문+보기 text-v1 결속, 메타 레지스트리 승격·Consumer parity, 인용 기반 4-slot 독립 검수: `PENDING / NOT_RUN`.
- 5단계 문제축/해설축 48칸 SVG 필요성 감사·SVG 계획·plan-lint는 후속 요청에서 수행. SVG 실제 생성·렌더·마감 및 main 병합은 이번 단계 **NOT_RUN**.
