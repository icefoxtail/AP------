# 고1 기출 SVG production PLAN_ONLY — 2023 팔마고·한영고 1학기 중간 (2026-11-30)

## 1. 최신 main·열린 PR·정확히 두 시험지

- 직전 `2023 제일고·충무고` **PR #3926 MERGED** 확인. 이전 보고의 원격 blob SHA 5/5는 직전 작업의 결과로만 인용했고 그 파일을 다시 쓰지 않았다.
- 착수 원격 `main` **`35a922c1559d81bef7204b141df81dc6b6778073`**. 해당 Git 트리의 JS·연결 자산·공식 plan 및 기존 감사 경로를 조사했다. 이 시점 main에서 다음 두 대상의 공식 production plan·VISUAL_AUDIT·운영 감사는 **0건**.
- ① `archive/exams/original/high/h1/1mid/23_팔마고_1학기_중간_고1_기출.js` — **22문항**, `standardCourse` 공통수학1 22/22.
- ② `archive/exams/original/high/h1/1mid/23_한영고_1학기_중간_고1_기출.js` — **21문항**, `standardCourse` 수학(상) 21/21. JS 안 `examTitle`의 `2023_...수학상`과 실제 JS 파일 stem을 혼동하지 않았다.
- 정확히 **43문항 / P 43축 + S 43축 = 86축**. 두 대상 모두 최신 main의 공식 plan과 완료 감사 0, 열린 성공 변경 경로의 해당 JS·연결 자산·신규 산출물 파일 단위 직접 충돌 0.
- 열린 PR **184건**의 제목·본문을 확인하고 PR별 실제 파일 목록 API **183/184 성공**. 성공 분모에서 **3,956개 변경 경로 / 고유 3,784개**. #1405의 변경 경로에는 두 후보의 `archive/data/item-4slot/original/high/h1/1mid/<stem>.4slot.json`이 포함되지만 이는 **4-slot 메타**이며 실행 가능한 공식 `archive/tools/geometry-equation/production/plans/<stem>/*.plan.json`이 아니다. 4-slot·PT/TPL·메타를 수정하지 않았다.
- #1985는 여수여고 2023 1중간 JS, 그 문제 SVG q16·q17, production config q16·q17의 **5개 직접 경로**를 변경 중이다. **여수여고를 이번 후보로 쓰지 않음**, 기존 작업 보존. 그 PR이 엔진 및 AUTHOR_GUIDE도 변경 중이므로 이번에는 **현재 main의 정본**에서 plan을 작성하고 타 PR 엔진을 수정하지 않았다.
- #956의 changed-filenames API는 재확인에도 **422 `diff taking too long to generate`**. 설명에서는 CI workflow 변경이라고 하지만 실제 변경 파일을 검증하지 못한 상태여서 **`EVIDENCE_DEBT: 1 open PR`**로 남긴다. 전체 184개를 완전 무충돌 확인했다고 말하지 않는다.

## 2. 현재 JS, 자산 및 전 qid 수학·P/S 판단

| 시험지 | 현재 문항·축 | 신규 그림 불필요 P | 신규 그림 불필요 S | 신규 BENEFICIAL S | 직접 연결 P PNG | 직접 연결 S SVG | 새 공식 plan |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 팔마고 | 22 / 44 | 22 | 21 | **q22** | 2 (q05·19) | 4 (q05·07·17·20) | 1 |
| 한영고 | 21 / 42 | 21 | 20 | **q12** | 0 | 6 (q03·11·15·17·20·21) | 1 |
| **합계** | **43 / 86** | **43** | **41** | **2** | **2** | **10** | **2** |

**REQUIRED 0 / BENEFICIAL 2 / EXEMPT 84 / BLOCKED 0**, 별도 원문 결함 `CONTENT_AMBIGUITY_SOURCE` 1. 총합의 근거와 모든 qid에서 별도로 내린 P/S 판정 및 계산은 [팔마고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고1_기출/VISUAL_AUDIT.md) · [한영고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/23_한영고_1학기_중간_고1_기출/VISUAL_AUDIT.md) 두 표에 있다.

