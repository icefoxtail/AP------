# 26_팔마고_1학기_기말_고2_대수_유사 — 고2 대수 P/S 전 문항 감사 (2026-11-30)

## 범위·원시 근거

- 기준 main: e8d4f23b123c7f9e5be83ca14d1e276904181d15. JS: archive/exams/similar/high/h2/1final/26_팔마고_1학기_기말_고2_대수_유사.js, Git blob 8c687f1e47e76bb37ed438fcd67bfc5bc8b38325. 현행 21문항·대수(2022), P 21 + S 21 = 42축.
- 후속 최신 main `8d084988c804f1f7917947018d87adfb48aee8d8` 재확인: 그사이 신규 병합 26개 파일은 다른 학년·시험지 계획으로, 이 JS·원 SVG·지침·신규 감사 및 q11-S 경로의 변화 0건. 신규 PR은 최신 main을 기준으로 만든다.
- 실제 읽은 지침: AGENTS.md, archive/AGENTS.md, docs/agents/visual-svg.md, common.md, git-evidence.md, outcome-method-review.md, typebank-figure-plan-execution.md, archive/tools/geometry-equation/production/AUTHOR_GUIDE.md와 해당 capability 계약.
- 현행 각 문항의 발문·보기·정답·해설·image·solutionImage를 독립적으로 읽고 수학을 재계산. 별도 블라인드 제2 검수자는 NOT_RUN.
- JS가 참조하는 원본 6개 SVG 존재 확인·실견(원본으로부터 임시 PNG 미리보기만 생성, 자산·JS는 변경하지 않음): q02-problem.svg 18a6e8cc054a9c58fda41eb07f0e0c1ea5c57a7c(원주각 45°·현 8√2), q05-problem.svg d1dedc41e01c76df7c8b46b8e0ee390c622ece17(세 기둥·원판), q13-problem.svg 4529781d2b81c724e2d476fdd0e9b184d0d10e08(60°·변 비·외접원), q17-problem.svg 171dace825f10875d15af89b7a207bd8b07c6159(반원·평행·S/T), q20-problem.svg c36330c425a059dbe81081fe3e724444427fbb63(색칠 정사각형), q21-problem.svg 94712c9f61a7cfd82eded4dcadc86493e473a419(원·할선). 원본 PNG 0, SVG 6/6. 신규 생성 SVG 및 비교 출력 픽셀 패리티는 NOT_RUN.

## 전 문항 독립 P/S 판정·수학 검산

REQUIRED=그림으로 위치·구성 확인 필수, BENEFICIAL=결정적인 설명 관계에 시각 효과, EXEMPT=문장·식으로 충분. 기존 그림 보존과 새 엔진 plan의 실행 품질은 별도다.

