

```
{"stem": "26_제일고_2학기_중간_고2_미적분I_유사", "sourceArchiveFile": "original/high/h2/2mid/26_제일고_2학기_중간_고2_미적분I.js", "examFolder": "2mid", "grade": "고2", "subject": "미적분I", "curriculum": "2022", "questionCount": 22, "totalScore": 100, "generatedAt": "2026-11-20"}
```

## Q01

- 형식: 객관식  
- 배점: 3.7

### 발문

함수 \$f(x)\$의 그래프가 그림과 같을 때, \$\\lim\_{x\\to 0^-}f(x)+f(1)+\\lim\_{x\\to \-2^+}f(x)\$의 값은?

### 선지

① \$3\$ ② \$-1\$ ③ \$0\$ ④ \$1\$ ⑤ \$2\$

### 정답

①

### 해설

그래프에서 \$\\lim\_{x\\to 0^-}f(x)=-1\$, \$f(1)=3\$, \$\\lim\_{x\\to \-2^+}f(x)=1\$이므로 \$\$(-1)+3+1 \= 3\$\$ 정답은 ①이다.

```
{"figureType": "piecewise_graph_limits", "description": "x->0- 극한값 -1, f(1)=3, x->-2+ 극한값 1인 함수 y=f(x) 그래프", "elements": ["open dot at (0,-1) from left", "closed dot at (1,3)", "ray/segment from (-2,1) to the right"]}
```