- 현행 JS 이미지 참조 **12/12 파일 존재**. 기존 PNG **2/2 직접 열어** q05 직사각형 P-Q-R-O·기울기 −2, q19 조립제법의 계수 `1,−2,−1,3`과 풀이 전 빈 칸 확인. SVG **10/10 XML 파싱**, 전부 루트 `role=img`·`<title>`·`<desc>` 존재. 이 중 일부 `<desc>`는 정해진 일반 설명이므로 교육적 접근성 우수라고 단정하지 않는다. 현재 JS에서 쓰지 않는 과거 버전 SVG는 보존하고 이 분모에 세지 않았다.
- 독립 **SymPy 1.14.0**으로 43개 해설이 제시한 수치·기호 결과를 별도 식에 대입해 교차 계산했다. 그중 **42문항은 현재 조건으로 유일한 값이 확인**, **한영고 q19는 해설 해석과 수치 일치하지만 조건이 모호**하다. 따라서 **문항 수학 유일성 43/43 PASS가 아니다**.
- **한영고 q19**: 원문은 `어떤 이차식 f(x)`라고만 해 `f(x)=(x²−5x+5)`와 `f(x)=−(x²−5x+5)`가 모두 사차식의 제곱근이다. `k=1`은 유일하지만 `f(5)=5` 또는 `−5`여서 `k+f(5)=6` 또는 `−4`. 정답 `6`으로 유일화하려면 `f(x)`의 최고차항 계수 1 등 조건이 더 필요하다. **현행 JS·보기·정답·메타는 이번에 변경하지 않았다**. 별도 원문/정답/해설 수리 라인에 직결 인계한다. 이는 SVG 엔진의 capability 문제가 아니라 발문 결함이다.
- 대표 독립값: 팔마고 q05 `S=−2(a−1)²+2`, q17 `min g=−3A`와 `A=1/2`, q20 꼭짓점 `(1,4)`/절편 `−1,3`, q22 `Σ(a−b)²=0 → a=b=c`; 한영고 q12 `(x−2)²(x+5)`와 `r=2,h=9`, q13 교대합 `+2`·전체합 `−2`, q21 두 경계 `6< x≤8`. 이미지/해설 안의 설명은 실제 식과 대조했다.

## 3. 신규 공식 도판 2개·계약과 정적 DRAWN_FEATURE_PARITY

