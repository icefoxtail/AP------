/* 2019학년도 순천여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "19_순천여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "19_순천여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "19_순천여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/19_순천여고_1학기_중간_고1_기출.js",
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "다항식",
    "tags": [
      "다항식"
    ],
    "content": "다음 중 다항식 $3x^4-2x^2y^3+5xy-7y^2+4$에 대한 설명으로 옳은 것은? [3.6점]",
    "choices": [
      "$x$에 대한 사차식이고 상수항은 $4$이다.",
      "$y$에 대한 삼차식이고 $y^3$의 계수는 $2x^2$이다.",
      "$x$, $y$에 대한 사차식이다.",
      "$x$에 대한 내림차순으로 정리하면 $4-7y^2+5xy-2x^2y^3+3x^4$이다.",
      "$y$에 대한 일차항의 계수는 $5x$이다."
    ],
    "answer": "⑤",
    "solution": "① $x$를 포함하지 않는 항을 모으면 $-7y^2+4$이므로, $x$에 대한 상수항이 $4$라는 설명은 틀리다.\n② $y^3$의 계수는 $-2x^2$이므로 보기의 부호가 틀리다.\n③ 항 $-2x^2y^3$의 전체 차수는 $2+3=5$이고 이것이 가장 높으므로, $x$, $y$에 대한 $5$차식이다.\n④ 보기의 식은 $x$의 차수가 낮은 항부터 나열한 오름차순이다.\n⑤ $y$에 대한 일차항은 $5xy=(5x)y$이므로, 일차항의 계수는 $5x$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다변수 다항식의 특정 문자에 대한 차수·계수·상수항·정리 방식의 정의를 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 용어 정의 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳지 않은 것 고르기 형식을 옳은 것 고르기로 바꾸고 다변수 차수와 상수항 개념을 묻는 문항이다.",
    "level": "하",
    "primaryMethod": "기준 문자 $x$ 또는 $y$에 따라 상수항, 계수, 차수, 내림차순의 정의를 하나씩 확인한다.",
    "decisiveStep": "두 문자 $x, y$가 모두 들어 있는 항 $-2x^2y^3$의 $x, y$에 대한 차수가 $5$임을 정확히 판정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "차수·계수 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-001(DIRECT_ACTIVE): 다변수 다항식의 차수·계수·상수항 판별"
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
            "quote": "다항식 $3x^4-2x^2y^3+5xy-7y^2+4$에 대한"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "$y$에 대한 일차항은 $5xy=(5x)y$이므로 계수는 $5x$이다.",
            "evidenceType": "IMPLIED",
            "justification": "기준 문자 y에 대한 일차항 계수를 판정함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3x^4-2x^2y^3+5xy-7y^2+4$에 대한"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "기준 문자별 차수·상수항·계수·정리 순서의 정의로 옳은 설명을 판별함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "rpmPrimaryRecordId": "H1-RPM-001"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": null,
    "category": "다항식",
    "tags": [
      "다항식",
      "나머지정리",
      "나머지"
    ],
    "content": "다항식 $P(x)=2x^3+ax^2-3x+5$를 $x-1$로 나누었을 때의 나머지가 $6$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a$는 상수) [3.6점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $P(1)=6$이므로\n$$2(1)^3+a(1)^2-3(1)+5=a+4=6 \\implies a=2$$\n따라서 $P(x)=2x^3+2x^2-3x+5$이고, $x+1$로 나누었을 때의 나머지는\n$$P(-1)=2(-1)^3+2(-1)^2-3(-1)+5=-2+2+3+5=8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리로 미정계수를 구한 뒤 다른 일차식으로 나눈 나머지를 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 두 번 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 나머지 조건으로 미정계수 $a$를 먼저 확정하고 $x+1$ 나머지를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$P(1)=6$에서 $a=2$를 구한 뒤 $P(-1)$을 계산한다.",
    "decisiveStep": "$x+1$로 나눈 나머지는 $P(1)$이 아니라 $P(-1)$임을 정확히 대입한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-009(DIRECT_ACTIVE): 나머지정리로 계수 결정 후 다른 일차식 나머지 계산"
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
            "quote": "나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(1)=6$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "일차식으로 나눈 나머지 조건에 나머지정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=2x^3+ax^2-3x+5$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "나머지정리로 a를 구한 뒤 P(-1)을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-009"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": null,
    "category": "인수분해",
    "tags": [
      "다항식",
      "인수분해"
    ],
    "content": "다항식 $8x^3-27$을 인수분해하면 $(2x-3)(ax^2+bx+c)$이다. 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.6점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "④",
    "solution": "$8x^3-27=(2x)^3-3^3$이므로 세제곱의 차 인수분해 공식에 의하여\n$$8x^3-27=(2x-3)(4x^2+6x+9)$$\n따라서 $a=4$, $b=6$, $c=9$이므로 $a+b+c=4+6+9=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 차 인수분해 공식을 적용하여 이차인수의 계수 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 붙은 세제곱의 차 공식 $(2x)^3-3^3$으로 확장한 기본 인수분해 문항이다.",
    "level": "하",
    "primaryMethod": "$8x^3-27=(2x)^3-3^3$에 세제곱의 차 공식을 적용해 $4x^2+6x+9$의 계수를 읽는다.",
    "decisiveStep": "$(2x)^2=4x^2$과 $(2x)(3)=6x$의 계수를 정확히 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "합과 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-016(DIRECT_ACTIVE): (2x)^3-3^3 세제곱의 차 인수분해 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다항식 $8x^3-27$을 인수분해하면"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "세제곱의 차 인수분해 공식에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "A^3-B^3 인수분해 공식을 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $8x^3-27$을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "세제곱의 차 인수분해 공식을 적용해 세 상수의 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-016"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수"
    ],
    "content": "복소수 $z_1=(3+2i)(1-i)$의 실수부분을 $a$, $z_2=\\dfrac{4}{1+i}$의 허수부분을 $b$라 할 때, $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$21$",
      "$29$",
      "$33$",
      "$37$",
      "$41$"
    ],
    "answer": "②",
    "solution": "$z_1=(3+2i)(1-i)=3-3i+2i-2i^2=5-i$이므로 실수부분은 $a=5$이다.\n$z_2=\\dfrac{4(1-i)}{(1+i)(1-i)}=\\dfrac{4(1-i)}{2}=2-2i$이므로 허수부분은 $b=-2$이다.\n따라서 $a^2+b^2=5^2+(-2)^2=25+4=29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 곱셈과 나눗셈을 계산해 실수부분과 허수부분의 제곱 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 사칙연산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈과 나눗셈 연산을 선행해 실수부와 허수부를 추출하도록 구성한 문항이다.",
    "level": "하",
    "primaryMethod": "$z_1=5-i$와 $z_2=2-2i$로 정리해 실수부분 $a=5$, 허수부분 $b=-2$를 읽는다.",
    "decisiveStep": "허수부분 $b$는 $-2i$가 아니라 실수 계수 $-2$임에 주의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): 복소수 곱셈·나눗셈 정리 후 실수부·허수부 제곱 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z_1=(3+2i)(1-i)$의 실수부분을"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$z_2=\\dfrac{4}{1+i}$의 허수부분을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "곱셈과 분모 실수화로 z_1, z_2를 정리해 실수부·허수부 제곱의 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-021"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": null,
    "category": "경우의 수",
    "tags": [
      "순열"
    ],
    "content": "`MATHS`에 있는 $5$개의 서로 다른 문자를 일렬로 나열할 때, `M`과 `S`가 양 끝에 오도록 나열하는 경우의 수를 구하면? [3.6점]",
    "choices": [
      "$6$",
      "$12$",
      "$24$",
      "$36$",
      "$48$"
    ],
    "answer": "②",
    "solution": "양 끝에 `M`과 `S`를 배치하는 경우의 수는 $2!=2$가지이다.\n그 각각에 대하여 나머지 $3$개의 문자 `A`, `T`, `H`를 가운데에 일렬로 나열하는 경우의 수는 $3!=6$가지이다.\n따라서 곱의 법칙에 의하여 구하는 경우의 수는 $2\\times 6=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양 끝 제한 조건이 있는 5개 서로 다른 문자의 순열 경우의 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제한 조건 배치와 곱의 법칙 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 ${}_5\\mathrm{P}_3$ 계산을 특정 두 문자 양 끝 고정 제한 순열로 발전시킨 문항이다.",
    "level": "하",
    "primaryMethod": "양 끝에 `M`, `S`를 두는 $2!$가지와 가운데 $3$개 문자를 배열하는 $3!$가지를 곱한다.",
    "decisiveStep": "`M`과 `S`가 서로 자리를 바꾸는 $2!$ 경우를 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "특정 조건 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-125(DIRECT_ACTIVE): 특정 두 문자 양 끝 고정 순열 경우의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "나열하는 경우의 수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 곱의 법칙에 의하여 구하는 경우의 수는 $2\\times 6=12$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "양 끝 제한 조건 순열과 나머지 순열을 곱의 법칙으로 계산함"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "`MATHS`에 있는 $5$개의 서로 다른 문자를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "양 끝 M, S 배치 2!과 가운데 3개 문자 배열 3!을 곱함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "rpmPrimaryRecordId": "H1-RPM-125"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": null,
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "동류항"
    ],
    "content": "두 다항식 $A=3x^2-4x+5$, $B=x^2+2x-3$에 대하여 $2X-A=3B$를 만족시키는 다항식 $X$는? [3.8점]",
    "choices": [
      "$3x^2+x-2$",
      "$3x^2-x-2$",
      "$6x^2+2x-4$",
      "$3x^2+5x-2$",
      "$x^2+x-2$"
    ],
    "answer": "①",
    "solution": "$2X-A=3B$에서 $2X=A+3B$이므로\n$$2X=(3x^2-4x+5)+3(x^2+2x-3)=3x^2-4x+5+3x^2+6x-9=6x^2+2x-4$$\n양변을 $2$로 나누면\n$$X=3x^2+x-2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 일차 방정식 2X-A=3B를 정리해 미지 다항식 X를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항, 동류항 정리, 상수 나눗셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X$ 앞에 계수 $2$가 붙은 $2X-A=3B$ 형태로 변형한 문항이다.",
    "level": "하",
    "primaryMethod": "$2X=A+3B=6x^2+2x-4$를 계산한 뒤 양변을 $2$로 나누어 $X$를 구한다.",
    "decisiveStep": "마지막에 $2X$를 $2$로 나누는 단계를 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 등식 2X-A=3B에서 다항식 X 구하기"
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
            "quote": "만족시키는 다항식 $X$는?"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "3x^2-4x+5+3x^2+6x-9=6x^2+2x-4",
            "evidenceType": "IMPLIED",
            "justification": "상수배 전개 후 동류항 계수를 합산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=3x^2-4x+5$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "2X=A+3B로 정리해 동류항을 합산한 뒤 2로 나누어 X를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "rpmPrimaryRecordId": "H1-RPM-002"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "$\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\cdots+\\dfrac{1}{i^{31}}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$-1$",
      "$-i$",
      "$0$",
      "$1$",
      "$i$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이므로 연속한 $4$개 항의 합은 $-i-1+i+1=0$이다.\n$31=4\\times 7+3$이므로 뒤에서부터 $4$개씩 묶거나 앞에서부터 $4$개씩 $7$묶음을 소거하면 처음 $3$개 항만 남는다.\n따라서 구하는 값은 $\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}=-i-1+i=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 역수의 거듭제곱 주기 4를 이용해 31개 항의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 주기 4 합 소거만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4$의 배수 항에서 $4k+3$($31$)개 역수 항의 합으로 바꾸어 $0$이 아닌 값이 남도록 한 문항이다.",
    "level": "하",
    "primaryMethod": "$4$개 항의 합이 $0$임을 이용해 $31=4\\times 7+3$에서 남은 $3$개 항만 더한다.",
    "decisiveStep": "역수의 합에서도 연속한 $4$개 항의 합이 $0$이 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): i 역수 거듭제곱 31항 합 주기 4 소거"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "연속한 $4$개 항의 합은 $-i-1+i+1=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "i 역수의 거듭제곱 주기 4로 합을 소거함"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\cdots+\\dfrac{1}{i^{31}}"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "1/i 거듭제곱의 주기 4 합 소거 후 남은 3개 항을 더함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-025"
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": null,
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "곱셈공식"
    ],
    "content": "이차방정식 $x^2-5x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값을 구하면? [3.8점]",
    "choices": [
      "$\\dfrac{5}{3}$",
      "$\\dfrac{19}{9}$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{17}{3}$",
      "$\\dfrac{19}{3}$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=3$이다.\n통분하면\n$$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{5^2-2\\cdot 3}{3}=\\dfrac{19}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 비의 합을 통분해 근과 계수의 관계로 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 제곱의 합 공식 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{\\alpha}+\\frac{1}{\\beta}$를 $\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}$로 확장한 문항이다.",
    "level": "하",
    "primaryMethod": "$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}$로 변형해 합 $5$, 곱 $3$을 대입한다.",
    "decisiveStep": "분자 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$를 정확히 전개한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 두 근의 비의 합 통분 후 근과 계수의 관계 적용"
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
            "quote": "이차방정식 $x^2-5x+3=0$의 두 근을"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}",
            "evidenceType": "IMPLIED",
            "justification": "통분 후 제곱의 합 곱셈공식 변형을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+3=0$의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분수식을 통분한 뒤 근과 계수의 관계와 제곱의 합 공식을 적용함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-029"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "다항식의 연산",
    "tags": [
      "곱셈공식",
      "동류항"
    ],
    "content": "$(x+1)(x-1)(x^2+x+1)(x^2-x+1)-(x^3-2)^2$을 간단히 하면? [4점]",
    "choices": [
      "$4x^3+3$",
      "$4x^3-5$",
      "$-4x^3-5$",
      "$4x^3-3$",
      "$-4x^3+3$"
    ],
    "answer": "②",
    "solution": "앞부분을 짝지어 곱셈 공식을 적용하면\n$$(x+1)(x^2-x+1)\\cdot(x-1)(x^2+x+1)=(x^3+1)(x^3-1)=x^6-1$$\n뒷부분을 전개하면 $(x^3-2)^2=x^6-4x^3+4$이다.\n따라서 구하는 식은\n$$(x^6-1)-(x^6-4x^3+4)=4x^3-5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 합·차 공식과 완전제곱식 전개를 결합해 다항식을 간단히 하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝지어 전개하기와 동류항 소거만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $a^6-b^6$ 전개에 $-(x^3-2)^2$을 결합해 $x^6$이 소거되도록 구성한 문항이다.",
    "level": "중하",
    "primaryMethod": "$(x+1)(x^2-x+1)=x^3+1$, $(x-1)(x^2+x+1)=x^3-1$로 짝지어 $x^6-1$을 얻은 뒤 $(x^3-2)^2$을 뺀다.",
    "decisiveStep": "두 짝의 곱이 $x^6-1$로 간단해지므로 $x^6$ 항이 소거됨을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 세제곱 공식 짝지어 전개 후 완전제곱식 뺄셈"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "짝지어 곱셈 공식을 적용하면",
            "evidenceType": "EXPLICIT",
            "justification": "세제곱의 합·차 및 합차 공식을 순서대로 적용함"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "(x^6-1)-(x^6-4x^3+4)=4x^3-5",
            "evidenceType": "IMPLIED",
            "justification": "전개 후 x^6과 상수항 동류항을 정리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "(x+1)(x-1)(x^2+x+1)(x^2-x+1)-(x^3-2)^2$을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인수를 짝지어 x^6-1로 전개한 뒤 (x^3-2)^2을 빼서 동류항을 정리함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": null,
    "category": "직선의 방정식",
    "tags": [
      "항등식",
      "연립방정식"
    ],
    "content": "직선 $(2k+1)x-(k-1)y-3k-6=0$이 실수 $k$의 값에 관계없이 항상 점 $P(a, b)$를 지날 때, $a^2+b^2$의 값은? (단, $a$, $b$는 실수) [4점]",
    "choices": [
      "$10$",
      "$13$",
      "$18$",
      "$20$",
      "$25$"
    ],
    "answer": "③",
    "solution": "주어진 직선의 방정식을 실수 $k$에 대하여 내림차순으로 정리하면\n$$(2x-y-3)k+(x+y-6)=0$$\n이 등식이 $k$의 값에 관계없이 항상 성립하므로\n$$2x-y-3=0,\\quad x+y-6=0$$\n두 식을 더하면 $3x-9=0$이므로 $x=3$, $y=3$이다.\n따라서 정점 $P$의 좌표는 $(3, 3)$이므로 $a^2+b^2=3^2+3^2=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 k에 대한 직선의 방정식을 k의 항등식으로 정리해 정점 좌표를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k에 대한 내림차순 정리와 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준 직선 형태를 일반형 음함수 직선으로 바꾸어 $k$에 대한 정리를 직접 수행하게 한 문항이다.",
    "level": "중하",
    "primaryMethod": "$k$에 대해 $(2x-y-3)k+(x+y-6)=0$으로 묶은 뒤 두 일차식을 연립해 정점 $(3, 3)$을 구한다.",
    "decisiveStep": "$-(k-1)y=-ky+y$의 부호를 정확히 분배해 $k$에 관한 항등식으로 정리한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): k에 관한 항등식 정리로 정점 좌표 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "이 등식이 $k$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 조건으로 계수와 상수항을 0으로 놓음"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 더하면 $3x-9=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "두 일차식을 연립해 정점 (3, 3)을 구함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값에 관계없이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "k에 대해 내림차순 정리하고 항등식 조건을 연립해 정점 좌표를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-007"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수의 계산",
    "tags": [
      "복소수",
      "실수"
    ],
    "content": "다음 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4점]\n<보기>\nㄱ. $\\sqrt{(-3)^2}+(\\sqrt{-4})^2=-1$\nㄴ. $\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=-2i$\nㄷ. $\\sqrt{-2}\\times\\sqrt{-8}=-4$\nㄹ. $\\sqrt{3}(\\sqrt{3}-\\sqrt{-2})=3+\\sqrt{6}i$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. $\\sqrt{(-3)^2}+(\\sqrt{-4})^2=3+(2i)^2=3-4=-1$ (참)\nㄴ. $\\dfrac{\\sqrt{12}}{\\sqrt{-3}}=\\dfrac{2\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{2}{i}=-2i$ (참)\nㄷ. $\\sqrt{-2}\\times\\sqrt{-8}=(\\sqrt{2}i)(2\\sqrt{2}i)=4i^2=-4$ (참)\nㄹ. $\\sqrt{3}(\\sqrt{3}-\\sqrt{-2})=\\sqrt{3}(\\sqrt{3}-\\sqrt{2}i)=3-\\sqrt{6}i\\ne 3+\\sqrt{6}i$ (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 사칙연산의 참·거짓을 판별하는 합답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "음수 제곱근의 i 변환 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복수 정답 문항을 단일 정답 합답형(<보기> ㄱ,ㄴ,ㄷ,ㄹ)으로 정돈한 문항이다.",
    "level": "중",
    "primaryMethod": "음수의 제곱근을 $\\sqrt{a}i$로 변환하여 각 보기의 좌변과 우변이 같은지 계산한다.",
    "decisiveStep": "분모 $\\dfrac{2}{i}=-2i$와 곱셈 $(\\sqrt{2}i)(2\\sqrt{2}i)=-4$의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-023(DIRECT_ACTIVE): 음수의 제곱근 연산 진위 합답형 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "\\dfrac{2}{i}=-2i",
            "evidenceType": "IMPLIED",
            "justification": "음수 제곱근을 허수단위 i로 변환해 연산함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "3+(2i)^2=3-4=-1",
            "evidenceType": "IMPLIED",
            "justification": "제곱근과 허수단위의 성질을 적용함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "음수의 제곱근을 i 표현으로 바꾸어 각 보기의 연산 결과를 검증함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_AUDIT",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-023"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": null,
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-6x+2k-1=0$이 실근을 갖지 않도록 하는 자연수 $k$의 최솟값은? [4점]",
    "choices": [
      "$4$",
      "$6$",
      "$7$",
      "$8$",
      "$11$"
    ],
    "answer": "②",
    "solution": "이차방정식이 실근을 갖지 않으려면 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-3)^2-(2k-1)=9-2k+1=10-2k<0 \\implies k>5$$\n따라서 자연수 $k$의 최솟값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식이 실근을 갖지 않을 조건을 판별식 D<0으로 풀어 자연수 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 조건 개수를 허근 조건($D<0$) 자연수 최솟값으로 전환한 문항이다.",
    "level": "하",
    "primaryMethod": "허근 조건 $\\dfrac{D}{4}=10-2k<0$에서 $k>5$를 얻고 자연수 최솟값 $6$을 구한다.",
    "decisiveStep": "$k>5$에서 등호가 빠지므로 최솟값이 $5$가 아니라 $6$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 허근 조건 D<0 자연수 최솟값 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖지 않도록 하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "실근이 없을 조건으로 판별식 D/4<0을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "짝수 판별식 D/4<0을 풀어 자연수 k의 최솟값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수",
    "tags": [
      "이차방정식",
      "판별식",
      "경우의 수"
    ],
    "content": "한 개의 주사위를 두 번 던져서 첫 번째 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 할 때, 이차방정식 $x^2-(a+b)x+ab+3=0$이 실근을 갖도록 하는 경우의 수를 구하면? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "이차방정식이 실근을 가지려면 판별식 $D\\ge 0$이어야 한다.\n$$D=(a+b)^2-4(ab+3)=a^2-2ab+b^2-12=(a-b)^2-12\\ge 0$$\n따라서 $(a-b)^2\\ge 12$이고 $a, b$는 $1$ 이상 $6$ 이하의 자연수이므로 $|a-b|\\ge 4$, 즉 $|a-b|=4$ 또는 $|a-b|=5$이다.\n(i) $|a-b|=4$인 경우: $(1, 5), (2, 6), (5, 1), (6, 2)$의 $4$가지\n(ii) $|a-b|=5$인 경우: $(1, 6), (6, 1)$의 $2$가지\n따라서 구하는 경우의 수는 $4+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주사위 두 눈으로 만든 이차방정식이 실근을 가질 판별식 조건을 만족하는 순서쌍 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 변형과 경우의 수 나열만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 조건을 실근 조건($D\\ge 0$)으로 바꾸고 상수항 $+3$으로 경우를 분류해 세게 한 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $D=(a-b)^2-12\\ge 0$에서 $|a-b|\\ge 4$를 얻고 주사위 눈 순서쌍 $(a, b)$의 개수를 센다.",
    "decisiveStep": "$(a+b)^2-4ab=(a-b)^2$ 변형을 이용해 부등식을 $|a-b|\\ge 4$로 간단히 만든다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-122(DIRECT_ACTIVE): 판별식 D>=0을 만족하는 주사위 순서쌍 경우의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "경우분류",
            "src": "stem",
            "quote": "실근을 갖도록 하는 경우의 수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D\\ge 0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "실근 조건 D>=0을 (a-b)^2>=12로 정리함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-(a+b)x+ab+3=0$이"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "판별식 D>=(a-b)^2-12>=0에서 |a-b|>=4인 주사위 순서쌍을 셈"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "rpmPrimaryRecordId": "H1-RPM-122"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "인수분해",
    "tags": [
      "곱셈공식"
    ],
    "content": "두 실수 $a$, $b$에 대하여 $(a+b+3)\\{(a+b)^2-3(a+b)+9\\}=35$일 때, $(a+b)^3$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$t=a+b$로 놓으면\n$$(t+3)(t^2-3t+9)=t^3+3^3=t^3+27$$\n주어진 조건에 의하여 $t^3+27=35$이므로 $(a+b)^3=t^3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱의 합 곱셈 공식을 적용해 (a+b)^3의 값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 세제곱의 합 공식 전개만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a-b$의 세제곱 차 구조를 $a+b$의 세제곱 합 구조로 전환한 문항이다.",
    "level": "하",
    "primaryMethod": "$a+b=t$로 치환해 $(t+3)(t^2-3t+9)=t^3+27$임을 이용한다.",
    "decisiveStep": "일일이 전개하지 않고 $(A+B)(A^2-AB+B^2)=A^3+B^3$ 공식을 즉시 적용한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 세제곱의 합 전개 공식으로 (a+b)^3 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$에 대하여"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(t+3)(t^2-3t+9)=t^3+3^3=t^3+27",
            "evidenceType": "IMPLIED",
            "justification": "t=a+b 치환 후 세제곱의 합 곱셈공식을 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "(a+b+3)\\{(a+b)^2-3(a+b)+9\\}=35$일 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "a+b를 t로 치환하고 세제곱의 합 공식을 적용해 t^3을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": null,
    "category": "인수분해",
    "tags": [
      "인수분해",
      "다항식"
    ],
    "content": "$\\dfrac{2022^3-8}{2022\\times 2024+4}$을 계산하면? [4.2점]",
    "choices": [
      "$2020$",
      "$2018$",
      "$2014$",
      "$1010$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$x=2022$라 하면 $2024=x+2$, $8=2^3$이므로\n$$\\dfrac{x^3-2^3}{x(x+2)+4}=\\dfrac{(x-2)(x^2+2x+4)}{x^2+2x+4}=x-2$$\n따라서 구하는 값은 $2022-2=2020$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "큰 수의 세제곱 차 분수식을 문자로 치환한 뒤 인수분해와 약분으로 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 세제곱의 차 인수분해 약분만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합 구조를 세제곱의 차 구조($x^3-8$)로 바꾼 문항이다.",
    "level": "하",
    "primaryMethod": "$2022=x$로 치환하여 분자 $x^3-8$을 인수분해하고 분모 $x^2+2x+4$와 약분한다.",
    "decisiveStep": "세제곱의 차 공식 $x^3-8=(x-2)(x^2+2x+4)$로 분모를 소거한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "합과 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-016(DIRECT_ACTIVE): 치환 후 세제곱의 차 인수분해 약분 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "\\dfrac{(x-2)(x^2+2x+4)}{x^2+2x+4}=x-2",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 인수분해 공식으로 분모와 약분함"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "$x=2022$라 하면 $2024=x+2$",
            "evidenceType": "IMPLIED",
            "justification": "큰 수를 문자 x로 치환해 다항식 나눗셈으로 처리함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "2022^3-8"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "2022를 x로 치환한 뒤 세제곱의 차 인수분해 공식으로 약분해 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-016"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수",
      "켤레복소수",
      "실수"
    ],
    "content": "$0$이 아닌 복소수 $z=(k^2-5k+6)+(k^2-9)i$에 대하여 $\\overline{z}=-z$가 성립할 때, 실수 $k$의 값을 구하면? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [4.2점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$0$이 아닌 복소수 $z$가 $\\overline{z}=-z$를 만족시키므로 $z$는 순허수여야 한다.\n즉 실수부분은 $0$이고 허수부분은 $0$이 아니어야 하므로\n$$k^2-5k+6=(k-2)(k-3)=0 \\implies k=2 \\text{ 또는 } k=3$$\n$$k^2-9\\ne 0 \\implies k\\ne 3 \\text{ 그리고 } k\\ne -3$$\n따라서 조건을 만족시키는 실수 $k$의 값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "0이 아닌 복소수가 z̄=-z를 만족시킬 순허수 조건으로 실수 k를 결정하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순허수 조건 판별과 이차방정식 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{z}=z$(실수 조건)를 $\\overline{z}=-z$(순허수 조건)로 바꾸고 $z\\ne 0$ 함정을 유지한 문항이다.",
    "level": "중",
    "primaryMethod": "$z\\ne 0$이고 $\\overline{z}=-z$이므로 실수부분 $k^2-5k+6=0$, 허수부분 $k^2-9\\ne 0$을 연립한다.",
    "decisiveStep": "$k=3$일 때 허수부분도 $0$이 되어 $z=0$이 되므로 $k=3$을 반드시 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "high1.json H1-RPM-021(DIRECT_ACTIVE): z̄=-z(순허수) 조건과 z≠0 조건으로 k 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $z=(k^2-5k+6)+(k^2-9)i$에 대하여"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값을 구하면?"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "z≠0 및 z̄=-z에서 순허수 조건(실수부=0, 허수부≠0)으로 k를 결정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-021"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": null,
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "중근",
      "나머지정리"
    ],
    "content": "이차식 $f(x)$와 일차식 $g(x)$가 다음 조건을 만족시킨다. [4.5점]\n(가) 방정식 $f(x)-g(x)=0$이 중근 $-1$을 갖는다.\n(나) 두 다항식 $f(x)$, $g(x)$를 $x-2$로 나누었을 때의 나머지는 각각 $20$, $2$이다.\n다항식 $f(x)-g(x)$를 $x+2$로 나누었을 때의 나머지는?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$f(x)$가 이차식이고 $g(x)$가 일차식이므로 $f(x)-g(x)$는 이차식이다.\n조건 (가)에 의하여 $f(x)-g(x)=0$이 중근 $-1$을 가지므로 최고차항 계수를 $a$ ($a\\ne 0$)라 하면\n$$f(x)-g(x)=a(x+1)^2$$\n조건 (나)에 의하여 $f(2)=20$, $g(2)=2$이므로 $x=2$를 대입하면\n$$f(2)-g(2)=20-2=18=a(2+1)^2=9a \\implies a=2$$\n따라서 $f(x)-g(x)=2(x+1)^2$이고, $x+2$로 나누었을 때의 나머지는\n$$f(-2)-g(-2)=2(-2+1)^2=2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식과 일차식의 차가 중근을 갖는다는 조건과 나머지정리를 결합해 식을 확정하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 설정과 나머지정리 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 중근 $-1$과 최고차항 계수 $a=2$ 결정 과정을 결합한 심화 문항이다.",
    "level": "중상",
    "primaryMethod": "$f(x)-g(x)=a(x+1)^2$을 세우고 $f(2)-g(2)=18$을 대입해 $a=2$를 구한 뒤 $x=-2$를 대입한다.",
    "decisiveStep": "이차식의 최고차항 계수가 $1$이 아님을 반영해 $a(x+1)^2$으로 두어야 한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-012(DIRECT_ACTIVE): 중근 조건과 나머지정리 결합으로 f(x)-g(x) 결정"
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
            "quote": "나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "방정식 $f(x)-g(x)=0$이 중근 $-1$을 갖는다."
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $f(x)$, $g(x)$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "f(x)-g(x)=a(x+1)^2으로 두고 나머지정리로 a를 구한 뒤 x=-2를 대입함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_ROOT_VERTEX",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-012"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": null,
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "인수정리"
    ],
    "content": "최고차항의 계수가 $1$인 두 이차식 $f(x)$, $g(x)$에 대하여 $(x-1)f(x)=(x+3)g(x)$가 항상 성립한다. $f(2)=15$일 때, $g(3)$의 값은? [4.5점]",
    "choices": [
      "$8$",
      "$6$",
      "$4$",
      "$3$",
      "$0$"
    ],
    "answer": "①",
    "solution": "항등식 $(x-1)f(x)=(x+3)g(x)$에 $x=1$을 대입하면 $0=4g(1) \\implies g(1)=0$이고,\n$x=-3$을 대입하면 $-4f(-3)=0 \\implies f(-3)=0$이다.\n최고차항의 계수가 $1$인 두 이차식이므로 $f(x)=(x+3)(x-k)$, $g(x)=(x-1)(x-k')$라 하고 항등식에 대입하면\n$$(x-1)(x+3)(x-k)=(x+3)(x-1)(x-k')$$\n따라서 $k=k'$이다.\n$f(2)=15$이므로 $(2+3)(2-k)=15 \\implies 5(2-k)=15 \\implies k=-1$이다.\n그러므로 $g(x)=(x-1)(x+1)$이고, $g(3)=(3-1)(3+1)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식 (x-1)f(x)=(x+3)g(x)에서 두 이차식의 공통인수를 찾아 함숫값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법과 인수정리 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수 $(x-1), (x+3)$과 $g(3)$ 계산을 조합해 다항식 인수 구조를 확인하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$x=1$과 $x=-3$을 대입해 $g(1)=0, f(-3)=0$을 얻고, 양변을 약분해 나머지 일차인수가 같음을 확인한다.",
    "decisiveStep": "두 이차식 $f(x), g(x)$가 나머지 일차인수 $(x-k)$를 공유함을 항등식 양변 비교로 파악한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-011(DIRECT_ACTIVE): 항등식 (x-1)f(x)=(x+3)g(x)에서 두 이차식 복원"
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
            "src": "solution",
            "quote": "항등식 $(x-1)f(x)=(x+3)g(x)$에",
            "evidenceType": "IMPLIED",
            "justification": "다항식 항등식에 x=1, x=-3을 대입해 인수를 찾음"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "f(x)=(x+3)(x-k)$, $g(x)=(x-1)(x-k')$",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 두 이차식의 일차인수를 설정함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$(x-1)f(x)=(x+3)g(x)$가 항상 성립한다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "수치대입으로 각각의 인수를 찾고 나머지 인수가 같음을 이용해 f(x), g(x)를 결정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTOR_THEOREM_FACTOR",
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-011"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": null,
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "이차함수",
      "인수정리"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $f(\\alpha)=f(\\beta)=\\alpha+\\beta$, $f(1)=3$을 만족시키는 이차식 $f(x)$에 대하여 $f(5)$의 값은? [4.5점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$이므로 주어진 조건은 $f(\\alpha)=f(\\beta)=4$이다.\n따라서 이차방정식 $f(x)-4=0$의 두 근이 $\\alpha, \\beta$이고, $\\alpha, \\beta$는 $x^2-4x+2=0$의 두 근이므로\n$$f(x)-4=a(x^2-4x+2)$$\n($a$는 $0$이 아닌 상수)로 놓을 수 있다.\n$f(1)=3$이므로 $x=1$을 대입하면\n$$3-4=a(1-4+2) \\implies -1=-a \\implies a=1$$\n그러므로 $f(x)=x^2-4x+2+4=x^2-4x+6$이고,\n$f(5)=5^2-4\\cdot 5+6=25-20+6=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근 α, β에서의 함숫값이 α+β로 같은 이차식 f(x)를 구성해 f(5)를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 인수정리 식 작성만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 상수를 $\\alpha\\beta$에서 $\\alpha+\\beta$로 바꾸어 이차식 $f(x)$를 복원하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(\\alpha)=f(\\beta)=4$에서 $f(x)-4=a(x^2-4x+2)$를 세우고 $f(1)=3$으로 $a=1$을 결정한다.",
    "decisiveStep": "$f(\\alpha)=\\alpha+\\beta$의 우변을 상수 $4$로 바꾸어 $f(x)-4$가 $x^2-4x+2$로 나누어떨어짐을 포착한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_ACTIVE): f(α)=f(β)=α+β 조건으로 이차식 구성"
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
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "f(x)-4=a(x^2-4x+2)",
            "evidenceType": "IMPLIED",
            "justification": "f(α)=f(β)=4 조건으로 f(x)-4의 인수를 설정함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "만족시키는 이차식 $f(x)$에 대하여"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "α+β=4를 대입해 f(x)-4=a(x^2-4x+2)를 세우고 f(1)=3으로 a를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-030"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": null,
    "category": "순열",
    "tags": [
      "순열",
      "경우의 수"
    ],
    "content": "$5$명의 학생이 일렬로 놓인 같은 모양의 $9$개의 의자에 앉을 때, 어느 두 명도 이웃하지 않도록 앉는 방법의 수를 구하면? [4.5점]",
    "choices": [
      "$1$",
      "$24$",
      "$60$",
      "$96$",
      "$120$"
    ],
    "answer": "⑤",
    "solution": "$5$명의 학생이 앉을 의자를 제외한 빈 의자 $9-5=4$개를 먼저 일렬로 놓는다.\n빈 의자 $4$개의 양 끝과 사이사이에 생기는 자리는 모두 $5$곳($\\_\\,\\square\\,\\_\\,\\square\\,\\_\\,\\square\\,\\_\\,\\square\\,\\_$)이다.\n어느 두 학생도 이웃하지 않으려면 $5$명의 학생이 이 $5$곳의 자리에 각각 $1$명씩 앉아야 하므로 구하는 방법의 수는\n$${}_5\\mathrm{P}_5=5!=120$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "빈 의자 사이에 학생을 배치하여 이웃하지 않는 순열의 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "빈 의자 사이 자리 배치 순열 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5$명의 학생과 $9$개의 의자로 규모를 확장해 이웃하지 않는 배치의 순열을 구하게 한 심화 문항이다.",
    "level": "중상",
    "primaryMethod": "빈 의자 $4$개를 먼저 배열하고 그 사이와 양 끝의 $5$곳에 $5$명의 학생을 나열하는 ${}_5\\mathrm{P}_5$를 계산한다.",
    "decisiveStep": "같은 모양의 빈 의자는 구별되지 않으므로 $4$개의 빈 의자 사이 $5$곳에 $5$명을 순열로 배치한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "특정 조건 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-125(DIRECT_ACTIVE): 빈 의자 사이 배치로 이웃하지 않는 순열 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "이웃하지 않도록 앉는 방법의 수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_5\\mathrm{P}_5=5!=120",
            "evidenceType": "IMPLIED",
            "justification": "빈 의자 사이 5곳에 5명의 학생을 순열로 배치함"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "$5$명의 학생이 일렬로 놓인 같은 모양의 $9$개의 의자에 앉을 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "빈 의자 4개 사이와 양 끝 5곳에 5명을 배열하는 순열 5!을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "rpmPrimaryRecordId": "H1-RPM-125"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": null,
    "category": "항등식과 나머지정리",
    "tags": [
      "다항식",
      "나머지정리",
      "나머지"
    ],
    "content": "[서술형 1번] 다항식 $P(x)$가 다음 조건을 만족시킬 때, $P(3)$을 구하시오. [6점]\n(가) $P(x)$를 $x-1$로 나누었을 때의 나머지가 $5$이다.\n(나) $P(x)$를 $x+2$로 나누었을 때의 나머지가 $-1$이다.\n(다) $P(x)$를 $(x-1)(x+2)$로 나누었을 때의 몫과 나머지는 서로 같다.",
    "choices": [],
    "answer": "$99$",
    "solution": "조건 (다)에 의하여 $P(x)$를 이차식 $(x-1)(x+2)$로 나누었을 때의 몫과 나머지가 서로 같으므로\n나머지를 $ax+b$ ($a, b$는 상수)라 하면 몫도 $ax+b$이다.\n따라서\n$$P(x)=(x-1)(x+2)(ax+b)+ax+b$$\n조건 (가), (나)에 의하여 $P(1)=5$, $P(-2)=-1$이므로\n$x=1$을 대입하면 $a+b=5$\n$x=-2$를 대입하면 $-2a+b=-1$\n두 식을 빼면 $3a=6$이므로 $a=2$, $b=3$이다.\n그러므로 $P(x)=(x-1)(x+2)(2x+3)+2x+3=(2x+3)(x^2+x-1)$이고,\n$P(3)=(2\\cdot 3+3)(3^2+3-1)=9\\cdot 11=99$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 나눗셈의 몫과 나머지가 같다는 조건과 나머지정리를 결합해 다항식을 결정하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 검산식 작성과 나머지정리 연립만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구하는 값을 $P(3)$으로 바꾸고 몫과 나머지가 같은 항등식 구조를 풀어내게 한 서술형 문항이다.",
    "level": "중상",
    "primaryMethod": "몫과 나머지를 모두 $ax+b$로 놓고 $P(1)=5, P(-2)=-1$을 대입해 $a, b$를 구한 뒤 $P(3)$을 계산한다.",
    "decisiveStep": "이차식으로 나눈 나머지가 일차 이하이므로 몫과 나머지가 같다는 조건에서 몫 역시 $ax+b$가 된다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-010(DIRECT_ACTIVE): 몫과 나머지가 같은 나눗셈 검산식과 나머지정리 결합"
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
            "quote": "몫과 나머지는 서로 같다."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (가), (나)에 의하여 $P(1)=5$, $P(-2)=-1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "일차식 나머지 조건에 나머지정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "몫과 나머지를 ax+b로 두고 나머지정리 두 조건을 연립해 P(3)을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-010"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "[서술형 2번] 함수 $f(k)=\\left(\\dfrac{1-i}{1+i}\\right)^k$에 대하여 $H(n)=f(1)+f(2)+\\cdots+f(n)$이라 할 때, 다음 물음에 답하시오. (단, $i=\\sqrt{-1}$) [8점]\n(1) $f(k)$를 간단히 나타내시오. [2점]\n(2) $H(14)$를 구하시오. [3점]\n(3) $H(21)+H(22)+H(23)$을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $f(k)=(-i)^k$  (2) $-1-i$  (3) $-2-2i$",
    "solution": "(1) 분모를 실수화하면 $\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i$이므로 $f(k)=(-i)^k$이다.\n(2) $f(1)=-i, f(2)=-1, f(3)=i, f(4)=1$이 주기 $4$로 반복되므로 연속한 $4$개 항의 합은 $0$이다.\n$14=4\\times 3+2$이므로\n$$H(14)=f(1)+f(2)=-i-1=-1-i$$\n(3) $21=4\\times 5+1$, $22=4\\times 5+2$, $23=4\\times 5+3$이므로\n$H(21)=f(1)=-i$, $H(22)=f(1)+f(2)=-1-i$, $H(23)=f(1)+f(2)+f(3)=-i-1+i=-1$이다.\n따라서\n$$H(21)+H(22)+H(23)=(-i)+(-1-i)+(-1)=-2-2i$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 (-i)^k의 주기 4 합 소거를 단계별로 적용해 부분합과 그 합을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 주기 4 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$H(14)$와 $H(21)+H(22)+H(23)$으로 지수를 바꾸어 주기 $4$ 부분합을 단계별로 묻는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "(1) 분모 실수화로 $f(k)=(-i)^k$를 구하고, (2), (3)에서 연속 $4$항 합이 $0$임을 이용해 나머지만 더한다.",
    "decisiveStep": "$H(21)+H(22)+H(23)$에서 $4$의 배수 항까지 모두 소거하면 남는 항이 각각 $1$개, $2$개, $3$개임을 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): (-i)^k 주기 4 부분합 H(n) 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$f(k)=(-i)^k$이다.",
            "evidenceType": "IMPLIED",
            "justification": "분모 실수화로 f(k)를 -i의 거듭제곱으로 나타냄"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "f(k)=\\left(\\dfrac{1-i}{1+i}\\right)^k"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분모 실수화 후 주기 4 합 소거로 H(14)와 H(21)+H(22)+H(23)을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": null,
    "category": "이차방정식의 근과 계수",
    "tags": [
      "이차방정식",
      "실수"
    ],
    "content": "[서술형 3번] 민호와 지수는 이차방정식 $ax^2+bx+c=0$을 푸는데, 민호는 $b$를 잘못 보고 풀어서 두 근 $-2$, $3$을 얻었고, 지수는 $c$를 잘못 보고 풀어서 두 근 $1+2i$, $1-2i$를 얻었다. 이 이차방정식의 올바른 근을 구하려고 한다. 다음 물음에 답하시오. (단, $a, b, c$는 실수이고 $i=\\sqrt{-1}$) [6점]\n(1) $b$를 $a$에 관한 식으로 나타내시오. [2점]\n(2) $c$를 $a$에 관한 식으로 나타내시오. [2점]\n(3) 이차방정식의 올바른 근을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $b=-2a$  (2) $c=-6a$  (3) $x=1\\pm\\sqrt{7}$",
    "solution": "(1) 지수는 $a$와 $b$를 바르게 보았으므로 근과 계수의 관계에 의하여\n$$-\\dfrac{b}{a}=(1+2i)+(1-2i)=2 \\implies b=-2a$$\n(2) 민호는 $a$와 $c$를 바르게 보았으므로 근과 계수의 관계에 의하여\n$$\\dfrac{c}{a}=(-2)\\cdot 3=-6 \\implies c=-6a$$\n(3) $b=-2a$, $c=-6a$를 원래 이차방정식에 대입하면\n$$ax^2-2ax-6a=0$$\n$a\\ne 0$이므로 양변을 $a$로 나누면 $x^2-2x-6=0$이다.\n근의 공식을 적용하면\n$$x=1\\pm\\sqrt{1^2-1\\cdot(-6)}=1\\pm\\sqrt{7}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수를 잘못 보고 푼 두 근에서 바르게 본 계수 b, c를 a로 나타낸 뒤 원래 방정식의 근을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 근의 공식 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $b, c$를 $a$로 나타낸 뒤 $x^2-2x-6=0$의 올바른 근을 구하는 단계형 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "지수의 두 근 합에서 $b=-2a$, 민호의 두 근 곱에서 $c=-6a$를 구한 뒤 $x^2-2x-6=0$에 근의 공식을 적용한다.",
    "decisiveStep": "두 학생이 바르게 본 계수(지수는 $a, b$, 민호는 $a, c$)를 정확히 대응시킨다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-029(DIRECT_ACTIVE): 계수 오인 풀이 단계별 복원 및 올바른 근 구하기"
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
            "quote": "이 이차방정식의 올바른 근을 구하려고 한다."
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "바르게 본 계수를 근과 계수의 관계로 복원함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "(단, $a, b, c$는 실수이고"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 학생이 바르게 본 계수를 근과 계수의 관계로 복원해 원래 방정식을 품"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-029"
  }
];
