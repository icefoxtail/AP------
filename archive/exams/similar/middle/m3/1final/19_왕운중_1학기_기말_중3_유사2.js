/* 2019학년도 왕운중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "19_왕운중_1학기_기말_중3_유사2";
window.examDisplayTitle = "19_왕운중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "19_왕운중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/19_왕운중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "score": 3.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "〈보기〉 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이차방정식 판별"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 이차방정식만을 있는 대로 고른 것은? [3.5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $2x^2 - 10 = 0$<br>\nㄴ. $4x^2 - x + 3 = 3x^2$<br>\nㄷ. $(x - 3)(x + 2) + 5 = x^2$<br>\nㄹ. $3x^2 + 2x - 7$<br>\nㅁ. $\\dfrac{1}{4}x^2 - 5x = x^2 - 1$\n</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄷ, ㄹ",
      "ㄴ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "모든 항을 좌변으로 이항하여 정리하면 다음과 같다.\nㄱ. $2x^2 - 10 = 0$ (이차방정식)\nㄴ. $x^2 - x + 3 = 0$ (이차방정식)\nㄷ. $(x^2 - x - 6) + 5 = x^2 \\implies -x - 1 = 0$ (일차방정식)\nㄹ. 등호가 없으므로 방정식이 아니다.\nㅁ. $-\\dfrac{3}{4}x^2 - 5x + 1 = 0$ (이차방정식)\n따라서 이차방정식인 것은 ㄱ, ㄴ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개·이항 후 최고차항이 이차인 등식을 〈보기〉에서 고른다.",
    "level": "하",
    "primaryMethod": "각 식을 정리해 등식이면서 $x^2$항이 남는 식을 찾는다.",
    "decisiveStep": "ㄷ은 $x^2$항이 소거되고 ㄹ은 등호가 없음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 뜻",
      "l3": "이차방정식의 정의",
      "l4": "이차방정식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식 고르기"
          }
        ],
        "method": [
          {
            "term": "전개·이항"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-029"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주어진 집합에서 이차방정식의 해 찾기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "제한된 범위"
    ],
    "content": "$x$가 $-2,-1,0,1,2$ 중 하나일 때, 이차방정식 $x^2 + x - 6 = 0$의 해는? [4점]",
    "choices": [
      "$2$",
      "$-3$",
      "$-3, \\; 2$",
      "$-2, \\; 3$",
      "$1, \\; 2$"
    ],
    "answer": "①",
    "solution": "$x^2 + x - 6 = (x + 3)(x - 2) = 0$이므로 방정식의 근은 $x = -3$ 또는 $x = 2$이다.\n주어진 $x$의 값 $-2, -1, 0, 1, 2$ 중 만족하는 값은 $2$뿐이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 구한 두 근 중 주어진 $x$의 범위에 속하는 값만 고른다.",
    "level": "하",
    "primaryMethod": "$(x+3)(x-2)=0$의 근 중 $-2, -1, 0, 1, 2$에 포함된 $2$를 선택한다.",
    "decisiveStep": "$-3$은 주어진 수에 포함되지 않으므로 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "제한된 범위의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "주어진 값 집합 내 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRETE_SET"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+x-6=0, x in {-2,-1,0,1,2}"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
          }
        ],
        "method": [
          {
            "term": "인수분해 후 필터링"
          }
        ],
        "condition": [
          {
            "term": "x는 주어진 5개 값 중 하나"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERIFY_ROOT_OF_QUADRATIC_EQUATION",
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음 이차방정식 중 중근을 갖는 것은? [4점]",
    "choices": [
      "$9x^2 + 12x + 4 = 0$",
      "$x^2 - 3x + 4 = 0$",
      "$(x + 3)(x - 3) = 0$",
      "$x(x - 4) = 12$",
      "$4x^2 = 36$"
    ],
    "answer": "①",
    "solution": "① $9x^2 + 12x + 4 = (3x + 2)^2 = 0$이므로 중근 $x = -\\dfrac{2}{3}$를 갖는다.\n나머지는 완전제곱식 $= 0$ 꼴이 아니다. 따라서 중근을 갖는 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변이 완전제곱식 $= 0$ 꼴이 되는 이차방정식을 고른다.",
    "level": "하",
    "primaryMethod": "$(3x+2)^2=0$으로 인수분해되는 ①을 찾는다.",
    "decisiveStep": "$9x^2+12x+4=(3x+2)^2$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 중근",
      "l4": "중근 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "중근 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차방정식"
          }
        ],
        "goal": [
          {
            "term": "중근을 갖는 식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_IDENTIFY",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근 풀이 과정의 오류 지점 찾기",
    "category": "이차방정식",
    "tags": [
      "제곱근을 이용한 풀이",
      "오류 찾기"
    ],
    "content": "다음은 제곱근을 이용하여 $4(x - 3)^2 - 20 = 0$의 해를 구하는 과정이다. 처음으로 <u>잘못된</u> 부분은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n$4(x - 3)^2 - 20 = 0$<br>\n① $4(x - 3)^2 = 20$<br>\n② $(x - 3)^2 = 16$<br>\n③ $x - 3 = \\pm 4$<br>\n④ $x = 3 \\pm 4$<br>\n⑤ $x = 7$ 또는 $x = -1$\n</div>",
    "choices": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "②",
    "solution": "① $4(x - 3)^2 = 20$의 양변을 $4$로 나누면 $(x - 3)^2 = 5$가 되어야 한다.\n②에서 $20$에서 $4$를 빼서 $16$으로 잘못 계산하였으므로 처음으로 잘못된 부분은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등식의 양변을 $4$로 나누는 과정에서 $20 \\div 4 = 5$가 아닌 $16$을 쓴 오류를 찾는다.",
    "level": "하",
    "primaryMethod": "각 단계의 등식 변형이 옳은지 위에서부터 차례로 점검한다.",
    "decisiveStep": "①에서 ②로 넘어갈 때 $4$로 나누지 않고 $4$를 뺀 오류를 포착하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "제곱근을 이용한 풀이",
      "l4": "풀이 오류 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제곱근 풀이 오류 단계 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5단계 풀이 과정"
          }
        ],
        "goal": [
          {
            "term": "처음 잘못된 단계"
          }
        ],
        "method": [
          {
            "term": "단계별 등식 검증"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_AUDIT",
    "rpmPrimaryRecordId": "M3-RPM-033",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식 유도 과정 빈칸 식 판별",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "완전제곱식"
    ],
    "content": "다음은 이차방정식의 근의 공식을 유도하는 과정이다. (가)~(마)에 들어갈 식으로 옳은 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n$ax^2 + bx + c = 0$ ($a \\neq 0$)의 양변을 $a$로 나누면<br>\n$x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a} = 0$<br>\n$x^2 + \\dfrac{b}{a}x = \\text{(가)}$<br>\n$x^2 + \\dfrac{b}{a}x + \\text{(나)} = \\text{(가)} + \\text{(나)}$<br>\n$(x + \\text{(다)})^2 = \\text{(라)}$<br>\n$x + \\dfrac{b}{2a} = \\pm\\sqrt{\\text{(라)}}$<br>\n$\\therefore x = \\text{(마)}$\n</div>",
    "choices": [
      "(가) $-\\dfrac{c}{a}$",
      "(나) $\\dfrac{b^2}{4a}$",
      "(다) $-\\dfrac{b}{2a}$",
      "(라) $\\dfrac{b^2 - 2ac}{4a^2}$",
      "(마) $\\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{a}$"
    ],
    "answer": "①",
    "solution": "상수항 $\\dfrac{c}{a}$를 우변으로 이항하면 (가) $= -\\dfrac{c}{a}$이다.\n참고로 (나) $= \\left(\\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2}{4a^2}$, (다) $= \\dfrac{b}{2a}$, (라) $= \\dfrac{b^2 - 4ac}{4a^2}$, (마) $= \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$이다.\n따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 유도 각 단계의 알맞은 식을 확인해 옳은 선지를 고른다.",
    "level": "중",
    "primaryMethod": "유도 과정의 각 빈칸을 직접 채워 선지와 비교한다.",
    "decisiveStep": "이항한 (가)가 $-\\frac{c}{a}$이고, 나머지 선지의 분모·계수 오류를 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "근의 공식 유도"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "근의 공식 유도 빈칸 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근의 공식 유도 과정"
          }
        ],
        "goal": [
          {
            "term": "옳은 빈칸 식"
          }
        ],
        "method": [
          {
            "term": "유도 과정 확인"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD_FORMULA",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 근을 이용한 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "$\\dfrac{1}{2}x^2 - x - 4 = 0$의 두 근 중 작은 근을 $p$라 하고, $2x^2 - 5x + 1 = 0$의 한 근을 $q$라 할 때, $p(2q^2 - 5q + 4)$의 값은? [4점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$6$",
      "$12$"
    ],
    "answer": "③",
    "solution": "첫 번째 방정식의 양변에 $2$를 곱하면\n$x^2 - 2x - 8 = (x - 4)(x + 2) = 0$\n두 근 중 작은 근은 $p = -2$이다.\n두 번째 방정식에 $x = q$를 대입하면 $2q^2 - 5q + 1 = 0$, 즉 $2q^2 - 5q = -1$이다.\n따라서 $2q^2 - 5q + 4 = -1 + 4 = 3$이므로\n$p(2q^2 - 5q + 4) = (-2) \\times 3 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "작은 근 $p=-2$와 $2q^2-5q=-1$을 각각 구해 곱한다.",
    "level": "중",
    "primaryMethod": "첫째 식을 풀어 $p$를 구하고, 둘째 식에 $q$를 대입해 $2q^2-5q$ 값을 구한다.",
    "decisiveStep": "$2q^2-5q=-1$을 대입해 $2q^2-5q+4=3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "근을 이용한 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 이차방정식 근 대입 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(1/2)x^2-x-4=0 작은 근 p, 2x^2-5x+1=0 근 q"
          }
        ],
        "goal": [
          {
            "term": "p(2q^2-5q+4)"
          }
        ],
        "method": [
          {
            "term": "인수분해 및 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "소수 계수 이차방정식의 근의 공식 풀이",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "소수 계수"
    ],
    "content": "이차방정식 $0.3x^2 - 0.4x - 0.5 = 0$의 해는? [4점]",
    "choices": [
      "$x = \\dfrac{2 \\pm \\sqrt{11}}{3}$",
      "$x = \\dfrac{4 \\pm \\sqrt{19}}{3}$",
      "$x = \\dfrac{2 \\pm \\sqrt{19}}{3}$",
      "$x = \\dfrac{2 \\pm \\sqrt{19}}{6}$",
      "$x = \\dfrac{-2 \\pm \\sqrt{19}}{3}$"
    ],
    "answer": "③",
    "solution": "양변에 $10$을 곱하여 소수를 없애면 $3x^2 - 4x - 5 = 0$이다.\n근의 공식을 적용하면\n$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 4 \\cdot 3 \\cdot (-5)}}{2 \\cdot 3} = \\dfrac{4 \\pm \\sqrt{76}}{6} = \\dfrac{4 \\pm 2\\sqrt{19}}{6} = \\dfrac{2 \\pm \\sqrt{19}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10$을 곱해 정수 계수로 만든 뒤 근의 공식을 적용하고 기약분수로 약분한다.",
    "level": "중",
    "primaryMethod": "$3x^2-4x-5=0$에 근의 공식을 적용한 뒤 $\\sqrt{76}=2\\sqrt{19}$를 약분한다.",
    "decisiveStep": "분자·분모를 $2$로 약분해 $\\frac{2\\pm\\sqrt{19}}{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "근의 공식",
      "l4": "소수 계수 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "소수 계수 이차방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "0.3x^2-0.4x-0.5=0"
          }
        ],
        "goal": [
          {
            "term": "방정식의 해"
          }
        ],
        "method": [
          {
            "term": "정수화 후 근의 공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_SOLVE_QUADRATIC_VIA_COMPLETED_SQUARE_ROOT",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD"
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
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "최고차항 계수와 두 근이 주어진 이차방정식 계수 연산",
    "category": "이차방정식",
    "tags": [
      "이차방정식 세우기",
      "계수 비교"
    ],
    "content": "이차방정식 $ax^2 + bx - c = 0$은 최고차항의 계수가 $4$이고, 두 근이 $-3, 2$인 이차방정식이다. 이때 $a + b - c$의 값은? [4점]",
    "choices": [
      "$32$",
      "$24$",
      "$-8$",
      "$-12$",
      "$-16$"
    ],
    "answer": "⑤",
    "solution": "최고차항의 계수가 $4$이고 두 근이 $-3, 2$인 이차방정식은\n$4(x + 3)(x - 2) = 0 \\implies 4(x^2 + x - 6) = 0 \\implies 4x^2 + 4x - 24 = 0$\n$ax^2 + bx - c = 0$과 계수를 비교하면 $a = 4, \\; b = 4, \\; c = 24$이다.\n따라서 $a + b - c = 4 + 4 - 24 = -16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4(x+3)(x-2)=0$을 전개해 $-c=-24$에서 $c=24$임을 확인하고 $a+b-c$를 구한다.",
    "level": "하",
    "primaryMethod": "두 근과 이차항 계수로 식을 세워 전개하고 부호에 주의해 $c$를 구한다.",
    "decisiveStep": "상수항 $-c = -24$이므로 $c = 24$임을 놓치지 않는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근과 최고차항 계수로 계수 연산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ax^2+bx-c=0, a=4, 두 근 -3, 2"
          }
        ],
        "goal": [
          {
            "term": "a + b - c"
          }
        ],
        "method": [
          {
            "term": "전개 후 계수 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_ROOT_COEFFICIENT_RELATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-030",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "두 근의 비가 2:3일 때 이차방정식 계수 사이의 관계식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "두 근의 비"
    ],
    "content": "이차방정식 $ax^2 + bx + c = 0$의 두 근의 비가 $2 : 3$일 때, $a, b, c$ 사이의 관계식으로 옳은 것은? [4.5점]",
    "choices": [
      "$b^2 = 6ac$",
      "$5b^2 = 24ac$",
      "$6b^2 = 25ac$",
      "$25b^2 = 6ac$",
      "$b^2 = 25ac$"
    ],
    "answer": "③",
    "solution": "두 근의 비가 $2 : 3$이므로 두 근을 $2t, \\; 3t$ ($t \\neq 0$)라 두면\n$ax^2 + bx + c = a(x - 2t)(x - 3t) = a(x^2 - 5tx + 6t^2) = ax^2 - 5atx + 6at^2$\n양변의 계수를 비교하면 $b = -5at, \\; c = 6at^2$이다.\n따라서\n$6b^2 = 6(-5at)^2 = 150a^2 t^2, \\quad 25ac = 25a(6at^2) = 150a^2 t^2$\n이므로 $6b^2 = 25ac$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근을 $2t, 3t$로 두고 전개해 얻은 $b, c$에서 $t$를 소거해 관계식을 유도한다.",
    "level": "상",
    "primaryMethod": "$a(x-2t)(x-3t)$를 전개해 $b, c$를 $a, t$로 나타낸 뒤 $b^2$과 $ac$를 비교한다.",
    "decisiveStep": "$b^2=25a^2t^2$과 $ac=6a^2t^2$에서 $t^2$을 소거해 $6b^2=25ac$를 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식 구하기",
      "l4": "두 근의 비와 계수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 근의 비 2:3 계수 관계식"
    },
    "crossConceptKeys": [
      "CC_ROOT_RATIO_RELATION"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ax^2+bx+c=0, 두 근의 비 2:3"
          }
        ],
        "goal": [
          {
            "term": "a, b, c의 관계식"
          }
        ],
        "method": [
          {
            "term": "두 근 2t, 3t 놓고 계수 비교"
          }
        ],
        "condition": [
          {
            "term": "t != 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "원의 반지름 증가와 넓이 증가량 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "원의 넓이"
    ],
    "content": "반지름의 길이가 $7\\text{ cm}$인 원에서 반지름의 길이를 $x\\text{ cm}$만큼 늘였더니 넓이가 $72\\pi\\text{ cm}^2$만큼 더 늘었다. 이때 $x$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "반지름의 길이가 $(7 + x)\\text{ cm}$로 늘어나므로 넓이의 증가량은\n$\\pi(7 + x)^2 - \\pi \\cdot 7^2 = 72\\pi$\n양변을 $\\pi$로 나누어 정리하면\n$(7 + x)^2 - 49 = 72 \\implies (7 + x)^2 = 121$\n$x > 0$이므로 $7 + x = 11 \\implies x = 4$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 증가량 식 $\\pi(7+x)^2 - 49\\pi = 72\\pi$에서 양수 $x$를 구한다.",
    "level": "하",
    "primaryMethod": "양변을 $\\pi$로 나누어 $(7+x)^2=121$을 제곱근으로 푼다.",
    "decisiveStep": "증가한 길이 $x > 0$ 조건으로 $7+x=11$을 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "원의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "반지름 증가 원 넓이 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반지름 7cm, 증가량 x, 넓이 증가 72π"
          }
        ],
        "goal": [
          {
            "term": "x의 값"
          }
        ],
        "method": [
          {
            "term": "원 넓이 식 세우기"
          }
        ],
        "condition": [
          {
            "term": "x > 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.5,
    "score": 3.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "위로 볼록한 이차함수 그래프 찾기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "위로 볼록"
    ],
    "content": "다음 이차함수 중 그래프가 위로 볼록한 것은? [3.5점]",
    "choices": [
      "$y = x^2$",
      "$y = 4x^2 - 3$",
      "$y = \\dfrac{1}{2}x^2 + 5$",
      "$y = -2(x - 1)^2 + 3$",
      "$y = 3(x + 2)^2 - 1$"
    ],
    "answer": "④",
    "solution": "이차함수 $y = a(x - p)^2 + q$의 그래프는 $a < 0$일 때 위로 볼록하다.\n①, ②, ③, ⑤는 $x^2$의 계수가 모두 양수이므로 아래로 볼록하고, ④는 $a = -2 < 0$이므로 위로 볼록하다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$의 계수가 음수인 이차함수를 찾는다.",
    "level": "하",
    "primaryMethod": "다섯 식의 이차항 계수 부호를 비교해 음수인 ④를 고른다.",
    "decisiveStep": "표준형에서도 괄호 앞의 계수 $a$의 부호로 볼록 방향을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "볼록 방향"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "위로 볼록한 이차함수 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 이차함수"
          }
        ],
        "goal": [
          {
            "term": "위로 볼록한 그래프"
          }
        ],
        "method": [
          {
            "term": "이차항 계수 부호 판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_WIDTH",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "식 정리를 통한 이차함수 여부 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 뜻"
    ],
    "content": "다음 중 이차함수가 <u>아닌</u> 것은? [4점]",
    "choices": [
      "$y = -3x^2 + 2$",
      "$y = 5x^2 - x$",
      "$y = (x - 2)^2 + 3x^2$",
      "$y = 9x^2 - (3x + 2)^2$",
      "$y = 4 - \\dfrac{1}{5}x^2$"
    ],
    "answer": "④",
    "solution": "④를 전개하여 정리하면\n$y = 9x^2 - (9x^2 + 12x + 4) = -12x - 4$\n이므로 $x$에 대한 일차함수이다.\n나머지 식은 모두 정리해도 $x^2$의 계수가 $0$이 아니므로 이차함수이다. 따라서 이차함수가 아닌 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호를 전개해 $x^2$항이 소거되어 일차함수가 되는 식을 찾는다.",
    "level": "하",
    "primaryMethod": "③과 ④를 전개해 이차항 계수가 $0$이 되는지 확인한다.",
    "decisiveStep": "$9x^2-(3x+2)^2$에서 $9x^2$이 서로 소거됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 뜻",
      "l3": "이차함수의 정의",
      "l4": "이차함수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수가 아닌 것 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개의 함수식"
          }
        ],
        "goal": [
          {
            "term": "이차함수가 아닌 것"
          }
        ],
        "method": [
          {
            "term": "전개 후 차수 확인"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_DEFINITION_POLYNOMIAL",
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "제3사분면 미통과 조건을 만족하는 이차항 계수 범위",
    "category": "이차함수와 그래프",
    "tags": [
      "사분면 조건",
      "표준형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 $x = 3$일 때 최솟값이 $-5$이다. 이 함수의 그래프가 제$3$사분면을 지나지 않을 때, 상수 $a$의 값의 범위는? [4점]",
    "choices": [
      "$a > \\dfrac{5}{9}$",
      "$a \\ge \\dfrac{5}{9}$",
      "$a \\ge \\dfrac{9}{5}$",
      "$a \\le -\\dfrac{5}{9}$",
      "$a < \\dfrac{5}{9}$"
    ],
    "answer": "②",
    "solution": "꼭짓점이 $(3, -5)$이고 최솟값을 가지므로 $y = a(x - 3)^2 - 5$ ($a > 0$)이다.\n꼭짓점이 제$4$사분면에 있고 아래로 볼록하므로, $x < 0$에서 그래프는 항상 감소한다.\n따라서 그래프가 제$3$사분면($x < 0, \\; y < 0$)을 지나지 않으려면 $y$절편이 $0$ 이상이어야 한다.\n$x = 0$일 때 $y = 9a - 5 \\ge 0 \\implies a \\ge \\dfrac{5}{9}$\n이는 $a > 0$을 만족하므로 구하는 범위는 $a \\ge \\dfrac{5}{9}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 포물선의 $y$절편이 $0$ 이상이어야 제3사분면을 지나지 않음을 부등식으로 푼다.",
    "level": "상",
    "primaryMethod": "$y=a(x-3)^2-5$의 $y$절편 $9a-5 \\ge 0$ 조건을 세운다.",
    "decisiveStep": "원점 $(0, 0)$을 지나는 경우도 제3사분면을 지나지 않으므로 등호($\\ge$)를 포함하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=a(x-p)^2+q의 그래프",
      "l4": "사분면 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제3사분면 미통과 계수 범위"
    },
    "crossConceptKeys": [
      "CC_QUADRANT_Y_INTERCEPT"
    ],
    "conditionKeys": [
      "COND_NONNEGATIVE"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=3 최솟값 -5"
          }
        ],
        "goal": [
          {
            "term": "a의 범위"
          }
        ],
        "method": [
          {
            "term": "y절편 >= 0 조건"
          }
        ],
        "condition": [
          {
            "term": "제3사분면 미통과"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION_AVOID_EXISTING",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값이 주어진 이차함수의 상수항 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 최댓값",
      "표준형"
    ],
    "content": "이차함수 $y = -x^2 - 6x + k$의 최댓값이 $12$일 때, 상수 $k$의 값은? [4.5점]",
    "choices": [
      "$-3$",
      "$0$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "④",
    "solution": "완전제곱식으로 고치면\n$y = -(x^2 + 6x + 9) + 9 + k = -(x + 3)^2 + k + 9$\n$x = -3$일 때 최댓값은 $k + 9$이므로 $k + 9 = 12 \\implies k = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형으로 변형하여 꼭짓점의 $y$좌표 $k+9=12$에서 $k$를 구한다.",
    "level": "하",
    "primaryMethod": "완전제곱식을 만들어 최댓값 식 $k+9$를 얻는다.",
    "decisiveStep": "음수 부호를 묶을 때 상수항 $+9$가 더해짐을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "미정계수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "최댓값 조건 상수항 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2-6x+k, 최댓값 12"
          }
        ],
        "goal": [
          {
            "term": "상수 k"
          }
        ],
        "method": [
          {
            "term": "표준형 변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_EXTREMA_PARAMETER",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_EXTREMA"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선과 직선의 교점과 원점으로 이루어진 삼각형 넓이",
    "category": "이차함수와 그래프",
    "tags": [
      "포물선과 직선의 교점",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = x^2$의 그래프와 일차함수 $y = 3x + 4$의 그래프가 두 점 $\\mathrm{A, B}$에서 만날 때, $\\triangle\\mathrm{AOB}$의 넓이는? (단, $O$는 원점이다.) [4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$15$",
      "$20$"
    ],
    "answer": "②",
    "solution": "두 그래프의 교점의 $x$좌표는 $x^2 = 3x + 4$의 해이므로\n$x^2 - 3x - 4 = (x - 4)(x + 1) = 0 \\implies x = -1$ 또는 $x = 4$\n따라서 두 교점은 $\\mathrm{A}(-1, 1), \\; \\mathrm{B}(4, 16)$이다.\n직선 $y = 3x + 4$가 $y$축과 만나는 점을 $\\mathrm{P}(0, 4)$라 하면 $\\overline{\\mathrm{OP}} = 4$이고, $\\triangle\\mathrm{AOB}$의 넓이는\n$\\triangle\\mathrm{AOP} + \\triangle\\mathrm{BOP} = \\dfrac{1}{2} \\times 4 \\times 1 + \\dfrac{1}{2} \\times 4 \\times 4 = 2 + 8 = 10$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 교점 $\\mathrm{A, B}$를 구한 뒤 직선의 $y$절편 $\\mathrm{P}$를 기준으로 삼각형을 두 개로 나누어 넓이를 구한다.",
    "level": "상",
    "primaryMethod": "$x^2=3x+4$로 교점 좌표를 구하고 $y$축 절편 $\\overline{\\mathrm{OP}}$를 밑변으로 하여 넓이를 합산한다.",
    "decisiveStep": "$\\triangle\\mathrm{AOB}$를 $y$축으로 분할해 높이가 각각 $|-1|=1$, $|4|=4$인 두 삼각형으로 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "포물선과 직선의 교점",
      "l4": "삼각형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "포물선·직선 교점 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_PARABOLA_LINE_INTERSECTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=x^2, y=3x+4 교점 A, B"
          }
        ],
        "goal": [
          {
            "term": "삼각형 AOB 넓이"
          }
        ],
        "method": [
          {
            "term": "교점 계산 및 y축 분할 넓이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_GRAPH_GEOMETRY_TRIANGLE_AREA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "여러 y=ax^2 그래프의 볼록 방향·폭·대칭·축 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 그래프",
      "그래프 비교"
    ],
    "content": "다음 이차함수들의 그래프에 대한 설명으로 옳지 <u>않은</u> 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $y = \\dfrac{1}{5}x^2$ &nbsp;&nbsp; ㄴ. $y = -\\dfrac{1}{2}x^2$ &nbsp;&nbsp; ㄷ. $y = 4x^2$<br>\nㄹ. $y = -4x^2$ &nbsp;&nbsp; ㅁ. $y = \\dfrac{5}{3}x^2$ &nbsp;&nbsp; ㅂ. $y = -6x^2$\n</div>",
    "choices": [
      "위로 볼록한 것은 ㄴ, ㄹ, ㅂ이다.",
      "그래프의 폭이 가장 좁은 것은 ㅂ이다.",
      "그래프의 폭이 가장 넓은 것은 ㄱ이다.",
      "$x$축에 서로 대칭인 것은 ㄷ과 ㄹ이다.",
      "그래프는 모두 원점을 지나고, 축은 모두 $x$축이다."
    ],
    "answer": "⑤",
    "solution": "각 그래프는 모두 $y = ax^2$ 꼴이므로 원점을 꼭짓점으로 하고, 축은 모두 $y$축($x = 0$)이다.\n따라서 축이 모두 $x$축이라고 한 ⑤가 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$의 대칭축이 $x$축이 아니라 $y$축임을 확인한다.",
    "level": "하",
    "primaryMethod": "다섯 설명을 $y=ax^2$의 성질과 비교하여 틀린 ⑤를 찾는다.",
    "decisiveStep": "축이 $x$축이 아니라 $y$축임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "그래프의 성질 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "여러 y=ax^2 그래프 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "6개의 y=ax^2 식"
          }
        ],
        "goal": [
          {
            "term": "옳지 않은 설명"
          }
        ],
        "method": [
          {
            "term": "그래프 성질 비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "rpmPrimaryRecordId": "M3-RPM-046",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 그래프 성질 정오 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "일반형",
      "그래프의 성질"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$ ($a \\neq 0$)의 그래프에 대한 설명 중 옳은 것은? [4점]",
    "choices": [
      "$c$의 부호에 따라 아래로 볼록과 위로 볼록이 결정된다.",
      "$a$의 절댓값이 클수록 그래프의 폭이 넓어진다.",
      "$a > 0$이면 $x < -\\dfrac{b}{2a}$일 때 $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "점 $(0, c)$를 반드시 지난다.",
      "표준형으로 고치면 $y = a\\left(x + \\dfrac{b}{2a}\\right)^2 + c$로 바뀐다."
    ],
    "answer": "④",
    "solution": "① 볼록 방향은 $a$의 부호에 따라 결정된다.\n② $|a|$가 클수록 그래프의 폭이 좁아진다.\n③ $a > 0$이면 아래로 볼록하므로 $x < -\\dfrac{b}{2a}$일 때 $x$가 증가하면 $y$는 감소한다.\n④ $x = 0$을 대입하면 $y = c$이므로 점 $(0, c)$를 반드시 지난다. (참)\n⑤ 표준형의 상수항은 $c - \\dfrac{b^2}{4a}$이다.\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2+bx+c$에 $x=0$을 대입하면 항상 $y=c$임을 확인한다.",
    "level": "하",
    "primaryMethod": "볼록 방향, 폭, 증감, $y$절편, 표준형의 개념을 선지별로 점검한다.",
    "decisiveStep": "네 가지 오개념 선지를 거르고 $y$절편 $(0, c)$가 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "일반형 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반형 이차함수 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2+bx+c"
          }
        ],
        "goal": [
          {
            "term": "옳은 설명"
          }
        ],
        "method": [
          {
            "term": "일반형 성질 검증"
          }
        ],
        "condition": [
          {
            "term": "a != 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_INTERCEPT",
    "rpmPrimaryRecordId": "M3-RPM-047",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 그래프에서 얻은 계수 부호로 이차함수 개형 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "일차함수와 이차함수",
      "계수의 부호"
    ],
    "content": "일차함수 $y = ax + b$의 그래프는 오른쪽으로 갈수록 내려가고 $y$축의 음의 부분과 만난다. 이때 이차함수 $y = ax^2 + bx + ab$의 그래프에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "위로 볼록하고 꼭짓점이 제$2$사분면에 있다.",
      "아래로 볼록하고 꼭짓점이 제$1$사분면에 있다.",
      "위로 볼록하고 $y$축과의 교점이 $x$축 아래에 있다.",
      "축의 방정식 $x = -\\dfrac{b}{2a}$에서 $-\\dfrac{b}{2a} > 0$이다.",
      "그래프는 제$1, 2$사분면만 지난다."
    ],
    "answer": "①",
    "solution": "일차함수 $y = ax + b$의 그래프가 오른쪽 아래로 향하고 $y$축과 음의 부분에서 만나므로\n$a < 0, \\; b < 0$\n이차함수 $y = ax^2 + bx + ab$에서 $a < 0$이므로 그래프는 위로 볼록하다.\n대칭축은 $x = -\\dfrac{b}{2a} < 0$ ($y$축의 왼쪽)이고, $y$절편은 $ab > 0$ ($x$축 위쪽)이다.\n위로 볼록한 포물선의 $y$절편이 양수이고 대칭축이 $y$축의 왼쪽에 있으므로 꼭짓점의 $y$좌표는 $ab$ 이상($> 0$)이고, 따라서 꼭짓점은 제$2$사분면에 있다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 그래프에서 $a<0, b<0$을 읽어 이차함수의 볼록 방향, 축, $y$절편 위치를 판별한다.",
    "level": "중",
    "primaryMethod": "기울기와 $y$절편 부호로 $a<0, b<0$을 구하고 축 $-\\frac{b}{2a}<0$과 $y$절편 $ab>0$을 구한다.",
    "decisiveStep": "$y$절편 $ab > 0$이고 축이 음수이므로 꼭짓점이 반드시 제2사분면에 있음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "계수 부호와 개형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차함수 부호로 이차함수 개형 판별"
    },
    "crossConceptKeys": [
      "CC_LINEAR_QUADRATIC_COEFF"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기울기 음수, y절편 음수인 y=ax+b 그래프"
          }
        ],
        "goal": [
          {
            "term": "y=ax^2+bx+ab 개형 설명"
          }
        ],
        "method": [
          {
            "term": "a, b 부호 추출 후 개형 분석"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_TRANSFER",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "대칭이동 및 평행이동한 이차함수 식의 계수 비교",
    "category": "이차함수와 그래프",
    "tags": [
      "대칭이동",
      "평행이동"
    ],
    "content": "이차함수 $y = ax^2$ ($a \\neq 0$)의 그래프를 $x$축에 대하여 대칭이동한 후 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $q$만큼 평행이동한 포물선의 식이 $y = -3x^2 + px + 5$이다. 이때 $a + p + q$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$1$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$y = ax^2$의 그래프를 $x$축에 대하여 대칭이동하면 $y = -ax^2$이다.\n이를 $x$축 방향으로 $-1$만큼, $y$축 방향으로 $q$만큼 평행이동하면\n$y = -a(x + 1)^2 + q = -ax^2 - 2ax - a + q$\n$y = -3x^2 + px + 5$와 계수를 비교하면\n$-a = -3 \\implies a = 3, \\quad p = -2a = -6, \\quad -a + q = 5 \\implies q = 8$\n따라서 $a + p + q = 3 + (-6) + 8 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭이동 후 평행이동한 식을 전개해 계수 비교로 $a, p, q$를 구한다.",
    "level": "중",
    "primaryMethod": "$y=-a(x+1)^2+q$를 전개해 $-3x^2+px+5$와 항별로 비교한다.",
    "decisiveStep": "$a=3$을 대입해 $p=-6$, $q=8$을 차례로 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 평행이동과 대칭이동",
      "l4": "계수 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "대칭·평행이동 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2 x축 대칭 후 (-1, q) 평행이동"
          }
        ],
        "goal": [
          {
            "term": "a + p + q"
          }
        ],
        "method": [
          {
            "term": "전개 후 계수 비교"
          }
        ],
        "condition": [
          {
            "term": "a != 0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_REFLECTION",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "원점을 꼭짓점으로 하고 한 점을 지나는 이차함수 식 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수의 식 구하기",
      "그래프 해석"
    ],
    "content": "원점을 꼭짓점으로 하고 점 $(-2, 12)$를 지나는 이차함수 그래프의 식은? [4점]",
    "choices": [
      "$y = -3x^2$",
      "$y = 3x^2$",
      "$y = 6x^2$",
      "$y = \\dfrac{1}{3}x^2$",
      "$y = -6x^2$"
    ],
    "answer": "②",
    "solution": "원점을 꼭짓점으로 하므로 이차함수의 식을 $y = ax^2$이라 두자.\n그래프가 점 $(-2, 12)$를 지나므로 대입하면\n$12 = a(-2)^2 = 4a \\implies a = 3$\n따라서 구하는 이차함수의 식은 $y = 3x^2$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=ax^2$에 점 $(-2, 12)$를 대입해 $a$를 구한다.",
    "level": "하",
    "primaryMethod": "원점이 꼭짓점인 포물선 $y=ax^2$에 주어진 점의 좌표를 대입한다.",
    "decisiveStep": "$(-2)^2=4$로 $12$를 나누어 $a=3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2의 그래프",
      "l4": "식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "원점 꼭짓점 이차함수 식 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원점 꼭짓점, 점 (-2, 12) 그래프"
          }
        ],
        "goal": [
          {
            "term": "이차함수의 식"
          }
        ],
        "method": [
          {
            "term": "좌표 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_DETERMINE_EQUATION_FROM_GRAPH_POINT",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어졌을 때 미정계수와 다른 한 근 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해",
      "서술형"
    ],
    "content": "[서술형 1] 이차방정식 $x^2 + ax - 2a + 4 = 0$의 한 근이 $4$일 때, $a$의 값과 다른 한 근을 구하고 그 과정을 서술하시오. [총 4점]\n\n(1) $a$의 값을 구하는 과정을 서술하시오. [2점]\n(2) 다른 한 근을 구하는 과정을 서술하시오. [2점]",
    "choices": [],
    "answer": "$a = -10$, 다른 한 근은 $6$",
    "solution": "(1) 한 근이 $4$이므로 $x = 4$를 대입하면\n$4^2 + 4a - 2a + 4 = 0 \\implies 20 + 2a = 0 \\implies a = -10$\n(2) $a = -10$을 대입한 방정식은 $x^2 - 10x + 24 = 0$이다.\n인수분해하면 $(x - 4)(x - 6) = 0$이므로 $x = 4$ 또는 $x = 6$이다.\n따라서 다른 한 근은 $6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=4$를 대입해 $a=-10$을 구하고 인수분해로 다른 한 근 $6$을 찾는다.",
    "level": "하",
    "primaryMethod": "주어진 근을 대입해 $a$를 구한 뒤 완성된 방정식을 인수분해한다.",
    "decisiveStep": "$x^2-10x+24=(x-4)(x-6)=0$에서 다른 근 $6$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식의 해",
      "l4": "다른 한 근 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "미정계수와 다른 한 근 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "x^2+ax-2a+4=0, 한 근 4"
          }
        ],
        "goal": [
          {
            "term": "a의 값과 다른 한 근"
          }
        ],
        "method": [
          {
            "term": "대입 후 인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION_RECIPROCAL",
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일차함수 위 두 점이 만드는 직각삼각형 넓이 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 2] 일차함수 $y = 4x$의 그래프 위에 두 점 $\\mathrm{A, P}$가 있다. 두 점 $\\mathrm{A, P}$에서 $x$축 위에 내린 수선의 발을 각각 $\\mathrm{C, Q}$라 하고, 점 $\\mathrm{P}$에서 $\\overline{\\mathrm{AC}}$에 내린 수선의 발을 $\\mathrm{R}$라 하자. 점 $\\mathrm{A}$의 좌표가 $(6, 24)$일 때, 다음 물음에 답하여라. (단, $O$는 원점이고 점 $\\mathrm{P}$는 제$1$사분면에 있고 $\\mathrm{A}$보다 왼쪽에 있다.) [총 6점]\n\n(1) $\\triangle\\mathrm{APR}$의 넓이가 $8$일 때, 점 $\\mathrm{P}$의 좌표를 구하는 과정을 서술하시오. [4점]\n(2) $\\triangle\\mathrm{POQ}$의 넓이는 $\\triangle\\mathrm{APR}$의 넓이의 몇 배인지 그 과정을 서술하시오. [2점]",
    "choices": [],
    "answer": "(1) $\\mathrm{P}(4, 16)$, (2) $4$배",
    "solution": "(1) 점 $\\mathrm{P}$가 직선 $y = 4x$ 위에 있으므로 $\\mathrm{P}(t, 4t)$ ($0 < t < 6$)라 하자.\n점 $\\mathrm{R}$은 선분 $\\mathrm{AC}$ ($x = 6$) 위의 수선의 발이므로 $\\mathrm{R}(6, 4t)$이다.\n따라서 $\\overline{\\mathrm{PR}} = 6 - t$, $\\overline{\\mathrm{AR}} = 24 - 4t = 4(6 - t)$이다.\n$\\triangle\\mathrm{APR}$의 넓이가 $8$이므로\n$\\dfrac{1}{2} \\cdot (6 - t) \\cdot 4(6 - t) = 8 \\implies 2(6 - t)^2 = 8 \\implies (6 - t)^2 = 4$\n$0 < t < 6$이므로 $6 - t = 2 \\implies t = 4$\n따라서 점 $\\mathrm{P}$의 좌표는 $(4, 16)$이다.\n(2) $\\mathrm{Q}(4, 0)$이므로 $\\overline{\\mathrm{OQ}} = 4, \\; \\overline{\\mathrm{PQ}} = 16$이고,\n$\\triangle\\mathrm{POQ} = \\dfrac{1}{2} \\times 4 \\times 16 = 32$\n따라서 $\\triangle\\mathrm{POQ}$의 넓이는 $\\triangle\\mathrm{APR}$의 넓이의 $\\dfrac{32}{8} = 4$배이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "필요한 정보를 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 위 점 $\\mathrm{P}(t, 4t)$를 잡아 $\\triangle\\mathrm{APR}$ 넓이 방정식으로 좌표를 구하고 넓이 비를 계산한다.",
    "level": "상",
    "primaryMethod": "$\\mathrm{P}(t, 4t)$에서 밑변 $6-t$와 높이 $4(6-t)$로 넓이 식을 세워 푼다.",
    "decisiveStep": "$0 < t < 6$ 범위 조건으로 $6-t=2$를 택해 $\\mathrm{P}(4, 16)$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "좌표평면과 이차방정식",
      "l4": "삼각형 넓이 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "직선 위 점 삼각형 넓이 이차방정식 서술형"
    },
    "crossConceptKeys": [
      "CC_COORDINATE_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CHAIN",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=4x 위 A(6, 24), P, 수선의 발 C, Q, R"
          }
        ],
        "goal": [
          {
            "term": "(1) P 좌표, (2) 넓이 배수"
          }
        ],
        "method": [
          {
            "term": "매개변수 설정 및 넓이 방정식"
          }
        ],
        "condition": [
          {
            "term": "0 < t < 6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 직선 위에 있을 때 상수와 최솟값 구하기",
    "category": "이차함수와 그래프",
    "tags": [
      "꼭짓점",
      "최솟값",
      "서술형"
    ],
    "content": "[서술형 3] 이차함수 $y = 2x^2 - 12x + k$의 그래프의 꼭짓점이 직선 $y = -x + 7$ 위에 있을 때, 상수 $k$의 값과 이 이차함수의 최솟값을 구하는 과정을 서술하시오. [총 5점]",
    "choices": [],
    "answer": "$k = 22$, 최솟값 $4$",
    "solution": "이차함수를 표준형으로 변형하면\n$y = 2(x^2 - 6x + 9) - 18 + k = 2(x - 3)^2 + k - 18$\n따라서 꼭짓점의 좌표는 $(3, \\; k - 18)$이다.\n이 점이 직선 $y = -x + 7$ 위에 있으므로 대입하면\n$k - 18 = -3 + 7 = 4 \\implies k = 22$\n$2(x - 3)^2 \\ge 0$이므로 이 이차함수의 최솟값은 $4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형으로 꼭짓점 $(3, k-18)$을 구한 뒤 직선 식에 대입해 $k$와 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "완전제곱식 변형으로 꼭짓점 좌표를 $k$로 표현해 직선에 대입한다.",
    "decisiveStep": "꼭짓점의 $y$좌표가 곧 최솟값 $4$임을 연결하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수의 활용",
      "l3": "이차함수의 최댓값과 최솟값",
      "l4": "꼭짓점이 직선 위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "꼭짓점 직선 위 조건 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=2x^2-12x+k, 꼭짓점이 y=-x+7 위"
          }
        ],
        "goal": [
          {
            "term": "k와 최솟값"
          }
        ],
        "method": [
          {
            "term": "표준형 변형 후 직선 대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_VERTEX_LOCUS",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 표준형 변환·꼭짓점·축·대칭점 활용 그래프 그리기",
    "category": "이차함수와 그래프",
    "tags": [
      "표준형",
      "그래프 그리기",
      "서술형"
    ],
    "content": "[서술형 4] 이차함수 $y = -2x^2 - 4x$에 대하여 다음 물음의 과정을 서술하고 답하시오. [총 5점]\n\n1) 꼭짓점의 좌표 [2점]\n2) 축의 방정식 [1점]\n3) $y$축과 만나는 점을 이용하여 그래프를 그리시오. [2점]",
    "choices": [],
    "answer": "꼭짓점 $(-1, 2)$, 축 $x = -1$; 위로 볼록한 그래프는 $(0, 0)$과 $(-2, 0)$을 지난다.",
    "solution": "1) 완전제곱식으로 고치면 $y = -2(x^2 + 2x + 1) + 2 = -2(x + 1)^2 + 2$이므로 꼭짓점의 좌표는 $(-1, 2)$이다.\n2) 축의 방정식은 $x = -1$이다.\n3) $y$축과 만나는 점은 $x = 0$일 때 $y = 0$이므로 $(0, 0)$이고, 축 $x = -1$에 대하여 대칭인 점은 $(-2, 0)$이다. 이차항의 계수가 $-2 < 0$이므로 꼭짓점 $(-1, 2)$와 두 점 $(0, 0), \\; (-2, 0)$을 지나는 위로 볼록한 포물선을 그린다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "reason": "꼭짓점 (-1, 2), 축 x=-1, 두 점 (0, 0)과 (-2, 0)을 지나는 위로 볼록한 포물선 y=-2x^2-4x 작도 엔진 연동 대기",
      "diagramType": "parabola_solution_sketch",
      "elements": [
        "꼭짓점 (-1, 2)",
        "축 x=-1",
        "대칭점 (0,0), (-2,0)",
        "위로 볼록한 포물선"
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형으로 꼭짓점과 축을 구한 뒤 원점과 그 대칭점을 이용해 위로 볼록한 포물선을 그린다.",
    "level": "하",
    "primaryMethod": "$-2(x+1)^2+2$로 변형해 꼭짓점·축을 구하고 $y$절편과 대칭점을 찾는다.",
    "decisiveStep": "$(0, 0)$의 축 $x=-1$에 대한 대칭점이 $(-2, 0)$임을 활용하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수 y=ax^2+bx+c의 그래프",
      "l4": "그래프 그리기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 그래프 요소 및 작도 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_19_WW_1F_U2_24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2-4x"
          }
        ],
        "goal": [
          {
            "term": "꼭짓점, 축, 그래프 그리기"
          }
        ],
        "method": [
          {
            "term": "표준형 변환 및 대칭점"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_READ_VERTEX",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "solutionImage": "assets/images/19_왕운중_1학기_기말_중3_유사2/q24-solution.svg",
    "solutionImageSize": "full",
    "solutionImageAlt": "꼭짓점이 (-1,2)이고 x절편이 (-2,0), (0,0)인 포물선. 대칭축은 x=-1이다.",
    "solutionImageCaption": "포물선의 대칭축은 x=-1이다. 두 x절편 (-2,0)과 (0,0)은 이 축에 대해 대칭이다.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/19_왕운중_1학기_기말_중3_유사2/q24-solution.plan.json"
  }
];
