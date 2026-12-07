window.examTitle = "23_팔마고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2023학년도 팔마고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "23_팔마고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/23_팔마고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.0,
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
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "외분"
    ],
    "content": "좌표평면 위의 두 점 $A(-1, 1)$, $B(a, b)$에 대하여 선분 $AB$를 $2:1$로 외분하는 점의 좌표가 $(5, 7)$일 때, $a+b$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$를 $2:1$로 외분하는 점의 좌표는 $\\left(\\dfrac{2a-(-1)}{2-1}, \\dfrac{2b-1}{2-1}\\right)=(2a+1, 2b-1)$이다.\n이 점이 $(5, 7)$이므로 $2a+1=5$에서 $a=2$, $2b-1=7$에서 $b=4$이다.\n따라서 $a+b=2+4=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 좌표가 주어졌을 때 끝점 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 공식 역산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점 직접 계산을 $2:1$ 외분점이 주어졌을 때 끝점 $B$의 좌표를 역산하는 문항으로 전환했다.",
    "level": "하",
    "primaryMethod": "$2:1$ 외분점 공식 $(2a+1, 2b-1)=(5, 7)$을 풀어 $a, b$를 구한다.",
    "decisiveStep": "외분점 공식의 부호에 주의해 $2a+1=5, 2b-1=7$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "외분점 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DIVIDE",
      "templateKey": "TPL_EXT_DIV_RECOVER_ENDPOINT",
      "why": "high1.json H1-RPM-054: 외분점 끝점 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$2:1$로 외분하는 점"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.0,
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
      "객관식",
      "직선의 방정식",
      "절편",
      "기울기"
    ],
    "content": "$x$절편이 $3$이고 기울기가 $-2$인 직선이 점 $(k, 4)$를 지날 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$x$절편이 $3$이므로 점 $(3, 0)$을 지나고 기울기가 $-2$인 직선의 방정식은 $y=-2(x-3)=-2x+6$이다.\n이 직선이 점 $(k, 4)$를 지나므로 $4=-2k+6$에서 $2k=2$, 즉 $k=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x절편과 기울기로 직선을 세워 지나는 점의 x좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선 방정식 작성 및 점 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 점과 기울기로 $y$절편을 구하는 문항을 $x$절편과 음의 기울기로 직선 위 미지 좌표 $k$를 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "점 $(3, 0)$과 기울기 $-2$로 직선 $y=-2x+6$을 구해 $(k, 4)$를 대입한다.",
    "decisiveStep": "$x$절편이 $3$임을 좌표 $(3, 0)$으로 해석한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "x절편과 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_X_INT_SLOPE_PASSING_POINT",
      "why": "high1.json H1-RPM-059: x절편과 기울기 직선 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $-2$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$x$절편이 $3$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "거리"
    ],
    "content": "점 $(a, 2)$와 직선 $4x+3y-10=0$ 사이의 거리가 $2$일 때, 모든 실수 $a$의 값의 합은? [4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "점 $(a, 2)$와 직선 $4x+3y-10=0$ 사이의 거리가 $2$이므로\n$\\dfrac{|4a+3\\cdot 2-10|}{\\sqrt{4^2+3^2}}=2$, 즉 $\\dfrac{|4a-4|}{5}=2$에서 $|4a-4|=10$이다.\n따라서 $4a-4=10$ 또는 $4a-4=-10$이므로 $a=\\dfrac{7}{2}$ 또는 $a=-\\dfrac{3}{2}$이다.\n그러므로 모든 실수 $a$의 값의 합은 $\\dfrac{7}{2}+\\left(-\\dfrac{3}{2}\\right)=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리가 주어졌을 때 점의 미지 x좌표 합을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 공식과 절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리를 구하는 순방향 문항을 거리가 $2$일 때 미지 좌표 $a$의 모든 실수 값 합을 구하는 역산 문제로 전환했다.",
    "level": "하",
    "primaryMethod": "점과 직선 사이의 거리 공식으로 $|4a-4|=10$을 세워 두 실수 $a$의 합을 구한다.",
    "decisiveStep": "절댓값 방정식 $4a-4=\\pm 10$에서 두 해를 모두 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리가 주어진 점의 좌표 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DIST",
      "templateKey": "TPL_DIST_GIVEN_COORD_SUM",
      "why": "high1.json H1-RPM-062: 거리 역산 좌표 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $4x+3y-10=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-EQUATION_BASIC",
    "conceptClusterKey": "H15-SA-10-EQUATION_BASIC",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "직선"
    ],
    "content": "연립방정식 $\\begin{cases}y=3x+a\\\\6x-2y+4=0\\end{cases}$의 해가 무수히 많을 때, 상수 $a$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$y=3x+a$를 $6x-2y+4=0$에 대입하면 $6x-2(3x+a)+4=0$, 즉 $-2a+4=0$이다.\n이 등식이 모든 $x$에 대하여 항상 성립해야 해가 무수히 많으므로 $-2a+4=0$에서 $a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식의 해가 무수히 많을 때 일치 조건으로 상수 a를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거 후 상수항 항등 조건 확인만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 존재하지 않는(평행) 조건에서 해가 무수히 많은(일치) 조건으로 전환해 유일한 $a$값을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "두 직선이 일치할 조건(대입 후 $0\\cdot x = 0$ 꼴)에서 상수항이 $0$임을 푼다.",
    "decisiveStep": "$-2a+4=0$에서 $a=2$를 바로 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "일치 조건과 연립방정식 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_LINEAR_POS",
      "templateKey": "TPL_INFINITELY_MANY_SOLUTIONS",
      "why": "high1.json H1-RPM-061: 해가 무수히 많을 일치 조건"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 무수히 많을 때"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "기울기"
    ],
    "content": "직선 $3x+ay-1=0$이 직선 $2x-6y+5=0$과 수직이고, 직선 $bx+4y-5=0$과 평행할 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "①",
    "solution": "두 직선 $3x+ay-1=0$과 $2x-6y+5=0$이 서로 수직이므로 $3\\cdot 2+a\\cdot(-6)=0$에서 $6-6a=0$, 즉 $a=1$이다.\n또한 직선 $3x+y-1=0$과 직선 $bx+4y-5=0$이 서로 평행하므로 $\\dfrac{3}{b}=\\dfrac{1}{4}\\ne\\dfrac{-1}{-5}$에서 $b=12$이다.\n따라서 $a+b=1+12=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기준 직선 하나에 대해 수직 조건과 평행 조건을 연쇄 적용하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 수직 공식 aa'+bb'=0과 평행 비례식만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 독립인 두 쌍의 직선 대신 하나의 직선 $3x+ay-1=0$이 두 조건에 모두 관여하도록 연쇄 구조로 바꿨다.",
    "level": "하",
    "primaryMethod": "수직 조건 $3\\cdot 2+a(-6)=0$으로 $a=1$을 먼저 구한 뒤 평행 비례식으로 $b=12$를 구한다.",
    "decisiveStep": "$a=1$을 확정해야 두 번째 직선 $bx+4y-5=0$과의 평행 비례식을 세울 수 있다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "일반형 수직·평행 연쇄 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PARALLEL_PERP",
      "templateKey": "TPL_CHAINED_PERP_THEN_PARALLEL",
      "why": "high1.json H1-RPM-061: 단일 기준 직선 연쇄 수직·평행"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x+ay-1=0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "중심",
      "반지름"
    ],
    "content": "방정식 $x^2+y^2+6x-4y+k=0$이 나타내는 도형은 중심이 $(a, b)$이고 반지름의 길이가 $4$인 원이다. $a+b+k$의 값은? (단, $k$는 상수) [4.3점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x+3)^2+(y-2)^2=13-k$이다.\n중심이 $(-3, 2)$이므로 $a=-3$, $b=2$이다.\n반지름의 길이가 $4$이므로 $13-k=4^2=16$에서 $k=-3$이다.\n따라서 $a+b+k=-3+2+(-3)=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 반지름이 주어졌을 때 일반형 상수항 k와 중심 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 표준형 변환 및 반지름 제곱 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $r$을 구하던 문항을 반지름이 $4$일 때 일반형 상수항 $k$를 역산하도록 변형했다.",
    "level": "하",
    "primaryMethod": "표준형 $(x+3)^2+(y-2)^2=13-k$에서 $13-k=16$으로 $k$를 구한다.",
    "decisiveStep": "반지름의 제곱 $4^2=16$을 우변 $13-k$와 같게 놓는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "반지름이 주어진 일반형 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_STANDARD",
      "templateKey": "TPL_RADIUS_TO_CONST_K",
      "why": "high1.json H1-RPM-064: 반지름 역산 상수 k"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "중심",
            "src": "stem",
            "quote": "중심이 $(a, b)$"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원이다",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $4$"
          }
        ],
        "condition": []
      }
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식 $x^2-2ax+2a+8>0$이 성립할 때, 이를 만족시키는 모든 정수 $a$의 개수는? [4.3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "이차부등식 $x^2-2ax+2a+8>0$이 모든 실수 $x$에 대하여 성립하려면 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=a^2-(2a+8)=a^2-2a-8<0$\n$(a-4)(a+2)<0$이므로 $-2<a<4$이다.\n따라서 만족시키는 정수 $a$는 $-1, 0, 1, 2, 3$으로 모두 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항상 성립하는 엄격한 이차부등식의 판별식 조건에서 정수 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D<0 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\ge 0$ 부등식의 정수 합을 $>0$ 부등식의 정수 개수로 전환해 경계값 $-2, 4$ 제외를 판별하게 했다.",
    "level": "하",
    "primaryMethod": "판별식 $D/4=a^2-2a-8<0$을 풀어 $-2<a<4$ 안의 정수 개수를 센다.",
    "decisiveStep": "$>0$이므로 $D<0$이 되어 양 끝 $-2, 4$가 포함되지 않음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "항상 성립하는 이차부등식",
      "l4": "D<0 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_ALWAYS",
      "templateKey": "TPL_STRICT_ALWAYS_POS_COUNT",
      "why": "high1.json H1-RPM-048: 엄격 부등식 정수 개수"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_EXACT_INT_COUNT",
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $a$의 개수"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "거리"
    ],
    "content": "평행한 두 직선 $2x-y+3=0$, $2x-y+k=0$ 사이의 거리가 $2\\sqrt{5}$일 때, 모든 상수 $k$의 값의 합은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "평행한 두 직선 $2x-y+3=0$과 $2x-y+k=0$ 사이의 거리가 $2\\sqrt{5}$이므로\n$\\dfrac{|k-3|}{\\sqrt{2^2+(-1)^2}}=2\\sqrt{5}$, 즉 $\\dfrac{|k-3|}{\\sqrt{5}}=2\\sqrt{5}$이다.\n따라서 $|k-3|=10$이므로 $k=13$ 또는 $k=-7$이다.\n그러므로 모든 상수 $k$의 값의 합은 $13+(-7)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행한 두 일반형 직선 사이의 거리가 주어졌을 때 상수항의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행선 거리 공식 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 두 직선에서 일반형으로 형식을 바꾸고 모든 $k$의 곱 대신 합을 묻도록 변형했다.",
    "level": "하",
    "primaryMethod": "평행선 거리 공식 $\\dfrac{|k-3|}{\\sqrt{5}}=2\\sqrt{5}$를 풀어 두 $k$값의 합을 구한다.",
    "decisiveStep": "$|k-3|=10$에서 $k=13, -7$ 두 값을 모두 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "평행한 두 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLEL_LINE_DIST",
      "templateKey": "TPL_PARALLEL_DIST_CONST_SUM",
      "why": "high1.json H1-RPM-062: 일반형 평행선 거리 상수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "모든 상수 $k$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 9,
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
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "자연수",
      "최댓값",
      "최솟값"
    ],
    "content": "학생 $x$명에게 초콜릿을 나누어 주는데 학생 한 명당 $5$개씩 주면 초콜릿 $8$개가 남고, $7$개씩 주면 맨 마지막 학생은 초콜릿을 $1$개 이상 $7$개 미만으로 받는다고 한다. 이때 가능한 자연수 $x$의 최솟값과 최댓값의 합은? [4.4점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "④",
    "solution": "전체 초콜릿의 개수는 $5x+8$개이다.\n한 명당 $7$개씩 줄 때 $x-1$명의 학생은 $7$개씩 받고 마지막 학생은 $1$개 이상 $7$개 미만으로 받으므로\n$7(x-1)+1\\le 5x+8<7(x-1)+7$, 즉 $7x-6\\le 5x+8<7x$이다.\n왼쪽 부등식 $7x-6\\le 5x+8$에서 $2x\\le 14$, $x\\le 7$이고,\n오른쪽 부등식 $5x+8<7x$에서 $2x>8$, $x>4$이다.\n따라서 $4<x\\le 7$이므로 자연수 $x$는 $5, 6, 7$이고 최솟값과 최댓값의 합은 $5+7=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "물건 분배 문장제를 연립일차부등식으로 세워 자연수 최솟값과 최댓값의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 해 범위 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 $x$의 최댓값만 묻던 문항을 엄격 부등식 $x>4$를 포함한 최솟값·최댓값의 합을 구하도록 확장했다.",
    "level": "중",
    "primaryMethod": "초콜릿 수 $5x+8$이 $7(x-1)+1$ 이상 $7(x-1)+7$ 미만임을 연립부등식으로 푼다.",
    "decisiveStep": "오른쪽 부등식 $5x+8<7x$에서 $x>4$이므로 자연수 최솟값이 $5$임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식의 활용",
      "l4": "나누어 주기 최솟값·최댓값 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINEAR_INEQ_WORD",
      "templateKey": "TPL_DISTRIBUTION_MIN_MAX_SUM",
      "why": "high1.json H1-RPM-044: 나누어 주기 최솟값+최댓값"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
          },
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "부등식",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $x$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "가우스기호",
      "정수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}x^2-2x-8<0\\\\{}[x]^2-4<0\\end{cases}$을 만족시키는 $x$의 값의 범위로 알맞은 것은? (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [4.5점]",
    "choices": [
      "$-2<x<2$",
      "$-1<x<2$",
      "$-1\\le x\\le 2$",
      "$-2\\le x<2$",
      "$-1\\le x<2$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식 $x^2-2x-8<0$은 $(x-4)(x+2)<0$이므로 $-2<x<4$이다.\n두 번째 부등식 $[x]^2-4<0$은 $-2<[x]<2$이고 $[x]$는 정수이므로 $[x]=-1, 0, 1$이다.\n따라서 $-1\\le x<2$이다.\n두 범위의 공통 부분은 $-1\\le x<2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "가우스 기호가 포함된 연립이차부등식의 등호 경계를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 값 [x]의 범위 변환 및 교집합 도출만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$[x]$의 범위를 $[x]\\in\\{-1, 0, 1\\}$로 제한하고 선지에 등호 유무를 변형한 오답들을 배치해 가우스 경계를 정확히 가리게 했다.",
    "level": "중",
    "primaryMethod": "$-2<[x]<2$에서 정수 $[x]=-1, 0, 1$을 구해 실수 범위 $-1\\le x<2$로 변환한다.",
    "decisiveStep": "$[x]=-1$은 $-1\\le x<0$, $[x]=1$은 $1\\le x<2$이므로 왼쪽 닫히고 오른쪽 열림을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "가우스 기호를 포함한 연립부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_INEQ_GAUSS",
      "templateKey": "TPL_GAUSS_BOUNDARY_PRECISION",
      "why": "high1.json H1-RPM-050: 가우스 기호 포함 연립부등식 경계 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "solution",
            "quote": "공통 부분",
            "evidenceType": "IMPLICIT"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "최대의 정수"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "기울기"
    ],
    "content": "원 $x^2+y^2=5$에 접하고 직선 $2x+y-3=0$에 평행한 두 직선 중 $y$절편이 양수인 직선의 방정식을 $y=mx+n$이라 할 때, $m+n^2$의 값은? [4.5점]",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "②",
    "solution": "직선 $2x+y-3=0$, 즉 $y=-2x+3$에 평행하므로 접선의 기울기는 $m=-2$이다.\n기울기가 $-2$이고 원 $x^2+y^2=5$에 접하는 직선의 방정식은\n$y=-2x\\pm\\sqrt{5}\\sqrt{(-2)^2+1}=-2x\\pm 5$이다.\n$y$절편이 양수이므로 $n=5$이다.\n따라서 $m+n^2=-2+5^2=23$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 직선에 평행하고 원에 접하는 직선 중 y절편이 양수인 직선을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기가 주어진 원의 접선 공식 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건에서 평행 조건으로 바꾸고 $y$절편이 양수인 직선을 지정해 $m+n^2$의 부호 계산을 확인하게 했다.",
    "level": "하",
    "primaryMethod": "평행 기울기 $m=-2$를 구해 접선 공식 $y=mx\\pm r\\sqrt{m^2+1}$에 대입한다.",
    "decisiveStep": "기울기 $-2$의 부호와 양의 $y$절편 $n=5$를 정확히 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "기울기가 주어진 원의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_PARALLEL_TANGENT_POS_YINT",
      "why": "high1.json H1-RPM-067: 평행 접선 중 양의 y절편 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "접선의 기울기",
            "evidenceType": "IMPLICIT"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $m=-2$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=5$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 12,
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "연립방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "대칭식",
      "실근"
    ],
    "content": "연립방정식 $\\begin{cases}xy+x+y=7\\\\x^2y+xy^2=12\\end{cases}$을 만족시키는 실수 $x, y$에 대하여 $x^2+y^2$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$5$",
      "$8$",
      "$10$",
      "$13$"
    ],
    "answer": "④",
    "solution": "$x+y=u$, $xy=v$라 하면 주어진 연립방정식은 $\\begin{cases}u+v=7\\\\uv=12\\end{cases}$이다.\n따라서 $u, v$는 이차방정식 $t^2-7t+12=0$, $(t-3)(t-4)=0$의 두 근이므로 $(u, v)=(3, 4)$ 또는 $(4, 3)$이다.\n(i) $(u, v)=(3, 4)$일 때: $x, y$는 이차방정식 $s^2-3s+4=0$의 두 근인데 판별식 $D=9-16=-7<0$이므로 실수 $x, y$가 존재하지 않는다.\n(ii) $(u, v)=(4, 3)$일 때: $x, y$는 이차방정식 $s^2-4s+3=0$의 두 근이며 판별식 $D=16-12=4>0$이므로 실수 $x, y$가 존재한다.\n따라서 $x+y=4$, $xy=3$이므로 $x^2+y^2=(x+y)^2-2xy=16-6=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭형 연립이차방정식에서 실근 판별식을 거쳐 x^2+y^2을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "u, v 치환 후 두 경우 중 실수 해 조건 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 얻은 두 쌍 $(3,4), (4,3)$ 중 $(3,4)$가 허근을 만드는 함정을 배치해 실수 $x, y$ 존재 판별식을 반드시 거치도록 발전시켰다.",
    "level": "중상",
    "primaryMethod": "$x+y=u, xy=v$ 치환으로 $(3,4), (4,3)$을 구한 뒤 판별식 $u^2-4v\\ge 0$을 만족하는 $(4,3)$을 선별한다.",
    "decisiveStep": "$u=3, v=4$일 때 $s^2-3s+4=0$이 허근임을 확인하고 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭식 연립이차방정식과 실근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUADRATIC",
      "templateKey": "TPL_SYMMETRIC_REAL_CHECK_SQ_SUM",
      "why": "high1.json H1-RPM-041: 실수 조건 판별식 필터링 대칭식"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x, y$"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식",
            "evidenceType": "DIRECT"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 13,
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "이차부등식",
      "정수"
    ],
    "content": "부등식 $|x^2-5|\\le 4$를 만족시키는 모든 정수 $x$의 개수는? [4.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "부등식 $|x^2-5|\\le 4$는 $-4\\le x^2-5\\le 4$와 같으므로 각 변에 $5$를 더하면 $1\\le x^2\\le 9$이다.\n(i) $x^2\\ge 1$에서 $x\\le -1$ 또는 $x\\ge 1$이다.\n(ii) $x^2\\le 9$에서 $-3\\le x\\le 3$이다.\n공통 범위는 $-3\\le x\\le -1$ 또는 $1\\le x\\le 3$이다.\n따라서 만족시키는 정수 $x$는 $-3, -2, -1, 1, 2, 3$으로 모두 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 이차부등식의 닫힌 구간 해에서 정수 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식 변환 및 정수 추출만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|x^2-a|>b$ 바깥 구간 대신 $|x^2-5|\\le 4$ 안쪽 구간으로 바꾸어 $x=0$이 제외되는 $6$개 정수를 세도록 변형했다.",
    "level": "중",
    "primaryMethod": "$-4\\le x^2-5\\le 4$를 $1\\le x^2\\le 9$로 정리해 정수 해를 구한다.",
    "decisiveStep": "$x^2\\ge 1$ 조건 때문에 $0$이 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 해",
      "l4": "절댓값 포함 이차부등식 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_QUAD_INEQ",
      "templateKey": "TPL_ABS_X2_LE_INT_COUNT",
      "why": "high1.json H1-RPM-047: 닫힌 구간 절댓값 이차부등식"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x^2-5|\\le 4$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "넓이"
    ],
    "content": "점 $P(4, 2)$에서 원 $(x-1)^2+(y+2)^2=9$에 그은 두 접선이 원과 만나는 점을 각각 $A, B$라 할 때, 선분 $AB$의 길이를 $m$이라 하자. $10m$의 값은? [4.7점]",
    "choices": [
      "$44$",
      "$46$",
      "$48$",
      "$50$",
      "$52$"
    ],
    "answer": "③",
    "solution": "원의 중심을 $C(1, -2)$라 하면 반지름의 길이는 $r=3$이고,\n$\\overline{CP}=\\sqrt{(4-1)^2+(2-(-2))^2}=\\sqrt{9+16}=5$이다.\n접선의 길이 $\\overline{PA}=\\sqrt{\\overline{CP}^2-r^2}=\\sqrt{25-9}=4$이다.\n선분 $CP$와 선분 $AB$는 서로 수직이고 교점 $H$가 $AB$의 중점이므로 직각삼각형 $CAP$의 넓이 관계에서\n$\\dfrac{1}{2}\\cdot\\overline{CA}\\cdot\\overline{PA}=\\dfrac{1}{2}\\cdot\\overline{CP}\\cdot\\overline{AH}$, 즉 $3\\cdot 4=5\\cdot\\dfrac{m}{2}$이다.\n따라서 $m=\\dfrac{24}{5}$이므로 $10m=10\\cdot\\dfrac{24}{5}=48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖 점에서의 두 접점 사이의 현(극선) 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 길이 및 직각삼각형 넓이 등식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심과 접점 사이 직각삼각형이 $3:4:5$ 피타고라스 삼각형이 되도록 재설계하고 $10m$ 값을 묻도록 변형했다.",
    "level": "중상",
    "primaryMethod": "접선 길이 $\\overline{PA}=4$를 구해 직각삼각형 $CAP$의 넓이 관계 $3\\cdot 4=5\\cdot\\dfrac{m}{2}$로 $m$을 구한다.",
    "decisiveStep": "반지름 $3$, 중심거리 $5$, 접선길이 $4$에서 소공식으로 $\\overline{AH}=\\dfrac{12}{5}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "두 접점을 잇는 선분의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_CHORD_OF_CONTACT",
      "templateKey": "TPL_TANGENT_CHORD_345",
      "why": "high1.json H1-RPM-068: 3:4:5 직각삼각형 극선 길이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "넓이 관계",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+2)^2=9$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 15,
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
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "자연수",
      "최댓값",
      "최솟값"
    ],
    "content": "농도가 $10\\%$인 소금물 $200\\text{g}$에 소금 $x\\text{g}$을 더 넣어 농도가 $20\\%$ 이상 $25\\%$ 이하인 소금물을 만들려고 할 때, 가능한 자연수 $x$의 최솟값과 최댓값의 합은? [4.7점]",
    "choices": [
      "$60$",
      "$65$",
      "$70$",
      "$75$",
      "$80$"
    ],
    "answer": "②",
    "solution": "원래 소금물 $200\\text{g}$에 들어 있는 소금의 양은 $200\\times\\dfrac{10}{100}=20\\text{g}$이다.\n소금 $x\\text{g}$을 넣은 후의 농도가 $20\\%$ 이상 $25\\%$ 이하이므로\n$\\dfrac{20}{100}\\le\\dfrac{20+x}{200+x}\\le\\dfrac{25}{100}$이다.\n왼쪽 부등식 $0.2(200+x)\\le 20+x$에서 $40+0.2x\\le 20+x$, $0.8x\\ge 20$이므로 $x\\ge 25$이다.\n오른쪽 부등식 $20+x\\le 0.25(200+x)$에서 $20+x\\le 50+0.25x$, $0.75x\\le 30$이므로 $x\\le 40$이다.\n따라서 $25\\le x\\le 40$이므로 최솟값 $25$와 최댓값 $40$의 합은 $25+40=65$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소금 추가 농도 연립부등식에서 최솟값과 최댓값의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "농도 연립부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "저농도 소금물을 섞는 대신 순수 소금 $x\\text{g}$을 추가하는 상황(분자·분모 모두 $+x$)으로 전환해 최솟값·최댓값 합을 묻도록 했다.",
    "level": "중",
    "primaryMethod": "소금의 양과 전체 소금물의 양에 모두 $x$를 더해 농도 연립부등식 $20\\%\\le\\text{농도}\\le 25\\%$를 푼다.",
    "decisiveStep": "소금만 추가할 때 분자 $20+x$와 분모 $200+x$가 동시에 증가함을 정확히 반영한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식의 활용",
      "l4": "소금 추가 농도 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SALT_WATER_INEQ",
      "templateKey": "TPL_ADD_SALT_CONCENTRATION_SUM",
      "why": "high1.json H1-RPM-044: 순수 소금 추가 농도 부등식"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
          },
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "부등식",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $x$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "삼각형",
      "거리",
      "최댓값",
      "최솟값"
    ],
    "content": "원 $x^2+y^2=1$ 위의 점 $P$와 세 점 $A(0, 3)$, $B(4, 3)$, $C(4, 0)$을 꼭짓점으로 하는 삼각형 $ABC$의 세 변 위의 점 $Q$가 있다. 선분 $PQ$의 길이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.8점]",
    "choices": [
      "$\\dfrac{33}{5}$",
      "$7$",
      "$\\dfrac{37}{5}$",
      "$\\dfrac{39}{5}$",
      "$\\dfrac{41}{5}$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2=1$의 중심 $O(0, 0)$에서 삼각형 $ABC$의 세 변 위의 점 $Q$까지의 거리의 최댓값은 $\\overline{OB}=\\sqrt{4^2+3^2}=5$이고,\n최솟값은 원점 $O$에서 변 $AC$까지의 수직 거리이다.\n직선 $AC$의 방정식은 $\\dfrac{x}{4}+\\dfrac{y}{3}=1$, 즉 $3x+4y-12=0$이므로 원점에서의 거리는 $\\dfrac{|-12|}{\\sqrt{3^2+4^2}}=\\dfrac{12}{5}$이다.\n(수선의 발 $\\left(\\dfrac{36}{25}, \\dfrac{48}{25}\\right)$은 선분 $AC$ 위에 있다.)\n원의 반지름이 $1$이므로 $\\overline{PQ}$의 최댓값은 $M=5+1=6$, 최솟값은 $m=\\dfrac{12}{5}-1=\\dfrac{7}{5}$이다.\n따라서 $M+m=6+\\dfrac{7}{5}=\\dfrac{37}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단위원 위 점과 직각삼각형 변 위 점 사이 거리의 최댓값과 최솟값 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원점-꼭짓점 최대 거리 및 원점-변 최소 수직 거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 $ABC$의 빗변 $AC$가 $3:4:5$ 직각삼각형이 되도록 좌표를 잡아 수선의 발 거리 $\\frac{12}{5}$와 $M+m$을 구하도록 심화했다.",
    "level": "상",
    "primaryMethod": "원점 $O$에서 삼각형 $ABC$의 세 변까지의 최대 거리 $\\overline{OB}=5$와 최소 거리 $\\dfrac{12}{5}$에 반지름 $1$을 더하고 뺀다.",
    "decisiveStep": "직선 $AC$까지의 수직 거리 $\\dfrac{12}{5}$가 빗변 $AC$ 위 수선의 발에 대응함을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 도형의 거리",
      "l4": "원 위 점과 삼각형 변 위 점 사이 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TO_TRIANGLE_DIST",
      "templateKey": "TPL_UNIT_CIRCLE_RIGHT_TRI_MIN_MAX",
      "why": "high1.json H1-RPM-066: 3:4:5 삼각형과 단위원 거리 합"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "수직 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=1$"
          },
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "외분",
      "내분"
    ],
    "content": "좌표평면 위의 세 점 $A(2, 6)$, $B(0, 4)$, $C(8, -3)$에 대하여 선분 $AC$ 위의 점 $P$와 점 $Q$가 다음 조건을 만족시킬 때, 직선 $PQ$의 방정식이 $y=mx+n$이다. $\\dfrac{n}{m}$의 값은?\n<div class='note-box'>(가) 점 $Q$는 선분 $AB$를 $3:1$로 외분하는 점이다.<br>(나) 선분 $BP$와 선분 $QC$는 평행하다.</div> [4.9점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "선분 $AB$를 $3:1$로 외분하는 점 $Q$의 좌표는\n$Q\\left(\\dfrac{3\\cdot 0-1\\cdot 2}{3-1}, \\dfrac{3\\cdot 4-1\\cdot 6}{3-1}\\right)=(-1, 3)$이다.\n선분 $BP$와 선분 $QC$가 평행하므로 $\\triangle ABP\\sim\\triangle AQC$이고,\n$\\overline{AB}:\\overline{AQ}=2:3$이므로 $\\overline{AP}:\\overline{AC}=2:3$이다.\n즉 점 $P$는 선분 $AC$를 $2:1$로 내분하는 점이므로\n$P\\left(\\dfrac{2\\cdot 8+1\\cdot 2}{2+1}, \\dfrac{2\\cdot(-3)+1\\cdot 6}{2+1}\\right)=(6, 0)$이다.\n두 점 $P(6, 0)$, $Q(-1, 3)$을 지나는 직선 $PQ$의 방정식은\n$y=\\dfrac{3-0}{-1-6}(x-6)=-\\dfrac{3}{7}x+\\dfrac{18}{7}$이므로 $m=-\\dfrac{3}{7}$, $n=\\dfrac{18}{7}$이다.\n따라서 $\\dfrac{n}{m}=\\dfrac{18/7}{-3/7}=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외분점과 평행선 닮음비를 결합해 내분점 P를 찾고 직선 PQ의 절편비를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 좌표, 닮음비 내분점, 직선 식 도출만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분비를 $3:1$로 바꾸어 $\\overline{AB}:\\overline{AQ}=2:3$($2:1$ 내분) 닮음을 유도하고 $P$가 $x$축 위 점 $(6, 0)$이 되도록 좌표를 재설계했다.",
    "level": "상",
    "primaryMethod": "외분점 $Q(-1, 3)$을 구하고 $BP\\parallel QC$ 닮음비 $2:3$을 이용해 $AC$의 $2:1$ 내분점 $P$를 구한다.",
    "decisiveStep": "$3:1$ 외분점 $Q$에 대해 $\\overline{AB}:\\overline{AQ}=2:3$이므로 $P$가 $AC$를 $2:1$로 내분함을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "평행선과 선분의 비",
      "l4": "외분점과 평행선 닮음 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXT_DIV_PARALLEL_LINE",
      "templateKey": "TPL_3_1_EXT_2_1_INT_LINE",
      "why": "high1.json H1-RPM-061: 3:1 외분과 평행선 닮음 결합"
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
            "quote": "직선 $PQ$의 방정식"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$3:1$로 외분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "내분",
            "src": "solution",
            "quote": "$2:1$로 내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.0,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "이등분선",
      "넓이"
    ],
    "content": "직선 $y=-x+4$ 위의 서로 다른 두 점 $P, Q$가 두 직선 $x+2y-2=0$, $2x-y-4=0$으로부터 같은 거리에 있을 때, 삼각형 $OPQ$의 넓이는? (단, $O$는 원점이다.) [5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "두 직선 $x+2y-2=0$, $2x-y-4=0$으로부터 같은 거리에 있는 점 $(x, y)$는\n$\\dfrac{|x+2y-2|}{\\sqrt{5}}=\\dfrac{|2x-y-4|}{\\sqrt{5}}$, 즉 $x+2y-2=\\pm(2x-y-4)$를 만족시킨다.\n(i) $x+2y-2=2x-y-4$일 때: $x-3y-2=0$. 이를 $y=-x+4$와 연립하면 $4x-14=0$에서 $P\\left(\\dfrac{7}{2}, \\dfrac{1}{2}\\right)$이다.\n(ii) $x+2y-2=-(2x-y-4)$일 때: $3x+y-6=0$. 이를 $y=-x+4$와 연립하면 $2x-2=0$에서 $Q(1, 3)$이다.\n선분 $PQ$의 길이는 $\\overline{PQ}=\\sqrt{\\left(\\dfrac{7}{2}-1\\right)^2+\\left(\\dfrac{1}{2}-3\\right)^2}=\\dfrac{5\\sqrt{2}}{2}$이고,\n원점 $O(0, 0)$에서 직선 $x+y-4=0$까지의 거리는 $\\dfrac{|-4|}{\\sqrt{2}}=2\\sqrt{2}$이다.\n따라서 삼각형 $OPQ$의 넓이는 $\\dfrac{1}{2}\\times\\dfrac{5\\sqrt{2}}{2}\\times 2\\sqrt{2}=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 각의 이등분선과 주어진 직선의 교점 P, Q가 만드는 삼각형 OPQ 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각의 이등분선 두 방정식 도출 및 교점·높이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 각의 이등분선 두 개와 직선 $y=-x+4$의 교점을 구한 뒤 밑변·높이로 삼각형 넓이를 계산하도록 숫자를 재구성했다.",
    "level": "중상",
    "primaryMethod": "두 직선으로부터 같은 거리에 있는 자취(각의 이등분선 2개)와 $y=-x+4$의 교점 $P, Q$를 구한다.",
    "decisiveStep": "절댓값 등식에서 두 개의 각의 이등분선 $x-3y-2=0$, $3x+y-6=0$을 모두 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "각의 이등분선의 방정식",
      "l4": "두 직선의 각의 이등분선과 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ANGLE_BISECTOR_LINES",
      "templateKey": "TPL_TWO_LINES_BISECTORS_TRI_AREA",
      "why": "high1.json H1-RPM-062: 각의 이등분선 교점 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $OPQ$의 넓이"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에 있을 때",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원점",
            "src": "stem",
            "quote": "원점"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원",
      "중심",
      "반지름"
    ],
    "content": "<서술형 1>\n두 점 $A(-3, 2)$, $B(5, -4)$를 지름의 양 끝점으로 하는 원의 중심의 좌표, 반지름의 길이, 원의 방정식을 구하는 과정을 각각 서술하시오. [4점]",
    "choices": [],
    "answer": "중심 (1, -1), 반지름 5, (x-1)^2+(y+1)^2=25",
    "solution": "원의 중심은 선분 $AB$의 중점이므로 중심의 좌표는 $\\left(\\dfrac{-3+5}{2}, \\dfrac{2+(-4)}{2}\\right)=(1, -1)$이다.\n원의 반지름의 길이 $r$은 중심 $(1, -1)$과 점 $A(-3, 2)$ 사이의 거리이므로\n$r=\\sqrt{(1-(-3))^2+(-1-2)^2}=\\sqrt{16+9}=5$이다.\n따라서 구하는 원의 방정식은 $(x-1)^2+(y+1)^2=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지름 양 끝점으로부터 원의 중심, 반지름, 방정식을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 공식과 거리 공식 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름이 정수 $5$인 피타고라스 수 쌍으로 좌표를 재설계해 중심·반지름·표준형 서술 단계를 점검했다.",
    "level": "하",
    "primaryMethod": "선분 $AB$의 중점으로 중심을, 중심에서 $A$까지의 거리로 반지름을 구해 원의 방정식을 세운다.",
    "decisiveStep": "중점 $(1, -1)$과 거리 $5$를 차례로 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름의 양 끝점이 주어진 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_DIAMETER",
      "templateKey": "TPL_DIAMETER_ENDPOINTS_CIRCLE",
      "why": "high1.json H1-RPM-064: 지름 양 끝점 원 서술형"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "중심",
            "src": "stem",
            "quote": "중심의 좌표"
          },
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
            "quote": "중점",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "지름의 양 끝점"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "일차부등식",
    "tags": [
      "서술형",
      "절댓값",
      "부등식"
    ],
    "content": "<서술형 2>\n부등식 $|x-1|+|x+3|\\le 6$을 만족시키는 $x$의 값의 범위를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-4\\le x\\le 2$",
    "solution": "(i) $x<-3$일 때: $-(x-1)-(x+3)\\le 6$에서 $-2x-2\\le 6$, $x\\ge -4$이므로 $-4\\le x<-3$이다.\n(ii) $-3\\le x<1$일 때: $-(x-1)+(x+3)\\le 6$에서 $4\\le 6$은 항상 성립하므로 $-3\\le x<1$이다.\n(iii) $x\\ge 1$일 때: $(x-1)+(x+3)\\le 6$에서 $2x+2\\le 6$, $x\\le 2$이므로 $1\\le x\\le 2$이다.\n(i)~(iii)을 종합하면 구하는 $x$의 값의 범위는 $-4\\le x\\le 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값의 합 부등식을 3구간으로 나누어 푸는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분리 및 닫힌 구간 합산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비대칭 경계 $x=-3, 1$과 닫힌 부등호($\\le 6$)로 전환해 중간 구간 항등 성립과 양 끝 구간 결합을 서술하게 했다.",
    "level": "중",
    "primaryMethod": "$x=-3, 1$을 기준으로 3개 구간으로 나누어 각 구간의 해를 합친다.",
    "decisiveStep": "$-3\\le x<1$ 구간에서 $4\\le 6$이 항상 성립함을 정확히 서술한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "두 절댓값 합 부등식 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQUALITY",
      "templateKey": "TPL_DOUBLE_ABS_ASYM_LE_ESSAY",
      "why": "high1.json H1-RPM-045: 비대칭 절댓값 닫힌 구간 서술형"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x-1|+|x+3|\\le 6$"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-1|+|x+3|",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "평면좌표",
      "직사각형",
      "거리"
    ],
    "content": "<서술형 3>\n직사각형 $ABCD$의 내부의 한 점 $P$에 대하여 $\\overline{PA}^2+\\overline{PC}^2=\\overline{PB}^2+\\overline{PD}^2$이 성립함을 좌표평면을 활용하여 증명하시오. [5점]",
    "choices": [],
    "answer": "증명 완료",
    "solution": "직사각형 $ABCD$의 꼭짓점 $A$를 원점, 변 $AB$를 $x$축, 변 $AD$를 $y$축 위에 놓아 네 꼭짓점을 $A(0, 0)$, $B(a, 0)$, $C(a, b)$, $D(0, b)$ ($a>0, b>0$)라 하고, 내부의 점 $P$를 $P(x, y)$라 하자.\n두 점 사이의 거리 공식에 의하여\n$\\overline{PA}^2+\\overline{PC}^2=(x^2+y^2)+\\{(x-a)^2+(y-b)^2\\}$\n이고,\n$\\overline{PB}^2+\\overline{PD}^2=\\{(x-a)^2+y^2\\}+\\{x^2+(y-b)^2\\}$이다.\n우변의 항을 재배열하면 좌변과 완전히 같으므로 $\\overline{PA}^2+\\overline{PC}^2=\\overline{PB}^2+\\overline{PD}^2$이 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 내부 점 P의 네 꼭짓점 거리 제곱 합 성질을 좌표평면으로 증명하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표축 설정 및 거리 제곱 항 비교만으로 완결되는 순수 수식 증명임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행사변형 대각선 성질과 중선정리 대신 직사각형 내부 점 $P$의 대각선 꼭짓점 거리 제곱 합 성질 증명으로 전환했다.",
    "level": "중",
    "primaryMethod": "직사각형의 두 변을 좌표축에 맞추어 좌표를 설정한 뒤 거리 제곱 합을 전개 비교한다.",
    "decisiveStep": "$A(0,0), B(a,0), C(a,b), D(0,b), P(x,y)$로 좌표를 일반화해 항등식을 보인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "직사각형 내부 점 성질 좌표 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_PROOF",
      "templateKey": "TPL_RECT_INTERIOR_POINT_PROOF",
      "why": "high1.json H1-RPM-053: 직사각형 내부 점 성질 좌표 증명"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$"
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
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "서술형",
      "직선의 방정식",
      "거리",
      "넓이"
    ],
    "content": "<서술형 4>\n두 직선 $x+y-6=0$, $2x-y=0$의 교점을 지나는 직선 중 원점에서의 거리가 $2$인 서로 다른 두 직선을 $l, m$이라 하자. 두 직선 $l, m$과 $x$축으로 둘러싸인 삼각형의 넓이를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{32}{3}$",
    "solution": "두 직선 $x+y-6=0$, $2x-y=0$을 연립하여 풀면 $3x-6=0$에서 $x=2$, $y=4$이므로 교점은 $P(2, 4)$이다.\n(i) 직선이 $y$축에 평행한 경우: 점 $(2, 4)$를 지나는 직선 $x=2$는 원점에서의 거리가 $2$이므로 조건을 만족시킨다.\n(ii) 직선이 $y$축에 평행하지 않은 경우: 기울기를 $k$라 하면 $y=k(x-2)+4$, 즉 $kx-y-2k+4=0$이다.\n원점에서의 거리가 $2$이므로 $\\dfrac{|-2k+4|}{\\sqrt{k^2+1}}=2$의 양변을 제곱하면\n$4k^2-16k+16=4k^2+4$에서 $16k=12$, 즉 $k=\\dfrac{3}{4}$이다.\n따라서 다른 한 직선은 $y=\\dfrac{3}{4}(x-2)+4$, 즉 $3x-4y+10=0$이다.\n두 직선 $x=2$와 $3x-4y+10=0$의 $x$절편은 각각 $2$와 $-\\dfrac{10}{3}$이므로 $x$축 위 밑변의 길이는 $2-\\left(-\\dfrac{10}{3}\\right)=\\dfrac{16}{3}$이고, 높이는 교점 $P(2, 4)$의 $y$좌표 $4$이다.\n그러므로 구하는 삼각형의 넓이는 $\\dfrac{1}{2}\\times\\dfrac{16}{3}\\times 4=\\dfrac{32}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 교점을 지나며 원점 거리가 2인 두 직선(y축 평행 포함)과 x축 삼각형 넓이를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y축 평행 케이스 분리, 기울기 결정, x절편 삼각형 넓이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 좌표를 $(2, 4)$로 두어 두 직선 중 하나가 $y$축에 평행한 $x=2$가 되도록 설계해 기울기 미존재 케이스를 반드시 서술하게 했다.",
    "level": "상",
    "primaryMethod": "교점 $(2, 4)$를 지나는 $y$축 평행 직선 $x=2$와 기울기 $k$ 직선으로 나누어 두 직선과 $x$절편을 구한다.",
    "decisiveStep": "기울기 $k$ 방정식이 일차식 $16k=12$로 축퇴하므로 나머지 한 직선이 $x=2$임을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "교점 통과·원점 거리·삼각형 넓이 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_DIST_TRIANGLE",
      "templateKey": "TPL_VERTICAL_LINE_DEGENERATE_K_AREA",
      "why": "high1.json H1-RPM-062: y축 평행 직선 포함 삼각형 넓이 서술형"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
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
            "term": "거리",
            "src": "stem",
            "quote": "원점에서의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
