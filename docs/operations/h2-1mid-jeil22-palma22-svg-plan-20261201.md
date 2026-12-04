# 고2 수학Ⅰ 유사 SVG PLAN_ONLY — 2022 팔마고·제일고 1중간 (2026-12-01)

## 선정과 작업 경계

- 착수 원격 `main`: `851f44eb73d3c785b55cb0d65b16c4f187eb2c7a`. 제출 전 재조회 `origin/main`: `3f163098f234f6a0be8610d0328ded8dbab1cfd9`; 두 SHA 사이 변경에도 두 대상 stem·신규 파일 직접 중복 0. 열린 PR 188건의 실제 변경 경로 187/188건 조회, 총 4,004경로(고유 3,822). #956은 GitHub `422 diff not_available` 조회 예외로 보존. 두 대상 stem의 직접 변경 경로 중복은 0이다.
- 최초 후보 `21_매산여고_1학기_중간_고2_수학I_유사`는 공식 plan 4건(q08·q15·q20·q23 S)이 모두 원문 인용·실재 `mappedTo`·정적 패리티를 갖고 기존 P/S 46축 감사가 완료되어 재작업하지 않는다. 새 실질 plan 보완이 가능한 `22_제일고_1학기_중간_고2_수학I_유사`를 대체 선정했다.
- 실제 두 시험지: `archive/exams/similar/high/h2/1mid/22_팔마고_1학기_중간_고2_수학I_유사.js`(현행 blob `36f6d908e1265aac6ae68462822f027a6913f41c`, 22문항) 및 `22_제일고_1학기_중간_고2_수학I_유사.js`(현행 blob `4bb37396f58fbd03f5937d28e610c561fb7014d4`, 21문항). 합계 **43문항 / 문제 43축 + 해설 43축 = 86축**. 두 JS는 기존 감사서에 적힌 과거 blob과 달라 현행 내용을 별도로 확인했다.
- 9개 공식 production JSON은 모두 기존 자산이다. 현행 `AUTHOR_GUIDE.md`의 capability별 최상위 키 계약을 대조해 그래프 plan **7건에만** 원문 `sourceQuote`를 보충하고, 포물선의 꼭짓점 조건 두 건에서 `mappedTo`를 곡선 계수와 실제 양 축 눈금으로 구체화했다. 수직선 `number-line-figure-v1` 두 건에는 금지된 `sourceQuote`를 넣지 않았다. 신규 plan 0, 기존 plan 수정 7, 신규 감사서 1.
- 원문 JS, 레거시 `_plans`, 기출 및 기존 PNG/SVG(번호별 변형 포함), 메타·4-slot, 엔진·린터, Draft, 다른 운영 문서는 읽기 전용이다. 엔진 개발, SVG/PNG 렌더·복구·생성, JS 이미지 연결, 학생 PC/390px/A4·인쇄·배포 검증은 이 작업의 허용 범위 밖이다.

## 팔마고 — 문제 P / 해설 S 독립 전수 재판정

아래 P·S 판정은 각 축의 교육적 필요성을 별도로 평가한 것이다. `EXEMPT`는 수학 검수 생략을 의미하지 않는다.

