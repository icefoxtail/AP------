/* 2024학년도 금당고 고1 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "24_금당고_1학기_기말_고1_유사2";
window.examDisplayTitle = "24_금당고_1학기_기말_고1_유사2";
window.examMeta = {
  stem: "24_금당고_1학기_기말_고1_유사2",
  sourceArchiveFile: "original/high/h1/1final/24_금당고_1학기_기말_고1_기출.js",
  examFolder: "1final",
  grade: "고1",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 20,
  totalScore: 100,
  generatedAt: "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": null,
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "인수분해"
    ],
    "content": "이차부등식 $x^2-6x+5 \\lt 0$의 해가 $\\alpha \\lt x \\lt \\beta$일 때, 이차방정식 $x^2-ax+b=0$의 두 근이 $\\alpha, \\beta$이다. 상수 $a, b$에 대하여 $a+b$의 값은? [4.5점]",
    "choices": [
      "$7$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$x^2-6x+5=(x-1)(x-5)<0$이므로 부등식의 해는 $1<x<5$이다.\n따라서 $\\alpha=1, \\beta=5$이다.\n이차방정식 $x^2-ax+b=0$의 두 근이 $1, 5$이므로 근과 계수의 관계에 의하여 $a=1+5=6$, $b=1\\times 5=5$이다.\n따라서 $a+b=6+5=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 해 경계값으로 이차방정식의 계수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수분해와 근과 계수의 관계 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해 구간의 양 끝값을 구한 뒤 근과 계수의 관계로 이차방정식 계수를 결정하는 구조로 전환했다.",
    "level": "하",
    "primaryMethod": "이차부등식 $x^2-6x+5<0$을 풀어 경계값 $\\alpha=1, \\beta=5$를 구한 뒤 근과 계수의 관계로 $a, b$를 찾는다.",
    "decisiveStep": "부등식 해 $1<x<5$의 두 끝점 $1, 5$가 이차방정식 $x^2-ax+b=0$의 두 근임을 연결한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-047: 단순 ab 계산을 경계값을 두 근으로 하는 이차방정식 계수 결정으로 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^2-6x+5=(x-1)(x-5)<0$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-6x+5 \\lt 0$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "거리"
    ],
    "content": "두 점 $A(2, -1)$, $B(a, 7)$ 사이의 거리가 $10$일 때, 모든 실수 $a$의 값의 곱은? [4.5점]",
    "choices": [
      "$-32$",
      "$-24$",
      "$-16$",
      "$16$",
      "$32$"
    ],
    "answer": "①",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(a-2)^2+(7-(-1))^2}=10$이다.\n양변을 제곱하면 $(a-2)^2+64=100$이므로 $(a-2)^2=36$이다.\n따라서 $a-2=\\pm 6$에서 $a=8$ 또는 $a=-4$이므로, 모든 실수 $a$의 값의 곱은 $8\\times (-4)=-32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리가 주어졌을 때 미지 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 양변 제곱과 이차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표에서 거리를 구하는 순방향 문제를 거리가 주어지고 미지 좌표 $a$의 곱을 구하는 역산 문제로 전환했다.",
    "level": "하",
    "primaryMethod": "두 점 사이의 거리 공식으로 $(a-2)^2+8^2=10^2$을 세워 $a$의 두 값을 구한 뒤 곱한다.",
    "decisiveStep": "$(a-2)^2=36$에서 $a-2=\\pm 6$을 모두 구해 $a=8, -4$의 곱 $-32$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-053: 단순 거리 계산을 거리가 주어졌을 때 미지 좌표의 곱을 구하는 역산 구조로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 곱"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 점 사이의 거리 공식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_DISTANCE_UNKNOWN"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "내분점",
      "중점"
    ],
    "content": "두 점 $A(a, -2)$, $B(5, b)$에 대하여 선분 $AB$를 $2:1$로 내분하는 점의 좌표가 $(3, 2)$일 때, $a+b$의 값은? (단, $a, b$는 상수이다.) [4.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "선분 $AB$를 $2:1$로 내분하는 점의 좌표는 $\\left(\\dfrac{2\\cdot 5+1\\cdot a}{2+1},\\ \\dfrac{2\\cdot b+1\\cdot (-2)}{2+1}\\right)=(3, 2)$이다.\n$\\dfrac{10+a}{3}=3$에서 $10+a=9$, 즉 $a=-1$이다.\n$\\dfrac{2b-2}{3}=2$에서 $2b-2=6$, 즉 $b=4$이다.\n따라서 $a+b=-1+4=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분 AB의 2:1 내분점 좌표가 주어졌을 때 양 끝점의 미지 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분점 공식 대입과 일차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 순방향 계산에서 $2:1$ 내분점을 이용한 끝점 좌표 역산 구조로 발전시켰다.",
    "level": "하",
    "primaryMethod": "내분점 공식으로 $\\frac{10+a}{3}=3$, $\\frac{2b-2}{3}=2$를 세워 $a, b$를 구한다.",
    "decisiveStep": "내분점 비율 $2:1$의 가중치를 끝점 $B, A$에 교차 적용해 $a=-1, b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "high1.json H1-RPM-055: 중점 좌표 구하기를 2:1 내분점 좌표로부터 양 끝점 미지수 역산으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "선분 $AB$를 $2:1$로 내분하는 점의 좌표"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a, b$는 상수"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_CONDITION_REVERSE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선",
      "기울기"
    ],
    "content": "두 점 $(1, -2)$, $(3, 4)$를 지나는 직선과 평행하고 점 $(2, 7)$을 지나는 직선의 $y$절편은? [4.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "두 점 $(1, -2)$, $(3, 4)$를 지나는 직선의 기울기는 $\\dfrac{4-(-2)}{3-1}=\\dfrac{6}{2}=3$이다.\n이 직선과 평행하므로 구하는 직선의 기울기도 $3$이다.\n점 $(2, 7)$을 지나고 기울기가 $3$인 직선의 방정식은 $y-7=3(x-2)$, 즉 $y=3x+1$이다.\n따라서 $y$절편은 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점으로 기울기를 구하고 평행 조건과 한 점을 이용해 직선의 y절편을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 계산과 점-기울기 직선 방정식 정리만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기를 직접 주지 않고 두 점을 지나는 직선과 평행하다는 조건으로 간접 제시했다.",
    "level": "하",
    "primaryMethod": "두 점으로 기울기 $3$을 구한 뒤 평행한 직선 $y=3(x-2)+7$을 세워 $y$절편을 찾는다.",
    "decisiveStep": "평행한 두 직선의 기울기가 같음을 이용해 기울기 $3$을 전달한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_TWO_POINTS",
      "why": "high1.json H1-RPM-060: 기울기 직접 제시를 두 점을 지나는 직선과의 평행 조건으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$y$절편"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "solution",
            "quote": "이 직선과 평행하므로 구하는 직선의 기울기도 $3$"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 점 $(1, -2)$, $(3, 4)$를 지나는 직선"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PARALLEL"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "거리",
      "직선"
    ],
    "content": "점 $(a, 1)$과 직선 $4x-3y+2=0$ 사이의 거리가 $3$일 때, 모든 실수 $a$의 값의 합은? [4.5점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "②",
    "solution": "점 $(a, 1)$과 직선 $4x-3y+2=0$ 사이의 거리 공식에 의하여 $\\dfrac{|4a-3(1)+2|}{\\sqrt{4^2+(-3)^2}}=3$이다.\n즉 $\\dfrac{|4a-1|}{5}=3$이므로 $|4a-1|=15$이다.\n$4a-1=15$이면 $a=4$이고, $4a-1=-15$이면 $a=-\\dfrac{7}{2}$이다.\n따라서 모든 실수 $a$의 값의 합은 $4+\\left(-\\dfrac{7}{2}\\right)=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리가 주어졌을 때 점의 미지 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 공식과 절댓값 방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 공식 순방향 계산에서 거리 $3$이 주어졌을 때 미지 좌표 $a$를 구하는 역산 구조로 전환했다.",
    "level": "중",
    "primaryMethod": "점과 직선 사이의 거리 공식으로 $|4a-1|=15$를 세우고, 두 해 $a=4, -\\frac{7}{2}$를 모두 구해 더한다.",
    "decisiveStep": "절댓값 방정식 $|4a-1|=15$에서 두 해 $a=4, -\\frac{7}{2}$을 구분한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064: 거리 직접 계산을 거리가 주어진 역산 문제로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "점 $(a, 1)$과 직선 $4x-3y+2=0$ 사이의 거리"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|4a-1|=15",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $4x-3y+2=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "수직",
      "직선"
    ],
    "content": "두 직선 $ax+2y-3=0$과 $3x-6y+1=0$이 서로 수직일 때, 직선 $ax+2y-3=0$의 기울기는? (단, $a$는 상수이다.) [4.5점]",
    "choices": [
      "$2$",
      "$1$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "두 직선 $a_1 x+b_1 y+c_1=0$과 $a_2 x+b_2 y+c_2=0$이 서로 수직일 조건은 $a_1 a_2+b_1 b_2=0$이다.\n따라서 $3a+2\\times (-6)=0$에서 $3a=12$, 즉 $a=4$이다.\n직선 $4x+2y-3=0$을 정리하면 $y=-2x+\\dfrac{3}{2}$이므로 구하는 기울기는 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 두 직선의 수직 조건으로 계수 a를 정하고 기울기를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 조건 a1a2+b1b2=0 적용과 기울기 정리만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 직선의 수직 기울기 구하기에서 일반형 미정계수 결정 및 기울기 도출로 발전시켰다.",
    "level": "중",
    "primaryMethod": "일반형 직선의 수직 조건 $3a-12=0$으로 $a=4$를 구한 뒤 표준형으로 고쳐 기울기를 읽는다.",
    "decisiveStep": "두 직선 $ax+2y-3=0$, $3x-6y+1=0$의 수직 조건 $a_1a_2+b_1b_2=0$을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: 표준형 기울기 역수 계산을 일반형 수직 조건과 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $-2$"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "solution",
            "quote": "a_1 a_2+b_1 b_2=0"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $ax+2y-3=0$과 $3x-6y+1=0$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$는 상수"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": null,
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의방정식",
      "중심"
    ],
    "content": "원 $x^2+y^2-6x+4y+k=0$의 넓이가 $16\\pi$일 때, 이 원의 중심의 좌표 $(a, b)$와 상수 $k$에 대하여 $a+b+k$의 값은? [4.5점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "③",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-3)^2+(y+2)^2=13-k$이다.\n원의 넓이가 $16\\pi$이므로 반지름의 제곱은 $16$이다.\n즉 $13-k=16$에서 $k=-3$이고, 중심의 좌표는 $(3, -2)$이므로 $a=3, b=-2$이다.\n따라서 $a+b+k=3+(-2)+(-3)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 원의 방정식과 원의 넓이 조건으로 중심과 상수항을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형과 원의 넓이 공식 r^2=16 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형에서 계수를 읽는 문제에서 일반형을 표준형으로 변형해 넓이로 미정 상수 $k$를 정하는 구조로 전환했다.",
    "level": "중",
    "primaryMethod": "일반형을 완전제곱식으로 변형해 중심 $(3, -2)$를 찾고, 넓이 $16\\pi$에서 $13-k=16$을 푼다.",
    "decisiveStep": "상수항 $k$를 포함하는 반지름 제곱식 $13-k=16$에서 $k=-3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 원 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION",
      "why": "high1.json H1-RPM-067: 표준형 중심·반지름 읽기를 일반형 완전제곱식 변환 및 넓이 조건으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+k$의 값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$(x-3)^2+(y+2)^2=13-k$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2-6x+4y+k=0$"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $16\\pi$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS",
    "rpmPrimaryRecordId": "H1-RPM-066"
  },
  {
    "id": 8,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": null,
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "삼차방정식",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3-2x^2+5x-4=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, $(\\alpha+1)(\\beta+1)(\\gamma+1)$의 값은? [4.5점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "삼차방정식 $x^3-2x^2+5x-4=(x-\\alpha)(x-\\beta)(x-\\gamma)$가 항등식이다.\n양변에 $x=-1$을 대입하면 $(-1)^3-2(-1)^2+5(-1)-4=(-1-\\alpha)(-1-\\beta)(-1-\\gamma)$이다.\n좌변은 $-1-2-5-4=-12$이고, 우변은 $-(\\alpha+1)(\\beta+1)(\\gamma+1)$이다.\n따라서 $(\\alpha+1)(\\beta+1)(\\gamma+1)=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 세 근에 대한 대칭식 (alpha+1)(beta+1)(gamma+1)의 값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 항등식에 x=-1 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $\\alpha\\beta\\gamma$ 계산에서 항등식 수치대입으로 $(\\alpha+1)(\\beta+1)(\\gamma+1)$을 구하는 구조로 발전시켰다.",
    "level": "중",
    "primaryMethod": "$(x-\\alpha)(x-\\beta)(x-\\gamma)=x^3-2x^2+5x-4$에 $x=-1$을 대입해 부호를 정리한다.",
    "decisiveStep": "전개하지 않고 $x=-1$을 대입해 $-(\\alpha+1)(\\beta+1)(\\gamma+1)=-12$를 바로 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039: 단순 세 근의 곱을 (alpha+1)(beta+1)(gamma+1) 인수값 계산으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$(\\alpha+1)(\\beta+1)(\\gamma+1)$의 값"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "항등식"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-2x^2+5x-4=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": null,
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의접선",
      "원의방정식"
    ],
    "content": "점 $(3, 4)$에서 원 $(x-1)^2+(y+1)^2=5$에 그은 두 접선이 원과 만나는 점을 각각 $P, Q$라 할 때, 직선 $PQ$의 방정식을 $ax+by+c=0$이라 하자. $a+b+c$의 값은? (단, $a, b, c$는 서로소인 정수이고 $a \\gt 0$이다.) [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "두 접점 $P(x_1, y_1)$, $Q(x_2, y_2)$에서의 접선의 방정식은 각각 $(x_1-1)(x-1)+(y_1+1)(y+1)=5$, $(x_2-1)(x-1)+(y_2+1)(y+1)=5$이다.\n두 접선 모두 점 $(3, 4)$를 지나므로 $(x_1-1)(3-1)+(y_1+1)(4+1)=5$, $(x_2-1)(3-1)+(y_2+1)(4+1)=5$가 성립한다.\n이는 두 점 $P, Q$가 직선 $2(x-1)+5(y+1)=5$, 즉 $2x+5y-2=0$ 위에 있음을 뜻한다.\n$2, 5, -2$는 서로소인 정수이고 $a=2>0$이므로 $a=2, b=5, c=-2$이다.\n따라서 $a+b+c=2+5-2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중심이 원점이 아닌 원 밖의 점에서 그은 두 접점의 극선 방정식을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원의 접선 공식에 외부 점 대입으로 극선을 도출하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원에서 평행이동된 원 $(x-1)^2+(y+1)^2=5$으로 바꾸어 극선 방정식을 세우도록 변형했다.",
    "level": "중",
    "primaryMethod": "원 $(x-1)^2+(y+1)^2=5$의 접선 공식에 점 $(3, 4)$를 대입해 두 접점을 지나는 극선 $2(x-1)+5(y+1)=5$를 구한다.",
    "decisiveStep": "두 접점이 모두 $2(x-1)+5(y+1)=5$를 만족함을 이용해 $2x+5y-2=0$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_AT_POINT",
      "why": "high1.json H1-RPM-070: 중심이 원점인 원의 극선 문제를 중심이 (1, -1)로 이동된 원으로 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "접선의 방정식"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+1)^2=5$"
          }
        ],
        "condition": [
          {
            "term": "서로소",
            "src": "stem",
            "quote": "서로소인 정수"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_CONTACT_CHORD_LINE"
  },
  {
    "id": 10,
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
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "허근",
      "주기"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, 자연수 $n$에 대하여 $f(n)=\\omega^n+\\dfrac{1}{\\omega^n}$으로 정의한다. 이때 $f(1)+f(2)+\\cdots+f(20)$의 값은? [4.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$\\omega$는 $x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 $\\omega^2-\\omega+1=0$이고 $\\omega^3=-1, \\omega^6=1$이다.\n$\\omega+\\dfrac{1}{\\omega}=1$이고 $\\omega^2+\\dfrac{1}{\\omega^2}=\\left(\\omega+\\dfrac{1}{\\omega}\\right)^2-2=-1$이므로 $f(n)$은 $6$주기로 반복된다.\n$f(1)=1$, $f(2)=-1$, $f(3)=-2$, $f(4)=-1$, $f(5)=1$, $f(6)=2$이므로 $6$항의 합은 $1-1-2-1+1+2=0$이다.\n$20=6\\times 3+2$이므로 $f(1)+\\cdots+f(20)=f(1)+f(2)=1+(-1)=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3+1=0의 허근에 대한 대칭식 f(n)의 6주기 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "omega^2-omega+1=0 변형과 6주기 합 소거 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기를 $3$에서 $6$으로 바꾸고 $\\omega^n+\\omega^{-n}$ 대칭식 합으로 구조를 발전시켰다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=-1$, $\\omega+\\frac{1}{\\omega}=1$을 이용해 $f(1)\\sim f(6)$을 구하고 $6$항 합 $0$으로 소거한다.",
    "decisiveStep": "$6$개 항의 합이 $0$이므로 $n=20$까지 합이 $f(1)+f(2)$로 축약됨을 이용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-043: x^3=1 단순 역수 합을 x^3=-1의 대칭식 w^n+w^{-n} 6주기 합으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(1)+f(2)+\\cdots+f(20)$의 값"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$6$주기로 반복된다"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선",
      "항등식"
    ],
    "content": "직선 $(3k+2)x+(k-4)y-7k+14=0$이 실수 $k$의 값에 관계없이 항상 지나는 점을 $P$라 할 때, 점 $P$와 점 $(-3, 0)$을 지나는 직선과 $x$축 및 $y$축으로 둘러싸인 삼각형의 넓이는? [5.0점]",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{9}{2}$",
      "$\\dfrac{11}{2}$",
      "$6$"
    ],
    "answer": "③",
    "solution": "주어진 식을 $k$에 대하여 정리하면 $(3x+y-7)k+(2x-4y+14)=0$이다.\n$k$에 대한 항등식이므로 $3x+y-7=0$, $2x-4y+14=0$을 연립하여 풀면 $x=1, y=4$이다.\n따라서 정점 $P$의 좌표는 $(1, 4)$이다.\n두 점 $P(1, 4)$와 $(-3, 0)$을 지나는 직선의 기울기는 $\\dfrac{4-0}{1-(-3)}=1$이므로 직선의 방정식은 $y=x+3$이다.\n이 직선의 $x$절편은 $-3$, $y$절편은 $3$이므로 $x$축, $y$축으로 둘러싸인 삼각형의 넓이는 $\\dfrac{1}{2}\\times |-3|\\times 3=\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "k에 대한 항등식으로 정점 P를 구하고 두 점을 지나는 직선과 좌표축이 만드는 삼각형 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k 항등식 연립방정식과 직선의 절편 넓이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수와 정점을 새로 설계해 기울기 $1$인 직선의 좌표축 넓이를 구하게 했다.",
    "level": "중",
    "primaryMethod": "직선의 방정식을 $k$로 묶어 정점 $P(1, 4)$를 구한 뒤 두 점을 잇는 직선의 $x, y$절편으로 넓이를 계산한다.",
    "decisiveStep": "$3x+y-7=0$과 $2x-4y+14=0$을 연립해 $P(1, 4)$를 찾는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "한 점과 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_POINT_SLOPE",
      "why": "high1.json H1-RPM-059: 정점 P와 다른 점을 잇는 직선과 좌표축 삼각형 넓이를 분수 답이 나오도록 재구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형의 넓이"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$k$에 대한 항등식"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(3k+2)x+(k-4)y-7k+14=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": null,
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "이차함수"
    ],
    "content": "이차함수 $f(x)=x^2-2x-3$과 두 일차함수 $g(x)=x-5$, $h(x)=x+7$에 대하여 연립부등식 $g(x) \\lt f(x) \\lt h(x)$의 해는? [5.0점]",
    "choices": [
      "$-2 \\lt x \\lt 5$",
      "$1 \\lt x \\lt 5$",
      "$1 \\lt x \\lt 2$",
      "$-2 \\lt x \\lt 2$",
      "$-2 \\lt x \\lt 1$ 또는 $2 \\lt x \\lt 5$"
    ],
    "answer": "⑤",
    "solution": "$g(x)<f(x)$에서 $x-5<x^2-2x-3 \\implies x^2-3x+2=(x-1)(x-2)>0$이므로 $x<1$ 또는 $x>2$이다.\n$f(x)<h(x)$에서 $x^2-2x-3<x+7 \\implies x^2-3x-10=(x-5)(x+2)<0$이므로 $-2<x<5$이다.\n두 범위의 공통부분을 구하면 $-2<x<1$ 또는 $2<x<5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 두 일차함수의 대소 관계 연립부등식을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식 정리와 공통 범위 구하기만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프 구간만 주던 방식에서 구체적 이차함수와 두 일차함수를 주어 대수적으로 부등식을 세워 풀게 했다.",
    "level": "중",
    "primaryMethod": "부등식을 두 이차부등식으로 분리해 각각 인수분해한 뒤 공통 구간을 구한다.",
    "decisiveStep": "두 부등식의 해를 수직선에서 교집합한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-048: 구체적 함수식을 제시해 연립부등식을 직접 세워 풀도록 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
          }
        ],
        "given": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "공통"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": null,
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "판별식"
    ],
    "content": "$x, y$에 대한 연립방정식 $\\begin{cases} x+y=4 \\\\ x^2+xy-y^2=k \\end{cases}$가 서로 다른 두 쌍의 실수해 $(x, y)$를 갖도록 하는 정수 $k$의 최댓값은? [5.0점]",
    "choices": [
      "$16$",
      "$17$",
      "$18$",
      "$19$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$y=4-x$를 두 번째 식에 대입하면 $x^2+x(4-x)-(4-x)^2=k$이다.\n전개하여 정리하면 $x^2+4x-x^2-(16-8x+x^2)=k$, 즉 $-x^2+12x-16=k$이므로 $x^2-12x+k+16=0$이다.\n서로 다른 두 쌍의 실수해를 가지려면 이 $x$에 대한 이차방정식이 서로 다른 두 실근을 가져야 하므로 판별식 $D>0$이어야 한다.\n$\\dfrac{D}{4}=(-6)^2-(k+16)=20-k>0$에서 $k<20$이다.\n따라서 정수 $k$의 최댓값은 $19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식과 이차식의 연립방정식이 서로 다른 두 쌍의 실수해를 가질 정수 k의 조건을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차식 대입 소거 후 이차방정식 판별식 D>0 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 형태 일차식 대입으로 $x^2$ 항이 소거되는 부호 구조를 바꾸어 판별식 부등식을 세우게 했다.",
    "level": "중",
    "primaryMethod": "일차식을 이차식에 대입해 한 문자의 이차방정식을 만든 뒤 판별식 $D>0$을 적용한다.",
    "decisiveStep": "$x^2-12x+k+16=0$에서 $\\frac{D}{4}=20-k>0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-041: x-y=3 형태를 x+y=4와 부호 반전 이차식으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x+y=4 \\\\ x^2+xy-y^2=k \\end{cases}$"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "서로 다른 두 실근"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "각의이등분선",
      "거리"
    ],
    "content": "좌표평면 위의 두 직선 $3x+4y-5=0$, $4x-3y+10=0$이 이루는 각을 이등분하는 직선 중에서 기울기가 음수인 직선의 방정식은? [5.0점]",
    "choices": [
      "$x-7y+15=0$",
      "$7x+y+5=0$",
      "$7x-y+5=0$",
      "$x+7y-15=0$",
      "$7x+y-5=0$"
    ],
    "answer": "②",
    "solution": "각의 이등분선 위의 임의의 점을 $P(x, y)$라 하면 점 $P$에서 두 직선까지의 거리가 서로 같다.\n$\\dfrac{|3x+4y-5|}{\\sqrt{3^2+4^2}}=\\dfrac{|4x-3y+10|}{\\sqrt{4^2+(-3)^2}}$에서 $|3x+4y-5|=|4x-3y+10|$이다.\n(i) $3x+4y-5=4x-3y+10$일 때: $x-7y+15=0$ (기울기 $\\dfrac{1}{7}>0$)\n(ii) $3x+4y-5=-(4x-3y+10)$일 때: $7x+y+5=0$ (기울기 $-7<0$)\n따라서 기울기가 음수인 직선의 방정식은 $7x+y+5=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선이 이루는 각의 이등분선 중 기울기가 음수인 직선을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선까지 거리가 같다는 식의 절댓값 분해와 기울기 부호 판정만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림 없이 대수적으로 거리가 같은 두 직선을 구하고 기울기 조건을 양수에서 음수로 반전시켰다.",
    "level": "중",
    "primaryMethod": "이등분선 위의 점 $(x, y)$에서 두 직선까지의 거리가 같음을 이용해 두 직선을 구한 뒤 기울기가 음수인 것을 고른다.",
    "decisiveStep": "두 경우 중 기울기 부호가 음수($-7<0$)인 $7x+y+5=0$을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064: 계수 3, 4 직선으로 바꾸고 기울기가 음수인 이등분선을 고르도록 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "기울기가 음수인 직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 직선까지의 거리가 서로 같다"
          }
        ],
        "given": [
          {
            "term": "이등분선",
            "src": "solution",
            "quote": "각의 이등분선"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 음수"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_ANGLE_BISECTOR",
    "templateKey": "TPL_ANGLE_BISECTOR_EQUATION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "최솟값"
    ],
    "content": "한 변의 길이가 $6$인 정삼각형 $ABC$의 변 $BC$ 위를 움직이는 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값은? [5.0점]",
    "choices": [
      "$27$",
      "$30$",
      "$\\dfrac{61}{2}$",
      "$\\dfrac{63}{2}$",
      "$36$"
    ],
    "answer": "④",
    "solution": "점 $B$를 원점 $(0, 0)$, 변 $BC$를 $x$축 위에 놓으면 $C(6, 0)$, $A(3, 3\\sqrt{3})$이다.\n변 $BC$ 위의 점 $P$를 $(t, 0)$ ($0\\le t\\le 6$)이라 하면\n$\\overline{AP}^2+\\overline{BP}^2=(t-3)^2+(0-3\\sqrt{3})^2+t^2=2t^2-6t+36$\n$=2\\left(t-\\dfrac{3}{2}\\right)^2+\\dfrac{63}{2}$\n$t=\\dfrac{3}{2}$은 $0\\le t\\le 6$에 속하므로 최솟값은 $\\dfrac{63}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정삼각형 변 위를 움직이는 점 P에 대한 제곱합 AP^2+BP^2의 최솟값을 좌표 도입으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 후 이차식 완전제곱 변형만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 변 위 동점의 제곱합 대상을 $\\overline{AP}^2+\\overline{CP}^2$에서 $\\overline{AP}^2+\\overline{BP}^2$로 바꾸어 최솟값 위치를 이동시켰다.",
    "level": "중",
    "primaryMethod": "정삼각형을 좌표평면 위에 놓고 $P(t, 0)$에 대한 이차식의 최솟값을 구한다.",
    "decisiveStep": "$2t^2-6t+36=2(t-\\frac{3}{2})^2+\\frac{63}{2}$에서 $t=\\frac{3}{2}\\in [0, 6]$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "도형의 변 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-054: 한 변 길이를 6으로 바꾸고 목표식을 AP^2+BP^2로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$\\overline{AP}^2+\\overline{BP}^2$의 최솟값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "2\\left(t-\\dfrac{3}{2}\\right)^2+\\dfrac{63}{2}",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "정삼각형",
            "src": "stem",
            "quote": "정삼각형 $ABC$"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "0\\le t\\le 6"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": null,
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의방정식",
      "경우분류"
    ],
    "content": "원 $C: x^2+y^2+ax+by+c=0$이 다음 조건을 만족시킨다.<br><div style=\"display:inline-block; margin:6px 0; padding:8px 12px; border:1px solid #333; border-radius:6px; line-height:1.7;\">(가) 원 $C$의 중심은 직선 $y=2x-6$ 위에 있다.<br>(나) 원 $C$의 반지름의 길이는 $4$이다.<br>(다) 원 $C$는 $x$축 또는 $y$축과 접한다.</div><br>$a+b+c$의 최댓값과 최솟값을 각각 $M, m$이라 할 때, $M-m$의 값은? (단, $a, b, c$는 상수이다.) [5.0점]",
    "choices": [
      "$256$",
      "$240$",
      "$224$",
      "$216$",
      "$192$"
    ],
    "answer": "②",
    "solution": "원 $C$의 중심을 $(h, k)$라 하면 조건 (가)에 의해 $k=2h-6$이고, $(x-h)^2+(y-k)^2=16$에서 $a=-2h$, $b=-2k$, $c=h^2+k^2-16$이다.\n조건 (다)에 의해 $|h|=4$ 또는 $|k|=4$이므로 네 가지 경우를 조사한다.\n(i) $h=4$: $k=2$이므로 $(a, b, c)=(-8, -4, 4)$, $a+b+c=-8$\n(ii) $h=-4$: $k=-14$이므로 $(a, b, c)=(8, 28, 196)$, $a+b+c=232$\n(iii) $k=4$: $2h-6=4 \\implies h=5$이므로 $(a, b, c)=(-10, -8, 25)$, $a+b+c=7$\n(iv) $k=-4$: $2h-6=-4 \\implies h=1$이므로 $(a, b, c)=(-2, 8, 1)$, $a+b+c=7$\n따라서 $M=232$, $m=-8$이므로 $M-m=232-(-8)=240$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중심이 직선 위에 있고 반지름이 4이며 x축 또는 y축에 접하는 원의 계수 합 최대·최소를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x축 접함(|k|=4)과 y축 접함(|h|=4)의 4가지 경우분류 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 직선 $y=2x-6$과 반지름 $4$에서 $4$개의 접하는 원 후보를 모두 계산해 $M-m$을 구하도록 구성했다.",
    "level": "상",
    "primaryMethod": "중심 $(h, 2h-6)$에 대해 $x$축 접함($|k|=4$)과 $y$축 접함($|h|=4$)의 $4$가지 경우를 모두 구해 $a+b+c$의 최대·최소를 비교한다.",
    "decisiveStep": "$(-4, -14)$일 때 $a+b+c=232$, $(4, 2)$일 때 $-8$이 되어 최댓값과 최솟값을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_CENTER_RADIUS",
      "why": "high1.json H1-RPM-066: 중심 직선과 반지름을 바꾸어 4개 후보 중 최대·최소를 가리는 심화 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$a+b+c$의 최댓값"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "네 가지 경우를 조사한다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $C: x^2+y^2+ax+by+c=0$"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이는 $4$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_AXIS_TANGENT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형넓이",
      "부등식"
    ],
    "content": "좌표평면에서 $-3 \\lt a \\lt 3$인 실수 $a$에 대하여 세 점 $A, B, C$는 다음을 만족시킨다.<br><div style=\"display:inline-block; margin:6px 0; padding:8px 12px; border:1px solid #333; border-radius:6px; line-height:1.7;\">(가) 점 $A(a, 2)$이고 점 $B$는 직선 $x=3$ 위의 점이다.<br>(나) 직선 $AB$의 기울기는 $-1$이다.<br>(다) 점 $C$는 직선 $3x-4y+12=0$ 위에 있고, 제$2$사분면에 있는 점이다.</div><br>조건을 만족시키는 임의의 점 $C$에 대하여 삼각형 $ABC$의 넓이가 항상 $\\dfrac{3}{8}$보다 크고 $3$보다 작도록 하는 실수 $a$의 최댓값과 최솟값을 각각 $M, m$이라 할 때, $M+m=\\dfrac{q+\\sqrt{57}}{p}$이다. $p+q$의 값은? (단, $p, q$는 자연수이다.) [5.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "점 $B(3, b)$라 하면 직선 $AB$의 기울기가 $-1$이므로 $\\dfrac{b-2}{3-a}=-1 \\implies b=a-1$이다.\n따라서 $\\overline{AB}=\\sqrt{(3-a)^2+(a-3)^2}=(3-a)\\sqrt{2}$이고 직선 $AB$의 방정식은 $x+y-a-2=0$이다.\n점 $C$는 직선 $3x-4y+12=0$의 제$2$사분면 위 점이므로 $C\\left(t, \\dfrac{3t+12}{4}\\right)$ ($-4<t<0$)로 둘 수 있다.\n점 $C$에서 직선 $AB$까지의 거리는 $d=\\dfrac{\\left|t+\\dfrac{3t+12}{4}-a-2\\right|}{\\sqrt{2}}=\\dfrac{\\left|\\dfrac{7}{4}t+1-a\\right|}{\\sqrt{2}}$이므로\n$\\triangle ABC$의 넓이 $S=\\dfrac{1}{2}\\overline{AB}\\cdot d=\\dfrac{1}{2}(3-a)|u-a|$이다. (단, $u=\\dfrac{7}{4}t+1$, $-6<u<1$)\n모든 $u\\in (-6, 1)$에 대하여 $S>\\dfrac{3}{8}$이려면 $a\\notin (-6, 1)$이어야 하므로 $1\\le a<3$이다.\n이때 $|u-a|=a-u\\in (a-1, a+6)$이므로\n(i) 최솟값 조건: $\\dfrac{1}{2}(3-a)(a-1)\\ge \\dfrac{3}{8} \\implies 4a^2-16a+15\\le 0 \\implies \\dfrac{3}{2}\\le a\\le \\dfrac{5}{2}$\n(ii) 최댓값 조건: $\\dfrac{1}{2}(3-a)(a+6)\\le 3 \\implies a^2+3a-12\\ge 0 \\implies a\\ge \\dfrac{-3+\\sqrt{57}}{2}$ ($1\\le a<3$)\n두 범위의 공통부분은 $\\dfrac{-3+\\sqrt{57}}{2}\\le a\\le \\dfrac{5}{2}$이므로 $M=\\dfrac{5}{2}$, $m=\\dfrac{-3+\\sqrt{57}}{2}$이다.\n따라서 $M+m=\\dfrac{2+\\sqrt{57}}{2}$에서 $p=2, q=2$이므로 $p+q=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 위를 움직이는 점 C에 대해 삼각형 ABC 넓이가 모든 위치에서 일정 범위에 들도록 하는 매개변수 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 거리로 넓이를 구간 함수로 나타낸 뒤 최솟값·최댓값 이차부등식을 푸는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기를 $-1$로, 넓이 범위를 $\\frac{3}{8}<S<3$으로 재설계해 양 끝 이차부등식을 모두 풀도록 했다.",
    "level": "상",
    "primaryMethod": "삼각형 넓이를 $u=\\frac{7}{4}t+1\\in (-6, 1)$에 대한 식 $\\frac{1}{2}(3-a)|u-a|$로 나타낸 뒤, $a\\ge 1$에서 하한·상한 이차부등식을 연립한다.",
    "decisiveStep": "$u\\in (-6, 1)$에서 $S>0$이려면 $a\\ge 1$이어야 함을 먼저 밝힌 뒤 두 이차부등식의 교집합을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표 도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_APPLICATION",
      "why": "high1.json H1-RPM-058: 기울기 -1, 점 A(a,2), 직선 x=3으로 재설계한 넓이 부등식 심화 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "공통부분은 $\\dfrac{-3+\\sqrt{57}}{2}\\le a\\le \\dfrac{5}{2}$"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x-4y+12=0$"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제$2$사분면"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": null,
    "category": "여러 가지 부등식",
    "tags": [
      "서술형",
      "연립부등식",
      "경우분류"
    ],
    "content": "[서술형1] 연립부등식 $\\begin{cases} (x+a)(x-6) \\lt 0 \\\\ (x-a)(x-3) \\gt 0 \\end{cases}$의 해가 $3 \\lt x \\lt 6$일 때, 실수 $a$의 값의 최댓값과 최솟값의 합을 풀이 과정과 함께 상세하게 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "첫 번째 부등식 $(x+a)(x-6)<0$의 해가 $3<x<6$을 포함하려면 $-a<6$이고 $-a\\le 3$, 즉 $a\\ge -3$이어야 하며 이때 첫 부등식의 해는 $-a<x<6$이다.\n두 번째 부등식 $(x-a)(x-3)>0$의 해가 $3<x<6$을 포함하려면 $a<3$이어서 해가 $x<a$ 또는 $x>3$이어야 한다. ($a=3$이면 $x\\ne 3$이므로 교집합이 $3<x<6$이 될 수 없다.)\n또한 왼쪽 구간 $x<a$가 $(-a, 6)$과 겹치지 않아야 교집합이 정확히 $3<x<6$이 되므로 $a\\le -a$, 즉 $a\\le 0$이어야 한다.\n두 조건을 동시에 만족시키는 실수 $a$의 값의 범위는 $-3\\le a\\le 0$이다.\n따라서 $a$의 최댓값은 $0$, 최솟값은 $-3$이므로 그 합은 $0+(-3)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 a가 포함된 연립이차부등식의 해가 3<x<6이 될 매개변수 범위를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해의 포함 조건과 바깥 구간 x<a의 비겹침 조건 a<=-a 분석만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 부등식의 경계 부호와 겹침 여부를 대수적으로 따져 $-3\\le a\\le 0$을 도출하게 했다.",
    "level": "중",
    "primaryMethod": "해가 $3<x<6$이 되려면 첫 부등식에서 $-a\\le 3$($a\\ge -3$), 둘째 부등식의 다른 한쪽 구간 $x<a$가 $(-a, 6)$과 겹치지 않도록 $a\\le -a$($a\\le 0$)이어야 함을 이용한다.",
    "decisiveStep": "$(x-a)(x-3)>0$의 왼쪽 구간 $x<a$가 $(-a, 6)$과 교집합을 만들지 않을 조건 $a\\le -a$를 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-048: 경계값을 3, 6으로 바꾸어 -3<=a<=0 범위에서 최댓값과 최솟값 합 -3을 구하도록 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합"
          }
        ],
        "method": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "두 조건"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": null,
    "category": "평면좌표",
    "tags": [
      "서술형",
      "무게중심",
      "중선정리"
    ],
    "content": "[서술형2] 삼각형 $ABC$의 무게중심을 $G$라 하면 $3(\\overline{CA}^2+\\overline{CB}^2)+a\\overline{AB}^2=b(\\overline{AG}^2+\\overline{BG}^2)$이 항상 성립한다. 양수 $a, b$에 대하여 $a+b$의 값을 풀이 과정과 함께 상세하게 서술하시오. (단, $a, b$는 상수이다.) [7.0점]",
    "choices": [],
    "answer": "$39$",
    "solution": "변 $AB$의 중점을 $M$이라 하면 중선정리(파푸스의 정리)에 의하여\n$\\overline{CA}^2+\\overline{CB}^2=2(\\overline{CM}^2+\\overline{AM}^2)$이고,\n삼각형 $GAB$에서 중선정리에 의하여 $\\overline{AG}^2+\\overline{BG}^2=2(\\overline{GM}^2+\\overline{AM}^2)$이다.\n무게중심 $G$는 중선 $CM$을 $2:1$로 내분하므로 $\\overline{CM}=3\\overline{GM}$이고 $\\overline{AM}=\\dfrac{1}{2}\\overline{AB}$이다.\n따라서 $\\overline{CM}^2=9\\overline{GM}^2$이므로\n$\\overline{CA}^2+\\overline{CB}^2=2(9\\overline{GM}^2+\\overline{AM}^2)=9\\cdot 2(\\overline{GM}^2+\\overline{AM}^2)-16\\overline{AM}^2=9(\\overline{AG}^2+\\overline{BG}^2)-4\\overline{AB}^2$이다.\n양변에 $3$을 곱해 이항하면 $3(\\overline{CA}^2+\\overline{CB}^2)+12\\overline{AB}^2=27(\\overline{AG}^2+\\overline{BG}^2)$이다.\n따라서 $a=12, b=27$이므로 $a+b=12+27=39$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심과 중선정리를 결합해 변과 중선 제곱합 항등식의 계수를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 ABC와 GAB에 중선정리를 두 번 적용하고 2:1 내분비를 대입하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중선정리 이중 적용과 무게중심 $2:1$ 성질을 결합한 항등식에 계수 $3$을 도입해 변형했다.",
    "level": "상",
    "primaryMethod": "삼각형 $ABC$와 삼각형 $GAB$에 각각 중선정리를 적용한 뒤 $\\overline{CM}=3\\overline{GM}$, $\\overline{AM}=\\frac{1}{2}\\overline{AB}$를 대입해 계수를 비교한다.",
    "decisiveStep": "$\\overline{CA}^2+\\overline{CB}^2=9(\\overline{AG}^2+\\overline{BG}^2)-4\\overline{AB}^2$를 도출하고 양변에 $3$을 곱한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_DIRECT",
      "why": "high1.json H1-RPM-057: 좌변에 3배 계수를 부여해 a=12, b=27의 새로운 계수쌍을 도출하도록 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "중선",
            "src": "solution",
            "quote": "중선정리"
          }
        ],
        "given": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심을 $G$"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "항상 성립한다"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_COORD_CENTROID_MEDIAN"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": null,
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원의방정식",
      "이차함수"
    ],
    "content": "[서술형3] 직선 $y=-x$ 위의 점 $P$에 대하여 점 $P$를 중심으로 하는 원 $C$가 다음 조건을 만족시킨다.<br><div style=\"display:inline-block; margin:6px 0; padding:8px 12px; border:1px solid #333; border-radius:6px; line-height:1.7;\">(가) 이차함수 $y=x^2-2$의 그래프 위의 서로 다른 두 점 $A, B$가 원 $C$ 위에 있고, 선분 $AB$는 원 $C$의 지름이다.<br>(나) 선분 $AB$에 수직이고 원의 중심 $P$를 지나는 직선 $l$의 $y$절편은 $\\dfrac{3}{2}$이다.</div><br>원 $C$의 반지름의 길이가 $r$일 때, $r^2$의 값을 풀이 과정과 함께 상세하게 서술하시오. [7.0점]",
    "choices": [],
    "answer": "$10$",
    "solution": "원 $C$의 중심을 $P(t, -t)$라 하자. 조건 (가)에서 선분 $AB$가 원 $C$의 지름이므로 점 $P$는 선분 $AB$의 중점이다.\n두 점을 $A(\\alpha, \\alpha^2-2)$, $B(\\beta, \\beta^2-2)$ ($\\alpha\\ne\\beta$)라 하면 중점 조건에서 $\\dfrac{\\alpha+\\beta}{2}=t$, $\\dfrac{\\alpha^2+\\beta^2-4}{2}=-t$이므로 $\\alpha+\\beta=2t$, $\\alpha^2+\\beta^2=4-2t$이다.\n선분 $AB$의 기울기는 $\\dfrac{(\\beta^2-2)-(\\alpha^2-2)}{\\beta-\\alpha}=\\alpha+\\beta=2t$이다.\n따라서 직선 $l$의 기울기는 $-\\dfrac{1}{2t}$이고 점 $P(t, -t)$를 지나므로 직선 $l$의 방정식은 $y+t=-\\dfrac{1}{2t}(x-t)$, 즉 $y=-\\dfrac{1}{2t}x+\\dfrac{1}{2}-t$이다.\n조건 (나)에서 $y$절편이 $\\dfrac{3}{2}$이므로 $\\dfrac{1}{2}-t=\\dfrac{3}{2} \\implies t=-1$이다.\n그러므로 $\\alpha+\\beta=-2$, $\\alpha^2+\\beta^2=6$이고, $(\\alpha+\\beta)^2-2\\alpha\\beta=6$에서 $4-2\\alpha\\beta=6 \\implies \\alpha\\beta=-1$이다.\n이때 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=4+4=8>0$이므로 서로 다른 두 실근이 존재한다.\n지름 $\\overline{AB}^2=(\\beta-\\alpha)^2+(\\beta^2-\\alpha^2)^2=(\\beta-\\alpha)^2\\{1+(\\alpha+\\beta)^2\\}=8\\times (1+4)=40$이므로 $r^2=\\left(\\dfrac{\\overline{AB}}{2}\\right)^2=\\dfrac{40}{4}=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 y=-x 위 중심의 원 둘레를 포물선 y=x^2-2가 이등분할 때 반지름 제곱을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지름의 중점 조건, 수직이등분선 y절편, 두 교점 x좌표 대칭식 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=-x$와 포물선 $y=x^2-2$의 교점 지름 조건으로 바꾸어 부호 전환과 대칭식 계산을 훈련하게 했다.",
    "level": "최상",
    "primaryMethod": "원 둘레 이등분 조건에서 $AB$가 지름임을 파악하고, 중점 $P(t, -t)$와 $AB$의 수직직선 $l$의 $y$절편으로 $t=-1$을 구한 뒤 $\\overline{AB}^2$을 계산한다.",
    "decisiveStep": "두 교점의 $x$좌표 합 $\\alpha+\\beta=2t$가 곧 현 $AB$의 기울기임을 이용해 직선 $l$의 방정식을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
      "why": "high1.json H1-RPM-068: 중심 직선을 y=-x로, 포물선을 y=x^2-2로, y절편을 3/2로 바꾸어 r^2=10이 나오도록 재설계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $C$"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "점 $P$는 선분 $AB$의 중점"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2$"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선 $l$의 기울기는 $-\\dfrac{1}{2t}$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_PERP_BISECTOR"
  }
];
