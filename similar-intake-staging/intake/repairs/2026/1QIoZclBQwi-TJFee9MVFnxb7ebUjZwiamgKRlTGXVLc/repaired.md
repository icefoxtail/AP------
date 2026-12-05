# 26\_팔마중\_2학기\_중간\_중1\_유사\_일체형

```
{
  "stem": "26_팔마중_2학기_중간_중1_유사",
  "curriculum": "2022",
  "school": "팔마중",
  "year": 2026,
  "grade": "m1",
  "examFolder": "2mid",
  "sourceArchiveFile": "original/middle/m1/2mid/26_팔마중_2학기_중간_중1_기출.js",
  "questionCount": 24,
  "totalScore": 100
}
```

## Q01

- 형식: 객관식  
- 배점: 3

### 발문

두 직선이 한 점에서 만날 때 생기는 맞꼭지각의 크기는 서로 같다. 그림과 같이 두 직선이 만날 때 생기는 네 각 중 한 각의 크기가 \$135^\\circ\$이다. 이 각의 맞꼭지각의 크기를 \$\\angle a\$, 이웃하는 한 각의 크기를 \$\\angle b\$라 할 때, \$\\angle a \- \\angle b\$의 크기를 구하면?

### 선지
① 80° ② 90° ③ 100° ④ 110° ⑤ 120°

### 정답

②

### 해설

두 직선이 한 점에서 만날 때 맞꼭지각의 크기는 서로 같으므로 \$\$\\begin{aligned} a &= 135^\\circ \\end{aligned}\$\$ 이다. 또한 한 직선 위의 이웃한 두 각의 크기의 합은 \$180^\\circ\$이므로 \$\$\\begin{aligned} b \+ 135^\\circ &= 180^\\circ \\ b &= 180^\\circ \- 135^\\circ \\ &= 45^\\circ \\end{aligned}\$\$ 이다. 따라서 두 각의 차를 구하면 \$\$\\begin{aligned} a \- b &= 135^\\circ \- 45^\\circ \\ &= 90^\\circ \\end{aligned}\$\$ 이므로 정답은 ②이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "1",
    "points": 3
  },
  "strategy": "맞꼭지각의 성질과 평각의 이웃각 크기 차이 계산"
}
```

```
{
  "sourceQid": "1",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 1,
  "primaryMethod": "맞꼭지각의 상등 관계와 평각의 이웃각 보각 관계를 적용하여 두 각의 차를 계산한다.",
  "decisiveStep": "맞꼭지각 a=135도 및 이웃각 b=45도 산출 후 a-b=90도 도출",
  "difficultyReason": "맞꼭지각과 평각의 정의를 적용하는 1단계 기본 계산 문항",
  "item4slot": {
    "given": [
      "각",
      "맞꼭지각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "맞꼭지각"
    ],
    "condition": []
  }
}
```

## Q02

- 형식: 객관식  
- 배점: 4

### 발문

직선 \$l\$ 위에 네 점 \$\\text{A, B, C, D}\$가 이 순서대로 놓여 있다. \$\\overline{\\text{BC}} \= \\overline{\\text{CD}}\$일 때, 다음 중 옳지 않은 것을 고르면?

### 선지
① 반직선 AB와 반직선 AD는 같다. ② 반직선 CB와 반직선 CA는 같다. ③ 선분 BC와 선분 CB는 같다. ④ 반직선 BA와 반직선 BC는 같다. ⑤ 반직선 DC와 반직선 DB는 같다.

### 정답

④

### 해설

반직선은 시작점과 뻗어나가는 방향이 모두 같아야 서로 같은 반직선이다. 직선 \$l\$ 위의 점의 배열 순서는 \$\\text{A \- B \- C \- D}\$이다. \$\$\\begin{aligned} \\text{반직선 BA} &: \\text{시작점 B, 방향: 왼쪽} \\ \\text{반직선 BC} &: \\text{시작점 B, 방향: 오른쪽} \\end{aligned}\$\$ 두 반직선은 시작점은 같지만 방향이 반대이므로 서로 다른 반직선이다. ① 반직선 \$\\text{AB}\$와 \$\\text{AD}\$는 시작점 \$\\text{A}\$, 오른쪽 방향으로 같다. ② 반직선 \$\\text{CB}\$와 \$\\text{CA}\$는 시작점 \$\\text{C}\$, 왼쪽 방향으로 같다. ③ 선분 \$\\text{BC}\$와 \$\\text{CB}\$는 양 끝점이 같으므로 같은 선분이다. ⑤ 반직선 \$\\text{DC}\$와 \$\\text{DB}\$는 시작점 \$\\text{D}\$, 왼쪽 방향으로 같다. 따라서 옳지 않은 것은 ④이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "2",
    "points": 4
  },
  "strategy": "직선 위 점들의 순서에 따른 반직선의 시작점과 방향 동일성 판별"
}
```

```
{
  "sourceQid": "2",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "반직선의 시작점과 방향을 비교하여 동일성을 판정한다.",
  "decisiveStep": "반직선 BA와 BC의 시작점 일치 및 방향 상이성(왼쪽 vs 오른쪽) 식별",
  "difficultyReason": "직선 위 네 점의 순서에서 반직선의 정의와 선분의 대칭성을 검증하는 2단계 문항",
  "item4slot": {
    "given": [
      "선분"
    ],
    "goal": [
      "판정"
    ],
    "method": [
      "위치관계"
    ],
    "condition": []
  }
}
```

## Q03

- 형식: 객관식  
- 배점: 4

### 발문

다음 보기 중에서 \$\\overline{\\text{AD}} \\parallel \\overline{\\text{BC}}\$이고 \$\\angle \\text{C} \= 90^\\circ, \\angle \\text{D} \= 90^\\circ\$인 직각사다리꼴 \$\\text{ABCD}\$에 대한 설명으로 옳은 것만을 있는 대로 고른 것은? (단, \$\\overline{\\text{AD}}=4\\text{ cm}, \\overline{\\text{CD}}=5\\text{ cm}, \\overline{\\text{BC}}=8\\text{ cm}, \\overline{\\text{AB}}=6\\text{ cm}\$)

ㄱ. \$\\overline{\\text{AD}} \\perp \\overline{\\text{CD}}\$ ㄴ. \$\\overline{\\text{AB}} \\parallel \\overline{\\text{CD}}\$ ㄷ. 점 \$\\text{A}\$에서 변 \$\\overline{\\text{BC}}\$에 내린 수선의 발은 점 \$\\text{B}\$이다. ㄹ. 점 \$\\text{A}\$와 변 \$\\overline{\\text{BC}}\$ 사이의 거리는 \$\\overline{\\text{CD}}\$의 길이와 같다.

### 선지
① ㄱ, ㄹ ② ㄴ, ㄷ ③ ㄱ, ㄴ, ㄷ ④ ㄴ, ㄷ, ㄹ ⑤ ㄱ, ㄷ, ㄹ

### 정답

①

### 해설

