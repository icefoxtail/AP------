

```
{"stem": "26_팔마고_1학기_기말_고2_대수_유사2", "sourceArchiveFile": "original/high/h2/1final/26_팔마고_1학기_기말_고2_대수.js", "examFolder": "1final", "grade": "고2", "subject": "대수", "curriculum": "2022", "questionCount": 21, "totalScore": 100, "generatedAt": "2026-11-26"}
```

## Q01

- 형식: 객관식  
- 배점: 3.3

### 발문

다음은 합의 기호 \$\\sum\$의 사용 사례를 나타낸 것이다.

\$\$\\sum\_{k=4}^{7} k^2 \= 4^2 \+ 5^2 \+ 6^2 \+ 7^2 \= 126\$\$

\$\\displaystyle\\sum\_{k=4}^{7} k(k+1)\$을 계산한 값으로 알맞은 것은?

### 선지

① \$136\$ ② \$140\$ ③ \$144\$ ④ \$148\$ ⑤ \$152\$

### 정답

④

### 해설

\$k \= 4, 5, 6, 7\$을 차례로 대입하여 더하면 \$\$\\begin{aligned} \\sum\_{k=4}^{7} k(k+1) &= 4(5) \+ 5(6) \+ 6(7) \+ 7(8) \\ &= 20 \+ 30 \+ 42 \+ 56 \= 148 \\end{aligned}\$\$

```
"NONE"
```

```
{"sourceQid": "1", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-07", "subUnitKey": "H22-A-07-SEQUENCE_SUM", "conceptClusterKey": "H22-A-07-SEQUENCE_SUM", "primaryMethod": "합의 기호 $\\sum_{k=4}^7$의 정의에 따라 $k=4,5,6,7$을 직접 대입해 합산한다.", "decisiveStep": "$20+30+42+56=148$을 정확히 더하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수열의 합", "l3": "합의 기호 Σ", "l4": "Σ 계산"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_07_SIGMA_NOTATION", "templateKey": "TPL_H22A_07_SIGMA_NOTATION_123", "why": "high2-math1-algebra.json (H2-M1-RPM-123, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "항이 4개뿐이어서 시그마 정의대로 대입해 계산하는 기초 문항이다.", "level": "하", "item4slot": {"given": ["수열"], "goal": ["값"], "method": ["시그마"], "condition": []}, "hold": ""}
```

## Q02

- 형식: 객관식  
- 배점: 3.3

### 발문

그림과 같이 \$C \= 60^\\circ\$, \$c \= 9\\sqrt{3}\$인 삼각형 \$\\mathrm{ABC}\$에서 외접원의 반지름의 길이는?

### 선지

① \$6\$ ② \$7\$ ③ \$9\$ ④ \$12\$ ⑤ \$9\\sqrt{3}\$

### 정답

③

### 해설

외접원의 반지름의 길이를 \$R\$이라 하면 사인법칙에 의하여 \$\$2R \= \\dfrac{c}{\\sin C} \= \\dfrac{9\\sqrt{3}}{\\sin 60^\\circ} \= \\dfrac{9\\sqrt{3}}{\\sqrt{3}/2} \= 18 \\implies R \= 9\$\$

```
{"capability": "construction-spike-v1", "mathPlan": {"realization": {"recipeId": "SOURCE_COORDINATE_AXES_v1", "unit": "source-coordinate", "reflectionEquivalent": false}, "nodes": [{"id": "O", "op": "NORMALIZATION_ORIGIN", "outputType": "POINT"}, {"id": "A", "op": "POINT_ON_CIRCLE", "inputs": ["O"], "outputType": "POINT", "args": {"radius": "9", "angleDeg": "210"}}, {"id": "B", "op": "POINT_ON_CIRCLE", "inputs": ["O"], "outputType": "POINT", "args": {"radius": "9", "angleDeg": "330"}}, {"id": "C", "op": "POINT_ON_CIRCLE", "inputs": ["O"], "outputType": "POINT", "args": {"radius": "9", "angleDeg": "80"}}]}, "planeMarks": {"circles": [{"center": "O", "radius": "9"}], "segments": [{"refs": ["A", "B"], "label": "9√3"}, {"refs": ["B", "C"]}, {"refs": ["C", "A"]}], "angles": [{"id": "aACB", "refs": ["A", "C", "B"], "value": 60, "label": "60°", "labelKind": "MATH", "factRole": "GIVEN"}]}, "caption": "원 O에 내접하는 삼각형 ABC에서 ∠C = 60°, AB = 9√3이다."}
```

```
{"sourceQid": "2", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-05", "subUnitKey": "H22-A-05-CORE", "conceptClusterKey": "H22-A-05-CORE", "primaryMethod": "한 변 $c=9\\sqrt{3}$과 대각 $C=60^\\circ$를 사인법칙 $2R=\\frac{c}{\\sin C}$에 대입한다.", "decisiveStep": "$2R=18$에서 외접원 반지름 $R=9$를 구하는 단계", "rpm": {"majorUnit": "삼각함수", "midUnit": "삼각함수의 활용", "l3": "사인법칙", "l4": "외접원 반지름"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_05_SINE_LAW", "templateKey": "TPL_H22A_05_SINE_LAW_109", "why": "high2-math1-algebra.json (H2-M1-RPM-109, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "변과 대각이 주어졌을 때 사인법칙 1회 적용으로 반지름을 구하는 기초 문항이다.", "level": "하", "item4slot": {"given": ["삼각형", "원"], "goal": ["값"], "method": ["사인법칙"], "condition": ["내접"]}, "hold": ""}
```

## Q03

- 형식: 객관식  
- 배점: 3.6

### 발문

등차수열 \${a\_n}\$에 대하여 \$a\_4 \= 7\$, \$a\_6 \+ a\_{10} \= 46\$일 때, \$a\_{15}\$의 값은?

### 선지

① \$47\$ ② \$51\$ ③ \$55\$ ④ \$59\$ ⑤ \$63\$

### 정답

②

### 해설

등차중항에 의해 \$a\_6 \+ a\_{10} \= 2a\_8 \= 46 \\implies a\_8 \= 23\$이다. 공차를 \$d\$라 하면 \$a\_8 \- a\_4 \= 4d \= 23 \- 7 \= 16 \\implies d \= 4\$이다. 따라서 \$a\_{15} \= a\_8 \+ 7d \= 23 \+ 7 \\times 4 \= 51\$이다.

```
"NONE"
```

```
{"sourceQid": "3", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-06", "subUnitKey": "H22-A-06-SEQUENCE_BASIC", "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC", "primaryMethod": "등차중항 $a_6+a_{10}=2a_8=46$으로 $a_8=23$을 구한 뒤 $a_8-a_4=4d$로 공차 $d=4$를 구해 $a_{15}$를 계산한다.", "decisiveStep": "$2a_8=46$에서 $a_8=23$을 먼저 구해 $4d=16$을 얻는 단계", "rpm": {"majorUnit": "수열", "midUnit": "등차수열과 등비수열", "l3": "등차수열", "l4": "중항"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE", "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_116", "why": "high2-math1-algebra.json (H2-M1-RPM-116, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "등차중항을 이용해 한 항을 먼저 찾고 공차를 계산하는 기본 문항이다.", "level": "하", "item4slot": {"given": ["등차수열"], "goal": ["값"], "method": ["등차중항", "일반항"], "condition": []}, "hold": ""}
```

## Q04

- 형식: 객관식  
- 배점: 3.6

### 발문

두 수 \$1\$과 \$256\$ 사이에 \$7\$개의 수를 넣어 만든 수열 \$\$1,\\ x\_1,\\ x\_2,\\ x\_3,\\ x\_4,\\ x\_5,\\ x\_6,\\ x\_7,\\ 256\$\$ 이 이 순서대로 등비수열이 되도록 하는 \$x\_4\$의 값으로 알맞은 것은?

### 선지

① \$4\$ ② \$8\$ ③ \$16\$ ④ \$32\$ ⑤ \$64\$

### 정답

③

### 해설

공비를 \$r\$이라 하면 제\$1\$항이 \$1\$, 제\$9\$항이 \$256\$이므로 \$r^8 \= 256\$이다. \$x\_4\$는 제\$5\$항이므로 \$x\_4 \= r^4\$이고, \$(r^4)^2 \= 256\$, \$r^4 \> 0\$이므로 \$x\_4 \= 16\$이다.

```
"NONE"
```

