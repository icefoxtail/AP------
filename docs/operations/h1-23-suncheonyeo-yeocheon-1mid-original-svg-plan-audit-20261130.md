# 고1 기출 SVG production PLAN_ONLY — 2023 순천여고·여천고 1학기 중간 (2026-11-30)

## 1. 최신 원격 상태·작업 중복 확인

- 직전 2023 부영여고·순천고 **PR #3923은 병합됨**(사용자 제공 파일별 blob SHA 5/5 확인 보고, 이번에는 재작업하지 않음). 이번 착수의 fresh `origin/main` = `5bff5bea82dcf176448847304786bd014bdf843f` (#3924 이후).
- **정확히 두 시험지**: `archive/exams/original/high/h1/1mid/23_순천여고_1학기_중간_고1_기출.js`(23문항, 현행 `standardCourse` 23/23 공통수학1), `23_여천고_1학기_중간_고1_기출.js`(23문항, 현행 23/23 수학(상)). 각각 문제/해설 두 축, 총 **46문항·92축**. 새 연도의 교육과정을 과거 JS에 강제 적용하지 않았다.
- 현재 두 원본 JS, 두 공식 `archive/tools/geometry-equation/production/plans/<stem>/`의 실행형 plan 및 동일 시험지 공식 VISUAL_AUDIT/운영 감사서 여부를 `main`에서 대조: 기존 공식 plan/감사 **0**; 원본 문항 ID는 1~23 연속. 별도 레거시 `*_plans`나 메타를 공식 production plan으로 집계하지 않았다.
- 열린 PR **184건**(제목·본문 검색 전수), 실제 변경 파일 **183건 조회 성공**: **3,956개 경로 / 고유 3,784개**. 이번 두 source JS, 현행 연결 PNG/SVG, 신규 공식 plan·VISUAL_AUDIT·운영 감사서에 대한 **직접 경로 중복 0건(성공 목록 안에서)**. #1898 연결 오류를 재시도하여 실제 파일 목록 49개 확보했다.
- 열린 **#1405**에는 이번 두 시험지의 `archive/data/item-4slot/original/high/h1/1mid/*.4slot.json`이 있으나 **4-slot 메타**일 뿐 `production/plans/*.plan.json`이 아니다. 해당 메타·PT/TPL·JS 필드 변경 없음.
- 열린 **#1985**는 `23_여수여고_1학기_중간_고1_기출.js`와 두 문제 SVG, 설정 파일 두 개를 직접 변경 중이다. **여수여고는 충돌 대상이므로 본 두 시험지에서 제외**하며 파일·브랜치 보존.
- 열린 **#956**의 changed-file API는 재조회에도 `422 Sorry, this diff is taking too long to generate`로 실패. **그 PR의 변경 경로만 EVIDENCE_DEBT**. 전체 184건에 대해 무충돌을 입증했다고 주장하지 않는다. #956 본문은 CI 경로 필터 변경으로 설명되지만 실제 파일 전수 조회는 불가능했다.
- 실제 적용 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`. 엔진의 composite/poly·인용·매핑·도메인 계약을 따랐다.

## 2. 46문항 / 92축 독립 감사와 기존 자산

| 시험지 | 문항 | 문제 P 독립 판정 | 해설 S 독립 판정 | 현행 연결 문제 PNG | 현행 연결 해설 SVG | 신규 실행형 plan | 문항별 결과 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 23 순천여고 | 23 | EXEMPT 23 | BENEFICIAL 1 / EXEMPT 22 | 3 (q18·q22·q23) | 11 (q04·07·09·10·12·15·17·18·20·22·23) | **q20-S 1** | [전 문항 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고1_기출/VISUAL_AUDIT.md) |
| 23 여천고 | 23 | EXEMPT 23 | BENEFICIAL 1 / EXEMPT 22 | 0 | 8 (q13·14·15·16·17·18·20·22) | **q23-S 1** | [전 문항 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_여천고_1학기_중간_고1_기출/VISUAL_AUDIT.md) |
| **합계** | **46** | **46** | **46** | **3** | **19** | **2** | **92축** |

- 추가 SVG 필요성의 정확한 합계는 **REQUIRED 0 / BENEFICIAL 2 / EXEMPT 90 / BLOCKED 0**이다. 모든 46개 문항의 P·S를 각각 사유와 함께 기록했다. EXEMPT는 기존 자산으로 충분하거나 대수적 풀이가 완결된다는 판정이고 검수 미실행을 의미하지 않는다.
- 현행 `image`·`solutionImage` 참조 파일 **22/22 존재**. PNG 3개 원본을 실제로 열어 점·선·라벨·길이·그래프와 발문의 일치를 살폈다. PNG 3/3 형식 열기 성공, 현행 연결 SVG 19/19 XML 파싱·루트·`title`/`desc` 비어 있지 않음 확인. 수치·그래프 의미는 current JS와 별도로 대조했으나 **새 렌더·픽셀 실측은 수행하지 않았다**. 이전 버전이나 미연결 SVG는 현행 연결 분모에 넣지 않고 그대로 둔다.
- 원문 46문항에 대한 독립 SymPy 계산 **46/46 PASS**(복소수·전개·인수분해·판별식·비에타·부등식·구간 최대·나머지·정수 최적화). 핵심 비자명 점검:
  - 순천여고 q18: `0<a<6`, 직사각형 `12a−2a²`, APR `a²`, PBQ `(6−a)²` → `4<a<6`, `m+n=10`. 세 원본 PNG 점과 수선 대응을 확인.
  - 순천여고 q19: `h=g+2x³`는 몫이 이차식인 조건 때문에 일차식이고 최고차항 비교로 `h=−2x−2` → `g(−1)=2`.
  - 순천여고 q20: 끝값 `4t−4`, `4−12t`의 상한이 0인 해는 **t=1/3와 1**, 전환은 t=1/2, 합 **4/3**.
  - 여천고 q18: f의 x축 접점에서 `a²=4b`; 제2·제1사분면의 교점 두 근의 곱이 음수라 `b+d<0`, ㄱ·ㄷ 참·ㄴ 거짓.
  - 여천고 q23: 정수 막대 개수 m+n=9이므로 `m=1,…,8`; 넓이 `S=−4m²+36m`의 실수 연장 꼭짓점 `(9/2,81)`은 불가능, 정수 m=4,5에서 **80cm²** 최대.
- 내용·자산 불일치가 새로 발견되었다는 근거 없음. 문항 source, 기존 그림, 분류 메타, 4-slot, Windows 큐 및 범위 밖 PR은 수정하지 않았다.

## 3. 신규 공식 plan과 엔진 계약

1. [순천여고 q20-S](../../archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고1_기출/q20-solution.plan.json): `composite-panels-v1` 안의 `polynomial-spike-v1` 두 패널. 기존 연결 q20-S-v2의 `t=0` 예시와 달리 **t=1/3**일 때 `x=3`, **t=1**일 때 `x=−1`이 최대 0을 만드는 두 경계를 실제 x변수의 원 이차함수로 분리해 보여 준다. 문제 P에는 해를 공개하지 않는다. 구간 `−1≤x≤3` 두 패널 모두 적용.
2. [여천고 q23-S](../../archive/tools/geometry-equation/production/plans/23_여천고_1학기_중간_고1_기출/q23-solution.plan.json): `polynomial-spike-v1`에 응용문제의 서로 다른 축 배율 `applicationAxes:true`. 정수 m=4,5의 최대 넓이 80과 연속 연장의 꼭짓점 m=9/2, 81을 함께 둔다. caption과 설명에 **포물선 실수 연장은 보조 그림이며 m은 정수**라고 명시해 81을 실제 답으로 읽지 않도록 했다. 새 해설 그래프는 학생 JS에 아직 연결하지 않았다.
- 두 capability는 현재 AUTHOR_GUIDE에서 top-level `sourceQuote`를 지원한다. 실제 발문 연속 인용 **29자/26자**로 길이 12~40, 현행 JS `content`에 각각 그대로 존재 **2/2 PASS**. `number-line-figure-v1` 및 `stat-chart-figure-v1`의 최상위 sourceQuote 금지 계약을 이 두 그래프 plan에 잘못 적용하지 않았다.
- `sourceConditions[].mappedTo`의 실제 plan JSON 경로를 구성 요소까지 재귀 탐색 **13/13 PASS**. `newVisualInformation` **4/4** 모두 기존 SVG와 구별되는 결정적 교육 정보를 썼다. 원본 변수 x와 매개변수 t를 혼동하지 않음; 기존 JS 의미·화면 노출 경계 준수.
- **DRAWN_FEATURE_PARITY 정적 PASS 2/2**: q20 두 그래프의 계수·구간·해가 될 양 끝점의 높이와 q23 세 점의 함수식·정수 범위 최대를 독립 계산했다. 정적 PASS는 렌더 SVG의 픽셀·표지·레이아웃 검수가 아니다.

## 4. 수행한 공식 검사와 명시적 NOT_RUN

- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <두 파일> --shallow` : **OK 2 / FAIL 0 / SKIP 0**.
- 같은 도구의 full : **OK 2 / FAIL 0 / SKIP 0**. 실제 잠금 글꼴 `NotoSansKR.ttf` SHA-256 = `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`; 정본 `runtime-package-lock.json`과 일치하는 읽기 전용 `opentype.js` 1.3.4, `mathjax-full` 3.2.2 의존성을 사용했다. 부분 체크아웃에서 부족했던 공식 엔진 import 파일을 원래 Git 트리에서 복원했으며 기준·계약을 완화하지 않았다. 초기 dependency 불완전 결과는 최종 검증 PASS로 계산하지 않는다.
- JSON 구문·원본 인용·mappedTo·정적 수학 검산 PASS. `git diff --check`와 `git diff --cached --check`는 커밋 직전 최종 검사로 별도 실행하여 PR의 변경 파일 5개만 포함시키며, 실제 수행 결과는 PR 본문에 남긴다.
- 이번은 사용자가 한정한 **PLAN_ONLY**: 신규 SVG 렌더, 신규 PNG, 엔진 렌더 실패 복구, PC·390px·A4·인쇄·학생 화면, 실제 픽셀/시각 패리티, student JS 그림 연결, 학생 배포 및 Pages는 **모두 NOT_RUN**. full lint 합격을 화면 PASS나 신규 SVG 제작 완료라고 주장하지 않는다.
- PR 정상 병합과 main 파일별 blob SHA readback은 **PR 생성 후 수행**한다. 합격 결과와 PR/CI·배포 결과를 분리해 보고한다.

