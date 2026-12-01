# 고2 유사 PLAN_ONLY — 2023 금당고·복성고 1학기 기말 수학I sourceQuote·mappedTo 후속 감사 (Draft)

2026-12-01 KST. **신규 시각 자산/렌더 없이 기존 공식 plan 24개의 출처 계약만 보완한다.** 두 시험지의 기존 판정·원본 감사·수학/그리기 데이터는 보존한다.

## 버전·충돌·보존 경계

- 확인한 최신 `origin/main` 커밋: `391de7fd4d5913bae7738c80f47f225aab6601b7` (직전 `9294829…` 이후 2커밋·변경 7경로 모두 이 두 stem 외부); 쓰기 직전에 이동 여부 재확인.
- 현행 JS: 금당고 `23_금당고_1학기_기말_고2_수학I_유사.js` blob `a035249c2e782ccb7b038f8834455713f115b0ac`; 복성고 `23_복성고_1학기_기말_고2_수학I_유사.js` blob `15bdeb548288b3916eead75087f4d262b720a7be`; 정확한 경로는 `archive/exams/similar/high/h2/1final/`.
- 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`; 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/common.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md` 원격 본문 확인.
- 열린 PR **200건**의 메타를 확인한 뒤 **199건의 실제 changed filenames 4,098개** 조사: 정확한 두 stem/해당 감사서 직접 경로 충돌 **0**. #956은 이전부터 API 422로 알려져 있어 **재시도 없이 EVIDENCE_DEBT·OPEN**. 미조회 한 건을 무충돌 PASS라고 단정하지 않음.
- 독립 선행 감사: `archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고2_수학I_유사/VISUAL_AUDIT.md` blob `480949783146ced52f7836e23fc7bffeda1c4f3b`, `archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고2_수학I_유사/VISUAL_AUDIT.md` blob `99d02e5c5bf25fbc6edb298e8072deb22295380a`. 두 파일은 원래 40문항/80축 판정·문항별 P/S 사유·원본/레거시·공식 lint 과거 이력을 담고 **수정하지 않음**. 이 문서는 현행 JS의 40행을 다시 대조한 후속 기록.
- 기존 Draft **#4016·#4021·#4027·#4031·#4036** 및 다른 작업 이력, #4036 강남 q09 **CONTENT_CONFLICT_SOURCE**와 q06-P·q21-P/S **STATIC_PARTIAL 3**, #4031 q04-S·q20-S PARTIAL, 기존 ENGINE_CAPABILITY_PENDING 모두 보존. 대상 JS·엔진·원본 PNG·현행 SVG **변경 0**.

## P/S 전 문항 독립 재감사 (현행 발문·정답·해설 기준)

기존 선행 감사의 개별 교육적 판정 `REQUIRED 0 / BENEFICIAL 24 / EXEMPT 56`을 현행 JS에 재대조하여 유지했다. 금당고 **18문항/36축** (16 유익/20 면제), 복성고 **22문항/44축** (8 유익/36 면제). 표의 `qNN`은 동일 stem 공식 production 폴더의 파일이며 `BENEFICIAL` 축 모두 실제 plan 존재를 확인했다. `EXEMPT`는 문장·수식과 풀이로 공간 관계가 완결되어 중복 그림을 만들지 않는다는 축별 판정이다. 상세 개별 교육 사유는 선행 `VISUAL_AUDIT.md` 원문을 함께 참조한다.

