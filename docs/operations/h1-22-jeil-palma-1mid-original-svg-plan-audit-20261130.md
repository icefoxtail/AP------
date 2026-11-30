# 2022 제일고·팔마고 고1 1학기 중간 기출 SVG production PLAN_ONLY 감사 (2026-11-30)

## 대상·최신 원격·열린 PR 경로

- **정확히 두 시험지**: `archive/exams/original/high/h1/1mid/22_제일고_1학기_중간_고1_기출.js`(22문항, 문항별 `standardCourse` **공통수학1 22/22**) 및 `22_팔마고_1학기_중간_고1_기출.js`(22문항, 문항별 **수학(상) 22/22**). 합계 **44문항/88 P·S축**. 시험 연도에서 교육과정을 추정하지 않음.
- 착수 원격 `main` **e25bea8092f0dd764f1fb647c9b8b29cc1f8ea20**. 작업 중 `main` **78dc2d14f5edb7f4bc121213c71a7f0574369b93**로 3커밋 이동했으나 GitHub compare에서 변경 5경로는 모두 `tests/`이고 두 원본 JS·자산·공식 plan·신규 감사 경로 변경 **0**. 직전 복성고·순천여고 #3942는 **MERGED**(병합 SHA `2d51f2aed27709651d01552899070ce9f87ccb7b`)로 확인; 재작업 0.
- 착수 열린 PR **188건**의 실제 파일 목록 조회 **187건 성공**, 합계 **3,993 경로/고유 3,810 경로**. 조회 가능 PR에서 대상 두 JS·연결 이미지·공식 `production/plans/<stem>`·신규 감사서의 직접 파일 경로 충돌 **0**. **#956**은 GitHub API 변경 목록 422 (`diff not_available`, diff generation too long)로 조회 실패하여 **EVIDENCE_DEBT**. 188/188 성공으로 기재하지 않는다.
- **#1405**는 두 시험지의 `archive/data/item-4slot/original/high/h1/1mid/<stem>.4slot.json`을 변경하는 정상 열린 **4-slot 메타 PR**이며 공식 제작용 `production/plans` 실행형 plan과 다른 경로·계약. **#3457**은 `similar/high/h1` 제일고 **유사** `_plans` 2건이므로 현재 **original** 대상 경로와 별개. **#1985**는 열린 Draft로 2023 여수여고 고1 중간 JS·문제 SVG·config를 실제 변경하므로 해당 여수여고는 충돌 후보로 제외; 이번 2022 두 시험지의 경로는 없음. **#3930**은 열린 Draft로 Pages 구성 재사용 관련 6경로를 변경하며 이번 범위 직접 충돌 0.
- 착수 시 두 대상의 공식 실행형 qNN-*.plan.json과 시험지별 VISUAL_AUDIT.md **0건**(복수 명명 레거시 `_plans`, 원본 그림 SVG/PNG, exam-figure-ledger, 4-slot 메타와 구분). 이번 증분은 **실행형 JSON 1 + VISUAL_AUDIT.md 2 + 본 운영 감사 1 = 신규 4파일**. 현행 JS·PNG·SVG·엔진·4-slot·레거시·다른 PR·Windows 큐 변경 0.
- 직접 읽은 현행 지침: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, `docs/agents/typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 수직선 capability·공식 계약. 이전 요약문만으로 plan 형식을 대신하지 않음.

## 44문항/88축 전수 독립 감사·수학 검산

| 학교 | P REQUIRED(기존) | P EXEMPT | S BENEFICIAL(기존) | S BENEFICIAL(신규) | S EXEMPT | 합계 |
|---|---:|---:|---:|---:|---:|---:|
| 제일고 | 1(q03 PNG) | 21 | 3(q17,q18,q22 SVG) | 1(q07) | 18 | 22문항/44축 |
| 팔마고 | 0 | 22 | 8(q06,q11,q14,q15,q17,q19,q21,q22 SVG) | 0 | 14 | 22문항/44축 |
| **합계** | **1** | **43** | **11** | **1** | **32** | **44문항/88축** |

- 문항별 **P와 S의 별도 이유, 정답·수학 계산, 기존 시각자료 대조**는 [제일고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/22_제일고_1학기_중간_고1_기출/VISUAL_AUDIT.md) 22행과 [팔마고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/22_팔마고_1학기_중간_고1_기출/VISUAL_AUDIT.md) 22행. 미판정 **0**, BLOCKED **0**. 현행 JS `node --check` **2/2 PASS**, ID 중복 0, 연결 경로 **12/12 존재**(제일고 PNG 1·S SVG 3, 팔마고 S SVG 8).
- 제일고 q03 원본 PNG **1/1 직접 열람**: 빈칸 표·주어진 계수·실제 조립제법의 표기 배치를 확인했고 P 도판에 답을 채우지 않았다. 연결 SVG **11/11 XML 파싱**, 루트 title·desc **10/11**. 팔마고 **q17-solution.svg** 1개는 기존 접근성 제목·설명 없음(루트 role=img 있음)으로 **후속 결함**; SVG 원본·JS는 이번에 보존. 다른 10개는 title·desc 존재. 기존 제목의 수학 관계(제일고 그래프 후보·접점, 팔마고 구간·경계·삼각형)는 현행 JS 해설과 정적으로 대조했으나 실제 시각 레이아웃 품질의 승인은 아님.
- 제일고 q07의 다항식은 정확히 `(x−a)(x²+a+1)`; `a²+a+1=(a+1/2)²+3/4>0`이므로 첫 인수의 근과 이차인수의 근이 절대로 겹치지 않는다. 독립 SymPy 실근 집합 계산 결과 `f(−2),f(−1),f(0),f(1),f(2)=(3,2,1,1,1)`, 합 **8**, ④. 제일고 q17 판별식/매개변수 범위·q18 두 접선 후보/실교점·q22 접점 x=3/근 −1·5, 팔마고 q13 약수 24의 8개·q15 경계 a=3·q22 m<3 및 최소 m=−1도 별도 SymPy 계산 PASS. 나머지 문항들은 각 VISUAL_AUDIT의 등식·답/보기·진위에 따라 문항별 재계산.
- **후속 내용 표현 문제(범위 밖)**: 제일고 q02 발문의 `이차식`은 실제 `x⁴+x³−4x²+x+1`의 **4차식**과 어긋난다. 인수 `x²+3x+1`, 답 ③은 맞음. 이번 범위는 JS 불변이므로 원문 표현의 최소 수정은 시험지 소유 수정 라인으로 인계한다(수학 정답 오류로 허위 분류하지 않음).
- 현행 원시 PDF 실바이트가 이 체크아웃에 없어 PDF 원문 대조는 **EVIDENCE_DEBT**. 원본 유실을 추정하거나 원시 근거 없이 PDF 대조 PASS라고 적지 않는다. 본 검산은 현행 JS와 실제 연결된 그림을 기준으로 함.

## 신규 공식 plan 및 계약·정적 패리티

| 대상 | 실제 렌더 필드와 수학 관계 | sourceQuote 계약 | sourceConditions / mappedTo | DRAWN_FEATURE_PARITY |
|---|---|---|---|---|
| 제일고 q07 **solution** | `number-line-figure-v1`: SET `a<−1`, POINTS `a=−1`, SET `a>−1` 각 3/2/1개. 열린 끝점과 가운데 한 점으로 세 경우를 독립 표시 | 실제 JS solution **20자** 연속 인용 `실근 $x=a$는 항상 한 개 있다.`를 VISUAL_AUDIT에 보존. 이 capability는 top-level `sourceQuote` **미지원**, JSON에 불법 필드 미기재 | **3조건/실제 그리는 필드 6경로** | **PASS** — 현행 인수분해·경계 포함 관계·정적 밴드/점/행라벨 독립 대조 |

- 신규 JSON **1/1**; `sourceConditions` **3/3**, `mappedTo` 실존·그리는 경로 **6/6**, `newVisualInformation` **2/2**, `caption`·`accessibilityDescription` 비공백 **1/1**. 문제 P 신규 계획 **0**으로 미공개 답 선노출 없음. 판별식과 근의 중복을 건너뛰어 3·2·1 표기를 지어낸 것이 아님.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <q07 plan>`: **OK 1 / FAIL 0 / SKIP 0**. 같은 공식 `plan-lint.cjs --json <q07 plan>` **full: OK 1 / FAIL 0 / SKIP 0**, size 512×389 정적 산출. 초기에 희소 체크아웃의 공용 모듈·자료가 없어 검사가 실행되지 못한 기록은 해당 의존성 경로를 복원하고 공식 명령을 재실행해 최종 성공으로 대체함. `numberLineCaption` 길이 오류도 수정한 최종 JSON에 대해 재검증.
- **ENGINE_CAPABILITY_PENDING 0**(정적 계약상 결손 확인 없음). 정적 PASS는 SVG 출력·실측 라벨 충돌·픽셀 파악을 보증하지 않으므로 실제 렌더 단계에서 다시 검증해야 한다.

