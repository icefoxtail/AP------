# 고1 기출 SVG production PLAN_ONLY — 2020 효천고·2019 강남여고 1학기 기말 (2026-11-30)

## 범위·정본·원격 중복/충돌 증거

- 이번 사이클은 정확히 **두 시험지** `archive/exams/original/high/h1/1final/20_효천고_1학기_기말_고1_기출.js`(23문항)와 `19_강남여고_1학기_기말_고1_기출.js`(25문항). 직전 2020 매산여고·순천여고 **PR #3862는 MERGED**이고 원격 blob 4/4 일치가 보고된 완료 건으로 간주해 재작업하지 않았다.
- 착수 시 원격 `main=f7b4eed35ea2206be25760a52d52e02e6f8161a2`를 조회하고 별도 희소·treeless 작업 브랜치 `work/h1-20-hyocheon-19-gangnam-svg-plan-20261130`에서 검수했다. 원본 JS blob 효천고 `b65c1182dc877358e948b128af4b803d7529ba88`, 강남여고 `c08a9461e5675176d55cedd03e43d8ab5ecfcdd1`. 각 파일의 1–23 / 1–25 id 연속, 원문·선택지·정답·해설, `standardCourse=수학(상)`을 확인했다.
- 열린 PR **161건 제목·본문 및 실제 변경 파일 조사**. 일반 변경경로 API **160건/3,808경로**, PR **#956**은 API 실패 뒤 GitHub REST `pulls/956/files?per_page=20&page=1..7`로 **133/133경로 복원**. 합계 **161/161건, 3,941경로(고유 3,765)**; 정확한 두 JS·자산·공식 plan 폴더·신규 감사서 경로와 직접 충돌 **0**. 과거 #1405의 다른 학기 4-slot 작업은 동일 JS/production 경로가 아니다.
- PR 제출 직전 다시 열린 PR을 조회하니 **163건**으로 #3867(10파일)·#3868(2파일)이 추가되어 있었다. 두 PR의 실제 파일도 대조해 **163/163건, 3,953경로(고유 3,777), 이번 정확한 변경 경로 직접 충돌 0**을 확인했다. `main`은 여전히 착수 SHA와 동일했다.
- `production/plans/<exact exam stem>/`에 이번 두 시험지의 **기존 공식 실행형 plan 0**, 고1 운영 감사 문서에도 동일 시험지 완료 이력 **0**. 연결돼 있던 과거 SVG는 공식 JSON plan으로 세지 않는다. Windows 로컬 큐 사용 없음.
- 실제 읽은 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`, 현행 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 number-line·source·해당 거절 계약. 기존 JS·PNG·SVG·엔진·기타 작업 변경 없음.

## 전 문항 P/S 독립 감사 — 48문항 × 2축 = 96축

| 시험지 | 문항 / P+S | 문제 PNG 기존 | 해설 SVG 기존 | 기존 그림 충족 축 | EXEMPT 축 | 신규 plan 대기 축 |
|---|---:|---:|---:|---:|---:|---:|
| 2020 효천고 | 23 / 46 | 6 | 16 | 22 | 23 (P 17 / S 6) | **1 (S q14)** |
| 2019 강남여고 | 25 / 50 | 7 | 19 | 26 | 24 (P 18 / S 6) | 0 |
| **합계** | **48 / 96** | **13** | **35** | **48** | **47** | **1** |

- `production/plans/20_효천고_1학기_기말_고1_기출/VISUAL_AUDIT.md`의 **46/46축**, `production/plans/19_강남여고_1학기_기말_고1_기출/VISUAL_AUDIT.md`의 **50/50축**에 각 P/S 별도 판정·필요성·그림-원문 대비·문항별 계산값을 기록했다. `BENEFICIAL·기존`은 현행 정보 역할이고 렌더 PASS가 아니다.
- **48/48문항** 발문·보기·정답·해설을 다시 대조하고 독립 SymPy 정확산술 **48/48 PASS**. 최초 진단 스크립트에서 3개 값이 Python 부동소수점 `4.4`, `5.0`, `3.162277...`으로 계산돼 정확한 유리수·근호와 동등성 검사 오탐이 발생했고, 입력을 `Rational`로 보정해 같은 원문에 **48/48 PASS**를 재현했다. 원본 JS·정답·해설을 바꾼 것은 없다.
- 핵심 수학: 효천고 q02 `−4<x<5`, q13 연립방정식 해 네 쌍과 최대 3, q14 유일 정수 `a=−1`·해 정수 `{0,1,2}`, q15 실제 좌표·이등분선·면적비 `8−2√7`, q17 `C=(11,9)`와 제1사분면 조건, q18 두 퇴화점 제외 원의 자취, q19 `r²=8/5`, q20 `a+b=−6`, q21 두 C 분기 최댓값 `3√2`, q23 `P=(−8,−6)`. 강남여고 q06 수직 점곱, q12 k=3·13, q14 m+n=−4, q15 `√65`, q16 4번 이동 후 (7,7), q18 b의 닫힌 구간, q20 PQ 거리, q21 `6/5≤t≤4`, q22 B 사분면의 유일 직선, q25 넓이 차 5.

## 기존 시각 자료 대조·정적 경계

- 현행 문제 PNG **13/13 직접 열람**, 원문에서 필요한 점·선·각·방향을 대조했다. 효천고 q15/17/18/20/21/23 6개, 강남여고 q14/17/19/20/21/22/25 7개. 강남여고 q19·q22는 원문의 글만으로 방향이 정해지지 않아 **그림이 반드시 필요**하며 원본 PNG를 보존했다. 스캔 테두리와 일부 글자의 흐림은 별도 학생 화면 검수 과제이지 이번 PLAN_ONLY의 렌더 PASS가 아니다.
- 원문 JS가 참조한 현행 시각 자산 **48/48 실재**. 연결 해설 SVG **35/35 XML 파싱·`role=img`·`title`·`desc`**. 이미지를 대체하지 않고도 두 자산 폴더의 구버전 포함 SVG **65/65 XML 파싱** 정상. 스캔 PNG 13개의 실제 너비·높이·모드를 확인했고 파손/해독 불가 0.
- 벡터 글자는 SVG `<text>`만이 아니므로 연결 SVG의 MathJax `data-label-kind` 228개를 각 `transform:translate`·내부 SVG 크기·viewBox와 정적 대조했다. 기존/구버전 포함 65 SVG의 라벨 300개 경계 검사에서도 좌표가 바깥으로 나간 표식 **0**. 텍스트 실제 글리프의 충돌·겹침·선 가림·색약/축소 인식, 렌더 시 clipping 확인은 이 정적 검사의 판정 범위 밖이고 **NOT_RUN**이다.

## 신규 실행형 공식 plan — 효천고 해설 14번 1건

- `archive/tools/geometry-equation/production/plans/20_효천고_1학기_기말_고1_기출/q14-solution.plan.json`: **`number-line-figure-v1`**. 원래 발문에서 `3x−2<x+4 → x<3`(3 OPEN), `2x−1≥x+a → x≥a+1`(a+1 CLOSED)를 두 SET 행과 서로 다른 선색으로 대응시키고, 엔진 계산 RESULT에 `integerPoints:true`를 준다. 해설에만 쓰는 검산 사례 `a=−1`에서 실제 공통 해는 **[0,3)**, 표시해야 할 정수는 **0·1·2**다. 문제 그림에는 답을 미리 보여 주지 않는다.
- `sourceConditions` **3/3** 발문·해설 조건과 일치, `mappedTo` **6/6** 실제 객체 필드 존재, `newVisualInformation` 2개는 OPEN/CLOSED·색·정수점 관계를 설명한다. 원문↔필드·끝점·정수개수의 정적 `DRAWN_FEATURE_PARITY` **1/1 PASS**. 공식 `plan-lint.cjs --shallow` **1 OK / FAIL 0 / SKIP 0**, 공식 `plan-lint.cjs` **full 1 OK / FAIL 0 / SKIP 0**.
- **실제 계약 예외:** 현행 `AUTHOR_GUIDE.md`의 `number-line-figure-v1` 최상위 허용 필드는 `capability`, `numberLine`, `pointNames`, `numberLineCaption`, `caption`, `accessibilityDescription`, `sourceConditions`, `newVisualInformation` **뿐**이다. `sourceQuote`는 허용되지 않아 JSON에 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`이다. q14 발문에서 그대로 발췌한 **`만족시키는 정수 $x$가 3개일 때` (19자, 원문 일치 1/1)**를 효천고 `VISUAL_AUDIT.md`에 별도로 보존했다. 이 예외를 다른 capability에 일반화하거나 가짜 `sourceQuote PASS`로 세지 않는다.
- 공식 plan 1개는 **실제 렌더 결과물 0개**와 별개다. 후속 담당자가 공식 엔진으로 렌더·실물 검수·JS 게시까지 수행하기 전에는 운영 시각 결과 **OPEN**이다.

