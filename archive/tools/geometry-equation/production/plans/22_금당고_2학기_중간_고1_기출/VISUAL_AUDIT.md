# 2022 금당고 고1 2학기 중간 원본 — SVG production PLAN_ONLY 전 문항 감사

- 정확한 원본: `archive/exams/original/high/h1/2mid/22_금당고_2학기_중간_고1_기출.js` (`main` 원본 blob `7bf45e7fc1ffbc245f08bc42e6c693fa18eacb6a`). **21문항 / P·S 42축**. P PNG 2, 기존 연결 S SVG 11.
- 기준 원격 `main` `bf0329edec751406a564e8f7549474f8f9fc7c86`. 정확한 `production/plans/<stem>/`의 기존 plan/감사서 0. 최신 재조회 열린 PR **196개 중 실제 변경 파일명 조회 성공 195개·4,067경로**에 정확한 stem 중복 0. #956 한 건만 GitHub 422 `EVIDENCE_DEBT/OPEN`.
- 판정: 기존 **KEEP 13축**(P PNG 2, S SVG 11), **EXEMPT 28축**, 신규 공식 **PLAN 1축**(`q07-S`) = 42축. 원본 JS·기존 이미지·메타·4-slot·엔진은 변경하지 않는다.

## 전 문항 독립 P/S 검토 및 수학 재계산

| qid | 문제 P 필요성·실제 자산 판정 | 해설 S 독립 판정·결정적 시각 관계 | 직접 검산·경계 |
| --- | --- | --- | --- |
| 01 | KEEP `q01.png`: 서로 다른 5개의 대응도는 발문의 핵심 조건 | KEEP `q1-solution-v2.svg`: 다섯 원소 대응도의 누락·중복 화살표 비교 | ① 입력2 두 화살표, ② 입력5 미대응, ④ 입력1 중복, ⑤ 입력2·4 미대응. ③만 함수 |
| 02 | EXEMPT: 유한집합 원소가 정확히 기재됨 | EXEMPT: 집합 같음은 식대입으로 명료 | A=B ⇒ a=2, b=-1, a+b=1 (①) |
| 03 | EXEMPT: 부분집합의 수를 묻는 순수 계산 | EXEMPT: 각 원소의 포함/제외 2지 선택 | 네 원소 ⇒ `2⁴=16` (⑤), 공집합 포함 |
| 04 | EXEMPT: 명제와 다섯 선택지 | EXEMPT: 대우의 기호 변환 설명 | p→¬q의 대우 q→¬p (⑤) |
| 05 | EXEMPT: x=2라는 원문 조건 | EXEMPT: 대입 | k=2⁵=32 (④) |
| 06 | EXEMPT: 일차함수·역함숫값 | EXEMPT: 역대응 대입 | f(1)=0 ⇒ a=-2 (①) |
| 07 | EXEMPT: 집합 원소 수 합의 등식이 충분 | **PLAN `q07-solution.plan.json`**: A∩B=∅이지만 `A∪B=B`는 필수가 아닌 **서로소 반례**를 시각화 | `n(A∪B)=n(A)+n(B)` ⇔ `A∩B=∅`(유한집합). A={1},B={2}라면 A∪B≠B; ③은 항상 참 아님 |
| 08 | EXEMPT: 다섯 절대부등식 모두 문자·수식 | EXEMPT: 반례와 제곱 차이 전개 | ① x=0, ② x=y, ③ y=0 반례; ④ xy<0 정의 안 됨; ⑤ `2(x²+y²)-(x+y)²=(x-y)²≥0` |
| 09 | EXEMPT: 합성 일차식 | EXEMPT: 연립 일차식 | f(g(a))=2a+6=-4 ⇒ a=-5 (⑤) |
| 10 | EXEMPT: 모든 x에 대한 이차부등식 | KEEP `q10-solution.svg`: k 범위의 이차 그래프 및 구간 | `min_x=x²+6kx+8k²=-k²`, `(k+3)(k-2)≤0` ⇒ k∈[-3,2], 차 5 (②) |
| 11 | EXEMPT: f,g와 합성방정식이 완결 | KEEP `q11-solution-v2.svg`: 절댓값 치환의 세 실근 | t=|x−3|≥0, t(t−7)=0 ⇒ x=3,10,-4, 합 9 (②) |
| 12 | EXEMPT: 소수 조건과 곱셈 가법성 | EXEMPT: 소인수분해만 필요 | 432=2⁴·3³, f(432)=4·6+3·9=51 (③) |
| 13 | EXEMPT: U,A,B의 집합 연산 결과가 숫자로 제공 | KEEP `q13-solution-v2.svg`: 대칭차의 두 비겹침 영역 | A\B={3,4,6}, B\A={1,5,8}, 합 27 (②) |
| 14 | EXEMPT: 귀류법의 (가)(나)(다) 논증 글로 제공 | KEEP `q14-solution.svg`: 결론 부정→①→모순 구조 | p=x+y+z+6=8, q=4, r=2·2+12=16 ⇒ 합 28 (④) |
| 15 | EXEMPT: 양수와 제약식을 텍스트로 명시 | EXEMPT: AM–GM, 등호 사례 계산 | `3a+b≥2√(3ab)`, t=√(3ab)≤3 ⇒ ab≤3, (a,b)=(1,3) 실현 (①) |
| 16 | EXEMPT: 전체집합 및 네 조건의 수식 충분 | KEEP `q16-solution-v2.svg`: 여집합과 64의 선택을 경우별 설명 | U={2,4,8,16,32,64,3}, 합129, Y=Xᶜ; 64 포함+짝수 개의 다른 원소 선택 32중 공집합 제외 31 (②) |
| 17 | EXEMPT: 구간별 함숫값 조건의 식으로 완결 | KEEP `q17-solution.svg`: 이차곡선 양측의 서로 다른 치역 | 아래로 열린 꼭짓점 x=1, f(1)=3, f(0)=f(2)=1 ⇒ g(1)+g(2)=3+5=8 (②) |
| 18 | EXEMPT: 약수의 집합과 필요·충분 문장 완결 | KEEP `q18-solution.svg`: 포함관계 진부분집합 시각화 | A_m⊊A₄₈ ⇒ m 최대24; A₄₈⊊A_n ⇒ n 최소96, 합 120 |
| 19 | KEEP `q19.png`: 큰 정삼각형 내 두 정삼각형 T₁,T₂와 음영이 필수 | KEEP `q19-solution.svg`: 빗금 넓이와 x+y 밑변 대응 | S=(√3/2)xy≤(√3/8)(x+y)²=√3 ⇒ BC=2√2, 둘레6√2 |
| 20 | EXEMPT: 함수·역함수·직선 식이 명시됨 | KEEP `q20-solution.svg`: y=x 대칭과 교점 A,B의 거리 | f(t)-t=(t−1/2)²+3/2 최소 t=1/2, A=(1/2,2),B=(2,1/2), 넓이 15/8 |
| 21 | EXEMPT: 세 방정식의 교점을 묻는 완전한 식 | KEEP `q21-solution.svg`: 직선과 포물선·원의 두 교점 및 절댓값 그래프 | x좌표 A={-1,3}, B={a,2a}, C={3,3(b−1)/(b+1)}(b>1). 합집합 3점 ⇒ a=3/2,b=3, 합 9/2 |