```
{"sourceQid": "4", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-06", "subUnitKey": "H22-A-06-SEQUENCE_BASIC", "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC", "primaryMethod": "총 9개 항의 등비수열에서 $r^8=256$임을 이용해 제5항 $x_4=r^4=16$을 구한다.", "decisiveStep": "가운데 항 $x_4=r^4>0$이 $1$과 $256$의 등비중항 $\\sqrt{256}=16$임을 파악하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "등차수열과 등비수열", "l3": "등비수열", "l4": "중항"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE", "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_119", "why": "high2-math1-algebra.json (H2-M1-RPM-119, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "항 번호를 파악해 등비중항(또는 $r^4$)을 구하면 바로 풀리는 문항이다.", "level": "하", "item4slot": {"given": ["등비수열"], "goal": ["값"], "method": ["등비중항"], "condition": []}, "hold": ""}
```

## Q05

- 형식: 객관식  
- 배점: 3.9

### 발문

세 기둥 중에서 한 기둥에 크기가 서로 다른 \$n\$개의 원판이 큰 것부터 차례로 쌓여 있다. 이 원판은 한 번에 한 개씩만 다른 기둥으로 옮길 수 있고, 큰 원판을 작은 원판 위에 놓을 수 없다. 이때 \$n\$개의 원판을 다른 한 기둥으로 모두 옮기는 데 필요한 최소 이동 횟수를 \$a\_n\$이라 하면 \$a\_2\$는 다음 그림과 같이 \$3\$이다. \$a\_5\$의 값으로 알맞은 것은?

### 선지

① \$31\$ ② \$15\$ ③ \$21\$ ④ \$30\$ ⑤ \$63\$

### 정답

①

### 해설

\$n+1\$개의 원판을 옮기려면 위의 \$n\$개를 다른 기둥으로 옮기고(\$a\_n\$회), 가장 큰 원판을 목표 기둥으로 옮긴 뒤(\$1\$회), 다시 \$n\$개를 그 위에 옮겨야(\$a\_n\$회) 하므로 \$\$a\_1 \= 1,\\qquad a\_{n+1} \= 2a\_n \+ 1\$\$ 따라서 \$a\_2 \= 3\$, \$a\_3 \= 7\$, \$a\_4 \= 15\$, \$a\_5 \= 31\$이다.

```
{"capability": "construction-spike-v1", "mathPlan": {"realization": {"recipeId": "SOURCE_COORDINATE_AXES_v1", "unit": "source-coordinate", "reflectionEquivalent": false}, "nodes": [{"id": "P1", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["1", "0"]}}, {"id": "P2", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["3", "0"]}}, {"id": "P3", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["5", "0"]}}]}, "planeMarks": {"segments": [{"refs": ["P1", "P3"], "label": "하노이 탑 3단계 이동 (a_2 = 3)"}]}, "caption": "크기가 다른 2개의 원판을 세 기둥 규칙에 따라 다른 기둥으로 모두 옮기는 최소 이동 과정(a_2 = 3)."}
```

```
{"sourceQid": "5", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-08", "subUnitKey": "H22-A-08-CORE", "conceptClusterKey": "H22-A-08-CORE", "primaryMethod": "하노이 탑 점화식 $a_{n+1}=2a_n+1$, $a_1=1$을 세워 $a_5=31$을 계산한다.", "decisiveStep": "점화식 $a_{n+1}=2a_n+1$을 도출하거나 일반항 $a_n=2^n-1$에 $n=5$를 대입하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수학적 귀납법", "l3": "수열의 귀납적 정의", "l4": "점화식으로 항 구하기"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_08_RECURSIVE_SEQUENCE", "templateKey": "TPL_H22A_08_RECURSIVE_SEQUENCE_129", "why": "high2-math1-algebra.json (H2-M1-RPM-129, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "실생활(하노이 탑) 상황에서 점화식 $a_{n+1}=2a_n+1$을 세워 항을 구하는 문항이다.", "level": "중", "item4slot": {"given": ["귀납적정의"], "goal": ["값"], "method": ["귀납적정의"], "condition": ["자연수"]}, "hold": ""}
```

## Q06

- 형식: 객관식  
- 배점: 3.9

### 발문

수열 \${a\_n}\$의 첫째항부터 제\$n\$항까지의 합 \$S\_n\$이 \$S\_n \= 4n^2 \- 7n \+ 9\$일 때, \$a\_1 \+ a\_{10}\$의 값은?

### 선지

① \$71\$ ② \$75\$ ③ \$79\$ ④ \$83\$ ⑤ \$87\$

### 정답

②

### 해설

\$\$\\begin{aligned} a\_1 &= S\_1 \= 4(1)^2 \- 7(1) \+ 9 \= 6 \\ a\_{10} &= S\_{10} \- S\_9 \= (400 \- 70 \+ 9\) \- (324 \- 63 \+ 9\) \= 339 \- 270 \= 69 \\ a\_1 \+ a\_{10} &= 6 \+ 69 \= 75 \\end{aligned}\$\$

```
"NONE"
```

```
{"sourceQid": "6", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-07", "subUnitKey": "H22-A-07-SEQUENCE_BASIC", "conceptClusterKey": "H22-A-07-SEQUENCE_BASIC", "primaryMethod": "$a_1=S_1=6$과 $a_{10}=S_{10}-S_9=69$를 각각 구하여 더한다.", "decisiveStep": "상수항 $+9$ 때문에 $a_1=S_1$과 $a_{10}=S_{10}-S_9$를 정확히 분리해 계산하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수열의 합", "l3": "합의 기호 Σ", "l4": "성질"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_07_SIGMA_NOTATION", "templateKey": "TPL_H22A_07_SIGMA_NOTATION_124", "why": "high2-math1-algebra.json (H2-M1-RPM-124, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "합 $S_n$의 식에서 첫째항과 특정 항을 바로 계산하는 기본 문항이다.", "level": "하", "item4slot": {"given": ["수열", "합"], "goal": ["값"], "method": ["일반항"], "condition": []}, "hold": ""}
```

## Q07

- 형식: 객관식  
- 배점: 4.3

### 발문

공차가 \$d\$인 등차수열 \${a\_n}\$에 대하여 다음 문장들이 모두 참이 되게 하는 값을 \$A\$, \$B\$, \$C\$라 할 때, \$A \+ B \+ C\$의 값으로 옳은 것은?

> • \$a\_1,\\ a\_5,\\ a\_9,\\ \\cdots\$는 공차가 \$A\$인 등차수열이다. • \$2a\_1,\\ 2a\_2,\\ 2a\_3,\\ \\cdots\$는 공차가 \$B\$인 등차수열이다. • \$a\_1+a\_2+a\_3,\\ a\_4+a\_5+a\_6,\\ a\_7+a\_8+a\_9,\\ \\cdots\$는 공차가 \$C\$인 등차수열이다.

### 선지

① \$9d\$ ② \$11d\$ ③ \$12d\$ ④ \$14d\$ ⑤ \$15d\$

### 정답

⑤

### 해설

\$\$\\begin{aligned} A &= a\_5 \- a\_1 \= 4d \\ B &= 2a\_2 \- 2a\_1 \= 2(a\_2 \- a\_1) \= 2d \\ C &= (a\_4 \+ a\_5 \+ a\_6) \- (a\_1 \+ a\_2 \+ a\_3) \= 3d \+ 3d \+ 3d \= 9d \\ A \+ B \+ C &= 4d \+ 2d \+ 9d \= 15d \\end{aligned}\$\$

```
"NONE"
```

```
{"sourceQid": "7", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-06", "subUnitKey": "H22-A-06-SEQUENCE_BASIC", "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC", "primaryMethod": "등차수열의 부분수열·상수배·묶음 합의 공차 $A=4d, B=2d, C=9d$를 각각 구해 더한다.", "decisiveStep": "3항씩 묶은 수열의 공차 $C=3(3d)=9d$를 구하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "등차수열과 등비수열", "l3": "등차수열", "l4": "일반항"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE", "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_115", "why": "high2-math1-algebra.json (H2-M1-RPM-115, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "등차수열의 변형 수열(등간격 추출, 실수배, 구간 합) 공차를 판정하는 문항이다.", "level": "중", "item4slot": {"given": ["등차수열", "공차"], "goal": ["값"], "method": ["일반항"], "condition": []}, "hold": ""}
```

## Q08

- 형식: 객관식  
- 배점: 4.3

### 발문

\$1 \+ \\dfrac{1}{1+2} \+ \\dfrac{1}{1+2+3} \+ \\cdots \+ \\dfrac{1}{1+2+3+\\cdots+30}\$의 값으로 알맞은 것은?

### 선지

① \$\\dfrac{58}{31}\$ ② \$\\dfrac{59}{31}\$ ③ \$\\dfrac{60}{31}\$ ④ \$\\dfrac{61}{31}\$ ⑤ \$\\dfrac{62}{31}\$

### 정답

③

### 해설

