# 26_제일고_1학기_기말_고2_대수_유사 — 고2 대수 P/S 전 문항 감사 (2026-11-30)

## 범위·원시 근거

- 기준 main: e8d4f23b123c7f9e5be83ca14d1e276904181d15. JS: archive/exams/similar/high/h2/1final/26_제일고_1학기_기말_고2_대수_유사.js, Git blob ba369c04c863213be73786c559bf3227ff94f503. 현행 21문항·대수(2022), 문제/해설 각각 21축.
- 후속 최신 main `8d084988c804f1f7917947018d87adfb48aee8d8` 재확인: 최초 기준 이후 변경 26개 파일은 모두 다른 학년·시험지 계획이며 이 JS·원 SVG·지침·신규 감사 경로의 변화 0건. 신규 PR은 최신 main 위에 별도 생성한다.
- 읽은 지침: AGENTS.md, archive/AGENTS.md, docs/agents/visual-svg.md, common.md, git-evidence.md, outcome-method-review.md, typebank-figure-plan-execution.md, 실제 archive/tools/geometry-equation/production/AUTHOR_GUIDE.md(계약 전문 포함).
- 현행 JS의 발문·보기·정답·해설·image·solutionImage를 문항별로 확인하고 식을 독립 재계산했다. 문제 그림은 정답·풀이 추가 정보를 선공개하지 않도록, 해설 그림은 결정적 관계를 보여 주도록 판정했다. 별도 블라인드 수학 검수자는 NOT_RUN.
- 원본 SVG 실견(임시 PNG 미리보기, 새 자산 저장·게시 없음): q16-problem.svg f7b00b6e7ca496aede3a7eeb95d7876e046d3d1e(반원 BC, D·E, 길이 17·3√34), q17-problem.svg e86db0487f6f72a6184557869be7d983b6c96a83(원 중심 O, 접선 PA/PB, 반지름 3·접선 5), q19-problem.svg 865756dadc0791f1317e8e76d79e3942d4f088fc(두 직선과 둔각 θ). JS 참조 존재 3/3, PNG 원본 0. 이미지 픽셀을 읽었으나 **엔진 신규 SVG와의 DRAWN_FEATURE_PARITY는 NOT_RUN**.

## P/S 독립 판정 및 수학 검산

REQUIRED=문제 이해에 필수, BENEFICIAL=풀이 관계가 더 명확해짐, EXEMPT=수식·문장과 중복되거나 도형의 결정적 추가정보 없음. “#3348”은 아직 열린 별도 Draft의 기존 plan이지 운영 반영을 뜻하지 않는다.

| qid | Problem (P) | Solution (S) | 독립 수학 검산 |
| --- | --- | --- | --- |
| q01 | EXEMPT: R=6, A=45°가 문장에 완결 | EXEMPT: 사인법칙 한 단계 | 2Rsin45°=6√2, ① |
| q02 | EXEMPT: a1·공차 직접 수치 | EXEMPT: 일반항 전개 | −3n+8, ④ |
| q03 | EXEMPT: 제곱합 계산 | EXEMPT: 공식과 앞 두 항 차 | 385−5=380, ② |
| q04 | EXEMPT: 시그마 항등식 보기 | EXEMPT: 선형성/비선형성 직접 비교 | 유일한 항등식 ⑤ |
| q05 | EXEMPT: 등차 두 항 제시 | EXEMPT: 항·합의 일차식 대조 | d=−7, a1=48, S15=−15, ③ |
| q06 | EXEMPT: 합의 계산식 | EXEMPT: k³+1로 정리 | 1297, ② |
| q07 | EXEMPT: 삼각형 식과 질문 완결 | EXEMPT: 코사인법칙 대수 정리 | bcosC+ccosB=a, 조건상 a=c, ① |
| q08 | EXEMPT: 직육면체 세 변·부피·겉넓이 | EXEMPT: m³=64, l+n 계산이 핵심 | m=4, l+n=17, 4(l+m+n)=84, ③ |
| q09 | EXEMPT: 등차·b8 수치 | EXEMPT: 합의 일차방정식 | d=6, a8=47, ⑤ |
| q10 | EXEMPT: 홀수·짝수 합 명시 | EXEMPT: (−1)^k 부호 결합 | −21+15=−6, ④ |
| q11 | EXEMPT: S_n 식만 사용 | EXEMPT: 분모의 망원급수는 식 한 줄로 충분 | (1/6)(1/5−1/65)=2/65, ① |
| q12 | EXEMPT: 각의 합 비 4:5:3 명시 | EXEMPT: 2A=6t에서 직각 도출 | A=π/2, BC=12, ② |
| q13 | EXEMPT: 사인비·넓이 모두 수식 | EXEMPT: 세 변 비에서 코사인·넓이 산출 | 5:6:7, t=2, 둘레 36, ⑤ |
| q14 | EXEMPT: 미지 k를 그림값으로 고정하면 오해·정답 노출 위험 | BENEFICIAL: 두 √곡선·x=k·세 길이의 수직 관계; #3348 q14-S | BC=√k, OC=k, AC=3√k → k=3, ① |
| q15 | EXEMPT: S_n 재귀식 | EXEMPT: 분수 연쇄 곱의 소거 | a2=4, a10=12, ④ |
| q16 | REQUIRED: 반원 BC의 호 위 D·E 위치; 기존 q16 SVG 보존, #3348 q16-P | BENEFICIAL: 현 CD=8·중점 H·높이 EH=1; #3348 q16-S | cosC=8/17, CD=8, 넓이 4, ③ |
| q17 | BENEFICIAL: 원·두 접선과 접점, 기존 q17 SVG 보존, #3348 q17-P | BENEFICIAL: 중점 M·수선·현의 두 배; #3348 q17-S | OP=√34, AB=15√34/17, b−a=2, ② |
| q18 | EXEMPT: 점화식과 범위가 글로 완결 | EXEMPT: 역산 4단계의 경우가 해설에 개별 나열됨 | 가능한 a1=5,7,12,18, 합 42, ③ |
| q19 | BENEFICIAL: 두 직선의 둔각 가지, 기존 q19 SVG 보존, #3348 q19-P | BENEFICIAL: O(0,0), P(1,3), Q(1,−2)와 코사인법칙; #3348 q19-S | cosθ=−√2/2, θ=135° |
| q20 | EXEMPT: 등비 부분합 일반식 | EXEMPT: 초기항 예외와 공비 계산 | k=−6, a5=972, 합 966 |
| q21 | EXEMPT: 귀납법 명제가 수식으로 완결 | EXEMPT: 5(5^k−1)+4의 인수분해 | 모든 n에서 5ⁿ−1은 4의 배수 |

