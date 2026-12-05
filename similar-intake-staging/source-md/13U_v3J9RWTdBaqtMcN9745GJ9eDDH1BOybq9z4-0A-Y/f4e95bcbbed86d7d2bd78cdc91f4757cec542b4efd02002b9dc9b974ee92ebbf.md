

```
{
  "stem": "23_강남여고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/23_강남여고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-11-22"
}
```

## Q01

- 형식: 객관식  
- 배점: 3

### 발문

압정 \$1\$개를 \$20\$번 던졌을 때, 평평한 면이 바닥에 \$11\$번 닿았다고 하면 평평한 면이 바닥에 닿을 확률은? \[3점\]

### 선지

① \$\\dfrac{7}{20}\$ ② \$\\dfrac{9}{20}\$ ③ \$\\dfrac{11}{20}\$ ④ \$\\dfrac{13}{20}\$ ⑤ \$\\dfrac{3}{5}\$

### 정답

③

### 해설

\$\$\\begin{aligned} P &= \\dfrac{11}{20} \\end{aligned}\$\$ 따라서 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "1",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_STATISTICAL_RELATIVE_FREQ",
  "primaryMethod": "20번 시행 중 11번 발생한 사건의 상대도수 11/20을 통계적 확률로 구한다",
  "decisiveStep": "발생 횟수 11을 전체 시행 횟수 20으로 나눔",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "상대도수 기반 통계적 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 1,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "전체 시행 횟수 20과 사건 발생 횟수 11의 비를 바로 구하는 기초 문항이다",
  "level": "하",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "비율"
    ],
    "goal": [
      "통계적확률",
      "값"
    ],
    "method": [
      "공식"
    ],
    "condition": []
  },
  "hold": ""
}
```

## Q02

- 형식: 객관식  
- 배점: 3

### 발문

사건 \$B\$에 대하여 \$P(B)=\\dfrac{5}{9}\$일 때, \$P(B^C)\$의 값은? \[3점\]

### 선지

① \$\\dfrac{1}{9}\$ ② \$\\dfrac{2}{9}\$ ③ \$\\dfrac{1}{3}\$ ④ \$\\dfrac{5}{9}\$ ⑤ \$\\dfrac{4}{9}\$

### 정답

⑤

### 해설

\$\$\\begin{aligned} P(B^C) &= 1 \- P(B) \= 1 \- \\dfrac{5}{9} \= \\dfrac{4}{9} \\end{aligned}\$\$ 따라서 정답은 ⑤이다.

```
"NONE"
```

```
{
  "sourceQid": "2",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
  "conceptClusterKey": "CC_COMPLEMENT_DIRECT",
  "primaryMethod": "여사건 확률 공식 P(B^C)=1-P(B)에 5/9를 대입해 4/9를 구한다",
  "decisiveStep": "1 - 5/9 = 4/9 계산",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 덧셈정리",
    "l4": "여사건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "why": "여사건 확률 공식 직접 적용"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 1,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "1에서 주어진 확률을 빼면 바로 구해지는 기초 여사건 문항이다",
  "level": "하",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "사건",
      "여집합",
      "확률"
    ],
    "goal": [
      "확률",
      "값"
    ],
    "method": [
      "여사건"
    ],
    "condition": []
  },
  "hold": ""
}
```

## Q03

- 형식: 객관식  
- 배점: 3

### 발문

서로 다른 두 개의 주사위를 던질 때, 두 눈의 수의 합이 \$4\$ 이하일 확률은? \[3점\]

### 선지

① \$\\dfrac{1}{9}\$ ② \$\\dfrac{1}{6}\$ ③ \$\\dfrac{5}{36}\$ ④ \$\\dfrac{2}{9}\$ ⑤ \$\\dfrac{1}{4}\$

### 정답

②

### 해설

\$\$\\begin{aligned} \\text{합이 } 2: &; (1,1);(1\\text{가지}) \\ \\text{합이 } 3: &; (1,2), (2,1);(2\\text{가지}) \\ \\text{합이 } 4: &; (1,3), (2,2), (3,1);(3\\text{가지}) \\ \\therefore P &= \\dfrac{1+2+3}{36} \= \\dfrac{6}{36} \= \\dfrac{1}{6} \\end{aligned}\$\$ 따라서 정답은 ②이다.

```
"NONE"
```

```
{
  "sourceQid": "3",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_TWO_DICE_SUM_BOUND",
  "primaryMethod": "두 눈의 합이 2, 3, 4인 순서쌍 1+2+3=6가지를 전체 36가지로 나누어 1/6을 구한다",
  "decisiveStep": "합 2, 3, 4별 순서쌍 개수 1, 2, 3 합산",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "두 주사위 합 조건 순서쌍 열거"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "합이 4 이하인 세 경우(2, 3, 4)의 순서쌍을 빠짐없이 세어 약분하는 기본 문항이다",
  "level": "하",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "표본공간",
      "사건"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "경우분류",
      "합의법칙"
    ],
    "condition": [
      "구별가능"
    ]
  },
  "hold": ""
}
```

## Q04

- 형식: 객관식  
- 배점: 3.5

### 발문

빨간 공 \$4\$개와 파란 공 \$3\$개가 들어 있는 주머니에서 임의로 공 \$2\$개를 동시에 꺼낼 때, 빨간 공 \$1\$개와 파란 공 \$1\$개가 나올 확률은? \[3.5점\]

### 선지

① \$\\dfrac{4}{7}\$ ② \$\\dfrac{3}{7}\$ ③ \$\\dfrac{5}{7}\$ ④ \$\\dfrac{2}{7}\$ ⑤ \$\\dfrac{6}{7}\$

### 정답

①

### 해설

\$\$\\begin{aligned} P &= \\dfrac{{}*{4}\\mathrm{C}*{1}\\times {}*{3}\\mathrm{C}*{1}}{{}*{7}\\mathrm{C}*{2}} \= \\dfrac{4\\times 3}{21} \= \\dfrac{12}{21} \= \\dfrac{4}{7} \\end{aligned}\$\$ 따라서 정답은 ①이다.

```
"NONE"
```

```
{
  "sourceQid": "4",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_COMBINATION_ONE_EACH",
  "primaryMethod": "전체 C(7,2)=21 중 빨간 공 1개와 파란 공 1개를 뽑는 C(4,1)C(3,1)=12의 비율 4/7을 구한다",
  "decisiveStep": "(C(4,1)·C(3,1)) / C(7,2) = 12/21 = 4/7",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "조합을 이용한 동시 추출 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "각 색깔에서 1개씩 뽑는 조합의 곱을 전체 조합 수로 나누는 기본 문항이다",
  "level": "하",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "표본공간",
      "사건"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "조합",
      "곱의법칙"
    ],
    "condition": [
      "중복불허"
    ]
  },
  "hold": ""
}
```

## Q05

- 형식: 객관식  
- 배점: 3.5

### 발문

한 개의 주사위를 두 번 던질 때, 나오는 눈의 수를 차례로 \$a, b\$라 하자. \$ab\$가 \$3\$의 배수일 확률은? \[3.5점\]

### 선지

① \$\\dfrac{1}{3}\$ ② \$\\dfrac{4}{9}\$ ③ \$\\dfrac{1}{2}\$ ④ \$\\dfrac{5}{9}\$ ⑤ \$\\dfrac{2}{3}\$

### 정답

④

### 해설

\$\$\\begin{aligned} \\text{여사건(모두 3의 배수가 아님): } & P(E^C) \= \\left(\\dfrac{4}{6}\\right)^2 \= \\dfrac{4}{9} \\ \\therefore P(E) &= 1 \- \\dfrac{4}{9} \= \\dfrac{5}{9} \\end{aligned}\$\$ 따라서 정답은 ④이다.

```
"NONE"
```

```
{
  "sourceQid": "5",
  "variationType": "CONDITION",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-04",
  "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
  "conceptClusterKey": "CC_PRODUCT_DIVISIBLE_BY_3_COMPLEMENT",
  "primaryMethod": "곱 ab가 3의 배수가 아닌 여사건(두 눈 모두 3의 배수 아님, 4/9)을 1에서 빼 5/9를 구한다",
  "decisiveStep": "1 - (4/6)^2 = 1 - 4/9 = 5/9",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "조건부확률",
    "l3": "독립시행",
    "l4": "반복 시행의 확률"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "why": "독립 2회 시행 곱의 배수 판정 여사건"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "적어도 하나가 3의 배수여야 함을 여사건(둘 다 3의 배수가 아님)으로 바꾸어 계산하는 기본 문항이다",
  "level": "하",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "배수",
      "독립시행"
    ],
    "goal": [
      "확률",
      "값"
    ],
    "method": [
      "여사건",
      "확률의곱셈정리"
    ],
    "condition": []
  },
  "hold": ""
}
```

## Q06

- 형식: 객관식  
- 배점: 3.5

### 발문

서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 두 눈의 수의 합이 \$8\$인 사건을 \$A\$, 두 눈의 수의 차가 \$2\$인 사건을 \$B\$라 하자. 사건 \$A\\cap B\$가 일어날 확률은? \[3.5점\]

### 선지

① \$\\dfrac{1}{36}\$ ② \$\\dfrac{1}{24}\$ ③ \$\\dfrac{1}{18}\$ ④ \$\\dfrac{1}{12}\$ ⑤ \$\\dfrac{1}{9}\$

### 정답

③

### 해설

\$\$\\begin{aligned} A\\cap B &= {(3, 5), (5, 3)} \\quad (2\\text{가지}) \\ P(A\\cap B) &= \\dfrac{2}{36} \= \\dfrac{1}{18} \\end{aligned}\$\$ 따라서 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "6",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_TWO_DICE_INTERSECTION_COUNT",
  "primaryMethod": "합이 8이고 차가 2인 순서쌍 (3,5), (5,3)의 2가지를 전체 36가지로 나누어 1/18을 구한다",
  "decisiveStep": "연립 조건 x+y=8, |x-y|=2의 해 (3,5), (5,3) 도출",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "두 조건 동시 만족 순서쌍의 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "합과 차 조건을 동시에 만족하는 2개의 순서쌍을 찾아 36으로 나누는 기본 문항이다",
  "level": "하",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "표본공간",
      "교집합",
      "사건"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "원소나열법",
      "약분"
    ],
    "condition": [
      "구별가능"
    ]
  },
  "hold": ""
}
```