```
{
  "sourceQid": "Q01",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-01",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_LIMIT",
  "primaryMethod": "그래프에서 좌극한(-1), 함숫값(3), 우극한(1)을 읽어 합산해 3 계산",
  "decisiveStep": "(-1) + 3 + 1 = 3",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 극한",
    "l3": "함수의 극한",
    "l4": "좌극한·우극한"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH",
    "why": "함수의 극한 > 좌극한·우극한"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "그래프의 열린 점과 닫힌 점을 구분해 좌·우극한과 함숫값을 읽는 기본 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "그래프"
    ],
    "goal": [
      "극한"
    ],
    "method": [
      "좌극한",
      "우극한"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q02

- 형식: 객관식  
- 배점: 3.7

### 발문

함수 \$f(x)=3x^2-4x+5\$의 \$x=3\$에서의 미분계수는?

### 선지

① \$10\$ ② \$12\$ ③ \$14\$ ④ \$16\$ ⑤ \$18\$

### 정답

③

### 해설

\$f'(x)=6x-4\$이므로 \$f'(3)=6\\cdot 3-4=14\$이다. 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "Q02",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-04",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "f(x)=3x^2-4x+5를 미분한 도함수 f'(x)=6x-4에 x=3을 대입해 14 산출",
  "decisiveStep": "f'(3) = 6*3 - 4 = 14",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "도함수",
    "l4": "도함수 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "why": "도함수 > 도함수 계산"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 1,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "이차다항식을 미분해 한 점의 미분계수를 바로 구하는 기초 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "이차함수"
    ],
    "goal": [
      "미분계수"
    ],
    "method": [
      "도함수"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q03

- 형식: 객관식  
- 배점: 3.7

### 발문

함수 \$f(x)=-x^2+5\$에서 \$x\$의 값이 \$1\$에서 \$4\$까지 변할 때의 평균변화율은?

### 선지

① \$-1\$ ② \$-2\$ ③ \$-3\$ ④ \$-4\$ ⑤ \$-5\$

### 정답

⑤

### 해설

\$f(4)=-16+5=-11\$, \$f(1)=-1+5=4\$이므로 평균변화율은 \$\\dfrac{f(4)-f(1)}{4-1}=\\dfrac{-11-4}{3}=-5\$이다. 정답은 ⑤이다.

```
"NONE"
```

```
{
  "sourceQid": "Q03",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-03",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "구간 [1,4]에서 함숫값 차 (-11-4)를 구간 길이 3으로 나누어 평균변화율 -5 계산",
  "decisiveStep": "(f(4)-f(1)) / (4-1) = -15/3 = -5",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "미분계수",
    "l4": "평균변화율·순간변화율"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
    "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
    "why": "미분계수 > 평균변화율·순간변화율"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 1,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "평균변화율의 정의식 (f(b)-f(a))/(b-a)를 직접 계산하는 기초 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "이차함수",
      "구간"
    ],
    "goal": [
      "값"
    ],
    "method": [
      "평균변화율"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q04

- 형식: 객관식  
- 배점: 4

### 발문

\$x\>-2\$인 모든 실수 \$x\$에 대하여 함수 \$f(x)\$가 \$-x^2+2x+8\<(x+2)f(x)\<x^3+5x^2+14x+16\$을 만족시킬 때, \$\\lim\_{x\\to \-2^+}f(x)\$의 값은?

### 선지

① \$4\$ ② \$6\$ ③ \$8\$ ④ \$10\$ ⑤ \$12\$

### 정답

②

### 해설

\$x\>-2\$이므로 \$x+2\>0\$이다. 세 변을 \$x+2\$로 나누면 \$\$\\frac{(x+2)(-x+4)}{x+2} \< f(x) \< \\frac{(x+2)(x^2+3x+8)}{x+2} \\implies \-x+4 \< f(x) \< x^2+3x+8\$\$ \$x\\to \-2^+\$일 때 양 끝 식의 극한은 각각 \$-(-2)+4=6\$, \$(-2)^2+3(-2)+8=6\$이므로 조임정리에 의해 \$\\lim\_{x\\to \-2^+}f(x)=6\$이다. 정답은 ②이다.

```
"NONE"
```

```
{
  "sourceQid": "Q04",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-01",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_LIMIT",
  "primaryMethod": "x+2>0으로 부등식을 나누고 양끝 다항식을 인수분해·약분한 뒤 x->-2+ 조임정리로 극한값 6 산출",
  "decisiveStep": "(x+2) 약분 후 양끝 극한 6 일치 확인",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 극한",
    "l3": "극한의 성질",
    "l4": "함수의 극한의 대소 관계"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_SQUEEZE",
    "why": "극한의 성질 > 함수의 극한의 대소 관계"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "부등식을 양수로 나눈 뒤 이차식·삼차식을 인수분해하여 조임정리를 적용해야 하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "부등식"
    ],
    "goal": [
      "극한"
    ],
    "method": [
      "인수분해",
      "극한의성질"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q05

- 형식: 객관식  
- 배점: 4

### 발문

함수 \$f(x)\$에 대하여 \$\\lim\_{x\\to\\infty}\\dfrac{f(x)}{x}\$의 값이 존재할 때, \$\\lim\_{x\\to\\infty}\\dfrac{15x^2-4f(x)}{3f(x)+5x^2}\$의 값은?

### 선지

① \$-\\dfrac{4}{3}\$ ② \$1\$ ③ \$2\$ ④ \$3\$ ⑤ \$5\$

### 정답

④

### 해설

\$\\lim\_{x\\to\\infty}\\dfrac{f(x)}{x}=L\$이라 하면 \$\\lim\_{x\\to\\infty}\\dfrac{f(x)}{x^2}=\\lim\_{x\\to\\infty}\\dfrac{f(x)}{x}\\cdot\\dfrac{1}{x}=L\\cdot 0=0\$이다. 분모·분자를 \$x^2\$으로 나누면 \$\\lim\_{x\\to\\infty}\\dfrac{15-4\\frac{f(x)}{x^2}}{3\\frac{f(x)}{x^2}+5}=\\dfrac{15}{5}=3\$이다. 정답은 ④이다.

```
"NONE"
```

```
{
  "sourceQid": "Q05",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-01",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_LIMIT",
  "primaryMethod": "분모·분자를 x^2으로 나누어 f(x)/x^2->0을 이용해 15/5=3 계산",
  "decisiveStep": "f(x)/x^2 = (f(x)/x)*(1/x) -> 0",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 극한",
    "l3": "극한의 성질",
    "l4": "대수적 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": "TPL_LIMIT_OPERATION_LAWS",
    "why": "극한의 성질 > 대수적 계산"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "수렴하는 식 f(x)/x를 활용해 x^2으로 나눈 극한값을 구하는 표준 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "극한"
    ],
    "goal": [
      "극한"
    ],
    "method": [
      "극한의성질"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q06

- 형식: 객관식  
- 배점: 4

### 발문

함수 \$f(x)=\\begin{cases}\\dfrac{x^2+ax+b}{x-3}&(x\\ne 3)\\8&(x=3)\\end{cases}\$이 \$x=3\$에서 연속일 때, 상수 \$a,\\ b\$에 대하여 \$a+b\$의 값은?

### 선지

① \$-13\$ ② \$-11\$ ③ \$-9\$ ④ \$-7\$ ⑤ \$-5\$

### 정답

①

### 해설

\$x=3\$에서 연속이므로 분자가 \$x-3\$을 인수로 가져야 하며, \$x^2+ax+b=(x-3)(x-k)\$로 놓으면 \$\\lim\_{x\\to 3}(x-k)=3-k=8 \\implies k=-5\$이다. 따라서 \$(x-3)(x+5)=x^2+2x-15\$이므로 \$a=2\$, \$b=-15\$이고 \$a+b=-13\$이다. 정답은 ①이다.

```
"NONE"
```

```
{
  "sourceQid": "Q06",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-02",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_CONTINUITY",
  "primaryMethod": "0/0 꼴 조건으로 x^2+ax+b=(x-3)(x+5)를 역추적해 a=2, b=-15 및 합 -13 산출",
  "decisiveStep": "(x-3)(x-k)의 극한 3-k=8에서 나머지 인수 (x+5) 확정",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 연속",
    "l3": "연속 조건",
    "l4": "미정계수"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": null,
    "why": "연속 조건 > 미정계수"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "0/0 꼴 연속 조건으로 이차식 분자의 미정계수 두 개를 구하는 표준 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "함수"
    ],
    "goal": [
      "값"
    ],
    "method": [
      "연속",
      "인수분해"
    ],
    "condition": [
      "연속"
    ]
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q07

- 형식: 객관식  
- 배점: 4.2

### 발문

다음 중 극한값으로 옳지 않은 것은?

### 선지

① \$\\lim\_{x\\to 3}\\dfrac{x^3-27}{x-3}=27\$ ② \$\\lim\_{x\\to\\infty}\\left(\\sqrt{x^2+8x+1}-x\\right)=4\$ ③ \$\\lim\_{x\\to \-\\infty}\\dfrac{\\sqrt{9x^2+4x-1}-x}{2x}=\\dfrac{1}{2}\$ ④ \$\\lim\_{x\\to 2}\\dfrac{(x-2)^2}{\|x-2\|}=0\$ ⑤ \$\\lim\_{x\\to 0}\\dfrac{1}{x^2}\\left(1-\\dfrac{3}{x^2+3}\\right)=\\dfrac{1}{3}\$

### 정답

③

### 해설

① \$\\lim\_{x\\to 3}(x^2+3x+9)=27\$ (참) ② \$\\lim\_{x\\to\\infty}\\dfrac{8x+1}{\\sqrt{x^2+8x+1}+x}=4\$ (참) ③ \$x\<0\$일 때 \$\\sqrt{x^2}=-x\$이므로 분모·분자를 \$x\$로 나누면 \$\\dfrac{-\\sqrt{9+\\frac{4}{x}-\\frac{1}{x^2}}-1}{2}\\to\\dfrac{-3-1}{2}=-2\\ne\\dfrac{1}{2}\$이다(거짓). ④ \$\\lim\_{x\\to 2}\|x-2\|=0\$ (참) ⑤ \$\\lim\_{x\\to 0}\\dfrac{1}{x^2+3}=\\dfrac{1}{3}\$ (참). 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "Q07",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-01",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_LIMIT",
  "primaryMethod": "다섯 극한식을 계산해 x->-무한대에서 sqrt(9x^2)=-3x 부호 오류인 ③(-2 != 1/2) 판별",
  "decisiveStep": "x->-무한대에서 sqrt(9x^2)=-3x 적용해 극한값 -2 계산",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 극한",
    "l3": "함수의 극한",
    "l4": "극한값 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": null,
    "why": "함수의 극한 > 극한값 계산"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "여러 부정형 극한 선지를 모두 계산해 음의 무한대 부호 함정을 찾아내야 하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "극한"
    ],
    "goal": [
      "극한"
    ],
    "method": [
      "극한",
      "유리화"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q08

- 형식: 객관식  
- 배점: 4.1

### 발문

방정식 \$\\sqrt{3x}-x^2+7=0\$은 오직 하나의 실근을 갖는다. 다음 중 이 방정식의 실근이 존재하는 구간은?

### 선지

① \$(2,\\ 3)\$ ② \$(3,\\ 4)\$ ③ \$(0,\\ 1)\$ ④ \$(1,\\ 2)\$ ⑤ \$(4,\\ 5)\$

### 정답

②

### 해설

\$f(x)=\\sqrt{3x}-x^2+7\$이라 하면 \$f(x)\$는 \$\[0,\\ \\infty)\$에서 연속이다. \$f(3)=\\sqrt{9}-9+7=1\>0\$, \$f(4)=\\sqrt{12}-16+7=\\sqrt{12}-9\<0\$이므로 사잇값 정리에 의해 실근은 \$(3,\\ 4)\$에 존재한다. 정답은 ②이다.

```
"NONE"
```

```
{
  "sourceQid": "Q08",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-02",
  "subUnitKey": "H22-M1-02-INTERMEDIATE_VALUE",
  "conceptClusterKey": "CALCULUS_CONTINUITY",
  "primaryMethod": "f(x)=sqrt(3x)-x^2+7에서 f(3)=1>0, f(4)=sqrt(12)-9<0 부호 변화로 구간 (3,4) 결정",
  "decisiveStep": "f(3)*f(4) < 0 확인",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 연속",
    "l3": "연속함수의 성질",
    "l4": "사잇값 정리"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION",
    "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL",
    "why": "연속함수의 성질 > 사잇값 정리 (ACTIVE)"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "무리식이 포함된 방정식의 양 끝 정수 함숫값 부호를 비교해 사잇값 정리를 적용하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "방정식"
    ],
    "goal": [
      "구간"
    ],
    "method": [
      "사잇값정리"
    ],
    "condition": [
      "실근"
    ]
  },
  "hold": ""
}
```

## Q09

- 형식: 객관식  
- 배점: 4.2

### 발문

오른쪽 그림은 실수 전체의 집합에서 미분가능하고 아래로 볼록인 함수 \$y=f(x)\$와 직선 \$y=x\$의 그래프이다. \$0\<a\<b\$이고 \$f(a)\<a\$, \$f(b)=b\$일 때, 다음 중 옳은 것은?

### 선지

① \$f'(a)\>f'(b)\$ ② \$\\dfrac{f(a)}{a}\>\\dfrac{f(b)}{b}\$ ③ \$f'(b)\<1\$ ④ \$f'\\left(\\dfrac{a+b}{2}\\right)\>f'(b)\$ ⑤ \$f(b)-f(a)\>b-a\$

### 정답

⑤

### 해설

그래프에서 \$f(a)\<a\$이고 \$f(b)=b\$이므로 \$f(b)-f(a)=b-f(a)\>b-a\$이다. 정답은 ⑤이다.

```
{"figureType": "convex_curve_and_y_equals_x", "description": "y=x와 아래로 볼록 증가함수 y=f(x) 그래프, 0<a<b, f(a)<a, f(b)=b", "elements": ["line y=x", "convex increasing curve y=f(x) below y=x on (0,b) and meeting at (b,b)", "vertical dashed lines at x=a, x=b"]}
```

```
{
  "sourceQid": "Q09",
  "variationType": "CONDITION",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-03",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "그래프의 f(a)<a, f(b)=b 위치 관계에서 평균변화율 (f(b)-f(a))/(b-a)>1 및 f(b)-f(a)>b-a 확인",
  "decisiveStep": "f(a)<a, f(b)=b -> f(b)-f(a) > b-a",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "미분계수",
    "l4": "평균변화율·순간변화율"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DERIVATIVE_RATE_RELATION",
    "templateKey": "TPL_AVERAGE_RATE_DERIVATIVE_LINK",
    "why": "미분계수 > 평균변화율·순간변화율"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "원점 기울기, 평균변화율, 순간변화율의 대소를 곡선 그래프의 기하적 위치로 판별하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "그래프",
      "부등식"
    ],
    "goal": [
      "부등식"
    ],
    "method": [
      "평균변화율",
      "미분계수"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q10

- 형식: 객관식  
- 배점: 4.2

### 발문

\$a\>-1\$인 실수 \$a\$에 대하여 닫힌구간 \$\[-1,\\ a\]\$에서 함수 \$f(x)=-x^2+4x+5\$의 최댓값과 최솟값의 차가 \$9\$일 때, \$a\$의 최댓값은?

### 선지

① \$2\$ ② \$3\$ ③ \$4\$ ④ \$5\$ ⑤ \$6\$

### 정답

④

### 해설

\$f(x)=-(x-2)^2+9\$이므로 \$x=2\$에서 최댓값 \$9\$를 갖고 \$f(-1)=-1-4+5=0\$이다. \$a\\ge 2\$일 때 최댓값은 \$9\$이며, 최솟값이 \$0\$으로 유지되어 차가 \$9\$가 되려면 \$f(a)\\ge 0\$이어야 한다. \$\$-(a-2)^2+9 \\ge 0 \\implies (a-2)^2 \\le 9 \\implies \-1 \\le a \\le 5\$\$ 따라서 \$a\$의 최댓값은 \$5\$이다. 정답은 ④이다.

```
"NONE"
```

```
{
  "sourceQid": "Q10",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-02",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_CONTINUITY",
  "primaryMethod": "꼭짓점 (2,9)와 좌끝점 (-1,0)의 차가 9임을 확인하고 f(a)>=0 부등식으로 상한 a=5 결정",
  "decisiveStep": "-(a-2)^2+9 >= 0에서 a <= 5 도출",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 연속",
    "l3": "연속함수의 성질",
    "l4": "최대·최소 정리"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "why": "연속함수의 성질 > 최대·최소 정리"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "구간 오른쪽 끝점 a의 이동에 따른 이차함수 최솟값 변화를 부등식으로 역산하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "이차함수",
      "구간"
    ],
    "goal": [
      "최댓값"
    ],
    "method": [
      "최대최소정리"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q11

- 형식: 객관식  
- 배점: 4.1

### 발문

곡선 \$y=x^3-x+2\$에 접하고, 직선 \$y=2x\$에 평행한 서로 다른 두 접선 사이의 거리는?

### 선지

① \$\\dfrac{4\\sqrt{5}}{5}\$ ② \$\\dfrac{2\\sqrt{5}}{5}\$ ③ \$\\dfrac{3\\sqrt{5}}{5}\$ ④ \$\\sqrt{5}\$ ⑤ \$\\dfrac{6\\sqrt{5}}{5}\$

### 정답

①

### 해설

\$y'=3x^2-1=2\$에서 접점의 \$x\$좌표는 \$t=\\pm 1\$이다. \$t=1\$일 때 \$(1,\\ 2)\$에서의 접선은 \$y=2x\$, \$t=-1\$일 때 \$(-1,\\ 2)\$에서의 접선은 \$y=2x+4\$이다. 두 평행선 \$2x-y=0\$과 \$2x-y+4=0\$ 사이의 거리는 \$\\dfrac{\|4-0\|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{4\\sqrt{5}}{5}\$이다. 정답은 ①이다.

```
"NONE"
```

```
{
  "sourceQid": "Q11",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-05",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "3t^2-1=2에서 두 접점 t=+-1을 구해 접선 y=2x와 y=2x+4 사이 거리 4sqrt(5)/5 계산",
  "decisiveStep": "평행한 두 접선 2x-y=0, 2x-y+4=0 간 거리 공식 적용",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "도함수의 활용",
    "l3": "접선",
    "l4": "접선의 방정식"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_TANGENT_DERIVATIVE",
    "templateKey": "TPL_TANGENT_CONSTRUCTION",
    "why": "접선 > 접선의 방정식"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "기울기가 주어진 두 접선을 각각 구한 뒤 평행선 사이 거리 공식까지 연결하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "삼차함수",
      "직선"
    ],
    "goal": [
      "거리"
    ],
    "method": [
      "접선의방정식",
      "점과직선사이의거리"
    ],
    "condition": [
      "평행"
    ]
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q12

- 형식: 객관식  
- 배점: 4.2

### 발문

\$x=0\$에서 연속이지만 미분가능하지 않은 함수인 것만을 \<보기\>에서 모두 고른 것은? ㄱ. \$f(x)=x^2\|x\|\$　　ㄴ. \$f(x)=\\sqrt{x^2}\$ ㄷ. \$f(x)=\|x^3\|\$　　ㄹ. \$f(x)=2\|x\|+x\$

### 선지

① ㄱ, ㄴ ② ㄱ, ㄷ ③ ㄴ, ㄹ ④ ㄴ, ㄷ ⑤ ㄷ, ㄹ

### 정답

③

### 해설

ㄱ. \$\\lim\_{h\\to 0}\\dfrac{h^2\|h\|}{h}=\\lim\_{h\\to 0}h\|h\|=0\$ (미분가능) ㄴ. \$f(x)=\|x\|\$이므로 좌·우미분계수가 \$-1,\\ 1\$로 다르다 (미분불가능). ㄷ. \$\\lim\_{h\\to 0}\\dfrac{\|h^3\|}{h}=\\lim\_{h\\to 0}h\|h\|=0\$ (미분가능) ㄹ. \$x\<0\$에서 \$-x\$, \$x\>0\$에서 \$3x\$이므로 좌·우미분계수가 \$-1,\\ 3\$으로 다르다 (미분불가능). 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "Q12",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-03",
  "subUnitKey": "H22-M1-03-DIFFERENTIABILITY_CONDITION",
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "네 함수의 x=0 좌·우미분계수를 비교해 일차 절댓값 포함 ㄴ, ㄹ만 미분불능 판정",
  "decisiveStep": "차수 2 이상 절댓값(ㄱ,ㄷ)은 미분가능, 1차 절댓값(ㄴ,ㄹ)은 좌우미분계수 불일치",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "미분가능성과 연속",
    "l4": "미분가능 조건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
    "why": "미분가능성과 연속 > 미분가능 조건 (ACTIVE)"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "절댓값과 거듭제곱이 결합된 4개 함수의 x=0 미분가능 여부를 정의로 판별하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "함수"
    ],
    "goal": [
      "미분가능"
    ],
    "method": [
      "미분계수",
      "절댓값"
    ],
    "condition": [
      "연속"
    ]
  },
  "hold": ""
}
```

## Q13

- 형식: 객관식  
- 배점: 4.4

### 발문

두 다항함수 \$f(x),\\ g(x)\$가 모든 실수 \$x\$에 대하여 \$f(x)=x^2g(x)\$, \$f'(x)g(x)-f(x)g'(x)=8x^5\$을 만족시킬 때, \$f(-1)g(2)\$의 값은?

### 선지

① \$12\$ ② \$16\$ ③ \$18\$ ④ \$24\$ ⑤ \$32\$

### 정답

②

### 해설

\$f'(x)=2xg(x)+x^2g'(x)\$를 대입하면 \$\$f'g-fg'=(2xg+x^2g')g-x^2gg'=2x{g(x)}^2=8x^5 \\implies {g(x)}^2=4x^4\$\$ 따라서 \$g(x)=2x^2\$ 또는 \$g(x)=-2x^2\$이고, 두 경우 모두 \$f(-1)g(2)=g(-1)g(2)=(\\pm 2)(\\pm 8)=16\$이다. 정답은 ②이다.

```
"NONE"
```

```
{
  "sourceQid": "Q13",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-04",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "곱의 미분법으로 f'g-fg'=2x{g(x)}^2=8x^5을 얻어 g(x)=+-2x^2 결정 후 16 계산",
  "decisiveStep": "f'g-fg' = 2x{g(x)}^2 = 8x^5 소거",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "도함수",
    "l4": "미분법"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "why": "도함수 > 미분법"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "곱의 미분법을 대입해 g'(x) 항을 소거하고 다항식 g(x)의 제곱을 구하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "다항함수",
      "도함수"
    ],
    "goal": [
      "함숫값"
    ],
    "method": [
      "곱의미분법"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q14

- 형식: 객관식  
- 배점: 4.3

### 발문

미분가능한 함수 \$f(x)\$가 모든 실수 \$x,\\ y\$에 대하여 \$f(x+y)=f(x)+f(y)-2xy\$를 만족시키고 \$f'(0)=3\$, \$f'(2a)=-13\$일 때, 상수 \$a\$의 값은?

### 선지

① \$1\$ ② \$2\$ ③ \$3\$ ④ \$5\$ ⑤ \$4\$

### 정답

⑤

### 해설

\$x=y=0\$을 대입하면 \$f(0)=0\$이고, 도함수의 정의에 의해 \$\$f'(x)=\\lim\_{h\\to 0}\\frac{f(x+h)-f(x)}{h}=\\lim\_{h\\to 0}\\left{\\frac{f(h)}{h}-2x\\right}=f'(0)-2x=3-2x\$\$ \$f'(2a)=3-4a=-13\$이므로 \$4a=16\$, 즉 \$a=4\$이다. 정답은 ⑤이다.

```
"NONE"
```

```
{
  "sourceQid": "Q14",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-04",
  "subUnitKey": "H22-M1-04-DERIVATIVE_FUNCTION_DETERMINATION",
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "도함수 정의로 f'(x)=3-2x를 도출해 f'(2a)=3-4a=-13에서 a=4 산출",
  "decisiveStep": "f'(x) = f'(0) - 2x = 3 - 2x",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "도함수",
    "l4": "함수방정식의 미분과 불변식"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_FUNCTIONAL_EQUATION",
    "templateKey": "TPL_FUNCTIONAL_EQUATION_DIFFERENTIAL_INVARIANT",
    "why": "도함수 > 함수방정식의 미분과 불변식 (ACTIVE)"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "함수방정식에서 도함수 정의를 적용해 일차 도함수를 구한 뒤 역산하는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "함수"
    ],
    "goal": [
      "상수"
    ],
    "method": [
      "도함수",
      "미분계수"
    ],
    "condition": [
      "미분가능"
    ]
  },
  "hold": ""
}
```

## Q15

- 형식: 객관식  
- 배점: 4.3

### 발문

다항식 \$x^6+ax^4+b\$를 \$(x-1)^2\$으로 나누었을 때의 나머지가 \$2x+5\$일 때, \$2a+b\$의 값은? (단, \$a,\\ b\$는 상수)

### 선지

① \$2\$ ② \$3\$ ③ \$4\$ ④ \$5\$ ⑤ \$6\$

### 정답

④

### 해설

\$P(x)=x^6+ax^4+b=(x-1)^2Q(x)+2x+5\$라 하면 \$P(1)=7\$, \$P'(1)=2\$이다. \$P'(x)=6x^5+4ax^3\$이므로 \$P'(1)=6+4a=2 \\implies a=-1\$이고, \$P(1)=1-1+b=7 \\implies b=7\$이다. 따라서 \$2a+b=-2+7=5\$이다. 정답은 ④이다.

```
"NONE"
```

```
{
  "sourceQid": "Q15",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-05",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "(x-1)^2 나눗셈 항등식 양변 미분으로 P(1)=7, P'(1)=2를 얻어 a=-1, b=7 및 2a+b=5 계산",
  "decisiveStep": "P(1)=7, P'(1)=2 연립",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "도함수",
    "l4": "미분법"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "why": "도함수 > 미분법"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "완전제곱식으로 나눈 나머지를 원식과 도함수의 x=1 함숫값으로 연결해 푸는 표준 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "다항식"
    ],
    "goal": [
      "값"
    ],
    "method": [
      "도함수",
      "나머지정리"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q16

- 형식: 객관식  
- 배점: 4.5

### 발문

실수 \$m\$에 대하여 직선 \$y=mx\$와 함수 \$f(x)=\\begin{cases}x^2+6x+16&(x\<-2)\\-x+6&(x\\ge \-2)\\end{cases}\$의 그래프가 만나는 점의 개수를 \$g(m)\$이라 하자. 최고차항의 계수가 \$1\$인 이차함수 \$h(x)\$에 대하여 함수 \$g(x)h(x)\$가 실수 전체의 집합에서 연속일 때, \$h(2)\$의 값은?

### 선지

① \$12\$ ② \$8\$ ③ \$10\$ ④ \$15\$ ⑤ \$20\$

### 정답

①

### 해설

\$x\<-2\$에서 \$x^2+(6-m)x+16=0\$이 접할 때 \$D=(6-m)^2-64=0\$에서 \$m=-2\$(\$x=-4\<-2\$) 또는 \$m=14\$(\$x=4\$, 범위 외)이고, 경계 \$(-2,\\ 8)\$을 지나는 기울기는 \$-4\$이다. \$x\\ge \-2\$에서 \$(m+1)x=6\$의 해는 \$m\\le \-4\$ 또는 \$m\>-1\$일 때 \$1\$개 존재한다. 따라서 \$g(m)=\\begin{cases}2&(m\<-2)\\1&(m=-2)\\0&(-2\<m\\le \-1)\\1&(m\>-1)\\end{cases}\$이므로 불연속점은 \$m=-2,\\ \-1\$이다. \$g(x)h(x)\$가 실수 전체에서 연속이려면 \$h(-2)=h(-1)=0\$이어야 하므로 \$h(x)=(x+2)(x+1)\$이고 \$h(2)=4\\cdot 3=12\$이다. 정답은 ①이다.

```
"NONE"
```

```
{
  "sourceQid": "Q16",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-02",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_CONTINUITY",
  "primaryMethod": "기울기 m별 교점 개수 g(m)의 불연속점 m=-2,-1을 구해 h(x)=(x+2)(x+1)로 두고 h(2)=12 산출",
  "decisiveStep": "접선 기울기 m=-2와 평행 경계 m=-1에서 g(m) 불연속점 2개 확정",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 연속",
    "l3": "연속 조건",
    "l4": "구간별 함수"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH",
    "why": "연속 조건 > 구간별 함수"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 5,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "구간별 포물선·직선과 원점 통과 직선의 교점 개수 함수 g(m)을 전 구간 분류한 뒤 곱함수의 연속 조건으로 h(x)를 결정하는 최고난도 문항이다.",
  "level": "상",
  "item4slot": {
    "given": [
      "함수",
      "직선",
      "이차함수"
    ],
    "goal": [
      "함숫값"
    ],
    "method": [
      "연속",
      "판별식"
    ],
    "condition": [
      "연속"
    ]
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q17

- 형식: 객관식  
- 배점: 4.7

### 발문

최고차항의 계수가 \$1\$이고 다음 조건을 만족시키는 모든 삼차함수 \$f(x)\$에 대하여 \$f(2)\$의 최댓값은? (가) \$\\lim\_{x\\to 0}\\dfrac{\|f(x)-2x\|}{x}\$의 값이 존재한다. (나) 모든 실수 \$x\$에 대하여 \$xf(x)\\ge \-2x^3-2x^2\$이다.

### 선지

① \$12\$ ② \$16\$ ③ \$20\$ ④ \$24\$ ⑤ \$28\$

### 정답

③

### 해설

\$f(x)=x^3+ax^2+bx+c\$라 하면 (가)의 좌우극한이 유한하고 일치하려면 \$c=0\$, \$b=2\$여야 하므로 \$f(x)=x^3+ax^2+2x\$이다. (나)에서 \$xf(x)+2x^3+2x^2 \= x^2{x^2+(a+2)x+4}\\ge 0\$이 모든 실수 \$x\$에서 성립하려면 \$D=(a+2)^2-16\\le 0\$, 즉 \$-6\\le a\\le 2\$이다. 따라서 \$f(2)=8+4a+4=12+4a\$의 최댓값은 \$a=2\$일 때 \$20\$이다. 정답은 ③이다.

```
"NONE"
```

```
{
  "sourceQid": "Q17",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-02",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_LIMIT",
  "primaryMethod": "절댓값 극한 존재로 f(x)=x^3+ax^2+2x를 얻고 부등식 x^2{x^2+(a+2)x+4}>=0 판별식으로 a<=2 및 f(2)<=20 도출",
  "decisiveStep": "(가)에서 c=0, b=2 결정 후 (나) 이차식 판별식 (a+2)^2-16<=0 적용",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 극한",
    "l3": "극한의 성질",
    "l4": "미정계수"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LIMIT_PARAMETER_DETERMINATION",
    "templateKey": "TPL_LIMIT_FINITE_CONDITION_PARAMETER",
    "why": "극한의 성질 > 미정계수"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "절댓값 극한 존재 조건으로 상수항과 일차항 계수를 소거한 뒤 사차부등식을 이차식 판별식으로 전환해 최댓값을 구하는 고난도 문항이다.",
  "level": "상",
  "item4slot": {
    "given": [
      "삼차함수",
      "부등식"
    ],
    "goal": [
      "최댓값"
    ],
    "method": [
      "극한",
      "판별식"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q18

- 형식: 객관식  
- 배점: 4.8

### 발문

함수 \$f(x)=\\begin{cases}5-x&(x\>1)\\\\x+a&(x\\le 1)\\end{cases}\$에 대하여 함수 \$g(x)=\\begin{cases}(x^2-x)f(x)&(x\>1)\\\\ (ax+b)f(x)&(x\\le 1)\\end{cases}\$이 \$x=1\$에서 미분가능할 때, 정수 \$a,\\ b\$에 대하여 \$2a+3b\$의 값은?

### 선지

① \$11\$ ② \$13\$ ③ \$15\$ ④ \$17\$ ⑤ \$19\$

### 정답

②

### 해설

\$x=1\$에서 연속이어야 하므로 \$0=(a+b)(1+a)\$이다. 우미분계수는 \$\\left\[(2x-1)(5-x)-(x^2-x)\\right\]_{x=1}=4\$이고, 좌미분계수는 \$\\left\[a(x+a)+(ax+b)\\right\]_{x=1}=a^2+2a+b\$이므로 \$a^2+2a+b=4\$이다. \$a=-1\$이면 \$b=5\$이고, \$a+b=0\$이면 \$a^2+a-4=0\$으로 정수해가 없다. 따라서 \$2a+3b=-2+15=13\$이다. 정답은 ②이다.

```
"NONE"
```

```
{
  "sourceQid": "Q18",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-03",
  "subUnitKey": "H22-M1-03-DIFFERENTIABILITY_CONDITION",
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "x=1 연속식 (a+b)(a+1)=0과 좌우미분계수 일치식 a^2+2a+b=4를 연립해 정수해 a=-1, b=5 결정",
  "decisiveStep": "a+b=0 분기의 정수해 부재를 확인하고 a=-1, b=5 확정",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "미분가능성과 연속",
    "l4": "미분가능 조건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION",
    "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION",
    "why": "미분가능성과 연속 > 미분가능 조건 (ACTIVE)"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "구간별 곱함수의 경계 연속성과 좌우미분계수 일치 조건을 연립하고 정수 조건으로 분기를 걸러내는 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "함수"
    ],
    "goal": [
      "값"
    ],
    "method": [
      "미분가능",
      "연속"
    ],
    "condition": [
      "정수",
      "미분가능"
    ]
  },
  "hold": ""
}
```

## Q19

- 형식: 객관식  
- 배점: 4.9

### 발문

그림과 같이 곡선 \$y=x^2-3\$과 직선 \$y=tx\$(\$t\>0\$)가 제1사분면에서 만나는 점을 \$P\_1\$, 제3사분면에서 만나는 점을 \$P\_2\$라 하자. 점 \$P\_1\$을 지나고 직선 \$y=tx\$에 수직인 직선이 \$y\$축과 만나는 점을 \$Q\_1\$, 점 \$P\_2\$를 지나고 직선 \$y=tx\$에 수직인 직선이 \$y\$축과 만나는 점을 \$Q\_2\$라 할 때, 삼각형 \$OP\_1Q\_1\$의 넓이를 \$S\_1(t)\$, 삼각형 \$OP\_2Q\_2\$의 넓이를 \$S\_2(t)\$라 하자. \$\\lim\_{t\\to 0+}{S\_1(t)-S\_2(t)}\$의 값은? (단, \$O\$는 원점이다.)

### 선지

① \$\\dfrac{1}{2}\$ ② \$\\dfrac{\\sqrt{2}}{2}\$ ③ \$\\sqrt{2}\$ ④ \$\\sqrt{3}\$ ⑤ \$2\$

### 정답

④

### 해설

\$P\_1,\\ P\_2\$의 \$x\$좌표를 \$\\alpha\>0,\\ \\beta\<0\$이라 하면 \$x^2-tx-3=0\$의 두 근이므로 \$\\alpha+\\beta=t\$, \$\\alpha\\beta=-3\$, \$\\alpha-\\beta=\\sqrt{t^2+12}\$이다. 점 \$(u,\\ tu)\$를 지나고 \$y=tx\$에 수직인 직선은 \$y-tu=-\\dfrac{1}{t}(x-u)\$이므로 \$y\$절편은 \$u\\left(t+\\dfrac{1}{t}\\right)\$이다. 따라서 \$S\_1(t)=\\dfrac{1}{2}\\alpha^2\\left(t+\\dfrac{1}{t}\\right)\$, \$S\_2(t)=\\dfrac{1}{2}\\beta^2\\left(t+\\dfrac{1}{t}\\right)\$이고, \$\$S\_1(t)-S\_2(t)=\\frac{1}{2}(\\alpha^2-\\beta^2)\\left(t+\\frac{1}{t}\\right)=\\frac{1}{2}(t^2+1)\\sqrt{t^2+12}\\xrightarrow{t\\to 0+}\\frac{1}{2}\\sqrt{12}=\\sqrt{3}\$\$ 정답은 ④이다.

```
{"figureType": "parabola_secant_perpendicular_triangles", "description": "y=x^2-3과 y=tx 교점 P1, P2 및 수선의 y절편 Q1, Q2", "elements": ["parabola y=x^2-3", "secant y=tx through O meeting at P1, P2", "perpendicular lines at P1, P2 meeting y-axis at Q1, Q2"]}
```

```
{
  "sourceQid": "Q19",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-01",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_LIMIT",
  "primaryMethod": "x^2-tx-3=0의 두 근 차 alpha-beta=sqrt(t^2+12)와 수직선 y절편을 이용해 S1-S2 극한 sqrt(3) 산출",
  "decisiveStep": "(alpha^2-beta^2)(t+1/t) = (t^2+1)sqrt(t^2+12)로 t 약분",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 극한",
    "l3": "함수의 극한",
    "l4": "극한값 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LIMIT_VALUE_CALC",
    "templateKey": null,
    "why": "함수의 극한 > 극한값 계산"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 5,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "이차곡선과 직선의 두 교점 근과 계수, 수직 직선의 y절편, 두 삼각형 넓이의 차 극한을 모두 결합한 최고난도 문항이다.",
  "level": "상",
  "item4slot": {
    "given": [
      "이차함수",
      "직선",
      "삼각형"
    ],
    "goal": [
      "극한"
    ],
    "method": [
      "극한",
      "근과계수의관계"
    ],
    "condition": [
      "양수"
    ]
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q20

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형 1\] 함수 \$f(x)=x^2+4x-1\$에 대하여 도함수의 정의를 이용하여 \$f'(x)\$를 구하는 풀이과정과 답을 서술하시오.

### 선지

없음

### 정답

\$f'(x)=2x+4\$

### 해설

\$\$f'(x)=\\lim\_{h\\to 0}\\frac{f(x+h)-f(x)}{h}=\\lim\_{h\\to 0}\\frac{2xh+h^2+4h}{h}=\\lim\_{h\\to 0}(2x+h+4)=2x+4\$\$

```
"NONE"
```

```
{
  "sourceQid": "Q20",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-04",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "도함수 정의 lim (f(x+h)-f(x))/h에 x^2+4x-1을 대입·약분해 2x+4 도출",
  "decisiveStep": "(2xh+h^2+4h)/h = 2x+h+4 약분",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "도함수",
    "l4": "도함수 계산"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DERIVATIVE_RULE_EVALUATION",
    "templateKey": "TPL_DERIVATIVE_RULE_CALCULATION",
    "why": "도함수 > 도함수 계산"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "이차함수의 도함수를 도함수의 정의 극한식으로 직접 전개하는 서술형 문항이다.",
  "level": "중",
  "item4slot": {
    "given": [
      "이차함수"
    ],
    "goal": [
      "도함수"
    ],
    "method": [
      "도함수",
      "극한"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q21

- 형식: 서답형  
- 배점: 6

### 발문

\[서술형 2\] 두 함수 \$f(x)=x^3-3x^2+3x-5\$와 \$g(x)=2x^2+ax+8\$에 대하여 함수 \$\\dfrac{f(x)}{g(x)}\$가 모든 실수 \$x\$에서 연속이 되도록 하는 정수 \$a\$의 최댓값을 풀이과정과 함께 서술하시오.

### 선지

없음

### 정답

7

### 해설

\$f'(x)=3(x-1)^2\\ge 0\$이므로 \$f(x)\$는 실수 전체에서 증가하며 \$f(x)=0\$은 단 하나의 단순 실근만을 갖는다. \$g(x)\$가 서로 다른 두 실근이나 중근을 가지면 분모가 \$0\$이 되는 점에서 \$\\dfrac{f(x)}{g(x)}\$가 정의되지 않거나 발산하므로 \$g(x)=0\$은 실근을 갖지 않아야 한다. \$\$D \= a^2 \- 4\\cdot 2\\cdot 8 \= a^2 \- 64 \< 0 \\implies \-8 \< a \< 8\$\$ 따라서 정수 \$a\$의 최댓값은 \$7\$이다.

```
"NONE"
```

```
{
  "sourceQid": "Q21",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-02",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_CONTINUITY",
  "primaryMethod": "f'(x)=3(x-1)^2>=0으로 f의 단순실근 유일성을 보이고 g(x) 판별식 a^2-64<0으로 정수 최댓값 7 결정",
  "decisiveStep": "분모 g(x)=0 실근 부재 조건 D=a^2-64<0",
  "rpm": {
    "majorUnit": "함수의 극한과 연속",
    "midUnit": "함수의 연속",
    "l3": "연속 조건",
    "l4": "미정계수"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CONTINUITY_CONDITION",
    "templateKey": null,
    "why": "연속 조건 > 미정계수"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "유리함수의 실수 전체 연속 조건으로부터 분모 이차식의 허근 판별식 조건을 논증해야 하는 서술형 문항이다.",
  "level": "상",
  "item4slot": {
    "given": [
      "삼차함수",
      "이차함수"
    ],
    "goal": [
      "최댓값"
    ],
    "method": [
      "연속",
      "판별식"
    ],
    "condition": [
      "정수",
      "연속"
    ]
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

## Q22

- 형식: 서답형  
- 배점: 9

### 발문

\[서술형 3\] 함수 \$f(x)=x^3+ax^2+bx-b\$에 대하여 다음 물음에 풀이과정과 함께 서술하시오. 22-1. \$\\lim\_{h\\to 0}\\dfrac{f(1-h)-2}{3h}=-1\$임을 이용하여 \$f(1)\$과 \$f'(1)\$의 값을 각각 구하시오. \[4점\] 22-2. 위에서 구한 \$f(1)\$과 \$f'(1)\$을 활용하여 상수 \$a\$와 \$b\$의 값을 구하시오. \[2점\] 22-3. 로피탈 정리를 사용하지 않고, 미분계수의 정의를 이용하여 \$\\lim\_{x\\to 1}\\dfrac{f(2x)-xf(2)}{x-1}\$의 값을 구하시오. \[3점\]

### 선지

없음

### 정답

22-1. \$f(1)=2\$, \$f'(1)=3\$; 22-2. \$a=1\$, \$b=-2\$; 22-3. \$18\$

### 해설

22-1. 극한값이 존재하므로 \$f(1)-2=0 \\implies f(1)=2\$이고, \$-\\dfrac{1}{3}f'(1)=-1 \\implies f'(1)=3\$이다. 22-2. \$f(1)=1+a=2 \\implies a=1\$, \$f'(x)=3x^2+2ax+b\$에서 \$f'(1)=3+2+b=3 \\implies b=-2\$이다. 22-3. \$f(x)=x^3+x^2-2x+2\$이므로 \$f(2)=10\$, \$f'(2)=12+4-2=14\$이다. \$\$\\lim\_{x\\to 1}\\frac{{f(2x)-f(2)}+(1-x)f(2)}{x-1} \= 2f'(2)-f(2) \= 2\\cdot 14 \- 10 \= 18\$\$

```
"NONE"
```

```
{
  "sourceQid": "Q22",
  "variationType": "NUMERIC",
  "standardCourse": "미적분I",
  "courseKey": "H22-M1",
  "curriculum": "2022",
  "standardUnitKey": "H22-M1-03",
  "subUnitKey": null,
  "conceptClusterKey": "CALCULUS_DERIVATIVE",
  "primaryMethod": "0/0 꼴로 f(1)=2, f'(1)=3을 구해 a=1, b=-2를 정한 뒤 분자 식 변형으로 2f'(2)-f(2)=18 계산",
  "decisiveStep": "f(2x)-xf(2) = [f(2x)-f(2)] - (x-1)f(2) 분리",
  "rpm": {
    "majorUnit": "미분",
    "midUnit": "미분계수와 도함수",
    "l3": "미분계수",
    "l4": "정의로 미분계수"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_DERIVATIVE_DEFINITION",
    "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION",
    "why": "미분계수 > 정의로 미분계수"
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "미분계수 극한으로 미정계수를 구한 뒤 치환·분리를 이용해 새로운 미분계수 극한을 계산하는 3단계 서술형 문항이다.",
  "level": "상",
  "item4slot": {
    "given": [
      "삼차함수",
      "극한"
    ],
    "goal": [
      "극한",
      "상수"
    ],
    "method": [
      "미분계수",
      "도함수"
    ],
    "condition": []
  },
  "hold": "BINDING_GAP: high2-math2-calculus1.json의 2022 미적분I 해당 레코드가 MISSING(subUnitKey 미지정) 상태임"
}
```

