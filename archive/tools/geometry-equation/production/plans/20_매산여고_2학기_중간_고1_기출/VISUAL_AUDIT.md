# 2020 매산여고 고1 2학기 중간 기출 — P/S 독립 감사 (PLAN_ONLY, 2026-12-01)

- **정확한 현행 소스:** `archive/exams/original/high/h1/2mid/20_매산여고_2학기_중간_고1_기출.js`, 22문항(id 1~22), **44축**. `standardCourse`를 문항별로 유지한다(수학(상) 8, 수학(하) 14). 원본 스캔·PDF의 직접 대조는 EVIDENCE_DEBT.
- P 연결 PNG q03·q04·q13 **3/3** 파일/PNG 시그니처/IHDR 확인. S 연결 SVG q01·q02·q03·q04·q05·q07·q13·q19·q20·q22 **10/10** 파일/XML/role/title/desc 확인. q01·q13-S의 내장 raster `<image>` 4개는 XML 존재만 확인했으며 내용·픽셀 패리티 NOT_RUN.
- **P:** EXISTING_PNG 3, EXEMPT 19. **S:** EXISTING_SVG 10, BENEFICIAL_NEW 4(q12·q14·q16·q18), EXEMPT 8. 현재 없는 SVG를 존재한다고 적지 않으며, 신규 plan 4개는 미렌더·미연결 OPEN이다.

| qid | 교과 | 문제축 P 판정 및 개별 이유 | 해설축 S 판정 및 독립 수학 검산 |
|---|---|---|---|
| 01 | 상 | EXEMPT — 직선 식과 이동 방향·지나는 점이 텍스트로 완결 | EXISTING_SVG — 이동 후 `y=2x-2a`, `(5,-4)` 대입으로 `a=7` (④); 기존 예시 직선 그림 유지 |
| 02 | 상 | EXEMPT — 원·직선 방정식과 거리 조건이 완결 | EXISTING_SVG — 중심 `(k-1,-1)`, 거리 `\|4k+1\|/5<3`, `-4<k<7/2`, 최대 정수 3 (①) |
| 03 | 상 | EXISTING_PNG q3.png — 원래 직사각형의 위치가 정답 선택에 필수 | EXISTING_SVG — `u=y+1,v=x+3` 역치환으로 `-2≤x≤0`, `0≤y≤1` (③); 기존 그림을 보존 |
| 04 | 상 | EXISTING_PNG q4.png — 강가·점의 상대 배치가 길이 최소화에 필요 | EXISTING_SVG — `A'(4,-1)` 반사, 직선 `A'B:y=3-x`의 x절편 `P=(3,0)` (②) |
| 05 | 상 | EXEMPT — 원·외부점·접선의 수직조건이 텍스트로 명확 | EXISTING_SVG — 수직인 두 접선이면 `CP²=2r²=20`, `(a-3)²=16`, 두 값 `7,-1`의 합 6 (②) |
| 06 | 하 | EXEMPT — 다섯 집합 명제의 참거짓 비교, 주어진 도형 없음 | EXEMPT — `A={1}`, `B={2,3}`이 `n(A)<n(B)⇒A⊂B` 반례 (②); 예시 그림 중복 |
| 07 | 상 | EXEMPT — 접선은 기울기 식으로 유일하게 판정 가능 | EXISTING_SVG — 원 `(x-3)²+(y-4)²=1`, 접선 기울기 `3m²-8m+3=0`, 곱 1 (①) |
| 08 | 하 | EXEMPT — 공집합·원소·부분집합 기호 구별 | EXEMPT — `1∉S`, `2∈S`이므로 `{1,2}⊄S` (③); 원소 관계를 이미 본문으로 검증 |
| 09 | 하 | EXEMPT — 배수집합의 포함관계는 수식으로 충분 | EXEMPT — `A3∩A6=A6`, 그러나 `3∈A3`이고 `3∉A6` (④) |
| 10 | 하 | EXEMPT — 포함/미포함 선택의 개수 계산 | EXEMPT — `2^(n-2)=64⇒n=8`, 진부분집합은 `2^8−1=255` (③) |
| 11 | 하 | EXEMPT — 대우증명의 빈칸과 나머지의 대수 계산 | EXEMPT — 3의 비배수 제곱은 나머지 1; `a²+b²≡2`, `c²≡1 (mod 3)` (④) |
| 12 | 하 | EXEMPT — p·q·r의 조건은 텍스트로 모두 주어짐 | **BENEFICIAL_NEW q12-solution.plan.json** — `r`의 해 1·2에서 `a≥1/2` CLOSED, `q`의 해 5에서 `a<2` OPEN, 따라서 `[1/2,2)` (①) |
| 13 | 하 | EXISTING_PNG q13.png — 세 집합의 음영영역 자체가 발문 | EXISTING_SVG — `A∩(B∪C)=(A∩B)∪(A∩C)` (④); 기존 해설 SVG의 내장 그림 2개 정적 존재 |
| 14 | 하 | EXEMPT — 두 절댓값 부등식 정의가 완결 | **BENEFICIAL_NEW q14-solution.plan.json** — `q=[2,8]⊂p=[-k,k]`이면 `k≥8`; `k=8`일 때 두 오른쪽 CLOSED 경계의 일치를 보여 줌 (⑤) |
| 15 | 하 | EXEMPT — 조건 ①~⑤를 명제 방향으로 판정 | EXEMPT — ⑤에서 정수 x,y이면 합 정수, 역은 `x=y=1/2` 반례 (⑤); 공간 구조와 무관 |
| 16 | 하 | EXEMPT — 명제와 보기 집합 연산을 텍스트로 해석 가능 | **BENEFICIAL_NEW q16-solution.plan.json** — `P∩Q=∅⇒Q⊂P^c⇒P^c∩Q=Q` (③); 서로소 원과 Q 영역에 결정적 시각정보 |
| 17 | 하 | EXEMPT — 두 양수의 곱 극값 계산 | EXEMPT — `x+y=4,xy>0⇒xy≤4`, `4/(xy)≥1`, `x=y=2`에서 등호 (①) |
| 18 | 하 | EXEMPT — 두 집합의 원소가 모두 식으로 주어짐 | **BENEFICIAL_NEW q18-solution.plan.json** — `a=3`은 교집합 `{2,5}`로 제외, `a=-2`이면 교집합 `{5}`, 대칭차 `{2,-3,10}` 합 9; VENN에 실제 소속 배치 |
| 19 | 상 | EXEMPT — 원·직선 식과 넓이 8이 완결 | EXISTING_SVG — 중심 `(3,1)`에서 직선 거리 `2√2`, 반현 `√(2-k)`, 넓이 8에서 `k=-6` |
| 20 | 하 | EXEMPT — 전체·여집합·차집합의 원소 수가 수식으로 주어짐 | EXISTING_SVG — `n(A)=33`, `n(A∩B)=10`, `n(B-A)=t∈[0,17]`, `m=10,M=27`, 합 37 |
| 21 | 하 | EXEMPT — 자연수의 귀류법을 요구하는 서술형 | EXEMPT — `n≢0 (mod3)`의 두 경우 모두 `n²≡1`, 가정 `n²≡0`과 모순; 절차 그림 중복 |
| 22 | 상 | EXEMPT — 계수 일치 조건의 두 원 식만으로 해석 가능 | EXISTING_SVG — `-k(2k-3)=1`의 두 근 `1/2,1`, 중심 `(1,2)`·`(2,4)` 간 거리 `√5` |

