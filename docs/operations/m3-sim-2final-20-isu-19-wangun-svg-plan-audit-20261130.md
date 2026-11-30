# 중3 2학기 기말 유사 — 2020 이수중·2019 왕운중 PLAN_ONLY 독립 감사

- 감사일: 2026-11-30 (Asia/Seoul). 기준 원격 `main`: `0f75c96c4489913d65b1e4ea255f455ada7042b5` (작성 시작 시). 직전 **2021 왕운중·왕의중 PR #3928** 정상 병합 및 파일별 SHA 9/9 보고는 재작업하지 않음.
- 대상: `archive/exams/similar/middle/m3/2final/20_이수중_2학기_기말_중3_유사.js` (22문항, 소스 blob `f4364a41a7dde70639f26e8f7e089370b970584a`), `19_왕운중_2학기_기말_중3_유사.js` (23문항, 소스 blob `3d858b6df1d2f95dfdc55f6bc5fc1872508d48f5`). **총 45문항·90축(P 45 + S 45).**
- 현행 지침: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(작도·평면 영역·입체·인용 계약). 원본은 참고하되 **현행 JS와 학생 풀이의 수학적 성립**을 독립 검사. JS·기존 SVG·원본 자산·Windows 큐·publication follow-up·타 작업 보존.
- 분류: **EXISTING**=현행 문제 JS의 기존 SVG를 이번 사이클에서 정적으로 확인하고 보존, **PLAN**=공식 `production/plans`에 P/S 개별 신규 계획, **EXEMPT**=해당 축에서 추가 독립 도판 없이 조건·계산·현재 문제의 기존 그림으로 설명 가능, **BLOCKED**=원시 조건의 불가능성으로 정답 보전형 시각 계획을 만들 수 없음. P에서 EXISTING이어도 S 판단은 별도로 진행. EXEMPT/BLOCKED 더미 plan 생성 없음.

## 최신 main·열린 PR·레거시 경계

1. 본 사이클의 두 파일은 `standardCourse="중3"`; 이수중 22·왕운중 23문항. 대상 이름의 공식 `archive/tools/geometry-equation/production/plans/<stem>`은 착수 시 **0개**. 두 시험지 모두 `archive/exams/similar/middle/m3/2final/<stem>_plans`에 레거시 파일이 있으나 렌더 가능 공식 plan으로 계산하지 않음. 기존 JS `problemPlanRef`도 레거시 경로일 수 있어 공식 완료 근거로 사용하지 않음.
2. 착수 시 열린 PR **185개**, 실제 파일 목록 정상 조회 **184개**, 변경 경로 **3,962개**(고유 3,789개). 대상과 관련된 6개 경로는 전부 #3457 레거시 파일: 왕운 `_plans/q16,q18,q21-problem.plan.json`, 이수 `_plans/q12,q14,q19-problem.plan.json`. **공식 production plan 직접 충돌 0**; #3457의 Draft/19개 수정과 기존 레거시 원본은 그대로 보존.
3. **#956 예외**: 파일 목록 조회 API **422 / diff not_available** 재현. 이 1건을 포함한 전수 변경 경로 무충돌이라고 주장하지 않으며 **EVIDENCE_DEBT**로 별도 유지. 다른 184개는 실제 파일 목록 대조 완료.
4. 기존 운영 감사·공식 plan의 기완료 흔적을 확인했으며, 직전 #3928과 기타 완료 묶음과 대상이 중복되지 않아 이수중·왕운중 두 건을 유지. 두 시험지 모두 현행 `main` JS·SVG를 변경하지 않음.

## 2020 이수중 — 문항별 문제 P·해설 S 독립 판정 (22문항/44축)

