# 중2 유사 2mid 2024 매산중·신흥중 — 원격 PLAN_ONLY 감사 DRAFT (2026-12-01)

## 결과 및 근거

- 작업 목표: 정확히 **두 시험지**의 원문·P/S 전수 수학/시각 감사와 공식 production plan 후속 설계. 공식 실행형 plan JSON은 미작성. 합계 **45문항·90축, KEEP 34 / EXEMPT 36 / PLAN_REVIEW 20 / BLOCKED_CONTENT 0**. 매산 q10 표현의 모호성 `CONTENT_WORDING_OPEN` 1건을 별도 보존.
- 원격 `main 652a0279256cff2a2283e2f76a7a12413f704e06`; JS Git blob: 매산 `66ce46a55d5e0756a73b1f44ea72a8fc866c8290`, 신흥 `0b1e91675d06c6c02c2df82d2d82dc4a586156ce`. 각각 24/21문항, qid 연속, 전 문항 중2·2015, 선택형/서답형 답·해설 비어 있지 않음.
- `archive/assets/images/<exact stem>/`의 기존 P SVG **19+15=34개**: 현행 JS 참조 34/34, GitHub 원격 파일 실재 34/34, `role=img`/`aria-labelledby`/`title`/`desc`/SVG element `id` 존재 문자열 점검 34/34. **XML 파서·실제 DRAWN_FEATURE_PARITY 아님**. 기존 S SVG 0, 인라인 `<img>` 0.
- JS 옆 레거시 `_plans` 매산 19개 / 신흥 15개는 존재하지만 **공식 production plan이 아님**. 정확한 stem의 현행 main 공식 production `plans/<stem>/`는 각 404. `docs/operations/` 현행 tree(1,879개 경로)에서 두 후보의 기존 전용 운영 감사 발견 0, 열린 PR의 해당 stem 직접 경로 일치 0.
- GitHub 열려 있는 PR **193건**, 실제 파일명 목록 **192건 4,047개 경로** 조회, 정확한 두 stem과 직접 충돌 0. **#956: GitHub API 422 `diff_not_available`**, 미조회 파일은 EVIDENCE_DEBT(실질 충돌 0으로 단정하지 않음). PR 제목·본문의 의미 충돌은 신규 변경 전 재점검 필요.
- 실제 사용한 문서: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(현행 main, 3-8/3-16 및 plan 계약). 추후 제작 시 실제 capability별 정본 계약·허용 최상위 필드 재확인.

## 두 시험지 P/S 판정 분모

| 시험지 | 문제 | 축 | KEEP | EXEMPT | PLAN_REVIEW | 기존 P SVG / S SVG |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| 2024 매산중 | 24 | 48 | 19 | 15 | 14 | 19 / 0 |
| 2024 신흥중 | 21 | 42 | 15 | 21 | 6 | 15 / 0 |
| **합계** | **45** | **90** | **34** | **36** | **20** | **34 / 0** |

세부 문항별 원문·답·해설 근거:
- `archive/tools/geometry-equation/production/plans/24_매산중_2학기_중간_중2_유사/VISUAL_AUDIT.md`
- `archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중2_유사/VISUAL_AUDIT.md`

### 후속 공식 production plan 20축 (JSON 미작성·lint 미실행)

- **매산 P 4:** q08(P: 내심 I/외심 O 상대 위치), q21(P: ① BA 연장·② 접기 수준 분리), q22(P: 원 활꼴/현·중심), q23(P: 마름모 대각선·분할). 발문 조건만 도식화하고 미지 답을 드러내지 않음.
- **매산 S 10:** q03(S: 수선발 RHA), q08(S: BI/BO), q13(S: 교점 G·H 및 28° 합동), q14(S: 평행사변형-등변사다리꼴), q18(S: 두 닮음 삼각형 2:3), q19(S: CDE/BFE·AFH/BFE 비), q20(S: AA 닮음과 13:3), q21(S: 서답형 수준별 분리), q22(S: 부채꼴-삼각형 차), q23(S: 대각선 면적·3:2 분할).
- **신흥 P 1:** q05(P: D∈BA·E∈BC, BD=DE=EA=AC 관계).
- **신흥 S 5:** q05(S: 22→44→66→48 외각), q10(S: 외심 O가 BC의 A 반대쪽), q11(S: 외심/내심의 다른 각 이등분선), q15(S: BF9·CF4·EF5 중첩), q20(S: ADB76°·AEB83°로부터 각 이등분식).
- 각 축의 새 파일 경로는 `production/plans/<exact stem>/qNN-problem.plan.json` 또는 `qNN-solution.plan.json`. 실제 제작 시 `sourceQuote` 허용 capability에 한해 현행 JS 연속 12–40자 발췌, `sourceConditions[].mappedTo` 실재하는 렌더 필드, `newVisualInformation`, `caption`, 접근성 설명, 보조선/각/길이 마크를 별도로 검증할 것.
- 현 사이클에는 공식 엔진 실행 및 오류 코드 없음: **ENGINE_CAPABILITY_PENDING 확정 사례 0 / 지원 여부 미판정 20축**. 임의로 unsupported 판정 또는 PASS 부여하지 않음.

