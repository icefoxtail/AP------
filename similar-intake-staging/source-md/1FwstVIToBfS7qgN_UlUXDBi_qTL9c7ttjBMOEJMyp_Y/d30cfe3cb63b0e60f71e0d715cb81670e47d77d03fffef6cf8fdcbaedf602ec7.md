

```
{"stem": "19_매산여고_1학기_기말_고1_유사", "sourceArchiveFile": "original/high/h1/1final/19_매산여고_1학기_기말_고1_기출.js", "examFolder": "1final", "grade": "고1", "curriculum": "2015", "questionCount": 23, "totalScore": 100, "generatedAt": "2026-11-24"}
```

## Q01

- 형식: 객관식  
- 배점: 3.6

### 발문

삼차방정식 \$x^3-6x^2+15x-14=0\$의 두 허근을 \$\\alpha, \\beta\$라 할 때, \$\\alpha+\\beta\$의 값은? \[3.6점\]

### 선지

① \$-4\$ ② \$-2\$ ③ \$2\$ ④ \$4\$ ⑤ \$6\$

### 정답

④

### 해설

\$x=2\$를 대입하면 \$8-24+30-14=0\$이므로 \$x-2\$를 인수로 갖는다. \$x^3-6x^2+15x-14=(x-2)(x^2-4x+7)=0\$ \$x^2-4x+7=0\$의 판별식 \$D/4=4-7=-3\<0\$이므로 두 허근 \$\\alpha, \\beta\$는 이 방정식의 근이다. 근과 계수의 관계에 의하여 \$\\alpha+\\beta=4\$이고 정답은 ④이다.

```
{"status": "EXEMPT", "reason": "인수정리로 삼차방정식을 인수분해해 두 허근의 합을 구하는 계산 문항이다."}
```

```
{
  "sourceQid": "1",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-07",
  "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
  "conceptClusterKey": null,
  "primaryMethod": "삼차방정식 $x^3-6x^2+15x-14=0$에서 인수정리로 $x-2$를 찾아 조립제법으로 인수분해한 뒤 이차식 $x^2-4x+7=0$에 근과 계수의 관계를 적용하는 방법",
  "decisiveStep": "$x=2$ 대입으로 인수 $x-2$를 찾고 이차인수 $x^2-4x+7=0$의 두 허근 합을 구하는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "여러 가지 방정식",
    "l3": "삼차·사차방정식",
    "l4": "인수분해형"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "삼차방정식을 인수정리로 인수분해한 뒤 허근을 갖는 이차인수에 근과 계수의 관계를 적용한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "삼차방정식",
        "quote": "삼차방정식 $x^3-6x^2+15x-14=0$"
      }
    ],
    "structure": [
      {
        "term": "허근",
        "quote": "두 허근 $\\alpha, \\beta$"
      }
    ],
    "method": [
      {
        "term": "근과계수의관계",
        "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$",
        "evidenceType": "NAMED",
        "justification": "인수정리로 삼차식을 인수분해한 뒤 이차방정식의 두 허근에 근과 계수의 관계를 적용하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q02

- 형식: 객관식  
- 배점: 3.6

### 발문

연립방정식 \$\\begin{cases}x-3y=a\\x^2+by^2=-4\\end{cases}\$의 한 해가 \$x=1, y=1\$일 때, 나머지 한 해를 \$x=c, y=d\$라 하자. 두 상수 \$a, b\$에 대하여 \$ab+cd\$의 값은? \[3.6점\]

### 선지

① \$12\$ ② \$14\$ ③ \$15\$ ④ \$16\$ ⑤ \$18\$

### 정답

⑤

### 해설

해 \$x=1, y=1\$을 두 식에 대입하면 \$1-3=a \\implies a=-2\$, \$1+b=-4 \\implies b=-5\$이다. 첫째 식 \$x=3y-2\$를 둘째 식 \$x^2-5y^2=-4\$에 대입하면 \$(3y-2)^2-5y^2=-4 \\implies 4y^2-12y+8=0 \\implies (y-1)(y-2)=0\$ 나머지 한 해는 \$y=2, x=4\$이므로 \$(c,d)=(4,2)\$이다. 따라서 \$ab+cd=(-2)(-5)+4\\cdot 2=18\$이고 정답은 ⑤이다.

```
{"status": "EXEMPT", "reason": "연립방정식의 한 해로부터 계수를 구하고 다른 해를 찾는 계산 문항이다."}
```

```
{
  "sourceQid": "2",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-07",
  "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
  "conceptClusterKey": null,
  "primaryMethod": "주어진 근 $(1,1)$을 연립방정식에 대입해 $a=-2, b=-5$를 구하고 $x=3y-2$를 둘째 식에 대입해 나머지 근 $(4,2)$를 찾는 방법",
  "decisiveStep": "한 근 $(1,1)$로 계수 $a=-2, b=-5$를 먼저 결정하고 $x=3y-2$ 대입으로 이차방정식 $(y-1)(y-2)=0$을 푸는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "여러 가지 방정식",
    "l3": "연립방정식",
    "l4": "이차식이 포함된 연립방정식"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "주어진 해로 미정계수를 구한 뒤 일차-이차 연립방정식을 풀어 다른 해를 찾아야 한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "연립방정식",
        "quote": "연립방정식 $\\begin{cases}x-3y=a\\\\x^2+by^2=-4\\end{cases}$"
      }
    ],
    "structure": [
      {
        "term": "이차방정식",
        "quote": "4y^2-12y+8=0"
      }
    ],
    "method": [
      {
        "term": "대입법",
        "quote": "둘째 식 $x^2-5y^2=-4$에 대입하면",
        "evidenceType": "IMPLIED",
        "justification": "주어진 해로 계수를 구한 뒤 일차식을 이차식에 대입하여 다른 해를 구하였다."
      }
    ],
    "parameter": [
      {
        "term": "상수",
        "quote": "두 상수 $a, b$에 대하여"
      }
    ]
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q03

- 형식: 객관식  
- 배점: 3.7

### 발문

연립부등식 \$-x-5\\le 3x+3\<8+2x\$의 해가 \$a\\le x\<b\$일 때, \$a-b\$의 값은? \[3.7점\]

### 선지

① \$-10\$ ② \$-7\$ ③ \$-3\$ ④ \$3\$ ⑤ \$7\$

### 정답

②

### 해설

\$-x-5\\le 3x+3\$에서 \$4x\\ge \-8 \\implies x\\ge \-2\$이다. \$3x+3\<8+2x\$에서 \$x\<5\$이다. 따라서 해는 \$-2\\le x\<5\$이므로 \$a=-2, b=5\$이고 \$a-b=-2-5=-7\$이다. 정답은 ②이다.

```
{"status": "EXEMPT", "reason": "연립일차부등식을 풀어 해의 경계값의 차를 구하는 기본 문항이다."}
```