| qid | 문제 P — 별도 판정 근거 | 해설 S — 별도 판정 근거 | 독립 수학 검산·정답 |
| --- | --- | --- | --- |
| 01 | EXISTING — 현의 수선·반지름 기존 q01 SVG | EXEMPT — 피타고라스와 현의 이등분을 식으로 확인 | 2√(13²−5²)=24, ① |
| 02 | EXISTING — 두 현/수선 M,N 기존 q02 SVG | EXEMPT — 같은 거리의 현·중점 관계를 글로 비교 | AM=BM=CN=DN; CN=ON은 불필요, ② |
| 03 | EXISTING — 내접삼각형과 수선 M,N 기존 q03 SVG | EXEMPT — AB=AC에서 이등변 밑각 계산 | (180−44)/2=68°, ③ |
| 04 | EXISTING — 접선 PT의 직각 기존 q04 SVG | EXEMPT — 직각삼각형 길이 식으로 충분 | PT=√(12²−6²)=6√3, ④ |
| 05 | EXISTING — 두 접선과 접점 기존 q05 SVG | EXEMPT — AOB 중심각과 이등변 밑각 계산 | AOB=140°, ABO=20°, ⑤ |
| 06 | EXISTING — 접선 두 개·반지름 기존 q06 SVG | EXEMPT — 두 직각삼각형 넓이 합 | AP=8, 2×(6×8/2)=48, ① |
| 07 | EXISTING — 내접원과 접점 D,E,F 기존 q07 SVG | EXEMPT — 같은 접선 길이의 3연립식 | BE=(10+9−8)/2=11/2, ② |
| 08 | EXISTING — 같은 호를 보는 중심각·원주각 기존 q08 SVG | EXEMPT — 136°의 절반 산술 | x=68°, ③ |
| 09 | EXISTING — 지름과 두 원주점 기존 q09 SVG | EXEMPT — 지름 직각과 같은 호 원주각 | ACB=90−32=58°, ADB=58°, ④ |
| 10 | EXISTING — 작은 호 위 C의 위치 기존 q10 SVG | EXEMPT — 반대 큰 호 250°를 계산 | (360−110)/2=125°, ⑤ |
| 11 | EXISTING — 교차현과 두 호 기존 q11 SVG | EXEMPT — 합한 호 150°의 비례식 | BC 90°, AD 60° ⇒ BDC=45°, ① |
| 12 | PLAN q12-problem — 원의 세 접점/접선삼각형에 A 60°·EFD 50° | PLAN q12-solution — 중심각 120°·100°·140°와 FDE 70° | DOF=120°, ED=100°, FE=140° ⇒ FDE=70°, ② |
| 13 | EXISTING — 외부 연장 교점 P,Q 기존 q13 SVG | EXEMPT — 두 삼각형 보각 관계를 식으로 검산 | D=70°, A=84°/96°, C=84° ⇒ Q=14°, ③ |
| 14 | PLAN q14-problem — 내접사각형의 원주 순서·주어진 각 표시 | PLAN q14-solution — C와 B가 같은 현 AD를 보는 30° 대응 | ACD=180−105−45=30°, ABD=30°, ④ |
| 15 | EXISTING — 접현각과 두 방향 접선 기존 q15 SVG | EXEMPT — 한 접현각의 원주각 등호 | ACB=64°, ⑤ |
| 16 | EXISTING — 접선·내접사각형 기존 q16 SVG | EXEMPT — ABD 삼각형과 대각의 합 | ABD=35°, DAB=100°, DCB=80°, ① |
| 17 | EXISTING — 큰·작은 반원 및 접점 Q 기존 q17 SVG | EXEMPT — 접점 직각과 O'의 이등변삼각형 | CO'Q=56°, ACQ=118°, AQC=28°, ② |
| 18 | EXISTING — 내접삼각형과 중심의 두 수선 기존 q18 SVG | EXEMPT — 반현과 이등변 밑각을 순서대로 계산 | AQ=5, AB=10, BP=5, B=55°, A=70° |
| 19 | EXISTING — 접시 현·수선/원 중심 기존 q19 SVG | EXEMPT — 반지름 변수 r의 피타고라스 식 | r²=(r−4)²+8² ⇒ r=10cm |
| 20 | EXISTING — 외접사각형·네 접점 기존 q20 SVG | EXEMPT — 꼭짓점별 접선 동등식과 변의 재결합 | PA=PD, QA=QB, RB=RC, SC=SD ⇒ PQ+RS=PS+QR |
| 21 | EXISTING — 벽화 AB와 원주점 C의 배치 기존 q21 SVG | EXEMPT — 동일 현 AB를 보는 원주각 일정 성질 | 현 12m, 중심각 90°에 대응하는 큰 호 레일 |
| 22 | EXISTING — 예각삼각형·세 수선·수심 기존 q22 SVG | EXEMPT — 직각 두 개로 정의되는 원의 지름 확인 | PQML·QRNM·RPLN·PMHN·QNHL·RLHM, 6개 |

