/* 2022학년도 금당고 고2 2학기 중간고사 기하 유사시험지 */
window.examTitle = "22_금당고_2학기_중간_고2_기하_유사";
window.examDisplayTitle = "22_금당고_2학기_중간_고2_기하_유사";
window.examMeta = {
  "stem": "22_금당고_2학기_중간_고2_기하_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_금당고_2학기_중간_고2_기하_기출.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "기하",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-20"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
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
    "content": "쌍곡선 $\\dfrac{(x-1)^2}{16}-\\dfrac{(y+2)^2}{9}=1$의 중심의 좌표는?",
    "choices": [
      "$(-1,\\ 2)$",
      "$(1,\\ -2)$",
      "$(1,\\ 2)$",
      "$(-1,\\ -2)$",
      "$(4,\\ 3)$"
    ],
    "answer": "②",
    "solution": "쌍곡선 $\\dfrac{(x-h)^2}{a^2}-\\dfrac{(y-k)^2}{b^2}=1$의 중심은 $(h,\\ k)$이므로 $(1,\\ -2)$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 쌍곡선 방정식의 중심 좌표를 바로 읽는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동된 쌍곡선 표준형에서 중심 (h,k)=(1,-2) 판독",
    "decisiveStep": "(x-1), (y+2)에서 중심 (1,-2) 읽기",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q01",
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
            "term": "좌표",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "평행이동",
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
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
    "content": "초점이 $F(0,\\ 3)$이고 준선이 $y=-3$인 포물선이 점 $(-6,\\ a)$를 지날 때, 실수 $a$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "초점이 $(0,\\ 3)$, 준선이 $y=-3$이므로 꼭짓점은 원점이고 $p=3$, 방정식은 $x^2=12y$이다. 점 $(-6,\\ a)$를 대입하면 $(-6)^2=12a \\implies 36=12a \\implies a=3$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축을 축으로 하는 포물선 방정식 x^2=4py에 지나는 점을 대입해 미지수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "초점 (0,3)과 준선 y=-3으로 x^2=12y를 세워 (-6,a) 대입해 a=3 계산",
    "decisiveStep": "x^2=12y에 (-6,a) 대입",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q02",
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
    "points": 3.2,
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
      "정의와 방정식"
    ],
    "content": "다음 중 타원의 방정식이 아닌 것은?",
    "choices": [
      "$2x^2-3y^2-4x+12y-16=0$",
      "$x^2+9y^2-4x+18y+4=0$",
      "$4x^2+9y^2-8x+36y+4=0$",
      "$2x^2+3y^2-12=0$",
      "$9x^2+y^2-18x-4y+4=0$"
    ],
    "answer": "①",
    "solution": "① $2(x-1)^2-3(y-2)^2=6$은 $x^2,\\ y^2$항의 계수 부호가 반대이므로 쌍곡선이다. 나머지 ②~⑤는 모두 완전제곱식 정리 시 두 제곱항 계수가 양수인 타원이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "타원 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차곡선 일반형에서 제곱항 계수의 부호로 타원과 쌍곡선을 구별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "일반형 이차방정식의 x^2, y^2 계수 부호를 비교해 부호가 다른 ①을 쌍곡선으로 판별",
    "decisiveStep": "x^2 계수(+2)와 y^2 계수(-3)의 부호 반대 확인",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "타원 > 정의와 방정식 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "방정식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "타원",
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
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
    "content": "포물선 $y^2=12x$에 접하고 기울기가 $-3$인 직선의 $x$절편은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$y^2=12x$에서 $p=3$이므로 기울기 $m=-3$인 접선은 $y=-3x+\\dfrac{3}{-3}=-3x-1$이다. $y=0$을 대입하면 $x=-\\dfrac{1}{3}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 접선 공식 y=mx+p/m에 대입해 x절편을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "포물선 y^2=12x(p=3)의 기울기 -3 접선 y=-3x-1을 세워 x절편 -1/3 계산",
    "decisiveStep": "y=-3x-1에 y=0 대입",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "기울기",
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
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "두 초점이 $(0,\\ 10)$, $(0,\\ -10)$이고 주축의 길이가 $12$인 쌍곡선의 방정식은?",
    "choices": [
      "$x^2-y^2=28$",
      "$\\dfrac{x^2}{36}-\\dfrac{y^2}{64}=1$",
      "$\\dfrac{x^2}{36}-\\dfrac{y^2}{64}=-1$",
      "$\\dfrac{x^2}{64}-\\dfrac{y^2}{36}=1$",
      "$\\dfrac{x^2}{64}-\\dfrac{y^2}{36}=-1$"
    ],
    "answer": "⑤",
    "solution": "초점이 $y$축 위에 있으므로 $\\dfrac{x^2}{b^2}-\\dfrac{y^2}{a^2}=-1$ 꼴이다. 주축의 길이가 $2a=12$이므로 $a=6$, $a^2=36$이고 $b^2=c^2-a^2=100-36=64$이다. 따라서 $\\dfrac{x^2}{64}-\\dfrac{y^2}{36}=-1$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 위 초점을 갖는 쌍곡선의 표준형 부호(-1)와 초점 관계식을 정확히 적용해야 하는 문항이다.",
    "level": "하",
    "primaryMethod": "y축 초점 c=10과 주축 2a=12에서 b^2=64를 구해 x^2/64-y^2/36=-1 작성",
    "decisiveStep": "y축 초점 쌍곡선의 우변 -1과 b^2=10^2-6^2=64 계산",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q05",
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
            "term": "방정식",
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.4,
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
    "content": "포물선의 초점 $F$를 지나는 직선이 포물선과 만나는 두 점을 각각 $A,\\ B$라 하고, 두 점 $A,\\ B$에서 준선 $l$에 내린 수선의 발을 각각 $H,\\ H'$이라 하자. $\\overline{AB}=12$이고 사각형 $AHH'B$의 넓이가 $48$일 때, 선분 $HH'$의 길이는?",
    "choices": [
      "$8$",
      "$4$",
      "$6$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "포물선의 정의에 의해 $\\overline{AH}+\\overline{BH'}=\\overline{AF}+\\overline{BF}=\\overline{AB}=12$이다. 사다리꼴 $AHH'B$의 넓이가 $48=\\dfrac{1}{2}(\\overline{AH}+\\overline{BH'})\\cdot\\overline{HH'}=6\\cdot\\overline{HH'}$이므로 $\\overline{HH'}=8$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 초점 F를 지나는 현 AB와 준선 l에 내린 수선의 발 H, H'",
      "constructionSpec": {
        "figureType": "parabola_focal_chord_trapezoid",
        "description": "포물선 초점 F를 지나는 현 AB와 준선 l에 내린 수선의 발 H, H'",
        "elements": [
          "parabola with focus F and directrix l",
          "chord AB through F",
          "perpendiculars AH and BH' to l"
        ],
        "sourceQid": "Q06"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "parabola_focal_chord_trapezoid",
        "description": "포물선 초점 F를 지나는 현 AB와 준선 l에 내린 수선의 발 H, H'",
        "elements": [
          "parabola with focus F and directrix l",
          "chord AB through F",
          "perpendiculars AH and BH' to l"
        ],
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 정의로 사다리꼴 윗변·아랫변의 합을 현의 길이로 바꾸어 높이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "포물선 정의로 AH+BH'=AB=12를 얻어 사다리꼴 넓이 48=6*HH'에서 높이 HH'=8 계산",
    "decisiveStep": "AH+BH'=AB=12와 사다리꼴 넓이 공식 결합",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q06",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "다음 중 타원 $4x^2+9y^2=36$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "초점의 좌표는 $(\\sqrt{5},\\ 0)$, $(-\\sqrt{5},\\ 0)$이다.",
      "중심의 좌표는 $(0,\\ 0)$이다.",
      "타원 위의 임의의 점에서 두 초점에 이르는 거리의 합은 $12$이다.",
      "장축의 길이는 $6$, 단축의 길이는 $4$이다.",
      "기울기가 $1$이고 이 타원에 접하는 접선의 방정식은 $y=x+\\sqrt{13}$ 또는 $y=x-\\sqrt{13}$이다."
    ],
    "answer": "③",
    "solution": "$\\dfrac{x^2}{9}+\\dfrac{y^2}{4}=1$에서 $a=3,\\ b=2,\\ c=\\sqrt{9-4}=\\sqrt{5}$이다. 장축의 길이는 $2a=6$, 단축의 길이는 $2b=4$이므로 두 초점까지 거리의 합은 $12$가 아니라 $6$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "타원 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원의 표준형에서 초점·축·접선 공식을 종합적으로 점검하는 문항이다.",
    "level": "중",
    "primaryMethod": "x^2/9+y^2/4=1에서 초점, 축 길이, 접선 공식을 모두 확인해 거리 합 오류(12 != 6) ③ 판별",
    "decisiveStep": "두 초점까지 거리의 합 2a=6 확인",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q07",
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
            "term": "타원",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "타원",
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
    "content": "점 $(0,\\ 2)$에서 쌍곡선 $x^2-y^2=5$에 그은 접선의 기울기로 알맞은 것은?",
    "choices": [
      "$-\\dfrac{\\sqrt{5}}{5}$",
      "$-\\dfrac{3\\sqrt{5}}{5}$",
      "$\\dfrac{2\\sqrt{5}}{5}$",
      "$\\sqrt{5}$",
      "$-\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "접점을 $(u,\\ v)$라 하면 $u^2-v^2=5$이고 접선은 $ux-vy=5$이다. 점 $(0,\\ 2)$를 지나므로 $-2v=5 \\implies v=-\\dfrac{5}{2}$이고, $u^2=5+\\dfrac{25}{4}=\\dfrac{45}{4} \\implies u=\\pm\\dfrac{3\\sqrt{5}}{2}$이다. 따라서 접선의 기울기는 $\\dfrac{u}{v}=\\pm\\dfrac{3\\sqrt{5}}{5}$이며 보기 중 해당하는 것은 $-\\dfrac{3\\sqrt{5}}{5}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선 밖의 점에서 그은 접선의 기울기를 접점 미지수를 두어 연립해 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "접점 (u,v)의 접선 ux-vy=5에 (0,2)를 대입해 v=-5/2, u=+-3sqrt(5)/2로 기울기 +-3sqrt(5)/5 산출",
    "decisiveStep": "ux-vy=5에 (0,2) 대입 후 곡선 식 u^2-v^2=5 연립",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q08",
      "format": "객관식",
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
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
    "content": "쌍곡선 $5x^2-4y^2=20$의 두 초점 $F,\\ F'$에 대하여 선분 $FF'$을 지름으로 하는 원과 쌍곡선의 한 교점을 $P$라 할 때, $\\overline{PF}\\times\\overline{PF'}$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "쌍곡선 $\\dfrac{x^2}{4}-\\dfrac{y^2}{5}=1$에서 $a=2$, $c=\\sqrt{4+5}=3$이므로 $\\overline{FF'}=6$이다. $\\angle FPF'=90^\\circ$이므로 $\\overline{PF}^2+\\overline{PF'}^2=36$이고, $|\\overline{PF}-\\overline{PF'}|=2a=4$이므로 $$16 = (\\overline{PF}-\\overline{PF'})^2 = 36 - 2\\cdot\\overline{PF}\\cdot\\overline{PF'} \\implies \\overline{PF}\\cdot\\overline{PF'}=10$$ 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "쌍곡선 5x^2-4y^2=20과 두 초점 F, F'을 지름으로 하는 원의 교점 P",
      "constructionSpec": {
        "figureType": "hyperbola_focal_circle",
        "description": "쌍곡선 5x^2-4y^2=20과 두 초점 F, F'을 지름으로 하는 원의 교점 P",
        "elements": [
          "hyperbola with foci F, F'",
          "circle with diameter FF'",
          "intersection point P and right triangle FPF'"
        ],
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "hyperbola_focal_circle",
        "description": "쌍곡선 5x^2-4y^2=20과 두 초점 F, F'을 지름으로 하는 원의 교점 P",
        "elements": [
          "hyperbola with foci F, F'",
          "circle with diameter FF'",
          "intersection point P and right triangle FPF'"
        ],
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 지름에 대한 원주각 직각 조건과 쌍곡선의 정의를 곱셈공식으로 연결하는 문항이다.",
    "level": "중",
    "primaryMethod": "지름 원주각 90도로 PF^2+PF'^2=36을 얻고 쌍곡선 정의 |PF-PF'|=4와 곱셈공식으로 곱 10 산출",
    "decisiveStep": "(PF-PF')^2 = PF^2+PF'^2 - 2*PF*PF' 결합",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "초점",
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
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "피타고라스정리",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "content": "두 점 $F(3,\\ 0)$, $F'(-3,\\ 0)$을 초점으로 하는 타원 $\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1$에서 점 $F$를 지나는 직선이 타원과 만나는 두 점을 각각 $A,\\ B$라 하자. 삼각형 $ABF'$의 둘레의 길이가 $20$일 때, $a+b$의 값은? (단, $a>0,\\ b>0$)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "타원의 정의에 의해 $\\triangle ABF'$의 둘레는 $(\\overline{AF}+\\overline{AF'})+(\\overline{BF}+\\overline{BF'})=4a=20$이므로 $a=5$이다. $c=3$이므로 $b^2=a^2-c^2=25-9=16 \\implies b=4$이고, $a+b=9$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 초점 F, F'을 갖는 타원과 F를 지나는 현 AB, 삼각형 ABF'",
      "constructionSpec": {
        "figureType": "ellipse_focal_chord_triangle",
        "description": "두 초점 F, F'을 갖는 타원과 F를 지나는 현 AB, 삼각형 ABF'",
        "elements": [
          "ellipse with foci F(3,0), F'(-3,0)",
          "chord AB through F",
          "segments AF', BF'"
        ],
        "sourceQid": "Q10"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "ellipse_focal_chord_triangle",
        "description": "두 초점 F, F'을 갖는 타원과 F를 지나는 현 AB, 삼각형 ABF'",
        "elements": [
          "ellipse with foci F(3,0), F'(-3,0)",
          "chord AB through F",
          "segments AF', BF'"
        ],
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원의 초점을 지나는 현으로 만든 삼각형의 둘레가 4a임을 이용해 a, b를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "타원 정의로 삼각형 ABF' 둘레 4a=20에서 a=5를 얻고 c=3으로 b=4를 구해 a+b=9 산출",
    "decisiveStep": "삼각형 ABF' 둘레 = 4a = 20",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q10",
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
            "term": "삼각형",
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
    "content": "포물선 $y^2=\\dfrac{1}{3}x$의 초점 $F$와 점 $A(30,\\ 3)$에 대하여 $\\overline{AP}+\\overline{PF}$의 값이 최소가 되도록 하는 포물선 위의 점 $P$의 좌표는?",
    "choices": [
      "$(3,\\ 1)$",
      "$(27,\\ 3)$",
      "$(12,\\ 2)$",
      "$(3,\\ 3)$",
      "$(15,\\ 3)$"
    ],
    "answer": "②",
    "solution": "포물선의 준선은 $x=-\\dfrac{1}{12}$이므로 포물선 위의 점 $P(x,y)$에서 $\\overline{PF}=x+\\dfrac{1}{12}$이다. 한편 $\\overline{AP}\\ge |30-x|\\ge 30-x$이므로 $\\overline{AP}+\\overline{PF}\\ge 30+\\dfrac{1}{12}$이다. $y=3$을 대입하면 $x=27$이고, 이때 두 부등식에 등호가 성립한다. 따라서 구하는 점은 $P(27,3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 위 점까지의 두 거리 합 최소를 준선까지의 직선 수직 거리로 전환해 좌표를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "포물선 정의로 PF를 준선 거리로 바꾸어 A(30,3)에서 준선에 내린 수선과 포물선의 교점 (27,3) 결정",
    "decisiveStep": "y_P=3을 y^2=(1/3)x에 대입해 x=27 산출",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q11",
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
            "term": "점",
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
            "term": "최솟값",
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
    "points": 4,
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
    "content": "두 초점 $F,\\ F'$을 공유하는 쌍곡선 $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{21}=1$과 타원 $\\dfrac{x^2}{36}+\\dfrac{y^2}{11}=1$이 만나는 점을 $P$라 할 때, $\\left|\\overline{PF}^2-\\overline{PF'}^2\\right|-a^2$의 값은?",
    "choices": [
      "$28$",
      "$32$",
      "$36$",
      "$40$",
      "$44$"
    ],
    "answer": "⑤",
    "solution": "타원에서 $c^2=36-11=25$이므로 초점은 $(\\pm 5,\\ 0)$이고, 쌍곡선에서 $a^2=25-21=4$이다. 두 곡선을 연립하면 $11\\left(1-\\dfrac{x^2}{36}\\right)=21\\left(\\dfrac{x^2}{4}-1\\right) \\implies 32=\\dfrac{200}{36}x^2 \\implies x^2=\\dfrac{144}{25}$, 즉 $|x|=\\dfrac{12}{5}$이다. $\\left|\\overline{PF}^2-\\overline{PF'}^2\\right|=|(x-5)^2-(x+5)^2|=20|x|=48$이므로 구하는 값은 $48-4=44$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공초점 타원과 쌍곡선을 연립해 교점의 x좌표를 구하고 두 초점 거리 제곱 차를 계산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "공초점 c=5로 a^2=4를 구하고 두 곡선 연립으로 교점 |x|=12/5를 구해 20|x|-a^2=44 계산",
    "decisiveStep": "y^2 소거로 |x|=12/5 구한 뒤 |PF^2-PF'^2|=20|x| 적용",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q12",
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "content": "쌍곡선 $\\dfrac{x^2}{16}-\\dfrac{y^2}{20}=1$의 두 초점을 각각 $F,\\ F'$이라 하고 제1사분면에 있는 쌍곡선 위의 한 점 $P(a,\\ b)$를 원점에 대하여 대칭이동한 점을 $Q$라 하자. 사각형 $F'QFP$의 넓이가 $60$일 때, $a+b$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$c=\\sqrt{16+20}=6$이므로 $\\overline{FF'}=12$이다. 사각형 $F'QFP$는 평행사변형이므로 넓이는 $2\\times\\dfrac{1}{2}\\cdot 12\\cdot b=12b=60 \\implies b=5$이다. $\\dfrac{a^2}{16}-\\dfrac{25}{20}=1 \\implies \\dfrac{a^2}{16}=\\dfrac{9}{4} \\implies a^2=36$이므로 $a=6$이고 $a+b=11$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "쌍곡선과 두 초점 F, F', 제1사분면 점 P와 원점대칭점 Q로 이루어진 평행사변형 F'QFP",
      "constructionSpec": {
        "figureType": "hyperbola_parallelogram_F'QFP",
        "description": "쌍곡선과 두 초점 F, F', 제1사분면 점 P와 원점대칭점 Q로 이루어진 평행사변형 F'QFP",
        "elements": [
          "hyperbola x^2/16-y^2/20=1",
          "foci F, F'",
          "point P(a,b) in Q1 and Q(-a,-b) in Q3",
          "parallelogram F'QFP"
        ],
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "hyperbola_parallelogram_F'QFP",
        "description": "쌍곡선과 두 초점 F, F', 제1사분면 점 P와 원점대칭점 Q로 이루어진 평행사변형 F'QFP",
        "elements": [
          "hyperbola x^2/16-y^2/20=1",
          "foci F, F'",
          "point P(a,b) in Q1 and Q(-a,-b) in Q3",
          "parallelogram F'QFP"
        ],
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭으로 만든 평행사변형의 넓이에서 점 P의 y좌표를 역산해 x좌표를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "평행사변형 F'QFP 넓이 12b=60에서 b=5를 구하고 쌍곡선 식 대입으로 a=6, 합 11 계산",
    "decisiveStep": "대각선 FF'=12 기준 평행사변형 넓이 12b=60",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q13",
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
            "term": "사각형",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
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
      "정의와 방정식"
    ],
    "content": "포물선 $y^2=-20x$와 타원 $\\dfrac{x^2}{169}+\\dfrac{y^2}{144}=1$이 제2사분면에서 만나는 점을 $P$, 직선 $x=5$가 $x$축과 만나는 점을 $Q$라 하고, 점 $P$에서 직선 $x=5$에 내린 수선의 발을 $R$이라 하자. 이때 $\\overline{PQ}+\\overline{PR}$의 값은?",
    "choices": [
      "$26$",
      "$24$",
      "$25$",
      "$27$",
      "$28$"
    ],
    "answer": "①",
    "solution": "포물선 $y^2=-20x$의 초점은 $F'(-5,\\ 0)$, 준선은 $x=5$이고, 타원 $\\dfrac{x^2}{169}+\\dfrac{y^2}{144}=1$의 두 초점은 $F'(-5,\\ 0),\\ Q(5,\\ 0)$이다. 포물선의 정의에 의해 $\\overline{PR}=\\overline{PF'}$이므로 $\\overline{PQ}+\\overline{PR}=\\overline{PQ}+\\overline{PF'}=2a=26$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y^2=-20x(준선 x=5)와 타원 x^2/169+y^2/144=1(초점 (+-5,0))의 교점 P",
      "constructionSpec": {
        "figureType": "parabola_ellipse_shared_focus",
        "description": "포물선 y^2=-20x(준선 x=5)와 타원 x^2/169+y^2/144=1(초점 (+-5,0))의 교점 P",
        "elements": [
          "parabola y^2=-20x",
          "ellipse x^2/169+y^2/144=1",
          "vertical line x=5 meeting x-axis at Q",
          "perpendicular PR to x=5"
        ],
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "parabola_ellipse_shared_focus",
        "description": "포물선 y^2=-20x(준선 x=5)와 타원 x^2/169+y^2/144=1(초점 (+-5,0))의 교점 P",
        "elements": [
          "parabola y^2=-20x",
          "ellipse x^2/169+y^2/144=1",
          "vertical line x=5 meeting x-axis at Q",
          "perpendicular PR to x=5"
        ],
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 준선 거리와 타원의 두 초점 거리 합 정의를 결합해 복잡한 연립 없이 길이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "포물선 준선 x=5와 초점 (-5,0)이 타원의 두 초점과 일치함을 이용해 PQ+PR=PQ+PF'=26 도출",
    "decisiveStep": "PR=PF' 치환 후 타원 정의 PF'+PQ=2a=26 적용",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "타원 > 정의와 방정식 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem"
          },
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "직선",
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "content": "포물선 $y^2=12x$의 초점을 $F$라 하자. 제1사분면에 있는 포물선 위의 점 $A$와 제4사분면에 있는 포물선 위의 점 $B$에 대하여 $\\overline{AF}=15$, $\\overline{BF}=6$일 때, 삼각형 $AOB$의 넓이는? (단, $O$는 원점이다.)",
    "choices": [
      "$36$",
      "$42$",
      "$48$",
      "$54$",
      "$60$"
    ],
    "answer": "④",
    "solution": "$y^2=12x$의 초점은 $F(3,\\ 0)$, 준선은 $x=-3$이다. $\\overline{AF}=x_A+3=15 \\implies x_A=12,\\ y_A=12$이므로 $A(12,\\ 12)$이고, $\\overline{BF}=x_B+3=6 \\implies x_B=3,\\ y_B=-6$이므로 $B(3,\\ -6)$이다. 따라서 $\\triangle AOB$의 넓이는 $\\dfrac{1}{2}|12(-6)-12(3)|=54$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 y^2=12x 위의 점 A(1사분면), B(4사분면)와 원점 O로 이루어진 삼각형 AOB",
      "constructionSpec": {
        "figureType": "parabola_triangle_AOB",
        "description": "포물선 y^2=12x 위의 점 A(1사분면), B(4사분면)와 원점 O로 이루어진 삼각형 AOB",
        "elements": [
          "parabola y^2=12x with focus F(3,0)",
          "point A in Q1, point B in Q4",
          "triangle AOB"
        ],
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "parabola_triangle_AOB",
        "description": "포물선 y^2=12x 위의 점 A(1사분면), B(4사분면)와 원점 O로 이루어진 삼각형 AOB",
        "elements": [
          "parabola y^2=12x with focus F(3,0)",
          "point A in Q1, point B in Q4",
          "triangle AOB"
        ],
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 정의로 두 점의 좌표를 역산한 뒤 원점과 이루는 삼각형 넓이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "초점 거리 x+3으로 A(12,12), B(3,-6) 좌표를 구한 뒤 사선식 삼각형 넓이 54 산출",
    "decisiveStep": "x_A+3=15, x_B+3=6으로 두 점 좌표 확정",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q15",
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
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
    "content": "포물선 $x^2=8y$와 직선 $y=mx+2$가 서로 다른 두 점 $P,\\ Q$에서 만난다. 선분 $PQ$의 중점 $R$의 $y$좌표가 $3$일 때, 선분 $PQ$의 길이는?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$6\\sqrt{2}$",
      "$8\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "$x^2=8(mx+2) \\implies x^2-8mx-16=0$에서 두 근의 합은 $8m$이므로 중점 $R$의 좌표는 $(4m,\\ 4m^2+2)$이다. $4m^2+2=3 \\implies m^2=\\dfrac{1}{4}$이고, $|x_P-x_Q|=\\sqrt{(8m)^2+64}=\\sqrt{16+64}=4\\sqrt{5}$이다. 따라서 $\\overline{PQ}=4\\sqrt{5}\\sqrt{1+\\dfrac{1}{4}}=10$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 x^2=8y와 직선 y=mx+2의 교점 P, Q 및 중점 R",
      "constructionSpec": {
        "figureType": "parabola_chord_midpoint",
        "description": "포물선 x^2=8y와 직선 y=mx+2의 교점 P, Q 및 중점 R",
        "elements": [
          "parabola x^2=8y",
          "secant y=mx+2 meeting at P, Q",
          "midpoint R"
        ],
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "parabola_chord_midpoint",
        "description": "포물선 x^2=8y와 직선 y=mx+2의 교점 P, Q 및 중점 R",
        "elements": [
          "parabola x^2=8y",
          "secant y=mx+2 meeting at P, Q",
          "midpoint R"
        ],
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근과 계수의 관계로 현의 중점 좌표에서 기울기 제곱을 구한 뒤 현의 길이를 산출하는 문항이다.",
    "level": "상",
    "primaryMethod": "연립식 x^2-8mx-16=0에서 중점 y좌표 4m^2+2=3으로 m^2=1/4을 구해 현 길이 10 계산",
    "decisiveStep": "m^2=1/4 확정 후 |x_P-x_Q|sqrt(1+m^2) 계산",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q16",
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
          },
          {
            "term": "중점",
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
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "쌍곡선 $9x^2-y^2=8$ 위의 점 $(1,\\ 1)$에서 그은 접선이 두 점근선과 만나는 점을 각각 $A,\\ B$라 할 때, 삼각형 $OAB$의 무게중심의 좌표는? (단, $O$는 원점이다.)",
    "choices": [
      "$(1,\\ 1)$",
      "$\\left(\\dfrac{1}{3},\\ \\dfrac{1}{3}\\right)$",
      "$\\left(\\dfrac{2}{3},\\ \\dfrac{1}{3}\\right)$",
      "$\\left(1,\\ \\dfrac{2}{3}\\right)$",
      "$\\left(\\dfrac{2}{3},\\ \\dfrac{2}{3}\\right)$"
    ],
    "answer": "⑤",
    "solution": "점 $(1,\\ 1)$에서의 접선은 $9x-y=8$이고, 두 점근선은 $y=3x,\\ y=-3x$이다. $y=3x$와 연립하면 $6x=8 \\implies B\\left(\\dfrac{4}{3},\\ 4\\right)$, $y=-3x$와 연립하면 $12x=8 \\implies A\\left(\\dfrac{2}{3},\\ -2\\right)$이다. 따라서 $\\triangle OAB$의 무게중심은 $\\left(\\dfrac{0+\\frac{2}{3}+\\frac{4}{3}}{3},\\ \\dfrac{0-2+4}{3}\\right)=\\left(\\dfrac{2}{3},\\ \\dfrac{2}{3}\\right)$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "쌍곡선 9x^2-y^2=8 위 점 (1,1)의 접선과 두 점근선 y=+-3x의 교점 A, B",
      "constructionSpec": {
        "figureType": "hyperbola_tangent_asymptotes",
        "description": "쌍곡선 9x^2-y^2=8 위 점 (1,1)의 접선과 두 점근선 y=+-3x의 교점 A, B",
        "elements": [
          "hyperbola 9x^2-y^2=8",
          "asymptotes y=3x, y=-3x",
          "tangent at (1,1) meeting asymptotes at A, B"
        ],
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "hyperbola_tangent_asymptotes",
        "description": "쌍곡선 9x^2-y^2=8 위 점 (1,1)의 접선과 두 점근선 y=+-3x의 교점 A, B",
        "elements": [
          "hyperbola 9x^2-y^2=8",
          "asymptotes y=3x, y=-3x",
          "tangent at (1,1) meeting asymptotes at A, B"
        ],
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선 접선 방정식과 두 점근선의 교점을 모두 구해 삼각형의 무게중심을 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "접선 9x-y=8과 두 점근선 y=+-3x 교점 (2/3,-2), (4/3,4)를 구해 무게중심 (2/3, 2/3) 계산",
    "decisiveStep": "접선과 두 점근선의 교점 좌표 연립 산출",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "접선",
            "src": "stem"
          },
          {
            "term": "점근선",
            "src": "stem"
          },
          {
            "term": "삼각형",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "무게중심",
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
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "content": "두 포물선 $y^2=8x$와 $x^2=y$가 만나는 점 중 원점이 아닌 점을 $P$라 하자. 포물선 $y^2=8x$ 위의 점 $P$에서의 접선이 $x$축과 만나는 점을 $Q$, 포물선 $x^2=y$ 위의 점 $P$에서의 접선이 $y$축과 만나는 점을 $R$이라 할 때, $\\overline{PQ}\\times\\overline{QR}$의 값은?",
    "choices": [
      "$8\\sqrt{10}$",
      "$4\\sqrt{10}$",
      "$8\\sqrt{5}$",
      "$12\\sqrt{2}$",
      "$16\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "$y=x^2$을 $y^2=8x$에 대입하면 $x^4=8x \\implies x=2,\\ y=4$이므로 $P(2,\\ 4)$이다. $y^2=8x$의 $P(2,\\ 4)$ 접선은 $4y=4(x+2) \\implies y=x+2$이므로 $Q(-2,\\ 0)$이고, $x^2=y$의 $P(2,\\ 4)$ 접선은 $2x=\\dfrac{1}{2}(y+4) \\implies y=4x-4$이므로 $R(0,\\ -4)$이다. 따라서 $\\overline{PQ}=\\sqrt{4^2+4^2}=4\\sqrt{2}$, $\\overline{QR}=\\sqrt{2^2+(-4)^2}=2\\sqrt{5}$이므로 $\\overline{PQ}\\times\\overline{QR}=8\\sqrt{10}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 포물선 y^2=8x와 x^2=y의 교점 P(2,4)에서의 각 접선과 절편 Q, R",
      "constructionSpec": {
        "figureType": "two_parabolas_tangents",
        "description": "두 포물선 y^2=8x와 x^2=y의 교점 P(2,4)에서의 각 접선과 절편 Q, R",
        "elements": [
          "parabolas y^2=8x and x^2=y",
          "intersection P(2,4)",
          "tangent intercepts Q(-2,0) and R(0,-4)"
        ],
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "two_parabolas_tangents",
        "description": "두 포물선 y^2=8x와 x^2=y의 교점 P(2,4)에서의 각 접선과 절편 Q, R",
        "elements": [
          "parabolas y^2=8x and x^2=y",
          "intersection P(2,4)",
          "tangent intercepts Q(-2,0) and R(0,-4)"
        ],
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선의 교점을 구해 서로 다른 축을 갖는 포물선 접선 공식을 각각 적용한 뒤 두 선분 길이 곱을 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "두 포물선 교점 P(2,4)에서 각각의 접선 절편 Q(-2,0), R(0,-4)을 구해 PQ*QR=8sqrt(10) 계산",
    "decisiveStep": "P(2,4) 결정 후 두 접선의 x절편 Q, y절편 R 산출",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q18",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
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
    "content": "한 변의 길이가 $6$인 정육각형 $ABCDEF$와 쌍곡선 $H$가 다음 조건을 만족시킨다. (가) 쌍곡선 $H$의 초점은 점 $A$와 점 $D$이다. (나) 쌍곡선 $H$의 점근선은 직선 $BE$와 직선 $CF$이다. 쌍곡선 $H$와 변 $AB$가 만나는 점을 $P$라 할 때, $\\overline{DP}-\\overline{AP}$의 값은?",
    "choices": [
      "$3$",
      "$3\\sqrt{3}$",
      "$4$",
      "$6$",
      "$12$"
    ],
    "answer": "④",
    "solution": "정육각형의 중심을 원점으로 두고 $AD$를 $x$축으로 잡으면 초점은 $A(6,\\ 0),\\ D(-6,\\ 0)$이므로 $c=6$이다. 점근선 $BE,\\ CF$의 기울기는 $\\pm\\sqrt{3}$이므로 $\\dfrac{b}{a}=\\sqrt{3}$이고 $a^2+b^2=c^2=36 \\implies 4a^2=36 \\implies a=3$이다. 점 $P$는 $A$ 쪽 가지 위의 점이므로 쌍곡선의 정의에 의해 $\\overline{DP}-\\overline{AP}=2a=6$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변 길이 6인 정육각형 ABCDEF의 대각선 AD를 초점으로 하고 BE, CF를 점근선으로 갖는 쌍곡선",
      "constructionSpec": {
        "figureType": "regular_hexagon_hyperbola",
        "description": "한 변 길이 6인 정육각형 ABCDEF의 대각선 AD를 초점으로 하고 BE, CF를 점근선으로 갖는 쌍곡선",
        "elements": [
          "regular hexagon ABCDEF",
          "foci A, D",
          "asymptotes BE, CF",
          "hyperbola meeting side AB at P"
        ],
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "regular_hexagon_hyperbola",
        "description": "한 변 길이 6인 정육각형 ABCDEF의 대각선 AD를 초점으로 하고 BE, CF를 점근선으로 갖는 쌍곡선",
        "elements": [
          "regular hexagon ABCDEF",
          "foci A, D",
          "asymptotes BE, CF",
          "hyperbola meeting side AB at P"
        ],
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육각형의 기하적 대칭성으로부터 쌍곡선의 초점 거리와 점근선 기울기를 동시에 추출해 주축 길이를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "정육각형 대각선에서 c=6, 점근선 기울기 b/a=sqrt(3)을 읽어 a=3을 구하고 주축 길이 2a=6 산출",
    "decisiveStep": "b/a=sqrt(3)과 a^2+b^2=36 연립으로 주축 길이 2a=6 도출",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정육각형",
            "src": "stem"
          },
          {
            "term": "쌍곡선",
            "src": "stem"
          },
          {
            "term": "초점",
            "src": "stem"
          },
          {
            "term": "점근선",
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
    "hold": "RPM_ONLY: high2-geometry.json의 2015 기하 해당 레코드가 RPM_ONLY(NO_ACTIVE_MAPPING) 상태임"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.4,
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
    "content": "좌표평면에서 점 $A(0,\\ 6)$과 타원 $\\dfrac{x^2}{35}+y^2=1$ 위의 점 $P$에 대하여 두 점 $A$와 $P$를 지나는 직선이 원 $x^2+(y-4)^2=4$와 만나는 두 점 중에서 $A$가 아닌 점을 $Q$라 하자. 점 $P$가 타원 위의 모든 점을 지날 때, 점 $Q$가 나타내는 도형의 길이는?",
    "choices": [
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$",
      "$2\\pi$",
      "$3\\pi$",
      "$4\\pi$"
    ],
    "answer": "③",
    "solution": "직선 $AP$를 $y=mx+6$이라 하면 타원과 만날 조건은 $\\dfrac{x^2}{35}+(mx+6)^2=1$의 판별식 $D\\ge 0$이다. $$D=(12m)^2-4\\left(\\frac{1}{35}+m^2\\right)\\cdot 35 = 4(m^2-1) \\ge 0 \\implies |m|\\ge 1$$ 수직선 $x=0$도 타원과 만나므로 직선 $AP$가 $x$축의 양의 방향과 이루는 각 $\\theta$의 범위는 $\\dfrac{\\pi}{4}\\le\\theta\\le\\dfrac{3\\pi}{4}$이다. 원 $x^2+(y-4)^2=4$의 중심 $(0,\\ 4)$와 $A(0,\\ 6)$에 대하여 원주각 성질에 의해 중심각의 변화량은 $2\\left(\\dfrac{3\\pi}{4}-\\dfrac{\\pi}{4}\\right)=\\pi$이므로 반지름 $2$인 호의 길이는 $2\\times\\pi=2\\pi$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선과 직선의 위치 관계 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원과 직선의 교점 존재 조건으로 기울기 범위를 구한 뒤 원 위의 점 자취 호의 길이를 원주각 성질로 계산하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "직선 y=mx+6과 타원의 교점 판별식으로 |m|>=1(각도 pi/4~3pi/4)을 구하고 반지름 2인 원 위 중심각 pi의 호 길이 2pi 계산",
    "decisiveStep": "판별식 4(m^2-1)>=0에서 직선 각도 범위 [pi/4, 3pi/4] 및 원주각 2배 적용",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "직선",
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
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "원주각",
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "category": "이차곡선과 직선 > 이차곡선의 접선",
    "tags": [
      "이차곡선",
      "이차곡선과 직선",
      "이차곡선의 접선",
      "기울기·조건이 주어진 접선"
    ],
    "content": "[서술형 1] 타원 $x^2+9y^2=9$에 접하고, 직선 $y=x$에 수직인 접선 중 $y$절편이 양수인 직선이 $x$축, $y$축과 만나는 점을 각각 $A,\\ B$라 하자. $\\overline{OA}\\times\\overline{OB}$의 값을 구하는 풀이과정을 서술하시오. (단, $O$는 원점이다.)",
    "choices": [],
    "answer": "10",
    "solution": "타원 $\\dfrac{x^2}{9}+y^2=1$에 접하고 $y=x$에 수직인 직선의 기울기는 $m=-1$이다. 접선의 방정식은 $y=-x\\pm\\sqrt{9(-1)^2+1}=-x\\pm\\sqrt{10}$이며 $y$절편이 양수이므로 $y=-x+\\sqrt{10}$이다. 따라서 $A(\\sqrt{10},\\ 0)$, $B(0,\\ \\sqrt{10})$이므로 $\\overline{OA}\\times\\overline{OB}=\\sqrt{10}\\times\\sqrt{10}=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차곡선의 접선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건에서 기울기를 구해 타원 접선을 세운 뒤 좌표축 절편의 곱을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "기울기 -1인 타원 접선 y=-x+sqrt(10)의 두 절편 A, B를 구해 길이 곱 10 계산",
    "decisiveStep": "y=-x+sqrt(10)에서 x절편·y절편 sqrt(10) 도출",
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
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "타원",
            "src": "stem"
          },
          {
            "term": "직선",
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
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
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
      "정의와 방정식"
    ],
    "content": "[서술형 2] 중심이 $O$이고 반지름의 길이가 $8$인 원의 내부에 $\\overline{OF}=4$인 한 점 $F$를 정하고, 원 위의 한 점 $A$가 점 $F$와 겹치도록 접었다 편 접은 선을 $l$, 직선 $l$과 선분 $OA$의 교점을 $P$라 하자. 점 $P$의 자취가 어떤 도형인지 다음 순서대로 서술하시오. (가) $\\overline{AP}=\\overline{PF}$임을 설명하시오. (단, 삼각형의 합동조건을 이용하시오.) (나) 이차곡선의 정의를 이용하여 점 $P$가 나타내는 곡선을 구체적으로 설명하시오.",
    "choices": [],
    "answer": "초점이 O, F이고 장축의 길이가 8, 단축의 길이가 4sqrt(3)인 타원",
    "solution": "(가) 접은 선 $l$은 선분 $AF$의 수직이등분선이므로 $l$과 $\\overline{AF}$의 교점을 $M$이라 하자. $P=M$이면 $AP=AM=FM=PF$이다. $P\\ne M$이면 $\\overline{AM}=\\overline{FM}$, $\\angle AMP=\\angle FMP=90^\\circ$, $\\overline{PM}$은 공통이다. 따라서 $\\triangle AMP\\equiv\\triangle FMP$ (SAS 합동)이므로 $\\overline{AP}=\\overline{PF}$이다. (나) 점 $P$는 선분 $OA$ 위의 점이므로 $\\overline{OP}+\\overline{PF}=\\overline{OP}+\\overline{AP}=\\overline{OA}=8$이다. 이는 두 정점 $O,\\ F$로부터의 거리의 합이 $8$로 일정하므로 점 $P$의 자취는 두 점 $O,\\ F$를 초점으로 하고 장축의 길이가 $8$, 단축의 길이가 $2\\sqrt{4^2-2^2}=4\\sqrt{3}$인 타원이다. 역으로 이 타원 위의 임의의 점 $P$는 $0<OP<8$을 만족한다. 반직선 $OP$와 원의 교점을 $A$라 하면 $AP=8-OP=PF$이므로 $P$는 $AF$의 수직이등분선 위에 있다. 따라서 그 점도 접어서 얻을 수 있다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "중심 O, 반지름 8인 원 내부 점 F와 원 위 점 A의 수직이등분선 l이 선분 OA와 만나는 점 P",
      "constructionSpec": {
        "figureType": "circle_paper_folding_ellipse",
        "description": "중심 O, 반지름 8인 원 내부 점 F와 원 위 점 A의 수직이등분선 l이 선분 OA와 만나는 점 P",
        "elements": [
          "circle center O, point F inside, point A on circle",
          "perpendicular bisector l of AF meeting OA at P",
          "triangle AMP and FMP"
        ],
        "sourceQid": "Q22"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·보조선 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "circle_paper_folding_ellipse",
        "description": "중심 O, 반지름 8인 원 내부 점 F와 원 위 점 A의 수직이등분선 l이 선분 OA와 만나는 점 P",
        "elements": [
          "circle center O, point F inside, point A on circle",
          "perpendicular bisector l of AF meeting OA at P",
          "triangle AMP and FMP"
        ],
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "종이접기 수직이등분선에서 삼각형 합동과 타원의 정의(두 초점 거리 합 일정)를 논증해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "SAS 합동으로 AP=PF를 보이고 OP+PF=OA=8 일정성으로 초점 O,F, 장축 8인 타원 규명",
    "decisiveStep": "SAS 합동 증명 후 OP+PF=OP+PA=8 이차곡선 정의 연결",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "타원",
      "l4": "정의와 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "타원 > 정의와 방정식 (RPM_ONLY)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고2_기하_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "타원",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "합동",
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
  }
];