## Q07

- 형식: 객관식  
- 배점: 3.5

### 발문

\$6\$명의 학생 \$\\mathrm{A, B, C, D, E, F}\$ 중에서 \$4\$명이 \$4\$인용 벤치에 나란히 앉을 때, \$\\mathrm{A}\$가 맨 왼쪽 자리에 앉을 확률은? \[3.5점\]

### 선지

① \$\\dfrac{1}{6}\$ ② \$\\dfrac{1}{5}\$ ③ \$\\dfrac{1}{4}\$ ④ \$\\dfrac{1}{3}\$ ⑤ \$\\dfrac{1}{2}\$

### 정답

①

### 해설

\$\$\\begin{aligned} P &= \\dfrac{{}*{5}\\mathrm{P}*{3}}{{}*{6}\\mathrm{P}*{4}} \= \\dfrac{5\\times 4\\times 3}{6\\times 5\\times 4\\times 3} \= \\dfrac{1}{6} \\end{aligned}\$\$ 따라서 정답은 ①이다.

```
"NONE"
```

```
{
  "sourceQid": "7",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_SYMMETRIC_SEATING_POSITION",
  "primaryMethod": "6명 중 4명을 일렬로 앉히는 6P4 중 A를 맨 왼쪽에 고정한 5P3의 비율 1/6을 구한다",
  "decisiveStep": "5P3 / 6P4 = 1/6 (또는 자리 대칭성)",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "순열 자리 고정 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "특정 자리에 A가 앉는 경우를 순열 비율 5P3/6P4로 계산하는 기본 문항이다",
  "level": "하",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "배치"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "순열",
      "약분"
    ],
    "condition": [
      "중복불허"
    ]
  },
  "hold": ""
}
```

## Q08

- 형식: 객관식  
- 배점: 3.5

### 발문

주머니 속에 \$n\$개의 빨간 공과 \$5\$개의 파란 공이 있다. 이 주머니에서 임의로 \$2\$개의 공을 동시에 꺼낼 때, \$2\$개 모두 파란 공일 확률이 \$\\dfrac{2}{9}\$이다. 자연수 \$n\$의 값은? \[3.5점\]

### 선지

① \$1\$ ② \$2\$ ③ \$3\$ ④ \$4\$ ⑤ \$5\$

### 정답

⑤

### 해설

\$\$\\begin{aligned} \\dfrac{{}*{5}\\mathrm{C}*{2}}{{}*{n+5}\\mathrm{C}*{2}} &= \\dfrac{10}{\\frac{(n+5)(n+4)}{2}} \= \\dfrac{2}{9} \\ \\dfrac{(n+5)(n+4)}{2} &= 45 \\implies (n+5)(n+4) \= 90 \= 10\\times 9 \\ \\therefore n+5 &= 10 \\implies n \= 5 \\end{aligned}\$\$ 따라서 정답은 ⑤이다.

```
"NONE"
```

