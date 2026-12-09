window.examTitle = "23_팔마고_1학기_기말_고1_유사";

window.examDisplayTitle = "23_팔마고_1학기_기말_고1_유사";

window.examMeta = {
  "stem": "23_팔마고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/23_팔마고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 선분의 내분점과 외분점",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분점과 외분점",
      "좌표평면 위 선분의 내분점"
    ],
    "content": "좌표평면 위의 두 점 $A(-4,2)$, $B(5,-4)$에 대하여 선분 $AB$를 $2:1$로 내분하는 점의 좌표는? [4점]",
    "choices": [
      "$(2,-2)$",
      "$(2,2)$",
      "$(1,-2)$",
      "$(-2,2)$",
      "$(3,-2)$"
    ],
    "answer": "①",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점의 좌표는 $\\left(\\dfrac{2\\cdot5+1\\cdot(-4)}{2+1},\\dfrac{2\\cdot(-4)+1\\cdot2}{2+1}\\right)=\\left(\\dfrac{6}{3},\\dfrac{-6}{3}\\right)=(2,-2)$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점 공식에 좌표를 바로 대입해 구하는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "선분의 내분점 공식에 두 끝점의 좌표와 내분비 $2:1$을 대입해 좌표를 구한다.",
    "decisiveStep": "내분점 공식으로 $(2,-2)$를 바로 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "좌표평면 위 선분의 내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_INTERNAL_DIVISION_PT",
      "templateKey": "TPL_H1_INT_DIV_FORMULA",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$2:1$로 내분하는 점"
          }
        ],
        "goal": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(2,-2)"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{2\\cdot5+1\\cdot(-4)}{2+1}",
            "evidenceType": "IMPLIED",
            "justification": "내분점 공식에 두 점 좌표 대입"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "2+1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "기울기와 한 점이 주어진 직선의 y절편"
    ],
    "content": "점 $(-3,2)$를 지나고 기울기가 $3$인 직선의 $y$절편의 값은? [4점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "기울기가 $3$이므로 직선을 $y=3x+b$라 두고 점 $(-3,2)$를 대입하면 $2=3(-3)+b \\implies b=11$이다. 따라서 $y$절편의 값은 $11$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기와 한 점을 직선의 방정식에 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "기울기를 이용해 $y=3x+b$로 두고 지난 점 $(-3,2)$를 대입해 $y$절편 $b$를 구한다.",
    "decisiveStep": "$2=3(-3)+b$에서 $b=11$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "기울기와 한 점이 주어진 직선의 y절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SLOPE_PT_Y_INTERCEPT",
      "templateKey": "TPL_H1_LINE_EQ_FIND_Y_INT",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $3$"
          }
        ],
        "goal": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$y$절편의 값"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $(-3,2)$를 대입",
            "evidenceType": "IMPLIED",
            "justification": "지나는 점의 좌표를 직선식에 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "3(-3)+b"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "점과 직선 사이의 거리 계산"
    ],
    "content": "점 $(2,-3)$과 직선 $4x+3y-9=0$ 사이의 거리는? [4점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "점과 직선 사이의 거리 공식에 의하여 $\\dfrac{|4\\cdot2+3\\cdot(-3)-9|}{\\sqrt{4^2+3^2}}=\\dfrac{|-10|}{5}=2$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리 공식에 직접 대입하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "점과 직선 사이의 거리 공식에 점의 좌표와 직선의 계수를 대입해 계산한다.",
    "decisiveStep": "$\\dfrac{|8-9-9|}{\\sqrt{4^2+3^2}}=2$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "점과 직선 사이의 거리 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POINT_LINE_DISTANCE",
      "templateKey": "TPL_H1_PT_LINE_DIST_FORMULA",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "점과 직선 사이의 거리 공식"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "stem",
            "quote": "직선 $4x+3y-9=0$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{|4\\cdot2+3\\cdot(-3)-9|}{\\sqrt{4^2+3^2}}",
            "evidenceType": "IMPLIED",
            "justification": "거리 공식에 계수와 좌표 대입"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "|-10|"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "연립일차방정식의 해가 존재하지 않을 조건"
    ],
    "content": "다음 연립방정식 $\\begin{cases} y=-3x-a\\\\ 6x+2y+3=0\\end{cases}$의 해가 존재하지 않을 때, $a$의 값으로 알맞지 않은 것은? [4.2점]",
    "choices": [
      "$-\\dfrac{3}{2}$",
      "$0$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "첫 번째 식은 $3x+y+a=0$, 두 번째 식은 $3x+y+\\dfrac{3}{2}=0$이다. 두 직선의 해가 존재하지 않으려면 평행하고 일치하지 않아야 하므로 $a\\ne\\dfrac{3}{2}$이어야 한다. 따라서 알맞지 않은 값은 $\\dfrac{3}{2}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 평행과 수직 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선이 평행할 조건과 일치할 조건의 차이를 구별해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 일차방정식을 같은 계수 꼴로 정리해 해가 없을 조건(상수항 불일치)에서 제외되는 $a$를 찾는다.",
    "decisiveStep": "$3x+y+a=0$과 $3x+y+\\dfrac{3}{2}=0$이 일치하는 $a=\\dfrac{3}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "연립일차방정식의 해가 존재하지 않을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_NO_SOL_LINES_EXCLUDE_A",
      "templateKey": "TPL_H1_PARALLEL_CONST_NEQ",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "solution",
            "quote": "평행하고"
          }
        ],
        "goal": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "method": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "3x+y+a=0",
            "evidenceType": "IMPLIED",
            "justification": "두 직선식의 x,y 계수를 일치시켜 상수항 비교"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "a\\ne\\dfrac{3}{2}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "직선의 평행 조건과 수직 조건"
    ],
    "content": "두 직선 $x+2y-5=0$, $ax-6y+1=0$은 평행하고, 두 직선 $x+4y+1=0$, $4x+by+3=0$은 수직일 때, $a+b$의 값은? [4.2점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "평행한 두 직선 $x+2y-5=0$, $ax-6y+1=0$의 기울기는 같다.\n$-1/2=a/6$에서 $a=-3$이다.\n이제 수직인 두 직선을 살펴본다.\n$b=0$이면 $4x+by+3=0$은 수직선이다.\n이와 수직이어야 하는 $x+4y+1=0$의 기울기는 $-1/4$로 수평선이 아니므로 $b=0$은 불가능하다.\n따라서 $b\\ne0$이고, 두 기울기의 곱이 $-1$이므로\n$\\left(-\\dfrac14\\right)\\left(-\\dfrac4b\\right)=-1$이다.\n$1/b=-1$에서 $b=-1$이다.\n따라서 $a+b=-3-1=-4$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 평행과 수직 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행과 수직의 기울기 조건을 각각 적용해 미정계수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "평행 조건(기울기 같음)으로 $a$를, 수직 조건(기울기 곱 $-1$)으로 $b$를 각각 구해 더한다.",
    "decisiveStep": "$a=-3, b=-1$을 구해 $a+b=-4$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "직선의 평행 조건과 수직 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARALLEL_AND_PERP_SUM",
      "templateKey": "TPL_H1_SLOPE_EQ_AND_PROD_M1",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행하고"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "stem",
            "quote": "두 직선 $x+2y-5=0$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기가 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "두 직선의 기울기 비교"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "b=-1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 일반형을 표준형으로 변형"
    ],
    "content": "방정식 $x^2+y^2-6x-8y=0$이 나타내는 도형은 중심이 $(a,b)$이고 반지름이 $r$인 원이다. $a+b+r$의 값은? [4.3점]",
    "choices": [
      "$12$",
      "$11$",
      "$10$",
      "$9$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$x^2-6x+y^2-8y=0$을 완전제곱식으로 정리하면 $(x-3)^2+(y-4)^2=25$이다. 따라서 중심은 $(3,4)$, 반지름은 $r=5$이므로 $a+b+r=3+4+5=12$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 방정식을 완전제곱식으로 고쳐 중심과 반지름을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "원의 일반형을 완전제곱식으로 변형해 표준형에서 중심과 반지름을 읽는다.",
    "decisiveStep": "$(x-3)^2+(y-4)^2=25$에서 $a=3, b=4, r=5$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원의 일반형을 표준형으로 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_GENERAL_TO_STD",
      "templateKey": "TPL_H1_COMPLETE_SQ_CENTER_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "반지름이 $r$인 원"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $r=5$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "완전제곱식으로 정리하면",
            "evidenceType": "NAMED",
            "justification": "표준형 변환을 위한 완전제곱식 정리"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "a+b+r=3+4+5=12"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "항상 성립하는 이차부등식의 정수 조건"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식 $x^2-2ax+4a+12\\ge0$이 성립할 때, 이를 만족하는 모든 정수 $a$의 값의 합은? [4.3점]",
    "choices": [
      "$27$",
      "$24$",
      "$21$",
      "$18$",
      "$15$"
    ],
    "answer": "④",
    "solution": "아래로 볼록한 이차식 $x^2-2ax+4a+12$가 모든 실수 $x$에 대하여 $0$ 이상이려면 판별식 $D/4\\le0$이어야 한다. $D/4=(-a)^2-(4a+12)=a^2-4a-12=(a-6)(a+2)\\le0$이므로 $-2\\le a\\le6$이다. 만족하는 정수 $a$는 $-2,-1,0,1,2,3,4,5,6$이므로 합은 $18$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D\\le0$ 조건으로 미정계수 범위를 구하고 정수를 합산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "모든 실수에서 성립하는 이차부등식 조건을 $D/4\\le0$으로 세워 정수해의 합을 구한다.",
    "decisiveStep": "$(a-6)(a+2)\\le0$에서 $-2\\le a\\le6$의 정수 합 $18$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "항상 성립하는 이차부등식의 정수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_ALWAYS_NONNEG_INT_SUM",
      "templateKey": "TPL_H1_DISC_LE_ZERO_INT_SUM",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-2ax+4a+12\\ge0$"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(a-6)(a+2)\\le0"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4\\le0$",
            "evidenceType": "NAMED",
            "justification": "이차식의 x축 접함·위쪽 위치 조건 판정"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 값의 합"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "평행한 두 직선 사이의 거리"
    ],
    "content": "평행한 두 직선 $y=-2x+1$, $y=-2x+k$ 사이의 거리가 $\\sqrt{5}$일 때, 모든 상수 $k$의 값의 곱은? [4.3점]",
    "choices": [
      "$-16$",
      "$-20$",
      "$-24$",
      "$-28$",
      "$-32$"
    ],
    "answer": "③",
    "solution": "두 직선을 일반형으로 쓰면 $2x+y-1=0$, $2x+y-k=0$이다. 평행한 두 직선 사이의 거리가 $\\sqrt{5}$이므로 $\\dfrac{|-k-(-1)|}{\\sqrt{2^2+1^2}}=\\dfrac{|1-k|}{\\sqrt{5}}=\\sqrt{5} \\implies |1-k|=5$이다. 따라서 $k=6$ 또는 $k=-4$이므로 모든 $k$의 값의 곱은 $6\\times(-4)=-24$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행선 사이 거리 공식으로 절댓값 방정식의 두 근을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "평행한 두 직선 사이의 거리 공식을 적용해 절댓값 방정식 $|1-k|=5$를 푼다.",
    "decisiveStep": "$|1-k|=5$에서 $k=6, -4$를 구해 곱 $-24$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "평행한 두 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARALLEL_LINES_DIST_PROD",
      "templateKey": "TPL_H1_PAR_DIST_ABS_EQ_PROD",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|-k-(-1)|}{\\sqrt{2^2+1^2}}"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리가 $\\sqrt{5}$"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행한 두 직선",
            "evidenceType": "IMPLIED",
            "justification": "평행한 두 직선의 일반형 상수항 차 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "6\\times(-4)=-24"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "과부족 문제(연립부등식 활용)"
    ],
    "content": "학생 $x$명에게 귤을 나누어 주는데 학생 한 명당 $3$개씩 주면 귤 $17$개가 남고, $5$개씩 주면 맨 마지막 학생은 귤을 $1$개 이상 $5$개 미만으로 받는다고 한다. 이때, 자연수 $x$의 최댓값은? [4.4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "전체 귤의 개수는 $3x+17$개이다. $5$개씩 줄 때 앞의 $x-1$명은 $5$개씩 받으므로 마지막 학생이 받는 귤의 개수는 $(3x+17)-5(x-1)=22-2x$개이다. 조건에 의하여 $1\\le22-2x\\lt5$이므로 $17\\lt2x\\le21 \\implies \\dfrac{17}{2}\\lt x\\le\\dfrac{21}{2}$이다. 자연수 $x$는 $9, 10$이므로 최댓값은 $10$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "마지막 학생이 받는 개수의 하한·상한($1$개 이상 $5$개 미만)을 정확히 부등식으로 세워야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "전체 개수를 $3x+17$로 두고 마지막 학생이 받는 개수 $22-2x$에 $[1, 5)$ 부등식을 세운다.",
    "decisiveStep": "$1\\le22-2x\\lt5$에서 $\\dfrac{17}{2}\\lt x\\le\\dfrac{21}{2}$을 풀어 최댓값 $10$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "과부족 문제(연립부등식 활용)"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DISTRIBUTION_REMAINDER_INEQ",
      "templateKey": "TPL_H1_LAST_RECIPIENT_RANGE",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "1\\le22-2x\\lt5"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "\\dfrac{17}{2}\\lt x\\le\\dfrac{21}{2}",
            "evidenceType": "IMPLIED",
            "justification": "양쪽 부등식 풀이로 자연수 범위 제한"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "1\\le22-2x\\lt5"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립이차부등식",
      "가우스 기호를 포함한 연립부등식"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases} x^2-x-12\\lt0\\\\ [x]^2-9\\lt0\\end{cases}$을 만족하는 $x$의 범위로 알맞은 것은? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [4.5점]",
    "choices": [
      "$-2\\lt x\\lt3$",
      "$-3\\le x\\lt3$",
      "$-2\\le x\\le3$",
      "$-3\\lt x\\lt4$",
      "$-2\\le x\\lt3$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식 $(x-4)(x+3)\\lt0$의 해는 $-3\\lt x\\lt4$이다. 두 번째 부등식 $[x]^2\\lt9$에서 $-3\\lt[x]\\lt3$이고 $[x]$는 정수이므로 $[x]\\in\\{-2,-1,0,1,2\\}$이다. 따라서 $-2\\le x\\lt3$이다. 두 범위의 공통 부분은 $-2\\le x\\lt3$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가우스 기호 $[x]\\le2$가 $x\\lt3$과 동치임을 정확히 변환해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "이차부등식의 해와 가우스 기호 $[x]$의 정수 범위 조건을 각각 실수 범위로 변환해 교집합을 구한다.",
    "decisiveStep": "$[x]\\in\\{-2,-1,0,1,2\\}$가 실수 범위 $-2\\le x\\lt3$임을 확인해 공통 해를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립이차부등식",
      "l4": "가우스 기호를 포함한 연립부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_INEQ_GAUSS",
      "templateKey": "TPL_H1_FLOOR_INT_SET_TO_REAL",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-4)(x+3)\\lt0"
          }
        ],
        "method": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "[x]$는 정수이므로",
            "evidenceType": "IMPLIED",
            "justification": "가우스 기호의 정수값 목록에서 실수 구간 변환"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-2\\le x\\lt3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "주어진 직선에 수직인 원의 접선"
    ],
    "content": "원 $x^2+y^2=10$에 접하고 직선 $x+3y-4=0$에 수직인 직선의 방정식이 $y=mx+n$이라 할 때, $m+n^2$의 값은? [4.5점]",
    "choices": [
      "$99$",
      "$100$",
      "$101$",
      "$102$",
      "$103$"
    ],
    "answer": "⑤",
    "solution": "직선 $x+3y-4=0$의 기울기가 $-\\dfrac{1}{3}$이므로 이에 수직인 접선의 기울기는 $m=3$이다. 접선 $3x-y+n=0$과 원점 사이의 거리가 반지름 $\\sqrt{10}$과 같으므로 $\\dfrac{|n|}{\\sqrt{3^2+(-1)^2}}=\\sqrt{10} \\implies |n|=10 \\implies n^2=100$이다. 따라서 $m+n^2=3+100=103$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 기울기 조건과 원의 접선 거리 조건을 차례로 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "수직 조건으로 기울기 $m$을 확정한 뒤 원점-접선 거리=반지름 공식으로 $n^2$을 구한다.",
    "decisiveStep": "$m=3$과 $\\dfrac{|n|}{\\sqrt{10}}=\\sqrt{10}$에서 $n^2=100$을 얻어 $103$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "주어진 직선에 수직인 원의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_TANGENT_PERP_LINE",
      "templateKey": "TPL_H1_SLOPE_PERP_DIST_EQ_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접하고"
          }
        ],
        "goal": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기가 $-\\dfrac{1}{3}$"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|n|}{\\sqrt{3^2+(-1)^2}}=\\sqrt{10}",
            "evidenceType": "IMPLIED",
            "justification": "원점에서 접선까지의 거리=반지름 적용"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $\\sqrt{10}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립이차방정식",
      "대칭형 연립이차방정식"
    ],
    "content": "연립방정식 $\\begin{cases} xy+x+y=13\\\\ x^2y+xy^2=42\\end{cases}$를 만족시키는 실수 $x, y$에 대하여 $x-y$의 최댓값은? [4.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$s=x+y$, $p=xy$라 하면 $s+p=13$, $sp=42$이므로 $s, p$는 $t^2-13t+42=(t-6)(t-7)=0$의 두 근이다. (i) $s=7, p=6$일 때: $x, y$는 $t^2-7t+6=(t-1)(t-6)=0$의 두 근이므로 $(x,y)=(1,6)$ 또는 $(6,1)$이고 $x-y$의 최댓값은 $5$이다. (ii) $s=6, p=7$일 때: $x, y$는 $t^2-6t+7=0$의 두 근 $3\\pm\\sqrt{2}$이므로 $x-y$의 최댓값은 $2\\sqrt{2}\\lt5$이다. 따라서 $x-y$의 최댓값은 $5$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭식 치환 후 두 경우 모두 실근 여부를 확인하고 차의 최댓값을 비교해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "합 $s=x+y$와 곱 $p=xy$로 치환해 $s, p$를 구한 뒤 이차방정식을 풀어 $x-y$의 최댓값을 비교한다.",
    "decisiveStep": "$s=7, p=6$에서 $x-y=5$, $s=6, p=7$에서 $2\\sqrt{2}$를 비교해 최댓값 $5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭형 연립이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYMMETRIC_SYS_DIFF_MAX",
      "templateKey": "TPL_H1_SUB_S_P_QUADRATIC",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(t-6)(t-7)=0"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "s=x+y$, $p=xy$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "기본대칭식 치환으로 차수 축소"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절댓값 기호를 포함한 부등식",
      "이차식의 절댓값 부등식"
    ],
    "content": "부등식 $|x^2-6|\\gt10$의 해를 만족시키는 음의 정수 $x$의 최댓값은? [4.6점]",
    "choices": [
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$",
      "$-7$"
    ],
    "answer": "③",
    "solution": "$|x^2-6|\\gt10$에서 $x^2-6\\gt10$ 또는 $x^2-6\\lt-10$이다. $x^2-6\\lt-10 \\implies x^2\\lt-4$는 실수해가 없고, $x^2-6\\gt10 \\implies x^2\\gt16$에서 $x\\lt-4$ 또는 $x\\gt4$이다. 따라서 음의 정수 $x$ 중 최댓값은 $-5$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식을 분리해 음수 쪽 공집합을 걸러내고 정수 경계를 판정하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 부등식 $|x^2-6|\\gt10$을 두 이차부등식으로 분리해 풀고 음의 정수 최댓값을 구한다.",
    "decisiveStep": "$x^2\\gt16$에서 $x\\lt-4$ 또는 $x\\gt4$를 얻어 음의 정수 최댓값 $-5$를 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "이차식의 절댓값 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_QUAD_GT_INT_MAX",
      "templateKey": "TPL_H1_ABS_OUTER_RANGE_QUAD",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|x^2-6|\\gt10$"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "x\\lt-4$ 또는 $x\\gt4$"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "x^2-6\\gt10$ 또는 $x^2-6\\lt-10$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 $> c$ 조건을 두 부등식의 합집합으로 분리"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "음의 정수 $x$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "원 밖의 한 점에서 그은 두 접선의 접촉현 길이"
    ],
    "content": "점 $P(3,5)$에서 원 $(x+3)^2+(y+3)^2=9$에 그은 두 접선이 원과 만나는 점을 각각 $A, B$라 할 때, 선분 $AB$의 길이는 $m$이다. $25m^2$의 값은? [4.7점]",
    "choices": [
      "$815$",
      "$817$",
      "$818$",
      "$819$",
      "$821$"
    ],
    "answer": "④",
    "solution": "원의 중심은 $C=(-3,-3)$, 반지름은 $r=3$이다.\n$CP=\\sqrt{(3+3)^2+(5+3)^2}=\\sqrt{6^2+8^2}=10$이다.\n현 $AB$의 중점을 $M$이라 하자.\n두 반지름이 같아 $CA=CB$이고, 같은 점에서 그은 접선의 길이가 같아 $PA=PB$이다.\n따라서 $C,P$는 모두 $AB$의 수직이등분선 위에 있으므로 $C,M,P$가 한 직선 위에 있고 $CM\\perp AB$이다.\n반지름과 접선은 수직이므로 $CA\\perp AP$이다.\n$M$은 직각삼각형 $CAP$의 빗변 $CP$에 내린 높이의 발이므로 $C,P$ 사이에 있다.\n$\\angle CMA=\\angle CAP=90^\\circ$, $\\angle MCA=\\angle ACP$이므로 $\\triangle CMA\\sim\\triangle CAP$이다.\n닮음비에서 $CM/CA=CA/CP$이므로 $d=CM=CA^2/CP=9/10$이다.\n직각삼각형 $CMA$에서 $AM^2=CA^2-CM^2=9-81/100=819/100$이다.\n$m=AB=2AM$이므로 $m^2=4\\cdot819/100=819/25$이다.\n따라서 $25m^2=819$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "점 P(3,5)에서 원 (x+3)^2+(y+3)^2=9에 그은 두 접선과 접점 A, B의 현 AB 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접촉현과 중심-외부점 선분의 수직·닮음 성질을 이용해 현 길이 제곱을 구하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "중심과 외부 점 거리 $\\overline{CP}$를 구한 뒤 닮음 관계로 접촉현까지의 거리를 구해 피타고라스 정리로 현의 길이를 구한다.",
    "decisiveStep": "$\\overline{CP}=10, r=3$에서 $d=\\dfrac{9}{10}$를 구해 $m^2=4\\left(9-\\dfrac{81}{100}\\right)=\\dfrac{819}{25}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원 밖의 한 점에서 그은 두 접선의 접촉현 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHORD_OF_CONTACT_LEN_SQ",
      "templateKey": "TPL_H1_SIMILAR_DIST_PYTHAGORAS",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "그은 두 접선"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $r=3$"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "\\overline{AM}^2=r^2-d^2",
            "evidenceType": "IMPLIED",
            "justification": "중심-현 거리와 반지름으로 반현 길이 계산"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\overline{CP}=\\sqrt{(3-(-3))^2+(5-(-3))^2}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "소금물 농도 연립부등식 활용"
    ],
    "content": "농도가 $20\\%$인 소금물 $400\\text{g}$에 농도가 $5\\%$인 소금물을 섞어서 농도가 $8\\%$ 이상 $10\\%$ 이하인 소금물을 만들려고 할 때, 섞어야 하는 농도가 $5\\%$인 소금물의 양으로 알맞지 않은 것은? [4.7점]",
    "choices": [
      "$1500$",
      "$1300$",
      "$1100$",
      "$800$",
      "$600$"
    ],
    "answer": "⑤",
    "solution": "농도가 $5\\%$인 소금물의 양을 $x\\text{g}$이라 하면 전체 소금의 양은 $400\\cdot0.2+0.05x=80+0.05x$이다. 농도 조건에 의하여 $0.08\\le\\dfrac{80+0.05x}{400+x}\\le0.10$이므로 $0.08(400+x)\\le80+0.05x\\le0.10(400+x)$이다. 왼쪽 부등식에서 $32+0.08x\\le80+0.05x \\implies 0.03x\\le48 \\implies x\\le1600$이고, 오른쪽 부등식에서 $80+0.05x\\le40+0.10x \\implies 40\\le0.05x \\implies x\\ge800$이다. 따라서 $800\\le x\\le1600$이므로 알맞지 않은 값은 $600$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소금물의 농도 식을 분모가 양수인 연립일차부등식으로 바꾸어 푸는 표준 활용 문항이다.",
    "level": "중",
    "primaryMethod": "혼합 후 소금의 양과 전체 소금물 양의 비를 연립일차부등식으로 세워 $x$의 범위를 구한다.",
    "decisiveStep": "$0.08(400+x)\\le80+0.05x\\le0.10(400+x)$를 풀어 $800\\le x\\le1600$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "소금물 농도 연립부등식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SALINE_CONCENTRATION_INEQ",
      "templateKey": "TPL_H1_SALT_RATIO_RANGE_LINEAR",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "0.08(400+x)\\le80+0.05x\\le0.10(400+x)"
          }
        ],
        "goal": [
          {
            "term": "등호조건",
            "src": "stem",
            "quote": "8\\%$ 이상 $10\\%$ 이하"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "800\\le x\\le1600",
            "evidenceType": "IMPLIED",
            "justification": "양측 일차부등식 풀이로 허용 범위 도출"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "0.03x\\le48"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원 위의 점과 삼각형 변 위의 점 사이 거리의 극값"
    ],
    "content": "원 $x^2+y^2=4$ 위의 점 $P$와 세 점 $A(0,6)$, $B(8,6)$, $C(8,-2)$를 꼭짓점으로 하는 삼각형 $ABC$의 세 변 위의 점 $Q$가 있다. 선분 $PQ$의 길이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은? [4.8점]",
    "choices": [
      "$36\\sqrt{2}-12$",
      "$36\\sqrt{2}-24$",
      "$24\\sqrt{2}-12$",
      "$18\\sqrt{2}-12$",
      "$12\\sqrt{2}-8$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=4$의 중심은 $O(0,0)$, 반지름은 $2$이므로 $\\overline{PQ}$의 최댓값은 $\\overline{OQ}{\\max}+2$, 최솟값은 $\\overline{OQ}{\\min}-2$이다. 삼각형 $ABC$의 세 변 위에서 원점 $O$로부터 가장 먼 점은 $B(8,6)$이므로 $\\overline{OQ}{\\max}=\\sqrt{8^2+6^2}=10$이다. 가장 가까운 점은 변 $CA: x+y-6=0$에 내린 수선의 발 $(3,3)$ (선분 $CA$ 위, $0\\le x\\le8$)이므로 $\\overline{OQ}{\\min}=3\\sqrt{2}$이다. 따라서 $M=10+2=12$, $m=3\\sqrt{2}-2$이므로 $Mm=12(3\\sqrt{2}-2)=36\\sqrt{2}-24$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 x^2+y^2=4 위 점 P와 삼각형 ABC의 무게중심 거리 관계를 나타낸 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위 점과의 거리 극값을 중심에서의 거리 $\\pm r$로 환원하고 삼각형 세 변에서 최대·최소를 찾아야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "원점 중심 반지름 $2$의 원 위 점과 삼각형 변 위 점 거리 극값을 $\\overline{OQ}$의 최대·최소로부터 구한다.",
    "decisiveStep": "$\\overline{OB}=10$, 변 $CA$까지 수선의 거리 $3\\sqrt{2}$를 구해 $M=12, m=3\\sqrt{2}-2$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원 위의 점과 삼각형 변 위의 점 사이 거리의 극값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_TRI_BOUNDARY_DIST",
      "templateKey": "TPL_H1_ORIGIN_EXTREMA_PLUS_MINUS_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE",
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $2$"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "수선의 발 $(3,3)$",
            "evidenceType": "IMPLIED",
            "justification": "원점에서 선분 $CA$까지의 최단 거리 계산"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "외분점과 평행선을 이용한 교점 및 직선의 방정식"
    ],
    "content": "좌표평면 위의 세 점 $A(4,6)$, $B(2,4)$, $C(9,-4)$에 대하여 선분 $AC$의 한 점 $P$와 점 $Q$가 다음 조건을 만족시킨다고 하자. (가) 점 $Q$는 선분 $AB$를 $5:3$으로 외분하는 점이다. (나) 선분 $BP$와 선분 $QC$는 평행하다. 직선 $PQ$의 방정식이 $y=mx+n$일 때, $\\dfrac{n}{m}$의 값은? [4.9점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "선분 $AB$를 $5:3$으로 외분하는 점 $Q$는 $\\left(\\dfrac{5\\cdot2-3\\cdot4}{5-3},\\dfrac{5\\cdot4-3\\cdot6}{5-3}\\right)=(-1,1)$이다. 직선 $QC$의 기울기는 $\\dfrac{-4-1}{9-(-1)}=-\\dfrac{1}{2}$이고 $BP\\parallel QC$이므로 직선 $BP$는 $y-4=-\\dfrac{1}{2}(x-2)$, 즉 $y=-\\dfrac{1}{2}x+5$이다. 직선 $AC$는 기울기가 $\\dfrac{-4-6}{9-4}=-2$이므로 $y=-2x+14$이다. 두 직선의 교점 $P$를 구하면 $-\\dfrac{1}{2}x+5=-2x+14 \\implies \\dfrac{3}{2}x=9 \\implies x=6, y=2$, 즉 $P(6,2)$이다. 직선 $PQ$는 $(-1,1), (6,2)$를 지나므로 기울기 $m=\\dfrac{1}{7}$, 방정식 $y=\\dfrac{1}{7}x+\\dfrac{8}{7}$이고 $n=\\dfrac{8}{7}$이다. 따라서 $\\dfrac{n}{m}=\\dfrac{8/7}{1/7}=8$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 A(4,6), B(2,4), C(9,-4)의 삼각형 ABC와 선분 AC 위 점 P, 점 Q 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점 공식, 평행선 기울기, 두 직선의 교점 연립, 최종 직선 계수비까지 다단계가 결합된 상 문항이다.",
    "level": "상",
    "primaryMethod": "외분점 $Q$를 구해 $QC$와 평행한 직선 $BP$의 식을 세우고 직선 $AC$와의 교점 $P$를 찾아 직선 $PQ$를 구한다.",
    "decisiveStep": "$Q(-1,1)$, $P(6,2)$를 구해 직선 $PQ: y=\\dfrac{1}{7}x+\\dfrac{8}{7}$에서 $\\dfrac{n}{m}=8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "외분점과 평행선을 이용한 교점 및 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EXT_DIV_PARALLEL_LINE_PQ",
      "templateKey": "TPL_H1_EXT_DIV_PAR_INTERSECT_EQ",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$5:3$으로 외분하는 점"
          }
        ],
        "goal": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "교점 $P$"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행하다",
            "evidenceType": "IMPLIED",
            "justification": "평행한 두 선분의 기울기가 같음을 이용"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선 $QC$의 기울기는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "두 직선의 각의 이등분선과 삼각형의 넓이"
    ],
    "content": "직선 $y=-x+6$ 위의 서로 다른 두 점 $P, Q$는 두 직선 $x+2y-2=0$, $2x-y-1=0$으로부터 같은 거리에 있을 때, 삼각형 $OPQ$의 넓이는? (단, $O$는 원점이다.) [5점]",
    "choices": [
      "$\\dfrac{65}{4}$",
      "$\\dfrac{67}{4}$",
      "$\\dfrac{69}{4}$",
      "$\\dfrac{71}{4}$",
      "$\\dfrac{73}{4}$"
    ],
    "answer": "③",
    "solution": "두 직선으로부터 같은 거리에 있는 점 $(x,y)$는 $\\dfrac{|x+2y-2|}{\\sqrt{5}}=\\dfrac{|2x-y-1|}{\\sqrt{5}}$를 만족하므로 $x+2y-2=2x-y-1$ 또는 $x+2y-2=-(2x-y-1)$, 즉 $-x+3y-1=0$ 또는 $3x+y-3=0$이다. 각각 $y=-x+6$과 연립하면 $-x+3(-x+6)-1=0 \\implies x=\\dfrac{17}{4}, y=\\dfrac{7}{4}$이고, $3x+(-x+6)-3=0 \\implies x=-\\dfrac{3}{2}, y=\\dfrac{15}{2}$이다. 따라서 $\\overline{PQ}=\\sqrt{\\left(\\dfrac{17}{4}+\\dfrac{3}{2}\\right)^2+\\left(\\dfrac{7}{4}-\\dfrac{15}{2}\\right)^2}=\\dfrac{23}{4}\\sqrt{2}$이고, 원점에서 직선 $x+y-6=0$까지의 거리는 $\\dfrac{6}{\\sqrt{2}}=3\\sqrt{2}$이므로 삼각형 $OPQ$의 넓이는 $\\dfrac{1}{2}\\cdot\\dfrac{23\\sqrt{2}}{4}\\cdot3\\sqrt{2}=\\dfrac{69}{4}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=-x+6 위 두 점 P, Q가 두 직선으로부터 같은 거리에 있는 각의 이등분선 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각의 이등분선 두 개 도출, 직선과의 두 교점 연립, 선분 길이 및 원점-직선 높이를 결합한 상 문항이다.",
    "level": "상",
    "primaryMethod": "두 직선에서 같은 거리에 있는 자취(두 각의 이등분선)와 $y=-x+6$의 교점 $P, Q$를 구한 뒤 원점까지의 높이를 곱해 넓이를 구한다.",
    "decisiveStep": "$P\\left(\\dfrac{17}{4},\\dfrac{7}{4}\\right), Q\\left(-\\dfrac{3}{2},\\dfrac{15}{2}\\right)$ 사이 거리와 원점 거리 $3\\sqrt{2}$로 넓이 $\\dfrac{69}{4}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "두 직선의 각의 이등분선과 삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ANGLE_BISECTORS_TRI_AREA",
      "templateKey": "TPL_H1_LOCUS_BISECTOR_INTERSECT_AREA",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-09-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|x+2y-2|}{\\sqrt{5}}=\\dfrac{|2x-y-1|}{\\sqrt{5}}"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $OPQ$의 넓이"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "-x+3y-1=0$ 또는 $3x+y-3=0$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 등식을 두 각의 이등분선 직선으로 분리"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에 있을 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "지름의 양 끝점이 주어진 원의 방정식"
    ],
    "content": "[서술형 1] 두 점 $A(-2,3)$, $B(6,-1)$을 지름의 양 끝으로 하는 원의 중심의 좌표, 반지름의 길이, 원의 방정식을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "중심 $(2,1)$, 반지름 $2\\sqrt{5}$, $(x-2)^2+(y-1)^2=20$",
    "solution": "원의 중심은 선분 $AB$의 중점이므로 $\\left(\\dfrac{-2+6}{2},\\dfrac{3+(-1)}{2}\\right)=(2,1)$이다. 반지름은 중심 $(2,1)$에서 점 $A(-2,3)$까지의 거리이므로 $r=\\sqrt{(2-(-2))^2+(1-3)^2}=\\sqrt{16+4}=\\sqrt{20}=2\\sqrt{5}$이다. 따라서 구하는 원의 방정식은 $(x-2)^2+(y-1)^2=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 공식과 거리 공식만으로 중심·반지름·표준형을 구하는 기본 서술형이다.",
    "level": "중",
    "primaryMethod": "지름 양 끝점의 중점으로 원의 중심을, 중심과 한 끝점 사이의 거리로 반지름을 구해 원의 방정식을 세운다.",
    "decisiveStep": "중점 $(2,1)$과 반지름 $2\\sqrt{5}$를 구해 $(x-2)^2+(y-1)^2=20$을 작성한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름의 양 끝점이 주어진 원의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_FROM_DIAMETER_PTS",
      "templateKey": "TPL_H1_MIDPOINT_AND_RADIUS_STD",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원의 방정식"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "선분 $AB$의 중점",
            "evidenceType": "IMPLIED",
            "justification": "지름의 중점이 원의 중심임을 이용"
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "\\sqrt{20}=2\\sqrt{5}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절댓값 기호를 포함한 일차부등식",
      "절댓값 두 개가 포함된 부등식의 풀이"
    ],
    "content": "[서술형 2] 부등식 $|x-3|+|x+3|\\gt8$을 만족하는 $x$의 값의 범위를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$x\\lt-4$ 또는 $x\\gt4$",
    "solution": "절댓값 안이 $0$이 되는 $x=-3, 3$을 기준으로 구간을 나누어 푼다. (i) $x\\lt-3$일 때: $-(x-3)-(x+3)\\gt8 \\implies -2x\\gt8 \\implies x\\lt-4$이다. (ii) $-3\\le x\\lt3$일 때: $-(x-3)+(x+3)=6\\gt8$은 거짓이므로 해가 없다. (iii) $x\\ge3$일 때: $(x-3)+(x+3)\\gt8 \\implies 2x\\gt8 \\implies x\\gt4$이다. 따라서 구하는 범위는 $x\\lt-4$ 또는 $x\\gt4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 절댓값의 영점으로 구간을 나누어 각각 일차부등식을 푸는 표준 서술형이다.",
    "level": "중",
    "primaryMethod": "절댓값의 기준점 $-3, 3$으로 세 구간을 나누어 각 구간의 해를 합집합한다.",
    "decisiveStep": "$-2x\\gt8$과 $2x\\gt8$에서 $x\\lt-4$ 또는 $x\\gt4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 일차부등식",
      "l4": "절댓값 두 개가 포함된 부등식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INEQUALITY",
      "templateKey": "TPL_H1_ABS_CASE_SPLIT_3",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|x-3|+|x+3|\\gt8$"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "구간을 나누어 푼다",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 영점 -3, 3 기준 3구간 분할"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-2x\\gt8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "좌표평면을 이용한 중선정리(파푸스 정리) 증명"
    ],
    "content": "[서술형 3] 삼각형 $ABC$의 변 $BC$의 중점을 $M$이라 할 때, $\\overline{AB}^2+\\overline{AC}^2=2(\\overline{AM}^2+\\overline{BM}^2)$이 성립함을 좌표평면을 활용하여 증명하시오. [5점]",
    "choices": [],
    "answer": "증명",
    "solution": "변 $BC$를 $x$축 위에, 중점 $M$을 원점 $(0,0)$에 놓으면 $B(-c,0)$, $C(c,0)$, $A(a,b)$로 둘 수 있다. 좌변을 계산하면 $\\overline{AB}^2+\\overline{AC}^2={(a+c)^2+b^2}+{(a-c)^2+b^2}=2a^2+2b^2+2c^2$이다. 우변을 계산하면 $\\overline{AM}^2=a^2+b^2$, $\\overline{BM}^2=c^2$이므로 $2(\\overline{AM}^2+\\overline{BM}^2)=2(a^2+b^2+c^2)=2a^2+2b^2+2c^2$이다. 좌변과 우변이 같으므로 $\\overline{AB}^2+\\overline{AC}^2=2(\\overline{AM}^2+\\overline{BM}^2)$이 성립한다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC와 변 BC의 중점 M에 대한 중선정리 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q21"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭적인 좌표축 설정을 스스로 선택해 거리 공식으로 항등식을 증명해야 하는 서술형이다.",
    "level": "상",
    "primaryMethod": "중점 $M$을 원점, 변 $BC$를 $x$축 위에 놓아 꼭짓점 좌표를 설정하고 거리 공식으로 좌우변이 같음을 보인다.",
    "decisiveStep": "$B(-c,0), C(c,0), A(a,b)$로 좌표화해 양변 모두 $2a^2+2b^2+2c^2$임을 보인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "좌표평면을 이용한 중선정리(파푸스 정리) 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COORD_PROOF_APOLLONIUS",
      "templateKey": "TPL_H1_ORIGIN_SYM_COORD_PROOF",
      "why": "high1.json(2015 수학(상) 평면좌표) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "변 $BC$의 중점을 $M$"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "solution",
            "quote": "2a^2+2b^2+2c^2"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "좌변을 계산하면",
            "evidenceType": "IMPLIED",
            "justification": "좌표평면 위 두 점 사이 거리 제곱식 전개"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "B(-c,0)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "정점을 지나고 원점에서 거리가 일정한 두 직선과 삼각형의 넓이"
    ],
    "content": "[서술형 4] 두 직선 $2x-y-2=0$, $x-2y+5=0$의 교점을 지나는 직선 중 원점에서의 거리가 $3$인 서로 다른 두 직선을 $l, m$이라 하자. 두 직선 $l, m$과 $x$축으로 둘러싸인 삼각형의 넓이를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{192}{7}$",
    "solution": "두 직선 $y=2x-2$, $x-2(2x-2)+5=0$을 연립하면 $-3x+9=0 \\implies x=3, y=4$이므로 교점은 $V(3,4)$이다. 점 $V(3,4)$를 지나고 원점에서의 거리가 $3$인 직선 중 하나는 수직선 $x=3$이다. 기울기가 $k$인 직선 $y-4=k(x-3)$, 즉 $kx-y+4-3k=0$에서 원점까지의 거리가 $3$이므로 $\\dfrac{|4-3k|}{\\sqrt{k^2+1}}=3 \\implies (4-3k)^2=9(k^2+1) \\implies 16-24k+9k^2=9k^2+9 \\implies k=\\dfrac{7}{24}$이다. 따라서 다른 한 직선은 $y=\\dfrac{7}{24}(x-3)+4$이고, $x$절편은 $0=\\dfrac{7}{24}(x-3)+4 \\implies x=-\\dfrac{75}{7}$이다. 두 직선과 $x$축이 만드는 삼각형의 밑변 길이는 $3-\\left(-\\dfrac{75}{7}\\right)=\\dfrac{96}{7}$, 높이는 $4$이므로 넓이는 $\\dfrac{1}{2}\\cdot\\dfrac{96}{7}\\cdot4=\\dfrac{192}{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 $k$ 방정식에서 이차항이 소거될 때 수직선 $x=3$을 반드시 찾아야 하는 상 서술형이다.",
    "level": "상",
    "primaryMethod": "두 직선의 교점 $(3,4)$를 지나는 직선 중 수직선 $x=3$과 기울기 $k$ 직선의 원점 거리가 $3$인 경우를 모두 구해 삼각형 넓이를 구한다.",
    "decisiveStep": "수직선 $x=3$을 누락하지 않고 $k=\\dfrac{7}{24}$의 $x$절편 $-\\dfrac{75}{7}$을 구해 넓이 $\\dfrac{192}{7}$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "정점을 지나고 원점에서 거리가 일정한 두 직선과 삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_LINES_FIXED_ORIGIN_DIST_AREA",
      "templateKey": "TPL_H1_VERT_LINE_AND_SLOPE_K_AREA",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고1_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|4-3k|}{\\sqrt{k^2+1}}=3"
          }
        ],
        "goal": [
          {
            "term": "절편",
            "src": "solution",
            "quote": "x$절편은"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점을 지나는 직선",
            "evidenceType": "IMPLIED",
            "justification": "연립방정식으로 정점 좌표 도출 후 수직선 포함 직선 탐색"
          }
        ],
        "condition": [
          {
            "term": "수직선",
            "src": "solution",
            "quote": "수직선 $x=3$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  }
];
