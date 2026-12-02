# 연향중 — 중2 2학기 기말 유사 P/S 독립 Visual 감사 (PLAN_ONLY)

- 감사 기준: `main` 337bb668eae79b307755c23076ccd1f7dabc73ae, 2026-12-01 KST. 현행 JS·정답·해설과 원격 연결 SVG를 분리해 읽었다.
- 축: 21문항 × 문제 P·해설 S = 42축. 전체 점수 100점, `standardCourse` 전 문항 `중2`. 문제 SVG 12개, 해설 SVG 0개.
- 현행 SVG 원격 fetch 12개: 루트 `<svg>`, 닫힘 태그, `title`, `desc`, Git blob SHA 존재를 확인했다. **XML 파서 검증·픽셀/화면 의미 패리티는 NOT_RUN.** 단, 실제 내용 의미의 불일치는 행별 기록.
- 판정: `KEEP`(현행 그림 보존), `EXEMPT`(문장·표·식이 정보를 충분히 전달), `PLAN`(이 Draft에 신규 제작용 S plan), `PLAN_PENDING`(수학적 시각 가치 확인, 공식 plan 미완료), `SOURCE_*`/`CONDITION_GAP`(근거 부채), `MISMATCH_EXISTING`(기존 그림이 발문과 다름). `PLAN_PENDING`은 완료가 아니다.
- 레거시 JS 옆 `_plans`와 `.4slot.json`·`.meta-*.json`은 이 공식 제작 완료 수에 넣지 않는다. 새 공식 plan은 `archive/tools/geometry-equation/production/plans/<stem>/`에만 둔다.

| 번호 | 문제 P 판정 | 해설 S 판정 | 원시 조건에서 독립 검산·구조 판정 |
|---|---|---|---|
| q01 | EXEMPT | EXEMPT | 18의 약수 1,2,3,6,9,18 총 6 |
| q02 | EXEMPT | EXEMPT | 확률 공리 0≤p≤1 → ㄱ·ㄴ 참, ㄷ 거짓 |
| q03 | KEEP | EXEMPT | 4:8=5:x → x=10 |
| q04 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | GE=6 → BE=18, D는 BC 중점, DF∥BE → DF=9; 해설 닮음 |
| q05 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | 높이6·반밑변8 → 같은 변10, 둘레36 |
| q06 | KEEP | EXEMPT | 한 직각변3·넓이6 → 다른 변4, 빗변 제곱25 |
| q07 | EXEMPT | EXEMPT | 고정 색 포함, 나머지 6개 중 2개 → 15 |
| q08 | TABLE_KEEP | EXEMPT | 독서6+방송9=15, 전체30 → 1/2; 본문 표 사용 |
| q09 | KEEP | EXEMPT | 18의 1/3=6 |
| q10 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | GBC=72/3=24, GG′C=24/3=8; 중첩 무게중심 관계 |
| q11 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | ADE:ABC=4:9이나 ADE:DBCE=4:5 → ③만 오답; 넓이 분할 |
| q12 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | GD5 → AD15=BC/2, BC30, AB=√(900−576)=18 |
| q13 | SOURCE_VISUAL_GAP | EXEMPT | 연속 8개 직각삼각형 OB₈²=1+8=9 → OA:OB₈=1:3; 실제 부채꼴·나선 배치 없음, 임의 도형 금지 |
| q14 | EXEMPT | CONDITION_GAP | 3(2/3)²(1/3)=4/9 계산은 경기 간 독립·동일 승률 가정 필요; 발문에 독립 시행 미명시 |
| q15 | EXEMPT | EXEMPT | AB 묶음 4!×2!=48 |
| q16 | EXEMPT | EXEMPT | a+2b+10c=33; c=2에서 (5,4),(3,5), c=3에서 (3,0),(1,1) → 4 |
| q17 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | A→P 3가로 1세로=4, P→B 2가로 2세로=6, 곱24; P 경유 경로 계수 plan 추가 필요 |
| q18 | KEEP | PLAN | 두 시작점 간격 2칸, 눈 차 ±2인 8/36=2/9 |
| q19 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | D의 위치 무관: 중점 M,N 사이 MN=BC/2=18, GG′=2MN/3=12 |
| q20 | KEEP | PLAN_WRITTEN (공식 검사 NOT_RUN) | 넓이 양식 15×20/2=25×AH/2 → AH=12 |
| q21 | EXEMPT | EXEMPT | 7의 배수8+3의 배수20−21의 배수2=26, 26/60=13/30; category 지수법칙은 확률 문항과 불일치 |

## 공식 제작용 plan과 이후 조치

- `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q18-solution.plan.json`: 통계 6×6 경우 표, 정답지의 조건을 직접 전수 열거하여 강조칸을 계산했다.
- `PLAN_PENDING` 각 S축은 현재 JS의 결정적 기하 관계로 별도 작성·공식 shallow/full lint가 필요하다. 이번 실행에서는 로컬 executor 연결 중단 때문에 그 단계가 미완료이고 출고 완료로 보고하지 않는다.
- 문제 그림 오류·조건 부족은 기존 JS/SVG를 이번 범위에서 조용히 교체하지 않고 위 표에 남겼다. 해결은 해당 문항의 최소 수정 프로토콜 소유자에게 연결한다.
- PLAN_ONLY 경계: 실제 렌더, 렌더 복구, 신규 SVG/PNG, 학생 PC·390px·A4·인쇄, 픽셀 패리티 및 게시·등록·배포는 모두 **NOT_RUN**.