| qid | Problem (P) | Solution (S) | 독립 수학 검산 |
| --- | --- | --- | --- |
| q01 | EXEMPT: 시그마 사례가 이미 수식 | EXEMPT: 네 항 직접 계산 | 12+20+30+42=104, ③ |
| q02 | BENEFICIAL: 외접원·45°·현, 기존 q02 SVG 보존; #3348 q02-P | BENEFICIAL: 사인법칙의 현·반지름 관계; #3348 q02-S | 2R=16 → R=8, ① |
| q03 | EXEMPT: 등차항 수치 | EXEMPT: 등차중항·공차의 직접 계산 | a6=15,d=3,a12=33, ④ |
| q04 | EXEMPT: 아홉 항 수열 식 | EXEMPT: r⁸=81이므로 r⁴=9 | x4=9, ② |
| q05 | REQUIRED: 하노이 원판 이동 규칙·크기 차이, 기존 q05 SVG 보존; #3348 q05-P | EXEMPT: 2a(n−1)+1 점화식과 수치 나열이 완결 | a7=2⁷−1=127, ⑤ |
| q06 | EXEMPT: S_n 식 | EXEMPT: a1 예외와 S10−S9 | 4+35=39, ① |
| q07 | EXEMPT: 세 등차 변형의 항 정의 | EXEMPT: 공차 각각 3d,2d,9d | 합 14d, ③ |
| q08 | EXEMPT: 분모의 등차합 구조 | EXEMPT: 2(1/k−1/(k+1)) 망원합 | 80/41, ④ |
| q09 | EXEMPT: 기수불 적립 조건 완결 | EXEMPT: 등비합과 약속 근삿값 사용 | 200·1.05·(1.63−1)/0.05=2646만원, ② |
| q10 | EXEMPT: 두 변과 sin(A+B) 명시 | BENEFICIAL: sinC=sin(A+B), 밑변·높이·직각; #3348 q10-S | (1/2)·5·6·2/5=6, ⑤ |
| q11 | EXEMPT: S_n·보기만으로 해석 가능 | BENEFICIAL: 이차식 S_n의 꼭짓점 주변 자연수 n=3/4 비교; **신규 q11-S** | a1=−17, a2=−13, a5=5, S3=−37>S4=−38; ㄴ·ㄷ, ③ |
| q12 | EXEMPT: 시그마 인덱스 변환 증명 | EXEMPT: 첫 항·나머지 지수 변환만 필요 | (가)=(n+1)/n, (나)=(n+1)/(3n), 비 3, ① |
| q13 | BENEFICIAL: 끼인각 60°·두 변의 비·외접원, 기존 q13 SVG 보존; #3348 q13-P | BENEFICIAL: 코사인·사인법칙의 변 대응; #3348 q13-S | BC=√3x, 2x=12 → AC=6, ② |
| q14 | EXEMPT: 두 점화식과 초기항 주어짐 | EXEMPT: 순서쌍 6주기를 글로 전수 나열 | (a2027,b2027)=(2,−1), 합 1, ④ |
| q15 | EXEMPT: 약수 목록은 정수 분해로 완결 | EXEMPT: 곱셈원리의 두 합 | 20+31·156=4856 |
| q16 | EXEMPT: 짝수 합=0과 등비조건 | EXEMPT: 홀수항 r=2 도출이 핵심 | a7=8=r³, a11=r⁵=32 |
| q17 | REQUIRED: 반원 A/B/C/P/O/Q/D 위치·평행, 기존 q17 SVG 보존; #3348 q17-P | BENEFICIAL: Q(3/4,3√3/4), D(3/2,0), S/T 높이; #3348 q17-S | S=9√3/16, T=18√3/16, 합 27√3/16 |
| q18 | EXEMPT: 등차 세 항과 부분합 식으로 완결 | EXEMPT: k+3의 약수 13/26을 대수로 분리 | k=10,d=1,a(k+5)=9 |
| q19 | EXEMPT: 귀납법 부등식 자체가 항 목록 | EXEMPT: 추가 2^k개 항의 하한 1/2 도출 | n=2 성립, 귀납 k→k+1 증명 |
| q20 | REQUIRED: 단계별 두 직각삼각형과 정사각형 색칠, 기존 q20 SVG 보존; #3348 q20-P | BENEFICIAL: 첫 면적 8/9, 단계 공비 4/9의 구조, #3348 q20-S | S6=(8/5)(1−(2/3)^12), p+q+m+n=18 |
| q21 | REQUIRED: 외접원·할선 BD·D/E 위치, 기존 q21 SVG 보존; #3348 q21-P | BENEFICIAL: 내접각·두 닮음삼각형·도출 길이, #3348 q21-S | CE=2,CD=5,DA=10,BC²=217, 원넓이 5425π/96 |

- **P 21 / S 21 = 42축**, 시각 필요 **P 6 / S 7 = 13축**, EXEMPT **29축**. 기존 #3348의 12개 비중복 plan과 이번 신규 1개가 대응한다. 선택지·해설과 수학적 독립 검산에서 새 CONTENT 불일치 발견 0건. 실제 그림에 모든 구성 요소가 그려졌다는 주장은 아직 하지 않는다.