## 2019 왕운중 — 문항별 문제 P·해설 S 독립 판정 (23문항/46축)

| qid | 문제 P — 별도 판정 근거 | 해설 S — 별도 판정 근거 | 독립 수학 검산·정답 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 3:4:5 비와 직각 조건을 글로 확인 | EXEMPT — 삼각비 두 값의 곱 계산 | (4/5)×(4/3)=16/15, ① |
| 02 | EXISTING — 사분원과 수선 B,C 기존 q02 SVG | EXEMPT — 제시한 근삿값을 삼각비로 확인 | tan36°≈0.727≠1.37, ② |
| 03 | EXISTING — 30° 직각삼각형과 연장점 B 기존 q03 SVG | EXEMPT — 단위변 1을 두고 2+√3 도출 | BD/AD=2+√3, ③ |
| 04 | EXISTING — 높이 AH와 x,y 각 기존 q04 SVG | EXEMPT — 피타고라스/닮음으로 비 계산 | BC=17, sinx+siny=15/17+8/17=23/17, ④ |
| 05 | EXISTING — 직각삼각형·중점 D·수선 K 기존 q05 SVG | EXEMPT — 직각삼각형 둘의 길이와 넓이 검산 | AD=10, AB=8, DK=12/√13, AK=34/√13 ⇒ tan y=6/17, ⑤ |
| 06 | EXISTING — 두 배 위치/등대/앙각 기존 q06 SVG | EXEMPT — 수평 80m 차와 탄젠트 연립 | h/(h+80)=1/√3 ⇒ 40(√3+1)m, ① |
| 07 | EXISTING — 정사면체의 높이와 밑면 중심 기존 q07 SVG | EXEMPT — 정삼각형 무게중심 및 직각단면 | DH=a/√3, AH=a√(2/3) ⇒ tanx=√2, ② |
| 08 | EXISTING — 등변사다리꼴과 교차 대각선 기존 q08 SVG | EXEMPT — 대각선 두 개의 넓이 공식 | d²·sin60°/2=9√3 ⇒ d=6cm, ③ |
| 09 | EXISTING — 정사각형 중점 M,N 기존 q09 SVG | EXEMPT — 벡터 내적 또는 삼각형 넓이로 검산 | BM=BN=√5, sinx=3/5 ⇒ cosx=4/5, ④ |
| 10 | EXEMPT — AB=AC, M의 중점과 AD:DB=4:1이 문장에 충분 | EXEMPT — 면적을 1/2·4/5로 축소 | ABC=25, ABM=25/2, ADM=10cm², ⑤ |
| 11 | EXISTING — 기구와 앙각/거리 기존 q11 SVG | EXEMPT — 수평 두 구간의 합 120m를 사용 | h/(120−h)=1/√3 ⇒ 60(√3−1)m, ① |
| 12 | EXISTING — 중심각 세 개·호 원주 순서 기존 q12 SVG | EXEMPT — 호의 덧셈과 현의 엄격한 삼각부등식 | AC<AB+BC=2AB, 따라서 ②가 거짓 |
| 13 | EXISTING — 지름 AB와 같은 두 호 기존 q13 SVG | EXEMPT — 중심각 56° 두 개를 반원에서 제외 | (180−56−56)/2=34°, ③ |
| 14 | EXISTING — 접시 원호와 현의 중점 기존 q14 SVG | EXEMPT — r²=6²+(r−2)²을 푼다 | r=10 ⇒ 넓이100π, ④ |
| 15 | EXISTING — 지름·원주각 40°·호 BC 기존 q15 SVG | EXEMPT — 호 길이의 중심각 비 | BC=80°, AC=100°, x=12π×100/80=15π, ⑤ |
| 16 | PLAN q16-problem — 세 접선 PA·PB·CD, 접점 E와 길이 6·9·7 | PLAN q16-solution — CE=5·DE=2와 PB=11을 단계적으로 표시 | CE+DE=7, CE−DE=3 ⇒ CE=5, DE=2, PB=11cm, ① |
| 17 | BLOCKED — P=AB∩DC이면 C,P,D가 한 직선이라 ∠CPD=25° 불가능 | BLOCKED — Q=BC∩AD이면 D,Q,A가 한 직선이라 ∠DQA=35° 불가능 | 기존 풀이의 60°는 모순된 출발 조건으로 유도: 독립 확정 불가, ② 미승인 |
| 18 | PLAN q18-problem — 상반원 접선 3개와 사다리꼴 차집합을 정확히 색칠 | PLAN q18-solution — 접선 합 DC13, 높이차5, 폭12와 면적 차 | DC=13, AB=√(13²−5²)=12, 78−18π cm², ③ |
| 19 | EXISTING — 원 안 교차현과 두 호 기존 q19 SVG | EXEMPT — 두 호 길이의 전체 둘레 비를 계산 | 4π/(12π)×360/2=60°, ④ |
| 20 | EXISTING — 교차현 P와 길이·비 기존 q20 SVG | EXEMPT — 방멱정리 6×9=2k×3k | k=3, DP=9cm, ⑤ |
| 21 | PLAN q21-problem — 정사각뿔과 서로 마주 보는 중점 M,N의 3D 관계 | PLAN q21-solution — V에서 MN으로 내린 수선 VH와 직각단면 | VM=3√3, MN=6, VH=3√2 ⇒ (sinx+cosx)tanx=(2√3+√6)/3 |
| 22 | EXISTING — 외접원과 Q·P 할선 기존 q22 SVG | EXEMPT — 높이 8과 할선 QA·QP 관계 식으로 검산 | (3/4)(q²−12q+100)=q(q−12), q=6+4√21 |
| 23 | EXISTING — 세 접변 원과 접선 BM 기존 q23 SVG | EXEMPT — 접선 길이와 직각삼각형 방정식 | BM=24−x, (24−x)²=12²+x² ⇒ x=9, 넓이54cm² |

