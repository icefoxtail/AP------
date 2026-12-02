# 25 매산고 2mid 고2 수학Ⅱ 유사 — SVG production plan 재감사 (2026-11-30)

## 범위와 원격 선정

- 기준 원격 `main`: `408882bfc344c6f1c7044879d74bb4d507b2c0b0`에서 시험지 JS 및 공식 production 폴더를 다시 읽었다. JS는 20문항, 2015 교육과정 `수학II`이며 P/S는 독립된 40축이다.
- 열린 PR 152건의 제목·본문을 조회하고 151건의 실제 변경 경로 3,762개를 대조했다. 이 시험지 JS와 공식 production 폴더의 직접 경로 충돌은 0. PR #956은 GitHub 파일 목록 API 422 (`diff not_available`)로 경로 미확인 예외다. #956 제목/본문은 Archive 경로가 아닌 CI workflow 변경이며, 이를 전체 파일 확인 PASS로 취급하지 않는다.
- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,typebank-figure-plan-execution,common,git-evidence,outcome-method-review}.md`, 현행 `production/AUTHOR_GUIDE.md` 및 실제 JS·이미지를 대조했다. Windows 큐는 열지 않았다.
- 기존 `VISUAL_AUDIT.md`, 5개 공식 plan, `_유사_plans/`의 레거시 파일, JS·PNG·SVG를 보존했다. 기존 plan의 `graphPlan`, caption, sourceConditions, newVisualInformation, 접근성 및 도형 입력은 **7개 기존 plan 전체에서 원격 Git blob 판과 불변**이다. 이 폴더의 기존 5개 plan에는 출처 필드 `sourceQuote`만 추가했다.

## 전 문항 P/S 독립 감사

`R=REQUIRED`, `B=BENEFICIAL`, `E=EXEMPT`. 문제축은 발문 값만 표현하고 해설축은 결정적 풀이 관계를 우선한다. 기존 `VISUAL_AUDIT.md`의 원문·기출/유사 버전별 수학적 비교를 재확인했으며, 아래 사유는 **현행 유사 JS** 기준이다.

| Q | 문제 P | 해설 S | 수학적 판정 근거와 조치 |
|---|---|---|---|
| 01 | E | E | 연속 다항식의 직접대입, 구간 그림 불필요 |
| 02 | E | E | 두 극한의 덧셈·곱셈만 사용 |
| 03 | E | E | x=−1에서 좌우미분계수·연속성 연립, 기출 해설 SVG의 다른 경계 미사용 |
| 04 | E | B | P(3)=−2, P(4)=14의 부호 차이와 사잇값 정리 → `q04-solution.plan.json` |
| 05 | E | E | 대칭 차분식에서 f′(2)=4, 나머지 극한은 인수분해 |
| 06 | E | E | (x−1)² 나눗셈의 P(1), P′(1) 일치 |
| 07 | E | E | 두 반직선과 직선의 교점 개수는 k의 경계 −3, −1, 3으로 분류 가능; 기출 개형 변형 혼동 금지 |
| 08 | R | E | y=x/3와 f의 교차, A·P·B 순서 → `q08-problem.plan.json`; 기존 유사 SVG는 개형의 예시이며 f의 유일한 식이 아님 |
| 09 | R | E | y=4x²의 P·H·Q 배치, 수선·중점 관계 → `q09-problem.plan.json`; JS 문제 이미지 참조는 아직 없음 |
| 10 | E | E | 최고차항·(x−1)² 인수 조건으로 f(2) 결정 |
| 11 | E | E | 극한 명제 반례와 대수적 차로 해결 |
| 12 | E | B | k=−2t³+9t²−12t+11의 세 수평선 교점 관계 → `q12-solution.plan.json` |
| 13 | R | E | y=2x² 위 OP=OQ와 삼각형 외접원 → `q13-problem.plan.json`; JS 문제 이미지 참조 없음 |
| 14 | E | E | (g−f)의 이중근·미분 조건, 무근거 개형 추가 금지 |
| 15 | E | E | f′(x)≤0의 판별식 D≤0으로 a 범위 도출 |
| 16 | E | E | x=1 연속성과 양쪽 도함수 차의 치역 두 값으로 해결 |
| 17 | E | E | 삼차 함수방정식 계수 비교로 f′(0) 결정 |
| 18 | E | E | c∈(−1,a)의 좌·우 도함수 해 개수는 a의 정확한 경계 부등식으로 검산 |
| 19 | E | E | a<5 및 n·(5−a)^(n−1) 자연수 경우 분리 |
| 20 | E | E | f′(a)와 할선기울기 동일 조건으로 g(x)=−2x, k=−24 계산 |

- **집계:** 20문항/문제 20축/해설 20축. 문제 `R3/B0/E17`, 해설 `R0/B2/E18`; 전체 `R3+B2+E35=40`이며 각각 분모 20과 일치한다.
- 기출 PNG `q8.png`·`q9.png`·`q13.png` 실물을 확인했고, 관련 원 기출 해설 SVG와 직접 유사 `q08-problem.svg`의 식·점 이름·선 연결을 원문과 대조했다. 원 기출 q8의 y=x/2 대 유사 y=x/3, q9의 y=9x² 대 유사 y=4x², q13의 y=x² 대 유사 y=2x²는 **원본/유사 버전 차이**다. 원 기출 도형을 수치만 바꾸지 않고 적용하면 틀린다.
- 독립 수학 계산: Q04 P(3)=−2,P(4)=14; Q08 예시 y=x²−8x/3과 y=x/3의 교점 x=0,3 및 A(1,−5/3),P(3,1),B(4,16/3); Q09 유리화 극한 1/4; Q12 접점 함수 h(t)=−2t³+9t²−12t+11, h(1)=6,h(2)=7, k=169/27에서 서로 다른 세 실근; Q13 t=1에서 O,P,Q가 중심 (√5/2,(5−√5)/4), 반지름 제곱 (25−5√5)/8의 동일 원 위에 있고 최종 극한은 8. 문제 plan에서는 Q09·Q13의 구하는 극한값을 밝히지 않는다.

## 실행형 plan / 검증과 남은 단계

| 항목 | 이번 재검사 결과 |
|---|---|
| 공식 plan | 기존 5개 보존, 새 실행형 plan 0, 기존 5개에 정확한 `sourceQuote`만 보강 |
| 원문 인용 | `sourceQuote` 5/5, 각 12~40자, 동일 qid의 JS `content`/`solution` 실제 부분문자열 일치 |
| 출처 매핑 | `sourceConditions[].mappedTo` 해석 경로 12/12 실제 JSON 필드 존재 |
| 시각의 새 정보 | `newVisualInformation` 5/5 비어 있지 않음, 문제축 정답 선공개 금지 검사 3/3 |
| 사양 불변성 | 기존 5개 plan의 `sourceQuote`를 제거한 JSON을 원격 Git blob에 비교해 5/5 동일 |
| 정적 패리티 | 수치·좌표·곡선 계수·도형 관계 `STATIC_FIELD_PARITY 5/5 PASS`; 픽셀/최종 획 패리티는 미실행 |
| 공식 lint | `plan-lint.cjs --shallow` 5/5 OK, 동일 공식 엔진·잠금 글꼴로 **full** 5/5 OK |
| 렌더 | 현재 공식 Chromium 설치 부재로 이 폴더 5개 렌더 `RENDER_NOT_RUN`; SVG·PNG·실제 화면 `DRAWN_FEATURE_PARITY NOT_RUN` |

- full lint는 원본 SHA256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`의 잠금 글꼴과 이미 존재한 격리 런타임 의존성을 **읽기 전용**으로 참조했다. 검사 기준·엔진은 수정하지 않았다.
- 직접 연결된 q08 유사 SVG의 전체 흰 배경은 공식 엔진의 투명 캔버스 옵션 미지원(`ENGINE_CAPABILITY_PENDING:TRANSPARENT_CANVAS_OPTION`)으로 별도 OPEN이다. 사용자가 요청한 plan 작업 범위에서 SVG를 손으로 바꾸지 않는다.
- 이 사이클은 **plan 제작/감사** 결과이지 `ARCHIVE_BOUND`, 실제 렌더, JS 연결, 게시, 학생 화면 PASS를 뜻하지 않는다. 특히 문제 필수 Q09·Q13은 공식 plan은 있으나 학생용 JS `image` 참조가 없으므로 게시 완료가 아니다. 원본·유사 자산 모두 그대로 두었다.
