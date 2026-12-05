

```
{"stem": "20_금당고_2학기_중간_고2_수학II_유사", "sourceArchiveFile": "original/high/h2/2mid/20_금당고_2학기_중간_고2_수학II.js", "examFolder": "2mid", "grade": "고2", "subject": "수학II", "curriculum": "2015", "questionCount": 22, "totalScore": 100, "generatedAt": "2026-11-21"}
```

## Q01

- 형식: 객관식  
- 배점: 3.8

### 발문

\$\\lim\_{x \\to 4} \\frac{\\sqrt{x}-2}{x-4}\$의 값을 구하시오.

### 선지

① \$\\frac{1}{2}\$ ② \$\\frac{1}{4}\$ ③ \$\\frac{1}{3}\$ ④ 1 ⑤ 2

### 정답

②

### 해설

분모·분자가 모두 \$0\$으로 가므로 분자를 유리화하여 약분한다. \$\$ \\begin{aligned} \\lim\_{x \\to 4} \\frac{\\sqrt{x}-2}{x-4} &= \\lim\_{x \\to 4} \\frac{(\\sqrt{x}-2)(\\sqrt{x}+2)}{(x-4)(\\sqrt{x}+2)} \\ &= \\lim\_{x \\to 4} \\frac{1}{\\sqrt{x}+2} \= \\frac{1}{2+2} \= \\frac{1}{4} \\end{aligned} \$\$ 따라서 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "1", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-01", "subUnitKey": "H15-M2-01-LIMIT", "conceptClusterKey": "CC_M2_LIMIT_CALC", "primaryMethod": "$\frac{0}{0}$ 꼴에서 분자를 유리화해 $(x-4)$를 약분한 뒤 $x=4$를 대입해 $\frac{1}{4}$을 구한다.", "decisiveStep": "분자 유리화로 $\frac{1}{\\sqrt{x}+2}$를 얻는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 극한", "l3": "함수의 극한", "l4": "극한값 계산"}, "ptTplCandidate": {"problemTypeKey": "PT_LIMIT_VALUE_CALC", "templateKey": null, "why": "근호를 포함한 0/0 꼴 극한 계산"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "유리화 후 약분만 하면 바로 값이 나오는 기초 문항이다.", "level": "하", "item4slot": {"domain": "극한", "skill": "유리화", "concept": "약분"}, "hold": ""}
```

## Q02

- 형식: 객관식  
- 배점: 3.8

### 발문

함수 \$f(x) \= \\begin{cases} x^2 \- 2x \- 3 & (x \\ge 3\) \\ \-2x \+ k & (x \< 3\) \\end{cases}\$에 대하여 극한값 \$\\lim\_{x \\to 3} f(x)\$가 존재할 때, 상수 \$k\$의 값을 구하시오.

### 선지

① 3 ② 4 ③ 5 ④ 6 ⑤ 7

### 정답

④

### 해설

\$\\lim\_{x \\to 3} f(x)\$가 존재하려면 \$x=3\$에서의 좌극한과 우극한이 같아야 한다. \$\$ \\begin{aligned} \\lim\_{x \\to 3-} f(x) &= \-2(3) \+ k \= k \- 6 \\ \\lim\_{x \\to 3+} f(x) &= 3^2 \- 2(3) \- 3 \= 0 \\end{aligned} \$\$ 따라서 \$k \- 6 \= 0 \\implies k \= 6\$이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "2", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-01", "subUnitKey": "H15-M2-01-LIMIT", "conceptClusterKey": "CC_M2_ONE_SIDED_LIMIT", "primaryMethod": "$x=3$의 좌극한 $k-6$과 우극한 $0$을 같다고 두어 $k=6$을 구한다.", "decisiveStep": "좌우극한 일치 조건 $k-6=0$을 세우는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 극한", "l3": "함수의 극한", "l4": "좌극한·우극한"}, "ptTplCandidate": {"problemTypeKey": "PT_LIMIT_VALUE_CALC", "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH", "why": "구간별 함수의 극한 존재 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "경계 $x=3$에 대입해 일차방정식만 풀면 되는 기초 문항이다.", "level": "하", "item4slot": {"domain": "극한", "skill": "좌극한", "concept": "우극한"}, "hold": ""}
```

## Q03

- 형식: 객관식  
- 배점: 3.8

### 발문

함수 \$f(x)\$가 모든 실수 \$x\$에 대하여 \$\$5x^2+1 \\le (x^2+3)f(x) \\le 5x^2+12\$\$ 을 만족할 때, \$\\lim\_{x \\to \\infty} f(x)\$의 값을 구하여라.

### 선지

① 5 ② 4 ③ 3 ④ 2 ⑤ 1

### 정답

①

### 해설

모든 실수 \$x\$에서 \$x^2+3 \> 0\$이므로 부등식의 각 변을 \$x^2+3\$으로 나누면 \$\$ \\frac{5x^2+1}{x^2+3} \\le f(x) \\le \\frac{5x^2+12}{x^2+3} \$\$ \$x \\to \\infty\$일 때 양쪽 경계의 극한이 모두 \$5\$이므로 극한의 대소 관계에 의하여 \$\\lim\_{x \\to \\infty} f(x) \= 5\$이다. 정답은 ①이다.

```
"NONE"
```

```
{"sourceQid": "3", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-01", "subUnitKey": "H15-M2-01-LIMIT", "conceptClusterKey": "CC_M2_SQUEEZE_THEOREM", "primaryMethod": "양수 $x^2+3$으로 부등식을 나눈 뒤 양 끝 극한 $5$를 구해 샌드위치 정리를 적용한다.", "decisiveStep": "$x^2+3>0$으로 나누어 양쪽 극한이 $5$로 일치함을 확인하는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 극한", "l3": "극한의 성질", "l4": "대수적 계산"}, "ptTplCandidate": {"problemTypeKey": "PT_LIMIT_VALUE_CALC", "templateKey": "TPL_LIMIT_OPERATION_LAWS", "why": "부등식과 샌드위치 정리 기본 문항"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "양수 $x^2+3$으로 나누어 최고차항 계수 비만 읽으면 풀리는 기초 문항이다.", "level": "하", "item4slot": {"domain": "극한", "skill": "극한의성질", "concept": "극한"}, "hold": ""}
```

## Q04

- 형식: 객관식  
- 배점: 3.8

### 발문

함수 \$f(x) \= \\begin{cases} \\frac{x^2-2x+a}{x-3} & (x \\ne 3\) \\ b & (x \= 3\) \\end{cases}\$가 \$x=3\$에서 연속일 때, 상수 \$a, b\$에 대하여 \$a+b\$의 값을 구하여라.

### 선지

① \-3 ② \-2 ③ \-1 ④ 0 ⑤ 1

### 정답

⑤

### 해설

\$x=3\$에서 연속이려면 \$\\lim\_{x \\to 3} \\frac{x^2-2x+a}{x-3} \= b\$이어야 한다. 분모가 \$0\$으로 가므로 분자도 \$0\$으로 가야 하므로 \$3^2 \- 2(3) \+ a \= 0 \\implies a \= \-3\$이다. 이를 대입하여 약분하면 \$\$ b \= \\lim\_{x \\to 3} \\frac{x^2-2x-3}{x-3} \= \\lim\_{x \\to 3} \\frac{(x-3)(x+1)}{x-3} \= 3 \+ 1 \= 4 \$\$ 따라서 \$a \+ b \= \-3 \+ 4 \= 1\$이다. 정답은 ⑤이다.

```
"NONE"
```

```
{"sourceQid": "4", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-02", "subUnitKey": "H15-M2-02-CONTINUITY", "conceptClusterKey": "CC_M2_CONTINUITY_PARAM", "primaryMethod": "$\frac{0}{0}$ 꼴 조건으로 $a=-3$을 구하고 인수분해 약분 후 극한값 $b=4$를 구한다.", "decisiveStep": "분자 $x=3$ 대입으로 $a=-3$을 정하고 $(x-3)$ 약분으로 $b=4$를 얻는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 연속", "l3": "연속 조건", "l4": "구간별 함수"}, "ptTplCandidate": {"problemTypeKey": "PT_CONTINUITY_CONDITION", "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH", "why": "유리식 포함 구간별 함수의 연속 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "0/0 꼴 미정계수 결정과 단순 인수분해 약분만으로 풀리는 기본 문항이다.", "level": "하", "item4slot": {"domain": "연속", "skill": "인수분해", "concept": "미정계수"}, "hold": ""}
```

## Q05

- 형식: 객관식  
- 배점: 4.0

