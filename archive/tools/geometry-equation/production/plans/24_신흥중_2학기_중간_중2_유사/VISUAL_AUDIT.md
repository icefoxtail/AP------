# 2024 신흥중 중2 2학기 중간 유사 — P/S 2축 감사 (2026-12-01, 원격 PLAN_ONLY DRAFT)

- 현재 원문: `archive/exams/similar/middle/m2/2mid/24_신흥중_2학기_중간_중2_유사.js`; 확인된 Git blob `0b1e91675d06c6c02c2df82d2d82dc4a586156ce`; 기준 `main 652a0279256cff2a2283e2f76a7a12413f704e06`.
- `window.questionBank` q01–q21: **21문항 / 42축**, qid 연속, 전 문항 `standardCourse=중2`, `curriculum=2015`, 정답·해설 누락 0.
- 기존 P SVG **15/15**: JS 경로와 GitHub 자산 일치, 루트 `<svg>`·`role="img"`·`aria-labelledby`·`<title>`·`<desc>`·ID의 **문자열 검사 통과**. XML 파서·실제 선/점/표식·DRAWN_FEATURE_PARITY는 `NOT_RUN`.
- 해설 SVG 참조 0, 공식 `archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중2_유사/`는 현재 main에서 404(신규 공식 plan 0). JS 옆 `24_신흥중_2학기_중간_중2_유사_plans/`의 15개 P plan은 **레거시**이며 공식 production plan으로 집계하지 않음.
- P/S 판정 합계: **KEEP 15 / EXEMPT 21 / PLAN_REVIEW 6 / BLOCKED_CONTENT 0** (다만 별도 내용 표현 OPEN이 있으면 아래 명시). `PLAN_REVIEW`는 제작·검증 완료가 아니다.

## 전 문항 P/S 개별 판정과 수학 대조

| qid | 문제 P축·근거 | 해설 S축·독립 계산 / 도형 관계 |
| --- | --- | --- |
| q01 | KEEP — 이등변 ABC·BC 연장 D·122° 외각 | EXEMPT — 밑각 58°, ∠A=180−2×58=64° → ③ |
| q02 | KEEP — D와 각 이등분선·합동 표식 | EXEMPT — 잘못된 칸은 ① BAD=CAD이지 ∠B 아님, ④ 합동은 ASA이지 RHS 아님 |
| q03 | KEEP — 등변 ABC의 수직이등분선 AD와 P | EXEMPT — BD=CD, PB=PC, AD⊥BC 항상; BP=AP는 미보장 → ⑤ |
| q04 | KEEP — ∠C의 이등분선 CD와 교점 D | EXEMPT — ∠B=∠C=66°, ∠BCD=33°, ∠BDC=81° → ② |
| q05 | PLAN_REVIEW — D∈BA, E∈BC의 네 같은 길이 조건을 도형으로 표현할 필요 | PLAN_REVIEW — ∠BED=22°, ∠EDA=∠DAE=44°, ∠AEC=66°, ∠EAC=48° → ④; 외각 연쇄 |
| q06 | EXEMPT — 6개 직각삼각형의 숫자·조건은 문자 비교로 충분 | EXEMPT — ㄱ과 ㅂ 모두 빗변 7·직각변 4 ⇒ RHS 합동 → ① |
| q07 | KEEP — BC 중점 M과 두 수선발 D,E | EXEMPT — MB=MC, MD=ME, 두 직각 ⇒ △BMD≡△CME (RHS) → ③ |
| q08 | EXEMPT — 외심·내심 성질의 문장 비교 | EXEMPT — ② 둔각이등변의 외심은 외부, ⑤ 꼭짓점 등거리는 외심 → ②·⑤ |
| q09 | KEEP — 외심 O 및 세 변 수선발 M,L,N | EXEMPT — OM=ON은 일반적으로 성립하지 않음; ① |
| q10 | KEEP — O가 BC의 A 반대쪽인 둔각 삼각형 | PLAN_REVIEW — ∠OBC=∠OCB=14°, ∠ABO=38°, ∠C=52°, ∠A=104° → ④; O의 외부 위치와 반각 |
| q11 | KEEP — 이등변 C·외심 O·내심 I | PLAN_REVIEW — ∠A=∠B=64°, ∠IBC=32°, ∠OBA=38°, ∠OBC=26°, ∠IBO=6° → ②; 두 중심의 각 관계 |
| q12 | EXEMPT — 사각형 정의 문장 선별 | EXEMPT — ③은 정의 대신 판별 성질, ⑤ 대각선 동등만으로 등변사다리꼴 아님 → ③·⑤ |
| q13 | KEEP — 평행사변형의 O와 ∠OAD·ODA | EXEMPT — OA=OD와 두 대각선 이등분 ⇒ AC=BD → ⑤ |
| q14 | KEEP — 평행사변형 AB=7·AC=10·BD=16 | EXEMPT — △ABO 둘레=7+5+8=20cm → ② |
| q15 | KEEP — A,D 두 각 이등분선 및 BC 교점 E,F | PLAN_REVIEW — BF=9, CE=9, CF=13−9=4, EF=9−4=5, 합 18cm → ③; 중첩 구간 |
| q16 | KEEP — 한 쌍 대변 평행·길이 같음 합동 증명 | EXEMPT — ㉠은 BC=AD여야 하므로 AB는 틀림 → ①; 나머지 SAS 대응 성립 |
| q17 | EXEMPT — 평행사변형 판별 조건의 문장 비교 | EXEMPT — ② 한 쌍 대변 평행·같음, ④ 이웃각 연속 보각 ⇒ 평행사변형 → ②·④ |
| q18 | EXEMPT — 발문 자체가 학생에게 A 이등분선 작도를 요구 | EXEMPT — AB=AC, AD 공통, ∠BAD=CAD ⇒ SAS 합동, ∠B=∠C |
| q19 | KEEP — 외심과 꼭짓점 A,B,C의 위치 | EXEMPT — 같은 호 AC를 보는 중심각 ∠AOC=2∠B=124° |
| q20 | KEEP — 내심 I·두 이등분선 연장 D,E | PLAN_REVIEW — 2a+b=104°, a+2b=97° ⇒ a+b=67°, ∠C=46°; 각의 대응 관계 |
| q21 | KEEP — 평행사변형 대각선 AC | EXEMPT — 교차하는 두 평행선의 엇각 2쌍, AC 공통 ⇒ △ABC≡△CDA (ASA), 두 대변 같음 |