| 현행 문항 | 문제축 P | 해설축 S | 독립 수학 계산·정답 |
| --- | --- | --- | --- |
| 금당고 01 | EXEMPT | EXEMPT | 1/2·8·6·sin120°=12√3 → ④ |
| 금당고 02 | EXEMPT | EXEMPT | (15+d)/(15+2d)=3 ⇒ d=−6, a₁₀=−39 → ① |
| 금당고 03 | BENEFICIAL·q03-problem | BENEFICIAL·q03-solution | 정육각형 BC 중점에서 E까지 거리 제곱=117 ⇒ 3√13 → ③ |
| 금당고 04 | EXEMPT | EXEMPT | 삼각함수 항등식 정리 ⇒ b²=a²+c² ⇒ ∠B=90° → ⑤ |
| 금당고 05 | BENEFICIAL·q05-problem | BENEFICIAL·q05-solution | AC=7, 넓이 △ADC=15√3/4, △ABC=6√5 → ② |
| 금당고 06 | EXEMPT | EXEMPT | a₂ₖ=4k+1, 4Σk²+Σk=1595 → ④ |
| 금당고 07 | BENEFICIAL·q07-problem | BENEFICIAL·q07-solution | 1/Sₖ=2(√(k+1)−√k), 1..168 망원합=24 → ① |
| 금당고 08 | BENEFICIAL·q08-problem | BENEFICIAL·q08-solution | PB=1400, PC=1000, cos∠PBC=11/14, PA=1000√3 → ③ |
| 금당고 09 | EXEMPT | BENEFICIAL·q09-solution | 두 원의 차로 aₙ=2−1/(2n²), Σ1/(4k²−1)=25/51 → ⑤ |
| 금당고 10 | EXEMPT | EXEMPT | 교대 숫자 20Σ(100)^j (0≤j≤14)=20(10³⁰−1)/99 → ② |
| 금당고 11 | EXEMPT | EXEMPT | a₂=−2, aₙ=7(n≥3), 7m−16>120 ⇒ m=20 → ④ |
| 금당고 12 | EXEMPT | EXEMPT | bₙ=aₙ+3ⁿ=3·5ⁿ⁻¹; ㄱ·ㄴ 참, ㄷ 공비5 → ① |
| 금당고 13 | EXEMPT | BENEFICIAL·q13-solution | Mₖ=rₖ+2,mₖ=rₖ−2; 합=2(60+45)+80=290 → ③ |
| 금당고 14 | EXEMPT | EXEMPT | (3k+2)(3k+4)=(3k+3)²−1; 빈칸 1/(k+1),<,2/(3k+3) → ⑤ |
| 금당고 15 | BENEFICIAL·q15-problem | BENEFICIAL·q15-solution | 넓이 ABC=12, BC=5, PD2·PE1 ⇒ PF9/8, EFP27/80, p+q107 → ② |
| 금당고 16 | BENEFICIAL·q16-problem | BENEFICIAL·q16-solution | sinA=4/5, 최대 cosA=3/5 및 b=c ⇒ bc=720 → ④ |
| 금당고 17 | EXEMPT | EXEMPT | |aₙ|=n, 양수합 861−실제855=6 ⇒ 음항 a₃만, 앞 10항 합49 |
| 금당고 18 | BENEFICIAL·q18-problem | BENEFICIAL·q18-solution | cosθ=7/25, r=3/8, OP1/2, OH7/25, 넓이 OPH=42/625 |
| 복성고 01 | EXEMPT | EXEMPT | 4cos(3x−1)+5∈[1,9], 최솟값1 → ③ |
| 복성고 02 | EXEMPT | EXEMPT | a₅=3+3(1+2+3+4)=33 → ⑤ |
| 복성고 03 | EXEMPT | EXEMPT | 50−4(n−1)<0 ⇒ n≥14 → ② |
| 복성고 04 | EXEMPT | EXEMPT | Σbₖ=4, Σaₖ=30−16=14 → ① |
| 복성고 05 | EXEMPT | EXEMPT | ½·10·c·sin150°=20 ⇒ c=8 → ④ |
| 복성고 06 | EXEMPT | EXEMPT | 진폭5, 수직이동−2, 주파수3 ⇒ abc=−30 → ③ |
| 복성고 07 | EXEMPT | EXEMPT | a₄=S₄−S₃=21+k=27, k6 ⇒ a₁=9 → ⑤ |
| 복성고 08 | EXEMPT | EXEMPT | cosπ/6=√3/2=sin2π/3 → ② |
| 복성고 09 | EXEMPT | EXEMPT | (ab)²=3a²b ⇒ b=3, 등차중항 ⇒ a=3, a+b6 → ① |
| 복성고 10 | EXEMPT | EXEMPT | 2cosA sinB=sinC ⇒ b²=a² ⇒ a=b → ④ |
| 복성고 11 | EXEMPT | EXEMPT | 5·6·7 삼각형 sinA=2√6/7, R=35√6/24 → ③ |
| 복성고 12 | EXEMPT | EXEMPT | S₆/S₃=9 ⇒ r³=8, S₉=5(1+8+64)=365 → ⑤ |
| 복성고 13 | EXEMPT | EXEMPT | Σ₁¹⁰k(3k+1)=3·385+55=1210 → ② |
| 복성고 14 | EXEMPT | BENEFICIAL·q14-solution | 원내접 사각형 보각, cosB=−3/7, 넓이 21·2√10/7=6√10 → ① |
| 복성고 15 | BENEFICIAL·q15-problem | BENEFICIAL·q15-solution | BOC=π/2+θ, cosBOC=−1/4, sinA=√10/4 → ④ |
| 복성고 16 | EXEMPT | EXEMPT | t=cosx∈[−1,1], −4(t−1)²+1 최소−15 at t−1, ab=−15π → ③ |
| 복성고 17 | EXEMPT | EXEMPT | 2^i5^j(0≤i,j≤4), 공비 2·5·10 별 10+10+4=24 → ⑤ |
| 복성고 18 | EXEMPT | BENEFICIAL·q18-solution | π주기 ⇒ a=2k, x교점 합(2k−1)π/2=11π/2 ⇒ a12 → ② |
| 복성고 19 | EXEMPT | BENEFICIAL·q19-solution | A(b,−a), B(2b/3,−a/2), C(4b/3,−a/2); AB=BC ⇒ 기울기합−7√3/6 → ① |
| 복성고 20 | EXEMPT | EXEMPT | 코사인법칙 a²=8, sinC=4·(1/2)/(2√2)=√2/2 |
| 복성고 21 | EXEMPT | BENEFICIAL·q21-solution | (2sinx−1)(sinx+2)≥0 ⇒ sinx≥1/2, x∈[π/6,5π/6] |
| 복성고 22 | BENEFICIAL·q22-problem | BENEFICIAL·q22-solution | 면적 등차 ⇒ AD=2DB, AC²=AD·AB ⇒ cosA=√6/3 |

