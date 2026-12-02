# 37배치 Terra 첫 수리 묶음

- 기준 main `3bd8641eddb07faec5ec7f278679faf6762418c1`, 수리 전 원격 `f953e01b17a985d1c34b26de1dae91e6bd5ec93f`. 각 계획은 착수 및 푸시 전 main과 수리 head의 기존 blob 일치를 확인하고 현행 JS·해설을 대조했다.
- **신흥중 유사 q21 문제:** 현행 발문은 작은 원의 반지름 3과 세 원의 접함을 준다. 현행 JS에는 문제 그림이 연결돼 있지 않으며 해설 SVG만 있다. 기존 그림 후보의 풀이 보조 중심 이름·중심 연결 삼각형·6·R-3을 제거하고, 네 원과 직접 주어진 반지름 3을 한 작은 원의 이름 없는 중심점·반지름으로 표시한다. 처음 원만 남긴 초안의 full lint는 `PUBLICATION_TEXT_NOT_READY` FAIL이었으며, 주어진 반지름 표시를 추가한 최종 계획의 shallow/full은 각각 OK다. 원본 문제 그림 부재를 이미지 대조 PASS로 오인하지 않는다.
- **5개 3패널:** 각 소문항 번호 및 교점 2개·접함·없음 순서를 유지하며 과대한 패널 제목을 줄였다. 현행 문항·해설의 실제 순서와 대조했다. 각 계획의 shallow/full은 각각 OK이다. lint 크기는 512×1032로 기록되므로 페이지 분할·휴대 화면 가독성은 별도 실제 검수가 필요하다.
- **함수 합성 해설:** `g⁻¹` 화살표 이름의 글꼴 오류를 의미가 같은 `g의 역함수` 평문으로 고쳤다. 현행 합성식 및 대응 경로를 보존한다. shallow/full 각각 OK이며 실제 한글 글꼴 렌더는 미확인이다.

대상 및 당시 오류:
- `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q1-solution` — `COMPOSITE_CAPTION_TOO_LARGE`
- `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q2-solution` — `COMPOSITE_CAPTION_TOO_LARGE`
- `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q1-solution` — `COMPOSITE_CAPTION_TOO_LARGE`
- `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q3-solution` — `COMPOSITE_CAPTION_TOO_LARGE`
- `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q3-solution` — `COMPOSITE_CAPTION_TOO_LARGE`
- `비상_공통수학2_함수와그래프_대단원학습평가_고1-q05-solution-composition` — `MISSING_KOREAN_GLYPH`
- `15_신흥중_2학기_기말_중3_유사-q21-problem` — 성공 후 문제 그림 HOLD

공식 lint 명령은 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow --json <plans>`와 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --json <plan>`이다. 최종 7계획 shallow 7 OK, full 7 OK, FAIL 0, SKIP 0(개별 결과). 앞서 7개 full 묶음은 장시간 무응답으로 중단됐으며 그 실행은 NOT_RUN으로 기록하고 개별 성공으로 대체했다. 최신 main과 동일 blob인 엔진·linter 사본을 읽기 전용으로 사용했다.

정식 재렌더, 학생 문제 그림 게이트, 두 폭의 독립 실물 검수는 모두 NOT_RUN. 각 오류와 기존 게시 HOLD는 실제 확인 전 해제하지 않는다. main 병합·운영 등록·배포 없음.