제\$k\$항의 분모는 \$1 \+ 2 \+ \\cdots \+ k \= \\dfrac{k(k+1)}{2}\$이므로 일반항은 \$\\dfrac{2}{k(k+1)}\$이다. \$\$\\begin{aligned} \\sum\_{k=1}^{30} \\dfrac{2}{k(k+1)} &= 2\\sum\_{k=1}^{30}\\left(\\dfrac{1}{k} \- \\dfrac{1}{k+1}\\right) \\ &= 2\\left(1 \- \\dfrac{1}{31}\\right) \= \\dfrac{60}{31} \\end{aligned}\$\$

```
"NONE"
```

```
{"sourceQid": "8", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-07", "subUnitKey": "H22-A-07-SEQUENCE_SUM", "conceptClusterKey": "H22-A-07-SEQUENCE_SUM", "primaryMethod": "일반항을 $\\frac{2}{k(k+1)}$로 정리한 뒤 부분분수 분해와 망원합으로 계산한다.", "decisiveStep": "부분분수 분해 후 $2\\left(1-\\frac{1}{31}\\right)=\\frac{60}{31}$을 계산하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수열의 합", "l3": "여러 가지 수열의 합", "l4": "부분분수·망원급수형"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_07_SEQUENCE_SUM", "templateKey": "TPL_H22A_07_SEQUENCE_SUM_126", "why": "high2-math1-algebra.json (H2-M1-RPM-126, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "자연수 합이 분모에 있는 수열을 부분분수로 분해해 망원합을 구하는 표준 문항이다.", "level": "중", "item4slot": {"given": ["수열", "합"], "goal": ["값"], "method": ["부분분수", "망원합"], "condition": []}, "hold": ""}
```

## Q09

- 형식: 객관식  
- 배점: 4.6

### 발문

연이율이 \$2%\$이고, \$1\$년마다 복리로 매년 초에 \$100\$만 원씩 \$10\$년 동안 적립할 때, \$10\$년째 말의 적립금의 원리합계는? (단, \$1.02^{10} \= 1.22\$로 계산한다.)

### 선지

① \$1122\$만 원 ② \$1100\$만 원 ③ \$1144\$만 원 ④ \$1166\$만 원 ⑤ \$1220\$만 원

### 정답

①

### 해설

매년 초에 \$100\$만 원씩 적립하므로 \$10\$년째 말의 원리합계는 첫째항이 \$100 \\times 1.02\$, 공비가 \$1.02\$, 항수가 \$10\$인 등비수열의 합이다. \$\$\\begin{aligned} S &= \\dfrac{100 \\times 1.02 \\times (1.02^{10} \- 1)}{1.02 \- 1} \\ &= \\dfrac{102 \\times (1.22 \- 1)}{0.02} \\ &= 102 \\times 11 \= 1122\\text{(만 원)} \\end{aligned}\$\$

```
"NONE"
```

```
{"sourceQid": "9", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-06", "subUnitKey": "H22-A-06-SEQUENCE_APPLICATION", "conceptClusterKey": "H22-A-06-SEQUENCE_APPLICATION", "primaryMethod": "기수불 적금 원리합계 공식을 등비수열의 합 $\\frac{100\\times 1.02(1.02^{10}-1)}{0.02}$로 계산한다.", "decisiveStep": "기수불이므로 첫째항이 $100\\times 1.02$임을 반영해 $102\\times 11=1122$를 얻는 단계", "rpm": {"majorUnit": "수열", "midUnit": "등차수열과 등비수열", "l3": "수열의 활용", "l4": "귀납적 패턴"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_06_SEQUENCE_APPLICATION", "templateKey": "TPL_H22A_06_SEQUENCE_APPLICATION_122", "why": "high2-math1-algebra.json (H2-M1-RPM-122, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "매년 초 적립(기수불) 원리합계를 등비수열 합 공식으로 계산하는 실생활 응용 문항이다.", "level": "중", "item4slot": {"given": ["등비수열"], "goal": ["값"], "method": ["수열의합"], "condition": []}, "hold": ""}
```

## Q10

- 형식: 객관식  
- 배점: 4.6

### 발문

삼각형 \$\\mathrm{ABC}\$에서 \$a \= 4\$, \$b \= 5\$, \$\\sin(A \+ B) \= \\dfrac{3}{8}\$일 때, 삼각형 \$\\mathrm{ABC}\$의 넓이는?

### 선지

① \$\\dfrac{11}{4}\$ ② \$\\dfrac{15}{4}\$ ③ \$\\dfrac{15}{2}\$ ④ \$\\dfrac{19}{4}\$ ⑤ \$\\dfrac{21}{4}\$

### 정답

②

### 해설

삼각형 \$\\mathrm{ABC}\$에서 \$A \+ B \+ C \= \\pi\$이므로 \$\\sin C \= \\sin(\\pi \- (A \+ B)) \= \\sin(A \+ B) \= \\dfrac{3}{8}\$이다. 따라서 삼각형 \$\\mathrm{ABC}\$의 넓이는 \$\$S \= \\dfrac{1}{2}ab\\sin C \= \\dfrac{1}{2} \\times 4 \\times 5 \\times \\dfrac{3}{8} \= \\dfrac{15}{4}\$\$

```
"NONE"
```

```
{"sourceQid": "10", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-05", "subUnitKey": "H22-A-05-CORE", "conceptClusterKey": "H22-A-05-CORE", "primaryMethod": "$\\sin C = \\sin(\\pi-(A+B))=\\sin(A+B)=\\frac{3}{8}$로 바꾼 뒤 넓이 공식 $\\frac{1}{2}ab\\sin C$에 대입한다.", "decisiveStep": "$\\sin C = \\sin(A+B)=\\frac{3}{8}$임을 이용해 넓이 $\\frac{15}{4}$를 구하는 단계", "rpm": {"majorUnit": "삼각함수", "midUnit": "삼각함수의 활용", "l3": "삼각형의 넓이", "l4": "두 변과 끼인각"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_05_TRIANGLE_AREA", "templateKey": "TPL_H22A_05_TRIANGLE_AREA_113", "why": "high2-math1-algebra.json (H2-M1-RPM-113, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 1, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B12", "difficultyReason": "내각의 합 관계 $\\sin C=\\sin(A+B)$를 거쳐 넓이 공식에 대입하는 기본 문항이다.", "level": "하", "item4slot": {"given": ["삼각형", "사인"], "goal": ["값"], "method": ["삼각함수의성질", "넓이"], "condition": []}, "hold": ""}
```

## Q11

- 형식: 객관식  
- 배점: 5

### 발문

수열 \${a\_n}\$의 첫째항부터 제\$n\$항까지의 합 \$S\_n\$이 \$S\_n \= 5n^2 \- 48n \+ 3\$일 때, 다음 보기 중 옳은 것만을 있는 대로 고른 것은?

> ㄱ. 수열 \${a\_n}\$은 등차수열이다. (\$n \= 1, 2, 3, \\cdots\$) ㄴ. \$S\_n\$이 최소가 되는 자연수 \$n\$의 값은 \$5\$이다. ㄷ. \$a\_1 \+ a\_6 \= \-30\$이다.

### 선지

① ㄴ ② ㄱ ③ ㄱ, ㄴ ④ ㄴ, ㄷ ⑤ ㄱ, ㄴ, ㄷ

### 정답

①

### 해설

\$a\_1 \= S\_1 \= 5 \- 48 \+ 3 \= \-40\$이고, \$n \\ge 2\$일 때 \$a\_n \= S\_n \- S\_{n-1} \= 10n \- 53\$이다.

- ㄱ. \$a\_2 \= \-33\$이므로 \$a\_2 \- a\_1 \= 7 \\ne 10 \= a\_3 \- a\_2\$이다. 따라서 첫째항부터 등차수열이 아니다. (거짓)  
- ㄴ. \$S\_n \= 5\\left(n \- \\dfrac{24}{5}\\right)^2 \- \\dfrac{561}{5}\$이고, \$4.8\$에 가장 가까운 자연수는 \$5\$이다. (\$S\_4 \= \-109\$, \$S\_5 \= \-112\$, \$S\_6 \= \-105\$) 따라서 \$n=5\$일 때 최소이다. (참)  
- ㄷ. \$a\_1 \+ a\_6 \= \-40 \+ (60 \- 53\) \= \-33 \\ne \-30\$이다. (거짓) 따라서 옳은 것은 ㄴ이다.

```
"NONE"
```

