# 중3 유사 1학기 기말 22_매산중·22_신흥중 SVG production plan 독립 감사 — 2026-11-29

## 실행 범위·판정 규칙

- 이번 한 사이클의 대상은 원본 `archive/exams/similar/middle/m3/1final/22_매산중_1학기_기말_중3_유사.js`(24문항, 48축) 및 `archive/exams/similar/middle/m3/1final/22_신흥중_1학기_기말_중3_유사.js`(23문항, 46축)뿐이다. 합계 **47문항·94개의 독립 P/S 축**.
- 시작 `origin/main`: `21ffd49acb7cfc563dafc3ee2819c2b84993067f`. 두 원본 JS와 연결 자산의 존재, 이 두 stem의 공식 plan **각각 0개**를 원격 Git tree에서 재검증했다.
- 시작 시 열린 PR **88건의 실제 changed-file 경로 3,579건 전수 수집**; 누락/조회 실패 0; 두 stem의 JS·원본 SVG/이미지·레거시 계획·production plan·감사 문서 직접 충돌 0. PR 제목 검색이나 표본 조사로 대체하지 않았다.
- 병합 직전 재조회에서 \`origin/main\`은 \`eb49d0753a4c064a1a13ffa6bd44de842040e799\`로 전진했다. 직전 base부터 바뀐 파일에는 두 stem/본 감사 경로가 없으며 원격 공식 plan 디렉터리 역시 각 0개다. 열린 PR **88건·3,579경로**를 다시 전수 가져와 오류0·직접 충돌0으로 확인했다.
- 원본은 읽기 전용으로만 조사했다. 신규 파일은 공식 실행형 plan 9개와 이 감사 문서뿐이다. 기출, 고등학교, 다른 중3 시험지, 원문 JS, SVG/이미지, 레거시 계획, Windows 큐 변경 없음.
- `REQUIRED`: 해설 내용의 수학적 표상이 꼭 필요함. `BENEFICIAL`: 해석에 실질적으로 도움이 되는 도식. `EXEMPT`: 수식·문장으로 충분하고 그림이 문제 정보/정답을 보태지 않음. `BLOCKED`: 원문 오류·모호한 평가 조건·누락 자산/선택지가 독립 확인됨. BLOCKED 축에는 보정 plan을 만들지 않았다.
- 판정 집계: **REQUIRED 1 / BENEFICIAL 8 / EXEMPT 80 / BLOCKED 5 = 94**. 실제 공식 실행형 plan **9개**(레거시 제외).

## 47문항 × 독립 P/S 판정·EXEMPT의 문항별 사유

표의 매 P/S 판정은 서로 별개다. EXEMPT는 공통 문구가 아니라 그 문항의 식/조건 및 도형 불필요성을 명시했다. 오른쪽의 검산은 원문과 독립적으로 수학적으로 계산했다.

| 시험지·문항 | P축 판정·구체적 이유 | S축 판정·구체적 이유 | 독립 수학 검산 |
|---|---|---|---|
| 매산 01 | EXEMPT: 단항식 (5(a-b))의 분배법칙만 확인한다. | EXEMPT: 계수 5를 두 항에 곱하는 전개식으로 충분하다. | (5a-5b) |
| 매산 02 | EXEMPT: 곱셈식 (4x(x-3))을 제시해 도형에 대응할 영역이 없다. | EXEMPT: 분배하여 원 다항식을 되찾는 대수 계산이다. | (4x^2-12x) |
| 매산 03 | EXEMPT: 주어진 세 일차인수의 목록을 확인하는 선택형이다. | EXEMPT: 각 후보 인수의 포함 여부를 곱으로 판단한다. | (x(x-1)(x+3))의 인수 아닌 것 (x+1) |
| 매산 04 | EXEMPT: 두 일차식의 계수 비교만 필요하다. | EXEMPT: (4+6)이 (x)항 계수임을 쓰면 된다. | (a=10) |
| 매산 05 | EXEMPT: (x^2-9)은 차제곱식이므로 그림 없이 정의된다. | EXEMPT: 인수분해 공식 한 줄로 풀이가 끝난다. | ((x+3)(x-3)) |
| 매산 06 | EXEMPT: 선택지의 완전제곱식 여부는 계수로 판별된다. | EXEMPT: 실수 계수 일차식 제곱의 판별 조건을 제시하면 충분하다. | 불가능한 식은 원문 ⑤ |
| 매산 07 | EXEMPT: (x^2-10x+a)의 완전제곱 여부를 묻는다. | EXEMPT: 일차항 계수의 절반 제곱을 계산한다. | (a=25) |
| 매산 08 | EXEMPT: 세 학생의 이차방정식 설명을 문자로 비교한다. | EXEMPT: 항을 이항하고 최고차항을 판단하면 학생 세 명이 모두 옳다. | 세 학생 설명 모두 타당 |
| 매산 09 | EXEMPT: 최고차항 ((a-3)x^2)의 소멸 조건을 고른다. | EXEMPT: 2차식일 조건 (a\ne3)은 수직선이 없어도 명확하다. | 허용되지 않는 (a=3), 원문 ③ |
| 매산 10 | EXEMPT: 방정식 (x^2-x-12=0)의 근을 선택한다. | EXEMPT: 두 일차인수의 영점 계산으로 충분하다. | 근 (-3,4), 해당 선택지 (4) |
| 매산 11 | EXEMPT: ((x-2)(x-5)=0)이 이미 인수 형태다. | EXEMPT: 두 인수 중 남은 (x-5)를 0으로 놓는다. | 다른 근 (5) |
| 매산 12 | EXEMPT: 제곱식 ((x-4)^2=7)의 근을 묻는다. | EXEMPT: 제곱근 양·음 부호를 대수적으로 모두 표시한다. | (4\pm\sqrt7) |
| 매산 13 | EXEMPT: 두 이항식의 곱에서 상수를 빼 인수분해한다. | EXEMPT: 전개 후 합·곱 수 찾기만 필요하다. | (x^2+7x-8=(x+8)(x-1)) |
| 매산 14 | EXEMPT: \(-5<x<-2\)가 문장에 이미 주어져 눈금 그리기는 필수가 아니다. | **BENEFICIAL**: 열린 구간 수직선으로 \(x+2<0<x+5\)의 절댓값 부호를 시각화한다. | \(\lvert x+2\rvert-\lvert x+5\rvert=-(x+2)-(x+5)=-2x-7\) |
| 매산 15 | **BLOCKED**: 최댓값 36을 선택지 ⑤에 두고 정답을 ④로 지정했다. | **BLOCKED**: 해설 스스로 36을 계산하지만 등록된 `answer`가 ④다. | (a+b=-12, ab\le ((a+b)/2)^2=36), (a=b=-6)에서 등호. ④32는 틀림 |
| 매산 16 | EXEMPT: 두 방정식 공통근은 대입/인수분해로 판정된다. | EXEMPT: 각 방정식 근 집합의 교집합을 보이면 충분하다. | 공통근 (1/2) |
| 매산 17 | EXEMPT: (x^2-8x=-11)의 완전제곱 변형을 묻는다. | EXEMPT: 양변에 16을 더하는 과정을 식으로 제시한다. | (A=-4,B=5,A+B=1) |
| 매산 18 | EXEMPT: 매개변수 (m)별 근의 성질을 문자로 선택한다. | EXEMPT: (64-4m)의 판별식과 근을 제시하면 충분하다. | ㄴ·ㄷ만 참 |
| 매산 19 | EXEMPT: 직사각형 바둑돌 수를 단계별 세로 (n), 가로 (n+3)으로 이미 서술한다. | EXEMPT: (n(n+3)=378)을 풀면 배열 그림은 새로운 증거를 더하지 않는다. | (n=18, 18\times21=378) |
| 매산 20 | EXEMPT: 자연수 (a,b)에 대한 정수근 존재를 묻는 산술 문제다. | EXEMPT: 정수근과 판별식/비에타 조건으로 순서쌍을 열거한다. | 7쌍: ((1,7),(1,12),(1,15),(1,16),(2,6),(2,8),(4,4)) |
| 매산 21 | EXEMPT: 두 수준 모두 제곱의 차/곱셈공식으로 명시됐다. | EXEMPT: 각 수준의 수치 연산을 인수분해식으로 써서 해결한다. | 두 수준의 요구값 (100,60) |
| 매산 22 | **BENEFICIAL**: 기존 SVG가 수준별 2-①만 표현하므로 2-②의 잘린 정사각형과 등면적 사각형을 보강한다. | EXEMPT: 넓이 차 ((3x-1)^2-16)의 인수분해만으로 길이 산출이 결정된다. | 수준① (x+5), 수준② (3x+3) |
| 매산 23 | EXEMPT: 근의 공식 적용과 계수에 관한 두 수준별 대수 조건이다. | EXEMPT: 공식 대입/계산이 핵심이며 기하 요소가 없다. | 수준① \(\frac{-b\pm\sqrt{b^2-4ac}}{2a}\), \(x=(-5\pm\sqrt{37})/6\); 수준② \(a=2,5,7,8\) |
| 매산 24 | **BENEFICIAL**: 원본 SVG 수준4-① 외에 4-②의 위 4장·아래 2장·오른쪽 6cm 빈 부분을 새로 나타낸다. | **BENEFICIAL**: 풀이에서 카드 한 변, 판 가로/세로 및 둘레의 관계를 결속한다. | 수준① 원변 5cm; 수준② (4s=2l+6, 4s(s+l)=360), (s=6,l=9), 둘레 (78)cm |
| 신흥 01 | EXEMPT: ((3x-2y)(2x+3y))의 계수를 묻는다. | EXEMPT: 동류항 계수를 합치는 전개식만 필요하다. | (a=5,b=-6,a+b=-1) |
| 신흥 02 | EXEMPT: 여러 다항식 등식의 진위를 비교한다. | EXEMPT: 선택지별 분배·전개 여부를 계산하면 된다. | 정답 ④ |
| 신흥 03 | EXEMPT: 곱셈·뺄셈으로 이루어진 일변수 다항식이다. | EXEMPT: 동류항만 정리하면 최종식이 나온다. | (-x^2+3x+8) |
| 신흥 04 | EXEMPT: 두 무리수 역수의 차를 제곱한다. | EXEMPT: 유리화 후 ((x-y)^2) 계산으로 끝난다. | (24) |
| 신흥 05 | EXEMPT: 연속 차제곱 곱셈 공식의 지수 패턴이다. | EXEMPT: (x^{32}-1)로 접어 계수/지수를 읽는다. | (a+b+c=28) |
| 신흥 06 | **BLOCKED**: ⑤가 완전 인수분해는 아니지만 등식으로는 정확한 인수분해여서 ‘바르지 않은’ 기준이 불명확하다. | **BLOCKED**: 해설은 최대 공통인수 (4x) 사용을 요구하지만 문제 문구에는 ‘끝까지/완전히’가 없다. | (4x^2-8x+12xy=x(4x-8+12y)=4x(x-2+3y)) 항등식 성립 |
| 신흥 07 | EXEMPT: (x^2+ax-15)의 인수 (x+5)가 주어졌다. | EXEMPT: 상수항 비교와 일차항 계수 비교로 된다. | (b=-3,a=2,a+b=-1) |
| 신흥 08 | EXEMPT: 인수분해 후보 두 개를 고르는 대수식 비교다. | EXEMPT: 후보를 역전개해 참인 식만 확인한다. | ④·⑤ |
| 신흥 09 | EXEMPT: 주어진 두 근을 갖는 이차방정식 선택이다. | EXEMPT: ((x-2)(3x+1)=0)을 전개하면 충분하다. | 정답 ④ |
| 신흥 10 | EXEMPT: 이차방정식별 근의 합만 비교한다. | EXEMPT: 비에타 (-b/a=7)로 각 식을 검산한다. | ②·④ |
| 신흥 11 | EXEMPT: 두 식을 정리해 얻는 근의 차를 묻는다. | EXEMPT: 인수분해/근의 공식 후 대소를 구분한다. | (7/2) |
| 신흥 12 | EXEMPT: (k)의 중근 조건과 그 값의 이차방정식을 연결한다. | EXEMPT: 판별식 0과 계수비교 두 단계가 필요할 뿐 그래프는 무관하다. | (a-b=33) |
| 신흥 13 | EXEMPT: 완전제곱식 풀이의 공란 (A,B,C) 계산이다. | EXEMPT: (A=16,B=4,C=19)를 계산해 합한다. | (A+B+C=39) |
| 신흥 14 | EXEMPT: (3x^2-7x-1=0)의 근의 공식 적용이다. | EXEMPT: 판별식 (49+12=61) 산술이다. | ((7\pm\sqrt{61})/6) |
| 신흥 15 | EXEMPT: (a)의 유리수 후보를 판별식으로 선택한다. | EXEMPT: 각각 제곱수 판별식임을 계산하면 충분하다. | ①·⑤ |
| 신흥 16 | EXEMPT: 계수에 분수가 있는 이차방정식이다. | EXEMPT: 양변 4배 후 근의 공식으로 (a,b)를 비교한다. | (b-a=44) |
| 신흥 17 | EXEMPT: 소수계수 이차방정식의 두 근의 차이다. | EXEMPT: 정수계수로 치환하여 두 근을 산출한다. | (5/3) |
| 신흥 18 | EXEMPT: 원본 SVG가 50cm 철판과 접힘·음영 면적 조건을 이미 보여준다. | **BENEFICIAL**: 풀이의 단면 (x(50-2x)=300)과 접힘 후 둘레에 대응하는 단면 도식을 작성한다. | 원문 오류 선택지 ②·⑤; 대표 단면 (x=10), 밑변30, 면적300 |
| 신흥 19 | EXEMPT: 길이 (x)·둘레 12m가 주어진 텍스트 조건이다. | **BENEFICIAL**: 꽃밭의 다른 변 (6-x) 및 면적 (x(6-x))을 사각형에 대응한다. | (y=-x^2+6x) |
| 신흥 20 | EXEMPT: 문제의 목표가 꼭짓점 자체이므로 P에 그래프나 답좌표를 선노출하지 않는다. | **BENEFICIAL**: 풀이에서 원점을 포함한 두 절편과 대칭축을 실제 함수 곡선에 결속한다. | (y=x(x-8)=(x-4)^2-16), 꼭짓점 ((4,-16)) |
| 신흥 21 | EXEMPT: 원본 SVG가 (x^2) 1장·(x) 6장·1 8장을 이미 그림으로 준다. | **BENEFICIAL**: 15개 타일을 재배열해 ((x+2)(x+4)) 직사각형을 보여준다. | (x^2+6x+8=(x+2)(x+4)) |
| 신흥 22 | EXEMPT: 학생 풀이의 잘못된 인수 변화 여부를 글로 판단한다. | EXEMPT: 원 식을 0으로 이항해 정당하게 인수분해하면 반례와 정답이 나온다. | ((x-2)(x-6)=-3\implies(x-3)(x-5)=0\implies x=3,5) |
| 신흥 23 | **BLOCKED**: ‘[선택1]과 [선택2] 중 하나’라고 하나 [선택1] 원문/문항이 없다. | **REQUIRED**: 존재하는 [선택2]에 한해 표의 7점과 포물선, 절편/꼭짓점의 실제 풀이 그래프가 필요하다. | (y=-(x-2)^2+9): (x=-1,0,1,2,3,4,5)에서 (y=0,5,8,9,8,5,0); 축 (x=2), 영점 (-1,5), (y)절편 5 |

### BLOCKED 반례·범위

1. **매산 15 P/S (2축)**: 선택지 배열 ①11·②20·③27·④32·⑤36인데 `answer=④`; `solution` 자체는 (a=b=-6, k=36)이라고 쓴다. 완전제곱 ((a-b)^2\ge0)으로 (ab\le36)임이 증명된다. 정답 불일치가 명백하므로 정답·원문을 수정하지 않고 BLOCKED로 격리했다.
2. **신흥 06 P/S (2축)**: ⑤는 (4x^2-8x+12xy=x(4x-8+12y))로 전개하면 정확히 일치한다. 예를 들어 (x=1,y=2)일 때 양변이 20이다. (4x(x-2+3y))가 *완전* 인수분해인 것은 맞지만, 문항은 ‘완전히’라는 기준을 명시하지 않는다. ‘바르지 않은 인수분해’의 의미가 다의적이므로 BLOCKED; 관례에 따라 ⑤로 채점할 수 있다는 점도 함께 보존한다.
3. **신흥 23 P (1축)**: [선택1]은 8점 배점을 명시하나 문제·그림·표가 아예 없다. [선택2]만 존재하는 상태에서는 선택권과 총 평가를 복원할 수 없다. S축의 [선택2] 풀이 plan만 작성했으며 [선택1]을 창작하지 않았다.

## 공식 JSON 계획 9개·기하 결속

경로 공통 접두사: `archive/tools/geometry-equation/production/plans/`.

| 공식 plan 전체 상대 경로(접두사 뒤) | 축 | 엔진 실그리기 특징·독립 대조 | 실제 필드 인스턴스 |
|---|---|---|---:|
| `22_매산중_1학기_기말_중3_유사/q14-solution.plan.json` | S BENEFICIAL | `numberLine.rows[0].pieces[0]`의 ((-5,-2)) 열린 구간 | 1 |
| `22_매산중_1학기_기말_중3_유사/q22-problem.plan.json` | P BENEFICIAL | `mathPlan.nodes`, 사각형 A에서 \(4\times4\) 정사각형 제외, 사각형 B 등면적; 내부 대표 \(x=11/3\)에서 \(10^2-16=14\times6=84\); 결과 \(3x+3\)은 학생에 숨김 | 30 |
| `22_매산중_1학기_기말_중3_유사/q24-problem.plan.json` | P BENEFICIAL | 상단 4장, 하단 2장 및 너비6 빈 영역; 내부 대표 원판 (24\times15=360), 실제 P에 변 길이/둘레 정답 표시하지 않음 | 30 |
| `22_매산중_1학기_기말_중3_유사/q24-solution.plan.json` | S BENEFICIAL | (s=6,l=9)일 때 (24\times15=360), (2(24+15)=78) | 10 |
| `22_신흥중_1학기_기말_중3_유사/q18-solution.plan.json` | S BENEFICIAL | 판의 세로 (x), 밑변 (50-2x), 면적300; 대표 (10\times30=300) | 12 |
| `22_신흥중_1학기_기말_중3_유사/q19-solution.plan.json` | S BENEFICIAL | 직사각형 (x) 및 (6-x), 둘레12와 면적 (x(6-x)) | 10 |
| `22_신흥중_1학기_기말_중3_유사/q20-solution.plan.json` | S BENEFICIAL | 실제 `graphPlan.pieces` 포물선 (y=x^2-8x), 절편0·8, 꼭짓점 ((4,-16)) | 5 |
| `22_신흥중_1학기_기말_중3_유사/q21-solution.plan.json` | S BENEFICIAL | 실제 타일 1+6+8개 배치, 가로 (x+4), 세로 (x+2) | 31 |
| `22_신흥중_1학기_기말_중3_유사/q23-solution.plan.json` | S REQUIRED | 실제 `graphPlan.pieces` (y=-x^2+4x+5), 7표점·꼭짓점·절편 대응 | 9 |
| **합계** | **9개** | 설명 문구만 있는 상태 JSON·레거시 plan 제외 | **138** |

‘실제 필드 인스턴스’는 정식 루트의 `mathPlan.nodes`, `displaySegments/Lines/Circles`, `planeMarks.dimensions/regions/textLabels`, `graphPlan.pieces/requiredPoints/overlays/regions`, `numberLine.rows[].pieces` 배열 원소 수를 합산했다. `caption`, `accessibilityDescription`, `sourceConditions`, `newVisualInformation`은 **실그리기 수에 포함하지 않았다**. 따라서 138은 SVG 렌더 성공 수가 아니라 정적 소비 필드의 개수다.

- **원문 `sourceQuote`**: 8개 인용 중 8개가 대상 JS의 정확한 문항 `content` 또는 `solution`의 부분문자열로 일치; 불일치 0. 수직선 q14는 공식 `number-line-figure-v1` 허용 키 계약에 `sourceQuote`가 없어 추가하면 schema FAIL이므로 비포함(해당 원문 범위는 `sourceConditions`에만 기입).
- **`sourceConditions[].mappedTo`**: 54개 개별 참조를 파싱해 실제 JSON 필드 존재 54/54, 부재 0. 원본 숫자 조건을 대표 도형 좌표·기하식으로 독립 계산하였다. 특히 매산24의 면적360은 원판 내부 좌표 ((24,15))에, 빈틈6은 `planeMarks.dimensions[0]`에 결속한다.
- **P 정답 비노출**: 매산22 P의 도형 B 가로, 매산24 P의 (s,l)·둘레는 그림 텍스트/치수에 쓰지 않았으며 내부 계산용 `SOURCE_POINT` 식별자는 `hiddenPointNames` 처리했다. 신흥20·23의 완성 그래프는 S에서만 그린다.
- **의도적 추가 도식**: 원본에 없는 매산22 수준2-②의 잘라낸 부분·등면적 B, 매산24 수준4-②의 카드 6장·빈 영역과 보조 구획, 풀이용 매산14 수직선·매산24 치수선·신흥18 단면·신흥19 변 라벨·신흥20/23 그래프 절편/축·신흥21 타일 재배열. 추가점/선/영역/라벨 모두 각각 이 목적이며 원본 SVG의 일부인 것처럼 주장하지 않는다.

## 원본 SVG·원문 그림 대응과 역좌표 검증의 경계

원본 JS 내 실제 SVG 참조는 **정확히 4개**이며 네 원본 파일의 XML을 전부 직접 열어 title/desc, 벡터 기초 요소를 확인했다. 원본 SVG 자체를 수정하지 않았다.

| 원본 `archive/assets/images/<stem>/...` | XML 벡터 조사 | 대응 및 의도적 차이 |
|---|---|---|
| 매산 `q22-problem.svg` | path12 / line4 / rect1; 제목 ‘세로 x+2, 넓이 x²+7x+10’ | 원본은 수준2-① 직사각형. 신규 P는 **누락된 다른 수준2-②**용 추가도식으로 픽셀 일치 비교 대상이 아님 |
| 매산 `q24-problem.svg` | path6 / line9 / rect1; 제목 ‘정사각형 가로+4 세로+2’ | 원본은 수준4-①. 신규 P/S는 **다른 수준4-②** 카드 배치·풀이이므로 원본 선이 동일하다고 판정하지 않음 |
| 신흥 `q18-problem.svg` | path5 / line12 / rect1 / polygon4; 제목·설명에 철판 폭50·양쪽 x 접힘·색칠 부분 | P는 기존 원본 유지, 새 S는 접은 뒤 수학적 단면과 면적 조건을 재구성. 원본의 회색 음영/접힘선은 확인하되 선별 픽셀 정합 미검증 |
| 신흥 `q21-problem.svg` | path4 / line45 / rect1; 제목에 x² 1장·x 6장·1 8장 | P 원본은 흩어진 타일 구성; 새 S는 1+6+8개를 큰 직사각형으로 **재배치**. 원래 타일 좌표와 새 배치는 달라야 함 |

- 네 SVG의 title/desc와 원문에 주어진 숫자·식·식별자(수준 번호, 50, x, 1+6+8, x+2 등) 의미 대응 **4/4 XML 구조 조사**. **DRAWN_FEATURE_PARITY 렌더/픽셀 PASS는 0건**, 해당 4건은 원본과 다른 수준 또는 풀이 재배치를 표시하여 ‘완전 같은 그림’이라고 세지 않았다.
- 원본 네 파일에는 수치 좌표계를 정의하는 함수 그래프 SVG가 없다(새 S의 함수그래프 두 개만 있음). 도형 내부 픽셀 위치를 수학 좌표로 유일하게 역변환할 눈금·정량 축이 없어 원본 점/직선/곡선의 픽셀 1:1 역검산 **NOT_RUN/해당 없음**. XML의 경계와 라벨만 확인했고, 원본에 없던 점/호/각/영역을 parity PASS라 표기하지 않았다.
- 학생용 원본 SVG의 제목/설명/라벨에서 답을 노출하는 경우는 네 건의 정적 텍스트 검사에서 확인되지 않았다. 신규 P SVG의 실제 학생 화면 확인은 불가능했으므로 원문 SVG 안전성과 **렌더 후 정답 비노출 확인은 구분**한다.
- 독립 대수 재풀이 **47/47문항** 수행(위 47행). 원문 오답·평가 모호성·선택지 누락은 해결하지 않고 BLOCKED 5축 기록.

## 공식 lint와 렌더 직접 실행 — 성공을 확대하지 않음

공식 검사기: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`. 두 디렉터리 안의 **실제 9개 JSON 파일 경로 모두** shell 인자로 명시했다.