### 발문

모든 실수 \$x\$에서 연속인 함수 \$f(x)\$가 \$(x-2)f(x)=x^2+ax-8\$을 만족할 때, \$f(2)\$의 값은? (단, \$a\$는 상수)

### 선지

① 4 ② 5 ③ 6 ④ 7 ⑤ 8

### 정답

③

### 해설

\$f(x)\$가 모든 실수에서 연속이므로 \$x=2\$를 등식에 대입하면 \$\$ 0 \= 2^2 \+ 2a \- 8 \\implies 2a \= 4 \\implies a \= 2 \$\$ \$x \\ne 2\$일 때 \$f(x) \= \\frac{x^2+2x-8}{x-2} \= \\frac{(x-2)(x+4)}{x-2} \= x \+ 4\$이므로 \$\$ f(2) \= \\lim\_{x \\to 2} (x+4) \= 6 \$\$ 정답은 ③이다.

```
"NONE"
```

```
{"sourceQid": "5", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-02", "subUnitKey": "H15-M2-02-CONTINUITY", "conceptClusterKey": "CC_M2_CONTINUITY_PARAM", "primaryMethod": "$x=2$를 대입해 $a=2$를 구한 뒤 $(x-2)$로 나누어 극한값 $f(2)=6$을 계산한다.", "decisiveStep": "연속성을 이용해 $f(2)=\\lim_{x\to 2}f(x)$로 함숫값을 구하는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 연속", "l3": "연속 조건", "l4": "미정계수"}, "ptTplCandidate": {"problemTypeKey": "PT_CONTINUITY_CONDITION", "templateKey": null, "why": "연속함수 방정식에서 미정계수와 함숫값 구하기"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "대입으로 $a$를 정하고 약분 후 극한을 구하는 표준 연속 문항이다.", "level": "하", "item4slot": {"domain": "연속", "skill": "인수분해", "concept": "연속"}, "hold": ""}
```

## Q06

- 형식: 객관식  
- 배점: 4.0

### 발문

방정식 \$x^2+x+a=0\$이 열린구간 \$(-1, 2)\$에서 하나의 실근을 갖도록 하는 정수 \$a\$의 값들의 합은?

### 선지

① \-15 ② \-14 ③ \-12 ④ \-10 ⑤ \-9

### 정답

①

### 해설

\$h(x) \= x^2+x+a\$라 두면 꼭짓점의 \$x\$좌표는 \$-\\frac{1}{2}\$이므로 열린구간 \$(-1, 2)\$에서 \$h(x)\$는 \$(-\\frac{1}{2}, 2)\$에서 순증가하고 \$(-1, \-\\frac{1}{2})\$에서 순감소한다.

- \$a \\ge 1\$일 때: 판별식 \$1 \- 4a \< 0\$이므로 실근이 없다.  
- \$a \= 0\$일 때: \$x(x+1)=0\$의 두 근 \$-1, 0\$ 중 \$0\$만 열린구간 \$(-1, 2)\$에 속하므로 조건을 만족한다.  
- \$-5 \\le a \\le \-1\$일 때: \$h(-1) \= a \< 0\$, \$h(2) \= a \+ 6 \> 0\$이므로 \$(-1, \-\\frac{1}{2}\]\$에서는 \$h(x) \\le h(-1) \< 0\$이고 \$(-\\frac{1}{2}, 2)\$에서는 순증가하여 오직 하나의 실근이 존재한다.  
- \$a \\le \-6\$일 때: \$-1 \< x \< 2\$에서 \$x^2+x \< 6\$이므로 \$h(x) \< 6 \+ a \\le 0\$이 되어 실근이 없다. 따라서 가능한 정수 \$a\$는 \$-5, \-4, \-3, \-2, \-1, 0\$이고, 그 합은 \$-15\$이다. 정답은 ①이다.

```
"NONE"
```

```
{"sourceQid": "6", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-02", "subUnitKey": "H15-M2-02-CONTINUITY", "conceptClusterKey": "CC_M2_IVT", "primaryMethod": "꼭짓점 $x=-\frac{1}{2}$을 포함하는 열린구간 $(-1, 2)$에서 경계 $a=0$과 $h(-1)h(2)<0$ 범위를 모두 조사한다.", "decisiveStep": "끝점 $-1$을 근으로 갖는 $a=0$이 열린구간 내 단일 실근 조건을 만족함을 놓치지 않는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 연속", "l3": "연속함수의 성질", "l4": "사잇값 정리"}, "ptTplCandidate": {"problemTypeKey": "PT_INTERMEDIATE_VALUE_APPLICATION", "templateKey": "TPL_IVT_VALUE_EXISTENCE_INTERVAL", "why": "꼭짓점을 포함하는 열린구간에서 이차방정식 단일 실근 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B34", "difficultyReason": "꼭짓점이 구간 내부에 있어 단순 $h(-1)h(2)<0$ 외에 $a=0$ 경계 케이스를 직접 판별해야 한다.", "level": "상", "item4slot": {"domain": "연속", "skill": "이차함수", "concept": "사잇값정리"}, "hold": ""}
```

## Q07

- 형식: 객관식  
- 배점: 4.0

### 발문

곡선 \$y=f(x)\$와 직선 \$y=g(x)\$가 \$x=a\$인 점에서 서로 접할 때, 다음 보기에서 옳은 것만을 있는 대로 고른 것은? \<보기\> ㄱ. \$f(a)=g(a)\$ ㄴ. \$\\lim\_{x \\to a} \\frac{f(x)-g(x)}{x-a} \= 0\$ ㄷ. \$f'(a)=-g'(a)\$

### 선지

① ㄱ ② ㄴ ③ ㄱ, ㄷ ④ ㄱ, ㄴ ⑤ ㄱ, ㄴ, ㄷ

### 정답

④

### 해설

두 그래프가 \$x=a\$에서 접하면 함숫값과 접선의 기울기가 같다.

- **ㄱ. 참:** 같은 점 \$(a, f(a))\$에서 접하므로 \$f(a) \= g(a)\$이다.  
- **ㄴ. 참:** \$f(a) \- g(a) \= 0\$이므로 \$\$\\lim\_{x \\to a} \\frac{f(x)-g(x)}{x-a} \= f'(a) \- g'(a) \= 0\$\$  
- **ㄷ. 거짓:** 접선의 기울기가 같으므로 \$f'(a) \= g'(a)\$이다. 따라서 옳은 것은 ㄱ, ㄴ이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "7", "variationType": "CONDITION", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-05", "subUnitKey": "H15-M2-05-TANGENT", "conceptClusterKey": "CC_M2_TANGENCY_COND", "primaryMethod": "접점 조건 $f(a)=g(a)$와 $f'(a)=g'(a)$를 미분계수 극한에 적용해 참·거짓을 판별한다.", "decisiveStep": "$\\lim_{x\to a}\frac{f(x)-g(x)}{x-a}=f'(a)-g'(a)=0$임을 확인하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "도함수의 활용(1)", "l3": "접선", "l4": "접점 조건"}, "ptTplCandidate": {"problemTypeKey": "PT_TANGENT_DERIVATIVE", "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY", "why": "접선 조건의 기하적·해석적 동치 명제 판별"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "접할 조건 $f(a)=g(a)$와 $f'(a)=g'(a)$만 적용하면 바로 판별된다.", "level": "하", "item4slot": {"domain": "미분", "skill": "접선", "concept": "미분계수"}, "hold": ""}
```

## Q08

- 형식: 객관식  
- 배점: 4.0

### 발문

함수 \$f(x)=x^3-3x\$에 대하여 닫힌구간 \$\[0, 3\]\$에서 평균값 정리를 만족하는 상수 \$c\$의 값을 구하여라.

### 선지

① 1 ② \$\\sqrt{3}\$ ③ 2 ④ \$\\sqrt{5}\$ ⑤ \$\\sqrt{6}\$

### 정답

②

### 해설

구간 \$\[0, 3\]\$에서의 평균변화율은 \$\$ \\frac{f(3)-f(0)}{3-0} \= \\frac{(27-9) \- 0}{3} \= 6 \$\$ \$f'(x) \= 3x^2 \- 3\$이므로 \$f'(c) \= 6\$에서 \$\$ 3c^2 \- 3 \= 6 \\implies 3c^2 \= 9 \\implies c^2 \= 3 \$\$ \$0 \< c \< 3\$이어야 하므로 \$c \= \\sqrt{3}\$이다. 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "8", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-06", "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION", "conceptClusterKey": "CC_M2_MVT", "primaryMethod": "$[0, 3]$의 평균변화율 $6$과 $f'(c)=3c^2-3$을 같다고 두어 열린구간 내의 $c=\\sqrt{3}$을 구한다.", "decisiveStep": "$c^2=3$의 두 해 중 열린구간 $(0, 3)$에 속하는 양수 $\\sqrt{3}$을 선택하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "도함수의 활용(1)", "l3": "평균값 정리 기초", "l4": "변화율"}, "ptTplCandidate": {"problemTypeKey": "PT_MEAN_VALUE_THEOREM", "templateKey": "TPL_MVT_ROLLE_DIRECT", "why": "삼차함수에서 평균값 정리를 만족하는 c 계산"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "평균값 정리 식에 대입해 이차방정식 $c^2=3$의 양의 근만 고르면 된다.", "level": "하", "item4slot": {"domain": "미분", "skill": "도함수", "concept": "평균값정리"}, "hold": ""}
```

