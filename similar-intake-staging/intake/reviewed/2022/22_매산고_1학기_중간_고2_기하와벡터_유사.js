/* 2022학년도 매산고 고2 1학기 중간고사 기하와 벡터 유사시험지 */
window.examTitle = "22_매산고_1학기_중간_고2_기하와벡터_유사";
window.examDisplayTitle = "22_매산고_1학기_중간_고2_기하와벡터_유사";
window.examMeta = {
  "stem": "22_매산고_1학기_중간_고2_기하와벡터_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_매산고_1학기_중간_고2_기하와벡터_기출.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "기하와 벡터",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100.0,
  "generatedAt": "2026-11-20"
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
    "standardCourse": "기하와 벡터",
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
    "content": "포물선 $y^2=12x$의 초점의 좌표가 $(a,0)$일 때, 실수 $a$의 값을 구하면?",
    "choices": [
      "$3$",
      "$\\frac{5}{2}$",
      "$2$",
      "$\\frac{3}{2}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "포물선의 표준형 $y^2=4px$와 비교하면 $4p=12$이므로 $p=3$이다. 따라서 초점의 좌표는 $(p,0)=(3,0)$이므로 $a=3$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 표준형 계수 비교만으로 바로 초점을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "포물선 y^2=12x를 표준형 y^2=4px에 대조해 초점 (3,0) 결정",
    "decisiveStep": "4p=12에서 p=3을 구해 초점 x좌표 확정",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "초점·준선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q01",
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
          }
        ],
        "goal": [
          {
            "term": "실수",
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
            "term": "실수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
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
    "content": "타원 $\\displaystyle\\frac{x^2}{25}+\\frac{y^2}{9}=1$에 대하여 두 초점 사이의 거리를 구하면?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$a^2=25$, $b^2=9$ ($a>b>0$)이므로 초점의 좌표를 $(\\pm c, 0)$이라 하면\n\n\n$$c=\\sqrt{a^2-b^2}=\\sqrt{25-9}=\\sqrt{16}=4$$\n\n\n따라서 두 초점 $(4,0)$, $(-4,0)$ 사이의 거리는 $2c=8$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "타원 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원 방정식에서 초점 거리 공식을 직접 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "타원 x^2/25+y^2/9=1에서 c=sqrt(25-9)=4를 구해 초점 사이 거리 2c=8 계산",
    "decisiveStep": "c^2=a^2-b^2=16에서 c=4 도출",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "초점·장축·단축"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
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
            "term": "거리",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "다음을 간단히 하면? (단, $\\vec a,\\vec b$는 영벡터가 아니고 서로 평행하지 않다.)\n\n\n$$-5\\vec a+7\\vec b+3(\\vec a-2\\vec b)$$",
    "choices": [
      "$-\\vec a+2\\vec b$",
      "$-2\\vec a+3\\vec b$",
      "$-2\\vec a+\\vec b$",
      "$-3\\vec a+2\\vec b$",
      "$-4\\vec a+\\vec b$"
    ],
    "answer": "③",
    "solution": "벡터의 실수배와 덧셈의 분배법칙을 이용하여 동류항끼리 정리한다.\n\n\n$$\\begin{aligned} -5\\vec a+7\\vec b+3(\\vec a-2\\vec b) &= -5\\vec a+7\\vec b+3\\vec a-6\\vec b \\\\ &= (-5+3)\\vec a+(7-6)\\vec b \\\\ &= -2\\vec a+\\vec b \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "벡터의 덧셈과 뺄셈 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벡터의 기본 실수배 및 합차 연산만으로 해결되는 문항이다.",
    "level": "하",
    "primaryMethod": "두 일차독립 벡터 a, b의 실수배와 덧셈을 분배법칙으로 전개해 계수 정리",
    "decisiveStep": "3(a-2b)를 전개한 뒤 a, b의 계수 합산",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "벡터의 연산",
      "l3": "벡터의 덧셈과 뺄셈",
      "l4": "삼각형법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q03",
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
            "term": "일차결합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "실수배",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "영벡터",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "타원 $2x^2+y^2=18$ 위의 점 $(-2,\\sqrt{10})$에서의 접선의 기울기를 구하면?",
    "choices": [
      "$\\frac{\\sqrt{10}}{5}$",
      "$\\frac{\\sqrt{10}}{4}$",
      "$\\frac{\\sqrt{10}}{3}$",
      "$\\frac{2\\sqrt{10}}{5}$",
      "$\\frac{\\sqrt{10}}{2}$"
    ],
    "answer": "④",
    "solution": "타원 $2x^2+y^2=18$ 위의 점 $(x_1,y_1)=(-2,\\sqrt{10})$에서의 접선의 방정식은\n\n\n$$2x_1 x + y_1 y = 18 \\implies 2(-2)x + \\sqrt{10}y = 18 \\implies -4x + \\sqrt{10}y = 18$$\n\n\n이를 $y$에 관하여 정리하면 $y=\\frac{4}{\\sqrt{10}}x+\\frac{18}{\\sqrt{10}}$이므로 접선의 기울기는\n\n\n$$\\frac{4}{\\sqrt{10}}=\\frac{4\\sqrt{10}}{10}=\\frac{2\\sqrt{10}}{5}$$\n\n\n이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원 위의 한 점에서의 접선 공식 대입과 분모 유리화가 결합된 문항이다.",
    "level": "하",
    "primaryMethod": "타원 2x^2+y^2=18 위의 점 (-2,sqrt(10)) 접선 공식 2(-2)x+sqrt(10)y=18 적용",
    "decisiveStep": "접선 공식 적용 후 유리화로 기울기 2*sqrt(10)/5 계산",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "접선",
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
          },
          {
            "term": "유리화",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-01",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 포물선",
    "tags": [
      "이차곡선",
      "포물선",
      "정의와 방정식"
    ],
    "content": "포물선 $y^2=4px$ ($p<0$)에 대하여 준선 $x=-p$와 $x$축의 교점을 $I$라 하자. 점 $F$는 포물선의 초점이고 포물선 위의 점 $P$에서 준선 $x=-p$에 내린 수선의 발을 $H$라 하자. $\\overline{PH}=7$일 때, 선분 $PF$의 길이를 구하면?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "포물선의 정의에 의해 포물선 위의 임의의 점 $P$에서 초점 $F$까지의 거리와 준선 $x=-p$까지의 거리는 같다. 따라서 $\\overline{PF}=\\overline{PH}=7$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y^2=4px (p<0)의 초점 F, 준선 x=-p, x축 교점 I 및 포물선 위 점 P에서 내린 수선의 발 H 도형이 필요하다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q05"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q05"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 정의 자체를 묻는 개념 확인 문항이다.",
    "level": "하",
    "primaryMethod": "포물선의 정의 PF=PH를 직접 적용해 PH=7로부터 PF=7 도출",
    "decisiveStep": "초점까지 거리와 준선까지 거리가 같다는 포물선 정의 적용",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q05",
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
            "term": "거리",
            "src": "stem"
          }
        ],
        "method": [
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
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
    "content": "포물선 $y^2=4px$ ($p<0$)에 대하여 준선 $x=-p$와 $x$축의 교점을 $I$라 하자. 점 $F$는 포물선의 초점이고 포물선 위의 점 $P$에서 준선 $x=-p$에 내린 수선의 발을 $H$라 하자. $\\overline{PH}=4$, $\\overline{HI}=4$일 때, 초점 $F$의 $x$좌표를 구하면?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$-\\frac{3}{2}$",
      "$-\\frac{1}{2}$"
    ],
    "answer": "②",
    "solution": "점 $I(-p,0)$이고 $\\overline{HI}=4$이므로 점 $P$의 $y$좌표를 $y_0$라 하면 $|y_0|=4$, 즉 $y_0^2=16$이다. 또한 준선 $x=-p$까지의 거리가 $\\overline{PH}=4$이고 $p<0$이므로 포물선은 왼쪽으로 열려 있어 점 $P$의 $x$좌표는 $-p-4$이다. 점 $P(-p-4, y_0)$가 포물선 $y^2=4px$ 위의 점이므로 대입하면\n\n\n$$16 = 4p(-p-4) \\implies p^2+4p+4=0 \\implies (p+2)^2=0 \\implies p=-2$$\n\n\n따라서 초점 $F(p,0)$의 $x$좌표는 $-2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y^2=4px (p<0)의 초점 F, 준선 x=-p와 점 P, 수선의 발 H의 위치 관계를 나타낸 도형이 필요하다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q06"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "준선과 수선의 발 조건을 점 P의 좌표로 번역해 포물선 방정식에 대입하는 문항이다.",
    "level": "중",
    "primaryMethod": "준선 거리 PH=4와 높이 HI=4로 점 P(-p-4, ±4) 좌표를 세워 y^2=4px에 대입",
    "decisiveStep": "16=4p(-p-4) 이차방정식에서 유일해 p=-2 도출",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "초점·준선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q06",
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
            "term": "수선의발",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "이차방정식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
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
    "content": "쌍곡선 $\\displaystyle\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=-1$의 한 초점의 좌표가 $(0,6)$이고 주축의 길이가 $6$일 때, 실수 $a^2$의 값을 구하면?",
    "choices": [
      "$27$",
      "$25$",
      "$23$",
      "$21$",
      "$19$"
    ],
    "answer": "①",
    "solution": "우변이 $-1$인 쌍곡선이므로 초점은 $y$축 위에 있고 주축의 길이는 $2b=6$, 즉 $b=3$이다. ($b>0$) 초점의 좌표가 $(0,6)$이므로 $c=6$이고, $a^2+b^2=c^2$에서\n\n\n$$a^2 = c^2-b^2 = 6^2-3^2 = 36-9 = 27$$\n\n\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 위 초점을 갖는 쌍곡선의 주축 길이와 초점 관계식을 적용하는 문항이다.",
    "level": "하",
    "primaryMethod": "y축 초점 쌍곡선의 주축 2b=6(b=3)과 초점 c=6에서 a^2=c^2-b^2=27 계산",
    "decisiveStep": "우변 -1 쌍곡선의 주축이 2b임을 파악해 a^2=36-9 계산",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "쌍곡선",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q07",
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
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "쌍곡선",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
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
    "content": "쌍곡선 $\\displaystyle\\frac{x^2}{4}-\\frac{y^2}{36}=1$의 점근선의 방정식을 구하면?",
    "choices": [
      "$y=\\frac{1}{3}x,\\ y=-\\frac{1}{3}x$",
      "$y=\\frac{1}{2}x,\\ y=-\\frac{1}{2}x$",
      "$y=2x,\\ y=-2x$",
      "$y=3x,\\ y=-3x$",
      "$y=9x,\\ y=-9x$"
    ],
    "answer": "④",
    "solution": "주어진 쌍곡선에서 $a^2=4$, $b^2=36$이므로 $a=2$, $b=6$ ($a,b>0$)이다. 쌍곡선 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$의 점근선의 방정식은 $y=\\pm\\frac{b}{a}x$이므로\n\n\n$$y=\\pm\\frac{6}{2}x \\implies y=3x,\\ y=-3x$$\n\n\n이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선 표준형에서 점근선 공식을 직접 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "쌍곡선 x^2/4-y^2/36=1에서 a=2, b=6을 읽어 점근선 y=±(b/a)x=±3x 도출",
    "decisiveStep": "a=2, b=6으로부터 기울기 ±3 결정",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "쌍곡선",
      "l4": "점근선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "점근선",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "점근선",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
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
    "content": "한 변의 길이가 $3$인 정사각형 $ABCD$에서 $\\overrightarrow{AB}=\\vec a,\\overrightarrow{AD}=\\vec b,\\overrightarrow{AC}=\\vec c$라고 할 때, $|\\vec a-\\vec b+2\\vec c|$를 구하면?",
    "choices": [
      "$\\sqrt{70}$",
      "$4\\sqrt{5}$",
      "$3\\sqrt{10}$",
      "$10$",
      "$\\sqrt{110}$"
    ],
    "answer": "③",
    "solution": "정사각형 $ABCD$에서 $\\vec c=\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}=\\vec a+\\vec b$이다. 주어진 벡터를 $\\vec a,\\vec b$로 나타내면\n\n\n$$\\vec a-\\vec b+2\\vec c = \\vec a-\\vec b+2(\\vec a+\\vec b) = 3\\vec a+\\vec b$$\n\n\n이고 $\\vec a\\perp\\vec b$, $|\\vec a|=|\\vec b|=3$이므로\n\n\n$$|3\\vec a+\\vec b| = \\sqrt{(3|\\vec a|)^2 + |\\vec b|^2} = \\sqrt{9^2+3^2} = \\sqrt{90} = 3\\sqrt{10}$$\n\n\n이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "벡터의 성분 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형의 대각선 벡터 치환과 수직 두 벡터의 합 크기 계산을 순차 수행하는 문항이다.",
    "level": "중",
    "primaryMethod": "정사각형에서 c=a+b 대입 후 직교하는 두 벡터 3a+b의 크기를 피타고라스 정리로 계산",
    "decisiveStep": "c=a+b로 3a+b를 얻고 a⊥b이므로 sqrt(9^2+3^2) 계산",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "벡터의 성분",
      "l4": "크기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사각형",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "쌍곡선 $3x^2-5y^2=15$와 직선 $y=2x+k$가 만나지 않도록 하는 정수 $k$값들 중 가장 큰 정수를 구하면?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$y=2x+k$를 쌍곡선 $3x^2-5y^2=15$에 대입하면\n\n\n$$\\begin{aligned} 3x^2 - 5(2x+k)^2 &= 15 \\\\ 3x^2 - 5(4x^2+4kx+k^2) - 15 &= 0 \\\\ 17x^2 + 20kx + 5k^2 + 15 &= 0 \\end{aligned}$$\n\n\n쌍곡선과 직선이 만나지 않으려면 이 이차방정식의 판별식 $D<0$이어야 한다.\n\n\n$$\\frac{D}{4} = (10k)^2 - 17(5k^2+15) = 100k^2 - 85k^2 - 255 = 15(k^2-17) < 0$$\n\n\n따라서 $k^2<17$이므로 $-\\sqrt{17}<k<\\sqrt{17}$이다. $4<\\sqrt{17}<5$이므로 조건을 만족하는 가장 큰 정수 $k$는 $4$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선과 직선의 위치 관계 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차곡선과 직선의 교점 부재 조건을 판별식 D<0 부등식으로 풀어 정수를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "직선 y=2x+k를 쌍곡선 3x^2-5y^2=15에 대입한 이차방정식의 판별식 D/4=15(k^2-17)<0 풀이",
    "decisiveStep": "연립 이차방정식의 판별식 D<0으로 k^2<17 도출 후 최대 정수 4 결정",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선과 직선의 위치 관계",
      "l4": "판별식과 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q10",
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
            "term": "정수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "이차부등식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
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
    "content": "쌍곡선 $4x^2-16x-9y^2-18y-29=0$의 두 초점 사이의 거리를 구하면?",
    "choices": [
      "$\\sqrt{13}$",
      "$2\\sqrt{11}$",
      "$2\\sqrt{13}$",
      "$2\\sqrt{15}$",
      "$2\\sqrt{17}$"
    ],
    "answer": "③",
    "solution": "주어진 일반형을 완전제곱식으로 묶어 표준형으로 변형한다.\n\n\n$$\\begin{aligned} 4(x^2-4x) - 9(y^2+2y) &= 29 \\\\ 4(x-2)^2 - 9(y+1)^2 &= 29 + 16 - 9 = 36 \\\\ \\frac{(x-2)^2}{9} - \\frac{(y+1)^2}{4} &= 1 \\end{aligned}$$\n\n\n이 쌍곡선은 $\\frac{x^2}{9}-\\frac{y^2}{4}=1$을 평행이동한 것이므로 두 초점 사이의 거리는 평행이동 전과 같다. $a^2=9$, $b^2=4$에서 $c=\\sqrt{9+4}=\\sqrt{13}$이므로 두 초점 사이의 거리는 $2c=2\\sqrt{13}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 이동 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 완전제곱 정리와 평행이동 불변성(초점 거리)을 결합한 표준 문항이다.",
    "level": "중",
    "primaryMethod": "쌍곡선 일반형을 완전제곱식으로 표준형 (x-2)^2/9-(y+1)^2/4=1로 고쳐 2c=2*sqrt(13) 계산",
    "decisiveStep": "상수항 보정 29+16-9=36으로 표준형 변환 후 c=sqrt(9+4) 계산",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "이차곡선의 이동",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q11",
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
            "term": "완전제곱식",
            "src": "stem"
          },
          {
            "term": "평행이동",
            "src": "stem"
          },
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "점 $(2,-3)$에서 포물선 $y^2=-8x$에 그은 접선 중 기울기가 양수인 접선의 $x$절편을 구하면?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "포물선 $y^2=-8x$에서 $4p=-8$이므로 $p=-2$이다. 기울기가 $m$ ($m\\ne0$)인 접선의 방정식은\n\n\n$$y=mx+\\frac{p}{m}=mx-\\frac{2}{m}$$\n\n\n이 직선이 점 $(2,-3)$을 지나므로 대입하면\n\n\n$$-3=2m-\\frac{2}{m} \\implies 2m^2+3m-2=0 \\implies (2m-1)(m+2)=0$$\n\n\n기울기가 양수이므로 $m=\\frac{1}{2}$이다. 따라서 접선의 방정식은 $y=\\frac{1}{2}x-4$이고, $y=0$을 대입하면 $x$절편은 $8$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 밖의 점에서 그은 접선 방정식 공식 대입, 이차방정식 풀이, 절편 계산을 거치는 문항이다.",
    "level": "중",
    "primaryMethod": "포물선 y^2=-8x의 기울기 m 접선 y=mx-2/m에 (2,-3) 대입 후 양수 m=1/2의 x절편 계산",
    "decisiveStep": "2m^2+3m-2=0에서 m=1/2을 선택해 접선 x절편 8 도출",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선의 접선",
      "l4": "기울기·조건이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q12",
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
          },
          {
            "term": "이차방정식",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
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
    "standardCourse": "기하와 벡터",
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
    "content": "중심이 원점 $O$이고 두 점 $F,F'$을 초점으로 하는 타원과 $y$축의 한 교점을 $A$라고 하자. 삼각형 $AFF'$의 넓이가 $4\\sqrt5$이고 타원의 장축의 길이가 $12$일 때, $(\\overline{AO}+\\overline{OF})^2$의 값을 구하면?",
    "choices": [
      "$32+8\\sqrt5$",
      "$36+8\\sqrt5$",
      "$40+8\\sqrt5$",
      "$36+4\\sqrt5$",
      "$32+4\\sqrt5$"
    ],
    "answer": "②",
    "solution": "두 초점이 $y$축 위에 있으면 $\\mathrm{A},F,F^\\prime$이 일직선 위에 있어 삼각형의 넓이가 $0$이다. 넓이가 양수이므로 두 초점은 $x$축 위에 있다. 타원의 방정식을 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ ($a>b>0$)이라 하고 초점을 $F(c,0), F'(-c,0)$ ($c>0$)이라 하자. 장축의 길이가 $2a=12$이므로 $a=6$, 즉 $b^2+c^2=a^2=36$이다. 한편 $\\overline{AO}=b$, $\\overline{OF}=c$이고 $\\triangle AFF'$의 넓이는 $\\frac{1}{2}\\cdot 2c\\cdot b = bc = 4\\sqrt{5}$이다. 따라서 곱셈공식에 의해\n\n\n$$(\\overline{AO}+\\overline{OF})^2 = (b+c)^2 = b^2+c^2+2bc = 36+8\\sqrt{5}$$\n\n\n이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "중심이 원점이고 초점이 F, F'인 타원과 y축 교점 A로 이루어진 삼각형 AFF' 도형이 필요하다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원의 장축·초점 관계식과 삼각형 넓이를 곱셈공식으로 연결하는 아이디어 문항이다.",
    "level": "중",
    "primaryMethod": "장축 2a=12(b^2+c^2=36)와 넓이 bc=4*sqrt(5)를 곱셈공식 (b+c)^2에 대입",
    "decisiveStep": "b, c를 개별 해로 구하지 않고 b^2+c^2과 2bc로 (b+c)^2 직접 계산",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "초점·장축·단축"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          },
          {
            "term": "넓이",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "곱셈공식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "사다리꼴 $ABCD$에서 변 $AD$가 변 $BC$와 평행하고 $\\angle CBA=\\angle DCB$이다. $\\overline{AD}=2,\\ \\overline{BC}=6,\\ |\\overrightarrow{AB}+\\overrightarrow{AC}|=6\\sqrt2$일 때, $\\overline{BD}$의 값은?",
    "choices": [
      "$\\sqrt{33}$",
      "$\\sqrt{35}$",
      "$6$",
      "$\\sqrt{37}$",
      "$\\sqrt{39}$"
    ],
    "answer": "①",
    "solution": "등변사다리꼴 $ABCD$에서 변 $BC$의 중점을 원점 $O(0,0)$으로 잡고, $BC$를 $x$축 위에 놓으면 $B(-3,0)$, $C(3,0)$이다. $\\overline{AD}=2$이고 $AD\\parallel BC$이며 $\\angle B=\\angle C$이므로 사다리꼴의 높이를 $h$ ($h>0$)라 하면 $A(-1,h)$, $D(1,h)$로 둘 수 있다. 그러면 $\\overrightarrow{AB}=(-2,-h)$, $\\overrightarrow{AC}=(4,-h)$이므로\n\n\n$$\\overrightarrow{AB}+\\overrightarrow{AC}=(2,-2h)$$\n\n\n이다. $|\\overrightarrow{AB}+\\overrightarrow{AC}|=6\\sqrt{2}$이므로\n\n\n$$2^2+(-2h)^2 = (6\\sqrt{2})^2 \\implies 4+4h^2=72 \\implies h^2=17$$\n\n\n따라서 두 점 $B(-3,0)$, $D(1,h)$ 사이의 거리는\n\n\n$$\\overline{BD}=\\sqrt{(1-(-3))^2+h^2}=\\sqrt{16+17}=\\sqrt{33}$$\n\n\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "등변사다리꼴 ABCD(AD // BC, AD=2, BC=6)와 벡터 합성을 나타낸 평면기하 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 조건(등변사다리꼴)을 좌표축에 올려 벡터 성분 크기 조건으로 높이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "등변사다리꼴을 좌표평면에 배치해 벡터 합 (2,-2h)의 크기로 h^2=17을 구한 뒤 BD 계산",
    "decisiveStep": "BC 중점을 원점으로 좌표 설정해 AB+AC=(2,-2h) 성분화",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "벡터의 성분",
      "l4": "크기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "거리",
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
          },
          {
            "term": "피타고라스정리",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "평면 위의 서로 다른 네 점 $O,A,B,C$에 대하여 $\\overrightarrow{OA}=\\vec a-2\\vec b,\\ \\overrightarrow{OB}=-3\\vec a+6\\vec b,\\ \\overrightarrow{OC}=3\\vec a+k\\vec b$일 때, 세 점 $A,B,C$가 한 직선 위에 있도록 하는 실수 $k$의 값을 구하면? (단, $\\vec a,\\vec b$는 영벡터가 아니고 서로 평행하지 않다.)",
    "choices": [
      "$-10$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "세 점 $A,B,C$가 한 직선 위에 있으려면 $\\overrightarrow{AC}=t\\overrightarrow{AB}$를 만족하는 실수 $t$가 존재해야 한다.\n\n\n$$\\begin{aligned} \\overrightarrow{AB} &= \\overrightarrow{OB}-\\overrightarrow{OA} = (-3\\vec a+6\\vec b)-(\\vec a-2\\vec b) = -4\\vec a+8\\vec b \\\\ \\overrightarrow{AC} &= \\overrightarrow{OC}-\\overrightarrow{OA} = (3\\vec a+k\\vec b)-(\\vec a-2\\vec b) = 2\\vec a+(k+2)\\vec b \\end{aligned}$$\n\n\n$2\\vec a+(k+2)\\vec b = t(-4\\vec a+8\\vec b)$에서 $\\vec a,\\vec b$는 영벡터가 아니고 서로 평행하지 않으므로 계수를 비교하면\n\n\n$$2=-4t \\implies t=-\\frac{1}{2}, \\qquad k+2=8t=-4 \\implies k=-6$$\n\n\n이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "벡터의 실수배 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위치벡터 뺄셈으로 AB, AC를 구한 뒤 벡터의 평행 조건으로 계수를 비교하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "세 점 공선 조건 AC=t*AB를 세우고 일차독립 벡터 a, b의 계수 비교로 k=-6 결정",
    "decisiveStep": "AB=-4a+8b, AC=2a+(k+2)b를 구해 비례상수 t=-1/2 도출",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "벡터의 연산",
      "l3": "벡터의 실수배",
      "l4": "평행 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q15",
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
            "term": "실수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "평행",
            "src": "stem"
          },
          {
            "term": "실수배",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem"
          },
          {
            "term": "영벡터",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "[단답형 1] 쌍곡선 $x^2-\\displaystyle\\frac{y^2}{3}=1$ 위의 점 $(2,3)$에서의 접선의 $y$절편을 구하시오.",
    "choices": [],
    "answer": "$-1$",
    "solution": "쌍곡선 $x^2-\\frac{y^2}{3}=1$ 위의 점 $(2,3)$에서의 접선의 방정식은\n\n\n$$2x-\\frac{3y}{3}=1 \\implies 2x-y=1$$\n\n\n이다. $x=0$을 대입하면 $-y=1$, 즉 $y$절편은 $-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 대수·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수적 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선 위의 한 점에서의 접선 공식만 적용하면 바로 풀리는 단답형 문항이다.",
    "level": "하",
    "primaryMethod": "쌍곡선 x^2-y^2/3=1 위의 점 (2,3) 접선 공식 2x-y=1에 x=0 대입",
    "decisiveStep": "접선 방정식 2x-y=1에서 x=0 대입해 y절편 -1 구하기",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "이차곡선의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q16",
      "format": "단답형",
      "slots": {
        "given": [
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
            "term": "실수",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
      "내분·외분"
    ],
    "content": "[단답형 2] 삼각형 $ABC$에서 $\\overline{AB}=6,\\ \\angle B=90^\\circ,\\ \\angle C=30^\\circ$이다. 점 $P$가 $\\overrightarrow{PB}+\\overrightarrow{PC}=\\vec0$을 만족시킬 때, $|\\overrightarrow{PA}|^2$의 값을 구하시오.",
    "choices": [],
    "answer": "$63$",
    "solution": "$\\overrightarrow{PB}+\\overrightarrow{PC}=\\vec0$이므로 점 $P$는 선분 $BC$의 중점이다. 직각삼각형 $ABC$에서 $\\angle B=90^\\circ$, $\\angle C=30^\\circ$, $\\overline{AB}=6$이므로\n\n\n$$\\overline{BC}=\\overline{AB}\\cdot\\sqrt{3}=6\\sqrt{3}$$\n\n\n이고 $\\overline{BP}=\\frac{1}{2}\\overline{BC}=3\\sqrt{3}$이다. 직각삼각형 $ABP$에서 피타고라스 정리에 의해\n\n\n$$|\\overrightarrow{PA}|^2 = \\overline{AB}^2 + \\overline{BP}^2 = 6^2 + (3\\sqrt{3})^2 = 36+27 = 63$$\n\n\n이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 ABC(AB=6, B=90도, C=30도)와 벡터 관계식 PA+PB+PC=AC를 만족하는 점 P의 위치 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벡터 합이 0인 조건을 선분 중점으로 해석한 뒤 특수각 직각삼각형에 피타고라스 정리를 적용한다.",
    "level": "중",
    "primaryMethod": "PB+PC=0에서 점 P가 BC 중점임을 파악하고 직각삼각형 ABP에 피타고라스 정리 적용",
    "decisiveStep": "30°-60°-90° 직각삼각형 비로 BP=3*sqrt(3)을 구해 PA^2=36+27 계산",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "벡터의 연산",
      "l3": "벡터의 실수배",
      "l4": "내분·외분"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q17",
      "format": "단답형",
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
            "term": "거리",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-02",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "이차곡선 > 타원",
    "tags": [
      "이차곡선",
      "타원",
      "정의와 방정식"
    ],
    "content": "[단답형 3] 두 초점이 $F,F'$인 타원 $\\displaystyle\\frac{x^2}{25}+\\frac{y^2}{9}=1$이 있다. 타원 위의 두 점 $P,Q$에 대하여 직선 $PQ$가 원점 $O$를 지나고 삼각형 $PF'Q$의 둘레의 길이가 $18$일 때, 선분 $OP$의 길이를 구하시오. (단, 점 $P$는 제1사분면 위의 점이다.)",
    "choices": [],
    "answer": "$4$",
    "solution": "타원 $\\frac{x^2}{25}+\\frac{y^2}{9}=1$에서 장축의 길이는 $2a=10$이다. 직선 $PQ$가 타원의 중심인 원점 $O$를 지나므로 두 점 $P, Q$는 원점에 대하여 대칭이다. 따라서 $\\overline{OP}=\\overline{OQ}$이고 사각형 $PFQF'$은 평행사변형이므로 $\\overline{QF'}=\\overline{PF}$이다. 삼각형 $PF'Q$의 둘레의 길이는\n\n\n$$\\overline{PF'}+\\overline{QF'}+\\overline{PQ} = (\\overline{PF'}+\\overline{PF}) + 2\\overline{OP} = 10 + 2\\overline{OP} = 18$\n\n\n이므로 $2\\overline{OP}=8$, 즉 $\\overline{OP}=4$이다. 예를 들어 $P=\\left(\\dfrac{5\\sqrt7}{4},\\dfrac94\\right)$는 제1사분면의 타원 위에 있고 $\\overline{OP}=4$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 초점 F, F'인 타원 위의 두 점 P, Q와 삼각형 PF'Q의 둘레 관계를 나타낸 이차곡선 도형이 필요하다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원의 원점 대칭성과 정의를 결합해 삼각형 둘레에서 OP 길이를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "원점 대칭성으로 QF'=PF를 얻어 삼각형 PF'Q 둘레를 장축 10 + 2*OP=14로 환원",
    "decisiveStep": "대칭에 의해 PF'+QF'=PF'+PF=2a=10임을 이용해 PQ=4 도출",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q18",
      "format": "단답형",
      "slots": {
        "given": [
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
            "term": "거리",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "평행사변형",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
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
    "content": "[서술형 1] 타원 $\\displaystyle\\frac{x^2}{25}+\\frac{y^2}{9}=1$ 위의 점 $P$와 두 초점 $F,F'$에 대하여 다음 물음에 답하시오. (단, $O$는 원점이다.)\n\n\n(1) $\\overrightarrow{PF}+\\overrightarrow{PF'}=k\\overrightarrow{PO}$를 만족하는 실수 $k$의 값을 구하시오. [4점] (2) $|\\overrightarrow{PF}+\\overrightarrow{PF'}|$의 최댓값을 구하시오. [6점]",
    "choices": [],
    "answer": "(1) $2$, (2) $10$",
    "solution": "(1) 타원의 두 초점 $F, F'$의 중점이 원점 $O$이므로 $\\overrightarrow{OF}+\\overrightarrow{OF'}=\\vec0$이다. 따라서\n\n\n$$\\overrightarrow{PF}+\\overrightarrow{PF'} = (\\overrightarrow{PO}+\\overrightarrow{OF})+(\\overrightarrow{PO}+\\overrightarrow{OF'}) = 2\\overrightarrow{PO}$$\n\n\n이므로 $k=2$이다.\n\n\n(2) (1)에 의해 $|\\overrightarrow{PF}+\\overrightarrow{PF'}|=2|\\overrightarrow{PO}|=2\\overline{OP}$이다. 타원 $\\frac{x^2}{25}+\\frac{y^2}{9}=1$ 위의 점 $P$에 대하여 원점 $O$로부터의 거리 $\\overline{OP}$가 최대가 될 때는 점 $P$가 장축의 양 끝점 $(\\pm 5, 0)$일 때이고 최댓값은 $a=5$이다. 따라서 $|\\overrightarrow{PF}+\\overrightarrow{PF'}|$의 최댓값은 $2\\cdot 5 = 10$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "타원 위의 점 P와 두 초점 F, F'에 대한 벡터 합과 크기를 나타낸 도형이 필요하다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "CONIC_FIGURE_v1",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위치벡터 분해(중점 벡터)와 타원의 장축 반지름 최댓값을 연결한 2소문항 서술형이다.",
    "level": "중",
    "primaryMethod": "초점 중점이 원점 O임을 이용해 PF+PF'=2PO를 유도하고 타원 위 점의 최대 거리 a=5 적용",
    "decisiveStep": "OF+OF'=0으로 PF+PF'=2PO를 얻고 max(OP)=a=5 대입",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "벡터의 연산",
      "l3": "벡터의 덧셈과 뺄셈",
      "l4": "위치벡터"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          },
          {
            "term": "벡터",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem"
          },
          {
            "term": "최댓값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "타원",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하와 벡터",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-06",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "평면벡터의 성분과 내적 > 도형에의 활용",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "도형에의 활용",
      "거리·넓이"
    ],
    "content": "[서술형 2] 직사각형 $ABCD$에서 $\\overline{AD}=4,\\ \\overline{AB}=6$이고 선분 $CD$를 $1:2$로 내분하는 점을 $Q$라 하며, $\\overrightarrow{CD}-\\overrightarrow{BQ}=\\vec a$라 하자. 선분 $CD$를 지름으로 하고 중심이 $O$인 원 위를 움직이는 점 $P$에 대하여 $\\overrightarrow{BP}=\\vec b$라 할 때, 다음 물음에 답하시오.\n\n\n(1) $|\\vec a|$의 값을 구하시오. [2점] (2) $|\\vec b|$의 최댓값을 구하시오. [3점] (3) $|\\vec a+\\vec b|$의 최댓값을 구하시오. [5점]",
    "choices": [],
    "answer": "(1) $4\\sqrt{2}$, (2) $8$, (3) $10$",
    "solution": "점 $B$를 원점 $(0,0)$, 직선 $BC$를 $x$축, 직선 $BA$를 $y$축으로 하는 좌표평면을 설정하면 $B(0,0),\\ C(4,0),\\ D(4,6),\\ A(0,6)$이다. 선분 $CD$를 $1:2$로 내분하는 점 $Q$의 좌표는 $(4, 2)$이고, 선분 $CD$의 중점 $O$는 $(4,3)$이며 원의 반지름 길이는 $r=3$이다.\n\n\n(1) $\\overrightarrow{CD}=(0,6)$, $\\overrightarrow{BQ}=(4,2)$이므로\n\n\n$$\\vec a = \\overrightarrow{CD}-\\overrightarrow{BQ} = (0,6)-(4,2) = (-4,4)$$\n\n\n따라서 $|\\vec a|=\\sqrt{(-4)^2+4^2}=\\sqrt{32}=4\\sqrt{2}$이다.\n\n\n(2) $\\vec b=\\overrightarrow{BP}=\\overrightarrow{BO}+\\overrightarrow{OP}$이고 $\\overline{BO}=\\sqrt{4^2+3^2}=5$, $|\\overrightarrow{OP}|=3$이므로\n\n\n$$|\\vec b| = |\\overrightarrow{BO}+\\overrightarrow{OP}| \\le |\\overrightarrow{BO}|+|\\overrightarrow{OP}| = 5+3 = 8$$\n\n\n(등호는 $\\overrightarrow{OP}$가 $\\overrightarrow{BO}$와 같은 방향일 때 성립) 따라서 $|\\vec b|$의 최댓값은 $8$이다.\n\n\n(3) $\\vec a+\\vec b = \\vec a + \\overrightarrow{BO} + \\overrightarrow{OP}$에서 $\\vec a+\\overrightarrow{BO}=(-4,4)+(4,3)=(0,7)$이므로\n\n\n$$|\\vec a+\\vec b| = |(0,7)+\\overrightarrow{OP}| \\le |(0,7)| + |\\overrightarrow{OP}| = 7+3 = 10$$\n\n\n(등호는 $\\overrightarrow{OP}$가 $(0,7)$과 같은 방향일 때 성립) 따라서 $|\\vec a+\\vec b|$의 최댓값은 $10$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 ABCD(AD=4, AB=6)와 CD의 1:2 내분점 Q 및 벡터 분해를 나타낸 평면기하 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조요소 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점, 벡터 차, 원 위 동점의 시점-중심-반지름 분해와 삼각부등식 최댓값이 결합된 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "직사각형을 좌표평면에 배치해 벡터 a=(-4,4)와 중심 O(4,3) 반지름 3 원 위의 벡터 b 합 최댓값 계산",
    "decisiveStep": "a+b=(a+BO)+OP로 고정 벡터와 회전 반지름 벡터로 분리해 삼각부등식 적용",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "도형에의 활용",
      "l4": "거리·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_중간_고2_기하와벡터_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "원",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "내분",
            "src": "stem"
          },
          {
            "term": "거리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  }
];