```
{
  "sourceQid": "8",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_COMBINATION_PROBABILITY_FIND_N",
  "primaryMethod": "C(5,2)/C(n+5,2)=2/9 방정식에서 C(n+5,2)=45를 얻어 자연수 n=5를 구한다",
  "decisiveStep": "(n+5)(n+4) = 90에서 n=5 도출",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "확률값 조건으로 미지수 개수 역산"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "조합 확률 방정식을 세워 이차방정식 (n+5)(n+4)=90의 자연수 해를 구해야 한다",
  "level": "중",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "확률",
      "자연수"
    ],
    "goal": [
      "자연수",
      "값"
    ],
    "method": [
      "조합",
      "이차방정식"
    ],
    "condition": [
      "자연수",
      "중복불허"
    ]
  },
  "hold": ""
}
```

## Q09

- 형식: 객관식  
- 배점: 3.5

### 발문

\$6\$개의 숫자 \$2, 3, 4, 5, 6, 9\$ 중에서 임의로 서로 다른 \$2\$개의 숫자를 뽑아 다음의 ㉠, ㉡칸에 배열하여 분수를 만들 때, 만들어진 수가 자연수일 확률은? \[3.5점\]

\$\$\\dfrac{\\text{㉠}}{\\text{㉡}}\$\$

### 선지

① \$\\dfrac{1}{15}\$ ② \$\\dfrac{2}{15}\$ ③ \$\\dfrac{1}{6}\$ ④ \$\\dfrac{1}{5}\$ ⑤ \$\\dfrac{7}{30}\$

### 정답

②

### 해설

\$\$\\begin{aligned} \\text{전체 경우의 수} &= 6\\times 5 \= 30 \\ \\text{자연수가 되는 순서쌍 } (\\text{㉠}, \\text{㉡}): &; (4,2), (6,2), (6,3), (9,3) \\quad (4\\text{가지}) \\ \\therefore P &= \\dfrac{4}{30} \= \\dfrac{2}{15} \\end{aligned}\$\$ 따라서 정답은 ②이다.

```
"NONE"
```

```
{
  "sourceQid": "9",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_FRACTION_INTEGER_RATIO",
  "primaryMethod": "전체 6×5=30가지 순서쌍 중 분자가 분모의 배수인 (4,2), (6,2), (6,3), (9,3) 4가지의 비율 2/15를 구한다",
  "decisiveStep": "서로 다른 두 수로 나누어떨어지는 순서쌍 4개 열거",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "약수·배수 조건 순서쌍 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "주어진 6개 숫자 중 서로 다른 두 수로 자연수 분수를 만드는 배수 쌍을 빠짐없이 세어야 한다",
  "level": "중",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "분수",
      "자연수"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "원소나열법",
      "순열"
    ],
    "condition": [
      "중복불허"
    ]
  },
  "hold": ""
}
```

## Q10

- 형식: 객관식  
- 배점: 4

### 발문

그림과 같이 원 위에 \$10\$개의 점이 같은 간격으로 놓여 있다. 이 중에서 \$3\$개의 점을 꼭짓점으로 하는 삼각형을 만들 때, 이 삼각형이 직각삼각형일 확률은? \[4점\]

### 선지

① \$\\dfrac{1}{6}\$ ② \$\\dfrac{1}{5}\$ ③ \$\\dfrac{1}{4}\$ ④ \$\\dfrac{1}{3}\$ ⑤ \$\\dfrac{2}{5}\$

### 정답

④

### 해설

\$\$\\begin{aligned} \\text{전체 삼각형 개수} &= {}*{10}\\mathrm{C}*{3} \= 120 \\ \\text{지름(대척점 쌍)의 개수} &= 5,\\quad \\text{각 지름당 나머지 꼭짓점 선택} \= 8 \\ \\text{직각삼각형 개수} &= 5\\times 8 \= 40 \\ \\therefore P &= \\dfrac{40}{120} \= \\dfrac{1}{3} \\end{aligned}\$\$ 따라서 정답은 ④이다.

```
{
  "kind": "geometry",
  "description": "원 위에 같은 간격으로 놓인 10개의 점 (정십각형의 꼭짓점)",
  "points": 10
}
```

```
{
  "sourceQid": "10",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_CIRCLE_RIGHT_TRIANGLE_PROBABILITY",
  "primaryMethod": "원 위 10개 점의 지름 5개와 각 지름에 대한 나머지 8개 꼭짓점의 곱 40을 전체 C(10,3)=120으로 나눈다",
  "decisiveStep": "지름을 빗변으로 할 때만 직각삼각형이 됨을 이용해 5×8=40 산출",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "조합",
    "l4": "선택"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "why": "원 위 등분점 직각삼각형 개수 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "원주각 성질로 지름을 포함하는 삼각형만 직각삼각형임을 파악해 지름 쌍과 나머지 점을 곱해야 한다",
  "level": "중",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "좌표"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "조합",
      "곱의법칙"
    ],
    "condition": [
      "등거리"
    ]
  },
  "hold": ""
}
```

## Q11

- 형식: 객관식  
- 배점: 4

### 발문

선생님 \$2\$명과 학생 \$8\$명이 원탁에 일정한 간격을 두고 둘러앉아 독서 토론을 하려고 할 때, 선생님 \$2\$명이 서로 마주 앉을 확률은? (단, 회전하여 일치하는 것은 같은 것으로 본다.) \[4점\]

### 선지

① \$\\dfrac{1}{10}\$ ② \$\\dfrac{1}{8}\$ ③ \$\\dfrac{1}{9}\$ ④ \$\\dfrac{2}{9}\$ ⑤ \$\\dfrac{1}{5}\$

### 정답

③

### 해설

