# 2020 순천고 고1 2학기 중간 기출 — P/S 독립 감사 (PLAN_ONLY, 2026-12-01)

- **정확한 현행 소스:** `archive/exams/original/high/h1/2mid/20_순천고_2학기_중간_고1_기출.js`, 21문항(id 1~21), **42축**. 과목을 임의 통일하지 않고 수학(상) 14·수학(하) 7을 유지한다. 원본 PDF·스캔 바이트 대조는 EVIDENCE_DEBT.
- P 연결 PNG q13·q20 **2/2** 파일/시그니처/IHDR 확인. S 연결 SVG **21/21** 파일/XML/role/title/desc 확인. q14-S `<image>` 2개, q16-S `<image>` 1개는 내장 raster의 XML 존재만 확인(픽셀 시각의 의미·패리티 NOT_RUN).
- **P:** EXISTING_PNG 2, EXEMPT 19. **S:** EXISTING_SVG 20, BENEFICIAL_SUPPLEMENT 1(q10; 기존 SVG 보존), EXEMPT 0. 새 q10-S production plan은 미렌더·미연결 OPEN이며 기존 SVG를 교체하지 않는다.

| qid | 교과 | 문제축 P 판정 및 개별 이유 | 해설축 S 판정 및 독립 수학 검산 |
|---|---|---|---|
| 01 | 상 | EXEMPT — 두 점 좌표와 P가 x축 위라는 조건으로 충분 | EXISTING_SVG — `P=(t,0)`이면 `AP²+BP²=2(t+1)²+21`, 최소 21 (⑤) |
| 02 | 상 | EXEMPT — 네 꼭짓점 및 평행사변형 조건을 식으로 완결 | EXISTING_SVG — 대각선 중점 `A+C=B+D`, `D=(1,13)`, `a+b=14` (③) |
| 03 | 상 | EXEMPT — 세 꼭짓점과 무게중심의 좌표를 명시 | EXISTING_SVG — `a+b=10,ab=3`, `a²+b²=100-6=94` (①) |
| 04 | 상 | EXEMPT — A·B·C의 직선 위 조건을 수식으로 검증 가능 | EXISTING_SVG — AB 직선 `y=2x+3`에 C(k,k+2) 대입, `k=-1` (②) |
| 05 | 상 | EXEMPT — 직선 3개가 정의하는 삼각형과 분할선 식이 완결 | EXISTING_SVG — D(0,1) 고정, 빗변 교점 C(2−2k,1+2k), `△ADC=2−2k=9/4`에서 `k=-1/8` (②); 다른 교점 범위 제외도 해설 확인 |
| 06 | 상 | EXEMPT — 평행 두 직선의 거리 공식 문제 | EXISTING_SVG — 평행선 상수항 차 10, 법선 길이 `√10`, 거리 `10/√10=√10` (④) |
| 07 | 상 | EXEMPT — 두 원·직선·수선의 발이 방정식으로 유일하게 정의 | EXISTING_SVG — `x+y` 두 범위 `[7−√2,7+√2]`, `[-3−3√2,-3+3√2]`; 최대/최소 발 거리 합 `10√2` (④) |
| 08 | 상 | EXEMPT — 직선의 y=x 대칭과 원의 식이 완결 | EXISTING_SVG — 이동한 직선 `x-y+2=0`이 원 중심 `(-a/2,3)`을 통과, `a=-2` (①) |
| 09 | 상 | EXEMPT — 원·접선의 평행이동 조건만으로 결정 | EXISTING_SVG — 중심 (5,-2)에서 이동 직선 거리 `\|a+5\|/√2=2√2`, `a=-1,-9`, 합 -10 (①) |
| 10 | 상 | EXEMPT — 원의 식과 실수 k 조건이 이미 명시 | **BENEFICIAL_SUPPLEMENT q10-solution.plan.json** — `(x-1)²+(y+2)²=5-k`, 진짜 원의 조건 `k<5`; 기존 단일 원 예시가 표시하지 않는 k=5 OPEN 경계를 추가 (③) |
| 11 | 상 | EXEMPT — 대칭 직선·원의 식이 명시, 미지 이동점 좌표를 P에서 고정하면 안 됨 | EXISTING_SVG — 중심이 (2,-1),(-1,-2), 반지름 각 √10, 두 중심 거리 √10이므로 최장 `3√10` (⑤) |
| 12 | 상 | EXEMPT — 대칭축 직선과 점 좌표가 모두 명시 | EXISTING_SVG — 수선의 발 (-1,3), 대칭점 (0,2), `ab=0` (③) |
| 13 | 하 | EXISTING_PNG q13.png — 세 집합 음영의 판독이 발문 필수 | EXISTING_SVG — `A−(B∩C)`가 ①~④와 같고 ⑤는 `A∩B∩C`여서 다름 (⑤) |
| 14 | 하 | EXEMPT — 두 집합의 등식 조건을 기호로 명시 | EXISTING_SVG — 대칭차 `(A-B)∪(B-A)=B-A`이면 `A-B=∅`, 즉 `A⊂B`; ④는 일반적으로 거짓 |
| 15 | 하 | EXEMPT — 전체집합이 무리수임을 명시한 진리 판정 | EXISTING_SVG — `x²=x`의 해 0·1은 유리수뿐이어서 무리수 x의 존재명제 ④가 거짓 |
| 16 | 하 | EXEMPT — ㄱ/ㄴ/ㄷ의 조건을 텍스트로 판별 | EXISTING_SVG — ㄷ은 `x<y<z⇒\|x-y\|<\|x-z\|`, 역의 반례 `(0,2,-3)`; 필요·비충분은 ㄷ만 (③); 내장 raster 내용 NOT_RUN |
| 17 | 하 | EXEMPT — 진리집합 P,Q,R의 두 명제 조건이 명시 | EXISTING_SVG — `P⊂Q^c`, `Q^c⊂R`이므로 `P⊂R`; 해당 선택지 ① 확인 |
| 18 | 하 | EXEMPT — 6명의 순서 조건 (1)~(4)가 텍스트로 충분 | EXISTING_SVG — 영철 2, 미용 5, 현명 6, 승미·현수 1·3, 남은 금석 4 (③); 기존 대응 그림 유지 |
| 19 | 상 | EXEMPT — 점 A와 동점 P의 직선이 명시 | EXISTING_SVG — `M=(x,y)`이면 `P=(2x−1,2y+1)`, 원 직선 대입하여 `6x+4y+1=0` |
| 20 | 상 | EXISTING_PNG q20.png — 원 위 A,B,P의 상대 위치가 발문에 사용 | EXISTING_SVG — `AB=√34`, 중심-현 거리 `17/√34`, 최대 높이 `√17+17/√34`, 최대 넓이 `17(1+√2)/2` |
| 21 | 하 | EXEMPT — 전체집합 및 A·B의 원소가 수식으로 명확 | EXISTING_SVG — 필수 `{1,9}`, 선택 `{2,3,5,7}`, 제외 `{4,6,8,10}`, 자유 4원소로 `2⁴=16` |