## 검증 게이트·PLAN_ONLY·변경 제한

| 게이트 | 실제 결과 |
|---|---|
| 시험지 2건 / P·S 전수 | **48/48문항, 96/96축 기록** |
| 독립 수학·선택지·해설 일치 | **48/48 PASS (SymPy 정확산술)** |
| PNG 원본 직접 대조 | **13/13 완료** (기기별 가독성 아님) |
| SVG 현행/전체 XML·접근성 | 현행 **35/35**, 전체 XML **65/65** |
| q14 원문 인용 계약 | 수직선 JSON 키 **미지원 확인**, 감사서의 **19자 원문 1/1 일치** |
| q14 `sourceConditions`·`mappedTo`·정적 패리티 | **3/3 · 6/6 · 1/1 PASS** |
| 공식 plan shallow/full lint | **각 1 OK, FAIL 0, SKIP 0** |
| 새 SVG·PNG 실제 렌더, Chromium, 픽셀 패리티, PC·390px 학생 화면, A4 PDF·잘림, 신규 JS 연결/게시·배포 노출 | **NOT_RUN (사용자 PLAN_ONLY 지시)** |

- 신규 변경 대상은 **정확히 4개 텍스트 파일**: 효천고 `q14-solution.plan.json`, 효천고/강남여고 `VISUAL_AUDIT.md` 2개, 운영 감사서 이 파일 1개. 기존 JS·이미지·엔진·기존 공식 plan·다른 작업은 변경하지 않는다. `git diff --check`와 대상 파일의 Git remote blob SHA는 PR 완료 단계에서 별도로 확인하며, 시각 결과 PASS로 치환하지 않는다.

## 다음 사이클 우선 후보 — 이번에는 감사/제작하지 않음

1. `archive/exams/original/high/h1/1final/19_금당고_1학기_기말_고1_기출.js`: 현행 조회 **22문항**, `standardCourse=수학(상)`, Git blob `fb483f0b31d3fd8e497eb2ff444163f555c53696`; 공식 exact-stem 폴더/완료 감사 없음, 열린 PR 동일 stem 경로 0.
2. `archive/exams/original/high/h1/1final/19_매산고_1학기_기말_고1_기출.js`: 현행 조회 **20문항**, 레거시 JS에 `standardCourse` 명시값 없음(과목 메타는 다음 사이클 검증 대상), Git blob `d40f3460eb92410ca4fb49f7279d682e6db84d57`; 공식 exact-stem 폴더/완료 감사 없음, 열린 PR 동일 stem 경로 0.

예상 **42문항·84축**, 재선정 확정이 아닌 **다음 착수 시 재검증할 후보**다. 다음 작업자는 최신 origin/main·열린 PR 실제 파일 전체·기존 감사·공식 plan·원문·자산을 다시 검사한 다음 무충돌·미완료 **정확히 두 시험지**를 확정한다.