- 구조 검증: **40/40** JS 문항 파싱, 객관식 정답 인덱스 **35/35** 유효, 서술형 **5**. 수학 검토는 위 현행 조건에서 공식을 다시 적용한 것으로 자동화된 전체 SymPy 테스트와 구분한다. 결정적 수학 자기모순 신규 확인 **0건**. 금당고 q01 등 실제 발문-분류 메타 불일치는 JS 변경 범위 밖으로 보존.
- 기출 원본의 숫자/방향과 유사 JS가 다를 수 있으므로 선행 감사에 적힌 원본 충돌 판정을 유지하며 기출값으로 덮지 않는다.

## 실제 production plan 24개 후속 변경

- 기존 24개 plan 전부 JSON으로 파싱해 출처 `sourceQuote`를 **새로 기입 24/24**. 길이 **12~40자**, 현행 JS의 `content`에 정확히 연속 포함 **24/24**.
- `sourceConditions[].mappedTo`가 가상 값 `PRESERVED_ARCHIVE_BANK`였던 **20/20**을 실제 `mathPlan.nodes` / `displaySegments` / `displayCircles` / `planeMarks.*` / `rightAngles`로 교체. 선행 실재 필드 매핑 4개는 유지. 전체 **24/24 실제 필드 경로 존재**.
- 기존 `caption`, `accessibilityDescription`, `newVisualInformation`, `sourceConditions[].condition`, `mathPlan`, `display*`, `planeMarks`, `rightAngles`, `graphPlan` 값은 전후 객체 구조 대조에서 **24/24 불변**. 즉 점·원·곡선 수치/표식 생성 정보는 고치지 않았다.
- 문제축은 답 계산으로 얻는 **새 표시값·정답 라벨을 추가하지 않음**. 해설축의 결정적 관계는 기존 표식·그래프 계획 그대로 유지. `newVisualInformation` **24/24 비어 있지 않음**.

