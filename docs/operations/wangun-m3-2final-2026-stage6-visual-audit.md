# 2026 왕운중 3학년 2학기 기말 — 6단계 Visual·SVG 2축 검수 장부

- 기준: 첨부 7쪽, 작업 브랜치 `codex/wangun-m3-2final-2026-source-only-20261201`, 단계5 JS(23문항)·정답·작은 칠판 해설·메타·PNG 16개.
- 정본: `docs/agents/visual-svg.md`, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(§3-8, §3-11, §3-16), `docs/agents/common.md`.
- 변경 원칙: **문제 이미지 16개는 기존 원본 PNG를 그대로 유지**한다. 계획만으로 JS의 `solutionImage`를 연결하지 않으며, 엔진이 생성하지 않은 SVG를 직접 작성하지 않는다.
- 이 장부의 `REQUIRED`는 교육적으로 **그림이 필요한 축**의 판정이다. P축 `REQUIRED` 16건은 기존 PNG로 이미 충족되므로 새 P-SVG를 만들지 않는다.
- S축 `REQUIRED` 8건, `BENEFICIAL` 1건의 **제작 계획 9건**을 작성했다. 2026-12-01 후속 렌더·UI 마감 시도에서 **공식 shallow plan-lint 9/9 PASS** 및 독립 정적 수학 검산 9/9 PASS를 확인했다. 전체 lint는 잠금 폰트 의존성에서, 렌더는 Archive preflight에서 중단됐으므로 생성된 SVG 실물은 없다. 따라서 모든 S축 연결은 `PENDING_RENDER`이다.

## 전 문항 P/S 판정 — 23 × 2 = 46건