## 제작용 plan의 필드·정보·금지 범위

- 새 JSON 네 개의 capability는 `number-line-figure-v1`(q12·q14), `set-diagram-figure-v1`(q16·q18). 실제 `AUTHOR_GUIDE.md`의 해당 최상위 계약에서는 `sourceQuote`가 **허용되지 않으므로 의도적으로 미기재**한다. 대신 현행 JS의 위 원문 조건과 해설을 식별 가능한 `sourceConditions`·실제 필드 `mappedTo`로 연결한다.
- `newVisualInformation`은 `caption`의 단순 재진술이 아니라 그려지는 CLOSED/OPEN·두 줄의 비교·서로소 배치·원소 소속/음영을 지목한다. 네 plan 모두 **해설축 전용**이므로 문제 그림에서 풀이 결과를 미리 노출하지 않는다. 불필요한 면 채움은 하지 않고, q16의 Q와 q18의 대칭차만 수학적 의미에 따라 색칠한다.
- **STATIC_XML_PASS ≠ DRAWN_FEATURE_PARITY_PASS.** 기존 SVG의 실제 점·선·라벨·내장 raster가 보여 주는 내용, 새 SVG의 출력 위치·정답 노출·휴대폰 가독성은 전부 NOT_RUN. 렌더·PNG/SVG 생성·JS/메타 연결·학생 화면·모바일/390px·A4·인쇄·배포는 이번 PLAN_ONLY에서 금지된다.

## 잔여 OPEN

- q12·q14·q16·q18-S: 새 공식 plan의 후속 렌더·실물 비교·JS 연결 모두 OPEN. 기존 q01·q13-S의 내장 raster 4개는 픽셀 내용 대조 NOT_RUN. 원본 PDF/스캔 직접 대조 EVIDENCE_DEBT.
- 타 시험지의 #956 조회 예외, 2019 복성고 q16-S STATIC_PARITY_OPEN/논리 3열 표 ENGINE_CAPABILITY_PENDING, 기존 누적 OPEN·Draft 및 본 작업 밖의 에셋·메타는 그대로 유지한다.