## 내용 관련 주의

원문·선택지·해설의 해당 산술과 도형 성질을 문항별 대조했으며 이 범위에서 명확한 신규 내용 모순은 발견하지 못했다. 이는 이미지의 좌표·호·마크까지 검증했다는 뜻이 아니다.

## 공식 production plan 제작 대상 (현 사이클 미작성)

- P축: q05-P.
- S축: q05-S, q10-S, q11-S, q15-S, q20-S.
- 각 `PLAN_REVIEW` 행의 계산과 관계를 실제 렌더 필드(점·선·같은 길이·직각·각도·닮음 대응)에 매핑한 **공식 실행형** `qNN-problem.plan.json` / `qNN-solution.plan.json`이 필요하다. 문제 그림은 답·풀이 파생점을 숨기고, 두 수준이 섞인 문항은 별도 패널로 분리한다.
- 최신 `AUTHOR_GUIDE.md`의 `construction-spike-v1` / `PLANE_FIGURE_v1` / `planeMarks` / `POLAR_POINT` / 필요시 `composite-panels-v1`을 우선 검토한다. 특정 필드·라벨·관계가 실제 지원되지 않음을 공식 엔진 오류/계약으로 확인한 경우에만 qid별 `ENGINE_CAPABILITY_PENDING`과 필요 기능·오류 코드를 기록한다. **이번에는 엔진 실행이 없으므로 지원/미지원 판정을 확정하지 않는다.**

## 검증 및 경계

- 원문과 정답·해설을 바탕으로 위 표의 각 qid 핵심 수학 계산·성질을 문서 수준에서 대조했다. 공식 수학 자동 검산, 공식 `plan-lint` shallow/full, 관련 비렌더 Node 테스트, XML·정적 `DRAWN_FEATURE_PARITY`, `git diff --check` 및 `git diff --cached --check`는 **환경상 NOT_RUN**.
- 신규 실행형 plan JSON이 없어 `sourceQuote`(capability 허용 시 현행 JS 연속 12–40자), `sourceConditions[].mappedTo`(실제 경로), `newVisualInformation`의 신규 plan 유효성은 **N/A — PASS 아님**. 후속 계획의 모든 주어진 조건과 그려진 표식의 일치 검사를 누락하지 말 것.
- 공식 plan 미완료·필수 검사 미실행으로 **Draft 유지 / 정상 PR 전환·main 병합 금지**. 현재 작업환경에는 Git 체크아웃이 없고 거절된 부분 체크아웃 복원은 재시도하거나 우회하지 않았다.
- 기존 JS·SVG·PNG·메타·4-slot·레거시, Draft #3964·#4014·#4017·#4020, #4014 q03-S 축 배율, #4017 왕운 q15 P/S 내용 OPEN, #956 EVIDENCE_DEBT, 기타 OPEN과 타 작업은 불변.
- 엔진 개발/수정, SVG/PNG 생성·렌더·복구, JS 이미지 연결, 학생 화면·모바일·인쇄/A4·출고·배포 검증: **NOT_RUN(사용자 지시상 제외)**.
