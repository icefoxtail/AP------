

```
{"stem": "26_효천고_1학기_기말_고1_유사", "sourceArchiveFile": "original/high/h1/1final/26_효천고_1학기_기말_고1_기출.js", "examFolder": "1final", "grade": "고1", "curriculum": "2022", "questionCount": 26, "totalScore": 100.0, "generatedAt": "2026-11-21"}
```

## Q01

- 형식: 객관식  
- 배점: 3.0

### 발문

행렬 \$\\begin{pmatrix}2&0&1\\ \-1&3&4\\end{pmatrix}\$은 \$m\\times n\$ 행렬이다. \$m-n\$의 값은? \[3점\]

### 선지

① \$-4\$ ② \$-3\$ ③ \$-2\$ ④ \$-1\$ ⑤ \$1\$

### 정답

④

### 해설

주어진 행렬은 행이 \$2\$개, 열이 \$3\$개이므로 \$2\\times3\$ 행렬이다. 따라서 \$m=2\$, \$n=3\$이므로 \$m-n=2-3=-1\$이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "1", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-09", "subUnitKey": "H22-C-09-MATRIX_BASIC", "conceptClusterKey": null, "primaryMethod": "행렬의 가로줄(행) 수 $m=2$와 세로줄(열) 수 $n=3$을 읽어 $m-n$을 구한다.", "decisiveStep": "$2\\times3$ 행렬임을 파악해 $m=2, n=3$을 대입한다.", "rpm": {"majorUnit": "행렬", "midUnit": "행렬", "l3": "행렬의 뜻", "l4": "m×n 행렬"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_MATRIX_ORDER", "templateKey": "TPL_H1_MATRIX_DIM_DIFF", "why": "high1.json(H1-RPM-198: 행렬의 뜻) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "행렬의 행과 열의 개수를 직접 세어 빼는 1단계 문항이다.", "level": "하", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "행렬", "src": "stem", "quote": "$m\\times n$ 행렬"}], "method": [{"term": "행렬", "src": "solution", "quote": "행이 $2$개, 열이 $3$개", "evidenceType": "IMPLIED", "justification": "행과 열의 개수 판독"}], "pattern": [{"term": "부호", "src": "solution", "quote": "2-3=-1"}], "trap": [{"term": "자연수", "src": "solution", "quote": "$2\\times3$ 행렬"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q02

- 형식: 객관식  
- 배점: 3.0

### 발문

다음 중 옳지 않은 것은? \[3점\]

### 선지

① \$4\!=4\\times3\\times2\\times1\$ ② \${}*{6}P*{2}=6\\times5\$ ③ \${}*{6}C*{0}=0\$ ④ \${}*{6}C*{4}=\\dfrac{6\\times5}{2\\times1}\$ ⑤ \${}*{6}C*{4}={}*{6}C*{2}\$

### 정답

③

### 해설

① \$4\!=4\\times3\\times2\\times1=24\$이므로 옳다. ② \${}*{6}P*{2}=6\\times5=30\$이므로 옳다. ③ \$6\$개에서 \$0\$개를 택하는 경우는 \$1\$가지이므로 \${}*{6}C*{0}=1\\ne0\$이다. 따라서 옳지 않다. ④, ⑤ \${}*{6}C*{4}={}*{6}C*{2}=\\dfrac{6\\times5}{2\\times1}=15\$이므로 옳다. 정답은 ③이다.

```
"NONE"
```