| 문항 | 문제용(P) 판정 | P의 근거·조치 | 해설용(S) 판정 | S의 근거·조치 |
|---:|---|---|---|---|
| 01 | REQUIRED · 기존 PNG 충족 | 46° 원주각, 중심 O, x의 위치를 원본으로 정확히 읽음. `q1.png` 유지 | EXEMPT | 같은 호 중심각=원주각×2의 단일 계산. 원본 그림과 4줄 해설만으로 충분 |
| 02 | REQUIRED · 기존 PNG 충족 | 접선 AT, 점 A·C·O, 각 60°; `q2.png` 유지 | REQUIRED | 접점의 직각과 이등변 두 반지름을 추가 표시해야 120°가 명확함. `q02-solution.plan.json` |
| 03 | REQUIRED · 기존 PNG 충족 | 접점 A,B, 외부점 P, 원주각 Q; `q3.png` 유지 | REQUIRED | 원본에 없는 보조 반지름 OA·OB를 그려 두 직각→중심각 135°→원주각 67.5°를 보임. `q03-solution.plan.json` |
| 04 | REQUIRED · 기존 PNG 충족 | 지름 BC, 접점 A, 30°가 모두 원본에 명료함. `q4.png` 유지 | EXEMPT | 지름 10, 직각과 30°·60° 삼각비·넓이 계산을 원본 삼각형과 한 줄씩 대조 가능. 별도 SVG는 중복 |
| 05 | REQUIRED · 기존 PNG 충족 | 지름 BC, 접선 PA, B의 28°와 x; `q5.png` 유지 | EXEMPT | O와 모든 선분이 원본에 있고 중심각 56°, 접선의 수직을 해설 문자로 추적 가능 |
| 06 | REQUIRED · 기존 PNG 충족 | 시계 7:20과 P,A,B의 위치; `q6.png` 유지 | EXEMPT | 시침·분침 회전각 계산이 핵심이고 원본 시계에 필요한 두 선이 이미 있음 |
| 07 | REQUIRED · 기존 PNG 충족 | 무대 9m와 45° 시야; `q7.png` 유지 | REQUIRED | 중심과 무대 양 끝을 이어 직각·빗변 9m를 새로 표시해야 피타고라스 적용이 보임. `q07-solution.plan.json` |
| 08 | REQUIRED · 기존 PNG 충족 | P,Q 외부점과 원 내접사각형·31°·30°·x; `q8.png` 유지 | REQUIRED | 외각 추적 후 맞은편 각 120.5°·59.5°를 각 꼭짓점에 명시. `q08-solution.plan.json` |
| 09 | REQUIRED · 기존 PNG 충족 | 직각자를 원 위에서 회전시킨 2개 원본 그림과 AB/CD; `q9.png` 유지 | EXEMPT | 각 직각자의 90° 원주각에서 AB,CD가 지름임이 원본과 해설만으로 명확 |
| 10 | REQUIRED · 기존 PNG 충족 | 삼각형 ABC·중점 M,N·D,E·빈칸 표; `q10.png` 유지 | REQUIRED | BD 보조선, D에서의 직각, AB를 지름으로 하는 원, 같은 호 AC의 두 원주각을 새로 보여 줌. `q10-solution.plan.json` |
| 11 | REQUIRED · 기존 PNG 충족 | 네 점 A,B,C,D와 교점 E, 호 BC=CD; `q11.png` 유지 | REQUIRED | 원본 교차선이 복잡하므로 △ABC/△AED/△BEC를 분리하고 2쌍 대응각을 표시. `q11-solution.plan.json` |
| 12 | EXEMPT | 줄기·잎 자료는 정확한 텍스트/표로 있음. 별도 그림 불필요 | EXEMPT | 15개 중 8번째 중앙값·최빈값 계산만 필요 |
| 13 | EXEMPT | 10개 값이 모두 발문 텍스트에 있음 | EXEMPT | 평균에서 x를 찾고 빈도 계산만 수행 |
| 14 | EXEMPT | 편차 6개는 표로 제공, 공식 AP Table Engine 계약 유지 | EXEMPT | 편차 합 0과 제곱평균의 수치 계산뿐 |
| 15 | EXEMPT | 두 반 학생 수·평균·표준편차를 표로 제공 | EXEMPT | 같은 평균을 이용한 가중분산 계산뿐 |
| 16 | EXEMPT | 8개 자료가 발문 수식에 전부 있음 | EXEMPT | x+y=15 및 최빈값 조건 확인 후 제곱편차 합 계산 |
| 17 | EXEMPT | a,b,c의 평균·분산과 추가 두 값이 텍스트에 있음 | EXEMPT | 새 평균과 편차제곱합 산술만 필요 |
| 18 | REQUIRED · 기존 PNG 충족 | 양궁 과녁과 학교별 분포 그래프의 정확한 원본; `q18.png` 유지 | BENEFICIAL | 기존 답 ③과 선생님 이견을 비교 검토할 수 있도록 A=(1,2,4,2,1), B=(2,2,2,2,2)를 공통 축에 나타냄. `q18-solution.plan.json` |
| 19 | REQUIRED · 기존 PNG 충족 | 산점도 ㄱ,ㄴ,ㄷ,ㄹ 원본 축·점 유지. `q19.png` | EXEMPT | ㄱ만 양의 상관관계라는 방향 판단이며 그림 재생성 불필요 |
| 20 | REQUIRED · 기존 PNG 충족 | 수학·과학 좌표축과 점 A~E, 눈금의 정밀 PNG. `q20.png` | EXEMPT | x=90 미만 7점과 각 보기의 진위는 이미 선명한 산점도에서 직접 셈. 불명확한 값 재추정 방지 |
| 21 | EXEMPT | 학생 수 2개 반의 표가 정확한 발문 표로 있음 | EXEMPT | 평균과 표준편차 식·채점 기준으로 계산; 비교 그림은 중복 |
| 22 | REQUIRED · 기존 PNG 충족 | 접하는 두 원, Q,C,D,A,B, 반지름 4·8, R·EF; `q22.png` 유지 | REQUIRED | 두 AA 닮음의 각 쌍, 원의 지름·직각, 닮음비 1:2를 한 번에 대응. `q22-solution.plan.json` |
| 23 | REQUIRED · 기존 PNG 충족 | 원에 내접한 ABCD, 연장 E, ∠ABD=71°; `q23.png` 유지 | REQUIRED | △DAC와 △EBC의 SAS 합동을 분리하고 같은 두 변·끼인각·109°를 보임. `q23-solution.plan.json` |

**축별 집계:** P = REQUIRED(기존 PNG로 충족) 16 + EXEMPT 7 = 23. S = REQUIRED 8 + BENEFICIAL 1 + EXEMPT 14 = 23. S 제작 대상 9건 모두 plan 파일 9개. 신규 P-SVG 0개.

## 제작 파일과 정확성 근거