사다리꼴 \$\\text{ABCD}\$에서 \$\\overline{\\text{AD}} \\parallel \\overline{\\text{BC}}\$이고 \$\\angle \\text{C}=\\angle \\text{D}=90^\\circ\$이다. \$\$\\begin{aligned} \\text{ㄱ: } \\angle \\text{D} \= 90^\\circ &\\implies \\overline{\\text{AD}} \\perp \\overline{\\text{CD}} \\quad (\\text{참}) \\ \\text{ㄴ: } \\overline{\\text{AB}} \\text{와 } \\overline{\\text{CD}} &\\implies \\text{평행하지 않음} \\quad (\\text{거짓}) \\ \\text{ㄷ: } \\text{수선의 발} &\\ne \\text{B} \\quad (\\angle \\text{B} \\ne 90^\\circ, \\text{거짓}) \\ \\text{ㄹ: } \\text{거리}(\\text{A, } \\overline{\\text{BC}}) &= \\overline{\\text{CD}} \= 5\\text{ cm} \\quad (\\text{참}) \\end{aligned}\$\$ 따라서 옳은 것은 ㄱ, ㄹ이며 정답은 ①이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "3",
    "points": 4
  },
  "strategy": "직각사다리꼴의 수직, 평행 관계 및 점과 직선 사이의 거리 판정"
}
```

```
{
  "sourceQid": "3",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "직각사다리꼴의 변 사이 수직·평행 관계와 점과 직선 사이의 거리 정의를 점검한다.",
  "decisiveStep": "AD와 CD의 수직성 및 평행선 사이 수직 거리로서 CD 길이의 일치성 검증",
  "difficultyReason": "수선의 발과 평행선 사이의 거리 정의를 보기별로 판별하는 2단계 문항",
  "item4slot": {
    "given": [
      "사다리꼴",
      "선분",
      "각"
    ],
    "goal": [
      "판정"
    ],
    "method": [
      "수선"
    ],
    "condition": []
  }
}
```

## Q04

- 형식: 객관식  
- 배점: 4

### 발문

직선 \$\\text{AB}\$ 위의 한 점 \$\\text{O}\$에 대하여 \$\\angle \\text{AOC} \= 90^\\circ, \\angle \\text{BOC} \= 90^\\circ\$이다. \$\\angle \\text{COD} \= \\dfrac{1}{4}\\angle \\text{AOD}\$이고, \$\\angle \\text{DOB} \= 4\\angle \\text{DOE}\$일 때, \$\\angle \\text{COE}\$의 크기는? (단, 점 \$\\text{D, E}\$는 \$\\angle \\text{BOC}\$의 내부에 있고, \$\\text{C, D, E, B}\$ 순서로 위치한다.)

### 선지
① 35° ② 40° ③ 45° ④ 50° ⑤ 55°

### 정답

③

### 해설

\$\\angle \\text{COD} \= x\$, \$\\angle \\text{DOE} \= y\$라 하자. \$\\angle \\text{AOC} \= 90^\\circ\$이고 \$\\angle \\text{AOD} \= \\angle \\text{AOC} \+ \\angle \\text{COD} \= 90^\\circ \+ x\$이다. 조건에서 \$\\angle \\text{COD} \= \\dfrac{1}{4}\\angle \\text{AOD}\$이므로 \$\$\\begin{aligned} 4x &= 90^\\circ \+ x \\ 3x &= 90^\\circ \\ x &= 30^\\circ \\end{aligned}\$\$ 이다. 또한 \$\\angle \\text{BOC} \= 90^\\circ\$이므로 \$\$\\begin{aligned} \\angle \\text{DOB} &= 90^\\circ \- x \\ &= 90^\\circ \- 30^\\circ \\ &= 60^\\circ \\end{aligned}\$\$ 이다. 조건에서 \$\\angle \\text{DOB} \= 4\\angle \\text{DOE} \= 4y\$이므로 \$\$\\begin{aligned} 4y &= 60^\\circ \\ y &= 15^\\circ \\end{aligned}\$\$ 이다. 따라서 \$\\angle \\text{COE}\$의 크기는 \$\$\\begin{aligned} \\angle \\text{COE} &= x \+ y \\ &= 30^\\circ \+ 15^\\circ \\ &= 45^\\circ \\end{aligned}\$\$ 이므로 정답은 ③이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "4",
    "points": 4
  },
  "strategy": "직각과 각의 배수 비례식을 이용한 미지각 연립 방정식 풀이"
}
```

```
{
  "sourceQid": "4",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "각의 합과 배수 관계식을 일차방정식으로 모델링하여 두 각의 합을 도출한다.",
  "decisiveStep": "방정식 4x=90+x에서 x=30도 도출 후 4y=60도에서 y=15도 계산하여 x+y=45도 산출",
  "difficultyReason": "직각 조건과 두 개의 각 배수 관계식을 순차적으로 풀어 합하는 2단계 계산 문항",
  "item4slot": {
    "given": [
      "각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "내각"
    ],
    "condition": []
  }
}
```

## Q05

- 형식: 객관식  
- 배점: 4

### 발문

선분 \$\\text{AB}\$ 위의 세 점 \$\\text{L, M, N}\$에 대하여 점 \$\\text{L}\$은 \$\\overline{\\text{AB}}\$의 중점, 점 \$\\text{M}\$은 \$\\overline{\\text{AL}}\$의 중점, 점 \$\\text{N}\$은 \$\\overline{\\text{MB}}\$의 중점이다. \$\\overline{\\text{AB}} \= 24\\text{ cm}\$일 때, 선분 \$\\overline{\\text{AN}}\$의 길이를 구하면?

### 선지
① 12cm ② 13cm ③ 13.5cm ④ 14cm ⑤ 15cm

### 정답

⑤

### 해설

점 \$\\text{L}\$은 \$\\overline{\\text{AB}}\$의 중점이므로 \$\$\\begin{aligned} \\overline{\\text{AL}} \= \\overline{\\text{LB}} &= \\dfrac{24}{2} \= 12\\text{ cm} \\end{aligned}\$\$ 이다. 점 \$\\text{M}\$은 \$\\overline{\\text{AL}}\$의 중점이므로 \$\$\\begin{aligned} \\overline{\\text{AM}} \= \\overline{\\text{ML}} &= \\dfrac{12}{2} \= 6\\text{ cm} \\end{aligned}\$\$ 이다. 선분 \$\\text{MB}\$의 길이는 \$\$\\begin{aligned} \\overline{\\text{MB}} &= \\overline{\\text{ML}} \+ \\overline{\\text{LB}} \\ &= 6 \+ 12 \= 18\\text{ cm} \\end{aligned}\$\$ 이다. 점 \$\\text{N}\$은 \$\\overline{\\text{MB}}\$의 중점이므로 \$\$\\begin{aligned} \\overline{\\text{MN}} &= \\dfrac{18}{2} \= 9\\text{ cm} \\end{aligned}\$\$ 이다. 점의 순서는 \$\\text{A \- M \- L \- N \- B}\$이므로 \$\$\\begin{aligned} \\overline{\\text{AN}} &= \\overline{\\text{AM}} \+ \\overline{\\text{MN}} \\ &= 6 \+ 9 \= 15\\text{ cm} \\end{aligned}\$\$ 이다. 따라서 정답은 ⑤이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "5",
    "points": 4
  },
  "strategy": "중점의 반복적 적용과 선분의 분할 길이 합산"
}
```

```
{
  "sourceQid": "5",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "중점 분할의 단계적 계산으로 세부 선분 길이를 구하고 선분의 덧셈으로 목표 길이를 산출한다.",
  "decisiveStep": "MB=18cm의 중점으로 MN=9cm를 구하고 AM+MN=6+9=15cm 도출",
  "difficultyReason": "중점 정의를 세 차례 중첩 적용하여 선분 배치를 추적하는 2단계 계산 문항",
  "item4slot": {
    "given": [
      "선분"
    ],
    "goal": [
      "선분"
    ],
    "method": [
      "선분"
    ],
    "condition": []
  }
}
```

## Q06

- 형식: 객관식  
- 배점: 4

### 발문

정육면체 \$\\text{ABCD-EFGH}\$에 대한 설명으로 옳지 않은 것은?

### 선지
① 모서리 BC는 모서리 EH와 평행하다. ② 모서리 AB와 모서리 CG는 한 점에서 만난다. ③ 면 ABCD는 모서리 BF와 수직이다. ④ 면 AEHD는 모서리 BC와 평행하다. ⑤ 모서리 DH와 모서리 FG는 꼬인 위치에 있다.

### 정답

②

### 해설

정육면체 \$\\text{ABCD-EFGH}\$에서 모서리와 면의 위치 관계를 검토한다. \$\$\\begin{aligned} \\text{모서리 AB} &\\subset \\text{면 ABCD} \\ \\text{모서리 CG} &\\perp \\text{면 ABCD} \\quad (\\text{점 C에서 직교}) \\end{aligned}\$\$ 모서리 \$\\text{AB}\$와 \$\\text{CG}\$는 평행하지도 않고 교점도 갖지 않으므로 꼬인 위치에 있다. 따라서 한 점에서 만난다는 설명은 옳지 않다. ① \$\\text{BC} \\parallel \\text{EH}\$ (평행: 참) ③ \$\\text{면 ABCD} \\perp \\text{모서리 BF}\$ (수직: 참) ④ \$\\text{면 AEHD} \\parallel \\text{모서리 BC}\$ (평행: 참) ⑤ \$\\text{모서리 DH}\$와 \$\\text{FG}\$는 꼬인 위치이다. (참) 따라서 옳지 않은 것은 ②이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "6",
    "points": 4
  },
  "strategy": "정육면체에서 모서리와 모서리, 모서리와 면의 공간 위치 관계 판별"
}
```