## 5. 다음 적격 후보 2건과 작업 인계

1. `archive/exams/original/high/h1/1mid/23_제일고_1학기_중간_고1_기출.js` — main 22문항, 현행 `standardCourse`가 공통수학1·공통수학2 혼재하므로 **실제 문항별 교육과정 바인딩을 유지/재검증**할 것. 같은 stem의 공식 production plan·감사 없음. 열린 성공 PR 경로에는 #1405의 별도 4-slot만 확인.
2. `archive/exams/original/high/h1/1mid/23_충무고_1학기_중간_고1_기출.js` — main 21문항·수학(상), 해당 공식 plan·감사 없음. 열린 성공 PR 경로에는 #1405 4-slot만 확인.

두 후보 모두 착수 시 최신 main·열린 PR 변경 경로·현행 JS와 자산·기존 공식 plan을 다시 확인하고, 충돌·기완료이면 정확히 두 건이 되도록 대체한다. **2023 여수여고는 #1985 충돌 해소 전 재선정 금지**. #956의 422를 계속 별도 EVIDENCE_DEBT로 기록한다.

```text
icefoxtail/AP------ 고1 기출 SVG production PLAN_ONLY 다음 1사이클을 실행해. 직전 2023 순천여고·여천고의 병합 PR 및 원격 blob SHA 확인 파일은 재작업하지 마. 우선 archive/exams/original/high/h1/1mid/23_제일고_1학기_중간_고1_기출.js와 23_충무고_1학기_중간_고1_기출.js를 최신 main·열린 PR 실제 변경 경로·기존 감사·공식 production plan과 대조해 정확히 두 시험지를 선정해. 제일고의 공통수학1·2 혼재를 실제 JS 기준으로 검증하고 #1405의 4-slot 메타는 공식 plan과 구별해. #956 변경 파일 422 조회 예외, #1985의 여수여고 source/SVG 충돌을 계속 확인해. 최신 AGENTS.md, archive/AGENTS.md, docs/agents/visual-svg.md, common.md, git-evidence.md, outcome-method-review.md 및 실제 production/AUTHOR_GUIDE.md를 읽고 전 문항 P/S 독립 감사·수학 검산·현행 JS/PNG/SVG 대조를 수행해. 필요한 공식 plan·VISUAL_AUDIT·운영 감사서, sourceQuote 지원 계약·mappedTo·newVisualInformation·정적 패리티·공식 shallow/full lint·git diff를 검증해. 기존 JS·자산·엔진·4-slot·다른 PR·Windows 큐를 보존하고 새 SVG 렌더·PNG·PC·390px·A4·인쇄·학생 화면·픽셀 패리티는 NOT_RUN으로 기록해. 정상 PR 병합과 원격 main 파일별 blob SHA를 확인하고 다음 두 시험지와 인계문을 제출해.
```