```bash
mapfile -t m3_files < <(rg --files archive/tools/geometry-equation/production/plans/22_매산중_1학기_기말_중3_유사 archive/tools/geometry-equation/production/plans/22_신흥중_1학기_기말_중3_유사 | rg '\.plan\.json$' | sort)
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow "${m3_files[@]}"
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs "${m3_files[@]}"
```

| 모드 | 실제 OK/PASS | 실제 FAIL | SKIP | 설명 |
|---|---:|---:|---:|---|
| shallow (재실행 완료) | 9 | 0 | 0 | 9개 모두 `OK`; 정식 schema/구조 정적 검사 |
| full (실행 시도) | 1 | 8 | 0 | 수직선 1개 OK. 나머지 8개 모두 `ENOENT .tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf`; **FULL_ENV_BLOCKED**이지 full PASS가 아님 |

공식 렌더러 `archive/tools/geometry-equation/production/render-plan.mjs`를 신흥20 S에 다음과 같이 직접 호출했다. `.tmp/render-q20-item.json`은 실 item JSON이며 `sourcePath`와 `ordinal=20`을 담고, 출력은 Git 비추적 `.tmp` 내부다.

```bash
GEOMETRY_BROWSER_EXECUTABLE=/usr/bin/chromium node archive/tools/geometry-equation/production/render-plan.mjs \
  --item .tmp/render-q20-item.json \
  --plan archive/tools/geometry-equation/production/plans/22_신흥중_1학기_기말_중3_유사/q20-solution.plan.json \
  --out .tmp/render-q20-out
```