### 2026-12-02 — 지정 2시험지 전체 plan 후보 작성 완료 (Draft)
- q04-S: `cc561f2bbcb7fcb0520a34ca396214dc70438c61`
- q05-S: `3e99867b2e1d0b2cde80b9b4588b6e5db363c0f9`
- q10-S: `6bda65824261cb0b3dce0203eb65ee4f2cfabd2f`
- q11-S: `d6b131d0477c32f28a48383764b8db01f556cfcd`
- q12-S: `7ed1a85d8a7395ace202105dc0b9ca926b2323c2`
- q17-S: `f4507a64a5108a28cace914f4d48bc432627aaae`
- q19-S: `a6aa71a34f55976000c1ce7ff304682f20446213`
- q20-S: `662454772db2517177af1062830700287a3c46b8`
- 기존 통계 plan 1개 시작 HEAD와 최종 blob 일치. 원격 JSON 9/9 파싱, 원문 인용 25/25, 실재 매핑 54/54, 신규 독립 수학 수치 50/50. 신규 후보 8/8 작성. 남은 일반 PLAN_PENDING 0.
- 현행 AUTHOR_GUIDE blob `20ffcaf22119e78134ba6cd307d3a0351afd8637` 기준 §3-8/3-9/3-17. 공식 shallow/full lint·관련 비렌더 테스트·정규 git diff·실제 출력 패리티 NOT_RUN. 기존 전체 45문항 독립 수학 감사 계승, 이번 신규 45문항 독립 전수 풀이 검산이라고 주장하지 않는다.
- 기존 원문·조건 근거 부채 유지: q13-P 나선 배치 근거 없음, q14-S 독립 시행 미명시, q21 category 불일치. JS/엔진/기존 SVG/PNG 변경 없음. 전체 열린 PR 전수 충돌 최신 재검증은 미완료, #956 EVIDENCE_DEBT 유지.


### 2026-12-02 후속 2시험지 검증/실제 plan 보완
- q04-S 최신 원격 blob `741b1e1813e80f2b81ab253ba579b24432feb6c6` (위 제작시 blob 기록은 이력).
- q05-S 최신 원격 blob `807eaa80141817e3bcbb54d359f3a90e98c12239` (위 제작시 blob 기록은 이력).
- q10-S 최신 원격 blob `53cc36eb9ebd345c98754b6b0ba432325bd65114` (위 제작시 blob 기록은 이력).
- q11-S 최신 원격 blob `3f0b52d82eeb25fe005319cbd0ceda916d8dfb63` (위 제작시 blob 기록은 이력).
- q12-S 최신 원격 blob `41c7a66197856946e7157c0befd17f6e825dfc78` (위 제작시 blob 기록은 이력).
- q19-S 최신 원격 blob `e1e990a98e6a3210a14d127370415733c58f5912` (위 제작시 blob 기록은 이력).
- q20-S 최신 원격 blob `ca5d39a55ab04a2a56a9ced6b9ec78a4240b73dc` (위 제작시 blob 기록은 이력).
- q11-S D,E 공식 DIVISION_POINT(2:1) 작도. q12-S AD=BD=DC=15 전체 경로 눈금. q04/q05/q10/q19/q20-S 최상위 정답 직접 노출 caption 중립화.
- 현행 AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637 및 공식 lint 소스 7789808233e5b0cd9aed9348cc0a53fb6984b2b9 직접 읽음. 최신 원격 JSON 9/9, sourceQuote 25/25, mappedTo 55/55, newVisualInformation 20항, 독립 수치/경우표 81/81. 기존 통계 plan SHA 보존. 현행 공식 lint 및 비렌더 테스트·정규 git diff·main 단독 재현 NOT_RUN. 45문항 기존 전수 감사 계승.
- main 845e4e25d941b3ad93368bfc465f41ac6d4f5e87 대비 이전 HEAD 380 behind/21 ahead, 원격 비교 24경로 plan/감사만. 최신·오래된 열린 PR 100+100 및 중간 6개 확인; 타 PR 204개/4354경로 직접 충돌 0, #956 기존 EVIDENCE_DEBT. 공식 Git diff 미대체.
- 이전 HEAD 4ca76330075289a908e221df8e3f2fb3725128c4 CI SVG Engine Tests 실패 jobs 143151537012/143151537206/143151537207(독립 fixture 접근성, tick binding TypeError, ROOM_MARGIN, Cindy 경계 예외); 4개 테스트 파일 main/branch blob 일치, main 단독 실행 미확인. Archive2 guard job 143151403440은 merge 5a732e52dd91d52efe02c27104400b6f693f04ec 체크아웃에서 workflow 및 engine.html에 의해 기존 6-case UI 검사 활성화; UI contract FAIL, 6-case browser SUCCESS. 해당 파일은 본 PR 변경 경로가 아니나 main 상속 재현 미실행. 정확한 실패 분류 유지. 엔진·JS·SVG/PNG 변경 금지, 병합 없음.
