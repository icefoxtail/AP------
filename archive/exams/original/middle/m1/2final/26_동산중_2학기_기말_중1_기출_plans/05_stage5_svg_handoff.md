# 동산중 2026 중1 2학기 기말 · Stage 5 SVG 계획 및 Codex 이관

- 기존 Draft: [PR #4102](https://github.com/icefoxtail/AP------/pull/4102)
- 브랜치: `work/dongsan-m1-2final-2026-stage1-20261201`
- Stage 5 입력 HEAD: `e4ea40e8804a70ddef5ec2ec5aec49d190b548a6`
- 입력 원본 JS blob: `93b0f727d5f50a07146ad14096edbe6d476d48c4`
- 이번 작업 경계: **SVG 계획·원본 대조·plan-lint까지만. SVG 생성/렌더·main 병합·게시 금지.**

## 48축 독립 감사

| 분류 | 수 | 처리 |
| --- | ---: | --- |
| P 문제 축 | 24 | 전부 **EXEMPT**. 원본 PNG 16, AP Table 4, 문자 지문 4를 보존한다. P용 신규 SVG 0개 |
| S 해설 축 REQUIRED | 9 | q03, q04, q11, q12, q14, q20, q22, q23, q24 |
| S 해설 축 BENEFICIAL | 4 | q05, q07, q13, q19 |
| S 해설 축 EXEMPT | 11 | q01, q02, q06, q08, q09, q10, q15, q16, q17, q18, q21 |
| S 작성 완료 plan | 12 | q03, q04, q05, q07, q11, q12, q13, q19, q20, q22, q23, q24 |
| 후속 렌더 이관 가능 | 11 | 위 12개 중 **q20 제외** |
| 엔진 성능 보류 | 1 | q14: 윗반구의 120° 부채꼴 입체를 제거한 5/6 구 절단 미지원 |
| 원본/정답 충돌 보류 | 1 | q20: 정답 ③ 외에 선택지 ⑤도 성립 |

문항별 이유·기존 P 자산·S plan 바인딩·보류 원인은 [`05_stage5_svg_audit.json`](05_stage5_svg_audit.json) 참조.

## plan 경로와 교육적 역할

공식 엔진 계획 경로: `archive/tools/geometry-equation/production/plans/26_동산중_2학기_기말_중1_기출/`

| q | capability | 새 해설 시각정보 |
| ---: | --- | --- |
| 03 | `construction-spike-v1 / PLANE_FIGURE_v1` | 반원·45° 부채꼴의 양쪽 같은 활꼴 |
| 04 | `construction-spike-v1 / PLANE_FIGURE_v1` | 직선 3개와 120° 원호 3개로 이루어진 끈 |
| 05 | `solid-figure-v1` | 정팔면체 꼭짓점 주변 네 삼각형 |
| 07 | `construction-spike-v1 / PLANE_FIGURE_v1` | 밑면 정사각형·한 옆면 삼각형의 높이 구별 |
| 11 | `solid-figure-v1` | 원기둥+반구 접합부 제외한 외부 면 |
| 12 | `solid-figure-v1 / CONE net` | 밑면 원주 10π ↔ 옆면 호 10π, 중심각 120° |
| 13 | `solid-figure-v1` | 원기둥 속 공 세 개의 부피 치환 |
| 19 | `stat-chart-figure-v1 / HISTOGRAM` | 첫 두 계급의 합 4+6=10명 |
| 20 | `stat-chart-figure-v1 / FREQUENCY_POLYGON` | 원본 경계에서 50m가 [50,60) 계급이라는 사실. **HOLD** |
| 22 | `construction-spike-v1 / PLANE_FIGURE_v1` | 240° 고리 부채꼴의 큰 호·작은 호·직선 구간 |
| 23 | `solid-figure-v1` | 원뿔대=큰 원뿔−작은 원뿔, 겉넓이·부피 |
| 24 | `stat-chart-figure-v1 / FREQUENCY_POLYGON` | 여학생 0.12·남학생 0.26 마지막 계급 비교 |

원문 이름 없는 보조점은 새 라벨을 쓰지 않도록 숨겼다. q13의 공 세로 배열은 부피 설명을 위한 대표 배치이며 원본의 실제 배열을 추정하지 않는다.

## 엔진·수학 검증

- 공식 문서: `docs/agents/visual-svg.md`, `production/AUTHOR_GUIDE.md`, `archive/AGENTS.md`.
- 본 브랜치의 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` 사용.
- JSON 12/12 파싱, `--shallow` **12 OK / 0 FAIL / 0 SKIP**, full **12 OK / 0 FAIL / 0 SKIP**.
- full에 사용한 고정 한글 글꼴 SHA-256: `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` (공식 lock과 일치). 해당 의존성은 로컬 무시된 `.tmp`에만 설치했고 정본 엔진 코드는 변경하지 않았다.
- SVG plan `sourceQuote` 원문 정확 포함 **9/9**; 통계 plan 3개는 공식 계약상 `sourceQuote` 필드 **금지**. `sourceConditions` **37개**, `mappedTo` **87개 전부 실재 경로 또는 도형 id**.
- 독립 식 검산: 12개 plan 수학 검토, q20 이외 수치/그림 조합 정합. 발문·보기·배점·JS 원문 24문항·100점·이미지 16개·AP Table 4개 원본 보존.
- 상세 검증 기록: `05_stage5_checks.json`.
- 주의: **plan-lint 통과는 렌더/레이아웃/독립 관측기 PASS가 아니다.** 실제 SVG와 PNG는 아직 0개 생성했다.

## 반드시 남겨 둘 두 이슈

1. **q20 정답 충돌 — 학생 출고 보류.** 원본 그래프의 계급 경계는 10, 20, 30, 40, 50, 60, 70m이고 도수는 6, 9, 12, 7, 5, 1명. 따라서 50m는 **50m 이상 60m 미만**, 도수 **5명**이므로 선택지 ⑤는 참이다. 선택지 ③(최대 도수 12명)도 참이다. 이전 JS의 단일 답 `③`과 충돌한다. 이번 단계에서는 발문/보기/정답/해설을 **수정하지 않았다**. q20 plan은 이 계급을 정확하게 표현하지만, 원본 정정 여부를 결정하기 전 **렌더·바인딩·출고 금지**.
2. **q14 기능 보류 — 임의 유사 도형 금지.** 공식 `solid-figure-v1`에서 자른 구 지원 유형은 `HALF`, `QUARTER`, `OCTANT`, `THREE_QUARTERS`, `SEVEN_EIGHTHS`뿐이다. 이 문항은 **윗반구에서 중심각 120° 부채꼴 입체(전체 구의 1/6)를 제거한 5/6 형태**여서 정확한 입체 plan을 억지로 만들지 않았다. 원본 PNG는 보존한다. 요구하는 S는 남은 곡면 `120π`, 세로 1/4 원판 두 장 `18π`, 가로 120° 부채꼴 `12π` 합계 `150π` 구분이다. 엔진 기능 확장 여부는 별도 승인·Codex 단계에서 판단한다.

## Codex 렌더 전용 후속 지시

1. 동일 Draft PR/브랜치의 최신 HEAD와 위 12개 plan·`05_stage5_svg_audit.json`을 읽는다. JS·원본 PNG 16개·AP 표 4개·메타 및 4-slot을 보존한다.
2. Stage5에서 완료한 plan-lint를 다시 실행한 뒤 **q20 제외 11개**만 공식 엔진으로 SVG/PNG 렌더를 검토한다. 절대 수기 SVG를 그리지 않는다.
3. 각 렌더에서 실제 포인트·원호·입체 치수·지역 채색·라벨·통계 수치가 원본과 같은지 보고, 엔진의 독립 observer·학생 화면·A4를 각각 검사한다. **이번 단계의 PASS를 렌더 PASS로 대체하지 않는다.**
4. q20은 사용자의 문제 오류 처리 방침이 확정되기 전 렌더하지 않는다. q14는 정확한 엔진 지원 또는 정식 예외 검토 전 임의 3D 그림을 생성하지 않는다.
5. 산출물을 검증 후 같은 Draft PR에 올리되, **main 병합·실제 학생 배포는 별도 지시가 있을 때만** 진행한다.

기준 시점: 2026-12-01. Stage5 커밋 SHA는 최종 Git 업로드 후 확인하여 PR과 대화에 별도 기록한다.