| 기존 plan | capability | sourceQuote | 실제 mappedTo 경로 | 새 시각정보 |
| --- | --- | --- | --- | --- |
| G03-P | construction-spike-v1 | 29자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks.expressionLabels, planeMarks.equalLengths | 기존 내용 유지 |
| G03-S | construction-spike-v1 | 29자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks.expressionLabels, planeMarks.equalLengths | 기존 내용 유지 |
| G05-P | construction-spike-v1 | 14자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks.angles, planeMarks.expressionLabels | 기존 내용 유지 |
| G05-S | construction-spike-v1 | 14자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks.angles, planeMarks.expressionLabels | 기존 내용 유지 |
| G07-P | construction-spike-v1 | 28자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks | 기존 내용 유지 |
| G07-S | construction-spike-v1 | 28자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks | 기존 내용 유지 |
| G08-P | construction-spike-v1 | 34자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks.dimensions, planeMarks.expressionLabels | 기존 내용 유지 |
| G08-S | construction-spike-v1 | 34자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks.dimensions, planeMarks.expressionLabels | 기존 내용 유지 |
| G09-S | construction-spike-v1 | 24자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments | 기존 내용 유지 |
| G13-S | construction-spike-v1 | 16자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.expressionLabels | 기존 내용 유지 |
| G15-P | construction-spike-v1 | 24자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, rightAngles, planeMarks.expressionLabels | 기존 내용 유지 |
| G15-S | construction-spike-v1 | 24자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, rightAngles, planeMarks.expressionLabels | 기존 내용 유지 |
| G16-P | construction-spike-v1 | 26자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.expressionLabels | 기존 내용 유지 |
| G16-S | construction-spike-v1 | 26자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.expressionLabels | 기존 내용 유지 |
| G18-P | construction-spike-v1 | 23자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.angles, planeMarks.arcs, rightAngles | 기존 내용 유지 |
| G18-S | construction-spike-v1 | 23자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.angles, planeMarks.arcs, rightAngles | 기존 내용 유지 |
| B14-S | construction-spike-v1 | 20자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.expressionLabels | 기존 내용 유지 |
| B15-P | construction-spike-v1 | 31자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.facts, planeMarks.angles, rightAngles | 기존 내용 유지 |
| B15-S | construction-spike-v1 | 31자 · 정확한 발문 포함 | mathPlan.nodes, displayCircles, displaySegments, planeMarks.facts, planeMarks.angles, rightAngles | 기존 내용 유지 |
| B18-S | trigonometric-spike-v1 | 32자 · 정확한 발문 포함 | graphPlan.sourceDomain, graphPlan.referenceLines, graphPlan.coefficients | 기존 내용 유지 |
| B19-S | construction-spike-v1 | 16자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, planeMarks.equalLengths | 기존 내용 유지 |
| B21-S | trigonometric-spike-v1 | 28자 · 정확한 발문 포함 | graphPlan.sourceDomain, graphPlan.referenceLines | 기존 내용 유지 |
| B22-P | construction-spike-v1 | 27자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, rightAngles | 기존 내용 유지 |
| B22-S | construction-spike-v1 | 27자 · 정확한 발문 포함 | mathPlan.nodes, displaySegments, rightAngles | 기존 내용 유지 |

## 정적 검산의 범위