\$\$\\begin{aligned} P &= \\dfrac{8\!}{9\!} \= \\dfrac{1}{9} \\end{aligned}\$\$ (한 선생님의 자리를 고정하면 나머지 \$9\$자리 중 맞은편은 \$1\$자리이다.) 따라서 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "11",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-PERMUTATION",
  "conceptClusterKey": "CC_CIRCULAR_OPPOSITE_SEATING",
  "primaryMethod": "전체 원순열 9! 중 선생님 1명을 고정하고 맞은편에 다른 선생님을 앉히는 8!의 비율 1/9를 구한다",
  "decisiveStep": "한 명 고정 후 남은 9자리 중 맞은편 자리는 유일하므로 1/9",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "순열",
    "l4": "중복·원순열"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": null,
    "why": "원순열에서 특정 두 사람 마주 앉을 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "10명 원순열에서 두 사람이 마주 보는 조건을 한 명 고정 후 9자리 중 1자리 선택으로 해석해야 한다",
  "level": "중",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "배치"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "원순열"
    ],
    "condition": [
      "대칭성"
    ]
  },
  "hold": ""
}
```

## Q12

- 형식: 객관식  
- 배점: 4

### 발문

어느 놀이공원의 놀이 기구는 다음 그림과 같이 \$2\$행 \$5\$열로 \$10\$명이 함께 탈 수 있다. 여학생 \$5\$명과 남학생 \$5\$명이 이 놀이 기구에 타는 자리를 임의로 배정할 때, 여학생이 서로 이웃하지 않게 배정될 확률이 \$\\dfrac{q}{p}\$이다. 서로소인 두 자연수 \$p, q\$에 대하여 \$p+q\$의 값은? (단, 바로 옆이나 바로 앞뒤에 있을 때 이웃한 것으로 본다.) \[4점\]

### 선지

① \$125\$ ② \$127\$ ③ \$129\$ ④ \$131\$ ⑤ \$133\$

### 정답

②

### 해설

\$\$\\begin{aligned} \\text{여학생 5명 자리 선택 전체 경우} &= {}*{10}\\mathrm{C}*{5} \= 252 \\ \\text{가로·세로 이웃 없이 5명 배치} &\\implies \\text{각 열에 1명씩, 행은 교대로 (위·아래·위·아래·위 또는 아래·위·아래·위·아래) 2가지} \\ \\therefore P &= \\dfrac{2}{252} \= \\dfrac{1}{126} \\implies p+q \= 126+1 \= 127 \\end{aligned}\$\$ 따라서 정답은 ②이다.

```
{
  "kind": "grid",
  "description": "2행 5열 총 10석의 놀이기구 좌석 배치도",
  "rows": 2,
  "cols": 5
}
```

```
{
  "sourceQid": "12",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_GRID_NONADJACENT_CHECKERBOARD",
  "primaryMethod": "2행 5열 10칸에서 5칸을 고르는 C(10,5)=252 중 비둘기집 원리에 의해 열마다 교대 배치하는 2가지의 비율 1/126을 구한다",
  "decisiveStep": "각 열에 1명씩, 인접 열과 다른 행에 놓여야 하므로 체스판 교대 패턴 2가지만 가능함 도출",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "조합",
    "l4": "선택"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "why": "2행 5열 격자 비이웃 자리 배정 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "2행 5열 격자에서 상하좌우 비이웃 조건으로 5명을 배치하려면 체스판 모양 2가지만 가능함을 추론해야 한다",
  "level": "상",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "배치"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "조합",
      "경우분류"
    ],
    "condition": [
      "이웃하지않음",
      "서로소"
    ]
  },
  "hold": ""
}
```

## Q13

- 형식: 객관식  
- 배점: 4

### 발문

\$5\$종류의 열대어 \$\\mathrm{A, B, C, D, E}\$가 각각 한 마리씩 있다. \$\\mathrm{A}\$는 \$\\mathrm{B}\$를 공격하고, \$\\mathrm{B}\$는 \$\\mathrm{C}\$를 공격하고, \$\\mathrm{C}\$는 \$\\mathrm{D}\$를 공격하고, \$\\mathrm{D}\$는 \$\\mathrm{E}\$를 공격하며, \$\\mathrm{E}\$는 \$\\mathrm{A}\$를 공격한다고 한다. 이 \$5\$마리의 열대어를 서로 공격하지 않는 종류끼리 함께 \$3\$개의 어항에 나누어 넣을 때, \$\\mathrm{A}\$와 \$\\mathrm{C}\$를 같은 어항에 넣을 확률은? (단, \$3\$개의 어항은 서로 구별되지 않고, 빈 어항이 있을 수도 있다.) \[4점\]

### 선지

① \$\\dfrac{1}{5}\$ ② \$\\dfrac{3}{10}\$ ③ \$\\dfrac{1}{3}\$ ④ \$\\dfrac{2}{5}\$ ⑤ \$\\dfrac{1}{2}\$

### 정답

④

### 해설

\$\$\\begin{aligned} &\\text{5각형 순환 공격 그래프에서 한 어항에 최대 2마리까지만 가능하므로 분할 크기는 } 2+2+1\\text{뿐이다.} \\ &\\text{단독 1마리를 고르면 나머지 4마리는 비인접 2쌍으로 유일 분할된다:} \\ &{B,D}\|{C,E}\|A,\\quad {C,E}\|{D,A}\|B,\\quad {D,A}\|{E,B}\|C,\\quad {E,B}\|{A,C}\|D,\\quad {A,C}\|{B,D}\|E \\ &\\text{전체 5가지 중 } A, C\\text{가 같은 어항인 경우는 } D\\text{ 단독, } E\\text{ 단독의 2가지이므로 } P \= \\dfrac{2}{5} \\end{aligned}\$\$ 따라서 정답은 ④이다.

```
"NONE"
```

```
{
  "sourceQid": "13",
  "variationType": "CONDITION",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_GRAPH_INDEPENDENT_SET_PARTITION",
  "primaryMethod": "5각형 공격 관계에서 3개 어항 분할이 단독 1마리+비인접 2쌍의 5가지만 가능함을 열거해 A, C 동반 2가지의 비율 2/5를 구한다",
  "decisiveStep": "3마리가 서로 비인접일 수 없어 2+2+1 분할 5가지만 존재함을 파악",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "조합",
    "l4": "분할·분배"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "why": "공격 제한 조건 집합 분할 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "순환 공격 그래프에서 3개의 구별되지 않는 어항으로 분할하는 모든 유효 분할 5가지를 빠짐없이 찾아야 한다",
  "level": "상",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "배치"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "경우분류",
      "원소나열법"
    ],
    "condition": [
      "구별불가",
      "이웃하지않음"
    ]
  },
  "hold": ""
}
```

## Q14

- 형식: 객관식  
- 배점: 4

### 발문

\$1\$부터 \$30\$까지의 자연수가 각각 하나씩 적힌 \$30\$장의 카드가 들어 있는 주머니에서 임의로 한 장의 카드를 꺼낼 때, 카드에 적힌 수를 \$a\$라 하자. 이때, \$x\$에 대한 이차방정식 \$10x^2-7ax+a^2=0\$이 정수인 해를 가질 확률은? \[4점\]

### 선지

① \$\\dfrac{7}{15}\$ ② \$\\dfrac{1}{2}\$ ③ \$\\dfrac{8}{15}\$ ④ \$\\dfrac{17}{30}\$ ⑤ \$\\dfrac{3}{5}\$

### 정답

⑤

### 해설

\$\$\\begin{aligned} 10x^2-7ax+a^2 &= (2x-a)(5x-a) \= 0 \\implies x \= \\dfrac{a}{2} \\text{ 또는 } x \= \\dfrac{a}{5} \\ \\text{2의 배수: } 15\\text{개},\\quad &\\text{5의 배수: } 6\\text{개},\\quad \\text{10의 배수: } 3\\text{개} \\ \\therefore P &= \\dfrac{15+6-3}{30} \= \\dfrac{18}{30} \= \\dfrac{3}{5} \\end{aligned}\$\$ 따라서 정답은 ⑤이다.

```
"NONE"
```

```
{
  "sourceQid": "14",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
  "conceptClusterKey": "CC_QUADRATIC_INTEGER_ROOT_RATIO",
  "primaryMethod": "(2x-a)(5x-a)=0의 근 a/2, a/5에서 정수해 조건을 2의 배수 또는 5의 배수로 바꾸어 18/30=3/5를 구한다",
  "decisiveStep": "2의 배수(15)와 5의 배수(6) 합에서 공배수 10의 배수(3) 제외",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 덧셈정리",
    "l4": "배반사건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "why": "이차방정식 정수해 조건과 덧셈정리"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "이차방정식을 인수분해해 두 근이 정수일 조건을 배수 합집합으로 전환하고 포함배제를 적용해야 한다",
  "level": "중",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "이차방정식",
      "자연수",
      "배수"
    ],
    "goal": [
      "정수해",
      "확률",
      "값"
    ],
    "method": [
      "인수분해",
      "확률의덧셈정리"
    ],
    "condition": [
      "자연수"
    ]
  },
  "hold": ""
}
```

## Q15

- 형식: 객관식  
- 배점: 4

### 발문

어떤 시행의 결과로 일어날 수 있는 모든 경우의 집합을 \$S\$라 할 때, 임의의 두 사건 \$A, B\$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은? \[4점\]

\> (가) \$0 \\le P(A\\cap B) \\le 1\$  
\> (나) \$A\\cap B \= \\varnothing\$일 때, \$P(A\\cap B^C)+P(A^C\\cap B)=P(A\\cup B)\$

\> (다) \$P(A)+P(B) \\le P(S)\$

### 선지

① (가), (나) ② (가) ③ (가), (다) ④ (나), (다) ⑤ (가), (나), (다)

### 정답

①

### 해설

\$\$\\begin{aligned} \\text{(가) } & A\\cap B\\text{도 사건이므로 } 0\\le P(A\\cap B)\\le 1 \\quad (\\text{참}) \\ \\text{(나) } & A\\cap B=\\varnothing \\implies A\\cap B^C=A,; A^C\\cap B=B,; P(A)+P(B)=P(A\\cup B) \\quad (\\text{참}) \\ \\text{(다) } & A=B=S\\text{이면 } P(A)+P(B)=2 \> 1=P(S) \\quad (\\text{거짓}) \\end{aligned}\$\$ 따라서 옳은 것은 (가), (나)이므로 정답은 ①이다.

```
"NONE"
```

```
{
  "sourceQid": "15",
  "variationType": "CONDITION",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
  "conceptClusterKey": "CC_PROBABILITY_AXIOMS_JUDGMENT",
  "primaryMethod": "확률의 기본 성질, 배반사건의 차집합 항등식, 그리고 A=B=S 반례를 통해 (가), (나), (다)의 참거짓을 판정한다",
  "decisiveStep": "A=B=S일 때 P(A)+P(B)=2>1 반례로 (다) 거짓 판별",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 덧셈정리",
    "l4": "배반사건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "why": "확률 공리와 집합 연산 명제 판별"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "세 가지 확률 성질에서 배반 조건의 차사건 단순화와 교집합 미제외 시 부등식 반례를 정확히 구별해야 한다",
  "level": "중",
  "item4slot": {
    "format": "보기(ㄱㄴㄷ) 판정",
    "given": [
      "표본공간",
      "사건",
      "명제"
    ],
    "goal": [
      "판정"
    ],
    "method": [
      "확률의덧셈정리",
      "반례"
    ],
    "condition": [
      "배반사건"
    ]
  },
  "hold": ""
}
```

## Q16

- 형식: 객관식  
- 배점: 4

### 발문

방정식 \$x+y+z=9\$의 음이 아닌 정수해가 \$z=3\$을 만족시킬 확률이 \$\\dfrac{q}{p}\$이다. 서로소인 두 자연수 \$p, q\$에 대하여 \$p+q\$의 값은? \[4점\]

### 선지

① \$58\$ ② \$60\$ ③ \$62\$ ④ \$64\$ ⑤ \$66\$

### 정답

③

### 해설

\$\$\\begin{aligned} \\text{전체 음이 아닌 정수해} &= {}*{3}\\mathrm{H}*{9} \= {}*{11}\\mathrm{C}*{2} \= 55 \\ z=3 \\implies x+y=6 &\\implies {}*{2}\\mathrm{H}*{6} \= 7 \\ \\therefore P &= \\dfrac{7}{55} \\implies p+q \= 55+7 \= 62 \\end{aligned}\$\$ 따라서 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "16",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_REPEATED_COMB_FIXED_VAR_PROB",
  "primaryMethod": "전체 해 3H9=55 중 z=3일 때 x+y=6의 해 2H6=7의 비율 7/55로부터 p+q=62를 구한다",
  "decisiveStep": "2H6 / 3H9 = 7 / 55 계산",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "중복조합",
    "l4": "정수해 개수"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "why": "부정방정식 정수해 집합에서의 확률"
  },
  "crossConceptKeys": [
    "CC_PROBABILITY_COUNTING_RATIO"
  ],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "전체 음이 아닌 정수해 수와 z=3 고정 시 두 변수의 정수해 수를 각각 중복조합으로 세어야 한다",
  "level": "중",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "부정방정식",
      "정수해"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "중복조합"
    ],
    "condition": [
      "정수",
      "서로소"
    ]
  },
  "hold": ""
}
```

