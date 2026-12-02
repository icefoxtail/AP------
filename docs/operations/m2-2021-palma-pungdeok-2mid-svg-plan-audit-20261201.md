# 2021 팔마중·풍덕중 중2 2학기 중간 유사 SVG PLAN_ONLY 감사 (2026-12-01)

## 착수·대상·충돌

- 착수 원격 `main=9c40e1044167f5d4a3678fd49eb998a44b10331f`. 작업 중 병합으로 `main=df46cb0aa7adfc5e31152febcb743fa9b08f3ee8`까지 3커밋(26파일) 전진했고 변경 경로에 이번 두 exact stem·운영 감사서와 직접 중복 0. 최종 PR base는 발행 직전 fresh main으로 다시 정한다.
- 2021 팔마중 `archive/exams/similar/middle/m2/2mid/21_팔마중_2학기_중간_중2_유사.js`: 24문항/48축, `standardCourse=중2`·`curriculum=2015`. 2021 풍덕중 동일 폴더의 `21_풍덕중_2학기_중간_중2_유사.js`: 25문항/50축, 같은 교육과정. 합계 **49문항·P/S 98축**.
- 정확한 두 `production/plans/<stem>/` 폴더의 사전 공식 plan·감사서 **0**, 기존 JS 옆 `_plans`는 레거시로 독립 취급. 직전 2021 왕운중·이수중 PR #4002 병합·8/8 원격 blob SHA는 사용자 선행 보고이며 이번에 독립 재검증한 것으로 표시하지 않는다.
- 열린 PR **188건 제목·본문** 및 실제 변경 파일 **187/188** 조회. 총 **4,004 변경 경로(고유 3,822)**에서 이번 JS·기존 자산·신규 공식 plan·운영 감사서의 알려진 직접 중복 **0**. **#956** 파일 조회는 GitHub API 422 `diff is taking too long to generate` → **EVIDENCE_DEBT**, 완전한 188/188 경로 PASS 주장 금지. 별개 Draft **#3964**는 2021 신흥중·연향중 중2 **기말**이며 본 작업에 가져오지 않는다.
- 읽은 현행 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `visual-svg.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, `outcome-method-review.md` 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `construction-spike-v1`·`PLANE_FIGURE_v1`·`SOURCE_POINT`·`MIDPOINT`·`CENTROID`·`planeMarks` 필드 계약.

## P/S 독립 감사 분모

| 대상 | P KEEP | P EXEMPT | P BLOCKED_CONTENT | S PLAN | S EXEMPT | S BLOCKED_CONTENT | 기존 P SVG |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 팔마중 24문항 | 18 | 5 | 1 | 1 | 22 | 1 | 19/19 |
| 풍덕중 25문항 | 12 | 13 | 0 | 3 | 22 | 0 | 12/12 |
| **합계** | **30** | **18** | **1** | **4** | **44** | **1** | **31/31** |

- 정확한 q01~q24 및 q01~q25의 독립 문제(P)·해설(S) 판정과 문항별 직접 풀이·선택지 대조는 각 `plans/<stem>/VISUAL_AUDIT.md`에 행별 수록. 각 JS의 `image` 참조 **31/31**은 저장소 실경로 확인; SVG 본문 **31/31**에서 루트 SVG·`role=img`·`title`·`desc`·ARIA 연결 필드·중첩 SVG 태그 쌍 정적 확인. 이름·수치·기하 관계는 기존 설명과 문제 발문을 대조. 구조 정적 확인은 생성 출력의 **DRAWN_FEATURE_PARITY PASS가 아니다**.
- **새 OPEN — 2021 팔마중 q04 P/S:** 해설 자체가 ㄴ `∠DAB=∠ECA`를 참이라고 도출한다. ㄷ(수선 길이 합=DE), ㄹ(RHA 합동), ㅁ(사다리꼴 넓이)도 참이므로 옳은 조합은 **ㄴ·ㄷ·ㄹ·ㅁ**인데 선택지 다섯 개 중 없음. ⑤는 ㄴ이 빠졌다. 독립 반례 모델 `A=(0,0),B=(1,0),C=(0,1), l:y=-2x`에서 `D=(1/5,-2/5),E=(-2/5,4/5)`, `BD=2√5/5`, `CE=√5/5`, `DE=3√5/5`; 두 각 ㄴ은 같고 `DBCE` 넓이는 `9/10=(BD+CE)DE/2`. 기존 P SVG와 JS·선택지·정답을 변경하지 않고 **BLOCKED_CONTENT 2축**으로 보존하며, 별도 JS 수정 라인에서 최소 수정·재검산 필요. 엔진 제약과 혼동하지 않는다.
- **기존 OPEN 보존:** 직전 2021 왕운중 q05·q06·q12의 내용 문제, **2020 풍덕중 2중간 q13 BLOCKED_CONTENT**, 2018 동산중 q06 및 이전 사이클의 내용 OPEN, Draft #3964. **현재 2021 풍덕중 q13**은 `3:6=1:2` → 부피비 `1:8` → `96/8=12`이므로 해당 2020 OPEN과 다른 문항이다. 다른 라인의 OPEN을 해소·수정했다고 주장하지 않는다.

## 신규 공식 해설 plan·독립 수학 검산

- `21_팔마중_2학기_중간_중2_유사/q13-solution.plan.json`: 평행사변형 내부 P로 네 삼각형 분할. 정확한 유리 좌표 `A(0,0),B(12,0),C(15,5),D(3,5),P(57/10,13/6)`를 독립 SymPy로 재계산하여 **PDA=11, PAB=13, PBC=19, PCD=17**, `13+17=11+19` PASS. 임의 대표 배치이며 새 원문 좌표를 뜻하지 않음.
- `21_풍덕중_2학기_중간_중2_유사/q18-solution.plan.json`: `AD=10`, `BC=18`인 사다리꼴; 중점 생성 결과 **MP=5, MQ=9, PQ=4** PASS. P/Q는 두 대각선의 중점선 교점으로 실제 수학 객체에 대응.
- `21_풍덕중_2학기_중간_중2_유사/q20-solution.plan.json`: `G=centroid(ABC)`, `G'=centroid(GBC)`; **GG'=4, G'D=2, GD=6, AG=12, AD=18** PASS. 출력 이름의 prime은 `pointNames`로 처리.
- `21_풍덕중_2학기_중간_중2_유사/q21-solution.plan.json`: `D,E,F` 중점·`G` 무게중심. **[AFE]/[ABC]=1/8**, **[GEF]/[AFE]=1/3**, 곱 **[GEF]/[ABC]=1/24** PASS. GEF의 세 변만 해설 근거로 강조. 원문에 없는 불필요한 면색 0.