```
{
  "sourceQid": "6",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "공간에서 직선과 직선, 직선과 평면 사이의 평행·수직·꼬인 위치 관계를 판별한다.",
  "decisiveStep": "모서리 AB와 CG가 평행하지도 만나지도 않는 꼬인 위치임을 식별하여 ②의 오류 판정",
  "difficultyReason": "정육면체 골격에서 공간 위치 관계(교차, 평행, 꼬인 위치)를 점검하는 2단계 문항",
  "item4slot": {
    "given": [
      "선분"
    ],
    "goal": [
      "판정"
    ],
    "method": [
      "위치관계"
    ],
    "condition": []
  }
}
```

## Q07

- 형식: 객관식  
- 배점: 4

### 발문

한 평면 위에 있는 서로 다른 세 직선 \$l, m, n\$에 대하여 다음 보기 중 옳은 것만을 있는 대로 고른 것은?

ㄱ. \$l \\parallel m, m \\parallel n\$이면 \$l \\parallel n\$이다. ㄴ. \$l \\perp m, l \\perp n\$이면 \$m \\perp n\$이다. ㄷ. \$l \\parallel m, l \\perp n\$이면 \$m \\perp n\$이다. ㄹ. \$l \\perp m, m \\parallel n\$이면 \$l \\parallel n\$이다.

### 선지
① ㄱ ② ㄴ ③ ㄱ, ㄴ ④ ㄱ, ㄷ ⑤ ㄱ, ㄷ, ㄹ

### 정답

④

### 해설

한 평면 위에 있는 서로 다른 세 직선의 위치 관계를 검토한다. \$\$\\begin{aligned} \\text{ㄱ: } l \\parallel m, m \\parallel n &\\implies l \\parallel n \\quad (\\text{참}) \\ \\text{ㄴ: } l \\perp m, l \\perp n &\\implies m \\parallel n \\quad (m \\perp n\\text{은 거짓}) \\ \\text{ㄷ: } l \\parallel m, l \\perp n &\\implies m \\perp n \\quad (\\text{참}) \\ \\text{ㄹ: } l \\perp m, m \\parallel n &\\implies l \\perp n \\quad (l \\parallel n\\text{은 거짓}) \\end{aligned}\$\$ 따라서 옳은 것은 ㄱ, ㄷ이며 정답은 ④이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "7",
    "points": 4
  },
  "strategy": "평면에서 세 직선 사이의 평행성과 수직성의 성질 검증"
}
```

```
{
  "sourceQid": "7",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "평면에서 평행선과 수선의 전이 법칙을 적용하여 각 조건 명제의 참·거짓을 판별한다.",
  "decisiveStep": "동일 직선에 수직인 두 직선의 평행성(m//n) 및 평행선에 대한 수선의 수직성(m perp n) 검증",
  "difficultyReason": "평면 기하에서 직선의 평행·수직 공리를 논리적으로 따지는 2단계 진위 판정 문항",
  "item4slot": {
    "given": [
      "선분"
    ],
    "goal": [
      "판정"
    ],
    "method": [
      "위치관계"
    ],
    "condition": []
  }
}
```

## Q08

- 형식: 객관식  
- 배점: 4

### 발문

오각기둥에서 한 옆모서리와 꼬인 위치에 있는 모서리의 개수는?

### 선지
① 6개 ② 7개 ③ 8개 ④ 9개 ⑤ 10개

### 정답

①

### 해설

오각기둥의 총 모서리의 개수는 밑면에 각각 \$5\$개씩, 옆모서리가 \$5\$개이므로 \$\$\\begin{aligned} 5 \+ 5 \+ 5 &= 15\\text{개} \\end{aligned}\$\$ 이다. 특정한 한 옆모서리를 기준으로 만나거나 평행한 모서리의 개수를 제외한다.

1) 기준이 되는 옆모서리 자체: \$1\$개  
2) 기준 옆모서리의 양 끝 꼭짓점에서 만나는 모서리: 윗밑면 \$2\$개, 아랫밑면 \$2\$개로 총 \$4\$개  
3) 기준 옆모서리와 평행한 나머지 옆모서리: \$4\$개 따라서 기준 모서리와 만나거나 평행한 모서리는 \$\$\\begin{aligned} 1 \+ 4 \+ 4 &= 9\\text{개} \\end{aligned}\$\$ 이다. 그러므로 꼬인 위치에 있는 모서리의 개수는 \$\$\\begin{aligned} 15 \- 9 &= 6\\text{개} \\end{aligned}\$\$ 이다. 따라서 정답은 ①이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "8",
    "points": 4
  },
  "strategy": "오각기둥의 전체 모서리에서 기준 모서리와 교차하거나 평행한 모서리를 여사건으로 제외"
}
```

```
{
  "sourceQid": "8",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "각기둥의 전체 모서리 수에서 기준 모서리와 만나는 모서리 및 평행한 모서리를 차감하여 꼬인 위치를 산출한다.",
  "decisiveStep": "총 모서리 15개에서 기준선(1), 교차선(4), 평행선(4)을 차감하여 6개 도출",
  "difficultyReason": "오각기둥의 공간 구조에서 꼬인 위치 모서리를 분류하여 정확히 세는 2단계 문항",
  "item4slot": {
    "given": [
      "각기둥",
      "선분"
    ],
    "goal": [
      "꼬인위치"
    ],
    "method": [
      "위치관계"
    ],
    "condition": []
  }
}
```

## Q09

- 형식: 객관식  
- 배점: 4

### 발문

두 쌍의 평행선 \$l \\parallel m\$, \$p \\parallel q\$가 서로 교차하고 있다. 한 교각의 크기가 \$125^\\circ\$일 때, 그림의 \$\\angle x\$와 \$\\angle y\$에 대하여 \$\\angle x \+ \\angle y\$의 크기는? (단, \$\\angle x, \\angle y\$는 각각 교차점에서 생기는 예각들이다.)

### 선지
① 90° ② 100° ③ 110° ④ 120° ⑤ 130°

### 정답

③

### 해설

평행선에서 동위각과 엇각의 크기는 서로 같다. 주어진 둔각 \$125^\\circ\$와 일직선 위의 이웃하는 각의 크기는 \$\$\\begin{aligned} 180^\\circ \- 125^\\circ &= 55^\\circ \\end{aligned}\$\$ 이다. \$l \\parallel m\$이므로 동위각에 의해 \$\\angle x \= 55^\\circ\$이다. 또한 \$p \\parallel q\$이므로 엇각 및 맞꼭지각에 의해 \$\\angle y \= 55^\\circ\$이다. 따라서 두 각의 합은 \$\$\\begin{aligned} \\angle x \+ \\angle y &= 55^\\circ \+ 55^\\circ \\ &= 110^\\circ \\end{aligned}\$\$ 이므로 정답은 ③이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "9",
    "points": 4
  },
  "strategy": "평행선 사이의 동위각과 엇각, 평각 관계를 활용한 각의 이동 및 합산"
}
```

```
{
  "sourceQid": "9",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "평행선의 동위각·엇각 성질과 평각의 크기를 결합하여 미지각의 합을 계산한다.",
  "decisiveStep": "180도-125도=55도 도출 후 평행선 각 이동으로 x=55도, y=55도 구하여 합 110도 산출",
  "difficultyReason": "두 쌍의 평행선이 교차할 때 동위각과 엇각을 연결하는 2단계 기본 각 계산 문항",
  "item4slot": {
    "given": [
      "평행선",
      "각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "동위각",
      "엇각"
    ],
    "condition": []
  }
}
```

## Q10

- 형식: 객관식  
- 배점: 3

### 발문

다음은 \$\\angle \\text{XOY}\$와 크기가 같고 반직선 \$\\text{PQ}\$를 한 변으로 하는 각을 작도하는 과정이다. 작도 순서를 바르게 나열한 것은?

(가) 꼭짓점 \$\\text{O}\$를 중심으로 적당한 반지름의 원을 그려 두 변 \$\\text{OX, OY}\$와의 교점을 각각 \$\\text{A, B}\$라 한다. (나) 점 \$\\text{P}\$를 중심으로 반지름의 길이가 같은 원을 그려 반직선 \$\\text{PQ}\$와의 교점을 \$\\text{C}\$라 한다. (다) 컴퍼스로 선분 \$\\text{AB}\$의 길이를 잰다. (라) 점 \$\\text{C}\$를 중심으로 반지름의 길이가 \$\\overline{\\text{AB}}\$인 원을 그려 (나)의 원과의 교점을 \$\\text{D}\$라 한다. (마) 점 \$\\text{P}\$와 점 \$\\text{D}\$를 지나는 반직선 \$\\text{PD}\$를 긋는다.

### 선지
① (가) → (다) → (라) → (나) → (마) ② (나) → (가) → (다) → (라) → (마) ③ (가) → (나) → (라) → (다) → (마) ④ (나) → (다) → (가) → (라) → (마) ⑤ (가) → (나) → (다) → (라) → (마)

### 정답

⑤

### 해설

크기가 같은 각의 작도 절차는 다음과 같다. \$\$\\begin{aligned} \\text{1단계 (가)} &: \\text{점 O 중심 원호로 교점 A, B 결정} \\ \\text{2단계 (나)} &: \\text{점 P 중심 같은 반지름 원호로 교점 C 결정} \\ \\text{3단계 (다)} &: \\text{컴퍼스로 선분 AB의 길이 측정} \\ \\text{4단계 (라)} &: \\text{점 C 중심 반지름 AB 원호로 교점 D 결정} \\ \\text{5단계 (마)} &: \\text{반직선 PD 긋기} \\end{aligned}\$\$ 따라서 올바른 작도 순서는 (가) → (나) → (다) → (라) → (마)이므로 정답은 ⑤이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "10",
    "points": 3
  },
  "strategy": "크기가 같은 각의 표준 작도 5단계 논리적 순서 배열"
}
```