| qid | P | S | 현행 문항·풀이 수학 대조 및 도판 판단 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 지수·로그 역연산으로 9; 그림 없이 명확. |
| 02 | EXEMPT | EXEMPT | 유리수 지수 11/24와 (4+k)/12를 비교해 k=3/2. |
| 03 | EXEMPT | EXEMPT | −6/n 양의 정수 조건의 n은 −1,−2,−3,−6; 합 −12. |
| 04 | EXEMPT | BENEFICIAL | 밑 1/3의 감소 로그 양끝값 3과 1. S 곡선은 직관 보완용이며 실행형 plan 없음. |
| 05 | EXEMPT | EXEMPT | (2,1)에서 a+b=1, (4,25)로 a=3 확인. |
| 06 | EXEMPT | BENEFICIAL | log₂(4−x)−3의 x<4·감소·점근선 배치가 S 이해에 도움. |
| 07 | EXEMPT | EXEMPT | 45°=π/4, −120°=−2π/3만 참. |
| 08 | EXEMPT | EXEMPT | 근 합 6·곱 4로 로그값 결합 14. |
| 09 | EXEMPT | EXEMPT | 10<x<100에서 1+(3/2)log x는 정수 3만 가능, 6log x=8. |
| 10 | EXEMPT | EXEMPT | (11−n)(n+2)>0인 양의 짝수 n=2,4,6,8,10 총 5개. |
| 11 | EXEMPT | BENEFICIAL | ㄱ·ㄷ 참, ㄴ 거짓. S 공식 plan은 밑 3인 역함수 쌍과 y=x, (2,2) 대칭. |
| 12 | EXEMPT | EXEMPT | t²−7t+3=0의 양근 곱 3으로 두 로그 근의 합 계산. |
| 13 | EXEMPT | EXEMPT | (t+1)^0.3≥8, 제공 로그 근삿값으로 최소 999개월. |
| 14 | EXEMPT | BENEFICIAL | 제4사분면 tanθ=−3, sinθ+cosθ=−√10/5; S 직각삼각형 유익. |
| 15 | EXEMPT | EXEMPT | 지수·로그의 공통값 정리로 k=200. |
| 16 | EXEMPT | BENEFICIAL | 9<a²+1<27인 자연수 a=3,4,5. S plan은 a=5·최고 26의 대표 사례만 그림. |
| 17 | BENEFICIAL | BENEFICIAL | 1+1/2+1/4+1/8=15/8. 8개 지수 조각의 정확한 공동 곡선·넓이 표시는 **ENGINE_CAPABILITY_PENDING**. |
| 18 | BENEFICIAL | BENEFICIAL | t=8/(1+log₃n)의 허용 범위 [2/3,4/3]∪[8/3,∞), n은 1…9·243…300, 67개. S 수직선 plan. |
| 19 | BENEFICIAL | BENEFICIAL | x/y축 순차 대칭 P(4k,3k), Q(4k,−3k), R(−4k,−3k)에서 삼각비 곱 3/5. |
| 20 | BENEFICIAL | BENEFICIAL | 2r+l=20, S=10r−r²의 최대는 r=5, S=25, θ=2, r+θ=7. S 포물선은 물리적 열린 끝 표시가 없는 **STATIC_PARTIAL**. |
| 21 | EXEMPT | EXEMPT | 반감기 4시간과 log₂5=7/3을 이용해 9시간 20분. |
| 22 | REQUIRED | BENEFICIAL | 로그 밑 a·a+3의 교차 관계, a³=a+3의 양근 약 1.67169988, BD=6. P에 직접 그래프 작도 요구; P/S 정확한 미지 밑·공동 교점은 **ENGINE_CAPABILITY_PENDING**. |

팔마고 분모: P REQUIRED 1 / BENEFICIAL 4 / EXEMPT 17, S REQUIRED 0 / BENEFICIAL 10 / EXEMPT 12. 합계 REQUIRED **1**, BENEFICIAL **14**, EXEMPT **29** (44축).

## 제일고 — 문제 P / 해설 S 독립 전수 재판정