- 원시 정수·유리수·근호 좌표를 출처 표기와 별도로 수치화해 **39개** 길이·원 위 점·중점·각도·수선·접점 관계를 계산했고 **39/39 일치**. 추가 독립 계산 4개: 금당 q15-S 삼각형 EFP 넓이 **27/80**, 복성 q14-S 원내접 사각형 넓이 **6√10**, 복성 q15-P `sin∠BPC=1/4`, 복성 q19-S 원점에서 두 직선 기울기 합 **−7√3/6** — **4/4 일치**. 합계 **43/43** 정적 수학식 대조. 특히 금당 q05-P 사변 길이 4/7/3/5와 `cos∠CDA=−1/2`, q08-P PB1400/PC1000/PA1000√3, q18-P `cosθ=7/25`·반지름3/8, 복성 q22-P C와 D의 직각 확인.
- **STATIC_FIELD_PATH 24/24 PASS**는 원본 조건·실제 JSON 필드 매핑 존재와 이전 수학 속성의 보존을 뜻한다. 선행 감사의 `DRAWN_FEATURE_PARITY 정적 16/16+8/8 PASS` 이력은 보존하지만, 이번에는 완전한 엔진 독립 관측·렌더가 없으므로 **새로운 렌더/픽셀 패리티 PASS를 주장하지 않는다**.
- `sourceQuote` 및 `mappedTo` 변경이 실제 엔진 수치 구조를 건드리지 않았다는 점은 정적 JSON 구조 비교로만 증명했으며, 공식 lint/observer의 결과라고 바꿔 말하지 않는다.
- **ENGINE_CAPABILITY_PENDING 확정 신규 0**(기존 실행형 plan과 과거 lint·정적 필드 근거). 현행 엔진을 실행하지 않아 새로운 미지원 여부는 `NOT_DETERMINED`.

## 최초 Draft 검증·병합 게이트 (환경 확보 전 기록)

| 단계 | 이번 환경의 결과 | 근거/후속 |
| --- | --- | --- |
| 원격 24 plan JSON parse + 24 sourceQuote 정확 포함/12~40자 + 24 mappedTo 실재 경로 + 수치 데이터 불변 | **PASS** | 원격 본문 파싱·비교; 정식 linter와 분리 |
| 전 문항 P/S 40/80 재감사, 답 인덱스 35/35, 정적 별도 수학 검사 43/43 | **PASS (명시한 범위)** | 원문/기존 감사/본 문서의 각 항 |
| 열린 PR path 199/200 | **PARTIAL** | #956 422 `EVIDENCE_DEBT`, 재시도 안 함 |
| 공식 `plan-lint.cjs` shallow/full 및 관련 Node 비렌더 테스트 | **ENV_BLOCKED / NOT_RUN** | 허용된 로컬 Git 체크아웃 없음; 과거 거절된 접근 복원·우회 금지 |
| `git diff --check`, `git diff --cached --check` | **ENV_BLOCKED / NOT_RUN** | Git 체크아웃 없음; 원격 GitHub compare만 별도 검증 가능 |
| 독립 SVG 관측·전체 DRAWN_FEATURE_PARITY 재실행 | **NOT_RUN** | 실행형 관측/Chromium 없음; 기존 정적 선행 PASS와 구분 |
| 렌더·복구·Chromium·SVG/PNG 생성·JS 이미지 연결·학생 화면·인쇄·배포 | **NOT_RUN (사용자 금지)** | 수행하지 않음 |
| Ready/merge/main blob SHA | **NOT_RUN** | 필수 lint·관련 테스트·diff gate 미충족 → Draft 유지 |

당시 후속 지시: **이 Draft의 24개 공식 shallow/full lint → 관련 비렌더 테스트 → 수학/정적 parity 및 diff 검사 → 직접 충돌 재대조**. 아래의 후속 검증 결과가 이 초기 상태를 갱신한다.

## 2026-12-01 후속 검증 — 별도 정식 Git 체크아웃 확보