```
{
  "sourceQid": "10",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 1,
  "primaryMethod": "크기가 같은 각을 옮겨 작도하는 도구 조작의 인과 순서를 파악한다.",
  "decisiveStep": "원호 작도(가, 나) 후 현의 길이 측정 및 복사(다, 라) 거쳐 반직선 완성(마) 순서 식별",
  "difficultyReason": "눈금 없는 자와 컴퍼스를 이용한 동각 작도의 기본 절차를 확인하는 1단계 문항",
  "item4slot": {
    "given": [
      "각",
      "작도"
    ],
    "goal": [
      "작도"
    ],
    "method": [
      "작도"
    ],
    "condition": []
  }
}
```

## Q11

- 형식: 객관식  
- 배점: 4

### 발문

한 변의 길이 \$\\overline{\\text{BC}}\$와 그 양 끝 각인 \$\\angle \\text{B}, \\angle \\text{C}\$의 크기가 주어졌을 때, \$\\triangle \\text{ABC}\$를 작도하는 순서로 가능한 것만을 보기에서 모두 고른 것은?

ㄱ. \$\\overline{\\text{BC}} \\rightarrow \\angle \\text{B} \\rightarrow \\angle \\text{C}\$ ㄴ. \$\\angle \\text{B} \\rightarrow \\overline{\\text{BC}} \\rightarrow \\angle \\text{C}\$ ㄷ. \$\\angle \\text{B} \\rightarrow \\angle \\text{C} \\rightarrow \\overline{\\text{BC}}\$ ㄹ. \$\\overline{\\text{BC}} \\rightarrow \\angle \\text{C} \\rightarrow \\angle \\text{B}\$

### 선지
① ㄱ, ㄴ ② ㄱ, ㄴ, ㄹ ③ ㄴ, ㄷ ④ ㄱ, ㄷ, ㄹ ⑤ ㄴ, ㄹ

### 정답

②

### 해설

한 변과 그 양 끝 각이 주어진 삼각형의 작도 가능성을 검토한다. \$\$\\begin{aligned} \\text{ㄱ: } \\overline{\\text{BC}} \\rightarrow \\angle \\text{B} \\rightarrow \\angle \\text{C} &\\implies \\text{선분 기준 양 끝 각 작도 (가능)} \\ \\text{ㄴ: } \\angle \\text{B} \\rightarrow \\overline{\\text{BC}} \\rightarrow \\angle \\text{C} &\\implies \\text{한 각 작도 후 선분과 다른 각 작도 (가능)} \\ \\text{ㄷ: } \\angle \\text{B} \\rightarrow \\angle \\text{C} \\rightarrow \\overline{\\text{BC}} &\\implies \\text{거리 미확정 상태에서 두 각 선작도 불가 (불가능)} \\ \\text{ㄹ: } \\overline{\\text{BC}} \\rightarrow \\angle \\text{C} \\rightarrow \\angle \\text{B} &\\implies \\text{선분 기준 각 순서 변경 (가능)} \\end{aligned}\$\$ 따라서 가능한 순서는 ㄱ, ㄴ, ㄹ이며 정답은 ②이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "11",
    "points": 4
  },
  "strategy": "삼각형의 작도에서 점의 결정 선후 관계에 따른 작도 가능 순서 분석"
}
```

```
{
  "sourceQid": "11",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "꼭짓점의 위치 확정 여부에 따른 작도 단계의 기하학적 실현 가능성을 판정한다.",
  "decisiveStep": "선분 작도 없이 두 각을 먼저 연속 작도할 수 없음을 파악하여 ㄷ을 배제하고 ㄱ, ㄴ, ㄹ 선별",
  "difficultyReason": "삼각형 작도에서 요소 간 의존 관계를 검토하는 2단계 개념 문항",
  "item4slot": {
    "given": [
      "삼각형",
      "선분",
      "각"
    ],
    "goal": [
      "작도"
    ],
    "method": [
      "작도"
    ],
    "condition": []
  }
}
```

## Q12

- 형식: 객관식  
- 배점: 4

### 발문

다음 보기 중 \$\\triangle \\text{ABC}\$가 하나로 정해지는 것만을 있는 대로 고른 것은?

ㄱ. \$\\overline{\\text{AB}}=5\\text{ cm}, \\overline{\\text{BC}}=6\\text{ cm}, \\overline{\\text{CA}}=12\\text{ cm}\$ ㄴ. \$\\overline{\\text{AB}}=7\\text{ cm}, \\overline{\\text{BC}}=8\\text{ cm}, \\angle \\text{B}=50^\\circ\$ ㄷ. \$\\angle \\text{A}=55^\\circ, \\angle \\text{B}=65^\\circ, \\angle \\text{C}=60^\\circ\$ ㄹ. \$\\overline{\\text{AC}}=6\\text{ cm}, \\angle \\text{A}=40^\\circ, \\angle \\text{C}=75^\\circ\$

### 선지
① ㄱ, ㄴ ② ㄱ, ㄷ ③ ㄴ, ㄷ ④ ㄴ, ㄹ ⑤ ㄱ, ㄴ, ㄹ

### 정답

④

### 해설

삼각형이 하나로 결정되는 조건을 검토한다. \$\$\\begin{aligned} \\text{ㄱ: } 12 &\\ge 5 \+ 6 \= 11 \\implies \\text{삼각형 불성립} \\ \\text{ㄴ: } \\overline{\\text{AB}}=7, \\overline{\\text{BC}}=8, \\angle \\text{B}=50^\\circ &\\implies \\text{두 변과 끼인각 (SAS 결정, 참)} \\ \\text{ㄷ: } \\text{세 각만 주어짐} &\\implies \\text{크기 미결정 (무수히 많음, 거짓)} \\ \\text{ㄹ: } \\overline{\\text{AC}}=6, \\angle \\text{A}=40^\\circ, \\angle \\text{C}=75^\\circ &\\implies \\text{한 변과 양 끝 각 (ASA 결정, 참)} \\end{aligned}\$\$ 따라서 \$\\triangle \\text{ABC}\$가 하나로 정해지는 것은 ㄴ, ㄹ이며 정답은 ④이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "12",
    "points": 4
  },
  "strategy": "삼각형의 성립 부등식과 세 가지 유일 결정 조건(SSS, SAS, ASA) 판별"
}
```

```
{
  "sourceQid": "12",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "삼각부등식 성립 여부와 삼각형의 결정 조건(SAS, ASA)을 대조하여 유일성을 판정한다.",
  "decisiveStep": "ㄱ의 삼각부등식 위배(12 >= 5+6) 및 ㄷ의 크기 불확정 배제 후 ㄴ(SAS), ㄹ(ASA) 확정",
  "difficultyReason": "삼각형의 성립 조건과 유일 결정 조건을 보기별로 종합 점검하는 2단계 문항",
  "item4slot": {
    "given": [
      "삼각형",
      "선분",
      "각"
    ],
    "goal": [
      "판정"
    ],
    "method": [
      "합동"
    ],
    "condition": []
  }
}
```

