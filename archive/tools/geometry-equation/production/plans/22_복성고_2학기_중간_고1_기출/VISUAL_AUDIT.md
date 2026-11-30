# 2022 복성고 고1 2학기 중간 원본 — 문제/해설 독립 시각 감사 (PLAN_ONLY)

- 기준: `archive/exams/original/high/h1/2mid/22_복성고_2학기_중간_고1_기출.js`의 현행 22문항(q01–q22), `standardCourse` 전부 `수학(하)`. 문제 22축과 해설 22축을 별도로 판정한다.
- `KEEP`은 현재 JS에 연결된 기존 자산 보존(실물 렌더·픽셀 검증을 뜻하지 않음), `EXEMPT`는 그 축의 추가 그림이 수학 설명을 중복함, `PLAN`은 이번에 작성하는 공식 제작 계획이다.
- 문제 연결 PNG 5개(q04·q09·q12·q19·q22), 해설 연결 SVG 13개(q06·q07·q09·q11·q12·q13·q14·q15·q17·q18·q19·q21·q22). 링크 실재 확인; 기존 SVG XML/`title`/`desc`/`role="img"` 구조 정적 검사 대상. 원본 그림의 렌더 화면 합격으로 확대하지 않는다.

| qid | 문제 P 독립 판정·이유 | 해설 S 독립 판정·이유 | 현행 발문·정답·풀이의 독립 수학 확인 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 세 모임이 글로 구분됨 | EXEMPT — 객관적 기준 유무는 문자만으로 판별 | ㄱ·ㄷ은 집합, ㄴ은 기준 미정 → ⑤ |
| 02 | EXEMPT — 문장/조건 분류 | EXEMPT — 변수 대입만으로 결정 | `x-3=5`만 조건 → ① |
| 03 | EXEMPT — 일차 역함수 평가 | EXEMPT — `2x-3=7` 한 단계 계산 | `x=5` → ⑤ |
| 04 | KEEP `q04.png` — 5개 보기의 실제 그래프 필요 | **PLAN `q04-solution.plan.json`** — 기존 그림에서 판정선이 없으므로 `x=2`가 `(2,2)`, `(2,4)`를 둘 다 지남을 추가 | 같은 입력 2에 출력 두 값 → ①; 나머지 V/구간별/상반원/포물선은 수직선 판정 통과 |
| 05 | EXEMPT — 원소 4개가 문자로 주어짐 | EXEMPT — 조합 수 계산을 중복 | `2^4-1=15` → ④ |
| 06 | EXEMPT — 식 네 개를 문자로 비교 | KEEP `q6-solution.svg` — 분모에 변수가 남는 경우의 구분 | ㄴ·ㄹ만 비다항 유리함수 → ② |
| 07 | EXEMPT — 식으로 점근선·부호 판별 가능 | KEEP `q7-solution.svg` — 음의 반비례 그래프 | `x≠0`, II·IV사분면, `(1/4,-1)` → 정의역 설명 ③이 거짓 |
| 08 | EXEMPT — 중첩 집합의 원소 표기 | EXEMPT — `∈`과 `⊂` 비교는 글·수식으로 충분 | ㄱ·ㄷ 참, ㄴ·ㄹ 거짓 → 참 2개 ③ |
| 09 | KEEP `q09.png` — 세 집합의 색칠 영역이 발문 조건 | KEEP `q9-solution-v2.svg` — 차집합/교집합 영역 대응 | `C-(B-A)^c=B∩C∩A^c` → ① |
| 10 | EXEMPT — 합성함수 식만 제공 | EXEMPT — 순서 정리 뒤 대입 | `(h∘g)(f(3))=6/2-1=2` → ② |
| 11 | EXEMPT — 네 명제의 진위가 발문의 핵심 | KEEP `q11-solution-v2.svg` — 수직선 반례 및 교점 대칭 | ㄱ·ㄴ·ㄷ 거짓; ㄹ은 실교점 2개가 있을 때 `k>0`, 두 점 원점대칭 → `a-b=-2` ② |
| 12 | KEEP `q12.png` — 두 곡선과 점선의 대응이 조건 | KEEP `q12-solution.svg` — 합성/역함수 이동의 그래프 읽기 | `g∘(f∘g)^{-1}∘g=f^{-1}∘g`; `g(c)=d=f(e)` → `e` ⑤ |
| 13 | EXEMPT — 함수와 정의역은 식으로 고정 | KEEP `q13-solution.svg` — `y=x`와 두 교점 위치 | 교점 `(-1,-1)`, `(-2/3,-2/3)` 사이 길이 `√2/3` → ③ |
| 14 | EXEMPT — 약수 집합의 문자 연산 | KEEP `q14-solution.svg` — 합집합과 교집합의 도식 | `(A6∪A9)∩A4={1,2}=A2` → ① |
| 15 | EXEMPT — 대칭차 조건이 식으로 주어짐 | KEEP `q15-solution-v2.svg` — 세 후보의 대칭차 비교 | `a=3`만 적합; `B={0,2,3}`, `b=5`, `a+b=8` → ② |
| 16 | EXEMPT — 함수 변환 규칙만 제시 | EXEMPT — 역함수 식 대수 유도 | `y=f(3x-1)` 역함수는 `(g(x)+1)/3` → ④ |
| 17 | EXEMPT — 구간과 조건 두 개가 글로 충분 | KEEP `q17-solution-v2.svg` — 구간 보완·포함관계 | `A=[-3,5]`, `A-B=[-3,2]`, `A∪B=U` → `a=-3,b=2`, 차 5 → ⑤ |
| 18 | EXEMPT — 두 부등식 조건이 문자로 주어짐 | KEEP `q18-solution-v2.svg` — 닫힌 구간의 열린 구간 포함 | `P=[a+1,a+2]⊂(0,4)` → `-1<a<2` → ① |
| 19 | KEEP `q19.png` — 조각 선그래프의 실제 대응 필요 | KEEP `q19-solution.svg` — 반복함수의 순환 관계 | 기존 PNG에서 `1→4→3→1`; `50 mod 3=2`, `100 mod 3=1` → `3+4=7` ② |
| 20 | EXEMPT — 두 다항식의 등식 조건 | EXEMPT — 근의 집합과 비공집합 부분집합 개수 | `x³+3x²-4=(x-1)(x+2)²`, 서로 다른 근 2개 → 3 |
| 21 | EXEMPT — 약수·원소수 조건은 글로 고정 | KEEP `q21-solution-v2.svg` — 후보별 차집합 합 비교표 | 후보 `6,10,12,18,20`; 홀수 합은 `10,18,20`, 그 k의 합 48 |
| 22 | KEEP `q22.png` — 쌍곡선·직선·삼각형 배치 필요 | KEEP `q22-solution.svg` — 두 교점과 넓이 관계 | `r+s=8`, `4|r-s|=26`, `rs=87/16` → `k=87/16` |

