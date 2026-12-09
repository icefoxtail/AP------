/* 2021학년도 금당고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_금당고_1학기_기말_고1_유사";
window.examDisplayTitle = "21_금당고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "21_금당고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/21_금당고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-12-05"
};

window.questionBank = [
  {
    "id": 1,
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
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
    "category": "절댓값 일차부등식",
    "tags": [
      "절댓값",
      "일차부등식",
      "구간비교"
    ],
    "content": "부등식 $|2x-a|\\le b$의 해가 $-1\\le x\\le 5$일 때, 상수 $a$, $b$에 대하여 $b-a$의 값은? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$|2x-a|\\le b$에서 $-b\\le 2x-a\\le b$이므로 $a-b\\le 2x\\le a+b$, 즉 $\\dfrac{a-b}{2}\\le x\\le \\dfrac{a+b}{2}$이다.\n주어진 해가 $-1\\le x\\le 5$이므로 $\\dfrac{a-b}{2}=-1$, $\\dfrac{a+b}{2}=5$에서\n$a-b=-2$, $a+b=10$\n두 식을 연립하여 풀면 $a=4$, $b=6$이므로 $b-a=6-4=2$이다.",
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
    "difficultyReason": "$x$의 계수가 $2$인 절댓값 일차부등식을 풀어 해의 양 끝값과 연립하는 1단계 문항이다.",
    "primaryMethod": "절댓값 부등식 $|2x-a|\\le b$를 $\\dfrac{a-b}{2}\\le x\\le \\dfrac{a+b}{2}$로 정리해 양 끝점을 연립한다.",
    "decisiveStep": "$a-b=-2$와 $a+b=10$을 연립해 $a=4$, $b=6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 일차부등식",
      "l4": "해의 구간을 이용한 미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 기본 절댓값 부등식 미정계수 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "object": [
        {
          "term": "부등식",
          "quote": "부등식 $|2x-a|\\le b$"
        }
      ],
      "condition": [
        {
          "term": "해",
          "quote": "해가 $-1\\le x\\le 5$"
        }
      ],
      "method": [
        {
          "term": "절댓값",
          "quote": "$|2x-a|\\le b$에서 $-b\\le 2x-a\\le b$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$b-a$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 2,
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "연립이차방정식",
    "tags": [
      "연립방정식",
      "대입법",
      "부호조건"
    ],
    "content": "연립방정식 $\\begin{cases}2x-y=5\\\\x^2+y^2=10\\end{cases}$의 해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha-2\\beta$의 값은? (단, $\\alpha\\beta<0$) [3.6점]",
    "choices": [
      "$-5$",
      "$-1$",
      "$1$",
      "$5$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$2x-y=5$에서 $y=2x-5$를 $x^2+y^2=10$에 대입하면\n$x^2+(2x-5)^2=10$\n$5x^2-20x+15=0$, $x^2-4x+3=0$\n$(x-1)(x-3)=0$이므로 $x=1$ 또는 $x=3$이다.\n(i) $x=1$이면 $y=-3$이므로 $\\alpha\\beta=-3<0$\n(ii) $x=3$이면 $y=1$이므로 $\\alpha\\beta=3>0$\n조건 $\\alpha\\beta<0$에 의해 $\\alpha=1$, $\\beta=-3$이므로 $\\alpha-2\\beta=1-2(-3)=7$이다.",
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
    "difficultyReason": "일차식을 원의 형태의 이차식에 대입해 인수분해한 뒤 부호 조건으로 해를 선택하는 2단계 문항이다.",
    "primaryMethod": "일차식 $y=2x-5$를 이차식 $x^2+y^2=10$에 대입해 얻은 이차방정식 $x^2-4x+3=0$을 푼다.",
    "decisiveStep": "두 해 $(1,-3)$과 $(3,1)$ 중 $\\alpha\\beta<0$을 만족하는 $(1,-3)$을 택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "일차식과 이차식의 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 일차식 대입형 연립이차방정식 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "연립방정식",
          "quote": "연립방정식"
        }
      ],
      "condition": [
        {
          "term": "해",
          "quote": "해를 $x=\\alpha$, $y=\\beta$"
        }
      ],
      "method": [
        {
          "term": "대입",
          "quote": "$y=2x-5$를 $x^2+y^2=10$에 대입하면",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$\\alpha-2\\beta$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 3,
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_DISTANCE_UNKNOWN",
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "category": "두 점 사이의 거리",
    "tags": [
      "평면좌표",
      "두점사이의거리"
    ],
    "content": "두 점 $A(a, 2)$, $B(a+3, 2a)$ 사이의 거리가 $5$일 때, 양수 $a$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 점 $A(a,2)$, $B(a+3,2a)$ 사이의 거리가 $5$이므로\n$\\sqrt{(a+3-a)^2+(2a-2)^2}=5$\n$9+(2a-2)^2=25$\n$(2a-2)^2=16$에서 $2a-2=\\pm 4$이므로 $a=3$ 또는 $a=-1$이다.\n$a>0$이므로 $a=3$이다.",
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
    "difficultyReason": "두 점의 좌표에 모두 미지수가 포함되지만 $x$좌표 차가 상수로 소거되어 바로 풀리는 1단계 문항이다.",
    "primaryMethod": "두 점 사이의 거리 공식을 적용해 $(2a-2)^2=16$을 세운다.",
    "decisiveStep": "$2a-2=\\pm 4$에서 양수 조건 $a>0$으로 $a=3$을 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "좌표에 미지수가 포함된 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 평면좌표 거리 공식 기본 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SIGN"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "object": [
        {
          "term": "점",
          "quote": "두 점 $A(a, 2)$, $B(a+3, 2a)$"
        }
      ],
      "condition": [
        {
          "term": "거리",
          "quote": "사이의 거리가 $5$"
        }
      ],
      "method": [
        {
          "term": "거리",
          "quote": "두 점 $A(a,2)$, $B(a+3,2a)$ 사이의 거리",
          "evidenceType": "IMPLIED",
          "justification": "거리 공식을 제곱하여 방정식을 세운다."
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "양수 $a$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 4,
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-058",
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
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
    "category": "삼각형의 무게중심",
    "tags": [
      "평면좌표",
      "무게중심",
      "중점"
    ],
    "content": "좌표평면 위의 세 점 $A(-2, 4)$, $B(4, -3)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심의 좌표가 $(2, 2)$일 때, 선분 $BC$의 중점의 좌표를 $(p, q)$라 하자. $p+q$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "삼각형 $ABC$의 무게중심의 좌표가 $(2, 2)$이므로\n$\\dfrac{-2+4+a}{3}=2 \\implies a=4$\n$\\dfrac{4-3+b}{3}=2 \\implies b=5$\n따라서 $C(4, 5)$이고, 선분 $BC$의 중점의 좌표는\n$\\left(\\dfrac{4+4}{2}, \\dfrac{-3+5}{2}\\right)=(4, 1)$\n이므로 $p=4$, $q=1$에서 $p+q=5$이다.",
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
    "difficultyReason": "무게중심 공식으로 꼭짓점 $C$를 구한 뒤 선분 $BC$의 중점까지 이어 구하는 2단계 문항이다.",
    "primaryMethod": "무게중심 좌표 공식으로 $C(4,5)$를 먼저 구하고 선분 $BC$의 중점 좌표를 계산한다.",
    "decisiveStep": "$a=4$, $b=5$를 구한 뒤 중점 $(4,1)$의 두 좌표 합을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "무게중심과 중점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 무게중심과 선분의 중점 결합 문항이다."
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "삼각형",
          "quote": "삼각형 $ABC$"
        }
      ],
      "condition": [
        {
          "term": "무게중심",
          "quote": "무게중심의 좌표가 $(2, 2)$"
        }
      ],
      "method": [
        {
          "term": "중점",
          "quote": "선분 $BC$의 중점의 좌표",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$p+q$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 5,
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERPENDICULAR",
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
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
      "수직조건"
    ],
    "content": "점 $(2, -1)$을 지나고 직선 $x+3y-6=0$에 수직인 직선의 방정식이 $y=mx+n$일 때, 상수 $m$, $n$에 대하여 $m+n$의 값은? [3.6점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "④",
    "solution": "직선 $x+3y-6=0$, 즉 $y=-\\dfrac{1}{3}x+2$의 기울기가 $-\\dfrac{1}{3}$이므로 이에 수직인 직선의 기울기 $m$은\n$-\\dfrac{1}{3}\\cdot m=-1 \\implies m=3$\n기울기가 $3$이고 점 $(2, -1)$을 지나는 직선의 방정식은\n$y=3(x-2)-1=3x-7$\n따라서 $m=3$, $n=-7$이므로 $m+n=3+(-7)=-4$이다.",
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
    "difficultyReason": "주어진 직선의 기울기로 수직인 직선의 기울기를 구하고 한 점을 대입하는 2단계 문항이다.",
    "primaryMethod": "두 직선의 수직 조건(기울기의 곱이 $-1$)으로 기울기 $m=3$을 구한다.",
    "decisiveStep": "$y=3(x-2)-1$을 전개해 $m+n=-4$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수직인 직선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 수직 조건 기반 직선의 방정식 문항이다."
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
          "quote": "직선 $x+3y-6=0$"
        }
      ],
      "condition": [
        {
          "term": "좌표",
          "quote": "점 $(2, -1)$"
        }
      ],
      "method": [
        {
          "term": "기울기",
          "quote": "기울기가 $-\\dfrac{1}{3}$이므로",
          "evidenceType": "IMPLIED",
          "justification": "기울기 곱이 -1임을 이용한다."
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$m+n$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_DIAMETER_ENDPOINTS",
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "원의방정식",
      "지름의양끝점"
    ],
    "content": "두 점 $A(-3, 2)$, $B(5, -4)$를 지름의 양 끝점으로 하는 원의 방정식은? [3.6점]",
    "choices": [
      "$(x-1)^2+(y+1)^2=25$",
      "$(x+1)^2+(y-1)^2=25$",
      "$(x-1)^2+(y+1)^2=5$",
      "$(x-2)^2+(y+2)^2=25$",
      "$(x-1)^2+(y-1)^2=25$"
    ],
    "answer": "①",
    "solution": "원의 중심은 선분 $AB$의 중점이므로\n$\\left(\\dfrac{-3+5}{2}, \\dfrac{2-4}{2}\\right)=(1, -1)$\n반지름의 길이 $r$은 중심 $(1, -1)$과 점 $B(5, -4)$ 사이의 거리이므로\n$r=\\sqrt{(5-1)^2+(-4+1)^2}=\\sqrt{16+9}=5$\n따라서 구하는 원의 방정식은 $(x-1)^2+(y+1)^2=25$이다.",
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
    "difficultyReason": "지름의 양 끝점에서 중점으로 중심을, 거리 공식으로 반지름을 구하는 2단계 문항이다.",
    "primaryMethod": "선분 $AB$의 중점으로 원의 중심 $(1,-1)$을 구하고 중심과 끝점 사이 거리로 반지름을 구한다.",
    "decisiveStep": "$r^2=25$를 구해 표준형 $(x-1)^2+(y+1)^2=25$를 완성한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름의 양 끝점이 주어진 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 지름의 양 끝점 원의 방정식 문항이다."
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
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
          "term": "지름",
          "quote": "지름의 양 끝점"
        }
      ],
      "method": [
        {
          "term": "중점",
          "quote": "선분 $AB$의 중점",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "방정식",
          "quote": "원의 방정식은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 7,
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_POINT",
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "평행이동",
      "대칭이동"
    ],
    "content": "점 $P(a, -2)$를 $x$축의 방향으로 $3$만큼 평행이동한 후 직선 $y=x$에 대하여 대칭이동한 점 $P'$이 직선 $x+2y=6$ 위에 있을 때, 상수 $a$의 값은? [3.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "점 $P(a, -2)$를 $x$축의 방향으로 $3$만큼 평행이동한 점의 좌표는 $(a+3, -2)$이다.\n이 점을 직선 $y=x$에 대하여 대칭이동한 점 $P'$의 좌표는 $(-2, a+3)$이다.\n점 $P'(-2, a+3)$이 직선 $x+2y=6$ 위에 있으므로\n$-2+2(a+3)=6 \\implies 2a+4=6 \\implies a=1$이다.",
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
    "difficultyReason": "평행이동과 $y=x$ 대칭이동을 순서대로 적용한 뒤 직선 위에 대입하는 2단계 문항이다.",
    "primaryMethod": "점 $P(a,-2)$에 $x$축 방향 $+3$ 평행이동과 $y=x$ 대칭이동을 차례로 적용한다.",
    "decisiveStep": "이동된 점 $P'(-2, a+3)$을 직선 $x+2y=6$에 대입해 $a=1$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "점의 평행이동과 대칭이동",
      "l4": "연속 이동 후 직선 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 평행이동+대칭이동 결합 문항이다."
    },
    "crossConceptKeys": [
      "CC_LINE_EVALUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "점",
          "quote": "점 $P(a, -2)$"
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
          "term": "평행이동",
          "quote": "$x$축의 방향으로 $3$만큼 평행이동",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "상수 $a$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_PARALLEL_LINES",
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "평행한 두 직선 사이의 거리",
    "tags": [
      "직선의방정식",
      "평행선사이의거리"
    ],
    "content": "평행한 두 직선 $3x-4y+2=0$, $6x-8y+k=0$ 사이의 거리가 $2$가 되도록 하는 모든 실수 $k$의 값의 합은? [3.8점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "①",
    "solution": "직선 $3x-4y+2=0$의 양변에 $2$를 곱하면 $6x-8y+4=0$이다.\n평행한 두 직선 $6x-8y+4=0$과 $6x-8y+k=0$ 사이의 거리가 $2$이므로\n$\\dfrac{|k-4|}{\\sqrt{6^2+(-8)^2}}=2 \\implies \\dfrac{|k-4|}{10}=2 \\implies |k-4|=20$\n따라서 $k=24$ 또는 $k=-16$이므로 모든 실수 $k$의 값의 합은 $24+(-16)=8$이다.",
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
    "difficultyReason": "$x,y$의 계수를 맞춘 뒤 평행선 사이의 거리 공식을 적용해 두 $k$의 합을 구하는 2단계 문항이다.",
    "primaryMethod": "두 직선의 $x,y$ 계수를 $6x-8y$로 맞춘 뒤 평행한 두 직선 사이의 거리 공식을 사용한다.",
    "decisiveStep": "$\\dfrac{|k-4|}{10}=2$에서 $k=24, -16$을 구해 합 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "평행한 두 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 계수 정렬 포함 평행선 거리 문항이다."
    },
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "직선",
          "quote": "평행한 두 직선 $3x-4y+2=0$, $6x-8y+k=0$"
        }
      ],
      "condition": [
        {
          "term": "거리",
          "quote": "사이의 거리가 $2$"
        }
      ],
      "method": [
        {
          "term": "평행",
          "quote": "평행한 두 직선 $6x-8y+4=0$과 $6x-8y+k=0$ 사이의 거리",
          "evidenceType": "IMPLIED",
          "justification": "계수를 통일한 후 거리 공식을 적용한다."
        }
      ],
      "goal": [
        {
          "term": "합",
          "quote": "모든 실수 $k$의 값의 합은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 9,
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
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
    "category": "직각삼각형의 조건과 넓이",
    "tags": [
      "평면좌표",
      "직각삼각형",
      "수직조건"
    ],
    "content": "세 점 $A(1, 2)$, $B(k, 5)$, $C(4, -2)$를 꼭짓점으로 하는 삼각형 $ABC$가 $\\angle A=90^\\circ$인 직각삼각형일 때, 삼각형 $ABC$의 넓이는? [3.8점]",
    "choices": [
      "$10$",
      "$\\dfrac{25}{2}$",
      "$15$",
      "$\\dfrac{35}{2}$",
      "$25$"
    ],
    "answer": "②",
    "solution": "$\\angle A=90^\\circ$이므로 두 직선 $AB$와 $AC$는 서로 수직이다.\n직선 $AC$의 기울기는 $\\dfrac{-2-2}{4-1}=-\\dfrac{4}{3}$이므로 직선 $AB$의 기울기는 $\\dfrac{3}{4}$이다.\n따라서 $\\dfrac{5-2}{k-1}=\\dfrac{3}{4}$에서 $k-1=4$, 즉 $k=5$이다.\n이때 $\\overline{AB}=\\sqrt{(5-1)^2+(5-2)^2}=5$, $\\overline{AC}=\\sqrt{(4-1)^2+(-2-2)^2}=5$이므로\n삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}\\times 5\\times 5=\\dfrac{25}{2}$이다.",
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
    "difficultyReason": "수직 조건으로 $k$를 먼저 확정하고 두 변의 길이를 구해 넓이까지 계산하는 3단계 문항이다.",
    "primaryMethod": "$\\angle A=90^\\circ$에서 직선 $AB$와 $AC$의 기울기 곱이 $-1$임을 이용해 $k$를 구한다.",
    "decisiveStep": "$k=5$를 구한 뒤 $\\overline{AB}=5$, $\\overline{AC}=5$로부터 넓이 $\\dfrac{25}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "직각삼각형의 조건과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 직각삼각형 수직 조건+넓이 문항이다."
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_PARALLEL"
    ],
    "conditionKeys": [
      "COND_RIGHT_TRIANGLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "삼각형",
          "quote": "삼각형 $ABC$"
        }
      ],
      "condition": [
        {
          "term": "직각삼각형",
          "quote": "$\\angle A=90^\\circ$인 직각삼각형"
        }
      ],
      "method": [
        {
          "term": "기울기",
          "quote": "직선 $AC$의 기울기",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "넓이",
          "quote": "삼각형 $ABC$의 넓이는?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 10,
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "정점을 지나는 직선과 대칭이동",
    "tags": [
      "항등식",
      "정점",
      "대칭이동"
    ],
    "content": "직선 $(2k+1)x+(k-3)y-7k=0$을 직선 $y=x$에 대하여 대칭이동한 직선이 실수 $k$의 값에 관계없이 항상 점 $P(a, b)$를 지날 때, $\\overline{OP}^2$의 값은? (단, $O$는 원점이다.) [4.0점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "직선 $(2k+1)x+(k-3)y-7k=0$을 $k$에 대하여 정리하면\n$(2x+y-7)k+(x-3y)=0$\n실수 $k$의 값에 관계없이 항상 지나는 점은 연립방정식 $\\begin{cases}2x+y-7=0\\\\x-3y=0\\end{cases}$의 해이다.\n$x=3y$를 대입하면 $7y=7$에서 $y=1$, $x=3$이므로 대칭이동 전의 정점은 $(3, 1)$이다.\n이를 직선 $y=x$에 대하여 대칭이동하면 정점 $P$의 좌표는 $(1, 3)$이므로\n$\\overline{OP}^2=1^2+3^2=10$이다.",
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
    "difficultyReason": "$k$에 대한 항등식으로 정점을 구한 뒤 $y=x$ 대칭이동과 원점까지의 거리 제곱을 구하는 3단계 문항이다.",
    "primaryMethod": "식을 $k$에 대해 정리해 연립방정식으로 정점 $(3,1)$을 구하고 직선 $y=x$에 대칭이동한다.",
    "decisiveStep": "대칭이동한 정점 $P(1,3)$에서 $\\overline{OP}^2=10$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "직선의 대칭이동",
      "l4": "항등식 정점과 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 정점 직선과 $y=x$ 대칭이동 결합 문항이다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_FIXED_POINT",
      "CC_COORDINATE_METRIC"
    ],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "직선",
          "quote": "직선 $(2k+1)x+(k-3)y-7k=0$"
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
          "term": "연립방정식",
          "quote": "연립방정식 $\\begin{cases}2x+y-7=0\\\\x-3y=0\\end{cases}$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$\\overline{OP}^2$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 11,
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "연립일차부등식의 활용",
    "tags": [
      "일차부등식",
      "문장제",
      "의자문제"
    ],
    "content": "학생들이 강당의 긴 의자에 앉는데, 한 의자에 $5$명씩 앉으면 학생이 $12$명 남고, 한 의자에 $7$명씩 앉으면 마지막 의자에는 $1$명 이상 $5$명 이하가 앉고 빈 의자가 $2$개 남는다고 한다. 이때 가능한 의자의 개수의 최댓값과 최솟값의 합은? [4.2점]",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "④",
    "solution": "의자의 개수를 $x$라 하면 전체 학생 수는 $5x+12$명이다.\n한 의자에 $7$명씩 앉을 때 빈 의자가 $2$개 남고 마지막 의자에 $1$명 이상 $5$명 이하가 앉으므로, $7$명이 꽉 찬 의자는 $(x-3)$개이다.\n따라서 부등식\n$7(x-3)+1\\le 5x+12\\le 7(x-3)+5$\n즉 $7x-20\\le 5x+12\\le 7x-16$이 성립한다.\n왼쪽 부등식에서 $2x\\le 32 \\implies x\\le 16$, 오른쪽 부등식에서 $28\\le 2x \\implies x\\ge 14$이므로\n$14\\le x\\le 16$이다.\n따라서 최댓값 $16$과 최솟값 $14$의 합은 $16+14=30$이다.",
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
    "difficultyReason": "빈 의자 수와 마지막 의자 인원 범위를 부등식으로 정확히 모델링해 최댓값과 최솟값의 합을 구하는 3단계 문항이다.",
    "primaryMethod": "의자 수 $x$에 대해 전체 학생 수 $5x+12$를 $7(x-3)+1$과 $7(x-3)+5$ 사이의 연립부등식으로 세운다.",
    "decisiveStep": "부등식을 풀어 $14\\le x\\le 16$을 얻고 최댓값과 최솟값의 합 $30$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "의자와 학생 수 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 의자·학생 수 연립일차부등식 활용 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "부등식",
          "quote": "따라서 부등식"
        }
      ],
      "condition": [
        {
          "term": "부등식",
          "quote": "$7(x-3)+1\\le 5x+12\\le 7(x-3)+5$"
        }
      ],
      "method": [
        {
          "term": "최댓값",
          "quote": "최댓값 $16$과 최솟값 $14$",
          "evidenceType": "IMPLIED",
          "justification": "연립부등식 해의 정수 범위 양 끝값을 구한다."
        }
      ],
      "goal": [
        {
          "term": "합",
          "quote": "최댓값과 최솟값의 합은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT",
    "rpmPrimaryRecordId": "H1-RPM-070",
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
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
    "category": "원의 접선과 삼각형의 넓이",
    "tags": [
      "원의방정식",
      "접선",
      "최댓값"
    ],
    "content": "원 $x^2+y^2=25$ 위의 점 $P(3, 4)$에서의 접선이 $y$축과 만나는 점을 $A$라 하고, 점 $A$에서 가장 먼 원 위의 점을 $B$라 할 때, 삼각형 $ABP$의 넓이는? [4.0점]",
    "choices": [
      "$\\dfrac{105}{8}$",
      "$\\dfrac{115}{8}$",
      "$\\dfrac{125}{8}$",
      "$\\dfrac{65}{4}$",
      "$\\dfrac{135}{8}$"
    ],
    "answer": "⑤",
    "solution": "원 $x^2+y^2=25$ 위의 점 $P(3, 4)$에서의 접선의 방정식은\n$3x+4y=25$\n이 직선이 $y$축과 만나는 점 $A$의 좌표는 $\\left(0, \\dfrac{25}{4}\\right)$이다.\n점 $A$가 양의 $y$축 위에 있으므로 원점에서 점 $A$를 지나는 직선이 원과 만나는 점 중 $A$에서 가장 먼 점 $B$의 좌표는 $(0, -5)$이다.\n선분 $AB$의 길이는 $\\dfrac{25}{4}-(-5)=\\dfrac{45}{4}$이고, 점 $P(3, 4)$에서 $y$축까지의 거리는 $3$이므로\n삼각형 $ABP$의 넓이는 $\\dfrac{1}{2}\\times \\dfrac{45}{4}\\times 3=\\dfrac{135}{8}$이다.",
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
    "difficultyReason": "원 위의 점에서의 접선 절편과 원 위에서 가장 먼 점의 기하적 성질을 결합해 넓이를 구하는 3단계 문항이다.",
    "primaryMethod": "접선 $3x+4y=25$의 $y$절편 $A\\left(0,\\dfrac{25}{4}\\right)$와 중심 $O$를 지나는 최장 거리 점 $B(0,-5)$를 찾는다.",
    "decisiveStep": "선분 $AB$를 밑변($\\dfrac{45}{4}$), 점 $P$의 $x$좌표 $3$을 높이로 두어 넓이를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "접선과 원 위의 최장 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 원의 접선과 최장 거리 점 결합 문항이다."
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
          "quote": "원 $x^2+y^2=25$"
        }
      ],
      "condition": [
        {
          "term": "접선",
          "quote": "점 $P(3, 4)$에서의 접선"
        }
      ],
      "method": [
        {
          "term": "거리",
          "quote": "점 $P(3, 4)$에서 $y$축까지의 거리",
          "evidenceType": "IMPLIED",
          "justification": "밑변 AB가 y축 위에 있어 높이가 P의 x좌표가 된다."
        }
      ],
      "goal": [
        {
          "term": "넓이",
          "quote": "삼각형 $ABP$의 넓이는?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "rpmPrimaryRecordId": "H1-RPM-069",
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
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
    "category": "축에 접하는 원과 현의 길이",
    "tags": [
      "원의방정식",
      "축에접하는원",
      "현의길이"
    ],
    "content": "원 $C$는 중심이 직선 $2x+y+6=0$ 위의 제$2$사분면에 있고, $y$축에 접한다. 원 $C$가 $x$축에 의하여 잘린 현의 길이가 $6$일 때, 원 $C$의 반지름의 길이는? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "원 $C$의 반지름의 길이를 $r$ ($r>0$)라 하면 중심이 제$2$사분면에 있고 $y$축에 접하므로 중심의 좌표를 $(-r, b)$ ($b>0$)로 놓을 수 있다.\n중심이 직선 $2x+y+6=0$ 위에 있으므로 $-2r+b+6=0$, 즉 $b=2r-6$이다.\n원 $C$가 $x$축에 의하여 잘린 현의 길이가 $6$이므로 피타고라스 정리에 의해\n$r^2=b^2+3^2$\n$r^2=(2r-6)^2+9 \\implies 3r^2-24r+45=0 \\implies r^2-8r+15=0$\n$(r-3)(r-5)=0$에서 $r=3$ 또는 $r=5$이다.\n$r=3$이면 $b=0$이 되어 제$2$사분면에 있지 않으므로 $r=5$ ($b=4>0$)이다.",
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
    "difficultyReason": "제2사분면 $y$축 접원 설정, 현의 길이 피타고라스 관계식, 사분면 조건 소거까지 거치는 3단계 문항이다.",
    "primaryMethod": "중심을 $(-r, 2r-6)$으로 두고 $x$축 현의 절반 길이 $3$으로 피타고라스 식 $r^2=(2r-6)^2+9$를 세운다.",
    "decisiveStep": "두 근 $r=3, 5$ 중 중심이 제2사분면($b>0$)에 있는 $r=5$를 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "축에 접하는 원의 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 축에 접하는 원과 현의 길이 문항이다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [
      "COND_TANGENCY",
      "COND_QUADRANT"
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
          "term": "현",
          "quote": "잘린 현의 길이가 $6$"
        }
      ],
      "method": [
        {
          "term": "피타고라스정리",
          "quote": "피타고라스 정리에 의해",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "반지름",
          "quote": "반지름의 길이는?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "대칭이동과 삼각형의 넓이 비",
    "tags": [
      "평면좌표",
      "대칭이동",
      "삼각형의넓이"
    ],
    "content": "좌표평면 위의 두 점 $A(1, 3)$, $B(5, 7)$에 대하여 점 $A$를 직선 $y=x$에 대하여 대칭이동한 점을 $A'$이라 하자. $x$축 위의 점 $C(k, 0)$이 다음 조건을 만족시킬 때, 상수 $k$의 값은? [4.2점]\n\n(가) $0<k<3$\n(나) 삼각형 $ABC$의 넓이는 삼각형 $A'BC$의 넓이의 $2$배이다.",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "③",
    "solution": "점 $A(1,3)$을 직선 $y=x$에 대하여 대칭이동하면 $A'(3,1)$이다.\n삼각형 $ABC$와 $A'BC$는 밑변 $BC$가 같으므로 넓이비는 두 꼭짓점에서 직선 $BC$까지의 거리의 비이다.\n$B(5,7)$, $C(k,0)$을 지나는 직선은\n$7x+(k-5)y-7k=0$이다.\n$A$에서 이 직선까지의 거리는\n$\\dfrac{|7+3(k-5)-7k|}{\\sqrt{49+(k-5)^2}}=\\dfrac{|8+4k|}{\\sqrt{49+(k-5)^2}}$이다.\n$A'$에서의 거리는\n$\\dfrac{|21+(k-5)-7k|}{\\sqrt{49+(k-5)^2}}=\\dfrac{|16-6k|}{\\sqrt{49+(k-5)^2}}$이다.\n조건 (나)에 따라 첫 번째 높이가 두 번째 높이의 두 배이므로\n$|8+4k|=2|16-6k|$이다.\n$0<k<3$에서 $8+4k>0$이므로 $k+2=|8-3k|$이다.\n① $8-3k=k+2$이면 $k=3/2$이고 주어진 범위를 만족한다.\n② $3k-8=k+2$이면 $k=5$이므로 주어진 범위에서 제외된다.\n따라서 $k=3/2$이고 정답은 ③이다.",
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
    "difficultyReason": "$y=x$ 대칭점 $A'$을 구한 뒤 두 삼각형 넓이를 $k$의 식으로 세워 절댓값 방정식을 푸는 3단계 문항이다.",
    "primaryMethod": "두 삼각형 $ABC$, $A'BC$의 넓이를 $k$에 관한 식으로 표현해 $k+2=|8-3k|$를 푼다.",
    "decisiveStep": "절댓값 방정식의 두 근 중 조건 $0<k<3$에 맞는 $k=\\dfrac{3}{2}$을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 넓이",
      "l4": "넓이 비 조건을 만족하는 축 위의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 좌표 넓이와 대칭이동 결합 문항이다."
    },
    "crossConceptKeys": [
      "CC_REFLECTION",
      "CC_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "object": [
        {
          "term": "삼각형",
          "quote": "삼각형 $ABC$의 넓이"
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
          "term": "절댓값",
          "quote": "$k+2=|8-3k|$",
          "evidenceType": "IMPLIED",
          "justification": "넓이 식의 절댓값 부호에 따라 경우를 나눈다."
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "상수 $k$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_GRAPH",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_GRAPH",
    "category": "이차부등식과 접선",
    "tags": [
      "이차부등식",
      "판별식",
      "공통접선"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $-2x^2-x+3\\le ax+b\\le x^2+5x+6$이 성립할 때, 상수 $a$, $b$에 대하여 $f(x)=ax+b$라 하자. $f(3)$의 값은? [4.4점]",
    "choices": [
      "$8$",
      "$10$",
      "$11$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $x$에 대하여 $-2x^2-x+3\\le x^2+5x+6$이므로\n$3x^2+6x+3=3(x+1)^2\\ge 0$\n등호는 $x=-1$일 때 성립하며, 이때 양쪽 식의 값은 모두 $2$이다.\n따라서 직선 $y=ax+b$도 점 $(-1, 2)$를 지나므로 $-a+b=2$, 즉 $b=a+2$이다.\n오른쪽 부등식 $x^2+(5-a)x+(6-b)\\ge 0$이 모든 실수 $x$에 대하여 성립하므로 판별식 $D\\le 0$이어야 한다.\n$D=(5-a)^2-4(6-a-2)=a^2-10a+25-16+4a=a^2-6a+9=(a-3)^2\\le 0$\n따라서 $a=3$, $b=5$이고 $f(x)=3x+5$이므로 $f(3)=3(3)+5=14$이다.",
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
    "difficultyReason": "두 이차식의 접점 $(-1,2)$를 먼저 찾아 $b$를 소거한 뒤 판별식 $D\\le 0$으로 $a$를 결정하는 4단계 문항이다.",
    "primaryMethod": "양 끝 이차식의 차 $3(x+1)^2\\ge 0$에서 교점 $(-1,2)$를 찾아 $b=a+2$를 얻은 뒤 판별식 $D\\le 0$을 쓴다.",
    "decisiveStep": "$(a-3)^2\\le 0$에서 $a=3$, $b=5$를 유일하게 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 직선의 위치 관계",
      "l4": "두 이차함수 사이에 낀 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 샌드위치 이차부등식 공통접선 문항이다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "부등식",
          "quote": "부등식 $-2x^2-x+3\\le ax+b\\le x^2+5x+6$"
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
          "term": "판별식",
          "quote": "판별식 $D\\le 0$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$f(3)$의 값은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "사각형의 넓이 이등분",
    "tags": [
      "평면좌표",
      "사각형넓이",
      "이등분"
    ],
    "content": "좌표평면 위의 네 점 $A(1, 0)$, $B(5, 0)$, $C(3, 6)$, $D(1, 4)$를 꼭짓점으로 하는 사각형 $ABCD$에서 선분 $AD$의 중점 $P$를 지나는 직선 $l$이 사각형 $ABCD$의 넓이를 이등분한다. 직선 $l$이 선분 $BC$와 만나는 점의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.3점]",
    "choices": [
      "$\\dfrac{31}{5}$",
      "$\\dfrac{33}{5}$",
      "$\\dfrac{34}{5}$",
      "$\\dfrac{36}{5}$",
      "$\\dfrac{37}{5}$"
    ],
    "answer": "②",
    "solution": "사각형 $ABCD$를 직선 $x=3$으로 나누면 사다리꼴($1\\le x\\le 3$)과 직각삼각형($3\\le x\\le 5$)이므로 전체 넓이는\n$\\dfrac{4+6}{2}\\times 2+\\dfrac{1}{2}\\times 2\\times 6=10+6=16$\n따라서 넓이의 절반은 $8$이다.\n선분 $AD$의 중점 $P$의 좌표는 $(1, 2)$이고, 선분 $BC$ 위의 점 $Q(a, b)$는 $0\\le s\\le 1$인 실수 $s$를 써서 $Q(5-2s, 6s)$로 놓을 수 있다.\n사각형 $ABQP$의 넓이는 대각선 $BP$에 의해 $\\triangle ABP$와 $\\triangle BPQ$의 넓이의 합과 같다.\n$\\triangle ABP$의 넓이는 $\\dfrac12\\times4\\times2=4$이다.\n또 $PD=2$이고 $C$에서 직선 $PD$ ($x=1$)까지의 거리는 $3-1=2$이므로\n$[PCD]=\\dfrac12\\times2\\times2=2$이다.\n따라서 $[BPC]=[ABCD]-[ABP]-[PCD]=16-4-2=10$이다.\n$Q$가 선분 $BC$를 따라 $B$에서 전체 길이의 $s$배만큼 이동한 점이므로 $BQ/BC=s$이다.\n두 삼각형 $BPQ$와 $BPC$는 꼭짓점 $P$에서 직선 $BC$에 내린 높이가 같으므로\n$[BPQ]/[BPC]=BQ/BC=s$, 즉 $[BPQ]=10s$이다.\n그러므로 $4+10s=8$에서 $s=\\dfrac{2}{5}$이다.\n따라서 $Q$의 좌표는 $\\left(5-\\dfrac{4}{5}, \\dfrac{12}{5}\\right)=\\left(\\dfrac{21}{5}, \\dfrac{12}{5}\\right)$이므로 $a+b=\\dfrac{21}{5}+\\dfrac{12}{5}=\\dfrac{33}{5}$이다.",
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
    "difficultyReason": "사각형 넓이를 분할해 대각선 삼각형 넓이 합으로 선분 $BC$ 위의 교점 비율 $s$를 찾는 4단계 문항이다.",
    "primaryMethod": "전체 넓이 $16$의 절반 $8$을 사각형 $ABQP=\\triangle ABP+\\triangle BPQ$로 분할해 $s$의 일차방정식을 세운다.",
    "decisiveStep": "$4+10s=8$에서 $s=\\dfrac{2}{5}$를 구해 교점 $Q\\left(\\dfrac{21}{5},\\dfrac{12}{5}\\right)$를 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "다각형의 넓이",
      "l4": "사각형의 넓이를 이등분하는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 사각형 넓이 이등분 심화 문항이다."
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [
      "COND_AREA_BISECTION"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "object": [
        {
          "term": "사각형",
          "quote": "사각형 $ABCD$"
        }
      ],
      "condition": [
        {
          "term": "넓이",
          "quote": "넓이를 이등분"
        }
      ],
      "method": [
        {
          "term": "대각선",
          "quote": "대각선 $BP$에 의해 $\\triangle ABP$와 $\\triangle BPQ$",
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
    "id": 17,
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_MULTI_CONDITION",
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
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
    "category": "두 직선의 교점과 넓이",
    "tags": [
      "직선의방정식",
      "넓이조건",
      "연립방정식"
    ],
    "content": "기울기가 음수인 서로 다른 두 직선 $l$, $m$이 제$1$사분면 위의 점 $P$에서 만난다. 직선 $l$이 $x$축, $y$축과 만나는 점을 각각 $A$, $B$라 하고 직선 $m$이 $x$축, $y$축과 만나는 점을 각각 $C$, $D$라 하자. 다음 조건을 만족시킬 때, 점 $P$의 $x$좌표와 $y$좌표의 합은? (단, $O$는 원점이다.) [4.3점]\n\n(가) 직선 $l$의 기울기는 $-1$이다.\n(나) 사각형 $PDOA$의 넓이와 삼각형 $PCB$의 넓이는 모두 $21$이다.\n(다) $\\overline{OC}=3\\overline{OA}$",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "점 $A$의 좌표를 $(a, 0)$ ($a>0$)이라 하면 조건 (가)에 의해 $B(0, a)$이고 직선 $l$의 방정식은 $x+y=a$이다.\n조건 (다)에 의해 $C(3a, 0)$이고, 점 $D$의 좌표를 $(0, d)$ ($d>0$)이라 하자.\n삼각형 $ABC$와 삼각형 $COD$의 넓이를 비교하면,\n$\\triangle ABC$의 넓이는 $\\triangle PBC+\\triangle PAC$이고 $\\triangle COD$의 넓이는 $PDOA+\\triangle PAC$이다.\n조건 (나)에서 사각형 $PDOA$의 넓이와 $\\triangle PCB$의 넓이가 같으므로 $\\triangle ABC$의 넓이와 $\\triangle COD$의 넓이가 같다.\n즉 $\\dfrac{1}{2}(3a-a)\\cdot a=\\dfrac{1}{2}(3a)\\cdot d$에서 $a^2=\\dfrac{3}{2}ad$이므로 $d=\\dfrac{2}{3}a$이다.\n직선 $m$의 방정식은 $\\dfrac{x}{3a}+\\dfrac{y}{\\frac{2}{3}a}=1$, 즉 $2x+9y=6a$이다.\n두 직선 $x+y=a$와 $2x+9y=6a$를 연립하면 $2x+9(a-x)=6a$에서 $x=\\dfrac{3}{7}a$, $y=\\dfrac{4}{7}a$이므로 $P\\left(\\dfrac{3}{7}a, \\dfrac{4}{7}a\\right)$이다.\n사각형 $PDOA$의 넓이는 $\\triangle COD-\\triangle PAC=a^2-\\dfrac{1}{2}(2a)\\left(\\dfrac{4}{7}a\\right)=\\dfrac{3}{7}a^2=21$이므로 $a^2=49$, 즉 $a=7$이다.\n따라서 $P(3, 4)$이므로 두 좌표의 합은 $3+4=7$이다.",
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
    "difficultyReason": "넓이가 같은 두 영역에 공통부분 $\\triangle PAC$를 더해 두 큰 삼각형 넓이 등식을 끌어내는 4단계 문항이다.",
    "primaryMethod": "$\\triangle PCB=PDOA$ 양변에 $\\triangle PAC$를 더해 $\\triangle ABC=\\triangle COD$를 얻어 $d=\\dfrac{2}{3}a$를 구한다.",
    "decisiveStep": "두 직선을 연립해 $P\\left(\\dfrac{3}{7}a, \\dfrac{4}{7}a\\right)$를 구하고 넓이 조건 $\\dfrac{3}{7}a^2=21$로 $a=7$을 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 교점",
      "l4": "넓이 조건을 이용한 직선의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 직선의 절편과 넓이 등식 결합 문항이다."
    },
    "crossConceptKeys": [
      "CC_AREA_CONSERVATION"
    ],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "직선",
          "quote": "서로 다른 두 직선 $l$, $m$"
        }
      ],
      "condition": [
        {
          "term": "넓이",
          "quote": "사각형 $PDOA$의 넓이와 삼각형 $PCB$의 넓이"
        }
      ],
      "method": [
        {
          "term": "연립방정식",
          "quote": "두 직선 $x+y=a$와 $2x+9y=6a$를 연립하면",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "합",
          "quote": "$x$좌표와 $y$좌표의 합은?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 대칭이동과 삼각형 넓이",
    "tags": [
      "원의방정식",
      "대칭이동",
      "삼각형의넓이"
    ],
    "content": "중심이 $(2, a)$ ($a>0$)이고 $y$축에 접하는 원 $P$를 직선 $y=x$에 대하여 대칭이동한 원을 $Q$라 하자. 점 $(5, 6)$에서 원 $Q$의 중심까지의 거리가 $5$일 때, 두 원 $P$, $Q$의 중심과 점 $(5, 6)$을 세 꼭짓점으로 하는 삼각형의 넓이는? (단, 두 원 $P$, $Q$는 서로 다른 원이다.) [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "원 $P$의 중심 $(2, a)$를 직선 $y=x$에 대하여 대칭이동한 원 $Q$의 중심은 $(a, 2)$이다.\n점 $(5, 6)$에서 원 $Q$의 중심 $(a, 2)$까지의 거리가 $5$이므로\n$(a-5)^2+(2-6)^2=25 \\implies (a-5)^2=9 \\implies a=8$ 또는 $a=2$\n두 원 $P$, $Q$가 서로 다르므로 $a\\ne 2$, 즉 $a=8$이다.\n따라서 두 원의 중심은 $(2,8)$, $(8,2)$이다.\n두 중심을 잇는 선분을 밑변으로 잡으면 그 길이는\n$\\sqrt{(8-2)^2+(2-8)^2}=6\\sqrt2$이다.\n두 중심을 지나는 직선은 $x+y-10=0$이므로 점 $(5,6)$에서 이 직선까지의 높이는\n$\\dfrac{|5+6-10|}{\\sqrt2}=\\dfrac1{\\sqrt2}$이다.\n따라서 삼각형의 넓이는 $\\dfrac12\\times6\\sqrt2\\times\\dfrac1{\\sqrt2}=3$이고 정답은 ③이다.",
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
    "difficultyReason": "$y=x$ 대칭이동으로 원 $Q$의 중심을 찾고 거리 조건과 서로 다른 원 조건으로 $a$를 확정한 뒤 넓이를 구하는 3단계 문항이다.",
    "primaryMethod": "원 $P$의 중심을 $y=x$ 대칭이동한 $(a,2)$와 점 $(5,6)$ 사이의 거리로 $a=8$을 구한다.",
    "decisiveStep": "두 원이 서로 다르므로 $a=2$를 제외하고 $a=8$로 세 점의 넓이 $3$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 대칭이동",
      "l4": "원의 중심과 삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 원의 대칭이동과 넓이 문항이다."
    },
    "crossConceptKeys": [
      "CC_REFLECTION",
      "CC_COORDINATE_METRIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "원 $P$"
        }
      ],
      "condition": [
        {
          "term": "거리",
          "quote": "원 $Q$의 중심까지의 거리가 $5$"
        }
      ],
      "method": [
        {
          "term": "대칭이동",
          "quote": "직선 $y=x$에 대하여 대칭이동",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "넓이",
          "quote": "삼각형의 넓이는?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CIRCUMCIRCLE",
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "세 원을 모두 포함하는 최소 원",
    "tags": [
      "원의방정식",
      "외접원",
      "최소포함원"
    ],
    "content": "좌표평면에서 세 원 $x^2+y^2=4$, $(x-6)^2+y^2=4$, $(x-4)^2+(y-4)^2=4$를 모두 포함하는 가장 작은 원의 반지름의 길이는? [4.7점]",
    "choices": [
      "$\\sqrt{7}+2$",
      "$2\\sqrt{2}+2$",
      "$3\\sqrt{2}+1$",
      "$\\sqrt{10}+1$",
      "$\\sqrt{10}+2$"
    ],
    "answer": "⑤",
    "solution": "세 원의 중심은 각각 $A(0, 0)$, $B(6, 0)$, $C(4, 4)$이고 반지름의 길이는 모두 $2$이다.\n세 변의 길이의 제곱은 $\\overline{AB}^2=36$, $\\overline{BC}^2=20$, $\\overline{CA}^2=32$로 $20+32>36$이므로 $\\triangle ABC$는 예각삼각형이다.\n따라서 세 점 $A, B, C$를 모두 포함하는 가장 작은 원은 $\\triangle ABC$의 외접원이다.\n외심 $O'$은 선분 $AB$의 수직이등분선 $x=3$ 위에 있으므로 $O'(3, k)$라 두면 $\\overline{O'A}^2=\\overline{O'C}^2$에서\n$3^2+k^2=(4-3)^2+(4-k)^2 \\implies 9+k^2=1+16-8k+k^2 \\implies 8k=8 \\implies k=1$\n외접원의 반지름의 길이는 $\\overline{O'A}=\\sqrt{3^2+1^2}=\\sqrt{10}$이다.\n세 원의 반지름의 길이가 모두 $2$이므로, 세 원을 모두 포함하는 가장 작은 원의 중심은 $O'(3, 1)$이고 반지름의 길이는 $\\sqrt{10}+2$이다.",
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
    "difficultyReason": "세 원 중심의 삼각형이 예각삼각형임을 확인해 외심을 구하고 각 원의 반지름 $2$를 더하는 5단계 심화 문항이다.",
    "primaryMethod": "세 원의 중심 $A,B,C$가 예각삼각형을 이루므로 외심 $O'(3,1)$과 외접원 반지름 $\\sqrt{10}$을 구해 $2$를 더한다.",
    "decisiveStep": "외심 $O'(3,1)$에서 $\\overline{O'A}=\\sqrt{10}$을 얻고 각 원의 반지름 $2$를 합산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "세 원을 포함하는 최소 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 최소 포함 원 심화 문항이다."
    },
    "crossConceptKeys": [
      "CC_CIRCUMCENTER"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "원",
          "quote": "가장 작은 원의 반지름"
        }
      ],
      "condition": [
        {
          "term": "중심",
          "quote": "세 원의 중심"
        }
      ],
      "method": [
        {
          "term": "외심",
          "quote": "외심 $O'$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "반지름",
          "quote": "반지름의 길이는?"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "problemTypeKey": "PT_MOVE_REFLECTION_SHORTEST",
    "templateKey": "TT_SHORTEST_MULTI_LINE",
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "대칭이동을 이용한 최단 거리",
    "tags": [
      "도형의이동",
      "대칭이동",
      "최단거리"
    ],
    "content": "원점 $O(0, 0)$에서 만나는 두 직선 $l_1: y=x$와 $l_2: y=0$이 $45^\\circ$의 각을 이루고 있다. 제$1$사분면 위의 점 $S$에서 직선 $l_2$에 내린 수선의 발을 $H$라 할 때, $\\overline{OH}=8$, $\\overline{SH}=4$이다. 직선 $l_1$ 위의 점 $P$와 직선 $l_2$ 위의 점 $Q$에 대하여 $\\overline{SP}+\\overline{PQ}+\\overline{QS}$의 최솟값을 $a$, 그때의 선분 $OQ$의 길이를 $b$라 할 때, $a^2+3b$의 값은? [4.8점]",
    "choices": [
      "$140$",
      "$150$",
      "$160$",
      "$180$",
      "$200$"
    ],
    "answer": "④",
    "solution": "점 $S$의 좌표는 $(8, 4)$이다.\n점 $S(8, 4)$를 직선 $l_1: y=x$에 대하여 대칭이동한 점을 $S_1(4, 8)$, 직선 $l_2: y=0$에 대하여 대칭이동한 점을 $S_2(8, -4)$라 하자.\n대칭이동의 성질에 의해 $\\overline{SP}=\\overline{S_1P}$, $\\overline{QS}=\\overline{QS_2}$이므로\n$\\overline{SP}+\\overline{PQ}+\\overline{QS}=\\overline{S_1P}+\\overline{PQ}+\\overline{QS_2}\\ge \\overline{S_1S_2}$\n따라서 최솟값 $a$는\n$a=\\overline{S_1S_2}=\\sqrt{(8-4)^2+(-4-8)^2}=\\sqrt{16+144}=4\\sqrt{10}$\n이므로 $a^2=160$이다.\n등호는 네 점이 $S_1,P,Q,S_2$ 순서로 한 직선 위에 있을 때 성립한다. 실제로 $P(5,5)$, $Q\\left(\\dfrac{20}{3},0\\right)$은 이 순서로 선분 $S_1S_2$ 위에 있다.\n직선 $S_1S_2$의 기울기는 $\\dfrac{-4-8}{8-4}=-3$이므로 방정식은 $y-8=-3(x-4)$, 즉 $y=-3x+20$이다.\n점 $Q$는 이 직선과 $x$축($l_2$)의 교점이므로 $y=0$을 대입하면 $x=\\dfrac{20}{3}$, 즉 $b=\\overline{OQ}=\\dfrac{20}{3}$이다.\n따라서 $a^2+3b=160+3\\cdot \\dfrac{20}{3}=180$이다.",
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
    "difficultyReason": "두 직선에 대한 연속 대칭이동으로 최솟값 $a$를 구한 뒤 직선 $S_1S_2$의 절편으로 $b$까지 찾는 5단계 심화 문항이다.",
    "primaryMethod": "점 $S(8,4)$를 $y=x$와 $y=0$에 대칭이동한 $S_1, S_2$를 연결한 선분 길이로 $a$를, 직선 $S_1S_2$의 $x$절편으로 $b$를 구한다.",
    "decisiveStep": "직선 $S_1S_2: y=-3x+20$의 $x$절편 $b=\\dfrac{20}{3}$을 구해 $a^2+3b=180$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동을 이용한 거리의 최솟값",
      "l4": "두 직선 반사 최단 경로와 교점 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 대칭이동 반사 최단거리 심화 문항이다."
    },
    "crossConceptKeys": [
      "CC_COORDINATE_METRIC",
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_EXTREMUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "선분",
          "quote": "선분 $OQ$의 길이"
        }
      ],
      "condition": [
        {
          "term": "수선",
          "quote": "내린 수선의 발을 $H$"
        }
      ],
      "method": [
        {
          "term": "대칭이동",
          "quote": "대칭이동한 점을 $S_1(4, 8)$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "최솟값",
          "quote": "$\\overline{SP}+\\overline{PQ}+\\overline{QS}$의 최솟값"
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_GRAPH",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_GRAPH",
    "category": "이차함수 그래프와 대칭점",
    "tags": [
      "이차함수",
      "직선대칭",
      "근과계수의관계"
    ],
    "content": "<서답형 1> 이차함수 $y=x^2-2x$의 그래프 위의 서로 다른 두 점 $A$, $B$가 직선 $y=-x+5$에 대하여 대칭일 때, 선분 $AB$의 길이를 구하시오. [10점]",
    "choices": [],
    "answer": "$\\sqrt{34}$",
    "solution": "서로 다른 두 점의 좌표를 $A(p, p^2-2p)$, $B(q, q^2-2q)$ ($p\\ne q$)라 하자.\n선분 $AB$가 직선 $y=-x+5$와 수직이므로 직선 $AB$의 기울기는 $1$이다.\n$\\dfrac{(q^2-2q)-(p^2-2p)}{q-p}=p+q-2=1 \\implies p+q=3$\n또 선분 $AB$의 중점 $\\left(\\dfrac{p+q}{2}, \\dfrac{p^2+q^2-2(p+q)}{2}\\right)$가 직선 $y=-x+5$ 위에 있으므로\n$\\dfrac{p^2+q^2-6}{2}=-\\dfrac{3}{2}+5=\\dfrac{7}{2} \\implies p^2+q^2=13$\n$(p+q)^2=p^2+q^2+2pq$에서 $9=13+2pq \\implies pq=-2$이다.\n따라서 $(q-p)^2=(p+q)^2-4pq=9-4(-2)=17$이다.\n직선 $AB$의 기울기가 $1$이므로 $\\overline{AB}=\\sqrt{(q-p)^2+(q-p)^2}=\\sqrt{2(q-p)^2}=\\sqrt{34}$이다.",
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
    "difficultyReason": "직선 대칭의 수직 조건과 중점 조건을 연립해 근과 계수의 관계 형태로 두 점 사이의 거리를 구하는 4단계 서술형 문항이다.",
    "primaryMethod": "기울기 수직 조건으로 $p+q=3$, 중점 대입으로 $p^2+q^2=13$을 구해 $(q-p)^2=17$을 얻는다.",
    "decisiveStep": "기울기가 $1$인 두 점 사이의 거리 $\\overline{AB}=\\sqrt{2(q-p)^2}=\\sqrt{34}$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프",
      "l4": "직선에 대하여 대칭인 두 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 이차함수 그래프 위의 직선 대칭 두 점 서술형 문항이다."
    },
    "crossConceptKeys": [
      "CC_SYMMETRY",
      "CC_VIETA"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "object": [
        {
          "term": "이차함수",
          "quote": "이차함수 $y=x^2-2x$"
        }
      ],
      "condition": [
        {
          "term": "직선",
          "quote": "직선 $y=-x+5$"
        }
      ],
      "method": [
        {
          "term": "기울기",
          "quote": "직선 $AB$의 기울기는 $1$",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "길이",
          "quote": "선분 $AB$의 길이를 구하시오."
        }
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "직사각형 내부 교점과 넓이",
    "tags": [
      "평면좌표",
      "직선의방정식",
      "넓이차"
    ],
    "content": "<서답형 2> 좌표평면 위의 네 점 $O(0, 0)$, $A(6, 0)$, $B(6, 4)$, $C(0, 4)$에 대하여 선분 $BA$의 양 끝점이 아닌 서로 다른 두 점 $D$, $E$가 선분 $BA$ 위에 있다. 직선 $OD$와 직선 $CE$가 만나는 점을 $F(a, b)$라 할 때, 사각형 $OAEF$의 넓이는 사각형 $BCFD$의 넓이보다 $3$만큼 크고, 두 직선 $OD$와 $CE$의 기울기의 곱은 $-\\dfrac{1}{6}$이다. 두 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오. (단, $0<a<6$) [10점]",
    "choices": [],
    "answer": "$\\dfrac{36}{5}$",
    "solution": "두 점 $D$, $E$의 좌표를 각각 $D(6, d)$, $E(6, e)$ ($0<d<4$, $0<e<4$, $d\\ne e$)라 하자.\n사다리꼴 $OAEC$의 넓이는 $\\triangle OCF$와 사각형 $OAEF$의 넓이의 합이고, 사다리꼴 $OCBD$의 넓이는 $\\triangle OCF$와 사각형 $BCFD$의 넓이의 합이다.\n따라서 사각형 $OAEF$와 사각형 $BCFD$의 넓이의 차는 사다리꼴 $OAEC$와 사다리꼴 $OCBD$의 넓이의 차와 같다.\n$\\dfrac{4+e}{2}\\times 6 - \\dfrac{4+(4-d)}{2}\\times 6 = 3$\n$3(4+e) - 3(8-d) = 3 \\implies e+d-4=1 \\implies d+e=5$\n또 두 직선 $OD$와 $CE$의 기울기는 각각 $\\dfrac{d}{6}$, $\\dfrac{e-4}{6}$이므로 기울기의 곱 조건에서\n$\\dfrac{d}{6}\\cdot \\dfrac{e-4}{6}=-\\dfrac{1}{6} \\implies d(4-e)=6$\n$e=5-d$를 대입하면 $d(d-1)=6$, 즉 $d^2-d-6=0$이므로 $d=3$ 또는 $d=-2$이다.\n$0<d<4$이므로 $d=3$, $e=2$이다.\n따라서 직선 $OD$의 방정식은 $y=\\dfrac{1}{2}x$, 직선 $CE$의 방정식은 $y=-\\dfrac{1}{3}x+4$이다.\n두 직선을 연립하면 $\\dfrac{1}{2}x=-\\dfrac{1}{3}x+4 \\implies \\dfrac{5}{6}x=4 \\implies x=\\dfrac{24}{5}$, $y=\\dfrac{12}{5}$이다.\n그러므로 $a=\\dfrac{24}{5}$, $b=\\dfrac{12}{5}$이고 $a+b=\\dfrac{36}{5}$이다.",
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
    "difficultyReason": "공통 영역 $\\triangle OCF$를 붙여 사다리꼴 넓이 차로 $d+e$를 끌어낸 뒤 기울기 곱과 연립하는 5단계 심화 서술형 문항이다.",
    "primaryMethod": "공통 영역 $\\triangle OCF$를 더해 두 사다리꼴 넓이 차에서 $d+e=5$를 얻고 기울기 곱 $d(4-e)=6$과 연립한다.",
    "decisiveStep": "$d=3$, $e=2$를 확정해 두 직선 $y=\\dfrac{1}{2}x$와 $y=-\\dfrac{1}{3}x+4$의 교점 $F\\left(\\dfrac{24}{5},\\dfrac{12}{5}\\right)$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "좌표평면과 도형",
      "l4": "사각형 내부 직선의 교점과 넓이 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "2015 수학(상) 사각형 내부 교점·넓이 차 심화 서술형 문항이다."
    },
    "crossConceptKeys": [
      "CC_AREA_CONSERVATION",
      "CC_LINE_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTERVAL",
      "COND_DISTINCT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "object": [
        {
          "term": "사각형",
          "quote": "사각형 $OAEF$의 넓이"
        }
      ],
      "condition": [
        {
          "term": "기울기",
          "quote": "기울기의 곱은 $-\\dfrac{1}{6}$"
        }
      ],
      "method": [
        {
          "term": "사다리꼴",
          "quote": "사다리꼴 $OAEC$의 넓이",
          "evidenceType": "NAMED"
        }
      ],
      "goal": [
        {
          "term": "값",
          "quote": "$a+b$의 값을 구하시오."
        }
      ]
    },
    "hold": ""
  }
];