## Q17

- 형식: 객관식  
- 배점: 4

### 발문

그림과 같이 중심이 같고 반지름의 길이가 각각 \$\\sqrt{2}\$, \$2\$인 두 원 \$C\_1, C\_2\$가 있다. 원 \$C\_2\$의 둘레를 \$8\$등분한 점 \$\\mathrm{P}\_1, \\mathrm{P}\_2, \\dots, \\mathrm{P}\_8\$ 중에서 임의로 택한 서로 다른 세 점을 꼭짓점으로 하는 삼각형이 원 \$C\_1\$과 한 점에서만 만날 확률은? \[4점\]

### 선지

① \$\\dfrac{1}{14}\$ ② \$\\dfrac{1}{7}\$ ③ \$\\dfrac{3}{14}\$ ④ \$\\dfrac{2}{7}\$ ⑤ \$\\dfrac{5}{14}\$

### 정답

②

### 해설

\$\$\\begin{aligned} \\text{전체 삼각형} &= {}*{8}\\mathrm{C}*{3} \= 56 \\ &\\text{중심각 } 90^{\\circ}\\text{(2칸 간격)인 현만 } C\_1\\text{에 접하고, 3칸·4칸 간격 현은 } C\_1\\text{을 두 점에서 만난다.} \\ &\\text{따라서 } C\_1\\text{과 한 점에서만 만나는 삼각형은 꼭짓점 간격이 } (1, 1, 2)\\text{인 이등변삼각형 } 8\\text{개뿐이다.} \\ \\therefore P &= \\dfrac{8}{56} \= \\dfrac{1}{7} \\end{aligned}\$\$ 따라서 정답은 ②이다.