## Q13

- 형식: 객관식  
- 배점: 4

### 발문

두 삼각형에 대하여 \$\\triangle \\text{ABC} \\equiv \\triangle \\text{DEF}\$이고 \$\\overline{\\text{AB}}=6\\text{ cm}\$, \$\\angle \\text{B}=65^\\circ\$, \$\\angle \\text{F}=45^\\circ\$일 때, 선분 \$\\overline{\\text{DE}}\$의 길이와 \$\\angle \\text{D}\$의 크기로 옳은 것은?

### 선지
① 6cm, 70° ② 6cm, 65° ③ 6cm, 45° ④ 5cm, 70° ⑤ 5cm, 65°

### 정답

①

### 해설

합동인 두 삼각형에서 대응하는 변의 길이와 대응하는 각의 크기는 서로 같다. \$\\triangle \\text{ABC} \\equiv \\triangle \\text{DEF}\$에서 점의 대응 순서는 \$\\text{A} \\leftrightarrow \\text{D}, \\text{B} \\leftrightarrow \\text{E}, \\text{C} \\leftrightarrow \\text{F}\$이다. 선분 \$\\text{AB}\$에 대응하는 변은 선분 \$\\text{DE}\$이므로 \$\$\\begin{aligned} \\overline{\\text{DE}} &= \\overline{\\text{AB}} \= 6\\text{ cm} \\end{aligned}\$\$ 이다. 또한 점 \$\\text{C}\$와 점 \$\\text{F}\$가 대응하므로 \$\$\\begin{aligned} \\angle \\text{C} &= \\angle \\text{F} \= 45^\\circ \\end{aligned}\$\$ 이다. 삼각형 \$\\text{ABC}\$의 세 내각의 크기의 합은 \$180^\\circ\$이므로 \$\$\\begin{aligned} \\angle \\text{A} &= 180^\\circ \- (\\angle \\text{B} \+ \\angle \\text{C}) \\ &= 180^\\circ \- (65^\\circ \+ 45^\\circ) \\ &= 180^\\circ \- 110^\\circ \= 70^\\circ \\end{aligned}\$\$ 이다. 따라서 대응각 \$\\angle \\text{D} \= \\angle \\text{A} \= 70^\\circ\$이다. 그러므로 \$\\overline{\\text{DE}} \= 6\\text{ cm}, \\angle \\text{D} \= 70^\\circ\$이며 정답은 ①이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "13",
    "points": 4
  },
  "strategy": "삼각형의 합동 기호 대응 관계와 내각의 합을 결합한 대응 요소 계산"
}
```

```
{
  "sourceQid": "13",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "합동식의 정점 대응 순서로 대응변을 파악하고 내각합을 통해 미지각을 도출한다.",
  "decisiveStep": "C=F=45도에서 A=180-(65+45)=70도 산출 및 대응각 D=70도, DE=AB=6cm 확정",
  "difficultyReason": "삼각형 합동 기호의 꼭짓점 순서와 내각의 합 180도를 연계하는 2단계 계산 문항",
  "item4slot": {
    "given": [
      "삼각형",
      "합동",
      "각"
    ],
    "goal": [
      "선분",
      "각"
    ],
    "method": [
      "합동"
    ],
    "condition": []
  }
}
```

## Q14

- 형식: 객관식  
- 배점: 4

### 발문

두 삼각형 \$\\triangle \\text{ABC}\$와 \$\\triangle \\text{DEF}\$에서 \$\\overline{\\text{AB}} \= \\overline{\\text{DE}} \= 4\\text{ cm}\$, \$\\overline{\\text{BC}} \= \\overline{\\text{EF}} \= 7\\text{ cm}\$일 때, 두 삼각형이 합동(\$\\triangle \\text{ABC} \\equiv \\triangle \\text{DEF}\$)이 되기 위한 조건으로 항상 옳은 것만을 보기에서 모두 고른 것은?

ㄱ. \$\\overline{\\text{AC}} \= \\overline{\\text{DF}}\$ ㄴ. \$\\angle \\text{B} \= \\angle \\text{E}\$ ㄷ. \$\\angle \\text{A} \= \\angle \\text{D}\$ ㄹ. \$\\angle \\text{C} \= \\angle \\text{F}\$

### 선지
① ㄱ ② ㄴ ③ ㄱ, ㄴ ④ ㄱ, ㄷ ⑤ ㄱ, ㄴ, ㄹ

### 정답

③

### 해설

이미 두 쌍의 대응변 \$\\overline{\\text{AB}}=\\overline{\\text{DE}}, \\overline{\\text{BC}}=\\overline{\\text{EF}}\$가 같다고 주어졌다. \$\$\\begin{aligned} \\text{ㄱ: } \\overline{\\text{AC}} \= \\overline{\\text{DF}} &\\implies \\text{세 변의 길이가 각각 같음 (SSS 합동, 참)} \\ \\text{ㄴ: } \\angle \\text{B} \= \\angle \\text{E} &\\implies \\text{두 변과 그 끼인각이 같음 (SAS 합동, 참)} \\ \\text{ㄷ, ㄹ: 끼인각 아닌 각} &\\implies \\text{합동 미보장 (거짓)} \\end{aligned}\$\$ 따라서 옳은 것은 ㄱ, ㄴ이며 정답은 ③이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "14",
    "points": 4
  },
  "strategy": "두 변이 주어진 상태에서 삼각형의 합동 조건(SSS, SAS)을 완성하는 추가 조건 판별"
}
```

```
{
  "sourceQid": "14",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "주어진 두 변의 관계에서 SSS 조건을 만족하는 제3의 변과 SAS 조건을 만족하는 끼인각을 선별한다.",
  "decisiveStep": "끼인각 B=E와 제3변 AC=DF를 선별하고 끼인각이 아닌 A, C 조건 배제",
  "difficultyReason": "삼각형의 합동 조건 중 두 변이 주어졌을 때 성립 가능한 조건을 정확히 가려내는 2단계 문항",
  "item4slot": {
    "given": [
      "삼각형",
      "선분"
    ],
    "goal": [
      "합동"
    ],
    "method": [
      "합동"
    ],
    "condition": []
  }
}
```

## Q15

- 형식: 객관식  
- 배점: 4

### 발문

십각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수를 \$x\$, 십각형의 모든 대각선의 개수를 \$y\$라 할 때, \$x+y\$의 값은?

### 선지
① 35 ② 37 ③ 38 ④ 40 ⑤ 42

### 정답

⑤

### 해설

