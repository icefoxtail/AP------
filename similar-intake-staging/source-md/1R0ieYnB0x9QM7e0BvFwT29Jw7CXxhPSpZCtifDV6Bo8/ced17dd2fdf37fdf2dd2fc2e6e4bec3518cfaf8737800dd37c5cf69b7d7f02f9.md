

```
{"stem": "21_제일고_1학기_기말_고1_유사", "sourceArchiveFile": "original/high/h1/1final/21_제일고_1학기_기말_고1_기출.js", "examFolder": "1final", "grade": "고1", "curriculum": "2015", "questionCount": 22, "totalScore": 100, "generatedAt": "2026-11-22"}
```

## Q01

- 형식: 객관식  
- 배점: 3.8

### 발문

연립일차부등식 \$x-2\\le 2x-4\<-3x+11\$을 만족시키는 정수 \$x\$의 값은? \[3.8점\]

### 선지

① \$2\$ ② \$1\$ ③ \$3\$ ④ \$4\$ ⑤ \$5\$

### 정답

①

### 해설

주어진 연립일차부등식은 \$\\begin{cases} x-2 \\le 2x-4 \\ 2x-4 \< \-3x+11 \\end{cases}\$이다. 첫째 부등식: \$x \\ge 2\$ 둘째 부등식: \$5x \< 15 \\implies x \< 3\$ 따라서 공통 범위는 \$2 \\le x \< 3\$이므로 정수 \$x\$의 값은 \$2\$이다.

```
"NONE"
```