## Q09

- 형식: 객관식  
- 배점: 4.0

### 발문

함수 \$f(x)=-x^3+ax^2+bx+5\$가 \$x=-1\$에서 극솟값 \$0\$을 가질 때, 상수 \$a, b\$의 값과 극댓값의 합을 구하시오.

### 선지

① 36 ② 38 ③ 40 ④ 42 ⑤ 44

### 정답

⑤

### 해설

\$x=-1\$에서 극솟값 \$0\$을 가지므로 \$f(-1) \= 0\$이고 \$f'(-1) \= 0\$이다. \$\$ \\begin{aligned} f(-1) &= 1 \+ a \- b \+ 5 \= 0 \\implies a \- b \= \-6 \\ f'(-1) &= \-3(-1)^2 \+ 2a(-1) \+ b \= 0 \\implies \-2a \+ b \= 3 \\end{aligned} \$\$ 두 식을 더하면 \$-a \= \-3 \\implies a \= 3\$이고, \$b \= 9\$이다. 따라서 \$f'(x) \= \-3x^2 \+ 6x \+ 9 \= \-3(x+1)(x-3)\$이므로 \$x=3\$에서 극댓값을 갖는다. \$\$ f(3) \= \-27 \+ 3(9) \+ 9(3) \+ 5 \= 32 \$\$ 구하는 합은 \$a \+ b \+ f(3) \= 3 \+ 9 \+ 32 \= 44\$이다. 정답은 ⑤이다.

```
"NONE"
```

```
{"sourceQid": "9", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-06", "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION", "conceptClusterKey": "CC_M2_EXTREMA_CUBIC", "primaryMethod": "$f(-1)=0$과 $f'(-1)=0$을 연립해 $a=3, b=9$를 구한 뒤 $x=3$에서의 극댓값 $32$를 더한다.", "decisiveStep": "극솟값 조건 두 개로 삼차식을 확정한 뒤 $f'(x)=0$의 다른 근 $x=3$에서 극댓값을 구하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "도함수의 활용(2)", "l3": "증가·감소와 극값", "l4": "극대·극소"}, "ptTplCandidate": {"problemTypeKey": "PT_DERIVATIVE_EXTREMA", "templateKey": "TPL_EXTREMA_VALUE_PARAMETER", "why": "극솟값 조건으로 미정계수를 구한 뒤 극댓값 계산"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "연립일차방정식으로 계수를 구한 뒤 극댓값 위치 $x=3$을 찾아 대입해야 한다.", "level": "중", "item4slot": {"domain": "미분", "skill": "도함수", "concept": "미정계수"}, "hold": ""}
```

## Q10

- 형식: 객관식  
- 배점: 4.0

### 발문

함수 \$f(x)\$의 도함수 \$y=f'(x)\$의 그래프가 다음 그림과 같을 때, 보기에서 옳은 것만을 있는 대로 골라라. \<보기\> ㄱ. 함수 \$f(x)\$는 \$-1 \< x \< 1\$에서 감소한다. ㄴ. 함수 \$f(x)\$는 \$-1 \< x \< 1\$에서 증가한다. ㄷ. 함수 \$f(x)\$는 \$x=1\$에서 극대이다. ㄹ. 함수 \$f(x)\$는 \$x=-4\$에서 극소이다.

### 선지

① ㄱ, ㄷ ② ㄱ, ㄹ ③ ㄴ, ㄹ ④ ㄴ, ㄷ ⑤ ㄴ, ㄷ, ㄹ

### 정답

③

### 해설

도함수 \$y=f'(x)\$의 부호 변화를 조사한다.

- \$x \< \-4\$ 또는 \$x \> 5\$: \$f'(x) \< 0\$  
- \$-4 \< x \< 1\$ 또는 \$1 \< x \< 5\$: \$f'(x) \> 0\$ 따라서  
- **ㄱ. 거짓, ㄴ. 참:** \$-1 \< x \< 1\$에서 \$f'(x) \> 0\$이므로 \$f(x)\$는 증가한다.  
- **ㄷ. 거짓:** \$x=1\$에서 \$f'(1) \= 0\$이지만 좌우에서 \$f'(x)\$의 부호가 양에서 양으로 변하지 않으므로 극값이 아니다.  
- **ㄹ. 참:** \$x=-4\$에서 \$f'(x)\$의 부호가 음에서 양으로 바뀌므로 극소이다. 그러므로 옳은 것은 ㄴ, ㄹ이다. 정답은 ③이다.

```
{"type": "svg_coordinate_graph", "width": 320, "height": 220, "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 220\" width=\"320\" height=\"220\"><rect width=\"320\" height=\"220\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"125\" x2=\"300\" y2=\"125\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"205\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"302\" y=\"129\" font-size=\"12\" fill=\"#1e293b\">x</text><text x=\"155\" y=\"24\" font-size=\"12\" fill=\"#1e293b\">y</text><text x=\"138\" y=\"139\" font-size=\"11\" fill=\"#475569\">O</text><text x=\"64\" y=\"139\" font-size=\"11\" fill=\"#475569\">-4</text><text x=\"172\" y=\"139\" font-size=\"11\" fill=\"#475569\">1</text><text x=\"252\" y=\"139\" font-size=\"11\" fill=\"#475569\">5</text><path d=\"M 40 190 C 55 155, 65 135, 72 125 C 90 95, 110 75, 128 75 C 145 75, 162 125, 175 125 C 188 125, 200 75, 218 75 C 235 75, 248 105, 255 125 C 265 155, 275 180, 285 195\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"262\" y=\"198\" font-size=\"11\" fill=\"#2563eb\">y=f'(x)</text></svg>"}
```

```
{"sourceQid": "10", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-06", "subUnitKey": "H15-M2-06-DERIVATIVE_APPLICATION", "conceptClusterKey": "CC_M2_DERIV_GRAPH", "primaryMethod": "도함수 그래프의 부호 변화와 $x=1$ 접선 통과(부호 불변)를 읽어 ㄴ, ㄹ만 참으로 판정한다.", "decisiveStep": "$x=1$에서 $f'(1)=0$이지만 부호가 바뀌지 않아 극값이 아님을 판별하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "도함수의 활용(2)", "l3": "증가·감소와 극값", "l4": "증감표"}, "ptTplCandidate": {"problemTypeKey": "PT_DERIVATIVE_GRAPH_ANALYSIS", "templateKey": "TPL_DERIVATIVE_GRAPH_QUALITATIVE_ANALYSIS", "why": "도함수 그래프가 x축에 접할 때의 극값 판별"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "도함수가 $x$축에 접하는 $x=1$에서 극대가 아님을 정확히 구별해야 한다.", "level": "중", "item4slot": {"domain": "미분", "skill": "그래프", "concept": "도함수"}, "hold": ""}
```

## Q11

- 형식: 객관식  
- 배점: 4.0

### 발문

두 함수 \$f(x), g(x)\$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은? (단, \$a\$는 상수이다.) \<보기\> ㄱ. \$\\lim\_{x \\to a} f(x), \\lim\_{x \\to a} f(x)g(x)\$의 값이 각각 존재하면 \$\\lim\_{x \\to a} g(x)\$의 값도 존재한다. ㄴ. \$\\lim\_{x \\to a} g(x), \\lim\_{x \\to a} \\frac{f(x)}{g(x)}\$의 값이 각각 존재하면 \$\\lim\_{x \\to a} f(x)\$의 값도 존재한다. ㄷ. \$\\lim\_{x \\to a} f(x)\$의 값이 존재하면 \$\\lim\_{x \\to a} g(f(x))\$의 값도 존재한다.

### 선지

