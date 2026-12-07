/* 2022학년도 매산고 고2 1학기 기말고사 기하 유사시험지 */
window.examTitle = "22_매산고_1학기_기말_고2_기하_유사";
window.examDisplayTitle = "22_매산고_1학기_기말_고2_기하_유사";
window.examMeta = {
  "stem": "22_매산고_1학기_기말_고2_기하_유사",
  "sourceArchiveFile": "original/high/h2/1final/22_매산고_1학기_기말_고2_기하.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "기하",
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-09",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간좌표 > 공간의 좌표",
    "tags": [
      "공간도형과 공간좌표",
      "공간좌표",
      "공간의 좌표",
      "점의 좌표"
    ],
    "content": "점 $\\mathrm{P}(4, -3, 5)$와 $xy$평면에 대하여 대칭인 점의 좌표는?",
    "choices": [
      "$(4, -3, -5)$",
      "$(-4, -3, 5)$",
      "$(4, 3, 5)$",
      "$(-4, 3, 5)$",
      "$(-4, -3, -5)$"
    ],
    "answer": "①",
    "solution": "공간좌표에서 점 $(a,b,c)$를 $xy$평면에 대하여 대칭이동한 점의 좌표는 $z$좌표의 부호만 바뀌므로 $(a,b,-c)$이다. 따라서 점 $\\mathrm{P}(4,-3,5)$의 대칭점은 $(4,-3,-5)$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공간의 좌표 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공간좌표의 좌표평면 대칭 규칙을 바로 묻는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "공간좌표 점 P(4,-3,5)의 xy평면 대칭이동으로 z좌표 부호만 반전해 (4,-3,-5) 결정",
    "decisiveStep": "xy평면 대칭 시 (x,y,z)->(x,y,-z) 규칙 적용",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간좌표",
      "l3": "공간의 좌표",
      "l4": "점의 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "원점",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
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
    "category": "평면벡터의 성분과 내적 > 도형에의 활용",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "도형에의 활용",
      "수직·평행"
    ],
    "content": "직선 $\\displaystyle\\frac{x-5}{4}=\\frac{3-y}{3}$의 방향벡터 중 하나는?",
    "choices": [
      "$(4, 3)$",
      "$(4, -3)$",
      "$(-3, 4)$",
      "$(3, 4)$",
      "$(5, 3)$"
    ],
    "answer": "②",
    "solution": "주어진 직선의 방정식을 표준형으로 고치면\n\n\n$$\\frac{x-5}{4}=\\frac{y-3}{-3}$$\n\n\n이므로 방향벡터는 $\\vec{u}=(4,-3)$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형에의 활용 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 방정식에서 y 계수의 부호 처리만 주의하면 방향벡터를 바로 읽는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "직선 (x-5)/4=(3-y)/3의 두 번째 항 부호를 정리해 방향벡터 (4,-3) 추출",
    "decisiveStep": "(3-y)/3을 (y-3)/(-3)으로 변형해 분모에서 방향벡터 읽기",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "도형에의 활용",
      "l4": "수직·평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "방향벡터",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "방향벡터",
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
    "content": "타원 $\\displaystyle\\frac{x^2}{64}+\\frac{y^2}{28}=1$의 두 초점을 $\\mathrm{F, F'}$이라 할 때, 선분 $\\mathrm{FF'}$의 길이는?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$a^2=64$, $b^2=28$ ($a>b>0$)이므로 $c=\\sqrt{a^2-b^2}=\\sqrt{64-28}=\\sqrt{36}=6$이다. 따라서 두 초점 사이의 거리 $\\overline{\\mathrm{FF'}}=2c=12$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "타원 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원의 초점 거리 공식을 직접 대입해 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "타원 x^2/64+y^2/28=1에서 c=sqrt(64-28)=6을 구해 두 초점 거리 2c=12 계산",
    "decisiveStep": "c^2=a^2-b^2=36에서 c=6 도출",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "초점·장축·단축"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q03",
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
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
    "content": "쌍곡선 $\\displaystyle\\frac{x^2}{a^2}-\\frac{y^2}{36}=1$의 점근선 중 하나의 기울기가 $3$일 때, 양수 $a$의 값은?",
    "choices": [
      "$\\frac{3}{2}$",
      "$2$",
      "$\\frac{5}{2}$",
      "$3$",
      "$\\frac{7}{2}$"
    ],
    "answer": "②",
    "solution": "쌍곡선 $\\frac{x^2}{a^2}-\\frac{y^2}{36}=1$에서 $b=6$이므로 점근선의 방정식은 $y=\\pm\\frac{6}{a}x$이다. 양수 $a$에 대하여 기울기가 $3$이므로 $\\frac{6}{a}=3$, 따라서 $a=2$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선의 점근선 기울기 공식에 값을 대입해 미지수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "쌍곡선 점근선 기울기 b/a=6/a=3으로부터 양수 a=2 결정",
    "decisiveStep": "b=6을 확인하고 6/a=3 방정식 풀이",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "쌍곡선",
      "l4": "점근선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q04",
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
            "term": "기울기",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "양수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "stem"
          },
          {
            "term": "쌍곡선",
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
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
    "category": "평면벡터의 성분과 내적 > 내적",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "내적",
      "내적 계산"
    ],
    "content": "$|\\vec{a}|=8$, $|\\vec{b}|=5$인 두 평면벡터 $\\vec{a}, \\vec{b}$가 이루는 각의 크기가 $60^\\circ$일 때, $\\vec{a}\\cdot\\vec{b}$의 값은?",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "두 벡터의 내적의 정의에 의해\n\n\n$$\\vec{a}\\cdot\\vec{b}=|\\vec{a}||\\vec{b}|\\cos 60^\\circ = 8\\cdot 5\\cdot\\frac{1}{2}=20$$\n\n\n이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "내적 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벡터의 내적 정의식을 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "내적 정의 a·b=|a||b|cos60°에 크기 8, 5와 사잇각 60° 대입해 20 계산",
    "decisiveStep": "cos60°=1/2을 대입해 내적값 계산",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "내적",
      "l4": "내적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "벡터의크기",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "내적",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "내적",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "problemTypeKey": "PT_GEO_PLANE_VECTOR",
    "templateKey": "TPL_GEO_PLANE_VECTOR_DOT"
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
    "standardUnitKey": "H15-GV-06",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "평면벡터의 성분과 내적 > 도형에의 활용",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "도형에의 활용",
      "수직·평행"
    ],
    "content": "두 벡터 $\\vec{a}=(-12, x)$, $\\vec{b}=(4, -3)$이 $\\vec{a}\\parallel\\vec{b}$를 만족시키도록 하는 $x$의 값은?",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$\\vec{a}\\parallel\\vec{b}$이므로 $\\vec{a}=k\\vec{b}$인 실수 $k$가 존재한다. $(-12, x) = (4k, -3k)$에서 $4k=-12$, 즉 $k=-3$이므로 $x=-3(-3)=9$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형에의 활용 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평면벡터의 성분 평행 조건을 실수배로 바로 풀어내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "평행 조건 (-12,x)=k(4,-3)에서 실수배 k=-3을 구해 x=9 결정",
    "decisiveStep": "x성분 비 -12/4=-3으로부터 y성분 x=-3(-3) 계산",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "도형에의 활용",
      "l4": "수직·평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q06",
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
    "standardUnitKey": "H15-GV-06",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "평면벡터의 성분과 내적 > 내적",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "내적",
      "두 벡터의 각"
    ],
    "content": "좌표평면에서 두 직선 $2x-y-3=0$, $x-3y+2=0$이 이루는 예각의 크기를 $\\theta$라 할 때, $\\cos\\theta$의 값은?",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$\\frac{\\sqrt{5}}{3}$",
      "$\\frac{\\sqrt{3}}{2}$"
    ],
    "answer": "③",
    "solution": "두 직선의 법선벡터는 각각 $\\vec{n_1}=(2,-1)$, $\\vec{n_2}=(1,-3)$이다. 두 직선이 이루는 예각 $\\theta$에 대하여\n\n\n$$\\cos\\theta = \\frac{|\\vec{n_1}\\cdot\\vec{n_2}|}{|\\vec{n_1}||\\vec{n_2}|} = \\frac{|2\\cdot1+(-1)\\cdot(-3)|}{\\sqrt{2^2+(-1)^2}\\sqrt{1^2+(-3)^2}} = \\frac{5}{\\sqrt{5}\\cdot\\sqrt{10}} = \\frac{5}{5\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$$\n\n\n이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "내적 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 일반형에서 법선벡터를 추출해 내적 공식으로 사잇각을 구하는 표준 문항이다.",
    "level": "하",
    "primaryMethod": "두 직선의 법선벡터 (2,-1), (1,-3)의 내적 공식을 적용해 cosθ=sqrt(2)/2 계산",
    "decisiveStep": "법선벡터 내적의 절댓값을 두 크기의 곱으로 나누어 예각 코사인 계산",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "내적",
      "l4": "두 벡터의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem"
          },
          {
            "term": "법선벡터",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "코사인",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "내적",
            "src": "stem"
          },
          {
            "term": "법선벡터",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "problemTypeKey": "PT_GEO_PLANE_VECTOR",
    "templateKey": "TPL_GEO_PLANE_VECTOR_ANGLE"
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-09",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간좌표 > 구의 방정식",
    "tags": [
      "공간도형과 공간좌표",
      "공간좌표",
      "구의 방정식",
      "구와 좌표조건"
    ],
    "content": "구 $x^2+y^2+z^2-4x+6y-2z-k=0$이 $yz$평면에 접하도록 하는 실수 $k$의 값은?",
    "choices": [
      "$-14$",
      "$-12$",
      "$-11$",
      "$-10$",
      "$-8$"
    ],
    "answer": "④",
    "solution": "구의 방정식을 표준형으로 변형하면\n\n\n$$(x-2)^2+(y+3)^2+(z-1)^2 = k + 4 + 9 + 1 = k + 14$$\n\n\n이므로 중심은 $(2,-3,1)$이고 반지름의 길이는 $\\sqrt{k+14}$이다. 이 구가 $yz$평면에 접하므로 반지름의 길이는 중심의 $x$좌표의 절댓값 $|2|=2$와 같다. 따라서 $\\sqrt{k+14}=2 \\implies k+14=4 \\implies k=-10$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구의 방정식 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구의 완전제곱식 정리와 좌표평면 접선 조건을 결합한 표준 문항이다.",
    "level": "중",
    "primaryMethod": "구 방정식을 표준형 (x-2)^2+(y+3)^2+(z-1)^2=k+14로 고쳐 yz평면 접선 반지름 r=|2|=2 적용",
    "decisiveStep": "yz평면에 접할 때 반지름이 중심 x좌표 절댓값 2와 같음을 등식화",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간좌표",
      "l3": "구의 방정식",
      "l4": "구와 좌표조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "구의방정식",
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
            "term": "완전제곱식",
            "src": "stem"
          },
          {
            "term": "구의방정식",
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
    "standardUnitKey": "H15-GV-06",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "평면벡터의 성분과 내적 > 도형에의 활용",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "도형에의 활용",
      "수직·평행"
    ],
    "content": "두 점 $\\mathrm{A}(5,1)$, $\\mathrm{B}(-1,9)$에 대하여 $\\overrightarrow{\\mathrm{AP}}\\cdot\\overrightarrow{\\mathrm{BP}}=0$을 만족시키는 점 $\\mathrm{P}$가 그리는 도형의 둘레의 길이는?",
    "choices": [
      "$8\\pi$",
      "$9\\pi$",
      "$10\\pi$",
      "$11\\pi$",
      "$12\\pi$"
    ],
    "answer": "③",
    "solution": "$\\overrightarrow{\\mathrm{AP}}\\cdot\\overrightarrow{\\mathrm{BP}}=0$을 만족시키는 점 $\\mathrm{P}$의 자취는 선분 $\\mathrm{AB}$를 지름으로 하는 원이다. 지름의 길이는\n\n\n$$\\overline{\\mathrm{AB}} = \\sqrt{(-1-5)^2+(9-1)^2} = \\sqrt{36+64} = \\sqrt{100} = 10$$\n\n\n이므로 구하는 원의 둘레의 길이는 $10\\pi$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형에의 활용 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벡터의 수직 내적 조건이 지름을 양 끝으로 하는 원을 나타냄을 해석하는 문항이다.",
    "level": "중",
    "primaryMethod": "내적 AP·BP=0을 지름 AB인 원의 방정식으로 해석하고 AB=10으로 원주 10π 계산",
    "decisiveStep": "AP·BP=0이 선분 AB를 지름으로 하는 원임을 파악",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "도형에의 활용",
      "l4": "수직·평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "내적",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "원주",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "내적",
            "src": "stem"
          },
          {
            "term": "원의방정식",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "problemTypeKey": "PT_GEO_PLANE_VECTOR",
    "templateKey": "TPL_GEO_PLANE_VECTOR_LOCUS"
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-09",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간좌표 > 구의 방정식",
    "tags": [
      "공간도형과 공간좌표",
      "공간좌표",
      "구의 방정식",
      "구와 좌표조건"
    ],
    "content": "두 점 $(1,1,5)$, $(3,3,-1)$을 지름의 양 끝 점으로 하는 구가 $xz$평면과 만나서 생기는 도형의 넓이는?",
    "choices": [
      "$5\\pi$",
      "$6\\pi$",
      "$\\frac{13}{2}\\pi$",
      "$7\\pi$",
      "$8\\pi$"
    ],
    "answer": "④",
    "solution": "두 지름 끝점의 중점이 구의 중심이므로 중심의 좌표는\n\n\n$$\\left(\\frac{1+3}{2},\\frac{1+3}{2},\\frac{5-1}{2}\\right) = (2, 2, 2)$$\n\n\n이고, 반지름의 길이 $R$에 대하여 $R^2=(3-2)^2+(3-2)^2+(-1-2)^2=1+1+9=11$이다. 구가 $xz$평면($y=0$)과 만나서 생기는 원은 중심 $(2,2,2)$에서 $xz$평면까지의 거리 $d=2$만큼 떨어져 있으므로 교선의 원의 반지름을 $r$이라 하면\n\n\n$$r^2 = R^2 - d^2 = 11 - 2^2 = 7$$\n\n\n이다. 따라서 단면인 원의 넓이는 $\\pi r^2 = 7\\pi$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구의 방정식 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름 양 끝점으로 구를 결정하고 좌표평면 교선 원의 반지름을 피타고라스 정리로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "중심 (2,2,2), R^2=11 구에서 xz평면(y=0)까지 거리 d=2를 빼 r^2=7로 단면 넓이 7π 계산",
    "decisiveStep": "구의 중심 y좌표가 xz평면까지 거리 d=2임을 이용해 r^2=R^2-d^2 적용",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간좌표",
      "l3": "구의 방정식",
      "l4": "구와 좌표조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "구의방정식",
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
            "term": "구의방정식",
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-09",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간좌표 > 분점과 중점",
    "tags": [
      "공간도형과 공간좌표",
      "공간좌표",
      "분점과 중점",
      "내분점·외분점"
    ],
    "content": "그림과 같이 한 모서리의 길이가 $6$인 정육면체 $\\mathrm{ABCD-EFGH}$에서 선분 $\\mathrm{DF}$를 $1:2$로 내분하는 점을 $\\mathrm{P}$라고 할 때, 삼각형 $\\mathrm{PEF}$의 넓이는?",
    "choices": [
      "$9\\sqrt{2}$",
      "$10\\sqrt{2}$",
      "$12\\sqrt{2}$",
      "$14\\sqrt{2}$",
      "$15\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "꼭짓점 $\\mathrm{E}$를 원점, 세 모서리 $\\mathrm{EF, EH, EA}$를 각각 $x$축, $y$축, $z$축으로 잡으면 $\\mathrm{E}(0,0,0)$, $\\mathrm{F}(6,0,0)$, $\\mathrm{D}(0,6,6)$이다. 선분 $\\mathrm{DF}$를 $1:2$로 내분하는 점 $\\mathrm{P}$의 좌표는\n\n\n$$\\mathrm{P} = \\frac{2\\mathrm{D}+\\mathrm{F}}{3} = \\left(\\frac{6}{3}, \\frac{12}{3}, \\frac{12}{3}\\right) = (2, 4, 4)$$\n\n\n이다. 선분 $\\mathrm{EF}$는 $x$축 위에 있으므로 점 $\\mathrm{P}(2,4,4)$에서 $x$축까지의 거리는 $\\sqrt{4^2+4^2}=4\\sqrt{2}$이다. 따라서 $\\triangle\\mathrm{PEF}$의 넓이는 $\\frac{1}{2}\\times 6\\times 4\\sqrt{2}=12\\sqrt{2}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_기하_유사/q11-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "SOLID_FIGURE_v1",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체에 공간좌표를 도입하고 내분점 공식과 축까지의 거리를 연결해 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "정육면체를 공간좌표에 올려 내분점 P(2,4,4)를 구한 뒤 EF(x축)까지 거리 4*sqrt(2)로 넓이 계산",
    "decisiveStep": "P(2,4,4)에서 x축까지의 수선 거리가 sqrt(4^2+4^2)=4*sqrt(2)임을 도출",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간좌표",
      "l3": "분점과 중점",
      "l4": "내분점·외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정육면체",
            "src": "stem"
          },
          {
            "term": "삼각형",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "image": "assets/images/22_매산고_1학기_기말_고2_기하_유사/q11-problem.svg",
    "imageAlt": "모서리 길이 6인 정육면체에서 D와 F를 연결하고 내분점 P와 E, F를 잇는다.",
    "imageSize": "full"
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
    "content": "타원 $\\displaystyle\\frac{x^2}{9}+\\frac{y^2}{16}=1$의 꼭짓점 $\\mathrm{A}(0,4)$, $\\mathrm{B}(3,0)$과 타원 위의 점 $\\mathrm{P}$에 대하여 삼각형 $\\mathrm{ABP}$의 넓이가 최대일 때, 점 $\\mathrm{P}$에서의 접선의 $x$절편은?",
    "choices": [
      "$-5\\sqrt{2}$",
      "$-4\\sqrt{2}$",
      "$-\\frac{7}{2}\\sqrt{2}$",
      "$-\\frac{10}{3}\\sqrt{2}$",
      "$-3\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "직선 $\\mathrm{AB}$의 기울기는 $\\frac{0-4}{3-0}=-\\frac{4}{3}$이다. $\\triangle\\mathrm{ABP}$의 넓이가 최대가 되려면 점 $\\mathrm{P}$에서의 접선이 직선 $\\mathrm{AB}$와 평행하고 원점으로부터 $\\mathrm{AB}$와 반대쪽(제3사분면)에 있어야 한다. 타원 $\\frac{x^2}{9}+\\frac{y^2}{16}=1$에 접하고 기울기가 $m=-\\frac{4}{3}$인 접선의 방정식은\n\n\n$$y = -\\frac{4}{3}x \\pm \\sqrt{9\\left(-\\frac{4}{3}\\right)^2+16} = -\\frac{4}{3}x \\pm \\sqrt{16+16} = -\\frac{4}{3}x \\pm 4\\sqrt{2}$$\n\n\n이다. 넓이가 최대가 되는 접선은 $y$절편이 음수인 $y=-\\frac{4}{3}x-4\\sqrt{2}$이다. $y=0$을 대입하면 $\\frac{4}{3}x=-4\\sqrt{2}$, 즉 $x$절편은 $-3\\sqrt{2}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 이차곡선의 활용 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 최대 조건을 평행한 접선으로 번역하고 두 접선 중 올바른 쪽을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "선분 AB(기울기 -4/3)와 평행한 타원 접선 중 원점 반대쪽 접선 y=-4/3x-4*sqrt(2)의 x절편 계산",
    "decisiveStep": "AB와 같은 기울기 -4/3 접선 두 개 중 넓이 최대가 되는 음의 y절편 선택",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선과 직선",
      "l3": "직선과 이차곡선의 활용",
      "l4": "거리·넓이 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q12",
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
            "term": "넓이",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "접선의방정식",
            "src": "stem"
          },
          {
            "term": "평행",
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-08",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간도형 > 직선과 평면",
    "tags": [
      "공간도형과 공간좌표",
      "공간도형",
      "직선과 평면",
      "정사영"
    ],
    "content": "그림과 같이 한 모서리의 길이가 $6$인 정사면체 $\\mathrm{ABCD}$에서 모서리 $\\mathrm{CD}$의 중점을 $\\mathrm{M}$이라고 할 때, 삼각형 $\\mathrm{ABC}$의 평면 $\\mathrm{ABM}$ 위로의 정사영의 넓이는?",
    "choices": [
      "$6\\sqrt{2}$",
      "$9\\sqrt{2}$",
      "$10\\sqrt{2}$",
      "$12\\sqrt{2}$",
      "$13\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "모서리 $\\mathrm{AB}$의 중점을 $\\mathrm{N}$이라 하면 정사면체이므로 $\\mathrm{CN}\\perp\\mathrm{AB}$, $\\mathrm{MN}\\perp\\mathrm{AB}$이다. 따라서 두 평면 $\\mathrm{ABC}$와 $\\mathrm{ABM}$이 이루는 이면각은 $\\angle\\mathrm{CNM}$이다. 한 모서리의 길이가 $6$이므로\n\n\n$$\\overline{\\mathrm{CN}}=\\overline{\\mathrm{AM}}=\\overline{\\mathrm{BM}}=3\\sqrt{3}, \\quad \\overline{\\mathrm{CM}}=3, \\quad \\overline{\\mathrm{MN}}=\\sqrt{(3\\sqrt{3})^2-3^2}=\\sqrt{18}=3\\sqrt{2}$$\n\n\n이다. $\\triangle\\mathrm{CNM}$에서 코사인법칙을 적용하면\n\n\n$$\\cos(\\angle\\mathrm{CNM}) = \\frac{27+18-9}{2\\cdot 3\\sqrt{3}\\cdot 3\\sqrt{2}} = \\frac{36}{18\\sqrt{6}} = \\frac{2}{\\sqrt{6}} = \\sqrt{\\frac{2}{3}}$$\n\n\n이다. $\\triangle\\mathrm{ABC}$의 넓이는 $\\frac{\\sqrt{3}}{4}\\cdot 6^2=9\\sqrt{3}$이므로 정사영의 넓이는 $9\\sqrt{3}\\cdot\\sqrt{\\frac{2}{3}}=9\\sqrt{2}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_기하_유사/q13-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_기하_유사/q13-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사면체의 대칭성을 이용해 이면각의 단면 삼각형을 찾고 정사영 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "교선 AB의 중점 N으로 이면각 ∠CNM의 코사인 sqrt(2/3)를 구해 정사영 넓이 9*sqrt(2) 계산",
    "decisiveStep": "CN⊥AB, MN⊥AB로 단면 삼각형 CNM을 만들고 코사인법칙으로 이면각 계산",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "직선과 평면",
      "l4": "정사영"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사면체",
            "src": "stem"
          },
          {
            "term": "삼각형",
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
            "term": "정사영",
            "src": "stem"
          },
          {
            "term": "이면각",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "image": "assets/images/22_매산고_1학기_기말_고2_기하_유사/q13-problem.svg",
    "imageAlt": "정사면체 ABCD에서 모서리 CD의 중점 M과 평면 ABM을 나타낸다. 삼각형 ABC와 ABM은 연한 파랑과 주황으로 구별한다.",
    "imageSize": "full",
    "solutionImage": "assets/images/22_매산고_1학기_기말_고2_기하_유사/q13-solution.svg",
    "solutionImageAlt": "AB의 중점 N을 지나는 두 수직 단면선 CN과 MN을 파랑과 주황으로 구별하고, 삼각형 CNM에서 이면각을 표시한다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "AB의 중점 N을 지나는 CN과 MN 사이의 각이 두 평면의 이면각이다."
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-08",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간도형 > 이면각",
    "tags": [
      "공간도형과 공간좌표",
      "공간도형",
      "이면각"
    ],
    "content": "다음 그림과 같이 두 점 $\\mathrm{A, B}$는 각각 서로 수직인 두 평면 $\\alpha, \\beta$ 위에 있고, 점 $\\mathrm{P}$는 두 평면 $\\alpha, \\beta$의 교선 $l$ 위에 있다. 직선 $l$과 두 직선 $\\mathrm{PA, PB}$가 이루는 각의 크기가 각각 $45^\\circ$, $60^\\circ$일 때, 평면 $\\mathrm{PBA}$와 평면 $\\beta$가 이루는 각의 크기를 $\\theta$라고 하자. 이때 $\\cos^2\\theta$의 값은?",
    "choices": [
      "$0$",
      "$\\frac{1}{7}$",
      "$\\frac{2}{7}$",
      "$\\frac{3}{7}$",
      "$\\frac{4}{7}$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{P}$를 원점, 교선 $l$을 $x$축, 평면 $\\beta$를 $xy$평면, 평면 $\\alpha$를 $xz$평면으로 놓자. $\\mathrm{PA}$가 $x$축과 $45^\\circ$, $\\mathrm{PB}$가 $x$축과 $60^\\circ$를 이루므로 적당한 양수 $a,b$에 대하여 $\\mathrm{A}(1,0,1)$, $\\mathrm{B}(1,\\sqrt{3},0)$으로 잡을 수 있다. 평면 $\\mathrm{PBA}$의 법선벡터를 $\\vec{n}=(p,q,r)$이라 하면 $\\vec{n}\\perp\\overrightarrow{\\mathrm{PA}}$, $\\vec{n}\\perp\\overrightarrow{\\mathrm{PB}}$이므로\n\n\n$$p+r=0, \\quad p+\\sqrt{3}q=0$$\n\n\n$p=-\\sqrt{3}$으로 두면 $q=1$, $r=\\sqrt{3}$, 즉 $\\vec{n}=(-\\sqrt{3},1,\\sqrt{3})$이다. 평면 $\\beta$($xy$평면)의 법선벡터는 $\\vec{k}=(0,0,1)$이므로\n\n\n$$\\cos^2\\theta = \\frac{(\\vec{n}\\cdot\\vec{k})^2}{|\\vec{n}|^2|\\vec{k}|^2} = \\frac{(\\sqrt{3})^2}{(3+1+3)\\cdot 1} = \\frac{3}{7}$$\n\n\n이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_기하_유사/q14-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "SOLID_FIGURE_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직인 두 평면에 공간좌표를 설정해 평면의 법선벡터를 구하고 이면각을 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "수직 두 평면을 xz·xy평면으로 좌표화해 A(1,0,1), B(1,sqrt(3),0)의 평면 법선과 xy평면 각 계산",
    "decisiveStep": "교선 l을 x축으로 두고 두 평면의 법선벡터 내적으로 cos^2(θ)=3/7 도출",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "이면각",
      "l4": "이면각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평면",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "코사인",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이면각",
            "src": "stem"
          },
          {
            "term": "법선벡터",
            "src": "stem"
          },
          {
            "term": "내적",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "수선",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "image": "assets/images/22_매산고_1학기_기말_고2_기하_유사/q14-problem.svg",
    "imageAlt": "서로 수직인 두 평면은 교선 l을 공유하고 P는 그 위에 있다. 평면 알파 위의 PA는 45도, 평면 베타 위의 PB는 60도를 이루는 위치 예시이다.",
    "imageSize": "full",
    "imageCaption": "두 수직 평면에서 조건을 만족하는 위치의 한 예를 나타낸 그림이다."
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
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-06",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "평면벡터의 성분과 내적 > 내적",
    "tags": [
      "평면벡터",
      "평면벡터의 성분과 내적",
      "내적",
      "내적 계산"
    ],
    "content": "삼각형 $\\mathrm{OAB}$는 한 변의 길이가 $1$인 정삼각형이고 점 $\\mathrm{X}$에 대한 위치벡터 $\\vec{x}$가 $\\vec{x}\\cdot\\overrightarrow{\\mathrm{OA}}=4$, $\\vec{x}\\cdot\\overrightarrow{\\mathrm{OB}}=5$를 만족시킬 때, $|\\overrightarrow{\\mathrm{OA}}-\\vec{x}|$의 값은?",
    "choices": [
      "$\\sqrt{17}$",
      "$\\sqrt{19}$",
      "$2\\sqrt{5}$",
      "$\\sqrt{21}$",
      "$\\sqrt{23}$"
    ],
    "answer": "④",
    "solution": "$\\vec{u}=\\overrightarrow{\\mathrm{OA}}$, $\\vec{v}=\\overrightarrow{\\mathrm{OB}}$라 하면 $|\\vec{u}|=|\\vec{v}|=1$이고 $\\vec{u}\\cdot\\vec{v}=1\\cdot1\\cdot\\cos 60^\\circ=\\frac{1}{2}$이다. $\\vec{u}, \\vec{v}$는 평행하지 않으므로 $\\vec{x}=k\\vec{u}+l\\vec{v}$ ($k,l$은 실수)로 나타낼 수 있다. 주어진 내적 조건에 대입하면\n\n\n$$\\begin{cases} k + \\frac{1}{2}l = 4 \\\\ \\frac{1}{2}k + l = 5 \\end{cases} \\implies k=2,\\ l=4$$\n\n\n이다. 따라서 $\\vec{x}=2\\vec{u}+4\\vec{v}$이고 $\\vec{u}-\\vec{x}=-\\vec{u}-4\\vec{v}$이므로\n\n\n$$|\\vec{u}-\\vec{x}|^2 = |-\\vec{u}-4\\vec{v}|^2 = |\\vec{u}|^2+16|\\vec{v}|^2+8(\\vec{u}\\cdot\\vec{v}) = 1+16+4=21$$\n\n\n이다. 그러므로 $|\\overrightarrow{\\mathrm{OA}}-\\vec{x}|=\\sqrt{21}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "내적 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형의 두 변 벡터를 기저로 삼아 내적 조건으로부터 계수를 결정하고 크기를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "x=k*OA+l*OB 일차결합으로 두고 OA·OB=1/2를 이용해 연립방정식 k=2, l=4 풀이 후 크기 계산",
    "decisiveStep": "일차독립 기저 u, v로 x를 전개해 내적 조건을 연립방정식으로 변환",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "내적",
      "l4": "내적 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정삼각형",
            "src": "stem"
          },
          {
            "term": "위치벡터",
            "src": "stem"
          },
          {
            "term": "내적",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "벡터의크기",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "내적",
            "src": "stem"
          },
          {
            "term": "일차결합",
            "src": "stem"
          },
          {
            "term": "위치벡터",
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-08",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간도형 > 삼수선 정리",
    "tags": [
      "공간도형과 공간좌표",
      "공간도형",
      "삼수선 정리",
      "정사영 활용"
    ],
    "content": "[단답형 1] 그림과 같이 한 모서리의 길이가 $6$인 정육면체 $\\mathrm{ABCD-EFGH}$가 있다. 선분 $\\mathrm{AD}$의 중점이 $\\mathrm{M}$이고 평면 $\\mathrm{MEG}$와 평면 $\\mathrm{EFGH}$가 이루는 각의 크기를 $\\theta$라 할 때, $24\\cos\\theta$의 값을 구하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "점 $\\mathrm{E}$를 원점, $\\mathrm{EF, EH, EA}$를 각각 $x$축, $y$축, $z$축으로 잡으면 $\\mathrm{E}(0,0,0)$, $\\mathrm{G}(6,6,0)$, $\\mathrm{M}(0,3,6)$이다. 점 $\\mathrm{M}$에서 밑면 $\\mathrm{EFGH}$($z=0$)에 내린 수선의 발은 $\\mathrm{M'}(0,3,0)$이고, 직선 $\\mathrm{EG}$의 방정식은 $xy$평면 위에서 $y=x$이다. $\\mathrm{M'}(0,3,0)$에서 직선 $\\mathrm{EG}$($x-y=0$)에 내린 수선의 발을 $\\mathrm{T}$라 하면\n\n\n$$\\overline{\\mathrm{TM'}}=\\frac{|0-3|}{\\sqrt{1^2+(-1)^2}}=\\frac{3}{\\sqrt{2}}$$\n\n\n이고 $\\overline{\\mathrm{MM'}}=6$이므로 삼수선의 정리에 의해 $\\mathrm{MT}\\perp\\mathrm{EG}$이고\n\n\n$$\\overline{\\mathrm{TM}}=\\sqrt{\\left(\\frac{3}{\\sqrt{2}}\\right)^2+6^2}=\\sqrt{\\frac{9}{2}+36}=\\sqrt{\\frac{81}{2}}=\\frac{9}{\\sqrt{2}}$$\n\n\n이다. 따라서 $\\cos\\theta=\\frac{\\overline{\\mathrm{TM'}}}{\\overline{\\mathrm{TM}}}=\\frac{3/\\sqrt{2}}{9/\\sqrt{2}}=\\frac{1}{3}$이므로 $24\\cos\\theta=24\\cdot\\frac{1}{3}=8$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_기하_유사/q16-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_기하_유사/q16-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체에서 삼수선의 정리를 이용해 이면각의 코사인을 구하는 전형적 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "삼수선의 정리로 밑면 수선의 발 M'(0,3,0)에서 교선 EG까지의 거리 TM'=3/sqrt(2)를 구해 cosθ=1/3 도출",
    "decisiveStep": "삼수선의 정리로 직각삼각형 MTM'을 세워 cosθ=TM'/TM=1/3 계산",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "삼수선 정리",
      "l4": "정사영 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q16",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "정육면체",
            "src": "stem"
          },
          {
            "term": "평면",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "코사인",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "삼수선의정리",
            "src": "stem"
          },
          {
            "term": "이면각",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "image": "assets/images/22_매산고_1학기_기말_고2_기하_유사/q16-problem.svg",
    "imageAlt": "한 모서리 길이 6의 정육면체에서 AD의 중점 M과 E, G를 잇는 파란 삼각형을 주황 밑면과 구별한다.",
    "imageSize": "full",
    "solutionImage": "assets/images/22_매산고_1학기_기말_고2_기하_유사/q16-solution.svg",
    "solutionImageAlt": "수선의 발 M′과 T를 잡아 단면 직각삼각형을 만든다. 파란 TM과 초록 TM′ 사이의 각이 두 평면의 각이다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "파란 TM과 초록 TM′ 사이가 두 평면의 각이다."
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
    "content": "[단답형 2] 초점이 $\\mathrm{F}$인 포물선 $y^2=8x$ 위에 서로 다른 두 점 $\\mathrm{A, B}$가 있다. 두 점 $\\mathrm{A, B}$의 $x$좌표는 $1$보다 큰 자연수이고 삼각형 $\\mathrm{AFB}$의 무게중심의 $x$좌표가 $5$일 때, $\\overline{\\mathrm{AF}}\\times\\overline{\\mathrm{BF}}$의 최댓값을 구하시오.",
    "choices": [],
    "answer": "$72$",
    "solution": "포물선 $y^2=8x$에서 $4p=8$이므로 $p=2$, 초점은 $\\mathrm{F}(2,0)$이고 준선은 $x=-2$이다. 두 점 $\\mathrm{A, B}$의 $x$좌표를 각각 $x_1, x_2$라 하면 포물선의 정의에 의해 $\\overline{\\mathrm{AF}}=x_1+2$, $\\overline{\\mathrm{BF}}=x_2+2$이다. $\\triangle\\mathrm{AFB}$의 무게중심의 $x$좌표가 $5$이므로\n\n\n$$\\frac{x_1+x_2+2}{3}=5 \\implies x_1+x_2=13$$\n\n\n이다. $x_1, x_2$가 $1$보다 큰 자연수이고 합이 $13$이므로 $\\overline{\\mathrm{AF}}\\times\\overline{\\mathrm{BF}}=(x_1+2)(x_2+2)$는 $x_1+2$와 $x_2+2$의 합이 $17$로 일정할 때 두 수의 차가 최소인 $x_1=6, x_2=7$ (또는 $7,6$)에서 최대가 된다. 따라서 최댓값은 $(6+2)(7+2)=8\\times 9=72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 정의와 삼각형 무게중심 좌표를 결합한 뒤 자연수 조건에서 곱의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "포물선 정의 AF=x1+2, BF=x2+2와 무게중심 조건 x1+x2=13으로 정수 곱 (x1+2)(x2+2) 최대화",
    "decisiveStep": "자연수 합 x1+x2=13에서 두 인수의 차가 최소인 (6,7) 대입",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "초점·준선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q17",
      "format": "단답형",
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
            "term": "자연수",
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
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "곱",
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
    "standardCourse": "기하",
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
    "content": "[단답형 3] 좌표평면 위의 네 점 $\\mathrm{O, A, B, P}$가 다음 조건을 만족시킨다.\n\n\n(가) $|\\overrightarrow{\\mathrm{OP}}|=4$, $|\\overrightarrow{\\mathrm{AB}}|=4$ (나) 두 점 $\\mathrm{A, B}$는 직선 $l$ 위의 점이다. (다) $\\overrightarrow{\\mathrm{OP}}\\cdot\\overrightarrow{\\mathrm{AB}}=0$, $\\overrightarrow{\\mathrm{OP}}\\cdot\\overrightarrow{\\mathrm{OA}}=-12$\n\n\n삼각형 $\\mathrm{ABP}$의 넓이를 구하시오.",
    "choices": [],
    "answer": "$14$",
    "solution": "$\\vec{u}=\\frac{\\overrightarrow{\\mathrm{OP}}}{|\\overrightarrow{\\mathrm{OP}}|}=\\frac{\\overrightarrow{\\mathrm{OP}}}{4}$라 하면 $|\\vec{u}|=1$이다. $\\overrightarrow{\\mathrm{OP}}\\cdot\\overrightarrow{\\mathrm{AB}}=0$이므로 $\\vec{u}\\perp\\overrightarrow{\\mathrm{AB}}$, 즉 직선 $\\mathrm{AB}$는 단위벡터 $\\vec{u}$에 수직이다. 따라서 점 $\\mathrm{P}$에서 직선 $\\mathrm{AB}$까지의 수직거리는 $|\\vec{u}\\cdot\\overrightarrow{\\mathrm{AP}}|$와 같다. 조건 (다)에서 $\\vec{u}\\cdot\\overrightarrow{\\mathrm{OA}}=\\frac{-12}{4}=-3$이고 $\\vec{u}\\cdot\\overrightarrow{\\mathrm{OP}}=|\\overrightarrow{\\mathrm{OP}}|=4$이므로\n\n\n$$\\vec{u}\\cdot\\overrightarrow{\\mathrm{AP}} = \\vec{u}\\cdot(\\overrightarrow{\\mathrm{OP}}-\\overrightarrow{\\mathrm{OA}}) = 4 - (-3) = 7$$\n\n\n이다. 그러므로 $\\triangle\\mathrm{ABP}$의 넓이는 $\\frac{1}{2}\\times |\\overrightarrow{\\mathrm{AB}}|\\times 7 = \\frac{1}{2}\\times 4\\times 7 = 14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형에의 활용 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벡터 내적의 정사영(법선 방향 성분)을 이용해 삼각형의 높이를 좌표 없이 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "단위벡터 u=OP/4가 직선 AB의 법선임을 이용해 점 P에서 AB까지의 거리 |u·AP|=7 계산",
    "decisiveStep": "u·(OP-OA)=4-(-3)=7이 곧 삼각형 ABP의 높이임을 포착",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "도형에의 활용",
      "l4": "거리·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q18",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "벡터",
            "src": "stem"
          },
          {
            "term": "내적",
            "src": "stem"
          },
          {
            "term": "직선",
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
            "term": "내적",
            "src": "stem"
          },
          {
            "term": "단위벡터",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "수선",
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
    "courseKey": "H15-GV",
    "curriculum": "2015",
    "standardUnitKey": "H15-GV-08",
    "subUnitKey": null,
    "conceptClusterKey": "GEOMETRY",
    "category": "공간도형 > 이면각",
    "tags": [
      "공간도형과 공간좌표",
      "공간도형",
      "이면각",
      "공간에서의 각"
    ],
    "content": "[서술형 1] 사면체 $\\mathrm{ABCD}$에 대하여 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{AC}}=6$, $\\overline{\\mathrm{AD}}=12$, $\\overline{\\mathrm{BD}}=\\overline{\\mathrm{CD}}$, $\\angle\\mathrm{ABD}=90^\\circ$이고 점 $\\mathrm{B}$에서 직선 $\\mathrm{AD}$에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\angle\\mathrm{BHC}=60^\\circ$이다. 직선 $\\mathrm{AD}$와 평면 $\\mathrm{DBC}$가 이루는 각의 크기를 $\\theta$라 할 때, $\\cos\\theta$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{2\\sqrt{5}}{5}$",
    "solution": "직각삼각형 $\\mathrm{ABD}$에서 $\\angle\\mathrm{ABD}=90^\\circ$이므로 $\\overline{\\mathrm{BD}}=\\sqrt{12^2-6^2}=6\\sqrt{3}$이고, $\\triangle\\mathrm{ABD}\\equiv\\triangle\\mathrm{ACD}$이다. 점 $\\mathrm{B}, \\mathrm{C}$에서 모서리 $\\mathrm{AD}$에 내린 수선의 발은 합동에 의해 같은 점 $\\mathrm{H}$에서 만나며, $\\overline{\\mathrm{BH}}=\\overline{\\mathrm{CH}}=\\frac{6\\cdot 6\\sqrt{3}}{12}=3\\sqrt{3}$이다. 조건에서 $\\angle\\mathrm{BHC}=60^\\circ$이므로 $\\triangle\\mathrm{BHC}$는 한 변의 길이가 $3\\sqrt{3}$인 정삼각형이 되어 $\\overline{\\mathrm{BC}}=3\\sqrt{3}$이고, 점 $\\mathrm{C}$에서 평면 $\\mathrm{ABD}$까지의 높이는 $3\\sqrt{3}\\sin 60^\\circ=\\frac{9}{2}$이다. 따라서 사면체 $\\mathrm{ABCD}$의 부피 $V$는\n\n\n$$V = \\frac{1}{3}\\times\\left(\\frac{1}{2}\\cdot 6\\cdot 6\\sqrt{3}\\right)\\times\\frac{9}{2} = 27\\sqrt{3}$$\n\n\n이다. 한편 $\\triangle\\mathrm{DBC}$는 $\\overline{\\mathrm{BD}}=\\overline{\\mathrm{CD}}=6\\sqrt{3}$, $\\overline{\\mathrm{BC}}=3\\sqrt{3}$인 이등변삼각형이므로 밑변 $\\mathrm{BC}$에 내린 높이는\n\n\n$$\\sqrt{(6\\sqrt{3})^2-\\left(\\frac{3\\sqrt{3}}{2}\\right)^2} = \\sqrt{108-\\frac{27}{4}} = \\frac{9\\sqrt{5}}{2}$$\n\n\n이고 $\\triangle\\mathrm{DBC}$의 넓이 $S=\\frac{1}{2}\\cdot 3\\sqrt{3}\\cdot\\frac{9\\sqrt{5}}{2}=\\frac{27\\sqrt{15}}{4}$이다. 점 $\\mathrm{A}$에서 평면 $\\mathrm{DBC}$까지의 거리가 $12\\sin\\theta$이므로 $V=\\frac{1}{3}S(12\\sin\\theta)$에서\n\n\n$$27\\sqrt{3} = 4\\cdot\\frac{27\\sqrt{15}}{4}\\sin\\theta \\implies \\sin\\theta = \\frac{1}{\\sqrt{5}}$$\n\n\n이다. $\\theta$는 예각이므로 $\\cos\\theta=\\sqrt{1-\\frac{1}{5}}=\\frac{2\\sqrt{5}}{5}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이등변·직각 조건과 이면각 60도가 주어진 사면체 ABCD 공간도형이 필요하다.",
      "constructionSpec": {
        "kind": "SOLID_FIGURE_v1",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "SOLID_FIGURE_v1",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합동인 두 평면의 이면각, 사면체 부피 이중 계산, 이등변삼각형 넓이, 선면각이 연쇄 결합된 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "합동 두 직각삼각형 ABD, ACD의 이면각 60°로 부피 V=27*sqrt(3)와 밑면 DBC 넓이를 구해 선면각 계산",
    "decisiveStep": "부피 등식 3V=S_DBC * AD * sinθ로 직선-평면 각 sinθ=1/sqrt(5) 도출",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "이면각",
      "l4": "공간에서의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem"
          },
          {
            "term": "평면",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "코사인",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이면각",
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "기하",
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
    "content": "[서술형 2] 같은 평면 위의 네 점 $\\mathrm{A, B, O, P}$에 대하여 $\\overline{\\mathrm{AB}}=12$, 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{O}$, 선분 $\\mathrm{AB}$를 지름으로 하는 반원 위의 한 점을 $\\mathrm{P}$, 선분 $\\mathrm{AO}$를 지름으로 하는 반원(점 $\\mathrm{P}$와 같은 쪽에 있고, 끝점 $\\mathrm{A},\\mathrm{O}$를 포함) 위의 점을 $\\mathrm{Q}$라 하자. $\\angle\\mathrm{ABP}=30^\\circ$일 때, $\\overrightarrow{\\mathrm{AQ}}\\cdot\\overrightarrow{\\mathrm{BP}}$의 최솟값과 최댓값을 구하시오.",
    "choices": [],
    "answer": "최솟값 $-54$, 최댓값 $-27+18\\sqrt{3}$",
    "solution": "선분 $\\mathrm{AO}$의 중점을 $\\mathrm{M}$이라 하면 $\\mathrm{AO}=6$이므로 점 $\\mathrm{Q}$는 중심이 $\\mathrm{M}$, 반지름의 길이가 $r=3$인 반원 위의 점이다. $\\angle\\mathrm{APB}=90^\\circ$이고 $\\angle\\mathrm{ABP}=30^\\circ$이므로 $\\overline{\\mathrm{BP}}=12\\cos 30^\\circ=6\\sqrt{3}$이다. $\\overrightarrow{\\mathrm{AQ}}=\\overrightarrow{\\mathrm{AM}}+\\overrightarrow{\\mathrm{MQ}}$로 분해하면\n\n\n$$\\overrightarrow{\\mathrm{AQ}}\\cdot\\overrightarrow{\\mathrm{BP}} = \\overrightarrow{\\mathrm{AM}}\\cdot\\overrightarrow{\\mathrm{BP}} + \\overrightarrow{\\mathrm{MQ}}\\cdot\\overrightarrow{\\mathrm{BP}}$$\n\n\n이다. 먼저 $\\overrightarrow{\\mathrm{AM}}$은 $\\mathrm{AB}$ 방향 길이 $3$이고 $\\overrightarrow{\\mathrm{BP}}$는 $\\mathrm{BA}$ 방향과 $30^\\circ$를 이루므로 두 벡터의 사잇각은 $150^\\circ$이다. 따라서 $\\overrightarrow{\\mathrm{AM}}\\cdot\\overrightarrow{\\mathrm{BP}}=3\\cdot 6\\sqrt{3}\\cdot\\cos 150^\\circ = 18\\sqrt{3}\\cdot\\left(-\\frac{\\sqrt{3}}{2}\\right)=-27$이다.\n\n\n이제 $\\overrightarrow{\\mathrm{MQ}}\\cdot\\overrightarrow{\\mathrm{BP}}$의 범위를 구한다. $\\overrightarrow{\\mathrm{MQ}}$는 반원 위를 움직이므로 $\\mathrm{AB}$ 방향으로부터 반시계 방향으로 $0^\\circ$부터 $180^\\circ$까지 회전한다.\n\n\n* $\\overrightarrow{\\mathrm{MQ}}$가 $\\overrightarrow{\\mathrm{BP}}$와 같은 방향($150^\\circ$)일 때 반원 위에 존재하므로 최댓값은 $|\\overrightarrow{\\mathrm{MQ}}||\\overrightarrow{\\mathrm{BP}}|=3\\cdot 6\\sqrt{3}=18\\sqrt{3}$이다.\n* 반원 위의 각 $0^\\circ\\sim 180^\\circ$ 중 $\\overrightarrow{\\mathrm{BP}}$($150^\\circ$)와 이루는 각이 가장 큰 때는 $0^\\circ$일 때($150^\\circ$ 차이)이므로 최솟값은 $3\\cdot 6\\sqrt{3}\\cdot\\cos 150^\\circ=-27$이다.\n\n\n따라서 $\\overrightarrow{\\mathrm{AQ}}\\cdot\\overrightarrow{\\mathrm{BP}}$의 최솟값은 $-27-27=-54$, 최댓값은 $-27+18\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "지름 AB=12인 반원 위 점 P와 지름 AO인 반원 위 점 Q의 평면기하 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위 동점 벡터의 중심 분해와 반원 각도 제한에 따른 내적의 최대·최소 판별이 결합된 고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "AQ=AM+MQ로 시점을 작은 반원의 중심 M으로 분해해 고정 내적 -27과 회전 반지름 내적 범위 계산",
    "decisiveStep": "AQ=AM+MQ 분해 후 반원 각 범위 [0°,180°]에 150° 방향이 포함됨을 이용해 최대·최소 판정",
    "rpm": {
      "majorUnit": "평면벡터",
      "midUnit": "평면벡터의 성분과 내적",
      "l3": "도형에의 활용",
      "l4": "거리·넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY: high2-geometry.json에 이차곡선·벡터·공간도형 전용 ACTIVE PT/TPL 없음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_매산고_1학기_기말_고2_기하_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "반원",
            "src": "stem"
          },
          {
            "term": "내적",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem"
          },
          {
            "term": "최솟값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "내적",
            "src": "stem"
          },
          {
            "term": "위치벡터",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임",
    "problemTypeKey": "PT_GEO_PLANE_VECTOR",
    "templateKey": "TPL_GEO_PLANE_VECTOR_EXTREMA"
  }
];
