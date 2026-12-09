/* 2024학년도 강남여고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "24_강남여고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "24_강남여고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "24_강남여고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/24_강남여고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 25,
  "totalScore": 100.0,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PROBABILITY_SET_PARTITION",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A\\cap B)=\\dfrac{1}{6}$, $P(A\\cap B^C)=\\dfrac{3}{8}$일 때, $P(A^C)$의 값은? (3.7점)",
    "choices": [
      "$\\dfrac{5}{24}$",
      "$\\dfrac{7}{24}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{11}{24}$",
      "$\\dfrac{13}{24}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} A &= (A\\cap B)\\cup (A\\cap B^C), \\quad (A\\cap B)\\cap (A\\cap B^C) = \\varnothing \\\\ P(A) &= P(A\\cap B)+P(A\\cap B^C) = \\dfrac{1}{6}+\\dfrac{3}{8} = \\dfrac{4+9}{24} = \\dfrac{13}{24} \\\\ P(A^C) &= 1-P(A) = 1-\\dfrac{13}{24} = \\dfrac{11}{24} \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "P(A∩B)=1/6과 P(A∩B^C)=3/8의 덧셈 및 여사건 공식 2단계로 해결되는 기본 문항이다",
    "level": "하",
    "primaryMethod": "사건 A를 A∩B와 A∩B^C의 배반합으로 분할하여 P(A)=13/24를 구한 뒤 여사건 확률 P(A^C)=11/24를 계산한다",
    "decisiveStep": "P(A) = 1/6 + 3/8 = 13/24에서 P(A^C) = 1 - 13/24 = 11/24",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "배반분할과 여사건 확률의 기본 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "교집합",
            "src": "stem"
          },
          {
            "term": "여집합",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "배반사건",
            "src": "stem"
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
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_PERMUTATION_PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "6개의 숫자 $1, 2, 3, 4, 5, 7$을 한 번씩 사용하여 여섯 자리 자연수를 만들 때, 이 수가 짝수일 확률은? (3.7점)",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{5}{6}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{전체 여섯 자리 자연수의 개수} &= 6! = 720 \\\\ \\text{짝수가 되려면 일의 자리 숫자가 } 2 \\text{ 또는 } 4 \\text{이어야 하므로} \\\\ \\text{짝수의 개수} &= 2 \\times 5! = 240 \\\\ \\therefore P &= \\dfrac{2 \\times 5!}{6!} = \\dfrac{2}{6} = \\dfrac{1}{3} \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일의 자리 조건만 확인하면 2/6=1/3으로 즉시 구해지는 기초 순열 확률 문항이다",
    "level": "하",
    "primaryMethod": "6개 숫자 일렬 배열 6! 중 일의 자리가 짝수(2, 4)인 2×5!의 비율 1/3을 구한다",
    "decisiveStep": "일의 자리 2, 4 선택 2가지와 전체 6가지의 비율 2/6 = 1/3",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "순열을 이용한 고전적 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "자릿수",
            "src": "stem"
          },
          {
            "term": "짝수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "수학적확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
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
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_TABLE",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "다음은 남학생 22명, 여학생 18명으로 이루어진 어느 동아리에서 봉사활동 참여 여부를 조사하여 표로 나타낸 것이다. 이 동아리에서 임의로 여학생 한 명을 뽑을 때, 그 학생이 봉사활동에 참여했을 확률은? (3.7점)\n\n\n| 구분 | 참여 | 미참여 | 합계 |\n| :---: | :---: | :---: | :---: |\n| 남학생 | 8 | 14 | 22 |\n| 여학생 | 12 | 6 | 18 |\n\n\n| 합계 | 20 | 20 | 40 |",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{9}{20}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{3}{10}$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} n(\\text{여학생}) &= 18 \\\\ n(\\text{여학생} \\cap \\text{참여}) &= 12 \\\\ P(\\text{참여} \\mid \\text{여학생}) &= \\dfrac{12}{18} = \\dfrac{2}{3} \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 분할표에서 두 도수의 비 12/18만 약분하면 끝나는 직접 조건부확률 문항이다",
    "level": "하",
    "primaryMethod": "분할표에서 여학생 18명을 표본공간으로 축소하여 봉사활동 참여 학생 12명의 비율 2/3을 구한다",
    "decisiveStep": "분모를 전체 40명이 아닌 여학생 18명으로 잡아 12/18 = 2/3 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "분할표 기반 직접 조건부확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "분할표",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "약분",
            "src": "stem"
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
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_COMBINATION_PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "파란색 구슬 4개와 빨간색 구슬 7개가 들어 있는 주머니에서 임의로 2개의 구슬을 동시에 꺼낼 때, 구슬 2개가 서로 같은 색일 확률은? (3.7점)",
    "choices": [
      "$\\dfrac{21}{55}$",
      "$\\dfrac{24}{55}$",
      "$\\dfrac{27}{55}$",
      "$\\dfrac{28}{55}$",
      "$\\dfrac{31}{55}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} \\text{전체 경우의 수} &= {}_{11}\\mathrm{C}_{2} = \\dfrac{11\\times 10}{2} = 55 \\\\ \\text{파란색 2개를 꺼내는 경우의 수} &= {}_{4}\\mathrm{C}_{2} = 6 \\\\ \\text{빨간색 2개를 꺼내는 경우의 수} &= {}_{7}\\mathrm{C}_{2} = 21 \\\\ \\therefore P &= \\dfrac{6+21}{55} = \\dfrac{27}{55} \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "파란색 2개와 빨간색 2개의 두 배반 경우를 조합으로 세어 합산하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "전체 11개 중 2개 선택 55가지에서 파란색 2개(6가지)와 빨간색 2개(21가지)를 더해 27/55를 구한다",
    "decisiveStep": "(C(4,2) + C(7,2)) / C(11,2) = (6 + 21) / 55 = 27/55",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "조합을 이용한 동시 추출 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "수학적확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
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
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENCE_VS_DISJOINT",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립 판정"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A)>0$, $P(B)>0$일 때, 다음 보기 중 항상 옳은 것의 개수를 구하면? (3.7점)<br><div class=\"question-note-box\">ㄱ. $A$와 $B$가 서로 배반사건이면 $P(A\\cap B)=0$이다.<br>ㄴ. $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$이다.<br>ㄷ. $P(B\\mid A)=P(B)$이면 두 사건 $A$와 $B$는 서로 독립이다.<br>ㄹ. $A$와 $B$가 서로 독립이면 $A$와 $B$는 서로 배반사건이다.<br>ㅁ. $A$와 $B$가 서로 독립이면 $A$와 $B^C$도 서로 독립이다.</div>",
    "choices": [
      "0개",
      "1개",
      "2개",
      "3개",
      "4개"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} \\text{ㄱ. } & A\\cap B = \\varnothing \\implies P(A\\cap B)=0 \\quad (\\text{참}) \\\\ \\text{ㄴ. } & \\text{확률의 덧셈정리에 의해 항상 성립} \\quad (\\text{참}) \\\\ \\text{ㄷ. } & P(A\\cap B)=P(A)P(B\\mid A)=P(A)P(B) \\implies \\text{독립} \\quad (\\text{참}) \\\\ \\text{ㄹ. } & P(A)>0, P(B)>0 \\text{일 때 독립이면 } P(A\\cap B)=P(A)P(B)>0 \\neq 0 \\quad (\\text{거짓}) \\\\ \\text{ㅁ. } & P(A\\cap B^C)=P(A)-P(A\\cap B)=P(A)(1-P(B))=P(A)P(B^C) \\quad (\\text{참}) \\end{aligned}$$ 옳은 것은 ㄱ, ㄴ, ㄷ, ㅁ의 4개이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 명제에서 배반사건과 독립사건의 양립 불가능성 및 여사건 독립성을 정확히 구별해야 한다",
    "level": "중",
    "primaryMethod": "배반사건(P(A∩B)=0)과 독립사건(P(A∩B)=P(A)P(B))의 정의를 비교해 ㄱ~ㅁ의 참거짓을 판정한다",
    "decisiveStep": "P(A)>0, P(B)>0에서 독립이면 P(A∩B)>0이므로 배반이 될 수 없음 판정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "배반과 독립의 개념적 구별 및 성질 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "배반사건",
            "src": "stem"
          },
          {
            "term": "명제",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem"
          },
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "반례",
            "src": "stem"
          },
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "여사건",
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
    "hold": ""
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_REPEATED_COMBINATION",
    "category": "순열과 조합 > 중복조합",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "중복조합",
      "정수해 개수"
    ],
    "content": "방정식 $x+y+z=8$에 대하여 양의 정수해 $(x, y, z)$의 개수를 구하면? (3.7점)",
    "choices": [
      "18",
      "21",
      "24",
      "28",
      "36"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} x' &= x-1 \\ge 0, \\quad y' = y-1 \\ge 0, \\quad z' = z-1 \\ge 0 \\\\ x'+y'+z' &= 5 \\\\ {}_{3}\\mathrm{H}_{5} &= {}_{3+5-1}\\mathrm{C}_{5} = {}_{7}\\mathrm{C}_{2} = \\dfrac{7\\times 6}{2} = 21 \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중복조합 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3개 변수의 양의 정수해 개수를 공식 3H5=C(7,2)로 바로 계산하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "x, y, z ≥ 1 조건을 음이 아닌 정수해 x'+y'+z'=5로 치환해 3H5=21을 계산한다",
    "decisiveStep": "양의 정수해 3H5 = C(7,2) = 21",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합을 이용한 양의 정수해 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부정방정식",
            "src": "stem"
          },
          {
            "term": "정수해",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복조합",
            "src": "stem"
          },
          {
            "term": "치환",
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
    "hold": ""
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_GENERAL_TERM",
    "category": "이항정리 > 이항정리",
    "tags": [
      "경우의 수",
      "이항정리",
      "특정 항의 계수"
    ],
    "content": "$(2x^2-x)^5$의 전개식에서 $x^8$의 계수를 구하면? (3.7점)",
    "choices": [
      "40",
      "60",
      "72",
      "80",
      "120"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} \\text{일반항} &= {}_{5}\\mathrm{C}_{k}(2x^2)^k(-x)^{5-k} = {}_{5}\\mathrm{C}_{k}\\cdot 2^k\\cdot (-1)^{5-k}\\cdot x^{k+5} \\\\ k+5 &= 8 \\implies k = 3 \\\\ \\text{계수} &= {}_{5}\\mathrm{C}_{3}\\cdot 2^3\\cdot (-1)^2 = 10\\times 8\\times 1 = 80 \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항정리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반항을 세우고 지수 방정식 k+5=8을 풀어 계수 C(5,3)·2^3·(-1)^2를 계산하는 기본 유형이다",
    "level": "하",
    "primaryMethod": "일반항 C(5,k)(2x^2)^k(-x)^(5-k)에서 지수 k+5=8을 풀어 k=3일 때의 계수 80을 구한다",
    "decisiveStep": "차수 방정식 2k + (5-k) = 8에서 k=3 도출 및 부호/거듭제곱 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 일반항의 특정 차수 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem"
          },
          {
            "term": "일반항",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항정리",
            "src": "stem"
          },
          {
            "term": "지수법칙",
            "src": "stem"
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_HOCKEY_STICK_IDENTITY",
    "category": "이항정리 > 이항계수",
    "tags": [
      "경우의 수",
      "이항정리",
      "이항계수",
      "조합 항등식"
    ],
    "content": "다음 다항식에서 $x^6$의 계수는? (3.7점)\n\n\n$$(x+1)^9+x(x+1)^8+x^2(x+1)^7+\\cdots+x^5(x+1)^4+x^6(x+1)^3$$",
    "choices": [
      "210",
      "209",
      "196",
      "180",
      "175"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} &\\sum_{j=0}^{6} x^j(x+1)^{9-j} \\text{에서 } x^6\\text{의 계수는} \\\\ &= {}_{9}\\mathrm{C}_{6}+{}_{8}\\mathrm{C}_{5}+{}_{7}\\mathrm{C}_{4}+{}_{6}\\mathrm{C}_{3}+{}_{5}\\mathrm{C}_{2}+{}_{4}\\mathrm{C}_{1}+{}_{3}\\mathrm{C}_{0} \\\\ &= {}_{9}\\mathrm{C}_{3}+{}_{8}\\mathrm{C}_{3}+{}_{7}\\mathrm{C}_{3}+{}_{6}\\mathrm{C}_{3}+{}_{5}\\mathrm{C}_{3}+{}_{4}\\mathrm{C}_{3}+{}_{3}\\mathrm{C}_{3} \\\\ &= {}_{10}\\mathrm{C}_{4} = \\dfrac{10\\times 9\\times 8\\times 7}{24} = 210 \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항계수 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7개 항에서 각각의 계수를 이항계수로 추출한 뒤 C(9-j,3)으로 변환하여 하키스틱 성질을 적용해야 한다",
    "level": "중",
    "primaryMethod": "각 항 x^j(x+1)^(9-j)의 x^6 계수 C(9-j, 6-j)=C(9-j, 3)을 하키스틱 성질로 합산해 C(10,4)=210을 구한다",
    "decisiveStep": "C(3,3)+C(4,3)+…+C(9,3) = C(10,4) = 210",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "파스칼 삼각형의 하키스틱 항등식 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem"
          },
          {
            "term": "항",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항정리",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "시그마",
            "src": "stem"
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_REPEATED_COMBINATION_COMPLEMENT",
    "category": "순열과 조합 > 중복조합",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "중복조합",
      "정수해 개수"
    ],
    "content": "다음 조건을 만족시키는 음이 아닌 정수 $a, b, c$의 모든 순서쌍 $(a, b, c)$의 개수는? (3.7점)\n\n\n> (가) $a+b+c=9$\n\n\n> (나) 좌표평면에서 세 점 $(1, a)$, $(2, b)$, $(3, c)$가 한 직선 위에 있지 않다.",
    "choices": [
      "45",
      "46",
      "48",
      "50",
      "52"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} \\text{전체 음이 아닌 정수해의 개수} &= {}_{3}\\mathrm{H}_{9} = {}_{11}\\mathrm{C}_{2} = 55 \\\\ \\text{세 점이 한 직선 위에 있을 조건: } & b-a = c-b \\iff 2b = a+c \\\\ a+b+c=9 \\implies 3b=9 &\\implies b=3, \\quad a+c=6 \\\\ \\text{음이 아닌 정수 } (a, c)\\text{의 개수} &= {}_{2}\\mathrm{H}_{6} = 7 \\\\ \\therefore 55 - 7 &= 48 \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중복조합 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하적 공선 조건을 대수식 2b=a+c로 번역해 전체 중복조합에서 여사건 7가지를 빼는 중위 문항이다",
    "level": "중",
    "primaryMethod": "전체 해 3H9=55에서 세 점의 기울기 일치 조건 2b=a+c(즉 b=3, a+c=6인 7가지)를 여사건으로 제외한다",
    "decisiveStep": "등간격 x좌표 1, 2, 3에서 공선 조건 2b=a+c와 a+b+c=9 연립으로 b=3 고정",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "기하 공선 조건을 여사건으로 배제한 중복조합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부정방정식",
            "src": "stem"
          },
          {
            "term": "좌표",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복조합",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem"
          },
          {
            "term": "일직선",
            "src": "stem"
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
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENCE_CONDITIONAL",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "서로 독립인 두 사건 $A, B$에 대하여 $P(A\\mid B)=0.3$, $P(B\\mid A)=0.6$일 때, $P(A\\cap B)$의 값은? (3.7점)",
    "choices": [
      "$0.9$",
      "$0.72$",
      "$0.45$",
      "$0.3$",
      "$0.18$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} A, B\\text{가 서로 독립이므로 } P(A\\mid B) &= P(A) = 0.3 \\\\ P(B\\mid A) &= P(B) = 0.6 \\\\ P(A\\cap B) &= P(A)P(B) = 0.3\\times 0.6 = 0.18 \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립일 때 조건부확률이 원래 확률과 같음을 이용해 두 확률을 곱하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "독립사건 성질 P(A|B)=P(A)=0.3, P(B|A)=P(B)=0.6을 적용해 P(A∩B)=0.18을 구한다",
    "decisiveStep": "독립이므로 P(A)=0.3, P(B)=0.6임을 파악해 곱 P(A)P(B)=0.18 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건의 조건부확률 불변 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          },
          {
            "term": "공식",
            "src": "stem"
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_CONCRETE_INDEPENDENCE_TEST",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립 판정"
    ],
    "content": "1부터 12까지의 자연수가 각각 하나씩 적힌 정십이면체 주사위를 한 번 던질 때, 짝수의 눈이 나오는 사건을 $A$, 홀수의 눈이 나오는 사건을 $B$, 3의 배수의 눈이 나오는 사건을 $C$라 할 때, 다음 중 옳은 것은? (3.8점)",
    "choices": [
      "$A$와 $C$는 독립사건이다.",
      "$A$와 $B$는 독립사건이다.",
      "$A$와 $C$는 배반사건이다.",
      "$B$와 $C$는 종속사건이다.",
      "$B$와 $C$는 배반사건이다."
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} P(A) &= \\dfrac{6}{12}=\\dfrac{1}{2}, \\quad P(B)=\\dfrac{6}{12}=\\dfrac{1}{2}, \\quad P(C)=\\dfrac{4}{12}=\\dfrac{1}{3} \\\\ A\\cap C &=\\{6, 12\\} \\implies P(A\\cap C)=\\dfrac{2}{12}=\\dfrac{1}{6} = P(A)P(C) \\quad (\\text{독립}) \\\\ B\\cap C &=\\{3, 9\\} \\implies P(B\\cap C)=\\dfrac{2}{12}=\\dfrac{1}{6} = P(B)P(C) \\quad (\\text{독립}) \\\\ A\\cap B &= \\varnothing \\implies P(A\\cap B)=0 \\neq P(A)P(B) \\quad (\\text{배반이자 종속}) \\end{aligned}$$ 따라서 옳은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 사건의 교집합 원소를 모두 구해 P(X∩Y)와 P(X)P(Y)를 비교하고 배반/종속을 구분해야 한다",
    "level": "중",
    "primaryMethod": "정십이면체 표본공간에서 P(A)=1/2, P(B)=1/2, P(C)=1/3과 교사건 확률을 비교해 A와 C가 독립임을 판정한다",
    "decisiveStep": "P(A∩C)=2/12=1/6 = (1/2)(1/3)=P(A)P(C) 확인",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "구체적 집합의 독립·배반 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "짝수",
            "src": "stem"
          },
          {
            "term": "홀수",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "원소나열법",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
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
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_REPEATED_TRIAL_BINOMIAL",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "어느 지역 전체 고등학생의 $20\\%$가 안경을 착용한다고 한다. 이 지역 전체 고등학생 중 한 명을 임의로 뽑아 안경 착용 여부를 확인하고 되돌려 놓는 시행을 독립적으로 네 번 한다. 안경을 착용한 학생이 세 번 뽑힐 확률은? (3.8점)",
    "choices": [
      "$\\dfrac{4}{625}$",
      "$\\dfrac{8}{625}$",
      "$\\dfrac{12}{625}$",
      "$\\dfrac{16}{625}$",
      "$\\dfrac{32}{625}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} p &= \\dfrac{20}{100} = \\dfrac{1}{5}, \\quad 1-p = \\dfrac{4}{5} \\\\ P &= {}_{4}\\mathrm{C}_{3}\\left(\\dfrac{1}{5}\\right)^3\\left(\\dfrac{4}{5}\\right)^1 = 4\\times\\dfrac{1}{125}\\times\\dfrac{4}{5} = \\dfrac{16}{625} \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율 20%를 확률 1/5로 바꾸어 4회 중 3회 성공하는 독립시행 공식을 바로 적용하는 문항이다",
    "level": "하",
    "primaryMethod": "성공확률 p=1/5인 4회의 독립시행 중 3회 성공 확률 C(4,3)(1/5)^3(4/5)=16/625를 계산한다",
    "decisiveStep": "독립시행 확률 공식 C(4,3)·(1/5)^3·(4/5) = 16/625",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "이항형 독립시행의 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
            "src": "stem"
          },
          {
            "term": "독립시행",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENCE_COMPLEMENT_PROOF",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립 판정"
    ],
    "content": "다음은 두 사건 $A, B$가 서로 독립이면 두 사건 $A, B^C$도 서로 독립임을 증명한 것이다. 아래의 증명 과정에서 ㉮~㉰에 알맞은 것을 순서대로 적으면? (3.8점)<br><div class=\"question-note-box\">두 사건 $A, B$가 서로 독립이면<br>$P(A\\cap B)=$ ㉮<br>$P(A\\cap B^C)=P(A)-$ ㉯<br>$=P(A)-P(A)P(B)$<br>$=P(A)(1-\\text{㉰})$<br>$=P(A)P(B^C)$<br>따라서 두 사건 $A, B^C$도 서로 독립이다.</div>",
    "choices": [
      "$P(A)P(B)$, $P(A\\cup B)$, $P(B)$",
      "$P(A)P(B)$, $P(A\\cap B)$, $P(B)$",
      "$P(A)P(B)$, $P(A\\cap B)$, $P(B^C)$",
      "$P(A)+P(B)$, $P(A\\cap B)$, $P(B)$",
      "$P(A)+P(B)$, $P(A\\cup B)$, $P(B^C)$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{독립이므로 } P(A\\cap B) &= P(A)P(B) \\quad (\\text{㉮}) \\\\ P(A\\cap B^C) &= P(A) - P(A\\cap B) \\quad (\\text{㉯}) \\\\ &= P(A)-P(A)P(B) \\\\ &= P(A)(1-P(B)) \\quad (\\text{㉰}) \\\\ &= P(A)P(B^C) \\end{aligned}$$ 따라서 ㉮, ㉯, ㉰는 순서대로 $P(A)P(B)$, $P(A\\cap B)$, $P(B)$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사건 분할 P(A)-P(A∩B)와 독립성 인수분해 흐름을 앞뒤 줄에서 논리적으로 복원해야 한다",
    "level": "중",
    "primaryMethod": "차사건 확률 P(A∩B^C)=P(A)-P(A∩B)와 독립 정의 P(A∩B)=P(A)P(B)를 연결해 빈칸을 추론한다",
    "decisiveStep": "P(A∩B^C) = P(A) - P(A∩B)에서 P(A){1 - P(B)}로 인수분해",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "여사건과의 독립성 대수 증명 빈칸 추론"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "교집합",
            "src": "stem"
          },
          {
            "term": "여집합",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "증명",
            "src": "stem"
          },
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_SYMMETRIC_SUM",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "1부터 30까지의 자연수가 하나씩 적힌 카드 30장이 있다. 이 30장의 카드에서 임의로 카드 한 장을 뽑을 때, 3의 배수가 적힌 카드가 나오는 사건을 $A$, 5의 배수가 적힌 카드가 나오는 사건을 $B$라 하자. 이때, 두 조건부확률의 합 $P(A\\mid B)+P(B\\mid A)$의 값은? (3.8점)",
    "choices": [
      "$\\dfrac{2}{15}$",
      "$\\dfrac{4}{15}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{8}{15}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} n(A) &= 10, \\quad n(B) = 6, \\quad n(A\\cap B) = 2 ; ({15, 30}) \\\\ P(A\\mid B) &= \\dfrac{n(A\\cap B)}{n(B)} = \\dfrac{2}{6} = \\dfrac{1}{3} \\\\ P(B\\mid A) &= \\dfrac{n(A\\cap B)}{n(A)} = \\dfrac{2}{10} = \\dfrac{1}{5} \\\\ \\therefore P(A\\mid B)+P(B\\mid A) &= \\dfrac{1}{3}+\\dfrac{1}{5} = \\dfrac{8}{15} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 배수 사건과 교집합의 원소 개수를 센 뒤 분모를 각각 n(B), n(A)로 바꾸어 더하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "3의 배수(10개), 5의 배수(6개), 15의 배수(2개)로부터 P(A|B)=1/3과 P(B|A)=1/5를 구해 더한다",
    "decisiveStep": "P(A|B)=2/6=1/3, P(B|A)=2/10=1/5 계산 후 합산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "두 조건부확률의 비 교차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "원소의개수",
            "src": "stem"
          },
          {
            "term": "약분",
            "src": "stem"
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_TOURNAMENT_INDEPENDENT_EVENTS",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "어느 고등학교 2학년 8개 반이 배구 대회를 한다. 왼쪽 조(1반, 2반, 3반, 4반)와 오른쪽 조(5반, 6반, 7반, 8반)로 나뉘어 각 조에서 준결승과 조 결승을 차례로 치른 뒤 각 조의 승자가 결승전에서 맞붙는다. 각 시합에서 무승부는 없고 각 팀이 이길 확률은 모두 $\\dfrac{1}{2}$이며 서로 다른 시합의 결과는 독립이다. 이때 2반과 7반이 결승전에 진출하고 7반이 우승할 확률은 $\\dfrac{q}{p}$이다. 이때, $p+2q$의 값을 구하면? (단, $p, q$는 서로소인 자연수이다.) (3.8점)",
    "choices": [
      "28",
      "31",
      "34",
      "35",
      "36"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} P(\\text{2반 결승 진출}) &= \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4} \\\\ P(\\text{7반 결승 진출}) &= \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4} \\\\ P(\\text{결승에서 7반 승리}) &= \\dfrac{1}{2} \\\\ \\therefore P &= \\dfrac{1}{4}\\times\\dfrac{1}{4}\\times\\dfrac{1}{2} = \\dfrac{1}{32} \\end{aligned}$$ $p=32, q=1$이므로 $p+2q = 32+2 = 34$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "8개 반(1반~8반) 대칭 토너먼트 대진표 도식 그림이 필요하다.",
      "constructionSpec": {
        "kind": "TOURNAMENT_BRACKET_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "TOURNAMENT_BRACKET_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대진표에서 두 팀이 결승에 오르기까지 필요한 독립 경기 수를 정확히 세어 5승 확률을 곱해야 한다",
    "level": "중",
    "primaryMethod": "서로 다른 조의 2반(2연승, 1/4)과 7반(2연승, 1/4)의 결승 진출 및 결승 7반 승(1/2)을 독립곱 1/32로 구한다",
    "decisiveStep": "각 팀의 결승 진출 경기 수(2경기씩)와 결승전(1경기)의 총 5회 승리를 (1/2)^5으로 곱함",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "토너먼트 대진표에서의 독립사건 곱셈"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "대칭성",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "서로소",
            "src": "stem"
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
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TOTAL_PROBABILITY_WITHOUT_REPLACEMENT",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "흰 공 4개와 검은 공 7개가 들어 있는 주머니가 있다. 공을 한 개씩 두 번 꺼내는 시행에서 두 번째 꺼낸 공이 흰 공일 확률이 $\\dfrac{m}{n}$일 때, $m+n$의 값을 구하면? (단, $m, n$은 서로소인 자연수이고, 꺼낸 공은 다시 넣지 않는다.) (4점)",
    "choices": [
      "13",
      "15",
      "17",
      "19",
      "21"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} P &= P(\\text{흰},\\text{흰}) + P(\\text{검},\\text{흰}) \\\\ &= \\dfrac{4}{11}\\times\\dfrac{3}{10} + \\dfrac{7}{11}\\times\\dfrac{4}{10} \\\\ &= \\dfrac{12+28}{110} = \\dfrac{40}{110} = \\dfrac{4}{11} \\end{aligned}$$ $m=4, n=11$이므로 $m+n=15$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 추출 결과에 따라 두 번째 흰 공 확률이 바뀌는 2가지 경우를 합산하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "비복원 추출에서 첫 번째 공의 색을 (흰, 흰)과 (검, 흰)으로 나누어 전확률 4/11을 계산한다",
    "decisiveStep": "4/11 · 3/10 + 7/11 · 4/10 = 40/110 = 4/11",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "비복원 순차 추출의 전확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
          },
          {
            "term": "서로소",
            "src": "stem"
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
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_URN_TRANSFER",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "상자 A에는 검은 구슬 2개와 흰 구슬 1개가 들어 있고 상자 B에는 검은 구슬 3개와 흰 구슬 2개가 들어 있다. 상자 A에서 1개의 구슬을 꺼내어 상자 B에 넣었다가 다시 상자 B에서 구슬 한 개를 꺼낼 때, 구슬의 색이 흰색일 확률을 $\\dfrac{q}{p}$라 할 때, $p+q$의 값을 구하면? (단, $p, q$는 서로소인 자연수이다.) (4점)",
    "choices": [
      "21",
      "23",
      "24",
      "25",
      "27"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} \\text{(i) A에서 흰 구슬을 옮길 때: } & P_1 = \\dfrac{1}{3}\\times\\dfrac{3}{6} = \\dfrac{1}{6} \\\\ \\text{(ii) A에서 검은 구슬을 옮길 때: } & P_2 = \\dfrac{2}{3}\\times\\dfrac{2}{6} = \\dfrac{2}{9} \\\\ \\therefore P &= \\dfrac{1}{6}+\\dfrac{2}{9} = \\dfrac{3+4}{18} = \\dfrac{7}{18} \\end{aligned}$$ $p=18, q=7$이므로 $p+q=25$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞 상자에서 옮긴 색깔에 따라 뒷 상자의 전체 개수와 흰 구슬 개수가 함께 바뀌므로 분기 관리가 필요하다",
    "level": "중",
    "primaryMethod": "상자 A에서 옮긴 구슬이 흰색(1/3)일 때와 검은색(2/3)일 때의 B 상자 조성을 나누어 전확률 7/18을 구한다",
    "decisiveStep": "A->B 이동 후 B의 총 구슬 수가 6개로 변함에 따라 1/3·3/6 + 2/3·2/6 = 7/18 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "상자 간 이동에 따른 조건부 전확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "서로소",
            "src": "stem"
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
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_GAME_TERMINATION_EXACT_ROUND",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "동전 1개를 던져 동전의 앞면이 나오면 A가 이기고, 동전의 뒷면이 나오면 B가 이기는 것으로 약속을 정하였다. 동전 1개를 계속 던져서 3번 먼저 이긴 사람이 나오면 게임이 끝난다고 할 때, 동전을 5번 던진 후 게임이 끝나게 될 확률은? (4점)",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{8}$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} &\\text{5번째 시행에서 게임이 끝나려면 4번째 시행까지 A가 2승, B가 2승이어야 한다.} \\\\ &P(\\text{4회 후 2:2}) = {}_{4}\\mathrm{C}_{2}\\left(\\dfrac{1}{2}\\right)^2\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{6}{16} = \\dfrac{3}{8} \\\\ &\\text{2:2 상태에서 5번째 시행을 하면 앞면·뒷면 중 어느 쪽이 나와도 3승이 되어 종료된다.} \\\\ &\\therefore P = \\dfrac{3}{8}\\times 1 = \\dfrac{3}{8} \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조기 종료 없이 정확히 5번째에 끝나려면 직전 4회 점수가 2:2로 균형이어야 함을 역추적해야 한다",
    "level": "중",
    "primaryMethod": "5회 종료 조건을 4회까지 2:2 동점(C(4,2)/2^4=3/8) 후 5회째 임의 승리로 해석해 확률 3/8을 구한다",
    "decisiveStep": "4회까지 2승 2패가 되어야 5회에서 반드시 게임이 끝남을 파악",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "특정 회차 종료 조건을 만족하는 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립시행",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "경계조건",
            "src": "stem"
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
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_BAYES_THREE_BRANCH",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "어느 지역 전체 휴대폰 시장 점유율을 조사한 결과 A사는 $50\\%$, B사는 $30\\%$, C사는 $20\\%$였다. 그리고 각 회사 제품에서 보급형 모델이 차지하는 비율이 A사는 $10\\%$, B사는 $20\\%$, C사는 $20\\%$였다. 어떤 사람이 보급형 모델 휴대폰을 한 대 구입하였을 때, 이 제품이 B사의 제품일 확률은 $\\dfrac{a}{b}$가 된다고 한다. 이때, $ab$의 값을 구하면? (단, $a, b$는 서로소인 자연수이다.) (4점)",
    "choices": [
      "6",
      "8",
      "10",
      "12",
      "15"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} P(A\\cap E) &= 0.5\\times 0.1 = 0.05 \\\\ P(B\\cap E) &= 0.3\\times 0.2 = 0.06 \\\\ P(C\\cap E) &= 0.2\\times 0.2 = 0.04 \\\\ P(E) &= 0.05+0.06+0.04 = 0.15 \\\\ P(B\\mid E) &= \\dfrac{0.06}{0.15} = \\dfrac{6}{15} = \\dfrac{2}{5} \\end{aligned}$$ $a=2, b=5$이므로 $ab=10$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 제조사의 점유율과 보급형 비율을 곱해 전확률을 만든 뒤 B사의 사후확률을 구하는 표준 베이즈 문항이다",
    "level": "중",
    "primaryMethod": "A, B, C사의 보급형 비율 곱을 합해 전체 보급형 비율 0.15를 구하고 B사 비율 0.06/0.15=2/5를 계산한다",
    "decisiveStep": "P(B|보급형) = 0.06 / (0.05 + 0.06 + 0.04) = 2/5",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "베이즈 정리에 의한 사후 원인 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "서로소",
            "src": "stem"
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
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_COMPLEMENT_INCLUSION_EXCLUSION",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "파란색 볼펜 2개, 노란색 볼펜 3개, 파란색 형광펜 3개, 노란색 형광펜 2개가 들어 있는 상자에서 임의로 3개를 동시에 고를 때, 적어도 1개는 형광펜이고 적어도 1개는 파란색일 확률은? (4점)",
    "choices": [
      "$\\dfrac{19}{24}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{49}{60}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{101}{120}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} \\text{전체 경우의 수} &= {}_{10}\\mathrm{C}_{3} = 120 \\\\ \\text{형광펜이 없는 경우(볼펜 5개 중 3개): } n(E_1) &= {}_{5}\\mathrm{C}_{3} = 10 \\\\ \\text{파란색이 없는 경우(노란색 5개 중 3개): } n(E_2) &= {}_{5}\\mathrm{C}_{3} = 10 \\\\ \\text{모두 노란색 볼펜인 경우(3개 중 3개): } n(E_1\\cap E_2) &= {}_{3}\\mathrm{C}_{3} = 1 \\\\ n(E_1\\cup E_2) &= 10+10-1 = 19 \\\\ \\therefore P &= 1 - \\dfrac{19}{120} = \\dfrac{101}{120} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 '적어도' 조건을 여사건의 합집합으로 바꾸고 교집합(노란색 볼펜 3개)의 중복 1가지를 제거해야 한다",
    "level": "상",
    "primaryMethod": "여사건(모두 볼펜 E1 또는 모두 노란색 E2)의 합사건을 포함배제 n(E1)+n(E2)-n(E1∩E2)=19로 구해 1에서 뺀다",
    "decisiveStep": "여사건 중복인 노란색 볼펜 3개 선택 C(3,3)=1을 빼는 포함배제 원리 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "두 '적어도' 조건의 여사건과 포함배제"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "표본공간",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "포함배제의원리",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "적어도",
            "src": "stem"
          },
          {
            "term": "중복불허",
            "src": "stem"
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
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_SYSTEM_EQUATION",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "체육관에 파란색 조끼와 주황색 조끼를 입은 45명의 학생이 있다. 파란색 조끼를 입은 학생 전원과 주황색 조끼를 입은 학생의 일부가 배드민턴을 치고 있고, 주황색 조끼를 입은 나머지 학생들은 탁구를 치고 있다. 이 중 임의로 한 학생을 뽑을 때, 파란색 조끼를 입은 학생을 뽑을 사건을 $A$, 주황색 조끼를 입은 학생을 뽑을 사건을 $B$, 배드민턴을 치는 학생을 뽑을 사건을 $C$, 탁구를 치는 학생을 뽑을 사건을 $D$라 하자. 조건부확률 $P(A\\mid C)=\\dfrac{4}{5}$, $P(D\\mid B)=\\dfrac{5}{7}$일 때, 주황색 조끼를 입고 배드민턴을 치는 학생의 수는? (4점)",
    "choices": [
      "3명",
      "4명",
      "5명",
      "6명",
      "7명"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} \\text{주황색 조끼+배드민턴 학생 수를 } x,; \\text{파란색 조끼 학생 수를 } a\\text{라 하자.} \\\\ P(A\\mid C) &= \\dfrac{a}{a+x} = \\dfrac{4}{5} \\implies 5a = 4a+4x \\implies a = 4x \\\\ n(B) &= 45-a = 45-4x, \\quad n(B\\cap D) = (45-4x)-x = 45-5x \\\\ P(D\\mid B) &= \\dfrac{45-5x}{45-4x} = \\dfrac{5}{7} \\\\ 7(45-5x) &= 5(45-4x) \\implies 315-35x = 225-20x \\implies 15x = 90 \\implies x = 6 \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장 속 집합 포함관계를 파악해 미지수 a, x를 설정하고 두 개의 조건부확률 분수식을 연립해야 한다",
    "level": "상",
    "primaryMethod": "주황색+배드민턴 x명과 파란색 a명으로 두 조건부확률 P(A|C)=4/5, P(D|B)=5/7을 연립해 x=6을 구한다",
    "decisiveStep": "a=4x와 (45-5x)/(45-4x)=5/7의 연립방정식 풀이",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "두 조건부확률 조건의 미지수 연립 방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "포함관계",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "원소의개수",
            "src": "stem"
          },
          {
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "연립일차방정식",
            "src": "stem"
          },
          {
            "term": "원소의개수",
            "src": "stem"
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
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_ADDITION_RULE",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "[서술형1] 두 사건 $A, B$에 대하여 $P(A)=0.45$, $P(A\\cap B)=0.15$, $P(A\\mid B)=0.3$일 때, $P(A\\cup B)$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{4}{5}$ (또는 $0.8$)",
    "solution": "$$\\begin{aligned} P(A\\mid B) &= \\dfrac{P(A\\cap B)}{P(B)} \\implies 0.3 = \\dfrac{0.15}{P(B)} \\implies P(B) = \\dfrac{0.15}{0.3} = 0.5 \\\\ P(A\\cup B) &= P(A)+P(B)-P(A\\cap B) = 0.45+0.5-0.15 = 0.8 = \\dfrac{4}{5} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건부확률 공식 역산으로 P(B)를 구하고 덧셈정리에 대입하는 2단계 서술형 기본 문항이다",
    "level": "하",
    "primaryMethod": "조건부확률 정의 P(A|B)=P(A∩B)/P(B)로 P(B)=0.5를 구한 뒤 덧셈정리로 P(A∪B)=0.8을 계산한다",
    "decisiveStep": "0.3 = 0.15 / P(B)에서 P(B) = 0.5 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률과 덧셈정리의 순차 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "교집합",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합집합",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "공식",
            "src": "stem"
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_REPLACEMENT_VS_NO_REPLACEMENT",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "[서술형2] 흰 공 5개, 검은 공 3개가 들어 있는 주머니에서 민준이와 서연이가 차례로 공을 하나씩 임의로 꺼낼 때, 아래 (ㄱ), (ㄴ)의 경우에 대하여 두 개가 모두 흰 공일 확률을 구하는 풀이 과정과 답을 쓰시오. [5점]\n(ㄱ) 처음에 꺼낸 공을 다시 집어넣지 않는 경우 [2.5점]\n\n\n(ㄴ) 처음에 꺼낸 공을 다시 집어넣는 경우 [2.5점]",
    "choices": [],
    "answer": "(ㄱ) $\\dfrac{5}{14}$, (ㄴ) $\\dfrac{25}{64}$",
    "solution": "$$\\begin{aligned} \\text{(ㄱ) 비복원: } & P = \\dfrac{5}{8}\\times\\dfrac{4}{7} = \\dfrac{5}{14} \\\\ \\text{(ㄴ) 복원: } & P = \\dfrac{5}{8}\\times\\dfrac{5}{8} = \\dfrac{25}{64} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일한 상황에서 복원/비복원 여부에 따른 두 번째 시행 확률의 변화만 구분하면 되는 기본 문항이다",
    "level": "하",
    "primaryMethod": "비복원 추출(5/8 × 4/7 = 5/14)과 복원 추출(5/8 × 5/8 = 25/64)의 곱셈정리를 각각 적용한다",
    "decisiveStep": "두 번째 추출 시 분모·분자 감소 여부 구분(4/7 vs 5/8)",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "복원·비복원 추출의 확률 곱셈정리 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          },
          {
            "term": "표본추출",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
          },
          {
            "term": "중복허용",
            "src": "stem"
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_REPEATED_TRIAL_COMPLEMENT",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "[서술형3] 한 개의 동전을 6번 던질 때, 앞면이 나오는 횟수가 2번 이상일 확률을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{57}{64}$",
    "solution": "$$\\begin{aligned} P(\\text{앞면 0번}) &= {}_{6}\\mathrm{C}_{0}\\left(\\dfrac{1}{2}\\right)^6 = \\dfrac{1}{64} \\\\ P(\\text{앞면 1번}) &= {}_{6}\\mathrm{C}_{1}\\left(\\dfrac{1}{2}\\right)^6 = \\dfrac{6}{64} \\\\ P(\\text{앞면 2번 이상}) &= 1 - \\left(\\dfrac{1}{64}+\\dfrac{6}{64}\\right) = 1 - \\dfrac{7}{64} = \\dfrac{57}{64} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2번 이상을 직접 5개 합산하는 대신 여사건(0번, 1번)으로 전환하여 서술해야 하는 표준 독립시행 문항이다",
    "level": "중",
    "primaryMethod": "앞면 2번 이상의 여사건인 0번(1/64)과 1번(6/64)을 합쳐 1에서 빼 57/64를 구한다",
    "decisiveStep": "1 - (C(6,0) + C(6,1))/2^6 = 1 - 7/64 = 57/64",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "여사건을 활용한 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "독립시행",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "적어도",
            "src": "stem"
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
    "id": 25,
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_INTERRUPTED_SERIES_PRIZE",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "[서술형4] 매 경기에서 A가 이길 확률이 $\\dfrac{3}{4}$, B가 이길 확률이 $\\dfrac{1}{4}$이고 비기는 경우는 없다. 각 경기의 결과가 서로 독립일 때, 두 사람이 게임을 하여 5번 먼저 이기는 사람이 상금을 모두 갖기로 하였다. 그런데 5번의 게임에서 A가 3번, B가 2번 이겼을 때 게임을 중단하였다. 만약 게임을 중단하지 않고 계속할 때, A가 상금을 모두 가질 확률을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{243}{256}$",
    "solution": "$$\\begin{aligned} &\\text{A는 앞으로 2승을 B가 3승하기 전에 먼저 달성해야 한다.} \\\\ \\text{(i) 추가 2경기 만에 A 승리(AA): } & P_1 = \\left(\\dfrac{3}{4}\\right)^2 = \\dfrac{9}{16} = \\dfrac{144}{256} \\\\ \\text{(ii) 추가 3경기 만에 A 승리(B 1승 후 A 최종 승): } & P_2 = {}_{2}\\mathrm{C}_{1}\\left(\\dfrac{3}{4}\\right)\\left(\\dfrac{1}{4}\\right)\\cdot\\dfrac{3}{4} = \\dfrac{18}{64} = \\dfrac{72}{256} \\\\ \\text{(iii) 추가 4경기 만에 A 승리(B 2승 후 A 최종 승): } & P_3 = {}_{3}\\mathrm{C}_{2}\\left(\\dfrac{3}{4}\\right)\\left(\\dfrac{1}{4}\\right)^2\\cdot\\dfrac{3}{4} = \\dfrac{27}{256} \\\\ \\therefore P &= \\dfrac{144+72+27}{256} = \\dfrac{243}{256} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "마지막 경기의 승자를 A로 고정한 채 앞선 경기들의 독립시행 조합과 2, 3, 4경기 종료 경우를 모두 분리 계산해야 하는 고난도 서술형이다",
    "level": "상",
    "primaryMethod": "A가 2승, B가 3승 남은 상태에서 추가 2, 3, 4경기째에 A가 2승째를 달성하며 종료되는 세 경우를 합산해 243/256을 구한다",
    "decisiveStep": "마지막 경기를 반드시 A의 2번째 추가 승리로 고정하고 앞 경기에서 B의 승수(0, 1, 2)를 배치",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "중단된 승부(점수 분배 문제)의 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_1학기_기말_고2_확률과통계_유사_Q25",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "경계조건",
            "src": "stem"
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