## 기존 #3348 보호 및 신규 plan 품질

- #3348 파일 12개 **경로·내용 보존**, 이번 PR은 해당 JSON을 복사·갱신하지 않음: q02-P/S, q05-P, q10-S, q13-P/S, q17-P/S, q20-P/S, q21-P/S. #3348은 열린 Draft이며 main의 공식 plan과 혼동하지 않는다.
- 기존 #3348의 12개 JSON 정적 검사: newVisualInformation 12/12 존재, sourceConditions[].mappedTo 선언 **67개 중 66개 실제 경로 존재**, **q21-solution의 S2 mappedTo="planeMarks.textLabels"는 없는 필드**이고 실제 planeMarks는 angles·expressionLabels뿐이다. **STATIC_MAPPING_FAIL 1**. 나머지 66개 경로 존재는 렌더에서 표식이 보인다는 뜻이 아니다.
- 기존 #3348 12개 전부 **sourceQuote 0/12 누락 FAIL**. 원 PR 담당자가 고쳐야 할 근거 정확 인용 제안(12~40자 발췌): q02 “삼각형 $ABC$에서 $A = 45^\circ$”, q05 “세 기둥 중에서 한 기둥에 크기가 서로 다른 $n$개의 원판”, q10 “삼각형 $ABC$에서 $a = 5$, $b = 6$”, q13 “$\angle A = \frac{\pi}{3}$”, q17 “길이가 $6$인 선분 $AB$를 지름으로 하는 반원”, q20 “직각을 낀 두 변의 길이가 $2$인 직각이등변삼각형”, q21 “$\overline{AB} = 4$”. 원문 포함 여부는 PR 수정 시 재검증한다.
- #3348 q05-P의 엔진 기능 격차 **ENGINE_CAPABILITY_PENDING: ELLIPTICAL_HANOI_DISK_IN_COMPOSITE**(원본 입체 원판의 타원 윤곽 대비 기존 계획은 직사각형 단면). 원본의 이동·크기 관계는 보존해야 한다. 이번에는 엔진이나 #3348의 JSON을 손대지 않음.
- **이번 신규 공식 q11-solution.plan.json 1개**: polynomial-spike-v1, coefficients [2,−22,3]로 S_n의 식과 정확 일치. P(3,−37), Q(4,−38), x축 정수 눈금 3·4와 계수·점·인덱스 대응. 부드러운 곡선은 **자연수 수열 자체가 아니라 이차식의 연속 확장**임을 caption/accessibilityDescription에 명시. 풀잇기 용도가 아닌 시각 보조로만 사용.
- 신규 q11-S의 sourceQuote는 현행 발문과 정확 일치하는 “$S_n = 3n^2 - 22n + 2$”; sourceConditions[].mappedTo **4/4 실제 경로**, newVisualInformation 존재. 별도의 대수 검산 S3=−37, S4=−38, 연속 꼭짓점 x=11/3으로 자연수 최소 n=4 확인. 문제축 정답 선공개 없음.
- **공식 shallow lint 1/1 OK (FAIL 0·SKIP 0), full lint 1/1 OK (FAIL 0·SKIP 0)**. 초기 full 시 POLYNOMIAL_INTERVAL_AXES_OUTSIDE_VIEW가 발견되어 원본 문항을 바꾸지 않고 비교용 연속 곡선의 구간을 [0,8]로 넓힌 뒤 다시 full PASS. 현재 최종 파일로 재검사한 결과다.
- 기존 #3348의 19개 plan을 소유 브랜치를 변경하지 않고 읽기 전용 임시 복사본으로 공식 `plan-lint.cjs`에 전달하여 **shallow 19/19 OK, full 19/19 OK (각 FAIL 0·SKIP 0)**를 이번 사이클에 재실행했다. 팔마고 12개를 포함한다. 이 엔진 검사에서 `sourceQuote` 누락 19건과 q21-S 선언 경로 오류 1건은 자동 검출되지 않았으며, 위의 독립 원문·필드 검사 결과는 계속 FAIL이다.
- 신규 q11-S의 공식 render-plan.mjs 실제 시도: **FAILED / measure / ARCHIVE_PREFLIGHT_FAIL**, /opt/google/chrome/chrome 부재. Playwright Chromium 설치 CDN HTTP 403. 신규 SVG·PNG 출력, 학생 화면/390px/A4, 생성 결과 DRAWN_FEATURE_PARITY는 **NOT_RUN**. 기존 12개 plan의 본 사이클 렌더 역시 NOT_RUN이며 lint PASS를 시각 PASS로 이월하지 않음.
- JS·SVG·PNG·레거시·엔진·타 PR 소유 JSON·Windows 큐 변경 0, 손 SVG 0. 실제 정적 도형 사양 불변성은 최신 원본 6개 SVG의 blob SHA로 보존 확인.

