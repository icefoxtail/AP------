# 2021 향림중·2023 금당중 중2 2학기 중간 유사 — SVG PLAN_ONLY 감사 (2026-12-01)

## 대상 선정·충돌 검토

- 착수 `origin/main=851f44eb73d3c785b55cb0d65b16c4f187eb2c7a`, 중간 재조회 `78f7dd22e155a0e6006a35c534fcc34383b905ad`, 발행 직전 재조회 `e854a4736c3c220162dc170c3737e38abb1c45a9`. 851→78 사이에는 `.archive-meta-register/auto/writer-state.json` 한 경로, 78→e854 사이에는 다른 고1 기출 공식 plan·감사서 8경로만 변경되어 이번 두 stem·운영 감사서와 직접 중복 0. 병합 순간에 main이 더 전진하면 PR 경로 충돌을 재확인한다.
- 우선 후보 그대로 채택: `archive/exams/similar/middle/m2/2mid/21_향림중_2학기_중간_중2_유사.js` **26문항·P/S 52축**, `.../23_금당중_2학기_중간_중2_유사.js` **25문항·P/S 50축**. 합계 **51문항·102축**. 두 JS 전 문항 `standardCourse=중2`, `curriculum=2015`; qid 연속. 정확한 두 stem의 공식 production plan·사전 감사서 0, 인접 `_plans`는 구식 계획으로 분리.
- 열린 PR 검색을 날짜 구간과 상위 100개로 합쳐 **188개 고유 열린 PR**의 제목·본문을 확인. 실제 변경 파일 조회 **187/188개**, 합계 **4,004 경로, 고유 3,822 경로**에서 이번 JS, 원래 asset, `production/plans/<exact stem>/`, 신규 운영 감사서와 직접 충돌 **0**. **#956** 조회는 빈 목록(기존 422 exception 이력); 실제 변경 경로 확인 불가이므로 **EVIDENCE_DEBT**, 188/188 완전 검증이라고 주장하지 않음. 별도 Draft **#3964**는 2021 신흥중·연향중 2학기 **기말** 유사 미완료이며 건드리지 않음.
- 직전 **PR #4007**은 원격 상태 `merged=true` 독립 재조회. 직전의 신규 blob SHA 7/7은 사용자 선행 보고이며 이번에 재계산한 결과로 쓰지 않음. 해당 팔마중·풍덕중 계획 재작업 없음.
- 읽은 현행 지침: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`와 현행 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `multi-curve-figure-v1`/`construction-spike-v1`/`PLANE_FIGURE_v1`/`MIDPOINT`/`CENTROID`/`graphPlan.regions`/`planeMarks.regions` 계약.

## 102축 독립 P/S 감사 결과

| 정확한 시험지 | P KEEP | P EXEMPT | S PLAN | S EXEMPT | 원래 문제 SVG | 원래 해설 SVG |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2021 향림중(26문항) | 12 | 14 | 3 | 23 | 12 | 0 |
| 2023 금당중(25문항) | 12 | 13 | 3 | 22 | 12 | 0 |
| **합계** | **24** | **27** | **6** | **45** | **24** | **0** |

- 두 `production/plans/<stem>/VISUAL_AUDIT.md`에 **q01~q26 / q01~q25 전 문항**의 문제(P)와 해설(S) 축을 각각 행으로 기록하고, 수학 결과·선택지·그림 필요성의 근거를 기재. P와 S의 분모가 각각 51이고 중복·누락 0.
- JS의 `image` 참조 **24/24**를 실제 `archive/assets/images/<stem>/qNN-problem.svg`에 대조. XML 24/24 파싱, SVG 루트·`role=img`·`title`·`desc` 및 `aria-labelledby`가 가리키는 실제 ID **24/24 PASS**. SVG 안 원래 도형·라벨 관계와 JS/설명 문구를 정적으로 대조. 이 검사는 기존 그림의 정적 구조·원문 관계 조사이며, 신규 SVG의 `DRAWN_FEATURE_PARITY` 또는 화면 픽셀 패리티라고 주장하지 않음.
- 이번 대상의 새로운 수학적 내용 모순 `CONTENT_BLOCKED` 0건. **기존 OPEN 유지**: 2021 팔마중 q04 (ㄴ·ㄷ·ㄹ·ㅁ이 참이나 선택지 불일치), 2021 왕운중 q05/q06/q12, **2020 풍덕중 2mid q13**, 2018 동산중 q06 및 다른 기존 내용 OPEN. 해당 JS·정답·그림의 수정은 이번 plan 범위 밖이며, 엔진 문제로 오분류하지 않음.

## 신규 공식 해설 plan 6개와 독립 검산

1. 향림중 `q10-solution.plan.json` (`multi-curve`): 두 직선의 정확한 교점 (2,0), y절편 (0,4)/(0,-1); 경계 `x=0`부터 `x=2`까지 영역. 넓이 `5×2/2=5`.
2. 향림중 `q24-solution.plan.json` (`multi-curve`): 선분 A(1,6)·B(4,3)의 경계 직선 `y=2x+4`, `y=2x-5`; 기울기 2를 유지하면 `-5≤b≤4`.
3. 향림중 `q25-solution.plan.json` (`multi-curve`): 물높이 직선 `y=3x+6`는 (4,18), (12,42)와 (24,78)을 지남. 기존 수조 문제 SVG는 보존, 해설 그래프만 plan.
4. 금당중 `q18-solution.plan.json` (`construction`): 대표 좌표 A(0,10), B(-9,0), C(9,0), D(0,0), G(0,10/3), G'(0,10/9). 면적 `[G'BD,G'BC,GBC,ABC]=[5,10,30,90]`; 작은 도형의 주어진 넓이만 의미 있는 음영.
5. 금당중 `q19-solution.plan.json` (`construction`): 대표 좌표 A(0,27), B(-9,0), C(9,0), G(0,9), G'(0,3), D(0,0). `GG'=6,G'D=3,GD=9,AG=18,AD=27`.
6. 금당중 `q25-solution.plan.json` (`construction`): 대표 A(0,12), B(-12,0), C(12,0), L(0,0), M(6,6), N(-6,6), P(0,6), G(0,4). `AP:PG:GL=6:2:4=3:1:2` 및 `[AMN,MGN,GBC]=[36,12,48]=3:1:4`.

위 수학 관계는 문제 해설 값을 독립적으로 SymPy 유리좌표·직선·다각형 면적 계산으로 재도출 **6/6 PASS**. 기하 대표 좌표는 문항에 없는 추가 조건이 아닌 설명용 배치로 각 plan `caption`에 밝혔고, 원래 P SVG의 좌표·바이트를 바꾸지 않았다. 문제 그림에는 정답 선공개나 신규 그림 연결 0개.

## 공식 계약·비렌더 검증

| 검증 | 실제 결과 |
| --- | --- |
| `sourceQuote` | 6/6 JS 발문·풀이의 정확한 연속 인용, 길이 12~40자 |
| `sourceConditions[].mappedTo` | **30/30** 해당 plan에 실제 존재하는 필드 경로; 조건-시각 요소 대응 |
| `newVisualInformation` | **12/12** 설명용 위치·교점·영역·중점·비례 정보 |
| 수학 검산·SOURCE_FEATURE_MAP | **6/6** 값·선분·무게중심·원문 정적 대응 |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **6 OK / 0 FAIL / 0 SKIP** |
| 같은 공식 lint **full** | **6 OK / 0 FAIL / 0 SKIP** |
| 관련 비렌더 Node 검사 | `construction-node-fields`, `construction-v1-operations`, `plan-lint-notes` **22 PASS**, `graph-multi-curves-g18a`, `graph-multi-curve-source-domain` **9 PASS** → **31 PASS / 0 FAIL** |
| 기존 P SVG 정적 XML·ARIA·JS 경로 | **24/24 PASS** (브라우저/픽셀 아님) |
| 엔진 계약상 신규 미지원 | **0**. 새 `ENGINE_CAPABILITY_PENDING` 0; 다른 라인의 미지원 상태는 변경·해소하지 않음 |
| 새 SVG의 `DRAWN_FEATURE_PARITY`/픽셀 패리티 | **NOT_RUN** — plan-only라 렌더 출력 없음 |
| 엔진·원본 JS·자산·메타/4-slot·레거시 `_plans` 변경 | **0** |

- full lint 환경은 저장소 `dependency-lock.json`의 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 대조와 `runtime-package-lock.json`의 임시 npm 의존성 설치 후 마련했다. 다운받은 글꼴·패키지와 임시 lint 결과는 Git 커밋 대상이 아님. 잠금/검사 완화 없음.
- **명시적으로 NOT_RUN**: 엔진 개발·수정, 실제 renderer/Chromium, SVG/PNG 생성·복구, 기존 그림 치환, JS `image`/`solutionImage` 연결, 학생 PC·390px·A4·인쇄 화면, 픽셀 검수, 등록·게시·배포. 별도 이미지·웹서비스 품질 PASS 주장 없음.
- PR 범위는 공식 plan JSON **6개**, 개별 `VISUAL_AUDIT.md` **2개**, 이 운영 감사서 **1개**, 모두 신규 **9개 파일**뿐. 계획 외 기존 파일 변경·삭제 0. `git diff --check`와 `git diff --cached --check`의 결과는 병합 직전 확인할 것.

## 다음 두 시험지 후보·인계

- 우선 `23_신흥중_2학기_중간_중2_유사.js`, `23_연향중_2학기_중간_중2_유사.js`(같은 `archive/exams/similar/middle/m2/2mid/`). 착수 시점 main에 JS 존재, exact-stem 공식 production plan 미발견, 조회 가능한 열린 PR 변경 경로에서 직접 충돌 0. **다음 사이클에서도 fresh main·열린 PR 경로·기완료를 재검사한 후** 두 건 확정; 충돌·기완료면 같은 범위의 적격 두 건 대체.
- 팔마 q04, 왕운 q05/q06/q12, 2020 풍덕 q13, #956 EVIDENCE_DEBT, 별도 Draft #3964와 모든 이전 OPEN을 그대로 유지. 다음 라인에서도 합치거나 재작업하지 않는다.