```
{
  "kind": "geometry",
  "description": "반지름 √2인 안쪽 원 C1과 반지름 2인 바깥 원 C2 위의 8등분점 P1~P8",
  "radii": [
    1.414,
    2
  ],
  "points": 8
}
```

```
{
  "sourceQid": "17",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_CONCENTRIC_CHORD_TANGENCY_PROB",
  "primaryMethod": "8등분점에서 2칸 현만 원 C1(반지름 √2)에 접함을 이용해 (1,1,2) 간격 삼각형 8개를 전체 C(8,3)=56으로 나눈다",
  "decisiveStep": "중심거리 2cos45°=√2인 2칸 현이 접선이고 3·4칸 현은 할선임을 판별",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "조합",
    "l4": "선택"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "why": "동심원 접선 현 조건을 만족하는 삼각형 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "등분점 간격별로 현과 안쪽 원 C1의 위치관계(외부, 접함, 두 점 교차)를 구분해 조건을 만족하는 삼각형 유형을 유일하게 추려야 한다",
  "level": "상",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "삼각형"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "조합",
      "경우분류"
    ],
    "condition": [
      "접함",
      "등거리"
    ]
  },
  "hold": ""
}
```

## Q18

- 형식: 객관식  
- 배점: 4.5

### 발문

전체집합 \$U={1, 2, 3, 4}\$의 모든 부분집합 중에서 임의로 서로 다른 두 부분집합을 택할 때, 택한 두 집합의 합집합이 집합 \$U\$와 같고 교집합이 공집합일 확률이 \$\\dfrac{q}{p}\$이다. 서로소인 두 자연수 \$p, q\$에 대하여 \$p+q\$의 값은? \[4.5점\]

### 선지

① \$13\$ ② \$14\$ ③ \$15\$ ④ \$16\$ ⑤ \$17\$

### 정답

④

### 해설

\$\$\\begin{aligned} \\text{부분집합 개수} &= 2^4 \= 16,\\quad \\text{전체 쌍} \= {}*{16}\\mathrm{C}*{2} \= 120 \\ \\text{여집합 쌍의 개수} &= \\dfrac{16}{2} \= 8 \\ \\therefore P &= \\dfrac{8}{120} \= \\dfrac{1}{15} \\implies p+q \= 15+1 \= 16 \\end{aligned}\$\$ 따라서 정답은 ④이다.

```
"NONE"
```

```
{
  "sourceQid": "18",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_COMPLEMENTARY_SUBSET_PAIRS",
  "primaryMethod": "16개 부분집합에서 고른 C(16,2)=120쌍 중 서로 여집합인 8쌍의 비율 1/15로부터 p+q=16을 구한다",
  "decisiveStep": "A∪B=U, A∩B=∅ 조건을 B=A^C 여집합 쌍 8개로 해석",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "조합",
    "l4": "선택"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "why": "서로 여집합인 부분집합 쌍 선택 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "합집합이 전체집합이고 교집합이 공집합인 두 부분집합이 서로 여집합 쌍임을 파악해 조합으로 확률을 구해야 한다",
  "level": "중",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "전체집합",
      "부분집합",
      "합집합",
      "교집합"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "조합",
      "여사건"
    ],
    "condition": [
      "중복불허",
      "서로소"
    ]
  },
  "hold": ""
}
```

## Q19

- 형식: 객관식  
- 배점: 4.5

### 발문

서로 다른 세 주사위 \$\\mathrm{A, B, C}\$를 동시에 던져서 나오는 눈의 수를 각각 \$a, b, c\$라 할 때, \$\\log\_2\\dfrac{ab}{c}\$가 정수일 확률은? \[4.5점\]

### 선지

① \$\\dfrac{19}{72}\$ ② \$\\dfrac{1}{4}\$ ③ \$\\dfrac{5}{18}\$ ④ \$\\dfrac{7}{24}\$ ⑤ \$\\dfrac{11}{36}\$

### 정답

①

### 해설

\$\$\\begin{aligned} \\log\_2\\dfrac{ab}{c} \\in \\mathbb{Z} &\\iff \\dfrac{ab}{c} \= 2^k ; (k\\in\\mathbb{Z}) \\iff a, b, c\\text{의 홀수 부분이 } m\_a m\_b \= m\_c\\text{를 만족} \\ \&m=1:; {1,2,4};(3\\text{개}),\\quad m=3:; {3,6};(2\\text{개}),\\quad m=5:; {5};(1\\text{개}) \\ (m\_a, m\_b, m\_c): &; (1,1,1)\\to 27,; (1,3,3)\\to 12,; (3,1,3)\\to 12,; (1,5,5)\\to 3,; (5,1,5)\\to 3 \\ \\text{합계} &= 27+12+12+3+3 \= 57 \\implies P \= \\dfrac{57}{216} \= \\dfrac{19}{72} \\end{aligned}\$\$ 따라서 정답은 ①이다.

```
"NONE"
```

```
{
  "sourceQid": "19",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_THREE_DICE_POWER_OF_2_RATIO",
  "primaryMethod": "ab/c=2^k 조건을 1~6의 홀수 부분 m_a·m_b=m_c로 분류해 57가지 순서쌍의 비율 19/72를 구한다",
  "decisiveStep": "2의 거듭제곱 인수를 제외한 홀수 부분 m∈{1, 3, 5}의 곱셈 일치 조건으로 분류",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "세 주사위 비율의 거듭제곱 조건 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "CASE_BRANCH",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "ab/c가 양·음·0을 포함한 2의 정수 거듭제곱일 조건을 홀수 부분 일치 m_a m_b = m_c로 분류해 정확히 세어야 한다",
  "level": "상",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "정수",
      "거듭제곱"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "소인수분해",
      "경우분류",
      "곱의법칙"
    ],
    "condition": [
      "구별가능"
    ]
  },
  "hold": ""
}
```

## Q20

- 형식: 객관식  
- 배점: 4.5

### 발문

집합 \$X={1, 2, 3, 4, 5}\$에 대하여 \$X\$에서 \$X\$로의 모든 함수 \$f\$ 중에서 임의로 하나를 택할 때, \$f(2)\\le f(3)\\le f(4)\$일 확률이 \$\\dfrac{q}{p}\$이다. 서로소인 두 자연수 \$p, q\$에 대하여 \$p+q\$의 값은? \[4.5점\]

### 선지

① \$28\$ ② \$29\$ ③ \$30\$ ④ \$31\$ ⑤ \$32\$

### 정답

⑤

### 해설