계획 저장소 위치: `archive/tools/geometry-equation/production/plans/26_왕운중_2학기_기말_중3_기출/`.

| S 문항 | 정본 capability | 문제와 추가된 수학 관계 | 상태 |
|---:|---|---|---|
| 02 | `construction-spike-v1` / `PLANE_FIGURE_v1` | A에서 반지름⊥접선, OA=OC, 60°→120° | PLAN_AUTHORED · SVG 미렌더 |
| 03 | 동일 | 두 접점의 직각, ∠APB45→∠AOB135→∠AQB67.5 | PLAN_AUTHORED · SVG 미렌더 |
| 07 | 동일 | 9m 현, 중심각 90°, 반지름의 직각삼각형 | PLAN_AUTHORED · SVG 미렌더 |
| 08 | 동일 | 31°,30°인 외각에서 원 위 A,B,C,D와 x=59.5°를 실제 교점 작도로 재구성 | PLAN_AUTHORED · SVG 미렌더 |
| 10 | 동일 | 중점 M,N, ND4, BD, ∠ADB90° 및 같은 호 AC | PLAN_AUTHORED · SVG 미렌더 |
| 11 | `composite-panels-v1` / `PLANE_FIGURE_v1` ×3 | 원본과 동일한 호 BC=CD의 배치에서 도출한 △ABC/△AED/△BEC AA 닮음 | PLAN_AUTHORED · SVG 미렌더 |
| 18 | `stat-chart-figure-v1` / `FREQUENCY_POLYGON` | 학교 A 1,2,4,2,1 vs 학교 B 2,2,2,2,2 비교 | PLAN_AUTHORED · SVG 미렌더 |
| 22 | `construction-spike-v1` / `PLANE_FIGURE_v1` | 접하는 반지름 4/8, 두 AA 닮음, 넓이 4-1=3 | PLAN_AUTHORED · SVG 미렌더 |
| 23 | `composite-panels-v1` / `PLANE_FIGURE_v1` ×2 | 원본에 있는 △DAC와 △EBC를 같은 축척으로 분리한 SAS 보조 모식도 | PLAN_AUTHORED · SVG 미렌더 |

**재구성에 관한 주의:** q03/q08/q11/q22는 원본의 원·호·접선·연장·점의 순서 및 각 관계를 보존하는 수학적 한 가지 배치이다. 원본 스캔의 픽셀 좌표를 그대로 베낀 것으로 주장하지 않는다. q07은 원본에서 이름이 없는 점의 문자와 점 표시를 숨긴다. q23의 두 패널은 원본의 숫자로 알려지지 않은 변 길이를 임의 숫자로 **표기하지 않는** 합동 비교 모식도다. 엔진·독립 관측기로 최종 검증해야 한다.

## 보호 대상 / 정본 검증 관문