- **실행 종료 코드 1**; 공식 stage **`measure`**, 오류 코드 **`ARCHIVE_PREFLIGHT_FAIL`**. 실행 로그에서 `/usr/bin/chromium` 래퍼는 있었으나 본체 `/usr/lib/chromium/chromium`이 없어 브라우저 프로세스 **127**로 종료했다. 초기 sparse 체크아웃의 `archive/engine.html` 누락을 자체 수정해 재실행했으며 최종 브라우저 본체 문제는 남았다.
- 진단 JSON `.tmp/render-q20-out/m3-22-shinheung-q20-solution-result.json`과 attempts 로그는 생성됨. **실제 SVG는 생성되지 않았다**. 따라서 **RENDER_NOT_RUN**; 실제 SVG 눈검사 **NOT_RUN**, 학생용 화면 **NOT_RUN**, A4 인쇄 **NOT_RUN**. full lint 8건의 글꼴 누락과 별개의 환경 제한이다.
- 정적 math/source 필드 검산과 그림의 실제 엔진 렌더 PASS는 서로 다른 게이트다. **원문 BLOCKED 5축 및 렌더·학생 화면·A4 미검증으로 두 시험지 전체 완료 선언과 큐 체크는 보류한다.**

## Git/PR 병합 증거 및 다음 사이클 인수인계

