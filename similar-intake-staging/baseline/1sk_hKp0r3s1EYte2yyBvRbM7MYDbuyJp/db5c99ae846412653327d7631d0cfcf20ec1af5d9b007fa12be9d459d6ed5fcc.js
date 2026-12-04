/* 2023학년도 팔마고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_팔마고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_팔마고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_팔마고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_팔마고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=2x^3-x^2+3x+a$를 $x-1$로 나누었을 때의 나머지가 $7$일 때, 상수 $a$의 값은? [4.2점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(1)=2-1+3+a=4+a=7$이므로 $a=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 $x-1$로 나눈 나머지가 주어졌을 때 나머지정리로 미정계수 $a$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "나머지정리에 의하여 $P(1)=7$을 대입해 상수 $a$를 구한다.",
    "decisiveStep": "$2-1+3+a=7$에서 $a=3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지정리에 의하여 $P(1)=7$을 대입해 상수 $a$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3-x^2+3x+a$를"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $7$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "실수 $x$, $y$에 대하여 등식 $(2x+y)+(x-y)i=5+i$가 성립할 때, $x^2-y^2$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "복소수가 서로 같을 조건에 의하여 $2x+y=5$, $x-y=1$이다.\n두 식을 더하면 $3x=6 \\implies x=2$, $y=1$이므로 $x^2-y^2=2^2-1^2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수가 서로 같을 조건으로 실수 $x, y$를 연립해 구한 뒤 제곱의 차 $x^2-y^2$을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$2x+y=5$, $x-y=1$을 연립해 $x=2, y=1$을 구한다.",
    "decisiveStep": "$3x=6 \\implies x=2, y=1$을 구해 $x^2-y^2=3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$2x+y=5$, $x-y=1$을 연립해 $x=2, y=1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2x+y)+(x-y)i=5+i$가"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x^2-y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 더하면 $3x=6",
            "evidenceType": "IMPLIED",
            "justification": "실수부와 허수부 비교로 얻은 두 식을 연립함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$, $y$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값은? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=\\dfrac{4^2-2\\cdot 2}{2^2}=\\dfrac{12}{4}=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대칭식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 합과 곱을 구한 뒤 역수의 제곱의 합 $\\frac{1}{\\alpha^2}+\\frac{1}{\\beta^2}$을 통분하여 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}$에 $\\alpha+\\beta=4, \\alpha\\beta=2$를 대입한다.",
    "decisiveStep": "$\\frac{16-4}{4}=3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\frac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\frac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}$에 $\\alpha+\\beta=4, \\alpha\\beta=2$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}=",
            "evidenceType": "IMPLIED",
            "justification": "통분 후 대칭식 변형을 적용함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$\\alpha+\\beta=4$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+1)x+k^2+6k-3=0$이 중근 $\\alpha$를 가질 때, $k+\\alpha$의 값은? (단, $k$는 실수이다.) [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "중근을 가지므로 판별식 $\\dfrac{D}{4}=(k+1)^2-(k^2+6k-3)=-4k+4=0 \\implies k=1$이다.\n$k=1$을 대입하면 $x^2-4x+4=(x-2)^2=0$이므로 중근은 $\\alpha=2$이고 $k+\\alpha=1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 중근 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 완전제곱식만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D/4=0$으로 $k$를 구한 뒤 그 방정식의 중근 $\\alpha$까지 직접 구해 $k+\\alpha$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(k+1)^2-(k^2+6k-3)=0$에서 $k=1$을 구하고 방정식을 풀어 $\\alpha=2$를 구한다.",
    "decisiveStep": "$k=1$을 대입한 $(x-2)^2=0$에서 $\\alpha=2$를 얻어 $k+\\alpha=3$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "$D/4=(k+1)^2-(k^2+6k-3)=0$에서 $k=1$을 구하고 방정식을 풀어 $\\alpha=2$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k+1)x+k^2+6k-3=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$k+\\alpha$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k+1)^2-(k^2+6k-3)=-4k+4=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근 $\\alpha$를 가질 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "다음 그림에서 직선 $y=-\\dfrac{1}{2}x+4$ 위의 점 $P\\left(a, -\\dfrac{1}{2}a+4\\right)$에서 $x$축과 $y$축에 내린 수선의 발을 각각 $Q$, $R$이라 하자. 사각형 $PQOR$의 넓이 $S$가 최대가 될 때, $a+S$의 값은? (단, $0<a<8$이고 $O$는 원점이다.) [4.3점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$0<a<8$이므로 사각형 $PQOR$의 가로 길이는 $a$, 세로 길이는 $-\\dfrac{1}{2}a+4$이다.\n따라서 넓이 $S=a\\left(-\\dfrac{1}{2}a+4\\right)=-\\dfrac{1}{2}(a^2-8a)=-\\dfrac{1}{2}(a-4)^2+8$이다.\n$a=4$일 때 $S$가 최댓값 $8$을 가지므로 $a+S=4+8=12$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=-0.5x+4 위 제1사분면 점 P에서 x축·y축에 내린 수선의 발 Q, R로 만든 직사각형 PQOR 좌표 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "xRange": [
          -1,
          9
        ],
        "yRange": [
          -1,
          5
        ],
        "lines": [
          "y=-0.5*x+4"
        ],
        "points": {
          "O": [
            0,
            0
          ],
          "P": [
            3,
            2.5
          ],
          "Q": [
            3,
            0
          ],
          "R": [
            0,
            2.5
          ]
        },
        "segments": [
          "PQ",
          "PR"
        ],
        "rightAngles": [
          "PQO",
          "PRO"
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 가로 길이 a, 세로 길이 -0.5a+4 해석은 좌표평면 직사각형 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "highlightRegions": [
          "PQOR"
        ]
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 위의 동점 $P$가 만드는 직사각형 넓이 $S$를 이차함수로 세우고 최대가 될 때의 $a$와 $S$의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$S=a\\left(-\\frac{1}{2}a+4\\right)=-\\frac{1}{2}(a-4)^2+8$로 표준형 변환한다.",
    "decisiveStep": "$a=4$일 때 최댓값 $S=8$을 구해 $a+S=12$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$S=a\\left(-\\frac{1}{2}a+4\\right)=-\\frac{1}{2}(a-4)^2+8$로 표준형 변환한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=-\\dfrac{1}{2}x+4$ 위의 점 $P\\left(a, -\\dfrac{1}{2}a+4\\right)$에서"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+S$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-\\dfrac{1}{2}(a-4)^2+8$이다.",
            "evidenceType": "IMPLIED",
            "justification": "넓이 식을 완전제곱식으로 변형해 최댓값 위치를 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$0<a<8$이고"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "사차방정식 $x^4-4x^3-3x^2-4x+1=0$에 대한 다음 설명 중 옳은 것만을 <보기>에서 있는 대로 고른 것은? [4.3점]\n<보기>\nㄱ. 서로 다른 두 실근과 서로 다른 두 허근을 갖는다.\nㄴ. 서로 다른 두 실근의 합은 $-5$이다.\nㄷ. 서로 다른 두 허근의 곱은 $1$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$x\\neq 0$이므로 양변을 $x^2$으로 나누어 $x+\\dfrac{1}{x}=t$라 하면 $(t^2-2)-4t-3=t^2-4t-5=(t-5)(t+1)=0$이다.\n즉, $(x^2-5x+1)(x^2+x+1)=0$이다.\n$x^2-5x+1=0$은 $D=21>0$이므로 서로 다른 두 실근(합 $5$)을 갖고, $x^2+x+1=0$은 $D=-3<0$이므로 서로 다른 두 허근(곱 $1$)을 갖는다.\n따라서 ㄱ, ㄷ은 참이고 ㄴ은 거짓이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상반방정식 근의 성질 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해와 판별식 분석만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반방정식 $x^4-4x^3-3x^2-4x+1=0$을 $x+\\frac{1}{x}=t$로 치환해 두 이차방정식으로 분해한 뒤 근의 성질을 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $x^2$으로 나누어 $(t-5)(t+1)=0$을 얻고 $x^2-5x+1=0$과 $x^2+x+1=0$의 근을 분석한다.",
    "decisiveStep": "실근의 합이 $-5$가 아니라 $+5$임을 밝혀 ㄴ이 거짓임을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "양변을 $x^2$으로 나누어 $(t-5)(t+1)=0$을 얻고 $x^2-5x+1=0$과 $x^2+x+1=0$의 근을 분석한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-4x^3-3x^2-4x+1=0$에 대한"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 <보기>에서 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x+\\dfrac{1}{x}=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "상반방정식을 t로 치환하여 두 이차방정식으로 분해함"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "서로 다른 두 실근(합 $5$)을 갖고,",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 근과 계수의 관계로 합과 곱을 구함"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "solution",
            "quote": "서로 다른 두 허근(곱 $1$)을 갖는다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "이차함수 $y=2x^2-6x+k$의 그래프가 $x$축과 만나지 않도록 하는 정수 $k$의 최솟값은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$x$축과 만나지 않으므로 $2x^2-6x+k=0$의 판별식 $\\dfrac{D}{4}=(-3)^2-2k=9-2k<0$이어야 한다.\n따라서 $k>\\dfrac{9}{2}$이므로 정수 $k$의 최솟값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 x축 비접촉 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축과 만나지 않을 판별식 부등식 $D/4<0$을 풀어 정수 $k$의 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(-3)^2-2k<0$에서 $k>\\frac{9}{2}$를 구한다.",
    "decisiveStep": "$k>4.5$를 만족하는 가장 작은 정수 $k=5$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$D/4=(-3)^2-2k<0$에서 $k>\\frac{9}{2}$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2-6x+k$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "정수 $k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-3)^2-2k=9-2k<0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 최솟값은?"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x=2+\\sqrt{3}$, $y=2-\\sqrt{3}$일 때, $x^3-y^3$의 값은? [4.4점]",
    "choices": [
      "$18\\sqrt{3}$",
      "$22\\sqrt{3}$",
      "$24\\sqrt{3}$",
      "$28\\sqrt{3}$",
      "$30\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$x-y=2\\sqrt{3}$, $xy=(2+\\sqrt{3})(2-\\sqrt{3})=4-3=1$이다.\n따라서 $x^3-y^3=(x-y)^3+3xy(x-y)=(2\\sqrt{3})^3+3\\cdot 1\\cdot 2\\sqrt{3}=24\\sqrt{3}+6\\sqrt{3}=30\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 대칭식 세제곱 차 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수 두 값으로부터 $x-y$와 $xy$를 먼저 구한 뒤 곱셈공식 변형으로 $x^3-y^3$을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x-y=2\\sqrt{3}$, $xy=1$을 구하고 $(x-y)^3+3xy(x-y)$에 대입한다.",
    "decisiveStep": "$(2\\sqrt{3})^3+3(1)(2\\sqrt{3})=30\\sqrt{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x-y=2\\sqrt{3}$, $xy=1$을 구하고 $(x-y)^3+3xy(x-y)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$x=2+\\sqrt{3}$, $y=2-\\sqrt{3}$일 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3-y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=(x-y)^3+3xy(x-y)=",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 차 곱셈공식 변형을 적용함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "solution",
            "quote": "$x-y=2\\sqrt{3}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "차수·계수 정리"
    ],
    "content": "$(x-2)^3(3x+1)^2$의 전개식에서 $x^2$의 계수는? [4.4점]",
    "choices": [
      "$-18$",
      "$-12$",
      "$-8$",
      "$-6$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$(x-2)^3=x^3-6x^2+12x-8$, $(3x+1)^2=9x^2+6x+1$이므로\n전개식에서 $x^2$의 계수는 $(-6)\\cdot 1+12\\cdot 6+(-8)\\cdot 9=-6+72-72=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 곱 특정 항 계수 추출 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 및 동류항 합산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식과 이차식의 곱을 전부 전개하지 않고 $x^2$항이 나오는 항의 곱만 선별하여 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-2)^3=x^3-6x^2+12x-8$과 $(3x+1)^2=9x^2+6x+1$에서 $x^2$항만 추출해 더한다.",
    "decisiveStep": "$(-6)\\cdot 1+12\\cdot 6+(-8)\\cdot 9=-6$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(x-2)^3=x^3-6x^2+12x-8$과 $(3x+1)^2=9x^2+6x+1$에서 $x^2$항만 추출해 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$(x-2)^3(3x+1)^2$의 전개식에서"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수는?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "전개식에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "$x^2$의 계수는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "$x$에 대한 항등식 $x^3-2x^2+5x-1=(x+1)^3+a(x+1)^2+b(x+1)+c$를 만족시키는 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.4점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "③",
    "solution": "주어진 항등식의 양변에 $x=0$을 대입하면 $-1=1^3+a\\cdot 1^2+b\\cdot 1+c=1+a+b+c$이다.\n따라서 $a+b+c=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x+1)$의 거듭제곱 꼴 항등식에서 $x=0$ 대입 또는 연조립제법으로 $a+b+c$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "항등식 양변에 $x=0$을 대입해 $-1=1+a+b+c$로부터 $a+b+c=-2$를 구한다.",
    "decisiveStep": "$x=0$ 대입으로 $-1=1+a+b+c \\implies a+b+c=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "항등식 양변에 $x=0$을 대입해 $-1=1+a+b+c$로부터 $a+b+c=-2$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식 $x^3-2x^2+5x-1=(x+1)^3+a(x+1)^2+b(x+1)+c$를"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=0$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=0을 대입해 계수의 합을 바로 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "세 상수 $a$, $b$, $c$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "양수 $a$, $b$가 다음 조건을 만족시킬 때, 상수 $k$의 값은? [4.4점]\n(가) $a$, $b$는 이차방정식 $x^2-29x+k=0$의 두 근이다.\n(나) $f(x)=x^2-a^2$일 때, $x$에 대한 방정식 $f(x)+6x+b=0$은 오직 하나의 실근을 갖는다.",
    "choices": [
      "$80$",
      "$90$",
      "$100$",
      "$110$",
      "$120$"
    ],
    "answer": "③",
    "solution": "(가)에서 근과 계수의 관계에 의하여 $a+b=29$, $ab=k$이다.\n(나)에서 $x^2+6x+b-a^2=0$이 중근을 가지므로 $\\dfrac{D}{4}=9-(b-a^2)=0 \\implies b=a^2+9$이다.\n$a+(a^2+9)=29 \\implies a^2+a-20=(a+5)(a-4)=0$이고 $a>0$이므로 $a=4$, $b=25$이다.\n따라서 $k=ab=4\\cdot 25=100$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 판별식 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계 $a+b=29$와 방정식 $f(x)+6x+b=0$의 중근 조건을 연립해 양수 $a, b$와 상수 $k$를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$b=29-a$와 판별식 $D/4=9-(b-a^2)=0$을 연립해 $a=4, b=25$를 구한다.",
    "decisiveStep": "$a^2+a-20=0$에서 $a>0$ 조건으로 $a=4, b=25$를 확정해 $k=ab=100$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$b=29-a$와 판별식 $D/4=9-(b-a^2)=0$을 연립해 $a=4, b=25$를 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-29x+k=0$의 두 근이다."
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D}{4}=9-(b-a^2)=0",
            "evidenceType": "IMPLIED",
            "justification": "오직 하나의 실근 조건에 판별식 D=0을 적용함"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$, $b$가"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x^2-5x+1=0$일 때, $x^3-\\dfrac{1}{x^3}$의 값은? (단, $x>1$이다.) [4.5점]",
    "choices": [
      "$21\\sqrt{21}$",
      "$24\\sqrt{21}$",
      "$27\\sqrt{21}$",
      "$30\\sqrt{21}$",
      "$33\\sqrt{21}$"
    ],
    "answer": "②",
    "solution": "$x\\neq 0$이므로 양변을 $x$로 나누면 $x+\\dfrac{1}{x}=5$이다.\n$\\left(x-\\dfrac{1}{x}\\right)^2=\\left(x+\\dfrac{1}{x}\\right)^2-4=25-4=21$이고 $x>1$이므로 $x-\\dfrac{1}{x}=\\sqrt{21}$이다.\n따라서 $x^3-\\dfrac{1}{x^3}=\\left(x-\\dfrac{1}{x}\\right)^3+3\\left(x-\\dfrac{1}{x}\\right)=21\\sqrt{21}+3\\sqrt{21}=24\\sqrt{21}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역수 대칭식 곱셈공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 $x^2-5x+1=0$에서 $x+\\frac{1}{x}=5$를 얻은 뒤 $x>1$ 부호 조건으로 $x-\\frac{1}{x}$을 구해 세제곱 차를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\left(x-\\frac{1}{x}\\right)^2=\\left(x+\\frac{1}{x}\\right)^2-4=21$에서 $x-\\frac{1}{x}=\\sqrt{21}$을 구한다.",
    "decisiveStep": "$x^3-\\frac{1}{x^3}=(\\sqrt{21})^3+3\\sqrt{21}=24\\sqrt{21}$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$\\left(x-\\frac{1}{x}\\right)^2=\\left(x+\\frac{1}{x}\\right)^2-4=21$에서 $x-\\frac{1}{x}=\\sqrt{21}$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2-5x+1=0$일 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^3-\\dfrac{1}{x^3}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=\\left(x+\\dfrac{1}{x}\\right)^2-4=25-4=21$이고",
            "evidenceType": "IMPLIED",
            "justification": "합과 차의 제곱 관계로 x-1/x를 구함"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "$x>1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x>1 조건으로 x-1/x>0 부호를 결정함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $f(x)=0$의 두 근의 합과 곱이 각각 $2$, $-5$일 때, 이차방정식 $f(3x-2)=0$의 두 근의 곱은? [4.6점]",
    "choices": [
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "②",
    "solution": "$f(x)=0$의 두 근을 $\\alpha, \\beta$라 하면 $\\alpha+\\beta=2$, $\\alpha\\beta=-5$이다.\n$f(3x-2)=0$의 두 근은 $3x-2=\\alpha$, $3x-2=\\beta$에서 $x=\\dfrac{\\alpha+2}{3}, \\dfrac{\\beta+2}{3}$이다.\n따라서 두 근의 곱은 $\\dfrac{(\\alpha+2)(\\beta+2)}{9}=\\dfrac{\\alpha\\beta+2(\\alpha+\\beta)+4}{9}=\\dfrac{-5+4+4}{9}=\\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 이차방정식 근과 계수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 근 표현과 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=0$의 두 근 $\\alpha, \\beta$로부터 합성방정식 $f(3x-2)=0$의 두 근 $\\frac{\\alpha+2}{3}, \\frac{\\beta+2}{3}$을 구해 곱을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 근 $\\frac{\\alpha+2}{3}, \\frac{\\beta+2}{3}$의 곱을 $\\alpha+\\beta=2, \\alpha\\beta=-5$로 계산한다.",
    "decisiveStep": "$\\frac{\\alpha\\beta+2(\\alpha+\\beta)+4}{9}=\\frac{-5+4+4}{9}=\\frac{1}{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "두 근 $\\frac{\\alpha+2}{3}, \\frac{\\beta+2}{3}$의 곱을 $\\alpha+\\beta=2, \\alpha\\beta=-5$로 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $f(x)=0$의 두 근의 합과 곱이 각각 $2$, $-5$일 때"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "두 근의 곱은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha+\\beta=2$, $\\alpha\\beta=-5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "원래 방정식의 합과 곱을 치환된 근의 곱에 대입함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "합과 곱이 각각 $2$, $-5$일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "삼차방정식 $ax^3+bx^2+cx+d=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $abcd\\neq 0$) [4.6점]\n<보기>\nㄱ. 삼차방정식 $dx^3+cx^2+bx+a=0$의 세 근은 $\\dfrac{1}{\\alpha}$, $\\dfrac{1}{\\beta}$, $\\dfrac{1}{\\gamma}$이다.\nㄴ. 삼차방정식 $ax^3-bx^2+cx-d=0$의 세 근은 $-\\alpha$, $-\\beta$, $-\\gamma$이다.\nㄷ. 삼차방정식 $8ax^3+4bx^2+2cx+d=0$의 세 근은 $2\\alpha$, $2\\beta$, $2\\gamma$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $a\\left(\\dfrac{1}{x}\\right)^3+b\\left(\\dfrac{1}{x}\\right)^2+c\\left(\\dfrac{1}{x}\\right)+d=0$ 양변에 $x^3$을 곱하면 $dx^3+cx^2+bx+a=0$이므로 세 근은 $\\dfrac{1}{\\alpha}, \\dfrac{1}{\\beta}, \\dfrac{1}{\\gamma}$이다. (참)\nㄴ. $x$ 대신 $-x$를 대입하면 $-ax^3+bx^2-cx+d=0 \\iff ax^3-bx^2+cx-d=0$이므로 세 근은 $-\\alpha, -\\beta, -\\gamma$이다. (참)\nㄷ. $8ax^3+4bx^2+2cx+d=a(2x)^3+b(2x)^2+c(2x)+d=0$이므로 세 근은 $\\dfrac{\\alpha}{2}, \\dfrac{\\beta}{2}, \\dfrac{\\gamma}{2}$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 근의 변환 보기 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "변수 치환 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 근의 변환($\\frac{1}{x}, -x, \\frac{x}{2}$)에 따른 계수 변화를 판정하여 참인 명제만 골라내는 문항이다.",
    "level": "중",
    "primaryMethod": "원래 방정식에 $\\frac{1}{x}, -x, 2x$를 대입해 각 보기의 방정식과 비교한다.",
    "decisiveStep": "ㄷ의 $8ax^3+4bx^2+2cx+d=0$은 세 근이 $2\\alpha, 2\\beta, 2\\gamma$가 아니라 $\\frac{\\alpha}{2}, \\frac{\\beta}{2}, \\frac{\\gamma}{2}$임을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "원래 방정식에 $\\frac{1}{x}, -x, 2x$를 대입해 각 보기의 방정식과 비교한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $ax^3+bx^2+cx+d=0$의 세 근을"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x$ 대신 $-x$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "1/x, -x, 2x 치환으로 각 방정식의 근을 판별함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$abcd\\neq 0$",
            "evidenceType": "IMPLIED",
            "justification": "모든 계수가 0이 아닌 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{-1+i}{\\sqrt{2}}$에 대하여 $z^n=1$이 되도록 하는 $100$ 이하의 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$) [4.7점]",
    "choices": [
      "$12$",
      "$13$",
      "$24$",
      "$25$",
      "$50$"
    ],
    "answer": "①",
    "solution": "$z^2=\\dfrac{(-1+i)^2}{2}=\\dfrac{-2i}{2}=-i$이고 $z^4=(-i)^2=-1$, $z^8=1$이다.\n따라서 $z^n=1$이 되려면 $n$은 $8$의 배수여야 하므로 $100$ 이하의 자연수 $n$은 $8, 16, \\dots, 96$의 $12$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱·네제곱·여덟제곱 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\frac{-1+i}{\\sqrt{2}}$의 거듭제곱 주기가 $8$임을 밝혀 $z^n=1$인 $100$ 이하 자연수 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$z^2=-i$, $z^4=-1$, $z^8=1$을 구해 $n$이 $8$의 배수임을 이용한다.",
    "decisiveStep": "$100$ 이하의 $8$의 배수 개수 $\\lfloor 100/8 \\rfloor=12$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z^2=-i$, $z^4=-1$, $z^8=1$을 구해 $n$이 $8$의 배수임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{-1+i}{\\sqrt{2}}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$z^8=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z^2=-i, z^4=-1, z^8=1의 주기 8을 이용함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것의 개수는? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.7점]\n<보기>\nㄱ. $\\omega^2+\\omega+1=0$\nㄴ. $\\omega^{10}+\\omega^5+1=0$\nㄷ. $\\dfrac{1}{\\omega+1}+\\dfrac{1}{\\overline{\\omega}+1}=1$\nㄹ. $\\omega^{2023}+\\overline{\\omega}^{2023}=-1$",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$이고 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^2+\\omega+1=0$ (참)\nㄴ. $\\omega^{10}+\\omega^5+1=\\omega+\\omega^2+1=0$ (참)\nㄷ. $\\dfrac{1}{\\omega+1}+\\dfrac{1}{\\overline{\\omega}+1}=\\dfrac{\\omega+\\overline{\\omega}+2}{\\omega\\overline{\\omega}+\\omega+\\overline{\\omega}+1}=\\dfrac{-1+2}{1-1+1}=1$ (참)\nㄹ. $2023=3\\cdot 674+1$이므로 $\\omega^{2023}+\\overline{\\omega}^{2023}=\\omega+\\overline{\\omega}=-1$ (참)\n따라서 옳은 것은 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 오메가 성질 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "오메가 기본 성질 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$의 허근 $\\omega$와 켤레복소수 $\\overline{\\omega}$의 성질을 이용해 네 보기의 참·거짓 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$, $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$을 각 보기에 적용한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄷ, ㄹ 모두 참임을 확인해 $4$개를 고른다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$, $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$을 각 보기에 적용한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "옳은 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식 x^2+x+1=0의 근과 계수의 관계를 적용함"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$라 할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(2)$의 값은? [4.7점]\n(가) $f(0)=0$\n(나) 모든 실수 $x$에 대하여 $f(x)\\ge f(2)$이다.\n(다) 실수 $p$에 대하여 $p\\le x\\le p+2$에서 함수 $f(x)$의 최댓값을 $g(p)$라 할 때, 함수 $g(p)$의 최솟값이 $-3$이다.",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "(나)에서 $f(x)$는 아래로 볼록하고 축이 $x=2$이므로 $f(x)=a(x-2)^2+q$ ($a>0$)라 하자.\n(가)에서 $f(0)=4a+q=0 \\implies q=-4a$이다.\n(다)에서 길이 $2$인 구간 $p\\le x\\le p+2$의 최댓값 $g(p)$는 구간의 정중앙이 축 $x=2$일 때, 즉 $p=1$ ($1\\le x\\le 3$)일 때 최소이므로 $g(1)=f(3)=a+q=-3$이다.\n$a-4a=-3 \\implies a=1$, $q=-4$이므로 $f(2)=q=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 구간 최댓값의 최솟값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭성 분석과 연립방정식만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 실수 $x$에 대해 $f(x) \\ge f(2)$임에서 꼭짓점 $x=2$를 찾고 구간 최댓값 $g(p)$의 최솟값이 구간 중앙 대칭($p=1$)에서 나타남을 이용해 $f(2)$를 구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=a(x-2)^2+q$ ($a>0$)에서 $f(0)=4a+q=0$과 $g(1)=f(3)=a+q=-3$을 연립한다.",
    "decisiveStep": "$q=-4a$와 $a+q=-3$에서 $a=1, q=-4$를 구해 $f(2)=-4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x-2)^2+q$ ($a>0$)에서 $f(0)=4a+q=0$과 $g(1)=f(3)=a+q=-3$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "축이 $x=2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차함수의 대칭성을 이용해 구간 최댓값의 최소 지점을 찾음"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $g(p)$라 할 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $f(x)$를 $(x-1)^2$으로 나누었을 때의 나머지가 $2x+1$이고, $x+2$로 나누었을 때의 나머지가 $15$이다. $f(x)$를 $(x-1)^2(x+2)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(2)$의 값은? [4.7점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$R(x)=a(x-1)^2+2x+1$ ($a$는 상수)라 놓을 수 있다.\n나머지정리에 의하여 $f(-2)=R(-2)=9a-3=15 \\implies 9a=18 \\implies a=2$이다.\n따라서 $R(x)=2(x-1)^2+2x+1$이므로 $R(2)=2(2-1)^2+4+1=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 제수 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 꼴 설정과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)^2$으로 나눈 나머지와 $x+2$로 나눈 나머지를 결합해 삼차식으로 나눈 나머지 $R(x)$를 구하고 $R(2)$를 계산하는 문항이다.",
    "level": "상",
    "primaryMethod": "$R(x)=a(x-1)^2+2x+1$에 $R(-2)=15$를 대입해 $a=2$를 구한다.",
    "decisiveStep": "$9a-3=15 \\implies a=2$를 구해 $R(2)=2(1)^2+4+1=7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x-1)^2+2x+1$에 $R(-2)=15$를 대입해 $a=2$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $(x-1)^2$으로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$R(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $f(-2)=R(-2)=9a-3=15",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "다항식을 일차식으로 나누기"
    ],
    "content": "다항식 $2x^3+3x^2-4x+1$을 $x+2$로 나누었을 때의 몫과 나머지를 조립제법을 이용하여 구하는 과정을 서술하시오. [4.0점]",
    "choices": [],
    "answer": "몫: $2x^2-x-2$, 나머지: $5$",
    "solution": "$-2$를 이용하여 조립제법을 수행하면\n$-2$ | $2 \\quad 3 \\quad -4 \\quad 1$\n$\\underline{\\quad\\quad -4 \\quad\\ 2 \\quad\\ 4}$\n$\\quad\\ 2 \\quad -1 \\quad -2 \\quad\\ 5$\n따라서 몫은 $2x^2-x-2$, 나머지는 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 일차식 $x+2$로 나눈 몫과 나머지를 조립제법을 사용하여 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-2$를 기준으로 조립제법을 수행해 몫 $2x^2-x-2$와 나머지 $5$를 구한다.",
    "decisiveStep": "조립제법 계산 결과 몫 $2x^2-x-2$, 나머지 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x=-2$를 기준으로 조립제법을 수행해 몫 $2x^2-x-2$와 나머지 $5$를 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+3x^2-4x+1$을"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 조립제법을 이용하여 구하는 과정을"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법을 이용하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$x+2$로 나누었을 때의"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "이차함수 $y=x^2-4x+3$에 대하여 다음 물음에 답하는 과정을 서술하시오. [총 5.0점]\n1) 이차함수 $y=x^2-4x+3$의 꼭짓점의 좌표, $x$절편과 $y$절편을 각각 구하시오. [3.0점]\n2) $1\\le x\\le 5$의 범위에서 최댓값과 최솟값을 구하시오. [2.0점]",
    "choices": [],
    "answer": "1) 꼭짓점 $(2, -1)$, $x$절편 $1, 3$, $y$절편 $3$  2) 최댓값 $8$, 최솟값 $-1$",
    "solution": "1) $y=x^2-4x+3=(x-2)^2-1$이므로 꼭짓점의 좌표는 $(2, -1)$이다.\n$y=0$일 때 $(x-1)(x-3)=0$이므로 $x$절편은 $1, 3$이고, $x=0$일 때 $y=3$이므로 $y$절편은 $3$이다.\n2) $1\\le x\\le 5$에서 축 $x=2$가 구간 안에 있으므로 $x=2$일 때 최솟값은 $-1$이고, 축에서 더 먼 $x=5$일 때 최댓값은 $(5-2)^2-1=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프 성질 및 최대·최소 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 꼭짓점, $x$절편, $y$절편을 구하고 제한 범위 $[1, 5]$에서의 최댓값과 최솟값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 $y=(x-2)^2-1$과 인수분해 $y=(x-1)(x-3)$으로 특징점을 구한 뒤 구간 최대·최소를 구한다.",
    "decisiveStep": "꼭짓점 $(2, -1)$이 $[1, 5]$에 속하므로 최솟값 $-1$, 끝점 $x=5$에서 최댓값 $8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 $y=(x-2)^2-1$과 인수분해 $y=(x-1)(x-3)$으로 특징점을 구한 뒤 구간 최대·최소를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+3$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값을 구하시오."
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x-2)^2-1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 꼭짓점과 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$1\\le x\\le 5$의 범위에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "사차방정식 $(x^2-x-1)(x^2-x-3)+4=0$의 서로 다른 두 허근 $\\alpha$, $\\beta$가 서로 켤레복소수가 아닐 때, $\\alpha\\overline{\\alpha}\\beta\\overline{\\beta}$의 값을 구하는 과정을 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$7$",
    "solution": "$x^2-x=t$라 하면 $(t-1)(t-3)+4=t^2-4t+7=0$이다.\n이 이차방정식의 판별식 $\\dfrac{D}{4}=4-7=-3<0$이므로 $t$가 실수가 될 수 없어 주어진 사차방정식은 실근을 갖지 않고 서로 다른 네 허근 $\\alpha, \\overline{\\alpha}, \\beta, \\overline{\\beta}$를 갖는다.\n주어진 사차방정식을 전개하면 $x^4-2x^3-3x^2+4x+7=0$이므로 네 근의 곱에 의하여 $\\alpha\\overline{\\alpha}\\beta\\overline{\\beta}=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환형 사차방정식 허근 곱 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 판별과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환형 사차방정식의 네 근이 모두 허근일 때 두 켤레복소수 쌍의 곱 $\\alpha\\overline{\\alpha}\\beta\\overline{\\beta}$가 사차방정식의 상수항과 같음을 이용하는 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2-x=t$로 치환해 $t^2-4t+7=0$의 판별식이 음수임을 확인한 뒤 네 근의 곱으로 계산한다.",
    "decisiveStep": "네 허근 $\\alpha, \\overline{\\alpha}, \\beta, \\overline{\\beta}$의 곱이 전개식의 상수항 $(-1)(-3)+4=7$임을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$x^2-x=t$로 치환해 $t^2-4t+7=0$의 판별식이 음수임을 확인한 뒤 네 근의 곱으로 계산한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $(x^2-x-1)(x^2-x-3)+4=0$의"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$\\alpha\\overline{\\alpha}\\beta\\overline{\\beta}$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x^2-x=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분 x^2-x를 t로 치환해 실근 부재를 확인함"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근 $\\alpha$, $\\beta$가"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "제곱식"
    ],
    "content": "삼각형의 세 변의 길이 $a$, $b$, $c$에 대하여 $a^3+b^3+c^3=3abc$가 성립한다. 이 삼각형의 넓이를 $S$, 둘레의 길이를 $l$이라 할 때, $\\dfrac{S}{l^2}$의 값을 구하는 과정을 서술하시오. [6.0점]",
    "choices": [],
    "answer": "$\\dfrac{\\sqrt{3}}{36}$",
    "solution": "$a^3+b^3+c^3-3abc=\\dfrac{1}{2}(a+b+c)\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이다.\n$a, b, c$는 삼각형의 세 변의 길이이므로 $a+b+c>0$이고 따라서 $a=b=c$인 정삼각형이다.\n한 변의 길이가 $a$인 정삼각형의 둘레는 $l=3a$, 넓이는 $S=\\dfrac{\\sqrt{3}}{4}a^2$이므로\n$\\dfrac{S}{l^2}=\\dfrac{\\frac{\\sqrt{3}}{4}a^2}{(3a)^2}=\\dfrac{\\sqrt{3}}{36}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차 인수분해와 정삼각형 넓이 비 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식과 정삼각형 넓이 공식만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^3+b^3+c^3-3abc=0$을 인수분해하여 정삼각형임을 밝히고 둘레 $l$과 넓이 $S$의 비율 $\\frac{S}{l^2}$을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$a^3+b^3+c^3-3abc=\\frac{1}{2}(a+b+c)\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$에서 $a=b=c$를 유도한다.",
    "decisiveStep": "$l=3a$, $S=\\frac{\\sqrt{3}}{4}a^2$을 대입해 $\\frac{S}{l^2}=\\frac{\\sqrt{3}}{36}$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$a^3+b^3+c^3-3abc=\\frac{1}{2}(a+b+c)\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$에서 $a=b=c$를 유도한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형의 세 변의 길이 $a$, $b$, $c$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{S}{l^2}$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$a^3+b^3+c^3-3abc=\\dfrac{1}{2}(a+b+c)\\{(a-b)^2+(b-c)^2+(c-a)^2\\}=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 인수분해 공식으로 정삼각형임을 유도함"
          }
        ],
        "condition": [
          {
            "term": "정삼각형",
            "src": "solution",
            "quote": "$a=b=c$인 정삼각형이다.",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