```
{
  "sourceQid": "3",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-08",
  "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
  "conceptClusterKey": null,
  "primaryMethod": "연립부등식 $-x-5\\le 3x+3<8+2x$를 앞 두 식과 뒤 두 식으로 나누어 풀어 공통 범위 $-2\\le x<5$를 구하는 방법",
  "decisiveStep": "두 일차부등식 $-x-5\\le 3x+3$ ($x\\ge -2$)과 $3x+3<8+2x$ ($x<5$)의 교집합을 구하는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "여러 가지 부등식",
    "l3": "연립일차부등식",
    "l4": "해의 범위"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 1,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "연립일차부등식을 두 부등식으로 분리하여 해의 경계 차를 구하는 기본 문항이다.",
  "level": "하",
  "item4slot": {
    "representation": [
      {
        "term": "연립일차부등식",
        "quote": "연립부등식 $-x-5\\le 3x+3<8+2x$"
      }
    ],
    "structure": [
      {
        "term": "교집합",
        "quote": "$-2\\le x<5$"
      }
    ],
    "method": [
      {
        "term": "일차부등식",
        "quote": "$4x\\ge -8 \\implies x\\ge -2$",
        "evidenceType": "IMPLIED",
        "justification": "연결된 연립부등식을 두 일차부등식으로 나누어 풀어 공통 범위를 구하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q04

- 형식: 객관식  
- 배점: 3.9

### 발문

방정식 \$x^3+1=0\$의 한 허근을 \$\\omega\$라 할 때, \[보기\]에서 옳은 것만을 있는 대로 고른 것은? (단, \$\\overline{\\omega}\$는 \$\\omega\$의 켤레복소수이다.) \[보기\] ㄱ. \$\\omega+\\dfrac{1}{\\omega}=1\$ ㄴ. \$\\omega^2=\\overline{\\omega}\$ ㄷ. \$\\dfrac{\\omega}{\\overline{\\omega}}+\\dfrac{\\overline{\\omega}}{\\omega}=-1\$ ㄹ. \$\\dfrac{\\omega^{10}}{\\omega^2+1}=1\$ \[3.9점\]

### 선지

① ㄱ, ㄷ ② ㄱ, ㄹ ③ ㄴ, ㄹ ④ ㄱ, ㄴ, ㄷ ⑤ ㄴ, ㄷ, ㄹ

### 정답

①

### 해설

\$x^3+1=(x+1)(x^2-x+1)=0\$이므로 \$\\omega^2-\\omega+1=0\$, \$\\omega^3=-1\$, \$\\omega\\overline{\\omega}=1\$이다. ㄱ. \$\\omega^2-\\omega+1=0\$의 양변을 \$\\omega\$로 나누면 \$\\omega+\\dfrac{1}{\\omega}=1\$ (참) ㄴ. \$\\omega^2=\\omega-1=-\\dfrac{1}{\\omega}=-\\overline{\\omega}\\neq\\overline{\\omega}\$ (거짓) ㄷ. \$\\dfrac{\\omega}{\\overline{\\omega}}+\\dfrac{\\overline{\\omega}}{\\omega}=\\omega^2+\\dfrac{1}{\\omega^2}=\\left(\\omega+\\dfrac{1}{\\omega}\\right)^2-2=1^2-2=-1\$ (참) ㄹ. \$\\omega^2+1=\\omega\$, \$\\omega^{10}=(\\omega^3)^3\\omega=-\\omega\$이므로 \$\\dfrac{\\omega^{10}}{\\omega^2+1}=-1\\neq 1\$ (거짓) 따라서 옳은 것은 ㄱ, ㄷ이고 정답은 ①이다.

```
{"status": "EXEMPT", "reason": "삼차방정식 x^3=-1의 허근 성질을 종합 판별하는 합답형 문항이다."}
```

```
{
  "sourceQid": "4",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-04",
  "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
  "conceptClusterKey": null,
  "primaryMethod": "$x^3+1=0$의 허근 $\\omega$의 성질 $\\omega^2-\\omega+1=0$, $\\omega+\\frac{1}{\\omega}=1$, $\\omega\\overline{\\omega}=1$을 이용해 보기 ㄱ~ㄹ의 참·거짓을 판별하는 방법",
  "decisiveStep": "$\\overline{\\omega}=\\frac{1}{\\omega}$와 $\\omega+\\frac{1}{\\omega}=1$을 제곱해 $\\frac{\\omega}{\\overline{\\omega}}+\\frac{\\overline{\\omega}}{\\omega}=\\omega^2+\\frac{1}{\\omega^2}=-1$을 얻는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "복소수",
    "l3": "i의 거듭제곱",
    "l4": "주기성"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "삼차방정식 $x^3=-1$ 허근의 역수·켤레·거듭제곱 주기 성질을 종합적으로 판별해야 하는 고난도 합답형이다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "삼차방정식",
        "quote": "방정식 $x^3+1=0$"
      }
    ],
    "structure": [
      {
        "term": "켤레복소수",
        "quote": "$\\overline{\\omega}$는 $\\omega$의 켤레복소수이다."
      }
    ],
    "method": [
      {
        "term": "거듭제곱",
        "quote": "$\\omega^{10}=(\\omega^3)^3\\omega=-\\omega$",
        "evidenceType": "IMPLIED",
        "justification": "허근의 이차방정식과 켤레근 성질, 거듭제곱 주기성을 이용해 각 보기의 참·거짓을 판별하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q05

- 형식: 객관식  
- 배점: 3.9

### 발문

둘레의 길이가 \$28,\\mathrm{cm}\$인 직사각형 모양의 카드를 만들려고 한다. 카드의 가로의 길이는 세로의 길이의 \$2\$배보다 길고 넓이가 \$40,\\mathrm{cm}^2\$ 이하일 때, 가로의 길이 \$x,\\mathrm{cm}\$의 값의 범위는? \[3.9점\]

### 선지

① \$\\dfrac{28}{3}\<x\\le 10\$ ② \$10\\le x\<12\$ ③ \$10\\le x\<14\$ ④ \$10\<x\<14\$ ⑤ \$\\dfrac{28}{3}\<x\<14\$

### 정답

③

### 해설

가로의 길이가 \$x\$이면 세로의 길이는 \$14-x\$이다. \$14-x\>0\$이고 \$x\>2(14-x)\$이므로 \$\\dfrac{28}{3}\<x\<14\$이다. 넓이 조건에서 \$x(14-x)\\le 40 \\implies x^2-14x+40\\ge 0 \\implies (x-4)(x-10)\\ge 0\$ 즉 \$x\\le 4\$ 또는 \$x\\ge 10\$이다. 두 범위의 공통 부분은 \$10\\le x\<14\$이고 정답은 ③이다.

```
{"status": "EXEMPT", "reason": "직사각형의 둘레와 넓이 조건을 연립이차부등식으로 푸는 문항이다."}
```

```
{
  "sourceQid": "5",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-08",
  "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
  "conceptClusterKey": null,
  "primaryMethod": "둘레가 $28$인 직사각형에서 가로 $x$, 세로 $14-x$를 세우고 길이 조건 $x>2(14-x)$ ($x>\\frac{28}{3}$), $14-x>0$과 넓이 이차부등식 $x(14-x)\\le 40$의 교집합을 구하는 방법",
  "decisiveStep": "길이 조건 $\\frac{28}{3}<x<14$와 넓이 부등식 $(x-4)(x-10)\\ge 0$의 공통 범위 $10\\le x<14$를 구하는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "여러 가지 부등식",
    "l3": "이차부등식",
    "l4": "근의 위치와 해"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "실생활 도형 조건을 일차부등식과 이차부등식의 연립으로 모델링해 경계 포함 여부를 판단한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "직사각형",
        "quote": "직사각형 모양의 카드"
      }
    ],
    "structure": [
      {
        "term": "넓이",
        "quote": "넓이가 $40\\,\\mathrm{cm}^2$ 이하"
      }
    ],
    "method": [
      {
        "term": "이차부등식",
        "quote": "x^2-14x+40\\ge 0",
        "evidenceType": "IMPLIED",
        "justification": "둘레와 가로·세로 조건을 일차부등식으로, 넓이 조건을 이차부등식으로 세워 연립하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q06

- 형식: 객관식  
- 배점: 4

### 발문

두 점 \$A(3,2)\$, \$B(1,8)\$과 직선 \$y=x+1\$ 위의 점 \$P\$에 대하여 \$\\overline{AP}^2+\\overline{BP}^2\$의 값이 최소가 되도록 하는 점 \$P\$의 \$x\$좌표는? \[4.0점\]

### 선지

① \$-3\$ ② \$-1\$ ③ \$1\$ ④ \$2\$ ⑤ \$3\$

### 정답

⑤

### 해설

점 \$P\$의 좌표를 \$(t, t+1)\$이라 하면 \$\\overline{AP}^2=(t-3)^2+(t+1-2)^2=(t-3)^2+(t-1)^2\$ \$\\overline{BP}^2=(t-1)^2+(t+1-8)^2=(t-1)^2+(t-7)^2\$ 따라서 \$\\overline{AP}^2+\\overline{BP}^2=4t^2-24t+60=4(t-3)^2+24\$ 그러므로 \$t=3\$일 때 최소이고, 점 \$P\$의 \$x\$좌표는 \$3\$이므로 정답은 ⑤이다.

```
{"status": "EXEMPT", "reason": "직선 위 동점까지의 거리 제곱합을 완전제곱식으로 최소화하는 문항이다."}
```

```
{
  "sourceQid": "6",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-09",
  "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
  "conceptClusterKey": null,
  "primaryMethod": "직선 $y=x+1$ 위의 점 $P(t,t+1)$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$을 $t$의 이차식 $4t^2-24t+60$으로 정리한 뒤 완전제곱식 $4(t-3)^2+24$로 최솟값 위치를 구하는 방법",
  "decisiveStep": "거리 제곱의 합을 완전제곱식 $4(t-3)^2+24$로 변형하여 최솟값을 만드는 $x$좌표 $t=3$을 구하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "평면좌표",
    "l3": "두 점 사이의 거리",
    "l4": "거리 공식"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "직선 위 점의 매개변수화, 두 거리 제곱합 전개, 완전제곱식 변형까지 계산량이 있는 문항이다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "직선",
        "quote": "직선 $y=x+1$ 위의 점 $P$"
      }
    ],
    "structure": [
      {
        "term": "최솟값",
        "quote": "$\\overline{AP}^2+\\overline{BP}^2$의 값이 최소"
      }
    ],
    "method": [
      {
        "term": "완전제곱식",
        "quote": "4(t-3)^2+24",
        "evidenceType": "IMPLIED",
        "justification": "직선 위의 점을 매개변수로 두고 거리 제곱의 합을 완전제곱식으로 변형하여 최솟값 위치를 구하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q07

- 형식: 객관식  
- 배점: 3.7

### 발문

중심이 \$C(-2,4)\$이고 반지름의 길이가 \$3\$인 원의 방정식은? \[3.7점\]

### 선지

① \$(x+2)^2+(y-4)^2=9\$ ② \$(x-2)^2+(y+4)^2=9\$ ③ \$(x+2)^2+(y-4)^2=3\$ ④ \$(x-2)^2+(y+4)^2=3\$ ⑤ \$(x+4)^2+(y-2)^2=9\$

### 정답

①

### 해설

중심이 \$(-2,4)\$이고 반지름의 길이가 \$3\$인 원의 방정식은 \$(x+2)^2+(y-4)^2=3^2=9\$이다. 따라서 정답은 ①이다.

```
{"status": "EXEMPT", "reason": "중심과 반지름으로 원의 방정식을 세우는 기본 문항이다."}
```

```
{
  "sourceQid": "7",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-11",
  "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
  "conceptClusterKey": null,
  "primaryMethod": "중심이 $C(-2,4)$이고 반지름이 $3$인 원의 방정식을 표준형 $(x-a)^2+(y-b)^2=r^2$에 바로 대입하는 방법",
  "decisiveStep": "중심 $(-2,4)$와 반지름 $3$을 표준형 공식에 대입하여 $(x+2)^2+(y-4)^2=9$를 얻는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "원의 방정식",
    "l3": "원의 방정식",
    "l4": "중심과 반지름"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 1,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "중심과 반지름이 주어진 원의 방정식 표준형을 구하는 단일 단계 기본 문항이다.",
  "level": "하",
  "item4slot": {
    "representation": [
      {
        "term": "표준형",
        "quote": "$(x+2)^2+(y-4)^2=3^2=9$"
      }
    ],
    "structure": [
      {
        "term": "반지름",
        "quote": "반지름의 길이가 $3$인 원"
      }
    ],
    "method": [
      {
        "term": "좌표",
        "quote": "중심이 $(-2,4)$이고",
        "evidenceType": "IMPLIED",
        "justification": "중심 좌표와 반지름을 원의 표준형 방정식 공식에 대입하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q08

- 형식: 객관식  
- 배점: 3.8

### 발문

두 점 \$(1,-3)\$, \$(3,5)\$를 지나는 직선에 대한 설명으로 \[보기\]에서 옳은 것만을 있는 대로 고른 것은? \[3.8점\] \[보기\] ㄱ. \$y\$절편은 \$-7\$이다. ㄴ. 직선 \$y=-4x-7\$과 평행하다. ㄷ. 점 \$(2,4)\$를 지난다.

### 선지

① ㄱ, ㄴ ② ㄱ ③ ㄱ, ㄷ ④ ㄴ, ㄷ ⑤ ㄱ, ㄴ, ㄷ

### 정답

②

### 해설

두 점을 지나는 직선의 기울기는 \$\\dfrac{5-(-3)}{3-1}=4\$이므로 직선의 방정식은 \$y-(-3)=4(x-1)\$, 즉 \$y=4x-7\$이다. ㄱ. \$y\$절편은 \$-7\$이므로 참이다. ㄴ. 기울기가 \$4\\neq \-4\$이므로 평행하지 않다. (거짓) ㄷ. \$x=2\$일 때 \$y=4\\cdot 2-7=1\\neq 4\$이므로 점 \$(2,4)\$를 지나지 않는다. (거짓) 따라서 옳은 것은 ㄱ뿐이고 정답은 ②이다.

```
{"status": "EXEMPT", "reason": "두 점을 지나는 직선의 방정식을 구해 성질을 판별하는 기본 문항이다."}
```

```
{
  "sourceQid": "8",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-10",
  "subUnitKey": "H15-SA-10-LINE_EQUATION",
  "conceptClusterKey": null,
  "primaryMethod": "두 점 $(1,-3), (3,5)$를 지나는 직선의 방정식 $y=4x-7$을 구한 뒤 보기 ㄱ, ㄴ, ㄷ의 $y$절편, 기울기, 지나는 점을 판별하는 방법",
  "decisiveStep": "기울기 $\\frac{5-(-3)}{3-1}=4$로 직선 $y=4x-7$을 세워 각 보기를 대조하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "직선의 방정식",
    "l3": "직선의 방정식",
    "l4": "두 점을 지나는 직선"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "두 점으로 직선의 방정식을 구한 뒤 여러 성질을 확인하는 문항이다.",
  "level": "하",
  "item4slot": {
    "representation": [
      {
        "term": "직선의방정식",
        "quote": "직선의 방정식은 $y-(-3)=4(x-1)$"
      }
    ],
    "structure": [
      {
        "term": "기울기",
        "quote": "직선의 기울기는"
      }
    ],
    "method": [
      {
        "term": "대입법",
        "quote": "$x=2$일 때 $y=4\\cdot 2-7=1\\neq 4$",
        "evidenceType": "IMPLIED",
        "justification": "두 점으로 직선 방정식을 구한 뒤 절편·기울기·좌표 대입으로 보기를 판별하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q09

- 형식: 객관식  
- 배점: 3.7

### 발문

두 점 \$(2,1)\$, \$(-4,a)\$를 지나는 직선 \$l\$이 직선 \$2x+ay=1\$과 서로 수직일 때, 직선 \$l\$과 점 \$(0,2)\$ 사이의 거리는? \[3.7점\]

### 선지

① \$\\dfrac{\\sqrt{65}}{13}\$ ② \$\\dfrac{3\\sqrt{65}}{65}\$ ③ \$\\dfrac{4\\sqrt{65}}{65}\$ ④ \$\\dfrac{2\\sqrt{65}}{13}\$ ⑤ \$\\dfrac{3\\sqrt{65}}{13}\$

### 정답

④

### 해설

\$a=0\$이면 \$2x=1\$과 두 점 \$(2,1),(-4,0)\$의 직선(기울기 \$\\frac{1}{6}\$)은 수직이 아니다. \$a\\neq 0\$일 때 직선 \$l\$의 기울기는 \$\\dfrac{a-1}{-4-2}=\\dfrac{1-a}{6}\$, 직선 \$2x+ay=1\$의 기울기는 \$-\\dfrac{2}{a}\$이다. 수직 조건에서 \$\\dfrac{1-a}{6}\\cdot\\left(-\\dfrac{2}{a}\\right)=-1 \\implies 1-a=3a \\implies a=\\dfrac{1}{4}\$이다. 따라서 직선 \$l\$의 기울기는 \$\\dfrac{1-1/4}{6}=\\dfrac{1}{8}\$이고 방정식은 \$y-1=\\dfrac{1}{8}(x-2)\$, 즉 \$x-8y+6=0\$이다. 점 \$(0,2)\$와 직선 \$l\$ 사이의 거리는 \$\\dfrac{\|0-8\\cdot 2+6\|}{\\sqrt{1^2+(-8)^2}}=\\dfrac{10}{\\sqrt{65}}=\\dfrac{2\\sqrt{65}}{13}\$이고 정답은 ④이다.

```
{"status": "EXEMPT", "reason": "두 직선의 수직 조건으로 미정계수를 구하고 점과 직선 사이의 거리를 계산하는 문항이다."}
```

```
{
  "sourceQid": "9",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-10",
  "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
  "conceptClusterKey": null,
  "primaryMethod": "두 점 $(2,1), (-4,a)$를 지나는 직선 $l$과 $2x+ay=1$의 수직 조건 $\\frac{1-a}{6}\\cdot\\left(-\\frac{2}{a}\\right)=-1$에서 $a=\\frac{1}{4}$을 구하고 점 $(0,2)$까지의 거리를 계산하는 방법",
  "decisiveStep": "$a=0$ 불가능 확인 후 수직 조건으로 $a=\\frac{1}{4}$, 직선 $l: x-8y+6=0$을 얻어 거리 $\\frac{2\\sqrt{65}}{13}$을 구하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "직선의 방정식",
    "l3": "점과 직선 사이의 거리",
    "l4": "거리 공식"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "수직 조건으로 미정계수 $a$를 먼저 구하고 직선 방정식을 세워 점과 직선 사이의 거리 공식을 적용한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "직선",
        "quote": "두 점 $(2,1)$, $(-4,a)$를 지나는 직선 $l$"
      }
    ],
    "structure": [
      {
        "term": "기울기",
        "quote": "직선 $l$의 기울기는"
      }
    ],
    "method": [
      {
        "term": "점과직선사이의거리",
        "quote": "점 $(0,2)$와 직선 $l$ 사이의 거리는",
        "evidenceType": "IMPLIED",
        "justification": "두 직선의 수직 조건으로 $a$를 구해 직선 $l$을 세운 뒤 점과 직선 사이의 거리 공식을 적용하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q10

- 형식: 객관식  
- 배점: 3.7

### 발문

두 직선 \$l: mx+ny+c=0\$, \$l': m'x+n'y+c'=0\$ (\$mn\\neq 0\$, \$m'n'\\neq 0\$)에 대한 설명으로 \[보기\]에서 옳은 것만을 있는 대로 고른 것은? \[3.7점\] \[보기\] ㄱ. \$m=m'\$, \$n=n'\$, \$c\\neq c'\$이면 두 직선 \$l\$과 \$l'\$은 서로 평행하다. ㄴ. 두 직선 \$l\$과 \$l'\$이 서로 평행하면 \$m=m'\$, \$n=n'\$, \$c\\neq c'\$이다. ㄷ. 두 직선 \$l\$과 \$l'\$이 서로 수직일 조건은 \$mm'=nn'\$이다.

### 선지

① ㄱ, ㄴ ② ㄱ, ㄷ ③ ㄱ ④ ㄴ, ㄷ ⑤ ㄱ, ㄴ, ㄷ

### 정답

③

### 해설

ㄱ. \$\\dfrac{m}{m'}=\\dfrac{n}{n'}=1\\neq\\dfrac{c}{c'}\$이므로 두 직선은 서로 평행하다. (참) ㄴ. 반례로 \$x+y+1=0\$과 \$2x+2y+3=0\$은 평행하지만 \$m\\neq m'\$, \$n\\neq n'\$이다. (거짓) ㄷ. 두 직선이 수직일 조건은 \$\\left(-\\dfrac{m}{n}\\right)\\left(-\\dfrac{m'}{n'}\\right)=-1\$, 즉 \$mm'+nn'=0\$이다. (거짓) 따라서 옳은 것은 ㄱ뿐이고 정답은 ③이다.

```
{"status": "EXEMPT", "reason": "일반형 두 직선의 평행 및 수직 조건 명제를 판별하는 개념 문항이다."}
```

```
{
  "sourceQid": "10",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-10",
  "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
  "conceptClusterKey": null,
  "primaryMethod": "일반형 두 직선 $mx+ny+c=0$, $m'x+n'y+c'=0$ ($mn\\neq 0, m'n'\\neq 0$)의 평행 조건과 수직 조건 $mm'+nn'=0$의 필요충분성을 반례로 판별하는 방법",
  "decisiveStep": "ㄴ에서 $x+y+1=0$과 $2x+2y+3=0$처럼 상수배 차이인 평행 반례를 들고, ㄷ에서 수직 조건 부호 $mm'+nn'=0$을 확인하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "직선의 방정식",
    "l3": "두 직선의 위치 관계",
    "l4": "평행"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "일반형 직선의 평행·수직 조건에 대한 명제의 충분·필요조건을 정확히 구분해야 한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "직선",
        "quote": "두 직선 $l: mx+ny+c=0$"
      }
    ],
    "structure": [
      {
        "term": "평행",
        "quote": "서로 평행하다."
      }
    ],
    "method": [
      {
        "term": "계수",
        "quote": "$m\\neq m'$, $n\\neq n'$이다.",
        "evidenceType": "IMPLIED",
        "justification": "일반형 두 직선의 계수 비와 기울기 곱 조건을 비교하여 명제의 참·거짓을 판별하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q11

- 형식: 객관식  
- 배점: 3.8

### 발문

일정한 압력에서 온도가 \$12,^{\\circ}\\mathrm{C}\$일 때 부피가 \$36,\\mathrm{L}\$이고, 온도가 \$24,^{\\circ}\\mathrm{C}\$일 때 부피가 \$38,\\mathrm{L}\$인 어떤 기체가 있다. 온도 \$x,^{\\circ}\\mathrm{C}\$와 부피 \$y,\\mathrm{L}\$ 사이의 관계가 직선으로 나타날 때, 온도가 \$33,^{\\circ}\\mathrm{C}\$인 이 기체의 부피는 몇 \$\\mathrm{L}\$인가? \[3.8점\]

### 선지

① \$38.5\$ ② \$39\$ ③ \$40\$ ④ \$39.5\$ ⑤ \$40.5\$

### 정답

④

### 해설

그래프는 두 점 \$(12, 36)\$, \$(24, 38)\$을 지나는 직선이므로 기울기는 \$\\dfrac{38-36}{24-12}=\\dfrac{1}{6}\$이다. 온도가 \$24,^{\\circ}\\mathrm{C}\$에서 \$33,^{\\circ}\\mathrm{C}\$로 \$9,^{\\circ}\\mathrm{C}\$ 증가할 때 부피는 \$9\\cdot\\dfrac{1}{6}=1.5,\\mathrm{L}\$ 증가한다. 따라서 구하는 부피는 \$38+1.5=39.5,\\mathrm{L}\$이고 정답은 ④이다.

```
{"status": "UNSUPPORTED", "reason": "온도와 부피의 일차함수 직선 그래프 문항으로, 발문에 두 점 좌표와 직선 조건을 명시하여 독립 풀이가 가능하다."}
```

```
{
  "sourceQid": "11",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-10",
  "subUnitKey": "H15-SA-10-LINE_EQUATION",
  "conceptClusterKey": null,
  "primaryMethod": "온도와 부피의 일차함수 그래프가 두 점 $(12, 36), (24, 38)$을 지남을 이용해 기울기 $\\frac{1}{6}$을 구하고 $x=33$일 때의 부피를 계산하는 방법",
  "decisiveStep": "두 점 $(12,36), (24,38)$의 기울기 $\\frac{38-36}{24-12}=\\frac{1}{6}$로 $x=33$일 때의 증가량을 구하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "직선의 방정식",
    "l3": "직선의 방정식",
    "l4": "두 점을 지나는 직선"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 2,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "실생활 일차관계 자료에서 두 점 기울기로 함숫값을 계산한다.",
  "level": "하",
  "item4slot": {
    "representation": [
      {
        "term": "직선",
        "quote": "직선으로 나타날 때"
      }
    ],
    "structure": [
      {
        "term": "기울기",
        "quote": "기울기는 $\\dfrac{38-36}{24-12}=\\dfrac{1}{6}$이다."
      }
    ],
    "method": [
      {
        "term": "좌표",
        "quote": "두 점 $(12, 36)$, $(24, 38)$을 지나는",
        "evidenceType": "IMPLIED",
        "justification": "두 자료 점으로 직선의 기울기를 구해 $x=33$에서의 함숫값을 계산하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q12

- 형식: 객관식  
- 배점: 4

### 발문

원점을 지나는 원이 두 점 \$(-4,-2)\$, \$(0,6)\$을 지날 때, 이 원의 둘레의 길이는? \[4.0점\]

### 선지

① \$10\\pi\$ ② \$8\\pi\$ ③ \$9\\pi\$ ④ \$11\\pi\$ ⑤ \$12\\pi\$

### 정답

①

### 해설

원점을 지나므로 원의 방정식을 \$x^2+y^2+Dx+Ey=0\$이라 두자. \$(0,6)\$을 대입하면 \$36+6E=0 \\implies E=-6\$이다. \$(-4,-2)\$를 대입하면 \$16+4-4D-2(-6)=0 \\implies 32-4D=0 \\implies D=8\$이다. 따라서 \$x^2+8x+y^2-6y=0 \\implies (x+4)^2+(y-3)^2=25\$이므로 반지름은 \$5\$이고 원의 둘레는 \$2\\pi\\cdot 5=10\\pi\$이다. 그러므로 정답은 ①이다.

```
{"status": "EXEMPT", "reason": "세 점을 지나는 원의 방정식을 구해 둘레의 길이를 계산하는 문항이다."}
```

```
{
  "sourceQid": "12",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-11",
  "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
  "conceptClusterKey": null,
  "primaryMethod": "원점을 지나는 원의 일반형 $x^2+y^2+Dx+Ey=0$에 두 점 $(-4,-2), (0,6)$을 대입해 $D=8, E=-6$을 구한 뒤 표준형으로 반지름 $5$를 찾는 방법",
  "decisiveStep": "원점 통과 조건으로 상수항이 $0$임을 이용해 $D=8, E=-6$을 구하고 표준형 $(x+4)^2+(y-3)^2=25$를 만드는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "원의 방정식",
    "l3": "원의 방정식",
    "l4": "일반형에서 원 찾기"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "세 점을 지나는 원의 방정식을 일반형 연립과 표준형 변형으로 구해 원의 둘레를 계산한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "표준형",
        "quote": "(x+4)^2+(y-3)^2=25"
      }
    ],
    "structure": [
      {
        "term": "둘레",
        "quote": "원의 둘레의 길이는?"
      }
    ],
    "method": [
      {
        "term": "완전제곱식",
        "quote": "x^2+8x+y^2-6y=0",
        "evidenceType": "IMPLIED",
        "justification": "세 점을 일반형에 대입해 계수를 구한 뒤 완전제곱식으로 반지름을 구하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q13

- 형식: 객관식  
- 배점: 4.1

### 발문

다음은 점 \$(-1,-5)\$에서 원 \$x^2+y^2=5\$에 그은 두 접선의 기울기를 각각 \$m\_1, m\_2\$라 할 때, \$m\_1m\_2\$의 값을 구하는 과정이다. 이때 \$A+B+C\$의 값은? \[4.1점\]

\[보기\] 점 \$(-1,-5)\$에서 원 \$x^2+y^2=5\$에 그은 접선의 기울기를 \$m\$이라 하면 접선의 방정식은 \$y=m(x+1)-\\boxed{A}\$이다. 이를 원의 방정식에 대입하여 정리하면 \$(m^2+1)x^2+2m(m-5)x+m^2-10m+20=0\$ \$x\$에 대한 이차방정식의 판별식 \$D\$에서 \$\\dfrac{D}{4}=0\$, 즉 \$4m^2+10m-\\boxed{B}=0\$ \$m\$에 대한 이차방정식의 두 근이 \$m\_1, m\_2\$이므로 근과 계수의 관계에 따라 \$m\_1m\_2=\\boxed{C}\$이다.

### 선지

① \$10\$ ② \$15\$ ③ \$20\$ ④ \$25\$ ⑤ \$30\$

### 정답

③

### 해설

점 \$(-1,-5)\$를 지나고 기울기가 \$m\$인 직선은 \$y=m(x+1)-5\$이므로 \$A=5\$이다. 원 \$x^2+y^2=5\$에 대입한 \$(m^2+1)x^2+2m(m-5)x+m^2-10m+20=0\$의 판별식 \$\\dfrac{D}{4}=0\$은 \$m^2(m-5)^2-(m^2+1)(m^2-10m+20)=4m^2+10m-20=0\$ 이므로 \$B=20\$이다. 근과 계수의 관계에 의해 \$m\_1m\_2=\\dfrac{-20}{4}=-5\$이므로 \$C=-5\$이다. 따라서 \$A+B+C=5+20+(-5)=20\$이고 정답은 ③이다.

```
{"status": "EXEMPT", "reason": "원 밖의 점에서 그은 접선의 기울기 곱을 판별식 빈칸 추론으로 구하는 문항이다."}
```

```
{
  "sourceQid": "13",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-11",
  "subUnitKey": "H15-SA-11-TANGENT",
  "conceptClusterKey": null,
  "primaryMethod": "점 $(-1,-5)$를 지나고 기울기가 $m$인 접선 $y=m(x+1)-5$를 원 $x^2+y^2=5$에 대입한 이차방정식의 판별식 $D/4=0$에서 $m$의 이차방정식 $4m^2+10m-20=0$을 유도하는 방법",
  "decisiveStep": "접선 대입식 $(m^2+1)x^2+2m(m-5)x+m^2-10m+20=0$의 판별식 $4m^2+10m-20=0$을 정리해 빈칸 $A, B, C$를 채우는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "원의 방정식",
    "l3": "원의 접선",
    "l4": "기울기가 주어진 접선"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "원 밖의 점에서 그은 두 접선의 기울기 곱을 판별식 전개와 근과 계수의 관계 빈칸 추론으로 구한다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "접선의방정식",
        "quote": "기울기가 $m$인 직선은 $y=m(x+1)-5$"
      }
    ],
    "structure": [
      {
        "term": "판별식",
        "quote": "판별식 $\\dfrac{D}{4}=0$"
      }
    ],
    "method": [
      {
        "term": "근과계수의관계",
        "quote": "근과 계수의 관계에 따라 $m_1m_2=\\boxed{C}$",
        "evidenceType": "NAMED",
        "justification": "원 밖의 점에서의 접선 대입식 판별식과 $m$에 대한 근과 계수의 관계로 $A, B, C$를 구하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q14

- 형식: 객관식  
- 배점: 4.1

### 발문

세 점 \$A(-1,6)\$, \$B(2,3)\$, \$C(5,4)\$에 대하여 선분 \$AB\$를 \$1:2\$로 내분하는 점 \$P\$를 지나고 직선 \$BC\$에 수직인 직선의 방정식이 \$ax+by-5=0\$일 때, 상수 \$a, b\$에 대하여 \$a+b\$의 값은? \[4.1점\]

### 선지

① \$2\$ ② \$4\$ ③ \$3\$ ④ \$5\$ ⑤ \$6\$

### 정답

②

### 해설

선분 \$AB\$를 \$1:2\$로 내분하는 점 \$P\$의 좌표는 \$\\left(\\dfrac{1\\cdot 2+2(-1)}{3}, \\dfrac{1\\cdot 3+2\\cdot 6}{3}\\right)=(0,5)\$이다. 직선 \$BC\$의 기울기는 \$\\dfrac{4-3}{5-2}=\\dfrac{1}{3}\$이므로 이에 수직인 직선의 기울기는 \$-3\$이다. 점 \$P(0,5)\$를 지나고 기울기가 \$-3\$인 직선은 \$y=-3x+5\$, 즉 \$3x+y-5=0\$이다. 따라서 \$a=3, b=1\$이고 \$a+b=4\$이므로 정답은 ②이다.

```
{"status": "EXEMPT", "reason": "내분점을 지나고 주어진 직선에 수직인 직선의 방정식을 구하는 문항이다."}
```

```
{
  "sourceQid": "14",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-10",
  "subUnitKey": "H15-SA-10-LINE_EQUATION",
  "conceptClusterKey": null,
  "primaryMethod": "선분 $AB$의 $1:2$ 내분점 $P(0,5)$를 구하고 직선 $BC$의 기울기 $\\frac{1}{3}$에 수직인 기울기 $-3$으로 직선 $3x+y-5=0$을 세우는 방법",
  "decisiveStep": "내분점 $P(0,5)$와 직선 $BC$에 수직인 기울기 $-3$을 조합해 일반형 $3x+y-5=0$을 구하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "직선의 방정식",
    "l3": "직선의 방정식",
    "l4": "한 점과 기울기"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_POINT_SLOPE",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "선분의 내분점 공식과 두 직선의 수직 조건을 순차적으로 결합한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "선분",
        "quote": "선분 $AB$를 $1:2$로 내분하는 점 $P$"
      }
    ],
    "structure": [
      {
        "term": "기울기",
        "quote": "수직인 직선의 기울기는 $-3$"
      }
    ],
    "method": [
      {
        "term": "비",
        "quote": "$1:2$로 내분하는 점 $P$",
        "evidenceType": "IMPLIED",
        "justification": "내분점 좌표와 수직 직선의 기울기를 구해 직선의 방정식을 세웠다."
      }
    ],
    "parameter": [
      {
        "term": "상수",
        "quote": "상수 $a, b$에 대하여"
      }
    ]
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q15

- 형식: 객관식  
- 배점: 4.3

### 발문

두 점 \$A(4,0)\$, \$B(-1,-3)\$과 원 \$(x-2)^2+(y-1)^2=1\$ 위의 점 \$P\$를 꼭짓점으로 하는 삼각형 \$ABP\$의 무게중심 \$G\$가 나타내는 도형의 방정식은? \[4.3점\]

### 선지

① \$\\left(x-\\dfrac{5}{3}\\right)^2+\\left(y+\\dfrac{2}{3}\\right)^2=\\dfrac{1}{9}\$ ② \$\\left(x-\\dfrac{4}{3}\\right)^2+\\left(y+\\dfrac{2}{3}\\right)^2=\\dfrac{1}{9}\$ ③ \$\\left(x+\\dfrac{5}{3}\\right)^2+\\left(y+\\dfrac{2}{3}\\right)^2=\\dfrac{1}{9}\$ ④ \$\\left(x-\\dfrac{5}{3}\\right)^2+\\left(y-\\dfrac{2}{3}\\right)^2=\\dfrac{1}{9}\$ ⑤ \$\\left(x-\\dfrac{5}{3}\\right)^2+\\left(y+\\dfrac{2}{3}\\right)^2=1\$

### 정답

①

### 해설

점 \$P(u,v)\$, 무게중심 \$G(x,y)\$라 하면 \$x=\\dfrac{4+(-1)+u}{3}=\\dfrac{u+3}{3}\$, \$y=\\dfrac{0+(-3)+v}{3}=\\dfrac{v-3}{3}\$이다. 즉 \$u=3x-3\$, \$v=3y+3\$이고 이를 원의 방정식 \$(u-2)^2+(v-1)^2=1\$에 대입하면 \$(3x-5)^2+(3y+2)^2=1 \\implies \\left(x-\\dfrac{5}{3}\\right)^2+\\left(y+\\dfrac{2}{3}\\right)^2=\\dfrac{1}{9}\$ 따라서 정답은 ①이다.

```
{"status": "EXEMPT", "reason": "원 위의 동점과 두 정점이 이루는 무게중심의 자취 방정식을 구하는 문항이다."}
```

```
{
  "sourceQid": "15",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-11",
  "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
  "conceptClusterKey": null,
  "primaryMethod": "원 $(x-2)^2+(y-1)^2=1$ 위의 점 $P(u,v)$와 무게중심 $G(x,y)$ 사이의 관계식 $u=3x-3, v=3y+3$을 원의 방정식에 대입해 자취의 방정식을 구하는 방법",
  "decisiveStep": "무게중심 식을 $u=3x-3, v=3y+3$으로 정리해 원 $(u-2)^2+(v-1)^2=1$에 대입하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "원의 방정식",
    "l3": "원의 방정식",
    "l4": "중심과 반지름"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "REINTERPRETATION",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "동점과 자취 점 사이의 선형 관계를 역으로 풀어 원의 방정식에 대입하는 자취 문제이다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "무게중심",
        "quote": "무게중심 $G$가 나타내는 도형의 방정식"
      }
    ],
    "structure": [
      {
        "term": "자취",
        "quote": "무게중심 $G$가 나타내는 도형"
      }
    ],
    "method": [
      {
        "term": "대입법",
        "quote": "원의 방정식 $(u-2)^2+(v-1)^2=1$에 대입하면",
        "evidenceType": "IMPLIED",
        "justification": "무게중심 관계식을 원 위의 점 좌표에 대해 풀어 원의 방정식에 대입하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q16

- 형식: 객관식  
- 배점: 4.2

### 발문

실수 \$a, b\$에 대하여 삼차방정식 \$x^3+ax^2-11x+b=0\$의 한 근이 \$2-i\$이고 실근이 \$\\alpha\$일 때, \$a+b+\\alpha\$의 값은? \[4.2점\]

### 선지

① \$12\$ ② \$14\$ ③ \$16\$ ④ \$18\$ ⑤ \$20\$

### 정답

③

### 해설

계수가 실수이므로 \$2-i\$가 근이면 켤레복소수 \$2+i\$도 근이다. 세 근은 \$2-i, 2+i, \\alpha\$이다. 두 근씩의 곱의 합은 \$(2-i)(2+i)+\\alpha{(2-i)+(2+i)}=5+4\\alpha=-11 \\implies \\alpha=-4\$이다. 세 근의 합은 \$(2-i)+(2+i)+(-4)=0=-a \\implies a=0\$이고, 세 근의 곱은 \$(2-i)(2+i)(-4)=-20=-b \\implies b=20\$이다. 따라서 \$a+b+\\alpha=0+20+(-4)=16\$이고 정답은 ③이다.

```
{"status": "EXEMPT", "reason": "실계수 삼차방정식의 켤레근 성질과 근과 계수의 관계를 이용하는 문항이다."}
```

```
{
  "sourceQid": "16",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-04",
  "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
  "conceptClusterKey": null,
  "primaryMethod": "실계수 삼차방정식 $x^3+ax^2-11x+b=0$이 허근 $2-i$를 가지면 켤레근 $2+i$도 근임을 이용해 세 근과 계수의 관계 3개 식을 연립하는 방법",
  "decisiveStep": "켤레근 $2+i$와 실근 $\\alpha$를 두 개씩 곱한 합 $5+4\\alpha=-11$로 먼저 $\\alpha=-4$를 구하는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "이차방정식",
    "l3": "복소수 근",
    "l4": "계수 조건"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": null,
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "실계수 방정식의 켤레근 성질과 삼차방정식의 세 근과 계수의 관계 세 식을 순차적으로 풀어야 한다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "삼차방정식",
        "quote": "삼차방정식 $x^3+ax^2-11x+b=0$"
      }
    ],
    "structure": [
      {
        "term": "켤레복소수",
        "quote": "켤레복소수 $2+i$도 근이다."
      }
    ],
    "method": [
      {
        "term": "근과계수의관계",
        "quote": "두 근씩의 곱의 합은",
        "evidenceType": "IMPLIED",
        "justification": "실계수 삼차방정식의 켤레근 성질과 근과 계수의 관계 세 식을 연립하여 풀었다."
      }
    ],
    "parameter": [
      {
        "term": "실수",
        "quote": "실수 $a, b$에 대하여"
      }
    ]
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q17

- 형식: 객관식  
- 배점: 4.5

### 발문

세 점 \$O(0,0), A(4,16), B(12,6)\$을 꼭짓점으로 하는 \$\\triangle OAB\$의 내부에 \$\\triangle PBA, \\triangle PAO, \\triangle POB\$의 넓이의 비가 \$1:2:3\$이 되도록 점 \$P\$를 잡았다. 선분 \$AP\$의 연장선이 변 \$OB\$와 만나는 점을 \$C\$, 선분 \$BP\$의 연장선이 변 \$OA\$와 만나는 점을 \$D\$라 하고 점 \$P\$의 좌표를 \$(a,b)\$라 할 때, \$b-a\$의 값은? \[4.5점\]

### 선지

① \$2\$ ② \$4\$ ③ \$6\$ ④ \$8\$ ⑤ \$10\$

### 정답

②

### 해설

\$\\triangle OAB\$의 넓이를 \$S\$라 하면 \$\[PBA\]=\\dfrac{S}{6}, \[PAO\]=\\dfrac{S}{3}, \[POB\]=\\dfrac{S}{2}\$이다. \$\\dfrac{\[POB\]}{\[AOB\]}=\\dfrac{PC}{AC}=\\dfrac{1}{2}\$이므로 \$P\$는 \$AC\$의 중점이고, \$\\dfrac{\[PAO\]}{\[AOB\]}=\\dfrac{PD}{BD}=\\dfrac{1}{3}\$이므로 \$BP:PD=2:1\$이다. \$C(12t, 6t)\$, \$D(4s, 16s)\$라 두면 \$P=\\dfrac{A+C}{2}=(2+6t, 8+3t)\$이면서 \$P=\\dfrac{B+2D}{3}=\\left(4+\\dfrac{8}{3}s, 2+\\dfrac{32}{3}s\\right)\$이다. 연립하면 \$6+18t=12+8s \\implies 9t-4s=3\$이고 \$24+9t=6+32s \\implies 9t-32s=-18\$이므로 \$28s=21 \\implies s=\\dfrac{3}{4}, t=\\dfrac{2}{3}\$이다. 따라서 \$P=(6,10)\$이고 \$b-a=10-6=4\$이므로 정답은 ②이다.

```
{"status": "UNSUPPORTED", "reason": "삼각형 내부 점 P와 연장선 교점 C, D를 나타내는 체바형 넓이 비 그림으로, 발문에 꼭짓점 좌표와 넓이 비가 모두 주어져 독립 풀이가 가능하다."}
```

```
{
  "sourceQid": "17",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-09",
  "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
  "conceptClusterKey": null,
  "primaryMethod": "세 내부 삼각형 넓이 비 $1:2:3$에서 연장선 교점 $C, D$의 내분비($AP=PC$, $BP:PD=2:1$)를 구하고 $C(12t,6t), D(4s,16s)$로 점 $P$의 좌표를 연립하는 방법",
  "decisiveStep": "넓이 비 $\\frac{[POB]}{[AOB]}=\\frac{1}{2}$, $\\frac{[PAO]}{[AOB]}=\\frac{1}{3}$을 선분 비 $AP=PC$, $BP:PD=2:1$로 바꾸어 연립방정식을 세우는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "평면좌표",
    "l3": "삼각형의 무게중심",
    "l4": "좌표 도형 활용"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "REINTERPRETATION",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "삼각형 내부 점의 넓이 비를 메넬라오스형 연장선 내분비로 전환하고 두 직선 위의 점 매개변수를 연립해야 한다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "삼각형",
        "quote": "$\\triangle OAB$의 내부에"
      }
    ],
    "structure": [
      {
        "term": "넓이",
        "quote": "넓이의 비가 $1:2:3$"
      }
    ],
    "method": [
      {
        "term": "비",
        "quote": "$BP:PD=2:1$이다.",
        "evidenceType": "IMPLIED",
        "justification": "넓이 비로부터 연장선 교점에서의 중점 및 내분비를 구하고 좌표 연립으로 점 $P$를 찾았다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q18

- 형식: 객관식  
- 배점: 4.4

### 발문

점 \$P(9,6)\$에서 원 \$(x-1)^2+y^2=20\$에 그은 두 접선의 접점을 각각 \$A, B\$라 할 때, 삼각형 \$PAB\$의 넓이는? \[4.4점\]

### 선지

① \$16\$ ② \$24\$ ③ \$28\$ ④ \$30\$ ⑤ \$32\$

### 정답

⑤

### 해설

원의 중심은 \$C(1,0)\$, 반지름은 \$\\overline{CA}=2\\sqrt{5}\$이고 \$\\overline{CP}=\\sqrt{(9-1)^2+6^2}=10\$이다. 현 \$AB\$의 중점을 \$M\$이라 하면 \$CM\\perp AB\$이고 \$\\triangle CMA\\sim\\triangle CAP\$이므로 \$\\overline{CM}=\\dfrac{\\overline{CA}^2}{\\overline{CP}}=\\dfrac{20}{10}=2\$이다. 따라서 \$\\overline{PM}=10-2=8\$이고 \$\\overline{AM}=\\sqrt{\\overline{CA}^2-\\overline{CM}^2}=\\sqrt{20-4}=4\$, 즉 \$\\overline{AB}=8\$이다. 그러므로 \$\\triangle PAB=\\dfrac{1}{2}\\cdot 8\\cdot 8=32\$이고 정답은 ⑤이다.

```
{"status": "UNSUPPORTED", "reason": "원 밖의 점에서 그은 두 접선과 두 접점을 잇는 현이 이루는 삼각형을 나타내는 그림으로, 발문에 점 P와 원의 식이 모두 주어져 독립 풀이가 가능하다."}
```

```
{
  "sourceQid": "18",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-11",
  "subUnitKey": "H15-SA-11-TANGENT",
  "conceptClusterKey": null,
  "primaryMethod": "원 밖의 점 $P(9,6)$에서 원 $(x-1)^2+y^2=20$에 그은 두 접점 $A, B$에 대해 직각삼각형 $CPA$의 닮음 $\\triangle CMA\\sim\\triangle CAP$로 $\\overline{CM}=2, \\overline{PM}=8, \\overline{AB}=8$을 구하는 방법",
  "decisiveStep": "직각삼각형 닮음 $\\overline{CM}=\\frac{\\overline{CA}^2}{\\overline{CP}}=\\frac{20}{10}=2$로 현까지의 거리를 구해 넓이를 계산하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "원의 방정식",
    "l3": "원의 접선",
    "l4": "기울기가 주어진 접선"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "접점 현의 수직이등분 성질과 직각삼각형 닮음(사영정리)을 결합해 극선 삼각형 넓이를 구한다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "접선",
        "quote": "두 접선의 접점을 각각 $A, B$"
      }
    ],
    "structure": [
      {
        "term": "넓이",
        "quote": "삼각형 $PAB$의 넓이는?"
      }
    ],
    "method": [
      {
        "term": "닮음",
        "quote": "$\\triangle CMA\\sim\\triangle CAP$이므로",
        "evidenceType": "IMPLIED",
        "justification": "중심·접점·외부점이 이루는 직각삼각형의 닮음으로 현의 길이와 높이를 구하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q19

- 형식: 서답형  
- 배점: 4

### 발문

함수 \$y=mx^2+9\$의 그래프가 함수 \$y=-2x^2+2(m+2)x\$의 그래프보다 항상 위쪽에 있을 때, 실수 \$m\$의 값의 범위를 구하시오. \[4점\]

### 선지

없음

### 정답

\$-2\\le m\<7\$

### 해설

모든 실수 \$x\$에 대하여 \$mx^2+9\>-2x^2+2(m+2)x\$, 즉 \$(m+2)x^2-2(m+2)x+9\>0\$이 성립해야 한다. (1) \$m=-2\$일 때: \$9\>0\$이므로 항상 성립한다. (2) \$m\<-2\$일 때: 위로 볼록하므로 항상 양수일 수 없다. (3) \$m\>-2\$일 때: \$(m+2)(x-1)^2+7-m\>0\$의 최솟값 \$7-m\>0 \\implies m\<7\$이다. 따라서 구하는 실수 \$m\$의 범위는 \$-2\\le m\<7\$이다.

```
{"status": "EXEMPT", "reason": "두 이차함수의 상하 위치 조건을 부등식 분기로 푸는 단답형 문항이다."}
```

```
{
  "sourceQid": "단답형 1",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-08",
  "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
  "conceptClusterKey": null,
  "primaryMethod": "두 그래프의 높이 차 $D(x)=(m+2)x^2-2(m+2)x+9>0$에서 이차항 계수 $m+2=0$ ($9>0$, 성립)과 $m+2>0$의 판별식 조건을 함께 고려하는 방법",
  "decisiveStep": "최고차항 계수가 $0$이 되는 $m=-2$일 때 $D(x)=9>0$이 항상 성립함을 놓치지 않고 $m+2>0$ 범위와 합치는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "여러 가지 부등식",
    "l3": "이차부등식",
    "l4": "그래프를 이용한 해"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "CASE_BRANCH",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "두 이차함수의 상하 위치 조건에서 최고차항 계수 소거 경계 $m=-2$를 별도로 판정해야 한다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "이차함수",
        "quote": "함수 $y=mx^2+9$의 그래프"
      }
    ],
    "structure": [
      {
        "term": "최고차항",
        "quote": "위로 볼록하므로"
      }
    ],
    "method": [
      {
        "term": "완전제곱식",
        "quote": "$(m+2)(x-1)^2+7-m>0$",
        "evidenceType": "IMPLIED",
        "justification": "두 함수의 차를 완전제곱식으로 정리한 뒤 $m+2$의 부호에 따라 경우를 나누어 풀었다."
      }
    ],
    "parameter": [
      {
        "term": "실수",
        "quote": "실수 $m$의 값의 범위"
      }
    ]
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q20

- 형식: 서답형  
- 배점: 4

### 발문

두 점 \$A(a,-4)\$, \$B(4,b)\$에 대하여 선분 \$AB\$의 \$B\$ 쪽 연장선 위의 점 \$C(10,2)\$가 \$2\\overline{AB}=\\overline{BC}\$를 만족시킬 때, \$b-a\$의 값을 구하시오. (단, \$0\<a\<4\$) \[4점\]

### 선지

없음

### 정답

\$-3\$

### 해설

점 \$C(10,2)\$가 선분 \$AB\$의 \$B\$ 쪽 연장선 위에 있고 \$\\overline{AB}:\\overline{BC}=1:2\$이므로 점 \$B\$는 선분 \$AC\$를 \$1:2\$로 내분하는 점이다. \$4=\\dfrac{1\\cdot 10+2\\cdot a}{1+2} \\implies 12=10+2a \\implies a=1\$ (\$0\<1\<4\$ 만족) \$b=\\dfrac{1\\cdot 2+2(-4)}{1+2}=\\dfrac{-6}{3}=-2\$ 따라서 \$b-a=-2-1=-3\$이다.

```
{"status": "EXEMPT", "reason": "선분의 연장선 위 길이 비를 내분점 공식으로 푸는 단답형 문항이다."}
```

```
{
  "sourceQid": "단답형 2",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-09",
  "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
  "conceptClusterKey": null,
  "primaryMethod": "선분 $AB$의 연장선 위에 점 $C(6,2)$? 아니 $C(10,2)$가 있고 $2\\overline{AB}=\\overline{BC}$임과 $0<a<4$를 이용해 $C$가 $AB$를 $3:1$로 외분함을 적용하는 방법",
  "decisiveStep": "순서 $A-B-C$에서 $B$가 선분 $AC$를 $1:2$로 내분함을 이용해 $a=1, b=-2$를 구하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "평면좌표",
    "l3": "선분의 내분·외분",
    "l4": "외분점"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "연장선 위의 선분 길이 비를 내분점 공식으로 전환하여 두 점 좌표를 구한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "선분",
        "quote": "선분 $AB$의 $B$ 쪽 연장선"
      }
    ],
    "structure": [
      {
        "term": "좌표",
        "quote": "점 $C(10,2)$"
      }
    ],
    "method": [
      {
        "term": "비",
        "quote": "$\\overline{AB}:\\overline{BC}=1:2$",
        "evidenceType": "IMPLIED",
        "justification": "연장선 위 길이 비를 선분 $AC$의 $1:2$ 내분점 공식으로 적용하여 $a, b$를 구하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q21

- 형식: 서답형  
- 배점: 7

### 발문

연립부등식 \$\\begin{cases}3\|x-4\|\\le\\sqrt{x^2+2x+1}+4\\x^2-10x+16\\le 0\\\|x-a\|\<4\\end{cases}\$를 만족시키는 정수 \$x\$가 \$3\$개일 때, 실수 \$a\$의 값의 범위를 구하는 풀이 과정과 답을 서술하시오. \[7점\]

### 선지

없음

### 정답

\$0\<a\\le 1\$ 또는 \$9\\le a\<10\$

### 해설

둘째 부등식은 \$(x-2)(x-8)\\le 0\$이므로 \$2\\le x\\le 8\$이다. 이 범위에서 \$x+1\>0\$이므로 \$\\sqrt{x^2+2x+1}=x+1\$이고 첫째 부등식은 \$3\|x-4\|\\le x+5\$이다. \$x=2\$에서 \$6\\le 7\$, \$x=8\$에서 \$12\\le 13\$으로 모두 성립하므로 첫 두 부등식을 만족하는 정수는 \$2, 3, 4, 5, 6, 7, 8\$의 \$7\$개이다. 셋째 부등식 \$\|x-a\|\<4\$는 길이가 \$8\$인 열린구간 \$(a-4, a+4)\$이므로 정수가 정확히 \$3\$개 포함되려면 양 끝에서 선택되어야 한다. (1) \${2,3,4}\$만 포함될 때: \$\|4-a\|\<4\$ (\$0\<a\<8\$)이고 \$\|5-a\|\\ge 4\$ (\$a\\le 1\$ 또는 \$a\\ge 9\$)이므로 \$0\<a\\le 1\$이다. (2) \${6,7,8}\$만 포함될 때: \$\|6-a\|\<4\$ (\$2\<a\<10\$)이고 \$\|5-a\|\\ge 4\$ (\$a\\le 1\$ 또는 \$a\\ge 9\$)이므로 \$9\\le a\<10\$이다. 따라서 \$0\<a\\le 1\$ 또는 \$9\\le a\<10\$이다.

```
{"status": "EXEMPT", "reason": "세 부등식 연립과 열린구간 절댓값 부등식의 정수해 3개 조건을 푸는 서술형 문항이다."}
```

```
{
  "sourceQid": "서술형 3",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-08",
  "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
  "conceptClusterKey": null,
  "primaryMethod": "첫 두 부등식의 교집합 정수 $\\{2,3,4,5,6,7,8\\}$과 길이 $8$인 열린구간 $a-4<x<a+4$가 정확히 $3$개의 정수만 포함할 두 끝 경우($\\{2,3,4\\}$ 또는 $\\{6,7,8\\}$)를 분기하는 방법",
  "decisiveStep": "길이 $8$인 열린구간 $|x-a|<4$는 가운데 정수 $3$개만 고를 수 없고 양 끝 $\\{2,3,4\\}$ ($0<a\\le 1$) 또는 $\\{6,7,8\\}$ ($9\\le a<10$)만 가능함을 논증하는 단계",
  "rpm": {
    "majorUnit": "방정식과 부등식",
    "midUnit": "여러 가지 부등식",
    "l3": "연립일차부등식",
    "l4": "정수해"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "CASE_BRANCH",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "세 부등식 연립 후 길이 8인 열린구간의 정수 3개 포함 조건을 양 끝 경계 분기로 엄밀히 풀어야 한다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "연립부등식",
        "quote": "연립부등식 $\\begin{cases}3|x-4|\\le\\sqrt{x^2+2x+1}+4\\\\x^2-10x+16\\le 0\\\\|x-a|<4\\end{cases}$"
      }
    ],
    "structure": [
      {
        "term": "정수",
        "quote": "정수 $x$가 $3$개일 때"
      }
    ],
    "method": [
      {
        "term": "절댓값부등식",
        "quote": "셋째 부등식 $|x-a|<4$는",
        "evidenceType": "IMPLIED",
        "justification": "첫 두 부등식의 정수해에서 길이 8인 열린구간 절댓값 부등식이 3개만 포함할 양 끝 경우를 분기하였다."
      }
    ],
    "parameter": [
      {
        "term": "실수",
        "quote": "실수 $a$의 값의 범위"
      }
    ]
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q22

- 형식: 서답형  
- 배점: 7

### 발문

세 점 \$O(0,0), A(-8,6), B(4,12)\$를 꼭짓점으로 하는 삼각형 \$OAB\$가 있다. 점 \$O\$에서 변 \$AB\$에 내린 수선의 발을 \$H\$라 할 때, 삼각형 \$OAH\$의 넓이를 구하는 풀이 과정과 답을 서술하시오. \[7점\]

### 선지

없음

### 정답

\$20\$

### 해설

직선 \$AB\$의 기울기는 \$\\dfrac{12-6}{4-(-8)}=\\dfrac{1}{2}\$이므로 방정식은 \$y-6=\\dfrac{1}{2}(x+8)\$, 즉 \$x-2y+20=0\$이다. 수선 \$OH\$는 \$AB\$에 수직이고 원점을 지나므로 \$y=-2x\$이다. 두 직선을 연립하면 \$x-2(-2x)+20=0 \\implies 5x=-20 \\implies x=-4, y=8\$이므로 \$H(-4,8)\$이다. \$\\overline{AH}=\\sqrt{(-4-(-8))^2+(8-6)^2}=\\sqrt{16+4}=2\\sqrt{5}\$, \$\\overline{OH}=\\sqrt{(-4)^2+8^2}=\\sqrt{16+64}=4\\sqrt{5}\$ 따라서 \$\\triangle OAH=\\dfrac{1}{2}\\cdot\\overline{AH}\\cdot\\overline{OH}=\\dfrac{1}{2}\\cdot 2\\sqrt{5}\\cdot 4\\sqrt{5}=20\$이다.

```
{"status": "UNSUPPORTED", "reason": "좌표평면 위 삼각형 OAB와 변 AB에 내린 수선의 발 H를 나타내는 그림으로, 발문에 O, A, B 좌표가 주어져 독립 풀이가 가능하다."}
```

```
{
  "sourceQid": "서술형 4",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-09",
  "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
  "conceptClusterKey": null,
  "primaryMethod": "직선 $AB: x-2y+20=0$과 원점 $O$에서 내린 수선 $OH: y=-2x$를 연립해 수선의 발 $H(-4,8)$을 구하고 직각삼각형 $OAH$의 넓이를 계산하는 방법",
  "decisiveStep": "직선 $AB$와 수직인 직선 $OH: y=-2x$의 교점 $H(-4,8)$을 구해 두 직각변 $\\overline{AH}, \\overline{OH}$ 길이를 계산하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "평면좌표",
    "l3": "삼각형의 무게중심",
    "l4": "좌표 도형 활용"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "SEQUENTIAL",
  "difficultyBucket": 4,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "두 점 직선 방정식, 수선 방정식과 교점 구하기, 두 점 거리 및 직각삼각형 넓이 계산을 연속 수행한다.",
  "level": "상",
  "item4slot": {
    "representation": [
      {
        "term": "삼각형",
        "quote": "삼각형 $OAH$의 넓이를"
      }
    ],
    "structure": [
      {
        "term": "직각삼각형",
        "quote": "점 $O$에서 변 $AB$에 내린 수선의 발"
      }
    ],
    "method": [
      {
        "term": "연립일차방정식",
        "quote": "두 직선을 연립하면",
        "evidenceType": "IMPLIED",
        "justification": "직선 $AB$와 수선 $OH$를 연립해 수선의 발 $H$의 좌표를 구하고 넓이를 계산하였다."
      }
    ],
    "parameter": []
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

## Q23

- 형식: 서답형  
- 배점: 7

### 발문

원 \$x^2+y^2-8=0\$과 직선 \$y=-x+k\$가 서로 다른 두 점에서 만날 때, 상수 \$k\$의 값의 범위를 구하는 과정을 자세히 서술하시오. \[7점\]

### 선지

없음

### 정답

\$-4\<k\<4\$

### 해설

원 \$x^2+y^2=8\$의 중심은 \$(0,0)\$, 반지름의 길이는 \$r=2\\sqrt{2}\$이다. 중심 \$(0,0)\$에서 직선 \$x+y-k=0\$까지의 거리 \$d\$는 \$d=\\dfrac{\|k\|}{\\sqrt{1^2+1^2}}=\\dfrac{\|k\|}{\\sqrt{2}}\$이다. 서로 다른 두 점에서 만나려면 \$d\<r\$이어야 하므로 \$\\dfrac{\|k\|}{\\sqrt{2}}\<2\\sqrt{2} \\implies \|k\|\<4\$, 즉 \$-4\<k\<4\$이다.

```
{"status": "EXEMPT", "reason": "원과 직선이 서로 다른 두 점에서 만날 거리 조건을 푸는 서술형 문항이다."}
```

```
{
  "sourceQid": "서술형 5",
  "variationType": "NUMERIC",
  "standardCourse": "수학(상)",
  "courseKey": null,
  "curriculum": "2015",
  "standardUnitKey": "H15-SA-11",
  "subUnitKey": "H15-SA-11-INTERSECTION",
  "conceptClusterKey": null,
  "primaryMethod": "원 $x^2+y^2=8$의 중심 $(0,0)$에서 직선 $x+y-k=0$까지의 거리 $\\frac{|k|}{\\sqrt{2}}$가 반지름 $2\\sqrt{2}$보다 작다는 부등식을 푸는 방법",
  "decisiveStep": "서로 다른 두 점에서 만날 조건 $d<r$, 즉 $\\frac{|k|}{\\sqrt{2}}<2\\sqrt{2}$를 풀어 $-4<k<4$를 구하는 단계",
  "rpm": {
    "majorUnit": "도형의 방정식",
    "midUnit": "원의 방정식",
    "l3": "원과 직선",
    "l4": "교점 개수"
  },
  "ptTplCandidate": {
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "why": "high1.json(2015 수학(상)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
  },
  "crossConceptKeys": [],
  "conditionKeys": [],
  "integrationPattern": "NONE",
  "difficultyBucket": 3,
  "difficultyConfidence": "high",
  "difficultyBoundaryFlag": "NONE",
  "difficultyReason": "원과 직선이 서로 다른 두 점에서 만날 조건 $d<r$을 거리 공식과 절댓값 부등식으로 서술한다.",
  "level": "중",
  "item4slot": {
    "representation": [
      {
        "term": "교점",
        "quote": "서로 다른 두 점에서 만날 때"
      }
    ],
    "structure": [
      {
        "term": "반지름",
        "quote": "반지름의 길이는 $r=2\\sqrt{2}$"
      }
    ],
    "method": [
      {
        "term": "점과직선사이의거리",
        "quote": "중심 $(0,0)$에서 직선 $x+y-k=0$까지의 거리 $d$",
        "evidenceType": "IMPLIED",
        "justification": "중심과 직선 사이의 거리가 반지름보다 작다는 조건으로 $k$의 범위를 구하였다."
      }
    ],
    "parameter": [
      {
        "term": "상수",
        "quote": "상수 $k$의 값의 범위"
      }
    ]
  },
  "hold": "high1.json에 courseKey, conceptClusterKey 표가 없어 null로 비우고 사유를 기록함."
}
```

