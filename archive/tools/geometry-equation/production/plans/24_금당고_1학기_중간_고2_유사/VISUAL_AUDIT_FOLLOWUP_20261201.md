# 2024 금당고 고2 1학기 중간 유사 — PLAN_ONLY 후속 P/S 독립 감사 (2026-12-01 KST)

## 기준, 중복 방지, 기출 SVG 패리티 경계

- 출처 JS: `archive/exams/similar/high/h2/1mid/24_금당고_1학기_중간_고2_유사.js`, 정확히 **21문항·42축(P21/S21)**. 이번 시작 `main`은 `dc08b6b42403106bcd39fb92f9d4c110a4fa8b92`. 열린 PR 189건 중 188건의 실제 changed-filename을 대조했고 #956은 원격 diff 422로 파일목록 검증 불가이므로 최종 병합 전에 재조회한다.
- 이전 `VISUAL_AUDIT.md`의 **각 21개 P/S 판단과 전 문항 수학 검산**을 현행 JS 발문/해설/정답에 다시 대조했다. 이미 존재하는 q09-S/q15-S/q18-S/q21-S JSON과 이전 감사서는 변경하지 않는다. 이번 유효 신규 범위는 **q19-S 하나**이며, #3348/#3883/#3362/#3960·Windows 큐·시험 JS·원본/유사 이미지·엔진에 쓰지 않는다.
- 대응 기출은 `24_금당고_1학기_중간_고2_대수.js`이지 동명 수학Ⅱ 시험지가 아니다. 기출 q15의 cos(2x)와 현행 cos(x), 기출 q21의 넓이 10/중점 11/2와 현행 넓이 4/중점 x=5는 실제 **내용 차이**다. 기존 기출 SVG 기본형/`-v2`를 이 유사 시험의 SVG로 간주하지 않는다. 직접 연결된 유사 P/S 이미지는 0개다.

## 문항별 P와 S 별도 판단 및 계산 점검

| 문항 | P: 판단과 근거 | S: 판단과 근거 | 독립 수학 확인·공식 증거 |
|---|---|---|---|
| 01 | EXEMPT — 음수의 세제곱근 수식 | EXEMPT — 역세제곱 한 단계 | (−3)³=−27, ② |
| 02 | EXEMPT — 동일 밑 지수 곱 | EXEMPT — 2/3+1/3=1 | 5, ③ |
| 03 | EXEMPT — 순환 로그곱 수식 | EXEMPT — 밑변환 순환 약분 | 1, ⑤ |
| 04 | EXEMPT — 로그 등식만 존재 | EXEMPT — 진수 양수·일차식 계산 | x=6, ③ |
| 05 | EXEMPT — 사분면 후보 각을 문자로 지정 | EXEMPT — 90°<100°<180° | 100°, ① |
| 06 | EXEMPT — 제3사분면·sin값 명시 | EXEMPT — cos의 음의 부호 확인 | −√15/4, ① |
| 07 | EXEMPT — 로그 부등식 | EXEMPT — 1<log₂x<3의 정수해 | 3,4,5,6,7 다섯 개, ③ |
| 08 | EXEMPT — 반지름 없이 호/면적 지정 | EXEMPT — S=rl/2 대입이면 충분 | r=4, θ=π, θ/r=π/4, ② |
| 09 | EXEMPT — 코사인 방정식과 열린 끝점 | BENEFICIAL — cos=1과 −1/2, 2π 미포함 표시 | x=0,2π/3,4π/3 합 2π, ④; 기존 `q09-solution.plan.json` FULL |
| 10 | EXEMPT — 탄젠트 부등식만으로 완결 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 수직 점근선과 y=1 비교의 정확한 정의역 | α=π/12, β=π/3, tan(β−α)=1, ④ |
| 11 | EXEMPT — 이산 자연수/실근수 | EXEMPT — 양/음/0 근수 분기 | n=5,6, 합 11, ⑤ |
| 12 | EXEMPT — 거듭제곱의 정수성만 | EXEMPT — m의 6배수·n의 8배수 | 최솟값 m+n=6+8=14, ① |
| 13 | EXEMPT — 구간과 로그 이차식 제시 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 이동 꼭짓점과 구간 양끝 x=1,3의 최적값 시각 | k=4, M=log₂10+2, k+2ᴹ=44, ③ |
| 14 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING P** — 진폭·주기 미정 사인과 OA/OB | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 두 교점·기울기·삼각형 면적의 동시 제약 | AB 수평, ab=4, a=2b → a+b=3√2, ⑤ |
| 15 | EXEMPT — 원문 방정식/대칭 구간 | BENEFICIAL — 서로 다른 여섯 코사인 근의 위치 | cosx=1/3 또는 −1/2, 세 번째 양근 4π/3 → p+q=7, ①; 기존 `q15-solution.plan.json` **PARTIAL** |
| 16 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING P** — 미지 a 지수·로그와 B/C 위치 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 긴 BD 수평선과 정밀 대칭 | B(2,6), C(6,2), D(216,6), 높이 4, 넓이 428, ④ |
| 17 | EXEMPT — t=k/3 두 구간의 식/경계 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING S** — 접합점 t·반사점 2π−t의 동축 확인 | k=1…5에서 매번 2개, 총 10, ⑤ |
| 18 | EXEMPT — 두 변환의 서술형 조건 | BENEFICIAL — 원로그/평행이동/축대칭 3상태 | a=1/2, b=1/8, 합 5/8; 기존 `q18-solution.plan.json` FULL |
| 19 | EXEMPT — 함수·구간·교점 수 완결 | BENEFICIAL — **신규 q19-S**: 절댓값 사인과 y=1/2/3의 교점 분기 | 0<t<1:8, t=1:7, 1<t<3:**4**, t=3:2, t>3:0; α+β=4, ② |
| 20 | EXEMPT — 두 지수식 대수 | EXEMPT — 연립한 a,b의 곱 | a=3/2,b=1/2, ab=3/4, ④ |
| 21 | BENEFICIAL · **ENGINE_CAPABILITY_PENDING P** — 해답 전 a와 대칭 교점은 미지 | BENEFICIAL — 대칭축·직선·중점/삼각형의 계산 도해 | M(5,2), A(4,3),B(6,1),C(3,0), a=3, ①; 기존 `q21-solution.plan.json` FULL |