```
{"sourceQid": "11", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-07", "subUnitKey": "H22-A-07-SEQUENCE_BASIC", "conceptClusterKey": "H22-A-07-SEQUENCE_BASIC", "primaryMethod": "상수항 $3$이 있는 $S_n=5n^2-48n+3$에서 $a_1$과 $a_n(n\\ge 2)$을 구분하고 이차식 대칭축으로 최솟값 위치를 판정한다.", "decisiveStep": "상수항 $3\\ne 0$으로 인해 첫째항부터 등차수열이 아님(ㄱ 거짓)과 대칭축 $4.8$에서 최소 자연수 $n=5$(ㄴ 참)를 판별하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수열의 합", "l3": "합의 기호 Σ", "l4": "성질"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_07_SIGMA_NOTATION", "templateKey": "TPL_H22A_07_SIGMA_NOTATION_124", "why": "high2-math1-algebra.json (H2-M1-RPM-124, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "상수항이 $0$이 아닌 $S_n$의 등차수열 여부, 최솟값 항, 특정 항 합을 합답형으로 판정하는 문항이다.", "level": "중", "item4slot": {"given": ["수열", "합"], "goal": ["판정"], "method": ["일반항", "이차함수"], "condition": ["자연수"]}, "hold": ""}
```

## Q12

- 형식: 객관식  
- 배점: 5

### 발문

다음은 \$2\$ 이상인 모든 자연수 \$n\$에 대하여 부등식 \$\$\\sum\_{k=1}^{n-1} \\dfrac{n}{n-k}\\cdot\\dfrac{1}{4^{k-1}} \< 3 \\qquad \\cdots (\*)\$\$ 이 성립함을 증명하는 과정의 일부이다.

> **\[증명\]** \$2\$ 이상인 모든 자연수 \$n\$에 대하여 \$a\_n \= \\displaystyle\\sum\_{k=1}^{n-1}\\dfrac{n}{n-k}\\cdot\\dfrac{1}{4^{k-1}}\$이라 하자. \$a\_{n+1} \= \\displaystyle\\sum\_{k=1}^{n}\\dfrac{n+1}{n+1-k}\\cdot\\dfrac{1}{4^{k-1}}\$ \$= \\fbox{(가)} \+ \\dfrac{n+1}{n-1}\\cdot\\dfrac{1}{4} \+ \\dfrac{n+1}{n-2}\\cdot\\dfrac{1}{4^2} \+ \\cdots \+ \\dfrac{n+1}{1}\\cdot\\dfrac{1}{4^{n-1}}\$ 이 식을 정리하면 \$a\_{n+1} \= \\fbox{(나)},a\_n \+ \\dfrac{n+1}{n}\$ (\$n \\ge 2\$)를 얻는다. \$a\_2 \= 2 \< 3\$, \$a\_3 \= \\dfrac{9}{4} \< 3\$이므로 귀납적으로 \$(\*)\$이 성립한다.

(가)의 값과 (나)의 값의 비 \$\\dfrac{\\text{(가)}}{\\text{(나)}}\$를 구한 것으로 알맞은 것은?

### 선지

① \$1\$ ② \$2\$ ③ \$\\dfrac{1}{2}\$ ④ \$\\dfrac{1}{4}\$ ⑤ \$4\$

### 정답

⑤

### 해설

\$a\_{n+1}\$의 전개식에서 \$k=1\$일 때의 항이 \$\\fbox{(가)} \= \\dfrac{n+1}{n}\$이다. 나머지 \$k=2\$부터 \$n\$까지의 합은 \$j \= k \- 1\$로 치환하면 \$\$\\sum\_{j=1}^{n-1}\\dfrac{n+1}{n-j}\\cdot\\dfrac{1}{4^j} \= \\dfrac{n+1}{4n}\\sum\_{j=1}^{n-1}\\dfrac{n}{n-j}\\cdot\\dfrac{1}{4^{j-1}} \= \\dfrac{n+1}{4n}a\_n\$\$ 이므로 \$\\fbox{(나)} \= \\dfrac{n+1}{4n}\$이다. 따라서 \$\\dfrac{\\text{(가)}}{\\text{(나)}} \= \\dfrac{\\frac{n+1}{n}}{\\frac{n+1}{4n}} \= 4\$이다.

```
"NONE"
```

```
{"sourceQid": "12", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-08", "subUnitKey": "H22-A-08-CORE", "conceptClusterKey": "H22-A-08-CORE", "primaryMethod": "$a_{n+1}$에서 $k=1$ 항 $\\frac{n+1}{n}$을 분리하고 나머지 합을 $\\frac{n+1}{4n}a_n$으로 묶어 비를 구한다.", "decisiveStep": "나머지 $n-1$개 항에서 공통인수 $\\frac{n+1}{4n}$을 묶어 $a_n$을 복원하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수학적 귀납법", "l3": "수학적 귀납법", "l4": "부등식·나눗셈 증명"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_08_MATHEMATICAL_INDUCTION", "templateKey": "TPL_H22A_08_MATHEMATICAL_INDUCTION_132", "why": "high2-math1-algebra.json (H2-M1-RPM-132, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "시그마 합 전개에서 인덱스 이동으로 $a_{n+1}$과 $a_n$의 점화식을 추론하는 고난도 문항이다.", "level": "상", "item4slot": {"given": ["수열", "합", "부등식"], "goal": ["값"], "method": ["수학적귀납법", "치환"], "condition": []}, "hold": ""}
```

## Q13

- 형식: 객관식  
- 배점: 5.3

### 발문

그림과 같이 \$\\angle A \= \\dfrac{\\pi}{3}\$이고 \$\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} \= 8 : 3\$인 삼각형 \$\\mathrm{ABC}\$가 있다. 삼각형 \$\\mathrm{ABC}\$의 외접원의 반지름의 길이가 \$21\$일 때, 선분 \$\\mathrm{AC}\$의 길이는?

### 선지

① \$6\\sqrt{3}\$ ② \$7\\sqrt{3}\$ ③ \$8\\sqrt{3}\$ ④ \$12\\sqrt{3}\$ ⑤ \$9\\sqrt{3}\$

### 정답

⑤

### 해설

\$\\overline{\\mathrm{AB}} \= 8k\$, \$\\overline{\\mathrm{AC}} \= 3k\$ (\$k \> 0\$)라 하면 코사인법칙에 의하여 \$\$\\overline{\\mathrm{BC}}^2 \= (8k)^2 \+ (3k)^2 \- 2(8k)(3k)\\cos\\dfrac{\\pi}{3} \= (64 \+ 9 \- 24)k^2 \= 49k^2 \\implies \\overline{\\mathrm{BC}} \= 7k\$\$ 사인법칙에 의하여 \$\\overline{\\mathrm{BC}} \= 2R\\sin A \= 2 \\cdot 21 \\cdot \\sin\\dfrac{\\pi}{3} \= 21\\sqrt{3}\$이므로 \$\$7k \= 21\\sqrt{3} \\implies k \= 3\\sqrt{3}\$\$ 따라서 \$\\overline{\\mathrm{AC}} \= 3k \= 9\\sqrt{3}\$이다.

```
{"capability": "construction-spike-v1", "mathPlan": {"realization": {"recipeId": "SOURCE_COORDINATE_AXES_v1", "unit": "source-coordinate", "reflectionEquivalent": false}, "nodes": [{"id": "A", "op": "NORMALIZATION_ORIGIN", "outputType": "POINT"}, {"id": "C", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["3", "0"]}}, {"id": "B", "op": "POLAR_POINT", "inputs": ["A", "C"], "outputType": "POINT", "args": {"length": "8", "angleDeg": "60", "turn": "CCW"}}]}, "planeMarks": {"segments": [{"refs": ["A", "B"]}, {"refs": ["A", "C"]}, {"refs": ["B", "C"]}], "angles": [{"id": "aBAC", "refs": ["B", "A", "C"], "value": 60, "label": "π/3", "labelKind": "MATH", "factRole": "GIVEN"}]}, "caption": "∠A = π/3이고 AB : AC = 8 : 3인 삼각형 ABC."}
```

```
{"sourceQid": "13", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-05", "subUnitKey": "H22-A-05-CORE", "conceptClusterKey": "H22-A-05-CORE", "primaryMethod": "$\\overline{\\mathrm{AB}}=8k, \\overline{\\mathrm{AC}}=3k$에 코사인법칙을 적용해 $\\overline{\\mathrm{BC}}=7k$를 구하고 사인법칙 $2R\\sin\\frac{\\pi}{3}=21\\sqrt{3}$과 연립한다.", "decisiveStep": "코사인법칙으로 $\\overline{\\mathrm{BC}}=7k$를 구해 사인법칙과 연결하는 단계", "rpm": {"majorUnit": "삼각함수", "midUnit": "삼각함수의 활용", "l3": "코사인법칙", "l4": "변·각 계산"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_05_COSINE_LAW", "templateKey": "TPL_H22A_05_COSINE_LAW_111", "why": "high2-math1-algebra.json (H2-M1-RPM-111, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "변의 비가 주어졌을 때 코사인법칙과 사인법칙을 연속 적용해 실제 길이를 구하는 문항이다.", "level": "중", "item4slot": {"given": ["삼각형", "원"], "goal": ["값"], "method": ["코사인법칙", "사인법칙"], "condition": ["비율"]}, "hold": ""}
```

## Q14

