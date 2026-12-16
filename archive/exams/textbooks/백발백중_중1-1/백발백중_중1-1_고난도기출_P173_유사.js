window.examTitle = "백발백중 중1-1 중간 고난도 기출문제 P173 유사";
window.examDisplayTitle = "2022 개정 백발백중 중1-1 중간 고난도 기출문제 P173 유사 4문항";
window.examMeta = {
  "stem": "백발백중_중1-1_고난도기출_P173_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "2022 개정 100발100중 중등수학 기출 1-1 중간 [본문].pdf",
  "sourcePdfFileId": "1dQzyPeS2uM_ZHbUaRbjPb3hOMwkzw89E",
  "pageRange": "P173",
  "grade": "중1",
  "subject": "중1 수학",
  "curriculum": "2022",
  "questionCount": 4,
  "generatedAt": "2026-12-12"
};
window.questionBank = [
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-03",
    "subUnitKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "conceptClusterKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "category": "문자의 사용과 식의 값",
    "crossConceptKeys": [],
    "conditionKeys": [
      "정육면체_절단_겉넓이"
    ],
    "integrationPattern": "정육면체를 평행하게 여러 번 잘랐을 때 추가되는 단면 넓이를 합산해 전체 겉넓이 구하기",
    "id": 1,
    "sourceQid": "P173-고난도29",
    "sourceLocation": "P173 고난도 #29",
    "displayNo": 1,
    "sourceOrdinal": 29,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "정육면체",
      "직육면체",
      "겉넓이",
      "정사각형"
    ],
    "content": "한 모서리의 길이가 $6\\text{ cm}$인 정육면체를 한 면과 평행한 서로 다른 평면으로 $9$번 잘랐을 때, 만들어지는 모든 직육면체의 겉넓이의 합은?",
    "choices": [
      "$540\\text{ cm}^2$",
      "$864\\text{ cm}^2$",
      "$792\\text{ cm}^2$",
      "$900\\text{ cm}^2$",
      "$936\\text{ cm}^2$"
    ],
    "answer": "②",
    "solution": "처음 정육면체의 겉넓이는 $6 \\times 6^2 = 216\\,(\\text{cm}^2)$이다.\n정육면체를 단면이 정사각형이 되도록 $1$번 자를 때마다 넓이가 $6 \\times 6 = 36\\,(\\text{cm}^2)$인 정사각형 단면이 $2$개씩 새로 생긴다.\n$9$번 잘랐으므로 새로 생기는 단면은 모두 $2 \\times 9 = 18$개이고, 그 넓이의 합은 $36 \\times 18 = 648\\,(\\text{cm}^2)$이다.\n따라서 만들어지는 모든 직육면체의 겉넓이의 합은 $216 + 648 = 864\\,(\\text{cm}^2)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "정육면체 절단 횟수 1회당 단면 2개가 추가되는 규칙을 파악해 총 겉넓이를 계산하는 문항",
    "primaryMethod": "원래 정육면체 겉넓이 216에 9번 절단으로 추가된 18개 정사각형 단면 넓이 더하기",
    "decisiveStep": "216 + 36 × 18 = 864 cm^2 산출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-140",
    "problemTypeKey": "PT_M1_ALGEBRAIC_EXPRESSION_TRANSLATION",
    "templateKey": "TPL_M1_ALGEBRAIC_EXPRESSION_TRANSLATION_WORD_QUANTITY_TRANSLATION"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-03",
    "subUnitKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "conceptClusterKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "category": "문자의 사용과 식의 값",
    "crossConceptKeys": [],
    "conditionKeys": [
      "미정상수항_일차식차"
    ],
    "integrationPattern": "상수항이 미지수인 일차식에 두 수를 대입해 식의 값의 차 구하기",
    "id": 2,
    "sourceQid": "P173-고난도30",
    "sourceLocation": "P173 고난도 #30",
    "displayNo": 2,
    "sourceOrdinal": 30,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "일차식",
      "계수",
      "상수항",
      "식의값"
    ],
    "content": "$x$의 계수가 $-4$인 $x$항과 상수항만으로 이루어진 일차식이 있다. $x=-3$일 때의 식의 값을 $a$, $x=5$일 때의 식의 값을 $b$라 할 때, $a-b$의 값은?",
    "choices": [
      "$-32$",
      "$-8$",
      "$8$",
      "$16$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "주어진 일차식을 $-4x + c$($c$는 상수)라 하자.\n$x = -3$일 때 $a = -4 \\times (-3) + c = 12 + c$이고,\n$x = 5$일 때 $b = -4 \\times 5 + c = -20 + c$이다.\n따라서 $a - b = (12 + c) - (-20 + c) = 12 + 20 = 32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "상수항 c를 미지수로 두고 두 식의 값을 구해 뺄셈에서 c가 소거됨을 이용하는 문항",
    "primaryMethod": "일차식을 -4x+c로 놓고 a와 b를 c에 관한 식으로 나타낸 뒤 a-b 계산하기",
    "decisiveStep": "(12+c) - (-20+c) = 32 도출",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-142",
    "problemTypeKey": "PT_M1_LITERAL_EXPRESSION_EVALUATION",
    "templateKey": "TPL_M1_LITERAL_EXPRESSION_NUMERIC_SUBSTITUTION"
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-03",
    "subUnitKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "conceptClusterKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "category": "문자의 사용과 식의 값",
    "crossConceptKeys": [],
    "conditionKeys": [
      "음수거듭제곱_홀짝지수_일차식"
    ],
    "integrationPattern": "자연수 n에 따른 (-1)의 홀수·짝수 거듭제곱 부호를 판별해 일차식 계산하기",
    "id": 3,
    "sourceQid": "P173-고난도31",
    "sourceLocation": "P173 고난도 #31",
    "displayNo": 3,
    "sourceOrdinal": 31,
    "questionType": "객관식",
    "variationType": "NUMERIC",
    "tags": [
      "일차식",
      "거듭제곱",
      "지수",
      "동류항"
    ],
    "content": "$n$이 자연수일 때, $(-1)^{2n} \\times 4(x-3) - (-1)^{2n+1} \\times (3x-5)$를 계산하면?",
    "choices": [
      "$7x-17$",
      "$x-7$",
      "$x-17$",
      "$-7x+17$",
      "$7x-7$"
    ],
    "answer": "①",
    "solution": "$n$이 자연수이므로 $2n$은 짝수이고 $2n+1$은 홀수이다.\n따라서 $(-1)^{2n} = 1$, $(-1)^{2n+1} = -1$이다.\n주어진 식을 정리하면\n$1 \\times 4(x-3) - (-1) \\times (3x-5) = 4(x-3) + (3x-5) = 4x - 12 + 3x - 5 = 7x - 17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 시각 자료 없이 수식과 문장으로만 구성된 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "2n(짝수)과 2n+1(홀수) 지수에서 -1의 거듭제곱 부호를 결정한 뒤 괄호를 풀어 일차식을 정리하는 문항",
    "primaryMethod": "(-1)^(2n)=1, (-1)^(2n+1)=-1을 대입한 후 분배법칙으로 동류항 정리하기",
    "decisiveStep": "4(x-3) + (3x-5) = 7x-17 확정",
    "hold": false,
    "points": 4,
    "rpmPrimaryRecordId": "M1-RPM-147",
    "problemTypeKey": "PT_M1_LINEAR_EXPRESSION_STRUCTURE",
    "templateKey": null
  },
  {
    "layoutTag": "standard",
    "wide": false,
    "standardCourse": "중1 수학",
    "courseKey": "M1",
    "curriculum": "2022",
    "standardUnitKey": "M1-03",
    "subUnitKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "conceptClusterKey": "M1-03-ALGEBRAIC_EXPRESSION",
    "category": "문자의 사용과 식의 값",
    "crossConceptKeys": [],
    "conditionKeys": [
      "색종이겹치기_직사각형둘레"
    ],
    "integrationPattern": "정사각형 색종이 n장을 일정 길이만큼 겹쳐 붙인 직사각형의 둘레를 n의 일차식으로 나타내기",
    "id": 4,
    "sourceQid": "P173-고난도32",
    "sourceLocation": "P173 고난도 #32",
    "displayNo": 4,
    "sourceOrdinal": 32,
    "questionType": "객관식",
    "variationType": "CONTEXT",
    "tags": [
      "정사각형",
      "직사각형",
      "둘레",
      "일차식"
    ],
    "content": "한 변의 길이가 $8\\text{ cm}$인 정사각형 모양의 색종이 $n$장을 이웃하는 색종이끼리 $3\\text{ cm}$만큼 겹치도록 이어 붙여서 직사각형을 만들려고 한다. 이때 완성된 직사각형의 둘레의 길이를 $n$을 사용한 식으로 나타내면?",
    "choices": [
      "$(5n+3)\\text{ cm}$",
      "$(5n+11)\\text{ cm}$",
      "$(10n+10)\\text{ cm}$",
      "$(10n+22)\\text{ cm}$",
      "$(10n+28)\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "색종이 $n$장을 이어 붙이면 겹치는 부분은 모두 $(n-1)$군데이다.\n완성된 직사각형의 가로의 길이는 $8n - 3(n-1) = 8n - 3n + 3 = (5n+3)\\text{ cm}$이고, 세로의 길이는 $8\\text{ cm}$이다.\n따라서 직사각형의 둘레의 길이는\n$2\\{(5n+3) + 8\\} = 2(5n+11) = (10n+22)\\text{ cm}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설 또한 별도의 도형 없이 수식과 논리 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "겹치는 횟수가 n-1번임을 파악해 가로 길이를 구하고 세로 길이를 더해 2배로 둘레를 세우는 문항",
    "primaryMethod": "가로 길이 8n - 3(n-1) = 5n+3을 구한 뒤 세로 8을 더해 2배하기",
    "decisiveStep": "2(5n+11) = 10n+22 산출",
    "hold": false,
    "points": 5,
    "rpmPrimaryRecordId": "M1-RPM-147",
    "problemTypeKey": "PT_M1_LINEAR_EXPRESSION_STRUCTURE",
    "templateKey": null
  }
];