\$\$\\begin{aligned} \\text{전체 함수 개수} &= 5^5 \\ f(2)\\le f(3)\\le f(4): &; {}*{5}\\mathrm{H}*{3} \= {}*{7}\\mathrm{C}*{3} \= 35 \\ f(1), f(5)\\text{ 선택}: &; 5^2 \\ \\therefore P &= \\dfrac{35\\times 5^2}{5^5} \= \\dfrac{35}{125} \= \\dfrac{7}{25} \\implies p+q \= 25+7 \= 32 \\end{aligned}\$\$ 따라서 정답은 ⑤이다.

```
"NONE"
```

```
{
  "sourceQid": "20",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_NONDECREASING_FUNCTION_PROB",
  "primaryMethod": "f(2)≤f(3)≤f(4)를 중복조합 5H3=35로 구하고 나머지 함숫값 5^2을 곱해 5^5으로 나누어 7/25를 구한다",
  "decisiveStep": "(5H3 × 5^2) / 5^5 = 35 / 125 = 7/25",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "중복조합",
    "l4": "중복을 허용한 선택"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "why": "부분 단조증가 함수 개수 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "단조 조건이 걸린 3개 원소의 함숫값은 중복조합으로, 나머지 자유 원소는 중복순열로 분리해 곱해야 한다",
  "level": "상",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "집합",
      "함수"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "중복조합",
      "중복순열",
      "곱의법칙"
    ],
    "condition": [
      "비감소",
      "서로소"
    ]
  },
  "hold": ""
}
```

## Q21

- 형식: 객관식  
- 배점: 4.5

### 발문

그림과 같이 \$9\$개의 칸이 있는 \$3\\times 3\$ 정사각형 모양의 상자에 검은 공 \$6\$개와 흰 공 \$3\$개를 한 칸에 한 개씩 임의로 넣을 때, 검은 공 \$3\$개가 같은 가로줄 또는 같은 세로줄에 모두 연속해서 있지 않도록 넣을 확률은? (단, 공을 상자에 넣는 순서는 고려하지 않고, 같은 색의 공끼리는 서로 구별하지 않는다.) \[4.5점\]

### 선지

① \$\\dfrac{1}{28}\$ ② \$\\dfrac{1}{21}\$ ③ \$\\dfrac{1}{14}\$ ④ \$\\dfrac{2}{21}\$ ⑤ \$\\dfrac{3}{28}\$

### 정답

③

### 해설

\$\$\\begin{aligned} \\text{전체 배치} &= {}*{9}\\mathrm{C}*{3} \= 84 \\ &\\text{모든 가로줄과 세로줄에 검은 공이 3개씩 채워지지 않으려면 흰 공 3개가 각 행과 각 열에 하나씩 놓여야 한다.} \\ \\text{가능한 흰 공 배치 수} &= 3\! \= 6 \\ \\therefore P &= \\dfrac{6}{84} \= \\dfrac{1}{14} \\end{aligned}\$\$ 따라서 정답은 ③이다.

```
{
  "kind": "grid",
  "description": "3행 3열 9칸 정사각형 격자 상자",
  "rows": 3,
  "cols": 3
}
```

```
{
  "sourceQid": "21",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-01",
  "subUnitKey": "H15-PS-01-COMBINATION",
  "conceptClusterKey": "CC_3X3_NO_FULL_BLACK_LINE",
  "primaryMethod": "3×3 격자에서 어느 줄도 검은 공 3개가 되지 않으려면 흰 공 3개가 각 행·각 열에 1개씩(3!=6가지) 놓여야 함을 이용해 6/84=1/14를 구한다",
  "decisiveStep": "흰 공 3개가 모든 행과 열을 덮는 치환행렬 3!=6가지와 동치임을 파악",
  "rpm": {
    "majorUnit": "경우의 수",
    "midUnit": "순열과 조합",
    "l3": "조합",
    "l4": "선택"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "why": "3×3 격자 줄 채움 금지 배치 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "CASE_BRANCH",
  "difficultyBucket": 5,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "여집합 6개 줄의 포함배제 또는 여공(흰 공 3개)의 행·열 각 1개 배치 조건으로의 전환을 정확히 추론해야 하는 최고난도 문항이다",
  "level": "상",
  "item4slot": {
    "format": "단일 정답",
    "given": [
      "배치"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "조합",
      "순열",
      "여사건"
    ],
    "condition": [
      "구별불가",
      "중복불허"
    ]
  },
  "hold": ""
}
```

## Q22

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형 1\] \$1, 2, 3, 5, 6, 10\$의 자연수가 각각 하나씩 적힌 \$6\$장의 카드가 들어 있는 상자가 있다. 이 상자에서 한 장의 카드를 꺼낼 때, 보기의 각각의 사건을 집합으로 나타내고 서로 배반인 사건을 있는 대로 찾으시오. \[5점\]

\> (가) 짝수가 나오는 사건  
\> (나) \$10\$의 약수가 나오는 사건  
\> (다) \$4\$로 나누었을 때 나머지가 \$3\$인 수가 나오는 사건

\> (라) 소수가 나오는 사건

### 선지

없음

### 정답

(가) \${2, 6, 10}\$, (나) \${1, 2, 5, 10}\$, (다) \${3}\$, (라) \${2, 3, 5}\$; 서로 배반인 사건은 (가)와 (다), (나)와 (다)이다.

### 해설

\$\$\\begin{aligned} \\text{(가) } & {2, 6, 10} \\ \\text{(나) } & {1, 2, 5, 10} \\ \\text{(다) } & {3} \\ \\text{(라) } & {2, 3, 5} \\end{aligned}\$\$ 교집합이 공집합인 쌍은 (가)와 (다), (나)와 (다)이다.

```
"NONE"
```

```
{
  "sourceQid": "22",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
  "conceptClusterKey": "CC_EVENT_SETS_DISJOINT_PAIRS",
  "primaryMethod": "표본공간 {1,2,3,5,6,10}에서 (가)~(라)를 원소나열법으로 구해 교집합이 공집합인 쌍을 모두 찾는다",
  "decisiveStep": "6쌍의 교집합을 모두 점검해 (가)∩(다)=∅, (나)∩(다)=∅ 판별",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 덧셈정리",
    "l4": "배반사건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "why": "사건의 집합 표현과 배반사건 쌍 찾기"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "4개 사건을 집합으로 나타낸 뒤 교집합이 공집합인 모든 쌍을 빠짐없이 찾는 기본 서술형이다",
  "level": "하",
  "item4slot": {
    "format": "서술",
    "given": [
      "표본공간",
      "사건",
      "짝수",
      "약수",
      "소수"
    ],
    "goal": [
      "배반사건",
      "판정"
    ],
    "method": [
      "원소나열법"
    ],
    "condition": [
      "배반사건"
    ]
  },
  "hold": ""
}
```

