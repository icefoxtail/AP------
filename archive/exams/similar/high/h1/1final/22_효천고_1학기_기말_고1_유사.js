/* 2022학년도 효천고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "22_효천고_1학기_기말_고1_유사";
window.examDisplayTitle = "22_효천고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "22_효천고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/22_효천고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-057",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표로 무게중심"
    ],
    "content": "세 점 $A(4,1)$, $B(3,5)$, $C(-1,3)$을 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$의 좌표는? [3.5점]",
    "choices": [
      "$(1,3)$",
      "$(2,3)$",
      "$(2,2)$",
      "$(3,2)$",
      "$(-2,3)$"
    ],
    "answer": "②",
    "solution": "삼각형 $ABC$의 무게중심 $G$의 좌표는 $G\\left(\\dfrac{4+3+(-1)}{3},; \\dfrac{1+5+3}{3}\\right) = (2, 3)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점의 좌표로 무게중심 공식을 바로 계산하는 1단계 기본 문항이다.",
    "primaryMethod": "세 꼭짓점 좌표의 산술평균으로 삼각형 $ABC$의 무게중심 좌표를 구한다.",
    "decisiveStep": "무게중심 공식에 세 점 $(4,1), (3,5), (-1,3)$을 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-TRIANGLE_CENTROID_AREA에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "무게중심 $G$의 좌표는?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "quote": "무게중심 $G$의 좌표는",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 2,
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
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
      "거리 공식"
    ],
    "content": "점 $(-2,3)$과 직선 $3x-y-1=0$ 사이의 거리는? [3.5점]",
    "choices": [
      "$1$",
      "$\\sqrt{5}$",
      "$2\\sqrt{2}$",
      "$\\sqrt{10}$",
      "$2\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "점 $(-2,3)$과 직선 $3x-y-1=0$ 사이의 거리 $d$는 $d = \\dfrac{|3(-2)-3-1|}{\\sqrt{3^2+(-1)^2}} = \\dfrac{|-10|}{\\sqrt{10}} = \\sqrt{10}$",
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
    "difficultyReason": "점과 직선 사이의 거리 공식을 직접 적용하는 1단계 기본 문항이다.",
    "primaryMethod": "점과 직선 사이의 거리 공식에 점 $(-2,3)$과 직선 $3x-y-1=0$의 계수를 대입한다.",
    "decisiveStep": "거리 공식 $\\dfrac{|-6-3-1|}{\\sqrt{9+1}}$을 유리화한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "거리",
            "quote": "사이의 거리는?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "점 $(-2,3)$과 직선 $3x-y-1=0$ 사이의 거리 $d$",
            "evidenceType": "IMPLIED",
            "justification": "점과 직선 사이의 거리 공식을 직접 적용한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표 도형 활용"
    ],
    "content": "세 점 $O(0,0)$, $A(3,7)$, $B(5,3)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이는? [3.5점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "원점 $O(0,0)$과 두 점 $A(3,7),; B(5,3)$으로 이루어진 삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}|3\\cdot 3 - 7\\cdot 5| = \\dfrac{1}{2}|9-35| = 13$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "원점을 한 꼭짓점으로 하는 삼각형의 좌표 넓이 공식을 바로 적용하는 1단계 문항이다.",
    "primaryMethod": "원점과 두 점으로 이루어진 삼각형 넓이 공식 $\\dfrac{1}{2}|x_1y_2-x_2y_1|$을 적용한다.",
    "decisiveStep": "$\\dfrac{1}{2}|3\\cdot 3 - 7\\cdot 5|$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표 도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-TRIANGLE_CENTROID_AREA에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "넓이",
            "quote": "넓이는?"
          }
        ],
        "method": [
          {
            "term": "신발끈공식",
            "quote": "\\dfrac{1}{2}|3\\cdot 3 - 7\\cdot 5|",
            "evidenceType": "IMPLIED",
            "justification": "원점과 두 점으로 이루어진 삼각형 넓이 공식을 적용한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 4,
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, $1+\\omega+\\omega^2+\\omega^3+\\cdots+\\omega^{11}$의 값은? [3.6점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$의 허근 $\\omega$에 대하여 $\\omega^3=1,; \\omega^2+\\omega+1=0$이다. $1+\\omega+\\omega^2+\\cdots+\\omega^{11} = (1+\\omega+\\omega^2)(1+\\omega^3+\\omega^6+\\omega^9) = 0\\cdot 4 = 0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 근 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$ 허근의 3주기 합 $1+\\omega+\\omega^2=0$을 적용하는 2단계 문항이다.",
    "primaryMethod": "$\\omega^3=1$과 $1+\\omega+\\omega^2=0$을 이용해 연속한 세 항씩 묶어 전체 합이 $0$임을 구한다.",
    "decisiveStep": "$(1+\\omega+\\omega^2)(1+\\omega^3+\\omega^6+\\omega^9)$로 인수분해한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-04-COMPLEX_ROOT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-07"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$x^3-1=(x-1)(x^2+x+1)=0$",
            "evidenceType": "IMPLIED",
            "justification": "방정식을 인수분해하여 연속한 세 거듭제곱의 합이 0임을 이용한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 5,
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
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
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립방정식",
      "이차식이 포함된 연립방정식"
    ],
    "content": "연립방정식 $\\begin{cases} x+y=k \\\\ x^2+y^2=18 \\end{cases}$이 단 한 쌍의 해를 가질 때, 양의 실수 $k$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$y=k-x$를 $x^2+y^2=18$에 대입하면 $x^2+(k-x)^2 = 18 \\iff 2x^2-2kx+k^2-18=0$ 단 한 쌍의 해를 가지므로 이 이차방정식이 중근을 가져야 한다. $\\dfrac{D}{4} = (-k)^2 - 2(k^2-18) = 36-k^2 = 0 \\implies k = 6$ ($k>0$)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차·이차 연립방정식의 유일해 조건을 대입 후 판별식 $D=0$으로 푸는 2단계 문항이다.",
    "primaryMethod": "일차식 $y=k-x$를 이차식에 대입한 이차방정식이 중근을 가질 조건 $D/4=0$을 푼다.",
    "decisiveStep": "대입 후 판별식 $36-k^2=0$에서 양수 $k=6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-07-SUBSTITUTION_SYSTEM에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "양의 실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "$\\dfrac{D}{4} = (-k)^2 - 2(k^2-18) = 36-k^2 = 0",
            "evidenceType": "IMPLIED",
            "justification": "대입하여 얻은 이차방정식이 중근을 갖도록 판별식을 0으로 둔다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "단 한 쌍의 해를 가질 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 6,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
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
      "그래프를 이용한 해"
    ],
    "content": "이차부등식 $x^2-2ax+a+12\\le 0$의 해가 존재하지 않도록 하는 정수 $a$의 개수는? [3.8점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "③",
    "solution": "이차부등식 $x^2-2ax+a+12\\le 0$의 해가 존재하지 않으려면 모든 실수 $x$에 대하여 $x^2-2ax+a+12 > 0$이어야 하므로 판별식 $D < 0$이다. $\\dfrac{D}{4} = (-a)^2 - (a+12) = a^2-a-12 = (a-4)(a+3) < 0 \\implies -3 < a < 4$ 따라서 정수 $a$는 $-2, -1, 0, 1, 2, 3$의 $6$개이다.",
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
    "difficultyReason": "이차부등식 해 부재 조건($D<0$)을 풀어 정수 개수를 구하는 2단계 문항이다.",
    "primaryMethod": "이차부등식 $f(x)\\le 0$의 해가 없을 조건인 판별식 $D/4<0$을 풀어 정수 $a$의 개수를 센다.",
    "decisiveStep": "$D/4=(a-4)(a+3)<0$에서 $-3<a<4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D < 0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "해가 존재하지 않도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 7,
    "problemTypeKey": "PT_COORD_MIDPOINT",
    "templateKey": "TPL_MIDPOINT_DISTANCE_RELATION",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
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
      "도형의 변 길이"
    ],
    "content": "다음은 삼각형 $ABC$의 변 $BC$의 중점을 $N$이라 할 때, $\\overline{AB}^2+\\overline{AC}^2=2(\\overline{AN}^2+\\overline{BN}^2)$이 성립함을 보이는 과정이다. (가), (나), (다)에 알맞은 것은? [3.9점] 변 $BC$를 $x$축 위에 놓고, 중점 $N$이 원점 $O$가 되도록 삼각형 $ABC$를 좌표평면 위에 놓으면 두 점 $B,C$의 좌표는 각각 $(-p,0)$, (가)로 나타낼 수 있다. 점 $A$의 좌표를 $(u,v)$라 하면 $\\overline{AB}^2+\\overline{AC}^2={(u+p)^2+v^2}+{\\text{(나)}}=\\text{(다)}$ 한편 $\\overline{AN}^2=u^2+v^2$, $\\overline{BN}^2=p^2$이므로 $2(\\overline{AN}^2+\\overline{BN}^2)=\\text{(다)}$ 따라서 $\\overline{AB}^2+\\overline{AC}^2=2(\\overline{AN}^2+\\overline{BN}^2)$",
    "choices": [
      "(가) $(v,0)$, (나) $(u+p)^2-v^2$, (다) $u^2+v^2+p^2$",
      "(가) $(p,0)$, (나) $(u-p)^2+v^2$, (다) $2(u^2+v^2+p^2)$",
      "(가) $(v,0)$, (나) $(u-p)^2-v^2$, (다) $u^2+v^2+p^2$",
      "(가) $(v,0)$, (나) $(u-p)^2+v^2$, (다) $2(u^2+v^2+p^2)$",
      "(가) $(p,0)$, (나) $(u+p)^2-v^2$, (다) $u^2+v^2+p^2$"
    ],
    "answer": "②",
    "solution": "중점 $N$이 원점이고 $B(-p,0)$이므로 대칭에 의해 $C$의 좌표는 $(p,0)$이다. (가) $\\overline{AC}^2 = (u-p)^2+v^2$이다. (나) $\\overline{AB}^2+\\overline{AC}^2 = (u+p)^2+v^2+(u-p)^2+v^2 = 2(u^2+v^2+p^2)$이다. (다)",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "파푸스 중선정리의 좌표평면 증명 빈칸을 채우는 2단계 문항이다.",
    "primaryMethod": "중점 $N$을 원점에 둔 좌표평면에서 $C(p,0)$과 $\\overline{AC}^2=(u-p)^2+v^2$을 대입해 중선정리 등식을 전개한다.",
    "decisiveStep": "$B(-p,0)$의 원점 대칭점 $C(p,0)$과 두 거리 제곱의 합을 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "도형의 변 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "좌표",
            "quote": "두 점 $B,C$의 좌표"
          }
        ],
        "method": [
          {
            "term": "좌표",
            "quote": "좌표평면 위에 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "중점을 원점에 두어 두 점 사이의 거리 제곱을 전개한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 8,
    "problemTypeKey": "PT_COORD_FIGURE_PROPERTIES",
    "templateKey": "TPL_FIGURE_RHOMBUS",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "도형의 변 길이"
    ],
    "content": "네 점 $A(a,0)$, $B(b,-3)$, $C(6,2)$, $D(2,5)$를 꼭짓점으로 하는 사각형 $ABCD$가 마름모일 때, 상수 $a,b$에 대하여 $a\\times b$의 값은? (단, $a>0$) [4.0점]",
    "choices": [
      "$12$",
      "$13$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "①",
    "solution": "마름모 $ABCD$의 두 대각선 $AC, BD$의 중점이 일치하므로 $\\dfrac{a+6}{2} = \\dfrac{b+2}{2} \\implies b = a+4$ 또한 마름모의 네 변의 길이가 같으므로 $\\overline{AD}=\\overline{CD}$이다. $\\overline{CD}^2 = (6-2)^2+(2-5)^2 = 16+9 = 25$ $\\overline{AD}^2 = (a-2)^2+(0-5)^2 = (a-2)^2+25 = 25 \\implies a = 2$ 따라서 $b = 2+4 = 6$이므로 $a\\times b = 2\\times 6 = 12$이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "마름모의 두 성질(대각선 이등분, 네 변 길이 같음)을 좌표로 연립하는 2단계 문항이다.",
    "primaryMethod": "마름모의 대각선 중점 일치 조건으로 $b=a+4$를 얻고, 이웃한 두 변의 길이 일치 $\\overline{AD}=\\overline{CD}$로 $a=2$를 구한다.",
    "decisiveStep": "$\\overline{AD}^2=\\overline{CD}^2$에서 $(a-2)^2+25=25$를 풀어 $a=2$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "도형의 변 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a\\times b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "중점",
            "quote": "중점이 일치하므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 9,
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$-1\\le x\\le 3$일 때, 이차함수 $y=x^2-2x+k$의 최솟값이 $5$이다. 이 범위에서 이차함수의 최댓값은? (단, $k$는 상수이다.) [4.1점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$y = x^2-2x+k = (x-1)^2+k-1$ $-1\\le x\\le 3$에서 꼭짓점 $x=1$이 구간에 포함되므로 최솟값은 $k-1=5 \\implies k=6$이다. 따라서 $y=(x-1)^2+5$이고 $x=3$ (또는 $x=-1$)일 때 최댓값은 $(3-1)^2+5 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 이차함수 최솟값으로 상수 $k$를 정하고 최댓값을 구하는 2단계 문항이다.",
    "primaryMethod": "이차함수를 표준형 $(x-1)^2+k-1$로 변형해 최솟값 조건으로 $k=6$을 구하고 구간 양 끝점에서 최댓값을 구한다.",
    "decisiveStep": "축 $x=1$에서 최솟값 $k-1=5$를 이용해 $k=6$을 먼저 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-13-QUADRATIC_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "이차함수의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "(x-1)^2+k-1",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 꼭짓점을 찾아 최솟값과 최댓값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "최솟값이 $5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "해의 범위"
    ],
    "content": "부등식 $|x|+|x-2|\\le 4$의 해가 $m\\le x\\le n$일 때, $m\\times n$의 값은? [4.2점]",
    "choices": [
      "$3$",
      "$0$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "절댓값 안이 $0$이 되는 $x=0,; 2$를 기준으로 구간을 나눈다. (i) $x<0$일 때: $-x-(x-2)\\le 4 \\implies -2x\\le 2 \\implies x\\ge -1$. 따라서 $-1\\le x<0$ (ii) $0\\le x<2$일 때: $x-(x-2) = 2 \\le 4$ (항상 성립) (iii) $x\\ge 2$일 때: $x+(x-2)\\le 4 \\implies 2x\\le 6 \\implies x\\le 3$. 따라서 $2\\le x\\le 3$ (i)~(iii)을 합하면 $-1\\le x\\le 3$이므로 $m=-1,; n=3$이고 $m\\times n = -3$이다.",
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
    "difficultyReason": "절댓값이 두 개인 일차부등식을 3구간으로 나누어 푸는 2단계 문항이다.",
    "primaryMethod": "절댓값 경계 $x=0, 2$로 세 구간을 나누어 해 $-1\\le x\\le 3$을 구한다.",
    "decisiveStep": "세 구간의 해를 합쳐 $m=-1,\\; n=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-SYSTEM_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$m\\times n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "절댓값 안이 $0$이 되는 $x=0,\\; 2$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 안이 0이 되는 경계로 구간을 나누어 푼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 11,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
      "근의 위치와 해"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-2x-3>0 \\\\ x^2-(a+5)x+5a\\le 0 \\end{cases}$의 해가 $3<x\\le 5$일 때, 실수 $a$의 값의 범위는? [4.3점]",
    "choices": [
      "$1\\le a\\le 3$",
      "$-1<a\\le 3$",
      "$-1<a<3$",
      "$-1\\le a\\le 3$",
      "$0\\le a\\le 3$"
    ],
    "answer": "④",
    "solution": "첫째 부등식: $(x+1)(x-3)>0 \\implies x<-1$ 또는 $x>3$ 둘째 부등식: $(x-5)(x-a)\\le 0$ 연립부등식의 해가 $3<x\\le 5$가 되려면 $a\\le 5$이고 둘째 부등식의 해 $a\\le x\\le 5$가 $x<-1$을 포함하지 않으면서 $3<x\\le 5$ 전체를 포함해야 한다. 따라서 $-1 \\le a \\le 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "연립이차부등식의 주어진 해로부터 미지 근 $a$의 경계 등호 포함 여부를 가리는 3단계 문항이다.",
    "primaryMethod": "두 이차부등식을 인수분해하여 교집합이 $3<x\\le 5$가 되도록 $a$의 양 끝 등호 경계를 판정한다.",
    "decisiveStep": "$a=-1$일 때 $x<-1$과 겹치지 않음을 확인해 $-1\\le a\\le 3$을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "실수 $a$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x+1)(x-3)>0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해해 수직선 위 공통 범위가 (3,5]가 되도록 경계를 정한다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "해가 $3<x\\le 5$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "세 실수 $A,B,C$가 $A=\\dfrac{\\sqrt{5}+\\sqrt{7}}{2}$, $B=\\dfrac{3\\sqrt{7}-\\sqrt{5}}{3-1}$, $C=\\dfrac{2\\sqrt{7}+3\\sqrt{5}}{2+3}$일 때, 다음 중 대소 관계를 바르게 나타낸 것은? [4.4점]",
    "choices": [
      "$A<B<C$",
      "$C<A<B$",
      "$B<C<A$",
      "$C<B<A$",
      "$A<C<B$"
    ],
    "answer": "②",
    "solution": "수직선 위의 두 점 $P(\\sqrt{5}),; Q(\\sqrt{7})$에 대하여 $\\sqrt{5} < \\sqrt{7}$이므로\n\n\n* $A=\\dfrac{\\sqrt{5}+\\sqrt{7}}{2}$는 선분 $PQ$의 중점 ($\\sqrt{5}<A<\\sqrt{7}$)\n* $C=\\dfrac{2\\sqrt{7}+3\\sqrt{5}}{2+3}$는 선분 $PQ$를 $2:3$으로 내분하는 점 ($\\sqrt{5}<C<A$)\n* $B=\\dfrac{3\\sqrt{7}-\\sqrt{5}}{3-1}$는 선분 $PQ$를 $3:1$로 외분하는 점 ($B>\\sqrt{7}$) 따라서 대소 관계는 $C<A<B$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분·외분 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 분수식의 대소를 수직선 위 내분점·외분점 위치로 해석해 비교하는 3단계 문항이다.",
    "primaryMethod": "세 무리수 식을 수직선 위 두 점 $\\sqrt{5},\\; \\sqrt{7}$의 중점($A$), $2:3$ 내분점($C$), $3:1$ 외분점($B$)으로 해석해 대소를 비교한다.",
    "decisiveStep": "분수 구조를 내분점·외분점 공식으로 읽어 수직선 위 상대 위치를 바로 판정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-GEOMETRY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "부등식",
            "quote": "대소 관계를 바르게 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "quote": "$2:3$으로 내분하는 점",
            "evidenceType": "NAMED"
          },
          {
            "term": "외분",
            "quote": "$3:1$로 외분하는 점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 13,
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+(a-2)x+a^2=0$의 두 실근 $\\alpha,\\beta$에 대하여 $\\alpha^2+\\beta^2$의 최댓값과 최솟값의 합은? [4.5점]",
    "choices": [
      "$\\dfrac{80}{9}$",
      "$\\dfrac{84}{9}$",
      "$\\dfrac{88}{9}$",
      "$\\dfrac{90}{9}$",
      "$\\dfrac{94}{9}$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2+(a-2)x+a^2=0$이 실근을 가지므로 판별식 $D\\ge 0$이어야 한다. $D = (a-2)^2 - 4a^2 = -3a^2-4a+4 = -(3a-2)(a+2) \\ge 0 \\implies -2 \\le a \\le \\dfrac{2}{3}$ 근과 계수의 관계에 의하여 $\\alpha+\\beta = -(a-2),; \\alpha\\beta = a^2$이므로 $\\alpha^2+\\beta^2 = (a-2)^2-2a^2 = -a^2-4a+4 = -(a+2)^2+8$ $-2\\le a\\le \\dfrac{2}{3}$에서\n\n\n* 최댓값 ($a=-2$): $8$\n* 최솟값 ($a=\\dfrac{2}{3}$): $-\\left(\\dfrac{2}{3}+2\\right)^2+8 = 8 - \\dfrac{64}{9} = \\dfrac{8}{9}$ 따라서 최댓값과 최솟값의 합은 $8 + \\dfrac{8}{9} = \\dfrac{80}{9}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 판별식으로 정의역 범위를 구한 뒤 이차함수의 구간 최대·최소를 구하는 3단계 문항이다.",
    "primaryMethod": "실근 조건 $D\\ge 0$으로 $a$의 범위 $-2\\le a\\le \\dfrac{2}{3}$를 먼저 구한 뒤, $\\alpha^2+\\beta^2=-(a+2)^2+8$의 최대·최소를 구해 더한다.",
    "decisiveStep": "판별식 $D\\ge 0$으로 제한된 $a$의 구간 $[-2, \\dfrac{2}{3}]$을 구하는 것이 핵심이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-13-QUADRATIC_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D\\ge 0$",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "quote": "두 실근 $\\alpha,\\beta$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 14,
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENCY_CONDITION",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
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
      "접점이 주어진 접선"
    ],
    "content": "$x$축, $y$축에 모두 접하고 중심이 제$1$사분면 위에 있는 원이 직선 $3x+4y-6=0$에 접할 때, 가능한 모든 원의 반지름의 길이를 각각 $r_1, r_2$라 하면 $r_1+r_2$의 값은? [4.6점]",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "③",
    "solution": "제$1$사분면에서 $x$축과 $y$축에 동시에 접하는 원의 중심을 $(r,r)$ ($r>0$), 반지름의 길이를 $r$이라 하자. 이 원이 직선 $3x+4y-6=0$에 접하므로 $\\dfrac{|3r+4r-6|}{\\sqrt{3^2+4^2}} = r \\implies |7r-6| = 5r$ (i) $7r-6 = 5r \\implies 2r = 6 \\implies r = 3$ (ii) $7r-6 = -5r \\implies 12r = 6 \\implies r = \\dfrac{1}{2}$ 따라서 $r_1+r_2 = 3+\\dfrac{1}{2} = \\dfrac{7}{2}$이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표축 동시접원의 중심 설정과 직선 접선 조건을 절댓값 방정식으로 푸는 3단계 문항이다.",
    "primaryMethod": "제1사분면 축 동시접원의 중심 $(r,r)$에서 직선 $3x+4y-6=0$까지의 거리가 $r$과 같다는 절댓값 방정식 $|7r-6|=5r$을 푼다.",
    "decisiveStep": "$|7r-6|=5r$을 $7r-6=\\pm 5r$로 풀어 두 반지름을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$r_1+r_2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "\\dfrac{|3r+4r-6|}{\\sqrt{3^2+4^2}} = r",
            "evidenceType": "IMPLIED",
            "justification": "중심 (r,r)과 직선 사이의 거리가 반지름 r과 같음을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "접선",
            "quote": "$x$축, $y$축에 모두 접하고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 15,
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037",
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$-2\\le x\\le 0$에서 함수 $f(x)=-x^2+2ax-a^2-a+3$의 최댓값이 $3$이 되도록 하는 모든 실수 $a$의 값의 합은? [4.7점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "$f(x) = -(x-a)^2 - a + 3$이므로 대칭축은 $x=a$이다. (i) $a<-2$일 때: $x=-2$에서 최댓값 $f(-2)=-4-4a-a^2-a+3 = -a^2-5a-1 = 3 \\implies a^2+5a+4=0 \\implies a=-1$ 또는 $a=-4$. $a<-2$이므로 $a=-4$ (ii) $-2\\le a\\le 0$일 때: $x=a$에서 최댓값 $f(a)=-a+3 = 3 \\implies a=0$ (범위 포함) (iii) $a>0$일 때: $x=0$에서 최댓값 $f(0)=-a^2-a+3 = 3 \\implies a=0$ 또는 $a=-1$ ($a>0$인 해 없음) 따라서 모든 실수 $a$의 값의 합은 $-4+0 = -4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지 대칭축을 갖는 이차함수의 제한 구간 최댓값 문제를 3구간 분기로 푸는 4단계 문항이다.",
    "primaryMethod": "대칭축 $x=a$의 위치가 구간 $[-2,0]$의 왼쪽, 내부, 오른쪽인 세 경우로 나누어 최댓값이 $3$이 되는 $a$를 모두 구한다.",
    "decisiveStep": "축 $x=a$의 구간 위치에 따른 3가지 케이스 분할을 빠짐없이 수행한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-13-QUADRATIC_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "실수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "$f(x) = -(x-a)^2 - a + 3$",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 $x=a$와 구간의 위치 관계로 경우를 나누어 최댓값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$-2\\le x\\le 0$"
          },
          {
            "term": "최댓값",
            "quote": "최댓값이 $3$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 16,
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT",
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "도형의 넓이·최소거리"
    ],
    "content": "방정식 $(k-1)x+(2k-1)y+3k-1=0$이 나타내는 직선 $l$에 대한 설명 중 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.8점] ㄱ. 직선 $l$은 제$4$사분면을 반드시 지난다. ㄴ. 직선 $l$은 직선 $x+2y+3=0$과 겹쳐질 수 없다. ㄷ. 원점과 직선 $l$ 사이의 거리가 $\\sqrt{5}$인 실수 $k$는 $2$개 존재한다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "주어진 식을 $k$에 대하여 정리하면 $k(x+2y+3)+(-x-y-1)=0$이므로 직선 $l$은 두 직선 $x+2y+3=0,; x+y+1=0$의 교점 $P(1,-2)$를 항상 지난다. ㄱ. 정점 $P(1,-2)$가 제$4$사분면 위의 점이므로 직선 $l$은 제$4$사분면을 반드시 지난다. (참) ㄴ. 직선 $l$이 $x+2y+3=0$과 겹쳐지려면 $\\dfrac{k-1}{1}=\\dfrac{2k-1}{2}$이어야 하나 $2k-2=2k-1$이 되어 모순이므로 겹쳐질 수 없다. (참) ㄷ. 원점 $O$에서 직선 $l$까지의 거리는 최대가 $\\overline{OP}=\\sqrt{1^2+(-2)^2}=\\sqrt{5}$이며, 이는 선분 $OP$에 수직인 단 하나의 직선에서만 성립하므로 실수 $k$는 $1$개뿐이다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ이다.",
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
    "difficultyReason": "직선족의 정점, 한계 직선 제외 성질, 정점 기반 최대 거리 유일성을 종합 검증하는 4단계 문항이다.",
    "primaryMethod": "직선족 $k(x+2y+3)+(-x-y-1)=0$의 정점 $P(1,-2)$와 표현 불가능 직선 $x+2y+3=0$, 원점 최대 거리 $\\overline{OP}=\\sqrt{5}$ 성질을 검증한다.",
    "decisiveStep": "정점 $P(1,-2)$를 구하고 최대 거리 $\\sqrt{5}$가 유일한 수선에서만 달성됨을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "직선",
            "quote": "직선 $l$에 대한 설명"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "quote": "$k(x+2y+3)+(-x-y-1)=0$",
            "evidenceType": "IMPLIED",
            "justification": "$k$에 관한 항등식으로 정점과 표현 불가능한 직선을 판별한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 17,
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선",
      "교점 개수"
    ],
    "content": "함수 $y=m|x|$와 원 $(x-1)^2+(y-3)^2=5$의 그래프의 교점이 $2$개가 되도록 하는 양수 $m$의 값의 범위가 $a<m<b$일 때, $a\\times b$의 값은? [4.9점]",
    "choices": [
      "$1$",
      "$1.5$",
      "$2$",
      "$2.5$",
      "$3$"
    ],
    "answer": "①",
    "solution": "원의 중심은 $C(1,3)$, 반지름은 $r=\\sqrt{5}$이다. 원점 $O(0,0)$은 $\\overline{OC}=\\sqrt{10}>\\sqrt{5}$이므로 원 외부에 있다. (i) 오른쪽 반직선 $y=mx$ ($x\\ge 0$)과 원이 접할 때: $\\dfrac{|m-3|}{\\sqrt{m^2+1}}=\\sqrt{5} \\implies (m-3)^2=5(m^2+1) \\implies 2m^2+3m-2=(2m-1)(m+2)=0$. $m>0$이므로 $m=\\dfrac{1}{2}$ 따라서 $m>\\dfrac{1}{2}$일 때 오른쪽 반직선과 서로 다른 두 점에서 만난다. (ii) 왼쪽 반직선 $y=-mx$ ($x<0$)과 원이 접할 때: $\\dfrac{|m+3|}{\\sqrt{m^2+1}}=\\sqrt{5} \\implies (m+3)^2=5(m^2+1) \\implies 2m^2-3m-2=(2m+1)(m-2)=0$. $m>0$이므로 $m=2$ 따라서 $m<2$일 때 왼쪽 반직선과 만나지 않는다. (i), (ii)에 의해 교점이 $2$개가 되는 범위는 $\\dfrac{1}{2}<m<2$이므로 $a\\times b = \\dfrac{1}{2}\\times 2 = 1$이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 V자 그래프의 두 반직선과 원의 접선 경계를 각각 구해 교점 $2$개 조건을 판정하는 4단계 문항이다.",
    "primaryMethod": "V자 그래프 $y=m|x|$의 오른쪽 반직선($m>0$)과 왼쪽 반직선에 대해 각각 원과의 접선 기울기 $\\dfrac{1}{2},\\; 2$를 구해 교점이 $2$개인 범위를 찾는다.",
    "decisiveStep": "오른쪽 반직선 접선 $m=\\dfrac{1}{2}$과 왼쪽 반직선 접선 $m=2$ 사이의 구간을 취한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a\\times b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "\\dfrac{|m-3|}{\\sqrt{m^2+1}}=\\sqrt{5}",
            "evidenceType": "IMPLIED",
            "justification": "두 반직선이 원에 접할 때의 기울기를 거리 공식으로 구한다."
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "교점이 $2$개"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "두 점 $A(-4,1)$, $B(2,4)$를 잇는 선분 $AB$를 $1:2$로 내분하는 점을 $P$, $1:2$로 외분하는 점을 $Q$라 할 때, 두 점 $P,Q$ 사이의 거리를 구하고 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$4\\sqrt{5}$",
    "solution": "선분 $AB$를 $1:2$로 내분하는 점 $P$는 $P\\left(\\dfrac{1\\cdot 2+2(-4)}{1+2},; \\dfrac{1\\cdot 4+2\\cdot 1}{1+2}\\right) = (-2, 2)$ 선분 $AB$를 $1:2$로 외분하는 점 $Q$는 $Q\\left(\\dfrac{1\\cdot 2-2(-4)}{1-2},; \\dfrac{1\\cdot 4-2\\cdot 1}{1-2}\\right) = (-10, -2)$ 따라서 두 점 $P, Q$ 사이의 거리는 $\\overline{PQ} = \\sqrt{(-10-(-2))^2+(-2-2)^2} = \\sqrt{64+16} = \\sqrt{80} = 4\\sqrt{5}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분·외분 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점·외분점 좌표 계산과 두 점 사이의 거리를 차례로 적용하는 2단계 문항이다.",
    "primaryMethod": "선분 $AB$의 $1:2$ 내분점 $P(-2,2)$와 $1:2$ 외분점 $Q(-10,-2)$의 좌표를 구한 뒤 두 점 사이의 거리를 계산한다.",
    "decisiveStep": "내분점 $P(-2,2)$와 외분점 $Q(-10,-2)$를 공식으로 정확히 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-GEOMETRY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "거리",
            "quote": "두 점 $P,Q$ 사이의 거리를 구하고"
          }
        ],
        "method": [
          {
            "term": "거리",
            "quote": "두 점 $P, Q$ 사이의 거리는",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "내분",
            "quote": "$1:2$로 내분하는 점"
          },
          {
            "term": "외분",
            "quote": "$1:2$로 외분하는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 19,
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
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
      "기울기가 주어진 접선"
    ],
    "content": "점 $(3,2)$에서 원 $x^2+y^2=4$에 그은 두 접선의 방정식을 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$y=2$, $12x-5y-26=0$ (또는 $y=\\dfrac{12}{5}x-\\dfrac{26}{5}$)",
    "solution": "점 $(3,2)$를 지나고 기울기가 $m$인 접선의 방정식을 $y-2=m(x-3)$, 즉 $mx-y+2-3m=0$이라 하자. 원의 중심 $(0,0)$에서 이 직선까지의 거리가 반지름 $2$와 같으므로 $\\dfrac{|2-3m|}{\\sqrt{m^2+1}} = 2 \\implies (3m-2)^2 = 4(m^2+1)$ $9m^2-12m+4 = 4m^2+4 \\implies 5m^2-12m = m(5m-12) = 0$ 따라서 $m=0$ 또는 $m=\\dfrac{12}{5}$이다. 그러므로 구하는 접선의 방정식은 $y=2$와 $y=\\dfrac{12}{5}x-\\dfrac{26}{5}$ (즉, $12x-5y-26=0$)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 밖의 한 점에서 그은 두 접선의 방정식을 점과 직선 사이의 거리로 구하는 3단계 문항이다.",
    "primaryMethod": "원 밖의 점 $(3,2)$를 지나는 직선 $mx-y+2-3m=0$과 원점 사이의 거리가 반지름 $2$임을 이용해 두 기울기 $m=0, \\dfrac{12}{5}$를 구한다.",
    "decisiveStep": "거리 등식 $(3m-2)^2=4(m^2+1)$에서 $5m^2-12m=0$을 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "방정식",
            "quote": "접선의 방정식을 구하고"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "원의 중심 $(0,0)$에서 이 직선까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 직선까지의 거리가 반지름과 같음을 이용해 기울기 m을 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 20,
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "사차방정식 $x^4+x^2+1=0$의 네 근을 $\\alpha,\\beta,\\gamma,\\delta$라 할 때, $(2+\\alpha)(2+\\beta)(2+\\gamma)(2+\\delta)$의 값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$21$",
    "solution": "사차방정식 $x^4+x^2+1=0$의 네 근이 $\\alpha,\\beta,\\gamma,\\delta$이므로 인수정리에 의하여 $x^4+x^2+1 = (x-\\alpha)(x-\\beta)(x-\\gamma)(x-\\delta)$ 양변에 $x=-2$를 대입하면 $(-2)^4+(-2)^2+1 = (-2-\\alpha)(-2-\\beta)(-2-\\gamma)(-2-\\delta) = (2+\\alpha)(2+\\beta)(2+\\gamma)(2+\\delta)$ 따라서 구하는 값은 $16+4+1 = 21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차·사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "고차방정식의 인수분해 항등식과 음수 수치대입($x=-2$) 부호 처리를 결합한 3단계 문항이다.",
    "primaryMethod": "사차방정식의 인수분해 항등식 $x^4+x^2+1=(x-\\alpha)(x-\\beta)(x-\\gamma)(x-\\delta)$에 $x=-2$를 대입하여 네 인수의 곱을 구한다.",
    "decisiveStep": "양변에 $x=-2$를 대입해 $(-1)^4(2+\\alpha)(2+\\beta)(2+\\gamma)(2+\\delta)$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-07-HIGHER_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "quote": "인수정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 21,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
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
      "근의 위치와 해"
    ],
    "content": "자연수 $n$에 대하여 연립부등식 $\\begin{cases} x^2+5nx>6nx+3x \\\\ x^2-(3n+4)x+2n^2+3n-5\\le 0 \\end{cases}$을 만족시키는 정수 $x$의 개수를 $f(n)$이라 할 때, $f(1)+f(2)+\\cdots+f(10)$의 값을 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$75$",
    "solution": "첫째 부등식: $x^2-(n+3)x = x(x-(n+3)) > 0 \\implies x<0$ 또는 $x>n+3$ 둘째 부등식: $x^2-(3n+4)x+(n-1)(2n+5) = (x-(n-1))(x-(2n+5)) \\le 0 \\implies n-1 \\le x \\le 2n+5$ $n$이 자연수이므로 $n-1\\ge 0$이고 $n+3 < 2n+5$이다. 따라서 연립부등식의 해는 $n+3 < x \\le 2n+5$이므로 만족시키는 정수 $x$의 개수는 $f(n) = (2n+5) - (n+3) = n+2$ 그러므로 $\\sum_{n=1}^{10} f(n) = 3+4+\\cdots+12 = \\dfrac{10\\times(3+12)}{2} = 75$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 $n$에 의존하는 연립이차부등식을 인수분해하여 일반항 $f(n)$을 구하고 $n=1$부터 $10$까지 합산하는 4단계 문항이다.",
    "primaryMethod": "문자 $n$이 포함된 두 이차부등식을 인수분해해 공통 범위 $n+3<x\\le 2n+5$를 구하고, 정수 개수 $f(n)=n+2$의 합을 계산한다.",
    "decisiveStep": "둘째 식을 $(x-(n-1))(x-(2n+5))\\le 0$으로 인수분해하여 $f(n)=n+2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "(x-(n-1))(x-(2n+5)) \\le 0",
            "evidenceType": "IMPLIED",
            "justification": "매개변수 n이 포함된 이차식을 인수분해하여 공통 범위의 정수 개수를 구한다."
          }
        ],
        "condition": [
          {
            "term": "정수",
            "quote": "정수 $x$의 개수를 $f(n)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 22,
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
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
      "거리 공식"
    ],
    "content": "점 $A$는 원점에서 출발하여 매초 $\\sqrt{5}$의 속력으로 직선 $y=2x$를 따라 $x$의 값이 양인 방향으로 움직이고, 점 $B$는 점 $(22,0)$에서 매초 $2$의 속력으로 $x$축을 따라 왼쪽으로 움직인다. 점 $A$는 출발 신호와 동시에 출발하고, 점 $B$는 출발 신호 후 $2$초 후에 출발한다. 선분 $AB$의 길이가 최소가 되는 시각(출발 신호 후 몇 초인지)과 그때의 최솟값을 각각 구하시오. [8점]",
    "choices": [],
    "answer": "$6$초, $4\\sqrt{13}$",
    "solution": "출발 신호 후 $t$초 ($t\\ge 2$)가 지난 시각에 점 $A$가 움직인 거리는 $\\sqrt{5}t$이고 직선 $y=2x$ 위의 제$1$사분면 점이므로 $A(t, 2t)$이다. 점 $B$는 $2$초 후부터 매초 $2$의 속력으로 왼쪽으로 움직이므로 $B(22-2(t-2), 0) = (26-2t, 0)$이다. 따라서 선분 $AB$의 길이의 제곱은 $\\overline{AB}^2 = (26-2t-t)^2 + (0-2t)^2 = (26-3t)^2 + 4t^2 = 13t^2 - 156t + 676 = 13(t-6)^2 + 208$ 한편 $0\\le t<2$이면 점 $B$는 $(22,0)$에 있으므로 $\\overline{AB}^2=(22-t)^2+4t^2>400>208$이다. 그러므로 $t=6$초일 때 선분 $AB$의 길이가 최소이고, 최솟값은 $\\sqrt{208} = 4\\sqrt{13}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시차를 두고 등속 운동하는 두 점의 좌표화와 거리 제곱의 이차함수 최소화를 결합한 4단계 문항이다.",
    "primaryMethod": "시각 $t$에 따른 두 동점의 좌표 $A(t,2t),\\; B(26-2t,0)$을 구하고 거리 제곱 $\\overline{AB}^2=13(t-6)^2+208$의 최솟값을 구한다.",
    "decisiveStep": "출발 시차 $2$초를 반영해 $B(26-2t,0)$을 세우고 거리 제곱을 완전제곱식으로 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-13"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최솟값",
            "quote": "그때의 최솟값을 각각 구하시오."
          }
        ],
        "method": [
          {
            "term": "좌표",
            "quote": "$A(t, 2t)$",
            "evidenceType": "IMPLIED",
            "justification": "시각 t에 대한 두 점의 좌표를 구한 뒤 두 점 사이의 거리 제곱을 이차함수로 최소화한다."
          }
        ],
        "condition": [
          {
            "term": "속력",
            "quote": "매초 $\\sqrt{5}$의 속력"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  }
];
