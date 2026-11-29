# 리팩토링 라인 인계 (2026-11-29 밤)

다른 컴퓨터에서 이어 갈 때 이 폴더부터 읽는다. 이 브랜치(`docs/refactor-handoff-20261129`)는 문서 운반용이고 main에 병합하지 않는다.

## 읽는 순서
1. `HANDOFF.md`: 방향, 일하는 방법, 병합된 것, 병합하지 못한 것, 다음에 할 것
2. `refactor-longterm-plan.md`: 장기 계획. 0~5절이 본문이고 부록 A가 영역별 상세다
3. `svg-blockers.md`: SVG 그림 흐름의 막는 장치 44개 조사(읽기 전용 조사 결과)
4. `release-gate.md`: 학생 사이트 배포 관문 검사 13개의 표
5. `item-4slot-open-items.md`: 4칸 자료의 OPEN 353건과 고치는 법
6. `worker-brief-common.md`: 수리 작업자에게 주던 공통 지시서
7. `assessment-pack-answer-changes.tsv`: 평가 팩을 원본에 맞추면서 정답이 바뀐 133문항

## 다른 컴퓨터에서 시작하는 법
- `git fetch origin` 뒤 작업 폴더를 따로 만든다: `git worktree add <폴더> origin/main`. 루트 체크아웃에서는 작업하지 않는다.
- 병합하지 못한 브랜치는 `HANDOFF.md` 4절 표에 있고 전부 origin에 push돼 있다.
- 추적 파일이 9만 개라 저장소 전체 grep·find는 하지 않는다. 테스트와 문서만 고칠 때는 부분 체크아웃이 빠르다(`HANDOFF.md` 2절).

## 그 PC에만 있고 여기에는 없는 것
- `D:\AI_WS\tmp\longterm-refactor\`: 조사 보고서 원문 8개와 집계 스크립트
- `D:\AI_WS\tmp\main-green\<묶음>\`: 수리별 임시 파일과 검수 스크립트
- 루트 체크아웃의 `.tmp\handoff\`: 이 문서들의 원본
- 사전 커밋 훅(`.git/hooks/pre-commit`): 그 PC 전용이다. 다른 PC에는 없으므로 1학기 평가 팩 자동 동기화도 없다(장기 계획 2-2의 1번)
- 리팩토링 범위에서 뺀 영역(원장 결정 11-29)의 조사 기록은 공개 저장소에 올리지 않았다