합계 **REQUIRED 0 / BENEFICIAL 13 / EXEMPT 29**. 수학/선지/해설 **21/21 정합**, 원문 충돌 확정 0. 이전 pending 9축 중 이번 신규 q19-S의 exact-expression 지원을 확인해 **ENGINE_CAPABILITY_PENDING 8축**을 보존: q10-S, q13-S, q14-P/S, q16-P/S, q17-S, q21-P. 미검증 진폭·밑·조각 결합을 억지 근사하거나 예전 기출 SVG에서 가져오지 않는다.

## q19-S 공식 JSON의 capability·sourceQuote·정적 SVG 패리티

| 필드/능력 | 검증한 실제 내용 | 판정 |
|---|---|---|
| `capability` | `multi-curve-figure-v1`의 최근 `EXPRESSION` 행, `abs(2*sin(2*x)+1)`, 정의역 `[0,2*pi]` | **계약 허용**, 근사 다각형 임의 입력 없음 |
| `sourceQuote` | JS 해설의 `$1<t<3$ 이면 첫째 식만 $4$ 개의 해를 가져`가 **문자열 그대로** 존재 | **MATCH** |
| `sourceConditions[].mappedTo` | 곡선의 `expression`/`domain`과 세 수평선 `coefficients`에 5개 실필드 매핑 | **5/5 VALID** |
| `newVisualInformation` | 절댓값 굴곡·세 기준선의 높이 비교, 구간별 교점 수 변화의 구조를 별도 두 항목에 기술 | **2/2 명세** |
| `DRAWN_FEATURE_PARITY` | 높이 t=1,2,3 실제 `LINE` 세 개, 절댓값 `EXPRESSION` 한 개. 기출 q15/21 SVG를 대체하거나 재명명하지 않음 | **FULL(신규 S 계획의 정적 도형 관계)** |

- 독립 교점 검산: 0≤x≤2π에서 sin(2x)=s는 s=0이면 5개, −1<s<1의 0 아닌 값은 4개, s=±1이면 2개다. `sin(2x)=(t−1)/2`와 `sin(2x)=−(t+1)/2`를 각각 구분해 8/7/4/2/0을 얻었다. 원문 양끝 포함을 그대로 사용했다.
- 기존 q09/q15/q18/q21 JSON의 정적 FULL/PARTIAL 판정을 건드리지 않았다. 문제(q19-P)는 텍스트로 수식·정의역이 완결되어 EXEMPT이며, 해설(S)에만 도식이 추가됐다. 어떤 기출 SVG나 오래된 렌더 리포트도 신규 S의 실제 시각 PASS 증거가 아니다.
- 신규 q19-S에 공식 `plan-lint.cjs --shallow` **1/1 OK**, 동일 도구 기본(full) **1/1 OK, SKIP 0**; 인용·실제 mappedTo·정적 필드 점검 PASS, t=1/2·1·2·3·4의 교점 수 **8·7·4·2·0** 독립 검산 PASS. 비렌더 `plan-lint-notes.test.mjs` **7/7 PASS**, `git diff --cached --check` **PASS**. 잠금 해시가 맞는 기존 의존성만 런타임에서 읽고 엔진을 수정하지 않는다.
- **NOT_RUN**: 엔진 개발·수정/복구, 렌더, PNG/SVG 생성·파일 연결, 학생 화면·모바일·A4·인쇄·배포/출고 검증. 기존 #3348/#3883의 조건이나 팔마고 q05 engine 미지원의 종료를 주장하지 않는다.