```
{"sourceQid": "1", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-08", "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY", "conceptClusterKey": null, "primaryMethod": "$A\\le B<C$ 꼴의 연립일차부등식을 두 부등식으로 분리해 $2\\le x<3$을 구한다.", "decisiveStep": "$x\\ge 2$와 $x<3$의 교집합 $2\\le x<3$에서 유일한 정수 $2$를 찾는다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "여러 가지 부등식", "l3": "연립일차부등식", "l4": "연립일차부등식의 풀이"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-08-SYSTEM_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "연립일차부등식을 두 식의 연립으로 분리해 정수해를 바로 구하는 1단계 문항이다.", "level": "하", "item4slot": {"object": [{"term": "연립일차부등식", "quote": "연립일차부등식 $x-2\\le 2x-4<-3x+11$"}, {"term": "정수", "quote": "정수 $x$"}], "condition": [], "method": [{"term": "연립일차부등식", "quote": "주어진 연립일차부등식은", "evidenceType": "IMPLIED", "justification": "연립일차부등식을 두 부등식으로 나누어 푼다."}], "goal": [{"term": "값", "quote": "정수 $x$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q02

- 형식: 객관식  
- 배점: 3.8

### 발문

두 점 \$A(2,-1)\$, \$B(6,a)\$ 사이의 거리가 \$5\$가 되도록 하는 모든 실수 \$a\$의 값의 곱은? \[3.8점\]

### 선지

① \$-10\$ ② \$-8\$ ③ \$-6\$ ④ \$-4\$ ⑤ \$-2\$

### 정답

②

### 해설

두 점 \$A(2,-1)\$, \$B(6,a)\$ 사이의 거리가 \$5\$이므로 \$\\sqrt{(6-2)^2 \+ (a+1)^2} \= 5\$ \$16 \+ (a+1)^2 \= 25 \\implies (a+1)^2 \= 9\$ 따라서 \$a+1 \= 3\$ 또는 \$a+1 \= \-3\$이므로 \$a=2\$ 또는 \$a=-4\$이다. 그러므로 모든 실수 \$a\$의 값의 곱은 \$2\\cdot(-4) \= \-8\$이다.

```
"NONE"
```

```
{"sourceQid": "2", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-09", "subUnitKey": "H15-SA-09-COORDINATE_METRIC", "conceptClusterKey": null, "primaryMethod": "두 점 사이의 거리 공식 $16+(a+1)^2=25$를 풀어 $a=2, -4$를 구해 곱한다.", "decisiveStep": "$(a+1)^2=9$에서 두 실수 $a=2, -4$를 구한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "평면좌표", "l3": "두 점 사이의 거리", "l4": "미지수가 포함된 거리"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "두 점 사이의 거리 공식에 좌표를 대입해 이차방정식을 푸는 1단계 문항이다.", "level": "하", "item4slot": {"object": [{"term": "점", "quote": "두 점 $A(2,-1)$, $B(6,a)$"}], "condition": [{"term": "거리", "quote": "거리가 $5$가 되도록"}], "method": [{"term": "거리", "quote": "두 점 $A(2,-1)$, $B(6,a)$ 사이의 거리가 $5$이므로", "evidenceType": "IMPLIED", "justification": "두 점 사이의 거리 공식을 적용한다."}], "goal": [{"term": "곱", "quote": "모든 실수 $a$의 값의 곱은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q03

- 형식: 객관식  
- 배점: 3.7

### 발문

두 점 \$A(5,-1)\$, \$B(5,6)\$을 지나는 직선의 방정식은? \[3.7점\]

### 선지

① \$y=5x-1\$ ② \$y=5\$ ③ \$x=5\$ ④ \$y=x+5\$ ⑤ \$x=-5\$

### 정답

③

### 해설

두 점 \$A(5,-1)\$과 \$B(5,6)\$의 \$x\$좌표가 모두 \$5\$로 같으므로 두 점을 지나는 직선의 방정식은 \$x=5\$이다.

```
"NONE"
```

```
{"sourceQid": "3", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-10", "subUnitKey": "H15-SA-10-LINE_EQUATION", "conceptClusterKey": null, "primaryMethod": "두 점의 $x$좌표가 $5$로 같음을 확인해 $y$축에 평행한 직선 $x=5$를 구한다.", "decisiveStep": "두 점의 $x$좌표가 모두 $5$임을 바로 읽는다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "직선의 방정식", "l3": "직선의 방정식", "l4": "좌표축에 평행한 직선"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-10-LINE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "$x$좌표가 같은 두 점을 지나는 수직선의 방정식을 바로 읽는 1단계 문항이다.", "level": "하", "item4slot": {"object": [{"term": "직선", "quote": "직선의 방정식은?"}], "condition": [{"term": "점", "quote": "두 점 $A(5,-1)$, $B(5,6)$"}], "method": [{"term": "좌표", "quote": "$x$좌표가 모두 $5$로 같으므로", "evidenceType": "IMPLIED", "justification": "두 점의 $x$좌표가 같을 때 $x=c$ 꼴의 직선이 됨을 이용한다."}], "goal": [{"term": "방정식", "quote": "직선의 방정식은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q04

- 형식: 객관식  
- 배점: 3.9

### 발문

원 \$x^2+y^2=25\$ 위의 점 \$(-3,-4)\$에서의 접선의 방정식은? \[3.9점\]

### 선지

① \$3x+4y=-5\$ ② \$3x+4y=5\$ ③ \$3x+4y=25\$ ④ \$3x+4y=-25\$ ⑤ \$4x+3y=-25\$

### 정답

④

### 해설

원 \$x^2+y^2=25\$ 위의 점 \$(-3,-4)\$에서의 접선의 방정식은 \$-3x \- 4y \= 25 \\iff 3x \+ 4y \= \-25\$이다.

```
"NONE"
```

```
{"sourceQid": "4", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-11", "subUnitKey": "H15-SA-11-TANGENT", "conceptClusterKey": null, "primaryMethod": "원 $x^2+y^2=25$ 위의 점 $(-3,-4)$에서의 접선 공식 $x_1x+y_1y=r^2$을 바로 적용한다.", "decisiveStep": "$-3x-4y=25$의 양변에 $-1$을 곱해 정리한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "원의 방정식", "l3": "원과 직선의 위치 관계", "l4": "원 위의 점에서의 접선"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "원 위의 점에서의 접선 공식을 한 번 적용하는 1단계 문항이다.", "level": "하", "item4slot": {"object": [{"term": "원", "quote": "원 $x^2+y^2=25$"}, {"term": "접선", "quote": "접선의 방정식은?"}], "condition": [{"term": "점", "quote": "점 $(-3,-4)$에서의"}], "method": [{"term": "접선의방정식", "quote": "접선의 방정식은", "evidenceType": "IMPLIED", "justification": "원 위의 점 $(x_1,y_1)$에서의 접선 공식을 사용한다."}], "goal": [{"term": "방정식", "quote": "접선의 방정식은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q05

- 형식: 객관식  
- 배점: 4.2

### 발문

연립부등식 \$\\begin{cases}\|x-4\|\<3\\x(x-7)\>x-15\\end{cases}\$을 만족하는 정수 \$x\$의 개수는? \[4.2점\]

### 선지

① \$1\$ ② \$3\$ ③ \$4\$ ④ \$5\$ ⑤ \$2\$

### 정답

⑤

### 해설

첫째 부등식: \$\|x-4\|\<3 \\implies \-3 \< x-4 \< 3 \\implies 1 \< x \< 7\$ 둘째 부등식: \$x^2-7x \> x-15 \\implies x^2-8x+15 \> 0 \\implies (x-3)(x-5) \> 0\$ 따라서 \$x\<3\$ 또는 \$x\>5\$이다. 공통 범위는 \$1\<x\<3\$ 또는 \$5\<x\<7\$이므로 정수 \$x\$는 \$2, 6\$의 \$2\$개이다.

```
"NONE"
```

```
{"sourceQid": "5", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-08", "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY", "conceptClusterKey": null, "primaryMethod": "절댓값 부등식 $1<x<7$과 이차부등식 $(x-3)(x-5)>0$의 공통 범위에서 정수 개수를 구한다.", "decisiveStep": "$(x-3)(x-5)>0$의 바깥 범위와 $1<x<7$의 교집합에서 정수 $2, 6$을 찾는다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "여러 가지 부등식", "l3": "연립이차부등식", "l4": "절댓값과 이차부등식의 연립"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "절댓값 부등식과 이차부등식을 각각 풀어 공통 범위 안의 정수를 세는 2단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "연립부등식", "quote": "연립부등식"}, {"term": "정수", "quote": "정수 $x$"}], "condition": [], "method": [{"term": "인수분해", "quote": "(x-3)(x-5) > 0", "evidenceType": "IMPLIED", "justification": "이차부등식을 인수분해하여 절댓값 부등식과 연립한다."}], "goal": [{"term": "개수", "quote": "정수 $x$의 개수는?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q06

- 형식: 객관식  
- 배점: 4.2

### 발문

이차함수 \$y=x^2+ax-4\$의 그래프가 직선 \$y=x-14\$보다 위쪽에 있는 부분의 \$x\$의 값의 범위가 \$x\<b\$ 또는 \$x\>5\$일 때, 상수 \$a\$, \$b\$에 대하여 \$b-a\$의 값은? \[4.2점\]

### 선지

① \$8\$ ② \$6\$ ③ \$7\$ ④ \$9\$ ⑤ \$10\$

### 정답

①

### 해설

\$x^2+ax-4 \> x-14 \\iff x^2 \+ (a-1)x \+ 10 \> 0\$ 이 이차부등식의 해가 \$x\<b\$ 또는 \$x\>5\$이므로 이차방정식 \$x^2+(a-1)x+10=0\$의 두 근이 \$b\$와 \$5\$이다. 근과 계수의 관계에 의해 두 근의 곱은 \$5b \= 10 \\implies b \= 2\$ 두 근의 합은 \$b+5 \= 2+5 \= 7 \= \-(a-1) \\implies a \= \-6\$ 따라서 \$b-a \= 2 \- (-6) \= 8\$이다.

```
"NONE"
```

```
{"sourceQid": "6", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-05", "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION", "conceptClusterKey": null, "primaryMethod": "위쪽에 있을 조건 $x^2+(a-1)x+10>0$의 경계 근 $b, 5$에 근과 계수의 관계를 적용해 $b=2, a=-6$을 구한다.", "decisiveStep": "두 근의 곱 $5b=10$에서 $b=2$를 먼저 구한 뒤 합 $b+5=-(a-1)$로 $a$를 구한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "이차방정식과 이차함수", "l3": "이차함수와 직선의 위치 관계", "l4": "부등식의 해와 근과 계수의 관계"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-05-EQUATION_FUNCTION_RELATION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": ["H15-SA-08"], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "그래프의 상하 위치 조건을 이차부등식으로 바꾸고 근과 계수의 관계로 역산하는 2단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "이차함수", "quote": "이차함수 $y=x^2+ax-4$"}, {"term": "직선", "quote": "직선 $y=x-14$"}], "condition": [{"term": "범위", "quote": "$x$의 값의 범위가 $x<b$ 또는 $x>5$"}], "method": [{"term": "근과계수의관계", "quote": "근과 계수의 관계에 의해", "evidenceType": "NAMED"}], "goal": [{"term": "값", "quote": "$b-a$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q07

- 형식: 객관식  
- 배점: 4.7

### 발문

부등식 \$\|x+1\|+\|4-x\|\<3\$의 해가 이차부등식 \$ax^2+(a+2)x+2\<0\$의 해와 같을 때, 실수 \$a\$의 값은? \[4.7점\]

### 선지

① \$1\$ ② \$2\$ ③ \$3\$ ④ \$4\$ ⑤ \$5\$

### 정답

②

### 해설

\$\|x+1\|+\|4-x\| \\ge \|(x+1)+(4-x)\| \= 5\$이므로 \$\|x+1\|+\|4-x\|\<3\$의 해는 없다. 따라서 이차부등식 \$ax^2+(a+2)x+2\<0\$도 해가 없어야 한다. \$a\<0\$이거나 \$a=0\$ (\$2x+2\<0\$)이면 해가 존재하므로 \$a\>0\$이어야 하고, 판별식 \$D\\le 0\$이어야 한다. \$D \= (a+2)^2 \- 8a \= a^2 \- 4a \+ 4 \= (a-2)^2 \\le 0\$ 실수 \$a\$에 대하여 \$(a-2)^2 \\ge 0\$이므로 \$(a-2)^2 \= 0\$, 즉 \$a \= 2\$이다.

```
"NONE"
```

```
{"sourceQid": "7", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-08", "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY", "conceptClusterKey": null, "primaryMethod": "$|x+1|+|4-x|\\ge 5$로 해가 없음을 확인한 뒤, $ax^2+(a+2)x+2<0$이 해가 없을 조건 $a>0, D=(a-2)^2\\le 0$을 푼다.", "decisiveStep": "삼각부등식으로 첫째 부등식 해가 없음을 알고 $D=(a-2)^2\\le 0$에서 $a=2$를 구한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "여러 가지 부등식", "l3": "이차부등식", "l4": "해가 없는 이차부등식"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B34", "difficultyReason": "절댓값 부등식의 해 없음 판정과 이차부등식 해 없음 판별식 조건 $D\\le 0$을 결합한 3단계 문항이다.", "level": "상", "item4slot": {"object": [{"term": "부등식", "quote": "부등식 $|x+1|+|4-x|<3$"}, {"term": "이차부등식", "quote": "이차부등식 $ax^2+(a+2)x+2<0$"}], "condition": [{"term": "해", "quote": "해와 같을 때"}], "method": [{"term": "판별식", "quote": "판별식 $D\\le 0$", "evidenceType": "NAMED"}], "goal": [{"term": "값", "quote": "실수 $a$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q08

- 형식: 객관식  
- 배점: 4.6

### 발문

두 실수 \$x\$, \$y\$에 대하여 \$x\\Delta y \= \\begin{cases} x & (x\\ge y) \\ y & (x\<y) \\end{cases}\$라 할 때, 연립이차방정식 \$\\begin{cases} xy-y-4 \= x\\Delta y \\ 2xy-5y-8 \= x\\Delta y \\end{cases}\$의 정수해를 \$x=\\alpha\$, \$y=\\beta\$라 하자. \$\\alpha-\\beta\$의 값은? \[4.6점\]

### 선지

① \$2\$ ② \$3\$ ③ \$4\$ ④ \$5\$ ⑤ \$6\$

### 정답

③

### 해설

두 식의 우변이 모두 \$x\\Delta y\$로 같으므로 좌변이 서로 같아야 한다. \$xy-y-4 \= 2xy-5y-8 \\implies xy-4y \= 4 \\implies y(x-4) \= 4\$ \$x, y\$가 정수이므로 \$y\$는 \$4\$의 약수인 \$\\pm 1, \\pm 2, \\pm 4\$이다. 각 경우 \$(x,y)\$ 후보를 원 식 \$xy-y-4 \= x\\Delta y\$에 대입해 확인하면

- \$y=1, x=8\$: \$8\\Delta 1 \= 8\$, 좌변 \$8-1-4=3 \\ne 8\$  
- \$y=-1, x=0\$: \$0\\Delta(-1)=0\$, 좌변 \$0+1-4=-3 \\ne 0\$  
- \$y=2, x=6\$: \$6\\Delta 2 \= 6\$, 좌변 \$12-2-4=6\$ (성립)  
- \$y=-2, x=2\$: \$2\\Delta(-2)=2\$, 좌변 \$-4+2-4=-6 \\ne 2\$  
- \$y=4, x=5\$: \$5\\Delta 4 \= 5\$, 좌변 \$20-4-4=12 \\ne 5\$  
- \$y=-4, x=3\$: \$3\\Delta(-4)=3\$, 좌변 \$-12+4-4=-12 \\ne 3\$ 따라서 정수해는 \$(\\alpha,\\beta)=(6,2)\$뿐이므로 \$\\alpha-\\beta \= 6-2 \= 4\$이다.

```
"NONE"
```

```
{"sourceQid": "8", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-07", "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM", "conceptClusterKey": null, "primaryMethod": "두 식의 우변 $x\\Delta y$를 소거해 부정방정식 $y(x-4)=4$를 얻고 약수 후보 중 원 식에 맞는 해 $(6,2)$만 걸러낸다.", "decisiveStep": "$y(x-4)=4$의 $6$가지 약수 후보를 모두 대입해 $xy-y-4=x\\Delta y$가 성립하는 $(6,2)$를 찾는다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "여러 가지 방정식", "l3": "연립이차방정식", "l4": "부정방정식과 연립방정식"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-07-SUBSTITUTION_SYSTEM에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "새로운 연산 $\\Delta$를 소거해 정수 부정방정식을 세우고 약수 후보를 원 식에 대입 검증하는 3단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "연립이차방정식", "quote": "연립이차방정식"}], "condition": [{"term": "정수", "quote": "정수해를 $x=\\alpha$, $y=\\beta$"}], "method": [{"term": "인수분해", "quote": "y(x-4) = 4", "evidenceType": "IMPLIED", "justification": "우변을 소거한 뒤 좌변을 인수분해하여 정수 약수 후보를 구한다."}], "goal": [{"term": "값", "quote": "$\\alpha-\\beta$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q09

- 형식: 객관식  
- 배점: 4.8

### 발문

삼각형 \$ABC\$에서 점 \$A\$의 좌표가 \$(-1,2)\$, 변 \$AC\$의 중점 \$M\$의 좌표가 \$(3,1)\$, 삼각형 \$ABC\$의 무게중심 \$G\$의 좌표가 \$(2,2)\$이다. 원점 \$O\$에 대하여 선분 \$OB\$의 길이는? \[4.8점\]

### 선지

① \$2\$ ② \$3\$ ③ \$2\\sqrt{3}\$ ④ \$4\$ ⑤ \$5\$

### 정답

④

### 해설

점 \$C(x\_C, y\_C)\$라 하면 변 \$AC\$의 중점이 \$M(3,1)\$이므로 \$\\dfrac{-1+x\_C}{2} \= 3 \\implies x\_C \= 7\$, \$\\dfrac{2+y\_C}{2} \= 1 \\implies y\_C \= 0\$, 즉 \$C(7,0)\$이다. 점 \$B(x\_B, y\_B)\$라 하면 무게중심이 \$G(2,2)\$이므로 \$\\dfrac{-1+x\_B+7}{3} \= 2 \\implies x\_B \= 0\$, \$\\dfrac{2+y\_B+0}{3} \= 2 \\implies y\_B \= 4\$, 즉 \$B(0,4)\$이다. 따라서 선분 \$OB\$의 길이는 \$\\overline{OB} \= \\sqrt{0^2+4^2} \= 4\$이다.

```
"NONE"
```

```
{"sourceQid": "9", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-09", "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA", "conceptClusterKey": null, "primaryMethod": "중점 $M(3,1)$로 $C(7,0)$을 먼저 구한 뒤 무게중심 $G(2,2)$로 $B(0,4)$를 역산하여 $\\overline{OB}$를 구한다.", "decisiveStep": "$M(3,1)$에서 $C(7,0)$을 찾고 $G(2,2)$에서 $B(0,4)$를 구한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "평면좌표", "l3": "삼각형의 무게중심", "l4": "좌표로 무게중심"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-09-TRIANGLE_CENTROID_AREA에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "중점 공식과 무게중심 공식을 연달아 역산해 꼭짓점 $B$를 구하는 2단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "삼각형", "quote": "삼각형 $ABC$"}, {"term": "선분", "quote": "선분 $OB$의 길이"}], "condition": [{"term": "중점", "quote": "중점 $M$의 좌표가 $(3,1)$"}, {"term": "무게중심", "quote": "무게중심 $G$의 좌표가 $(2,2)$"}], "method": [{"term": "무게중심", "quote": "무게중심이 $G(2,2)$이므로", "evidenceType": "NAMED"}], "goal": [{"term": "길이", "quote": "선분 $OB$의 길이는?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q10

- 형식: 객관식  
- 배점: 4.9

### 발문

두 점 \$A(-2,3)\$, \$B(4,-1)\$과 직선 \$AB\$ 위의 점 \$C\$에 대하여 \$3\\overline{AB}=2\\overline{BC}\$를 만족시키는 점 \$C\$의 \$x\$좌표의 합을 \$M\$, \$y\$좌표의 합을 \$N\$이라 할 때, \$MN\$의 값은? \[4.9점\]

### 선지

① \$-24\$ ② \$-20\$ ③ \$-18\$ ④ \$-12\$ ⑤ \$-16\$

### 정답

⑤

### 해설

\$3\\overline{AB}=2\\overline{BC}\$에서 \$\\overline{BC} \= \\dfrac{3}{2}\\overline{AB}\$이다. 점 \$C\$는 직선 \$AB\$ 위에 있으므로 점 \$B\$를 중심으로 서로 반대 방향에 있는 두 점 \$C\_1, C\_2\$로 존재하고, 두 점 \$C\_1, C\_2\$의 중점은 점 \$B(4,-1)\$이다. (실제로 \$C\_1 \= (4,-1)+\\dfrac{3}{2}(6,-4) \= (13,-7)\$, \$C\_2 \= (4,-1)-\\dfrac{3}{2}(6,-4) \= (-5,5)\$이다.) 따라서 \$M \= 13 \+ (-5) \= 8\$, \$N \= \-7 \+ 5 \= \-2\$이므로 \$MN \= 8\\cdot(-2) \= \-16\$이다.

```
"NONE"
```

```
{"sourceQid": "10", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-09", "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION", "conceptClusterKey": null, "primaryMethod": "$\\overline{BC}=\\dfrac{3}{2}\\overline{AB}$를 만족하는 직선 $AB$ 위 두 점 $C_1, C_2$의 좌표를 외분·내분으로 구하거나 $B$가 중점임을 이용해 $MN$을 구한다.", "decisiveStep": "두 점 $C_1, C_2$가 점 $B(4,-1)$에 대해 대칭이므로 $M=2\\cdot 4, N=2\\cdot(-1)$임을 이용한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "평면좌표", "l3": "선분의 내분점과 외분점", "l4": "직선 위 선분 비 조건의 두 점"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-09-GEOMETRY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "선분 비 조건을 만족하는 직선 위 두 점의 대칭성(중점이 $B$)을 파악해 좌표 합을 구하는 3단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "직선", "quote": "직선 $AB$ 위의 점 $C$"}], "condition": [{"term": "선분", "quote": "$3\\overline{AB}=2\\overline{BC}$"}], "method": [{"term": "중점", "quote": "두 점 $C_1, C_2$의 중점은 점 $B(4,-1)$", "evidenceType": "NAMED"}], "goal": [{"term": "값", "quote": "$MN$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q11

- 형식: 객관식  
- 배점: 5.2

### 발문

다음은 원 \$x^2+y^2=10\$에 대하여 접선의 기울기가 \$\\dfrac{1}{3}\$일 때, 접선의 방정식을 구하는 과정이다. (가)\~(마)에 알맞지 않은 것은? \[5.2점\] 원 \$x^2+y^2=10\$에 접하고 기울기가 \$\\dfrac{1}{3}\$인 접선의 방정식을 구해 보자. 접선의 방정식을 \$y=\\dfrac{1}{3}x+n\$ …… ㉠이라 하고, ㉠을 원의 방정식에 대입하여 \$( \\text{(가)} )^2 \+ y^2 \= 10\$을 \$y\$에 대한 식으로 정리하면 (나)이다. 이때 이 이차방정식의 판별식을 \$D\$라고 하면 직선 ㉠이 원에 접하므로 \$\\dfrac{D}{4}=\$ (다)이고, 이를 \$n\$에 대하여 풀면 \$n=\$ (라)이다. 따라서 이것을 ㉠에 대입하면 구하는 접선의 방정식은 (마)이다.

### 선지

① (가) \$3y-3n\$ ② (나) \$10y^2-18ny+9n^2-10=0\$ ③ (다) \$-9n^2+100=0\$ ④ (라) \$\\pm\\dfrac{10}{3}\$ ⑤ (마) \$x-3y+\\dfrac{10}{3}=0\$ 또는 \$x-3y-\\dfrac{10}{3}=0\$

### 정답

⑤

### 해설

㉠에서 \$x \= 3y \- 3n\$이므로 (가)는 \$3y-3n\$이다. 원 식에 대입하면 \$(3y-3n)^2 \+ y^2 \= 10 \\implies 10y^2 \- 18ny \+ 9n^2 \- 10 \= 0\$이므로 (나)도 옳다. \$\\dfrac{D}{4} \= (-9n)^2 \- 10(9n^2-10) \= \-9n^2 \+ 100 \= 0\$이므로 (다)도 옳다. 이를 풀면 \$n \= \\pm\\dfrac{10}{3}\$이므로 (라)도 옳다. 이를 ㉠ \$y \= \\dfrac{1}{3}x \+ n\$에 대입하고 양변에 \$3\$을 곱하면 \$x \- 3y \+ 10 \= 0\$ 또는 \$x \- 3y \- 10 \= 0\$이므로 (마)가 알맞지 않다.

```
"NONE"
```

```
{"sourceQid": "11", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-11", "subUnitKey": "H15-SA-11-TANGENT", "conceptClusterKey": null, "primaryMethod": "접선 식 $y=\\dfrac{1}{3}x+n$을 $x=3y-3n$으로 정리해 원에 대입하고 판별식 $D=0$ 단계를 순서대로 검증한다.", "decisiveStep": "$y=\\dfrac{1}{3}x\\pm\\dfrac{10}{3}$에 $3$을 곱한 일반형 $x-3y\\pm 10=0$에서 상수항 오류를 찾는다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "원의 방정식", "l3": "원과 직선의 위치 관계", "l4": "기울기가 주어진 접선 유도"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "기울기가 주어진 접선 공식을 판별식으로 유도하는 빈칸 추론 과정을 단계별로 검증하는 3단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "원", "quote": "원 $x^2+y^2=10$"}, {"term": "접선", "quote": "접선의 방정식"}], "condition": [{"term": "기울기", "quote": "기울기가 $\\dfrac{1}{3}$일 때"}], "method": [{"term": "판별식", "quote": "판별식을 $D$라고 하면", "evidenceType": "NAMED"}], "goal": [{"term": "방정식", "quote": "접선의 방정식을 구하는"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q12

- 형식: 객관식  
- 배점: 4.6

### 발문

세 점 \$A(3,6)\$, \$B(-3,0)\$, \$C(5,2)\$를 꼭짓점으로 하는 삼각형 \$ABC\$가 있다. 직선 \$y=mx-3m+6\$에 의하여 삼각형 \$ABC\$의 넓이가 이등분될 때, \$m\$의 값은? \[4.6점\]

### 선지

① \$-\\dfrac{5}{2}\$ ② \$\\dfrac{5}{2}\$ ③ \$\\dfrac{2}{5}\$ ④ \$-\\dfrac{2}{5}\$ ⑤ \$\\dfrac{3}{2}\$

### 정답

②

### 해설

직선 \$y \= m(x-3)+6\$은 \$m\$의 값에 관계없이 항상 꼭짓점 \$A(3,6)\$을 지난다. 꼭짓점 \$A\$를 지나는 직선이 삼각형 \$ABC\$의 넓이를 이등분하려면 변 \$BC\$의 중점 \$M\$을 지나야 한다. \$M\\left(\\dfrac{-3+5}{2},; \\dfrac{0+2}{2}\\right) \= (1,1)\$ 직선 \$y=m(x-3)+6\$이 점 \$(1,1)\$을 지나므로 \$1 \= m(1-3)+6 \\implies 2m \= 5 \\implies m \= \\dfrac{5}{2}\$이다.

```
"NONE"
```

```
{"sourceQid": "12", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-10", "subUnitKey": "H15-SA-10-LINE_EQUATION", "conceptClusterKey": null, "primaryMethod": "직선 $y=m(x-3)+6$이 꼭짓점 $A(3,6)$을 지남을 파악하고 변 $BC$의 중점 $(1,1)$을 대입해 $m$을 구한다.", "decisiveStep": "정점 $A(3,6)$을 지나므로 넓이를 이등분하려면 $BC$의 중점 $(1,1)$을 지나야 함을 이용한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "직선의 방정식", "l3": "직선의 방정식", "l4": "정점을 지나는 직선의 넓이 이등분"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-10-LINE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": ["H15-SA-09"], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B23", "difficultyReason": "직선의 정점($A$) 파악과 삼각형 넓이 이등분 중선 성질을 결합한 2단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "삼각형", "quote": "삼각형 $ABC$"}, {"term": "직선", "quote": "직선 $y=mx-3m+6$"}], "condition": [{"term": "넓이", "quote": "넓이가 이등분될 때"}], "method": [{"term": "중점", "quote": "변 $BC$의 중점 $M$", "evidenceType": "NAMED"}], "goal": [{"term": "값", "quote": "$m$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q13

- 형식: 객관식  
- 배점: 4.4

### 발문

세 직선 \$x-3y=0\$, \$2x+y+7=0\$, \$2x-ky-10=0\$이 삼각형을 이루지 않도록 하는 모든 실수 \$k\$의 값의 합은? \[4.4점\]

### 선지

① \$15\$ ② \$19\$ ③ \$21\$ ④ \$22\$ ⑤ \$23\$

### 정답

③

### 해설

세 직선이 삼각형을 이루지 않는 경우는 다음 두 가지이다.

1) 세 번째 직선 \$2x-ky-10=0\$이 앞의 두 직선 중 하나와 평행한 경우:  
- \$x-3y=0\$과 평행 (\$k\\ne 0\$): \$\\dfrac{2}{1} \= \\dfrac{-k}{-3} \\implies k \= 6\$  
- \$2x+y+7=0\$과 평행: \$\\dfrac{2}{2} \= \\dfrac{-k}{1} \\implies k \= \-1\$ (\$k=0\$이면 \$x=5\$로 앞의 두 직선과 평행하지 않다.)  
2) 세 직선이 한 점에서 만나는 경우: \$x-3y=0\$과 \$2x+y+7=0\$을 연립하면 \$6y+y+7=0 \\implies y=-1, x=-3\$, 즉 교점은 \$(-3,-1)\$이다. 이를 \$2x-ky-10=0\$에 대입하면 \$-6 \+ k \- 10 \= 0 \\implies k \= 16\$ 따라서 모든 실수 \$k\$의 값의 합은 \$6 \+ (-1) \+ 16 \= 21\$이다.

```
"NONE"
```

```
{"sourceQid": "13", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-10", "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR", "conceptClusterKey": null, "primaryMethod": "세 직선이 삼각형을 이루지 않을 조건(두 직선 평행, 세 직선 한 점 교차)으로 $k=6, -1, 16$을 모두 구해 더한다.", "decisiveStep": "평행 조건 $k=6, -1$과 두 직선 교점 $(-3,-1)$ 대입 $k=16$을 빠짐없이 구한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "직선의 방정식", "l3": "두 직선의 위치 관계", "l4": "세 직선이 삼각형을 이루지 않을 조건"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-10-PARALLEL_PERPENDICULAR에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "평행 조건 2가지와 세 직선의 공점 조건 1가지를 모두 분류해 $k$ 값을 구하는 3단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "직선", "quote": "세 직선 $x-3y=0$, $2x+y+7=0$, $2x-ky-10=0$"}], "condition": [{"term": "삼각형", "quote": "삼각형을 이루지 않도록"}], "method": [{"term": "평행", "quote": "평행한 경우", "evidenceType": "NAMED"}, {"term": "교점", "quote": "교점은 $(-3,-1)$", "evidenceType": "NAMED"}], "goal": [{"term": "합", "quote": "모든 실수 $k$의 값의 합은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q14

- 형식: 객관식  
- 배점: 4.9

### 발문

중심의 좌표가 \$(-3,2)\$이고 \$y\$축에 접하는 원의 방정식이 \$x^2+y^2+Ax+By+C=0\$일 때, 상수 \$A\$, \$B\$, \$C\$에 대하여 \$A+B+C\$의 값은? \[4.9점\]

### 선지

① \$-4\$ ② \$2\$ ③ \$4\$ ④ \$6\$ ⑤ \$8\$

### 정답

④

### 해설

중심이 \$(-3,2)\$이고 \$y\$축에 접하는 원의 반지름의 길이는 \$r=\|-3\|=3\$이다. 따라서 원의 방정식은 \$(x+3)^2+(y-2)^2=9\$이고 전개하면 \$x^2+6x+9+y^2-4y+4=9 \\implies x^2+y^2+6x-4y+4=0\$ 그러므로 \$A=6, B=-4, C=4\$이고 \$A+B+C \= 6-4+4 \= 6\$이다.

```
"NONE"
```

```
{"sourceQid": "14", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-11", "subUnitKey": "H15-SA-11-CIRCLE_EQUATION", "conceptClusterKey": null, "primaryMethod": "$y$축에 접할 때 반지름이 중심 $x$좌표의 절댓값 $3$임을 이용해 표준형을 세우고 일반형으로 전개한다.", "decisiveStep": "$(x+3)^2+(y-2)^2=9$를 전개해 계수 $A=6, B=-4, C=4$를 구한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "원의 방정식", "l3": "원의 방정식", "l4": "$y$축에 접하는 원의 일반형"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-11-CIRCLE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "$y$축에 접하는 원의 반지름을 읽고 표준형을 일반형으로 전개하는 기본 문항이다.", "level": "하", "item4slot": {"object": [{"term": "원", "quote": "원의 방정식이 $x^2+y^2+Ax+By+C=0$"}], "condition": [{"term": "중심", "quote": "중심의 좌표가 $(-3,2)$이고"}, {"term": "좌표축", "quote": "$y$축에 접하는"}], "method": [{"term": "전개", "quote": "전개하면", "evidenceType": "NAMED"}], "goal": [{"term": "값", "quote": "$A+B+C$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q15

- 형식: 객관식  
- 배점: 3.7

### 발문

좌표평면에서 중심이 제\$2\$사분면 위에 있고 반지름의 길이가 \$2\$인 원이 \$y\$축과 직선 \$y=-\\sqrt{3}x\$에 동시에 접한다. 이 원의 중심의 좌표를 \$(a,b)\$라 할 때, \$a+b\$의 값은? \[3.7점\]

### 선지

① \$2+\\sqrt{3}\$ ② \$4+2\\sqrt{3}\$ ③ \$4+\\sqrt{3}\$ ④ \$2+3\\sqrt{3}\$ ⑤ \$2+2\\sqrt{3}\$

### 정답

⑤

### 해설

중심 \$(a,b)\$가 제\$2\$사분면 위에 있으므로 \$a\<0, b\>0\$이다. 원이 \$y\$축에 접하고 반지름이 \$2\$이므로 \$a \= \-2\$이다. 또한 직선 \$\\sqrt{3}x+y=0\$에도 접하므로 중심 \$(-2,b)\$에서 직선까지의 거리가 \$2\$이다. \$\\dfrac{\|\\sqrt{3}(-2) \+ b\|}{\\sqrt{(\\sqrt{3})^2+1^2}} \= 2 \\implies \|b \- 2\\sqrt{3}\| \= 4\$ \$b \= 2\\sqrt{3}+4\$ 또는 \$b \= 2\\sqrt{3}-4\$인데, \$b\>0\$이므로 \$b \= 2\\sqrt{3}+4\$이다. 따라서 \$a+b \= \-2 \+ 2\\sqrt{3}+4 \= 2 \+ 2\\sqrt{3}\$이다.

```
{"status": "UNSUPPORTED", "reason": "중심의 사분면, 반지름 길이, 접하는 두 직선(y축과 y=-√3x)이 발문에 모두 명시되어 그림 없이 자족적으로 풀 수 있다."}
```

```
{"sourceQid": "15", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-11", "subUnitKey": "H15-SA-11-TANGENT", "conceptClusterKey": null, "primaryMethod": "제$2$사분면 $y$축 접원 조건으로 $a=-2$를 확정하고, 직선 $\\sqrt{3}x+y=0$과의 거리 $2$에서 $b>0$인 값을 고른다.", "decisiveStep": "$|b-2\\sqrt{3}|=4$의 두 근 중 $b>0$ 조건으로 $b=2\\sqrt{3}+4$를 선택한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "원의 방정식", "l3": "원과 직선의 위치 관계", "l4": "$y$축과 직선에 동시에 접하는 원"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": ["H15-SA-10"], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B23", "difficultyReason": "사분면 부호 조건으로 $a=-2$를 정하고 점과 직선 사이 거리로 $b$를 구하는 2단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "원", "quote": "반지름의 길이가 $2$인 원"}], "condition": [{"term": "좌표축", "quote": "$y$축과 직선 $y=-\\sqrt{3}x$에 동시에 접한다"}], "method": [{"term": "점과직선사이의거리", "quote": "중심 $(-2,b)$에서 직선까지의 거리가 $2$", "evidenceType": "IMPLIED", "justification": "직선에 접할 조건으로 중심-직선 거리와 반지름을 같게 둔다."}], "goal": [{"term": "값", "quote": "$a+b$의 값은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q16

- 형식: 객관식  
- 배점: 5.2

### 발문

한 변의 길이가 \$6\$인 정사각형 \$ABCD\$의 내부의 점 \$P\$에 대하여 \$\\overline{AP}^2+\\overline{CP}^2=50\$이 성립할 때, 점 \$P\$가 그리는 도형의 길이는? \[5.2점\]

### 선지

① \$2\\sqrt{7}\\pi\$ ② \$2\\sqrt{5}\\pi\$ ③ \$4\\sqrt{2}\\pi\$ ④ \$6\\pi\$ ⑤ \$4\\sqrt{7}\\pi\$

### 정답

①

### 해설

좌표평면 위에 \$A(0,0)\$, \$B(6,0)\$, \$C(6,6)\$, \$D(0,6)\$을 놓고 \$P(x,y)\$ (\$0\<x\<6, 0\<y\<6\$)라 하자. \$\\overline{AP}^2 \+ \\overline{CP}^2 \= (x^2+y^2) \+ (x-6)^2 \+ (y-6)^2 \= 50\$ \$2x^2 \+ 2y^2 \- 12x \- 12y \+ 72 \= 50\$ \$x^2 \+ y^2 \- 6x \- 6y \+ 11 \= 0\$ \$(x-3)^2 \+ (y-3)^2 \= 7\$ 중심이 \$(3,3)\$이고 반지름이 \$\\sqrt{7}\$인 원은 \$\\sqrt{7}\<3\$이므로 정사각형 \$ABCD\$의 내부에 완전히 포함된다. 따라서 점 \$P\$가 그리는 도형의 길이는 \$2\\pi\\sqrt{7} \= 2\\sqrt{7}\\pi\$이다.

```
{"status": "UNSUPPORTED", "reason": "정사각형 ABCD의 변 길이(6)와 내부 점 P의 거리 제곱합 조건이 발문에 모두 주어져 그림 없이 자족적으로 풀 수 있다."}
```

```
{"sourceQid": "16", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-09", "subUnitKey": "H15-SA-09-COORDINATE_METRIC", "conceptClusterKey": null, "primaryMethod": "정사각형을 좌표평면에 놓고 $\\overline{AP}^2+\\overline{CP}^2=50$을 표준형 원 $(x-3)^2+(y-3)^2=7$로 정리해 정사각형 내부 포함 여부를 확인한다.", "decisiveStep": "반지름 $\\sqrt{7}<3$이므로 원 전체가 정사각형 내부에 놓여 온전한 원둘레를 구한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "평면좌표", "l3": "두 점 사이의 거리", "l4": "좌표축 도입과 자취의 길이"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": ["H15-SA-11"], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "정사각형에 좌표축을 도입해 자취 원의 방정식을 구하고 정사각형 내부 포함 조건($r<3$)을 확인하는 3단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "정사각형", "quote": "정사각형 $ABCD$"}], "condition": [{"term": "거리", "quote": "$\\overline{AP}^2+\\overline{CP}^2=50$"}], "method": [{"term": "완전제곱식", "quote": "$(x-3)^2 + (y-3)^2 = 7$", "evidenceType": "IMPLIED", "justification": "자취 식을 완전제곱식으로 정리해 중심과 반지름을 구한다."}], "goal": [{"term": "길이", "quote": "도형의 길이는?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q17

- 형식: 객관식  
- 배점: 4.4

### 발문

다음은 두 직선 \$y=\\dfrac{1}{3}x\$, \$y=mx\$가 서로 수직일 때, \$m=-3\$임을 보이는 과정이다. 빈칸에 알맞지 않은 것은? \[4.4점\] 두 직선 \$y=\\dfrac{1}{3}x\$, \$y=mx\$에 대하여 직선 \$x=3\$과 두 직선의 교점을 각각 \$P(3,\\text{(가)})\$, \$Q(3,3m)\$이라 하면 \$\\overline{OP}^2=\$ (나), \$\\overline{OQ}^2=\$ (다), \$\\overline{PQ}^2=\$ (라)이다. 삼각형 \$POQ\$는 직각삼각형이므로 (마) \$=\$ (라)이고, 이 식을 정리하면 \$m=-3\$이다.

### 선지

① (마) \$9m^2+18\$ ② (가) \$1\$ ③ (나) \$10\$ ④ (다) \$9m^2+9\$ ⑤ (라) \$(1-3m)^2\$

### 정답

①

### 해설

\$x=3\$을 \$y=\\dfrac{1}{3}x\$에 대입하면 \$y=1\$이므로 (가)는 \$1\$이다. \$\\overline{OP}^2 \= 3^2+1^2 \= 10\$이므로 (나)는 \$10\$이다. \$\\overline{OQ}^2 \= 3^2+(3m)^2 \= 9m^2+9\$이므로 (다)는 \$9m^2+9\$이다. \$\\overline{PQ}^2 \= (1-3m)^2\$이므로 (라)는 \$(1-3m)^2\$이다. 피타고라스 정리에 의해 \$\\overline{OP}^2 \+ \\overline{OQ}^2 \= \\overline{PQ}^2\$이므로 (마)는 \$10 \+ (9m^2+9) \= 9m^2+19\$이다. 따라서 ⑤가 알맞지 않다.

```
{"status": "UNSUPPORTED", "reason": "두 직선과 x=3의 교점 설정이 증명 과정 글 안에 자족적으로 서술되어 그림 없이 풀 수 있다."}
```

```
{"sourceQid": "17", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-10", "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR", "conceptClusterKey": null, "primaryMethod": "직선 $x=3$과의 교점 $P(3,1), Q(3,3m)$에 대해 피타고라스 정리 $\\overline{OP}^2+\\overline{OQ}^2=\\overline{PQ}^2$ 빈칸을 검증한다.", "decisiveStep": "$\\overline{OP}^2+\\overline{OQ}^2=10+(9m^2+9)=9m^2+19$에서 상수항 오류를 찾는다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "직선의 방정식", "l3": "두 직선의 위치 관계", "l4": "수직인 두 직선의 기울기 곱 증명"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-10-PARALLEL_PERPENDICULAR에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": ["H15-SA-09"], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "두 직선의 수직 기울기 곱 $-1$ 증명 과정에서 각 선분 길이 제곱을 대입해 빈칸 오류를 찾는 2단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "직선", "quote": "두 직선 $y=\\dfrac{1}{3}x$, $y=mx$"}], "condition": [{"term": "직각삼각형", "quote": "삼각형 $POQ$는 직각삼각형"}], "method": [{"term": "피타고라스정리", "quote": "피타고라스 정리에 의해 $\\overline{OP}^2 + \\overline{OQ}^2 = \\overline{PQ}^2$", "evidenceType": "NAMED"}], "goal": [{"term": "값", "quote": "알맞지 않은 것은?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q18

- 형식: 객관식  
- 배점: 5.0

### 발문

다음 조건을 모두 만족시키는 정수 \$k\$의 개수는? \[5.0점\] (가) 모든 실수 \$x\$에 대하여 부등식 \$k(x^2-2x+9)\<4x\$가 성립한다. (나) 부등식 \$(k+4)x^2-kx+1\\le 0\$을 만족시키는 실수 \$x\$가 존재하지 않는다.

### 선지

① \$1\$ ② \$2\$ ③ \$3\$ ④ \$4\$ ⑤ \$5\$

### 정답

②

### 해설

조건 (가): \$kx^2 \- (2k+4)x \+ 9k \< 0\$이 모든 실수 \$x\$에 대하여 성립해야 한다. \$k=0\$이면 \$-4x\<0\$ (불성립), \$k\>0\$이면 아래로 볼록이라 큰 \$\|x\|\$에서 양수가 된다. 따라서 \$k\<0\$이고 판별식 \$\\dfrac{D\_1}{4}\<0\$이어야 한다. \$\\dfrac{D\_1}{4} \= (k+2)^2 \- 9k^2 \= \-8k^2 \+ 4k \+ 4 \= \-4(2k+1)(k-1) \< 0\$ \$k\<0\$이므로 \$k \< \-\\dfrac{1}{2}\$이다. 조건 (나): 모든 실수 \$x\$에 대하여 \$(k+4)x^2 \- kx \+ 1 \> 0\$이 성립해야 한다. \$k+4=0\$ (\$k=-4\$)이면 \$4x+1\>0\$ (불성립), \$k+4\<0\$이면 위로 볼록이라 불성립. 따라서 \$k+4\>0\$ (\$k\>-4\$)이고 판별식 \$D\_2\<0\$이어야 한다. \$D\_2 \= k^2 \- 4(k+4) \= k^2 \- 4k \- 16 \< 0 \\implies 2-2\\sqrt{5} \< k \< 2+2\\sqrt{5}\$ 두 조건의 공통 범위는 \$2-2\\sqrt{5} \< k \< \-\\dfrac{1}{2}\$이다. (\$4\<2\\sqrt{5}\<5\$이므로 \$-3\<2-2\\sqrt{5}\<-2\$) 따라서 정수 \$k\$는 \$-2, \-1\$의 \$2\$개이다.

```
"NONE"
```

```
{"sourceQid": "18", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-08", "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY", "conceptClusterKey": null, "primaryMethod": "두 절대부등식 조건에서 최고차항 계수 부호($k<0$, $k>-4$)와 판별식 $D<0$을 각각 풀어 공통 정수해를 센다.", "decisiveStep": "$k<0, D_1<0$과 $k>-4, D_2<0$을 연립해 $2-2\\sqrt{5}<k<-\\dfrac{1}{2}$의 정수를 구한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "여러 가지 부등식", "l3": "이차부등식", "l4": "모든 실수에 대해 성립하는 부등식"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "두 개의 절대부등식에서 각각 최고차항 0·부호 판별과 판별식 부등식을 풀어 무리수 경계 정수를 세는 4단계 문항이다.", "level": "상", "item4slot": {"object": [{"term": "부등식", "quote": "부등식 $k(x^2-2x+9)<4x$"}], "condition": [{"term": "실수", "quote": "모든 실수 $x$에 대하여"}], "method": [{"term": "판별식", "quote": "판별식 $\\dfrac{D_1}{4}<0$", "evidenceType": "NAMED"}], "goal": [{"term": "개수", "quote": "정수 $k$의 개수는?"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q19

- 형식: 서답형  
- 배점: 4

### 발문

서술형 1\. 연립방정식 \$\\begin{cases}3x+y=k\\x^2+y^2=2\\end{cases}\$이 오직 한 쌍의 해를 갖도록 하는 양수 \$k\$의 값을 구하시오. \[4점\]

### 선지

없음

### 정답

\$2\\sqrt{5}\$

### 해설

직선 \$3x+y-k=0\$이 원 \$x^2+y^2=2\$에 접할 때 오직 한 쌍의 해를 가진다. 원의 중심 \$(0,0)\$에서 직선까지의 거리가 반지름 \$\\sqrt{2}\$와 같아야 하므로 \$\\dfrac{\|k\|}{\\sqrt{3^2+1^2}} \= \\sqrt{2} \\implies \\dfrac{\|k\|}{\\sqrt{10}} \= \\sqrt{2} \\implies \|k\| \= \\sqrt{20} \= 2\\sqrt{5}\$ \$k\>0\$이므로 \$k \= 2\\sqrt{5}\$이다.

```
"NONE"
```

```
{"sourceQid": "19", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-11", "subUnitKey": "H15-SA-11-INTERSECTION", "conceptClusterKey": null, "primaryMethod": "연립방정식의 유일한 해 조건을 직선과 원이 접할 조건 $d=r$로 해석해 양수 $k$를 구한다.", "decisiveStep": "$\\dfrac{|k|}{\\sqrt{10}}=\\sqrt{2}$에서 양수 $k=2\\sqrt{5}$를 구한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "원의 방정식", "l3": "원과 직선의 위치 관계", "l4": "접선 조건과 연립방정식"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": ["H15-SA-07"], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "연립방정식의 단일 해를 직선과 원의 접선 조건 $d=r$로 환원해 푸는 2단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "연립방정식", "quote": "연립방정식"}], "condition": [{"term": "해", "quote": "오직 한 쌍의 해"}], "method": [{"term": "점과직선사이의거리", "quote": "원의 중심 $(0,0)$에서 직선까지의 거리", "evidenceType": "IMPLIED", "justification": "직선이 원에 접할 조건 $d=r$을 사용한다."}], "goal": [{"term": "값", "quote": "양수 $k$의 값을 구하시오"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q20

- 형식: 서답형  
- 배점: 6

### 발문

서술형 2\. 연립이차부등식 \$\\begin{cases}x^2-2x-3\\ge 0\\x^2+(2-a)x-2a\<0\\end{cases}\$을 만족시키는 정수 \$x\$의 개수가 \$3\$개가 되도록 하는 모든 실수 \$a\$의 값의 범위를 구하시오. \[6점\]

### 선지

없음

### 정답

\$-6\\le a\<-5\$ 또는 \$4\<a\\le 5\$

### 해설

첫째 부등식 \$(x+1)(x-3)\\ge 0\$의 해는 \$x\\le \-1\$ 또는 \$x\\ge 3\$이다. 둘째 부등식은 \$(x+2)(x-a)\<0\$이다. (i) \$a=-2\$일 때: \$(x+2)^2\<0\$이므로 해가 없다. (ii) \$a\>-2\$일 때: 해는 \$-2\<x\<a\$이다. 공통 범위에서 정수 \$x\$는 \$-1\$부터 시작하여 \$3, 4\$까지 총 \$3\$개여야 하므로 \$-1, 3, 4\$는 포함되고 \$5\$는 포함되지 않아야 한다. 따라서 \$4 \< a \\le 5\$이다. (iii) \$a\<-2\$일 때: 해는 \$a\<x\<-2\$이다. 공통 범위에서 정수 \$x\$는 \$-3, \-4, \-5\$까지 총 \$3\$개여야 하므로 \$-5\$는 포함되고 \$-6\$은 포함되지 않아야 한다. 따라서 \$-6 \\le a \< \-5\$이다. 그러므로 구하는 실수 \$a\$의 값의 범위는 \$-6\\le a\<-5\$ 또는 \$4\<a\\le 5\$이다.

```
"NONE"
```

```
{"sourceQid": "20", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-08", "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY", "conceptClusterKey": null, "primaryMethod": "첫째 부등식 해 $x\\le -1$ 또는 $x\\ge 3$과 $(x+2)(x-a)<0$을 $a>-2$, $a<-2$로 나누어 정수 $3$개 경계 등호를 판별한다.", "decisiveStep": "$a>-2$일 때 $4<a\\le 5$, $a<-2$일 때 $-6\\le a<-5$의 등호 포함 여부를 정확히 판정한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "여러 가지 부등식", "l3": "연립이차부등식", "l4": "정수해 개수와 미지수 범위"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "근의 대소에 따라 $a>-2$와 $a<-2$로 나누고 열린 부등식 경계의 등호 포함 여부를 판별하는 4단계 문항이다.", "level": "상", "item4slot": {"object": [{"term": "부등식", "quote": "연립이차부등식"}], "condition": [{"term": "정수", "quote": "정수 $x$의 개수가 $3$개"}], "method": [{"term": "경우분류", "quote": "$a>-2$일 때", "evidenceType": "IMPLIED", "justification": "근 $-2$와 $a$의 대소에 따라 구간을 나누어 경계 등호를 판별한다."}], "goal": [{"term": "범위", "quote": "실수 $a$의 값의 범위를 구하시오"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q21

- 형식: 서답형  
- 배점: 5

### 발문

서술형 3\. 세 점 \$O(0,0)\$, \$A(12,0)\$, \$B(4,8)\$을 꼭짓점으로 하는 삼각형 \$OAB\$에 대하여 다음 물음에 답하시오. (1) 두 점 \$A(12,0)\$, \$B(4,8)\$을 지나는 직선의 방정식을 구하시오. \[2점\] (2) 삼각형 \$OAB\$의 넓이를 직선 \$y=3x+k\$가 이등분할 때, 상수 \$k\$의 값을 구하시오. \[3점\]

### 선지

없음

### 정답

(1) \$y=-x+12\$   (2) \$k=-12\$

### 해설

(1) 두 점 \$A(12,0)\$, \$B(4,8)\$을 지나는 직선의 기울기는 \$\\dfrac{8-0}{4-12}=-1\$이고 \$A(12,0)\$을 지나므로 \$y \= \-(x-12) \= \-x+12\$ (2) 삼각형 \$OAB\$의 넓이는 \$\\dfrac{1}{2}\\cdot 12\\cdot 8 \= 48\$이므로 이등분된 넓이는 \$24\$이다. 직선 \$y=3x+k\$가 삼각형 내부를 지나는 범위는 \$-36\\le k\\le 0\$이고, 꼭짓점 \$B(4,8)\$을 지나는 \$k=-4\$를 경계로 교차하는 변이 달라진다.

- \$-4\\le k\\le 0\$이면 변 \$OA\$와 변 \$OB\$ (\$y=2x\$)를 만나 \$x\$절편 \$D\\left(-\\dfrac{k}{3},0\\right)\$, 교점 \$F(-k,-2k)\$가 생기며, 잘린 삼각형 \$ODF\$의 넓이는 \$\\dfrac{1}{2}\\left(-\\dfrac{k}{3}\\right)(-2k) \= \\dfrac{k^2}{3} \\le \\dfrac{16}{3} \< 24\$이므로 넓이를 이등분할 수 없다.  
- \$-36\\le k\\le \-4\$이면 변 \$OA\$와 변 \$AB\$ (\$y=-x+12\$)를 만나 교점은 \$D\\left(-\\dfrac{k}{3},0\\right)\$, \$E\\left(\\dfrac{12-k}{4}, \\dfrac{36+k}{4}\\right)\$이다. 삼각형 \$ADE\$의 밑변 \$\\overline{AD} \= 12+\\dfrac{k}{3} \= \\dfrac{36+k}{3}\$, 높이는 \$\\dfrac{36+k}{4}\$이므로 넓이는 \$\\dfrac{1}{2}\\cdot\\dfrac{36+k}{3}\\cdot\\dfrac{36+k}{4} \= \\dfrac{(36+k)^2}{24} \= 24\$ \$(36+k)^2 \= 576 \= 24^2\$이고 \$36+k\\ge 0\$이므로 \$36+k \= 24 \\implies k \= \-12\$이다.

```
{"status": "UNSUPPORTED", "reason": "세 꼭짓점 O(0,0), A(12,0), B(4,8)의 좌표가 발문에 모두 주어져 별도 그림 없이 자족적으로 풀 수 있다."}
```

```
{"sourceQid": "21", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-10", "subUnitKey": "H15-SA-10-LINE_EQUATION", "conceptClusterKey": null, "primaryMethod": "직선 $AB: y=-x+12$를 구한 뒤 직선 $y=3x+k$가 만나는 변을 $k=-4$ 기준으로 나누어 잘린 삼각형 $ADE$의 넓이 $24$를 푼다.", "decisiveStep": "$-36\\le k\\le -4$에서 변 $OA, AB$를 자를 때 $\\dfrac{(36+k)^2}{24}=24$가 성립함을 확인한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "직선의 방정식", "l3": "직선의 방정식", "l4": "기울기가 주어진 직선의 넓이 이등분"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-10-LINE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": ["H15-SA-09"], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "직선이 자르는 변의 위치를 경계 $k=-4$로 분류하고 매개변수 삼각형 넓이 이차방정식을 푸는 4단계 문항이다.", "level": "상", "item4slot": {"object": [{"term": "직선", "quote": "직선 $y=3x+k$"}, {"term": "삼각형", "quote": "삼각형 $OAB$의 넓이"}], "condition": [{"term": "넓이", "quote": "넓이를 직선 $y=3x+k$가 이등분할 때"}], "method": [{"term": "교점", "quote": "교점은 $D\\left(-\\dfrac{k}{3},0\\right)$, $E\\left(\\dfrac{12-k}{4}, \\dfrac{36+k}{4}\\right)$", "evidenceType": "NAMED"}], "goal": [{"term": "값", "quote": "상수 $k$의 값을 구하시오"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

## Q22

- 형식: 서답형  
- 배점: 5

### 발문

서술형 4\. 원 \$x^2+y^2-8x+6y=0\$과 직선 \$4x+3y-22=0\$이 만나는 두 점을 \$A\$, \$B\$라 할 때, 다음 물음에 답하시오. (1) 선분 \$AB\$의 길이를 구하시오. \[3점\] (2) 원 위의 한 점을 \$P\$라고 할 때, 삼각형 \$PAB\$의 넓이의 최댓값을 구하시오. \[2점\]

### 선지

없음

### 정답

(1) \$8\$   (2) \$32\$

### 해설

(1) 원의 방정식을 표준형으로 고치면 \$(x-4)^2+(y+3)^2=25\$이므로 중심은 \$C(4,-3)\$, 반지름은 \$r=5\$이다. 중심 \$C(4,-3)\$에서 직선 \$4x+3y-22=0\$까지의 거리 \$d\$는 \$d \= \\dfrac{\|4(4)+3(-3)-22\|}{\\sqrt{4^2+3^2}} \= \\dfrac{\|-15\|}{5} \= 3\$ 따라서 현 \$AB\$의 길이는 \$\\overline{AB} \= 2\\sqrt{r^2-d^2} \= 2\\sqrt{25-9} \= 2\\cdot 4 \= 8\$이다. (2) 삼각형 \$PAB\$의 높이의 최댓값은 \$r+d \= 5+3 \= 8\$이므로 넓이의 최댓값은 \$\\dfrac{1}{2} \\cdot \\overline{AB} \\cdot (r+d) \= \\dfrac{1}{2} \\cdot 8 \\cdot 8 \= 32\$이다.

```
"NONE"
```

```
{"sourceQid": "22", "variationType": "NUMERIC", "standardCourse": "수학(상)", "courseKey": null, "curriculum": "2015", "standardUnitKey": "H15-SA-11", "subUnitKey": "H15-SA-11-INTERSECTION", "conceptClusterKey": null, "primaryMethod": "원의 중심 $(4,-3)$과 반지름 $5$, 직선 사이 거리 $d=3$으로 현의 길이 $8$과 최대 높이 $r+d=8$을 구한다.", "decisiveStep": "$d=3, r=5$로 현 길이 $2\\sqrt{25-9}=8$과 최대 높이 $5+3=8$을 계산한다.", "rpm": {"majorUnit": "도형의 방정식", "midUnit": "원의 방정식", "l3": "원과 직선의 위치 관계", "l4": "현의 길이와 삼각형 넓이의 최댓값"}, "ptTplCandidate": {"problemTypeKey": null, "templateKey": null, "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "표준형 변환, 점과 직선 사이 거리, 피타고라스 현 길이, 원 위 점에 대한 삼각형 최대 넓이를 차례로 구하는 3단계 문항이다.", "level": "중", "item4slot": {"object": [{"term": "원", "quote": "원 $x^2+y^2-8x+6y=0$"}, {"term": "선분", "quote": "선분 $AB$의 길이"}], "condition": [{"term": "최댓값", "quote": "넓이의 최댓값"}], "method": [{"term": "현", "quote": "현 $AB$의 길이는", "evidenceType": "NAMED"}], "goal": [{"term": "길이", "quote": "선분 $AB$의 길이를 구하시오"}, {"term": "최댓값", "quote": "삼각형 $PAB$의 넓이의 최댓값을 구하시오"}]}, "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."}
```