## 신규 공식 q07-S plan 계약 및 정적 검증

- 파일: `q07-solution.plan.json`, capability **`set-diagram-figure-v1`**, `diagram.kind=VENN`, 두 집합 A/B를 `disjoint:[["A","B"]]`로 배치. 실제 원본에 없는 원소나 인원은 JSON에 꾸며 넣지 않는다. 그림은 A와 B가 **비어 있지 않은 예시**인 경우를 보여 주며, 집합들이 언제나 비어 있지 않다는 주장으로 읽지 않도록 caption·접근성 문구에 반례 예시임을 적는다.
- 원본 정확 인용(감사용, `content`의 연속 부분문자열): **`다음 중 항상 성립한다고 할 수 없는 것은?`**. 엔진 `set-diagram-v1.mjs`의 `PLAIN_KEYS`가 `sourceQuote`를 **허용하지 않아** plan 최상위 인용은 `CAPABILITY_SOURCEQUOTE_EXEMPT`로 처리한다. 넣으면 `SET_DIAGRAM_PLAN_INVALID`이며 계약을 무시하지 않는다.
- `sourceConditions` 2개, `mappedTo=diagram.disjoint`·`diagram.sets` **2/2 실존 필드**, `newVisualInformation` 2개는 각각 서로소·반례의 교육적 관계. 정적 **DRAWN_FEATURE_PARITY_STATIC PASS 1/1**: 겹치지 않는 두 원은 A∩B=∅이고 원 A가 있으므로 A∪B가 반드시 B인 것은 아니다. 수치·원소 강제 없음, 문제 P에 해설/정답 유출 없음.
- 공식 lint는 `plan-lint.cjs --shallow`와 full 각각 PASS(실행 엔진은 최신 main과 동일 blob의 공식 생산 엔진). 단 `RENDERED_DRAWN_FEATURE_PARITY`, 실제 픽셀·관측기·학생 화면은 `NOT_RUN`으로, **정적 PASS가 렌더 PASS를 뜻하지 않는다**.

## 참조 자산·검증 범위·보존

- P PNG `q01.png`(5개 대응도), `q19.png`(T₁·T₂와 색칠) **2/2 실물 대조**; 연결 해설 S SVG **11/11** 존재, XML 파싱과 루트 `role="img"` 및 `<title>`·`<desc>` 정적 구조 PASS. 기존 SVG의 실제 도형 패리티·픽셀 정합은 `NOT_RUN`이며 임의 삭제·대체하지 않는다.
- 추가 수학 독립 전수열거: q16에서 7원소 U의 `2⁷=128`개 X 부분집합을 검사해 조건 충족 31개, q17 꼭짓점·두 치역과 q21 a,b의 교점 중복을 정확 분수로 확인. 단, 인쇄/화면 검증을 대신하지 않는다.
- Chromium 의존 테스트, 렌더·복구, SVG/PNG 생성, 원본 JS 이미지 참조 연결, 학생 화면·모바일·A4·인쇄·출고·배포, 엔진 개발·수정은 사용자 지시에 따라 모두 **NOT_RUN**. 후속 라인이 이 plan을 공식 엔진으로 렌더·실물 관측·등록하도록 명확히 남긴다.