\$n\$각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수는 자기 자신과 이웃한 두 꼭짓점을 제외하므로 \$\$\\begin{aligned} x &= n \- 3 \\end{aligned}\$\$ 이다. 십각형(\$n=10\$)이므로 \$\$\\begin{aligned} x &= 10 \- 3 \= 7 \\end{aligned}\$\$ 이다. \$n\$각형의 모든 대각선의 개수는 각 꼭짓점에서 그은 대각선의 수를 모두 더한 뒤 2로 나누므로 \$\$\\begin{aligned} y &= \\dfrac{n(n-3)}{2} \\end{aligned}\$\$ 이다. 따라서 \$\$\\begin{aligned} y &= \\dfrac{10 \\times (10-3)}{2} \\ &= \\dfrac{10 \\times 7}{2} \= 35 \\end{aligned}\$\$ 이다. 그러므로 \$x+y\$의 값은 \$\$\\begin{aligned} x \+ y &= 7 \+ 35 \\ &= 42 \\end{aligned}\$\$ 이다. 따라서 정답은 ⑤이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "15",
    "points": 4
  },
  "strategy": "다각형의 한 꼭짓점 대각선 수 및 총 대각선 수 공식을 적용한 합산"
}
```

```
{
  "sourceQid": "15",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "다각형의 대각선 공식 n-3 및 n(n-3)/2를 십각형에 적용하여 합을 구한다.",
  "decisiveStep": "x=10-3=7 및 y=10*7/2=35 계산 후 x+y=42 산출",
  "difficultyReason": "다각형의 대각선 기본 공식을 적용하여 두 값을 합하는 2단계 계산 문항",
  "item4slot": {
    "given": [
      "대각선"
    ],
    "goal": [
      "대각선"
    ],
    "method": [
      "대각선"
    ],
    "condition": []
  }
}
```

## Q16

- 형식: 객관식  
- 배점: 4

### 발문

정오각형 \$\\text{ABCDE}\$에서 두 대각선 \$\\text{AC}\$와 \$\\text{BD}\$의 교점을 \$\\text{P}\$라 할 때, \$\\angle \\text{APB}\$의 크기는?

### 선지
① 60° ② 72° ③ 80° ④ 108° ⑤ 144°

### 정답

②

### 해설

정오각형의 한 내각의 크기는 \$\$\\begin{aligned} \\dfrac{(5-2) \\times 180^\\circ}{5} &= \\dfrac{540^\\circ}{5} \= 108^\\circ \\end{aligned}\$\$ 이다. \$\\triangle \\text{ABC}\$는 \$\\overline{\\text{AB}}=\\overline{\\text{BC}}\$인 이등변삼각형이므로 \$\$\\begin{aligned} \\angle \\text{BAC} \= \\angle \\text{BCA} &= \\dfrac{180^\\circ \- 108^\\circ}{2} \= 36^\\circ \\end{aligned}\$\$ 이다. 마찬가지로 \$\\triangle \\text{BCD}\$는 \$\\overline{\\text{BC}}=\\overline{\\text{CD}}\$인 이등변삼각형이므로 \$\$\\begin{aligned} \\angle \\text{CBD} \= \\angle \\text{CDB} &= \\dfrac{180^\\circ \- 108^\\circ}{2} \= 36^\\circ \\end{aligned}\$\$ 이다. \$\\angle \\text{APB}\$는 \$\\triangle \\text{PBC}\$에서 점 \$\\text{P}\$의 외각이므로 이웃하지 않는 두 내각의 합과 같다. 따라서 \$\$\\begin{aligned} \\angle \\text{APB} &= \\angle \\text{PBC} \+ \\angle \\text{PCB} \\ &= 36^\\circ \+ 36^\\circ \\ &= 72^\\circ \\end{aligned}\$\$ 이다. 따라서 정답은 ②이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "16",
    "points": 4
  },
  "strategy": "정오각형의 내각 및 이등변삼각형 밑각과 삼각형의 외각 성질 결합"
}
```

```
{
  "sourceQid": "16",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "정오각형의 한 내각 108도로 이등변삼각형 밑각 36도를 구하고 외각 성질로 교각을 도출한다.",
  "decisiveStep": "각 BCA=36도, 각 CBD=36도 산출 후 외각 정리 적용하여 각 APB=36+36=72도 계산",
  "difficultyReason": "정오각형의 대칭성과 이등변삼각형 및 삼각형 외각 정리를 연계하는 2단계 기하 문항",
  "item4slot": {
    "given": [
      "정다각형",
      "대각선",
      "각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "내각",
      "외각"
    ],
    "condition": []
  }
}
```

## Q17

- 형식: 객관식  
- 배점: 4

### 발문

칠각형의 내각의 크기의 합을 \$x\$, 팔각형의 외각의 크기의 합을 \$y\$라 할 때, \$x-y\$의 크기는?

### 선지
① 360° ② 420° ③ 480° ④ 540° ⑤ 600°

### 정답

④

### 해설

\$n\$각형의 내각의 크기의 합 공식은 \$(n-2) \\times 180^\\circ\$이다. 칠각형(\$n=7\$)의 내각의 합 \$x\$는 \$\$\\begin{aligned} x &= (7 \- 2\) \\times 180^\\circ \\ &= 5 \\times 180^\\circ \= 900^\\circ \\end{aligned}\$\$ 이다. 모든 볼록다각형의 외각의 크기의 합은 변의 개수와 관계없이 항상 \$360^\\circ\$이므로 팔각형의 외각의 합 \$y\$는 \$\$\\begin{aligned} y &= 360^\\circ \\end{aligned}\$\$ 이다. 따라서 두 값의 차는 \$\$\\begin{aligned} x \- y &= 900^\\circ \- 360^\\circ \\ &= 540^\\circ \\end{aligned}\$\$ 이므로 정답은 ④이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "17",
    "points": 4
  },
  "strategy": "다각형의 내각의 합 공식과 외각의 총합 항등성(360도)을 적용한 차이 계산"
}
```

```
{
  "sourceQid": "17",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "다각형의 내각합 공식 (n-2)*180도와 외각합 360도 상수를 대입하여 차를 구한다.",
  "decisiveStep": "x=(7-2)*180=900도 및 y=360도 도출 후 x-y=540도 산출",
  "difficultyReason": "다각형의 내각합 공식과 외각합 불변 성질을 결합하는 2단계 기본 문항",
  "item4slot": {
    "given": [
      "내각",
      "외각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "내각",
      "외각"
    ],
    "condition": []
  }
}
```

## Q18

- 형식: 객관식  
- 배점: 4

### 발문

한 내각의 크기와 그 내각에 이웃한 한 외각의 크기의 비가 \$5:1\$인 정다각형은?

### 선지
① 정십이각형 ② 정십각형 ③ 정팔각형 ④ 정육각형 ⑤ 정오각형

### 정답

①

### 해설

다각형의 한 꼭짓점에서 내각과 외각은 일직선을 이루므로 그 크기의 합은 \$180^\\circ\$이다. 내각과 외각의 크기의 비가 \$5:1\$이므로 한 외각의 크기는 \$\$\\begin{aligned} 180^\\circ \\times \\dfrac{1}{5 \+ 1} &= 180^\\circ \\times \\dfrac{1}{6} \\ &= 30^\\circ \\end{aligned}\$\$ 이다. 정다각형의 외각의 크기의 합은 항상 \$360^\\circ\$이므로, 구하는 정다각형의 변의 개수를 \$n\$이라 하면 \$\$\\begin{aligned} \\dfrac{360^\\circ}{n} &= 30^\\circ \\ n &= \\dfrac{360^\\circ}{30^\\circ} \= 12 \\end{aligned}\$\$ 이다. 따라서 구하는 정다각형은 정십이각형이므로 정답은 ①이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "18",
    "points": 4
  },
  "strategy": "내각과 외각의 합(180도) 비례 배분으로 한 외각을 구하고 외각의 합(360도)으로 변의 수 역산"
}
```

```
{
  "sourceQid": "18",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "내각과 외각의 보각 관계에서 비례배분으로 한 외각 30도를 구하고 360/30으로 변의 수를 결정한다.",
  "decisiveStep": "한 외각 180*(1/6)=30도 산출 후 n=360/30=12 도출",
  "difficultyReason": "정다각형의 외각 크기 공식과 비례배분을 결합하여 변의 개수를 역산하는 2단계 문항",
  "item4slot": {
    "given": [
      "정다각형",
      "내각",
      "외각"
    ],
    "goal": [
      "정다각형"
    ],
    "method": [
      "외각"
    ],
    "condition": []
  }
}
```

## Q19

- 형식: 객관식  
- 배점: 5

### 발문

오른쪽 그림과 같이 5개의 꼭짓점 \$\\text{A, B, C, D, E}\$를 갖는 별 모양 다각형(오각별)에서 \$\\angle \\text{A} \+ \\angle \\text{B} \+ \\angle \\text{C} \+ \\angle \\text{D} \+ \\angle \\text{E}\$의 크기를 구하면?

### 선지
① 120° ② 150° ③ 180° ④ 240° ⑤ 360°

### 정답

③

### 해설

삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같다. 선분 \$\\text{BD}\$와 \$\\text{CE}\$의 교점을 \$\\text{P}\$라 하면 \$\\triangle \\text{BPE}\$에서 \$\$\\begin{aligned} \\angle \\text{DPC} &= \\angle \\text{B} \+ \\angle \\text{E} \\end{aligned}\$\$ 이다. 또한 선분 \$\\text{AC}\$와 \$\\text{BD}\$의 교점을 \$\\text{Q}\$라 하면 \$\\triangle \\text{AQD}\$에서 외각 관계를 결합하여 다섯 꼭짓점의 각을 하나의 삼각형 내각으로 모을 수 있다. 따라서 한 삼각형의 세 내각의 합과 같아지므로 \$\$\\begin{aligned} \\angle \\text{A} \+ \\angle \\text{B} \+ \\angle \\text{C} \+ \\angle \\text{D} \+ \\angle \\text{E} &= 180^\\circ \\end{aligned}\$\$ 이다. 따라서 정답은 ③이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "19",
    "points": 5
  },
  "strategy": "삼각형의 외각 성질을 연속 적용하여 별 모양 다각형 꼭짓점 각을 단일 삼각형의 내각합으로 환원"
}
```

```
{
  "sourceQid": "19",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 3,
  "primaryMethod": "삼각형 외각 정리를 2회 연쇄 적용하여 5개 꼭짓점 각의 합을 삼각형 내각합 180도로 변환한다.",
  "decisiveStep": "교차 삼각형에서 외각 정리로 각의 위치를 이동하여 단일 삼각형 내각합 180도 귀착",
  "difficultyReason": "별 모양 다각형에서 외각 정리를 보조 삼각형에 연계하여 각을 이동하는 3단계 심화 문항",
  "item4slot": {
    "given": [
      "삼각형",
      "각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "내각",
      "외각"
    ],
    "condition": []
  }
}
```

## Q20

- 형식: 객관식  
- 배점: 5

### 발문

직선 \$l\$과 \$m\$이 서로 평행하다. 직선 \$l\$ 위의 점 \$\\text{D, A}\$와 직선 \$m\$ 위의 점 \$\\text{C, E}\$에 대하여 \$\\angle \\text{DAC} : \\angle \\text{DAB} \= 4 : 1\$이고, \$\\angle \\text{ACE} : \\angle \\text{BCE} \= 4 : 1\$이다. 평행선 사이의 점 \$\\text{B}\$에 대하여 \$\\angle \\text{ABC}\$의 크기는?

### 선지
① 30° ② 35° ③ 40° ④ 42° ⑤ 45°

### 정답

⑤

### 해설

\$\\angle \\text{DAB} \= x\$, \$\\angle \\text{BCE} \= y\$라 하자. 비례 조건에서 \$\\angle \\text{DAC} \= 4x\$, \$\\angle \\text{ACE} \= 4y\$이다. 평행한 두 직선 \$l \\parallel m\$을 가로지르는 직선 \$\\text{AC}\$에 대하여 \$\\angle \\text{DAC}\$와 \$\\angle \\text{ACE}\$는 한 쌍의 동측내각이므로 합이 \$180^\\circ\$이다. \$\$\\begin{aligned} 4x \+ 4y &= 180^\\circ \\ 4(x \+ y) &= 180^\\circ \\ x \+ y &= 45^\\circ \\end{aligned}\$\$ 이다. \$\\triangle \\text{ABC}\$에서 각 꼭짓점의 내각은 \$\$\\begin{aligned} \\angle \\text{BAC} &= \\angle \\text{DAC} \- \\angle \\text{DAB} \= 4x \- x \= 3x \\ \\angle \\text{BCA} &= \\angle \\text{ACE} \- \\angle \\text{BCE} \= 4y \- y \= 3y \\end{aligned}\$\$ 이다. 삼각형 \$\\text{ABC}\$의 세 내각의 크기의 합은 \$180^\\circ\$이므로 \$\$\\begin{aligned} \\angle \\text{ABC} &= 180^\\circ \- (\\angle \\text{BAC} \+ \\angle \\text{BCA}) \\ &= 180^\\circ \- (3x \+ 3y) \\ &= 180^\\circ \- 3(x \+ y) \\ &= 180^\\circ \- 3 \\times 45^\\circ \\ &= 180^\\circ \- 135^\\circ \= 45^\\circ \\end{aligned}\$\$ 이다. 따라서 정답은 ⑤이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "20",
    "points": 5
  },
  "strategy": "평행선의 동측내각 합 성질과 각의 비례배분 및 삼각형 내각합 종합 연계"
}
```

```
{
  "sourceQid": "20",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 3,
  "primaryMethod": "동측내각의 합 180도로 미지수 합 x+y=45도를 구하고 삼각형 내각합에서 3(x+y)를 차감한다.",
  "decisiveStep": "동측내각 4x+4y=180도에서 x+y=45도 도출 후 각 ABC=180-3*45=45도 산출",
  "difficultyReason": "평행선 사이의 동측내각 합과 각의 차 연산 및 삼각형 내각합을 연립하는 3단계 복합 문항",
  "item4slot": {
    "given": [
      "평행선",
      "각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "동위각",
      "내각"
    ],
    "condition": []
  }
}
```

## Q21

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형1\] 삼각형 \$\\text{ACD}\$의 외각과 삼각형 \$\\text{ABD}\$의 내각 관계를 이용하여 \$\\angle x \- \\angle y\$의 값을 구하시오. (단, 점 \$\\text{C}\$의 외각은 \$120^\\circ\$, \$\\angle \\text{ADC} \= 80^\\circ\$, \$\\angle \\text{ABD} \= 30^\\circ\$, \$\\angle \\text{ACD} \= y\$, \$\\angle \\text{BAD} \= x\$이다.)

(1) 이용한 삼각형의 외각의 성질을 서술하시오. (2) \$\\angle x \- \\angle y\$의 값을 구하고 그 풀이과정을 서술하시오.

### 정답

(1) 삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같다. (2) 10°

### 해설

(1) 이용한 삼각형의 외각의 성질: 삼각형의 한 외각의 크기는 그와 이웃하지 않는 두 내각의 크기의 합과 같다.

(2) 풀이과정: \$\\triangle \\text{ACD}\$에서 점 \$\\text{C}\$의 외각이 \$120^\\circ\$이므로 외각 성질에 의해 \$\$\\begin{aligned} 120^\\circ &= \\angle \\text{ADC} \+ y \\ 120^\\circ &= 80^\\circ \+ y \\ y &= 120^\\circ \- 80^\\circ \= 40^\\circ \\end{aligned}\$\$ 이다. 점 \$\\text{D}\$에서 \$\\angle \\text{ADC} \= 80^\\circ\$와 \$\\angle \\text{ADB}\$는 일직선 위의 이웃한 각이므로 \$\$\\begin{aligned} \\angle \\text{ADB} &= 180^\\circ \- 80^\\circ \= 100^\\circ \\end{aligned}\$\$ 이다. \$\\triangle \\text{ABD}\$의 세 내각의 크기의 합은 \$180^\\circ\$이므로 \$\$\\begin{aligned} x \+ 30^\\circ \+ 100^\\circ &= 180^\\circ \\ x \+ 130^\\circ &= 180^\\circ \\ x &= 50^\\circ \\end{aligned}\$\$ 이다. 따라서 두 각의 차를 구하면 \$\$\\begin{aligned} x \- y &= 50^\\circ \- 40^\\circ \= 10^\\circ \\end{aligned}\$\$ 이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "21",
    "points": 5
  },
  "strategy": "삼각형 외각의 성질 명시 및 인접 삼각형 내각합과의 연립 계산 서술"
}
```

```
{
  "sourceQid": "21",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 3,
  "primaryMethod": "삼각형 외각 정리를 진술하고 외각 방정식으로 y를 구한 뒤 평각과 내각합으로 x를 도출한다.",
  "decisiveStep": "외각 성질 서술 및 y=40도, ADB=100도 거쳐 x=50도 산출 후 x-y=10도 도출",
  "difficultyReason": "삼각형의 외각 원리를 직접 서술하고 두 삼각형의 각을 연계 계산하는 3단계 서술형 문항",
  "item4slot": {
    "given": [
      "삼각형",
      "외각",
      "각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "외각",
      "내각"
    ],
    "condition": []
  }
}
```

## Q22

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형2\] 두 직선이 점 \$\\text{O}\$에서 교차하고, 점 \$\\text{O}\$를 지나며 한 직선에 수직인 반직선이 주어져 있다. 수평선 위쪽의 세 각이 \$50^\\circ, 90^\\circ, \\angle y\$이고, 수평선 아래쪽에 \$50^\\circ\$와 \$90^\\circ\$의 합의 각과 맞꼭지각을 이루는 각이 \$(2x \+ 40)^\\circ\$이다. \$x+y\$의 값을 구하고 그 풀이과정을 서술하시오.

### 정답

90

### 해설

수평선 위쪽의 세 각의 합은 평각(\$180^\\circ\$)이므로 \$\$\\begin{aligned} 50^\\circ \+ 90^\\circ \+ y &= 180^\\circ \\ 140^\\circ \+ y &= 180^\\circ \\ y &= 180^\\circ \- 140^\\circ \= 40^\\circ \\end{aligned}\$\$ 이다. 맞꼭지각의 크기는 서로 같으므로 \$(2x \+ 40)^\\circ\$는 \$50^\\circ\$와 \$90^\\circ\$의 합인 각 \$140^\\circ\$와 같다. \$\$\\begin{aligned} 2x \+ 40 &= 50 \+ 90 \\ 2x \+ 40 &= 140 \\ 2x &= 100 \\ x &= 50 \\end{aligned}\$\$ 이다. 따라서 \$x+y\$의 값을 구하면 \$\$\\begin{aligned} x \+ y &= 50 \+ 40 \\ &= 90 \\end{aligned}\$\$ 이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "22",
    "points": 5
  },
  "strategy": "평각(180도) 관계식과 맞꼭지각 방정식을 독립적으로 풀어 미지수 합 산출"
}
```