- 형식: 객관식  
- 배점: 5.3

### 발문

두 수열 \${a\_n}\$, \${b\_n}\$은 \$a\_1 \= 2\$, \$b\_1 \= 1\$이고 모든 자연수 \$n\$에 대하여 \$\$a\_{n+1} \= a\_n \+ b\_n,\\qquad b\_{n+1} \= \\cos\\dfrac{a\_n}{2}\\pi\$\$ 를 만족시킨다. \$a\_{2026} \+ b\_{2026}\$의 값은?

### 선지

① \$-2\$ ② \$-1\$ ③ \$0\$ ④ \$1\$ ⑤ \$2\$

### 정답

④

### 해설

차례로 항을 구해보면 \$\$\\begin{aligned} (a\_1, b\_1) &= (2, 1\) \\ (a\_2, b\_2) &= (3, \-1) \\ (a\_3, b\_3) &= (2, 0\) \\ (a\_4, b\_4) &= (2, \-1) \\ (a\_5, b\_5) &= (1, \-1) \\ (a\_6, b\_6) &= (0, 0\) \\ (a\_7, b\_7) &= (0, 1\) \\ (a\_8, b\_8) &= (1, 1\) \\ (a\_9, b\_9) &= (2, 0\) \\end{aligned}\$\$ 따라서 \$n \\ge 3\$부터 순서쌍 \$(a\_n, b\_n)\$은 주기 \$6\$으로 순환한다. \$2026 \- 3 \\equiv 1\\pmod{6}\$이므로 \$(a\_{2026}, b\_{2026}) \= (2, \-1)\$이고, \$\$a\_{2026} \+ b\_{2026} \= 1\$\$

```
"NONE"
```

```
{"sourceQid": "14", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-08", "subUnitKey": "H22-A-08-CORE", "conceptClusterKey": "H22-A-08-CORE", "primaryMethod": "연립 점화식을 $n=1$부터 차례로 나열해 $(a_n,b_n)$의 순환 주기를 찾고 $2026$번째 항을 구한다.", "decisiveStep": "$n\\ge 3$에서 $(a_n,b_n)$이 주기 6으로 순환함을 발견하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수학적 귀납법", "l3": "수열의 귀납적 정의", "l4": "점화식으로 항 구하기"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_08_RECURSIVE_SEQUENCE", "templateKey": "TPL_H22A_08_RECURSIVE_SEQUENCE_129", "why": "high2-math1-algebra.json (H2-M1-RPM-129, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "B34", "difficultyReason": "삼각함수가 결합된 연립 점화식의 항을 직접 나열해 순환 주기를 찾아야 하는 문항이다.", "level": "상", "item4slot": {"given": ["수열", "귀납적정의", "코사인"], "goal": ["값"], "method": ["귀납적정의", "주기"], "condition": []}, "hold": ""}
```

## Q15

- 형식: 서답형  
- 배점: 5

### 발문

\$500\$의 모든 양의 약수를 작은 수부터 크기순으로 나열할 때, \$k\$번째 수를 \$a\_k\$라 하자. \$500\$의 모든 양의 약수의 개수는 \$p\$이고 \$\\displaystyle\\sum\_{k=1}^{p} a\_k \= q\$일 때, \$p \+ q\$의 값을 구하시오.

### 선지

없음

### 정답

\$1104\$

### 해설

\$500 \= 2^2 \\times 5^3\$이므로 양의 약수의 개수는 \$\$p \= (2 \+ 1)(3 \+ 1\) \= 12\$\$ 양의 약수의 총합은 \$\$q \= (1 \+ 2 \+ 2^2)(1 \+ 5 \+ 5^2 \+ 5^3) \= 7 \\times 156 \= 1092\$\$ 따라서 \$p \+ q \= 12 \+ 1092 \= 1104\$이다.

```
"NONE"
```

```
{"sourceQid": "15", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-07", "subUnitKey": "H22-A-07-SEQUENCE_SUM", "conceptClusterKey": "H22-A-07-SEQUENCE_SUM", "primaryMethod": "$500=2^2\\cdot 5^3$을 소인수분해해 약수의 개수 $p=12$와 등비수열의 합 곱으로 약수의 총합 $q=1092$를 구한다.", "decisiveStep": "약수의 총합을 $(1+2+2^2)(1+5+5^2+5^3)$으로 인수분해해 계산하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수열의 합", "l3": "여러 가지 수열의 합", "l4": "자연수 거듭제곱의 합"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_07_SEQUENCE_SUM", "templateKey": "TPL_H22A_07_SEQUENCE_SUM_125", "why": "high2-math1-algebra.json (H2-M1-RPM-125, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 2, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "소인수분해와 약수의 개수·총합 공식을 결합한 표준 단답형 문항이다.", "level": "중", "item4slot": {"given": ["약수"], "goal": ["값"], "method": ["소인수분해", "등비수열"], "condition": []}, "hold": ""}
```

## Q16

- 형식: 서답형  
- 배점: 5

### 발문

첫째항이 \$1\$인 수열 \${a\_n}\$의 첫째항부터 제\$n\$항까지의 합을 \$S\_n\$이라 할 때, 수열 \${a\_n}\$이 모든 자연수 \$n\$에 대하여 다음 조건을 만족시킨다.

> (가) \$S\_{2n} \= 0\$ (나) 수열 \${a\_n a\_{n+1}}\$은 공비가 \$0\$이 아닌 등비수열이다.

\$S\_7 \= 27\$일 때, \$S\_{11}\$의 값을 구하시오.

### 선지

없음

### 정답

\$243\$

### 해설

조건 (가)에서 \$S\_{2n} \= 0\$이므로 \$a\_{2n-1} \+ a\_{2n} \= S\_{2n} \- S\_{2n-2} \= 0 \\implies a\_{2n} \= \-a\_{2n-1}\$이고, \$S\_{2n-1} \= S\_{2n-2} \+ a\_{2n-1} \= a\_{2n-1}\$이다. 조건 (나)에서 \${a\_n a\_{n+1}}\$의 공비를 \$r\$ (\$r \\ne 0\$)이라 하면 \$a\_1 a\_2 \= \-a\_1^2 \= \-1\$이므로 \$\$\\begin{aligned} a\_2 a\_3 &= (-a\_1)a\_3 \= \-a\_3 \= \-r \\implies a\_3 \= r \\ a\_3 a\_4 &= \-a\_3^2 \= \-r^2 \\ a\_4 a\_5 &= (-a\_3)a\_5 \= \-r a\_5 \= \-r^3 \\implies a\_5 \= r^2 \\end{aligned}\$\$ 같은 방법으로 모든 자연수 \$n\$에 대하여 \$S\_{2n-1} \= a\_{2n-1} \= r^{n-1}\$이다. \$S\_7 \= r^3 \= 27\$이므로 \$r \= 3\$이고, 따라서 \$S\_{11} \= r^5 \= 3^5 \= 243\$이다.

```
"NONE"
```

```
{"sourceQid": "16", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-06", "subUnitKey": "H22-A-06-SEQUENCE_BASIC", "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC", "primaryMethod": "$S_{2n}=0$에서 $a_{2n}=-a_{2n-1}$과 $S_{2n-1}=a_{2n-1}$을 유도하고, $\\{a_n a_{n+1}\\}$의 등비 조건으로 $S_{2n-1}=r^{n-1}$을 구한다.", "decisiveStep": "홀수 번째 부분합이 $S_{2n-1}=r^{n-1}$임을 이끌어내 $r^3=27$에서 $r=3$을 찾는 단계", "rpm": {"majorUnit": "수열", "midUnit": "등차수열과 등비수열", "l3": "등비수열", "l4": "합"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_06_GEOMETRIC_SEQUENCE", "templateKey": "TPL_H22A_06_GEOMETRIC_SEQUENCE_120", "why": "high2-math1-algebra.json (H2-M1-RPM-120, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "부분합 조건과 인접항 곱의 등비수열 조건을 결합해 일반항 구조를 추론하는 고난도 문항이다.", "level": "상", "item4slot": {"given": ["수열", "합", "등비수열"], "goal": ["값"], "method": ["일반항"], "condition": []}, "hold": ""}
```

## Q17

- 형식: 서답형  
- 배점: 5

### 발문

