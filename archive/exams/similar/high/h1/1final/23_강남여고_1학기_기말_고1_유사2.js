window.examTitle = "23_강남여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "23_강남여고_1학기_기말_고1_유사2";

window.questionBank = [
  {
    "id": 1,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": null,
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "절댓값"
    ],
    "content": "연립부등식 $\\begin{cases} |x-1| \\lt 3 \\\\ 2x+3 \\ge 5 \\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [3.6점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식 $|x-1|<3$에서 $-3<x-1<3$이므로 $-2<x<4$이다.\n두 번째 부등식 $2x+3\\ge 5$에서 $2x\\ge 2$이므로 $x\\ge 1$이다.\n두 해의 공통부분은 $1\\le x<4$이므로 정수 $x$는 $1, 2, 3$이다.\n따라서 구하는 합은 $1+2+3=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식과 일차부등식의 연립해에서 정수 해의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 해제와 공통 범위 내 정수 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 일차 연립부등식 개수 세기에서 절댓값 부등식을 결합해 정수 해의 합을 묻는 구조로 변형했다.",
    "level": "하",
    "primaryMethod": "절댓값 부등식 $|x-1|<3$과 일차부등식 $2x+3\\ge 5$의 공통 구간 $1\\le x<4$의 정수를 합산한다.",
    "decisiveStep": "공통 범위 $1\\le x<4$에서 $x=1$ 포함, $x=4$ 제외를 가려 $1, 2, 3$을 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046: 절댓값 일차부등식을 결합하고 정수 개수를 합으로 전환"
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
            "quote": "모든 정수 $x$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "두 해의 공통부분은 $1\\le x<4$",
            "evidenceType": "IMPLIED"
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
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-1| \\lt 3"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 2,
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
    "content": "두 점 $A(1, -2)$, $B(5, a)$ 사이의 거리가 $5$일 때, 모든 실수 $a$의 값의 합은? [3.6점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(5-1)^2+(a-(-2))^2}=5$이다.\n양변을 제곱하면 $16+(a+2)^2=25$이므로 $(a+2)^2=9$이다.\n따라서 $a+2=\\pm 3$에서 $a=1$ 또는 $a=-5$이다.\n그러므로 모든 실수 $a$의 값의 합은 $1+(-5)=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리가 주어졌을 때 미지 y좌표의 모든 실수 값 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 양변 제곱과 이차방정식 두 해 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 $a$ 하나만 고르던 문제에서 두 실수 해를 모두 구해 합산하는 구조로 변형했다.",
    "level": "하",
    "primaryMethod": "거리 공식 $4^2+(a+2)^2=5^2$을 만족하는 두 실수 $a=1, -5$를 모두 구해 합산한다.",
    "decisiveStep": "양수 제한을 없애 $a=1$과 $a=-5$ 두 해를 모두 더해 $-4$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-053: 양수 제한을 제거하고 미지 좌표의 모든 실수 해 합을 묻도록 전환"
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
            "quote": "모든 실수 $a$의 값의 합"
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
    "templateKey": "TPL_DISTANCE_UNKNOWN",
    "rpmPrimaryRecordId": "H1-RPM-053",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 3,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표",
    "tags": [
      "객관식",
      "내분",
      "외분"
    ],
    "content": "두 점 $A(-3, 2)$, $B(3, 5)$를 이은 선분 $AB$를 $1:2$로 내분하는 점을 $P$, $1:2$로 외분하는 점을 $Q$라 할 때, 두 점 $P, Q$ 사이의 거리는? [3.6점]",
    "choices": [
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$5\\sqrt{5}$",
      "$6\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "선분 $AB$를 $1:2$로 내분하는 점 $P$의 좌표는 $\\left(\\dfrac{1\\cdot 3+2\\cdot (-3)}{1+2},\\ \\dfrac{1\\cdot 5+2\\cdot 2}{1+2}\\right)=(-1, 3)$이다.\n선분 $AB$를 $1:2$로 외분하는 점 $Q$의 좌표는 $\\left(\\dfrac{1\\cdot 3-2\\cdot (-3)}{1-2},\\ \\dfrac{1\\cdot 5-2\\cdot 2}{1-2}\\right)=(-9, -1)$이다.\n따라서 두 점 $P, Q$ 사이의 거리는 $\\overline{PQ}=\\sqrt{(-9-(-1))^2+(-1-3)^2}=\\sqrt{64+16}=\\sqrt{80}=4\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 A, B의 1:2 내분점과 외분점 사이의 거리를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분점·외분점 공식 계산과 두 점 거리 공식 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분·외분 비율을 $2:1$에서 $1:2$로 바꾸어 음수 분모의 외분점 좌표를 구하게 했다.",
    "level": "하",
    "primaryMethod": "$1:2$ 내분점 $P(-1, 3)$과 외분점 $Q(-9, -1)$의 좌표를 구한 뒤 두 점 사이의 거리를 계산한다.",
    "decisiveStep": "외분비 $1:2$의 방향이 $A$ 바깥쪽임에 유의해 $Q(-9, -1)$을 정확히 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_EXTERNAL",
      "why": "high1.json H1-RPM-056: 2:1 비율을 m<n인 1:2 비율로 바꾸어 A 바깥쪽 외분점 거리 계산"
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
            "quote": "두 점 $P, Q$ 사이의 거리"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점 $Q$의 좌표"
          }
        ],
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분하는 점"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH",
    "rpmPrimaryRecordId": "H1-RPM-056",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 4,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표",
    "tags": [
      "객관식",
      "무게중심",
      "좌표"
    ],
    "content": "세 점 $A(2, 1)$, $B(-1, 5)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(3, 2)$일 때, $a+b$의 값은? [3.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "삼각형 $ABC$의 무게중심 $G$의 좌표는 $\\left(\\dfrac{2+(-1)+a}{3},\\ \\dfrac{1+5+b}{3}\\right)=(3, 2)$이다.\n$\\dfrac{1+a}{3}=3$에서 $a=8$이고, $\\dfrac{6+b}{3}=2$에서 $b=0$이다.\n따라서 $a+b=8+0=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 좌표가 주어졌을 때 한 꼭짓점의 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식 대입과 일차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 꼭짓점으로 무게중심을 구하는 대신 무게중심이 주어졌을 때 꼭짓점 $C$를 역산하도록 변형했다.",
    "level": "하",
    "primaryMethod": "무게중심 공식 $\\frac{2-1+a}{3}=3$, $\\frac{1+5+b}{3}=2$로 꼭짓점 $C$의 좌표를 역산한다.",
    "decisiveStep": "세 좌표 평균이 무게중심임을 이용해 미지 꼭짓점 $C(8, 0)$을 역으로 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_DIRECT",
      "why": "high1.json H1-RPM-057: 무게중심 직접 구하기를 무게중심으로부터 꼭짓점 좌표 역산으로 전환"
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
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$의 좌표"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "세 점 $A(2, 1)$, $B(-1, 5)$, $C(a, b)$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_REVERSE",
    "rpmPrimaryRecordId": "H1-RPM-057",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 5,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선",
      "절편"
    ],
    "content": "점 $(2, -3)$을 지나고 직선 $x-3y+4=0$에 수직인 직선의 $y$절편은? [3.6점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "직선 $x-3y+4=0$을 정리하면 $y=\\dfrac{1}{3}x+\\dfrac{4}{3}$이므로 기울기는 $\\dfrac{1}{3}$이다.\n이 직선에 수직인 직선의 기울기는 $-3$이다.\n점 $(2, -3)$을 지나고 기울기가 $-3$인 직선의 방정식은 $y-(-3)=-3(x-2)$, 즉 $y=-3x+3$이다.\n따라서 구하는 $y$절편은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "한 점을 지나고 주어진 직선에 수직인 직선의 y절편을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 -3 도출과 점-기울기 직선 정리만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건을 수직 조건으로 바꾸고 직선식에서 $y$절편을 추출하도록 변형했다.",
    "level": "하",
    "primaryMethod": "주어진 직선의 기울기 $\\frac{1}{3}$에서 수직 기울기 $-3$을 구해 직선의 $y$절편을 찾는다.",
    "decisiveStep": "평행이 아닌 수직 조건으로 기울기 곱 $-1$을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: 평행 직선 방정식 구하기를 수직 직선의 y절편 구하기로 변형"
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
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기는 $-3$"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $x-3y+4=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERPENDICULAR",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 6,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": null,
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의방정식",
      "거리"
    ],
    "content": "점 $(1, -2)$를 중심으로 하고 반지름의 길이가 $r$인 원이 직선 $3x+4y-10=0$과 접할 때, 상수 $r$의 값은? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "원이 직선에 접하므로 원의 중심 $(1, -2)$에서 직선 $3x+4y-10=0$까지의 거리가 반지름 $r$과 같다.\n따라서 $r=\\dfrac{|3\\cdot 1+4\\cdot (-2)-10|}{\\sqrt{3^2+4^2}}=\\dfrac{|-15|}{5}=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중심이 원점이 아닌 원과 직선의 접선 조건으로 반지름을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 공식 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원에서 중심이 $(1, -2)$인 원으로 바꾸어 점과 직선 거리 공식을 온전히 쓰게 했다.",
    "level": "중",
    "primaryMethod": "원 중심 $(1, -2)$에서 직선 $3x+4y-10=0$까지의 거리가 반지름 $r$과 같음을 이용한다.",
    "decisiveStep": "중심이 원점이 아니므로 거리 공식 분자에 $(1, -2)$를 정확히 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
      "why": "high1.json H1-RPM-068: 원점 중심을 (1, -2)로 이동시켜 중심-직선 거리 공식 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "직선 $3x+4y-10=0$까지의 거리"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x+4y-10=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 7,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": null,
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "직선"
    ],
    "content": "직선 $2x-3y+4=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 직선이 점 $(1, 2)$를 지날 때, 상수 $a$의 값은? [3.6점]",
    "choices": [
      "$-3$",
      "$-\\dfrac{5}{2}$",
      "$-2$",
      "$-\\dfrac{3}{2}$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "직선 $2x-3y+4=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 직선의 방정식은\n$2(x-a)-3(y+1)+4=0$이다.\n이 직선이 점 $(1, 2)$를 지나므로 대입하면 $2(1-a)-3(2+1)+4=0$이다.\n$2-2a-9+4=0 \\implies -2a-3=0$이므로 $a=-\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 평행이동 후 한 정점을 지날 조건으로 x축 이동량 a를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 치환과 정점 대입 일차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지 이동 방향을 $x$축으로 바꾸고 분수 해가 나오도록 계수를 재구성했다.",
    "level": "중",
    "primaryMethod": "직선의 평행이동 식 $2(x-a)-3(y+1)+4=0$에 점 $(1, 2)$를 대입해 $a$를 구한다.",
    "decisiveStep": "미지수를 $y$축 이동량에서 $x$축 이동량 $a$로 바꾸어 부호 $-a$를 정확히 처리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-074: 미지 이동량을 y축에서 x축으로 전환하고 분수 해 -3/2 유도"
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
            "quote": "상수 $a$의 값"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한 직선"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $2x-3y+4=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-074",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
      "인수분해"
    ],
    "content": "삼차방정식 $x^3-3x^2-4x+12=0$의 세 실근을 $\\alpha, \\beta, \\gamma$ ($\\alpha \\lt \\beta \\lt \\gamma$)라 할 때, $\\gamma-\\alpha$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x^3-3x^2-4x+12=x^2(x-3)-4(x-3)=(x-3)(x^2-4)=(x+2)(x-2)(x-3)=0$이다.\n따라서 세 실근은 $-2, 2, 3$이므로 $\\alpha=-2, \\beta=2, \\gamma=3$이다.\n그러므로 $\\gamma-\\alpha=3-(-2)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식을 인수분해해 최대 실근과 최소 실근의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 묶기 인수분해와 두 근의 차 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 근 중 하나만 고르는 대신 가장 큰 근과 가장 작은 근의 차를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "삼차식을 $(x+2)(x-2)(x-3)=0$으로 인수분해한 뒤 $\\gamma-\\alpha$를 계산한다.",
    "decisiveStep": "세 근 $-2, 2, 3$ 중 최댓값과 최솟값의 차 $3-(-2)=5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039: 가장 큰 근 gamma만 묻던 것을 최대 근과 최소 근의 차 gamma-alpha로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "세 실근"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+2)(x-2)(x-3)=0",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-3x^2-4x+12=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.6,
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
      "중근"
    ],
    "content": "연립방정식 $\\begin{cases} x-y=2 \\\\ xy+2y+4=0 \\end{cases}$의 해를 $x=a, y=b$라 할 때, $a^2+b^2$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "첫 번째 식에서 $x=y+2$이므로 이를 두 번째 식에 대입하면 $(y+2)y+2y+4=0$, 즉 $y^2+4y+4=0$이다.\n$(y+2)^2=0$에서 $y=-2$이고, $x=-2+2=0$이다.\n따라서 $a=0, b=-2$이므로 $a^2+b^2=0^2+(-2)^2=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식과 이차식의 연립방정식에서 유일한 해를 구해 제곱합을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거 후 완전제곱식 중근 풀이와 제곱합 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=y+2$ 대입으로 완전제곱식이 나오도록 식을 바꾸고 제곱합 $a^2+b^2$을 구하게 했다.",
    "level": "중",
    "primaryMethod": "$x=y+2$를 대입해 얻은 $(y+2)^2=0$에서 해 $(0, -2)$를 구한 뒤 $a^2+b^2$을 계산한다.",
    "decisiveStep": "두 번째 식이 $y$에 대한 완전제곱식 $(y+2)^2=0$으로 정리됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-041: x 대입 소거 및 목표를 a+b에서 a^2+b^2으로 전환"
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
            "quote": "$a^2+b^2$의 값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(y+2)^2=0",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "subUnit": "치환과 연립방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": null,
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "절댓값",
      "정수"
    ],
    "content": "부등식 $|x+1|+2|x-2| \\le 7$을 만족시키는 정수 $x$의 개수는? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "절댓값 기호 안이 $0$이 되는 $x=-1, 2$를 기준으로 세 구간으로 나누어 푼다.\n(i) $x<-1$일 때: $-(x+1)-2(x-2)\\le 7 \\implies -3x+3\\le 7 \\implies x\\ge -\\dfrac{4}{3}$이므로 $-\\dfrac{4}{3}\\le x<-1$이다. (정수 없음)\n(ii) $-1\\le x<2$일 때: $(x+1)-2(x-2)\\le 7 \\implies -x+5\\le 7 \\implies x\\ge -2$이므로 $-1\\le x<2$이다.\n(iii) $x\\ge 2$일 때: $(x+1)+2(x-2)\\le 7 \\implies 3x-3\\le 7 \\implies x\\le \\dfrac{10}{3}$이므로 $2\\le x\\le \\dfrac{10}{3}$이다.\n(i)~(iii)을 합치면 $-\\dfrac{4}{3}\\le x\\le \\dfrac{10}{3}$이므로 정수 $x$는 $-1, 0, 1, 2, 3$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 다른 두 절댓값 합의 부등식을 만족시키는 정수 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-1, 2 기준 3개 구간 분할 풀이와 분수 경계 내 정수 계수만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 계수 절댓값 합에 계수 $2$를 도입해 비대칭 구간과 분수 경계를 처리하도록 변형했다.",
    "level": "중",
    "primaryMethod": "절댓값 내부 영점 $-1, 2$로 구간을 나누어 분수 경계 $-\\frac{4}{3}\\le x\\le \\frac{10}{3}$ 안의 정수를 센다.",
    "decisiveStep": "왼쪽 경계 $-\\frac{4}{3}=-1.33\\dots$와 오른쪽 경계 $\\frac{10}{3}=3.33\\dots$ 사이의 정수가 $-1\\sim 3$임을 가린다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046: 두 절댓값에 비대칭 계수 1, 2를 부여하고 등호 포함 부등식으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "세 구간으로 나누어 푼다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x+1|+2|x-2| \\le 7"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "-\\dfrac{4}{3}\\le x\\le \\dfrac{10}{3}"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
      "판별식"
    ],
    "content": "두 함수 $f(x)=mx^2-2x+3$, $g(x)=-x^2+2mx+1$에 대하여 모든 실수 $x$에 대하여 $g(x) \\lt f(x)$를 만족시키는 실수 $m$의 값의 범위는? [4.0점]",
    "choices": [
      "$-1 \\le m \\lt 1$",
      "$-1 \\lt m \\le 1$",
      "$-1 \\le m \\le 1$",
      "$m \\gt -1$",
      "$0 \\le m \\lt 1$"
    ],
    "answer": "①",
    "solution": "모든 실수 $x$에 대하여 $f(x)-g(x)=(m+1)x^2-2(m+1)x+2>0$이 성립해야 한다.\n(i) $m+1=0$, 즉 $m=-1$일 때: $2>0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $m+1\\ne 0$일 때: 아래로 볼록하고 판별식 $D<0$이어야 하므로 $m+1>0$이고 $\\dfrac{D}{4}=(m+1)^2-2(m+1)=(m+1)(m-1)<0$이다.\n따라서 $-1<m<1$이다.\n(i), (ii)를 합치면 구하는 실수 $m$의 값의 범위는 $-1\\le m<1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 실수 x에 대하여 f(x)>g(x)가 성립하도록 하는 최고차항 매개변수 m의 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수 m+1=0 확인과 판별식 D<0 부등식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 조합을 바꾸어 $m=-1$ 경계 포함 여부와 판별식 부등식을 깔끔하게 풀도록 구성했다.",
    "level": "중",
    "primaryMethod": "$f(x)-g(x)=(m+1)x^2-2(m+1)x+2>0$에서 $m=-1$인 경우와 $m>-1$일 때 $D<0$인 경우를 나눈다.",
    "decisiveStep": "$m=-1$일 때 상수 $2>0$이 성립해 왼쪽 등호가 포함됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-047: 이차항 계수가 m+1로 묶이도록 식을 재설계해 m=-1 경계 판별 유도"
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
            "src": "stem",
            "quote": "실수 $m$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$m+1=0$, 즉 $m=-1$일 때",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-1\\le m<1"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 12,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선",
      "기울기"
    ],
    "content": "세 직선 $x+2y=4$, $2x-3y=1$, $ax+y=3$의 세 교점을 꼭짓점으로 하는 삼각형이 직각삼각형일 때, 모든 상수 $a$의 값의 곱은? [4.0점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "세 직선의 기울기는 각각 $-\\dfrac{1}{2}$, $\\dfrac{2}{3}$, $-a$이므로 앞의 두 직선은 서로 수직이 아니다.\n또한 앞의 두 직선의 교점 $(2, 1)$을 세 번째 직선 $ax+y=3$이 지나면 삼각형이 만들어지지 않으므로 $2a+1\\ne 3$, 즉 $a\\ne 1$이어야 한다.\n직각삼각형이 되려면 세 번째 직선 $ax+y=3$이 앞의 두 직선 중 하나와 수직이어야 한다.\n(i) $x+2y=4$와 수직일 때: $\\left(-\\dfrac{1}{2}\\right)(-a)=-1 \\implies a=-2$\n(ii) $2x-3y=1$과 수직일 때: $\\left(\\dfrac{2}{3}\\right)(-a)=-1 \\implies a=\\dfrac{3}{2}$\n두 값 모두 $a\\ne 1$을 만족하므로 모든 상수 $a$의 값의 곱은 $(-2)\\times \\dfrac{3}{2}=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선이 직각삼각형을 이룰 조건으로 미지 기울기 매개변수 a의 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 곱=-1 조건 2가지와 한 점 교차 제외 조건 확인만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 교점 $(2, 1)$을 피하면서 수직이 되는 두 $a$값의 곱 $-3$을 구하도록 재설계했다.",
    "level": "중",
    "primaryMethod": "세 번째 직선이 나머지 두 직선과 각각 수직인 경우를 구하고, 세 직선이 한 점에서 만나는 $a=1$을 제외한다.",
    "decisiveStep": "세 직선이 한 점 $(2, 1)$에서 만나 삼각형을 이루지 않는 $a=1$ 조건을 반드시 점검한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: 세 직선 계수를 새로 구성하고 한 점 교차 제외 조건을 함께 검증하도록 설계"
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
            "quote": "모든 상수 $a$의 값의 곱"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "세 직선의 기울기"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "세 직선 $x+2y=4$, $2x-3y=1$, $ax+y=3$"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "세 교점"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 13,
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "항등식",
      "거리"
    ],
    "content": "직선 $2x-y+4+k(x+3y-5)=0$이 실수 $k$의 값에 관계없이 항상 점 $P$를 지날 때, 점 $P$와 직선 $3x-4y+1=0$ 사이의 거리는? [4.0점]",
    "choices": [
      "$2$",
      "$\\sqrt{5}$",
      "$3$",
      "$\\sqrt{10}$",
      "$4$"
    ],
    "answer": "①",
    "solution": "주어진 직선이 실수 $k$에 관계없이 항상 점 $P$를 지나므로 $2x-y+4=0$과 $x+3y-5=0$을 동시에 만족한다.\n$y=2x+4$를 $x+3y-5=0$에 대입하면 $x+3(2x+4)-5=0 \\implies 7x+7=0$이므로 $x=-1, y=2$이다.\n따라서 정점 $P$의 좌표는 $(-1, 2)$이다.\n점 $P(-1, 2)$와 직선 $3x-4y+1=0$ 사이의 거리는 $\\dfrac{|3(-1)-4(2)+1|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{|-10|}{5}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "k에 대한 항등식으로 정점 P를 구하고 다른 직선까지의 거리를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식 풀이 후 점과 직선 사이의 거리 공식 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점과 직선을 새로 구성해 점과 직선 사이의 거리가 정수 $2$로 떨어지게 했다.",
    "level": "중",
    "primaryMethod": "$k$ 항등식 연립방정식으로 정점 $P(-1, 2)$를 구한 뒤 직선 $3x-4y+1=0$까지의 거리를 구한다.",
    "decisiveStep": "두 직선 $2x-y+4=0, x+3y-5=0$을 연립해 정점 $(-1, 2)$를 먼저 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064: 정점 (-1, 2)와 3-4-5 피타고라스 직선으로 정수 거리 2가 나오도록 재설계"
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
            "quote": "사이의 거리"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$에 관계없이"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x-4y+1=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": null,
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의방정식",
      "거리"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=8$과 직선 $y=x+k$가 만나지 않도록 하는 실수 $k$의 값의 범위는? [4.0점]",
    "choices": [
      "$-7 \\lt k \\lt 1$",
      "$k \\lt -5$ 또는 $k \\gt -1$",
      "$-5 \\lt k \\lt -1$",
      "$k \\lt -1$ 또는 $k \\gt 7$",
      "$k \\lt -7$ 또는 $k \\gt 1$"
    ],
    "answer": "⑤",
    "solution": "원의 중심 $(1, -2)$에서 직선 $x-y+k=0$까지의 거리가 반지름 $2\\sqrt{2}$보다 커야 만나지 않는다.\n$\\dfrac{|1-(-2)+k|}{\\sqrt{1^2+(-1)^2}}>2\\sqrt{2} \\implies |k+3|>4$\n따라서 $k+3<-4$ 또는 $k+3>4$이므로 $k<-7$ 또는 $k>1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중심이 (1, -2)인 원과 직선이 만나지 않을 y절편 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리 > 반지름 절댓값 부등식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 $(1, -2)$인 원으로 바꾸어 평행이동된 중심과 직선 사이의 거리를 계산하게 했다.",
    "level": "중",
    "primaryMethod": "원 중심 $(1, -2)$에서 직선 $x-y+k=0$까지의 거리가 반지름 $2\\sqrt{2}$보다 크다는 부등식을 푼다.",
    "decisiveStep": "중심이 원점이 아니므로 $|1-(-2)+k|>4$의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
      "why": "high1.json H1-RPM-068: 원점 중심 원을 (1, -2) 중심 원으로 이동시켜 거리 부등식 적용"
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
            "src": "stem",
            "quote": "실수 $k$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "직선 $x-y+k=0$까지의 거리"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+2)^2=8$"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $2\\sqrt{2}$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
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
      "접선",
      "원의방정식"
    ],
    "content": "점 $A(-1, 4)$에서 원 $x^2+y^2-4x+2y-4=0$에 그은 접선의 길이는? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-2)^2+(y+1)^2=9$이므로 중심은 $C(2, -1)$, 반지름의 길이는 $r=3$이다.\n두 점 $A(-1, 4)$와 $C(2, -1)$ 사이의 거리의 제곱은 $\\overline{AC}^2=(-1-2)^2+(4-(-1))^2=9+25=34$이다.\n접점을 $T$라 하면 $\\triangle ACT$는 $\\angle ATC=90^\\circ$인 직각삼각형이므로 접선의 길이는\n$\\overline{AT}=\\sqrt{\\overline{AC}^2-r^2}=\\sqrt{34-9}=\\sqrt{25}=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 점 A에서 일반형 원에 그은 접선의 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환 후 피타고라스 정리 sqrt(AC^2-r^2) 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 중심과 외부 점을 새로 배치해 접선의 길이가 정수 $5$로 나오도록 구성했다.",
    "level": "중",
    "primaryMethod": "원을 표준형 $(x-2)^2+(y+1)^2=9$로 고쳐 중심 거리 제곱 $\\overline{AC}^2=34$에서 $r^2=9$를 뺀 제곱근을 구한다.",
    "decisiveStep": "접선 길이가 $\\sqrt{\\overline{AC}^2-r^2}=5$인 정수임을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_AT_POINT",
      "why": "high1.json H1-RPM-070: 원의 중심 (2,-1)과 반지름 3, 점 A(-1,4)로 정수 접선 길이 5 도출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선의 길이"
          }
        ],
        "method": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "표준형으로 변형하면 $(x-2)^2+(y+1)^2=9$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "사이의 거리의 제곱"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_LENGTH",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": null,
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "평행이동"
    ],
    "content": "방정식 $f(x, y)=0$이 나타내는 도형 $F$를 방정식 $f(y-1, -x+2)=0$이 나타내는 도형 $F'$으로 옮길 때, 옮겨진 점의 좌표가 $(u,v)$이면 원래 점의 좌표가 $(v-1,-u+2)$가 되는 좌표 이동을 적용한다. 이 이동에 의하여 도형 $F$ 위의 점 $P(3, 1)$은 도형 $F'$ 위의 점 $(a, b)$로 옮겨진다. $(a, b)$는? [4.0점]",
    "choices": [
      "$(-1, 4)$",
      "$(1, 4)$",
      "$(1, -4)$",
      "$(4, 1)$",
      "$(2, 3)$"
    ],
    "answer": "②",
    "solution": "도형 $F: f(x, y)=0$ 위의 점 $(3, 1)$이 도형 $F': f(y-1, -x+2)=0$ 위의 점 $(a, b)$로 옮겨지므로\n$b-1=3$, $-a+2=1$을 만족해야 한다.\n따라서 $b=4$, $a=1$이므로 옮겨진 점의 좌표는 $(1, 4)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형 방정식의 대칭·평행 합성 변환 f(y-1, -x+2)=0에 의한 점의 상을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대응 성분 방정식 b-1=3, -a+2=1 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 좌표의 부호와 평행이동 상수를 모두 바꾸어 대입 역산으로 점의 이동 좌표를 구하게 했다.",
    "level": "중",
    "primaryMethod": "변환된 식 $f(y-1, -x+2)=0$의 인수가 원래 점 $(3, 1)$이 되도록 $b-1=3, -a+2=1$을 푼다.",
    "decisiveStep": "도형 변환 식에서 $(x', y')=(a, b)$를 대입한 $(b-1, -a+2)=(3, 1)$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "이동의 합성",
      "l4": "연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_COMPOSITE",
      "templateKey": null,
      "why": "high1.json H1-RPM-078: f(-y, x+2)=0을 f(y-1, -x+2)=0으로 부호·평행이동 동시 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(a, b)$"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "$b-1=3$, $-a+2=1$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "$f(y-1, -x+2)=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_POINT",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "최솟값"
    ],
    "content": "꼭짓점이 반시계 방향 순서로 $A, B, C, D$이고 $\\overline{AB}=7$, $\\overline{AD}=8$인 직사각형 $ABCD$가 있다. 변 $AD$의 중점 $M$에서 출발하여 변 $AB$ 위의 한 점 $P$와 변 $BC$ 위의 한 점 $Q$를 차례로 거쳐 변 $CD$를 $2:5$로 내분하는 점 $R$($\\overline{CR}:\\overline{RD}=2:5$)에 이르는 최단 거리는? [4.0점]",
    "choices": [
      "$15$",
      "$16$",
      "$17$",
      "$18$",
      "$19$"
    ],
    "answer": "①",
    "solution": "직사각형을 좌표평면 위에 놓아 $B(0, 0), C(8, 0), D(8, 7), A(0, 7)$이라 하자.\n그러면 변 $AD$의 중점은 $M(4, 7)$이고, 변 $CD$를 $2:5$로 내분하는 점 $R$의 좌표는 $C(8, 0)$으로부터 높이 $2$인 $(8, 2)$이다.\n점 $M(4, 7)$을 변 $AB$(직선 $x=0$)에 대하여 대칭이동한 점은 $M_1(-4, 7)$이고,\n점 $R(8, 2)$를 변 $BC$(직선 $y=0$)에 대하여 대칭이동한 점은 $R_1(8, -2)$이다.\n선분 $M_1R_1$의 방정식에서 $x=0$일 때 $y=4\\in [0, 7]$, $y=0$일 때 $x=\\dfrac{16}{3}\\in [0, 8]$이므로 선분 $M_1R_1$은 변 $AB$와 변 $BC$를 모두 지난다.\n따라서 구하는 최단 거리는 $\\overline{M_1R_1}=\\sqrt{(8-(-4))^2+(-2-7)^2}=\\sqrt{12^2+(-9)^2}=\\sqrt{225}=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 내부에서 두 변을 반사해 내분점에 이르는 3구간 최단 거리를 좌표화와 대칭이동으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 도입, 두 변 대칭이동, 변 내 교점 확인 및 3:4:5 거리 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변의 길이와 내분비를 $(7, 8)$, $2:5$로 바꾸어 $3:4:5$ 직각삼각형으로 최단 거리 $15$가 나오게 했다.",
    "level": "상",
    "primaryMethod": "직사각형을 좌표평면에 배치하고 $M$을 변 $AB$에, $R$을 변 $BC$에 대칭이동한 두 점 $M_1, R_1$ 사이의 거리를 구한다.",
    "decisiveStep": "두 대칭점 $M_1(-4, 7)$과 $R_1(8, -2)$의 연결 선분이 실제로 변 $AB, BC$를 통과함을 확인하고 $12:9:15$ 비를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
      "templateKey": "TT_LINE_REFLECTION_EQUATION",
      "why": "high1.json H1-RPM-077: 직사각형 변 길이 7, 8과 2:5 내분점으로 재설계해 최단거리 15 도출"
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
            "quote": "최단 거리"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동한 점"
          }
        ],
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$2:5$로 내분하는 점"
          }
        ],
        "condition": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_DISTANCE",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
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
      "정수"
    ],
    "content": "연립이차부등식 $\\begin{cases} x^2-4x-12 \\le 0 \\\\ x^2-(a+1)x+a \\gt 0 \\end{cases}$을 만족시키는 정수 $x$가 $6$개가 되도록 하는 음수 $a$의 값의 범위는? [4.0점]",
    "choices": [
      "$-2 \\le a \\lt -1$",
      "$-2 \\le a \\le -1$",
      "$-2 \\lt a \\le -1$",
      "$-1 \\lt a \\le 0$",
      "$-3 \\lt a \\le -2$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $(x-6)(x+2)\\le 0$의 해는 $-2\\le x\\le 6$이다.\n두 번째 부등식 $(x-a)(x-1)>0$에서 $a<0<1$이므로 해는 $x<a$ 또는 $x>1$이다.\n$x>1$과 $-2\\le x\\le 6$의 공통부분 $1<x\\le 6$에는 이미 정수 $2, 3, 4, 5, 6$의 $5$개가 들어 있다.\n따라서 전체 정수 해가 $6$개가 되려면 $-2\\le x<a$ 구간에 정수가 오직 $-2$의 $1$개만 포함되어야 한다.\n그러므로 $-2<a\\le -1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식의 정수 해가 6개가 되도록 하는 음수 매개변수 a의 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식 인수분해와 오른쪽 구간 5개 + 왼쪽 구간 1개 경계 등호 판정만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 해의 개수를 $6$개로 바꾸어 $-2<a\\le -1$의 등호 포함 여부를 가리게 했다.",
    "level": "중",
    "primaryMethod": "첫 부등식 해 $[-2, 6]$에서 $x>1$ 구간에 정수 $5$개가 있으므로 $[-2, a)$에 $-2$ 하나만 남도록 $-2<a\\le -1$을 정한다.",
    "decisiveStep": "열린 경계 $x<a$이므로 $a=-1$일 때 $-1$은 제외되어 정수가 $-2$뿐이므로 등호가 포함됨을 가린다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-048: 해 구간 [-2, 6]과 정수 6개 조건으로 -2<a<=-1 경계 등호 판별"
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
            "src": "stem",
            "quote": "음수 $a$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "공통부분 $1<x\\le 6$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립이차부등식"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-2<a\\le -1"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "허근",
      "주기"
    ],
    "content": "삼차방정식 $x^3+1=0$의 한 허근을 $\\omega$라 하고, 자연수 $n$에 대하여 $f(n)=\\dfrac{\\omega^n}{1+\\omega^{2n}}$이라 정의할 때, $f(1)+f(2)+\\cdots+f(15)$의 값은? [4.0점]",
    "choices": [
      "$-\\dfrac{5}{2}$",
      "$-2$",
      "$-\\dfrac{3}{2}$",
      "$-1$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\omega$는 $x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 $\\omega^2-\\omega+1=0$이고 $\\omega^3=-1, \\omega^6=1$이다.\n$k=1, 2, 3, 4, 5, 6$에 대하여 $f(k)$를 구하면\n$f(1)=\\dfrac{\\omega}{1+\\omega^2}=\\dfrac{\\omega}{\\omega}=1$, $f(2)=\\dfrac{\\omega^2}{1+\\omega^4}=\\dfrac{\\omega^2}{1-\\omega}=\\dfrac{\\omega^2}{-\\omega^2}=-1$,\n$f(3)=\\dfrac{-1}{1+1}=-\\dfrac{1}{2}$, $f(4)=\\dfrac{-\\omega}{1+\\omega^2}=-1$,\n$f(5)=\\dfrac{-\\omega^2}{1-\\omega}=1$, $f(6)=\\dfrac{1}{1+1}=\\dfrac{1}{2}$이다.\n$f(n)$은 $6$주기로 반복되고 $f(1)+\\cdots+f(6)=1-1-\\dfrac{1}{2}-1+1+\\dfrac{1}{2}=0$이다.\n따라서 $15=6\\times 2+3$이므로 $f(1)+\\cdots+f(15)=f(1)+f(2)+f(3)=1-1-\\dfrac{1}{2}=-\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3+1=0의 허근에 대한 유리식 f(n)의 6주기 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "omega^2-omega+1=0 대입과 6주기 합 소거 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 $x^3+1=0$으로 전환해 $6$주기 유리식 $f(n)$의 부호 변화를 추적하도록 고도화했다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=-1$, $\\omega^2-\\omega+1=0$을 이용해 $f(1)\\sim f(6)$의 값을 구하고 $6$주기 합이 $0$임을 이용해 $15$항 합을 구한다.",
    "decisiveStep": "$f(1)$부터 $f(6)$까지 $6$개 항의 합이 $0$으로 소거됨을 이용해 $f(1)+f(2)+f(3)$만 남긴다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-043: x^3=1을 x^3+1=0으로 바꾸어 3주기에서 6주기 유리식 합으로 고도화"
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
            "quote": "$f(1)+f(2)+\\cdots+f(15)$의 값"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$6$주기로 반복되고"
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
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025",
    "subUnit": "복소수의 계산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "복소수",
    "standardUnitOrder": 4
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표",
    "tags": [
      "객관식",
      "내분",
      "넓이"
    ],
    "content": "꼭짓점이 반시계 방향 순서로 $A, B, C, D$인 정사각형 $ABCD$에서 변 $AD$의 중점을 $M$이라 하자. 선분 $MB$를 $1:2$로 내분하는 점 $P$($\\overline{MP}:\\overline{PB}=1:2$)와 변 $BC$를 $1:2$로 내분하는 점 $Q$($\\overline{BQ}:\\overline{QC}=1:2$)에 대하여 삼각형 $DPQ$의 넓이를 $S$, 정사각형 $ABCD$의 넓이를 $T$라 할 때, $S=kT$를 만족시키는 실수 $k$의 값은? [4.0점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{18}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "②",
    "solution": "정사각형의 한 변의 길이를 $1$로 두고 $B(0, 0), C(1, 0), D(1, 1), A(0, 1)$이라 하면 $T=1$이고, 변 $AD$의 중점은 $M\\left(\\dfrac{1}{2}, 1\\right)$이다.\n선분 $MB$를 $1:2$로 내분하는 점 $P$의 좌표는 $\\left(\\dfrac{1\\cdot 0+2\\cdot\\frac{1}{2}}{3},\\ \\dfrac{1\\cdot 0+2\\cdot 1}{3}\\right)=\\left(\\dfrac{1}{3},\\ \\dfrac{2}{3}\\right)$이다.\n변 $BC$를 $1:2$로 내분하는 점 $Q$의 좌표는 $\\left(\\dfrac{1}{3},\\ 0\\right)$이다.\n두 점 $P, Q$의 $x$좌표가 모두 $\\dfrac{1}{3}$로 같으므로 선분 $PQ$는 $y$축에 평행하고 $\\overline{PQ}=\\dfrac{2}{3}$이다.\n점 $D(1, 1)$에서 직선 $PQ$($x=\\dfrac{1}{3}$)까지의 거리는 $1-\\dfrac{1}{3}=\\dfrac{2}{3}$이므로\n$S=\\dfrac{1}{2}\\times \\dfrac{2}{3}\\times \\dfrac{2}{3}=\\dfrac{2}{9}$이고, $k=\\dfrac{2}{9}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정사각형 내부 내분점 P, Q와 꼭짓점 D가 이루는 삼각형 넓이 비율을 좌표 도입으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단위정사각형 좌표 설정, 1:2 내분점 P, Q 계산 및 수직선분 PQ 넓이 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분비를 모두 $1:2$로 설정해 $P, Q$가 같은 수직선 위에 놓이는 기하적 성질을 활용하게 했다.",
    "level": "상",
    "primaryMethod": "정사각형을 좌표평면에 놓고 $1:2$ 내분점 $P(\\frac{1}{3}, \\frac{2}{3}), Q(\\frac{1}{3}, 0)$의 $x$좌표 일치를 이용해 넓이를 구한다.",
    "decisiveStep": "두 점 $P, Q$가 모두 직선 $x=\\frac{1}{3}$ 위에 놓여 밑변과 높이가 각각 $\\frac{2}{3}$임을 바로 읽는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "high1.json H1-RPM-055: 내분비를 1:2로 맞추어 P, Q의 x좌표 일치 및 넓이비 2/9 유도"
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
            "quote": "삼각형 $DPQ$의 넓이"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분하는 점"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "정사각형 $ABCD$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "templateKey": "TPL_AREA_SECTION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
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
      "거리"
    ],
    "content": "좌표평면 위의 두 점 $A(1, -1)$, $B(7, 7)$에 대하여 $\\angle APB=45^\\circ$를 만족시키는 점 $P$가 있다. 서로 다른 세 점 $A, B, P$를 지나는 원의 중심을 $C$라 하고 선분 $OC$의 길이를 $k$라 할 때, $k$의 최댓값은? (단, $O$는 원점이다.) [4.0점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "원주각이 $\\angle APB=45^\\circ$이므로 중심각은 $\\angle ACB=90^\\circ$이다.\n따라서 $\\triangle CAB$는 $\\overline{CA}=\\overline{CB}$인 직각이등변삼각형이다.\n선분 $AB$의 중점을 $M$이라 하면 $M(4, 3)$이고 $\\overline{AB}=\\sqrt{(7-1)^2+(7-(-1))^2}=\\sqrt{36+64}=10$이므로 $\\overline{CM}=\\dfrac{1}{2}\\overline{AB}=5$이고 $\\overline{CM}\\perp\\overline{AB}$이다.\n직선 $AB$의 기울기가 $\\dfrac{8}{6}=\\dfrac{4}{3}$이므로 선분 $CM$의 기울기는 $-\\dfrac{3}{4}$이다.\n점 $M(4, 3)$에서 기울기 $-\\dfrac{3}{4}$ 방향으로 거리 $5$만큼 떨어진 두 점은\n$(4-4, 3+3)=(0, 6)$ 또는 $(4+4, 3-3)=(8, 0)$이다.\n각각의 원점 거리 $\\overline{OC}$는 $6$ 또는 $8$이므로 $k$의 최댓값은 $8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원주각 45도 조건으로 외접원 중심 C의 두 후보 좌표를 구해 원점까지 최대 거리를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심각 90도 직각이등변삼각형 성질과 AB 수직이등분선 거리 5 이동만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 $A(1, -1), B(7, 7)$로 바꾸어 두 후보 중심이 정확히 $y$축과 $x$축 위에 놓이도록 설계했다.",
    "level": "상",
    "primaryMethod": "원주각 $45^\\circ$에서 중심각 $90^\\circ$를 얻고, $AB$의 중점 $M(4, 3)$에서 수직 방향으로 $\\frac{1}{2}\\overline{AB}=5$만큼 이동한 두 중심을 비교한다.",
    "decisiveStep": "중점 $M(4, 3)$에서 수직 기울기 $-\\frac{3}{4}$ 방향으로 거리 $5$인 두 후보 $(0, 6), (8, 0)$을 찾는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_CENTER_RADIUS",
      "why": "high1.json H1-RPM-066: A(1,-1), B(7,7)로 재설계해 외접원 중심 (0,6), (8,0) 및 최댓값 8 도출"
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
            "quote": "$k$의 최댓값"
          }
        ],
        "method": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "세 점 $A, B, P$를 지나는 원의 중심"
          }
        ],
        "given": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각이등변삼각형",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각이 $\\angle APB=45^\\circ$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_INSCRIBED_ANGLE_CENTER",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4.5,
    "questionType": "서술형",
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
      "단답형",
      "직선",
      "기울기"
    ],
    "content": "점 $(2, -5)$를 지나고 직선 $2x+6y-7=0$에 수직인 직선의 방정식을 구하는 풀이 과정을 쓰시오. [4.5점]",
    "choices": [],
    "answer": "$y=3x-11$",
    "solution": "직선 $2x+6y-7=0$을 정리하면 $y=-\\dfrac{1}{3}x+\\dfrac{7}{6}$이므로 기울기는 $-\\dfrac{1}{3}$이다.\n이 직선에 수직인 직선의 기울기를 $m$이라 하면 $-\\dfrac{1}{3}m=-1$이므로 $m=3$이다.\n기울기가 $3$이고 점 $(2, -5)$를 지나는 직선의 방정식은 $y-(-5)=3(x-2)$, 즉 $y=3x-11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "한 점을 지나고 일반형 직선에 수직인 직선의 방정식을 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 3 도출과 점-기울기 직선 정리만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 직선의 기울기를 음수로 바꾸어 수직인 직선의 기울기가 양수 $3$이 되도록 변형했다.",
    "level": "하",
    "primaryMethod": "주어진 직선의 기울기 $-\\frac{1}{3}$에서 수직 기울기 $3$을 구한 뒤 점 $(2, -5)$를 대입해 직선식을 세운다.",
    "decisiveStep": "음수 기울기 $-\\frac{1}{3}$의 수직 기울기가 양수 $3$임을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: 수직 기울기가 양수 3이 되도록 일반형 직선 부호 반전"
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
            "quote": "수직인 직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(2, -5)$"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERPENDICULAR",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4.5,
    "questionType": "서술형",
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
      "단답형",
      "연립방정식",
      "상수"
    ],
    "content": "연립방정식 $\\begin{cases} 3x+y=a \\\\ x-y=4 \\end{cases}$의 해가 연립방정식 $\\begin{cases} x+by=5 \\\\ x^2+y^2=10 \\end{cases}$의 해와 일치할 때, 두 상수 $a, b$의 값을 구하는 풀이 과정을 쓰시오. (단, $x \\gt 2$) [4.5점]",
    "choices": [],
    "answer": "$a=8,\\ b=-2$",
    "solution": "두 연립방정식이 같은 해를 가지므로 두 식 $x-y=4$와 $x^2+y^2=10$을 먼저 연립한다.\n$y=x-4$를 $x^2+y^2=10$에 대입하면 $x^2+(x-4)^2=10 \\implies 2x^2-8x+6=0 \\implies (x-1)(x-3)=0$이다.\n$x=1$이면 $y=-3$이고, $x=3$이면 $y=-1$이다.\n$x>2$이므로 $x=3, y=-1$이다.\n이를 $3x+y=a$와 $x+by=5$에 대입하면 $a=3(3)+(-1)=8$, $3-b=5 \\implies b=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 연립방정식의 공통해를 이용해 미정 상수 a, b를 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 없는 두 식 연립으로 해를 먼저 구한 뒤 대입 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수가 없는 두 식을 먼저 조합해 공통해를 구하고 $a, b$를 역산하도록 구성했다.",
    "level": "중",
    "primaryMethod": "미지수가 없는 두 식 $x-y=4$와 $x^2+y^2=10$을 먼저 연립해 $(3, -1)$을 구한 뒤 대입한다.",
    "decisiveStep": "두 교점 $(1, -3), (3, -1)$ 중 조건으로 유일한 해 $(3, -1)$을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-041: 4개 식을 재구성해 x=3, y=-1의 새 공통해로 a, b 결정"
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
            "quote": "두 상수 $a, b$"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "같은 해"
          }
        ],
        "condition": []
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "subUnit": "치환과 연립방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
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
      "단답형",
      "평행",
      "직선"
    ],
    "content": "세 직선 $l: 2x-ay+1=0$, $m: 3x+by-4=0$, $n: x-(b-2)y+5=0$에 대하여 두 직선 $l, m$은 서로 수직이고 두 직선 $l, n$은 서로 평행할 때, $a^2+b^2$의 값을 구하는 풀이 과정을 쓰시오. (단, $a, b$는 상수이고 $b \\gt 0$이다.) [5.0점]",
    "choices": [],
    "answer": "$13$",
    "solution": "두 직선 $l: 2x-ay+1=0$과 $m: 3x+by-4=0$이 서로 수직이므로 $2\\cdot 3+(-a)b=0$, 즉 $ab=6$이다.\n두 직선 $l: 2x-ay+1=0$과 $n: x-(b-2)y+5=0$이 서로 평행하므로 $\\dfrac{2}{1}=\\dfrac{-a}{-(b-2)}\\ne\\dfrac{1}{5}$이다.\n따라서 $a=2(b-2)=2b-4$이다.\n이를 $ab=6$에 대입하면 $(2b-4)b=6 \\implies b^2-2b-3=0 \\implies (b-3)(b+1)=0$이다.\n$b>0$이므로 $b=3$이고 $a=2$이다. (이때 $\\dfrac{2}{1}=\\dfrac{-2}{-1}\\ne\\dfrac{1}{5}$이 성립한다.)\n따라서 $a^2+b^2=2^2+3^2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선의 수직과 평행 조건으로 두 계수의 제곱합을 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 조건 ab=6과 평행 비례식 a=2b-4 연립만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $2, 3$을 도입하고 $b>0$ 조건을 두어 $a=2, b=3$의 제곱합 $13$을 구하도록 구성했다.",
    "level": "중",
    "primaryMethod": "수직 조건 $6-ab=0$과 평행 조건 $a=2(b-2)$를 연립해 양수 $b=3, a=2$를 구한다.",
    "decisiveStep": "평행 비례식 $\\frac{2}{1}=\\frac{a}{b-2}$에서 $a=2b-4$를 이끌어 내어 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: 계수 2, 3 조합과 b>0 조건으로 a=2, b=3, a^2+b^2=13 도출"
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
            "quote": "세 직선"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "서로 평행할 때"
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
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PERP_COMBINED",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표",
    "tags": [
      "서술형",
      "무게중심",
      "넓이"
    ],
    "content": "$\\overline{AB}=\\overline{AC}$인 이등변삼각형 $ABC$의 꼭짓점 $A$를 삼각형 $ABC$의 무게중심 $G$와 일치하도록 접었을 때 생기는 접는 선이 두 변 $AB, AC$와 만나는 점을 각각 $E, D$라 하고, 삼각형 $EDG$의 넓이를 $S$라 하자. 좌표평면 위의 세 점이 $B(0, 0)$, $C(6, 6)$, $G(k-1, 2k+1)$일 때, $k+S$의 값을 구하는 풀이 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$6$",
    "solution": "변 $BC$의 중점을 $M$이라 하면 $M(3, 3)$이다.\n$\\overline{AB}=\\overline{AC}$인 이등변삼각형이므로 중선 $AM$은 변 $BC$에 수직이고, 무게중심 $G$는 선분 $AM$ 위에 있으므로 $\\overline{GM}\\perp\\overline{BC}$이다.\n직선 $BC$의 기울기가 $\\dfrac{6-0}{6-0}=1$이므로 직선 $MG$의 기울기는 $-1$이다.\n따라서 $\\dfrac{(2k+1)-3}{(k-1)-3}=-1 \\implies 2k-2=-k+4 \\implies 3k=6$이므로 $k=2$이다.\n그러면 $G(1, 5)$이고 $\\overline{BC}=\\sqrt{6^2+6^2}=6\\sqrt{2}$, $\\overline{GM}=\\sqrt{(1-3)^2+(5-3)^2}=2\\sqrt{2}$이다.\n$\\triangle GBC$의 넓이는 $\\dfrac{1}{2}\\times 6\\sqrt{2}\\times 2\\sqrt{2}=12$이므로 $\\triangle ABC$의 넓이는 $3\\times 12=36$이다.\n한편, 꼭짓점 $A$가 무게중심 $G$와 겹치도록 접은 선 $ED$는 선분 $AG$의 수직이등분선이고 $\\overline{AM}\\perp\\overline{BC}$이므로 $\\overline{ED}\\parallel\\overline{BC}$이다.\n무게중심의 성질에 의하여 $\\overline{AG}=\\dfrac{2}{3}\\overline{AM}$이므로 접는 선 $ED$는 $A$로부터 $\\dfrac{1}{3}\\overline{AM}$ 위치에 있다.\n따라서 $\\triangle AED\\sim\\triangle ABC$ (닮음비 $1:3$)이므로 $S=\\triangle EDG=\\triangle AED=\\left(\\dfrac{1}{3}\\right)^2\\triangle ABC=\\dfrac{1}{9}\\times 36=4$이다.\n그러므로 $k+S=2+4=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이등변삼각형 종이접기(A->무게중심 G)와 좌표 수직 조건으로 k+S를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 곱=-1로 k 결정, 무게중심 넓이 3배 및 닮음비 1:3 제곱 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 $G$의 매개변수 식을 새로 설계해 $k=2$, $\\triangle ABC=36$, $S=4$가 정수로 나오도록 구성했다.",
    "level": "최상",
    "primaryMethod": "$\\overline{GM}\\perp\\overline{BC}$로 $k=2$를 구해 $\\triangle ABC=3\\triangle GBC=36$을 얻은 뒤, 접기 닮음비 $1:3$으로 $S=\\frac{1}{9}\\triangle ABC=4$를 구한다.",
    "decisiveStep": "접는 선 $ED$가 $\\overline{AG}$의 수직이등분선이므로 $\\triangle AED$와 $\\triangle ABC$의 닮음비가 $1:3$임을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_DIRECT",
      "why": "high1.json H1-RPM-057: B(0,0), C(6,6), G(k-1, 2k+1)로 재설계해 k=2, S=4, k+S=6 도출"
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
            "quote": "삼각형 $EDG$의 넓이"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "solution",
            "quote": "닮음비 $1:3$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "이등변삼각형 $ABC$"
          }
        ],
        "condition": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$"
          }
        ]
      }
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-058",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  }
];