**합계:** 문제 P = EXISTING 37 + PLAN 5 + EXEMPT 2 + BLOCKED 1 = **45**. 해설 S = PLAN 5 + EXEMPT 39 + BLOCKED 1 = **45**. 전체 **EXISTING 37 + PLAN 10 + EXEMPT 41 + BLOCKED 2 = 90축**. 해설 계획은 문제 계획을 복사한 판정이 아니라 각 해설의 결정적 수학 관계를 별도로 표시한다.

## 수학적 원시 자료 경계

- **왕운중 q17 P/S — BLOCKED 2축:** 현재 발문이 `P=AB∩DC`라고 정했으므로 `C,P,D`는 공선이다. 따라서 `∠CPD=25°`는 불가능하다(0° 또는 180°). 마찬가지로 `Q=BC∩AD`라면 `D,Q,A`가 공선이어서 `∠DQA=35°`가 불가능하다. 해설은 두 각을 외부 두 할선의 각으로 취급하여 `60°`를 만들지만 현재 교점 정의와 양립할 수 없다. 레거시 `_plans/q17-problem.plan.json`에 관한 #3457 기록과 독립 대조했으며 **틀린 교점을 임의로 재해석하거나 각·원시 도형을 추정하지 않음**. 문항의 수정은 PLAN_ONLY 범위 밖이므로 해당 축은 현행 내용 결함과 분리해 후속 문항 수정 대상으로 명시한다.
- **그림 없는 왕운중 q16·q18·q21:** 원본 그림은 JS에서 참조되지 않으나 주어진 길이·접선·정사각뿔 조건과 해설에 필요한 값은 명시되어 있어 모델을 **해당 수학 조건으로 재구성**할 수 있었다. q16에서 접선 거리로 CE=5·ED=2, q18에서 접선으로 AB=12·반지름6, q21에서 모든 모서리6으로 높이3√2를 직접 도출했다. 기존 원본 그림을 찾았다고 주장하지 않으며 **실제 그림 외형과의 화소 패리티는 NOT_RUN**.
- **이수중 q12·q14:** 원래 JS에서 문제 SVG 없음. q12 내접원의 접점과 60°/50°, q14 원주 A–B–C–D 순서와 105°/45°는 문항에서 모두 구체적으로 정한다. 수치를 먼저 검산해 엔진의 수학적 작도로 구성하고 임의의 다른 문제 그림이나 정답 표시를 보태지 않았다.