```
{"sourceQid": "2", "variationType": "STRUCTURAL", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-08", "subUnitKey": "H22-C-08-COMBINATION", "conceptClusterKey": null, "primaryMethod": "계승, 순열, 조합의 정의와 성질(${}_{n}C_{0}=1$, ${}_{n}C_{r}={}_{n}C_{n-r}$)을 선지별로 대조한다.", "decisiveStep": "${}_{6}C_{0}=1$임을 확인해 ${}_{6}C_{0}=0$이 거짓임을 판별한다.", "rpm": {"majorUnit": "경우의 수", "midUnit": "순열과 조합", "l3": "조합", "l4": "순열과 조합의 기본 성질"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_PERM_COMB_DEF_TF", "templateKey": "TPL_H1_COMB_ZERO_TRAP", "why": "high1.json(H1-RPM-194: 조합의 수) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "순열·조합·계승의 기본 정의를 확인해 틀린 등식을 고르는 1단계 문항이다.", "level": "하", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "조합", "src": "choices", "quote": "{}_{6}C_{0}=0"}, {"term": "순열", "src": "choices", "quote": "{}_{6}P_{2}=6\\times5"}], "method": [{"term": "조합", "src": "solution", "quote": "{}_{6}C_{0}=1\\ne0", "evidenceType": "IMPLIED", "justification": "조합 기본 정의 대조"}], "pattern": [{"term": "상등", "src": "choices", "quote": "{}_{6}C_{4}={}_{6}C_{2}"}], "trap": [{"term": "곱", "src": "solution", "quote": "4\\times3\\times2\\times1=24"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q03

- 형식: 객관식  
- 배점: 3.0

### 발문

두 행렬 \$A=\\begin{pmatrix}1\&a\\ 0&-2\\end{pmatrix}\$, \$B=\\begin{pmatrix}3&6\\ b&-6\\end{pmatrix}\$에 대하여 \$3A=B\$일 때, \$a+b\$의 값은? \[3점\]

### 선지

① \$2\$ ② \$3\$ ③ \$4\$ ④ \$5\$ ⑤ \$6\$

### 정답

①

### 해설

\$3A=\\begin{pmatrix}3&3a\\ 0&-6\\end{pmatrix}=\\begin{pmatrix}3&6\\ b&-6\\end{pmatrix}=B\$이다. 같은 위치의 성분끼리 비교하면 \$3a=6 \\implies a=2\$, \$b=0\$이다. 따라서 \$a+b=2+0=2\$이다. 정답은 ①이다.

```
"NONE"
```

```
{"sourceQid": "3", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-09", "subUnitKey": "H22-C-09-MATRIX_BASIC", "conceptClusterKey": null, "primaryMethod": "행렬 $A$에 $3$을 실수배한 뒤 행렬 $B$의 같은 위치 성분과 비교한다.", "decisiveStep": "$3a=6$과 $b=0$을 동시에 얻어 합한다.", "rpm": {"majorUnit": "행렬", "midUnit": "행렬", "l3": "행렬의 실수배", "l4": "서로 같은 행렬"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_MATRIX_EQUALITY", "templateKey": "TPL_H1_MATRIX_SCALAR_EQUAL", "why": "high1.json(H1-RPM-199: 서로 같은 행렬) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "실수배와 서로 같은 행렬의 정의를 바로 적용하는 1단계 문항이다.", "level": "하", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "행렬", "src": "stem", "quote": "두 행렬"}, {"term": "상등", "src": "stem", "quote": "3A=B"}], "method": [{"term": "상등", "src": "solution", "quote": "같은 위치의 성분끼리 비교하면", "evidenceType": "IMPLIED", "justification": "행렬 상등 조건 적용"}], "pattern": [{"term": "합", "src": "solution", "quote": "a+b=2+0=2"}], "trap": [{"term": "곱", "src": "solution", "quote": "3a=6"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q04

- 형식: 객관식  
- 배점: 3.0

### 발문

이차함수 \$y=x^2-5x-14\$의 그래프와 \$x\$축이 만나는 두 점의 \$x\$좌표를 각각 \$a\$, \$b\$라 할 때, \$a+b\$의 값은? \[3점\]

### 선지

① \$3\$ ② \$5\$ ③ \$7\$ ④ \$9\$ ⑤ \$14\$

### 정답

②

### 해설

\$x\$축과의 교점의 \$x\$좌표는 이차방정식 \$x^2-5x-14=0\$의 두 근이다. \$(x-7)(x+2)=0\$이므로 \$x=7\$ 또는 \$x=-2\$이다. 따라서 \$a+b=7+(-2)=5\$이다. 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "4", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-05", "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH", "conceptClusterKey": null, "primaryMethod": "이차방정식 $x^2-5x-14=0$을 인수분해해 두 $x$절편을 구하고 더한다.", "decisiveStep": "$(x-7)(x+2)=0$에서 두 근 $7, -2$를 구해 합한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "이차방정식과 이차함수", "l3": "이차함수와 이차방정식", "l4": "이차함수의 그래프와 x축의 교점"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_QUAD_X_INTERCEPT_SUM", "templateKey": "TPL_H1_QUAD_FACTOR_ROOT_SUM", "why": "high1.json(H1-RPM-125: 이차함수의 그래프와 x축의 교점) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "$x$축과의 교점을 인수분해로 바로 구해 합산하는 1단계 문항이다.", "level": "하", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "이차함수", "src": "stem", "quote": "이차함수 $y=x^2-5x-14$"}, {"term": "x절편", "src": "solution", "quote": "교점의 $x$좌표"}], "method": [{"term": "인수분해", "src": "solution", "quote": "(x-7)(x+2)=0", "evidenceType": "IMPLIED", "justification": "이차방정식 인수분해"}], "pattern": [{"term": "이차방정식", "src": "solution", "quote": "이차방정식 $x^2-5x-14=0$"}], "trap": [{"term": "부호", "src": "solution", "quote": "7+(-2)=5"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q05

- 형식: 객관식  
- 배점: 3.0

### 발문

두 이차함수 \$y=f(x)\$, \$y=g(x)\$의 그래프가 \$x\$좌표가 각각 \$-2\$, \$4\$인 두 점에서 만나고, \$-2\\lt x\\lt 4\$에서 \$y=g(x)\$의 그래프가 \$y=f(x)\$의 그래프보다 위쪽에 있다. 이차부등식 \$f(x)\\lt g(x)\$를 만족시키는 정수 \$x\$의 개수는? \[3점\]

### 선지

① \$1\$개 ② \$2\$개 ③ \$3\$개 ④ \$4\$개 ⑤ \$5\$개

### 정답

⑤

### 해설

\$f(x)\<g(x)\$는 \$y=f(x)\$의 그래프가 \$y=g(x)\$의 그래프보다 아래쪽에 있는 \$x\$의 범위이므로 \$-2\<x\<4\$이다. 이 범위에 속하는 정수 \$x\$는 \$-1, 0, 1, 2, 3\$의 \$5\$개이다. 정답은 ⑤이다.

```
{"status": "UNSUPPORTED", "reason": "구체적인 식 없이 개형과 교점 위치만으로 정의된 두 이차함수 그래프는 고정 계수 곡선 엔진에서 표현할 수 없어 발문에 그래프 위치 관계를 완결히 명시함"}
```

```
{"sourceQid": "5", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-05", "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH", "conceptClusterKey": null, "primaryMethod": "$f(x)<g(x)$의 해를 두 그래프의 상하 위치 관계로부터 $-2<x<4$로 읽고 정수 개수를 센다.", "decisiveStep": "$-2<x<4$ 안의 정수 $-1,0,1,2,3$을 정확히 센다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "부등식", "l3": "이차부등식", "l4": "이차부등식과 이차함수의 관계"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_QUAD_INEQ_GRAPH_READ", "templateKey": "TPL_H1_TWO_PARABOLA_INEQ_INT", "why": "high1.json(H1-RPM-166: 이차부등식과 이차함수의 그래프) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "주어진 두 그래프의 교점과 상하 관계에서 부등식의 해를 바로 읽어 정수를 세는 1단계 문항이다.", "level": "하", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "이차함수", "src": "stem", "quote": "두 이차함수"}, {"term": "이차부등식", "src": "stem", "quote": "이차부등식 $f(x)\\lt g(x)$"}], "method": [{"term": "교점", "src": "solution", "quote": "-2<x<4", "evidenceType": "IMPLIED", "justification": "그래프 상하 위치 관계 해석"}], "pattern": [{"term": "정수해", "src": "solution", "quote": "정수 $x$는 $-1, 0, 1, 2, 3$"}], "trap": [{"term": "등호조건", "src": "stem", "quote": "f(x)\\lt g(x)"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q06

- 형식: 객관식  
- 배점: 3.5

### 발문

\$z=\\dfrac{1+i}{\\sqrt2}\$일 때, \$z+z^2+z^3+\\cdots+z^{47}+z^{48}\$의 값은? \[3.5점\]

### 선지

① \$-3\$ ② \$-2\$ ③ \$-1\$ ④ \$0\$ ⑤ \$1\$

### 정답

④

### 해설

\$z^2=\\left(\\dfrac{1+i}{\\sqrt2}\\right)^2=\\dfrac{1+2i-1}{2}=i\$이고, \$z^4=i^2=-1\$, \$z^8=(-1)^2=1\$이다. \$z^4=-1\$이므로 \$z+z^5=z(1+z^4)=0\$이고, 마찬가지로 \$z^2+z^6=z^3+z^7=z^4+z^8=0\$이다. 따라서 연속한 \$8\$개 항의 합이 \$0\$이고 \$48=8\\times6\$이므로 \$z+z^2+\\cdots+z^{48}=6\\times0=0\$이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "6", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-04", "subUnitKey": "H22-C-04-COMPLEX_OPERATION", "conceptClusterKey": null, "primaryMethod": "$z^2=i, z^4=-1, z^8=1$의 주기성을 찾아 연속 $8$항씩 $0$으로 소거한다.", "decisiveStep": "$z^4=-1$로부터 연속 $8$항의 합이 $0$이고 $48$이 $8$의 배수임을 확인한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "복소수와 이차방정식", "l3": "복소수와 그 연산", "l4": "i의 거듭제곱과 주기성"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_COMPLEX_POWER_SUM", "templateKey": "TPL_H1_COMPLEX_8PERIOD_SUM", "why": "high1.json(H1-RPM-097: i의 거듭제곱) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "$z^2=i$와 $z^8=1$의 주기성을 찾아 48항의 합을 구하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "대입", "src": "solution", "quote": "48=8\\times6"}], "method": [{"term": "부호", "src": "solution", "quote": "z^4=i^2=-1", "evidenceType": "IMPLIED", "justification": "거듭제곱 주기성 도출"}], "pattern": [{"term": "합", "src": "solution", "quote": "연속한 $8$개 항의 합이 $0$"}], "trap": [{"term": "곱", "src": "solution", "quote": "6\\times0=0"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q07

- 형식: 객관식  
- 배점: 3.5

### 발문

\$x\$에 대한 이차방정식 \$x^2+2ax+a+6=0\$은 중근을 갖고, \$x\$에 대한 이차방정식 \$x^2+4x+a+2=0\$은 서로 다른 두 허근을 갖도록 하는 실수 \$a\$의 값은? \[3.5점\]

### 선지

① \$2\$ ② \$3\$ ③ \$4\$ ④ \$5\$ ⑤ \$6\$

### 정답

②

### 해설

첫째 방정식이 중근을 가지므로 판별식 \$\\dfrac{D\_1}{4}=a^2-(a+6)=(a-3)(a+2)=0\$에서 \$a=3\$ 또는 \$a=-2\$이다. 둘째 방정식이 서로 다른 두 허근을 가지므로 판별식 \$\\dfrac{D\_2}{4}=2^2-(a+2)=2-a\<0\$에서 \$a\>2\$이다. 따라서 조건을 만족하는 실수 \$a\$의 값은 \$3\$이다. 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "7", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-04", "subUnitKey": "H22-C-04-COMPLEX_ROOT", "conceptClusterKey": null, "primaryMethod": "두 이차방정식의 판별식 조건 $D_1=0$과 $D_2<0$을 연립해 $a$를 결정한다.", "decisiveStep": "$a=3,-2$ 중 $2-a<0$을 만족하는 $a=3$을 선택한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "복소수와 이차방정식", "l3": "이차방정식의 판별식", "l4": "판별식을 이용한 근의 판별"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_DISCRIMINANT_SYSTEM", "templateKey": "TPL_H1_TWO_QUAD_DISC_COND", "why": "high1.json(H1-RPM-107: 이차방정식의 근의 판별) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "중근($D_1=0$)과 허근($D_2<0$) 조건을 각각 세워 교집합을 구하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "이차방정식", "src": "stem", "quote": "이차방정식"}, {"term": "중근", "src": "stem", "quote": "중근을 갖고"}], "method": [{"term": "판별식", "src": "solution", "quote": "판별식 $\\dfrac{D_1}{4}=a^2-(a+6)", "evidenceType": "NAMED"}], "pattern": [{"term": "인수분해", "src": "solution", "quote": "(a-3)(a+2)=0"}], "trap": [{"term": "부호", "src": "solution", "quote": "2-a<0"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q08

- 형식: 객관식  
- 배점: 3.6

### 발문

\$0\\le x\\le 3\$에서 이차함수 \$f(x)=x^2-2ax+a^2-a-9\$의 최솟값이 \$0\$일 때, 실수 \$a\$의 값은? (단, \$a\\gt 0\$) \[3.6점\]

### 선지

① \$3\$ ② \$5\$ ③ \$7\$ ④ \$9\$ ⑤ \$11\$

### 정답

③

### 해설

\$f(x)=(x-a)^2-a-9\$이므로 꼭짓점의 \$x\$좌표는 \$a\$이다. \$0\<a\\le3\$이면 최솟값은 \$f(a)=-a-9\<0\$이므로 \$0\$이 될 수 없다. \$a\>3\$이면 구간 \$\[0,3\]\$이 꼭짓점의 왼쪽에 있으므로 최솟값은 \$f(3)=(3-a)^2-a-9=a^2-7a=a(a-7)=0\$이다. \$a\>3\$이므로 \$a=7\$이다. 정답은 ③이다.

```
"NONE"
```

```
{"sourceQid": "8", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-05", "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH", "conceptClusterKey": null, "primaryMethod": "표준형 $(x-a)^2-a-9$의 대칭축 $a$와 구간 $[0,3]$의 위치에 따라 최솟값 방정식을 푼다.", "decisiveStep": "$0<a\\le3$에서 $-a-9<0$임을 배제하고 $a>3$일 때 $f(3)=a^2-7a=0$을 푼다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "이차방정식과 이차함수", "l3": "이차함수의 최대, 최소", "l4": "축이 미지수인 이차함수의 최대, 최소"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_QUAD_MOVING_AXIS_MIN", "templateKey": "TPL_H1_QUAD_AXIS_SPLIT_MIN0", "why": "high1.json(H1-RPM-133: 축의 위치에 따른 이차함수의 최대, 최소) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "미지수 축 $a$의 구간 포함 여부에 따라 경우를 나누어 $a$를 결정하는 3단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "이차함수", "src": "stem", "quote": "이차함수 $f(x)=x^2-2ax+a^2-a-9$"}, {"term": "최솟값", "src": "stem", "quote": "최솟값이 $0$"}], "method": [{"term": "완전제곱식", "src": "solution", "quote": "(x-a)^2-a-9", "evidenceType": "IMPLIED", "justification": "표준형 변형"}, {"term": "경우분류", "src": "solution", "quote": "$0<a\\le3$이면", "evidenceType": "IMPLIED", "justification": "축과 구간의 위치 분류"}], "pattern": [{"term": "인수분해", "src": "solution", "quote": "a(a-7)=0"}], "trap": [{"term": "부호", "src": "solution", "quote": "-a-9<0"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q09

- 형식: 객관식  
- 배점: 3.6

### 발문

\$1800\$의 양의 약수 중에서 \$3\$의 배수의 개수는? \[3.6점\]

### 선지

① \$24\$ ② \$27\$ ③ \$30\$ ④ \$32\$ ⑤ \$36\$

### 정답

①

### 해설

\$1800=2^3\\times3^2\\times5^2\$이므로 양의 약수는 \$2^a3^b5^c\$ 꼴이다. \$3\$의 배수가 되려면 \$b\$가 \$1\$ 또는 \$2\$(\$2\$가지)여야 하고, \$a\$는 \$0,1,2,3\$(\$4\$가지), \$c\$는 \$0,1,2\$(\$3\$가지)이다. 따라서 곱의 법칙에 따라 \$4\\times2\\times3=24\$개이다. 정답은 ①이다.

```
"NONE"
```

```
{"sourceQid": "9", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-07", "subUnitKey": "H22-C-07-CORE", "conceptClusterKey": null, "primaryMethod": "$1800=2^3\\times3^2\\times5^2$에서 소인수 $3$의 지수를 $1$ 이상으로 제한해 곱의 법칙을 적용한다.", "decisiveStep": "$3$의 지수 선택을 $0,1,2$가 아닌 $1,2$($2$가지)로 제한한다.", "rpm": {"majorUnit": "경우의 수", "midUnit": "경우의 수", "l3": "합의 법칙과 곱의 법칙", "l4": "특정 수의 배수인 약수의 개수"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_COUNTING_DIVISOR_MULT", "templateKey": "TPL_H1_DIVISOR_MULTIPLE_COUNT", "why": "high1.json(H1-RPM-190: 약수의 개수) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "소인수분해 후 $3$의 지수만 $1$ 이상으로 고정해 곱의 법칙을 적용하는 1단계 문항이다.", "level": "하", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "소인수분해", "src": "solution", "quote": "1800=2^3\\times3^2\\times5^2"}], "method": [{"term": "곱의법칙", "src": "solution", "quote": "곱의 법칙에 따라", "evidenceType": "NAMED"}], "pattern": [{"term": "자연수", "src": "stem", "quote": "양의 약수"}], "trap": [{"term": "곱", "src": "solution", "quote": "4\\times2\\times3=24"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q10

- 형식: 객관식  
- 배점: 3.7

### 발문

출발 지점과 도착 지점 사이에 \$5\$개의 돌이 일렬로 놓인 징검다리가 있다. 출발 지점에서 첫 번째 돌까지 \$1\$칸, 이웃한 두 돌 사이 각 \$1\$칸, 마지막 돌에서 도착 지점까지 \$1\$칸으로 총 \$6\$칸을 건너야 한다. 한 번에 \$1\$칸 또는 \$2\$칸을 건널 수 있다고 할 때, 출발 지점에서 도착 지점까지 가는 방법의 수는? \[3.7점\]

### 선지

① \$8\$ ② \$9\$ ③ \$10\$ ④ \$12\$ ⑤ \$13\$

### 정답

⑤

### 해설

이동 구간 \$n\$칸을 건너는 방법의 수를 \$a\_n\$이라 하면 \$a\_0=1\$, \$a\_1=1\$이고, \$n\\ge2\$일 때 마지막 이동(\$1\$칸 또는 \$2\$칸)에 따라 \$a\_n=a\_{n-1}+a\_{n-2}\$이다. 차례로 계산하면 \$a\_2=2\$, \$a\_3=3\$, \$a\_4=5\$, \$a\_5=8\$, \$a\_6=13\$이다. 따라서 방법은 \$13\$가지이다. 정답은 ⑤이다.

```
{"status": "UNSUPPORTED", "reason": "징검다리 돌 배치 도식은 수학 도형/그래프 엔진 지원 대상이 아니므로 발문에 출발점·돌·도착점 간 이동 칸 수 구조를 텍스트로 완결히 명시함"}
```

```
{"sourceQid": "10", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-07", "subUnitKey": "H22-C-07-CORE", "conceptClusterKey": null, "primaryMethod": "$5$개의 돌과 양 끝 지점으로 총 $6$칸임을 파악하고 점화식 $a_n=a_{n-1}+a_{n-2}$로 $a_6$을 구한다.", "decisiveStep": "총 이동 칸 수가 $5+1=6$칸임을 확정하고 $a_6=13$을 계산한다.", "rpm": {"majorUnit": "경우의 수", "midUnit": "경우의 수", "l3": "합의 법칙과 곱의 법칙", "l4": "계단 오르기형 경우의 수"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_COUNTING_STAIRS", "templateKey": "TPL_H1_STEPPING_STONE_FIB", "why": "high1.json(H1-RPM-189: 합의 법칙) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "마지막 이동($1$칸/$2$칸)으로 경우를 나누어 $6$번째 항까지 순차 합산하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "합의법칙", "src": "solution", "quote": "a_n=a_{n-1}+a_{n-2}"}], "method": [{"term": "경우분류", "src": "solution", "quote": "마지막 이동($1$칸 또는 $2$칸)에 따라", "evidenceType": "IMPLIED", "justification": "직전 단계 기준 배반 분할"}], "pattern": [{"term": "자연수", "src": "stem", "quote": "총 $6$칸"}], "trap": [{"term": "합", "src": "solution", "quote": "a_6=13"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q11

- 형식: 객관식  
- 배점: 3.7

### 발문

\$x\$에 대한 연립부등식 \$\\begin{cases}x^2-(a-2)x-2a\\lt0\\ x^2+(a+4)x+4a\\lt0\\end{cases}\$의 해가 존재하지 않도록 하는 양수 \$a\$의 최솟값은? \[3.7점\]

### 선지

① \$1\$ ② \$2\$ ③ \$3\$ ④ \$4\$ ⑤ \$5\$

### 정답

②

### 해설

첫째 부등식은 \$(x+2)(x-a)\<0\$이므로 \$a\>0\$에서 \$-2\<x\<a\$이다. 둘째 부등식은 \$(x+a)(x+4)\<0\$이다. \$0\<a\<4\$이면 \$-4\<x\<-a\$이므로 해가 없으려면 \$-a\\le-2\$, 즉 \$a\\ge2\$여야 한다. \$a\\ge4\$이면 \$-a\\le x\<-4\$ 또는 공집합이므로 \$-2\<x\<a\$와 겹치지 않는다. 따라서 구하는 양수 \$a\$의 최솟값은 \$2\$이다. 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "11", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-06", "subUnitKey": "H22-C-06-HIGHER_INEQUALITY", "conceptClusterKey": null, "primaryMethod": "두 이차부등식을 인수분해해 열린 구간 $(-2,a)$와 $(-4,-a)$가 겹치지 않는 $a$의 조건을 구한다.", "decisiveStep": "$-a\\le-2$에서 등호 포함 여부($a=2$일 때 $x=-2$에서 열린 구간 불일치)를 확인한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "부등식", "l3": "연립이차부등식", "l4": "해가 없는 연립이차부등식"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_SYSTEM_INEQ_NO_SOL", "templateKey": "TPL_H1_TWO_OPEN_INTERVALS_DISJOINT", "why": "high1.json(H1-RPM-173: 미지수가 포함된 연립이차부등식) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "두 매개변수 이차부등식의 대소 분류와 열린 구간 경계 등호를 판별하는 3단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "연립부등식", "src": "stem", "quote": "연립부등식"}], "method": [{"term": "인수분해", "src": "solution", "quote": "(x+2)(x-a)<0", "evidenceType": "IMPLIED", "justification": "매개변수 이차식 인수분해"}, {"term": "경우분류", "src": "solution", "quote": "0<a<4$이면", "evidenceType": "IMPLIED", "justification": "근의 대소에 따른 구간 분류"}], "pattern": [{"term": "등호조건", "src": "solution", "quote": "-a\\le-2"}], "trap": [{"term": "최솟값", "src": "stem", "quote": "양수 $a$의 최솟값"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q12

- 형식: 객관식  
- 배점: 3.8

### 발문

밴드 \$1\$팀, 노래 \$3\$팀, 댄스 \$2\$팀의 서로 다른 \$6\$개 공연팀의 순서를 정하려고 한다. 댄스 공연은 모두 밴드 공연 후에 오도록 순서를 정하는 경우의 수는? \[3.8점\]

### 선지

① \$180\$ ② \$200\$ ③ \$220\$ ④ \$240\$ ⑤ \$260\$

### 정답

④

### 해설

전체 \$6\$팀을 일렬로 세우는 방법은 \$6\!=720\$가지이다. 밴드 \$1\$팀과 댄스 \$2\$팀의 상대 순서는 \$3\!=6\$가지가 모두 같은 비율로 나타나며, 이 중 밴드팀이 두 댄스팀보다 앞서는 경우는 \$2\!=2\$가지이다. 따라서 구하는 경우의 수는 \$720\\times\\dfrac{2}{6}=240\$가지이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "12", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-08", "subUnitKey": "H22-C-08-PERMUTATION", "conceptClusterKey": null, "primaryMethod": "전체 순열 $6!$에 밴드 $1$팀과 댄스 $2$팀의 상대 순서 조건 비율 $\\dfrac{2!}{3!}$을 곱한다.", "decisiveStep": "$3$팀의 상대 순서 $6$가지 중 밴드가 맨 앞인 $2$가지 비율 $\\dfrac{1}{3}$을 적용한다.", "rpm": {"majorUnit": "경우의 수", "midUnit": "순열과 조합", "l3": "순열", "l4": "순서가 정해진 순열"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_PERM_FIXED_ORDER", "templateKey": "TPL_H1_PERM_RELATIVE_ORDER_RATIO", "why": "high1.json(H1-RPM-193: 조건을 만족하는 순열) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "특정 $3$팀의 상대 순서 대칭성을 이용해 전체 순열에 비율을 곱하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "순열", "src": "solution", "quote": "6!=720"}], "method": [{"term": "순열", "src": "solution", "quote": "3!=6$가지가 모두 같은 비율로", "evidenceType": "IMPLIED", "justification": "상대 순서 대칭 비율 계산"}], "pattern": [{"term": "곱", "src": "solution", "quote": "720\\times\\dfrac{2}{6}=240"}], "trap": [{"term": "자연수", "src": "stem", "quote": "$6$개 공연팀"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q13

- 형식: 객관식  
- 배점: 3.9

### 발문

최고차항의 계수가 각각 \$3\$, \$1\$인 두 이차함수 \$f(x)\$, \$g(x)\$가 다음 조건을 만족시킨다. (가) \$f(0)=f(2)\$, \$g(-1)=g(3)\$ (나) 부등식 \$f(x)\\le g(x)\$의 해는 \$-1\\le x\\le 3\$이다. 이때 \$g(1)-f(1)\$의 값은? \[3.9점\]

### 선지

① \$8\$ ② \$10\$ ③ \$12\$ ④ \$14\$ ⑤ \$16\$

### 정답

①

### 해설

\$h(x)=f(x)-g(x)\$라 하면 \$h(x)\$는 최고차항의 계수가 \$3-1=2\$인 이차함수이다. \$f(x)\\le g(x)\$, 즉 \$h(x)\\le0\$의 해가 \$-1\\le x\\le3\$이므로 \$h(x)=2(x+1)(x-3)\$이다. 따라서 \$f(1)-g(1)=h(1)=2(1+1)(1-3)=-8\$이므로 \$g(1)-f(1)=8\$이다. 정답은 ①이다.

```
"NONE"
```

```
{"sourceQid": "13", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-05", "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH", "conceptClusterKey": null, "primaryMethod": "차함수 $h(x)=f(x)-g(x)$의 최고차항 계수 $2$와 해집합 $-1\\le x\\le3$으로 $h(x)$를 결정한다.", "decisiveStep": "$h(x)=2(x+1)(x-3)$을 세워 $-h(1)$을 구한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "부등식", "l3": "이차부등식", "l4": "해가 주어진 이차부등식"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_DIFF_QUAD_INEQ", "templateKey": "TPL_H1_FX_MINUS_GX_INEQ_VAL", "why": "high1.json(H1-RPM-168: 해가 주어진 이차부등식) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "두 이차함수의 차함수 $h(x)$를 도입해 부등식 해로부터 식을 바로 세우는 3단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "이차함수", "src": "stem", "quote": "두 이차함수"}, {"term": "이차부등식", "src": "solution", "quote": "최고차항의 계수가 $3-1=2$인 이차함수"}], "method": [{"term": "대입", "src": "solution", "quote": "h(1)=2(1+1)(1-3)=-8", "evidenceType": "IMPLIED", "justification": "차함수 식 작성 후 대입"}], "pattern": [{"term": "등호조건", "src": "stem", "quote": "-1\\le x\\le 3"}], "trap": [{"term": "부호", "src": "solution", "quote": "g(1)-f(1)=8"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q14

- 형식: 객관식  
- 배점: 4.0

### 발문

\$0\$부터 \$7\$까지의 정수가 하나씩 적혀 있는 \$8\$개의 공이 들어 있는 상자에서 공을 한 개 꺼내어 적힌 수를 확인한 후 다시 넣는 과정을 \$5\$번 반복하여 다섯 자리 자연수 \$a\_1a\_2a\_3a\_4a\_5\$를 만들려고 한다. (\$a\_i\$는 \$i\$번째 꺼낸 공에 적힌 수) 다음 조건을 만족시키는 자연수의 개수를 \$k^2\$ (\$k\\gt 0\$)이라 할 때, \$k\$의 값은? \[4.0점\] (가) \$a\_1=a\_3\$ (나) \$a\_2\\gt a\_4\$ (다) \$a\_5\$는 홀수이다.

### 선지

① \$24\$ ② \$26\$ ③ \$28\$ ④ \$30\$ ⑤ \$32\$

### 정답

③

### 해설

다섯 자리 자연수이므로 \$a\_1\\ne0\$이고, 조건 (가)에 의해 \$a\_1=a\_3\\in{1,2,\\ldots,7}\$의 \$7\$가지이다. 조건 (나)에서 \$0\$부터 \$7\$까지 \$8\$개의 수 중 서로 다른 \$2\$개를 뽑아 큰 수를 \$a\_2\$, 작은 수를 \$a\_4\$로 정하면 되므로 \${}*{8}C*{2}=28\$가지이다. 조건 (다)에서 \$a\_5\\in{1,3,5,7}\$의 \$4\$가지이다. 따라서 전체 개수는 \$7\\times28\\times4=784=28^2\$이므로 \$k=28\$이다. 정답은 ③이다.

```
"NONE"
```

```
{"sourceQid": "14", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-07", "subUnitKey": "H22-C-07-CORE", "conceptClusterKey": null, "primaryMethod": "각 자릿수의 독립 조건($a_1=a_3\\ne0$, $a_2>a_4$ 조합, $a_5$ 홀수)의 경우의 수를 곱한다.", "decisiveStep": "$7\\times{}_{8}C_{2}\\times4=7\\times28\\times4=28^2$에서 $k=28$을 얻는다.", "rpm": {"majorUnit": "경우의 수", "midUnit": "순열과 조합", "l3": "조합", "l4": "순서가 정해진 뽑기(조합)"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_DIGIT_COMB_COUNT", "templateKey": "TPL_H1_5DIGIT_COND_PRODUCT", "why": "high1.json(H1-RPM-194: 조합의 수) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "자릿수 제약과 크기 순서 조합(${}_{8}C_{2}$)을 결합해 곱의 법칙을 적용하는 3단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "조합", "src": "solution", "quote": "{}_{8}C_{2}=28"}, {"term": "자연수", "src": "stem", "quote": "다섯 자리 자연수"}], "method": [{"term": "곱의법칙", "src": "solution", "quote": "7\\times28\\times4=784", "evidenceType": "IMPLIED", "justification": "독립 조건별 경우의 수 곱"}], "pattern": [{"term": "자연수", "src": "stem", "quote": "$8$개의 공"}], "trap": [{"term": "등호조건", "src": "solution", "quote": "a_1\\ne0"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q15

- 형식: 객관식  
- 배점: 4.1

### 발문

다음 조건을 만족시키는 세 정수 \$a, b, c\$에 대하여 일의 자리의 수가 \$a\$, 십의 자리의 수가 \$b\$, 백의 자리의 수가 \$c\$인 세 자리 자연수의 개수는? \[4.1점\] (가) \$(a-b)(b-c)(c-a)\\ne0\$ (나) \$0\\le a\\le 3\$, \$0\\le b\\le 4\$, \$1\\le c\\le 5\$

### 선지

① \$45\$ ② \$48\$ ③ \$50\$ ④ \$52\$ ⑤ \$55\$

### 정답

⑤

### 해설

자리 제한만 적용한 전체 세 자리 수는 \$4\\times5\\times5=100\$가지이다. 이 중 \$a, b, c\$ 중 적어도 두 수가 같은 경우를 포함배제로 뺀다.

- \$a=b\$인 경우: 공통값 \$0\\sim3\$(\$4\$가지), \$c\$(\$5\$가지) \$\\implies 20\$가지  
- \$b=c\$인 경우: 공통값 \$1\\sim4\$(\$4\$가지), \$a\$(\$4\$가지) \$\\implies 16\$가지  
- \$c=a\$인 경우: 공통값 \$1\\sim3\$(\$3\$가지), \$b\$(\$5\$가지) \$\\implies 15\$가지  
- \$a=b=c\$인 경우: 공통값 \$1\\sim3\$(\$3\$가지)이므로 두 등식 이상의 교집합은 모두 \$3\$가지이다. 같은 수가 있는 경우는 \$20+16+15-3-3-3+3=45\$가지이므로 구하는 개수는 \$100-45=55\$가지이다. 정답은 ⑤이다.

```
"NONE"
```

```
{"sourceQid": "15", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-07", "subUnitKey": "H22-C-07-CORE", "conceptClusterKey": null, "primaryMethod": "전체 $4\\times5\\times5=100$가지에서 세 등식 $a=b, b=c, c=a$의 합집합을 포함배제 원리로 제외한다.", "decisiveStep": "$20+16+15-3-3-3+3=45$를 구해 $100-45=55$를 얻는다.", "rpm": {"majorUnit": "경우의 수", "midUnit": "경우의 수", "l3": "합의 법칙과 곱의 법칙", "l4": "서로 다른 숫자로 만든 자연수의 개수"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_COUNTING_INCL_EXCL", "templateKey": "TPL_H1_3DIGIT_DISTINCT_BOX", "why": "high1.json(H1-RPM-189: 합의 법칙과 곱의 법칙) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "각 자릿수 범위가 다를 때 여사건과 3집합 포함배제를 적용하는 3단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "여사건", "src": "solution", "quote": "100-45=55"}, {"term": "자연수", "src": "stem", "quote": "세 자리 자연수"}], "method": [{"term": "경우분류", "src": "solution", "quote": "$a=b$인 경우", "evidenceType": "IMPLIED", "justification": "동일 숫자 쌍별 포함배제"}], "pattern": [{"term": "상등", "src": "solution", "quote": "a=b=c"}], "trap": [{"term": "합", "src": "solution", "quote": "20+16+15-3-3-3+3=45"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q16

- 형식: 객관식  
- 배점: 4.1

### 발문

합과 곱이 정의되는 이차 정사각행렬 \$A, B, C\$와 단위행렬 \$E\$, 영행렬 \$O\$가 있다. 자연수 \$n\$과 실수 \$k\$에 대하여 다음 \<보기\> 중 항상 옳은 것의 개수는? \[4.1점\] ㄱ. \$(AB)C=A(BC)\$ ㄴ. \$A(B-C)=AB-AC\$ ㄷ. \$k(AB)=A(kB)\$ ㄹ. \$(A+B)^2=A^2+2AB+B^2\$ ㅁ. \$E^n=E\$ ㅂ. \$A^2=O\$이면 \$A=O\$이다. ㅅ. \$A(A-E)=E\$, \$AB=E\$이면 \$B^2=A-E\$이다.

### 선지

① \$1\$개 ② \$2\$개 ③ \$3\$개 ④ \$4\$개 ⑤ \$5\$개

### 정답

④

### 해설

ㄱ, ㄴ, ㄷ, ㅁ은 행렬의 결합법칙, 분배법칙, 실수배, 단위행렬의 거듭제곱 성질에 의해 항상 참이다. ㄹ은 \$AB\\ne BA\$일 수 있으므로 거짓이다. ㅂ은 \$A=\\begin{pmatrix}0&1\\ 0&0\\end{pmatrix}\\ne O\$일 때 \$A^2=O\$이므로 거짓이다. ㅅ은 \$A^2-A=E\$에서 \$(A-E)A=E\$이므로 \$AB=E\$의 양변 왼쪽에 \$A-E\$를 곱하면 \$B=A-E\$이고, \$B^2=(A-E)^2=A^2-2A+E=(A+E)-2A+E=2E-A\$이므로 일반적으로 \$A-E\$와 다르다(거짓). 따라서 항상 옳은 것은 ㄱ, ㄴ, ㄷ, ㅁ의 \$4\$개이다. 정답은 ④이다.

```
"NONE"
```

```
{"sourceQid": "16", "variationType": "STRUCTURAL", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-09", "subUnitKey": "H22-C-09-MATRIX_OPERATION", "conceptClusterKey": null, "primaryMethod": "이차 정사각행렬의 연산 법칙(결합·분배·실수배·단위행렬)과 비가환성·영인자 반례 및 역관계 식 변형을 판별한다.", "decisiveStep": "ㅅ에서 $B=A-E$를 구한 뒤 $A^2=A+E$를 대입해 $B^2=2E-A$임을 확인한다.", "rpm": {"majorUnit": "행렬", "midUnit": "행렬", "l3": "행렬의 곱셈", "l4": "행렬의 곱셈의 성질"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_MATRIX_PROPS_TF_COUNT", "templateKey": "TPL_H1_MATRIX_7STATEMENTS_TF", "why": "high1.json(H1-RPM-203: 행렬의 곱셈의 성질) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "행렬의 연산 법칙 7개를 반례 구성과 다항식 축소 변형으로 모두 검증하는 4단계 문항이다.", "level": "상", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "행렬", "src": "stem", "quote": "이차 정사각행렬"}, {"term": "행렬곱", "src": "solution", "quote": "AB\\ne BA"}], "method": [{"term": "대입", "src": "solution", "quote": "(A+E)-2A+E=2E-A", "evidenceType": "IMPLIED", "justification": "관계식 차수 축소 대입"}], "pattern": [{"term": "상등", "src": "stem", "quote": "A(A-E)=E"}], "trap": [{"term": "부호", "src": "solution", "quote": "2E-A"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q17

- 형식: 객관식  
- 배점: 4.2

### 발문

두 이차 정사각행렬 \$A, B\$에 대하여 \$A-B=2E\$, \$A^3-B^3=\\begin{pmatrix}14&6\\ 12&20\\end{pmatrix}\$일 때, 행렬 \$AB\$의 모든 성분의 합은? (단, \$E\$는 단위행렬이다.) \[4.2점\]

### 선지

① \$5\$ ② \$6\$ ③ \$7\$ ④ \$8\$ ⑤ \$9\$

### 정답

②

### 해설

\$A=B+2E\$이므로 \$AB=(B+2E)B=B^2+2B=B(B+2E)=BA\$이다. 교환법칙이 성립하므로 \$A^3-B^3=(A-B)(A^2+AB+B^2)=2E(A^2+AB+B^2)=2(A^2+AB+B^2)\$이다. 여기에 \$A=B+2E\$를 대입하면 \$A^2+AB+B^2=(B+2E)^2+(B+2E)B+B^2=3B^2+6B+4E=3(B^2+2B)+4E=3AB+4E\$이다. 따라서 \$A^3-B^3=6AB+8E=\\begin{pmatrix}14&6\\ 12&20\\end{pmatrix}\$이므로 \$6AB=\\begin{pmatrix}6&6\\ 12&12\\end{pmatrix}\$, 즉 \$AB=\\begin{pmatrix}1&1\\ 2&2\\end{pmatrix}\$이다. 모든 성분의 합은 \$1+1+2+2=6\$이다. 정답은 ②이다.

```
"NONE"
```

```
{"sourceQid": "17", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-09", "subUnitKey": "H22-C-09-MATRIX_APPLICATION", "conceptClusterKey": null, "primaryMethod": "$A=B+2E$로부터 $AB=BA$를 보인 뒤 $A^3-B^3$을 $AB$와 $E$에 관한 식으로 변형한다.", "decisiveStep": "$A^3-B^3=6AB+8E$를 도출해 $AB$를 직접 구한다.", "rpm": {"majorUnit": "행렬", "midUnit": "행렬", "l3": "행렬의 곱셈", "l4": "행렬의 곱셈의 성질"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_MATRIX_CUBE_DIFF", "templateKey": "TPL_H1_MATRIX_A_MINUS_B_kE", "why": "high1.json(H1-RPM-203: 행렬의 곱셈의 성질) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "$A-B=2E$에서 교환성 $AB=BA$를 유도하고 세제곱 차 항등식으로 $AB$를 역산하는 4단계 문항이다.", "level": "상", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "행렬", "src": "stem", "quote": "이차 정사각행렬"}, {"term": "행렬곱", "src": "solution", "quote": "B(B+2E)=BA"}], "method": [{"term": "대입", "src": "solution", "quote": "A=B+2E$를 대입하면", "evidenceType": "IMPLIED", "justification": "단위행렬 표현 대입 및 차수 정리"}], "pattern": [{"term": "상등", "src": "solution", "quote": "6AB+8E=\\begin{pmatrix}14&6\\\\ 12&20\\end{pmatrix}"}], "trap": [{"term": "합", "src": "solution", "quote": "1+1+2+2=6"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q18

- 형식: 객관식  
- 배점: 4.3

### 발문

두 이차함수 \$f(x), g(x)\$가 다음 조건을 만족시킨다. (가) 모든 실수 \$x\$에 대하여 \$f(x)\\le 0\\le g(x)\$이다. (나) \$k-2\\le x\\le k+2\$에서 함수 \$f(x)\$의 최댓값과 함수 \$g(x)\$의 최솟값이 같게 되도록 하는 실수 \$k\$의 범위는 \$-1\\le k\\le 1\$이다. (다) 직선 \$y=-4x\$가 두 이차함수 \$y=f(x), y=g(x)\$의 그래프에 동시에 접한다. 이때 \$f(2)+g(2)\$의 값은? \[4.3점\]

### 선지

① \$-8\$ ② \$-6\$ ③ \$-4\$ ④ \$-2\$ ⑤ \$0\$

### 정답

①

### 해설

모든 실수 \$x\$에 대해 \$f(x)\\le0\\le g(x)\$이므로 (나)의 공통값은 \$0\$이고 두 함수의 꼭짓점이 모두 \$\[k-2,k+2\]\$에 속해야 한다. 두 꼭짓점의 \$x\$좌표를 \$p, q\$라 하면 \$\\max(p,q)-2\\le k\\le\\min(p,q)+2\$가 \$-1\\le k\\le1\$과 일치하므로 \${p,q}={-1,1}\$이다. 만약 \$q=-1\$이면 \$g(x)=v(x+1)^2\$ (\$v\>0\$)이고, \$v(x+1)^2=-4x\$의 판별식 \$D=(2v+4)^2-4v^2=16v+16\>0\$이므로 접할 수 없다. 따라서 \$p=-1, q=1\$이고, \$f(x)=-u(x+1)^2\$, \$g(x)=v(x-1)^2\$ (\$u,v\>0\$)이다. \$-u(x+1)^2=-4x \\implies ux^2+(2u-4)x+u=0\$의 판별식 \$(2u-4)^2-4u^2=-16u+16=0\$에서 \$u=1\$이다. \$v(x-1)^2=-4x \\implies vx^2+(-2v+4)x+v=0\$의 판별식 \$(-2v+4)^2-4v^2=-16v+16=0\$에서 \$v=1\$이다. 따라서 \$f(x)=-(x+1)^2\$, \$g(x)=(x-1)^2\$이므로 \$f(2)+g(2)=-9+1=-8\$이다. 정답은 ①이다.

```
"NONE"
```

```
{"sourceQid": "18", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-05", "subUnitKey": "H22-C-05-QUADRATIC_EQUATION", "conceptClusterKey": null, "primaryMethod": "부호 조건(가)와 구간 최댓값·최솟값 일치 조건(나)로 두 꼭짓점 $\\{-1,1\\}$을 구하고 접선 조건(다)로 계수를 결정한다.", "decisiveStep": "$q=-1$일 때 판별식 $16v+16>0$ 모순으로 $p=-1, q=1$을 확정한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "이차방정식과 이차함수", "l3": "이차함수와 직선의 위치 관계", "l4": "이차함수의 그래프와 직선이 접할 조건"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_TWO_QUAD_COMMON_TANGENT", "templateKey": "TPL_H1_QUAD_TOUCH_AXIS_TANGENT", "why": "high1.json(H1-RPM-128: 이차함수의 그래프와 직선의 위치 관계) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "제한 범위 최대·최소 일치 조건과 공통 접선 판별식 조건을 결합해 두 이차함수를 결정하는 4단계 문항이다.", "level": "상", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "이차함수", "src": "stem", "quote": "두 이차함수"}, {"term": "꼭짓점", "src": "solution", "quote": "두 함수의 꼭짓점"}, {"term": "접선", "src": "stem", "quote": "동시에 접한다"}], "method": [{"term": "판별식", "src": "solution", "quote": "판별식 $D=(2v+4)^2-4v^2=16v+16>0$", "evidenceType": "NAMED"}], "pattern": [{"term": "최댓값", "src": "stem", "quote": "최댓값과"}, {"term": "최솟값", "src": "stem", "quote": "최솟값이"}], "trap": [{"term": "부호", "src": "solution", "quote": "f(2)+g(2)=-9+1=-8"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q19

- 형식: 단답형  
- 배점: 3.0

### 발문

두 행렬의 합 \$\\begin{pmatrix}3\\ \-4\\end{pmatrix}+\\begin{pmatrix}-1\\ 7\\end{pmatrix}\$을 구하시오. \[3점\]

### 선지

없음

### 정답

\$\\begin{pmatrix}2\\ 3\\end{pmatrix}\$

### 해설

두 \$2\\times1\$ 행렬의 같은 위치의 성분끼리 더하면 \$\\begin{pmatrix}3+(-1)\\ \-4+7\\end{pmatrix}=\\begin{pmatrix}2\\ 3\\end{pmatrix}\$이다.

```
"NONE"
```

```
{"sourceQid": "19", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-09", "subUnitKey": "H22-C-09-MATRIX_OPERATION", "conceptClusterKey": null, "primaryMethod": "두 $2\\times1$ 열행렬의 대응 성분을 각각 더한다.", "decisiveStep": "$3+(-1)=2$와 $-4+7=3$을 구한다.", "rpm": {"majorUnit": "행렬", "midUnit": "행렬", "l3": "행렬의 덧셈과 뺄셈", "l4": "행렬의 덧셈"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_MATRIX_COL_ADD", "templateKey": "TPL_H1_MATRIX_2X1_SUM", "why": "high1.json(H1-RPM-200: 행렬의 덧셈) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "$2\\times1$ 행렬 두 개의 대응 성분을 바로 더하는 1단계 문항이다.", "level": "하", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "행렬", "src": "stem", "quote": "두 행렬의 합"}], "method": [{"term": "행렬", "src": "solution", "quote": "같은 위치의 성분끼리 더하면", "evidenceType": "IMPLIED", "justification": "행렬 덧셈 정의 적용"}], "pattern": [{"term": "합", "src": "solution", "quote": "3+(-1)"}], "trap": [{"term": "부호", "src": "solution", "quote": "-4+7"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q20

- 형식: 단답형  
- 배점: 4.0

### 발문

다음 식을 바르게 계산하시오. \[4점\]

1) \$\\sqrt{-3}\\sqrt{-12}\$ \[2점\]  
2) \$\\dfrac{\\sqrt{18}}{\\sqrt{-2}}\$ \[2점\]

### 선지

없음

### 정답

1) \$-6\$, 2\) \$-3i\$

### 해설

1) \$\\sqrt{-3}=i\\sqrt3\$, \$\\sqrt{-12}=2i\\sqrt3\$이므로 \$\\sqrt{-3}\\sqrt{-12}=(i\\sqrt3)(2i\\sqrt3)=6i^2=-6\$이다.  
2) \$\\sqrt{18}=3\\sqrt2\$, \$\\sqrt{-2}=i\\sqrt2\$이므로 \$\\dfrac{\\sqrt{18}}{\\sqrt{-2}}=\\dfrac{3\\sqrt2}{i\\sqrt2}=\\dfrac{3}{i}=\\dfrac{3i}{i^2}=-3i\$이다.

```
"NONE"
```

```
{"sourceQid": "20", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-04", "subUnitKey": "H22-C-04-COMPLEX_OPERATION", "conceptClusterKey": null, "primaryMethod": "음수의 제곱근을 허수단위 $i$를 꺼내어 표기한 뒤 곱셈과 나눗셈(실수화)을 계산한다.", "decisiveStep": "$i^2=-1$과 $\\dfrac{1}{i}=-i$를 정확히 적용해 부호를 결정한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "복소수와 이차방정식", "l3": "복소수와 그 연산", "l4": "음수의 제곱근의 성질"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_NEG_SQRT_CALC", "templateKey": "TPL_H1_NEG_SQRT_MULT_DIV", "why": "high1.json(H1-RPM-098: 음수의 제곱근의 성질) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "음수의 제곱근 두 성질($\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$, $\\sqrt{a}/\\sqrt{b}=-\\sqrt{a/b}$)을 허수단위로 계산하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "부호", "src": "solution", "quote": "6i^2=-6"}], "method": [{"term": "대입", "src": "solution", "quote": "\\sqrt{-3}=i\\sqrt3", "evidenceType": "IMPLIED", "justification": "음수 제곱근 허수단위 변환"}], "pattern": [{"term": "곱", "src": "solution", "quote": "(i\\sqrt3)(2i\\sqrt3)"}], "trap": [{"term": "부호", "src": "solution", "quote": "-3i"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q21

- 형식: 단답형  
- 배점: 3.0

### 발문

삼차방정식 \$x^3-4x^2+9x-10=0\$의 해를 복소수의 범위에서 모두 구하시오. \[3점\]

### 선지

없음

### 정답

\$2,\\ 1+2i,\\ 1-2i\$

### 해설

\$x=2\$를 대입하면 \$8-16+18-10=0\$이므로 조립제법으로 인수분해하면 \$(x-2)(x^2-2x+5)=0\$이다. 따라서 \$x=2\$ 또는 \$x^2-2x+5=0\$이고, \$(x-1)^2=-4\$에서 \$x=1\\pm2i\$이다. 그러므로 모든 해는 \$2,\\ 1+2i,\\ 1-2i\$이다.

```
"NONE"
```

```
{"sourceQid": "21", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-06", "subUnitKey": "H22-C-06-HIGHER_EQUATION", "conceptClusterKey": null, "primaryMethod": "인수정리로 실근 $x=2$를 찾아 조립제법으로 인수분해한 뒤 이차방정식의 두 허근을 구한다.", "decisiveStep": "$(x-2)(x^2-2x+5)=0$으로 분해하고 $(x-1)^2=-4$를 푼다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "여러 가지 방정식", "l3": "삼차방정식과 사차방정식", "l4": "삼차방정식의 풀이"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS", "templateKey": "TPL_H1_CUBIC_FACTOR_QUAD_COMPLEX", "why": "high1.json(H1-RPM-140: 삼차방정식의 풀이) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "인수정리로 일차 인수를 분리한 뒤 이차식에서 허근을 구하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "인수분해", "src": "solution", "quote": "조립제법으로 인수분해하면"}], "method": [{"term": "완전제곱식", "src": "solution", "quote": "(x-1)^2=-4", "evidenceType": "IMPLIED", "justification": "이차식 완전제곱 변형"}], "pattern": [{"term": "실근", "src": "solution", "quote": "x=2"}], "trap": [{"term": "부호", "src": "solution", "quote": "1\\pm2i"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q22

- 형식: 단답형  
- 배점: 4.0

### 발문

부등식 \$\|x+3\|+\|x-2\|\\lt 7\$의 해가 \$a\\lt x\\lt b\$일 때, \$a-b\$의 값을 구하시오. \[4점\]

### 선지

없음

### 정답

\$-7\$

### 해설

절댓값 안이 \$0\$이 되는 \$x=-3, 2\$로 구간을 나눈다.

- \$x\<-3\$: \$(-x-3)+(-x+2)\<7 \\implies \-2x-1\<7 \\implies x\>-4\$이므로 \$-4\<x\<-3\$  
- \$-3\\le x\\le2\$: \$(x+3)+(2-x)=5\<7\$이므로 구간 전체가 해이다.  
- \$x\>2\$: \$(x+3)+(x-2)\<7 \\implies 2x+1\<7 \\implies x\<3\$이므로 \$2\<x\<3\$ 세 구간의 해를 합치면 \$-4\<x\<3\$이므로 \$a=-4\$, \$b=3\$이고 \$a-b=-4-3=-7\$이다.

```
"NONE"
```

```
{"sourceQid": "22", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-06", "subUnitKey": "H22-C-06-INEQUALITY", "conceptClusterKey": null, "primaryMethod": "절댓값 기호 안이 $0$이 되는 $x=-3, 2$를 기준으로 $3$구간으로 나누어 부등식을 푼다.", "decisiveStep": "$-3\\le x\\le2$에서 $5<7$이 항상 참임을 포함해 $-4<x<3$을 합친다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "부등식", "l3": "연립일차부등식", "l4": "절댓값 기호를 두 개 포함한 부등식"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_TWO_ABS_INEQ", "templateKey": "TPL_H1_SUM_TWO_ABS_LT_C", "why": "high1.json(H1-RPM-161: 절댓값 기호가 두 개인 부등식) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "$x=-3, 2$ 기준 3구간으로 나누어 일차부등식을 풀고 합집합을 구하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "절댓값", "src": "stem", "quote": "|x+3|+|x-2|\\lt 7"}], "method": [{"term": "경우분류", "src": "solution", "quote": "구간을 나눈다", "evidenceType": "IMPLIED", "justification": "절댓값 영점 기준 구간 분할"}], "pattern": [{"term": "부호", "src": "solution", "quote": "-4-3=-7"}], "trap": [{"term": "등호조건", "src": "solution", "quote": "-3\\le x\\le2"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q23

- 형식: 서술형  
- 배점: 5.0

### 발문

연립부등식 \$3x+2\\lt 4x\\lt 2x+a-2\$를 만족시키는 정수 \$x\$가 \$3\$개가 되도록 하는 실수 \$a\$의 값의 범위를 구하는 과정을 서술하시오. \[5점\]

### 선지

없음

### 정답

\$12\\lt a\\le 14\$

### 해설

주어진 연쇄부등식을 두 부등식으로 나누어 푼다. \$3x+2\<4x \\implies x\>2\$이고, \$4x\<2x+a-2 \\implies 2x\<a-2 \\implies x\<\\dfrac{a-2}{2}\$이다. 따라서 해는 \$2\<x\<\\dfrac{a-2}{2}\$이다. 만족시키는 정수 \$x\$가 \$3\$개이려면 그 정수는 \$3, 4, 5\$여야 하므로 \$5\<\\dfrac{a-2}{2}\\le6\$이다. 양변에 \$2\$를 곱하고 \$2\$를 더하면 \$12\<a\\le14\$이다.

```
"NONE"
```

```
{"sourceQid": "23", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-06", "subUnitKey": "H22-C-06-INEQUALITY", "conceptClusterKey": null, "primaryMethod": "$A<B<C$ 꼴 연립부등식의 해 $2<x<\\dfrac{a-2}{2}$에 정수 $3,4,5$만 들어갈 경계 부등식을 세운다.", "decisiveStep": "$5<\\dfrac{a-2}{2}\\le6$에서 왼쪽은 $<$, 오른쪽은 $\\le$가 되는 이유를 판별한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "부등식", "l3": "연립일차부등식", "l4": "정수해의 개수가 주어진 연립일차부등식"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_CHAIN_INEQ_INT_COUNT", "templateKey": "TPL_H1_LINEAR_CHAIN_PARAM_RANGE", "why": "high1.json(H1-RPM-158: 연립일차부등식의 해의 조건) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "연쇄부등식을 풀어 $3$개 정수가 들어갈 상한 등호 경계를 판정하는 2단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "연립부등식", "src": "stem", "quote": "연립부등식"}], "method": [{"term": "연립부등식", "src": "solution", "quote": "두 부등식으로 나누어 푼다", "evidenceType": "IMPLIED", "justification": "A<B<C 연립 분리"}], "pattern": [{"term": "정수해", "src": "stem", "quote": "정수 $x$가 $3$개"}], "trap": [{"term": "등호조건", "src": "solution", "quote": "5<\\dfrac{a-2}{2}\\le6"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q24

- 형식: 서술형  
- 배점: 5.0

### 발문

아래로 볼록한 이차함수 \$y=f(x)\$의 그래프와 직선 \$y=g(x)\$가 만나는 두 점의 \$x\$좌표는 \$2\$, \$6\$이다. \$h(x)=f(x)-g(x)\$라 할 때, \$1\\le x\\le 5\$에서 이차함수 \$h(x)\$의 최솟값이 \$-12\$이다. \$1\\le x\\le 5\$에서 \$h(x)\$의 최댓값과 그때의 \$x\$의 값을 구하는 과정을 서술하시오. \[5점\]

### 선지

없음

### 정답

최댓값 \$15\$, \$x=1\$

### 해설

\$y=f(x)\$가 아래로 볼록하고 \$y=g(x)\$는 직선이므로 \$h(x)=f(x)-g(x)\$도 아래로 볼록한 이차함수이다. 두 그래프의 교점의 \$x\$좌표가 \$2, 6\$이므로 \$h(x)=c(x-2)(x-6)\$ (\$c\>0\$)으로 둘 수 있다. 대칭축은 \$x=\\dfrac{2+6}{2}=4\$이고 \$4\$는 구간 \$\[1,5\]\$ 안에 있으므로 최솟값은 \$h(4)=c(2)(-2)=-4c=-12\$에서 \$c=3\$이다. 따라서 \$h(x)=3(x-2)(x-6)=3(x-4)^2-12\$이다. 구간 \$1\\le x\\le5\$에서 대칭축 \$x=4\$로부터 가장 먼 끝점은 \$x=1\$이므로 최댓값은 \$h(1)=3(1-4)^2-12=27-12=15\$이고 그때의 \$x\$의 값은 \$1\$이다.

```
{"status": "UNSUPPORTED", "reason": "최고차항 계수 c가 미지수인 포물선과 직선의 교점 도식은 고정 계수 곡선 엔진에서 직접 표현할 수 없어 발문에 볼록성과 교점 x좌표를 완결히 명시함"}
```

```
{"sourceQid": "24", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-05", "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH", "conceptClusterKey": null, "primaryMethod": "차함수 $h(x)=c(x-2)(x-6)$을 세우고 구간 내 최솟값 $-12$로 $c=3$을 구한 뒤 최댓값을 계산한다.", "decisiveStep": "$h(4)=-4c=-12$에서 $c=3$을 구하고 $x=1$과 $x=5$ 중 축에서 더 먼 $x=1$을 택한다.", "rpm": {"majorUnit": "방정식과 부등식", "midUnit": "이차방정식과 이차함수", "l3": "이차함수의 최대, 최소", "l4": "제한된 범위에서의 이차함수의 최대, 최소"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_DIFF_QUAD_EXTREMUM", "templateKey": "TPL_H1_FX_MINUS_GX_MIN_TO_MAX", "why": "high1.json(H1-RPM-132: 제한된 범위에서의 이차함수의 최대, 최소) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "교점 정보로 미정계수 차함수를 세워 최솟값으로 계수를 확정하고 구간 최댓값을 구하는 3단계 문항이다.", "level": "중", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "이차함수", "src": "stem", "quote": "이차함수 $y=f(x)$"}, {"term": "교점", "src": "solution", "quote": "교점의 $x$좌표"}], "method": [{"term": "완전제곱식", "src": "solution", "quote": "3(x-4)^2-12", "evidenceType": "IMPLIED", "justification": "차함수 식 확정 및 표준형 변형"}], "pattern": [{"term": "최솟값", "src": "stem", "quote": "최솟값이 $-12$"}, {"term": "최댓값", "src": "stem", "quote": "최댓값과"}], "trap": [{"term": "꼭짓점", "src": "solution", "quote": "x=\\dfrac{2+6}{2}=4"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q25

- 형식: 서술형  
- 배점: 5.0

### 발문

\$2\$보다 큰 짝수인 자연수 \$n\$에 대하여 \$A\_n=\\begin{pmatrix}1\&n\\ 0&(-1)^n\\end{pmatrix}\$, \$B\_n=\\begin{pmatrix}1&0\\ 0&(n-1)\!\\end{pmatrix}\$이라 정의하자. \$X=\\begin{pmatrix}-x^2\\ y\\end{pmatrix}\$에 대하여 \$A\_nB\_nX=\\begin{pmatrix}1\\ 1\\end{pmatrix}\$이 성립할 때, \$x\$가 \$3\$보다 큰 자연수가 되는 \$n\$의 최솟값을 구하는 과정을 서술하시오. \[5점\]

### 선지

없음

### 정답

\$26\$

### 해설

\$n\$이 짝수이므로 \$(-1)^n=1\$이다. \$B\_nX=\\begin{pmatrix}1&0\\ 0&(n-1)\!\\end{pmatrix}\\begin{pmatrix}-x^2\\ y\\end{pmatrix}=\\begin{pmatrix}-x^2\\ (n-1)\!y\\end{pmatrix}\$이므로 \$A\_nB\_nX=\\begin{pmatrix}1\&n\\ 0&1\\end{pmatrix}\\begin{pmatrix}-x^2\\ (n-1)\!y\\end{pmatrix}=\\begin{pmatrix}-x^2+n(n-1)\!y\\ (n-1)\!y\\end{pmatrix}=\\begin{pmatrix}1\\ 1\\end{pmatrix}\$이다. 둘째 성분 \$(n-1)\!y=1\$을 첫째 성분에 대입하면 \$-x^2+n=1\$, 즉 \$x^2=n-1\$이다. \$n\$이 짝수이므로 \$n-1\$은 홀수이고, \$x\$가 \$3\$보다 큰 자연수이려면 \$x\$의 최솟값은 \$5\$이다. 따라서 \$n-1=5^2=25\$이므로 구하는 \$n\$의 최솟값은 \$26\$이다. (이때 \$y=\\dfrac{1}{25\!}\$로 실수 \$y\$가 존재한다.)

```
"NONE"
```

```
{"sourceQid": "25", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-09", "subUnitKey": "H22-C-09-MATRIX_APPLICATION", "conceptClusterKey": null, "primaryMethod": "행렬곱 $A_nB_nX=\\begin{pmatrix}1\\\\ 1\\end{pmatrix}$에서 $(n-1)!y=1$을 소거해 $x^2=n-1$의 홀수 제곱 조건을 푼다.", "decisiveStep": "$(n-1)!y=1$을 대입해 $x^2=n-1$을 얻고 $x>3$인 최소 홀수 $x=5$를 찾는다.", "rpm": {"majorUnit": "행렬", "midUnit": "행렬", "l3": "행렬의 곱셈", "l4": "행렬의 곱셈과 연립방정식"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_MATRIX_FACTORIAL_EQ", "templateKey": "TPL_H1_MATRIX_AX_EQ_B_PARITY", "why": "high1.json(H1-RPM-202: 행렬의 곱셈) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "매개변수 행렬곱을 계산해 계승 항을 소거하고 기우성·제곱수 조건으로 최소 $n$을 구하는 4단계 문항이다.", "level": "상", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "행렬곱", "src": "solution", "quote": "A_nB_nX"}, {"term": "자연수", "src": "stem", "quote": "짝수인 자연수 $n$"}], "method": [{"term": "대입", "src": "solution", "quote": "첫째 성분에 대입하면", "evidenceType": "IMPLIED", "justification": "둘째 성분 식 소거 대입"}], "pattern": [{"term": "상등", "src": "solution", "quote": "x^2=n-1"}], "trap": [{"term": "최솟값", "src": "stem", "quote": "$n$의 최솟값"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

## Q26

- 형식: 서술형  
- 배점: 6.0

### 발문

놀이기구 \$A, B, C\$의 최대 탑승 인원이 각각 \$2\$명, \$4\$명, \$4\$명이다. 모든 놀이기구에는 어른 없이 어린이만 탑승할 수 없고, 탑승 순서와 자리 배치는 고려하지 않을 때, 어른 \$4\$명과 어린이 \$3\$명이 동시에 놀이기구에 탑승하는 방법의 수를 구하는 과정을 서술하시오. (단, 비어 있는 놀이기구가 있을 수 있다.) \[6점\]

### 선지

없음

### 정답

\$620\$

### 해설

놀이기구 \$A, B, C\$에 타는 어른의 수를 \$(a,b,c)\$라 하면 \$a+b+c=4\$, \$0\\le a\\le2\$, \$0\\le b\\le4\$, \$0\\le c\\le4\$이고, 어른이 탄 기구들의 남은 좌석 합이 \$3\$ 이상이어야 한다. 남은 좌석이 \$3\$ 미만인 \$(0,0,4),(0,4,0),(1,0,3),(1,3,0),(2,0,2),(2,2,0)\$을 제외하면 가능한 어른 분포는 다음 \$6\$가지이다.

- \$(0,1,3)\$: 어른 \$4\$가지 \$\\times\$ 남은 좌석 \$(0,3,1)\$에 어린이 배정(\${}*{3}C*{3}+{}*{3}C*{2}=4\$가지) \$=16\$가지  
- \$(0,3,1)\$: 대칭으로 \$16\$가지  
- \$(0,2,2)\$: 어른 \${}*{4}C*{2}=6\$가지 \$\\times\$ 남은 좌석 \$(0,2,2)\$에 어린이 배정(\${}*{3}C*{1}+{}*{3}C*{2}=6\$가지) \$=36\$가지  
- \$(1,1,2)\$: 어른 \$\\dfrac{4\!}{1\!1\!2\!}=12\$가지 \$\\times\$ 남은 좌석 \$(1,3,2)\$에 어린이 배정(\$A\$에 \$0\$명: \$2^3-1=7\$, \$A\$에 \$1\$명: \$3\\times2^2=12\$, 합 \$19\$가지) \$=228\$가지  
- \$(1,2,1)\$: 대칭으로 \$228\$가지  
- \$(2,1,1)\$: 어른 \$\\dfrac{4\!}{2\!1\!1\!}=12\$가지 \$\\times\$ 남은 좌석 \$(0,3,3)\$에 어린이 배정(\$2^3=8\$가지) \$=96\$가지 따라서 구하는 방법의 수는 \$16+16+36+228+228+96=620\$가지이다.

```
"NONE"
```

```
{"sourceQid": "26", "variationType": "NUMERIC", "standardCourse": "공통수학1", "courseKey": null, "curriculum": "2022", "standardUnitKey": "H22-C-08", "subUnitKey": "H22-C-08-COMBINATION", "conceptClusterKey": null, "primaryMethod": "어른의 기구별 인원수 $(a,b,c)$ 중 어린이를 $3$명 수용할 수 있는 $6$가지 분포로 나누어 조합과 곱의 법칙으로 합산한다.", "decisiveStep": "정원 $(2,4,4)$와 어른 동승 조건으로 유효한 어른 분포 $6$가지를 빠짐없이 추려 각 어린이 배정을 곱한다.", "rpm": {"majorUnit": "경우의 수", "midUnit": "순열과 조합", "l3": "조합", "l4": "조건을 만족하는 조합과 분할"}, "ptTplCandidate": {"problemTypeKey": "PT_H1_COMB_CAPACITY_ASSIGN", "templateKey": "TPL_H1_ADULT4_CHILD3_RIDE_ASSIGN", "why": "high1.json(H1-RPM-194: 조합의 수) 기준 후보 매핑"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 5, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "정원 제약과 어른 필수 조건을 동시에 만족하는 $6$개 분포를 체계적으로 분류해 다항계수와 조합을 결합하는 5단계 최고난도 문항이다.", "level": "최상", "item4slot": {"version": "1.0", "slots": {"concept": [{"term": "조합", "src": "solution", "quote": "{}_{4}C_{2}=6"}, {"term": "합의법칙", "src": "solution", "quote": "16+16+36+228+228+96=620"}], "method": [{"term": "경우분류", "src": "solution", "quote": "가능한 어른 분포는 다음 $6$가지", "evidenceType": "IMPLIED", "justification": "어른 인원수 분포별 배반 분할"}, {"term": "곱의법칙", "src": "solution", "quote": "3\\times2^2=12", "evidenceType": "IMPLIED", "justification": "어른 배치와 어린이 배정 곱"}], "pattern": [{"term": "자연수", "src": "stem", "quote": "어른 $4$명과 어린이 $3$명"}], "trap": [{"term": "등호조건", "src": "stem", "quote": "최대 탑승 인원"}]}}, "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"}
```