- 병합 직전 최신 main은 `eb49d0753a4c064a1a13ffa6bd44de842040e799`; 열린 PR **89건·실제 경로 3,589건** 전수 재조사, 누락0. 두 대상 stem/본 문서에 해당하는 것은 **자체 제작 PR #3541의 정확한 10개 파일뿐**, 다른 PR 충돌0.
- 제작 PR **[#3541](https://github.com/icefoxtail/AP------/pull/3541)**을 정상 squash 병합했다. 원격 병합 SHA **`8f549cd22ab5652392c7008507d1fa6c1f989c76`**, 병합 직후 `origin/main`도 동일했다. protected main 직접 커밋 없음.
- 작성 브랜치 로컬 HEAD tree SHA `b8de7f50f0b4c204913eb7c0e2d012b4a8dba3d5`는 GitHub API에 10 blob으로 구성한 PR tree SHA와 정확히 같았다. GitHub 병합 뒤 별도 `git fetch origin main`을 실행, 각 파일마다 `git rev-parse origin/main:<path>`와 `git cat-file blob origin/main:<path> | git hash-object --stdin`을 독립 수행해 본래 로컬 Git blob SHA와 대조했다.

| 고유 경로(`archive/tools/geometry-equation/production/plans/` 기준, 9건) | 원격 main Git blob SHA = 로컬 SHA |
|---|---|
| `22_매산중_1학기_기말_중3_유사/q14-solution.plan.json` | `ba867bb2d719f909941af481616f2d872106e128` |
| `22_매산중_1학기_기말_중3_유사/q22-problem.plan.json` | `90f987215dd2c2165db0c82703973e55c6034da5` |
| `22_매산중_1학기_기말_중3_유사/q24-problem.plan.json` | `678725fd501f739647d6be2f75daad9034920dcc` |
| `22_매산중_1학기_기말_중3_유사/q24-solution.plan.json` | `bee487bd722fca7bc55a428d16b95289770a75f2` |
| `22_신흥중_1학기_기말_중3_유사/q18-solution.plan.json` | `e67e66a980177448c2686537658085f25f5034ff` |
| `22_신흥중_1학기_기말_중3_유사/q19-solution.plan.json` | `1eb2a7b8a927e887077fabef549b5d5887a150ee` |
| `22_신흥중_1학기_기말_중3_유사/q20-solution.plan.json` | `b9451fa3d1cb19d426b3d89b4eb8b430f994c381` |
| `22_신흥중_1학기_기말_중3_유사/q21-solution.plan.json` | `52baefb7cc04c59f8feddcb771e214fbff14d5cf` |
| `22_신흥중_1학기_기말_중3_유사/q23-solution.plan.json` | `f0a49ce5bef13b9c958fff90804f5468a5cc5d52` |
| `docs/operations/m3-sim-1final-22-maesan-22-sinheung-visual-audit-20261129.md` (초판) | `d992674bdcc2c068c008be6b5f58e02efc2cb48f` |

- 제작 PR **고유 변경 파일 10 / 원격 경로별 readback 10 / 일치 10 / 불일치 0**. 마지막 문서 경로는 본 보완 PR로 다시 수정되는 자기 참조 파일이므로 ‘초판 SHA’를 보존한다. **최종 문서 blob의 별도 readback 및 보완 PR 병합 SHA는 보완 PR 병합 뒤 최종 보고에 기재**한다(문서 안에 자기 자신의 최종 SHA를 적어 무한 갱신하지 않는다).
- Windows 큐는 **미접근 / 상태 미확인 / 체크·변경 없음**.
- 다음 후보 재선정 시 원격 main에서 두 JS 및 공식 plan 디렉터리를 별도 직접 조회했다. 병합 후 열린 PR **89건·실제 changed paths 3,597건**을 누락0으로 전수 재조회한 결과 아래 두 stem 관련 JS·SVG·legacy·production plan·감사 문서 변경 경로 충돌은 각각 **0건**이다. 다음 두 시험지는 **선정만 하고 아무 계획도 제작하지 않았다**.

| 다음 사이클 선정(정확히 2건) | 원격 JS 문항 수 | 현 공식 plan 수 | 열린 PR 직접 충돌 |
|---|---:|---:|---:|
| `archive/exams/similar/middle/m3/1final/22_동산중_1학기_기말_중3_유사.js` | 25 | 0 | 0 |
| `archive/exams/similar/middle/m3/1final/22_연향중_1학기_기말_중3_유사.js` | 21 | 0 | 0 |

다음 작업은 반드시 새로운 호출·새 사이클로 시작한다. 당시 46문항·92 P/S축은 **선정 시점 예상치**이고, 착수 시 최신 JS로 다시 계산한다. 루트/아카이브 AGENTS와 `docs/agents/common.md`, `visual-svg.md`, `typebank-figure-plan-execution.md`, `git-evidence.md`, `outcome-method-review.md` 및 공식 `AUTHOR_GUIDE.md`를 다시 읽는다. 선정 시점의 증거를 최신으로 오인하지 않는다.