## capability 계약 및 검증 결과

| 검증 | 결과·분모 |
| --- | --- |
| sourceQuote | `construction-spike-v1` 4/4 정확한 JS 연속 인용, 길이 **30·22·17·15자**(각 12~40) |
| sourceConditions.mappedTo | **20/20** 실제 plan 필드 경로 유효 (팔마5/풍덕6+4+5), 원문 사실과 렌더 필드 정적 대응 |
| newVisualInformation | **8/8** 실질적인 해설 분할·높이·넓이비·중점관계(각 plan 2개) |
| 수학·단계별 SOURCE_FEATURE_MAP | **4/4** 독립 좌표·공식 계산 PASS, 원문과 값 대응 |
| 공식 `plan-lint.cjs --shallow` | **4 OK / 0 FAIL / 0 SKIP** |
| 공식 `plan-lint.cjs` full | **4 OK / 0 FAIL / 0 SKIP** |
| 관련 비렌더 테스트 | `construction-node-fields`, `construction-v1-operations`, `plan-lint-notes`: **22 PASS / 0 FAIL** |
| 엔진 기능 보완 | **0개**; 이번 4개는 현행 엔진 계약으로 검증, 기능 추가·수정 없음. 미지원 capability **0건**, 신규 `ENGINE_CAPABILITY_PENDING` 대상 없음 |
| 최종 SVG DRAWN_FEATURE_PARITY | **NOT_RUN** (렌더 금지; 정적 SOURCE_FEATURE_MAP과 별도) |
| Chromium·생성 SVG/PNG·기존 SVG 복구·JS 연결·학생 화면·PC/390px·A4·인쇄·출고·게시·배포 | **전부 NOT_RUN** |

- 공식 lint와 비렌더 테스트는 해당 저장소의 실제 engine/plan-lint 파일 및 SHA-256 **`194018e6…e252`**로 검증한 정본 NotoSansKR 폰트, lock에 맞는 Python 1.14.0/1.3.0 및 오프라인 npm 패키지로 실행. 이미지 출력/Chrome 실행은 하지 않음.
- **변경 경계:** 신규 `VISUAL_AUDIT.md` 2, `qNN-solution.plan.json` 4, 운영 감사서 1 = **7개 파일만 PR 대상**. JS, 원본 SVG/PNG, 공식 엔진 소스, 레거시 `_plans`, 메타/4-slot, 타 작업, Windows 큐 건드리지 않음. 원본 오류 보류를 고정하는 테스트·바이트 잠금도 만들지 않음.

## 다음 후보·인계

- **우선 2021 향림중 중2 2학기 중간 유사**와 **2023 금당중 중2 2학기 중간 유사**: 최신 `main`의 JS 존재, 정확한 stem 공식 production plan·해당 운영 감사서 미발견, 조회 가능한 열린 PR 실제 변경 경로에서 직접 중복 0. 다음 사이클 착수 시 fresh main·열린 PR·기완료를 다시 확인하고 충돌이면 적격 두 시험지로 대체.
- 이번 2021 팔마중 q04 내용 결함은 이번 plan PR과 독립적인 문항 수정 책임으로 인계; 2020 풍덕 q13 등 선행 OPEN/Draft #3964와 합치지 않는다.