## 신규 q04-S plan의 정적 정보 대응

- 기존 P PNG에 나온 점 5개와 JS 보기 ①의 다섯 좌표를 개별 일치시켰다. 문제용 plan은 새로 만들지 않으며, 답을 미리 공개하는 문제 그림 변경도 하지 않는다.
- 해설용 `construction-spike-v1`/`SOURCE_COORDINATE_AXES_v1`: 주어진 5점을 `SOURCE_POINT` 5개로 그린다. 원본에 없는 점 이름은 `hiddenPointNames`로 숨기고, `SOURCE_LINE` `(a,b,c)=(1,0,-2)`를 `displayLines`에 연결해 `x=2`를 실제로 그린다. 필드에 없는 구분선을 캡션만으로 있다고 주장하지 않는다.
- `sourceQuote`는 현행 q04 풀이에서 글자 그대로 인용한 33자, `sourceConditions` 2개에 `mappedTo` 13개 경로, `newVisualInformation` 2개다. 실제 필드 경로·그릴 점과 선은 별도 정적 검사를 거친다.
- 기존 자산의 XML/메타 및 P PNG 원본 내용 정적 검사는 실제 렌더·화면의 `DRAWN_FEATURE_PARITY`가 아니다. 신규 plan의 `DRAWN_FEATURE_PARITY_STATIC`도 렌더 결과 점·선·문구 관측을 대신하지 않는다.

## 범위와 부채

- P 22축: KEEP 5, EXEMPT 17. S 22축: KEEP 13, PLAN 1, EXEMPT 8. 합계 **44축 = KEEP 18 / PLAN 1 / EXEMPT 25**.
- 기존 PNG·SVG, JS/정답/보기/4-slot/메타/레거시 `_plans`/엔진 파일은 변경하지 않는다. Chromium 의존 검사, SVG/PNG 렌더·복구·생성, JS 연결, 모바일/A4/인쇄·출고·배포·학생 화면 및 실제 픽셀 패리티는 모두 **NOT_RUN**이다.
- #956 `EVIDENCE_DEBT`, 이전 복성고 q16-S와 효천고 q13-S `STATIC_PARTIAL` 및 다른 OPEN·Draft는 이 시험지 감사로 닫지 않는다.
