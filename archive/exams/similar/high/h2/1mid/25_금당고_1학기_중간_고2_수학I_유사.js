/* 25_금당고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "25_금당고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "25_금당고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "25_금당고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/25_금당고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100,
  "generatedAt": "2026-11-24",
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
    "courseKey": "수학I",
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
      "$120^\\circ = \\dfrac{2}{3}\\pi$",
      "$\\dfrac{5}{6}\\pi = 135^\\circ$",
      "$\\dfrac{\\pi}{3} = 60^\\circ$",
      "$-\\dfrac{\\pi}{4} = -45^\\circ$",
      "$\\dfrac{3}{2}\\pi = 270^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\begin{aligned} \\text{① } & 120^\\circ = 120 \\times \\frac{\\pi}{180} = \\frac{2}{3}\\pi \\text{ (참)} \\\\ \\text{② } & \\frac{5}{6}\\pi = \\frac{5}{6} \\times 180^\\circ = 150^\\circ \\neq 135^\\circ \\text{ (거짓)} \\\\ \\text{③ } & \\frac{\\pi}{3} = \\frac{180^\\circ}{3} = 60^\\circ \\text{ (참)} \\\\ \\text{④ } & -\\frac{\\pi}{4} = -\\frac{180^\\circ}{4} = -45^\\circ \\text{ (참)} \\\\ \\text{⑤ } & \\frac{3}{2}\\pi = \\frac{3}{2} \\times 180^\\circ = 270^\\circ \\text{ (참)} \\end{aligned}$ 따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법과 호도법 사이의 기본 단위 변환을 확인하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "$180^\\circ=\\pi$의 환산 비율을 5개 선지에 각각 적용해 잘못 변환된 등식을 찾는다.",
    "decisiveStep": "$\\frac{5}{6}\\pi=150^\\circ\\neq 135^\\circ$임을 계산해 ②를 가려낸다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-030은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "판별형",
      "slots": {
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
            "quote": "\\frac{5}{6}\\times 180^\\circ=150^\\circ"
          }
        ],
        "given": [
          {
            "term": "호도법",
            "src": "stem",
            "quote": "120^\\circ=\\frac{2}{3}\\pi"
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
    "courseKey": "수학I",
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
    "content": "$\\sqrt[3]{\\sqrt{729}}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$9$",
      "$27$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\sqrt[3]{\\sqrt{729}} &= \\sqrt[6]{3^6} = 3 \\end{aligned}$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 성질을 한 번 적용하는 단순 계산 문항이다.",
    "level": "하",
    "primaryMethod": "이중 근호를 $\\sqrt[3]{\\sqrt{a}}=\\sqrt[6]{a}$로 합치고 $729=3^6$을 대입한다.",
    "decisiveStep": "$729=3^6$을 소인수분해해 $\\sqrt[6]{3^6}=3$을 바로 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-001은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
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
            "quote": "\\sqrt[6]{3^6}=3"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "\\sqrt[3]{\\sqrt{729}}"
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
    "courseKey": "수학I",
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
    "content": "$3\\log_2 4 + \\log_3 27 - \\log_5 25$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$\\begin{aligned} 3\\log_2 4 + \\log_3 27 - \\log_5 25 &= 3\\log_2 2^2 + \\log_3 3^3 - \\log_5 5^2 \\\\ &= 3 \\times 2 + 3 - 2 = 7 \\end{aligned}$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 기본 정의 $\\log_a a^k=k$를 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "진수를 각각 밑의 거듭제곱으로 고쳐 로그의 기본 값을 계산한 뒤 사칙연산한다.",
    "decisiveStep": "$6+3-2=7$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-009은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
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
            "quote": "3\\log_2 2^2+\\log_3 3^3-\\log_5 5^2"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "3\\log_2 4+\\log_3 27-\\log_5 25"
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
    "courseKey": "수학I",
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
    "content": "$\\cos\\left(\\dfrac{\\pi}{2} + \\dfrac{\\pi}{6}\\right)$의 값은?",
    "choices": [
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$-\\dfrac{\\sqrt{2}}{2}$",
      "$0$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "$\\begin{aligned} \\cos\\left(\\frac{\\pi}{2} + \\frac{\\pi}{6}\\right) &= -\\sin\\frac{\\pi}{6} = -\\frac{1}{2} \\end{aligned}$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{\\pi}{2}+\\theta$ 꼴의 삼각함수 각 변환 공식을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "각 변환 공식 $\\cos(\\frac{\\pi}{2}+\\theta)=-\\sin\\theta$를 적용해 특수각 삼각함수 값을 구한다.",
    "decisiveStep": "제2사분면 부호 음수와 $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$을 결합해 $-\\frac{1}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-033은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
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
            "quote": "\\cos(\\frac{\\pi}{2}+\\frac{\\pi}{6})=-\\sin\\frac{\\pi}{6}"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "\\cos(\\frac{\\pi}{2}+\\frac{\\pi}{6})"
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
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "방정식 $3^{x-1} = 243$의 해는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$243 = 3^5$이므로 $$3^{x-1} = 3^5 \\implies x - 1 = 5 \\implies x = 6$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 통일해 일차방정식으로 바로 풀리는 기초 지수방정식 문항이다.",
    "level": "하",
    "primaryMethod": "우변 $243=3^5$으로 밑을 $3$으로 통일한 뒤 지수를 비교한다.",
    "decisiveStep": "$x-1=5$에서 $x=6$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-015은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "방정식의 해는?"
          }
        ],
        "method": [
          {
            "term": "지수방정식",
            "src": "solution",
            "quote": "3^{x-1}=3^5"
          }
        ],
        "given": [
          {
            "term": "지수방정식",
            "src": "stem",
            "quote": "3^{x-1}=243"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-015의 subUnitKey가 null임"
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
    "courseKey": "수학I",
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
    "content": "$\\log_3 16 \\times \\log_2 27$의 값은?",
    "choices": [
      "$6$",
      "$8$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$\\begin{aligned} \\log_3 16 \\times \\log_2 27 &= \\log_3 2^4 \\times \\log_2 3^3 \\\\ &= 4\\log_3 2 \\times 3\\log_2 3 \\\\ &= 12 \\times (\\log_3 2 \\times \\log_2 3) = 12 \\end{aligned}$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑변환에 의한 로그 역수 곱 성질을 적용하는 1단계 계산 문항이다.",
    "level": "하",
    "primaryMethod": "진수를 소인수분해해 계수를 앞으로 꺼낸 뒤 역수 관계 $\\log_3 2\\cdot\\log_2 3=1$을 적용한다.",
    "decisiveStep": "$4\\times 3=12$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-010은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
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
            "quote": "\\log_3 2\\times\\log_2 3=1"
          }
        ],
        "given": [
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_3 16\\times\\log_2 27"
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
    "courseKey": "수학I",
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
    "content": "아래 그림과 같이 반지름의 길이가 $4$, 중심각의 크기가 $45^\\circ$인 부채꼴의 넓이는?\n\n\n[그림]",
    "choices": [
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$",
      "$\\dfrac{3}{2}\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$2\\pi$"
    ],
    "answer": "⑤",
    "solution": "중심각의 크기를 호도법으로 나타내면 $45^\\circ = \\dfrac{\\pi}{4}$이다. 따라서 부채꼴의 넓이는 $$S = \\frac{1}{2}r^2\\theta = \\frac{1}{2} \\times 4^2 \\times \\frac{\\pi}{4} = 2\\pi$$ 이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "반지름과 중심각이 표시된 부채꼴 도형이 필요함",
      "target": "반지름의 길이가 4이고 중심각의 크기가 45^\\circ인 부채꼴 도형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴 넓이 공식 대입만으로 완결됨"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법 각을 호도법으로 고쳐 부채꼴 넓이 공식에 넣는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "중심각 $45^\\circ$를 호도법 $\\frac{\\pi}{4}$로 바꾼 뒤 부채꼴 넓이 공식 $\\frac{1}{2}r^2\\theta$에 대입한다.",
    "decisiveStep": "$\\frac{1}{2}\\times 16\\times\\frac{\\pi}{4}=2\\pi$를 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-030은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "부채꼴의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "S=\\frac{1}{2}r^2\\theta"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름의 길이가 4, 중심각의 크기가 45^\\circ"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q07-problem.svg",
    "imageAlt": "길이 4인 두 반지름이 45°를 이룬다. 두 반지름 끝이 한 원호로 연결된다."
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
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "함수 $y = 3^x$의 그래프를 $x$축 방향으로 $a$만큼, $y$축 방향으로 $b$만큼 평행이동한 그래프가 점 $(0,\\ 5)$를 지나고 점근선이 직선 $y = 2$일 때, $ab$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "평행이동한 그래프의 식은 $y = 3^{x-a} + b$이고 점근선은 직선 $y = b$이다. 점근선이 $y = 2$이므로 $b = 2$이다. 이 그래프가 점 $(0,\\ 5)$를 지나므로 $$5 = 3^{-a} + 2 \\implies 3^{-a} = 3 \\implies a = -1$$ 따라서 $ab = (-1) \\times 2 = -2$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 평행이동과 점근선 방정식 및 점 대입을 결합한 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동 식 $y=3^{x-a}+b$에서 점근선 $y=b$로 $b$를 구하고 지나는 점 $(0,5)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$b=2$와 $3^{-a}+2=5$에서 $a=-1$을 얻어 $ab=-2$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-014은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "ab의 값은?"
          }
        ],
        "method": [
          {
            "term": "점근선",
            "src": "solution",
            "quote": "y=b=2"
          },
          {
            "term": "평행이동",
            "src": "solution",
            "quote": "y=3^{x-a}+b"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=3^x"
          }
        ],
        "condition": [
          {
            "term": "점",
            "src": "stem",
            "quote": "(0, 5)를 지나고"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-014의 subUnitKey가 null임"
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
    "courseKey": "수학I",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "정의역이 $\\{x \\mid -1 \\le x \\le 2\\}$일 때, 함수 $y = 2^{x+1} - 3$의 최댓값을 $M_1$, 함수 $y = \\log_{\\frac{1}{2}}(2x+6) + 5$의 최댓값을 $M_2$라 하자. $M_1 + M_2$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$-1 \\le x \\le 2$에서:\n\n\n1. $y = 2^{x+1} - 3$은 밑이 $2 > 1$인 증가함수이므로 $x=2$일 때 최댓값을 갖는다. $$M_1 = 2^{2+1} - 3 = 8 - 3 = 5$$\n2. $y = \\log_{\\frac{1}{2}}(2x+6) + 5$는 밑이 $\\frac{1}{2} \\in (0, 1)$인 감소함수이므로 진수 $2x+6$이 최소인 $x=-1$일 때 최댓값을 갖는다. $$M_2 = \\log_{\\frac{1}{2}}(2(-1)+6) + 5 = \\log_{\\frac{1}{2}} 4 + 5 = -2 + 5 = 3$$ 따라서 $M_1 + M_2 = 5 + 3 = 8$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수(증가)와 로그함수(감소)의 단조성 방향을 구분해 최댓값을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "닫힌구간 $[-1,2]$에서 증가 지수함수는 오른쪽 끝점, 감소 로그함수는 왼쪽 끝점에서 최댓값을 가짐을 이용한다.",
    "decisiveStep": "$M_1=f(2)=5$와 $M_2=g(-1)=3$을 각각 구해 합 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-019은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "M_1+M_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "M_1=5, M_2=3"
          }
        ],
        "given": [
          {
            "term": "지수함수",
            "src": "stem",
            "quote": "y=2^{x+1}-3"
          },
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=\\log_{1/2}(2x+6)+5"
          }
        ],
        "condition": [
          {
            "term": "정의역",
            "src": "stem",
            "quote": "-1\\le x\\le 2"
          }
        ]
      },
      "steps": []
    },
    "hold": "high2-math1-algebra.json에서 H2-M1-RPM-019의 subUnitKey가 null임",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q09-solution.svg",
    "solutionImageCaption": "증가하는 지수함수는 오른쪽 끝 x=2, 감소하는 로그함수는 왼쪽 끝 x=−1에서 각각 최대이다."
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
    "courseKey": "수학I",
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
    "content": "오른쪽 그림은 함수 $y = \\cos x$의 그래프를 나타낸 것이다. $0 \\le x \\le 2\\pi$일 때, 방정식 $\\cos x = -\\dfrac{1}{2}$의 모든 해의 합은?\n\n\n[그림]",
    "choices": [
      "$\\pi$",
      "$\\dfrac{4}{3}\\pi$",
      "$2\\pi$",
      "$\\dfrac{8}{3}\\pi$",
      "$3\\pi$"
    ],
    "answer": "③",
    "solution": "$0 \\le x \\le 2\\pi$에서 곡선 $y = \\cos x$는 직선 $x = \\pi$에 대하여 대칭이다. 방정식 $\\cos x = -\\dfrac{1}{2}$의 두 실근은 $x = \\dfrac{2}{3}\\pi$, $x = \\dfrac{4}{3}\\pi$이므로 모든 해의 합은 $$\\frac{2}{3}\\pi + \\frac{4}{3}\\pi = 2\\pi$$ 이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "0 <= x <= 2pi 구간에서 y = cos x의 그래프와 y = -1/2의 교점을 나타내는 그림이 필요함",
      "target": "0 <= x <= 2pi 구간에서 코사인 곡선 y=cos x와 직선 y=-1/2가 두 점에서 만나는 모습을 나타낸 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭성 및 특수각 해 구하기로 완결됨"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 그래프의 선대칭성을 이용해 삼각방정식 모든 해의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$0\\le x\\le 2\\pi$에서 $y=\\cos x$의 그래프와 직선 $y=-\\frac{1}{2}$의 교점을 대칭성으로 구해 합산한다.",
    "decisiveStep": "직선 $x=\\pi$ 대칭에 의해 두 근의 합이 $2\\pi$임을 바로 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-035은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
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
            "quote": "x=\\pi 대칭"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\cos x=-\\frac{1}{2}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q10-problem.svg",
    "imageAlt": "0≤x≤2π에서 y=cos x의 그래프만 표시했다. 방정식의 수평선과 교점은 표시하지 않았다.",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q10-solution.svg",
    "solutionImageCaption": "x=π를 기준으로 두 교점이 대칭이다. 두 x좌표는 2π/3과 4π/3이다."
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
    "courseKey": "수학I",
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
    "content": "부등식 $2\\cos\\left(x - \\dfrac{\\pi}{6}\\right) < -\\sqrt{2}$의 해가 $\\alpha < x < \\beta$일 때, $\\beta - \\alpha$의 값은? (단, $0 \\le x \\le 2\\pi$)",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\pi$",
      "$\\dfrac{4}{3}\\pi$"
    ],
    "answer": "②",
    "solution": "$t = x - \\dfrac{\\pi}{6}$이라 하면 $0 \\le x \\le 2\\pi$에서 $-\\dfrac{\\pi}{6} \\le t \\le \\dfrac{11}{6}\\pi$이다. 주어진 부등식은 $\\cos t < -\\dfrac{\\sqrt{2}}{2}$이므로 이 범위에서 해는 $$\\frac{3}{4}\\pi < t < \\frac{5}{4}\\pi \\implies \\frac{3}{4}\\pi < x - \\frac{\\pi}{6} < \\frac{5}{4}\\pi$$ $$\\frac{11}{12}\\pi < x < \\frac{17}{12}\\pi$$ 따라서 $\\alpha = \\dfrac{11}{12}\\pi$, $\\beta = \\dfrac{17}{12}\\pi$이므로 $$\\beta - \\alpha = \\frac{17}{12}\\pi - \\frac{11}{12}\\pi = \\frac{\\pi}{2}$$ 이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 삼각부등식을 치환 범위와 함께 풀어 해 구간의 길이를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x-\\frac{\\pi}{6}$으로 치환해 범위 $[-\\frac{\\pi}{6}, \\frac{11}{6}\\pi]$에서 $\\cos t<-\\frac{\\sqrt{2}}{2}$를 푼다.",
    "decisiveStep": "$\\frac{3}{4}\\pi<t<\\frac{5}{4}\\pi$에서 $\\beta-\\alpha=\\frac{\\pi}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-036은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\beta-\\alpha의 값은?"
          }
        ],
        "method": [
          {
            "term": "삼각부등식",
            "src": "solution",
            "quote": "\\cos t<-\\frac{\\sqrt{2}}{2}"
          },
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=x-\\frac{\\pi}{6}"
          }
        ],
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "2\\cos(x-\\frac{\\pi}{6})<-\\sqrt{2}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 2\\pi"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q11-solution.svg",
    "solutionImageCaption": "곡선이 y=−√2 아래에 있는 x는 11π/12와 17π/12 사이이다. 두 경계점은 포함하지 않는다."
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
    "courseKey": "수학I",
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
    "content": "부등식 $2\\cos^2 x - 6\\sin x + a - 7 \\le 0$이 모든 실수 $x$에 대하여 성립하도록 하는 실수 $a$의 최댓값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$를 대입하고 $t = \\sin x$ ($-1 \\le t \\le 1$)이라 치환하면 $\\begin{aligned} 2(1 - t^2) - 6t + a - 7 &\\le 0 \\\\ -2t^2 - 6t - 5 + a &\\le 0 \\\\ a &\\le 2t^2 + 6t + 5 = 2\\left(t + \\frac{3}{2}\\right)^2 + \\frac{1}{2} \\end{aligned}$ $-1 \\le t \\le 1$에서 이차함수 $g(t) = 2t^2 + 6t + 5$는 축 $t = -\\dfrac{3}{2}$이 구간 왼쪽에 있으므로 $t = -1$일 때 최솟값 $$g(-1) = 2(1) + 6(-1) + 5 = 1$$ 을 갖는다. 따라서 모든 $t \\in [-1, 1]$에서 $a \\le g(t)$가 성립하려면 $a \\le 1$이어야 하므로 $a$의 최댓값은 $1$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 절대부등식을 치환 범위 $[-1,1]$에서의 이차함수 최솟값 문제로 바꾸는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$\\cos^2 x=1-\\sin^2 x$로 통일하고 $t=\\sin x\\in[-1,1]$로 치환해 이차함수의 최솟값보다 작거나 같음을 이용한다.",
    "decisiveStep": "축 $t=-\\frac{3}{2}$이 $[-1,1]$ 밖에 있으므로 경계 $t=-1$에서 최솟값 $g(-1)=1$이 됨을 확인한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-036은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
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
            "quote": "t=\\sin x\\in[-1,1]"
          },
          {
            "term": "삼각함수의상호관계",
            "src": "solution",
            "quote": "\\cos^2 x=1-\\sin^2 x"
          }
        ],
        "given": [
          {
            "term": "삼각부등식",
            "src": "stem",
            "quote": "2\\cos^2 x-6\\sin x+a-7\\le 0"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 x"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q12-solution.svg",
    "solutionImageCaption": "t∈[−1,1]에서 이차식은 증가하여 왼쪽 끝 t=−1의 값 1이 최소이다."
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
    "courseKey": "수학I",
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
    "content": "$x > 1$인 실수 $x$에 대하여 $x$의 제곱근 중 양수인 것을 $f(x)$, $x$의 다섯제곱근 중 실수인 것을 $g(x)$라 하자. $(f\\circ g)(x)$의 값이 정수가 되도록 하는 $1$보다 큰 실수 $x$의 최솟값은?",
    "choices": [
      "$512$",
      "$1024$",
      "$2048$",
      "$4096$",
      "$8192$"
    ],
    "answer": "②",
    "solution": "$x > 1$이므로 $x$의 다섯제곱근 중 실수인 것은 $g(x) = \\sqrt[5]{x} = x^{\\frac{1}{5}}$ ($>1$)이다. 또한 $g(x) > 0$이므로 $g(x)$의 제곱근 중 양수인 것은 $$(f\\circ g)(x) = f(g(x)) = \\sqrt{x^{\\frac{1}{5}}} = x^{\\frac{1}{10}}$$ $x > 1$이므로 $x^{\\frac{1}{10}} > 1$이고, 이 값이 정수가 되려면 $x^{\\frac{1}{10}} \\ge 2$여야 한다. 따라서 최솟값은 $x^{\\frac{1}{10}} = 2$, 즉 $x = 2^{10} = 1024$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 정의를 함수로 표현하고 합성함수가 정수가 되는 최소 조건을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$g(x)=x^{1/5}$와 $f(x)=x^{1/2}$을 합성해 $x^{1/10}$을 얻고 $x>1$ 조건에서 최소 정수 $2$가 되는 $x$를 구한다.",
    "decisiveStep": "$x^{1/10}>1$인 정수의 최솟값이 $2$이므로 $x=2^{10}=1024$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-002은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "실수 x의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "합성함수",
            "src": "solution",
            "quote": "(f\\circ g)(x)=x^{1/10}"
          }
        ],
        "given": [
          {
            "term": "거듭제곱근",
            "src": "stem",
            "quote": "x의 제곱근 중 양수, 다섯제곱근 중 실수"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "x>1"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수가 되도록"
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
    "courseKey": "수학I",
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
    "content": "기압고도계는 지면으로부터의 고도에 따라 대기압이 달라지는 현상을 이용하여 고도를 측정하는 기기이다. 해수면에서의 대기압을 $p_0\\text{ 기압}$, 측정하고자 하는 고도에서의 대기압을 $p\\text{ 기압}$이라 할 때, 기압고도계로 측정한 고도 $h\\text{ 미터}$는 다음과 같다. $$h = 50000\\left\\{1 - \\left(\\dfrac{p}{p_0}\\right)^{0.2}\\right\\}$$ 측정하고자 하는 고도에서의 대기압이 해수면에서의 대기압의 $\\dfrac{1}{4}$배일 때, 기압고도계로 측정한 고도 $h\\text{ 미터}$는? (단, $\\log 2 = 0.30$, $\\log 7.59 = 0.88$로 계산한다.)",
    "choices": [
      "$11750$",
      "$11850$",
      "$11950$",
      "$12050$",
      "$12150$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{p}{p_0} = \\dfrac{1}{4}$이므로 $t = \\left(\\dfrac{1}{4}\\right)^{0.2} = 2^{-0.4}$이라 두고 양변에 상용로그를 취하면 $\\begin{aligned} \\log t &= -0.4 \\log 2 = -0.4 \\times 0.30 = -0.12 \\\\ &= -1 + 0.88 = \\log 10^{-1} + \\log 7.59 = \\log 0.759 \\end{aligned}$ 따라서 $t = 0.759$이므로 $$h = 50000(1 - 0.759) = 50000 \\times 0.241 = 12050$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 식의 소수 거듭제곱을 음의 상용로그의 정수·소수부분 분리로 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=(1/4)^{0.2}$에 상용로그를 취해 $-1+0.88$로 분리하고 주어진 로그표 값으로 $t=0.759$를 복원한다.",
    "decisiveStep": "$-0.12=-1+0.88$을 $\\log(7.59\\times 10^{-1})$로 바꾸어 $h=50000\\times 0.241=12050$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "소수점 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-012은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "고도 h 미터는?"
          }
        ],
        "method": [
          {
            "term": "상용로그",
            "src": "solution",
            "quote": "\\log t=-1+0.88=\\log 0.759"
          }
        ],
        "given": [
          {
            "term": "상용로그",
            "src": "stem",
            "quote": "h=50000\\{1-(p/p_0)^{0.2}\\}"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "\\frac{1}{4}배"
          },
          {
            "term": "상수",
            "src": "stem",
            "quote": "\\log 2=0.30, \\log 7.59=0.88"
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
    "courseKey": "수학I",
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
    "content": "함수 $y=a\\cos(bx+c)+d$의 최댓값은 $3$, 최솟값은 $-1$이며, 서로 이웃한 두 최댓점의 $x$좌표는 $\\dfrac{\\pi}{6}$과 $\\dfrac{5\\pi}{6}$이다. $abcd$의 값은? (단, $a>0$, $b>0$, $-\\pi<c<0$, $d>0$)",
    "choices": [
      "$-3\\pi$",
      "$-2\\pi$",
      "$-\\pi$",
      "$2\\pi$",
      "$3\\pi$"
    ],
    "answer": "①",
    "solution": "그래프에서 최댓값이 $3$, 최솟값이 $-1$이고 $a > 0$이므로 $$a = \\frac{3 - (-1)}{2} = 2,\\qquad d = \\frac{3 + (-1)}{2} = 1$$ 연속하는 두 최댓점 $\\left(\\dfrac{\\pi}{6},\\ 3\\right)$과 $\\left(\\dfrac{5\\pi}{6},\\ 3\\right)$ 사이의 거리가 주기이므로 $$T = \\frac{5\\pi}{6} - \\frac{\\pi}{6} = \\frac{2\\pi}{3} \\implies \\frac{2\\pi}{b} = \\frac{2\\pi}{3} \\implies b = 3$$ $x = \\dfrac{\\pi}{6}$일 때 최댓값 $3$을 가지므로 $\\cos\\left(3\\cdot\\dfrac{\\pi}{6} + c\\right) = 1$, 즉 $\\dfrac{\\pi}{2} + c = 2m\\pi$ ($m \\in \\mathbb{Z}$)이다. $-\\pi < c < 0$이므로 $c = -\\dfrac{\\pi}{2}$이다. 따라서 $abcd = 2 \\times 3 \\times \\left(-\\dfrac{\\pi}{2}\\right) \\times 1 = -3\\pi$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "함수 y=2cos(3x-pi/2)+1의 최댓값 3, 최솟값 -1 및 최댓점 좌표를 표시한 그래프가 필요함",
      "target": "최댓값이 3이고 최솟값이 -1이며 x=pi/6과 x=5pi/6에서 최댓값 3을 갖는 y=a cos(bx+c)+d의 코사인 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프에서 읽은 극값과 주기, 대입만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 그래프의 진폭·중심선·주기·위상을 순서대로 역산하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "그래프의 최대·최소로 $a, d$를, 두 최댓점 간격으로 주기 $b$를 구한 뒤 최댓점 대입과 범위로 $c$를 확정한다.",
    "decisiveStep": "$x=\\frac{\\pi}{6}$에서 $\\cos(\\frac{\\pi}{2}+c)=1$과 $-\\pi<c<0$으로 $c=-\\frac{\\pi}{2}$를 결정한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-040은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "abcd의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "T=\\frac{2\\pi}{3}"
          },
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "a=2, d=1"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "y=a\\cos(bx+c)+d"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "a>0, b>0, -\\pi<c<0, d>0"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q15-solution.svg",
    "solutionImageCaption": "이웃한 최대점의 거리 2π/3이 한 주기이고, 중심선 y=1과 진폭 2가 극값 3, −1을 만들며 첫 최대점은 π/6이다."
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
    "courseKey": "수학I",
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
    "content": "오른쪽 그림과 같이 반지름의 길이가 $6$이고 중심각의 크기가 $\\dfrac{\\pi}{6}$인 부채꼴 $\\text{OAB}$가 있다. 선분 $\\text{OA}$ 위의 점 $\\text{P}$에 대하여 선분 $\\text{PA}$를 지름으로 하고 선분 $\\text{OB}$에 접하는 반원을 $\\text{C}$라 할 때, 부채꼴 $\\text{OAB}$의 넓이를 $S_1$, 반원 $\\text{C}$의 넓이를 $S_2$라 하자. $S_1 + S_2$의 값은?\n\n\n[그림]",
    "choices": [
      "$3\\pi$",
      "$\\dfrac{7}{2}\\pi$",
      "$4\\pi$",
      "$\\dfrac{9}{2}\\pi$",
      "$5\\pi$"
    ],
    "answer": "⑤",
    "solution": "반원 $\\text{C}$의 반지름의 길이를 $r$, 중심을 $\\text{M}$이라 하면 $\\text{M}$은 선분 $\\text{OA}$ 위에 있으므로 $$\\overline{\\text{OM}} = 6 - r$$ 반원 $\\text{C}$가 선분 $\\text{OB}$에 접하므로 점 $\\text{M}$에서 선분 $\\text{OB}$에 내린 수선의 발을 $\\text{H}$라 하면 $\\overline{\\text{MH}} = r$이고 $\\angle\\text{MOH} = \\dfrac{\\pi}{6}$이다. 직각삼각형 $\\text{OMH}$에서 $$\\sin\\frac{\\pi}{6} = \\frac{\\overline{\\text{MH}}}{\\overline{\\text{OM}}} \\implies \\frac{1}{2} = \\frac{r}{6-r} \\implies 6-r = 2r \\implies r = 2$$ 따라서 $$S_1 = \\frac{1}{2} \\times 6^2 \\times \\frac{\\pi}{6} = 3\\pi,\\qquad S_2 = \\frac{1}{2} \\pi \\times 2^2 = 2\\pi$$ 이므로 $S_1 + S_2 = 3\\pi + 2\\pi = 5\\pi$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "반지름 6, 중심각 pi/6인 부채꼴 OAB 내부에 선분 PA를 지름으로 하고 OB에 접하는 반원 C가 그려진 기하 그림이 필요함",
      "target": "반지름이 6이고 중심각 AOB가 pi/6인 부채꼴 OAB와, 선분 OA 위의 점 P에 대해 PA를 지름으로 하며 OB에 접하는 반원 C를 나타낸 도형"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심과 접점을 이은 직각삼각형의 삼각비 식으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 내부의 접하는 반원 조건을 직각삼각형 삼각비로 환원해 넓이를 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "반원의 중심 $\\text{M}$에서 접선 $\\text{OB}$에 수선의 발을 내려 직각삼각형에서 $\\sin\\frac{\\pi}{6}=\\frac{r}{6-r}$로 반지름 $r$을 구한다.",
    "decisiveStep": "$\\overline{\\text{OM}}=6-r$과 $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$로 $r=2$를 구한 뒤 $S_1+S_2=5\\pi$를 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-030은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "S_1+S_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "수선의발",
            "src": "solution",
            "quote": "\\sin\\frac{\\pi}{6}=\\frac{r}{6-r}"
          },
          {
            "term": "부채꼴",
            "src": "solution",
            "quote": "S_1=3\\pi, S_2=2\\pi"
          }
        ],
        "given": [
          {
            "term": "부채꼴",
            "src": "stem",
            "quote": "반지름 6, 중심각 \\frac{\\pi}{6}"
          },
          {
            "term": "반원",
            "src": "stem",
            "quote": "PA를 지름으로 하고 OB에 접하는 반원"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q16-problem.svg",
    "imageAlt": "OAB 부채꼴 안에서 OA 위의 P와 A를 이은 PA가 반원 C의 지름이다. 반원 C가 부채꼴의 다른 반지름 OB에 닿는다."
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
    "courseKey": "수학I",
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
    "content": "$n$이 자연수일 때, $0 \\le x \\le 2n\\pi$에서 방정식 $\\sin(nx) = -\\dfrac{1}{2}$을 만족하는 해의 개수를 $f(n)$이라 하자. 이때 $f(n) \\le 350$을 만족하는 자연수 $n$의 최댓값은?",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\sin(nx)$의 주기는 $\\dfrac{2\\pi}{n}$이다. 한 주기 $\\left[0,\\ \\dfrac{2\\pi}{n}\\right]$ 안에서 방정식 $\\sin(nx) = -\\dfrac{1}{2}$의 해는 $2$개씩 존재한다. (경계점 $x=0, \\frac{2\\pi}{n}$에서는 $\\sin(nx)=0 \\neq -\\frac{1}{2}$) 구간 $[0,\\ 2n\\pi]$에는 주기가 $$\\frac{2n\\pi}{\\frac{2\\pi}{n}} = n^2$$ 번 반복되므로 $f(n) = 2n^2$이다. $f(n) \\le 350$에서 $2n^2 \\le 350 \\implies n^2 \\le 175$이다. $13^2 = 169 \\le 175$, $14^2 = 196 > 175$이므로 자연수 $n$의 최댓값은 $13$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기가 $n$에 반비례하고 구간 길이가 $n$에 비례해 해 개수가 $n^2$에 비례함을 파악해야 하는 문항이다.",
    "level": "상",
    "primaryMethod": "$y=\\sin(nx)$의 주기 $\\frac{2\\pi}{n}$가 $[0, 2n\\pi]$ 안에 $n^2$번 들어감을 구해 $f(n)=2n^2$을 세운다.",
    "decisiveStep": "$2n^2\\le 350\\implies n^2\\le 175$에서 $13^2=169$로 최댓값 $13$을 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-039은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "자연수 n의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "T=\\frac{2\\pi}{n}"
          },
          {
            "term": "개수",
            "src": "solution",
            "quote": "f(n)=2n^2"
          }
        ],
        "given": [
          {
            "term": "삼각방정식",
            "src": "stem",
            "quote": "\\sin(nx)=-\\frac{1}{2}"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "0\\le x\\le 2n\\pi"
          },
          {
            "term": "부등식",
            "src": "stem",
            "quote": "f(n)\\le 350"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q17-solution.svg",
    "solutionImageCaption": "t=nx로 바꾸면 한 주기 0≤t≤2π에서 두 교점이 생긴다. 원래 구간에는 이 패턴이 n²번 반복된다."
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
    "courseKey": "수학I",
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
    "content": "아래 그림과 같이 두 함수 $f(x) = 2^x - 1$, $g(x) = \\log_2(x+1)$의 그래프가 $x$축과 만나는 공통점을 $\\text{A}$라 하자. 두 그래프의 교점 중 $x$좌표가 $1$인 점을 $\\text{D}$라 하고, 점 $\\text{B}$는 $y = f(x)$ 위의 점 중 $x$좌표가 $2$인 점, 점 $\\text{C}$는 $y = g(x)$ 위의 점 중 $y$좌표가 $3$인 점이라 하자. 삼각형 $\\text{ADC}$의 넓이를 $S_1$, 삼각형 $\\text{DBC}$의 넓이를 $S_2$라 할 때, $S_1 + S_2$의 값은?\n\n\n[그림]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "네 점의 좌표를 차례로 구하면:\n\n\n* $\\text{A}$: $2^x - 1 = 0 \\implies x = 0$이므로 $\\text{A}(0,\\ 0)$\n* $\\text{D}$: $x = 1$일 때 $f(1) = g(1) = 1$이므로 $\\text{D}(1,\\ 1)$\n* $\\text{B}$: $x = 2$일 때 $f(2) = 2^2 - 1 = 3$이므로 $\\text{B}(2,\\ 3)$\n* $\\text{C}$: $\\log_2(x+1) = 3 \\implies x+1 = 8 \\implies x = 7$이므로 $\\text{C}(7,\\ 3)$\n\n\n두 삼각형의 넓이를 구하면:\n\n\n1. 삼각형 $\\text{ADC}$의 세 꼭짓점은 $\\text{A}(0,0)$, $\\text{D}(1,1)$, $\\text{C}(7,3)$이므로 $$S_1 = \\frac{1}{2}|1\\cdot 3 - 1\\cdot 7| = 2$$\n2. 선분 $\\text{BC}$는 $y = 3$ 위에 있어 $x$축과 평행하고 길이가 $7 - 2 = 5$이며, 점 $\\text{D}(1,1)$에서 직선 $y=3$까지의 거리는 $3 - 1 = 2$이므로 $$S_2 = \\frac{1}{2} \\times 5 \\times 2 = 5$$ 따라서 $S_1 + S_2 = 2 + 5 = 7$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "서로 역함수 관계인 지수·로그함수와 네 점 A, B, C, D로 이루어진 두 삼각형 ADC, DBC를 나타낸 좌표평면 그림이 필요함",
      "target": "곡선 y=2^x-1과 y=log_2(x+1), 두 교점 A(0,0), D(1,1), 점 B(2,3), 점 C(7,3) 및 삼각형 ADC와 DBC가 표시된 좌표평면 그래프"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 점의 좌표 계산과 삼각형 넓이 공식만으로 완결됨"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 곡선 위 네 점의 좌표를 구해 좌표평면 삼각형 두 개의 넓이를 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "네 점 $\\text{A}(0,0), \\text{D}(1,1), \\text{B}(2,3), \\text{C}(7,3)$의 좌표를 각각 구해 두 삼각형 넓이 $S_1, S_2$를 계산한다.",
    "decisiveStep": "$\text{B}, \\text{C}$의 $y$좌표가 $3$으로 같음을 이용해 $S_2=5$를 구하고, $S_1=2$와 더해 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-028은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "S_1+S_2의 값은?"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "S_1=2, S_2=5"
          }
        ],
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
        "condition": [
          {
            "term": "점",
            "src": "stem",
            "quote": "A, B, C, D"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q18-problem.svg",
    "imageAlt": "A, D는 두 그래프의 교점이고 B, C는 각 그래프 위의 점이다. 삼각형 ADC와 DBC의 공통변 DC를 표시했다. 좌표 숫자는 발문에서 주는 눈금만 표시했다.",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q18-solution.svg",
    "solutionImageCaption": "좌표로 첫 넓이 2를, BC가 수평인 둘째는 밑변 5와 높이 2로 넓이 5를 구한다."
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
    "courseKey": "수학I",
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
    "content": "[서·논술형 1] 부등식 $\\log_2(x - 1) - \\log_2\\left(\\dfrac{3}{4}x - 1\\right) - 1 > 0$의 해가 $\\alpha < x < \\beta$일 때, $\\alpha\\beta$의 값을 풀이과정과 함께 상세하게 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{8}{3}$",
    "solution": "진수 조건에 의하여 $$x - 1 > 0 \\quad\\text{이고}\\quad \\frac{3}{4}x - 1 > 0 \\implies x > \\frac{4}{3}$$ 주어진 부등식을 정리하면 $$\\log_2\\frac{x-1}{\\frac{3}{4}x-1} > \\log_2 2$$ 밑 $2 > 1$이고 $\\frac{3}{4}x - 1 > 0$이므로 $$\\frac{x-1}{\\frac{3}{4}x-1} > 2 \\implies x - 1 > \\frac{3}{2}x - 2 \\implies \\frac{1}{2}x < 1 \\implies x < 2$$ 진수 조건과 연립하면 해는 $\\dfrac{4}{3} < x < 2$이다. 따라서 $\\alpha = \\dfrac{4}{3}$, $\\beta = 2$이므로 $\\alpha\\beta = \\dfrac{4}{3} \\times 2 = \\dfrac{8}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 진수 조건의 교집합과 로그 성질을 결합해 해 구간의 곱을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "두 로그의 진수 조건 $x>\\frac{4}{3}$을 먼저 구하고 뺄셈을 나눗셈으로 합쳐 부등식을 푼다.",
    "decisiveStep": "분모 $\\frac{3}{4}x-1>0$이므로 부등호 방향 유지하며 $x<2$를 얻어 $\\alpha\\beta=\\frac{8}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-025은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "\\alpha\\beta의 값을"
          }
        ],
        "method": [
          {
            "term": "로그부등식",
            "src": "solution",
            "quote": "\\frac{x-1}{\\frac{3}{4}x-1}>2"
          },
          {
            "term": "로그",
            "src": "solution",
            "quote": "진수 조건 x>\\frac{4}{3}"
          }
        ],
        "given": [
          {
            "term": "로그부등식",
            "src": "stem",
            "quote": "\\log_2(x-1)-\\log_2(\\frac{3}{4}x-1)-1>0"
          }
        ],
        "condition": []
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q19-solution.svg",
    "solutionImageCaption": "진수 조건 x>4/3과 부등식 x<2가 겹치는 곳은 4/3<x<2이다."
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
    "courseKey": "수학I",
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
    "content": "[서·논술형 2] 아래 그림과 같이 곡선 $y = -\\log_a x$ ($a > 1$)와 원 $C:\\ \\left(x - \\dfrac{5}{4}\\right)^2 + y^2 = \\dfrac{13}{16}$이 만나는 서로 다른 두 점을 $\\text{P}$, $\\text{Q}$라 하자. 선분 $\\text{PQ}$가 원 $C$의 지름일 때, $a$의 값을 풀이과정과 함께 상세하게 서술하시오.\n\n\n[그림]",
    "choices": [],
    "answer": "$4$",
    "solution": "원 $C$의 중심은 $\\text{M}\\left(\\dfrac{5}{4},\\ 0\\right)$이다. 선분 $\\text{PQ}$가 원 $C$의 지름이므로 두 점 $\\text{P}$, $\\text{Q}$는 중심 $\\text{M}$에 대하여 대칭이다. 점 $\\text{P}$의 좌표를 $(u,\\ v)$ ($0 < u < 1$, $v > 0$)라 하면 점 $\\text{Q}$의 좌표는 $\\left(\\dfrac{5}{2} - u,\\ -v\\right)$이다. 두 점 $\\text{P}$, $\\text{Q}$가 모두 곡선 $y = -\\log_a x$ 위에 있으므로 $$v = -\\log_a u,\\qquad -v = -\\log_a\\left(\\frac{5}{2} - u\\right)$$ 두 식을 변끼리 더하면 $$\\log_a u + \\log_a\\left(\\frac{5}{2} - u\\right) = 0 \\implies u\\left(\\frac{5}{2} - u\\right) = 1$$ $$2u^2 - 5u + 2 = 0 \\implies (2u - 1)(u - 2) = 0$$ 그림에서 $u < 1$이므로 $u = \\dfrac{1}{2}$이다. 점 $\\text{P}\\left(\\dfrac{1}{2},\\ v\\right)$가 원 $C$ 위에 있으므로 $$\\left(\\frac{1}{2} - \\frac{5}{4}\\right)^2 + v^2 = \\frac{13}{16} \\implies \\frac{9}{16} + v^2 = \\frac{13}{16} \\implies v^2 = \\frac{4}{16} = \\frac{1}{4}$$ $v > 0$이므로 $v = \\dfrac{1}{2}$이다. 따라서 $\\dfrac{1}{2} = -\\log_a\\dfrac{1}{2} = \\log_a 2$에서 $a^{\\frac{1}{2}} = 2$이므로 $a = 4$이다.",
    "questionPlan": {
      "status": "UNSUPPORTED",
      "reason": "로그곡선 y=-log_a x와 중심이 (5/4, 0)인 원 C가 지름 PQ에서 만나는 기하 그림이 필요함",
      "target": "곡선 y=-log_a x(a>1)와 중심이 (5/4, 0), 반지름이 sqrt(13)/4인 원 C가 두 점 P(제1사분면, 0<x<1), Q(제4사분면)에서 만나며 PQ가 지름이 되는 좌표평면 그림"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원 중심 대칭과 로그 방정식 연립만으로 완결됨"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 지름 대칭성과 로그함수의 합 성질을 결합해 교점 좌표를 역산하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "지름 양 끝점 $\\text{P}, \\text{Q}$의 원 중심 대칭성을 이용해 $u(\\frac{5}{2}-u)=1$에서 $u=\\frac{1}{2}$을 구한 뒤 원 방정식으로 $v$와 $a$를 구한다.",
    "decisiveStep": "$v=-\\log_a u$와 $-v=-\\log_a(\\frac{5}{2}-u)$를 더해 $u(\\frac{5}{2}-u)=1$로 이차방정식을 끌어내는 것이 핵심이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-028은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "a의 값을"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "원 중심 대칭"
          },
          {
            "term": "로그방정식",
            "src": "solution",
            "quote": "u(\\frac{5}{2}-u)=1"
          }
        ],
        "given": [
          {
            "term": "로그함수",
            "src": "stem",
            "quote": "y=-\\log_a x"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "(x-\\frac{5}{4})^2+y^2=\\frac{13}{16}"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "a>1"
          },
          {
            "term": "지름",
            "src": "stem",
            "quote": "PQ가 원 C의 지름"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "image": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q20-problem.svg",
    "imageAlt": "원 C의 중심 M을 선분 PQ가 지난다. P와 Q는 원과 감소하는 로그곡선의 공통점이다. 미지의 밑과 교점의 수치는 표시하지 않았다.",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q20-solution.svg",
    "solutionImageCaption": "P(1/2,1/2)와 Q(2,−1/2)는 M(5/4,0)에 관해 대칭이다. P를 곡선 식에 대입하면 a=4이다."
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "수학I",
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
    "content": "[서·논술형 3] 두 자연수 $a$, $b$에 대하여 함수 $f(x) = \\sin(a\\pi x) + 2b$ ($0 \\le x \\le 1$)이 있다. 집합 $\\{x \\mid \\log_2 f(x)\\text{는 정수}\\}$의 원소의 개수가 $10$이 되도록 하는 서로 다른 모든 $a$의 값의 합을 풀이과정과 함께 상세하게 서술하시오.",
    "choices": [],
    "answer": "$15$",
    "solution": "$0 \\le x \\le 1$에서 $-1 \\le \\sin(a\\pi x) \\le 1$이므로 $f(x)$의 값의 범위는 $$2b - 1 \\le f(x) \\le 2b + 1$$ $\\log_2 f(x)$가 정수가 되려면 $f(x)$는 $2^k$ ($k$는 정수) 꼴이어야 한다.\n\n\n1. $b \\ge 2$일 때: $2b - 1 \\ge 3$은 홀수, $2b + 1 \\ge 5$도 홀수이므로 구간 $[2b-1,\\ 2b+1]$ 안의 $2$의 거듭제곱은 $2b$가 $2$의 거듭제곱일 때의 $f(x) = 2b$뿐이다. 즉 $\\sin(a\\pi x) = 0$ ($0 \\le x \\le 1$)의 해는 $x = 0, \\frac{1}{a}, \\frac{2}{a}, \\dots, 1$로 총 $a + 1$개이다. $$a + 1 = 10 \\implies a = 9$$ (예: $b = 2$이면 $f(x) = 4$가 되어 $10$개 성립)\n2. $b = 1$일 때: $1 \\le f(x) \\le 3$이므로 가능한 $2$의 거듭제곱은 $f(x) = 1$ 또는 $f(x) = 2$, 즉 $\\sin(a\\pi x) = -1$ 또는 $\\sin(a\\pi x) = 0$이다.\n* $\\sin(a\\pi x) = 0$의 해는 $a + 1$개이다.\n* $\\sin(a\\pi x) = -1$의 해는 $a\\pi x = \\frac{3}{2}\\pi + 2m\\pi$ ($m \\ge 0$인 정수), 즉 $x = \\frac{4m+3}{2a} \\le 1$을 만족하는 $m$의 개수로 $\\left\\lfloor\\dfrac{2a+1}{4}\\right\\rfloor$개다. 두 해집합은 서로소이므로 원소의 개수는 $$(a + 1) + \\left\\lfloor\\frac{2a+1}{4}\\right\\rfloor = 10$$\n* $a = 5$: $6 + 2 = 8 \\neq 10$\n* $a = 6$: $7 + 3 = 10$ (성립)\n* $a = 7$: $8 + 3 = 11 \\neq 10$ 따라서 $b=1$일 때 만족하는 자연수는 $a = 6$뿐이다. 그러므로 조건을 만족하는 서로 다른 모든 $a$의 값은 $6$, $9$이고, 그 합은 $6 + 9 = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 경우의 수·대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 값이 정수가 되는 $2$의 거듭제곱 조건을 $b=1$과 $b\\ge 2$로 경우분류해 삼각방정식 근의 개수를 세는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "자연수 $b$를 $b=1$과 $b\\ge 2$로 나누어 $[2b-1, 2b+1]$ 안의 $2$의 거듭제곱을 찾고, $\\sin(a\\pi x)=0, -1$의 해 개수를 센다.",
    "decisiveStep": "$b\\ge 2$에서는 $\\sin(a\\pi x)=0$만 가능해 $a=9$, $b=1$에서는 $\\sin(a\\pi x)=-1$까지 포함되어 $a=6$임을 경우분류한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json에서 H2-M1-RPM-035은 DIRECT_ACTIVE이나 별도 PT/TPL 키가 매핑되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-M1-02-LOGARITHM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_EMBEDDED",
    "item4slot": {
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "서로 다른 모든 a의 값의 합을"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "b\\ge 2, b=1"
          },
          {
            "term": "삼각방정식",
            "src": "solution",
            "quote": "\\sin(a\\pi x)=0, -1"
          }
        ],
        "given": [
          {
            "term": "삼각함수",
            "src": "stem",
            "quote": "f(x)=\\sin(a\\pi x)+2b"
          },
          {
            "term": "로그",
            "src": "stem",
            "quote": "\\log_2 f(x)는 정수"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 a, b"
          },
          {
            "term": "개수",
            "src": "stem",
            "quote": "원소의 개수가 10"
          }
        ]
      },
      "steps": []
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_중간_고2_수학I_유사/q21-solution.svg",
    "solutionImageCaption": "b=1, a=6에서 u=6πx라 놓으면 0≤u≤6π이다. 높이 1의 접점 3개와 높이 2의 교점 7개를 합하면 10개다."
  }
];
