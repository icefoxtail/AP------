/* 2021학년도 매산고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_매산고_1학기_기말_고1_유사";
window.examDisplayTitle = "21_매산고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "21_매산고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/21_매산고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
  "totalScore": 100,
  "generatedAt": "2026-12-05"
};

window.questionBank = [
  {
    "id": 1,
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "연립일차부등식",
    "tags": [
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}3x-5<2x-1\\\\2-x\\le 3x-6\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [3.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "첫째 부등식 $3x-5<2x-1$에서 $x<4$이다.\n둘째 부등식 $2-x\\le 3x-6$에서 $4x\\ge 8$, 즉 $x\\ge 2$이다.\n두 부등식의 공통 범위는 $2\\le x<4$이므로 이를 만족시키는 정수 $x$는 $2$, $3$이다.\n따라서 모든 정수 $x$의 값의 합은 $2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차부등식을 각각 풀어 공통 구간 안의 정수 해의 합을 구하는 1단계 문항이다.",
    "primaryMethod": "두 일차부등식을 각각 풀어 $2\\le x<4$를 구한 뒤 속하는 정수의 합을 계산한다.",
    "decisiveStep": "공통 범위 $2\\le x<4$에서 정수 $2, 3$을 찾아 합 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "연립일차부등식의 정수 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 연립일차부등식 정수 해 합 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "object": [
        {
          "term": "연립부등식",
          "quote": "연립부등식"
        }
      ],
      "condition": [
        {
          "term": "정수",
          "quote": "정수 $x$"
        }
      ],
      "method": [
        {
          "term": "연립일차부등식",
          "quote": "두 부등식의 공통 범위는 $2\\le x<4$",
          "evidenceType": "IMPLIED",
          "justification": "두 일차부등식의 교집합을 구한다."
        }
      ],
      "goal": [
        {
          "term": "합",
          "quote": "값의 합은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 2,
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "점과 직선 사이의 거리",
    "tags": [
      "직선의방정식",
      "점과직선사이의거리"
    ],
    "content": "점 $(1, -2)$와 직선 $3x-4y+k=0$ 사이의 거리가 $4$일 때, 양수 $k$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "점 $(1, -2)$와 직선 $3x-4y+k=0$ 사이의 거리가 $4$이므로\n$\\dfrac{|3(1)-4(-2)+k|}{\\sqrt{3^2+(-4)^2}}=4 \\implies \\dfrac{|11+k|}{5}=4$\n$|k+11|=20$이므로 $k=9$ 또는 $k=-31$이다.\n$k>0$이므로 $k=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선 사이의 거리 공식으로 미정계수 $k$의 절댓값 방정식을 푸는 2단계 문항이다.",
    "primaryMethod": "점 $(1,-2)$와 직선 $3x-4y+k=0$ 사이의 거리 공식을 세워 $|k+11|=20$을 푼다.",
    "decisiveStep": "두 해 $9, -31$ 중 양수 조건으로 $k=9$를 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리가 주어진 직선의 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 점과 직선 사이의 거리 역산 문항이다."
    },
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "object": [
        {
          "term": "점",
          "quote": "점 $(1, -2)$"
        },
        {
          "term": "직선",
          "quote": "직선 $3x-4y+k=0$"
        }
      ],
      "condition": [
        {
          "term": "거리",
          "quote": "사이의 거리가 $4$"
        }
      ],
      "method": [
        {
          "term": "점과직선사이의거리",
          "quote": "점 $(1, -2)$와 직선 $3x-4y+k=0$ 사이의 거리",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "양수 $k$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 3,
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERPENDICULAR",
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "직선의방정식",
      "수직조건",
      "절편"
    ],
    "content": "점 $(3, -2)$를 지나고 직선 $3x-y+4=0$에 수직인 직선의 $x$절편은? [4.0점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "직선 $3x-y+4=0$, 즉 $y=3x+4$의 기울기가 $3$이므로 이에 수직인 직선의 기울기는 $-\\dfrac{1}{3}$이다.\n점 $(3, -2)$를 지나고 기울기가 $-\\dfrac{1}{3}$인 직선의 방정식은\n$y+2=-\\dfrac{1}{3}(x-3) \\implies y=-\\dfrac{1}{3}x-1$\n$y=0$을 대입하면 $-\\dfrac{1}{3}x-1=0$이므로 $x$절편은 $-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건으로 기울기를 구해 직선의 방정식을 세운 뒤 $x$절편을 구하는 2단계 문항이다.",
    "primaryMethod": "기울기 곱이 $-1$임을 이용해 기울기 $-\\dfrac{1}{3}$인 직선을 세우고 $y=0$을 대입한다.",
    "decisiveStep": "직선 $y=-\\dfrac{1}{3}x-1$에서 $y=0$일 때 $x=-3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수직인 직선의 절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 수직 직선의 방정식과 절편 문항이다."
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "직선",
          "quote": "직선 $3x-y+4=0$"
        }
      ],
      "condition": [
        {
          "term": "좌표",
          "quote": "점 $(3, -2)$"
        }
      ],
      "method": [
        {
          "term": "기울기",
          "quote": "기울기가 $3$이므로",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$x$절편은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 4,
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_EXTERNAL",
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "선분의 외분점",
    "tags": [
      "평면좌표",
      "외분점"
    ],
    "content": "두 점 $A(2, -1)$, $B(5, 5)$에 대하여 선분 $AB$를 $4:1$로 외분하는 점의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.0점]",
    "choices": [
      "$13$",
      "$11$",
      "$9$",
      "$7$",
      "$5$"
    ],
    "answer": "①",
    "solution": "선분 $AB$를 $4:1$로 외분하는 점의 좌표 $(a, b)$는\n$a=\\dfrac{4\\cdot 5-1\\cdot 2}{4-1}=\\dfrac{18}{3}=6$\n$b=\\dfrac{4\\cdot 5-1\\cdot (-1)}{4-1}=\\dfrac{21}{3}=7$\n따라서 $a+b=6+7=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점에 대한 선분의 외분점 공식을 적용해 좌표 합을 구하는 2단계 문항이다.",
    "primaryMethod": "외분점 공식으로 $a=\\dfrac{4\\cdot 5-2}{3}$, $b=\\dfrac{4\\cdot 5+1}{3}$을 계산한다.",
    "decisiveStep": "$(a,b)=(6,7)$을 구해 $a+b=13$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "외분점의 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 선분의 외분점 기본 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "object": [
        {
          "term": "선분",
          "quote": "선분 $AB$"
        }
      ],
      "condition": [
        {
          "term": "외분",
          "quote": "$4:1$로 외분하는 점"
        }
      ],
      "method": [
        {
          "term": "좌표",
          "quote": "점의 좌표 $(a, b)$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$a+b$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 5,
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE",
    "rpmPrimaryRecordId": "H1-RPM-071",
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "기울기가 주어진 원의 접선",
    "tags": [
      "원의방정식",
      "접선",
      "수직조건"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=5$에 접하고 직선 $x+2y-3=0$에 수직인 직선의 방정식이 될 수 있는 것은? [4.1점]",
    "choices": [
      "$y=2x+1$",
      "$y=2x+5$",
      "$y=2x-5$",
      "$y=-\\dfrac{1}{2}x+1$",
      "$y=-\\dfrac{1}{2}x-9$"
    ],
    "answer": "①",
    "solution": "직선 $x+2y-3=0$의 기울기가 $-\\dfrac{1}{2}$이므로 이에 수직인 직선의 기울기는 $2$이다.\n구하는 직선의 방정식을 $2x-y+k=0$이라 하면 원의 중심 $(1, -2)$에서 직선까지의 거리가 반지름 $\\sqrt{5}$와 같으므로\n$\\dfrac{|2(1)-(-2)+k|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies |k+4|=5$\n따라서 $k=1$ 또는 $k=-9$이므로 접선의 방정식은 $y=2x+1$ 또는 $y=2x-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건으로 기울기를 정하고 중심이 원점이 아닌 원에 거리 공식을 적용하는 2단계 문항이다.",
    "primaryMethod": "기울기 $2$인 직선 $2x-y+k=0$과 중심 $(1,-2)$ 사이의 거리가 $\\sqrt{5}$임을 이용한다.",
    "decisiveStep": "$|k+4|=5$에서 $k=1$ 또는 $k=-9$를 구해 선지와 일치하는 $y=2x+1$을 고른다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "평행이동된 원의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 평행이동된 원의 수직 접선 문항이다."
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "원 $(x-1)^2+(y+2)^2=5$"
        }
      ],
      "condition": [
        {
          "term": "접선",
          "quote": "접선의 방정식"
        }
      ],
      "method": [
        {
          "term": "거리",
          "quote": "중심 $(1, -2)$에서 직선까지의 거리",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "방정식",
          "quote": "직선의 방정식이 될 수 있는 것은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "problemTypeKey": "PT_COORD_MIDPOINT",
    "templateKey": "TPL_MIDPOINT_DISTANCE_RELATION",
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "중점과 두 점 사이의 거리",
    "tags": [
      "평면좌표",
      "중점",
      "거리"
    ],
    "content": "두 점 $A(a, -1)$, $B(b, 7)$에 대하여 선분 $AB$의 중점의 좌표가 $(3, c)$이고 $\\overline{AB}=10$일 때, $2b+c$의 값은? (단, $a<b$) [4.2점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "선분 $AB$의 중점의 좌표가 $(3, c)$이므로\n$\\dfrac{a+b}{2}=3 \\implies a+b=6$, $c=\\dfrac{-1+7}{2}=3$\n또한 $\\overline{AB}=10$이므로\n$(b-a)^2+(7-(-1))^2=100 \\implies (b-a)^2=36$\n$a<b$이므로 $b-a=6$이다.\n$a+b=6$과 $b-a=6$을 연립하면 $b=6$, $a=0$이므로 $2b+c=2(6)+3=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 조건과 거리 조건을 연립해 미지수 $a, b, c$를 확정하는 2단계 문항이다.",
    "primaryMethod": "중점 좌표에서 $a+b=6, c=3$을 구하고 거리 $\\overline{AB}=10$에서 $b-a=6$을 얻어 연립한다.",
    "decisiveStep": "$a+b=6$과 $b-a=6$에서 $b=6$을 구해 $2b+c=15$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "중점과 거리 조건 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 중점·거리 연립 문항이다."
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [
      "COND_ORDER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "선분",
          "quote": "선분 $AB$"
        }
      ],
      "condition": [
        {
          "term": "중점",
          "quote": "중점의 좌표가 $(3, c)$"
        }
      ],
      "method": [
        {
          "term": "연립방정식",
          "quote": "$a+b=6$과 $b-a=6$을 연립하면",
          "evidenceType": "IMPLIED",
          "justification": "합과 차를 연립해 b를 구한다."
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$2b+c$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "두 원 위의 점 사이의 최댓값",
    "tags": [
      "원의방정식",
      "두원의위치관계",
      "최댓값"
    ],
    "content": "두 원 $C: x^2+y^2=4$, $C': x^2+y^2-6x+8y+16=0$ 위를 각각 움직이는 점 $P$, $Q$에 대하여 선분 $PQ$의 길이의 최댓값은? [4.3점]",
    "choices": [
      "$8$",
      "$10$",
      "$11$",
      "$12$",
      "$15$"
    ],
    "answer": "②",
    "solution": "원 $C$의 중심은 $(0, 0)$, 반지름의 길이는 $r_1=2$이다.\n원 $C'$의 방정식을 표준형으로 변형하면 $(x-3)^2+(y+4)^2=9$이므로 중심은 $(3, -4)$, 반지름의 길이는 $r_2=3$이다.\n두 원의 중심 사이의 거리는 $d=\\sqrt{3^2+(-4)^2}=5$이다.\n따라서 선분 $PQ$의 길이의 최댓값은 $d+r_1+r_2=5+2+3=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 원의 표준형 변환 후 중심 거리와 두 반지름의 합으로 최댓값을 구하는 2단계 문항이다.",
    "primaryMethod": "$C'$을 표준형으로 고쳐 중심 $(3,-4)$와 반지름 $3$을 찾고 $d+r_1+r_2$를 계산한다.",
    "decisiveStep": "중심 거리 $d=5$와 $r_1=2, r_2=3$을 더해 최댓값 $10$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원의 위치 관계",
      "l4": "두 원 위의 두 점 사이 거리의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 두 원 사이 거리 최댓값 문항이다."
    },
    "crossConceptKeys": [
      "CC_COORDINATE_METRIC"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "두 원 $C: x^2+y^2=4$, $C': x^2+y^2-6x+8y+16=0$"
        }
      ],
      "condition": [
        {
          "term": "반지름",
          "quote": "반지름의 길이는 $r_1=2$"
        }
      ],
      "method": [
        {
          "term": "거리",
          "quote": "중심 사이의 거리",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "최댓값",
          "quote": "길이의 최댓값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_MIXED",
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "평행이동과 수선의 발",
    "tags": [
      "평행이동",
      "수선의발"
    ],
    "content": "평행이동 $(x, y)\\mapsto (x-2, y+3)$에 의하여 점 $P(4, -1)$은 점 $P'$으로, 직선 $l: 2x-y+1=0$은 직선 $l'$으로 옮겨진다. 점 $P'$에서 직선 $l'$에 내린 수선의 발의 좌표를 $(a, b)$라 할 때, $5(a+b)$의 값은? [4.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "평행이동 $(x, y)\\mapsto (x-2, y+3)$에 의해 점 $P(4, -1)$이 옮겨진 점은 $P'(2, 2)$이다.\n직선 $l: 2x-y+1=0$이 옮겨진 직선 $l'$의 방정식은\n$2(x+2)-(y-3)+1=0 \\implies 2x-y+8=0$\n점 $P'(2, 2)$를 지나고 직선 $l'$에 수직인 직선의 기울기는 $-\\dfrac{1}{2}$이므로 방정식은\n$y-2=-\\dfrac{1}{2}(x-2) \\implies x+2y-6=0$\n두 직선 $2x-y+8=0$과 $x+2y-6=0$을 연립하면 $x+2(2x+8)-6=0$에서 $5x=-10$, 즉 $x=-2$, $y=4$이다.\n따라서 $(a, b)=(-2, 4)$이므로 $5(a+b)=5(-2+4)=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점과 직선의 평행이동 후 수선의 발을 연립방정식으로 구하는 3단계 문항이다.",
    "primaryMethod": "점 $P'$과 직선 $l'$의 방정식을 각각 구한 뒤 수선의 발을 두 직선의 교점으로 구한다.",
    "decisiveStep": "수직 직선 $x+2y-6=0$과 $l': 2x-y+8=0$의 교점 $(-2,4)$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "평행이동된 점과 직선 사이의 수선의 발"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 평행이동과 수선의 발 결합 문항이다."
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "직선",
          "quote": "직선 $l: 2x-y+1=0$"
        }
      ],
      "condition": [
        {
          "term": "평행이동",
          "quote": "평행이동 $(x, y)\\mapsto (x-2, y+3)$"
        }
      ],
      "method": [
        {
          "term": "수선",
          "quote": "내린 수선의 발의 좌표",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$5(a+b)$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 9,
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "절댓값 기호가 두 개인 부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "정수해"
    ],
    "content": "부등식 $|x+1|+|2x-4|\\le 6$을 만족시키는 모든 정수 $x$의 값의 합은? [4.4점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "절댓값 기호 안의 식이 $0$이 되는 값 $x=-1$, $x=2$를 기준으로 구간을 나누어 푼다.\n(i) $x<-1$일 때: $-(x+1)-(2x-4)\\le 6 \\implies -3x+3\\le 6 \\implies x\\ge -1$이므로 해가 없다.\n(ii) $-1\\le x<2$일 때: $(x+1)-(2x-4)\\le 6 \\implies -x+5\\le 6 \\implies x\\ge -1$이므로 $-1\\le x<2$이다.\n(iii) $x\\ge 2$일 때: $(x+1)+(2x-4)\\le 6 \\implies 3x-3\\le 6 \\implies x\\le 3$이므로 $2\\le x\\le 3$이다.\n(i)~(iii)에 의해 부등식의 해는 $-1\\le x\\le 3$이고, 정수 $x$는 $-1, 0, 1, 2, 3$이므로 합은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 절댓값 기준점으로 구간을 3개로 나누어 해를 구하고 정수 합을 계산하는 3단계 문항이다.",
    "primaryMethod": "$x=-1, 2$를 기준으로 3개 구간을 나누어 부등식의 해 $-1\\le x\\le 3$을 구한다.",
    "decisiveStep": "세 구간의 합집합 $-1\\le x\\le 3$에서 정수 해의 합 $5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 일차부등식",
      "l4": "절댓값 두 개 포함 부등식의 정수 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 이중 절댓값 부등식 구간분류 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "object": [
        {
          "term": "부등식",
          "quote": "부등식 $|x+1|+|2x-4|\\le 6$"
        }
      ],
      "condition": [
        {
          "term": "정수",
          "quote": "모든 정수 $x$"
        }
      ],
      "method": [
        {
          "term": "절댓값",
          "quote": "절댓값 기호 안의 식",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "합",
          "quote": "값의 합은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 10,
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN",
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "거리 제곱의 합의 최솟값과 원",
    "tags": [
      "평면좌표",
      "중선정리",
      "원의방정식"
    ],
    "content": "두 점 $A(6, -1)$, $B(2, 5)$와 직선 $y=2x-1$ 위의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 값이 최소일 때, 점 $P$를 중심으로 하고 $x$축에 접하는 원의 방정식이 $(x-a)^2+(y-b)^2=r^2$이다. $a+b+r$의 값은? (단, $r>0$) [4.5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "선분 $AB$의 중점 $M$의 좌표는 $\\left(\\dfrac{6+2}{2}, \\dfrac{-1+5}{2}\\right)=(4, 2)$이다.\n파푸스의 중선정리에 의해 $\\overline{AP}^2+\\overline{BP}^2=2(\\overline{PM}^2+\\overline{AM}^2)$이므로 $\\overline{PM}$이 최소일 때 $\\overline{AP}^2+\\overline{BP}^2$이 최소가 된다.\n즉 점 $P$는 점 $M(4, 2)$에서 직선 $y=2x-1$에 내린 수선의 발이다.\n점 $M(4, 2)$를 지나고 직선 $y=2x-1$에 수직인 직선의 기울기는 $-\\dfrac{1}{2}$이므로 방정식은\n$y-2=-\\dfrac{1}{2}(x-4) \\implies y=-\\dfrac{1}{2}x+4$\n$2x-1=-\\dfrac{1}{2}x+4$를 풀면 $\\dfrac{5}{2}x=5$에서 $x=2$, $y=3$이므로 $P(2, 3)$이다.\n점 $P(2, 3)$을 중심으로 하고 $x$축에 접하는 원의 반지름의 길이는 $r=3$이므로 $a=2$, $b=3$, $r=3$에서 $a+b+r=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중선정리로 최솟값 조건을 중점에서 직선까지의 수선의 발로 전환한 뒤 $x$축 접원의 반지름을 구하는 3단계 문항이다.",
    "primaryMethod": "중선정리로 $AB$의 중점 $M(4,2)$에서 직선 $y=2x-1$에 내린 수선의 발 $P$를 구한다.",
    "decisiveStep": "$P(2,3)$을 구한 뒤 $x$축 접원의 반지름 $r=3$으로 $a+b+r=8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "제곱의 합 최솟값과 원의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 거리 제곱 합 최소와 원 결합 문항이다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION",
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_EXTREMUM",
      "COND_TANGENCY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "원의 방정식"
        }
      ],
      "condition": [
        {
          "term": "점",
          "quote": "직선 $y=2x-1$ 위의 점 $P$"
        }
      ],
      "method": [
        {
          "term": "중점",
          "quote": "선분 $AB$의 중점 $M$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$a+b+r$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "두 원의 중심 사각형과 대칭이동 넓이",
    "tags": [
      "원의방정식",
      "대칭이동",
      "사각형넓이"
    ],
    "content": "점 $(-2, 4)$에서 만나는 두 원이 모두 $x$축에 접하고, 두 원의 중심이 직선 $y=x+4$ 위에 있다. 두 원의 중심을 각각 $A$, $B$라 하고, 점 $A$, $B$에서 $x$축에 내린 수선의 발을 각각 $A'$, $B'$이라 할 때, 사각형 $ABB'A'$을 직선 $y=x$에 대하여 대칭이동한 도형과 사각형 $ABB'A'$이 겹치는 부분의 넓이는? [4.6점]",
    "choices": [
      "$24$",
      "$28$",
      "$30$",
      "$32$",
      "$36$"
    ],
    "answer": "④",
    "solution": "원의 중심이 직선 $y=x+4$ 위에 있으므로 중심의 좌표를 $(a, a+4)$라 하면 $x$축에 접하므로 반지름의 길이는 $|a+4|$이다.\n이 원이 점 $(-2, 4)$를 지나므로\n$(-2-a)^2+(4-(a+4))^2=(a+4)^2$\n$(a+2)^2+a^2=(a+4)^2 \\implies a^2-4a-12=0 \\implies (a-6)(a+2)=0$\n따라서 두 원의 중심은 $A(-2, 2)$, $B(6, 10)$이고 $x$축에 내린 수선의 발은 $A'(-2, 0)$, $B'(6, 0)$이다.\n사각형 $ABB'A'$은 $-2\\le x\\le 6$, $0\\le y\\le x+4$인 영역이고, 이를 직선 $y=x$에 대하여 대칭이동한 도형은 $0\\le x\\le y+4$, $-2\\le y\\le 6$인 영역이다.\n두 도형이 겹치는 부분은 $0\\le x\\le 6$, $0\\le y\\le 6$인 정사각형에서 $y>x+4$ ($0\\le x\\le 2$) 부분과 $y<x-4$ ($4\\le x\\le 6$) 부분을 제외한 도형이다.\n정사각형의 넓이 $36$에서 밑변과 높이가 모두 $2$인 두 직각이등변삼각형의 넓이 합 $\\dfrac{1}{2}\\cdot 2\\cdot 2\\times 2=4$를 빼면 겹치는 부분의 넓이는 $36-4=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건을 만족하는 두 원의 중심을 구한 뒤 사각형과 $y=x$ 대칭 도형의 교집합 영역을 연립부등식으로 해석해 넓이를 구하는 4단계 심화 문항이다.",
    "primaryMethod": "중심 $(a, a+4)$가 $(-2,4)$를 지나고 $x$축에 접하는 조건으로 $A(-2,2), B(6,10)$을 찾고 $y=x$ 대칭 영역과의 교집합 넓이를 구한다.",
    "decisiveStep": "교집합 영역이 정사각형 $[0,6]\\times[0,6]$에서 두 직각이등변삼각형을 뺀 육각형임을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원의 위치 관계",
      "l4": "축에 접하는 두 원과 대칭이동 영역의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 축에 접하는 원과 대칭이동 교집합 넓이 심화 문항이다."
    },
    "crossConceptKeys": [
      "CC_REFLECTION",
      "CC_AREA_CONSERVATION"
    ],
    "conditionKeys": [
      "COND_TANGENCY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "object": [
        {
          "term": "사각형",
          "quote": "사각형 $ABB'A'$"
        }
      ],
      "condition": [
        {
          "term": "대칭이동",
          "quote": "직선 $y=x$에 대하여 대칭이동"
        }
      ],
      "method": [
        {
          "term": "직각이등변삼각형",
          "quote": "두 직각이등변삼각형의 넓이",
          "evidenceType": "IMPLIED",
          "justification": "정사각형에서 잘리는 두 삼각형의 넓이를 빼서 구한다."
        }
      ],
      "goal": [
        {
          "term": "넓이",
          "quote": "겹치는 부분의 넓이는?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "연립이차부등식",
    "tags": [
      "연립부등식",
      "이차부등식"
    ],
    "content": "연립부등식 $\\begin{cases}x^2+px+q<0\\\\x^2-6x\\ge 0\\end{cases}$의 해가 $-1<x\\le 0$이고, 실수 $p$, $q$가 $|p|+|q|=9$를 만족시킬 때, $p^2+q^2$의 값은? [4.6점]",
    "choices": [
      "$29$",
      "$34$",
      "$41$",
      "$45$",
      "$50$"
    ],
    "answer": "③",
    "solution": "둘째 부등식 $x^2-6x\\ge 0$의 해는 $x\\le 0$ 또는 $x\\ge 6$이다.\n연립부등식의 해가 $-1<x\\le 0$이 되려면 부등식 $x^2+px+q<0$의 해를 $\\alpha<x<\\beta$라 할 때 $\\alpha=-1$이고 $0<\\beta\\le 6$이어야 한다.\n$x=-1$이 $x^2+px+q=0$의 근이므로 $1-p+q=0$, 즉 $q=p-1$이다.\n또 $\\alpha+\\beta=-p$에서 $\\beta=1-p$이므로 $0<1-p\\le 6 \\implies -5\\le p<1$이다.\n(i) $0<p<1$이면 $q=p-1<0$이므로 $|p|+|q|=p+(1-p)=1\\ne 9$ (모순)\n(ii) $-5\\le p\\le 0$이면 $q=p-1<0$이므로 $|p|+|q|=-p+(1-p)=1-2p=9 \\implies p=-4$, $q=-5$\n따라서 $p^2+q^2=(-4)^2+(-5)^2=41$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립이차부등식의 해가 주어질 때 다른 근의 범위를 제한하고 절댓값 조건으로 계수를 확정하는 4단계 문항이다.",
    "primaryMethod": "$x=-1$을 근으로 두고 다른 근 $\\beta=1-p$의 범위 $0\\le \\beta\\le 6$을 구한 뒤 $|p|+|q|=9$를 푼다.",
    "decisiveStep": "$-5\\le p\\le 0$에서 $1-2p=9$를 풀어 $p=-4, q=-5$를 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립이차부등식",
      "l4": "연립이차부등식의 해 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 연립이차부등식 미정계수 문항이다."
    },
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "object": [
        {
          "term": "연립부등식",
          "quote": "연립부등식"
        }
      ],
      "condition": [
        {
          "term": "해",
          "quote": "해가 $-1<x\\le 0$"
        }
      ],
      "method": [
        {
          "term": "부등식",
          "quote": "부등식 $x^2+px+q<0$의 해",
          "evidenceType": "IMPLIED",
          "justification": "두 부등식의 해의 교집합 조건으로 근의 범위를 구한다."
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$p^2+q^2$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_GRAPH",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 연속 대칭·평행이동",
    "tags": [
      "도형의이동",
      "대칭이동",
      "평행이동"
    ],
    "content": "좌표평면 위의 도형 $f(x, y)=0$을 $x$축에 대하여 대칭이동한 후, 직선 $y=x$에 대하여 대칭이동하고, 다시 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $4$만큼 평행이동한 도형의 방정식이 $f(ax+by+c, px+qy+r)=0$이다. 단, 이동 후 좌표 $(x,y)$를 이동 전 좌표로 되돌리는 식을 $(ax+by+c,px+qy+r)$라 한다. 이때 $a+b+c+p+q+r$의 값은? [4.6점]",
    "choices": [
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "도형 $f(x, y)=0$을 단계별로 이동하면 다음과 같다.\n1) $x$축에 대하여 대칭이동: $f(x, -y)=0$\n2) 직선 $y=x$에 대하여 대칭이동: $f(y, -x)=0$\n3) $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $4$만큼 평행이동:\n$f(y-4, -(x+2))=0$, 즉 $f(y-4, -x-2)=0$\n따라서 $a=0, b=1, c=-4, p=-1, q=0, r=-2$이므로\n$a+b+c+p+q+r=0+1-4-1+0-2=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동 두 번과 평행이동을 순서대로 도형 방정식에 대입해 계수를 비교하는 3단계 문항이다.",
    "primaryMethod": "$x$축 대칭, $y=x$ 대칭, 평행이동의 역치환을 순서대로 $f(x,y)=0$에 적용한다.",
    "decisiveStep": "최종 식 $f(y-4, -x-2)=0$에서 6개 계수의 합 $-6$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "도형의 연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 도형의 방정식 연속 이동 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "도형",
          "quote": "도형 $f(x, y)=0$"
        }
      ],
      "condition": [
        {
          "term": "대칭이동",
          "quote": "$x$축에 대하여 대칭이동"
        }
      ],
      "method": [
        {
          "term": "평행이동",
          "quote": "평행이동한 도형의 방정식",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$a+b+c+p+q+r$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-058",
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "무게중심의 자취의 길이",
    "tags": [
      "평면좌표",
      "무게중심",
      "자취"
    ],
    "content": "원 $C: x^2+y^2=81$ 위의 정점 $A(0, 9)$와 동점 $B$가 있다. 점 $B$가 제$1$사분면 위의 원 $C$의 사분원에서 움직일 때, 삼각형 $OAB$의 무게중심 $G$가 그리는 도형의 길이는? (단, $O$는 원점이다.) [4.8점]",
    "choices": [
      "$\\dfrac{1}{2}\\pi$",
      "$\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$3\\pi$"
    ],
    "answer": "④",
    "solution": "동점 $B$의 좌표를 $(x_1, y_1)$이라 하면 $x_1^2+y_1^2=81$ ($x_1>0, y_1>0$)이다.\n삼각형 $OAB$의 무게중심 $G(x, y)$의 좌표는\n$x=\\dfrac{0+0+x_1}{3}=\\dfrac{x_1}{3}$, $y=\\dfrac{0+9+y_1}{3}=3+\\dfrac{y_1}{3}$\n따라서 $x_1=3x$, $y_1=3(y-3)$을 $x_1^2+y_1^2=81$에 대입하면\n$9x^2+9(y-3)^2=81 \\implies x^2+(y-3)^2=9$ ($x>0, y>3$)\n이는 중심이 $(0, 3)$이고 반지름의 길이가 $3$인 원의 사분원이므로 구하는 도형의 길이는\n$2\\pi\\cdot 3\\times \\dfrac{1}{4}=\\dfrac{3}{2}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위를 움직이는 동점에 따른 무게중심의 자취 방정식을 유도해 호의 길이를 구하는 3단계 문항이다.",
    "primaryMethod": "무게중심 $G(x,y)$와 $B(x_1,y_1)$의 관계식 $x_1=3x, y_1=3(y-3)$을 원의 방정식에 대입한다.",
    "decisiveStep": "자취가 반지름 $3$인 사분원임을 확인해 호의 길이 $\\dfrac{3}{2}\\pi$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "무게중심이 그리는 자취의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 무게중심 자취 문항이다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "원 $C: x^2+y^2=81$"
        }
      ],
      "condition": [
        {
          "term": "무게중심",
          "quote": "무게중심 $G$"
        }
      ],
      "method": [
        {
          "term": "대입",
          "quote": "$x_1^2+y_1^2=81$에 대입하면",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "길이",
          "quote": "도형의 길이는?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_PARAMETER_BOUND_EXTREMUM",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "절댓값 포함 이차부등식",
    "tags": [
      "이차부등식",
      "절댓값",
      "절대부등식"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $x^2+5|x-a|-a^2\\ge 0$이 성립할 때, 상수 $a$의 최댓값을 $p$라 하자. $4p$의 값은? [4.7점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^2+5|x-a|-a^2$이라 하자.\n(i) $x\\ge a$일 때, $f(x)=x^2+5x-5a-a^2=\\left(x+\\dfrac{5}{2}\\right)^2-\\left(a+\\dfrac{5}{2}\\right)^2$이다.\n$a>-\\dfrac{5}{2}$이면 $x\\ge a$에서 최솟값은 $f(a)=0$이므로 항상 성립하고, $a\\le -\\dfrac{5}{2}$이면 최솟값이 $-\\left(a+\\dfrac{5}{2}\\right)^2\\ge 0$에서 $a=-\\dfrac{5}{2}$일 때만 성립한다.\n(ii) $x<a$일 때, $f(x)=x^2-5x+5a-a^2=\\left(x-\\dfrac{5}{2}\\right)^2-\\left(a-\\dfrac{5}{2}\\right)^2$이다.\n$a\\le \\dfrac{5}{2}$이면 $x<a$에서 $f(x)>f(a)=0$이므로 항상 성립하고, $a>\\dfrac{5}{2}$이면 $x=\\dfrac{5}{2}$에서 $f\\left(\\dfrac{5}{2}\\right)=-\\left(a-\\dfrac{5}{2}\\right)^2<0$이 되어 성립하지 않는다.\n따라서 $-\\dfrac{5}{2}\\le a\\le \\dfrac{5}{2}$이므로 $a$의 최댓값은 $p=\\dfrac{5}{2}$이고, $4p=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x\\ge a$와 $x<a$로 구간을 나누어 축의 위치에 따라 최솟값이 $0$ 이상일 조건을 판정하는 4단계 문항이다.",
    "primaryMethod": "$x\\ge a$와 $x<a$에서 이차함수의 축 $-\\dfrac{5}{2}$, $\\dfrac{5}{2}$와 $a$의 대소를 비교해 최솟값이 $0$ 이상일 $a$의 범위를 구한다.",
    "decisiveStep": "$a>\\dfrac{5}{2}$일 때 $x=\\dfrac{5}{2}$에서 음수가 됨을 보여 $-\\dfrac{5}{2}\\le a\\le \\dfrac{5}{2}$를 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 이차부등식",
      "l4": "항상 성립하는 절댓값 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 절대부등식 절댓값 이차부등식 문항이다."
    },
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE",
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [
      "COND_ALL_REAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "object": [
        {
          "term": "부등식",
          "quote": "부등식 $x^2+5|x-a|-a^2\\ge 0$"
        }
      ],
      "condition": [
        {
          "term": "실수",
          "quote": "모든 실수 $x$에 대하여"
        }
      ],
      "method": [
        {
          "term": "최솟값",
          "quote": "최솟값은 $f(a)=0$",
          "evidenceType": "IMPLIED",
          "justification": "구간별 이차함수의 축 위치에 따라 최솟값을 판정한다."
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$4p$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "원의방정식",
      "직선의방정식",
      "위치관계"
    ],
    "content": "<단답형 1> 원 $(x-1)^2+y^2=5$와 직선 $y=2x+k$가 만나지 않도록 하는 실수 $k$의 값의 범위를 구하시오. [4점]",
    "choices": [],
    "answer": "$k<-7$ 또는 $k>3$",
    "solution": "원의 중심 $(1, 0)$과 직선 $2x-y+k=0$ 사이의 거리가 반지름의 길이 $\\sqrt{5}$보다 커야 하므로\n$\\dfrac{|2(1)-0+k|}{\\sqrt{2^2+(-1)^2}}>\\sqrt{5} \\implies \\dfrac{|k+2|}{\\sqrt{5}}>\\sqrt{5} \\implies |k+2|>5$\n따라서 $k+2<-5$ 또는 $k+2>5$이므로 $k<-7$ 또는 $k>3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 원과 직선이 만나지 않을 조건을 중심-직선 거리 부등식으로 푸는 2단계 단답형 문항이다.",
    "primaryMethod": "중심 $(1,0)$과 직선 $2x-y+k=0$ 사이의 거리가 반지름 $\\sqrt{5}$보다 크다는 부등식을 세운다.",
    "decisiveStep": "$|k+2|>5$를 풀어 $k<-7$ 또는 $k>3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원과 직선이 만나지 않을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 원과 직선의 위치 관계 단답형 문항이다."
    },
    "crossConceptKeys": [
      "CC_DISTANCE_FORMULA"
    ],
    "conditionKeys": [
      "COND_DISJOINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "원 $(x-1)^2+y^2=5$"
        },
        {
          "term": "직선",
          "quote": "직선 $y=2x+k$"
        }
      ],
      "condition": [
        {
          "term": "실수",
          "quote": "실수 $k$의 값의 범위"
        }
      ],
      "method": [
        {
          "term": "거리",
          "quote": "원의 중심 $(1, 0)$과 직선 $2x-y+k=0$ 사이의 거리",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "실수 $k$의 값의 범위를 구하시오."
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "수직인 두 직선의 교점의 자취",
    "tags": [
      "직선의방정식",
      "수직조건",
      "원의방정식"
    ],
    "content": "<단답형 2> 두 직선 $y=m(x-3)+1$, $y=-\\dfrac{1}{m}(x+1)+5$ ($m$은 $0$이 아닌 실수)의 교점을 $P$라 하자. 모든 교점 $P$가 놓이는 원 $C$의 중심이 $(a, b)$이고 반지름의 길이가 $r$일 때, $a+b+r^2$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$12$",
    "solution": "직선 $y=m(x-3)+1$은 $m$의 값에 관계없이 항상 정점 $A(3, 1)$을 지나고,\n직선 $y=-\\dfrac{1}{m}(x+1)+5$는 $m$의 값에 관계없이 항상 정점 $B(-1, 5)$를 지난다.\n두 직선의 기울기의 곱이 $m\\cdot\\left(-\\dfrac{1}{m}\\right)=-1$이므로 두 직선은 서로 수직이다.\n따라서 교점 $P$는 선분 $AB$를 지름의 양 끝점으로 하는 원 $C$ 위에 놓인다.\n원 $C$의 중심 $(a, b)$는 선분 $AB$의 중점이므로 $(a, b)=\\left(\\dfrac{3-1}{2}, \\dfrac{1+5}{2}\\right)=(1, 3)$이고,\n반지름의 길이의 제곱은 $r^2=(3-1)^2+(1-3)^2=8$이다.\n따라서 $a+b+r^2=1+3+8=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 정점과 수직 관계를 파악해 지름 원주각 성질로 교점의 자취인 원의 중심과 반지름을 구하는 3단계 단답형 문항이다.",
    "primaryMethod": "두 직선이 각각 정점 $(3,1), (-1,5)$를 지나며 수직임을 이용해 선분 $AB$를 지름으로 하는 원을 구한다.",
    "decisiveStep": "중심 $(1,3)$과 반지름 제곱 $r^2=8$을 구해 $a+b+r^2=12$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수직인 두 직선의 교점의 자취"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 수직 두 직선의 교점 자취 단답형 문항이다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [
      "COND_PERPENDICULAR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "원 $C$"
        }
      ],
      "condition": [
        {
          "term": "교점",
          "quote": "교점을 $P$"
        }
      ],
      "method": [
        {
          "term": "지름",
          "quote": "선분 $AB$를 지름의 양 끝점",
          "evidenceType": "IMPLIED",
          "justification": "정점을 지나는 두 수직 직선의 교점은 지름에 대한 원주각 성질로 원 위에 놓인다."
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$a+b+r^2$의 값을 구하시오."
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048",
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "두 이차함수의 최댓값 함수와 부등식",
    "tags": [
      "이차부등식",
      "이차함수",
      "대칭축"
    ],
    "content": "<단답형 3> 최고차항의 계수가 $a$인 이차함수 $f(x)$와 이차함수 $g(x)=-x^2+2x+b$에 대하여 함수 $h(x)=\\begin{cases}f(x)&(f(x)\\ge g(x))\\\\g(x)&(f(x)<g(x))\\end{cases}$가 다음 조건을 만족시킨다.\n\n(가) 모든 실수 $x$에 대하여 $f(6-x)=f(x)$이다.\n(나) 부등식 $h(x)\\le 7$의 해는 $\\dfrac{5}{2}\\le x\\le \\dfrac{7}{2}$이다.\n\n모든 실수 $x$에 대하여 부등식 $f(x)\\ge 0$이 성립하도록 하는 실수 $a$, $b$에 대하여 $a+b$의 최댓값을 구하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{145}{4}$",
    "solution": "$h(x)\\le 7$은 $f(x)\\le 7$과 $g(x)\\le 7$을 동시에 만족시키는 범위이다.\n조건 (가)에서 $f(x)$의 그래프는 $x=3$에 대하여 대칭이다. 모든 실수 $x$에서 $f(x)\\ge0$이므로 $a>0$이다.\n$g$는 $x\\ge1$에서 감소하고 $g(5/2)\\le7$이므로 $x\\ge5/2$에서 항상 $g(x)\\le7$이다. 따라서 $x=7/2$가 $f(x)\\le7$의 오른쪽 끝이고, 연속성으로 $f(7/2)=7$이다. 대칭성에 의해 $f(5/2)=7$이다. $f(x)=a(x-3)^2+c$로 두면\n$f\\left(\\dfrac{5}{2}\\right)=\\dfrac{a}{4}+c=7 \\implies c=7-\\dfrac{a}{4}$\n모든 실수 $x$에 대하여 $f(x)\\ge 0$이어야 하므로 꼭짓점의 $y$좌표 $c\\ge 0$, 즉 $7-\\dfrac{a}{4}\\ge 0$에서 $0<a\\le 28$이다.\n한편 $g(x)=-(x-1)^2+b+1$은 $x\\ge 1$에서 감소하므로 $\\dfrac{5}{2}\\le x\\le \\dfrac{7}{2}$에서 $g(x)\\le 7$이 성립하려면\n$g\\left(\\dfrac{5}{2}\\right)=-\\dfrac{25}{4}+5+b\\le 7 \\implies b-\\dfrac{5}{4}\\le 7 \\implies b\\le \\dfrac{33}{4}$\n따라서 $a+b$의 최댓값은 $28+\\dfrac{33}{4}=\\dfrac{145}{4}$이다. 실제로 $a=28$, $c=0$, $b=33/4$이면 $f(x)le7$의 해가 $[5/2,7/2]$이고 이 구간 전체에서 $g(x)le7$이므로 등호가 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$h(x)=\\max(f,g)$ 부등식의 해를 두 함수의 교집합으로 해석해 $a,b$의 상한을 동시에 구하는 5단계 심화 단답형 문항이다.",
    "primaryMethod": "$h(x)\\le 7$을 $f(x)\\le 7$과 $g(x)\\le 7$의 연립으로 해석해 $c=7-\\dfrac{a}{4}\\ge 0$과 $g\\left(\\dfrac{5}{2}\\right)\\le 7$을 세운다.",
    "decisiveStep": "$a\\le 28$과 $b\\le \\dfrac{33}{4}$을 각각 확정해 $a+b$의 최댓값 $\\dfrac{145}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식과 이차함수",
      "l4": "최댓값 함수의 부등식 해와 미정계수 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 최댓값 함수 이차부등식 심화 단답형 문항이다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [
      "COND_ALL_REAL",
      "COND_SYMMETRY"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "object": [
        {
          "term": "이차함수",
          "quote": "이차함수 $f(x)$"
        }
      ],
      "condition": [
        {
          "term": "해",
          "quote": "부등식 $h(x)\\le 7$의 해"
        }
      ],
      "method": [
        {
          "term": "꼭짓점",
          "quote": "꼭짓점의 $y$좌표 $c\\ge 0$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "최댓값",
          "quote": "$a+b$의 최댓값을 구하시오."
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-065",
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "원의 대칭 직선과 내접원",
    "tags": [
      "원의방정식",
      "대칭이동",
      "점과직선사이의거리"
    ],
    "content": "<서술형 1> 반지름의 길이가 $4$인 원이 있다. 이 원의 넓이를 이등분하고 $y$축에 평행한 직선이 원과 만나는 두 점을 $y$좌표가 큰 순서대로 각각 $A$, $B$라 하자. 원 위의 한 점 $C(6, 4)$에 대하여 삼각형 $ABC$의 넓이가 $16$일 때, 직선 $AC$와 직선 $AC$를 $x$축, $y$축, 원점에 대하여 각각 대칭이동한 네 직선으로 둘러싸인 도형에 내접하는 원의 넓이를 구하시오. (단, 점 $A$는 점 $C$보다 왼쪽에 있다.) [10점]",
    "choices": [],
    "answer": "$50\\pi$",
    "solution": "원의 넓이를 이등분하고 $y$축에 평행한 직선은 원의 중심을 지나므로 선분 $AB$는 원의 지름이고 $\\overline{AB}=8$이다.\n점 $C(6, 4)$에서 직선 $AB$까지의 거리를 $d$라 하면 삼각형 $ABC$의 넓이가 $16$이므로\n$\\dfrac{1}{2}\\times 8\\times d=16 \\implies d=4$\n점 $A$가 점 $C(6, 4)$보다 왼쪽에 있으므로 직선 $AB$의 방정식은 $x=6-4=2$이다.\n원의 중심의 좌표를 $(2, y_0)$이라 하면 점 $C(6, 4)$가 반지름의 길이가 $4$인 원 위의 점이므로\n$(6-2)^2+(4-y_0)^2=16 \\implies 16+(4-y_0)^2=16 \\implies y_0=4$\n따라서 원의 중심은 $(2, 4)$이고 점 $A$의 좌표는 $(2, 4+4)=(2, 8)$이다.\n두 점 $A(2, 8)$, $C(6, 4)$를 지나는 직선 $AC$의 기울기는 $\\dfrac{4-8}{6-2}=-1$이므로 방정식은\n$y-8=-(x-2) \\implies x+y-10=0$\n직선 $AC$와 이를 $x$축, $y$축, 원점에 대하여 각각 대칭이동한 네 직선으로 둘러싸인 도형은 원점에 대하여 대칭인 마름모이므로 내접하는 원의 중심은 원점 $(0, 0)$이다.\n원점 $(0, 0)$에서 직선 $x+y-10=0$까지의 거리가 내접원의 반지름의 길이 $R$이므로\n$R=\\dfrac{|-10|}{\\sqrt{1^2+1^2}}=5\\sqrt{2}$\n따라서 구하는 내접원의 넓이는 $\\pi R^2=50\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 조건으로 지름의 위치와 원의 중심을 역산한 뒤 대칭 마름모의 내접원 넓이까지 연결하는 5단계 심화 서술형 문항이다.",
    "primaryMethod": "지름 길이 $8$과 넓이 $16$으로 직선 $AB: x=2$ 및 중심 $(2,4)$를 역산하고, 마름모 내접원의 반지름을 원점과 직선 $AC$ 사이 거리로 구한다.",
    "decisiveStep": "직선 $AC: x+y-10=0$과 원점 사이의 거리 $R=5\\sqrt{2}$를 구해 넓이 $50\\pi$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "원의 지름·대칭 마름모와 내접원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 원의 지름 역산과 대칭 마름모 내접원 심화 서술형 문항이다."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION",
      "CC_REFLECTION"
    ],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "내접하는 원의 넓이"
        }
      ],
      "condition": [
        {
          "term": "넓이",
          "quote": "삼각형 $ABC$의 넓이가 $16$"
        }
      ],
      "method": [
        {
          "term": "지름",
          "quote": "선분 $AB$는 원의 지름",
          "evidenceType": "IMPLIED",
          "justification": "원의 넓이를 이등분하는 현은 지름이다."
        }
      ],
      "goal": [
        {
          "term": "넓이",
          "quote": "내접하는 원의 넓이를 구하시오."
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-10-EQUATION_APPLICATION",
    "category": "세 직선으로 둘러싸인 삼각형의 넓이와 정수론",
    "tags": [
      "직선의방정식",
      "삼각형의넓이",
      "서로소"
    ],
    "content": "<서술형 2> 서로소인 두 자연수 $a$, $b$ ($1<a<b$)에 대하여 세 직선 $l: ax+by=a^2+b^2$, $m: y=\\dfrac{b}{a}x$, $n: y=\\dfrac{b-a}{a+b}x$로 둘러싸인 삼각형의 넓이가 $130$ 이하의 자연수가 되도록 하는 순서쌍 $(a, b)$의 개수를 구하시오. [10점]",
    "choices": [],
    "answer": "$13$",
    "solution": "두 직선 $m$, $n$의 교점은 원점 $O(0, 0)$이다.\n직선 $l: ax+by=a^2+b^2$과 직선 $m: y=\\dfrac{b}{a}x$를 연립하면\n$ax+b\\left(\\dfrac{b}{a}x\\right)=a^2+b^2 \\implies \\dfrac{a^2+b^2}{a}x=a^2+b^2 \\implies x=a$, $y=b$\n따라서 교점의 좌표는 $P(a, b)$이다.\n또 직선 $l$과 직선 $n: y=\\dfrac{b-a}{a+b}x$를 연립하면\n$ax+b\\left(\\dfrac{b-a}{a+b}x\\right)=a^2+b^2 \\implies \\dfrac{a^2+b^2}{a+b}x=a^2+b^2 \\implies x=a+b$, $y=b-a$\n따라서 교점의 좌표는 $Q(a+b, b-a)$이다.\n한편 직선 $l$의 기울기는 $-\\dfrac{a}{b}$, 직선 $m$의 기울기는 $\\dfrac{b}{a}$이므로 두 직선 $l$, $m$은 서로 수직이다.\n$\\overline{OP}=\\sqrt{a^2+b^2}$, $\\overline{PQ}=\\sqrt{((a+b)-a)^2+((b-a)-b)^2}=\\sqrt{b^2+a^2}$이므로 삼각형 $OPQ$의 넓이는\n$\\dfrac{1}{2}\\overline{OP}\\cdot\\overline{PQ}=\\dfrac{a^2+b^2}{2}$\n넓이가 $130$ 이하의 자연수이려면 $a^2+b^2$이 $260$ 이하의 짝수여야 하고, $a, b$가 서로소이므로 $a, b$는 모두 홀수여야 한다.\n$1<a<b$인 서로소인 홀수 순서쌍 $(a, b)$를 찾으면:\n- $a=3$: $b\\in\\{5, 7, 11, 13\\}$ ($4$개, $3^2+17^2>260$)\n- $a=5$: $b\\in\\{7, 9, 11, 13\\}$ ($4$개, $5^2+17^2>260$)\n- $a=7$: $b\\in\\{9, 11, 13\\}$ ($3$개, $7^2+15^2=274>260$)\n- $a=9$: $b\\in\\{11, 13\\}$ ($2$개, $9^2+13^2=250\\le 260$, $11^2+13^2=290>260$)\n따라서 구하는 순서쌍 $(a, b)$의 개수는 $4+4+3+2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 및 좌표 조건 서술 문항으로 별도 도형 렌더링이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 대수 및 좌표 계산 중심 풀이로 별도 도형 렌더링이 필요하지 않다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 직선의 교점을 구하고 직교성을 이용해 넓이를 $\\dfrac{a^2+b^2}{2}$로 정리한 뒤 홀수·서로소 조건으로 순서쌍을 세는 4단계 심화 서술형 문항이다.",
    "primaryMethod": "세 교점 $O(0,0), P(a,b), Q(a+b,b-a)$와 $OP\\perp PQ$에서 넓이 $\\dfrac{a^2+b^2}{2}\\le 130$을 유도해 서로소인 홀수 쌍을 센다.",
    "decisiveStep": "넓이 식 $\\dfrac{a^2+b^2}{2}$가 자연수이려면 서로소인 두 수 $a,b$가 모두 홀수여야 함을 밝힌다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "세 직선으로 둘러싸인 도형의 넓이",
      "l4": "직선의 교점 넓이와 정수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 세 직선 넓이 공식화와 정수론 결합 심화 서술형 문항이다."
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_COPRIME",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "삼각형",
          "quote": "삼각형의 넓이"
        }
      ],
      "condition": [
        {
          "term": "자연수",
          "quote": "서로소인 두 자연수 $a$, $b$"
        }
      ],
      "method": [
        {
          "term": "교점",
          "quote": "교점의 좌표는 $P(a, b)$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "개수",
          "quote": "순서쌍 $(a, b)$의 개수를 구하시오."
        }
      ]
    },
    "hold": ""
  }
];
