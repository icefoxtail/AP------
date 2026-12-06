window.examTitle = "26_왕운중_1학기_기말_중3_유사3";
window.examDisplayTitle = "26_왕운중_1학기_기말_중3_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "보기 판별"
    ],
    "content": "다음 &lt;보기&gt;에서 $x$에 대한 이차방정식이 <strong>아닌</strong> 것만을 있는 대로 고른 것은? [3점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $x(x+4) = 2x^2 - 3$<br>ㄴ. $(x+2)^2 = x^2 + 4x + 5$<br>ㄷ. $3x^2 - 5x + 1$<br>ㄹ. $(x-1)(x+1) = 7$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "각 식의 모든 항을 좌변으로 이항하여 정리한다.\n• ㄱ. $x^2 + 4x = 2x^2 - 3 \\implies -x^2 + 4x + 3 = 0$ (이차방정식)\n• ㄴ. $x^2 + 4x + 4 = x^2 + 4x + 5 \\implies -1 = 0$ ($x^2$이 소거되어 이차방정식이 아니다.)\n• ㄷ. 등호가 없는 다항식이므로 방정식이 아니다.\n• ㄹ. $x^2 - 1 = 7 \\implies x^2 - 8 = 0$ (이차방정식)\n따라서 이차방정식이 아닌 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 후 $x^2$ 소거 여부와 등식 여부를 판별해 이차방정식이 아닌 것을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 좌변으로 이항해 $ax^2+bx+c=0\\;(a\\ne 0)$ 꼴이 안 되는 식을 고른다.",
    "decisiveStep": "ㄴ에서 $x^2$이 소거되고 ㄷ에 등호가 없음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 아닌 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기4개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식아닌것"
          }
        ],
        "method": [
          {
            "term": "이항정리"
          }
        ],
        "condition": []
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해를 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "인수분해 풀이",
      "두 근의 차"
    ],
    "content": "이차방정식 $(x-1)(x-4) = 10$의 두 근의 차는? [3점]",
    "choices": [
      "$7$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "좌변을 전개하여 우변을 $0$으로 만든 뒤 인수분해한다.\n$x^2 - 5x + 4 = 10 \\implies x^2 - 5x - 6 = 0$\n$(x - 6)(x + 1) = 0 \\implies x = 6$ 또는 $x = -1$\n따라서 두 근의 차는 $6 - (-1) = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 우변의 상수항을 이항해 인수분해하고 두 근의 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-5x-6=0$으로 정리해 인수분해한 뒤 큰 근에서 작은 근을 뺀다.",
    "decisiveStep": "두 근 $6$과 $-1$의 차 $6-(-1)=7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "인수분해 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(x-1)(x-4)=10"
          }
        ],
        "goal": [
          {
            "term": "두근의차"
          }
        ],
        "method": [
          {
            "term": "전개·인수분해"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어질 때 계수와 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "한 근 대입",
      "다른 한 근"
    ],
    "content": "이차방정식 $4x^2 + kx - 3 = 0$의 한 근이 $x = \\dfrac{3}{2}$일 때, 상수 $k$의 값과 다른 한 근의 합은? [4점]",
    "choices": [
      "$-\\dfrac{7}{2}$",
      "$-\\dfrac{5}{2}$",
      "$\\dfrac{7}{2}$",
      "$\\dfrac{9}{2}$",
      "$-\\dfrac{9}{2}$"
    ],
    "answer": "⑤",
    "solution": "$x = \\dfrac{3}{2}$을 $4x^2 + kx - 3 = 0$에 대입하면\n$4 \\cdot \\dfrac{9}{4} + \\dfrac{3}{2}k - 3 = 0 \\implies 6 + \\dfrac{3}{2}k = 0 \\implies k = -4$\n원래 방정식 $4x^2 - 4x - 3 = 0$을 인수분해하면\n$(2x - 3)(2x + 1) = 0 \\implies x = \\dfrac{3}{2}$ 또는 $x = -\\dfrac{1}{2}$\n따라서 $k = -4$와 다른 한 근 $-\\dfrac{1}{2}$의 합은 $-4 + \\left(-\\dfrac{1}{2}\\right) = -\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 분수 근을 대입해 $k$를 구하고 다시 인수분해해 다른 한 근까지 더해 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x=\\frac{3}{2}$을 대입해 $k$를 구한 뒤 방정식을 인수분해한다.",
    "decisiveStep": "$k=-4$와 다른 근 $-\\frac{1}{2}$을 합해 $-\\frac{9}{2}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "계수와 다른 근 합"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "한근3/2"
          }
        ],
        "goal": [
          {
            "term": "k+다른근"
          }
        ],
        "method": [
          {
            "term": "근대입·인수분해"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 가질 조건과 상수의 합",
    "category": "이차방정식",
    "tags": [
      "중근 조건",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 - (m+1)x + 9 = 0$이 중근을 갖도록 하는 모든 상수 $m$의 값의 합은? [4점]",
    "choices": [
      "$-6$",
      "$2$",
      "$-2$",
      "$5$",
      "$12$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2 - (m+1)x + 9 = 0$이 중근을 가지려면 좌변이 완전제곱식이 되어야 하므로\n$\\left(-\\dfrac{m+1}{2}\\right)^2 = 9$\n$(m + 1)^2 = 36 \\implies m + 1 = \\pm 6$\n따라서 $m = 5$ 또는 $m = -7$이므로 모든 $m$의 값의 합은 $5 + (-7) = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수에 $(m+1)$이 들어간 식에서 두 개의 $m$을 모두 찾아 합하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식 조건 $(m+1)^2=36$에서 $\\pm 6$ 두 경우를 모두 푼다.",
    "decisiveStep": "$m=5$와 $m=-7$을 모두 구해 합 $-2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 조건 상수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근조건"
          }
        ],
        "goal": [
          {
            "term": "m의합"
          }
        ],
        "method": [
          {
            "term": "완전제곱식조건"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q04-solution.svg",
    "solutionImageCaption": "가능한 두 포물선은 x축에 각각 한 점에서만 닿는다."
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식과 미정계수",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $4x^2 - 6x + k = 0$의 해가 $x = \\dfrac{3 \\pm \\sqrt{29}}{4}$일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$-10$",
      "$-4$",
      "$4$",
      "$-5$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차방정식 $4x^2 - 6x + k = 0$에 근의 공식을 적용하면\n$x = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4 \\cdot 4 \\cdot k}}{8} = \\dfrac{6 \\pm \\sqrt{36 - 16k}}{8} = \\dfrac{6 \\pm 2\\sqrt{9 - 4k}}{8} = \\dfrac{3 \\pm \\sqrt{9 - 4k}}{4}$\n주어진 해 $x = \\dfrac{3 \\pm \\sqrt{29}}{4}$과 비교하면\n$9 - 4k = 29 \\implies -4k = 20 \\implies k = -5$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 분모·분자를 $2$로 약분한 뒤 근호 안을 비교해 $k$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근의 공식 결과를 약분해 $\\frac{3\\pm\\sqrt{9-4k}}{4}$ 꼴로 맞춘다.",
    "decisiveStep": "$9-4k=29$에서 $k=-5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DISCRIMINANT",
      "templateKey": null,
      "why": "근의 공식 약분 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "해(3±√29)/4"
          }
        ],
        "goal": [
          {
            "term": "상수k"
          }
        ],
        "method": [
          {
            "term": "근의공식비교"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식 풀이 과정의 오류 판별",
    "category": "이차방정식",
    "tags": [
      "풀이 오류 분석",
      "이차방정식의 풀이"
    ],
    "content": "&lt;보기&gt;는 태오, 수아, 도윤의 이차방정식 풀이 과정이다. 올바르게 풀어낸 학생만을 있는 대로 고른 것은? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>태오 : $(x+2)^2 = 9$에서<br>$x + 2 = 3$, 따라서 $x = 1$<br><br>수아 : $x^2 - 6x + 4 = 0$에서<br>$(x - 3)^2 = 5$, 따라서 $x = 3 \\pm \\sqrt{5}$<br><br>도윤 : $(x - 2)(x + 3) = x - 2$에서<br>양변을 $x - 2$로 나누면 $x + 3 = 1$, 따라서 $x = -2$</div>",
    "choices": [
      "태오",
      "도윤",
      "수아",
      "태오, 수아",
      "수아, 도윤"
    ],
    "answer": "③",
    "solution": "세 학생의 풀이 과정을 각각 점검한다.\n• 태오: $(x+2)^2 = 9$이면 $x + 2 = \\pm 3$이므로 $x = 1$ 또는 $x = -5$이다. 음의 제곱근을 빠뜨렸으므로 옳지 않다.\n• 수아: $x^2 - 6x + 4 = 0 \\implies x^2 - 6x + 9 = 5 \\implies (x-3)^2 = 5 \\implies x = 3 \\pm \\sqrt{5}$ (옳다.)\n• 도윤: $(x-2)(x+3) = x-2$에서 $x - 2 = 0$일 수 있으므로 양변을 $x - 2$로 나눌 수 없다. 이항해 $(x-2)(x+2)=0$으로 풀면 $x = 2$ 또는 $x = -2$이다. (옳지 않다.)\n따라서 올바르게 풀어낸 학생은 수아이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 $\\pm$ 누락, 완전제곱식 변환, $0$으로 나눌 위험 오류를 구분하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 풀이에서 동치 변형과 제곱근 부호가 빠짐없이 적용되었는지 확인한다.",
    "decisiveStep": "도윤이 $x-2=0$인 경우를 나눗셈으로 소거했음을 짚어 수아만 옳음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "풀이 오류 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세학생풀이과정"
          }
        ],
        "goal": [
          {
            "term": "옳은학생"
          }
        ],
        "method": [
          {
            "term": "오류점검"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근 풀이와 두 근의 차 조건",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "두 근의 차"
    ],
    "content": "이차방정식 $2(x - 3)^2 = a$의 두 근의 차가 $6$일 때, 양수 $a$의 값은? [4점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$36$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$2(x - 3)^2 = a$에서 $(x - 3)^2 = \\dfrac{a}{2}$이므로 $x = 3 \\pm \\sqrt{\\dfrac{a}{2}}$이다.\n두 근의 차는 $\\left(3 + \\sqrt{\\dfrac{a}{2}}\\right) - \\left(3 - \\sqrt{\\dfrac{a}{2}}\\right) = 2\\sqrt{\\dfrac{a}{2}}$이므로\n$2\\sqrt{\\dfrac{a}{2}} = 6 \\implies \\sqrt{\\dfrac{a}{2}} = 3 \\implies \\dfrac{a}{2} = 9 \\implies a = 18$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 형태로 두 근을 표현한 뒤 차가 $6$이 되도록 양수 $a$를 역산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-3)^2=\\frac{a}{2}$에서 두 근의 차 $2\\sqrt{\\frac{a}{2}}=6$을 푼다.",
    "decisiveStep": "$\\sqrt{\\frac{a}{2}}=3$ 양변을 제곱해 $a=18$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "두 근의 차 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두근의차6"
          }
        ],
        "goal": [
          {
            "term": "양수a"
          }
        ],
        "method": [
          {
            "term": "제곱근표현"
          }
        ],
        "condition": [
          {
            "term": "a>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q07-solution.svg",
    "solutionImageCaption": "중심 3에서 두 근까지 거리는 서로 같다."
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "일차부등식과 이차방정식의 공통해 조건",
    "category": "이차방정식",
    "tags": [
      "공통해",
      "일차부등식"
    ],
    "content": "일차부등식 $2x - 3 > k$와 이차방정식 $x^2 - x - 12 = 0$을 동시에 만족시키는 $x$의 값이 $x = 4$뿐일 때, 상수 $k$의 값의 범위는? [4점]",
    "choices": [
      "$-9 < k \\le 5$",
      "$-9 < k < 5$",
      "$-9 \\le k \\le 5$",
      "$-9 \\le k < 5$",
      "$-6 \\le k < 8$"
    ],
    "answer": "④",
    "solution": "$x^2 - x - 12 = 0$을 인수분해하면 $(x - 4)(x + 3) = 0$이므로 해는 $x = -3$ 또는 $x = 4$이다.\n일차부등식 $2x - 3 > k$를 풀면 $x > \\dfrac{k+3}{2}$이다.\n두 식을 동시에 만족시키는 $x$가 $4$뿐이려면 $-3$은 부등식을 만족하지 않고 $4$는 만족해야 하므로\n$-3 \\le \\dfrac{k+3}{2} < 4$\n양변에 $2$를 곱하면 $-6 \\le k + 3 < 8$, 따라서 $-9 \\le k < 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 중 하나만 부등식을 만족하도록 경계 등호 여부를 정밀하게 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식의 두 근 $-3, 4$와 부등식 $x>\\frac{k+3}{2}$의 포함 관계를 비교한다.",
    "decisiveStep": "$x=-3$이 제외되어야 하므로 $-3\\le\\frac{k+3}{2}$에 등호가 들어가고 $4$ 쪽에는 들어가지 않음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "부등식 공통해 범위"
    },
    "crossConceptKeys": [
      "CC_LINEAR_INEQUALITY_SYSTEM"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x-3>k"
          },
          {
            "term": "x^2-x-12=0"
          }
        ],
        "goal": [
          {
            "term": "k범위"
          }
        ],
        "method": [
          {
            "term": "수직선경계판별"
          }
        ],
        "condition": [
          {
            "term": "x=4뿐"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q08-solution.svg",
    "solutionImageCaption": "왼쪽 경계는 포함하고 오른쪽 경계는 뺀다."
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근 사이의 정수 합",
    "category": "이차방정식",
    "tags": [
      "무리수 어림",
      "두 근 사이 정수"
    ],
    "content": "이차방정식 $2x^2 - 17 = -(x-2)^2$의 두 근 사이에 있는 모든 정수의 합은? [4점]",
    "choices": [
      "$0$",
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 식을 전개해 정리하면 $2x^2 - 17 = -x^2 + 4x - 4 \\implies 3x^2 - 4x - 13 = 0$이다.\n근의 공식으로 두 근을 구하면\n$x = \\dfrac{2 \\pm \\sqrt{(-2)^2 - 3(-13)}}{3} = \\dfrac{2 \\pm \\sqrt{43}}{3}$\n$6 < \\sqrt{43} < 7$이므로\n$-\\dfrac{5}{3} < \\dfrac{2 - \\sqrt{43}}{3} < -\\dfrac{4}{3}$, $\\dfrac{8}{3} < \\dfrac{2 + \\sqrt{43}}{3} < 3$\n따라서 두 근 사이의 정수는 $-1, 0, 1, 2$이고, 그 합은 $-1 + 0 + 1 + 2 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 정리해 근의 공식으로 무리근을 구하고 범위를 어림해 정수의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$3x^2-4x-13=0$의 두 근을 구하고 $6<\\sqrt{43}<7$로 범위를 어림한다.",
    "decisiveStep": "두 근 사이의 정수 $-1, 0, 1, 2$를 모두 찾아 합 $2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "두 근 사이 정수 합"
    },
    "crossConceptKeys": [
      "CC_IRRATIONAL_ESTIMATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-17=-(x-2)^2"
          }
        ],
        "goal": [
          {
            "term": "사이정수의합"
          }
        ],
        "method": [
          {
            "term": "근의공식·어림"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q09-solution.svg",
    "solutionImageAlt": "두 근 사이에는 정수 −1, 0, 1, 2만 있다.",
    "solutionImageCaption": "두 근 사이에는 정수 −1, 0, 1, 2만 있다."
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "서로 다른 두 자연수 해를 갖기 위한 조건",
    "category": "이차방정식",
    "tags": [
      "자연수 해 조건",
      "제곱근 풀이"
    ],
    "content": "이차방정식 $4(x - 4)^2 = k + 3$이 서로 다른 두 자연수를 해로 갖도록 하는 모든 정수 $k$의 값의 합은? [5점]",
    "choices": [
      "$14$",
      "$50$",
      "$61$",
      "$47$",
      "$108$"
    ],
    "answer": "④",
    "solution": "$(x - 4)^2 = \\dfrac{k+3}{4}$에서 해가 존재하려면 $k + 3 \\ge 0$이고, $x = 4 \\pm \\dfrac{\\sqrt{k+3}}{2}$이다.\n두 해가 서로 다른 자연수가 되려면 $d = \\dfrac{\\sqrt{k+3}}{2}$가 양의 정수이면서 $4 - d \\ge 1$이어야 하므로 $d \\in \\{1, 2, 3\\}$이다.\n• $d = 1$일 때: $\\dfrac{k+3}{4} = 1 \\implies k = 1$ (해: $3, 5$)\n• $d = 2$일 때: $\\dfrac{k+3}{4} = 4 \\implies k = 13$ (해: $2, 6$)\n• $d = 3$일 때: $\\dfrac{k+3}{4} = 9 \\implies k = 33$ (해: $1, 7$)\n($d = 4$이면 $4 - 4 = 0$이므로 자연수가 아니다.)\n따라서 구하는 모든 정수 $k$의 값의 합은 $1 + 13 + 33 = 47$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 자연수 해 조건($d\\ge 1$ 및 $4-d\\ge 1$)으로 $d=1,2,3$을 걸러내 $k$의 합을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x=4\\pm\\frac{\\sqrt{k+3}}{2}$에서 $\\frac{\\sqrt{k+3}}{2}=d$가 $1\\le d\\le 3$인 자연수임을 이용한다.",
    "decisiveStep": "$d=0$은 중근, $d=4$는 해 $0$을 포함하므로 제외해 $k=1, 13, 33$만 취하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "자연수 해 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION",
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4(x-4)^2=k+3"
          }
        ],
        "goal": [
          {
            "term": "정수k의합"
          }
        ],
        "method": [
          {
            "term": "자연수해범위"
          }
        ],
        "condition": [
          {
            "term": "서로다른자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q10-solution.svg",
    "solutionImageCaption": "중심 4에서 같은 거리에 있는 자연수 근의 쌍"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값 계산",
    "category": "이차함수",
    "tags": [
      "함숫값",
      "일차결합"
    ],
    "content": "이차함수 $f(x) = -x^2 + 4x - 3$에서 $2f(1) + f(-2)$의 값은? [3점]",
    "choices": [
      "$-15$",
      "$-19$",
      "$-11$",
      "$-7$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$f(1) = -(1)^2 + 4(1) - 3 = 0$\n$f(-2) = -(-2)^2 + 4(-2) - 3 = -4 - 8 - 3 = -15$\n따라서 $2f(1) + f(-2) = 2(0) + (-15) = -15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 식에 $x=1, -2$를 대입해 함숫값의 선형결합을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$f(1)$과 $f(-2)$를 각각 구해 $2f(1)+f(-2)$를 계산한다.",
    "decisiveStep": "$-(-2)^2=-4$ 부호에 주의해 $f(-2)=-15$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "함숫값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-x^2+4x-3"
          }
        ],
        "goal": [
          {
            "term": "2f(1)+f(-2)"
          }
        ],
        "method": [
          {
            "term": "함숫값대입"
          }
        ],
        "condition": []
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수 성질",
      "증가와 감소"
    ],
    "content": "다음 중에서 이차함수 $y = -3x^2$의 그래프에 대한 설명으로 <strong>옳지 않은</strong> 것은? [4점]",
    "choices": [
      "위로 볼록한 포물선이다.",
      "꼭짓점의 좌표는 $(0, 0)$이다.",
      "이차함수 $y = 3x^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "점 $(-1, -3)$을 지난다."
    ],
    "answer": "④",
    "solution": "이차함수 $y = -3x^2$은 $a = -3 < 0$이므로 위로 볼록하고 꼭짓점이 $(0, 0)$, 축이 $y$축($x = 0$)이다.\n따라서 $x > 0$일 때 $x$의 값이 증가하면 $y$의 값은 <strong>감소</strong>하므로 ④은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 포물선 $y=-3x^2$의 기본 성질과 증감 구간을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$a=-3<0$의 부호에 따른 볼록 방향, 대칭성, $x>0$에서의 증감을 확인한다.",
    "decisiveStep": "$x>0$ 구간에서 $x$ 증가 시 $y$가 감소함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "기본형 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-3x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "성질판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q12-solution.svg",
    "solutionImageCaption": "양의 x가 커질 때 포물선은 내려간다."
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "대칭이동과 그래프 위의 점",
    "category": "이차함수",
    "tags": [
      "x축 대칭",
      "함숫값"
    ],
    "content": "이차함수 $y = 2x^2$의 그래프가 점 $(-3, a)$를 지나고, 이차함수 $y = bx^2$의 그래프와 $x$축에 대하여 대칭일 때, $a + 3b$의 값은? (단, $b$는 상수이다.) [4점]",
    "choices": [
      "$6$",
      "$16$",
      "$12$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$y = 2x^2$의 그래프가 점 $(-3, a)$를 지나므로 $a = 2(-3)^2 = 18$이다.\n$y = 2x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = -2x^2$이므로 $b = -2$이다.\n따라서 $a + 3b = 18 + 3(-2) = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 대입으로 $a$를, $x$축 대칭 조건으로 $b$를 구해 $a+3b$를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(-3, a)$를 대입해 $a$를 구하고 $x$축 대칭으로 $b=-2$를 정한다.",
    "decisiveStep": "$a=18, b=-2$에서 $18+3(-2)=12$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "점 대입과 x축 대칭"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2"
          },
          {
            "term": "(-3,a)"
          }
        ],
        "goal": [
          {
            "term": "a+3b"
          }
        ],
        "method": [
          {
            "term": "대입·x축대칭"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q13-solution.svg",
    "solutionImageCaption": "x축으로 접으면 두 포물선이 겹친다."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 평행이동 그래프에서 계수 구하기",
    "category": "이차함수",
    "tags": [
      "x축 평행이동",
      "표준형"
    ],
    "content": "아래 그림은 이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 평행이동한 그래프이다. 꼭짓점이 $(-2, 0)$이고 점 $(0, 6)$을 지날 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "꼭짓점이 $(-2, 0)$이므로 평행이동한 그래프의 식을 $y = a(x + 2)^2$이라 하자.\n이 그래프가 점 $(0, 6)$을 지나므로\n$6 = a(0 + 2)^2 = 4a \\implies a = \\dfrac{6}{4} = \\dfrac{3}{2}$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_x_axis_shifted_vertex",
      "description": "꼭짓점이 (-2, 0)이고 y축과 (0, 6)에서 만나는 아래로 볼록 포물선 그래프",
      "labels": [
        "-2",
        "6",
        "O"
      ],
      "reason": "좌표평면 위 평행이동 포물선 그래프 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 $(-2,0)$으로 식을 세우고 $y$절편 $(0,6)$을 대입해 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 좌표로 $y=a(x+2)^2$을 세우고 $(0, 6)$을 대입한다.",
    "decisiveStep": "$6=4a$에서 $a=\\frac{3}{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "x축 평행이동 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-2,0)"
          },
          {
            "term": "점(0,6)"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "표준형대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q14-solution.svg",
    "solutionImageCaption": "꼭짓점과 y축 위의 한 점을 지나는 포물선",
    "image": "assets/images/26_왕운중_1학기_기말_중3_유사3/q14-problem.svg",
    "imageAlt": "포물선의 꼭짓점은 (-2, 0)이며 포물선은 (0, 6)을 지난다."
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x절편과 y절편으로 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "함숫값"
    ],
    "content": "아래 그림과 같은 그래프를 나타내는 이차함수의 식을 $y = f(x)$라 할 때, $f(2)$의 값은? (단, 그래프는 $x$축과 두 점 $(-3, 0)$, $(3, 0)$에서 만나고 $y$축과 점 $(0, 27)$에서 만난다.) [4점]",
    "choices": [
      "$15$",
      "$-15$",
      "$12$",
      "$18$",
      "$21$"
    ],
    "answer": "①",
    "solution": "그래프가 $x$축과 $(-3, 0)$, $(3, 0)$에서 만나므로 $f(x) = a(x + 3)(x - 3)$이라 하자.\n$f(0) = 27$이므로 $27 = a(3)(-3) = -9a \\implies a = -3$이다.\n따라서 $f(x) = -3(x + 3)(x - 3)$이므로\n$f(2) = -3(2 + 3)(2 - 3) = -3(5)(-1) = 15$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_symmetric_intercepts",
      "description": "x축과 (-3,0), (3,0)에서 만나고 y축과 (0,27)에서 만나는 위로 볼록한 포물선",
      "labels": [
        "-3",
        "3",
        "27",
        "O"
      ],
      "reason": "좌표평면 위 대칭 x절편·y절편 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 $x$절편으로 인수형을 세우고 $y$절편으로 $a$를 정한 뒤 $f(2)$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=a(x+3)(x-3)$에 $f(0)=27$을 대입해 $a=-3$을 구한다.",
    "decisiveStep": "$f(2)=-3(5)(-1)=15$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_THREE_POINTS",
      "templateKey": null,
      "why": "절편으로 식 세우기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x절편-3,3"
          },
          {
            "term": "y절편27"
          }
        ],
        "goal": [
          {
            "term": "f(2)"
          }
        ],
        "method": [
          {
            "term": "인수형대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_1학기_기말_중3_유사3/q15-problem.svg",
    "imageAlt": "포물선은 x축의 (-3, 0), (3, 0)과 y축의 (0, 27)을 지난다.",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q15-solution.svg",
    "solutionImageCaption": "두 x축 교점과 y축 교점을 지나는 포물선"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 두 포물선과 수평선의 교점 거리",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "교점 사이의 거리"
    ],
    "content": "그림과 같이 직선 $y = 4$가 이차함수 $y = x^2 - 2x + 2$의 그래프와 만나는 두 점을 각각 $\\mathrm{A, B}$라 하고, 이차함수 $y = x^2 - 10x + 26$의 그래프와 만나는 두 점을 각각 $\\mathrm{C, D}$라 하자. 네 점의 $x$좌표가 $\\mathrm{A < B < C < D}$의 순서일 때, $\\overline{\\mathrm{AC}} + \\overline{\\mathrm{BD}}$의 값은? [4점]",
    "choices": [
      "$4$",
      "$8$",
      "$6$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "두 이차함수를 표준형으로 변형하면\n$y = x^2 - 2x + 2 = (x - 1)^2 + 1$\n$y = x^2 - 10x + 26 = (x - 5)^2 + 1$\n즉 두 그래프는 $x$축의 방향으로 $4$만큼 평행이동한 관계이다.\n직선 $y = 4$와의 교점의 $x$좌표는 각각 $1 \\pm \\sqrt{3}$과 $5 \\pm \\sqrt{3}$이므로\n$\\overline{\\mathrm{AC}} = (5 - \\sqrt{3}) - (1 - \\sqrt{3}) = 4$, $\\overline{\\mathrm{BD}} = (5 + \\sqrt{3}) - (1 + \\sqrt{3}) = 4$\n따라서 $\\overline{\\mathrm{AC}} + \\overline{\\mathrm{BD}} = 4 + 4 = 8$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "two_shifted_parabolas_horizontal_line",
      "description": "y=(x-1)^2+1과 y=(x-5)^2+1 두 포물선 및 수평선 y=4와의 네 교점 A, B, C, D",
      "labels": [
        "A",
        "B",
        "C",
        "D",
        "y=4"
      ],
      "reason": "평행이동된 두 포물선과 수평선 네 교점 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선의 평행이동 관계($x$축 방향 $+4$)를 파악해 $\\overline{\\mathrm{AC}}+\\overline{\\mathrm{BD}}$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 식을 표준형으로 고쳐 평행이동량 $4$를 구하거나 교점 좌표를 직접 비교한다.",
    "decisiveStep": "같은 쪽 교점끼리의 거리 $\\overline{\\mathrm{AC}}=\\overline{\\mathrm{BD}}=4$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "평행이동 교점 거리"
    },
    "crossConceptKeys": [
      "CC_PARABOLA_TRANSLATION_INVARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두포물선"
          },
          {
            "term": "직선y=4"
          }
        ],
        "goal": [
          {
            "term": "AC+BD"
          }
        ],
        "method": [
          {
            "term": "평행이동량비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_1학기_기말_중3_유사3/q16-problem.svg",
    "imageAlt": "높이 4의 직선은 두 포물선과 각각 두 번 만나며, 네 점을 왼쪽부터 A, B, C, D로 표시한다.",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q16-solution.svg",
    "solutionImageCaption": "두 포물선과 수평선 위 네 점 A, B, C, D"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "제동 거리와 속력의 제곱 비례 활용",
    "category": "이차함수",
    "tags": [
      "이차함수의 활용",
      "제동 거리"
    ],
    "content": "마찰력의 크기가 일정한 도로를 자동차가 달릴 때, 제동 거리 $y\\text{ m}$는 자동차의 속력 $x\\text{ km/h}$의 제곱에 비례한다. 아래 표와 같은 관계가 성립할 때, 제동 거리가 $72\\text{ m}$가 되는 순간의 자동차의 속력은? [4점]<br><div class='question-table-wrap'><table><tr><th>속력($\\text{km/h}$)</th><th>제동 거리($\\text{m}$)</th></tr><tr><td>$20$</td><td>$2$</td></tr><tr><td>$40$</td><td>$8$</td></tr></table></div>",
    "choices": [
      "$90\\text{ km/h}$",
      "$100\\text{ km/h}$",
      "$110\\text{ km/h}$",
      "$140\\text{ km/h}$",
      "$120\\text{ km/h}$"
    ],
    "answer": "⑤",
    "solution": "$y$가 $x^2$에 비례하므로 $y = ax^2$이라 놓자.\n$x = 20$일 때 $y = 2$이므로 $2 = 400a \\implies a = \\dfrac{1}{200}$\n즉 $y = \\dfrac{1}{200}x^2$이다.\n$y = 72$일 때 $72 = \\dfrac{1}{200}x^2 \\implies x^2 = 14400$\n$x > 0$이므로 $x = 120\\text{ km/h}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표에서 비례상수 $a$를 구한 뒤 주어진 제동 거리에 대응하는 속력을 역산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=ax^2$에 $(20, 2)$를 대입해 식을 세운 뒤 $y=72$를 대입해 $x$를 구한다.",
    "decisiveStep": "$x^2=14400$에서 양수 $x=120$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "제동 거리 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제동거리표"
          },
          {
            "term": "y=72"
          }
        ],
        "goal": [
          {
            "term": "속력x"
          }
        ],
        "method": [
          {
            "term": "y=ax^2역산"
          }
        ],
        "condition": [
          {
            "term": "x>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q17-solution.svg",
    "solutionImageCaption": "정해진 거리를 높이로 읽어 대응하는 속력을 찾는다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선의 수직선분 비율",
    "category": "이차함수",
    "tags": [
      "이차함수 그래프",
      "선분 비"
    ],
    "content": "그림과 같이 두 이차함수 $y = x^2$과 $y = ax^2$의 그래프 위에 $x$좌표가 같은 두 점 $\\mathrm{A, B}$가 있고, 그 점에서 $x$축에 내린 수선의 발을 $\\mathrm{H}$라 할 때, $\\overline{\\mathrm{AB}} = 3\\overline{\\mathrm{BH}}$이다. 또 $y = x^2$ 위의 점 $\\mathrm{C}$에서 $x$축에 내린 수선의 발을 $\\mathrm{E}$라 하고, 선분 $\\mathrm{CE}$와 $y = ax^2$의 그래프의 교점을 $\\mathrm{D}$라 하자. $\\overline{\\mathrm{ED}} = \\dfrac{1}{2}$일 때, $\\overline{\\mathrm{CD}}$의 길이는? [4점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "두 점 $\\mathrm{A, B}$의 $x$좌표를 $t$ $(t > 0)$라 하면 $\\overline{\\mathrm{AH}} = t^2$, $\\overline{\\mathrm{BH}} = at^2$, $\\overline{\\mathrm{AB}} = (1 - a)t^2$이다.\n$\\overline{\\mathrm{AB}} = 3\\overline{\\mathrm{BH}}$이므로 $(1 - a)t^2 = 3at^2 \\implies 1 - a = 3a \\implies a = \\dfrac{1}{4}$이다.\n점 $\\mathrm{C}$의 $x$좌표를 $u$라 하면 $\\overline{\\mathrm{ED}} = \\dfrac{1}{4}u^2 = \\dfrac{1}{2}$이므로 $u^2 = 2$이다.\n따라서 $\\overline{\\mathrm{CE}} = u^2 = 2$이고, 구하는 선분 $\\overline{\\mathrm{CD}}$의 길이는\n$\\overline{\\mathrm{CD}} = \\overline{\\mathrm{CE}} - \\overline{\\mathrm{ED}} = 2 - \\dfrac{1}{2} = \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "two_parabolas_vertical_segments_ratio",
      "description": "y=x^2과 y=ax^2 위의 같은 x좌표 점 A, B와 수선의 발 H, 다른 x좌표 점 C, D와 수선의 발 E",
      "labels": [
        "A",
        "B",
        "H",
        "C",
        "D",
        "E",
        "O"
      ],
      "reason": "두 포물선 위 수직선분 비율 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선분 비율로 계수 $a$를 구하고, 구한 $\\overline{\\mathrm{CE}}$에서 $\\overline{\\mathrm{ED}}$를 빼 $\\overline{\\mathrm{CD}}$를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "같은 $x$좌표에서 함숫값 비 $(1-a):a=3:1$로 $a=\\frac{1}{4}$을 구한 뒤 $\\overline{\\mathrm{CD}}=\\overline{\\mathrm{CE}}-\\overline{\\mathrm{ED}}$를 계산한다.",
    "decisiveStep": "$\\overline{\\mathrm{CE}}=2$에서 멈추지 않고 $\\overline{\\mathrm{CD}}=2-\\frac{1}{2}=\\frac{3}{2}$까지 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "포물선 선분비 목표 전환"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_SEGMENT_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "AB=3BH"
          },
          {
            "term": "ED=1/2"
          }
        ],
        "goal": [
          {
            "term": "CD길이"
          }
        ],
        "method": [
          {
            "term": "함숫값비례식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q18-solution.svg",
    "solutionImageCaption": "같은 높이비를 두 번째 수직선에 적용한다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 모든 사분면을 지날 조건",
    "category": "이차함수",
    "tags": [
      "사분면 조건",
      "부등식"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(-4, -3)$일 때, 이 이차함수의 그래프가 모든 사분면을 지나도록 하는 상수 $a$의 값의 범위는? [5점]",
    "choices": [
      "$0 < a \\le \\dfrac{3}{16}$",
      "$0 < a < \\dfrac{3}{16}$",
      "$-\\dfrac{3}{16} < a < 0$",
      "$a > \\dfrac{3}{16}$",
      "$a < \\dfrac{3}{16}$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(-4, -3)$이므로 $y = a(x + 4)^2 - 3$이다.\n꼭짓점이 제3사분면에 있으므로 모든 사분면을 지나려면 먼저 아래로 볼록해야 하므로 $a > 0$이어야 한다.\n또한 제4사분면을 지나려면 $y$절편이 음수($y < 0$)이어야 하므로\n$a(0 + 4)^2 - 3 < 0 \\implies 16a - 3 < 0 \\implies a < \\dfrac{3}{16}$\n($y$절편이 $0$이면 원점을 지나므로 제4사분면을 지나지 않는다.)\n따라서 구하는 $a$의 값의 범위는 $0 < a < \\dfrac{3}{16}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면 꼭짓점에서 아래로 볼록($a>0$)과 $y$절편 음수($16a-3<0$) 조건을 연립하는 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 $y=a(x+4)^2-3$에서 $a>0$과 $y$절편 $<0$을 연립한다.",
    "decisiveStep": "원점을 지날 때 제4사분면을 지나지 않으므로 등호를 제외해 $0<a<\\frac{3}{16}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "모든 사분면 통과 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-4,-3)"
          }
        ],
        "goal": [
          {
            "term": "a범위"
          }
        ],
        "method": [
          {
            "term": "볼록·y절편부등식"
          }
        ],
        "condition": [
          {
            "term": "모든사분면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q19-solution.svg",
    "solutionImageCaption": "꼭짓점이 같아도 y축을 지나는 높이에 따라 제4사분면이 달라진다."
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동과 꼭짓점으로 만든 직사각형 넓이",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "직사각형 넓이"
    ],
    "content": "그림 (1)과 같이 점 $\\mathrm{P}$와 점 $\\mathrm{Q}$를 꼭짓점으로 하는 두 이차함수의 그래프를 각각 $y = x^2 - 2x - 3$과 $y = x^2 - 8x + 12$라 하자. 그림 (2)와 같이 점 $\\mathrm{R}$을 꼭짓점으로 하는 이차함수의 그래프는 $y = x^2 - 8x + 12$의 그래프를 $x$축의 방향으로 $p$만큼 평행이동한 그래프이다. 그림 (2)에서 두 꼭짓점 $\\mathrm{P, R}$과 $x$축으로 둘러싸인 직사각형의 넓이가 그림 (1)에서 두 꼭짓점 $\\mathrm{P, Q}$와 $x$축으로 둘러싸인 직사각형의 넓이의 $3$배가 될 때, 양수 $p$의 값은? [5점]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "두 이차함수의 식을 표준형으로 고쳐 꼭짓점 좌표를 구하면\n$y = x^2 - 2x - 3 = (x - 1)^2 - 4 \\implies \\mathrm{P}(1, -4)$\n$y = x^2 - 8x + 12 = (x - 4)^2 - 4 \\implies \\mathrm{Q}(4, -4)$\n그림 (1)의 직사각형은 가로가 $4 - 1 = 3$, 세로가 $4$이므로 넓이는 $3 \\times 4 = 12$이다.\n두 번째 그래프를 $x$축의 방향으로 $p$만큼 평행이동한 꼭짓점은 $\\mathrm{R}(4 + p, -4)$이므로\n그림 (2)의 직사각형의 넓이는 $\\{(4 + p) - 1\\} \\times 4 = 4(p + 3)$이다.\n$4(p + 3) = 3 \\times 12 = 36 \\implies p + 3 = 9 \\implies p = 6$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "two_parabolas_vertex_rectangles_comparison",
      "description": "그림(1)에 꼭짓점 P(1,-4), Q(4,-4)와 x축 사이 직사각형, 그림(2)에 P(1,-4), R(4+p,-4)와 x축 사이 직사각형",
      "labels": [
        "P",
        "Q",
        "R",
        "O"
      ],
      "reason": "두 포물선 꼭짓점 직사각형 넓이 비교 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 두 포물선의 꼭짓점을 구하고 평행이동에 따른 직사각형 넓이 비례 방정식을 푸는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "두 식을 표준형으로 고쳐 $\\mathrm{P}(1,-4), \\mathrm{Q}(4,-4), \\mathrm{R}(4+p,-4)$를 구하고 넓이 비를 세운다.",
    "decisiveStep": "$4(p+3)=36$ 일차방정식을 풀어 $p=6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "평행이동 직사각형 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두포물선"
          },
          {
            "term": "넓이3배"
          }
        ],
        "goal": [
          {
            "term": "양수p"
          }
        ],
        "method": [
          {
            "term": "꼭짓점·직사각형넓이"
          }
        ],
        "condition": [
          {
            "term": "p>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_1학기_기말_중3_유사3/q20-problem.svg",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q20-solution.svg",
    "solutionImageAlt": "작은 색칠 직사각형은 너비 3, 큰 직사각형 전체는 너비 9이며 높이는 모두 4이다.",
    "solutionImageCaption": "같은 높이의 두 직사각형을 한 눈금으로 겹쳐 비교한다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "연속하는 두 홀수의 제곱의 합 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "자연수 활용",
      "제곱의 합"
    ],
    "content": "[서술형 1]<br>연속하는 두 양의 홀수의 제곱의 합이 $130$이다. 이차방정식을 이용하여 두 홀수를 구하고, 그 과정을 서술하시오. [6점]<br>(이차방정식을 세워 푸는 과정 4점, 두 홀수를 구하는 과정 2점)",
    "choices": [],
    "answer": "$7$, $9$",
    "solution": "연속하는 두 홀수 중 작은 홀수를 $x$ $(x > 0)$라 하면 큰 홀수는 $x + 2$이다.\n두 수의 제곱의 합이 $130$이므로\n$x^2 + (x + 2)^2 = 130$\n$2x^2 + 4x + 4 = 130 \\implies 2x^2 + 4x - 126 = 0 \\implies x^2 + 2x - 63 = 0$\n$(x - 7)(x + 9) = 0$\n$x > 0$이므로 $x = 7$이다.\n따라서 구하는 두 홀수는 $7$, $9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속하는 두 홀수를 $x, x+2$로 놓고 제곱의 합 방정식을 세워 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+(x+2)^2=130$을 정리해 $(x-7)(x+9)=0$으로 푼다.",
    "decisiveStep": "양수인 홀수 조건으로 $x=7$을 택하고 $7, 9$를 답으로 쓰는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "도형·수의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "연속 두 홀수 제곱 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "연속두홀수"
          },
          {
            "term": "제곱의합130"
          }
        ],
        "goal": [
          {
            "term": "두홀수"
          }
        ],
        "method": [
          {
            "term": "이차방정식풀이"
          }
        ],
        "condition": [
          {
            "term": "x>0"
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
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 꼭짓점과 y절편으로 이루어진 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "서술형",
      "삼각형 넓이",
      "꼭짓점"
    ],
    "content": "[서술형 2]<br>이차함수 $y = 2x^2 - 8x + 15$의 그래프의 꼭짓점을 $\\mathrm{A}$, 이 그래프와 $y$축의 교점을 $\\mathrm{B}$, 원점을 $\\mathrm{O}$라 할 때, $\\triangle\\mathrm{ABO}$의 넓이를 구하고, 그 과정을 서술하시오. [7점]<br>(꼭짓점 $\\mathrm{A}$를 구하는 과정 3점, 점 $\\mathrm{B}$를 구하는 과정 2점, $\\triangle\\mathrm{ABO}$의 넓이를 구하는 과정 2점)",
    "choices": [],
    "answer": "$15$",
    "solution": "이차함수 식을 표준형으로 변형하면\n$y = 2(x^2 - 4x + 4 - 4) + 15 = 2(x - 2)^2 + 7$\n따라서 꼭짓점은 $\\mathrm{A}(2, 7)$이다.\n$y$축과의 교점 $\\mathrm{B}$의 좌표는 $x = 0$일 때 $y = 15$이므로 $\\mathrm{B}(0, 15)$이다.\n$\\triangle\\mathrm{ABO}$에서 선분 $\\mathrm{OB}$를 밑변으로 보면 밑변의 길이는 $15$, 높이는 점 $\\mathrm{A}$의 $x$좌표의 절댓값인 $2$이므로\n$\\triangle\\mathrm{ABO} = \\dfrac{1}{2} \\times 15 \\times 2 = 15$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수를 표준형으로 고쳐 꼭짓점과 $y$절편을 찾고 삼각형 넓이를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=2(x-2)^2+7$로 $\\mathrm{A}(2, 7)$, $x=0$으로 $\\mathrm{B}(0, 15)$를 구해 넓이를 계산한다.",
    "decisiveStep": "밑변 $\\overline{\\mathrm{OB}}=15$, 높이 $2$로 넓이 $15$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "꼭짓점 y절편 삼각형"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-8x+15"
          }
        ],
        "goal": [
          {
            "term": "삼각형ABO넓이"
          }
        ],
        "method": [
          {
            "term": "표준형·삼각형넓이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_1학기_기말_중3_유사3/q22-problem.svg",
    "imageAlt": "포물선의 꼭짓점 A, y축에서의 교점 B, 원점 O를 이어 삼각형을 보인다.",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q22-solution.svg",
    "solutionImageCaption": "세로 밑변 OB와 그에 수직인 높이"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "데카르트의 기하학적 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "데카르트 풀이",
      "피타고라스 정리"
    ],
    "content": "[서술형 3]<br>다음은 데카르트가 이차방정식 $x^2 + 8x = 20$의 양수인 해를 도형을 이용하여 구하는 과정이다. (가), (나)에 알맞은 값을 구하고, 그 과정을 서술하시오. [7점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>과정</div>(1) $\\overline{\\mathrm{AB}} = \\sqrt{20}$인 선분 $\\mathrm{AB}$를 그린다.<br>(2) 점 $\\mathrm{A}$를 지나고 $\\overline{\\mathrm{AB}}$와 수직인 직선 위에 $\\overline{\\mathrm{AC}} = 4$인 점 $\\mathrm{C}$를 잡는다.<br>(3) 점 $\\mathrm{C}$를 중심으로 하고 반지름의 길이가 $\\overline{\\mathrm{AC}}$인 원을 그린다.<br>(4) 선분 $\\mathrm{BC}$와 원의 교점을 $\\mathrm{E}$라 할 때, $\\overline{\\mathrm{BE}}$의 길이가 주어진 이차방정식의 양수인 해이다.<br>(5) 직각삼각형 $\\mathrm{ABC}$에서 피타고라스 정리에 의해 $\\overline{\\mathrm{BC}} =$ <span style='display:inline-block;border:1px solid #999;padding:2px 16px;'>(가)</span> 이고, 따라서 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{CE}} =$ <span style='display:inline-block;border:1px solid #999;padding:2px 16px;'>(나)</span> 이다.</div>",
    "choices": [],
    "answer": "(가) $6$, (나) $2$",
    "solution": "직각삼각형 $\\mathrm{ABC}$에서 $\\angle\\mathrm{A} = 90^\\circ$이고 $\\overline{\\mathrm{AB}} = \\sqrt{20}$, $\\overline{\\mathrm{AC}} = 4$이므로 피타고라스 정리에 의해\n$\\overline{\\mathrm{BC}}^2 = \\overline{\\mathrm{AB}}^2 + \\overline{\\mathrm{AC}}^2 = (\\sqrt{20})^2 + 4^2 = 20 + 16 = 36$\n$\\overline{\\mathrm{BC}} > 0$이므로 $\\overline{\\mathrm{BC}} = 6$이다. 즉 (가)는 $6$이다.\n점 $\\mathrm{E}$는 중심이 $\\mathrm{C}$이고 반지름이 $\\overline{\\mathrm{AC}} = 4$인 원 위의 점이므로 $\\overline{\\mathrm{CE}} = 4$이다.\n따라서 $\\overline{\\mathrm{BE}} = \\overline{\\mathrm{BC}} - \\overline{\\mathrm{CE}} = 6 - 4 = 2$이므로 (나)는 $2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "descartes_quadratic_circle_triangle",
      "description": "직각삼각형 ABC(각A=90도, AB=sqrt(20), AC=4)와 중심 C, 반지름 AC인 원이 빗변 BC와 만나는 점 E",
      "labels": [
        "A",
        "B",
        "C",
        "E"
      ],
      "reason": "데카르트 직각삼각형과 원의 교점 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치화된 데카르트 작도에서 피타고라스 정리로 빗변 $\\overline{\\mathrm{BC}}$와 반지름 차 $\\overline{\\mathrm{BE}}$를 직접 계산하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 $\\mathrm{ABC}$에 피타고라스 정리를 적용해 $\\overline{\\mathrm{BC}}=6$을 구한 뒤 반지름 $\\overline{\\mathrm{CE}}=4$를 뺀다.",
    "decisiveStep": "원의 반지름 성질로 $\\overline{\\mathrm{CE}}=4$임을 밝혀 $\\overline{\\mathrm{BE}}=2$를 도출하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "데카르트 작도 수치 풀이"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_26_WW_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "AB=√20"
          },
          {
            "term": "AC=4"
          }
        ],
        "goal": [
          {
            "term": "BC길이"
          },
          {
            "term": "BE길이"
          }
        ],
        "method": [
          {
            "term": "피타고라스·원반지름"
          }
        ],
        "condition": [
          {
            "term": "BC>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/26_왕운중_1학기_기말_중3_유사3/q23-problem.svg",
    "imageAlt": "A에서 직각으로 만나는 두 변 위의 점 B, C가 있다. C가 원의 중심이고, 선분 BC와 원이 만나는 점을 E로 표시한다.",
    "solutionImage": "assets/images/26_왕운중_1학기_기말_중3_유사3/q23-solution.svg",
    "solutionImageCaption": "빗변 BC 중 원 밖에 남는 선분 BE"
  }
];