## 기존 Draft·내용 문제 보존

- [Draft #3964](https://github.com/icefoxtail/AP------/pull/3964) 2021 신흥·연향 2final 90축/통계 plan4 및 미완료 보존.
- [Draft #4014](https://github.com/icefoxtail/AP------/pull/4014) 2023 신흥·연향 2mid 96축 및 q03-S `multi-curve-figure-v1` `axisScale:x=1,y=0.02`, `axisTickValues`의 배율·가독성 계약 추가 검증 OPEN. 현 Draft 파일 미수정.
- [Draft #4017](https://github.com/icefoxtail/AP------/pull/4017) 2023 왕운·이수 2mid 96축, 왕운 q15 P/S 내용 OPEN(평행사변형 반례 포함), PLAN_REVIEW 8축, Draft 불변.
- [Draft #4020](https://github.com/icefoxtail/AP------/pull/4020) 2023 향림·2024 금당 2mid 98축, PLAN_REVIEW 14축, 공식 lint 미완료, Draft 불변.
- **매산 q10 CONTENT_WORDING_OPEN:** ‘평행사변형이 아닌’ vs ‘평행사변형임을 보장하지 않는’의 양화 차이. JS·정답·해설 원문 수정하지 않음. #956의 파일 목록 조회 실패 및 다른 OPEN/작업·기존 자산 보존.

## 검증 범위 / 병합 차단

- 사용자 지시로 거절된 부분 체크아웃 복원은 재시도·우회하지 않음. 현 실행환경 경로 `/workspace/scratch/a11baf4204bd`에는 Git 저장소가 없음(`git status`: not a git repository). **공식 shallow/full plan-lint ENV_BLOCKED/NOT_RUN, 관련 비렌더 Node 테스트 NOT_RUN, 독립 XML 파서/DRAWN_FEATURE_PARITY NOT_RUN, 공식 자동 수학검사 NOT_RUN, `git diff --check`·`git diff --cached --check` NOT_RUN**. 위 문항 수식은 문서 수준 수학 대조이지 공식 테스트 PASS가 아님.
- 신규 공식 plan JSON 0이므로 신설 plan의 `sourceQuote`·`mappedTo`·`newVisualInformation` 검사는 **N/A (PASS 아님)**. 원격 PR 파일 비교는 Git 로컬 정식 diff를 대체하지 않는다.
- 기존 JS·SVG·PNG·메타·4-slot·레거시·엔진·타 Draft 전부 보존. **엔진 수정, 렌더·복구, SVG/PNG 생성, JS 이미지 연결, 학생 화면·390px·A4·인쇄·출고·배포 검증 = NOT_RUN(지시상 제외)**.
- **DRAFT 유지, ready/정상 PR 병합 금지**. 공식 plan 제작·shallow/full·관련 테스트·수학 별도 검산·정적 패리티·git diff 두 종류·fresh 충돌 점검이 충족된 후에만 전환/정상 병합 및 신규 파일별 원격 SHA 대조.

## 다음 사이클 예비 후보

1. `24_연향중_2학기_중간_중2_유사.js`
2. `24_왕운중_2학기_중간_중2_유사.js`

둘 다 현행 main의 원문 경로가 있고, 이번 192건 열린 PR 파일명 목록에서 정확한 stem의 중복 경로는 발견되지 않았음. 다음 사이클 착수 때 **최신 main·전체 PR·정확한 stem 공식 감사/plan·원문 문항수·내용·이미지**를 다시 확인할 것.