① ㄴ ② ㄱ ③ ㄷ ④ ㄱ, ㄷ ⑤ ㄴ, ㄷ

### 정답

①

### 해설

극한의 성질과 반례를 확인한다.

- **ㄱ. 거짓:** \$f(x) \= 0\$, \$g(x) \= \\frac{1}{x-a}\$이면 \$\\lim\_{x \\to a} f(x) \= 0\$, \$\\lim\_{x \\to a} f(x)g(x) \= 0\$이지만 \$\\lim\_{x \\to a} g(x)\$는 존재하지 않는다.  
- **ㄴ. 참:** \$f(x) \= g(x) \\cdot \\frac{f(x)}{g(x)}\$이므로 수렴하는 두 식의 곱으로 \$\\lim\_{x \\to a} f(x)\$가 존재한다.  
- **ㄷ. 거짓:** \$f(x) \= x\$, \$g(t) \= \\frac{1}{t-a}\$이면 \$\\lim\_{x \\to a} f(x) \= a\$이지만 \$\\lim\_{x \\to a} g(f(x))\$는 존재하지 않는다. 따라서 옳은 것은 ㄴ뿐이다. 정답은 ①이다.

```
"NONE"
```

```
{"sourceQid": "11", "variationType": "CONDITION", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-01", "subUnitKey": "H15-M2-01-LIMIT", "conceptClusterKey": "CC_M2_LIMIT_PROPERTY", "primaryMethod": "곱의 극한 성질(ㄴ)과 $0$ 나눗셈·합성 불연속 반례(ㄱ, ㄷ)로 진위를 판정한다.", "decisiveStep": "ㄴ에서 $g(x)\to 0$이어도 곱의 법칙 $g\\cdot\frac{f}{g}$가 성립함을 확인하는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 극한", "l3": "극한의 성질", "l4": "대수적 계산"}, "ptTplCandidate": {"problemTypeKey": "PT_LIMIT_VALUE_CALC", "templateKey": "TPL_LIMIT_OPERATION_LAWS", "why": "극한의 기본 성질 참·거짓 판정"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "0으로 나누기 반례와 합성함수 극한 반례를 구별해 ㄴ만 참임을 판별해야 한다.", "level": "중", "item4slot": {"domain": "극한", "skill": "극한의성질", "concept": "극한"}, "hold": ""}
```

## Q12

- 형식: 객관식  
- 배점: 4.0

### 발문

두 함수 \$f(x)=x^2-4\$, \$g(x)=\[x\]\$에서 함수 \$f(x)g(x)\$가 \$x=n\$에서 연속일 때, 정수 \$n\$의 값의 개수를 구하시오. (단, \$\[x\]\$는 \$x\$보다 크지 않은 최대의 정수)

### 선지

① 1 ② 2 ③ 3 ④ 4 ⑤ 5

### 정답

②

### 해설

정수 \$n\$에서 \$\\lim\_{x \\to n-} \[x\] \= n \- 1\$, \$\\lim\_{x \\to n+} \[x\] \= \[n\] \= n\$이다. \$f(x) \= x^2 \- 4\$는 연속이므로 \$f(x)g(x)\$가 \$x=n\$에서 연속이려면 \$\$ (n^2 \- 4)(n \- 1\) \= (n^2 \- 4)n \\implies n^2 \- 4 \= 0 \\implies n \= \-2 \\text{ 또는 } n \= 2 \$\$ 따라서 정수 \$n\$의 개수는 \$2\$개다. 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "12", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-02", "subUnitKey": "H15-M2-02-CONTINUITY", "conceptClusterKey": "CC_M2_PRODUCT_CONT", "primaryMethod": "정수 $n$에서 가우스 함수의 좌극한 $n-1$과 우극한 $n$이 달라 $f(n)=n^2-4=0$이어야 함을 이용한다.", "decisiveStep": "$(n^2-4)(n-1)=(n^2-4)n$에서 $n^2-4=0$을 얻는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 연속", "l3": "연속 조건", "l4": "미정계수"}, "ptTplCandidate": {"problemTypeKey": "PT_CONTINUITY_CONDITION", "templateKey": null, "why": "다항함수와 가우스 함수 곱의 정수점 연속 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "가우스 함수의 불연속점 $x=n$에서 $f(n)=0$ 조건을 도출하면 바로 풀린다.", "level": "중", "item4slot": {"domain": "연속", "skill": "좌극한", "concept": "연속"}, "hold": ""}
```

## Q13

- 형식: 객관식  
- 배점: 4.0

### 발문

함수 \$f(x)=\|x-2\|(x^2+ax)\$가 모든 실수 \$x\$에 대하여 미분가능할 때, 상수 \$a\$의 값은?

### 선지

① \-6 ② \-5 ③ \-4 ④ \-3 ⑤ \-2

### 정답

⑤

### 해설

\$h(x) \= x^2+ax\$라 두면 \$f(x)\$는 \$x \\ne 2\$에서 미분가능하다. \$x=2\$에서의 좌미분계수는 \$-h(2)\$, 우미분계수는 \$h(2)\$이므로 미분가능하려면 \$\$ \-h(2) \= h(2) \\implies h(2) \= 4 \+ 2a \= 0 \\implies a \= \-2 \$\$ 따라서 정답은 ⑤이다.

```
"NONE"
```

```
{"sourceQid": "13", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-04", "subUnitKey": "H15-M2-04-DERIVATIVE", "conceptClusterKey": "CC_M2_DIFFERENTIABILITY_AT_POINT", "primaryMethod": "$|x-2|$의 뾰족점 $x=2$에서 좌·우미분계수 $\\mp h(2)$가 같으려면 $h(2)=0$이어야 함을 이용한다.", "decisiveStep": "$h(2)=4+2a=0$에서 $a=-2$를 바로 구하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "미분계수와 도함수", "l3": "미분가능성과 연속", "l4": "미분가능 조건"}, "ptTplCandidate": {"problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION", "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION", "why": "절댓값 일차식과 이차식 곱의 미분가능 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "절댓값이 $0$이 되는 $x=2$에서 곱해진 이차식이 $0$이 되면 된다.", "level": "하", "item4slot": {"domain": "미분", "skill": "미분가능", "concept": "절댓값"}, "hold": ""}
```

## Q14

- 형식: 객관식  
- 배점: 4.0

### 발문

좌표평면 위의 원점 \$\\mathrm{O}\$에서 곡선 \$y=x^4-2x^2+21\$에 그은 두 접선의 접점과 원점 \$\\mathrm{O}\$가 이루는 삼각형의 넓이는?

### 선지

① \$12\\sqrt{3}\$ ② \$16\\sqrt{3}\$ ③ \$20\\sqrt{3}\$ ④ \$24\\sqrt{3}\$ ⑤ \$28\\sqrt{3}\$

### 정답

④

### 해설

접점을 \$(t, t^4-2t^2+21)\$이라 하면 \$f'(t) \= 4t^3 \- 4t\$이므로 접선의 방정식은 \$\$ y \= (4t^3-4t)(x-t) \+ t^4 \- 2t^2 \+ 21 \$\$ 이 직선이 원점 \$(0, 0)\$을 지나므로 \$\$ 0 \= \-4t^4 \+ 4t^2 \+ t^4 \- 2t^2 \+ 21 \\implies 3t^4 \- 2t^2 \- 21 \= 0 \\implies (3t^2+7)(t^2-3) \= 0 \$\$ \$t^2 \= 3\$이므로 \$t \= \\pm\\sqrt{3}\$이다. 두 접점의 좌표는 \$(-\\sqrt{3}, 24)\$와 \$(\\sqrt{3}, 24)\$이므로 삼각형의 밑변 길이는 \$2\\sqrt{3}\$, 높이는 \$24\$이다. 따라서 삼각형의 넓이는 \$\\frac{1}{2} \\cdot 2\\sqrt{3} \\cdot 24 \= 24\\sqrt{3}\$이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "14", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-05", "subUnitKey": "H15-M2-05-TANGENT", "conceptClusterKey": "CC_M2_TANGENT_EXTERNAL", "primaryMethod": "원점을 지나는 접선 조건 $f(t)=tf'(t)$에서 복이차방정식 $(3t^2+7)(t^2-3)=0$을 풀어 삼각형 넓이를 구한다.", "decisiveStep": "원점 대입으로 $t=\\pm\\sqrt{3}$을 찾고 두 접점이 수평선 $y=24$ 위에 있음을 이용하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "도함수의 활용(1)", "l3": "접선", "l4": "접선의 방정식"}, "ptTplCandidate": {"problemTypeKey": "PT_TANGENT_DERIVATIVE", "templateKey": "TPL_TANGENT_CONSTRUCTION", "why": "곡선 밖의 점(원점)에서 사차함수에 그은 두 접선과 넓이"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "곡선 밖 점에서의 접선 방정식을 세워 복이차식을 인수분해하고 삼각형 넓이까지 구해야 한다.", "level": "중", "item4slot": {"domain": "미분", "skill": "접선", "concept": "접선의방정식"}, "hold": ""}
```

## Q15

- 형식: 객관식  
- 배점: 4.0

### 발문

함수 \$f(x)=\\begin{cases} 2x+3 & (x \\le \-1) \\ \-2x+3 & (x \\ge 1\) \\end{cases}\$의 그래프가 오른쪽 그림과 같다. 두 점 \$\\mathrm{A}(-1, 1), \\mathrm{B}(1, 1)\$ 사이를 \$-1 \< x \< 1\$에서 정의된 함수 \$y=ax^2+bx+c\$의 그래프로 연결하여 모든 실수 \$x\$에 대하여 미분가능한 함수의 그래프가 되도록 할 때, 상수 \$a, b, c\$에 대하여 \$a^2+b^2+c^2\$의 값을 구하여라.

### 선지

① 3 ② 4 ③ 5 ④ 6 ⑤ 7

### 정답

③

### 해설

\$p(x) \= ax^2 \+ bx \+ c\$가 \$x=-1\$과 \$x=1\$에서 두 반직선과 매끄럽게 연결되려면 함숫값과 미분계수가 모두 같아야 한다.

1. \$p(-1) \= a \- b \+ c \= 1\$, \$p(1) \= a \+ b \+ c \= 1 \\implies b \= 0\$, \$a \+ c \= 1\$  
2. \$p'(-1) \= \-2a \+ b \= 2 \\implies a \= \-1\$, 따라서 \$c \= 2\$ (이때 \$p'(1) \= 2a \= \-2\$도 일치한다.) 그러므로 \$a^2 \+ b^2 \+ c^2 \= (-1)^2 \+ 0^2 \+ 2^2 \= 5\$이다. 정답은 ③이다.