| qid | P | S | 현행 문항·풀이 수학 대조 및 도판 판단 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | x³=−5의 실근 개수 하나; 그 밖은 복소근. |
| 02 | EXEMPT | EXEMPT | x²−6x+41=(x−3)²+32, 최소 로그값 5. |
| 03 | EXEMPT | EXEMPT | A=9, B=4, C=4, 합 17. |
| 04 | EXEMPT | EXEMPT | 진수 판별식 (a−8)(a+4)<0 및 밑 제외 1,2,3; 정수 합 16. |
| 05 | EXEMPT | EXEMPT | 0<t=3ˣ≤9, t²−6t+14의 최솟값 5·최댓값 41, 합 46. |
| 06 | EXEMPT | EXEMPT | (1/3)^(x/5)=1/27이므로 x=15 km. |
| 07 | EXEMPT | EXEMPT | 5log x가 정수 5…9, 다섯 x의 곱은 10⁷. |
| 08 | EXEMPT | EXEMPT | 0.63⁵≤0.1<0.64⁵, 제거율 최소 37%. |
| 09 | EXEMPT | EXEMPT | 16⁹·9⁶=2³⁶·3¹²=(24)¹², x=24. |
| 10 | BENEFICIAL | BENEFICIAL | 주기 2의 V자 4조각과 log₄x S plan. 전체 교점 수 63에서 n³−1=63 → n=4; 창 밖 교점을 그렸다고 주장하지 않음. |
| 11 | EXEMPT | EXEMPT | 밑변환에 의한 ㄱ만 참, ㄴ 부호·ㄷ 반례 확인. |
| 12 | EXEMPT | EXEMPT | 4θ=(2k+1)π, 허용 θ는 3π/4·5π/4. |
| 13 | BENEFICIAL | BENEFICIAL | 2r+l=24, S=12r−r²의 최대 r=6, S=36, θ=2, r+θ=8. S 열린 끝 표시는 **STATIC_PARTIAL**. |
| 14 | BENEFICIAL | BENEFICIAL | 제2사분면 P(−3,4), 빗변 5, sinθ−cosθ=7/5. 기출 제4사분면 SVG 전용 금지. |
| 15 | EXEMPT | EXEMPT | 삼각함수 주기와 부호를 식으로 계산해 5/4. |
| 16 | BENEFICIAL | BENEFICIAL | sin(πx/4)의 주기 8, 기준선 3/4의 첫 세 교점, f(10)=1. 합 7/4; S 정확한 사인 plan. |
| 17 | BENEFICIAL | BENEFICIAL | 진폭 4, 최고 7π/6→다음 최저 19π/6는 반주기 2π, b=1/2, c 최소 π/12, abc 최소 π/6. |
| 18 | BENEFICIAL | BENEFICIAL | A(0,3),B(3,0),C(8,3),D(3,8)로 면적 32·CD²=50. 밑 a=∛6의 정확한 지수·로그 쌍은 P/S **ENGINE_CAPABILITY_PENDING**. |
| 19 | EXEMPT | BENEFICIAL | x>5와 −4≤x≤10의 정수 교집합 6…10 합 40; S 수직선. |
| 20 | EXEMPT | BENEFICIAL | 부호 분리 후 θ∈[π,7π/4], 정수값의 합 11; S 단위원 선택 도식은 미제작. |
| 21 | BENEFICIAL | BENEFICIAL | t=3ᵃ>0, 면적식의 절댓값이 66인 양근 t=9, a=2. |

제일고 분모: P REQUIRED 0 / BENEFICIAL 7 / EXEMPT 14, S REQUIRED 0 / BENEFICIAL 9 / EXEMPT 12. 합계 REQUIRED **0**, BENEFICIAL **16**, EXEMPT **26** (42축).

## 원본·기존 그림·공식 필드 대비