그림과 같이 길이가 \$8\$인 선분 \$\\mathrm{AB}\$를 지름으로 하는 반원이 있다. 선분 \$\\mathrm{AB}\$의 중점을 \$\\mathrm{O}\$라 하고, 호 \$\\mathrm{AB}\$ 위의 점 \$\\mathrm{C}\$에 대하여 점 \$\\mathrm{A}\$를 지나고 선분 \$\\mathrm{OC}\$와 평행한 직선과 호 \$\\mathrm{AB}\$의 교점을 \$\\mathrm{P}\$, 선분 \$\\mathrm{OC}\$와 선분 \$\\mathrm{BP}\$의 교점을 \$\\mathrm{Q}\$라 하자. 점 \$\\mathrm{Q}\$를 지나고 선분 \$\\mathrm{PO}\$와 평행한 직선과 선분 \$\\mathrm{OB}\$의 교점을 \$\\mathrm{D}\$라 하자. \$\\angle\\mathrm{CAB} \= \\dfrac{\\pi}{6}\$라 할 때, 삼각형 \$\\mathrm{QDB}\$의 넓이를 \$S\$, 삼각형 \$\\mathrm{PQC}\$의 넓이를 \$T\$라 하자. \$S \+ T\$의 값을 구하시오.

### 선지

없음

### 정답

\$3\\sqrt{3}\$

### 해설

반원의 반지름은 \$4\$이다. \$\\overline{\\mathrm{OA}} \= \\overline{\\mathrm{OC}} \= 4\$이고 \$\\angle\\mathrm{CAB} \= \\dfrac{\\pi}{6}\$이므로 \$\\angle\\mathrm{COB} \= \\dfrac{\\pi}{3}\$이다. \$\\overline{\\mathrm{AP}} \\parallel \\overline{\\mathrm{OC}}\$이므로 \$\\angle\\mathrm{PAB} \= \\angle\\mathrm{COB} \= \\dfrac{\\pi}{3}\$이고, \$\\triangle\\mathrm{OAP}\$는 한 변의 길이가 \$4\$인 정삼각형이다. 따라서 \$\\angle\\mathrm{POB} \= \\dfrac{2\\pi}{3}\$이고 \$\\angle\\mathrm{POC} \= \\dfrac{\\pi}{3}\$이다. 또한 \$\\angle\\mathrm{PBA} \= \\dfrac{\\pi}{6}\$이다. \$\\triangle\\mathrm{QOB}\$에서 \$\\angle\\mathrm{QOB} \= \\dfrac{\\pi}{3}\$, \$\\angle\\mathrm{QBO} \= \\dfrac{\\pi}{6}\$이므로 \$\\angle\\mathrm{OQB} \= \\dfrac{\\pi}{2}\$이다. 그러므로 \$\\overline{\\mathrm{OQ}} \= 4\\cos\\dfrac{\\pi}{3} \= 2\$, \$\\overline{\\mathrm{QB}} \= 4\\sin\\dfrac{\\pi}{3} \= 2\\sqrt{3}\$이다. \$\\overline{\\mathrm{QD}} \\parallel \\overline{\\mathrm{PO}}\$이므로 \$\\triangle\\mathrm{QDB} \\sim \\triangle\\mathrm{POB}\$이고 닮음비는 \$\\dfrac{\\overline{\\mathrm{QB}}}{\\overline{\\mathrm{PB}}} \= \\dfrac{2\\sqrt{3}}{4\\sqrt{3}} \= \\dfrac{1}{2}\$이다. (즉 \$\\overline{\\mathrm{DB}} \= 2\$) \$\$\\begin{aligned} S &= \\dfrac{1}{2} \\cdot \\overline{\\mathrm{DB}} \\cdot \\overline{\\mathrm{QB}} \\sin\\dfrac{\\pi}{6} \= \\dfrac{1}{2} \\cdot 2 \\cdot 2\\sqrt{3} \\cdot \\dfrac{1}{2} \= \\sqrt{3} \\ T &= \\dfrac{1}{2} \\cdot \\overline{\\mathrm{PQ}} \\cdot \\overline{\\mathrm{QC}} \\sin\\dfrac{\\pi}{2} \= \\dfrac{1}{2} \\cdot 2\\sqrt{3} \\cdot 2 \= 2\\sqrt{3} \\ S \+ T &= \\sqrt{3} \+ 2\\sqrt{3} \= 3\\sqrt{3} \\end{aligned}\$\$

```
{"capability": "construction-spike-v1", "mathPlan": {"realization": {"recipeId": "SOURCE_COORDINATE_AXES_v1", "unit": "source-coordinate", "reflectionEquivalent": false}, "nodes": [{"id": "O", "op": "NORMALIZATION_ORIGIN", "outputType": "POINT"}, {"id": "A", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["-4", "0"]}}, {"id": "B", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["4", "0"]}}, {"id": "C", "op": "POINT_ON_CIRCLE", "inputs": ["O"], "outputType": "POINT", "args": {"radius": "4", "angleDeg": "60"}}, {"id": "P", "op": "POINT_ON_CIRCLE", "inputs": ["O"], "outputType": "POINT", "args": {"radius": "4", "angleDeg": "120"}}, {"id": "Q", "op": "INTERSECTION", "inputs": ["O", "C", "B", "P"], "outputType": "POINT"}, {"id": "D", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["2", "0"]}}]}, "planeMarks": {"semicircles": [{"diameter": ["A", "B"], "contains": ["P", "C"]}], "segments": [{"refs": ["A", "B"], "label": "8"}, {"refs": ["O", "C"]}, {"refs": ["A", "P"]}, {"refs": ["B", "P"]}, {"refs": ["O", "P"]}, {"refs": ["Q", "D"]}, {"refs": ["P", "C"]}, {"refs": ["A", "C"]}], "angles": [{"id": "aCAB", "refs": ["C", "A", "B"], "value": 30, "label": "π/6", "labelKind": "MATH", "factRole": "GIVEN"}]}, "caption": "지름 AB=8인 반원에서 ∠CAB=π/6, AP∥OC, QD∥PO일 때 삼각형 QDB와 PQC."}
```

```
{"sourceQid": "17", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-05", "subUnitKey": "H22-A-05-CORE", "conceptClusterKey": "H22-A-05-CORE", "primaryMethod": "원주각과 평행선 성질로 $\\triangle\\mathrm{OAP}$가 정삼각형이고 $\\angle\\mathrm{OQB}=90^\\circ$임을 파악해 두 삼각형의 밑변과 높이를 구한다.", "decisiveStep": "$\\angle\\mathrm{OQB}=90^\\circ$와 중점 연결 성질 $\\overline{\\mathrm{DB}}=2$로 $S=\\sqrt{3}, T=2\\sqrt{3}$을 구하는 단계", "rpm": {"majorUnit": "삼각함수", "midUnit": "삼각함수의 활용", "l3": "삼각형의 넓이", "l4": "두 변과 끼인각"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_05_TRIANGLE_AREA", "templateKey": "TPL_H22A_05_TRIANGLE_AREA_113", "why": "high2-math1-algebra.json (H2-M1-RPM-113, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "반원의 원주각·평행선·정삼각형·직각삼각형 성질을 연쇄적으로 결합해 넓이를 구하는 고난도 문항이다.", "level": "상", "item4slot": {"given": ["반원", "삼각형"], "goal": ["값"], "method": ["원주각", "넓이"], "condition": ["평행"]}, "hold": ""}
```

## Q18

- 형식: 서답형  
- 배점: 5

### 발문

공차가 자연수인 등차수열 \${a\_n}\$의 첫째항부터 제\$n\$항까지의 합을 \$S\_n\$이라 하자. 어떤 자연수 \$k\$에 대하여 \$\$a\_k \+ a\_{k+1} \+ a\_{k+2} \= 24,\\qquad S\_{k+4} \= 14\$\$ 이 성립할 때, \$a\_{k+5}\$의 값을 구하시오.

### 선지

없음

### 정답

\$16\$

### 해설

공차를 \$d\$ (\$d\$는 자연수)라 하면 등차중항에 의해 \$3a\_{k+1} \= 24 \\implies a\_{k+1} \= 8\$이다. 따라서 \$a\_1 \= 8 \- kd\$이고, \$\$S\_{k+4} \= \\dfrac{(k+4){2(8 \- kd) \+ (k+3)d}}{2} \= \\dfrac{(k+4){16 \- (k-3)d}}{2} \= 14\$\$ 즉 \$(k+4){16 \- (k-3)d} \= 28\$이다. \$k\$는 자연수이므로 \$k \+ 4 \\ge 5\$이고, \$28\$의 양의 약수 중 \$5\$ 이상인 것은 \$7, 14, 28\$이다.

- \$k \+ 4 \= 7 \\implies k \= 3\$: \$16 \- 0 \\cdot d \= 4\$ (모순)  
- \$k \+ 4 \= 14 \\implies k \= 10\$: \$16 \- 7d \= 2 \\implies 7d \= 14 \\implies d \= 2\$ (성립)  
- \$k \+ 4 \= 28 \\implies k \= 24\$: \$16 \- 21d \= 1 \\implies 21d \= 15\$ (자연수 아님) 따라서 \$k \= 10\$, \$d \= 2\$이므로 \$a\_{k+5} \= a\_{k+1} \+ 4d \= 8 \+ 4(2) \= 16\$이다.