1. [팔마고 q22-S](../../archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고1_기출/q22-solution.plan.json): `construction-spike-v1`의 `PLANE_FIGURE_v1`. `A(0,0)`, `B(4,0)`과 엔진 `POLAR_POINT`로 얻는 `C(2,2√3)`은 **비례만 표현하는 임의 내부 척도**(실제 변 길이가 4라는 조건 아님). `displaySegments`의 삼각형 세 변 길이는 모두 4이고 `planeMarks.equalLengths[0]`가 세 변의 동일 눈금, `planeMarks.expressionLabels[0]`가 변수 a를 실제로 표기한다. 원문의 양의 변 길이와 `a=b=c` 결론을 새 그림에서 구별해 보여 준다.
2. [한영고 q12-S](../../archive/tools/geometry-equation/production/plans/23_한영고_1학기_중간_고1_기출/q12-solution.plan.json): `solid-figure-v1` `CYLINDER` 반지름 2·높이 9, `dims` 두 치수선. `x=4`의 r(x)=x−2, h(x)=x+5를 직접 계산해 그린다. 그림의 기하에서 `r:h=2:9`, 겉넓이 계수 `2r(r+h)=44`; P에는 이 도형이나 답을 선공개하지 않는다. 실제 주어지지 않은 cm 단위도 부여하지 않았다.
- 두 capability 모두 현재 AUTHOR_GUIDE에서 최상위 `sourceQuote` 지원. 발문 연속 인용 **31자 / 26자 (2/2 PASS)**. 모든 `sourceConditions[].mappedTo`의 실제 JSON 노드·그려지는 필드 **13/13 PASS**. `newVisualInformation` **4/4**, 명시된 표식·치수는 실제 plan 필드에 있으며 caption만으로 대체하지 않음. 원문 값/도형 수학을 별도 계산한 **DRAWN_FEATURE_PARITY 정적 2/2 PASS**.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <두 경로> --shallow` **OK 2 / FAIL 0 / SKIP 0** 및 옵션 없는 **full OK 2 / FAIL 0 / SKIP 0**. 부분 sparse checkout의 누락된 엔진 의존 파일과 잠금 폰트·노드 패키지를 복원·읽기 전용 재사용해 **최종 두 검사를 재실행**한 결과다. 최초 실패(모듈 ENOENT/폰트 ENOENT, q22 공개 텍스트 미비)는 최종 버전에서 해결하고 중간 실패를 PASS에 산입하지 않았다.
- 고정 자산 증거: `NotoSansKR.ttf` SHA-256 **`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`**; `cindyjs 0.0.5`의 `Cindy.js` SHA **`7f022f77…3493f2fc4`**, `mathjax-full 3.2.2`의 `js/output/svg.js` SHA **`62f886e9…81c2`**는 실제 `dependency-lock.json`과 일치; `opentype.js 1.3.4`, SymPy 1.14.0 확인.

## 4. PLAN_ONLY 실행 경계·Git 검사·후속

- 현재 JS `node --check` **2/2 PASS**(내용 변경 없음). 새 파일은 정확히 **5개**(두 공식 JSON plan, 각 VISUAL_AUDIT, 본 운영 감사서). 기존 JS·SVG·PNG·엔진·AUTHOR_GUIDE·메타·4-slot·타 PR·Windows 로컬 큐·publication follow-up 변경 0.
- 신규 SVG 렌더·PNG, Chromium, PC·390px·A4·인쇄·학생 화면, 실제 시각/픽셀 패리티, 원본 JS 그림 연결·게시/배포: **모두 NOT_RUN**. Full lint 통과는 렌더와 학생 경험 PASS가 아님. 향후 실제 출고 라인은 렌더·화면 검수와 q19 콘텐츠 별도 수리 후 진행한다.
- Git diff 검사·PR 병합·원격 blob 검증은 이 문서 작성 뒤 실제 수행해 **PR 본문/최종 인계에서 실행한 명령·결과·SHA를 따로 증명**한다. 이 문서에 실행 전 PASS를 미리 기록하지 않는다.

## 5. 다음 두 후보 및 다음 담당자 인계

이번 작업 파일을 제외한 2022 원본 중간 후보를 확인했다. 성공 조회된 열린 PR의 해당 JS·그림·공식 plan·운영 감사 경로와 직접 충돌 0, 현재 main의 공식 plan·감사도 0이다. #1405의 4-slot은 별개이고 #956의 미조회 부채는 남는다.

1. `archive/exams/original/high/h1/1mid/22_강남여고_1학기_중간_고1_기출.js` — 현행 **24문항**, 수학(상) 24, 연결 문제 이미지 4·해설 이미지 7.
2. `archive/exams/original/high/h1/1mid/22_금당고_1학기_중간_고1_기출.js` — 현행 **21문항**, 수학(상) 21, 연결 문제 이미지 0·해설 이미지 5.

이 수치는 이번 `main` 기준 후보 발견용이며 다음 주기 착수 때 원격 main과 열린 PR의 실제 변경 파일을 다시 조회해야 한다. 한영고 q19의 **답 비유일성**은 새 사이클에서 임의 JS 교정하지 말고 별도 승인 범위에 전달할 것.