## 미완료·병합 판단

- 별도 #3348의 원본 12 JSON에 sourceQuote와 q21-S mappedTo를 바로잡고 전체 19개 **보완 후 재-lint** 및 렌더·1:1 DRAWN_FEATURE_PARITY 확인 필요. 기능 격차 q05-P의 엔진 capability도 소유 라인에서 해결해야 한다.
- 이번 추가 q11-S는 실행형 plan이며 형식·수학 정적 품질은 PASS, **실제 렌더와 화면 품질은 OPEN**. 감사서·plan의 PR 제출은 작업 완료와 구분하며 시각·운영 병합/원격 blob 확인 전에는 Draft 유지한다.

## PLAN_ONLY 후속 정정 (2026-12-01)

- #3348 소유 브랜치 head `205a7dd4bd9c9f6bf0ad215e280d2dcef4b8f227`에서 누락된 `sourceQuote` 12개를 원문 그대로 보완했고, q21-S의 잘못된 `planeMarks.textLabels`를 실제 선언된 `planeMarks.expressionLabels`로 고쳤다. 위의 **sourceQuote 0/12 누락·mappedTo 66/67**은 이전 head `4e5ac9723f5006306bd986c034bff100fa700922`의 검사 기록이다. 새 head는 인용 12/12, 매핑 67/67, `newVisualInformation` 12/12이며 현행 JS 원문 대조 PASS다.
- 공식 shallow/full plan-lint는 #3348 소유 계획 각각 12/12 OK, #3883 소유 q11-S는 각각 1/1 OK (모두 FAIL 0, SKIP 0). q11-S 인용은 문항 원문과 일치하고 매핑 4/4이며 `S_3=-37`, `S_4=-38`, 연속함수 꼭짓점 `x=11/3`과 자연수 정의역을 분리한 진술은 유효하다. `main` `1a1627b5b26adad629d347409b68c04deb305e32`의 이 시험지 JS blob `8c687f1e47e76bb37ed438fcd67bfc5bc8b38325`은 그대로다.
- 현재 열린 PR 191건 중 이전 감사 후 신규·관련 32건의 변경 경로 재확인에서 #3348의 19계획과 #3883의 3파일 이외 대상 경로 중복은 없었다(31건 조회 성공, #956은 GitHub 422로 **EVIDENCE_DEBT**). 원본 q05 입체 타원 원판은 여전히 `ENGINE_CAPABILITY_PENDING: ELLIPTICAL_HANOI_DISK_IN_COMPOSITE`이다.
- 렌더·생성 SVG/PNG·원본 대비 `DRAWN_FEATURE_PARITY`·390px·A4·학생 화면은 이번 **PLAN_ONLY** 후속에서 `NOT_RUN`. 두 PR은 Draft로 보존하며 기존 렌더·패리티 병합 조건을 충족한 것으로 주장하지 않는다. 기존 42축 감사의 수학 판정은 변경하지 않았다.