```
"NONE"
```

```
{"sourceQid": "18", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-06", "subUnitKey": "H22-A-06-SEQUENCE_BASIC", "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC", "primaryMethod": "등차중항으로 $a_{k+1}=8$을 구해 $S_{k+4}=14$를 $(k+4)(16-(k-3)d)=28$의 약수 조건으로 푼다.", "decisiveStep": "$k+4\\ge 5$인 $28$의 약수 $7, 14, 28$ 중 자연수 공차 $d=2$가 나오는 $k=10$을 확정하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "등차수열과 등비수열", "l3": "등차수열", "l4": "합"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_06_ARITHMETIC_SEQUENCE", "templateKey": "TPL_H22A_06_ARITHMETIC_SEQUENCE_117", "why": "high2-math1-algebra.json (H2-M1-RPM-117, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "등차수열의 합 방정식에 자연수 약수 조건을 결합해 $(k, d)$를 유일하게 결정하는 문항이다.", "level": "상", "item4slot": {"given": ["등차수열", "합"], "goal": ["값"], "method": ["등차중항", "약수"], "condition": ["자연수"]}, "hold": ""}
```

## Q19

- 형식: 서답형  
- 배점: 6

### 발문

\$n \\ge 2\$인 모든 자연수 \$n\$에 대하여 다음 부등식이 성립함을 수학적 귀납법으로 증명하시오. \$\$\\dfrac{1}{n+1} \+ \\dfrac{1}{n+2} \+ \\cdots \+ \\dfrac{1}{2n} \> \\dfrac{13}{24}\$\$

### 선지

없음

### 정답

\$n \\ge 2\$인 모든 자연수 \$n\$에 대하여 주어진 부등식이 성립한다. (풀이 참조)

### 해설

(ⅰ) \$n \= 2\$일 때, \$(\\text{좌변}) \= \\dfrac{1}{3} \+ \\dfrac{1}{4} \= \\dfrac{7}{12} \= \\dfrac{14}{24} \> \\dfrac{13}{24}\$이므로 성립한다. (ⅱ) \$n \= m\$ (\$m \\ge 2\$)일 때, \$\\dfrac{1}{m+1} \+ \\dfrac{1}{m+2} \+ \\cdots \+ \\dfrac{1}{2m} \> \\dfrac{13}{24}\$이 성립한다고 가정하자. \$n \= m \+ 1\$일 때의 좌변을 \$S\_{m+1}\$, \$n \= m\$일 때의 좌변을 \$S\_m\$이라 하면 \$\$\\begin{aligned} S\_{m+1} &= S\_m \+ \\dfrac{1}{2m+1} \+ \\dfrac{1}{2m+2} \- \\dfrac{1}{m+1} \\ &= S\_m \+ \\left(\\dfrac{1}{2m+1} \- \\dfrac{1}{2m+2}\\right) \\ &= S\_m \+ \\dfrac{1}{(2m+1)(2m+2)} \> S\_m \> \\dfrac{13}{24} \\end{aligned}\$\$ 이므로 \$n \= m \+ 1\$일 때도 주어진 부등식이 성립한다. (ⅰ), (ⅱ)에 의하여 \$n \\ge 2\$인 모든 자연수 \$n\$에 대하여 주어진 부등식이 성립한다.

```
"NONE"
```

```
{"sourceQid": "19", "variationType": "CONDITION", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-08", "subUnitKey": "H22-A-08-CORE", "conceptClusterKey": "H22-A-08-CORE", "primaryMethod": "$n=2$ 확인 후 $S_{m+1}-S_m=\\frac{1}{2m+1}-\\frac{1}{2m+2}>0$임을 보여 귀납 가정으로부터 부등식을 증명한다.", "decisiveStep": "$S_{m+1}-S_m = \\frac{1}{(2m+1)(2m+2)} > 0$임을 보이는 단계", "rpm": {"majorUnit": "수열", "midUnit": "수학적 귀납법", "l3": "수학적 귀납법", "l4": "부등식·나눗셈 증명"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_08_MATHEMATICAL_INDUCTION", "templateKey": "TPL_H22A_08_MATHEMATICAL_INDUCTION_132", "why": "high2-math1-algebra.json (H2-M1-RPM-132, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 3, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "$n$에서 $n+1$로 갈 때 항의 변화량 차이를 양수로 증명하는 부등식 귀납법 서술형 문항이다.", "level": "중", "item4slot": {"given": ["부등식", "수열"], "goal": ["증명"], "method": ["수학적귀납법"], "condition": ["자연수"]}, "hold": ""}
```

## Q20

- 형식: 서답형  
- 배점: 7

### 발문

그림과 같이 직각을 낀 두 변의 길이가 \$3\$인 직각이등변삼각형이 있다. 이 직각이등변삼각형의 빗변에 \$2\$개의 꼭짓점이 있고, 직각을 낀 두 변에 나머지 \$2\$개의 꼭짓점이 있는 정사각형에 색칠하여 얻은 그림을 \$R\_1\$이라 하자. 그림 \$R\_1\$에서 합동인 \$2\$개의 직각이등변삼각형의 각각 빗변에 \$2\$개의 꼭짓점이 있고, 직각을 낀 두 변에 나머지 \$2\$개의 꼭짓점이 있는 \$2\$개의 정사각형에 색칠하여 얻은 그림을 \$R\_2\$라 하자. 이와 같은 과정을 계속하여 \$n\$번째 얻은 그림 \$R\_n\$에 색칠되어 있는 모든 정사각형의 넓이의 합을 \$S\_n\$이라 할 때, \$S\_7 \= \\dfrac{q}{p}\\left{1 \- \\left(\\dfrac{m}{n}\\right)^{14}\\right}\$이다. \$p \+ q \+ m \+ n\$의 값을 구하는 풀이 과정과 답을 서술하시오. (단, \$p\$와 \$q\$는 서로소인 자연수이고, \$m\$과 \$n\$은 서로소인 자연수이다.)

### 선지

없음

### 정답

\$28\$

### 해설

처음 직각이등변삼각형의 직각을 낀 두 변을 좌표축 위에 놓아 꼭짓점을 \$(0, 0)\$, \$(3, 0)\$, \$(0, 3)\$이라 하면 빗변은 \$x \+ y \= 3\$이다. 첫 번째 정사각형의 한 변의 길이를 \$x\_1\$이라 하면 직각을 낀 두 변 위의 꼭짓점이 \$(a, 0)\$, \$(0, a)\$일 때 \$x\_1 \= \\sqrt{2}a\$이고 빗변까지의 거리 관계에서 \$a \= 1\$이다. 따라서 \$x\_1 \= \\sqrt{2}\$, 첫째항(첫 정사각형의 넓이)은 \$x\_1^2 \= 2\$이다. 양옆에 남는 합동인 \$2\$개의 직각이등변삼각형은 직각을 낀 변의 길이가 \$\\sqrt{2}\$이므로 처음 삼각형과의 닮음비는 \$\\dfrac{\\sqrt{2}}{3}\$, 넓이비는 \$\\dfrac{2}{9}\$이다. 개수가 매 단계 \$2\$배가 되므로 추가되는 정사각형의 넓이의 합은 공비가 \$2 \\times \\dfrac{2}{9} \= \\dfrac{4}{9}\$인 등비수열을 이룬다. \$\$S\_7 \= \\dfrac{2\\left{1 \- \\left(\\dfrac{4}{9}\\right)^7\\right}}{1 \- \\dfrac{4}{9}} \= \\dfrac{18}{5}\\left{1 \- \\left(\\dfrac{2}{3}\\right)^{14}\\right}\$\$ 따라서 \$p \= 5\$, \$q \= 18\$, \$m \= 2\$, \$n \= 3\$이므로 \$p \+ q \+ m \+ n \= 5 \+ 18 \+ 2 \+ 3 \= 28\$이다.

```
{"capability": "construction-spike-v1", "mathPlan": {"realization": {"recipeId": "SOURCE_COORDINATE_AXES_v1", "unit": "source-coordinate", "reflectionEquivalent": false}, "nodes": [{"id": "O", "op": "NORMALIZATION_ORIGIN", "outputType": "POINT"}, {"id": "A", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["3", "0"]}}, {"id": "B", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["0", "3"]}}, {"id": "P", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["1", "0"]}}, {"id": "Q", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["0", "1"]}}, {"id": "R", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["1", "2"]}}, {"id": "S", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["2", "1"]}}]}, "planeMarks": {"segments": [{"refs": ["O", "A"], "label": "3"}, {"refs": ["O", "B"], "label": "3"}, {"refs": ["A", "B"]}], "polygons": [{"id": "sq1", "vertices": ["P", "Q", "R", "S"]}], "rightAngles": [{"refs": ["A", "O", "B"]}]}, "caption": "직각을 낀 변의 길이가 3인 직각이등변삼각형에 내접하는 정사각형 R_1."}
```