1. 보호할 JS Git blob: `1b3d3eb06a23e3f07be259e5ff304f3cca6304f6` (로컬 SHA256 `eb06cccee180f173f7489fb2bb77e77e293436d52f505b5fd820ac7ddeea4753`). 답·해설·선택지·23문항·5단계 메타 변경 없음.
2. 보호할 5단계 4슬롯 JSON SHA256 `6129463d80717212f9ebb7d042023095004270a0671866d55a4a550a7a729081` 및 메타 장부 SHA256 `047274faec2b60946ee63270920195b73046a2fb4a750df7d8875277eeb4b5f7`.
3. 보호할 PNG: q1~q11, q18~q20, q22~q23 중에서 실제 16개(q1~q11, q18, q19, q20, q22, q23), stage4 정밀수정본 q18/q20/q23 포함. 삭제·대체·리사이즈 없음.
4. 별도 수학 정적 검사: `node docs/operations/wangun-m3-2final-2026-stage6-static-check.cjs` 실행 **PASS (9/9)**. stat-chart 공식 계약상 `sourceQuote`가 허용되지 않는 18번은 `sourceConditions`로 출처를 검증하도록 검사기를 정정했다. 나머지 8건의 원문 인용, 점/선 작도 및 원 위의 점, 표기된 각도·직각·접선·현 길이, 18번 학교별 도수·분산 A=120/B=200, JS 원본 해시를 독립 계산으로 확인했다. **이는 공식 엔진 전체 린트나 SVG 시각 검수의 대체물이 아니다.**
5. 공식 `plan-lint.cjs --shallow`: **PASS 9/9**, 2026-12-01 작업 브랜치 `7bf92abfed207066f26c8261587decd4cabfa26d`의 정본 production MJS 76개 Git blob SHA 대조 및 ops 소스를 별도 임시 실행 트리에 구성한 뒤 실행. 원본 JS와 공용 엔진을 수정하지 않고, 계획 07(숨긴 보조점 역할), 08(비표시 작도 직선 역할), 11(3패널 비표시 보조점 목록), 18(stat chart에서 허용되지 않는 `sourceQuote` 삭제), 22(두 각 일치 그룹의 서로 다른 호 개수)를 교정했다. 실행 결과 `FAIL 0, SKIP 0, OK 9`.
6. 공식 `plan-lint.cjs` 전체 모드: **BLOCKED, 통과로 기록하지 않음**. 정본 보조 Python observer와 최신 visual_engine semantic model을 구성했으나 필수 잠금 폰트 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf` 없음(`ENOENT`); 별도 설치된 잠금 node modules도 없음. 18번 통과, 그 외 8건은 환경 의존성 때문에 최종 판정 불가. 07·10번에서 구형 임시 semantic model의 `DIMENSION_STYLE_INVALID:CURVE`가 먼저 발생했으나 정본 `semantic_model.py` Git blob `fded0f0f...`로 교체하여 스타일 오류가 해소됐고, 이후 두 건 모두 동일한 잠금 폰트 부재로 중단됐다.
7. 공식 `render-plan.mjs`: 18번으로 **실제 실행 시도**. sourcePath 범위를 정상화한 뒤 `ARCHIVE_PREFLIGHT_FAIL`: 임시 트리에 `archive/engine.html` 없음. 별도로 시스템 Chromium 실행 파일이 설치되지 않은 것도 확인했다. 따라서 독립 관측기, 90점 score gate 및 렌더 픽셀 육안 검사는 **미실행**, `ARCHIVE_BOUND` 영수증 없음. 계획만 작성한 SVG를 성공으로 취급하지 않는다.
8. JS `solutionImage` 경로 연결: **NOT_BOUND**. 실제 SVG가 없는데 경로만 추가하는 것을 정본이 금지함.
9. 학생 UI에서 수식·그림·해설의 모바일/PC 배치 확인: **NOT_RUN** — 실제 Archive 렌더/브라우저 관문 실패. 기존 PNG 연결·발문 표의 정적 구조와 JS 파싱만 확인한다.
10. 이 작업의 게시/6단계 완성 승인: **BLOCKED_UNTIL_RENDER_AND_UI**. 위 관문 통과 전에는 출고 완료로 보고하지 않는다.

## 엔진 환경에서 이어 할 순서

1. 공식 `plan-lint.cjs --shallow` 9/9 통과한 교정 계획을 보존한다. 잠금 NotoSansKR 폰트·해시 일치 node modules·정본 Python 및 Archive 런타임이 설치된 곳에서 **전체 모드**를 다시 실행해 9/9 통과시킨다.
2. `render-plan.mjs --item {"sourcePath":"archive/exams/original/middle/m3/2final/26_왕운중_2학기_기말_중3_기출.js","ordinal":N} --plan <qNN-solution.plan.json> --out <출력폴더>`로 각 건 렌더한다. `figure-result.json`이 `ARCHIVE_BOUND`인지 확인한다.
3. SVG의 점·선·원·각·문자 및 원본 관계를 독립 관측기·스코어 90점 기준으로 점검하고 SVG 렌더 이미지의 실제 픽셀을 확대 검사한다. 특히 8번(원 네 점), 11번(3패널 높이·닮음 각), 22번(중첩 각 표시), 23번(모식도 설명)을 집중 검수한다.
4. 렌더 성공한 9건에 한해서만 `solutionImage`와 `solutionImageScale`을 연결하고 같은 작업 브랜치로 커밋한다. 16개 원본 PNG의 `image` 경로는 절대 교체하지 않는다.
5. 학생 화면을 실제 열어 23문항·정답·표·PNG·수식·작은 칠판·해설 SVG 겹침, 모바일 화면 폭을 전수 확인한다. 변경 파일 목록이 본 시험지 범위뿐임을 비교하고 main은 손대지 않는다.