## 신규 q10-S 공식 capability 및 정적 보전

- `number-line-figure-v1` 계약에 의하면 최상위 `sourceQuote`를 허용하지 않는다. 따라서 q10-S plan에는 `sourceConditions`의 정확한 풀이식과 실제 `mappedTo`, `newVisualInformation`의 k=5 OPEN·좌측 무한 범위를 기록하며 **금지 필드 `sourceQuote`는 의도적으로 미기재**한다.
- q10-S의 기존 SVG는 `중심과 반지름으로 원을 나타낸 예`라는 하나의 예시이므로, 반지름 제곱 0에서 원이 퇴화하는 **실수 k의 전체 허용 범위**를 수직선 plan으로 보강한다. 기존 S SVG/XML/메타는 변경하지 않는다. q13·q20의 원본 P PNG도 그대로 둔다.
- 기존 S 연결 21개는 루트 접근성/구문 구조의 정적 검사만 확인했다. 내장 raster 3개의 실제 도형 내용·수치, 기존 SVG의 보조선·라벨·픽셀 및 새 SVG의 `DRAWN_FEATURE_PARITY`는 **NOT_RUN**. 렌더·복구·이미지 생성/교체·JS 연결·학생 PC/모바일/390px/A4/인쇄/배포 역시 **NOT_RUN**이다.

## 잔여 OPEN

- q10-S 공식 plan은 미렌더·미연결이며 출력 실물 검증 OPEN. q14·q16의 내장 raster 3개에 대한 픽셀 패리티 NOT_RUN. 원본 PDF/스캔 직접 대조 EVIDENCE_DEBT.
- 타 시험지의 #956 경로 조회 EVIDENCE_DEBT, 복성고 q16-S `STATIC_PARITY_OPEN` 및 3열 논리 표 엔진 미지원, 누적 OPEN·Draft는 본 시험지 신규 감사와 독립적으로 보존한다.