```
{"type": "svg_coordinate_graph", "width": 280, "height": 220, "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 220\" width=\"280\" height=\"220\"><rect width=\"280\" height=\"220\" fill=\"#ffffff\"/><line x1=\"25\" y1=\"165\" x2=\"255\" y2=\"165\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"20\" x2=\"140\" y2=\"200\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"257\" y=\"169\" font-size=\"12\" fill=\"#1e293b\">x</text><text x=\"145\" y=\"24\" font-size=\"12\" fill=\"#1e293b\">y</text><text x=\"128\" y=\"179\" font-size=\"11\" fill=\"#475569\">O</text><text x=\"88\" y=\"179\" font-size=\"11\" fill=\"#475569\">-1</text><text x=\"182\" y=\"179\" font-size=\"11\" fill=\"#475569\">1</text><text x=\"128\" y=\"124\" font-size=\"11\" fill=\"#475569\">1</text><line x1=\"45\" y1=\"200\" x2=\"95\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"185\" y1=\"120\" x2=\"235\" y2=\"200\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"95\" y1=\"120\" x2=\"95\" y2=\"165\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/><line x1=\"185\" y1=\"120\" x2=\"185\" y2=\"165\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/><circle cx=\"95\" cy=\"120\" r=\"3.5\" fill=\"#2563eb\"/><circle cx=\"185\" cy=\"120\" r=\"3.5\" fill=\"#2563eb\"/><text x=\"65\" y=\"114\" font-size=\"11\" fill=\"#1e293b\">A(-1,1)</text><text x=\"188\" y=\"114\" font-size=\"11\" fill=\"#1e293b\">B(1,1)</text></svg>"}
```

```
{"sourceQid": "15", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-04", "subUnitKey": "H15-M2-04-DERIVATIVE", "conceptClusterKey": "CC_M2_PIECEWISE_DIFF", "primaryMethod": "이차함수 $ax^2+bx+c$가 $x=\\pm 1$에서 두 직선과 함숫값 $1$ 및 기울기 $\\pm 2$를 맞추도록 연립한다.", "decisiveStep": "양 끝 함숫값과 미분계수 조건으로 $a=-1, b=0, c=2$를 결정하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "미분계수와 도함수", "l3": "미분가능성과 연속", "l4": "미분가능 조건"}, "ptTplCandidate": {"problemTypeKey": "PT_DIFFERENTIABILITY_CONDITION", "templateKey": "TPL_DIFFERENTIABILITY_POINT_CONDITION", "why": "두 반직선을 이차함수로 매끄럽게 연결하는 미분가능 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B23", "difficultyReason": "양 끝점에서 연속 조건 2개와 미분계수 조건 2개를 연립해 이차식을 결정해야 한다.", "level": "중", "item4slot": {"domain": "미분", "skill": "미분가능", "concept": "이차함수"}, "hold": ""}
```

## Q16

- 형식: 객관식  
- 배점: 4.0

### 발문

함수 \$y=f(x)\$의 그래프가 아래 그림과 같다. \$\\lim\_{x \\to 2-} f(x)f(1-x) \+ \\lim\_{x \\to 1-} f(x)f(x^2-2)\$의 값을 구하여라.

### 선지

① \-1 ② 0 ③ 1 ④ 2 ⑤ 3

### 정답

①

### 해설

그래프에서 각 극한값을 계산한다.

1. \$x \\to 2-\$일 때 \$f(x) \\to 2\$이고, \$1-x \\to \-1+\$이므로 \$f(1-x) \\to \-2\$이다. 따라서 첫째 극한은 \$2 \\cdot (-2) \= \-4\$이다.  
2. \$x \\to 1-\$일 때 \$f(x) \\to 1\$이고, \$x^2-2 \\to \-1-\$이므로 \$f(x^2-2) \\to 3\$이다. 따라서 둘째 극한은 \$1 \\cdot 3 \= 3\$이다. 그러므로 구하는 합은 \$-4 \+ 3 \= \-1\$이다. 정답은 ①이다.

```
{"type": "svg_coordinate_graph", "width": 320, "height": 230, "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 230\" width=\"320\" height=\"230\"><rect width=\"320\" height=\"230\" fill=\"#ffffff\"/><g stroke=\"#e2e8f0\" stroke-width=\"1\"><line x1=\"65\" y1=\"20\" x2=\"65\" y2=\"205\"/><line x1=\"115\" y1=\"20\" x2=\"115\" y2=\"205\"/><line x1=\"215\" y1=\"20\" x2=\"215\" y2=\"205\"/><line x1=\"265\" y1=\"20\" x2=\"265\" y2=\"205\"/><line x1=\"30\" y1=\"45\" x2=\"295\" y2=\"45\"/><line x1=\"30\" y1=\"75\" x2=\"295\" y2=\"75\"/><line x1=\"30\" y1=\"105\" x2=\"295\" y2=\"105\"/><line x1=\"30\" y1=\"165\" x2=\"295\" y2=\"165\"/><line x1=\"30\" y1=\"195\" x2=\"295\" y2=\"195\"/></g><line x1=\"30\" y1=\"135\" x2=\"295\" y2=\"135\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"165\" y1=\"20\" x2=\"165\" y2=\"210\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"153\" y=\"149\" font-size=\"11\" fill=\"#475569\">O</text><text x=\"103\" y=\"149\" font-size=\"11\" fill=\"#475569\">-1</text><text x=\"212\" y=\"149\" font-size=\"11\" fill=\"#475569\">1</text><text x=\"262\" y=\"149\" font-size=\"11\" fill=\"#475569\">2</text><text x=\"153\" y=\"109\" font-size=\"11\" fill=\"#475569\">1</text><text x=\"153\" y=\"79\" font-size=\"11\" fill=\"#475569\">2</text><text x=\"153\" y=\"49\" font-size=\"11\" fill=\"#475569\">3</text><text x=\"148\" y=\"199\" font-size=\"11\" fill=\"#475569\">-2</text><line x1=\"65\" y1=\"75\" x2=\"115\" y2=\"45\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"115\" y1=\"195\" x2=\"165\" y2=\"135\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"165\" y1=\"135\" x2=\"215\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"215\" y1=\"105\" x2=\"265\" y2=\"75\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"45\" r=\"3.5\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"195\" r=\"3.5\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"135\" r=\"3.5\" fill=\"#2563eb\"/><circle cx=\"215\" cy=\"105\" r=\"3.5\" fill=\"#2563eb\"/><circle cx=\"265\" cy=\"75\" r=\"3.5\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>"}
```