## 공식 production plan·정적 검증

- **신규 공식 plan 10개:** 이수중 `q12-problem/solution`, `q14-problem/solution`; 왕운중 `q16-problem/solution`, `q18-problem/solution`, `q21-problem/solution`. 모두 `archive/tools/geometry-equation/production/plans/<stem>/qNN-*.plan.json`만 추가. 문제축은 주어진 길이·각 및 필요한 면적 영역까지만 표시하고 답값은 표시하지 않음. S는 q12 호·원주각, q14 같은 호의 두 각, q16 접선 분할, q18 사다리꼴과 반원 차집합, q21 3차원 중점/직각 단면을 추가 설명한다. 문제 그림은 흰 바탕·기본 단색이며 q18의 **실제 넓이 대상**에만 면 채움을 사용.
- `sourceQuote`: **10/10 모두 현행 해당 축 원문에서 글자 그대로 발췌, 12~40자**. `sourceConditions.condition`: **25/25 실제 발문/해설 부분 문자열**. `sourceConditions[].mappedTo`: **45/45 모두 plan 내부의 실존 필드 경로**. `newVisualInformation`: **10/10 비어 있지 않음**. `caption`과 `accessibilityDescription` 10/10 확인. 수학 점/길이/호 및 정답 비노출은 JS·plan 값을 독립 검산했으나 **렌더 표시 최종 확인으로 대체하지 않음**.
- **기존 SVG 정적 패리티:** 이수중 현행 문제 `image` 20개·왕운중 17개 = 총 **37개**를 대응 경로별 열람. **파일 존재 37/37, SVG 루트 role=img 37/37, 비어 있지 않은 title·desc 37/37**. 각 제목/설명의 점·접선·수선·호·길이 구조를 문제 발문과 대조; 정적 의미 대응 37/37. 해당 원본 SVG·JS 참조 수정 **0**. 실제 픽셀·표시·선/라벨 간격 비교는 아래와 같이 NOT_RUN.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <10개의 개별 *.plan.json> --shallow`: **OK 10/10, FAIL 0, SKIP 0**.
- 동일 명령의 full lint(옵션 `--shallow` 제외): **OK 10/10, FAIL 0, SKIP 0**. 검증된 잠금 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`, `opentype.js@1.3.4`, `mathjax-full@3.2.2`, Python/SymPy 엔진 준비 경로를 사용. 임의로 린트를 약화시키거나 SKIP을 OK에 합산하지 않음.
- `git diff --check`, `git diff --cached --check`, 변경 범위/문법/수학 재확인과 원격 파일별 blob SHA는 아래 PR 생성·병합 과정에서 실제 대조한 결과만 기록. 초기 보고 시 SHA 대조는 **NOT_RUN**으로 남겨 두며, 병합 완료 후 수치를 별도로 갱신.

## PLAN_ONLY 경계와 후속

| 구분 | 상태 |
| --- | --- |
| 공식 shallow/full lint·원문 인용·필드 경로·독립 수학 검산 | **PASS** (범위: 신규 10개·45문항) |
| 기존 37 SVG 구조·의미 및 파일 참조 정적 확인 | **PASS** (비화소 정적 범위) |
| 실제 SVG 렌더·PNG/화소 패리티 | **NOT_RUN** |
| 렌더 실패 복구·재시도 | **NOT_RUN** |
| 학생 문제/해설 화면·PC·모바일·390px 검수 | **NOT_RUN** |
| A4·인쇄·PDF/종이 출력 | **NOT_RUN** |
| Windows 큐·publication follow-up·실배포 | **UNCHANGED / NOT_RUN** |
| 기존 JS·SVG·자산·레거시·타 작업 수정 | **0개** |

해당 **PLAN_ONLY 병합은 도판 렌더 승인·학생 화면 PASS·publication 적격을 의미하지 않는다**. 왕운중 q17의 모순은 문항 내용 수정 프로토콜 범위에서 별도 해결이 필요하다. 다음 후보는 착수 후 최신 `main`·열린 PR 변경 경로·기존 감사·공식 plan을 다시 확인한다.