- 판정 분모 **P 21 + S 21 = 42축**, BENEFICIAL/REQUIRED **P 3·S 4**, EXEMPT **35**. 정답·보기 대조 및 도형 관계의 독립 대수 검산에서 새 수학 불일치 발견 0건.

## 공식 plan 충돌·정적 품질

- #3348의 기존 7개 계획을 **그 PR 파일 그대로 보존**: q14-S, q16-P/S, q17-P/S, q19-P/S. 최신 main에는 아직 없는 Draft 계획으로, 새로 복사·중복 작성하지 않았다. 이번 제일고 측 신규 JSON은 **0개**.
- #3348 해당 7개 JSON의 선언 경로 검사: sourceConditions[].mappedTo **34/34 실제 필드 존재**, newVisualInformation **7/7 존재**, **sourceQuote 0/7 누락 FAIL**. 인용 원문은 소유 PR #3348에서 보완할 것. 현 PR의 19개 plan을 별도 읽기 전용 임시 복사본에 추출하여 공식 `plan-lint.cjs`로 **shallow 19/19 OK, full 19/19 OK (각 FAIL 0·SKIP 0)**를 재실행했다. 이 중 제일고 7개가 포함된다. 이는 구조·엔진 준비 검사 결과이며 인용 누락이나 실제 렌더의 통과 증거가 아니다.
- 원본 SVG·현행 JS를 대조한 수학·요소 목록은 위 표와 같으나, #3348 미병합 계획의 새로운 실제 출력 SVG는 없으므로 선·점·라벨·각·지시선의 픽셀 단위 DRAWN_FEATURE_PARITY는 **NOT_RUN**. 학생 화면·390px·A4·공식 게시 역시 **NOT_RUN**.
- #3348 소유자가 현행 JS에서 그대로 옮길 수 있는 인용문 예시(각 12~40자, P/S 공유 가능): q14 “두 함수 $y = 3\sqrt{x}$, $y = \sqrt{x}$”, q16 “선분 $BC$를 지름으로 하는 반원”, q17 “반지름의 길이가 $3$인 원”, q19 “두 직선 $y = 3x$와 $y = -2x$”. 인용은 원 JS에서 검증 후 소유 PR에만 추가할 것.
- 기존 JS·SVG·자산·레거시 폴더·엔진·타 PR 파일·Windows 로컬 큐 수정 0. 신규 hand-drawn SVG 0.

## 미완료·병합 판단

- #3348 계획의 sourceQuote 7개, 실제 Chromium 렌더/선·점·수학 관계/학생 레이아웃·DRAWN_FEATURE_PARITY가 남았다. 공식 shallow/full 19/19 PASS 후에도 이 검증 부채는 유효하며, #3348 원 PR 변경 권한 없이 해당 경로는 보존한다.
- 본 감사서는 P/S 감사 완료 증거이지만 SVG 출고·시각 완료 증거가 아니다. 신규 범위 PR은 Draft로 검토하고 렌더/패리티 완료 전 정상 운영 병합을 선언하지 않는다. 원격 main blob SHA는 병합이 이루어지기 전에는 검증 완료로 기록하지 않는다.

## PLAN_ONLY 후속 정정 (2026-12-01)

- 이후 #3348의 원 소유 브랜치가 `205a7dd4bd9c9f6bf0ad215e280d2dcef4b8f227`로 보완되었다. 본 문서 위의 **sourceQuote 0/7 누락**은 이전 head `4e5ac9723f5006306bd986c034bff100fa700922`의 결함 기록이며, 신규 head에서는 7개 모두 현행 JS의 `content` 또는 `solution` 문자열과 정확히 일치하는 12~40자 발췌다. `mappedTo` 34/34와 `newVisualInformation` 7/7도 확인했다.
- 공식 `plan-lint.cjs --shallow` 7/7 OK 및 full 7/7 OK (FAIL 0, SKIP 0). 두 시험지의 #3348 계획 합계로는 19/19 각각 OK다. 최신 확인 `main` `1a1627b5b26adad629d347409b68c04deb305e32`에서 이 시험지 JS blob `ba369c04c863213be73786c559bf3227ff94f503`은 그대로다. #3348은 아직 Draft이며 `main` 반영으로 간주하지 않는다.
- 원 SVG 대비 **생성 도판 패리티 / 실제 렌더 / 390px / A4 / 학생 화면 = NOT_RUN**, 따라서 `DRAWN_FEATURE_PARITY=PASS`가 아니다. PR의 렌더·패리티 병합 조건을 그대로 유지한다. 이 후속 정정은 기존 42축 독립 감사와 검산 결과를 바꾸지 않는다.
