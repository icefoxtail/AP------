/* 2019학년도 매산여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_매산여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_매산여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_매산여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/19_매산여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
};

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
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "다음 중 옳은 것을 고르면? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [3.6점]",
    "choices": [
      "$z-\\overline{z}=0$이면 $z$는 실수이다.",
      "$z+\\overline{z}=0$이면 $z$는 순허수이다.",
      "$a+bi=0$이면 $a=0$, $b=0$이다.",
      "$\\sqrt{-9}\\sqrt{-4}=6$이다.",
      "$3-2i$의 허수부분은 $-2i$이다."
    ],
    "answer": "①",
    "solution": "① $z=a+bi$ ($a, b$는 실수)라 하면 $z-\\overline{z}=2bi=0$에서 $b=0$이므로 $z=a$는 실수이다. (참)\n② $z=0$일 때도 $z+\\overline{z}=0$이지만 $0$은 순허수가 아니다. (거짓)\n③ $a, b$가 실수라는 조건이 없으면 반례($a=i, b=-1$)가 존재한다. (거짓)\n④ $\\sqrt{-9}\\sqrt{-4}=(3i)(2i)=-6$이다. (거짓)\n⑤ $3-2i$의 허수부분은 $-2$이다. (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 뜻과 켤레복소수, 음수의 제곱근에 관한 기본 개념의 진위를 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의 확인과 반례 제시만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기 형식을 옳은 것 고르기로 전환하고 켤레복소수 실수 판별 조건을 다룬 문항이다.",
    "level": "하",
    "primaryMethod": "$z=a+bi$ ($a, b$는 실수)를 대입해 각 선택지의 반례 및 정의 성립 여부를 판정한다.",
    "decisiveStep": "$z+\\overline{z}=0$의 반례 $z=0$과 실수 조건 누락 반례를 정확히 구분한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 복소수·켤레복소수 정의 진위 판별"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$z=a$는 실수이다.",
            "evidenceType": "IMPLIED",
            "justification": "z-z̄=2bi=0에서 허수부가 0이므로 실수임을 판정함"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "z=a+bi를 대입해 실수부·허수부 정의와 반례로 옳은 진술을 찾음"
      },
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수",
    "tags": [
      "복소수",
      "이차방정식"
    ],
    "content": "복소수 $z=(1+i)x^2-(4+i)x+3-6i$가 순허수가 되도록 하는 실수 $x$의 값을 구하면? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$z$를 실수부분과 허수부분으로 정리하면\n$$z=(x^2-4x+3)+(x^2-x-6)i=(x-1)(x-3)+(x-3)(x+2)i$$\n$z$가 순허수가 되려면 실수부분이 $0$이고 허수부분이 $0$이 아니어야 하므로\n$$x^2-4x+3=0 \\implies x=1 \\text{ 또는 } x=3$$\n$$x^2-x-6\\ne 0 \\implies x\\ne 3 \\text{ 그리고 } x\\ne -2$$\n따라서 조건을 만족시키는 실수 $x$의 값은 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수가 순허수가 될 조건(실수부=0, 허수부≠0)으로 실수 x를 결정하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 분리와 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0이 아닌 실수 조건을 순허수 조건(실수부=0, 허수부≠0)으로 바꾼 문항이다.",
    "level": "중하",
    "primaryMethod": "$z$를 $A+Bi$ 꼴로 정리해 실수부분 $x^2-4x+3=0$과 허수부분 $x^2-x-6\\ne 0$을 동시에 만족시키는 $x$를 구한다.",
    "decisiveStep": "$x=3$일 때 허수부분도 $0$이 되어 $z=0$(실수)이 되므로 $x=3$을 반드시 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 복소수가 순허수가 될 실수 x 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "순허수가 되도록 하는 실수 $x$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(1+i)x^2-(4+i)x+3-6i$가"
          }
        ],
        "given": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-1)(x-3)+(x-3)(x+2)i",
            "evidenceType": "IMPLIED",
            "justification": "실수부와 허수부를 각각 인수분해해 공통근 x=3을 배제함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "실수부와 허수부로 분리해 실수부=0, 허수부≠0 조건으로 x를 구함"
      },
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "$\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\dfrac{4}{i^4}+\\dfrac{5}{i^5}=a+bi$일 때, 실수 $a$, $b$에 대하여 $a^2+b^2$의 값을 구하면? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$5$",
      "$10$",
      "$13$",
      "$17$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$, $\\dfrac{1}{i^5}=-i$이므로\n$$\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\dfrac{4}{i^4}+\\dfrac{5}{i^5}=-i-2+3i+4-5i=2-3i$$\n$a, b$가 실수이므로 $a=2$, $b=-3$이다.\n따라서 $a^2+b^2=2^2+(-3)^2=4+9=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 역수의 거듭제곱을 계산해 복소수의 실수부·허수부 제곱의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기성 계산과 제곱의 합 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 역수 거듭제곱의 합으로 바꾸고 $a^2+b^2$을 묻는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\dfrac{1}{i}=-i$의 주기를 이용해 좌변을 $2-3i$로 정리한 뒤 $a^2+b^2$을 구한다.",
    "decisiveStep": "분모의 $i^k$를 분자로 올릴 때 부호가 $-i, -1, i, 1$ 순으로 바뀜을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): i 역수 거듭제곱 합 정리 후 a^2+b^2 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여 $a^2+b^2$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$",
            "evidenceType": "IMPLIED",
            "justification": "i의 거듭제곱 주기를 역수에 적용해 정리함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "1/i^k의 주기를 계산해 a+bi 꼴로 정리한 뒤 a^2+b^2을 구함"
      },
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별식"
    ],
    "content": "다음 <보기>의 이차방정식 중 허근을 갖는 것만을 있는 대로 고른 것은? [3.9점]\n<보기>\nㄱ. $2x^2-3x+2=0$\nㄴ. $x^2-4x+4=0$\nㄷ. $3x^2+2x+1=0$\nㄹ. $x^2+5x-2=0$\nㅁ. $4x^2-4x+3=0$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄷ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "각 이차방정식의 판별식 $D$의 부호를 조사하면 다음과 같다.\nㄱ. $D=(-3)^2-4\\cdot 2\\cdot 2=9-16=-7<0$ (허근)\nㄴ. $\\dfrac{D}{4}=(-2)^2-1\\cdot 4=0$ (중근)\nㄷ. $\\dfrac{D}{4}=1^2-3\\cdot 1=-2<0$ (허근)\nㄹ. $D=5^2-4\\cdot 1\\cdot(-2)=33>0$ (서로 다른 두 실근)\nㅁ. $\\dfrac{D}{4}=(-2)^2-4\\cdot 3=-8<0$ (허근)\n따라서 허근을 갖는 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 개의 이차방정식 판별식 부호를 조사해 허근을 갖는 방정식을 고르는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 방정식의 판별식 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 실근 판별을 허근($D<0$) 판별로 전환한 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 이차방정식의 판별식 $D$를 각각 계산하여 $D<0$인 것만 고른다.",
    "decisiveStep": "중근($D=0$)인 ㄴ을 허근($D<0$)에 포함하지 않도록 구분한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 판별식 D<0으로 허근을 갖는 이차방정식 선별"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "다음 <보기>의 이차방정식 중 허근을 갖는 것만을"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D$의 부호를 조사하면",
            "evidenceType": "EXPLICIT",
            "justification": "허근 여부를 판정하기 위해 각 식의 판별식을 계산함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 중 허근을 갖는 것만을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "다섯 이차방정식의 판별식을 계산해 D<0인 것을 선별함"
      },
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "곱셈공식"
    ],
    "content": "이차방정식 $x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}$의 값을 구하시오. [3.9점]",
    "choices": [
      "$-\\dfrac{15}{4}$",
      "$-\\dfrac{3}{4}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{9}{4}$",
      "$-\\dfrac{9}{4}$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=4$이다.\n통분하면\n$$\\dfrac{\\alpha^2}{\\beta}+\\dfrac{\\beta^2}{\\alpha}=\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)}{\\alpha\\beta}=\\dfrac{3^3-3\\cdot 4\\cdot 3}{4}=\\dfrac{27-36}{4}=-\\dfrac{9}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 분수 대칭식을 통분해 근과 계수의 관계와 세제곱의 합 공식으로 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 세제곱의 합 공식 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 대칭식 $\\alpha^2+\\beta^2-\\alpha\\beta$ 대신 분수 대칭식 $\\frac{\\alpha^2}{\\beta}+\\frac{\\beta^2}{\\alpha}$를 구하게 한 문항이다.",
    "level": "중하",
    "primaryMethod": "분수식을 $\\dfrac{\\alpha^3+\\beta^3}{\\alpha\\beta}$로 통분하고 $\\alpha+\\beta=3, \\alpha\\beta=4$를 대입한다.",
    "decisiveStep": "분자 $\\alpha^3+\\beta^3=27-36=-9$의 음수 부호와 분모 $\\alpha\\beta=4$를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 분수 대칭식 통분 후 근과 계수의 관계 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+4=0$의 두 근을"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\dfrac{(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)}{\\alpha\\beta}",
            "evidenceType": "IMPLIED",
            "justification": "통분 후 세제곱의 합 곱셈공식 변형을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+4=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분수식을 통분한 뒤 근과 계수의 관계와 세제곱 합 공식을 적용함"
      },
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
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-2(m+1)x$의 그래프가 직선 $y=-4mx-3$과 접할 때, 실수 $m$이 될 수 있는 모든 값의 곱을 구하면? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$$x^2-2(m+1)x=-4mx-3 \\implies x^2+2(m-1)x+3=0$$\n두 그래프가 접하므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(m-1)^2-3=m^2-2m-2=0$$\n이 $m$에 대한 이차방정식의 판별식이 $D'=1+2=3>0$이므로 서로 다른 두 실수 $m$이 존재하고,\n근과 계수의 관계에 의하여 모든 실수 $m$의 값의 곱은 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건을 판별식으로 세워 매개변수에 대한 이차방정식의 두 근의 곱을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 작성과 근과 계수의 관계 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 $m$의 합에서 곱으로 목표를 바꾸고 무리수 근이 나오도록 설계한 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식의 판별식 $\\dfrac{D}{4}=m^2-2m-2=0$을 세운 뒤 실근 존재 여부를 확인해 두 근의 곱을 구한다.",
    "decisiveStep": "$m$의 값을 직접 근의 공식으로 구하지 않고 $m^2-2m-2=0$의 근과 계수의 관계로 곱 $-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 포물선과 직선의 접선 조건으로 매개변수 곱 계산"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(m+1)x$의 그래프가"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "포물선과 직선이 접하므로 판별식을 0으로 둠"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $m$이 될 수 있는 모든 값의 곱을 구하면?"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립방정식 판별식 D/4=0을 세우고 매개변수 이차방정식의 근과 계수의 관계로 곱을 구함"
      },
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "나머지"
    ],
    "content": "두 다항식 $A=2x^3-3x^2+4x-5$, $B=x^2-x+1$에 대하여 $A=BQ+R$의 꼴로 나타낼 때, $Q(2)+R(1)$의 값을 구하면? (단, $Q$는 몫, $R$은 나머지이고 $R$의 차수는 $B$의 차수보다 낮다.) [3.7점]",
    "choices": [
      "$-6$",
      "$-3$",
      "$3$",
      "$0$",
      "$6$"
    ],
    "answer": "④",
    "solution": "직접 나눗셈을 수행하면\n$$2x^3-3x^2+4x-5=(x^2-x+1)(2x-1)+(x-4)$$\n이므로 몫은 $Q(x)=2x-1$, 나머지는 $R(x)=x-4$이다.\n따라서 $Q(2)=2\\cdot 2-1=3$, $R(1)=1-4=-3$이므로\n$$Q(2)+R(1)=3+(-3)=0$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식을 이차다항식으로 직접 나누어 몫과 나머지를 구한 뒤 함숫값 합을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈과 함숫값 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 $R$만 구하는 대신 몫 $Q$와 나머지 $R$을 모두 구해 $Q(2)+R(1)$을 계산하게 한 문항이다.",
    "level": "중하",
    "primaryMethod": "$A$를 $B$로 직접 나누어 $Q(x)=2x-1$, $R(x)=x-4$를 구한 뒤 $Q(2)+R(1)$을 계산한다.",
    "decisiveStep": "$2x(x^2-x+1)$과 $-1(x^2-x+1)$을 순서대로 빼서 몫과 나머지를 정확히 분리한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-006(DIRECT_ACTIVE): 다항식 나눗셈 후 Q(2)+R(1) 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지이고 $R$의 차수는 $B$의 차수보다 낮다."
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-3x^2+4x-5$, $B=x^2-x+1$에 대하여"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-3x^2+4x-5$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "다항식 직접 나눗셈으로 몫 Q(x)와 나머지 R(x)를 구해 함숫값 합을 계산함"
      },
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "나머지"
    ],
    "content": "다항식 $P(x)=3x^3-2x^2-7x+3$을 $3x+1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(x)+R$을 구하면? [3.8점]",
    "choices": [
      "$x^2-x-2$",
      "$x^2-x+3$",
      "$x^2-x+5$",
      "$x^2+x+3$",
      "$x^2-2x+3$"
    ],
    "answer": "②",
    "solution": "$P(x)$를 $x+\\dfrac{1}{3}$로 나누면 몫이 $3x^2-3x-6$, 나머지가 $5$이므로\n$$P(x)=\\left(x+\\dfrac{1}{3}\\right)(3x^2-3x-6)+5=(3x+1)(x^2-x-2)+5$$\n따라서 $3x+1$로 나누었을 때의 몫은 $Q(x)=x^2-x-2$, 나머지는 $R=5$이다.\n그러므로 $Q(x)+R=(x^2-x-2)+5=x^2-x+3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식을 일차항 계수가 3인 일차식 3x+1로 나누어 몫과 나머지를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 몫 보정과 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조립제법 표 없이 직접 다항식 $P(x)$를 $3x+1$로 나누어 몫 보정과 나머지 합을 구하게 한 문항이다.",
    "level": "중하",
    "primaryMethod": "$x+\\dfrac{1}{3}$로 나눈 몫 $3x^2-3x-6$을 $3$으로 나누어 $3x+1$로 나눈 몫 $Q(x)=x^2-x-2$와 나머지 $R=5$를 구한다.",
    "decisiveStep": "일차항 계수가 $3$인 제수 $3x+1$로 나눌 때 조립제법 몫을 반드시 $3$으로 나눈다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "high1.json H1-RPM-005(DIRECT_ACTIVE): 3x+1 나눗셈 몫 보정 및 Q(x)+R 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫을 $Q(x)$, 나머지를 $R$이라 할 때"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=3x^3-2x^2-7x+3$을"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=3x^3-2x^2-7x+3$을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x+1/3으로 나눈 몫을 3으로 보정하여 3x+1로 나눈 Q(x)와 R을 구함"
      },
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리",
    "tags": [
      "항등식"
    ],
    "content": "등식 $3x^2-4x+5=a(x-2)(x+1)+b(x-2)+c$가 $x$의 값에 관계없이 항상 성립할 때, 세 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값을 구하면? [3.7점]",
    "choices": [
      "$9$",
      "$13$",
      "$11$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "양변의 $x^2$의 계수를 비교하면 $a=3$이다.\n주어진 등식이 $x$에 대한 항등식이므로\n$x=2$를 대입하면 $3\\cdot 2^2-4\\cdot 2+5=c \\implies c=12-8+5=9$\n$x=-1$을 대입하면 $3(-1)^2-4(-1)+5=b(-1-2)+9 \\implies 12=-3b+9 \\implies b=-1$\n따라서 $a-b+c=3-(-1)+9=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식에 수치대입법과 계수 비교를 병행해 세 상수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교와 수치대입 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 대신 $(x-2)(x+1)$ 구조에 맞추어 수치대입과 계수 비교를 결합하고 $a-b+c$를 구하게 한 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2$ 계수 비교로 $a=3$을 구하고, $x=2$와 $x=-1$을 대입해 $c=9, b=-1$을 구한다.",
    "decisiveStep": "인수 $(x-2)$와 $(x+1)$이 $0$이 되는 $x=2, -1$을 차례로 대입한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "high1.json H1-RPM-008(DIRECT_ACTIVE): 항등식 수치대입·계수비교 병행 후 a-b+c 계산"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "주어진 등식이 $x$에 대한 항등식이므로",
            "evidenceType": "EXPLICIT",
            "justification": "항등식 성질로 x=2, x=-1을 수치대입함"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$의 값에 관계없이 항상 성립할 때"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "등식 $3x^2-4x+5=a(x-2)(x+1)+b(x-2)+c$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "최고차항 계수 비교와 x=2, x=-1 수치대입으로 a, b, c를 구함"
      },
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "다항식",
      "인수분해"
    ],
    "content": "다항식 $4x^4-13x^2+9$를 계수가 정수인 일차식의 곱으로 완전히 인수분해하면? [3.7점]",
    "choices": [
      "$(4x^2-9)(x-1)^2$",
      "$(2x-1)(2x+1)(x-3)(x+3)$",
      "$(2x-3)^2(x-1)(x+1)$",
      "$(2x-3)(2x+3)(x-1)(x+1)$",
      "$(4x^2+9)(x-1)(x+1)$"
    ],
    "answer": "④",
    "solution": "$x^2=X$로 치환하면\n$$4X^2-13X+9=(4X-9)(X-1)$$\n다시 $X=x^2$을 대입해 합차 공식을 적용하면\n$$(4x^2-9)(x^2-1)=(2x-3)(2x+3)(x-1)(x+1)$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수가 4인 복이차식을 치환과 합차 공식으로 네 일차식의 곱으로 인수분해하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해와 합차 공식 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $4$인 복이차식이 네 일차식으로 완전히 분해되는 형태를 다룬 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2=X$로 치환해 $(4X-9)(X-1)$로 인수분해한 뒤 각각을 합차 공식으로 분해한다.",
    "decisiveStep": "두 인수 $4x^2-9$와 $x^2-1$ 모두 끝까지 일차식으로 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-017(DIRECT_ACTIVE): 계수가 있는 복이차식 치환·합차 완전 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "일차식의 곱으로 완전히 인수분해하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(4x^2-9)(x^2-1)=(2x-3)(2x+3)(x-1)(x+1)",
            "evidenceType": "IMPLIED",
            "justification": "치환 인수분해 후 합차 공식을 두 번 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $4x^4-13x^2+9$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x^2 치환 후 두 인수를 모두 합차 공식으로 일차식까지 분해함"
      },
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "동류항",
      "인수"
    ],
    "content": "세 다항식 $A=x^2-2xy+y^2$, $B=2x^2+xy$, $C=x^2-y^2$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? [3.8점]\n<보기>\nㄱ. $2A-B+C=x^2-5xy+y^2$\nㄴ. $(A-C)B=-4x^3y-2x^2y^2+2xy^3$\nㄷ. $A+C$는 $x$를 인수로 가진다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $2A-B+C=2(x^2-2xy+y^2)-(2x^2+xy)+(x^2-y^2)=x^2-5xy+y^2$ (참)\nㄴ. $A-C=(x^2-2xy+y^2)-(x^2-y^2)=-2xy+2y^2$이므로\n$$(A-C)B=(-2xy+2y^2)(2x^2+xy)=-4x^3y-2x^2y^2+4x^2y^2+2xy^3=-4x^3y+2x^2y^2+2xy^3$$ (거짓)\nㄷ. $A+C=(x^2-2xy+y^2)+(x^2-y^2)=2x^2-2xy=2x(x-y)$이므로 $x$를 인수로 가진다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 다항식의 덧셈·뺄셈·곱셈과 인수 판정 보기 명제의 진위를 판별하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개와 동류항 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 다항식 $A, B, C$에 대해 덧셈·곱셈 전개와 공통인수 판별을 결합한 문항이다.",
    "level": "중",
    "primaryMethod": "각 보기의 다항식 연산을 직접 전개·정리하고 $A+C=2x(x-y)$에서 인수 $x$를 확인한다.",
    "decisiveStep": "ㄴ에서 $-2xy\\cdot xy=-2x^2y^2$과 $2y^2\\cdot 2x^2=4x^2y^2$의 동류항 부호가 $+2x^2y^2$임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 세 다항식 연산 및 인수 판별 합답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=x^2-2xy+y^2$"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "-4x^3y-2x^2y^2+4x^2y^2+2xy^3=-4x^3y+2x^2y^2+2xy^3",
            "evidenceType": "IMPLIED",
            "justification": "곱셈 전개 후 동류항을 정리함"
          }
        ],
        "given": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x$를 인수로 가진다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "각 보기의 다항식 연산을 전개·정리해 동류항과 인수를 검증함"
      },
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
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "인수정리",
      "인수분해"
    ],
    "content": "다항식 $P(x)=x^4+2x^3+ax^2+bx+12$가 $x-1$과 $x+2$로 각각 나누어떨어질 때, 다음 중 $P(x)$의 인수가 아닌 것은? (단, $a$, $b$는 상수) [4점]",
    "choices": [
      "$(x-1)(x+2)$",
      "$(x-2)(x+3)$",
      "$(x-1)(x-3)$",
      "$(x+2)(x+3)$",
      "$(x-1)(x-2)$"
    ],
    "answer": "③",
    "solution": "인수정리에 의하여 $P(1)=0$, $P(-2)=0$이므로\n$P(1)=1+2+a+b+12=a+b+15=0 \\implies a+b=-15$\n$P(-2)=16-16+4a-2b+12=4a-2b+12=0 \\implies 2a-b=-6$\n두 식을 더하면 $3a=-21$이므로 $a=-7$, $b=-8$이다.\n따라서 $P(x)=x^4+2x^3-7x^2-8x+12$이고,\n$x-1$과 $x+2$로 연속 조립제법하면 몫은 $x^2+x-6=(x-2)(x+3)$이다.\n그러므로 $P(x)=(x-1)(x+2)(x-2)(x+3)$이고, 인수가 아닌 것은 $(x-1)(x-3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식의 두 인수정리 조건으로 계수를 구한 뒤 완전 인수분해해 인수가 아닌 것을 찾는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 연립과 조립제법 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리 조건 두 개로 $a, b$를 구한 뒤 네 일차인수를 모두 찾아 인수가 아닌 것을 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(1)=0, P(-2)=0$을 연립해 $a=-7, b=-8$을 구하고, 조립제법으로 $P(x)=(x-1)(x+2)(x-2)(x+3)$을 얻는다.",
    "decisiveStep": "두 인수를 먼저 구한 뒤 몫 $x^2+x-6$을 $(x-2)(x+3)$까지 완전히 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-011(DIRECT_ACTIVE): 사차식 인수정리 계수 결정 후 완전 인수분해 판별"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "다음 중 $P(x)$의 인수가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "P(x)=(x-1)(x+2)(x-2)(x+3)",
            "evidenceType": "IMPLIED",
            "justification": "연립방정식으로 계수를 구한 뒤 사차식을 완전히 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4+2x^3+ax^2+bx+12$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인수정리로 a, b를 구하고 조립제법으로 사차식을 완전 인수분해해 인수를 판별함"
      },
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "정수"
    ],
    "content": "겉면만 파란색이고 한 모서리의 길이가 $n$ ($n\\ge 3$인 자연수)인 정육면체를 각 모서리의 길이가 $1$인 작은 정육면체로 등분할 때, 파란색 면이 $0$개인 작은 정육면체의 개수가 $125$개이다. 이때 파란색 면이 정확히 $1$개인 작은 정육면체의 개수를 구하면? [4.1점]",
    "choices": [
      "$125$",
      "$150$",
      "$175$",
      "$216$",
      "$294$"
    ],
    "answer": "②",
    "solution": "한 모서리의 길이가 $n$인 정육면체에서 겉면이 칠해지지 않은(파란색 면이 $0$개인) 작은 정육면체는 내부의 $(n-2)^3$개이다.\n$$(n-2)^3=125=5^3 \\implies n-2=5 \\implies n=7$$\n파란색 면이 정확히 $1$개인 작은 정육면체는 각 면의 테두리를 제외한 가운데 부분에 있으므로 $6$개의 면에 각각 $(n-2)^2$개씩 있다.\n따라서 구하는 개수는 $6(n-2)^2=6\\cdot 5^2=6\\cdot 25=150$개이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "격자로 분할된 3차원 정육면체와 내부/1면 칠해진 부분의 기하적 구조를 나타내는 3D 분할 도형이 필요함",
      "constructionSpec": {
        "kind": "cube_3d_grid",
        "edgeLabel": "n",
        "gridDivisions": 7,
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내부 정육면체 개수 (n-2)^3에서 n을 구한 뒤 1면 칠해진 개수 6(n-2)^2을 계산하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모서리 길이 $n$을 미지수로 두고 $0$면 개수 $125$로부터 $1$면 칠해진 정육면체 개수를 역산하게 한 문항이다.",
    "level": "중",
    "primaryMethod": "$0$면 칠해진 개수 $(n-2)^3=125$에서 $n-2=5$를 구하고 $1$면 칠해진 개수 $6(n-2)^2$을 계산한다.",
    "decisiveStep": "$n$을 구해 다시 $n-2$를 대입할 필요 없이 $n-2=5$를 $6(n-2)^2$에 바로 대입한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-004(DIRECT_ACTIVE): 정육면체 분할에서 0면 개수 역산 후 1면 개수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "($n\\ge 3$인 자연수)인 정육면체를"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "(n-2)^3=125=5^3",
            "evidenceType": "IMPLIED",
            "justification": "0면 칠해진 정육면체 개수 식을 세워 n-2를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "6(n-2)^2=6\\cdot 5^2=6\\cdot 25=150",
            "evidenceType": "IMPLIED",
            "justification": "1면 칠해진 정육면체 개수 식에 대입함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "0면 칠해진 개수 (n-2)^3=125에서 n-2=5를 구해 6(n-2)^2을 계산함"
      },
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-2\\le x\\le 1$에서 이차함수 $y=x^2+2x+k^2-3$의 최솟값이 $5$일 때, 이 범위에서 이차함수의 최댓값을 구하시오. (단, $k$는 실수) [4.1점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$y=(x+1)^2+k^2-4$에서 축 $x=-1$이 구간 $-2\\le x\\le 1$에 포함된다.\n아래로 볼록하므로 최솟값은 $x=-1$일 때 $k^2-4$이다.\n$$k^2-4=5 \\implies k^2=9$$\n축 $x=-1$로부터 더 멀리 떨어진 경계값 $x=1$에서 최댓값을 가지므로\n최댓값은 $(1+1)^2+k^2-4=4+9-4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 아래로 볼록 이차함수의 최솟값 조건으로 k^2을 구한 뒤 최댓값을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 경계 함숫값 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록·최댓값 주어짐 조건을 아래로 볼록·최솟값 주어짐 조건으로 전환한 문항이다.",
    "level": "중",
    "primaryMethod": "표준형 $(x+1)^2+k^2-4$에서 최솟값 $k^2-4=5$로부터 $k^2=9$를 구해 $x=1$의 최댓값을 계산한다.",
    "decisiveStep": "$k=\\pm 3$을 나눌 필요 없이 $k^2=9$ 자체를 대입하여 최댓값을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 제한 구간 최솟값으로 k^2 결정 후 최댓값 계산"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이 범위에서 이차함수의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축 $x=-1$이 구간 $-2\\le x\\le 1$에 포함된다.",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축 위치와 끝점 거리 비교로 최솟값과 최댓값 위치를 판정함"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $5$일 때"
          }
        ],
        "condition": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+2x+k^2-3$의"
          }
        ]
      },
      "reasons": {
        "method": "표준형에서 최솟값 조건으로 k^2을 구하고 가장 먼 끝점에서 최댓값을 구함"
      },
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "다항식",
      "인수분해"
    ],
    "content": "다항식 $(x-1)(x+1)(x+3)(x+5)-a$가 $(x-2)(x+b)f(x)$로 인수분해될 때, 두 자연수 $a$, $b$와 이차식 $f(x)$에 대하여 $a+f(b)$의 값을 구하면? [4.3점]",
    "choices": [
      "$145$",
      "$155$",
      "$165$",
      "$185$",
      "$175$"
    ],
    "answer": "⑤",
    "solution": "$(x-1)(x+5)=x^2+4x-5$, $(x+1)(x+3)=x^2+4x+3$이므로 $t=x^2+4x$로 치환하면\n$$(t-5)(t+3)-a=t^2-2t-15-a$$\n이 식이 $x-2$를 인수로 가지므로 $x=2$, 즉 $t=2^2+4\\cdot 2=12$를 대입하면 $0$이 된다.\n$$12^2-2\\cdot 12-15-a=144-24-15-a=105-a=0 \\implies a=105$$\n따라서 $t^2-2t-120=(t-12)(t+10)=(x^2+4x-12)(x^2+4x+10)=(x-2)(x+6)(x^2+4x+10)$이다.\n그러므로 $b=6$, $f(x)=x^2+4x+10$이고,\n$$a+f(b)=105+(6^2+4\\cdot 6+10)=105+70=175$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 전개를 짝지어 치환한 뒤 인수정리로 상수 a를 구해 이차식 인수 f(x)까지 결정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 전개와 인수정리, 이차식 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 짝짓기 치환과 인수정리 $x=2$ 대입으로 $a, b, f(x)$를 모두 결정하는 문항이다.",
    "level": "중상",
    "primaryMethod": "상수항 합이 같도록 $(x-1)(x+5)$와 $(x+1)(x+3)$을 짝지어 치환하고, $x=2$ 대입으로 $a=105$를 구한다.",
    "decisiveStep": "$x=2$를 $t=x^2+4x$에 대입한 $t=12$로 $a$를 먼저 구해 인수분해를 완성한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-014(DIRECT_ACTIVE): 네 일차식 곱 치환 인수분해와 인수정리 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "$(x-2)(x+b)f(x)$로 인수분해될 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(t-12)(t+10)=(x^2+4x-12)(x^2+4x+10)",
            "evidenceType": "IMPLIED",
            "justification": "공통부분을 치환하고 인수정리로 a를 구한 뒤 인수분해함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-1)(x+1)(x+3)(x+5)-a$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "일차식을 짝지어 t=x^2+4x로 치환하고 x=2 대입으로 a를 구해 인수분해함"
      },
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수"
    ],
    "content": "허수 $z$에 대하여 $z-\\dfrac{4}{\\overline{z}}$와 $\\dfrac{2+z}{\\overline{z}}$가 모두 실수일 때, $z\\overline{z}-(z+\\overline{z})$의 값을 구하면? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.2점]",
    "choices": [
      "$6$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "복소수 $w$가 실수이면 $w=\\overline{w}$이다.\n$z-\\dfrac{4}{\\overline{z}}$가 실수이므로\n$$z-\\dfrac{4}{\\overline{z}}=\\overline{z}-\\dfrac{4}{z} \\implies z-\\overline{z}=4\\left(\\dfrac{1}{\\overline{z}}-\\dfrac{1}{z}\\right)=\\dfrac{4(z-\\overline{z})}{z\\overline{z}}$$\n$z$는 허수이므로 $z-\\overline{z}\\ne 0$이고, 따라서 $z\\overline{z}=4$이다.\n또 $\\dfrac{2+z}{\\overline{z}}$가 실수이므로\n$$\\dfrac{2+z}{\\overline{z}}=\\dfrac{2+\\overline{z}}{z} \\implies (2+z)z=(2+\\overline{z})\\overline{z} \\implies (z-\\overline{z})(z+\\overline{z}+2)=0$$\n$z-\\overline{z}\\ne 0$이므로 $z+\\overline{z}=-2$이다.\n(이때 $z, \\overline{z}$는 $t^2+2t+4=0$의 두 허근으로 존재한다.)\n따라서 $z\\overline{z}-(z+\\overline{z})=4-(-2)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 두 복소수 식이 실수라는 조건에 w=w̄ 성질을 적용해 z z̄와 z+z̄를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 상등 조건과 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 복소수 식의 실수 조건에서 $z\\overline{z}$와 $z+\\overline{z}$를 동시에 도출하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "두 식에 실수 조건 $w=\\overline{w}$를 각각 적용하고 허수 조건 $z-\\overline{z}\\ne 0$으로 약분하여 $z\\overline{z}=4$와 $z+\\overline{z}=-2$를 구한다.",
    "decisiveStep": "$z-\\overline{z}\\ne 0$을 이용해 공통인수 $z-\\overline{z}$를 안전하게 소거한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "high1.json H1-RPM-024(DIRECT_ACTIVE): w=w̄ 실수 판정 조건 두 개 연립으로 z z̄와 z+z̄ 계산"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "복소수 $w$가 실수이면 $w=\\overline{w}$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "실수 조건을 켤레복소수와 같다는 식으로 변환함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모두 실수일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 식에 w=w̄ 조건을 적용해 z-z̄≠0으로 약분하여 합과 곱을 구함"
      },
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "이차방정식"
    ],
    "content": "이차방정식 $x^2-5x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 세 점 $(\\alpha, \\beta)$, $(\\beta, \\alpha)$, $(0, 2)$를 지나는 이차함수 $y=f(x)$에 대하여 $f(4)$의 값을 구하면? [4.4점]",
    "choices": [
      "$-2$",
      "$0$",
      "$4$",
      "$6$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$이므로 $\\beta=5-\\alpha$, $\\alpha=5-\\beta$이다.\n즉 두 점 $(\\alpha, \\beta)$, $(\\beta, \\alpha)$는 직선 $y=5-x$ 위의 점이다.\n따라서 방정식 $f(x)-(5-x)=0$의 두 근이 $\\alpha, \\beta$이므로 최고차항 계수를 $a$ ($a\\ne 0$)라 하면\n$$f(x)-(5-x)=a(x^2-5x+3)$$\n$y=f(x)$가 점 $(0, 2)$를 지나므로 $x=0$을 대입하면\n$$2-5=a\\cdot 3 \\implies a=-1$$\n그러므로 $f(x)=-(x^2-5x+3)+5-x=-x^2+4x+2$이고, $f(4)=-16+16+2=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 합 조건으로 두 점 (α, β), (β, α)를 직선 y=5-x 위의 점으로 해석해 이차함수를 결정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 차의 함수 구성만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(0, 2)$를 지나도록 설정해 최고차항 계수 $a=-1$인 위로 볼록 포물선을 복원하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$\\alpha+\\beta=5$에서 $(\\alpha, \\beta), (\\beta, \\alpha)$가 $y=5-x$ 위임을 포착해 $f(x)-(5-x)=a(x^2-5x+3)$을 세운다.",
    "decisiveStep": "두 좌표를 직접 대입하지 않고 $\\beta=5-\\alpha$ 관계를 이용해 $f(x)+x-5$의 두 근을 $\\alpha, \\beta$로 둔다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 교차 좌표 (α,β), (β,α)와 한 점으로 이차함수 결정"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$에 대하여 $f(4)$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+3=0$의 두 근을"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "두 점 $(\\alpha, \\beta)$, $(\\beta, \\alpha)$는 직선 $y=5-x$ 위의 점이다.",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계 α+β=5를 이용해 두 점의 직선 관계를 찾음"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "α+β=5를 이용해 f(x)-(5-x)=a(x^2-5x+3)을 세우고 (0, 2)로 a를 구함"
      },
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "축",
      "최댓값"
    ],
    "content": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때, $f(4)$의 값을 구하면? [4.5점]\n(가) 모든 실수 $x$에 대하여 $f(2-x)=f(2+x)$이다.\n(나) $1\\le x\\le 4$에서 함수 $y=f(x)$의 최댓값은 $8$, 최솟값은 $0$이다.\n(다) 이차함수 $y=f(x)$의 그래프와 직선 $y=4x-10$은 접한다.",
    "choices": [
      "$8$",
      "$4$",
      "$6$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의하여 대칭축이 $x=2$이므로 $f(x)=a(x-2)^2+q$ ($a\\ne 0$)라 하자.\n(i) $a>0$일 때: 구간 $1\\le x\\le 4$에서 최솟값은 $f(2)=q=0$이고, 최댓값은 $f(4)=4a+q=8$이므로 $a=2$이다.\n이때 $f(x)=2(x-2)^2$과 직선 $y=4x-10$을 연립하면\n$$2x^2-8x+8=4x-10 \\implies 2x^2-12x+18=2(x-3)^2=0$$\n판별식 $D=0$이므로 조건 (다)를 만족시킨다.\n(ii) $a<0$일 때: 구간 $1\\le x\\le 4$에서 최댓값은 $f(2)=q=8$, 최솟값은 $f(4)=4a+8=0$이므로 $a=-2$이다.\n이때 $f(x)=-2(x-2)^2+8=-2x^2+8x$와 직선 $y=4x-10$을 연립하면\n$$-2x^2+8x=4x-10 \\implies x^2-2x-5=0$$\n판별식 $\\dfrac{D}{4}=1+5=6\\ne 0$이므로 접하지 않는다.\n따라서 $f(x)=2(x-2)^2$이고 $f(4)=2(4-2)^2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 조건과 구간 최대·최소로 두 포물선 후보(a>0, a<0)를 구한 뒤 직선과의 접선 조건으로 유일 확정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 부호 경우 분류와 판별식 검증만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 $x=2$로 옮기고 $a>0, a<0$ 두 후보 중 접선 조건을 만족하는 하나를 가려내는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "축 $x=2$에서 $a>0$과 $a<0$ 두 경우로 나누어 각각 $(a, q)$를 구한 뒤 직선 $y=4x-10$과 접하는 경우만 선택한다.",
    "decisiveStep": "조건 (나)만으로는 $a>0$과 $a<0$ 두 경우가 모두 가능하므로 조건 (다)의 접선 판별식으로 반드시 검증한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 대칭축·구간 최대·최소·접선 조건 결합 이차함수 결정"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "대칭축이 $x=2$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "f(2-x)=f(2+x) 대칭 조건으로 축을 구함"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은 $8$, 최솟값은 $0$이다."
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이므로 조건 (다)를 만족시킨다.",
            "evidenceType": "EXPLICIT",
            "justification": "두 후보 중 직선과 접하는 경우를 판별식으로 확인함"
          }
        ]
      },
      "reasons": {
        "method": "대칭축 x=2와 구간 최대·최소로 두 후보를 구한 뒤 접선 판별식으로 유일 확정함"
      },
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
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수"
    ],
    "content": "등식 $\\sqrt{-3}\\sqrt{-27}+\\dfrac{\\sqrt{32}}{\\sqrt{-2}}-\\sqrt{-5}\\sqrt{20}=a+bi$를 만족시키는 실수 $a$, $b$에 대하여 $a+b$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [],
    "answer": "$-23$",
    "solution": "각 항을 허수단위 $i$를 사용하여 정리하면\n$$\\sqrt{-3}\\sqrt{-27}=(\\sqrt{3}i)(\\sqrt{27}i)=\\sqrt{81}i^2=-9$$\n$$\\dfrac{\\sqrt{32}}{\\sqrt{-2}}=\\dfrac{\\sqrt{32}}{\\sqrt{2}i}=\\dfrac{4}{i}=-4i$$\n$$\\sqrt{-5}\\sqrt{20}=(\\sqrt{5}i)\\sqrt{20}=\\sqrt{100}i=10i$$\n따라서 좌변은 $-9-4i-10i=-9-14i$이므로 $a=-9$, $b=-14$이고, $a+b=-23$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 곱셈과 나눗셈을 허수단위 i로 계산하여 실수부와 허수부의 합을 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수 제곱근의 i 변환 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 수치 조합으로 음수의 제곱근 곱셈·나눗셈 부호 처리를 점검하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "각 음수의 제곱근을 $\\sqrt{k}\\,i$ 꼴로 고쳐 계산한 뒤 실수부 $a$와 허수부 $b$를 분리한다.",
    "decisiveStep": "$\\dfrac{\\sqrt{32}}{\\sqrt{-2}}=\\dfrac{4}{i}=-4i$에서 분모의 $i$를 실수화할 때 부호가 음수가 됨에 주의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-023(DIRECT_ACTIVE): 음수의 제곱근 사칙연산 후 실수부·허수부 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여 $a+b$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "각 항을 허수단위 $i$를 사용하여 정리하면",
            "evidenceType": "IMPLIED",
            "justification": "음수 제곱근을 복소수 i 표현으로 바꾸어 계산함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "음수 제곱근을 i로 고쳐 정리한 뒤 실수부와 허수부의 합을 구함"
      },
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
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "곱셈공식"
    ],
    "content": "$x>1$인 실수 $x$에 대하여 $x^2-5x+1=0$일 때, $x^3-\\dfrac{1}{x^3}$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$24\\sqrt{21}$",
    "solution": "$x>1$이므로 $x\\ne 0$이다. $x^2-5x+1=0$의 양변을 $x$로 나누면\n$$x+\\dfrac{1}{x}=5$$\n$x>1$이므로 $x-\\dfrac{1}{x}>0$이고,\n$$\\left(x-\\dfrac{1}{x}\\right)^2=\\left(x+\\dfrac{1}{x}\\right)^2-4=25-4=21 \\implies x-\\dfrac{1}{x}=\\sqrt{21}$$\n따라서 곱셈 공식의 변형에 의하여\n$$x^3-\\dfrac{1}{x^3}=\\left(x-\\dfrac{1}{x}\\right)^3+3\\left(x-\\dfrac{1}{x}\\right)=(\\sqrt{21})^3+3\\sqrt{21}=21\\sqrt{21}+3\\sqrt{21}=24\\sqrt{21}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식을 x로 나누어 합을 구한 뒤 x>1 조건으로 차의 부호를 정해 세제곱의 차를 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합 대신 세제곱의 차를 묻고 $x>1$ 조건으로 $x-\\frac{1}{x}>0$ 부호를 판별하게 한 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $x$로 나누어 $x+\\dfrac{1}{x}=5$를 얻고, $x>1$ 조건으로 $x-\\dfrac{1}{x}=\\sqrt{21}$을 구한 뒤 세제곱의 차 공식에 대입한다.",
    "decisiveStep": "$x>1$ 조건에서 $x-\\dfrac{1}{x}>0$임을 확인해 $\\sqrt{21}$의 양수 부호를 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 역수 합에서 차의 부호 판정 후 세제곱의 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "따라서 곱셈 공식의 변형에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "세제곱의 차 곱셈공식 변형을 적용함"
          }
        ],
        "method": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$x>1$인 실수 $x$에 대하여"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2-5x+1=0$일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "양변을 x로 나누어 합을 구한 뒤 x>1 조건으로 차의 부호를 정해 세제곱의 차를 계산함"
      },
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "인수정리"
    ],
    "content": "$x$에 대한 다항식 $f(x)$가 다음 조건을 만족시킨다.\n(가) 두 다항식 $f(x)-2x^3$과 $ax^2-3x+1$의 최고차항이 서로 같다. (단, $a\\ne 0$인 실수)\n(나) $f(x)$를 $x-1$로 나눈 나머지와 $x+2$로 나눈 나머지가 모두 $5$이다.\n(다) $f(x)$를 $x-2$로 나눈 나머지는 $25$이다.\n$f(3)$의 값을 구하는 풀이과정을 자세히 서술하시오. [7점]",
    "choices": [],
    "answer": "$75$",
    "solution": "조건 (가)에서 $a\\ne 0$이므로 $f(x)-2x^3$의 최고차항이 $ax^2$이다. 즉 $f(x)$는 최고차항이 $2x^3$인 삼차다항식이다.\n조건 (나)에 의하여 $f(1)=f(-2)=5$이므로 $f(x)-5$는 $x-1$과 $x+2$를 인수로 가진다.\n따라서 상수 $k$에 대하여\n$$f(x)-5=(x-1)(x+2)(2x+k)$$\n조건 (다)에 의하여 $f(2)=25$이므로 $x=2$를 대입하면\n$$25-5=(2-1)(2+2)(4+k) \\implies 20=4(4+k) \\implies k=1$$\n따라서 $f(x)=(x-1)(x+2)(2x+1)+5$이다. (이때 $x^2$의 계수는 $3\\ne 0$이므로 조건 (가)를 만족시킨다.)\n그러므로 $f(3)=(3-1)(3+2)(2\\cdot 3+1)+5=2\\cdot 5\\cdot 7+5=75$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 최고차항 조건과 두 나머지정리 조건을 결합해 삼차다항식을 결정하고 함숫값을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 해석과 인수정리 식 구성만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수와 나머지 조건을 바꾸어 $f(3)$을 구하게 한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)에서 $f(x)$가 최고차항 계수 $2$인 삼차식임을 파악하고, 조건 (나)로 $f(x)-5=(x-1)(x+2)(2x+k)$를 세운다.",
    "decisiveStep": "조건 (가)의 의미가 $f(x)=2x^3+ax^2+\\cdots$임을 정확히 해석해야 $2x+k$를 세울 수 있다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 최고차항 조건과 나머지정리 결합 삼차다항식 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 다항식 $f(x)$가"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$f(x)-5$는 $x-1$과 $x+2$를 인수로 가진다.",
            "evidenceType": "EXPLICIT",
            "justification": "f(1)=f(-2)=5 조건에 인수정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나눈 나머지가 모두 $5$이다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "최고차항 조건으로 차수와 계수를 정하고 인수정리로 f(x)-5를 구성함"
      },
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
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식"
    ],
    "content": "이차방정식 $x^2+ax+b=0$의 두 근이 $1$, $\\alpha$이고, 이차방정식 $x^2-(b-1)x+a-2=0$의 두 근이 $2$, $\\beta$일 때, $\\alpha$, $\\beta$를 두 근으로 하는 이차방정식이 $x^2+mx+n=0$이다. 이때 $m+n$의 값을 구하는 풀이과정을 자세히 서술하시오. (단, $a$, $b$, $m$, $n$은 상수) [7점]",
    "choices": [],
    "answer": "$-1$",
    "solution": "이차방정식 $x^2+ax+b=0$의 한 근이 $1$이므로 $x=1$을 대입하면\n$$1+a+b=0 \\implies a+b=-1$$\n이차방정식 $x^2-(b-1)x+a-2=0$의 한 근이 $2$이므로 $x=2$를 대입하면\n$$4-2(b-1)+a-2=0 \\implies a-2b=-4$$\n두 식을 연립하여 빼면 $3b=3$이므로 $b=1$, $a=-2$이다.\n따라서 첫 번째 방정식은 $x^2-2x+1=0$이므로 다른 근은 $\\alpha=1$이고,\n두 번째 방정식은 $x^2-4=0$이므로 다른 근은 $\\beta=-2$이다.\n$\\alpha=1, \\beta=-2$를 두 근으로 하는 이차방정식은 $(x-1)(x+2)=x^2+x-2=0$이므로 $m=1$, $n=-2$이다.\n그러므로 $m+n=1+(-2)=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 주어진 근을 대입해 계수를 구한 뒤 나머지 두 근으로 새 이차방정식을 세우는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근 대입 연립과 새 이차방정식 작성만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 근을 양수 $1, 2$로 바꾸어 연립 후 새 이차방정식 계수 합을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "각 방정식에 주어진 근 $1, 2$를 대입해 $a=-2, b=1$을 구하고, $\\alpha=1, \\beta=-2$로 새 이차방정식을 세운다.",
    "decisiveStep": "두 방정식의 계수를 먼저 확정하면 중근 여부와 무관하게 $\\alpha, \\beta$가 바로 구해진다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_ACTIVE): 두 이차방정식 계수 연립 결정 후 새 이차방정식 작성"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "두 근으로 하는 이차방정식이 $x^2+mx+n=0$이다."
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "이차방정식 $x^2+ax+b=0$의 한 근이 $1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "주어진 근 대입 후 연립해 계수를 확정하고 새 방정식을 작성함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$의 두 근이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "주어진 근 1, 2를 대입해 a, b를 구하고 α, β로 새 이차방정식을 세움"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=\\dfrac{1}{2}x^2-2x+5$의 그래프에 접하고 점 $(0, -3)$을 지나는 두 직선의 방정식을 구하는 풀이과정을 자세히 서술하시오. [7점]",
    "choices": [],
    "answer": "$y=2x-3$ 또는 $y=-6x-3$",
    "solution": "점 $(0, -3)$을 지나는 직선의 기울기를 $m$이라 하면 직선의 방정식은 $y=mx-3$이다.\n(기울기가 존재하지 않는 $y$축은 이차함수와 한 점에서만 만나지만 접선이 아니다.)\n이차함수와 직선의 방정식을 연립하면\n$$\\dfrac{1}{2}x^2-2x+5=mx-3 \\implies x^2-2(m+2)x+16=0$$\n접하므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(m+2)^2-16=0 \\implies m+2=\\pm 4$$\n따라서 $m=2$ 또는 $m=-6$이다.\n그러므로 구하는 두 직선의 방정식은 $y=2x-3$ 또는 $y=-6x-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 밖의 한 점에서 그은 두 접선의 기울기를 판별식 D=0으로 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선 설정과 연립방정식 짝수 판별식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 포물선 밖의 점 $(0, -3)$에서 그은 두 접선을 판별식으로 구하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "점 $(0, -3)$을 지나는 직선을 $y=mx-3$으로 놓고 포물선과 연립한 이차방정식의 판별식 $D=0$을 풀어 두 기울기 $m$을 구한다.",
    "decisiveStep": "두 직선 모두 구해야 하므로 $(m+2)^2=16$에서 $m+2=\\pm 4$의 두 해를 빠짐없이 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 곡선 밖 점에서 그은 포물선 두 접선 결정"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=\\dfrac{1}{2}x^2-2x+5$의 그래프에 접하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "접선 조건으로 연립방정식 판별식 D/4=0을 적용함"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "그래프에 접하고 점 $(0, -3)$을 지나는"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "y=mx-3을 연립하고 판별식 D/4=0을 풀어 두 접선의 방정식을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
