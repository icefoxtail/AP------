window.examTitle = "23_매산고_2학기_중간_고2_기하_유사";

window.examDisplayTitle = "23_매산고_2학기_중간_고2_기하_유사";

window.examMeta = {
  "stem": "23_매산고_2학기_중간_고2_기하_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_매산고_2학기_중간_고2_기하.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "기하",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100,
  "generatedAt": "2026-11-20"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-01",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 포물선",
    "tags": [
      "이차곡선",
      "포물선",
      "초점·준선"
    ],
    "content": "초점이 $(3,\\ 0)$이고 준선이 $x=-3$인 포물선이 점 $\\left(\\dfrac{3}{4},\\ a\\right)$를 지날 때, 양수 $a$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "초점이 $(p,\\ 0)$, 준선이 $x=-p$인 포물선의 방정식은 $y^2=4px$이다.\n\n$$\\begin{aligned} p &= 3 \\implies y^2 = 12x \\\\ a^2 &= 12 \\times \\frac{3}{4} = 9 \\end{aligned}$$\n\n$a>0$이므로 $a=3$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 표준형 y^2=4px에 초점과 지나는 점의 좌표를 바로 대입하는 기본 문항이다.",
    "primaryMethod": "초점 (3,0)과 준선 x=-3으로 y^2=12x를 세운 뒤 점 (3/4, a)를 대입해 양수 a=3 산출",
    "decisiveStep": "p=3에서 y^2=12x를 확정하고 x=3/4를 대입함",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "초점·준선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 > 초점·준선 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          },
          {
            "term": "준선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "좌표",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "포물선",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-02",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 타원",
    "tags": [
      "이차곡선",
      "타원",
      "초점·장축·단축"
    ],
    "content": "타원 $\\dfrac{x^2}{36}+\\dfrac{y^2}{9}=1$의 장축과 단축의 길이를 각각 $a,\\ b$라 할 때, $a+b$의 값은?",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "타원 $\\dfrac{x^2}{36}+\\dfrac{y^2}{9}=1$에서 $36>9$이므로 장반경은 $\\sqrt{36}=6$, 단반경은 $\\sqrt{9}=3$이다.\n\n$$\\begin{aligned} a &= 2\\times 6 = 12, \\quad b = 2\\times 3 = 6 \\\\ a+b &= 12+6 = 18 \\end{aligned}$$\n\n정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "타원 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원의 표준형에서 장축 길이 2a와 단축 길이 2b를 즉시 구하는 기초 문항이다.",
    "primaryMethod": "타원 x^2/36+y^2/9=1에서 장반경 6과 단반경 3을 읽어 2(6)+2(3)=18 계산",
    "decisiveStep": "a=2*6=12, b=2*3=6을 구해 합산함",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "초점·장축·단축"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "타원 > 초점·장축·단축 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "타원",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 이차곡선의 접선",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "이차곡선의 접선",
      "기울기·조건이 주어진 접선"
    ],
    "content": "포물선 $y^2=12x$에 접하고 직선 $3x+y-5=0$과 평행한 직선의 방정식은?",
    "choices": [
      "$y=-3x-3$",
      "$y=-3x-2$",
      "$y=-3x+1$",
      "$y=-3x-1$",
      "$y=3x-1$"
    ],
    "answer": "④",
    "solution": "포물선 $y^2=12x$에서 $4p=12$이므로 $p=3$이다. 직선 $3x+y-5=0$, 즉 $y=-3x+5$와 평행하므로 구하는 접선의 기울기는 $m=-3$이다.\n\n$$y = mx + \\frac{p}{m} = -3x + \\frac{3}{-3} = -3x - 1$$\n\n정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건에서 기울기를 읽고 포물선 접선 공식에 바로 대입하는 1단계 문항이다.",
    "primaryMethod": "y^2=12x(p=3)에 기울기 m=-3을 대입해 접선 공식 y=mx+p/m으로 y=-3x-1 도출",
    "decisiveStep": "평행 조건에서 기울기 m=-3을 얻고 y=mx+p/m에 대입함",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선의 접선",
      "l4": "기울기·조건이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차곡선의 접선 > 기울기·조건이 주어진 접선 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 이차곡선의 접선",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "이차곡선의 접선",
      "접점이 주어진 접선"
    ],
    "content": "타원 $\\dfrac{x^2}{16}+\\dfrac{y^2}{25}=1$ 위의 점 $\\left(2,\\ \\dfrac{5\\sqrt{3}}{2}\\right)$에서의 접선의 기울기는?",
    "choices": [
      "$-\\dfrac{5\\sqrt{3}}{6}$",
      "$-\\dfrac{2\\sqrt{3}}{3}$",
      "$-\\dfrac{5\\sqrt{3}}{12}$",
      "$-\\dfrac{\\sqrt{3}}{3}$",
      "$-\\dfrac{\\sqrt{3}}{4}$"
    ],
    "answer": "③",
    "solution": "타원 $\\dfrac{x^2}{16}+\\dfrac{y^2}{25}=1$ 위의 점 $(x_1,\\ y_1)=\\left(2,\\ \\dfrac{5\\sqrt{3}}{2}\\right)$에서의 접선의 방정식은 다음과 같다.\n\n$$\\frac{2x}{16} + \\frac{\\frac{5\\sqrt{3}}{2}y}{25} = 1 \\implies \\frac{x}{8} + \\frac{\\sqrt{3}}{10}y = 1$$\n\n따라서 접선의 기울기는 다음과 같다.\n\n$$y' = -\\frac{10}{8\\sqrt{3}} = -\\frac{5}{4\\sqrt{3}} = -\\frac{5\\sqrt{3}}{12}$$\n\n정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점이 주어진 타원의 접선 공식을 적용한 뒤 무리수 분모를 유리화해 기울기를 구하는 문항이다.",
    "primaryMethod": "타원 x^2/16+y^2/25=1 위 점 (2, 5sqrt(3)/2)에서 접선 공식을 세워 기울기 -5sqrt(3)/12 계산",
    "decisiveStep": "접선 방정식 x/8+(sqrt(3)/10)y=1에서 x의 계수 비로 기울기 계산",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차곡선의 접선 > 접점이 주어진 접선 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "기울기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-05",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "벡터의 연산 > 벡터의 덧셈과 뺄셈",
    "tags": [
      "평면벡터",
      "벡터의 연산",
      "벡터의 덧셈과 뺄셈",
      "삼각형법"
    ],
    "content": "그림과 같이 정육각형 $ABCDEF$의 중심을 $O$라 할 때, 꼭짓점 또는 $O$를 시점과 종점으로 하는 벡터 중 $\\overrightarrow{CD}+\\overrightarrow{CB}$와 같은 것은?",
    "choices": [
      "$\\overrightarrow{OB}$",
      "$\\overrightarrow{CD}$",
      "$\\overrightarrow{EF}$",
      "$\\overrightarrow{BE}$",
      "$\\overrightarrow{OF}$"
    ],
    "answer": "⑤",
    "solution": "정육각형 $ABCDEF$의 중심 $O$를 원점으로 하고 한 변의 길이를 $1$이라 두면 각 꼭짓점의 좌표는 $A(1,\\ 0)$, $B\\left(\\dfrac{1}{2},\\ \\dfrac{\\sqrt{3}}{2}\\right)$, $C\\left(-\\dfrac{1}{2},\\ \\dfrac{\\sqrt{3}}{2}\\right)$, $D(-1,\\ 0)$, $E\\left(-\\dfrac{1}{2},\\ -\\dfrac{\\sqrt{3}}{2}\\right)$, $F\\left(\\dfrac{1}{2},\\ -\\dfrac{\\sqrt{3}}{2}\\right)$이다.\n\n$$\\begin{aligned}\n \\overrightarrow{CD}&=\\left(-\\tfrac12,\\,-\\tfrac{\\sqrt3}{2}\\right) \\\\\n \\overrightarrow{CB}&=(1,\\,0) \\\\\n \\overrightarrow{CD}+\\overrightarrow{CB}&=\\left(\\tfrac12,\\,-\\tfrac{\\sqrt3}{2}\\right)\n =\\overrightarrow{OF}\n \\end{aligned}$$\n\n정답은 ⑤이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서도 같은 관계 그림을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육각형에서 평행이동과 벡터의 덧셈을 결합해 같은 벡터를 찾는 표준 문항이다.",
    "primaryMethod": "정육각형 ABCDEF의 중심 O를 원점으로 잡아 CD+CB=(1/2, -sqrt(3)/2)=OF로 동치 벡터 판별",
    "decisiveStep": "평행사변형법 또는 좌표 성분으로 CD+CB=OF 확인",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "벡터의 연산",
      "l3": "벡터의 덧셈과 뺄셈",
      "l4": "삼각형법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "벡터의 덧셈과 뺄셈 > 삼각형법 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정육각형",
            "src": "stem"
          },
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "image": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q5-problem.svg",
    "imageAlt": "정육각형의 꼭짓점 A부터 F까지 순서대로 표시하고 중심을 O로 표시한다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_2학기_중간_고2_기하_유사/q5-problem.plan.json",
    "solutionImage": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q5-problem.svg",
    "solutionImageAlt": "정육각형의 꼭짓점 A부터 F까지 순서대로 표시하고 중심을 O로 표시한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-03",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 쌍곡선",
    "tags": [
      "이차곡선",
      "쌍곡선",
      "정의와 방정식"
    ],
    "content": "쌍곡선 $\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1$과 초점이 일치하는 타원 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$의 장축의 길이가 $26$일 때, $a^2+b^2$의 값은?",
    "choices": [
      "$289$",
      "$313$",
      "$325$",
      "$338$",
      "$361$"
    ],
    "answer": "②",
    "solution": "쌍곡선 $\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1$의 초점의 $x$좌표를 $\\pm c$라 하면 $c^2=9+16=25$이므로 초점은 $(\\pm 5,\\ 0)$이다. 타원의 장축의 길이가 $26$이므로 $2a=26 \\implies a=13$, $a^2=169$이다. 초점이 일치하므로 $a^2-b^2=c^2=25$에서 $b^2=169-25=144$이다.\n\n$$a^2+b^2 = 169+144 = 313$$\n\n정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선과 타원의 초점 관계식 부호 차이를 정확히 적용해 계수 합을 구하는 문항이다.",
    "primaryMethod": "쌍곡선에서 c^2=9+16=25를 구하고 타원의 장축 2a=26(a^2=169)과 결합해 b^2=144 및 합 313 산출",
    "decisiveStep": "쌍곡선 c^2=a_h^2+b_h^2=25와 타원 a^2-b^2=25를 연립함",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "쌍곡선",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "쌍곡선 > 정의와 방정식 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "타원",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-03",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 쌍곡선",
    "tags": [
      "이차곡선",
      "쌍곡선",
      "정의와 방정식"
    ],
    "content": "그림(예시)과 같이 두 점 $F,\\ F'$을 초점으로 하고 주축의 길이가 $8$인 쌍곡선에서 $F$를 지나는 직선이 쌍곡선과 만나는 두 점을 $A,\\ B$라 하자. 두 점 $A,\\ B$가 $F$ 쪽 가지 위에 있고 $\\overline{AF'}+\\overline{BF'}=28$일 때, 선분 $AB$의 길이는?",
    "choices": [
      "$8$",
      "$10$",
      "$11$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "두 점 $A,\\ B$가 모두 초점 $F$ 쪽 가지 위에 있고 주축의 길이가 $8$이므로 쌍곡선의 정의에 의해 다음이 성립한다.\n\n$$\\begin{aligned} \\overline{AF'} - \\overline{AF} &= 8 \\\\ \\overline{BF'} - \\overline{BF} &= 8 \\end{aligned}$$\n\n두 식을 변끼리 더하면 $(\\overline{AF'}+\\overline{BF'})-(\\overline{AF}+\\overline{BF})=16$이다. 점 $F$가 선분 $AB$ 위에 있으므로 $\\overline{AB}=\\overline{AF}+\\overline{BF}=28-16=12$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서도 같은 관계 그림을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선의 정의를 두 교점에 연달아 적용해 현의 길이를 구하는 대표적인 중위권 문항이다.",
    "primaryMethod": "쌍곡선 정의 AF'-AF=8, BF'-BF=8을 변끼리 더해 AB=AF+BF=28-16=12 도출",
    "decisiveStep": "같은 가지 위 두 점에 대해 거리의 차 8을 두 번 적용해 합산함",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "쌍곡선",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "쌍곡선 > 정의와 방정식 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          },
          {
            "term": "선분",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "쌍곡선",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "image": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q7-problem.svg",
    "imageAlt": "오른쪽 가지를 두 점 A와 B에서 만나는 직선은 그 사이의 초점 F를 지난다. 다른 초점은 F 프라임이다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_2학기_중간_고2_기하_유사/q7-problem.plan.json",
    "solutionImage": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q7-problem.svg",
    "solutionImageAlt": "오른쪽 가지를 두 점 A와 B에서 만나는 직선은 그 사이의 초점 F를 지난다. 다른 초점은 F 프라임이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 이차곡선과 직선의 위치 관계",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "이차곡선과 직선의 위치 관계",
      "판별식과 위치 관계"
    ],
    "content": "쌍곡선 $x^2-9y^2=9$와 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 최솟값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$y=x+k$를 $x^2-9y^2=9$에 대입하면 다음과 같다.\n\n$$\\begin{aligned} x^2 - 9(x+k)^2 &= 9 \\\\ 8x^2 + 18kx + 9(k^2+1) &= 0 \\end{aligned}$$\n\n서로 다른 두 점에서 만나려면 판별식 $D>0$이어야 하므로\n\n$$\\frac{D}{4} = (9k)^2 - 8\\times 9(k^2+1) = 9k^2 - 72 > 0 \\implies k^2 > 8$$\n\n$2^2=4<8$, $3^2=9>8$이므로 자연수 $k$의 최솟값은 $3$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선과 직선의 위치 관계 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선을 쌍곡선에 대입한 뒤 이차방정식의 판별식 부등식을 풀어 자연수 최솟값을 찾는 문항이다.",
    "primaryMethod": "y=x+k를 x^2-9y^2=9에 대입해 얻은 이차방정식의 판별식 9k^2-72>0으로 자연수 최솟값 3 결정",
    "decisiveStep": "D/4=9k^2-72>0에서 k^2>8 부등식 도출",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선과 직선의 위치 관계",
      "l4": "판별식과 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차곡선과 직선의 위치 관계 > 판별식과 위치 관계 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 직선과 이차곡선의 활용",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "직선과 이차곡선의 활용",
      "거리·넓이 결합"
    ],
    "content": "타원 $\\dfrac{x^2}{16}+\\dfrac{y^2}{9}=1$의 꼭짓점 $A(4,\\ 0)$, $B(0,\\ 3)$과 타원 위의 점 $P$에 대하여 삼각형 $ABP$의 넓이가 최대일 때, 점 $P$에서의 접선의 방정식은?",
    "choices": [
      "$y=-\\dfrac{3}{4}x$",
      "$y=-\\dfrac{3}{4}x+3\\sqrt{2}$",
      "$y=\\dfrac{3}{4}x-3\\sqrt{2}$",
      "$y=\\dfrac{3}{4}x+3\\sqrt{2}$",
      "$y=-\\dfrac{3}{4}x-3\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "밑변 $AB$의 길이가 고정되어 있으므로 삼각형 $ABP$의 넓이가 최대이려면 점 $P$에서 직선 $AB$까지의 거리가 최대여야 하며, 이때 점 $P$에서의 접선은 직선 $AB$와 평행하다. 직선 $AB$의 방정식은 $\\dfrac{x}{4}+\\dfrac{y}{3}=1$, 즉 $y=-\\dfrac{3}{4}x+3$이므로 기울기 $m=-\\dfrac{3}{4}$인 타원의 접선은 다음과 같다.\n\n$$y = -\\frac{3}{4}x \\pm \\sqrt{16\\left(-\\frac{3}{4}\\right)^2+9} = -\\frac{3}{4}x \\pm 3\\sqrt{2}$$\n\n$3\\sqrt{2}>3$이므로 직선 $y=-\\dfrac{3}{4}x+3$에서 더 멀리 떨어진 접선은 $y$절편이 음수인 $y=-\\dfrac{3}{4}x-3\\sqrt{2}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 이차곡선의 활용 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 최대 조건을 평행 접선으로 환원한 뒤 두 접선 중 원거리 직선을 가려내야 하는 문항이다.",
    "primaryMethod": "직선 AB(기울기 -3/4)에 평행한 타원 접선 y=-3/4x+-3sqrt(2) 중 AB에서 더 먼 y=-3/4x-3sqrt(2) 선택",
    "decisiveStep": "두 평행 접선 중 y절편 차가 |3-(-3sqrt(2))|로 더 큰 쪽 판별",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "직선과 이차곡선의 활용",
      "l4": "거리·넓이 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선과 이차곡선의 활용 > 거리·넓이 결합 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "삼각형",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 직선과 이차곡선의 활용",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "직선과 이차곡선의 활용",
      "접선 조건으로 미지수 결정"
    ],
    "content": "점 $(4,\\ 3)$에서 포물선 $y^2=-8x$에 그은 두 접선의 기울기의 곱은?",
    "choices": [
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{3}{4}$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "포물선 $y^2=-8x$에서 $4p=-8$이므로 $p=-2$이다. 기울기가 $m$인 접선의 방정식은 $y=mx-\\dfrac{2}{m}$이다. 이 직선이 점 $(4,\\ 3)$을 지나므로 대입하여 정리하면\n\n$$3 = 4m - \\frac{2}{m} \\implies 4m^2 - 3m - 2 = 0$$\n\n판별식 $D=(-3)^2-4(4)(-2)=41>0$이므로 서로 다른 두 실근을 가지며, 근과 계수의 관계에 의해 두 기울기의 곱은 $\\dfrac{-2}{4}=-\\dfrac{1}{2}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 이차곡선의 활용 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 밖의 한 점에서 그은 두 접선의 기울기를 m에 관한 이차방정식의 두 근으로 처리하는 문항이다.",
    "primaryMethod": "접선 y=mx-2/m에 점 (4,3)을 대입해 얻은 4m^2-3m-2=0에서 근과 계수의 관계로 곱 -1/2 산출",
    "decisiveStep": "m에 대한 이차방정식 4m^2-3m-2=0 세우기",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "직선과 이차곡선의 활용",
      "l4": "접선 조건으로 미지수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선과 이차곡선의 활용 > 접선 조건으로 미지수 결정 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "접선의방정식",
            "src": "stem"
          },
          {
            "term": "근과계수의관계",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-05",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "벡터의 연산 > 벡터의 실수배",
    "tags": [
      "평면벡터",
      "벡터의 연산",
      "벡터의 실수배",
      "평행 조건"
    ],
    "content": "서로 평행하지 않고 영벡터가 아닌 두 벡터 $\\vec{a},\\ \\vec{b}$에 대하여 $3\\vec{a}-2\\vec{b}$, $k\\vec{a}+6\\vec{b}$가 서로 평행하도록 하는 실수 $k$의 값은?",
    "choices": [
      "$-9$",
      "$-6$",
      "$-4$",
      "$6$",
      "$9$"
    ],
    "answer": "①",
    "solution": "두 벡터가 서로 평행하므로 $k\\vec{a}+6\\vec{b}=t(3\\vec{a}-2\\vec{b})$를 만족시키는 실수 $t$가 존재한다.\n\n$$\\begin{aligned} k &= 3t, \\quad 6 = -2t \\\\ t &= -3 \\implies k = 3(-3) = -9 \\end{aligned}$$\n\n정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "벡터의 실수배 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행하지 않은 두 벡터의 일차결합이 서로 평행할 조건을 실수배 비교로 푸는 기본 문항이다.",
    "primaryMethod": "k*a+6*b=t(3*a-2*b)로 실수배 등식을 세우고 일차독립성으로 t=-3, k=-9 결정",
    "decisiveStep": "계수 비교 6=-2t에서 t=-3 도출",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "벡터의 연산",
      "l3": "벡터의 실수배",
      "l4": "평행 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "벡터의 실수배 > 평행 조건 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-06",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "평면벡터의 성분과 내적 > 벡터의 성분",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "벡터의 성분",
      "크기"
    ],
    "content": "그림과 같이 $\\overline{AB}=3$, $\\overline{AD}=6$인 직사각형 $ABCD$에서 $\\overrightarrow{AB}=\\vec{a}$, $\\overrightarrow{AC}=\\vec{b}$, $\\overrightarrow{AD}=\\vec{c}$, $\\overrightarrow{DB}=\\vec{d}$일 때, $|\\vec{a}-\\vec{b}+\\vec{c}-\\vec{d}|$의 값은?",
    "choices": [
      "$2\\sqrt{5}$",
      "$3\\sqrt{3}$",
      "$6$",
      "$3\\sqrt{5}$",
      "$3\\sqrt{6}$"
    ],
    "answer": "④",
    "solution": "점 $A$를 원점으로 하는 좌표평면 위에 $A(0,\\ 0)$, $B(3,\\ 0)$, $C(3,\\ 6)$, $D(0,\\ 6)$을 놓으면 네 벡터의 성분은 다음과 같다.\n\n$$\\begin{aligned}\n \\vec{a}&=(3,\\,0), & \\vec{b}&=(3,\\,6) \\\\\n \\vec{c}&=(0,\\,6), & \\vec{d}&=(3,\\,-6) \\\\\n \\vec{a}-\\vec{b}+\\vec{c}-\\vec{d}&=(3-3+0-3,\\,0-6+6+6) \\\\\n &=(-3,\\,6)\n \\end{aligned}$$\n\n따라서 구하는 벡터의 크기는 $\\sqrt{(-3)^2+6^2}=\\sqrt{45}=3\\sqrt{5}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서도 같은 관계 그림을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 도형 위의 네 벡터를 시점·종점 분해 또는 좌표 성분으로 정리해 크기를 구하는 문항이다.",
    "primaryMethod": "직사각형 ABCD를 좌표평면에 놓아 네 벡터 성분을 구한 뒤 (-3,6)의 크기 3sqrt(5) 계산",
    "decisiveStep": "a-b+c-d=(-3, 6) 성분 연산",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "벡터의 성분",
      "l4": "크기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GEO_PLANE_VECTOR",
      "templateKey": "TPL_GEO_VECTOR_BASIC_OPERATION",
      "why": "좌표를 잡고 벡터 성분을 계산한 뒤 차 벡터의 크기를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem"
          },
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "standardUnit": "평면벡터의 성분과 내적",
    "standardUnitOrder": 6,
    "problemTypeKey": "PT_GEO_PLANE_VECTOR",
    "templateKey": "TPL_GEO_VECTOR_BASIC_OPERATION",
    "image": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q12-problem.svg",
    "imageAlt": "길이 3과 6의 직사각형에서 네 벡터의 시점과 종점을 화살표로 표시했다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_2학기_중간_고2_기하_유사/q12-problem.plan.json",
    "solutionImage": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q12-problem.svg",
    "solutionImageAlt": "길이 3과 6의 직사각형에서 네 벡터의 시점과 종점을 화살표로 표시했다.",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-01",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 포물선",
    "tags": [
      "이차곡선",
      "포물선",
      "초점·준선"
    ],
    "content": "포물선의 초점 $F$를 지나는 직선이 포물선과 만나는 두 점을 $P,\\ Q$라 하고, $P,\\ Q$에서 준선에 내린 수선의 발을 각각 $H,\\ H'$이라 하자. $\\overline{PH}=3$, $\\overline{QH'}=9$일 때, 사다리꼴 $PHH'Q$의 넓이는?",
    "choices": [
      "$24\\sqrt{3}$",
      "$30\\sqrt{3}$",
      "$36\\sqrt{3}$",
      "$42\\sqrt{3}$",
      "$48\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "포물선의 정의에 의해 $\\overline{PF}=\\overline{PH}=3$, $\\overline{QF}=\\overline{QH'}=9$이고 직선이 초점 $F$를 지나므로 $\\overline{PQ}=3+9=12$이다. 점 $P$에서 선분 $QH'$에 내린 수선의 발을 $R$이라 하면 직각삼각형 $PQR$에서 $\\overline{QR}=9-3=6$이므로 사다리꼴의 높이 $\\overline{HH'}=\\overline{PR}$은 다음과 같다.\n\n$$\\overline{HH'} = \\sqrt{12^2-6^2} = \\sqrt{108} = 6\\sqrt{3}$$\n\n따라서 사다리꼴 $PHH'Q$의 넓이는 $\\dfrac{1}{2}(3+9)\\times 6\\sqrt{3}=36\\sqrt{3}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "풀이의 중요한 도형 관계를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 초점을 지나는 현의 길이를 정의로 환원하고 사다리꼴 높이를 직각삼각형으로 구하는 문항이다.",
    "primaryMethod": "포물선 정의로 PQ=3+9=12를 구하고 직각삼각형에서 높이 HH'=6sqrt(3)을 얻어 사다리꼴 넓이 36sqrt(3) 계산",
    "decisiveStep": "PQ=12와 윗변·아랫변 차 6으로 피타고라스 정리 적용",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "초점·준선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선 > 초점·준선 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          },
          {
            "term": "준선",
            "src": "stem"
          },
          {
            "term": "사다리꼴",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "피타고라스정리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "solutionImage": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q13-solution.svg",
    "solutionImageAlt": "두 점에서 준선까지 이은 평행선과, 그 길이 차이를 이용하는 직각삼각형 PQR을 보인다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "초점현과 사다리꼴의 높이.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_2학기_중간_고2_기하_유사/q13-solution.plan.json"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-03",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 쌍곡선",
    "tags": [
      "이차곡선",
      "쌍곡선",
      "점근선"
    ],
    "content": "쌍곡선 $\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1$ 위의 점 $P$에서 두 점근선에 내린 수선의 발을 각각 $Q,\\ R$이라 할 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은? ㄱ. 주축의 길이는 $6$이다. ㄴ. 두 점근선의 기울기의 곱은 $-\\dfrac{16}{9}$이다. ㄷ. 사각형 $OQPR$의 넓이는 $\\dfrac{144}{25}$로 일정하다. (단, $O$는 원점이다.)",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "쌍곡선 $\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1$에서 $a=3$, $b=4$이다. ㄱ. 주축의 길이는 $2a=6$이므로 참이다. ㄴ. 두 점근선은 $y=\\pm\\dfrac{4}{3}x$이므로 기울기의 곱은 $\\dfrac{4}{3}\\times\\left(-\\dfrac{4}{3}\\right)=-\\dfrac{16}{9}$이다. 참이다. ㄷ. 꼭짓점 $P(3,\\ 0)$을 택하면 두 점근선 $4x-3y=0$, $4x+3y=0$에 내린 수선의 발은 $Q\\left(\\dfrac{27}{25},\\ \\dfrac{36}{25}\\right)$, $R\\left(\\dfrac{27}{25},\\ -\\dfrac{36}{25}\\right)$이다. 대각선 $\\overline{OP}=3$과 $\\overline{QR}=\\dfrac{72}{25}$가 서로 수직이므로 사각형 $OQPR$의 넓이는 $\\dfrac{1}{2}\\times 3\\times\\dfrac{72}{25}=\\dfrac{108}{25}\\ne\\dfrac{144}{25}$이다. 거짓이다. 따라서 옳은 것은 ㄱ, ㄴ이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선의 기본 성질과 함께 ㄷ 선지의 사각형 넓이 일정성 오류를 반례 좌표 계산으로 판별해야 하는 고난도 합답형 문항이다.",
    "primaryMethod": "주축 2a=6과 점근선 기울기 곱 -16/9를 확인하고 꼭짓점 P(3,0)에서 사각형 OQPR 넓이 108/25 계산으로 ㄷ 반례 판정",
    "decisiveStep": "P(3,0)에서 수선의 발 Q, R을 구해 넓이 108/25 != 144/25 확인",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "쌍곡선",
      "l4": "점근선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "쌍곡선 > 점근선 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "점근선",
            "src": "stem"
          },
          {
            "term": "사각형",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "쌍곡선",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 직선과 이차곡선의 활용",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "직선과 이차곡선의 활용",
      "거리·넓이 결합"
    ],
    "content": "포물선 $y^2=12x$의 초점을 $F$, 준선을 $l$이라 하자. 점 $P(3,\\ 6)$에서의 접선이 $x$축과 만나는 점을 $Q$, 점 $P$에서 준선 $l$에 내린 수선의 발을 $H$라 할 때, 사각형 $HQFP$의 둘레의 길이는?",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$28$"
    ],
    "answer": "④",
    "solution": "포물선 $y^2=12x$에서 $4p=12$이므로 $p=3$, 초점은 $F(3,\\ 0)$, 준선 $l$은 $x=-3$이다. 점 $P(3,\\ 6)$에서의 접선은 $6y=6(x+3)$, 즉 $y=x+3$이므로 $x$절편은 $Q(-3,\\ 0)$이고, 수선의 발은 $H(-3,\\ 6)$이다.\n\n$$\\overline{HQ}=6, \\quad \\overline{QF}=3-(-3)=6, \\quad \\overline{FP}=6, \\quad \\overline{PH}=3-(-3)=6$$\n\n따라서 사각형 $HQFP$의 둘레의 길이는 $6\\times 4=24$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 이차곡선의 활용 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 접선과 준선의 기하적 성질(마름모)을 좌표로 확인해 사각형 둘레를 구하는 문항이다.",
    "primaryMethod": "접선 y=x+3으로 Q(-3,0)과 수선의 발 H(-3,6)을 구해 마름모 HQFP의 네 변 길이 합 24 계산",
    "decisiveStep": "접선의 x절편 Q(-3,0)과 H(-3,6) 좌표 확정",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "직선과 이차곡선의 활용",
      "l4": "거리·넓이 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선과 이차곡선의 활용 > 거리·넓이 결합 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "접선",
            "src": "stem"
          },
          {
            "term": "사각형",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "둘레",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 이차곡선의 접선",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "이차곡선의 접선",
      "접점이 주어진 접선"
    ],
    "content": "쌍곡선 $\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1$ 위의 점 $(6,\\ 2\\sqrt{3})$에서의 접선의 방정식을 구하시오.",
    "choices": [],
    "answer": "$4x-3\\sqrt{3}y=6$",
    "solution": "쌍곡선 $\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1$ 위의 점 $(6,\\ 2\\sqrt{3})$에서의 접선의 방정식은 다음과 같다.\n\n$$\\frac{6x}{9} - \\frac{2\\sqrt{3},y}{4} = 1 \\implies \\frac{2}{3}x - \\frac{\\sqrt{3}}{2}y = 1$$\n\n양변에 $6$을 곱하여 정리하면 $4x-3\\sqrt{3}y=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점이 주어진 쌍곡선의 접선 공식에 좌표를 대입해 정리하는 기본 단답형 문항이다.",
    "primaryMethod": "쌍곡선 x^2/9-y^2/4=1 위 점 (6, 2sqrt(3))에서 접선 공식 x1*x/a^2-y1*y/b^2=1 적용",
    "decisiveStep": "6x/9 - 2sqrt(3)y/4 = 1을 정수 계수 일차식으로 정리",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차곡선의 접선 > 접점이 주어진 접선 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q16",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "접선의방정식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 이차곡선의 이동",
    "tags": [
      "이차곡선",
      "이차곡선의 이동",
      "평행이동"
    ],
    "content": "두 포물선 $y^2=-12(x-p)$와 $y^2=8(x-q)$의 초점이 일치할 때, 두 포물선의 준선 사이의 거리를 구하시오.",
    "choices": [],
    "answer": "10",
    "solution": "포물선 $y^2=-12(x-p)$는 $y^2=-12x$ ($p_1=-3$)를 $x$축 방향으로 $p$만큼 평행이동한 것이므로 초점은 $(p-3,\\ 0)$, 준선은 $x=p+3$이다. 포물선 $y^2=8(x-q)$는 $y^2=8x$ ($p_2=2$)를 $x$축 방향으로 $q$만큼 평행이동한 것이므로 초점은 $(q+2,\\ 0)$, 준선은 $x=q-2$이다. 초점이 일치하므로 $p-3=q+2$, 즉 $p-q=5$이다. 따라서 두 준선 사이의 거리는 $(p+3)-(q-2)=(p-q)+5=5+5=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 이동 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 두 포물선의 초점과 준선 좌표를 미지수 차(p-q)로 연결해 거리를 구하는 문항이다.",
    "primaryMethod": "두 포물선의 초점 일치 조건 p-3=q+2에서 p-q=5를 얻어 준선 간 거리 (p+3)-(q-2)=10 계산",
    "decisiveStep": "평행이동된 초점의 일치식으로 차 p-q=5를 구해 준선 거리에 대입",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "이차곡선의 이동",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차곡선의 이동 > 평행이동 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q17",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          },
          {
            "term": "준선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem"
          },
          {
            "term": "포물선",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-05",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "평면벡터의 성분과 내적 > 도형에의 활용",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "도형에의 활용",
      "거리·넓이"
    ],
    "content": "그림과 같이 $\\overline{AB}=5$, $\\overline{BC}=12$, $\\angle B=90^\\circ$인 직각삼각형 $ABC$의 변 $AC$ 위의 점 $P$에 대하여 $|\\overrightarrow{AB}|=|\\overrightarrow{AP}|$이다. 삼각형 $ABP$의 넓이를 $S$라 할 때, $13S$의 값을 구하시오.",
    "choices": [],
    "answer": "150",
    "solution": "직각삼각형 $ABC$에서 $\\overline{AC}=\\sqrt{5^2+12^2}=13$이다. $\\angle A=\\theta$라 하면 $\\sin\\theta=\\dfrac{\\overline{BC}}{\\overline{AC}}=\\dfrac{12}{13}$이고, $|\\overrightarrow{AP}|=|\\overrightarrow{AB}|=5$이므로 삼각형 $ABP$의 넓이 $S$는 다음과 같다.\n\n$$S = \\frac{1}{2}\\times \\overline{AB}\\times \\overline{AP}\\times \\sin\\theta = \\frac{1}{2}\\times 5\\times 5\\times \\frac{12}{13} = \\frac{150}{13}$$\n\n따라서 $13S=150$이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서도 같은 관계 그림을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형에서 빗변 길이와 삼각비를 구한 뒤 벡터 크기 조건을 선분 길이로 해석해 넓이를 계산하는 문항이다.",
    "primaryMethod": "피타고라스 정리로 AC=13과 sinA=12/13을 구한 뒤 이등변조건 AP=5를 이용해 넓이 S=150/13 산출",
    "decisiveStep": "sinA=12/13과 AP=AB=5를 넓이 공식 1/2*AB*AP*sinA에 대입",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "도형에의 활용",
      "l4": "거리·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "도형에의 활용 > 거리·넓이 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem"
          },
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "stem"
          },
          {
            "term": "삼각비",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "image": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q18-problem.svg",
    "imageAlt": "B에서 직각이고 AB의 길이 5와 BC의 길이 12가 표시된다. AC 위의 P까지 잰 AP는 AB와 같다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_2학기_중간_고2_기하_유사/q18-problem.plan.json",
    "solutionImage": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q18-problem.svg",
    "solutionImageAlt": "B에서 직각이고 AB의 길이 5와 BC의 길이 12가 표시된다. AC 위의 P까지 잰 AP는 AB와 같다.",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-05",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "벡터의 연산 > 벡터의 덧셈과 뺄셈",
    "tags": [
      "평면벡터",
      "벡터의 연산",
      "벡터의 덧셈과 뺄셈",
      "위치벡터"
    ],
    "content": "[서술형 1] 반지름의 길이가 같은 네 원 $C_1,\\ C_2,\\ C_3,\\ C_4$의 중심을 각각 $O_1,\\ O_2,\\ O_3,\\ O_4$라 하자. 두 원 $C_1,C_3$은 $A$에서, 두 원 $C_1,C_4$는 $B$에서 각각 외접한다. 세 점 $O_1,A,B$는 한 직선 위에 있지 않다. $\\overrightarrow{O_1A}=\\vec{a}$, $\\overrightarrow{O_1B}=\\vec{b}$라 하자. $\\overrightarrow{O_2O_1}+\\overrightarrow{O_4O_2}-2\\overrightarrow{O_3B}-\\overrightarrow{O_3A}=m\\vec{a}+n\\vec{b}$를 만족시키는 실수 $m,\\ n$에 대하여 $m-n$의 값을 구하시오.",
    "choices": [],
    "answer": "9",
    "solution": "반지름의 길이가 같은 두 원이 한 점에서 만나면 그 접점은 두 원의 중심을 잇는 선분의 중점이다. 따라서 $A$는 $\\overline{O_1O_3}$의 중점, $B$는 $\\overline{O_1O_4}$의 중점이므로 $\\overrightarrow{O_1O_3}=2\\vec{a}$, $\\overrightarrow{O_1O_4}=2\\vec{b}$이다.\n\n$$\\begin{aligned} \\overrightarrow{O_2O_1}+\\overrightarrow{O_4O_2} &= \\overrightarrow{O_4O_1} = -\\overrightarrow{O_1O_4} = -2\\vec{b} \\\\ -2\\overrightarrow{O_3B} &= 2\\overrightarrow{BO_3} = 2\\left(\\overrightarrow{BO_1}+\\overrightarrow{O_1O_3}\\right) = 2(-\\vec{b}+2\\vec{a}) = 4\\vec{a}-2\\vec{b} \\\\ -\\overrightarrow{O_3A} &= \\overrightarrow{AO_3} = \\vec{a} \\end{aligned}$$\n\n세 식을 모두 더하면\n\n$$\\overrightarrow{O_2O_1}+\\overrightarrow{O_4O_2}-2\\overrightarrow{O_3B}-\\overrightarrow{O_3A} = -2\\vec{b}+(4\\vec{a}-2\\vec{b})+\\vec{a} = 5\\vec{a}-4\\vec{b}$$\n\n따라서 $m=5$, $n=-4$이므로 $m-n=5-(-4)=9$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "반지름이 같은 네 원 C1, C2, C3, C4의 배치와 접점 A, B",
      "constructionSpec": {
        "figureType": "four_congruent_circles",
        "description": "반지름이 같은 네 원 C1, C2, C3, C4의 배치와 접점 A, B",
        "elements": [
          "four congruent circles with centers O1, O2, O3, O4",
          "point A tangent of C1 and C3",
          "point B tangent of C1 and C4"
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 벡터/도형 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "figureType": "four_congruent_circles",
        "description": "반지름이 같은 네 원 C1, C2, C3, C4의 배치와 접점 A, B",
        "elements": [
          "four congruent circles with centers O1, O2, O3, O4",
          "point A tangent of C1 and C3",
          "point B tangent of C1 and C4"
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 외접 성질로 중점 조건을 읽어낸 뒤 여러 시점의 벡터를 기준 두 벡터로 분해·정리하는 서술형 문항이다.",
    "primaryMethod": "등반지름 외접원의 접점이 중심 선분의 중점임을 이용해 O1O3=2a, O1O4=2b로 네 벡터를 분해·합산해 5a-4b 도출",
    "decisiveStep": "꼬리-머리 연결 O2O1+O4O2=-2b와 시점 분해 BO3=-b+2a 결합",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "벡터의 연산",
      "l3": "벡터의 덧셈과 뺄셈",
      "l4": "위치벡터"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "벡터의 덧셈과 뺄셈 > 위치벡터 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-04",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선과 직선 > 직선과 이차곡선의 활용",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "직선과 이차곡선의 활용",
      "접선 조건으로 미지수 결정"
    ],
    "content": "[서술형 2] 점 $P(a,\\ b)$는 원 $x^2+y^2=16$ 위에 있고, 점 $P$에서 쌍곡선 $\\dfrac{x^2}{16}-\\dfrac{y^2}{3}=1$에 그은 두 접선의 기울기의 곱이 $-\\dfrac{7}{4}$ 이상이다. 점 $P$가 나타내는 도형의 길이가 $\\dfrac{q}{p}\\pi$일 때, 서로소인 자연수 $p,\\ q$에 대하여 $q-p$의 값을 구하시오.",
    "choices": [],
    "answer": "13",
    "solution": "쌍곡선 $\\dfrac{x^2}{16}-\\dfrac{y^2}{3}=1$에 접하고 기울기가 $m$인 접선은 $y=mx\\pm\\sqrt{16m^2-3}$이다. 점 $P(a,\\ b)$를 지나므로 $(b-ma)^2=16m^2-3$을 정리하면 다음과 같다.\n\n$$(a^2-16)m^2 - 2abm + (b^2+3) = 0$$\n\n$a^2+b^2=16$에서 $a^2-16=-b^2$이고, 기울기의 방정식이 서로 다른 두 실근을 가지려면 $b\\ne 0$이며 판별식 $\\dfrac{D}{4}=a^2b^2-(-b^2)(b^2+3)=b^2(a^2+b^2+3)=19b^2>0$을 만족시킨다. 근과 계수의 관계에 의해 두 기울기의 곱은 $-\\dfrac{b^2+3}{b^2}$이므로 주어진 부등식은 다음과 같다.\n\n$$-\\frac{b^2+3}{b^2} \\ge -\\frac{7}{4} \\implies \\frac{b^2+3}{b^2} \\le \\frac{7}{4} \\implies 4b^2+12 \\le 7b^2 \\implies b^2 \\ge 4$$\n\n기울기 후보 중 점근선인 경우는 접선이 아니다. 이때 $16m^2=3$이고 $b=ma$이므로 원의 식과 함께 풀면 $b^2=48/19<4$이다. 따라서 $b^2\\ge 4$인 범위에서는 두 실근이 모두 실제 접선의 기울기이다.\n\n원 $x^2+y^2=16$ 위의 점 $P$를 $(4\\cos\\theta,\\ 4\\sin\\theta)$라 하면 $|4\\sin\\theta|\\ge 2$, 즉 $|\\sin\\theta|\\ge\\dfrac{1}{2}$이다. 이를 만족시키는 $\\theta$의 범위는 $\\left[\\dfrac{\\pi}{6},\\ \\dfrac{5\\pi}{6}\\right]$와 $\\left[\\dfrac{7\\pi}{6},\\ \\dfrac{11\\pi}{6}\\right]$이므로 중심각의 합은 $\\dfrac{2\\pi}{3}\\times 2=\\dfrac{4\\pi}{3}$이다. 따라서 점 $P$가 나타내는 도형의 길이는 $4\\times\\dfrac{4\\pi}{3}=\\dfrac{16\\pi}{3}$이므로 $p=3$, $q=16$이고 $q-p=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 이차곡선의 활용 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "풀이의 중요한 도형 관계를 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선의 두 접선 기울기 곱 부등식과 원 위의 자취 호의 길이를 삼각부등식으로 결합한 최고난도 서술형 문항이다.",
    "primaryMethod": "쌍곡선 접선 방정식에 P(a,b) 대입 후 a^2+b^2=16으로 기울기 곱 -(b^2+3)/b^2>=-7/4 부등식을 풀어 호의 길이 16pi/3 산출",
    "decisiveStep": "a^2-16=-b^2 치환 후 |sin(theta)|>=1/2 구간으로 호의 길이 계산",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "직선과 이차곡선의 활용",
      "l4": "접선 조건으로 미지수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선과 이차곡선의 활용 > 접선 조건으로 미지수 결정 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_2학기_중간_고2_기하_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "접선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "거리",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "접선의방정식",
            "src": "stem"
          },
          {
            "term": "근과계수의관계",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "solutionImage": "assets/images/23_매산고_2학기_중간_고2_기하_유사/q20-solution.svg",
    "solutionImageAlt": "중심이 O인 반지름 4의 원에서 y가 2 이상이거나 -2 이하인 두 호를 파란색으로 표시한다. 네 경계점은 포함된다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "높이의 절댓값이 2 이상인 두 호.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_매산고_2학기_중간_고2_기하_유사/q20-solution.plan.json"
  }
];