```
{
  "sourceQid": "22",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 2,
  "primaryMethod": "평각의 합 180도에서 y를 구하고 맞꼭지각의 일차방정식에서 x를 구하여 합산한다.",
  "decisiveStep": "y=180-140=40 산출 및 2x+40=140에서 x=50 도출 후 x+y=90 계산",
  "difficultyReason": "평각과 맞꼭지각의 두 대수 방정식을 풀이과정과 함께 전개하는 2단계 서술형 문항",
  "item4slot": {
    "given": [
      "각",
      "맞꼭지각"
    ],
    "goal": [
      "각"
    ],
    "method": [
      "맞꼭지각"
    ],
    "condition": []
  }
}
```

## Q23

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형3\] 어떤 정다각형의 한 꼭짓점에서 그을 수 있는 대각선의 개수와 이 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수의 합이 \$19\$이다. 이 정다각형의 한 내각의 크기와 한 외각의 크기를 각각 구하고 그 풀이과정을 서술하시오.

### 정답

내각 150°, 외각 30°

### 해설

정다각형의 변의 개수를 \$n\$이라 하자. 한 꼭짓점에서 그을 수 있는 대각선의 개수는 \$(n \- 3)\$개이고, 한 꼭짓점에서 대각선을 모두 그었을 때 생기는 삼각형의 개수는 \$(n \- 2)\$개이다. 두 수의 합이 \$19\$이므로 \$\$\\begin{aligned} (n \- 3\) \+ (n \- 2\) &= 19 \\ 2n \- 5 &= 19 \\ 2n &= 24 \\ n &= 12 \\end{aligned}\$\$ 이다. 따라서 이 정다각형은 정십이각형이다. 정십이각형의 외각의 크기의 합은 \$360^\\circ\$이므로 한 외각의 크기는 \$\$\\begin{aligned} \\dfrac{360^\\circ}{12} &= 30^\\circ \\end{aligned}\$\$ 이다. 한 내각과 한 외각의 합은 \$180^\\circ\$이므로 한 내각의 크기는 \$\$\\begin{aligned} 180^\\circ \- 30^\\circ &= 150^\\circ \\end{aligned}\$\$ 이다. 따라서 한 내각의 크기는 \$150^\\circ\$, 한 외각의 크기는 \$30^\\circ\$이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "23",
    "points": 5
  },
  "strategy": "대각선 개수식과 삼각형 개수식의 합으로 변의 수를 결정하고 내각과 외각 계산"
}
```

```
{
  "sourceQid": "23",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 3,
  "primaryMethod": "대각선 수 n-3과 삼각형 수 n-2의 합 방정식으로 변의 수 n=12를 정하고 정다각형의 각을 구한다.",
  "decisiveStep": "(n-3)+(n-2)=19에서 n=12 도출 후 외각 360/12=30도, 내각 180-30=150도 산출",
  "difficultyReason": "다각형 분할 공식으로 방정식을 세워 변의 수를 역산한 뒤 내각·외각을 구하는 3단계 서술형 문항",
  "item4slot": {
    "given": [
      "정다각형",
      "대각선",
      "삼각형"
    ],
    "goal": [
      "내각",
      "외각"
    ],
    "method": [
      "내각",
      "외각"
    ],
    "condition": []
  }
}
```

## Q24

- 형식: 서답형  
- 배점: 5

### 발문

\[서술형4\] 한 변의 길이가 \$10\\text{ cm}\$인 두 정사각형 \$\\text{ABCD}\$와 \$\\text{EFGH}\$가 있다. 정사각형 \$\\text{EFGH}\$의 한 꼭짓점 \$\\text{E}\$가 정사각형 \$\\text{ABCD}\$의 두 대각선의 교점에 놓여 있을 때, 두 정사각형이 겹치는 부분의 넓이를 구하고 그 풀이과정을 서술하시오.

### 정답

25 cm²

### 해설

정사각형 \$\\text{ABCD}\$의 두 대각선의 교점을 \$\\text{E}\$라 하자. 정사각형의 대각선의 성질에 의해 점 \$\\text{E}\$에서 꼭짓점 \$\\text{C, D}\$에 이르는 거리는 같으므로 \$\$\\begin{aligned} \\overline{\\text{ED}} &= \\overline{\\text{EC}} \\end{aligned}\$\$ 이다. 또한 대각선은 꼭짓점의 직각을 이등분하므로 \$\$\\begin{aligned} \\angle \\text{EDJ} &= \\angle \\text{ECI} \= 45^\\circ \\end{aligned}\$\$ 이다. 정사각형 \$\\text{EFGH}\$의 꼭짓점 \$\\text{E}\$에서의 내각이 \$90^\\circ\$이고 대각선 \$\\text{AC} \\perp \\text{BD}\$이므로 \$\$\\begin{aligned} \\angle \\text{DEJ} &= 90^\\circ \- \\angle \\text{JEC} \= \\angle \\text{CEI} \\end{aligned}\$\$ 이다. 따라서 한 변의 길이와 그 양 끝 각이 각각 같으므로 \$\$\\begin{aligned} \\triangle \\text{EDJ} &\\equiv \\triangle \\text{ECI} \\quad (\\text{ASA}\\text{ 합동}) \\end{aligned}\$\$ 이다. 두 삼각형의 넓이가 같으므로 두 정사각형이 겹치는 부분의 넓이는 \$\\triangle \\text{ECD}\$의 넓이와 같다. \$\$\\begin{aligned} \\text{겹치는 넓이} &= \\text{넓이}(\\triangle \\text{ECD}) \- \\text{넓이}(\\triangle \\text{EDJ}) \+ \\text{넓이}(\\triangle \\text{ECI}) \\ &= \\text{넓이}(\\triangle \\text{ECD}) \\end{aligned}\$\$ 정사각형 \$\\text{ABCD}\$의 넓이는 \$10 \\times 10 \= 100\\text{ cm}^2\$이고, 두 대각선은 정사각형을 넓이가 같은 네 개의 직각이등변삼각형으로 나누므로 \$\$\\begin{aligned} \\text{넓이}(\\triangle \\text{ECD}) &= \\dfrac{1}{4} \\times 100 \= 25\\text{ cm}^2 \\end{aligned}\$\$ 이다. 따라서 겹치는 부분의 넓이는 \$25\\text{ cm}^2\$이다.

```
{
  "status": "PROPOSED",
  "source": {
    "qid": "24",
    "points": 5
  },
  "strategy": "정사각형 대각선의 성질과 회전 대칭에 의한 삼각형 ASA 합동 증명 및 분할 넓이 계산"
}
```

```
{
  "sourceQid": "24",
  "variationType": "STRICT_VARIANT",
  "curriculum": "2022",
  "difficultyBucket": 4,
  "primaryMethod": "정사각형의 대각선 교점에서 생기는 삼각형 ASA 합동을 증명하여 겹친 넓이가 정사각형의 1/4임을 도출한다.",
  "decisiveStep": "삼각형 EDJ와 ECI의 ASA 합동 증명 후 겹친 넓이=1/4 * 10^2 = 25cm^2 산출",
  "difficultyReason": "정사각형의 대각선 성질과 회전 배치된 직각의 삼각형 합동을 엄밀히 증명하는 4단계 최고난도 서술형 문항",
  "item4slot": {
    "given": [
      "정사각형",
      "합동"
    ],
    "goal": [
      "넓이"
    ],
    "method": [
      "합동",
      "넓이"
    ],
    "condition": []
  }
}
```