## 기술 단계 구분 및 범위 보호

| 단계 | 상태·증거 |
|---|---|
| JS 구문·ID·자산 실재 / SVG XML·title/desc / 주요 독립 수학 검산 | 위 실제 분모에 한하여 **PASS**; 팔마고 기존 SVG title/desc 1건 누락 별도 기록 |
| 공식 plan-lint shallow 및 full | 각각 **1/1 PASS** |
| sourceQuote 지원 계약·mappedTo·newVisualInformation·도판 정적 정보 패리티 | q07 해설 **PASS**; 수직선 top-level sourceQuote 미지원 계약 준수 |
| `git diff --check`, `git diff --cached --check` | **둘 다 PASS**, 단계별 직접 실행. 스테이징은 위 신규 4파일만 |
| 신규 SVG 렌더 / PNG / Chromium | **NOT_RUN** (사용자 PLAN_ONLY, 실행 금지) |
| 학생 문제·해설 PC / 390px / A4 / 실제 인쇄 / 게시·학생 화면 / 픽셀 패리티 | **NOT_RUN** (사용자 PLAN_ONLY) |
| 원본 PDF 실바이트 검증 | **EVIDENCE_DEBT** (해당 원시 PDF 미확보) |
| PR 생성·병합 / 원격 main 파일별 blob SHA | 작성 시점 미실행. 최종 완료 보고에 PR·병합 SHA와 **4/4** 원격 대조를 별도로 기록할 것 |

## 다음 1사이클 후보 (이번 수정·감사 대상 아님)

1. `archive/exams/original/high/h1/1mid/22_효천고_1학기_중간_고1_기출.js` — 22문항, 현행 `standardCourse` 수학(상), 공식 `production/plans/<stem>/q14-solution.plan.json` **기존 1개** 있으므로 보존·재검증할 것.
2. `archive/exams/original/high/h1/1mid/21_강남여고_1학기_중간_고1_기출.js` — 26문항, 현행 문항의 `standardCourse` **전부 미기재**(메타 추정·자동 생성 금지). 실제 JS·교과 내용으로 문항별 분류 기록을 남길 것.

이번 착수 main·조회 가능 열린 PR에서 두 다음 후보의 원본 JS·공식 production plan 직접 충돌은 없으며 #1405의 4-slot 파일만 따로 걸린다. **착수 시 최신 main/열린 PR 실제 변경 파일·기존 감사·기완료 중복·#956 예외를 다시 확인**한 뒤, 충돌/기완료면 대체하여 정확히 두 시험지만 진행한다.
