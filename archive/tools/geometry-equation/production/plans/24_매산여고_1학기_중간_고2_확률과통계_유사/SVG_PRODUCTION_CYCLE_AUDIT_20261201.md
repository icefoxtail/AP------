# 2024 매산여고 확률과통계 유사 — q17-P 기능 재판정 (2026-12-01)

이 파일은 기존 `VISUAL_AUDIT.md`(23문항·46축 P/S 전수표 및 수학 23/23 검산)를 **보존하는 후속 판정**이다. 그 감사가 기록한 q17-P의 `ENGINE_CAPABILITY_PENDING`은 당시 원판 전용 capability를 찾지 못한 상태로 남았으나, 현행 실제 `production/AUTHOR_GUIDE.md`의 §3-8 `PLANE_FIGURE_v1`·`POLAR_POINT`·`displayCircles`·`displaySegments`·`textLabels` 계약은 같은 목적을 공식 엔진으로 구현할 수 있다.

## q17-P 신규 필드 대조

- 현행 JS q17 발문은 **6등분** 원판에 1~6 자연수 한 개씩, 두 번의 사격, 차가 2보다 큰 확률. 기존 직접 연결한 유사 `q17-problem.svg`는 **6×6 순서쌍 표**이므로 원판을 표현하지 않음(`CURRENT_SVG_CONTENT_MISMATCH`). 원 기출 `q17.png`는 **8구획/1~8**이므로 현행 6구획 그림으로 재사용 불가(`ORIGINAL_EXAM_PNG_CONFLICT`). 기존 이미지·JS는 그대로 둔다.
- 추가 파일 `q17-problem.plan.json`: 중심 O·반지름 4의 원, 동일 길이 6개 반지름, `POLAR_POINT` 회전각 60/120/180/240/300도, 각 부채꼴 내부 `textLabels` 숫자 1~6. 모두 공식 `mathPlan`·`displayCircles`·`displaySegments`·`planeMarks.textLabels`가 직접 그리는 특징. 텍스트 1~6의 시계/반시계 배열은 발문이 특정하지 않은 **예시**이며 추첨확률은 배열 순서와 무관하다.
- 원문 정확 연속 `sourceQuote` **34자** 1/1 일치. `sourceConditions[].mappedTo`는 원 위 점·반지름 선·자유 숫자 라벨의 실제 JSON 필드를 향하며, `newVisualInformation`은 실질 원판과 답 비노출을 명시한다.
- 문제용 plan에는 12/36, 1/3 등 정답이나 두 시행의 유리한 순서쌍을 쓰지 않는다. 기존 q17-S 주사위 표 plan은 해설용으로만 유지한다. q17-S 독립 검산 `2[(6−3)+(6−4)+(6−5)]/36=12/36=1/3`(①)은 그대로 유효.

## 판정·경계

- q17-P **REQUIRED/신규 정식 plan 1개**. 2024 시험지 나머지 **45축의 기존 판정과 공식 plan 3개 무수정**, 추가 감사·기출 원본 보존. 정적 source-to-field parity는 6개 각구획·6개 숫자·원둘레와 중앙선의 필드 구조를 확인하는 것으로 한정한다.
- 신규 출력 SVG가 실제로 원판을 잘 보여 주는지, 글자 충돌·동일 섹터 넓이·회전 위치가 렌더되어 읽히는지는 **DRAWN_FEATURE_PARITY_NOT_RUN**. 기존 문제 SVG를 바꾸는 JS 연결·PNG/SVG 생성·엔진 수정·학생 화면·모바일/A4/인쇄·배포는 사용자 범위 밖으로 모두 **NOT_RUN**.
- 공식 shallow/full lint 및 기타 비렌더 검사 결과, 잠금 폰트·의존성 SHA, 원격 PR 검증은 병합 사이클의 운영 감사서에 기록한다. 기존 `ENGINE_CAPABILITY_PENDING`은 본 plan의 *구성 계약에 한해서* 해결 제안이며 실제 그림의 출고 완료를 뜻하지 않는다.