- GitHub 공식 원격에서 Draft HEAD `b353bf50be0ba7522ebe36c8bc9dac6efc7a4100`을 별도 작업용 체크아웃으로 확보. 기존 타 라인 체크아웃은 변경하지 않았다. Git 객체 누락으로 로컬 독립 복제는 실패했고, 공식 원격의 일부 누락 파일 추가 요청도 503으로 실패하여 반복하지 않았다.
- 읽기 전용으로 재사용한 기존 테스트 환경의 `archive/tools/geometry-equation` **plan 외 실행 코드 파일 Git blob 목록이 Draft와 완전 일치**했고, `archive/tools/pipeline-core`, `archive/tools/past-exam-pipeline` 트리 SHA와 `plan-lint.cjs` blob SHA도 일치했다. 기존 작업용 환경에 의존성을 연결하거나 해당 작업 브랜치를 전환하지 않았다.
- Python `sympy 1.14.0`, `mpmath 1.3.0`, MathJax `svg.js` SHA-256 `62f886e9…`, CindyJS `Cindy.js` SHA-256 `7f022f77…`, NotoSansKR.ttf SHA-256 `194018e6…`이 현행 `dependency-lock.json`과 일치했다.
- 공식 `plan-lint.cjs` **shallow 24/24 OK, FAIL 0, SKIP 0** 및 **full 24/24 OK, FAIL 0, SKIP 0**. 두 번 모두 Draft의 실제 plan 파일 24개를 개별 인수로 넘겼다(폴더 인수만 주면 이 linter는 `qNN-*.plan.json`을 수집하지 않아 0건으로 끝나는 함정 확인). 정식 lint만 실행했으며 결과 SVG·PNG는 만들지 않았다.
- 관련 **비렌더 Node 테스트 9개 파일, 82개 테스트 PASS, FAIL 0, SKIP 0**. 작도 노드·수정 전파·정확한 정수·원호·직선색·삼각함수 모델/스펙·lint 안내·생산 계약을 검증했다. 브라우저/렌더 테스트는 선택하지 않았다.
- 현행 JS의 개별 문항 `content`를 격리된 VM에서 읽어 **sourceQuote 24/24**, 12~40자 정확 발문 포함을 재확인. `sourceConditions[].mappedTo`의 실재 필드 경로 **95/95**, `newVisualInformation` **24/24**, 점/선분/원 참조 **252/252**, 좌표로 독립 계산한 길이·수선·평행·원의 점·접선 관계 **71/71** 통과. 문제축 9개 plan의 `CONCLUSION` factRole **0**. 이는 기존 43식과 별개의 재검증이며 실제 출력 SVG에 대한 화소 패리티 주장은 아니다.
- 원격 PR compare는 여전히 기존 계획 **24개와 이 감사서 1개**(총 25파일)만 수정. 원격 패치의 추가행 trailing whitespace **0건**; Git의 `diff --no-index --check /dev/null <최종 파일>`을 25개 파일 모두에 실행하여 공백 경고 **0건**. 신규 독립 작업용 체크아웃에서 `git diff --cached --check`도 **PASS(스테이징 전 빈 인덱스)**. 단 원래 `git diff --check <base> <head>`는 오래된 필터링 Git 저장소의 blob 누락 때문에 실패하였으므로 **NOT_RUN / OBJECT_MISSING**으로 별도 유지한다. 이 제한을 일반적인 PASS로 바꾸지 않는다.
- 새 main `7f9b04021f873acdc0b95a27e01c315ee9601dc8`은 당시 base `391de7f…`보다 8커밋/103경로 진행했고, 정확한 두 stem과 본 감사서의 **직접 중복 변경 0**. #956의 422 조회 예외 및 타 Draft/OPEN은 그대로 보존한다.
- **미실행/금지:** 실제 렌더·복구·Chromium·SVG/PNG 생성·JS 이미지 연결·학생 화면·인쇄·배포 및 실제 생성 SVG를 읽는 DRAWN_FEATURE_PARITY 관측은 **NOT_RUN**. 현재 승인 범위는 `PLAN_ONLY`다.
- **병합 판정:** 위의 비렌더 검사와 정적 수학 검증은 통과했지만 PR의 정상 병합 가능 상태 및 Git 기준 diff 경로의 남은 제한은 병합 직전에 별도로 확인한다. 실패하거나 GitHub가 충돌을 보고하면 Draft 상태로 보존한다.

**다음 후보(착수 전 fresh main/open PR/실제 JS·공식 plan 재선정):** 2023 팔마고·매산고 고2 1학기 기말 수학I 유사 두 시험지. 현행 JS 존재 확인: 팔마고 22문항/44축 (JS blob `4c6b5e01d1034caabd94361b270b45c13117ee6d`), 매산고 20문항/40축 (JS blob `dfeacc47f7a83720facbd79f947353bb75012982`); 기존 공식 VISUAL_AUDIT 두 건 존재. 착수 직전 변경된 main/열린 PR 전체 경로·공식 plan·완료 여부 재대조 후 충돌 시 다른 정확히 두 시험지로 교체한다.
