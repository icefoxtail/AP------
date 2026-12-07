/* 25_금당고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "25_금당고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "25_금당고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "25_금당고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/25_금당고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100,
  "generatedAt": "2026-11-28",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$150^\\circ = \\dfrac{5}{6}\\pi$",
      "$\\dfrac{3}{4}\\pi = 135^\\circ$",
      "$\\dfrac{\\pi}{6} = 30^\\circ$",
      "$-\\dfrac{2}{3}\\pi = -120^\\circ$",
      "$\\dfrac{7}{6}\\pi = 240^\\circ$"
    ],
    "answer": "⑤",
    "solution": "호도법에서 $\\pi\\text{ rad} = 180^\\circ$이므로 각 선지를 환산하면 다음과 같다.\n$$\\begin{aligned}\n\\text{① } & 150^\\circ = 150 \\times \\frac{\\pi}{180} = \\frac{5}{6}\\pi \\text{ (참)} \\\\\n\\text{② } & \\frac{3}{4}\\pi = \\frac{3}{4} \\times 180^\\circ = 135^\\circ \\text{ (참)} \\\\\n\\text{③ } & \\frac{\\pi}{6} = \\frac{180^\\circ}{6} = 30^\\circ \\text{ (참)} \\\\\n\\text{④ } & -\\frac{2}{3}\\pi = -\\frac{2}{3} \\times 180^\\circ = -120^\\circ \\text{ (참)} \\\\\n\\text{⑤ } & \\frac{7}{6}\\pi = \\frac{7}{6} \\times 180^\\circ = 210^\\circ \\neq 240^\\circ \\text{ (거짓)}\n\\end{aligned}$$\n따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "육십분법과 호도법의 단위 변환을 판별하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 비례식 계산만으로 판별이 완결되는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$180^\\circ=\\pi$ 변환 공식 한 번으로 각 선지의 참·거짓이 즉시 판별되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$\\pi=180^\\circ$의 환산 관계로 다섯 선지의 육십분법과 호도법 등식을 각각 검증해 거짓인 $\\frac{7}{6}\\pi=240^\\circ$를 찾는다.",
    "decisiveStep": "$\\frac{7}{6}\\pi = \\frac{7}{6}\\times 180^\\circ = 210^\\circ \\neq 240^\\circ$임을 계산해 ⑤를 가려내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-030은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "150^\\circ = \\frac{5}{6}\\pi"
          }
        ],
        "goal": [
          {
            "term": "성질",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "\\frac{7}{6}\\times 180^\\circ = 210^\\circ"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$\\sqrt[3]{\\sqrt{4096}}$의 값은?",
    "choices": [
      "$2$",
      "$4$",
      "$8$",
      "$16$",
      "$32$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n\\sqrt[3]{\\sqrt{4096}} &= \\sqrt[6]{4096} \\\\\n&= \\sqrt[6]{4^6} \\\\\n&= 4\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 거듭제곱근의 값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 성질과 소인수분해만으로 완결되는 순수 계산 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 근호를 하나의 6제곱근으로 바꾼 뒤 거듭제곱을 벗기는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근의 성질 $\\sqrt[3]{\\sqrt{a}}=\\sqrt[6]{a}$를 적용하고 $4096=4^6$으로 정리한다.",
    "decisiveStep": "$4096=2^{12}=4^6$임을 파악해 $\\sqrt[6]{4^6}=4$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-001은 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\sqrt{4096}}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱근",
            "src": "solution",
            "quote": "\\sqrt[6]{4^6}=4"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$2\\log_2 8 + 3\\log_3 9 - \\log_5 125$의 값은?",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n2\\log_2 8 + 3\\log_3 9 - \\log_5 125 &= 2\\log_2 2^3 + 3\\log_3 3^2 - \\log_5 5^3 \\\\\n&= 2 \\times 3 + 3 \\times 2 - 3 \\\\\n&= 6 + 6 - 3 \\\\\n&= 9\n\\end{aligned}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그식의 값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수를 밑의 거듭제곱으로 고쳐 계산하는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 로그항의 진수가 모두 밑의 정수 거듭제곱이어서 즉시 정수로 환산되는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$8=2^3$, $9=3^2$, $125=5^3$으로 진수를 밑의 거듭제곱으로 바꾸어 로그값을 계산한다.",
    "decisiveStep": "$2\\times 3 + 3\\times 2 - 3 = 9$를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-009는 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "2\\log_2 8 + 3\\log_3 9 - \\log_5 125"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "로그",
            "src": "solution",
            "quote": "2\\log_2 2^3 + 3\\log_3 3^2 - \\log_5 5^3"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$\\sin\\left(\\dfrac{\\pi}{2} + \\dfrac{\\pi}{6}\\right)$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "⑤",
    "solution": "삼각함수의 성질 $\\sin\\left(\\dfrac{\\pi}{2}+\\theta\\right)=\\cos\\theta$에 의하여\n$$\\begin{aligned}\n\\sin\\left(\\frac{\\pi}{2} + \\frac{\\pi}{6}\\right) &= \\cos\\frac{\\pi}{6} \\\\\n&= \\frac{\\sqrt{3}}{2}\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각의 삼각함수 값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 공식과 특수각의 삼각비만으로 완결되는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{\\pi}{2}+\\theta$ 공식 1회 적용 후 특수각 값을 바로 읽는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "각 변환 공식 $\\sin(\\frac{\\pi}{2}+\\theta)=\\cos\\theta$를 적용해 $\\cos\\frac{\\pi}{6}$의 값을 구한다.",
    "decisiveStep": "$\\sin\\left(\\frac{\\pi}{2}+\\frac{\\pi}{6}\\right)=\\cos\\frac{\\pi}{6}=\\frac{\\sqrt{3}}{2}$로 변환하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-033은 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\sin\\left(\\frac{\\pi}{2}+\\frac{\\pi}{6}\\right)"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "삼각함수의성질",
            "src": "solution",
            "quote": "\\cos\\frac{\\pi}{6}=\\frac{\\sqrt{3}}{2}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03"
    ],
    "content": "방정식 $5^{x-2} = 625$의 해는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$625 = 5^4$이므로 주어진 방정식은 다음과 같다.\n$$\\begin{aligned}\n5^{x-2} &= 5^4 \\\\\nx - 2 &= 4 \\\\\nx &= 6\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "간단한 지수방정식의 해를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑을 $5$로 통일하여 지수를 비교하는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 통일하면 일차방정식 하나로 즉시 해가 나오는 기본 지수방정식 문항이다.",
    "level": "하",
    "primaryMethod": "우변 $625$를 $5^4$으로 고쳐 밑을 $5$로 통일한 뒤 지수 등식 $x-2=4$를 푼다.",
    "decisiveStep": "$5^{x-2}=5^4$에서 $x-2=4$를 얻어 $x=6$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-015는 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "5^{x-2}=625"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "5^{x-2}=5^4"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-015의 subUnitKey가 null로 미지정됨"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\log_5 27 \\times \\log_3 25$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$9$"
    ],
    "answer": "④",
    "solution": "밑의 변환 공식과 로그의 성질에 의하여\n$$\\begin{aligned}\n\\log_5 27 \\times \\log_3 25 &= \\log_5 3^3 \\times \\log_3 5^2 \\\\\n&= 3\\log_5 3 \\times 2\\log_3 5 \\\\\n&= 6 \\cdot \\frac{\\log 3}{\\log 5} \\cdot \\frac{\\log 5}{\\log 3} \\\\\n&= 6\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 곱을 계산하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 성질과 밑변환 공식만으로 완결되는 순수 수식 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 거듭제곱 성질과 밑변환을 한 번씩 결합해 약분하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "진수를 거듭제곱 $3^3$, $5^2$으로 정리한 뒤 밑의 변환 공식으로 $\\log_5 3 \\cdot \\log_3 5=1$을 약분한다.",
    "decisiveStep": "$3\\log_5 3 \\times 2\\log_3 5 = 6$을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-010은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_5 27 \\times \\log_3 25"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "밑변환",
            "src": "solution",
            "quote": "\\frac{\\log 3}{\\log 5}\\cdot\\frac{\\log 5}{\\log 3}=1"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "아래 그림과 같이 반지름의 길이가 $6$, 중심각의 크기가 $60^\\circ$인 부채꼴의 넓이는?",
    "choices": [
      "$6\\pi$",
      "$8\\pi$",
      "$9\\pi$",
      "$12\\pi$",
      "$18\\pi$"
    ],
    "answer": "①",
    "solution": "중심각 $60^\\circ$를 호도법으로 나타내면 $\\theta = 60^\\circ = \\dfrac{\\pi}{3}$이다.\n반지름의 길이가 $r = 6$이므로 부채꼴의 넓이 $S$는 다음과 같다.\n$$\\begin{aligned}\nS &= \\frac{1}{2}r^2\\theta \\\\\n&= \\frac{1}{2} \\times 6^2 \\times \\frac{\\pi}{3} \\\\\n&= 18 \\times \\frac{\\pi}{3} \\\\\n&= 6\\pi\n\\end{aligned}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "부채꼴 호 및 중심각·반지름 라벨 평면도형 작도(PLANE_FIGURE_v1 호 강조 및 각도 표식)",
      "spec": "꼭짓점 O를 중심으로 반지름 OA=6(수평 오른쪽), OB=6(OA에서 반시계 방향 60도)인 부채꼴 OAB를 그린다. 선분 OA 위에 길이 라벨 6, 각 AOB에 60° 각도 표식을 표시하고 호 AB를 그린다. 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 환산 후 부채꼴 넓이 공식 $S=\\frac{1}{2}r^2\\theta$에 대입하는 계산 풀이이므로 추가 그림이 불필요하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법 각도를 호도법으로 고친 뒤 부채꼴 넓이 공식을 1회 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "중심각 $60^\\circ$를 호도법 $\\frac{\\pi}{3}$로 바꾼 뒤 부채꼴 넓이 공식 $S=\\frac{1}{2}r^2\\theta$에 $r=6$을 대입한다.",
    "decisiveStep": "$\\theta=\\frac{\\pi}{3}$으로 환산해 $S=\\frac{1}{2}\\times 36\\times \\frac{\\pi}{3}=6\\pi$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-030은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름의 길이가 6, 중심각의 크기가 60^\\circ인 부채꼴"
          },
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 6"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "부채꼴의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "호도법",
            "src": "solution",
            "quote": "\\theta = \\frac{\\pi}{3}"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "S = \\frac{1}{2}r^2\\theta"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q07-problem.svg",
    "imageAlt": "두 반지름과 그 끝을 잇는 원호로 이루어진 부채꼴의 중심각 60도와 반지름 6을 보여 준다. 넓이는 표시하지 않는다."
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03"
    ],
    "content": "함수 $y = 2^x$의 그래프를 $x$축 방향으로 $a$만큼, $y$축 방향으로 $b$만큼 평행이동한 그래프가 점 $(1,\\ 11)$을 지나고 점근선이 직선 $y = 3$일 때, $ab$의 값은?",
    "choices": [
      "$-12$",
      "$-9$",
      "$-6$",
      "$-3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$y = 2^x$의 그래프를 $x$축 방향으로 $a$만큼, $y$축 방향으로 $b$만큼 평행이동한 함수의 식은\n$$y = 2^{x-a} + b$$\n이 그래프의 점근선이 $y = 3$이므로 $b = 3$이다.\n또한 점 $(1,\\ 11)$을 지나므로 대입하면\n$$\\begin{aligned}\n11 &= 2^{1-a} + 3 \\\\\n2^{1-a} &= 8 = 2^3 \\\\\n1 - a &= 3 \\\\\na &= -2\n\\end{aligned}$$\n따라서 $ab = (-2) \\times 3 = -6$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 평행이동 식에서 미정계수를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선과 한 점의 좌표를 대입해 $a, b$를 구하는 순수 대수 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식 작성, 점근선 해석, 함숫값 대입을 순차적으로 연결하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동한 식 $y=2^{x-a}+b$에서 점근선 $y=3$으로 $b=3$을 정하고, 점 $(1, 11)$을 대입해 $a=-2$를 구한다.",
    "decisiveStep": "$2^{1-a}+3=11$에서 $1-a=3$, 즉 $a=-2$를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-014는 MISSING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 2^x"
          },
          {
            "term": "점근선",
            "src": "stem",
            "quote": "점근선이 직선 y = 3"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y = 2^{x-a} + b"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "점 (1, 11)을 지나고"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null로 미지정됨"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 2\\}$일 때, 함수 $y = 2^{x+2} - 5$의 최댓값을 $M_1$, 함수 $y = \\log_{\\frac{1}{2}}(2x+4) + 6$의 최댓값을 $M_2$라 하자. $M_1 + M_2$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "1) 함수 $y = 2^{x+2} - 5$는 밑이 $2 > 1$이므로 구간 $[-1,\\ 2]$에서 증가한다.\n따라서 최댓값 $M_1$은 $x = 2$일 때의 값이다.\n$$M_1 = 2^{2+2} - 5 = 16 - 5 = 11$$\n2) $-1 \\le x \\le 2$에서 $2x + 4 \\ge 2 > 0$이므로 진수 조건을 만족한다.\n함수 $y = \\log_{\\frac{1}{2}}(2x+4) + 6$은 밑이 $0 < \\dfrac{1}{2} < 1$이고 $2x+4$가 증가하므로 구간 $[-1,\\ 2]$에서 감소한다.\n따라서 최댓값 $M_2$는 $x = -1$일 때의 값이다.\n$$\\begin{aligned}\nM_2 &= \\log_{\\frac{1}{2}}(2(-1)+4) + 6 \\\\\n&= \\log_{\\frac{1}{2}} 2 + 6 \\\\\n&= -1 + 6 = 5\n\\end{aligned}$$\n따라서 $M_1 + M_2 = 11 + 5 = 16$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 지수함수와 로그함수의 최댓값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 크기에 따른 증가·감소 판정과 양 끝점 대입으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 증가와 로그함수의 감소를 각각 판별해 구간의 양 끝점을 대입하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "밑 $2>1$인 지수함수의 증가성과 밑 $\\frac{1}{2}<1$인 로그함수의 감소성을 이용해 각각 $x=2$, $x=-1$에서 최댓값 $M_1, M_2$를 구한다.",
    "decisiveStep": "$M_1=2^4-5=11$과 $M_2=\\log_{\\frac{1}{2}}2+6=5$를 구해 합 $16$을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-027은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y = 2^{x+2} - 5"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = \\log_{\\frac{1}{2}}(2x+4) + 6"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "M_1 + M_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "증가감소",
            "src": "solution",
            "quote": "구간 [-1, 2]에서 증가한다"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "-1 \\le x \\le 2"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q09-solution.svg",
    "solutionImageCaption": "같은 닫힌구간의 서로 반대쪽 끝에서 얻는 최대"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "오른쪽 그림은 함수 $y = \\sin x$의 그래프를 나타낸 것이다. $0 \\le x \\le 2\\pi$일 때, 방정식 $\\sin x = -\\dfrac{\\sqrt{3}}{2}$의 모든 해의 합은?",
    "choices": [
      "$3\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$2\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$\\pi$"
    ],
    "answer": "①",
    "solution": "주어진 구간 $0 \\le x \\le 2\\pi$에서 $\\sin x = -\\dfrac{\\sqrt{3}}{2}$을 만족하는 값은 제3사분면과 제4사분면의 각이다.\n$$\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$$\n이므로 $y = \\sin x$ 그래프의 $x = \\dfrac{3}{2}\\pi$에 대한 대칭성에 의하여\n$$\\begin{aligned}\nx_1 &= \\pi + \\frac{\\pi}{3} = \\frac{4}{3}\\pi, \\\\\nx_2 &= 2\\pi - \\frac{\\pi}{3} = \\frac{5}{3}\\pi\n\\end{aligned}$$\n따라서 모든 해의 합은 다음과 같다.\n$$\\frac{4}{3}\\pi + \\frac{5}{3}\\pi = 3\\pi$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "capability": "trigonometric-spike-v1",
      "graphPlan": {
        "family": "trigonometric",
        "function": "SIN",
        "coefficients": [
          "1",
          "1",
          "0"
        ],
        "phasePi": "0",
        "sourceDomain": {
          "kind": "INTERVAL_PI",
          "rangePi": [
            "0",
            "2"
          ],
          "states": [
            "CLOSED",
            "CLOSED"
          ]
        },
        "domain": [
          0,
          6.283185307179586
        ],
        "viewport": [
          -0.5,
          6.8,
          -1.5,
          1.5
        ],
        "referenceLines": [],
        "axisTickValues": {
          "x": [],
          "y": [
            -1,
            1
          ]
        }
      },
      "caption": "0<=x<=2π에서 함수 y=sin x의 그래프"
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "trigonometric-spike-v1 무리수 수평선 y=-√3/2 및 교점 라벨 지원",
      "spec": "0<=x<=2π에서 y=sin x의 그래프와 수평선 y=-√3/2을 함께 그리고, 두 교점 x=4π/3, 5π/3에서 x축으로 내린 점선과 대칭축 x=3π/2 점선을 표시한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 특수각에 대한 삼각방정식의 두 해를 그래프 대칭성으로 구해 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$0\\le x\\le 2\\pi$에서 $y=\\sin x$ 그래프의 대칭성을 이용해 $\\sin x=-\\frac{\\sqrt{3}}{2}$의 두 해 $\\frac{4}{3}\\pi, \\frac{5}{3}\\pi$를 구하고 합한다.",
    "decisiveStep": "두 해 $x_1=\\frac{4}{3}\\pi$, $x_2=\\frac{5}{3}\\pi$의 합이 대칭축 $x=\\frac{3}{2}\\pi$의 $2$배인 $3\\pi$임을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-035는 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sin x = -\\frac{\\sqrt{3}}{2}"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 해의 합은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "x=\\frac{3}{2}\\pi에 대한 대칭성"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0 \\le x \\le 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q10-solution.svg",
    "solutionImageCaption": "한 주기 사인곡선의 음수 높이에서 두 교점"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "부등식 $2\\sin\\left(x-\\dfrac{\\pi}{4}\\right) > 1$의 해가 $\\alpha < x < \\beta$일 때, $\\beta - \\alpha$의 값은? (단, $0 \\le x \\le 2\\pi$)",
    "choices": [
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$"
    ],
    "answer": "⑤",
    "solution": "$t = x - \\dfrac{\\pi}{4}$로 치환하면 $0 \\le x \\le 2\\pi$에서 $-\\dfrac{\\pi}{4} \\le t \\le \\dfrac{7}{4}\\pi$이다.\n주어진 부등식은 $\\sin t > \\dfrac{1}{2}$이므로, $-\\dfrac{\\pi}{4} \\le t \\le \\dfrac{7}{4}\\pi$ 범위에서 해는 다음과 같다.\n$$\\begin{aligned}\n\\frac{\\pi}{6} < &\\; t < \\frac{5}{6}\\pi \\\\\n\\frac{\\pi}{6} < &\\; x - \\frac{\\pi}{4} < \\frac{5}{6}\\pi \\\\\n\\frac{5}{12}\\pi < &\\; x < \\frac{13}{12}\\pi\n\\end{aligned}$$\n따라서 $\\alpha = \\dfrac{5}{12}\\pi$, $\\beta = \\dfrac{13}{12}\\pi$이므로\n$$\\beta - \\alpha = \\frac{13}{12}\\pi - \\frac{5}{12}\\pi = \\frac{8}{12}\\pi = \\frac{2}{3}\\pi$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 삼각부등식의 해 구간 길이를 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "trigonometric-spike-v1",
      "graphPlan": {
        "family": "trigonometric",
        "function": "SIN",
        "coefficients": [
          "1",
          "1",
          "0"
        ],
        "phasePi": "0",
        "sourceDomain": {
          "kind": "INTERVAL_PI",
          "rangePi": [
            "-1/4",
            "7/4"
          ],
          "states": [
            "CLOSED",
            "CLOSED"
          ]
        },
        "domain": [
          -0.7853981633974483,
          5.497787143782138
        ],
        "viewport": [
          -1.2,
          6.0,
          -1.5,
          1.5
        ],
        "referenceLines": [
          {
            "id": "h1",
            "y": "1/2",
            "intersectionCount": 2
          }
        ],
        "axisTickValues": {
          "x": [],
          "y": [
            1
          ]
        }
      },
      "caption": "t=x-π/4 치환 후 -π/4<=t<=7π/4에서 y=sin t와 직선 y=1/2의 교점 t=π/6, 5π/6"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 이동된 구간에서 삼각부등식의 해를 구하고 양 끝의 차를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x-\\frac{\\pi}{4}$로 치환해 범위 $-\\frac{\\pi}{4}\\le t\\le \\frac{7}{4}\\pi$에서 $\\sin t>\\frac{1}{2}$의 해를 구한 뒤 구간의 폭 $\\beta-\\alpha$를 계산한다.",
    "decisiveStep": "$\\frac{\\pi}{6} < t < \\frac{5}{6}\\pi$에서 $x$의 범위 $\\frac{5}{12}\\pi < x < \\frac{13}{12}\\pi$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-036은 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "2\\sin\\left(x-\\frac{\\pi}{4}\\right) > 1"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\beta - \\alpha의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t = x - \\frac{\\pi}{4}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0 \\le x \\le 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q11-solution.svg",
    "solutionImageCaption": "이동한 사인곡선이 높이 1보다 위인 열린 구간"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "부등식 $2\\sin^2 x - 6\\cos x + a - 10 \\le 0$이 모든 실수 $x$에 대하여 성립하도록 하는 실수 $a$의 최댓값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$이므로 주어진 부등식을 정리하면 다음과 같다.\n$$\\begin{aligned}\n2(1 - \\cos^2 x) - 6\\cos x + a - 10 &\\le 0 \\\\\n-2\\cos^2 x - 6\\cos x + a - 8 &\\le 0 \\\\\na &\\le 2\\cos^2 x + 6\\cos x + 8\n\\end{aligned}$$\n$\\cos x = t$라 하면 모든 실수 $x$에 대하여 $-1 \\le t \\le 1$이다.\n$f(t) = 2t^2 + 6t + 8$이라 하면\n$$f(t) = 2\\left(t + \\frac{3}{2}\\right)^2 + \\frac{7}{2}$$\n대칭축 $t = -\\dfrac{3}{2}$이 구간 $[-1,\\ 1]$의 왼쪽에 있으므로 $f(t)$는 $-1 \\le t \\le 1$에서 증가한다.\n따라서 $f(t)$의 최솟값은 $t = -1$일 때\n$$f(-1) = 2(-1)^2 + 6(-1) + 8 = 4$$\n모든 실수 $x$에 대하여 성립하려면 $a \\le 4$이어야 하므로 실수 $a$의 최댓값은 $4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각부등식이 항상 성립할 미지수 $a$의 최댓값을 구하는 순수 수식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 후 제한된 범위 $[-1, 1]$에서 이차함수의 최솟값을 대칭축 비교로 구하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 제곱관계 변형, 치환 범위 제한, 제한 구간 이차함수 최솟값 판별이 결합된 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sin^2 x=1-\\cos^2 x$와 $t=\\cos x\\in[-1,1]$ 치환으로 $a\\le 2t^2+6t+8$로 고친 뒤 $[-1,1]$에서의 최솟값 $4$를 구한다.",
    "decisiveStep": "이차함수 $2(t+\\frac{3}{2})^2+\\frac{7}{2}$의 대칭축이 구간 $[-1, 1]$ 밖임을 확인해 $t=-1$에서 최솟값 $4$를 잡는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-035는 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "2\\sin^2 x - 6\\cos x + a - 10 \\le 0"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "실수 a의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "\\cos x = t"
          },
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "f(t)=2\\left(t+\\frac{3}{2}\\right)^2+\\frac{7}{2}"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 x에 대하여 성립"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q12-solution.svg",
    "solutionImageCaption": "t=cos x 범위에서 a가 넘지 말아야 할 최솟값"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$x > 1$인 실수 $x$에 대하여 $x$의 제곱근 중 음수인 것을 $f(x)$, $x$의 네제곱근 중 양수인 것을 $g(x)$라 하자. $(f \\circ g)(x)$의 값이 정수가 되도록 하는 $1$보다 큰 실수 $x$의 최솟값은?",
    "choices": [
      "$16$",
      "$32$",
      "$64$",
      "$128$",
      "$256$"
    ],
    "answer": "⑤",
    "solution": "$x > 1$이므로 $x$의 네제곱근 중 양수인 것은 $g(x) = x^{\\frac{1}{4}} > 1$이다.\n또 $g(x) > 0$의 제곱근 중 음수인 것이 $f(g(x))$이므로\n$$\\begin{aligned}\n(f \\circ g)(x) &= f(g(x)) \\\\\n&= -\\left(x^{\\frac{1}{4}}\\right)^{\\frac{1}{2}} \\\\\n&= -x^{\\frac{1}{8}}\n\\end{aligned}$$\n$x > 1$이므로 $x^{\\frac{1}{8}} > 1$이고, 따라서 $-x^{\\frac{1}{8}} < -1$이다.\n$(f \\circ g)(x)$가 정수가 되도록 하는 $-1$보다 작은 가장 큰 정수는 $-2$이므로\n$$\\begin{aligned}\n-x^{\\frac{1}{8}} &= -2 \\\\\nx^{\\frac{1}{8}} &= 2 \\\\\nx &= 2^8 = 256\n\\end{aligned}$$\n따라서 구하는 $x$의 최솟값은 $256$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근으로 정의된 합성함수의 값이 정수가 될 최소 조건을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수로 변환해 $-x^{1/8}<-1$의 정수 조건을 푸는 순수 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 제곱근과 양의 네제곱근의 정의를 합성함수로 연결하고 부등호 방향과 음의 정수 조건을 함께 따져야 한다.",
    "level": "중",
    "primaryMethod": "$g(x)=x^{1/4}$과 $f(t)=-t^{1/2}$을 합성해 $(f\\circ g)(x)=-x^{1/8}$을 얻고, $x>1$에서 가장 큰 음의 정수 $-2$에 대응하는 $x=2^8$을 구한다.",
    "decisiveStep": "$-x^{1/8} < -1$에서 최소의 $x>1$을 만드는 정수가 $-2$임을 파악해 $x=2^8=256$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-003은 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "x의 제곱근 중 음수인 것을 f(x)"
          },
          {
            "term": "합성함수",
            "src": "stem",
            "quote": "(f \\circ g)(x)"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "실수 x의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "지수법칙",
            "src": "solution",
            "quote": "-x^{\\frac{1}{8}}"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "값이 정수가 되도록"
          },
          {
            "term": "부등식",
            "src": "stem",
            "quote": "x > 1"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "기압고도계는 지면으로부터의 고도에 따라 대기압이 달라지는 현상을 이용하여 고도를 측정하는 기기이다. 해수면에서의 대기압을 $p_0\\text{ 기압}$, 측정하고자 하는 고도에서의 대기압을 $p\\text{ 기압}$이라 할 때, 기압고도계로 측정한 고도 $h\\text{ 미터}$는 다음과 같다.\n$$h = 45000\\left\\{1-\\left(\\dfrac{p}{p_0}\\right)^{0.2}\\right\\}$$\n측정하고자 하는 고도에서의 대기압이 해수면에서의 대기압의 $\\dfrac{1}{4}$배일 때, 기압고도계로 측정한 고도 $h\\text{ 미터}$는? (단, $\\log 2 = 0.30$, $\\log 7.58 = 0.88$로 계산한다.)",
    "choices": [
      "$10890$",
      "$10980$",
      "$11040$",
      "$11120$",
      "$11250$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{p}{p_0} = \\dfrac{1}{4}$이므로 $k = \\left(\\dfrac{1}{4}\\right)^{0.2}$이라 두고 양변에 상용로그를 취하면\n$$\\begin{aligned}\n\\log k &= 0.2 \\log\\frac{1}{4} \\\\\n&= 0.2 \\times (-2\\log 2) \\\\\n&= -0.4 \\times 0.30 \\\\\n&= -0.12 \\\\\n&= -1 + 0.88 \\\\\n&= \\log 10^{-1} + \\log 7.58 \\\\\n&= \\log 0.758\n\\end{aligned}$$\n따라서 $k = 0.758$이므로 구하는 고도 $h$는\n$$\\begin{aligned}\nh &= 45000(1 - 0.758) \\\\\n&= 45000 \\times 0.242 \\\\\n&= 10890\n\\end{aligned}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실생활 지수식에서 상용로그를 이용해 값을 계산하는 문장제이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 지표·가수 분해와 산술 계산으로 완결되는 순수 수식 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 상용로그값 $-0.12$를 $-1+0.88$로 고쳐 진수를 역산하는 실생활 응용 문항이다.",
    "level": "중",
    "primaryMethod": "$k=(1/4)^{0.2}$에 상용로그를 취해 $\\log k=-0.12=-1+0.88=\\log 0.758$로 $k$를 구한 뒤 고도 식에 대입한다.",
    "decisiveStep": "$-0.12 = -1 + 0.88 = \\log(0.758)$로 정수 부분과 소수 부분을 분리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-011은 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "함수식",
            "src": "stem",
            "quote": "h = 45000\\left\\{1-\\left(\\frac{p}{p_0}\\right)^{0.2}\\right\\}"
          },
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "\\log 2 = 0.30, \\log 7.58 = 0.88"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "고도 h미터는?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log k = -1 + 0.88 = \\log 0.758"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "대기압이 해수면에서의 대기압의 \\frac{1}{4}배"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "함수 $y=a\\cos(bx+c)+d$의 최댓값은 $7$, 최솟값은 $-1$이며, 서로 이웃한 두 최댓점의 $x$좌표는 $\\dfrac{\\pi}{6}$과 $\\dfrac{5\\pi}{6}$이다. $abcd$의 값은? (단, $a>0$, $b>0$, $-\\pi<c<0$, $d>0$)",
    "choices": [
      "$-24\\pi$",
      "$-22\\pi$",
      "$-20\\pi$",
      "$-18\\pi$",
      "$-16\\pi$"
    ],
    "answer": "④",
    "solution": "그래프에서 함수의 최댓값은 $7$, 최솟값은 $-1$이고 $a > 0$이므로\n$$\\begin{aligned}\na + d &= 7, \\\\\n-a + d &= -1\n\\end{aligned}$$\n두 식을 연립하여 풀면 $a = 4$, $d = 3$이다.\n이웃한 두 최댓값의 $x$좌표가 각각 $\\dfrac{\\pi}{6}$과 $\\dfrac{5}{6}\\pi$이므로 주기 $T$는\n$$T = \\frac{5}{6}\\pi - \\frac{\\pi}{6} = \\frac{2}{3}\\pi$$\n$b > 0$이므로 $\\dfrac{2\\pi}{b} = \\dfrac{2}{3}\\pi$에서 $b = 3$이다.\n$x = \\dfrac{\\pi}{6}$에서 최댓값을 가지므로 $\\cos\\left(3\\cdot\\dfrac{\\pi}{6}+c\\right) = 1$이어야 하고, $-\\pi < c < 0$이므로\n$$3\\left(\\frac{\\pi}{6}\\right) + c = 0 \\implies c = -\\frac{\\pi}{2}$$\n따라서 구하는 값은\n$$abcd = 4 \\times 3 \\times \\left(-\\frac{\\pi}{2}\\right) \\times 3 = -18\\pi$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "trigonometric-spike-v1 일반 위상 이동(phasePi != 0) 및 최댓값·최솟값 점선·좌표 라벨 지원",
      "spec": "함수 y=4cos(3x-π/2)+3의 그래프를 -π/6<=x<=π 구간에서 그린다. 최댓값 y=7(점선)과 만나는 두 점 x=π/6, x=5π/6에 점과 x좌표 점선·라벨을 표시하고, 최솟값 y=-1(점선) 및 y축 최댓값/최솟값 눈금 7, -1을 표기한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "trigonometric-spike-v1 일반 위상 이동(phasePi != 0) 및 한 주기 화살표 표기 지원",
      "spec": "발문 그래프 위에 주기 T=5π/6-π/6=2π/3 구간 표시와 진폭 a=4, 중심선 y=3(점선)을 함께 표시한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 그래프에서 진폭·중심선·주기·위상 이동 네 미정계수를 차례로 역추적하는 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 최댓값 $7$·최솟값 $-1$로 $a=4, d=3$을, 두 최댓값 간격으로 주기 $\\frac{2}{3}\\pi$와 $b=3$을, $x=\\frac{\\pi}{6}$ 최댓값 조건으로 $c=-\\frac{\\pi}{2}$를 결정한다.",
    "decisiveStep": "$b(\\frac{\\pi}{6})+c=0$과 $-\\pi < c < 0$ 조건에서 $c=-\\frac{\\pi}{2}$를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-040은 MISSING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y = a\\cos(bx+c)+d"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "T = \\frac{5}{6}\\pi - \\frac{\\pi}{6} = \\frac{2}{3}\\pi"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "abcd의 값은?"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "3\\left(\\frac{\\pi}{6}\\right) + c = 0"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "a > 0, b > 0, -\\pi < c < 0, d > 0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q15-solution.svg",
    "solutionImageCaption": "두 최대점 사이의 주기와 위아래 범위로부터 중간선을 읽음"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "오른쪽 그림과 같이 반지름의 길이가 $9$이고 중심각의 크기가 $\\dfrac{\\pi}{6}$인 부채꼴 $\\mathrm{OAB}$가 있다. 선분 $\\mathrm{OA}$ 위의 점 $\\mathrm{P}$에 대하여 선분 $\\mathrm{PA}$를 지름으로 하고 선분 $\\mathrm{OB}$에 접하는 반원을 $C$라 할 때, 부채꼴 $\\mathrm{OAB}$의 넓이를 $S_1$, 반원 $C$의 넓이를 $S_2$라 하자. $S_1 + S_2$의 값은?",
    "choices": [
      "$\\dfrac{43}{4}\\pi$",
      "$\\dfrac{45}{4}\\pi$",
      "$\\dfrac{47}{4}\\pi$",
      "$12\\pi$",
      "$\\dfrac{49}{4}\\pi$"
    ],
    "answer": "②",
    "solution": "반원 $C$의 중심을 $\\mathrm{M}$, 반지름의 길이를 $r$이라 하고, 반원 $C$가 선분 $\\mathrm{OB}$와 접하는 점을 $\\mathrm{H}$라 하자.\n$\\mathrm{M}$은 지름 $\\mathrm{PA}$의 중점이므로 $\\overline{\\mathrm{MA}} = r$이고,\n$$\\overline{\\mathrm{OM}} = \\overline{\\mathrm{OA}} - \\overline{\\mathrm{MA}} = 9 - r$$\n직각삼각형 $\\mathrm{OMH}$에서 $\\angle\\mathrm{MOH} = \\dfrac{\\pi}{6}$이고 $\\overline{\\mathrm{MH}} = r$이므로\n$$\\begin{aligned}\n\\sin\\frac{\\pi}{6} &= \\frac{\\overline{\\mathrm{MH}}}{\\overline{\\mathrm{OM}}} \\\\\n\\frac{1}{2} &= \\frac{r}{9 - r} \\\\\n9 - r &= 2r \\\\\n3r &= 9 \\implies r = 3\n\\end{aligned}$$\n따라서 부채꼴 $\\mathrm{OAB}$의 넓이 $S_1$과 반원 $C$의 넓이 $S_2$는\n$$\\begin{aligned}\nS_1 &= \\frac{1}{2} \\times 9^2 \\times \\frac{\\pi}{6} = \\frac{27}{4}\\pi, \\\\\nS_2 &= \\frac{1}{2} \\times \\pi \\times 3^2 = \\frac{9}{2}\\pi = \\frac{18}{4}\\pi\n\\end{aligned}$$\n그러므로 $S_1 + S_2 = \\dfrac{27}{4}\\pi + \\dfrac{18}{4}\\pi = \\dfrac{45}{4}\\pi$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "부채꼴 호와 내접 반원·접선 조합 작도(PLANE_FIGURE_v1 반원 및 호)",
      "spec": "O(0,0), A(9,0), B(9cos(π/6), 9sin(π/6))로 부채꼴 OAB를 그리고, 선분 OA 위의 점 P(3,0)에 대해 선분 PA를 지름으로 하며 선분 OB에 접하는 위쪽 반원 C를 그린다. 중심각 π/6 표식과 OA=9 길이를 표기하며 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "부채꼴 내접 반원의 중심 M과 접점 H 수선·직각표식 작도",
      "spec": "발문 도형에 지름 PA의 중점 M(6,0)과 선분 OB 위의 접점 H를 표시하고, 수선 MH(보조선)와 각 OHM 직각표식, 길이 OM=9-r 및 MH=r을 표기한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점에서의 수직 조건으로 직각삼각형을 만들어 반원 반지름 $r$을 구한 뒤 두 넓이를 합하는 복합 기하 문항이다.",
    "level": "중",
    "primaryMethod": "반원의 중심 $\\mathrm{M}$에서 $\\mathrm{OB}$에 내린 수선의 길이가 반지름 $r$임을 이용해 $\\sin\\frac{\\pi}{6}=\\frac{r}{9-r}$로 $r=3$을 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{OM}}=9-r$과 접선 수직 조건 $\\overline{\\mathrm{MH}}=r$에서 $\\frac{r}{9-r}=\\frac{1}{2}$을 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-030은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름의 길이가 9이고 중심각의 크기가 \\frac{\\pi}{6}인 부채꼴"
          },
          {
            "term": "반원",
            "src": "stem",
            "quote": "선분 OB에 접하는 반원을 C"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "S_1 + S_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "\\sin\\frac{\\pi}{6} = \\frac{r}{9-r}"
          },
          {
            "term": "넓이",
            "src": "solution",
            "quote": "S_1 = \\frac{1}{2}\\times 9^2\\times \\frac{\\pi}{6}"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q16-problem.svg",
    "imageAlt": "부채꼴의 두 반지름과 π/6 각, OA=9를 표시한다. OA 위의 P에서 A까지를 지름으로 하는 위쪽 반원은 OB에 접한다. 반원의 반지름이나 접점에 대한 수선은 표시하지 않는다.",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q16-solution.svg",
    "solutionImageCaption": "접점의 수선 MH를 포함해 반원의 반지름 계산"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$n$이 자연수일 때, $0 \\le x \\le 2n\\pi$에서 방정식 $\\cos(nx) = \\dfrac{\\sqrt{2}}{2}$를 만족하는 해의 개수를 $f(n)$이라 하자. 이때 $f(n) \\le 300$을 만족하는 자연수 $n$의 최댓값은?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$nx = t$라 하면 $0 \\le x \\le 2n\\pi$에서 $0 \\le t \\le 2n^2\\pi$이다.\n주어진 방정식은 $\\cos t = \\dfrac{\\sqrt{2}}{2}$이고, 구간 $[2k\\pi,\\ 2(k+1)\\pi)$ ($k=0,\\ 1,\\ \\cdots,\\ n^2-1$)마다 해는 $t = 2k\\pi + \\dfrac{\\pi}{4}$, $2k\\pi + \\dfrac{7}{4}\\pi$의 $2$개씩 존재한다.\n구간의 오른쪽 끝점 $t = 2n^2\\pi$에서는 $\\cos(2n^2\\pi) = 1 \\neq \\dfrac{\\sqrt{2}}{2}$이므로 해가 아니다.\n따라서 $0 \\le t \\le 2n^2\\pi$에서 해의 개수는\n$$f(n) = 2n^2$$\n$f(n) \\le 300$에서\n$$2n^2 \\le 300 \\implies n^2 \\le 150$$\n$12^2 = 144 \\le 150 < 169 = 13^2$이므로 자연수 $n$의 최댓값은 $12$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기 구간 내 삼각방정식 실근 개수를 일반항으로 구해 부등식을 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$t=nx$ 치환 후 한 주기당 실근 수 $2$개와 총 주기 수 $n^2$의 곱 $f(n)=2n^2$을 유도하는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각속도 $n$과 구간 끝 $2n\\pi$가 동시에 변해 주기 개수가 $n^2$이 됨을 놓치지 않아야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=nx$로 치환해 구간 $[0, 2n^2\\pi]$에 $n^2$개의 주기가 포함됨을 확인하고 $f(n)=2n^2\\le 300$을 만족하는 최대 자연수 $n$을 구한다.",
    "decisiveStep": "$0\\le t\\le 2n^2\\pi$에 $n^2$개의 주기가 들어가므로 $f(n)=2n^2$이 됨을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-036은 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "최대최소",
      "slots": {
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\cos(nx) = \\frac{\\sqrt{2}}{2}"
          },
          {
            "term": "자연수",
            "src": "stem",
            "quote": "n이 자연수"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "자연수 n의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "nx = t"
          },
          {
            "term": "주기",
            "src": "solution",
            "quote": "f(n) = 2n^2"
          }
        ],
        "condition": [
          {
            "term": "원소의개수",
            "src": "stem",
            "quote": "f(n) \\le 300"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q17-solution.svg",
    "solutionImageCaption": "한 주기 안에서 교점 두 개이고 주기 경계는 해가 아님"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "아래 그림과 같이 두 함수 $f(x)=2^x-1$, $g(x)=\\log_2(x+1)$의 그래프가 $x$축과 만나는 공통점을 $\\mathrm{A}$라 하자. 두 그래프의 공통점 중 $x$좌표가 $1$인 점을 $\\mathrm{D}$라 하고, 점 $\\mathrm{B}$는 $y=f(x)$ 위에서 $x$좌표가 $2$인 점, 점 $\\mathrm{C}$는 $y=g(x)$ 위에서 $y$좌표가 $3$인 점이라 하자. 삼각형 $\\mathrm{ADC}$의 넓이를 $S_1$, 삼각형 $\\mathrm{DBC}$의 넓이를 $S_2$라 할 때, $S_1+S_2$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "네 점 $\\mathrm{A}, \\mathrm{D}, \\mathrm{B}, \\mathrm{C}$의 좌표를 각각 구하면 다음과 같다.\n$$\\begin{aligned}\n& f(0)=0,\\ g(0)=0 \\implies \\mathrm{A}(0,\\ 0) \\\\\n& f(1)=1,\\ g(1)=1 \\implies \\mathrm{D}(1,\\ 1) \\\\\n& f(2)=2^2-1=3 \\implies \\mathrm{B}(2,\\ 3) \\\\\n& \\log_2(x+1)=3 \\implies x+1=8 \\implies x=7 \\implies \\mathrm{C}(7,\\ 3)\n\\end{aligned}$$\n1) $\\triangle\\mathrm{ADC}$의 넓이 $S_1$은 $\\overrightarrow{\\mathrm{AD}}=(1,\\ 1)$, $\\overrightarrow{\\mathrm{AC}}=(7,\\ 3)$이므로\n$$S_1 = \\frac{1}{2}|1\\cdot 3 - 1\\cdot 7| = \\frac{1}{2}|-4| = 2$$\n2) $\\triangle\\mathrm{DBC}$에서 두 점 $\\mathrm{B}(2,\\ 3)$, $\\mathrm{C}(7,\\ 3)$의 $y$좌표가 같으므로 밑변 $\\overline{\\mathrm{BC}} = 7 - 2 = 5$, 높이 $h = 3 - 1 = 2$이다.\n$$S_2 = \\frac{1}{2} \\times 5 \\times 2 = 5$$\n따라서 $S_1 + S_2 = 2 + 5 = 7$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수함수 y=2^x-1과 로그함수 y=log_2(x+1) 곡선 및 사각형·삼각형 분할 선분 작도",
      "spec": "좌표평면 위에 y=2^x-1과 y=log_2(x+1)의 그래프를 그리고, 두 교점 A(0,0), D(1,1)과 B(2,3), C(7,3)을 찍은 뒤 선분 AD, AC, DC, DB, BC를 잇는다. 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "지수·로그 그래프 위 점 좌표 라벨 및 수평선 BC 높이 보조선 작도",
      "spec": "발문 그래프의 각 꼭짓점에 좌표 A(0,0), D(1,1), B(2,3), C(7,3)을 표시하고, 선분 BC의 길이 5와 D에서 BC에 내린 수선(높이 2)을 점선으로 표기한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 함수식에서 네 점의 좌표를 모두 역산한 뒤 두 삼각형 넓이를 각각 구해 합산하는 다단계 문항이다.",
    "level": "상",
    "primaryMethod": "지수함수·로그함수 위의 네 점 $\\mathrm{A}(0,0), \\mathrm{D}(1,1), \\mathrm{B}(2,3), \\mathrm{C}(7,3)$의 좌표를 구한 뒤 두 삼각형 $\\mathrm{ADC}, \\mathrm{DBC}$의 넓이를 각각 계산한다.",
    "decisiveStep": "$\\mathrm{B}(2,3)$과 $\\mathrm{C}(7,3)$의 $y$좌표가 같음을 파악해 $S_2=5$를 구하고 $S_1=2$와 합하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-028은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "f(x)=2^x-1"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "g(x)=\\log_2(x+1)"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "S_1+S_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각형넓이공식",
            "src": "solution",
            "quote": "S_1 = \\frac{1}{2}|1\\cdot 3 - 1\\cdot 7| = 2"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 그래프의 공통점 중 x좌표가 1인 점"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q18-problem.svg",
    "imageAlt": "두 곡선은 원점 A와 x좌표가 1인 D에서 만난다. 지수곡선에서 x=2인 점 B와 로그곡선에서 y=3인 점 C를 각각 표시한다. 두 삼각형 ADC, DBC의 경계는 그리되 계산해야 할 좌표, 밑변 길이, 높이, 넓이를 쓰지 않는다.",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q18-solution.svg",
    "solutionImageCaption": "B와 C의 같은 높이에서 밑변 5와 삼각형 DBC의 높이 2"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "[서·논술형 1] 부등식 $\\log_3(x-1) - \\log_3\\left(\\dfrac{1}{2}x-1\\right) - 1 > 0$의 해가 $\\alpha < x < \\beta$일 때, $\\alpha\\beta$의 값을 풀이과정과 함께 상세하게 서술하시오.",
    "choices": [],
    "answer": "8",
    "solution": "1) 먼저 진수 조건을 구하면\n$$\\begin{aligned}\nx - 1 > 0 \\;\\text{이고}\\; \\frac{1}{2}x - 1 > 0 &\\implies x > 1 \\;\\text{이고}\\; x > 2 \\\\\n&\\implies x > 2 \\quad \\cdots \\text{㉠}\n\\end{aligned}$$\n2) 주어진 부등식을 이항하여 정리하면\n$$\\begin{aligned}\n\\log_3(x-1) &> \\log_3\\left(\\frac{1}{2}x-1\\right) + 1 \\\\\n\\log_3(x-1) &> \\log_3\\left\\{3\\left(\\frac{1}{2}x-1\\right)\\right\\}\n\\end{aligned}$$\n밑이 $3 > 1$이므로 부등호의 방향이 유지된다.\n$$\\begin{aligned}\nx - 1 &> \\frac{3}{2}x - 3 \\\\\n\\frac{1}{2}x &< 2 \\\\\nx &< 4 \\quad \\cdots \\text{㉡}\n\\end{aligned}$$\n㉠, ㉡의 공통 범위는 $2 < x < 4$이므로 $\\alpha = 2$, $\\beta = 4$이다.\n따라서 $\\alpha\\beta = 2 \\times 4 = 8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그부등식의 해 구간을 구하는 순수 수식 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 밑 $3>1$ 단조성을 연립하여 일차부등식을 푸는 순수 대수 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건 누락 시 하한 $\\alpha=2$를 찾지 못하므로 정의역 조건과 부등식 풀이를 모두 정확히 서술해야 한다.",
    "level": "중",
    "primaryMethod": "진수 조건 $x>2$를 먼저 구하고, 우변의 $1$을 $\\log_3 3$으로 합쳐 밑 $3>1$에 의해 $x-1>\\frac{3}{2}x-3$을 푼다.",
    "decisiveStep": "진수 조건 $x>2$와 부등식 해 $x<4$의 교집합으로 $2<x<4$를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-025는 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_3(x-1) - \\log_3\\left(\\frac{1}{2}x-1\\right) - 1 > 0"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\alpha\\beta의 값"
          }
        ],
        "method": [
          {
            "term": "진수조건",
            "src": "solution",
            "quote": "x - 1 > 0 \\text{이고} \\frac{1}{2}x - 1 > 0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q19-solution.svg",
    "solutionImageCaption": "진수 조건과 부등식 해의 열린 공통 범위"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "[서·논술형 2] 아래 그림과 같이 곡선 $y = -\\log_a x$ ($a > 1$)와 원 $C: \\left(x - \\dfrac{17}{8}\\right)^2 + y^2 = \\dfrac{241}{64}$이 만나는 서로 다른 두 점을 $\\mathrm{P}, \\mathrm{Q}$라 하자. 선분 $\\mathrm{PQ}$가 원 $C$의 지름일 때, $a$의 값을 풀이과정과 함께 상세하게 서술하시오.",
    "choices": [],
    "answer": "16",
    "solution": "원 $C$의 중심을 $\\mathrm{M}\\left(\\dfrac{17}{8},\\ 0\\right)$이라 하자. 선분 $\\mathrm{PQ}$가 원 $C$의 지름이므로 중심 $\\mathrm{M}$은 선분 $\\mathrm{PQ}$의 중점이다.\n그림에서 제1사분면 위의 교점을 $\\mathrm{P}(u,\\ v)$ ($0 < u < 1$, $v > 0$)라 하면 대칭성에 의하여 점 $\\mathrm{Q}$의 좌표는\n$$\\mathrm{Q}\\left(\\frac{17}{4} - u,\\ -v\\right)$$\n두 점 $\\mathrm{P}, \\mathrm{Q}$가 모두 곡선 $y = -\\log_a x$ 위의 점이므로\n$$v = -\\log_a u, \\qquad -v = -\\log_a\\left(\\frac{17}{4} - u\\right)$$\n두 식을 변변 더하면\n$$\\begin{aligned}\n0 &= -\\log_a u - \\log_a\\left(\\frac{17}{4} - u\\right) \\\\\n\\log_a\\left\\{u\\left(\\frac{17}{4} - u\\right)\\right\\} &= 0 \\\\\nu\\left(\\frac{17}{4} - u\\right) &= 1 \\\\\n4u^2 - 17u + 4 &= 0 \\\\\n(4u - 1)(u - 4) &= 0\n\\end{aligned}$$\n$0 < u < 1$이므로 $u = \\dfrac{1}{4}$이다.\n점 $\\mathrm{P}\\left(\\dfrac{1}{4},\\ v\\right)$가 원 $C$ 위의 점이므로 원의 방정식에 대입하면\n$$\\begin{aligned}\n\\left(\\frac{1}{4} - \\frac{17}{8}\\right)^2 + v^2 &= \\frac{241}{64} \\\\\n\\frac{225}{64} + v^2 &= \\frac{241}{64} \\\\\nv^2 &= \\frac{16}{64} = \\frac{1}{4}\n\\end{aligned}$$\n$v > 0$이므로 $v = \\dfrac{1}{2}$이다.\n따라서 $\\dfrac{1}{2} = -\\log_a\\dfrac{1}{4} = \\log_a 4$이므로 $a^{\\frac{1}{2}} = 4$, 즉 $a = 16$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "로그함수 y=-log_a(x) 곡선과 원의 교점 및 지름 선분 작도",
      "spec": "좌표평면 위에 중심이 (17/8, 0)이고 반지름이 √(241)/8인 원 C와 감소하는 로그곡선 y=-log_a(x) (a>1, (1,0) 통과)를 그리고, 두 교점 P(1/4, 1/2), Q(4, -1/2)와 지름 PQ를 선분으로 잇는다. 면 채움은 하지 않는다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "로그곡선과 원의 지름 중점 M(17/8, 0) 대칭 관계 점선 보조선 작도",
      "spec": "발문 도형에 지름 PQ의 중점 M(17/8, 0)과 두 점 P(1/4, 1/2), Q(4, -1/2)의 좌표를 표기하고, x축으로 내린 수선의 발 점선을 표시한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 지름 중점 대칭, 로그의 성질 $u(\\frac{17}{4}-u)=1$, 원 방정식 대입을 결합해 밑 $a$를 역산하는 상난도 문항이다.",
    "level": "상",
    "primaryMethod": "지름 $\\mathrm{PQ}$의 중점이 원의 중심 $(\\frac{17}{8}, 0)$임을 이용해 $\\mathrm{P}(u,v), \\mathrm{Q}(\\frac{17}{4}-u,-v)$를 로그식에 대입하여 $u(\\frac{17}{4}-u)=1$로 $u=\\frac{1}{4}$을 구한 뒤 원의 식에서 $v=\\frac{1}{2}$, $a=16$을 얻는다.",
    "decisiveStep": "중점 대칭으로 두 점의 $y$좌표 합이 $0$임을 이용해 $u(\\frac{17}{4}-u)=1$을 이끌어내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-028은 ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y = -\\log_a x"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "\\left(x - \\frac{17}{8}\\right)^2 + y^2 = \\frac{241}{64}"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a의 값"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "\\mathrm{Q}\\left(\\frac{17}{4}-u, -v\\right)"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "u\\left(\\frac{17}{4}-u\\right)=1"
          }
        ],
        "condition": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "선분 PQ가 원 C의 지름"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사2/q20-problem.svg",
    "imageAlt": "x>0에서 감소하는 로그곡선이 원 C와 P, Q에서 만난다. P는 x축 위, Q는 x축 아래에 있으며 PQ가 원의 지름으로 그려져 있다. 실제 원 방정식에 맞춘 그림이나 점 좌표나 로그의 밑 a는 표시하지 않는다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "[서·논술형 3] 두 자연수 $a, b$에 대하여 함수 $f(x) = \\cos(a\\pi x) + 2b$ ($0 \\le x \\le 1$)이 있다. 집합 $\\{x \\mid \\log_2 f(x)\\text{는 정수}\\}$의 원소의 개수가 $8$이 되도록 하는 서로 다른 모든 $a$의 값의 합을 풀이과정과 함께 상세하게 서술하시오.",
    "choices": [],
    "answer": "13",
    "solution": "$0 \\le x \\le 1$에서 $-1 \\le \\cos(a\\pi x) \\le 1$이므로 $f(x)$의 치역은\n$$2b - 1 \\le f(x) \\le 2b + 1$$\n$\\log_2 f(x)$가 정수가 되려면 $f(x) = 2^k$ ($k$는 정수)이어야 한다.\n$b$가 자연수이므로 $2b - 1 \\ge 1$이고, 구간 $[2b-1,\\ 2b+1]$의 길이는 $2$이다.\n1) $b = 1$일 때: $1 \\le f(x) \\le 3$이므로 가능한 $2^k$의 값은 $1$과 $2$이다.\n   - $f(x) = 1 \\iff \\cos(a\\pi x) = -1$: $0 \\le a\\pi x \\le a\\pi$에서 $a\\pi x = \\pi, 3\\pi, 5\\pi, \\cdots$이므로 해의 개수는 $\\left\\lfloor\\dfrac{a+1}{2}\\right\\rfloor$개이다.\n   - $f(x) = 2 \\iff \\cos(a\\pi x) = 0$: $0 \\le a\\pi x \\le a\\pi$에서 $a\\pi x = \\dfrac{\\pi}{2}, \\dfrac{3\\pi}{2}, \\cdots, \\dfrac{(2a-1)\\pi}{2}$이므로 해의 개수는 $a$개이다.\n   따라서 총 원소의 개수는 $a + \\left\\lfloor\\dfrac{a+1}{2}\\right\\rfloor = 8$이어야 한다.\n   $a = 5$일 때 $5 + 3 = 8$이고, $a \\le 4$이면 $7$ 이하, $a \\ge 6$이면 $9$ 이상이므로 $a = 5$만 성립한다.\n2) $b \\ge 2$일 때: 구간 $[2b-1,\\ 2b+1]$은 $2b-1 \\ge 3$인 연속한 두 홀수 사이의 길이 $2$인 구간이므로, $2$의 거듭제곱 $2^k$ ($k \\ge 2$)은 짝수 $2b$만 될 수 있다.\n   즉, $2b = 2^k$ ($b = 2^{k-1}$)일 때만 가능하고 이때 $f(x) = 2b \\iff \\cos(a\\pi x) = 0$이다.\n   $0 \\le x \\le 1$에서 $\\cos(a\\pi x) = 0$의 해의 개수는 $a$개이므로 $a = 8$이다.\n1), 2)에 의하여 조건을 만족하는 서로 다른 $a$의 값은 $5$와 $8$이므로 그 합은\n$$5 + 8 = 13$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 $a, b$ 조건하에 $\\log_2 f(x)$가 정수가 되는 해의 개수를 분류하는 순수 수식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$b=1$과 $b\\ge 2$ 경우 분리 및 $\\cos(a\\pi x)=0, -1$의 실근 개수 식으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B45",
    "difficultyReason": "로그의 정수 조건과 코사인 치역의 교집합을 자연수 $b$의 경우($b=1$ vs $b\\ge 2$)로 분류해 주기 개수를 세는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)\\in[2b-1,2b+1]$에서 가능한 $2^k$를 $b=1$($1,2$)과 $b\\ge 2$($2b=2^k$)로 분류해 $\\cos(a\\pi x)=0,-1$의 실근 개수를 세어 $a=5, 8$을 구한다.",
    "decisiveStep": "$b=1$일 때만 구간 $[2b-1, 2b+1]$에 $2$의 거듭제곱이 $2$개($1, 2$) 들어가 $a+\\lfloor\\frac{a+1}{2}\\rfloor=8$이 됨을 분리하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-036은 NO_ACTIVE_MAPPING 상태임"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "개수",
      "slots": {
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x) = \\cos(a\\pi x) + 2b"
          },
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 a, b"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 a의 값의 합"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "b=1일 때 / b\\ge 2일 때"
          },
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\cos(a\\pi x)=0"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "\\log_2 f(x)는 정수"
          }
        ]
      },
      "steps": []
    },
    "hold": ""
  }
];
