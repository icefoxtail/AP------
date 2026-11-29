# eng-label 인계 (2026-11-29)
- 브랜치: svg-engine/label-placement-20261129, head 5fa2c562611fb52e8216dd46c672a7d3c8c0fbbe (PR 없음)
## 한 것
- gpt-backlog-b full1 결과에서 라벨 미배치 81건/123라벨 수집(raw-unplaced.tsv), 표본 10건 재현 + 오프라인 배치 추적(tools/diagnose.py: 라벨별 거절 규칙·막은 장애물·지시선 장애물).
- 공통 수리(NCF): near 규칙 없는 곡선 식 라벨(curve-<id>-equation)이 보통 자리를 다 잃으면 자기 곡선 옆 탐색→짧은 지시선으로 재시도. 이미 풀린 배치는 그대로. engine.py curve_equation_near_fallbacks, label_layout.layout(near_fallbacks). 테스트 2개 추가.
- 표본 재렌더: 곡선 식 0/6 → 5/6 ARCHIVE_BOUND. 눈금 지시선 간격 27건은 현재 main에서 표본 2/2 통과(이미 풀림).
- 사전검사 27건: 기하_050 7건은 원시 TeX 미조판(원문 결함, source-errors.tsv 기록), 22_향림중 기말 20건은 조판 완료(다른 원인).
## 분류표
- D:/AP-par/out/eng-label/classify.tsv
## 남은 것
- 눈금이 f-/g- 아닌 곡선(f-target-branch-0, arc1) 위에 있을 때: 검증기 owner 패턴을 넓혀야 풀림. 검사 완화로 분류되어 손대지 않음 → 메인/원장님 결정.
- 격자 실선·밀집 평면도형 라벨(POINT_NAME 약 30, 길이 라벨 약 25): plan 수리(canvas·격자 안내선) 쪽. 엔진 공통 수리 미착수.
- 381건 대비 닿는 범위: 곡선 식 계열만 → full1 기준 7/123라벨(약 6%), 381건 전체에선 수 건~십여 건 추정(EVIDENCE_DEBT).
- test_label_layout.py의 test_tick_label_requires_exact_axis_and_value_binding 오류는 main에도 있음(기존).
## 이어 갈 명령
- 표본 렌더: cd D:/AP-par/out/eng-label && node run-samples.mjs samples.tsv <run> --slots 2 (WT=D:/AP-par/eng-label-wt)
- 추적: PYTHONPATH=D:/AP-par/eng-label-wt/.tmp/apmath-visual-engine/dependencies/python python -I tools/diagnose.py <runs/.../draft/*.build.json> | python -I tools/short.py
## 2차 골든 게이트
- 준비됨(변경은 미해결 곡선 식 라벨의 재시도만, 해결된 배치 불변). 테스트: test_label_layout 신규 2 통과, label-room·tick-label-under-segment node 20/20 통과.