```
{"sourceQid": "20", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-06", "subUnitKey": "H22-A-06-SEQUENCE_APPLICATION", "conceptClusterKey": "H22-A-06-SEQUENCE_APPLICATION", "primaryMethod": "첫 정사각형 넓이 $2$와 닮음비 $\\frac{\\sqrt{2}}{3}$, 개수 $2$배를 반영한 공비 $\\frac{4}{9}$로 등비수열의 합 $S_7$을 구한다.", "decisiveStep": "남은 두 직각이등변삼각형의 직각변 길이가 $\\sqrt{2}$임을 구해 공비 $2\\cdot\\frac{2}{9}=\\frac{4}{9}$를 도출하는 단계", "rpm": {"majorUnit": "수열", "midUnit": "등차수열과 등비수열", "l3": "수열의 활용", "l4": "귀납적 패턴"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_06_SEQUENCE_APPLICATION", "templateKey": "TPL_H22A_06_SEQUENCE_APPLICATION_122", "why": "high2-math1-algebra.json (H2-M1-RPM-122, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "도형의 자기유사 구조에서 닮음비와 개수 증가를 곱해 등비수열의 합을 구하는 서술형 문항이다.", "level": "상", "item4slot": {"given": ["직각이등변삼각형", "정사각형"], "goal": ["값"], "method": ["닮음비", "등비수열"], "condition": ["서로소"]}, "hold": ""}
```

## Q21

- 형식: 서답형  
- 배점: 7

### 발문

그림과 같이 \$\\overline{\\mathrm{AB}} \= 3\$, \$\\cos(\\angle\\mathrm{BAC}) \= \\dfrac{1}{4}\$인 삼각형 \$\\mathrm{ABC}\$가 있다. 선분 \$\\mathrm{AC}\$ 위의 한 점 \$\\mathrm{D}\$에 대하여 직선 \$\\mathrm{BD}\$가 삼각형 \$\\mathrm{ABC}\$의 외접원과 만나는 점 중 \$\\mathrm{B}\$가 아닌 점을 \$\\mathrm{E}\$라 하자. \$\\overline{\\mathrm{DE}} \= 4\$, \$\\overline{\\mathrm{CD}} \+ \\overline{\\mathrm{CE}} \= 6\$일 때, 삼각형 \$\\mathrm{ABC}\$의 외접원의 넓이를 구하는 풀이 과정과 답을 서술하시오.

### 선지

없음

### 정답

\$\\dfrac{376}{15}\\pi\$

### 해설

호 \$\\mathrm{BC}\$에 대한 원주각이므로 \$\\angle\\mathrm{DEC} \= \\angle\\mathrm{BAC}\$이고 \$\\cos(\\angle\\mathrm{DEC}) \= \\dfrac{1}{4}\$이다. \$\\overline{\\mathrm{CE}} \= x\$라 하면 \$\\overline{\\mathrm{CD}} \= 6 \- x\$이므로 \$\\triangle\\mathrm{CDE}\$에서 코사인법칙에 의하여 \$\$(6 \- x)^2 \= x^2 \+ 4^2 \- 2(x)(4)\\cdot\\dfrac{1}{4} \\implies 36 \- 12x \+ x^2 \= x^2 \- 2x \+ 16 \\implies 10x \= 20 \\implies x \= 2\$\$ 따라서 \$\\overline{\\mathrm{CE}} \= 2\$, \$\\overline{\\mathrm{CD}} \= 4\$이다. \$\\triangle\\mathrm{ABD}\$와 \$\\triangle\\mathrm{ECD}\$에서 \$\\angle\\mathrm{BAD} \= \\angle\\mathrm{CED}\$, \$\\angle\\mathrm{ADB} \= \\angle\\mathrm{EDC}\$이므로 \$\\triangle\\mathrm{ABD} \\sim \\triangle\\mathrm{ECD}\$이다. \$\$\\dfrac{\\overline{\\mathrm{AB}}}{\\overline{\\mathrm{EC}}} \= \\dfrac{\\overline{\\mathrm{AD}}}{\\overline{\\mathrm{ED}}} \\implies \\dfrac{3}{2} \= \\dfrac{\\overline{\\mathrm{AD}}}{4} \\implies \\overline{\\mathrm{AD}} \= 6\$\$ 따라서 \$\\overline{\\mathrm{AC}} \= \\overline{\\mathrm{AD}} \+ \\overline{\\mathrm{DC}} \= 6 \+ 4 \= 10\$이다. \$\\triangle\\mathrm{ABC}\$에서 코사인법칙에 의하여 \$\$\\overline{\\mathrm{BC}}^2 \= 3^2 \+ 10^2 \- 2(3)(10)\\cdot\\dfrac{1}{4} \= 109 \- 15 \= 94 \\implies \\overline{\\mathrm{BC}} \= \\sqrt{94}\$\$ \$\\sin(\\angle\\mathrm{BAC}) \= \\sqrt{1 \- \\left(\\dfrac{1}{4}\\right)^2} \= \\dfrac{\\sqrt{15}}{4}\$이므로 외접원의 반지름 \$R\$은 \$\$2R \= \\dfrac{\\overline{\\mathrm{BC}}}{\\sin(\\angle\\mathrm{BAC})} \= \\dfrac{4\\sqrt{94}}{\\sqrt{15}} \\implies R^2 \= \\dfrac{376}{15}\$\$ 그러므로 외접원의 넓이는 \$\\pi R^2 \= \\dfrac{376}{15}\\pi\$이다.

```
{"capability": "construction-spike-v1", "mathPlan": {"realization": {"recipeId": "SOURCE_COORDINATE_AXES_v1", "unit": "source-coordinate", "reflectionEquivalent": false}, "nodes": [{"id": "A", "op": "NORMALIZATION_ORIGIN", "outputType": "POINT"}, {"id": "C", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["10", "0"]}}, {"id": "B", "op": "POLAR_POINT", "inputs": ["A", "C"], "outputType": "POINT", "args": {"length": "3", "angleDeg": "75.5", "turn": "CCW"}}, {"id": "D", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["6", "0"]}}, {"id": "E", "op": "SOURCE_POINT", "outputType": "POINT", "args": {"coordinates": ["8.2", "-3.3"]}}]}, "planeMarks": {"segments": [{"refs": ["A", "B"], "label": "3"}, {"refs": ["A", "C"]}, {"refs": ["B", "C"]}, {"refs": ["B", "E"]}, {"refs": ["C", "E"]}, {"refs": ["D", "E"], "label": "4"}]}, "caption": "삼각형 ABC의 외접원과 선분 AC 위의 점 D를 지나는 직선 BD의 교점 E."}
```

```
{"sourceQid": "21", "variationType": "NUMERIC", "standardCourse": "대수", "courseKey": "H22-A", "curriculum": "2022", "standardUnitKey": "H22-A-05", "subUnitKey": "H22-A-05-CORE", "conceptClusterKey": "H22-A-05-CORE", "primaryMethod": "원주각으로 $\\triangle\\mathrm{CDE}$에서 코사인법칙을 써 $\\overline{\\mathrm{CE}}=2, \\overline{\\mathrm{CD}}=4$를 구하고, 닮음 $\\triangle\\mathrm{ABD}\\sim\\triangle\\mathrm{ECD}$로 $\\overline{\\mathrm{AC}}=10$을 찾은 뒤 사인법칙으로 외접원 넓이를 계산한다.", "decisiveStep": "$\\triangle\\mathrm{ABD}\\sim\\triangle\\mathrm{ECD}$ 닮음을 이용해 $\\overline{\\mathrm{AD}}=6$과 $\\overline{\\mathrm{AC}}=10$을 구하는 단계", "rpm": {"majorUnit": "삼각함수", "midUnit": "삼각함수의 활용", "l3": "코사인법칙", "l4": "변·각 계산"}, "ptTplCandidate": {"problemTypeKey": "PT_H22A_05_COSINE_LAW", "templateKey": "TPL_H22A_05_COSINE_LAW_111", "why": "high2-math1-algebra.json (H2-M1-RPM-111, DIRECT_ACTIVE)"}, "crossConceptKeys": [], "conditionKeys": [], "integrationPattern": "NONE", "difficultyBucket": 4, "difficultyConfidence": "high", "difficultyBoundaryFlag": "NONE", "difficultyReason": "원주각, 코사인법칙, 삼각형 닮음, 사인법칙을 모두 결합해 외접원 넓이를 구하는 최고난도 서술형 문항이다.", "level": "상", "item4slot": {"given": ["삼각형", "원"], "goal": ["값"], "method": ["원주각", "코사인법칙", "닮음", "사인법칙"], "condition": ["내접"]}, "hold": ""}
```