- 현행 유사에 연결된 기존 SVG는 팔마고 q11·q16·q18·q20-S **4개**, 제일고 q10·q13·q16·q17·q19-S **5개**. 총 9개 모두 XML 파싱 및 루트 SVG·`title` 존재를 정적 확인하고, 실제 제목·설명 텍스트를 현행 수식과 비교했다. 제일고 q10·q17의 기존 `desc`는 일반적인 문장(`점과 도형의 관계를 확인한다.`)이므로 **ACCESSIBILITY_DESCRIPTION_DEBT**로 기록하고 이 PLAN_ONLY 사이클에서는 SVG를 고치지 않는다. 기출의 제일고 q16·q17·q18 PNG 및 q14·q18 SVG 번호 변형, 팔마고 q16·q17·q22 SVG 번호 변형은 이전 감사의 경로와 현행 JS 수식을 다시 비교했다. 예: 제일고 q16 기출 sin(πx/2)·높이 2/3 ↔ 현행 sin(πx/4)·3/4; 팔마고 q22 기출 밑 a+2·높이2 ↔ 현행 a+3·높이3. 기출 번호만 맞춰 현행 plan에 복사하지 않았다.
- 수정 대상은 `exp-log-pair-spike-v1` 1, `polynomial-spike-v1` 3, `trigonometric-spike-v1` 2, `multi-curve-figure-v1` 1이다. 이 7건의 `sourceQuote`는 현행 qid의 `content` 또는 `solution`에서 문자 그대로 추출했으며 각각 12~40자. `number-line-figure-v1`의 q18(팔마)·q19(제일)은 AUTHOR_GUIDE §3-39의 최상위 허용 키 목록상 `sourceQuote` 금지라 미삽입이 **계약 준수**다.
- `sourceConditions.mappedTo`는 9개 JSON의 실제 객체 키·인덱스에서 37/37 존재. 팔마 q20·제일 q13의 최대점은 `coefficients`(꼭짓점의 수학적 원인)와 `axisTickValues.x/y`(표시된 5·25 또는 6·36)에 모두 연결한다. 수직선의 치환식은 축 변수와 구간으로 분해 표시될 뿐 원 식 전체가 수직선에 쓰인다는 주장이 아니다.
- `newVisualInformation` 9/9가 비어 있지 않고 원래 문항의 중간 관계를 기술한다. 문제 plan의 정답 선공개 수정 0; 기존 문제 도판을 생성하지 않았다. S 정적 full 필드 7건 / partial 2건(팔마 q20·제일 q13의 열린 물리적 끝점). 이 판정은 렌더된 픽셀·라벨 자리·실제 눈금 패리티를 증명하지 않는다.
- 현행 계약 미지원 명세: 팔마 q17 P/S `EIGHT_PIECE_EXPONENTIAL_PERIODIC_AREA`(반복·면적·연결 경계), 팔마 q22 P/S `SYMBOLIC_COUPLED_LOG_BASE_CUBIC_INTERSECTIONS`(미정 밑·공통 교점·수직 거리·원문 함수 라벨), 제일 q18 P/S `EXACT_CUBERT_BASE_EXP_LOG_QUADRILATERAL`(∛6 밑과 공동 배치). 총 **6축 ENGINE_CAPABILITY_PENDING**. 팔마 q20-S·제일 q13-S의 열린 끝점 기호는 **별도 STATIC_PARTIAL 2축**이며, 폴리노미얼 개형을 정상 지원한 것과 구분해 인계한다.

## 직접 실행한 검사·NOT_RUN

- 현행 JS `window.questionBank`: 22/22 + 21/21, id 결번·중복 없음. P/S 86축 전수 읽기 및 계산·선택지/해설 대조. 독립 SymPy 15개 검산 단언 PASS(팔마 허용 a=3,4,5, 면적 15/8, n=67, S=25, a³−a−3; 제일 n=4, S=36, 사인 극값·주기, CD²=50, 정수합40, 필터37%, 최댓값41, 삼각형 면적66 등).
- JSON 9/9 파싱 PASS, 7/7 원문 12~40자 인용 존재 PASS, 금지 인용 2/2 미삽입 PASS, `mappedTo` 37/37 존재 PASS, `newVisualInformation` 9/9 PASS. 소스 조건과 실제 곡선/눈금/수직선 값 정적 대조 실시.
- 공식 `plan-lint.cjs` shallow **9 OK / 0 FAIL / 0 SKIP**, full **9 OK / 0 FAIL / 0 SKIP**. full은 잠금 `runtime-package-lock.json`의 Node 의존성 및 글꼴 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 일치 후 실행했다. 최초의 선택적 체크아웃 의존 파일 부족 및 글꼴·`opentype.js` 누락은 실행 환경에만 복구해 재검했고, 최종 공식 lint 실패/건너뜀은 0이다.
- 관련 비렌더 회귀 `node --test tests/h2-2022-palma-jeil-plan-source-binding.test.mjs`: **4/4 PASS**(최신 main 리베이스 후 재실행 포함). 기존 SVG 9/9 XML 파싱·루트 `title`·`desc` 확인 PASS. `git diff --check`·`git diff --cached --check`: **PASS**(최신 main의 작업 커밋 diff 기준).
- 기존 SVG의 정적 내용 비교만 수행. 공식 렌더/실물 SVG·PNG/PC·390px·A4/인쇄/학생 화면/JS 연결/게시·배포 = **NOT_RUN**. 실제 화면 패리티는 PASS가 아니며 RENDER_NOT_RUN으로 인계한다.
- 기존 OPEN·다른 Draft·#956 예외는 모두 보존했다. 엔진·테스트 코드를 수정하지 않는다.
