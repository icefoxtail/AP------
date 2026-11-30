# 2021 강남여고 고1 2학기 중간 원본 — P/S 독립 SVG production PLAN_ONLY 감사

- 원본 exact stem: `archive/exams/original/high/h1/2mid/21_강남여고_2학기_중간_고1_기출.js`; 현행 26문항, P/S 52축, `standardCourse` 전 문항 `수학(하)`.
- `P`는 문제축, `S`는 해설축이다. `EXEMPT`는 **새 production SVG plan 불필요**를 뜻하며 기존 PNG/SVG가 있는 경우 그 자산의 유지와 구분한다. `BENEFICIAL`은 실제 해설 보조 plan을 작성한 축이다. `REQUIRED` 0, `BLOCKED` 0.
- 신규 plan은 공식 `production/plans/21_강남여고_2학기_중간_고1_기출/` 안의 `q03-solution.plan.json`, `q25-solution.plan.json` 둘뿐이다. 기출 JS·기존 이미지·레거시 `_plans`·4-slot/메타·엔진은 변경하지 않는다.

| qid | P 판정·독립 사유 | S 판정·독립 사유 | 수학 검산 핵심 |
|---|---|---|---|
| 01 | EXEMPT — 각 모임의 객관성은 보기 문장으로 확인 | EXEMPT — 집합 판정 기존 SVG 유지 | ‘좋아하는’ 등 주관적 기준 배제, ⑤ |
| 02 | EXEMPT — A·B 원소가 명시됨 | EXEMPT — 차집합·포함관계 기존 SVG 유지 | B⊂A, A−B={2,4,6}, ③ |
| 03 | EXEMPT — 정의역·공역·함수식 5개를 글로 제시 | BENEFICIAL — 서로 다른 입력이 같은 출력으로 향하는 대응도를 신규 plan에 표현 | ② x²만 f(X)⊆Y, (-1,0,1)→(1,0,1) |
| 04 | EXEMPT — 일차 역함수 산술 | EXEMPT — 2x+3=15 한 단계 계산, 도판 중복 | g(15)=6, ⑤ |
| 05 | EXEMPT — 원소 기호 선택은 수 표기만으로 완결 | EXEMPT — 원소 판별 기존 SVG 유지 | A={3,6,9}, 7∉A, ③ |
| 06 | EXEMPT — 문장 명제·반례 문제 | EXEMPT — 제곱 홀짝 증명은 대수식으로 충분 | 홀수 제곱 홀수, 나머지 반례, ① |
| 07 | EXEMPT — 식의 빈칸·등호조건 | EXEMPT — 증명 보조 기존 SVG 유지 | 제곱 차 4ab≥0, 등호 ab=0, ④ |
| 08 | EXEMPT — 함수식과 부등식이 텍스트로 완결 | EXEMPT — x(x−1)≤0의 구간 결정은 짧은 산술, 별도 도판 중복 | f(f(x))−f(x)²=6−f(x), x∈[0,1], ② |
| 09 | EXEMPT — 집합 구간 조건을 수식으로 명시 | EXEMPT — 포함 구간 기존 SVG 유지 | B=(a−3,a+3), 정수 a=0,1,2,3, 합 6, ④ |
| 10 | EXEMPT — 집합 원소 수 조건만 사용 | EXEMPT — 대칭차 영역 기존 SVG 유지 | n(A∪B)=54, 대칭차=54−13=41, ① |
| 11 | EXEMPT — 명제의 대우 문제, 위치 도형 불필요 | EXEMPT — 대우에서 최소합 k+4≥9 | k의 최솟값 5, ⑤ |
| 12 | EXEMPT — 보기별 구간과 함수식을 읽는 문제 | EXEMPT — 이차함수 일대일 구간 기존 SVG 유지 | (x−2)²−4, x≥2의 치역 [-4,∞), ② |
| 13 | EXEMPT — 곱 닫힘 조건이 완전하게 주어짐 | EXEMPT — 2의 거듭제곱 사슬 기존 SVG 유지 | 1,2,…,512의 10개가 최소 폐집합, ① |
| 14 | EXEMPT — 네 원소의 포함상태 분류 | EXEMPT — 세 상태 분류 기존 SVG 유지 | 원소당 A/B−A/X−B 세 선택, 3⁴=81, ⑤ |
| 15 | EXEMPT — 대우의 논리 형식 변환 | EXEMPT — 식과 부정의 문장 대응으로 충분 | q의 부정(식≠0) ⇒ p의 부정(모두 같지 않음), ③ |
| 16 | EXEMPT — 반복 합성함수 수식만 주어짐 | EXEMPT — 3주기 유리식 대입은 시각도보다 수식이 명료 | f₁=(x−1)/x, f₂=x, f₄₀(9)=8/9, ① |
| 17 | EXEMPT — 유한집합과 조건을 글로 제시 | EXEMPT — 대칭차 원소 배치 기존 SVG 유지 | n(B)=4, n=1,3,4,5만 가능, 합 13, ② |
| 18 | EXEMPT — 네 홀짝 명제의 참거짓 | EXEMPT — 반례 2,1 및 3,1로 충분 | ㄱ·ㄴ 참, ㄷ·ㄹ 거짓, ③ |
| 19 | EXEMPT — f의 대응이 필수인 기존 `q19.png` 보존 | EXEMPT — 순열·합성 대응 기존 SVG 유지 | g의 남은 3개 값 순열 6개 전수, 최댓값 7, ④ |
| 20 | EXEMPT — 두 조각 함수가 정확한 식으로 주어짐 | EXEMPT — 역함수에서 입력 1과 −1만 역추적, 도판 중복 | f⁻¹(3)=1, a=f(−1)=0, ② |
| 21 | EXEMPT — 원본 교점·중점 그림 `q21.png` 보존 | EXEMPT — C·H·최소조건 기존 SVG 유지 | CH=3a+1/(2a)≥√6 (a>0), ④ |
| 22 | EXEMPT — 두 개형이 이미 `q22.png`에 있음 | EXEMPT — 합성 그래프 관계 기존 SVG 유지 | 8 단조구간 각각 한 교점, 8차식이므로 총 8, ① |
| 23 | EXEMPT — 유한집합 포함·배제 조건 | EXEMPT — 필수/자유 원소 구분 기존 SVG 유지 | A 8개, B 8개, a+b=16 |
| 24 | EXEMPT — 절댓값 진리집합 포함 문제 | EXEMPT — 두 포함구간 기존 SVG 유지 | a최소 7, b최대 2, 곱 14 |
| 25 | EXEMPT — f의 순열식과 g(1) 조건을 글로 제공 | BENEFICIAL — 교환 조건이 결정하는 g의 다섯 대응과 합의 세 항을 신규 plan으로 표현 | g=(1→4,2→5,3→1,4→2,5→3), 값 10 |
| 26 | EXEMPT — 조각함수의 두 입력을 각각 식으로 처리 | EXEMPT — f→g→f⁻¹ 숫자 계산, 그래프 중복 | h(−1)=√2, h(−4)=−1, 값 1 |

## 경계와 미실행

- 문제축 `EXEMPT` 26/26, 해설축 `EXEMPT` 24/26·`BENEFICIAL` 2/26, 총 52/52; 신규 그림의 P/S 슬롯 혼동 없음. 새 plan 2개는 해설축만 해당한다.
- 기존 문제 PNG 3개와 연결 해설 SVG 15개는 **보존**한다. 원래 그림의 기하를 새 plan과 동일하다고 주장하지 않는다. 이번 2개 새 plan에 대응하는 기존 연결 해설 SVG는 없다.
- `set-diagram-figure-v1` 계약상 최상위 `sourceQuote`는 **허용 필드가 아니므로 넣지 않는다**. 각 plan은 원문 조건과 풀이 결정 관계를 `sourceConditions`·실제 `mappedTo` 경로로 결속하고 `newVisualInformation`을 따로 기술한다.
- Chromium 렌더/복구, SVG·PNG 생성, JS 이미지 연결, 학생 화면/390px/A4/인쇄, 화소 패리티, 등록·배포: **NOT_RUN** (사용자 PLAN_ONLY 범위).
