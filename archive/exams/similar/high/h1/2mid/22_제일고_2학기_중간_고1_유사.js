window.examTitle = "22_제일고_2학기_중간_고1_유사";

window.examDisplayTitle = "22_제일고_2학기_중간_고1_유사";

window.examMeta = {
  "stem": "22_제일고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/22_제일고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-25"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "x축·y축·원점 대칭"
    ],
    "content": "직선 $2x+y-5=0$을 점 $(-1, 3)$에 대하여 대칭이동한 직선의 방정식은?",
    "choices": [
      "$2x+y+1=0$",
      "$2x+y+3=0$",
      "$2x+y+5=0$",
      "$2x+y+7=0$",
      "$2x+y-3=0$"
    ],
    "answer": "②",
    "solution": "점 $(-1, 3)$에 대하여 대칭이동한 직선 위의 점을 $(x, y)$라 하면 대칭 전의 점은 $(-2-x, 6-y)$이다. 이 점이 직선 $2x+y-5=0$ 위의 점이므로 대입하면 $$2(-2-x)+(6-y)-5=0 \\implies -2x-y-3=0 \\implies 2x+y+3=0.$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점에 대한 대칭이동 공식 $(a, b)$ 대칭 $x\\to 2a-x, y\\to 2b-y$를 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "점 $(-1, 3)$에 대한 대칭이동 치환 $x\\to -2-x$, $y\\to 6-y$를 직선 $2x+y-5=0$에 대입해 정리한다.",
    "decisiveStep": "대칭 전 좌표 $(-2-x, 6-y)$를 직선 방정식에 대입하는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
      "templateKey": "TT_POINT_REFLECTION_BASIC",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 직선"
          }
        ],
        "goal": [
          {
            "term": "직선",
            "quote": "직선 $2x+y-5=0$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "대입하면",
            "evidenceType": "IMPLIED",
            "justification": "점대칭 치환 좌표를 원래 직선의 방정식에 대입해 정리한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$2x+y+3=0$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨."
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": null,
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "절대부등식 증명"
    ],
    "content": "실수 $a, b$에 대하여 항상 옳은 것만을 〈보기〉에서 고른 것은? ㄱ. $|a|+|b|\\ge |a+b|$ ㄴ. $|a-b|\\le |a+b|$ ㄷ. $|a+b|\\le |a|-|b|$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "* ㄱ. 절댓값의 삼각부등식에 의하여 $|a|+|b|\\ge |a+b|$는 항상 성립한다. (참)\n* ㄴ. $a=1, b=-1$일 때 $|a-b|=2$, $|a+b|=0$이므로 성립하지 않는다. (거짓)\n* ㄷ. $a=1, b=1$일 때 $|a+b|=2$, $|a|-|b|=0$이므로 성립하지 않는다. (거짓) 따라서 항상 옳은 것은 ㄱ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각부등식 기본 성질과 간단한 반례 대입으로 1단계 판정이 가능하다.",
    "level": "하",
    "primaryMethod": "절댓값의 삼각부등식 $|a|+|b|\\ge |a+b|$를 확인하고 ㄴ, ㄷ은 반례로 거짓임을 보인다.",
    "decisiveStep": "ㄱ은 삼각부등식으로 항상 참이고, ㄴ은 $a=1, b=-1$, ㄷ은 $a=1, b=1$이 반례임을 찾는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "증명",
      "l4": "절대부등식 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값",
            "quote": "절댓값의 삼각부등식"
          },
          {
            "term": "절대부등식",
            "quote": "항상 성립한다."
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "quote": "$|a|+|b|\\ge |a+b|$"
          }
        ],
        "method": [
          {
            "term": "반례",
            "quote": "$a=1, b=-1$일 때",
            "evidenceType": "IMPLIED",
            "justification": "삼각부등식과 구체적 반례 대입으로 각 부등식의 참·거짓을 판정한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$|a|-|b|=0$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "직선에 대한 대칭"
    ],
    "content": "[단답형] 점 $(-2, 3)$을 직선 $x-2y-2=0$에 대하여 대칭이동한 점의 좌표가 $(a, b)$일 때, $ab$의 값을 구하시오.",
    "choices": [],
    "answer": "$-10$",
    "solution": "직선 $x-2y-2=0$의 기울기가 $\\dfrac{1}{2}$이므로 두 점 $(-2, 3)$과 $(a, b)$를 잇는 직선은 수직 조건에 의해 기울기가 $-2$이다. $$\\frac{b-3}{a+2}=-2 \\implies b=-2a-1.$$ 또 두 점의 중점 $\\left(\\dfrac{a-2}{2}, \\dfrac{b+3}{2}\\right)$가 직선 $x-2y-2=0$ 위에 있으므로 $$\\frac{a-2}{2}-2\\cdot\\frac{b+3}{2}-2=0 \\implies a-2b-12=0.$$ $b=-2a-1$을 대입하면 $a-2(-2a-1)-12=5a-10=0 \\implies a=2$, $b=-5$이다. 따라서 $ab=2\\cdot(-5)=-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선에 대한 점의 대칭이동에서 수직 조건과 중점 조건 두 식을 연립하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "원래 점 $(-2, 3)$과 대칭점 $(a, b)$의 수직 기울기 조건과 중점이 직선 $x-2y-2=0$ 위에 있다는 조건을 연립한다.",
    "decisiveStep": "수직 조건 $\\dfrac{b-3}{a+2}=-2$와 중점 조건 $\\dfrac{a-2}{2}-2\\cdot\\dfrac{b+3}{2}-2=0$을 연립해 $(a, b)=(2, -5)$를 구하는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
      "templateKey": "TT_LINE_REFLECTION_EQUATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q03",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 점"
          }
        ],
        "goal": [
          {
            "term": "중점",
            "quote": "중점 $\\left(\\dfrac{a-2}{2}, \\dfrac{b+3}{2}\\right)$"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "quote": "$b=-2a-1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "수직 기울기 조건과 중점 대입 조건을 연립해 대칭점 좌표를 구한다."
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "기울기가 $-2$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨."
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": null,
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "절대부등식 증명"
    ],
    "content": "다음 두 수의 합 $a+b$의 값은? ㄱ. $x>2$일 때, $3x+\\dfrac{12}{x-2}$의 최솟값 $a$ ㄴ. 실수 $x, y$에 대하여 $x^2+y^2=5$일 때, $x^2+2x+y^2+4y$의 최댓값 $b$",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "③",
    "solution": "* ㄱ. $x-2>0$이므로 산술평균과 기하평균의 관계에 의하여 $$3x+\\frac{12}{x-2}=3(x-2)+\\frac{12}{x-2}+6\\ge 2\\sqrt{3(x-2)\\cdot\\frac{12}{x-2}}+6=12+6=18.$$ (등호는 $x-2=2$, 즉 $x=4$일 때 성립) 따라서 $a=18$이다.\n* ㄴ. $x^2+y^2=5$이므로 $x^2+2x+y^2+4y=5+2x+4y$이다. 코시-슈바르츠 부등식에 의하여 $$(2^2+4^2)(x^2+y^2)\\ge (2x+4y)^2 \\implies 20\\cdot 5=100\\ge (2x+4y)^2 \\implies 2x+4y\\le 10.$$ 따라서 최댓값은 $b=5+10=15$이다. 그러므로 $a+b=18+15=33$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 변형 후 산술·기하평균과 코시-슈바르츠 부등식을 각각 적용해 극값을 합산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "ㄱ은 $x-2>0$으로 치환해 산술·기하평균 관계를 적용하고, ㄴ은 $x^2+y^2=5$를 대입한 뒤 코시-슈바르츠 부등식으로 최댓값을 구한다.",
    "decisiveStep": "ㄱ에서 상수항 $+6$을 분리해 $18$을 구하고, ㄴ에서 $(2^2+4^2)(x^2+y^2)\\ge (2x+4y)^2$으로 $15$를 구하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "증명",
      "l4": "절대부등식 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절대부등식",
            "quote": "산술평균과 기하평균의 관계"
          }
        ],
        "goal": [
          {
            "term": "치환",
            "quote": "3(x-2)+\\frac{12}{x-2}+6"
          }
        ],
        "method": [
          {
            "term": "코시슈바르츠부등식",
            "quote": "코시-슈바르츠 부등식에 의하여",
            "evidenceType": "NAMED",
            "justification": "산술·기하평균 관계와 코시-슈바르츠 부등식으로 두 극값을 각각 구한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "따라서 $a=18$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "직선에 대한 대칭"
    ],
    "content": "두 점 $A(3, 5)$, $B(-7, -2)$와 직선 $y=x$ 위를 움직이는 점 $P$에 대하여 $\\overline{AP}+\\overline{BP}$의 최솟값은?",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "②",
    "solution": "점 $B(-7, -2)$를 직선 $y=x$에 대하여 대칭이동한 점을 $B'$이라 하면 $B'(-2, -7)$이다. 직선 $y=x$ 위의 임의의 점 $P$에 대하여 $\\overline{BP}=\\overline{B'P}$이므로 $$\\overline{AP}+\\overline{BP}=\\overline{AP}+\\overline{B'P}\\ge\\overline{AB'}=\\sqrt{(3+2)^2+(5+7)^2}=\\sqrt{25+144}=\\sqrt{169}=13.$$ 따라서 최솟값은 $13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$ 대칭이동과 두 점 사이의 거리를 결합한 최단거리 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "점 $B(-7, -2)$를 직선 $y=x$에 대칭이동한 점 $B'(-2, -7)$을 구해 최단거리 $\\overline{AB'}$을 계산한다.",
    "decisiveStep": "$\\overline{AP}+\\overline{BP}=\\overline{AP}+\\overline{B'P}\\ge \\overline{AB'}$으로 꺾인 선을 직선거리로 바꾸는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
      "templateKey": "TT_LINE_REFLECTION_EQUATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 점을 $B'$"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "quote": "따라서 최솟값은 $13$이다."
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "\\overline{BP}=\\overline{B'P}",
            "evidenceType": "NAMED",
            "justification": "한 점을 대칭이동하여 선분 길이의 합의 최솟값을 두 점 사이의 거리로 구한다."
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "quote": "\\sqrt{25+144}=\\sqrt{169}=13"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨."
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "실수 전체의 집합에서 실수 전체의 집합으로의 함수 $f(x)=\\begin{cases}2x+4 & (x\\ge 0)\\\\ (2-a)x+b & (x<0)\\end{cases}$가 일대일대응이 아니고, 치역과 공역이 서로 같을 때, 정수 $a$의 최댓값과 정수 $b$의 최솟값의 차 $b-a$는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$x\\ge 0$에서 $f(x)=2x+4$의 치역은 $[4, \\infty)$이다. 전체 치역이 실수 전체의 집합과 같아지려면 $x<0$에서 $(2-a)x+b$가 $-\\infty$까지 뻗어야 하므로 기울기 $2-a>0$, 즉 $a<2$이다. 따라서 정수 $a$의 최댓값은 $1$이다. 이때 $x<0$에서의 치역은 $(-\\infty, b)$이므로 치역이 실수 전체가 되려면 $b\\ge 4$이어야 한다. 그런데 $b=4$이면 두 치역이 겹치지 않아 일대일대응이 되므로, 일대일대응이 아니려면 $b>4$이어야 한다. 따라서 정수 $b$의 최솟값은 $5$이다. 그러므로 $b-a=5-1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수의 치역 일치 조건과 일대일대응 배제 조건($b=4$ 제외)을 경계까지 정확히 따져야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "치역이 실수 전체가 되도록 $2-a>0$, $b\\ge 4$를 구한 뒤, 일대일대응이 되지 않도록 두 치역이 겹치는 조건 $b>4$를 적용한다.",
    "decisiveStep": "$b=4$이면 일대일대응이 되므로 일대일대응이 아니면서 치역이 실수 전체가 되려면 $b>4$여야 함을 구분하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 성질",
      "l4": "일대일함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
      "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일대일대응",
            "quote": "일대일대응이 아니고"
          },
          {
            "term": "치역",
            "quote": "치역과 공역이 서로 같을 때"
          }
        ],
        "goal": [
          {
            "term": "조각함수",
            "quote": "$[4, \\infty)$이다."
          }
        ],
        "method": [
          {
            "term": "경계조건",
            "quote": "$b>4$이어야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "전사 조건으로 $a, b$ 부등식을 세운 뒤 일대일대응이 되는 경계 $b=4$를 제외한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "$b=4$이면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨."
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 부분집합",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "부분집합",
      "부분집합 판정"
    ],
    "content": "서로 다른 양의 정수 $p,q,r,s$에 대하여 집합 $A=\\{\\varnothing, p, q, \\{r, s\\}\\}$에 대하여 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\varnothing\\in A$",
      "$\\varnothing\\subset A$",
      "$\\{q\\}\\subset A$",
      "$\\{r, s\\}\\in A$",
      "$\\{p, q\\}\\in A$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $p$, $q$, $\\{r, s\\}$이다. $p, q$가 각각 $A$의 원소이므로 $\\{p, q\\}\\subset A$는 옳지만, $\\{p, q\\}$ 자체가 $A$의 원소는 아니므로 $\\{p, q\\}\\in A$는 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 기호와 부분집합 기호의 차이를 바로 판별하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "집합 $A$의 $4$개 원소 $\\varnothing, p, q, \\{r, s\\}$를 구분하여 $\\in$과 $\\subset$의 참·거짓을 판별한다.",
    "decisiveStep": "$\\{p, q\\}$는 $A$의 부분집합이지 원소가 아님을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "부분집합",
      "l4": "부분집합 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SUBSET_JUDGMENT",
      "templateKey": "TPL_SUBSET_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "집합 $A$의 원소는"
          },
          {
            "term": "부분집합",
            "quote": "$\\{p, q\\}\\subset A$"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$\\{p, q\\}\\in A$는 옳지 않다."
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "원소는 아니므로",
            "evidenceType": "IMPLIED",
            "justification": "집합 $A$의 원소 목록과 선택지의 기호를 대조한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "원소는 아니므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨."
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 함수의 개수를 $p$, 일대일대응의 개수를 $q$, 항등함수의 개수를 $r$, 상수함수의 개수를 $s$라 할 때, $p+q+r+s$의 값은?",
    "choices": [
      "$283$",
      "$284$",
      "$285$",
      "$286$",
      "$287$"
    ],
    "answer": "③",
    "solution": "원소가 $4$개인 집합 $X$에서 $X$로의\n\n\n* 함수의 개수: $p=4^4=256$\n* 일대일대응의 개수: $q=4!=24$\n* 항등함수의 개수: $r=1$\n* 상수함수의 개수: $s=4$ 따라서 $p+q+r+s=256+24+1+4=285$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 위 네 가지 기본 함수의 개수 공식을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "원소 $4$개인 집합에서 자기 자신으로 가는 함수($4^4$), 일대일대응($4!$), 항등함수($1$), 상수함수($4$)의 개수를 각각 계산한다.",
    "decisiveStep": "$p=256, q=24, r=1, s=4$를 각각 정확히 구해 합산하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 성질",
      "l4": "일대일함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_COUNTING",
      "templateKey": "TPL_MONOTONE_FUNCTION_COUNT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일대일대응",
            "quote": "일대일대응의 개수"
          },
          {
            "term": "항등함수",
            "quote": "항등함수의 개수"
          },
          {
            "term": "상수함수",
            "quote": "상수함수의 개수"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱",
            "quote": "$p=4^4=256$"
          }
        ],
        "method": [
          {
            "term": "순열",
            "quote": "q=4!=24",
            "evidenceType": "IMPLIED",
            "justification": "함수, 일대일대응, 항등함수, 상수함수의 개수 공식을 각각 적용한다."
          }
        ],
        "condition": [
          {
            "term": "중복허용",
            "quote": "$p=4^4=256$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨."
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 부분집합",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "부분집합",
      "부분집합의 개수"
    ],
    "content": "집합 $A$를 $240$의 양의 약수 전체의 집합이라 하자. $A$의 부분집합 중 $2, 3$은 반드시 원소로 갖고 $5$는 원소로 갖지 않는 부분집합의 개수는?",
    "choices": [
      "$2^{15}$",
      "$2^{16}$",
      "$2^{17}$",
      "$2^{18}$",
      "$2^{19}$"
    ],
    "answer": "③",
    "solution": "$240=2^4\\cdot 3^1\\cdot 5^1$이므로 $240$의 양의 약수의 개수는 $(4+1)(1+1)(1+1)=20$이다. $2, 3$은 반드시 포함하고 $5$는 반드시 제외하므로 남은 $20-3=17$개의 원소의 포함 여부만 결정하면 된다. 따라서 구하는 부분집합의 개수는 $2^{17}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해로 약수 개수를 먼저 구한 뒤 특정 원소 포함·제외 부분집합 공식에 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$240$을 소인수분해해 약수 개수 $20$을 구하고, 필수 포함 원소 $2, 3$과 제외 원소 $5$를 뺀 $17$개 원소로 부분집합 수를 계산한다.",
    "decisiveStep": "$240=2^4\\cdot 3\\cdot 5$의 양의 약수 $20$개 중 고정된 $3$개($2, 3, 5$)를 제외한 $2^{17}$을 구하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "부분집합",
      "l4": "부분집합의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SUBSET_COUNT",
      "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "소인수분해",
            "quote": "$240=2^4\\cdot 3^1\\cdot 5^1$"
          },
          {
            "term": "부분집합",
            "quote": "부분집합의 개수는 $2^{17}$"
          }
        ],
        "goal": [
          {
            "term": "약수",
            "quote": "양의 약수의 개수"
          }
        ],
        "method": [
          {
            "term": "소인수분해",
            "quote": "$240=2^4\\cdot 3^1\\cdot 5^1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "소인수분해로 전체 약수 개수를 구한 뒤 고정 원소 $3$개를 제외한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "$5$는 반드시 제외하므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨."
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": null,
    "category": "명제 > 필요조건·충분조건",
    "tags": [
      "집합과 명제",
      "명제",
      "필요조건·충분조건",
      "매개변수"
    ],
    "content": "세 조건 $p: -3<x<2$ 또는 $x>4$, $q: x\\ge a$, $r: x<b$에 대하여 $q$는 $p$이기 위한 필요조건이고 $\\sim r$은 $p$이기 위한 충분조건일 때, 정수 $a$의 최댓값과 정수 $b$의 최솟값의 합은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "세 조건 $p, q, \\sim r$의 진리집합을 각각 $P, Q, R^c$라 하면 $$P=(-3, 2)\\cup(4, \\infty),\\quad Q=[a, \\infty),\\quad R^c=[b, \\infty).$$\n\n\n* $q$는 $p$이기 위한 필요조건이므로 $P\\subset Q$에서 $a\\le -3$이다. 따라서 정수 $a$의 최댓값은 $-3$이다.\n* $\\sim r$은 $p$이기 위한 충분조건이므로 $R^c\\subset P$에서 $b>4$이다. 따라서 정수 $b$의 최솟값은 $5$이다. 그러므로 구하는 합은 $-3+5=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "불연속 구간 합집합 $P$에 대해 필요조건과 충분조건의 포함 방향 및 열린·닫힌 경계를 동시에 판정해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "$q$는 $p$의 필요조건($P\\subset Q$)과 $\\sim r$은 $p$의 충분조건($R^c\\subset P$)을 수직선 포함관계로 세워 $a, b$의 범위를 구한다.",
    "decisiveStep": "$[b, \\infty)\\subset (-3, 2)\\cup (4, \\infty)$에서 $b>4$ (등호 제외)가 됨을 판정하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "필요조건·충분조건",
      "l4": "매개변수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NEC_SUFF_RELATION",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "필요조건",
            "quote": "필요조건이므로"
          },
          {
            "term": "충분조건",
            "quote": "충분조건이므로"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$P\\subset Q$에서"
          }
        ],
        "method": [
          {
            "term": "경계조건",
            "quote": "$a\\le -3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "진리집합의 포함관계를 수직선 구간 경계 부등식으로 변환해 정수 극값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "$b>4$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 집합의 포함 관계",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합의 포함 관계",
      "매개변수 조건"
    ],
    "content": "두 집합 $A=\\{a, a+3\\}$, $B=\\{3a-6, 2a-1, 2a-4\\}$에 대하여 $A\\subsetneq B$일 때, 상수 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$A\\subsetneq B$이므로 $a\\in B$이고 $a+3\\in B$이어야 한다.\n\n\n* $a\\in B$에서 $a=3a-6$ 또는 $a=2a-1$ 또는 $a=2a-4$이므로 $a=3, 1, 4$이다.\n* $a+3\\in B$에서 $a+3=3a-6$ 또는 $a+3=2a-1$ 또는 $a+3=2a-4$이므로 $a=\\dfrac{9}{2}, 4, 7$이다. 공통으로 만족하는 값은 $a=4$뿐이며, 이때 $A=\\{4, 7\\}$, $B=\\{6, 7, 4\\}$이므로 $A\\subsetneq B$가 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 포함 관계 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원소의 포함 조건에서 각각 방정식을 풀어 공통 미지수를 결정하고 진부분집합 여부를 확인하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$A$의 두 원소 $a$와 $a+3$이 모두 $B$에 속하도록 하는 $a$의 후보를 각각 구해 공통값 $a=4$를 찾는다.",
    "decisiveStep": "$a\\in B$에서 $a\\in\\{1, 3, 4\\}$, $a+3\\in B$에서 $a\\in\\{4, 7, \\frac{9}{2}\\}$의 공통값 $a=4$가 $A\\subsetneq B$를 만족함을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합의 포함 관계",
      "l4": "매개변수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_INCLUSION",
      "templateKey": "TPL_INCLUSION_PARAMETER",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "진부분집합",
            "quote": "$A\\subsetneq B$가 성립한다."
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$a\\in B$이고 $a+3\\in B$"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "공통으로 만족하는 값은 $a=4$",
            "evidenceType": "IMPLIED",
            "justification": "두 원소가 $B$에 속하는 경우를 나누어 공통값 $a$를 구한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "$a=4$뿐이며"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨."
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 함수 $f(x)=\\begin{cases}x+1 & (x\\le 3)\\\\ 1 & (x=4)\\end{cases}$이고 $f^1=f$, $f^{n+1}=f\\circ f^n$으로 정의할 때, $f^{2022}(2)+f^{2023}(3)$의 값은?",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$f(1)=2, f(2)=3, f(3)=4, f(4)=1$이므로 $f$는 주기 $4$로 순환한다 ($f^4(x)=x$).\n\n\n* $2022=4\\times 505+2 \\implies f^{2022}(2)=f^2(2)=f(3)=4$.\n* $2023=4\\times 505+3 \\implies f^{2023}(3)=f^3(3)=f^2(4)=f(1)=2$. 따라서 $f^{2022}(2)+f^{2023}(3)=4+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반복합성의 주기 $4$를 확인하고 두 지수를 나머지로 줄여 합산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "함수 $f$의 순환 $1\\to 2\\to 3\\to 4\\to 1$의 주기 $4$를 이용해 $2022, 2023$을 $4$로 나눈 나머지로 값을 구한다.",
    "decisiveStep": "$f^4(x)=x$임을 파악하고 $f^{2022}(2)=f^2(2)=4$, $f^{2023}(3)=f^3(3)=2$를 구하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ITERATED_COMPOSITION",
      "templateKey": "TPL_ITERATION_PERIOD",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반복합성",
            "quote": "$f^{n+1}=f\\circ f^n$"
          }
        ],
        "goal": [
          {
            "term": "주기함수",
            "quote": "주기 $4$로 순환한다"
          }
        ],
        "method": [
          {
            "term": "나머지",
            "quote": "2022=4\\times 505+2",
            "evidenceType": "IMPLIED",
            "justification": "합성 거듭제곱의 주기 $4$를 이용해 지수를 $4$로 나눈 나머지로 환원한다."
          }
        ],
        "condition": [
          {
            "term": "주기",
            "quote": "$f^4(x)=x$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨."
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": null,
    "category": "집합의 연산 > 집합의 연산법칙",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "집합의 연산법칙",
      "드모르간 법칙"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $\\{(A\\cup B^c)\\cap (A^c\\cup B^c)\\}\\cup \\{(A^c\\cup B)\\cap (A\\cup B)\\}$를 간단히 하면?",
    "choices": [
      "$U$",
      "$\\varnothing$",
      "$A$",
      "$B$",
      "$B^c$"
    ],
    "answer": "①",
    "solution": "분배법칙을 역으로 적용하면\n\n\n* $(A\\cup B^c)\\cap (A^c\\cup B^c)=(A\\cap A^c)\\cup B^c=\\varnothing\\cup B^c=B^c$\n* $(A^c\\cup B)\\cap (A\\cup B)=(A^c\\cap A)\\cup B=\\varnothing\\cup B=B$ 따라서 주어진 식은 $B^c\\cup B=U$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 연산법칙 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합의 분배법칙을 역으로 묶어 여집합 소거를 두 번 연속 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "분배법칙 $(X\\cup Z)\\cap (Y\\cup Z)=(X\\cap Y)\\cup Z$를 두 중괄호에 각각 적용해 $B^c\\cup B=U$로 간단히 한다.",
    "decisiveStep": "첫째 괄호가 $(A\\cap A^c)\\cup B^c=B^c$, 둘째 괄호가 $(A^c\\cap A)\\cup B=B$로 정리됨을 포착하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "집합의 연산법칙",
      "l4": "드모르간 법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_OPERATION_LAW",
      "templateKey": "TPL_OPERATION_LAW_COMPOSITE",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "전체집합 $U$의 두 부분집합"
          }
        ],
        "goal": [
          {
            "term": "분배법칙",
            "quote": "분배법칙을 역으로 적용하면"
          }
        ],
        "method": [
          {
            "term": "분배법칙",
            "quote": "(A\\cap A^c)\\cup B^c",
            "evidenceType": "NAMED",
            "justification": "공통 인수로 묶는 분배법칙을 적용해 각 중괄호를 단순화한다."
          }
        ],
        "condition": [
          {
            "term": "여집합",
            "quote": "$B^c\\cup B=U$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨."
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": null,
    "category": "명제 > 명제와 조건",
    "tags": [
      "집합과 명제",
      "명제",
      "명제와 조건",
      "진리집합"
    ],
    "content": "전체집합 $U$에서 조건 $p$의 진리집합을 $P$라 할 때, 항상 옳은 것만을 〈보기〉에서 고른 것은? (단, $U\\ne \\varnothing$) ㄱ. $P=U$이면 '어떤 $x$에 대하여 $p$이다.'는 참이다. ㄴ. $P=\\varnothing$이면 '모든 $x$에 대하여 $\\sim p$이다.'는 참이다. ㄷ. $P\\ne U$이면 '어떤 $x$에 대하여 $p$이다.'는 참이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "* ㄱ. $P=U\\ne\\varnothing$이므로 조건 $p$를 만족시키는 $x\\in U$가 적어도 하나 존재한다. (참)\n* ㄴ. $P=\\varnothing$이면 $P^c=U$이므로 모든 $x\\in U$에 대하여 $\\sim p$가 참이다. (참)\n* ㄷ. $P\\ne U$인 경우 중 $P=\\varnothing$이면 $p$를 만족시키는 $x$가 하나도 없으므로 거짓이다. 따라서 항상 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전칭·존재명제와 진리집합 사이의 동치 조건을 정확히 구분해야 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$U\\ne\\varnothing$ 조건 아래 전칭·존재명제의 참·거짓을 진리집합 $P=U$, $P=\\varnothing$, $P\\ne \\varnothing$과 대응시켜 판정한다.",
    "decisiveStep": "ㄷ에서 $P\\ne U$라도 $P=\\varnothing$일 수 있어 '어떤 $x$에 대하여 $p$'가 거짓이 됨을 포착하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "명제와 조건",
      "l4": "진리집합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRUTH_SET_RELATION",
      "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "진리집합",
            "quote": "조건 $p$의 진리집합을 $P$"
          }
        ],
        "goal": [
          {
            "term": "명제",
            "quote": "'모든 $x$에 대하여 $\\sim p$이다.'"
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "$P^c=U$이므로",
            "evidenceType": "IMPLIED",
            "justification": "전칭명제($P=U$)와 존재명제($P\\ne\\varnothing$)의 진리집합 조건으로 참·거짓을 판정한다."
          }
        ],
        "condition": [
          {
            "term": "반례",
            "quote": "$P=\\varnothing$이면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨."
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": null,
    "category": "집합의 연산 > 교집합과 합집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "교집합과 합집합",
      "원소 개수"
    ],
    "content": "전체집합 $U$를 $180$ 이하의 자연수 전체의 집합이라 하고, $U$의 부분집합 $A_k$를 $k$의 배수인 원소 전체의 집합이라 하자. 집합 $A_3\\cap(A_4\\cup A_5)$의 원소의 개수는?",
    "choices": [
      "$21$",
      "$24$",
      "$27$",
      "$30$",
      "$33$"
    ],
    "answer": "②",
    "solution": "분배법칙과 배수 집합의 교집합 성질에 의하여 $$A_3\\cap(A_4\\cup A_5)=(A_3\\cap A_4)\\cup(A_3\\cap A_5)=A_{12}\\cup A_{15}.$$ $180$ 이하의 자연수 중 $12$의 배수는 $15$개, $15$의 배수는 $12$개이고, 공배수인 $60$의 배수는 $3$개이다. 따라서 $n(A_{12}\\cup A_{15})=15+12-3=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배수 집합의 교집합(최소공배수)과 분배법칙, 포함배제 원리를 모두 결합해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "분배법칙으로 $A_3\\cap(A_4\\cup A_5)=A_{12}\\cup A_{15}$로 바꾼 뒤 포함배제의 원리로 $180$ 이하의 원소 수를 센다.",
    "decisiveStep": "$A_{12}\\cap A_{15}=A_{60}$임을 이용해 $15+12-3=24$를 구하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "교집합과 합집합",
      "l4": "원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "배수",
            "quote": "배수 집합"
          },
          {
            "term": "최소공배수",
            "quote": "공배수인 $60$의 배수"
          }
        ],
        "goal": [
          {
            "term": "분배법칙",
            "quote": "(A_3\\cap A_4)\\cup(A_3\\cap A_5)"
          }
        ],
        "method": [
          {
            "term": "포함배제의원리",
            "quote": "15+12-3=24",
            "evidenceType": "IMPLIED",
            "justification": "분배법칙으로 합집합 꼴로 정리한 뒤 포함배제의 원리로 개수를 구한다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "공배수인 $60$의 배수는 $3$개"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨."
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "$60$ 이하의 자연수 중 $7$의 배수 전체의 집합을 $S$라 하자. $S$의 부분집합 $X$와 $Y=\\{0, 1, 2, 3, 4\\}$에 대하여 함수 $f: X\\to Y$를 '$f(x)$는 $x$를 $5$로 나눈 나머지'로 정의할 때, $f$가 일대일대응이 되도록 하는 집합 $X$의 개수는?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$S=\\{7, 14, 21, 28, 35, 42, 49, 56\\}$의 각 원소를 $5$로 나눈 나머지로 분류하면\n\n\n* 나머지 $0$: $\\ {35}$ ($1$개)\n* 나머지 $1$: $\\ {21, 56}$ ($2$개)\n* 나머지 $2$: $\\ {7, 42}$ ($2$개)\n* 나머지 $3$: $\\ {28}$ ($1$개)\n* 나머지 $4$: $\\ {14, 49}$ ($2$개) $f$가 일대일대응이 되려면 각 나머지에서 원소를 정확히 $1$개씩 뽑아야 하므로 구하는 집합 $X$의 개수는 $1\\times 2\\times 2\\times 1\\times 2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일대일대응 조건을 나머지별 대표 원소 1개씩 뽑는 경우의 수로 전환해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "$S$의 원소를 $5$로 나눈 나머지 $0, 1, 2, 3, 4$별로 분류하고 각 나머지마다 정확히 $1$개씩 선택해 일대일대응이 되는 $X$의 개수를 곱의 법칙으로 구한다.",
    "decisiveStep": "나머지별 분류 $0:\\{35\\}, 1:\\{21, 56\\}, 2:\\{7, 42\\}, 3:\\{28\\}, 4:\\{14, 49\\}$에서 $1\\times 2\\times 2\\times 1\\times 2=8$을 세는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 성질",
      "l4": "일대일함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
      "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일대일대응",
            "quote": "일대일대응이 되려면"
          },
          {
            "term": "나머지",
            "quote": "$5$로 나눈 나머지"
          }
        ],
        "goal": [
          {
            "term": "분류",
            "quote": "나머지로 분류하면"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "정확히 $1$개씩 뽑아야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "정의역 후보를 나머지별로 분류한 뒤 각 군에서 1개씩 선택하는 곱의 법칙을 적용한다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "$1\\times 2\\times 2\\times 1\\times 2=8$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨."
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 이동의 합성",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "이동의 합성",
      "연속 이동"
    ],
    "content": "방정식 $f(x, y)=0$이 나타내는 도형이 중심이 $(0, 1)$이고 반지름의 길이가 $1$인 아래쪽 반원 $x^2+(y-1)^2=1\\ (y\\le 1)$과 두 점 $(-1, 1), (1, 1)$을 잇는 윗변으로 이루어진 도형일 때, 방정식 $f(y, x-1)=0$이 나타내는 도형은?",
    "choices": [
      "중심이 $(2, 0)$이고 $x\\le 2$인 왼쪽 반원과 선분 $x=2\\ (-1\\le y\\le 1)$",
      "중심이 $(0, 0)$이고 $x\\le 0$인 왼쪽 반원과 선분 $x=0\\ (-1\\le y\\le 1)$",
      "중심이 $(2, 0)$이고 $x\\ge 2$인 오른쪽 반원과 선분 $x=2\\ (-1\\le y\\le 1)$",
      "중심이 $(0, 2)$이고 $y\\le 2$인 아래쪽 반원과 선분 $y=2\\ (-1\\le x\\le 1)$",
      "중심이 $(-2, 0)$이고 $x\\le -2$인 왼쪽 반원과 선분 $x=-2\\ (-1\\le y\\le 1)$"
    ],
    "answer": "①",
    "solution": "원래 도형 $f(x, y)=0$을\n\n\n1. 직선 $y=x$에 대하여 대칭이동하면 $f(y, x)=0$이 되어, 중심이 $(1, 0)$이고 $x\\le 1$인 왼쪽 반원과 선분 $x=1\\ (-1\\le y\\le 1)$이 된다.\n2. 이를 $x$축 방향으로 $+1$만큼 평행이동하면 $x$ 대신 $x-1$이 대입되어 $f(y, x-1)=0$이 된다. 따라서 구하는 도형은 중심이 $(2, 0)$이고 $x\\le 2$인 왼쪽 반원과 선분 $x=2\\ (-1\\le y\\le 1)$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "문항은 도형 변환 그래프를 포함하는 시각 문항으로 AUTHOR_GUIDE의 visual_plan 세부 규격 미지원 대상이므로 UNSUPPORTED로 표기하고 도형의 방정식과 선지 설명을 완전 명시함.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$ 대칭과 $x$축 평행이동이 결합된 도형 방정식 변환의 순서를 정확히 추적해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "방정식 $f(y, x-1)=0$의 대칭($y=x$)과 평행이동($x$축 $+1$) 순서를 정확히 적용해 도형의 위치와 방향을 찾는다.",
    "decisiveStep": "$f(x, y)=0 \\xrightarrow{y=x\\text{ 대칭}} f(y, x)=0 \\xrightarrow{x\\to x-1\\text{ 평행이동}} f(y, x-1)=0$의 변환 순서를 지키는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "이동의 합성",
      "l4": "연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_COMPOSITE",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "quote": "대칭이동하면"
          },
          {
            "term": "평행이동",
            "quote": "평행이동하면"
          }
        ],
        "goal": [
          {
            "term": "반원",
            "quote": "왼쪽 반원"
          }
        ],
        "method": [
          {
            "term": "순서",
            "quote": "$x$ 대신 $x-1$이 대입되어",
            "evidenceType": "IMPLIED",
            "justification": "대칭이동 후 $x$축 평행이동 순서를 따라 도형의 중심과 경계 선분을 이동시킨다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$x$축 방향으로 $+1$만큼"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨.",
    "image": "assets/images/22_제일고_2학기_중간_고1_유사/q17-problem.svg",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_중간_고1_유사/q17-problem.plan.json",
    "solutionImage": "assets/images/22_제일고_2학기_중간_고1_유사/q17-solution.svg",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_중간_고1_유사/q17-solution.plan.json"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "정의역 조건"
    ],
    "content": "두 함수 $f(x)=x+a$, $g(x)=\\begin{cases}2x-4 & (x\\le a)\\\\ x^2 & (x>a)\\end{cases}$에 대하여 $(g\\circ f)(1)+(f\\circ g)(2)=5$를 만족시키는 모든 실수 $a$의 값의 합은?",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$f(1)=1+a>a$는 항상 성립하므로 $(g\\circ f)(1)=g(1+a)=(1+a)^2$이다. 이제 $g(2)$의 값을 구하기 위해 $a=2$를 기준으로 나눈다.\n\n\n* $a\\ge 2$일 때: $2\\le a$이므로 $g(2)=2\\cdot 2-4=0$이고 $(f\\circ g)(2)=f(0)=a$이다. $(1+a)^2+a=5 \\implies a^2+3a-4=(a+4)(a-1)=0 \\implies a=1$ 또는 $a=-4$. 두 값 모두 $a\\ge 2$를 만족하지 않으므로 해가 없다.\n* $a<2$일 때: $2>a$이므로 $g(2)=2^2=4$이고 $(f\\circ g)(2)=f(4)=4+a$이다. $(1+a)^2+(4+a)=5 \\implies a^2+3a=a(a+3)=0 \\implies a=0$ 또는 $a=-3$. 두 값 모두 $a<2$를 만족하므로 유효한 해이다. 따라서 모든 실수 $a$의 값의 합은 $0+(-3)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 $a$가 분기 경계에 들어가 있어 구간을 나누어 방정식을 풀고 범위 부합 여부를 다시 걸러야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "$1+a>a$이므로 $(g\\circ f)(1)=(1+a)^2$을 먼저 확정하고, $g(2)$의 분기점 $a=2$를 기준으로 $a\\ge 2$와 $a<2$로 나누어 방정식을 푼다.",
    "decisiveStep": "$a\\ge 2$에서 나온 근 $a=1, -4$가 범위 조건에 위배되어 탈락하고 $a<2$에서 나온 $a=0, -3$만 남는 것을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "정의역 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_PROPERTIES",
      "templateKey": "TPL_COMPOSITION_RELATION_CONDITION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "$(g\\circ f)(1)+(f\\circ g)(2)=5$"
          },
          {
            "term": "조각함수",
            "quote": "$2\\le a$이므로"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "quote": "a^2+3a-4=(a+4)(a-1)=0"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "$a=2$를 기준으로 나눈다.",
            "evidenceType": "IMPLIED",
            "justification": "분기점 $a=2$로 경우를 나누어 이차방정식을 풀고 범위 조건으로 근을 걸러낸다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "해가 없다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨."
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": null,
    "category": "집합의 연산 > 교집합과 합집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "교집합과 합집합",
      "원소 개수"
    ],
    "content": "[서술형 1] 어느 학급 학생 $60$명을 대상으로 두 뮤지컬 $A, B$를 관람한 학생 수를 조사하였더니 $A$를 관람한 학생은 $32$명, $B$를 관람한 학생은 $41$명이었다. 두 뮤지컬을 모두 관람한 학생이 $x$명일 때, $x$의 최댓값과 최솟값을 구하시오.",
    "choices": [],
    "answer": "최댓값 $32$, 최솟값 $13$",
    "solution": "두 집합 $A, B$에 대하여 $n(U)=60, n(A)=32, n(B)=41, n(A\\cap B)=x$라 하자.\n\n\n* $A\\cap B\\subset A$이므로 $x\\le 32$이고, $A\\subset B$일 때 최댓값 $32$를 갖는다.\n* $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=32+41-x=73-x\\le 60$이므로 $x\\ge 13$이고, $A\\cup B=U$일 때 최솟값 $13$을 갖는다. 따라서 $x$의 최댓값은 $32$, 최솟값은 $13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합의 교집합 원소 개수의 최댓값과 최솟값 부등식을 각각 세우는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "교집합의 상한 $x\\le \\min(32, 41)=32$와 합집합 제한 $n(A\\cup B)=32+41-x\\le 60$에서 하한 $x\\ge 13$을 구한다.",
    "decisiveStep": "$32+41-x\\le 60$에서 $x\\ge 13$을 얻고 최댓값 $32$, 최솟값 $13$을 확정하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "교집합과 합집합",
      "l4": "원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "두 집합 $A, B$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "포함배제의원리",
            "quote": "n(A)+n(B)-n(A\\cap B)"
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "$A\\cap B\\subset A$이므로",
            "evidenceType": "IMPLIED",
            "justification": "부분집합 포함 상한과 전체집합 크기 제한 부등식으로 교집합의 최대·최소를 구한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$x\\ge 13$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨."
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 집합과 원소",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "유한집합 원소 개수"
    ],
    "content": "[서술형 2] 자연수 전체의 집합의 두 부분집합 $A=\\{a_1, a_2, a_3, a_4, a_5\\}$, $B=\\{a_1^2, a_2^2, a_3^2, a_4^2, a_5^2\\}$가 다음 조건을 만족시킬 때, 집합 $A$를 구하시오. (가) $a_1<a_2<a_3<a_4<a_5$ (나) $A\\cap B=\\{a_1, a_4\\}$이고 $a_1+a_4=5$ (다) 집합 $A\\cup B$의 모든 원소의 합은 $91$이다.",
    "choices": [],
    "answer": "$A=\\{1, 2, 3, 4, 7\\}$",
    "solution": "$a_1\\in B$인데 만약 $a_1\\ge 2$이면 $B$의 가장 작은 원소 $a_1^2$이 $a_1$보다 커서 $a_1\\in B$일 수 없다. 따라서 $a_1=1$이고, (나)에서 $a_4=4$이다. $4\\in B$이므로 $2\\in A$이어야 하고 $1<a_2<a_3<4$인 자연수이므로 $a_2=2$, $a_3=3$이다. 이제 (다)와 포함배제 원리에 의하여 $$\\sum_{i=1}^5 (a_i+a_i^2)=91+(a_1+a_4)=91+5=96.$$ $(1+1)+(2+4)+(3+9)+(4+16)=2+6+12+20=40$이므로 $$a_5+a_5^2=96-40=56 \\implies a_5^2+a_5-56=(a_5-7)(a_5+8)=0 \\implies a_5=7.$$ 따라서 $A=\\{1, 2, 3, 4, 7\\}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소의 크기 순서와 제곱 집합의 교집합 성질, 합집합 원소 합 방정식을 단계적으로 추론해야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "$a_1\\in B$에서 $a_1=1, a_4=4$를 구해 $a_2=2, a_3=3$을 확정한 뒤, 합집합 원소의 합 $91$로 $a_5$의 이차방정식을 푼다.",
    "decisiveStep": "$a_1\\ge 2$이면 $a_1^2>a_1$로 $a_1\\notin B$가 됨을 보여 $a_1=1$을 확정하고 $4\\in B\\implies 2\\in A$로 $a_2=2, a_3=3$을 차례로 결정하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "유한집합 원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_SET_CARDINALITY_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "quote": "자연수이므로"
          },
          {
            "term": "집합",
            "quote": "집합 $A$"
          }
        ],
        "goal": [
          {
            "term": "포함배제의원리",
            "quote": "91+(a_1+a_4)=91+5=96"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "(a_5-7)(a_5+8)=0",
            "evidenceType": "IMPLIED",
            "justification": "최소 원소 $a_1=1$을 추론한 뒤 합집합 원소의 합 조건을 인수분해로 푼다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "$A\\cap B=\\{a_1, a_4\\}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨."
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": null,
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "절대부등식 증명"
    ],
    "content": "[서술형 3] $a>0$일 때, 부등식 $\\dfrac{a}{3}+1>\\sqrt{\\dfrac{2}{3}a+1}$이 성립함을 증명하시오.",
    "choices": [],
    "answer": "증명 (제곱의 차 $\\dfrac{a^2}{9}>0$)",
    "solution": "$a>0$이므로 $\\dfrac{a}{3}+1>0$, $\\sqrt{\\dfrac{2}{3}a+1}>0$이다. 두 변의 제곱의 차를 구하면 $$\\left(\\frac{a}{3}+1\\right)^2-\\left(\\sqrt{\\frac{2}{3}a+1}\\right)^2=\\left(\\frac{a^2}{9}+\\frac{2}{3}a+1\\right)-\\left(\\frac{2}{3}a+1\\right)=\\frac{a^2}{9}.$$ $a>0$이므로 $\\dfrac{a^2}{9}>0$, 즉 $\\left(\\dfrac{a}{3}+1\\right)^2>\\left(\\sqrt{\\dfrac{2}{3}a+1}\\right)^2$이다. 양변이 모두 양수이므로 $\\dfrac{a}{3}+1>\\sqrt{\\dfrac{2}{3}a+1}$이 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 조건을 명시한 뒤 제곱의 차로 부등식을 증명하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "양변이 양수임을 확인한 뒤 $\\left(\\dfrac{a}{3}+1\\right)^2-\\left(\\sqrt{\\dfrac{2}{3}a+1}\\right)^2=\\dfrac{a^2}{9}>0$을 보여 대소를 증명한다.",
    "decisiveStep": "두 양수의 대소 비교에서 제곱의 차 $\\dfrac{a^2}{9}>0$을 인수·정리하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "증명",
      "l4": "절대부등식 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "절대부등식",
            "quote": "부등식"
          },
          {
            "term": "제곱근",
            "quote": "\\sqrt{\\frac{2}{3}a+1}"
          }
        ],
        "goal": [
          {
            "term": "대소비교",
            "quote": "두 변의 제곱의 차"
          }
        ],
        "method": [
          {
            "term": "전개",
            "quote": "\\frac{a^2}{9}+\\frac{2}{3}a+1",
            "evidenceType": "IMPLIED",
            "justification": "양수 조건을 확인한 뒤 양변 제곱의 차가 양수임을 보인다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "양변이 모두 양수이므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": null,
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "귀류법"
    ],
    "content": "[서술형 4] (1) 정수 $n$에 대하여 '$n^2$이 $5$의 배수이면 $n$은 $5$의 배수이다.'가 참임을 증명하고, (2) 이를 이용하여 $\\sqrt{5}$가 유리수가 아님을 증명하시오.",
    "choices": [],
    "answer": "증명 (대우 및 귀류법)",
    "solution": "(1) 주어진 명제의 대우 '$n$이 $5$의 배수가 아니면 $n^2$은 $5$의 배수가 아니다.'를 증명한다. $n=5k+r$ ($k$는 정수, $r\\in\\{1, 2, 3, 4\\}$)이라 하면 $n^2=5(5k^2+2kr)+r^2$이다. 각 경우 $r^2\\in\\{1, 4, 9, 16\\}$을 $5$로 나눈 나머지는 각각 $1, 4, 4, 1$로 $0$이 아니므로 $n^2$은 $5$의 배수가 아니다. 대우가 참이므로 원래 명제도 참이다.\n\n\n(2) $\\sqrt{5}$가 유리수라 가정하면 서로소인 두 자연수 $a, b$에 대하여 $\\sqrt{5}=\\dfrac{b}{a}$로 나타낼 수 있다. 양변을 제곱하면 $b^2=5a^2$이므로 $b^2$은 $5$의 배수이고, (1)에 의해 $b$도 $5$의 배수이다. $b=5c$ ($c$는 자연수)라 두면 $25c^2=5a^2 \\implies a^2=5c^2$이므로 $a^2$과 $a$도 모두 $5$의 배수이다. 이는 $a, b$가 서로소라는 가정에 모순이므로 $\\sqrt{5}$는 유리수가 아니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 분류를 이용한 대우 증명과 기약분수 가정을 이용한 귀류법을 논리적으로 연결해 서술해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "(1)은 $n=5k+r\\ (r=1,2,3,4)$ 대입으로 대우를 증명하고, (2)는 $\\sqrt{5}=\\dfrac{b}{a}$(서로소)로 가정해 $a, b$가 모두 $5$의 배수가 되는 모순을 보인다.",
    "decisiveStep": "$b^2=5a^2$에서 $b=5k$를 대입해 $a^2=5k^2$, 즉 $a$도 $5$의 배수임을 얻어 서로소 가정에 모순됨을 보이는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "증명",
      "l4": "귀류법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTRADICTION_PROOF",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "대우",
            "quote": "주어진 명제의 대우"
          },
          {
            "term": "서로소",
            "quote": "서로소인 두 자연수 $a, b$"
          }
        ],
        "goal": [
          {
            "term": "배수",
            "quote": "$5$의 배수"
          }
        ],
        "method": [
          {
            "term": "대우를이용한증명법",
            "quote": "대우가 참이므로",
            "evidenceType": "IMPLIED",
            "justification": "나머지 분류로 대우를 증명하고, 이를 귀류법의 기약분수 가정 모순 유도에 적용한다."
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "quote": "유리수라 가정하면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
  }
];