```
{"sourceQid": "16", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-01", "subUnitKey": "H15-M2-01-LIMIT", "conceptClusterKey": "CC_M2_ONE_SIDED_LIMIT", "primaryMethod": "합성된 입력 $1-x \to -1+$과 $x^2-2 \to -1-$의 접근 방향을 구분해 그래프에서 극한값을 읽는다.", "decisiveStep": "$1-x$의 음수 기울기로 인한 방향 반전($-1+$)과 $x^2-2$의 접근 방향($-1-$)을 구별하는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 극한", "l3": "함수의 극한", "l4": "좌극한·우극한"}, "ptTplCandidate": {"problemTypeKey": "PT_LIMIT_VALUE_CALC", "templateKey": "TPL_LIMIT_DIRECTIONAL_APPROACH", "why": "그래프에서 합성함수 좌우극한 곱의 합 계산"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "두 합성식 $1-x$와 $x^2-2$의 접근 방향을 각각 판별해 그래프에서 정확한 극한값을 읽어야 한다.", "level": "상", "item4slot": {"domain": "극한", "skill": "그래프", "concept": "합성함수"}, "hold": ""}
```

## Q17

- 형식: 객관식  
- 배점: 4.2

### 발문

최고차항의 계수가 \$1\$이고 \$f(1)=0\$인 삼차함수 \$f(x)\$가 \$\$\\lim\_{x \\to 2} \\frac{f(x)}{(x-2){f'(x)}^2} \= \\frac{1}{5}\$\$ 을 만족시킬 때, \$f(4)\$의 값을 구하시오.

### 선지

① 36 ② 42 ③ 48 ④ 54 ⑤ 60

### 정답

②

### 해설

\$x \\to 2\$일 때 분모가 \$0\$으로 가고 극한값이 존재하므로 \$f(2) \= 0\$이다. \$f(x) \= (x-1)(x-2)(x-r)\$로 둘 수 있다. 만약 \$r \= 2\$이면 \$f(x) \= (x-1)(x-2)^2\$, \$f'(x) \= (x-2)(3x-4)\$가 되어 \$\\frac{f(x)}{(x-2){f'(x)}^2} \= \\frac{x-1}{(x-2)(3x-4)^2}\$가 발산하므로 모순이다. 따라서 \$r \\ne 2\$이고 \$f'(2) \\ne 0\$이므로 \$\$ \\lim\_{x \\to 2} \\frac{f(x)-f(2)}{x-2} \\cdot \\frac{1}{{f'(x)}^2} \= \\frac{f'(2)}{{f'(2)}^2} \= \\frac{1}{f'(2)} \= \\frac{1}{5} \\implies f'(2) \= 5 \$\$ \$f'(2) \= (2-1)(2-r) \= 2 \- r \= 5 \\implies r \= \-3\$이다. 그러므로 \$f(x) \= (x-1)(x-2)(x+3)\$이고 \$f(4) \= 3 \\cdot 2 \\cdot 7 \= 42\$이다. 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "17", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-03", "subUnitKey": "H15-M2-03-DERIVATIVE_DEFINITION", "conceptClusterKey": "CC_M2_POLY_DIFF_FACTOR", "primaryMethod": "0/0 꼴 조건으로 $f(2)=0$을 얻고, $x=2$ 중근을 배제한 뒤 $\frac{1}{f'(2)}=\frac{1}{5}$로 삼차식을 완성한다.", "decisiveStep": "$r=2$일 때 극한이 발산함을 배제하고 $\frac{1}{f'(2)}=\frac{1}{5}$을 도출하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "미분계수와 도함수", "l3": "미분계수", "l4": "정의로 미분계수"}, "ptTplCandidate": {"problemTypeKey": "PT_DERIVATIVE_DEFINITION", "templateKey": "TPL_DERIVATIVE_LIMIT_REDUCTION", "why": "도함수가 포함된 극한식으로 삼차함수 결정"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B34", "difficultyReason": "0/0 꼴로 $f(2)=0$을 찾은 뒤 이중근 여부 판별과 미분계수 정의 환원을 거쳐야 한다.", "level": "상", "item4slot": {"domain": "미분", "skill": "인수정리", "concept": "미분계수"}, "hold": ""}
```

## Q18

- 형식: 객관식  
- 배점: 4.2

### 발문

두 함수 \$f(x)=x^2\$과 \$g(x)=-(x-9)^2+k,(k\>0)\$에 대하여 곡선 \$y=f(x)\$ 위의 점 \$\\mathrm{P}(1, 1)\$에서의 접선을 \$l\$이라 하자. 직선 \$l\$에 곡선 \$y=g(x)\$가 접할 때의 접점을 \$\\mathrm{Q}\$, 곡선 \$y=g(x)\$와 \$x\$축이 만나는 두 점을 각각 \$\\mathrm{R, S}\$라 할 때, 삼각형 \$\\mathrm{QRS}\$의 넓이와 \$k\$의 합을 구하여라. (단, 두 함수 \$f(x), g(x)\$의 그래프는 서로 만나지 않는다.)

### 선지

① 68 ② 72 ③ 74 ④ 76 ⑤ 80

### 정답

④

### 해설

1. \$f'(x) \= 2x\$이므로 점 \$\\mathrm{P}(1, 1)\$에서의 접선 \$l\$의 방정식은 \$y \- 1 \= 2(x-1)\$, 즉 \$y \= 2x \- 1\$이다.  
2. \$g'(x) \= \-2(x-9)\$이므로 직선 \$l\$에 접하는 점 \$\\mathrm{Q}\$의 \$x\$좌표는 \$-2(x-9) \= 2 \\implies x \= 8\$이다. 점 \$\\mathrm{Q}\$는 직선 \$l\$ 위의 점이므로 \$\\mathrm{Q}(8, 15)\$이고, \$g(8) \= \-(8-9)^2 \+ k \= 15 \\implies k \= 16\$이다.  
3. \$g(x) \= \-(x-9)^2 \+ 16 \= 0\$에서 \$(x-9)^2 \= 16 \\implies x \= 5\$ 또는 \$x \= 13\$이므로 \$\\overline{\\mathrm{RS}} \= 13 \- 5 \= 8\$이다. 따라서 삼각형 \$\\mathrm{QRS}\$의 넓이는 \$\\frac{1}{2} \\cdot 8 \\cdot 15 \= 60\$이고, 구하는 합은 \$60 \+ 16 \= 76\$이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "18", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-05", "subUnitKey": "H15-M2-05-TANGENT", "conceptClusterKey": "CC_M2_COMMON_TANGENT", "primaryMethod": "접선 $l: y=2x-1$이 $g(x)$와 접하는 점 $\\mathrm{Q}(8, 15)$로 $k=16$을 구하고 $x$절편으로 삼각형 넓이를 계산한다.", "decisiveStep": "공통접선 $l$의 기울기 $2$와 $g'(x_Q)=2$를 연결해 $\\mathrm{Q}$ 좌표와 $k$를 차례로 구하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "도함수의 활용(1)", "l3": "접선", "l4": "접선의 방정식"}, "ptTplCandidate": {"problemTypeKey": "PT_TANGENT_DERIVATIVE", "templateKey": "TPL_TANGENT_CONSTRUCTION", "why": "두 이차함수의 공통접선과 x절편 삼각형 넓이 계산"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "접선 $l$, 접점 $\\mathrm{Q}$, 상수 $k$, $x$절편 두 개와 삼각형 넓이까지 여러 단계를 정확히 이어야 한다.", "level": "중", "item4slot": {"domain": "미분", "skill": "접선", "concept": "공통접선"}, "hold": ""}
```

## Q19

- 형식: 객관식  
- 배점: 4.2

### 발문

두 집합 \$A \= {(a, b) \\mid a^2+b^2=4a+2b-4}\$, \$B \= {(a, b) \\mid 3a+4b=k}\$에 대하여 \$f(k)=n(A \\cap B)\$라 할 때, 이차함수 \$g(x)\$는 다음 조건을 만족시킨다. (가) 최고차항의 계수는 \$1\$이다. (나) \$g(2)=0\$ (다) 함수 \$f(x)g(x)\$의 불연속인 점의 개수가 \$1\$이다. 실수 \$k\$에 대하여 \$g(4)\$의 최솟값을 구하시오.

### 선지

① \-26 ② \-24 ③ \-22 ④ \-20 ⑤ \-18

### 정답

③

### 해설

원 \$A\$의 방정식은 \$(a-2)^2 \+ (b-1)^2 \= 1\$이므로 중심은 \$(2, 1)\$, 반지름은 \$1\$이다. 중심 \$(2, 1)\$에서 직선 \$3a+4b-k=0\$까지의 거리 \$d \= \\frac{\|6+4-k\|}{5} \= \\frac{\|k-10\|}{5}\$이다. \$d=1\$인 \$k=5, 15\$에서 \$f(k)\$가 불연속이다. 최고차항 계수가 \$1\$이고 \$g(2)=0\$인 이차함수를 \$g(x) \= (x-2)(x-r)\$이라 하자. \$f(x)g(x)\$의 불연속점이 \$1\$개이려면 \$x=5\$와 \$x=15\$ 중 정확히 한 곳에서만 \$g(x)=0\$이어야 하므로 \$r=5\$ 또는 \$r=15\$이다.

- \$r=5\$: \$g(4) \= (4-2)(4-5) \= \-2\$  
- \$r=15\$: \$g(4) \= (4-2)(4-15) \= \-22\$ 따라서 \$g(4)\$의 최솟값은 \$-22\$이다. 정답은 ③이다.

```
"NONE"
```

```
{"sourceQid": "19", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-02", "subUnitKey": "H15-M2-02-CONTINUITY", "conceptClusterKey": "CC_M2_PRODUCT_CONT", "primaryMethod": "원·직선 교점 수 $f(k)$의 불연속점 $k=5, 15$ 중 하나만 $g(x)=(x-2)(x-r)$이 상쇄하도록 $r$을 고른다.", "decisiveStep": "불연속점 $5, 15$ 중 정확히 하나만 근으로 갖도록 $r\\in\\{5, 15\\}$를 비교하는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 연속", "l3": "연속 조건", "l4": "구간별 함수"}, "ptTplCandidate": {"problemTypeKey": "PT_CONTINUITY_CONDITION", "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH", "why": "원-직선 교점 개수 함수와 이차함수 곱의 불연속점 개수 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "기하 조건으로 $f(k)$의 불연속점을 구한 뒤 곱함수의 불연속점 1개 조건을 만족하는 최솟값을 찾아야 한다.", "level": "상", "item4slot": {"domain": "연속", "skill": "인수", "concept": "이차함수"}, "hold": ""}
```

## Q20

- 형식: 객관식  
- 배점: 4.2

### 발문

실수 \$a\$에 대하여 실수 전체의 집합에서 정의된 함수 \$f(x)\$가 다음을 만족시킨다. (가) \$-1 \\le x \< 1\$일 때, \$f(x) \= \\begin{cases} a & (-1 \\le x \< 0\) \\ 3-x^2 & (0 \\le x \< 1\) \\end{cases}\$ (나) 모든 실수 \$x\$에 대하여 \$f(x)=f(x+2)\$이다. 함수 \$\|f(x)+c\|\$ (\$c\$는 실수)가 실수 전체의 집합에서 연속일 때, \$a-c\$의 최댓값과 최솟값의 합을 구하여라.

### 선지

① 6 ② 7 ③ 8 ④ 9 ⑤ 10

### 정답

⑤

### 해설

주기 \$2\$이므로 \$x=0\$과 \$x=1\$에서 \$\|f(x)+c\|\$가 연속이면 실수 전체에서 연속이다.

1. \$x=0\$: \$\|a+c\| \= \|3+c\|\$  
2. \$x=1\$: \$\|2+c\| \= \|a+c\|\$ 따라서 \$\|3+c\| \= \|2+c\|\$이므로 \$(3+c)^2 \= (2+c)^2 \\implies 6c \+ 9 \= 4c \+ 4 \\implies c \= \-\\frac{5}{2}\$이다. 이를 \$\|a+c\| \= \|3+c\|\$에 대입하면 \$\\left\|a \- \\frac{5}{2}\\right\| \= \\frac{1}{2}\$이므로 \$a \= 2\$ 또는 \$a \= 3\$이다. 따라서 \$a \- c\$의 값은 \$\\frac{9}{2}\$ 또는 \$\\frac{11}{2}\$이고, 최댓값과 최솟값의 합은 \$\\frac{9}{2} \+ \\frac{11}{2} \= 10\$이다. 정답은 ⑤이다.

```
"NONE"
```

```
{"sourceQid": "20", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-02", "subUnitKey": "H15-M2-02-CONTINUITY", "conceptClusterKey": "CC_M2_ABS_PERIODIC_CONT", "primaryMethod": "주기 2 함수에서 $|f(x)+c|$의 $x=0, 1$ 연속 조건 $|a+c|=|3+c|=|2+c|$를 연립해 $c, a$를 구한다.", "decisiveStep": "절댓값 등식 $|3+c|=|2+c|$에서 $c=-\frac{5}{2}$를 먼저 구하는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 연속", "l3": "연속 조건", "l4": "구간별 함수"}, "ptTplCandidate": {"problemTypeKey": "PT_CONTINUITY_CONDITION", "templateKey": "TPL_CONTINUITY_PIECEWISE_BOUNDARY_MATCH", "why": "주기함수의 절댓값 평행이동 연속 조건"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "주기함수 경계 두 곳에서 절댓값이 포함된 연속 조건을 연립해 모든 가능한 $(a, c)$를 구해야 한다.", "level": "상", "item4slot": {"domain": "연속", "skill": "절댓값", "concept": "주기함수"}, "hold": ""}
```

## Q21

- 형식: 서답형  
- 배점: 10.0

### 발문

곡선 \$y=\\sqrt{6x}\$ 위의 점 \$\\mathrm{A}(a, b)\$에서 \$x\$축에 내린 수선의 발을 \$\\mathrm{B}\$라 하자. 원점 \$\\mathrm{O}\$가 중심이고, 점 \$\\mathrm{A}\$와 점 \$\\mathrm{B}\$를 각각 지나는 두 원의 반지름의 길이의 차를 \$f(a)\$라 할 때, \$\\lim\_{a \\to \\infty} \\frac{2}{3}f(a)\$의 값을 구하시오.

### 선지

없음

### 정답

2

### 해설

점 \$\\mathrm{A}(a, \\sqrt{6a})\$, 점 \$\\mathrm{B}(a, 0)\$ (\$a \> 0\$)이므로 두 원의 반지름은 각각 \$\$ \\overline{\\mathrm{OA}} \= \\sqrt{a^2+6a}, \\quad \\overline{\\mathrm{OB}} \= a \$\$ 따라서 \$f(a) \= \\sqrt{a^2+6a} \- a\$이다. 분자를 유리화하여 극한을 구하면 \$\$ \\begin{aligned} \\lim\_{a \\to \\infty} f(a) &= \\lim\_{a \\to \\infty} \\frac{(a^2+6a)-a^2}{\\sqrt{a^2+6a}+a} \\ &= \\lim\_{a \\to \\infty} \\frac{6}{\\sqrt{1+\\frac{6}{a}}+1} \= \\frac{6}{1+1} \= 3 \\end{aligned} \$\$ 그러므로 \$\\lim\_{a \\to \\infty} \\frac{2}{3}f(a) \= \\frac{2}{3} \\cdot 3 \= 2\$이다.

```
{"type": "svg_coordinate_graph", "width": 280, "height": 240, "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 240\" width=\"280\" height=\"240\"><rect width=\"280\" height=\"240\" fill=\"#ffffff\"/><line x1=\"20\" y1=\"150\" x2=\"265\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><line x1=\"110\" y1=\"20\" x2=\"110\" y2=\"225\" stroke=\"#1e293b\" stroke-width=\"1.4\"/><text x=\"267\" y=\"154\" font-size=\"12\" fill=\"#1e293b\">x</text><text x=\"115\" y=\"24\" font-size=\"12\" fill=\"#1e293b\">y</text><text x=\"97\" y=\"164\" font-size=\"11\" fill=\"#475569\">O</text><circle cx=\"110\" cy=\"150\" r=\"65\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.3\"/><circle cx=\"110\" cy=\"150\" r=\"85\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.3\"/><path d=\"M 110 150 Q 150 95 250 65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"175\" y1=\"95\" x2=\"175\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/><circle cx=\"175\" cy=\"95\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"180\" y=\"92\" font-size=\"11\" fill=\"#1e293b\">A(a,b)</text><circle cx=\"175\" cy=\"150\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"178\" y=\"164\" font-size=\"11\" fill=\"#1e293b\">B</text></svg>"}
```

```
{"sourceQid": "21", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-01", "subUnitKey": "H15-M2-01-LIMIT", "conceptClusterKey": "CC_M2_LIMIT_GEOMETRY", "primaryMethod": "두 원의 반지름 $\\sqrt{a^2+6a}$와 $a$의 차를 유리화하여 $\\lim_{a\to\\infty}f(a)=3$을 구한다.", "decisiveStep": "반지름의 차 $\\sqrt{a^2+6a}-a$를 유리화해 $\frac{6}{2}=3$을 구하는 단계", "rpm": {"majorUnit": "함수의 극한과 연속", "midUnit": "함수의 극한", "l3": "함수의 극한", "l4": "극한값 계산"}, "ptTplCandidate": {"problemTypeKey": "PT_LIMIT_VALUE_CALC", "templateKey": null, "why": "동심원 반지름 차의 무한대 극한"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B23", "difficultyReason": "점 좌표를 두 원의 반지름으로 연결한 뒤 $\\infty-\\infty$ 유리화 극한을 계산하면 된다.", "level": "중", "item4slot": {"domain": "극한", "skill": "유리화", "concept": "무리함수"}, "hold": ""}
```

## Q22

- 형식: 서답형  
- 배점: 10.0

### 발문

그림과 같이 양수 \$a\$에 대하여 곡선 \$y=2x^2\$ 위의 점 \$\\mathrm{P}\_a(a, 2a^2)\$에서의 접선을 \$l\_a\$이라 하고, 직선 \$l\_a\$이 \$y\$축과 만나는 점을 \$\\mathrm{Y}\_a\$이라 하자. \$x\$축에 접하고 점 \$\\mathrm{P}\_a\$에서 직선 \$l\_a\$에 접하는 원을 \$C\_a\$, \$y\$축에 접하고 점 \$\\mathrm{P}\_a\$에서 직선 \$l\_a\$에 접하는 원을 \$C\_a'\$이라 할 때, 원 \$C\_a\$과 \$x\$축과의 교점을 \$\\mathrm{Q}\_a\$, 원 \$C\_a'\$과 \$y\$축과의 교점을 \$\\mathrm{R}*a\$이라 하자. \$\\lim*{a \\to \\infty} \\frac{\\overline{\\mathrm{OQ}\_a}}{\\overline{\\mathrm{Y}\_a \\mathrm{R}\_a}} \= k\$라 할 때, \$60k\$의 값을 구하시오. (단, \$\\mathrm{O}\$는 원점이고, 점 \$\\mathrm{Q}\_a\$의 \$x\$좌표와 점 \$\\mathrm{R}\_a\$의 \$y\$좌표는 양수이다.)

### 선지

없음

### 정답

30

### 해설

점 \$\\mathrm{P}\_a(a, 2a^2)\$에서의 접선 \$l\_a\$는 기울기가 \$4a\$이므로 \$y \= 4ax \- 2a^2\$이고, \$\\mathrm{Y}\_a(0, \-2a^2)\$이다. \$l\_a\$의 법선 방향은 \$(-4a, 1)\$이므로 원의 중심을 \$(a-4at, 2a^2+t)\$라 두면 반지름은 \$\|t\|D\$ (\$D \= \\sqrt{16a^2+1}\$)이다.

1. **\$x\$축에 접하는 원 \$C\_a\$:** \$\|2a^2+t\| \= \|t\|D \\implies 4a^4 \+ 4a^2 t \+ t^2 \= (16a^2+1)t^2 \\implies 4t^2 \- t \- a^2 \= 0\$ 따라서 \$t \= \\frac{1 \\pm D}{8}\$이다. \$\\mathrm{Q}\_a\$의 \$x\$좌표 \$a(1-4t) \> 0\$이므로 \$t \= \\frac{1-D}{8} \< 0\$을 택하면 \$\$\\overline{\\mathrm{OQ}\_a} \= a\\left(1 \- \\frac{1-D}{2}\\right) \= \\frac{a(1+D)}{2}\$\$  
2. **\$y\$축에 접하는 원 \$C\_a'\$:** \$\|a-4at\| \= \|t\|D \\implies a^2 \- 8a^2 t \+ 16a^2 t^2 \= (16a^2+1)t^2 \\implies t^2 \+ 8a^2 t \- a^2 \= 0\$ 따라서 \$t \= \-4a^2 \\pm aD\$이다. \$\\mathrm{R}\_a\$의 \$y\$좌표 \$2a^2+t \> 0\$이므로 \$t \= \-4a^2 \+ aD\$를 택하면 \$\$\\overline{\\mathrm{Y}*a\\mathrm{R}a} \= (2a^2+t) \- (-2a^2) \= 4a^2 \+ t \= aD\$\$ 따라서 구하는 극한값은 \$\$ k \= \\lim{a \\to \\infty} \\frac{\\frac{a(1+D)}{2}}{aD} \= \\lim*{a \\to \\infty} \\frac{1}{2}\\left(1 \+ \\frac{1}{\\sqrt{16a^2+1}}\\right) \= \\frac{1}{2} \$\$ 이므로 \$60k \= 60 \\cdot \\frac{1}{2} \= 30\$이다.

```
{"type": "svg_coordinate_graph", "width": 280, "height": 250, "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 250\" width=\"280\" height=\"250\"><rect width=\"280\" height=\"250\" fill=\"#ffffff\"/><line x1=\"25\" y1=\"185\" x2=\"265\" y2=\"185\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"20\" x2=\"90\" y2=\"235\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"267\" y=\"189\" font-size=\"12\" fill=\"#1e293b\">x</text><text x=\"95\" y=\"24\" font-size=\"12\" fill=\"#1e293b\">y</text><text x=\"78\" y=\"199\" font-size=\"11\" fill=\"#475569\">O</text><path d=\"M 40 60 Q 90 310 185 35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"75\" y1=\"230\" x2=\"205\" y2=\"45\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><circle cx=\"155\" cy=\"116\" r=\"3.5\" fill=\"#1e293b\"/><text x=\"161\" y=\"114\" font-size=\"11\" fill=\"#1e293b\">Pₐ</text><circle cx=\"192\" cy=\"148\" r=\"37\" fill=\"#eff6ff\" fill-opacity=\"0.35\" stroke=\"#059669\" stroke-width=\"1.4\"/><circle cx=\"122\" cy=\"92\" r=\"32\" fill=\"#fef3c7\" fill-opacity=\"0.35\" stroke=\"#d97706\" stroke-width=\"1.4\"/><circle cx=\"192\" cy=\"185\" r=\"3\" fill=\"#059669\"/><text x=\"186\" y=\"199\" font-size=\"11\" fill=\"#059669\">Qₐ</text><circle cx=\"90\" cy=\"92\" r=\"3\" fill=\"#d97706\"/><text x=\"71\" y=\"95\" font-size=\"11\" fill=\"#d97706\">Rₐ</text><circle cx=\"90\" cy=\"208\" r=\"3\" fill=\"#dc2626\"/><text x=\"72\" y=\"213\" font-size=\"11\" fill=\"#dc2626\">Yₐ</text></svg>"}
```

```
{"sourceQid": "22", "variationType": "NUMERIC", "standardCourse": "수학II", "courseKey": "M2", "curriculum": "2015", "standardUnitKey": "H15-M2-05", "subUnitKey": "H15-M2-05-TANGENT", "conceptClusterKey": "CC_M2_TANGENT_CIRCLE_LIMIT", "primaryMethod": "접선 $l_a$의 법선 벡터 $(-4a, 1)$ 매개변수로 두 원의 중심과 접점 $\\mathrm{Q}_a, \\mathrm{R}_a$를 구해 길이 비의 극한을 구한다.", "decisiveStep": "법선 방향 매개변수 $t$로 두 원의 반지름 조건을 이차방정식으로 세우고 양수 좌표 가지를 선택하는 단계", "rpm": {"majorUnit": "미분", "midUnit": "도함수의 활용(1)", "l3": "접선", "l4": "접선의 방정식"}, "ptTplCandidate": {"problemTypeKey": "PT_TANGENT_DERIVATIVE", "templateKey": "TPL_TANGENCY_RELATION_GEOMETRY", "why": "포물선 접선과 x축·y축에 접하는 두 원의 접점 길이 비 극한"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 5, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "접선의 법선 위 중심 좌표를 매개변수화하고 두 원 각각의 이차방정식 근을 부호 조건으로 선별해 극한까지 구해야 하는 최고난도 문항이다.", "level": "상", "item4slot": {"domain": "미분", "skill": "접선", "concept": "극한"}, "hold": ""}
```