## Q23

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형 2\] \$1\$부터 \$12\$까지의 자연수가 하나씩 적혀 있는 공 \$12\$개가 들어 있는 주머니에서 임의로 \$2\$개의 공을 동시에 꺼낼 때, 꺼낸 두 공에 적힌 수의 합이 \$6\$의 배수이거나 두 공에 적힌 수의 곱이 \$8\$일 확률을 구하여라. \[5점\]

### 선지

없음

### 정답

\$\\dfrac{1}{6}\$

### 해설

\$\$\\begin{aligned} \\text{전체 경우} &= {}*{12}\\mathrm{C}*{2} \= 66 \\ A\\text{(합이 6의 배수)}: &; \\text{합6 } (1,5),(2,4),; \\text{합12 } (1,11),(2,10),(3,9),(4,8),(5,7),; \\text{합18 } (6,12),(7,11),(8,10);(10\\text{쌍}) \\ B\\text{(곱이 8)}: &; (1,8), (2,4);(2\\text{쌍}) \\ A\\cap B &= {(2,4)};(1\\text{쌍}) \\ \\therefore P(A\\cup B) &= \\dfrac{10+2-1}{66} \= \\dfrac{11}{66} \= \\dfrac{1}{6} \\end{aligned}\$\$

```
"NONE"
```

```
{
  "sourceQid": "23",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
  "conceptClusterKey": "CC_TWO_BALL_SUM_PRODUCT_UNION",
  "primaryMethod": "합이 6의 배수인 10쌍과 곱이 8인 2쌍에서 공통인 (2,4) 1쌍을 포함배제로 빼 11/66=1/6을 구한다",
  "decisiveStep": "합 6, 12, 18별 순서쌍 열거 및 중복 쌍 (2,4) 제외",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 덧셈정리",
    "l4": "배반사건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "why": "합과 곱 조건의 합사건 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "서로 다른 두 공을 뽑을 때 합이 6의 배수인 경우와 곱이 8인 경우를 모두 열거하고 교집합 (2,4)를 빼야 한다",
  "level": "중",
  "item4slot": {
    "format": "서술",
    "given": [
      "표본공간",
      "배수",
      "합집합"
    ],
    "goal": [
      "확률",
      "값"
    ],
    "method": [
      "원소나열법",
      "확률의덧셈정리",
      "조합"
    ],
    "condition": [
      "중복불허"
    ]
  },
  "hold": ""
}
```

## Q24

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형 3\] 네 개의 숫자 \$1, 3, 5, 7\$ 중에서 중복을 허락하여 \$3\$개를 뽑아 세 자리 자연수를 만들 때, 만든 수가 \$531\$보다 클 확률을 구하여라. \[5점\]

### 선지

없음

### 정답

\$\\dfrac{27}{64}\$

### 해설

\$\$\\begin{aligned} \\text{전체 세 자리 자연수} &= 4^3 \= 64 \\ \\text{백의 자리 } 7: &; 4^2 \= 16 \\ \\text{백의 자리 } 5,; \\text{십의 자리 } 5, 7: &; 2\\times 4 \= 8 \\ \\text{백의 자리 } 5,; \\text{십의 자리 } 3,; \\text{일의 자리 } 3, 5, 7: &; 3 \\ \\therefore P &= \\dfrac{16+8+3}{64} \= \\dfrac{27}{64} \\end{aligned}\$\$

```
"NONE"
```

```
{
  "sourceQid": "24",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
  "conceptClusterKey": "CC_REPEATED_PERM_THRESHOLD_PROB",
  "primaryMethod": "전체 4^3=64개 중 531보다 큰 수를 백의 자리·십의 자리·일의 자리 순으로 분류해 27/64를 구한다",
  "decisiveStep": "백의 자리 5일 때 십의 자리 5,7(8개)과 십의 자리 3·일의 자리 >1(3개) 분리",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 기본",
    "l4": "확률 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "why": "중복순열 자릿수 대소비교 확률"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "중복허용 세 자리 수에서 기준수 531보다 큰 경우를 상위 자릿수부터 사전식으로 분류해 세어야 한다",
  "level": "중",
  "item4slot": {
    "format": "서술",
    "given": [
      "자연수",
      "자릿수"
    ],
    "goal": [
      "수학적확률",
      "값"
    ],
    "method": [
      "중복순열",
      "경우분류"
    ],
    "condition": [
      "중복허용"
    ]
  },
  "hold": ""
}
```

## Q25

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형 4\] 두 사건 \$A, B\$가 서로 배반사건이고 \$P(A\\cup B)=\\dfrac{4}{5}\$, \$P(A)+3P(B)=1\$일 때, \$P(A)-P(B)\$의 값을 구하여라. \[5점\]

### 선지

없음

### 정답

\$\\dfrac{3}{5}\$

### 해설

\$\$\\begin{aligned} A, B\\text{가 서로 배반} &\\implies P(A\\cup B) \= P(A)+P(B) \= \\dfrac{4}{5} \\ &\\left(P(A)+3P(B)\\right) \- \\left(P(A)+P(B)\\right) \= 1 \- \\dfrac{4}{5} \= \\dfrac{1}{5} \\implies 2P(B) \= \\dfrac{1}{5} \\implies P(B) \= \\dfrac{1}{10} \\ P(A) &= \\dfrac{4}{5} \- \\dfrac{1}{10} \= \\dfrac{7}{10} \\ \\therefore P(A)-P(B) &= \\dfrac{7}{10}-\\dfrac{1}{10} \= \\dfrac{3}{5} \\end{aligned}\$\$

```
"NONE"
```

```
{
  "sourceQid": "25",
  "variationType": "NUMERIC",
  "standardCourse": "확률과 통계",
  "courseKey": "H15-PS",
  "curriculum": "2015",
  "standardUnitKey": "H15-PS-03",
  "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
  "conceptClusterKey": "CC_DISJOINT_LINEAR_SYSTEM",
  "primaryMethod": "배반사건 조건 P(A∪B)=P(A)+P(B)=4/5와 P(A)+3P(B)=1을 연립해 P(A)=7/10, P(B)=1/10, 차 3/5를 구한다",
  "decisiveStep": "배반사건이므로 P(A∩B)=0임을 적용해 P(A)+P(B)=4/5 도출",
  "rpm": {
    "majorUnit": "확률",
    "midUnit": "확률의 뜻과 활용",
    "l3": "확률의 덧셈정리",
    "l4": "배반사건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "why": "배반사건 합사건과 연립방정식"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "배반사건 성질로 P(A)+P(B)=4/5를 끌어낸 뒤 주어진 일차식과 연립해 두 확률의 차를 구하는 표준 서술형이다",
  "level": "중",
  "item4slot": {
    "format": "서술",
    "given": [
      "사건",
      "합집합",
      "확률"
    ],
    "goal": [
      "확률",
      "값"
    ],
    "method": [
      "확률의덧셈정리",
      "연립일차방정식"
    ],
    "condition": [
      "배반사건"
    ]
  },
  "hold": ""
}
```

