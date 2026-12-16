window.examTitle = "백발백중_대수_로그_P032-035_유사";
window.examDisplayTitle = "백발백중_대수_로그_P032-035_유사";
window.examMeta = {
  "stem": "백발백중_대수_로그_P032-035_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P032-035",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 22,
  "generatedAt": "2026-11-29",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P032-Q13",
    "sourceLocation": "P032 #13",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log 5.32 = 0.7259$일 때, $\\log \\sqrt[3]{0.0532}$의 값은?",
    "choices": [
      "$-1.2741$",
      "$-0.7259$",
      "$-0.4247$",
      "$0.4247$",
      "$0.7259$"
    ],
    "answer": "③",
    "solution": "로그의 성질에 의하여 $$\\begin{aligned} \\log \\sqrt[3]{0.0532} &= \\log (0.0532)^{\\frac{1}{3}} \\[4pt] &= \\dfrac{1}{3}\\log \\left(5.32 \\times 10^{-2}\\right) \\[4pt] &= \\dfrac{1}{3}\\left(\\log 5.32 + \\log 10^{-2}\\right) \\[4pt] &= \\dfrac{1}{3}(0.7259 - 2) \\[4pt] &= \\dfrac{-1.2741}{3} = -0.4247 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 상용로그 값을 이용해 세제곱근 소수의 상용로그 값을 구하는 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0.0532=5.32*10^(-2)로 변형하고 유리수 지수를 앞으로 빼내어 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱근을 유리수 지수 1/3로 고치고 소수점 이동을 이용해 상용로그의 값을 계산하는 2단계 기본 문항이다.",
    "primaryMethod": "log(0.0532^(1/3)) = (1/3)*log(5.32*10^(-2)) = (0.7259-2)/3 = -1.2741/3 = -0.4247을 계산한다.",
    "decisiveStep": "근호 안의 소수 0.0532를 5.32*10^(-2)로 나타내어 정수 부분 -2와 소수 부분 0.7259의 합을 3으로 나누는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_078",
    "rpmPrimaryRecordId": "H2-M1-RPM-078"
  },
  {
    "id": 2,
    "sourceQid": "P032-Q14",
    "sourceLocation": "P032 #14",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$10 \\le x < 1000$일 때, $\\log x^5$과 $\\log x^4$의 차가 정수가 되도록 하는 모든 실수 $x$의 값의 곱은?",
    "choices": [
      "$10^3$",
      "$10^4$",
      "$10^5$",
      "$10^6$",
      "$10^7$"
    ],
    "answer": "①",
    "solution": "$\\log x^5$과 $\\log x^4$의 차가 정수이므로 $$\\log x^5 - \\log x^4 = 5\\log x - 4\\log x = \\log x$$ 가 정수이어야 한다. 이때 $10 \\le x < 1000$의 각 변에 상용로그를 취하면 $$1 \\le \\log x < 3$$ 이므로 정수 $\\log x$의 값은 $$\\log x = 1 \\quad \\text{또는} \\quad \\log x = 2$$ 이다. 따라서 $$x = 10^1 \\quad \\text{또는} \\quad x = 10^2$$ 이므로 모든 실수 $x$의 값의 곱은 $$10^1 \\times 10^2 = 10^3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 상용로그의 차가 정수가 될 조건을 만족시키는 실수 x의 곱을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1<=log x<3 범위에서 정수 log x=1, 2를 찾아 x의 곱을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 상용로그의 차를 간단히 하고 주어진 진수 범위에서 로그 값이 정수가 되는 실수를 모두 구하는 2단계 문항이다.",
    "primaryMethod": "log x^5 - log x^4 = log x가 정수이고 1<=log x<3이므로 log x=1, 2에서 x=10, 10^2의 곱 10^3을 구한다.",
    "decisiveStep": "10<=x<1000에 상용로그를 취해 얻은 부등식 1<=log x<3에서 정수인 log x가 1과 2임을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 3,
    "sourceQid": "P032-Q15",
    "sourceLocation": "P032 #15",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "어느 물통의 물에 서식하는 세균을 제거하기 위하여 약품을 투여하려고 한다. 물통의 물 $1,\\text{mL}$당 처음 세균의 수를 $x_0$, 약품을 투여한 지 $t$시간 후 세균의 수를 $x$라 하면 $$\\log \\dfrac{x}{x_0} = -0.4t$$ 인 관계가 성립한다. 물 $1,\\text{mL}$당 처음 세균의 수가 $2 \\times 10^5$일 때, 세균의 수가 $5020$이 되는 것은 약품을 투여한 지 얼마 후인가? (단, $\\log 2.51 = 0.4$로 계산한다.)",
    "choices": [
      "$2$시간 $30$분 후",
      "$3$시간 후",
      "$3$시간 $30$분 후",
      "$4$시간 후",
      "$4$시간 $30$분 후"
    ],
    "answer": "④",
    "solution": "처음 세균의 수는 $x_0 = 2 \\times 10^5$이고 약품을 투여한 지 $t$시간 후 세균의 수가 $x = 5020$이므로 주어진 관계식에 대입하면 $$\\begin{aligned} \\log \\dfrac{5020}{2 \\times 10^5} &= -0.4t \\[4pt] \\log \\left(2.51 \\times 10^{-2}\\right) &= -0.4t \\[4pt] \\log 2.51 - 2 &= -0.4t \\end{aligned}$$ 여기에 $\\log 2.51 = 0.4$를 대입하면 $$\\begin{aligned} 0.4 - 2 &= -0.4t \\\\ -1.6 &= -0.4t \\ \\therefore  t &= 4 \\end{aligned}$$ 따라서 세균의 수가 $5020$이 되는 것은 약품을 투여한 지 $4$시간 후이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 관계식이 주어진 실생활 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x_0=2*10^5, x=5020을 대입해 log(2.51*10^(-2))=-0.4t를 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 상용로그 관계식에 초기값과 목표값을 대입하고 진수를 유효숫자와 10의 거듭제곱으로 분리해 시간을 구하는 2단계 문항이다.",
    "primaryMethod": "x_0=2*10^5, x=5020을 관계식에 대입해 log(2.51*10^(-2))=0.4-2=-1.6=-0.4t로부터 t=4(4시간 후)를 구한다.",
    "decisiveStep": "5020/(2*10^5)을 2.51*10^(-2)으로 정리하여 주어진 상용로그 값 log 2.51=0.4를 대입할 수 있게 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 4,
    "sourceQid": "P032-Q16",
    "sourceLocation": "P032 #16",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "이메일을 통하여 전파되는 어떤 컴퓨터 바이러스에 감염된 컴퓨터의 수는 $1$시간마다 $9$배로 증가한다고 한다. 현재 $50$대의 컴퓨터가 이 바이러스에 동시에 감염되었을 때, $7$시간 후 이 바이러스에 감염된 컴퓨터의 수는 약 $k \\times 10^6$이다. 상수 $k$의 값을 아래 상용로그표를 이용하여 구하면?\n\n\n$x$\n\t$\\log x$\n\t$2$\n\t$0.3010$\n\t$2.29$\n\t$0.3598$\n\t$2.39$\n\t$0.3784$\n\t$2.49$\n\t$0.3962$\n\t$3$\n\t$0.4771$",
    "choices": [
      "$229$",
      "$239$",
      "$249$",
      "$2290$",
      "$2390$"
    ],
    "answer": "②",
    "solution": "현재 감염된 컴퓨터는 $50$대이고 $1$시간마다 $9$배로 증가하므로 $7$시간 후 감염된 컴퓨터의 수는 $$50 \\times 9^7 = \\dfrac{100}{2} \\times \\left(3^2\\right)^7 = \\dfrac{3^{14} \\times 10^2}{2}$$ 이다. 이 값이 $k \\times 10^6$이므로 $$k = \\dfrac{3^{14}}{2 \\times 10^4}$$ 양변에 상용로그를 취하면 $$\\begin{aligned} \\log k &= 14\\log 3 - \\log 2 - 4 \\[4pt] &= 14 \\times 0.4771 - 0.3010 - 4 \\[4pt] &= 6.6794 - 0.3010 - 4 \\[4pt] &= 2.3784 = 2 + 0.3784 \\[4pt] &= \\log 10^2 + \\log 2.39 = \\log 239 \\end{aligned}$$ 따라서 $k = 239$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표가 발문 표로 제공되고 지수 증가식을 상용로그로 계산하는 문항으로 별도 도형이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log k = 14*log 3 - log 2 - 4 = 2.3784를 상용로그표의 log 2.39=0.3784로 역산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일정한 비율로 증가하는 실생활 상황을 지수식으로 세우고 상용로그표를 이용해 유효숫자와 자릿수를 역산하는 3단계 문항이다.",
    "primaryMethod": "50*9^7 = k*10^6에서 k=3^14/(2*10^4)을 세우고 log k = 14*0.4771 - 0.3010 - 4 = 2.3784 = log 239로부터 k=239를 구한다.",
    "decisiveStep": "50=10^2/2로 변형하여 log k를 log 2와 log 3의 일차결합 14*log 3 - log 2 - 4 = 2 + 0.3784로 정리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 5,
    "sourceQid": "P032-Q17",
    "sourceLocation": "P032 #17",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "올해부터 수도요금을 매년 일정한 비율로 인상하여 $10$년 후 수도요금이 올해 수도요금의 $2$배가 되도록 할 계획이라고 한다. 수도요금은 매년 몇 $%$씩 인상해야 하는가? (단, $\\log 2 = 0.3$, $\\log 1.07 = 0.03$으로 계산한다.)",
    "choices": [
      "$5%$",
      "$5.5%$",
      "$6%$",
      "$6.5%$",
      "$7%$"
    ],
    "answer": "⑤",
    "solution": "올해 수도요금을 $a$원이라 하고 매년 $r%$씩 인상한다고 하면 $10$년 후 수도요금은 올해 수도요금의 $2$배이므로 $$\\begin{aligned} a\\left(1 + \\dfrac{r}{100}\\right)^{10} &= 2a \\[4pt] \\left(1 + \\dfrac{r}{100}\\right)^{10} &= 2 \\end{aligned}$$ 양변에 상용로그를 취하면 $$\\begin{aligned} 10\\log \\left(1 + \\dfrac{r}{100}\\right) &= \\log 2 = 0.3 \\[4pt] \\log \\left(1 + \\dfrac{r}{100}\\right) &= 0.03 \\end{aligned}$$ 이때 $\\log 1.07 = 0.03$이므로 $$1 + \\dfrac{r}{100} = 1.07 \\implies \\dfrac{r}{100} = 0.07 \\implies r = 7$$ 따라서 수도요금은 매년 **$7%$**씩 인상해야 한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매년 일정한 비율로 인상할 때의 인상률을 상용로그로 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(1+r/100)^10=2의 양변에 상용로그를 취해 r=7을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매년 일정 비율 인상 문제를 지수방정식으로 모델링하고 상용로그를 취해 인상률을 구하는 3단계 문항이다.",
    "primaryMethod": "(1+r/100)^10=2의 양변에 상용로그를 취해 log(1+r/100)=0.3/10=0.03=log 1.07로부터 인상률 r=7(%)을 구한다.",
    "decisiveStep": "10년 후 요금이 2배가 된다는 조건을 (1+r/100)^10=2로 세우고 상용로그를 취하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 6,
    "sourceQid": "P033-Q01",
    "sourceLocation": "P033 #01",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_5 {\\log_4 (\\log_3 x)} = 0$일 때, 양수 $x$의 값은?",
    "choices": [
      "$81$",
      "$64$",
      "$32$",
      "$27$",
      "$16$"
    ],
    "answer": "①",
    "solution": "로그의 정의를 바깥쪽부터 차례대로 적용하면 $$\\begin{aligned} \\log_5 {\\log_4 (\\log_3 x)} = 0 &\\implies \\log_4 (\\log_3 x) = 5^0 = 1 \\[4pt] &\\implies \\log_3 x = 4^1 = 4 \\[4pt] &\\implies x = 3^4 = 81 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼중 로그 등식에서 로그의 정의를 연속 적용해 x를 구하는 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "5^0=1, 4^1=4, 3^4=81로 순차 역산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 번 중첩된 로그 방정식에 로그의 정의를 바깥부터 차례로 적용하는 2단계 기본 문항이다.",
    "primaryMethod": "바깥 로그부터 차례로 로그의 정의를 적용하여 log_4(log_3 x)=5^0=1, log_3 x=4^1=4, x=3^4=81을 구한다.",
    "decisiveStep": "가장 바깥 로그의 값이 0이므로 안쪽 진수 log_4(log_3 x)=5^0=1이 됨을 먼저 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_DEFINITION",
    "templateKey": "TPL_H22A_01_LOG_DEFINITION_073",
    "rpmPrimaryRecordId": "H2-M1-RPM-073"
  },
  {
    "id": 7,
    "sourceQid": "P033-Q02",
    "sourceLocation": "P033 #02",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_{|x-2|} (-x^2 - 4x + 21)$이 정의되도록 하는 정수 $x$의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "밑의 조건에서 $|x - 2| > 0$, $|x - 2| \\ne 1$이어야 하므로 $$\\begin{aligned} |x - 2| > 0 &\\implies x \\ne 2 \\quad \\cdots\\cdots; \\text{㉠} \\\\ |x - 2| \\ne 1 &\\implies x - 2 \\ne \\pm 1 \\implies x \\ne 1,; x \\ne 3 \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$ 진수의 조건에서 $-x^2 - 4x + 21 > 0$이어야 하므로 $$\\begin{aligned} x^2 + 4x - 21 &< 0 \\\\ (x + 7)(x - 3) &< 0 \\ \\therefore  -7 < x &< 3 \\quad \\cdots\\cdots; \\text{㉢} \\end{aligned}$$ ㉠, ㉡, ㉢을 동시에 만족시키는 정수 $x$는 $-7 < x < 3$인 정수 중 $1$, $2$를 제외한 $$-6,; -5,; -4,; -3,; -2,; -1,; 0$$ 의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값이 포함된 밑 조건과 이차식 진수 조건을 만족시키는 정수의 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "-7<x<3에서 밑이 0 또는 1이 되는 x=1, 2, 3을 제외하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 밑 조건(|x-2|>0, |x-2|!=1)과 이차부등식 진수 조건을 결합해 정수 해의 개수를 구하는 3단계 문항이다.",
    "primaryMethod": "진수 조건 -7<x<3을 만족하는 정수 중 절댓값 밑 조건 |x-2|>0, |x-2|!=1에 위배되는 x=1, 2를 제외하여 정수 -6..0의 7개를 구한다.",
    "decisiveStep": "밑에 절댓값 |x-2|가 있으므로 |x-2|>0에서 x!=2이고 |x-2|!=1에서 x!=1, 3임을 모두 찾아 제외하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_DEFINITION",
    "templateKey": "TPL_H22A_01_LOG_DEFINITION_074",
    "rpmPrimaryRecordId": "H2-M1-RPM-074"
  },
  {
    "id": 8,
    "sourceQid": "P033-Q03",
    "sourceLocation": "P033 #03",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$2\\log_2 \\sqrt{3} + \\dfrac{1}{2}\\log_2 5 - \\log_2 12\\sqrt{5}$의 값은?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "로그 앞의 계수를 진수의 지수로 올리고 로그의 성질로 합치면 $$\\begin{aligned} 2\\log_2 \\sqrt{3} + \\dfrac{1}{2}\\log_2 5 - \\log_2 12\\sqrt{5} &= \\log_2 (\\sqrt{3})^2 + \\log_2 5^{\\frac{1}{2}} - \\log_2 12\\sqrt{5} \\[4pt] &= \\log_2 3 + \\log_2 \\sqrt{5} - \\log_2 12\\sqrt{5} \\[4pt] &= \\log_2 \\left(\\dfrac{3\\sqrt{5}}{12\\sqrt{5}}\\right) \\[4pt] &= \\log_2 \\dfrac{1}{4} = \\log_2 2^{-2} = -2 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 2인 로그식의 덧셈·뺄셈·실수배를 간단히 하는 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 계수를 진수의 지수로 올린 뒤 진수의 곱과 몫으로 약분하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 앞의 실수배를 진수의 거듭제곱으로 올리고 밑이 같은 로그의 덧셈·뺄셈을 진수의 곱·몫으로 계산하는 2단계 기본 문항이다.",
    "primaryMethod": "계수를 진수의 지수로 올려 log_2 3 + log_2 sqrt(5) - log_2(12*sqrt(5)) = log_2(1/4) = -2를 구한다.",
    "decisiveStep": "2*log_2 sqrt(3)=log_2 3과 (1/2)*log_2 5=log_2 sqrt(5)로 고쳐 분모 12*sqrt(5)와 약분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 9,
    "sourceQid": "P033-Q04",
    "sourceLocation": "P033 #04",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "좌표평면에서 두 점 $\\mathrm{A}(\\log_2 5, \\log_3 4)$, $\\mathrm{B}(\\log_2 80, \\log_3 108)$ 사이의 거리는?",
    "choices": [
      "$2\\sqrt{3}$",
      "$4$",
      "$3\\sqrt{2}$",
      "$5$",
      "$2\\sqrt{7}$"
    ],
    "answer": "④",
    "solution": "두 점 $\\mathrm{A}(\\log_2 5, \\log_3 4)$, $\\mathrm{B}(\\log_2 80, \\log_3 108)$에 대하여 $x$좌표의 차와 $y$좌표의 차를 각각 구하면 $$\\begin{aligned} \\log_2 80 - \\log_2 5 &= \\log_2 \\dfrac{80}{5} = \\log_2 16 = \\log_2 2^4 = 4 \\[4pt] \\log_3 108 - \\log_3 4 &= \\log_3 \\dfrac{108}{4} = \\log_3 27 = \\log_3 3^3 = 3 \\end{aligned}$$ 이므로 두 점 $\\mathrm{A}$, $\\mathrm{B}$ 사이의 거리는 $$\\begin{aligned} \\overline{\\mathrm{AB}} &= \\sqrt{(\\log_2 80 - \\log_2 5)^2 + (\\log_3 108 - \\log_3 4)^2} \\[4pt] &= \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점의 좌표가 로그식으로 주어지고 두 점 사이의 거리를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0,
        8
      ],
      "yRange": [
        0,
        6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "lines": [
        {
          "type": "segment",
          "from": [
            2.322,
            1.262
          ],
          "to": [
            6.322,
            4.262
          ],
          "style": "solid",
          "label": "5"
        },
        {
          "type": "segment",
          "from": [
            2.322,
            1.262
          ],
          "to": [
            6.322,
            1.262
          ],
          "style": "dashed",
          "label": "4"
        },
        {
          "type": "segment",
          "from": [
            6.322,
            1.262
          ],
          "to": [
            6.322,
            4.262
          ],
          "style": "dashed",
          "label": "3"
        }
      ],
      "points": [
        {
          "x": 2.322,
          "y": 1.262,
          "style": "filled",
          "label": "A(log_2 5, log_3 4)"
        },
        {
          "x": 6.322,
          "y": 4.262,
          "style": "filled",
          "label": "B(log_2 80, log_3 108)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표평면의 두 점 사이의 거리 공식과 로그의 뺄셈 성질을 결합해 선분의 길이를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "x좌표의 차 log_2(80/5)=4와 y좌표의 차 log_3(108/4)=3을 구한 뒤 두 점 사이의 거리 공식 sqrt(4^2+3^2)=5를 계산한다.",
    "decisiveStep": "두 점의 x좌표의 차와 y좌표의 차를 밑이 같은 로그의 뺄셈 성질로 각각 4와 3으로 간단히 하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 10,
    "sourceQid": "P033-Q05",
    "sourceLocation": "P033 #05",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$(\\log_2 5)\\left(\\dfrac{1}{\\log_{36} 5} + \\dfrac{1}{\\log_9 0.2}\\right)$의 값은?",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "밑의 변환 공식 $\\dfrac{1}{\\log_a b} = \\log_b a$와 $0.2 = \\dfrac{1}{5} = 5^{-1}$을 이용하면 $$\\begin{aligned} \\dfrac{1}{\\log_{36} 5} + \\dfrac{1}{\\log_9 0.2} &= \\log_5 36 + \\log_{0.2} 9 \\[4pt] &= \\log_5 36 + \\log_{5^{-1}} 9 \\[4pt] &= \\log_5 36 - \\log_5 9 \\[4pt] &= \\log_5 \\dfrac{36}{9} = \\log_5 4 = 2\\log_5 2 \\end{aligned}$$ 따라서 $$(\\log_2 5)\\left(\\dfrac{1}{\\log_{36} 5} + \\dfrac{1}{\\log_9 0.2}\\right) = \\log_2 5 \\times 2\\log_5 2 = 2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 변환 공식을 이용해 로그의 곱과 합을 계산하는 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "괄호 안을 밑이 5인 로그로 통일해 2*log_5 2를 얻고 log_2 5와 곱하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 진수 0.2를 5^(-1)로 바꾸고 밑의 변환 공식으로 괄호 안의 식을 밑이 5인 로그로 통일해 약분하는 3단계 문항이다.",
    "primaryMethod": "1/log_{36} 5 + 1/log_9 0.2 = log_5 36 - log_5 9 = log_5 4 = 2*log_5 2로 정리하고 log_2 5를 곱해 2를 구한다.",
    "decisiveStep": "0.2=1/5=5^(-1)을 이용해 1/log_9 0.2 = log_{5^(-1)} 9 = -log_5 9로 바꾸어 밑을 5로 통일하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 11,
    "sourceQid": "P033-Q06",
    "sourceLocation": "P033 #06",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$7^{\\log_7 9 \\times \\log_3 5}$의 값은?",
    "choices": [
      "$5$",
      "$10$",
      "$15$",
      "$20$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "지수의 $\\log_7 9 \\times \\log_3 5$를 밑이 $7$인 로그로 변환하여 정리하면 $$\\begin{aligned} \\log_7 9 \\times \\log_3 5 &= \\log_7 3^2 \\times \\dfrac{\\log_7 5}{\\log_7 3} \\[4pt] &= 2\\log_7 3 \\times \\dfrac{\\log_7 5}{\\log_7 3} \\[4pt] &= 2\\log_7 5 = \\log_7 5^2 = \\log_7 25 \\end{aligned}$$ 따라서 $a^{\\log_a b} = b$에 의하여 $$7^{\\log_7 9 \\times \\log_3 5} = 7^{\\log_7 25} = 25$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 두 로그의 곱이 있는 거듭제곱의 값을 구하는 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 변환 공식으로 지수를 log_7 25로 간단히 한 뒤 7^(log_7 25)=25를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수에 있는 두 로그의 곱을 밑의 변환 공식으로 정리한 뒤 a^(log_a b)=b를 적용하는 2단계 기본 문항이다.",
    "primaryMethod": "지수 log_7 9 * log_3 5 = 2*log_7 3 * (log_7 5 / log_7 3) = log_7 25로 정리하여 7^(log_7 25)=25를 구한다.",
    "decisiveStep": "지수 위치의 두 로그의 곱을 밑의 변환 공식으로 약분하여 밑이 7인 단일 로그 log_7 25로 바꾸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 12,
    "sourceQid": "P034-Q07",
    "sourceLocation": "P034 #07",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_3 5 = a$, $\\log_5 4 = b$일 때, $\\log_{54} 5$를 $a$, $b$에 대한 식으로 나타내면?",
    "choices": [
      "$\\dfrac{a}{ab+3}$",
      "$\\dfrac{2a}{ab+6}$",
      "$\\dfrac{a+b}{ab+3}$",
      "$\\dfrac{2b}{ab+6}$",
      "$\\dfrac{b}{ab+3}$"
    ],
    "answer": "②",
    "solution": "$\\log_3 5 = a$에서 밑의 변환 공식에 의하여 $$\\log_5 3 = \\dfrac{1}{\\log_3 5} = \\dfrac{1}{a}$$ 이고, $\\log_5 4 = b$에서 $$\\log_5 2^2 = 2\\log_5 2 = b \\implies \\log_5 2 = \\dfrac{b}{2}$$ 이다. 따라서 $\\log_{54} 5$의 밑을 $5$로 변환하고 $54 = 2 \\times 3^3$으로 소인수분해하면 $$\\begin{aligned} \\log_{54} 5 &= \\dfrac{1}{\\log_5 54} = \\dfrac{1}{\\log_5 \\left(2 \\times 3^3\\right)} \\[4pt] &= \\dfrac{1}{\\log_5 2 + 3\\log_5 3} \\[4pt] &= \\dfrac{1}{\\dfrac{b}{2} + \\dfrac{3}{a}} = \\dfrac{2a}{ab + 6} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 서로 다른 두 로그 조건을 이용해 다른 밑의 로그를 문자로 나타내는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통으로 등장하는 5를 밑으로 통일해 log_5 3=1/a, log_5 2=b/2를 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 밑으로 주어진 두 로그 조건에서 공통 수 5를 밑으로 통일하여 목표 로그식을 문자로 표현하는 3단계 문항이다.",
    "primaryMethod": "공통 수 5를 밑으로 통일하여 log_5 3=1/a, log_5 2=b/2를 구하고 log_{54} 5 = 1/(log_5 2 + 3*log_5 3) = 2a/(ab+6)을 얻는다.",
    "decisiveStep": "두 조건 log_3 5=a와 log_5 4=b에 공통으로 포함된 5를 밑으로 택해 log_5 3=1/a와 log_5 2=b/2를 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 13,
    "sourceQid": "P034-Q08",
    "sourceLocation": "P034 #08",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$3^x = a$, $3^y = b$일 때, $\\log_{9ab} a^2b^3$을 $x$, $y$에 대한 식으로 나타내면?",
    "choices": [
      "$\\dfrac{2x+3y}{x+y+1}$",
      "$\\dfrac{3x+2y}{x+y+2}$",
      "$\\dfrac{2x+3y}{x+y+2}$",
      "$\\dfrac{x+y+2}{2x+3y}$",
      "$\\dfrac{3x+2y}{x+y+1}$"
    ],
    "answer": "③",
    "solution": "$3^x = a$, $3^y = b$에서 로그의 정의에 의하여 $$x = \\log_3 a, \\quad y = \\log_3 b$$ 이다. $\\log_{9ab} a^2b^3$을 밑이 $3$인 로그로 변환하여 정리하면 $$\\begin{aligned} \\log_{9ab} a^2b^3 &= \\dfrac{\\log_3 \\left(a^2b^3\\right)}{\\log_3 (9ab)} \\[4pt] &= \\dfrac{2\\log_3 a + 3\\log_3 b}{\\log_3 3^2 + \\log_3 a + \\log_3 b} \\[4pt] &= \\dfrac{2x + 3y}{x + y + 2} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 3인 지수 조건을 이용해 로그식을 x, y에 대한 유리식으로 나타내는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=log_3 a, y=log_3 b로 고친 뒤 밑을 3으로 변환해 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 조건을 밑이 3인 로그로 바꾸고 밑의 변환 공식과 로그의 성질로 문자식을 정리하는 2단계 기본 문항이다.",
    "primaryMethod": "x=log_3 a, y=log_3 b로 바꾸고 log_{9ab}(a^2 b^3)을 밑이 3인 로그로 밑변환하여 (2x+3y)/(x+y+2)를 구한다.",
    "decisiveStep": "밑 9ab에 포함된 상수 9=3^2이 log_3(9ab) = 2 + log_3 a + log_3 b로 분리됨을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 14,
    "sourceQid": "P034-Q09",
    "sourceLocation": "P034 #09",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "두 실수 $x$, $y$에 대하여 $18^x = 81$, $2^y = 27$일 때, $\\dfrac{3}{y} - \\dfrac{4}{x}$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$18^x = 81 = 3^4$, $2^y = 27 = 3^3$에서 로그의 정의와 밑의 변환 공식에 의하여 $$\\begin{aligned} x &= \\log_{18} 3^4 \\implies \\dfrac{1}{x} = \\log_{3^4} 18 = \\dfrac{1}{4}\\log_3 18 \\implies \\dfrac{4}{x} = \\log_3 18 \\[4pt] y &= \\log_2 3^3 \\implies \\dfrac{1}{y} = \\log_{3^3} 2 = \\dfrac{1}{3}\\log_3 2 \\implies \\dfrac{3}{y} = \\log_3 2 \\end{aligned}$$ 따라서 $$\\begin{aligned} \\dfrac{3}{y} - \\dfrac{4}{x} &= \\log_3 2 - \\log_3 18 \\[4pt] &= \\log_3 \\dfrac{2}{18} = \\log_3 \\dfrac{1}{9} = \\log_3 3^{-2} = -2 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수 등식으로부터 지수의 역수 차를 계산하는 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3/y=log_3 2, 4/x=log_3 18을 유도해 로그의 차로 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수 등식의 우변을 밑이 3인 거듭제곱으로 통일하고 로그의 차로 역수 식의 값을 구하는 3단계 문항이다.",
    "primaryMethod": "18^x=3^4, 2^y=3^3에서 4/x=log_3 18, 3/y=log_3 2를 유도하고 3/y-4/x=log_3(2/18)=log_3(1/9)=-2를 구한다.",
    "decisiveStep": "81=3^4과 27=3^3을 밑이 3인 거듭제곱으로 통일해 3/y=log_3 2와 4/x=log_3 18로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 15,
    "sourceQid": "P034-Q10",
    "sourceLocation": "P034 #10",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$1$보다 큰 세 양수 $a$, $b$, $c$에 대하여 $\\log_a c : \\log_b c = 3 : 1$일 때, $\\log_a b + \\log_b a$의 값은?",
    "choices": [
      "$\\dfrac{5}{2}$",
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "④",
    "solution": "비례식 $\\log_a c : \\log_b c = 3 : 1$에서 $$\\log_a c = 3\\log_b c$$ 이다. 밑을 $c$로 변환하면 $$\\begin{aligned} \\dfrac{1}{\\log_c a} &= \\dfrac{3}{\\log_c b} \\[4pt] \\log_c b &= 3\\log_c a = \\log_c a^3 \\[4pt] \\therefore  b &= a^3 \\end{aligned}$$ 따라서 $$\\begin{aligned} \\log_a b + \\log_b a &= \\log_a a^3 + \\log_{a^3} a \\[4pt] &= 3 + \\dfrac{1}{3} = \\dfrac{10}{3} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 비례식으로부터 a와 b의 거듭제곱 관계를 구해 로그의 합을 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 c로 변환해 b=a^3을 얻고 log_a b + log_b a = 3 + 1/3을 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 비례식에서 밑의 변환 공식으로 두 밑 a, b의 거듭제곱 관계를 찾고 서로 역수인 두 로그의 합을 구하는 3단계 문항이다.",
    "primaryMethod": "log_a c = 3*log_b c의 밑을 c로 변환해 log_c b = 3*log_c a(b=a^3)를 얻고 log_a b + log_b a = 3 + 1/3 = 10/3을 구한다.",
    "decisiveStep": "진수가 c로 같은 두 로그의 비례식에서 밑과 진수를 바꾸어 log_c b = 3*log_c a, 즉 b=a^3을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 16,
    "sourceQid": "P034-Q11",
    "sourceLocation": "P034 #11",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "이차방정식 $x^2 - 6x + 6 = 0$의 두 근을 $\\alpha$, $\\beta$라 하고, $t = \\sqrt{\\alpha^2 + \\beta^2}$이라 할 때, $\\dfrac{1}{2}\\log_t 4\\alpha + \\dfrac{1}{2\\log_\\beta t}$의 값은?",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2 - 6x + 6 = 0$의 근과 계수의 관계에 의하여 $$\\alpha + \\beta = 6, \\quad \\alpha\\beta = 6$$ 이므로 $$t = \\sqrt{\\alpha^2 + \\beta^2} = \\sqrt{(\\alpha + \\beta)^2 - 2\\alpha\\beta} = \\sqrt{6^2 - 2 \\times 6} = \\sqrt{24}$$ 이다. 밑의 변환 공식 $\\dfrac{1}{\\log_\\beta t} = \\log_t \\beta$를 이용하여 구하는 식을 정리하면 $$\\begin{aligned} \\dfrac{1}{2}\\log_t 4\\alpha + \\dfrac{1}{2\\log_\\beta t} &= \\dfrac{1}{2}\\log_t 4\\alpha + \\dfrac{1}{2}\\log_t \\beta \\[4pt] &= \\dfrac{1}{2}\\left(\\log_t 4\\alpha + \\log_t \\beta\\right) \\[4pt] &= \\dfrac{1}{2}\\log_t (4\\alpha\\beta) = \\log_{t^2} (4\\alpha\\beta) \\end{aligned}$$ 이때 $t^2 = 24$, $4\\alpha\\beta = 4 \\times 6 = 24$이므로 $$\\log_{t^2} (4\\alpha\\beta) = \\log_{24} 24 = 1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계와 로그의 밑변환을 결합한 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계로 t^2=24, 4*alpha*beta=24를 구해 log_{24} 24=1을 얻는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근과 계수의 관계, 곱셈 공식의 변형, 로그의 밑의 변환 공식을 결합해 식의 값을 구하는 3단계 문항이다.",
    "primaryMethod": "근과 계수의 관계로 t^2=alpha^2+beta^2=24, 4*alpha*beta=24를 구하고 주어진 식을 log_{t^2}(4*alpha*beta)=log_{24} 24=1로 계산한다.",
    "decisiveStep": "1/(2*log_beta t) = (1/2)*log_t beta로 밑변환하여 (1/2)*log_t(4*alpha*beta) = log_{t^2}(4*alpha*beta)로 합치는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 17,
    "sourceQid": "P034-Q12",
    "sourceLocation": "P034 #12",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$3\\log_n 25$가 자연수가 되도록 하는 $2$ 이상의 자연수 $n$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "밑의 변환 공식에 의하여 $$3\\log_n 25 = 3\\log_n 5^2 = 6\\log_n 5 = \\dfrac{6}{\\log_5 n}$$ 이다. 이 값이 자연수가 되려면 $\\log_5 n$이 $6$의 양의 약수이어야 하므로 $$\\log_5 n = 1,; 2,; 3,; 6$$ 이다. 따라서 $$n = 5^1,; 5^2,; 5^3,; 5^6$$ 이므로 조건을 만족시키는 $2$ 이상의 자연수 $n$의 개수는 **$4$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 값이 자연수가 되도록 하는 밑 n의 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "6/log_5 n이 자연수가 되도록 log_5 n을 6의 양의 약수로 놓는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 변환 공식으로 미지수 n을 진수로 옮기고 로그 값이 상수의 양의 약수가 되는 조건을 이용해 개수를 구하는 3단계 문항이다.",
    "primaryMethod": "3*log_n 25 = 6/log_5 n이 자연수가 되려면 log_5 n이 6의 양의 약수(1, 2, 3, 6)이어야 하므로 자연수 n의 개수 4를 구한다.",
    "decisiveStep": "3*log_n 25를 밑이 5인 로그 6/log_5 n으로 밑변환하여 log_5 n이 6의 양의 약수라는 조건으로 바꾸는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 18,
    "sourceQid": "P035-Q13",
    "sourceLocation": "P035 #13",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "다음 상용로그표를 이용하여 $\\log \\sqrt[3]{2230} + \\log 0.182$의 값을 구하면?\n\n\n수\n\t$0$\n\t$1$\n\t$2$\n\t$3$\n\t$1.8$\n\t$0.2553$\n\t$0.2577$\n\t$0.2601$\n\t$0.2625$\n\t$1.9$\n\t$0.2788$\n\t$0.2810$\n\t$0.2833$\n\t$0.2856$\n\t$2.0$\n\t$0.3010$\n\t$0.3032$\n\t$0.3054$\n\t$0.3075$\n\t$2.1$\n\t$0.3222$\n\t$0.3243$\n\t$0.3263$\n\t$0.3284$\n\t$2.2$\n\t$0.3424$\n\t$0.3444$\n\t$0.3464$\n\t$0.3483$",
    "choices": [
      "$0.3562$",
      "$0.3662$",
      "$0.3712$",
      "$0.3762$",
      "$0.3862$"
    ],
    "answer": "④",
    "solution": "주어진 상용로그표에서 $\\log 2.23 = 0.3483$, $\\log 1.82 = 0.2601$이므로 $$\\begin{aligned} \\log \\sqrt[3]{2230} &= \\dfrac{1}{3}\\log \\left(2.23 \\times 10^3\\right) \\[4pt] &= \\dfrac{1}{3}(\\log 2.23 + 3) = \\dfrac{1}{3}(0.3483 + 3) = 1.1161 \\end{aligned}$$ 이고, $$\\begin{aligned} \\log 0.182 &= \\log \\left(1.82 \\times 10^{-1}\\right) \\[4pt] &= \\log 1.82 - 1 = 0.2601 - 1 = -0.7399 \\end{aligned}$$ 이다. 따라서 $$\\log \\sqrt[3]{2230} + \\log 0.182 = 1.1161 + (-0.7399) = 0.3762$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표가 발문 표로 주어지고 두 상용로그의 합을 계산하는 문항으로 별도 도형이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표에서 log 2.23=0.3483, log 1.82=0.2601을 읽어 소수점 이동으로 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그표에서 유효숫자의 상용로그 값을 찾고 진수의 소수점 이동과 유리수 지수 성질로 값을 구하는 2단계 기본 문항이다.",
    "primaryMethod": "상용로그표에서 log 2.23=0.3483, log 1.82=0.2601을 찾아 (3+0.3483)/3 + (0.2601-1) = 1.1161 - 0.7399 = 0.3762를 계산한다.",
    "decisiveStep": "2230=2.23*10^3과 0.182=1.82*10^(-1)로 변형하여 상용로그표의 값과 정수 부분의 합으로 나타내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_078",
    "rpmPrimaryRecordId": "H2-M1-RPM-078"
  },
  {
    "id": 19,
    "sourceQid": "P035-Q14",
    "sourceLocation": "P035 #14",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$10^2 < A < 10^4$일 때, $\\log A^2$과 $\\log \\sqrt{A}$의 차가 정수가 되도록 하는 모든 실수 $A$의 값의 곱은?",
    "choices": [
      "$10^4$",
      "$10^5$",
      "$10^6$",
      "$10^7$",
      "$10^8$"
    ],
    "answer": "③",
    "solution": "$\\log A^2$과 $\\log \\sqrt{A}$의 차가 정수이므로 $$\\log A^2 - \\log \\sqrt{A} = 2\\log A - \\dfrac{1}{2}\\log A = \\dfrac{3}{2}\\log A$$ 의 값이 정수이어야 한다. 이때 $10^2 < A < 10^4$에서 $2 < \\log A < 4$이므로 $$3 < \\dfrac{3}{2}\\log A < 6$$ 이다. 따라서 정수인 $\\dfrac{3}{2}\\log A$의 값은 $$\\dfrac{3}{2}\\log A = 4 \\quad \\text{또는} \\quad \\dfrac{3}{2}\\log A = 5$$ 이므로 $$\\log A = \\dfrac{8}{3} \\quad \\text{또는} \\quad \\log A = \\dfrac{10}{3}$$ 이다. 즉, $A = 10^{\\frac{8}{3}}$ 또는 $A = 10^{\\frac{10}{3}}$이므로 모든 실수 $A$의 값의 곱은 $$10^{\\frac{8}{3}} \\times 10^{\\frac{10}{3}} = 10^{\\frac{8}{3} + \\frac{10}{3}} = 10^6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 상용로그의 차가 정수가 되도록 하는 실수 A들의 곱을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3 < (3/2)log A < 6에서 정수 4, 5를 찾아 log A의 합으로 곱 10^6을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 상용로그의 차를 (3/2)log A로 정리하고 부등식 범위 안에 있는 모든 정수를 찾아 실수 A의 곱을 구하는 3단계 문항이다.",
    "primaryMethod": "log A^2 - log(sqrt(A)) = (3/2)log A가 정수이고 3<(3/2)log A<6이므로 (3/2)log A=4, 5에서 log A=8/3, 10/3을 구해 A의 곱 10^6을 얻는다.",
    "decisiveStep": "2<log A<4의 각 변에 3/2을 곱해 3<(3/2)log A<6의 범위를 구하고 그 안의 정수 4와 5를 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 20,
    "sourceQid": "P035-Q15",
    "sourceLocation": "P035 #15",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "어느 주파수 영역에서 벽면의 음향투과손실 $L$(데시벨)은 벽의 단위 면적당 질량 $m(\\text{kg/m}^2)$과 음향의 주파수 $f$(헤르츠)에 대하여 $$L = 20\\log mf - 48$$ 이라 한다. 음향의 주파수가 일정할 때, 벽의 단위 면적당 질량이 $16$배가 되면 음향투과손실은 $a$(데시벨)만큼 증가한다. 상수 $a$의 값은? (단, $\\log 2 = 0.3$으로 계산한다.)",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "음향의 주파수가 $f$로 일정하고 처음 벽의 단위 면적당 질량이 $m_1$일 때의 음향투과손실을 $L_1$, 질량이 $16m_1$일 때의 음향투과손실을 $L_2$라 하면 $$\\begin{aligned} L_1 &= 20\\log m_1 f - 48 \\\\ L_2 &= 20\\log (16m_1 f) - 48 \\end{aligned}$$ 이다. 따라서 증가한 음향투과손실 $a$는 $$\\begin{aligned} a = L_2 - L_1 &= (20\\log 16m_1 f - 48) - (20\\log m_1 f - 48) \\[4pt] &= 20(\\log 16m_1 f - \\log m_1 f) \\[4pt] &= 20\\log \\dfrac{16m_1 f}{m_1 f} = 20\\log 16 = 20\\log 2^4 \\[4pt] &= 80\\log 2 = 80 \\times 0.3 = 24 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음향투과손실 상용로그 관계식이 주어진 실생활 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "L_2-L_1 = 20*log 16 = 80*log 2 = 24를 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 상용로그 관계식에서 변수가 16배로 변할 때의 함숫값의 차를 로그의 뺄셈 성질로 계산하는 2단계 문항이다.",
    "primaryMethod": "질량 m_1과 16m_1일 때의 음향투과손실의 차 L_2-L_1 = 20*log(16m_1 f / m_1 f) = 20*log 16 = 80*log 2 = 24를 구한다.",
    "decisiveStep": "두 음향투과손실의 차 L_2-L_1에서 상수 -48과 공통 인수 m_1 f를 소거하여 20*log 16으로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 21,
    "sourceQid": "P035-Q16",
    "sourceLocation": "P035 #16",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "어느 지역의 생산 가능 인구수는 매년 $1.4%$씩 감소한다고 한다. 올해 생산 가능 인구수가 $10^6$일 때, $10$년 후의 생산 가능 인구수는 약 $k \\times 10^3$이다. 상수 $k$의 값을 아래 상용로그표를 이용하여 구하면?\n\n\n$x$\n\t$\\log x$\n\t$8.69$\n\t$0.9390$\n\t$8.79$\n\t$0.9440$\n\t$8.89$\n\t$0.9489$\n\t$9.68$\n\t$0.9859$\n\t$9.86$\n\t$0.9939$",
    "choices": [
      "$869$",
      "$879$",
      "$889$",
      "$968$",
      "$986$"
    ],
    "answer": "①",
    "solution": "올해 생산 가능 인구수는 $10^6$이고 매년 $1.4%$씩 감소하므로 $10$년 후 이 지역의 생산 가능 인구수는 $$10^6 \\times \\left(1 - \\dfrac{1.4}{100}\\right)^{10} = 10^6 \\times 0.986^{10}$$ 이다. 이 값이 $k \\times 10^3$이므로 $$10^6 \\times 0.986^{10} = k \\times 10^3 \\implies k = 10^3 \\times 0.986^{10}$$ 양변에 상용로그를 취하고 상용로그표의 $\\log 9.86 = 0.9939$, $\\log 8.69 = 0.9390$을 이용하면 $$\\begin{aligned} \\log k &= 3 + 10\\log 0.986 \\[4pt] &= 3 + 10\\log \\left(9.86 \\times 10^{-1}\\right) \\[4pt] &= 3 + 10(0.9939 - 1) \\[4pt] &= 3 - 0.0610 = 2.9390 = 2 + 0.9390 \\[4pt] &= \\log 10^2 + \\log 8.69 = \\log 869 \\end{aligned}$$ 따라서 $k = 869$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그표가 발문 표로 제공되고 매년 일정 비율 감소하는 인구수를 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log k = 3 + 10*(0.9939-1) = 2.9390 = log 869로 역산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일정한 비율로 감소하는 실생활 상황을 지수식으로 세우고 상용로그표를 이용해 감소 후의 수치를 역산하는 3단계 문항이다.",
    "primaryMethod": "10^6*0.986^10 = k*10^3에서 k=10^3*0.986^10을 얻고 log k = 3 + 10*(0.9939-1) = 2.9390 = log 869로부터 k=869를 구한다.",
    "decisiveStep": "log 0.986 = log(9.86*10^(-1)) = 0.9939 - 1 = -0.0061을 이용해 log k = 2 + 0.9390으로 양의 소수 부분을 분리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  },
  {
    "id": 22,
    "sourceQid": "P035-Q17",
    "sourceLocation": "P035 #17",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "어떤 전자 제품의 가격은 출시한 후 매달 일정한 비율로 하락하여 $12$개월 후 출시 가격의 $\\dfrac{2}{3}$가 되었다고 할 때, 이 전자 제품의 가격은 $12$개월 동안 매달 몇 $%$씩 하락하였는가? (단, $\\log 2 = 0.3$, $\\log 3 = 0.48$, $\\log 9.66 = 0.985$로 계산한다.)",
    "choices": [
      "$3.2%$",
      "$3.4%$",
      "$3.6%$",
      "$3.8%$",
      "$4.0%$"
    ],
    "answer": "②",
    "solution": "전자 제품의 출시 가격을 $a$원이라 하고 매달 $r%$씩 하락하였다고 하면 $12$개월 후의 가격은 출시 가격의 $\\dfrac{2}{3}$이므로 $$\\begin{aligned} a\\left(1 - \\dfrac{r}{100}\\right)^{12} &= \\dfrac{2}{3}a \\[4pt] \\left(1 - \\dfrac{r}{100}\\right)^{12} &= \\dfrac{2}{3} \\end{aligned}$$ 양변에 상용로그를 취하면 $$\\begin{aligned} 12\\log \\left(1 - \\dfrac{r}{100}\\right) &= \\log 2 - \\log 3 = 0.3 - 0.48 = -0.18 \\[4pt] \\log \\left(1 - \\dfrac{r}{100}\\right) &= -0.015 = -1 + 0.985 \\end{aligned}$$ 이때 $\\log 9.66 = 0.985$이므로 $$\\begin{aligned} \\log \\left(1 - \\dfrac{r}{100}\\right) &= -1 + \\log 9.66 = \\log 0.966 \\[4pt] 1 - \\dfrac{r}{100} &= 0.966 \\implies \\dfrac{r}{100} = 0.034 \\implies r = 3.4 \\end{aligned}$$ 따라서 전자 제품의 가격은 매달 **$3.4%$**씩 하락하였다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매달 일정한 비율로 하락할 때의 하락률을 상용로그로 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(1-r/100)^12=2/3에 상용로그를 취해 -0.015=-1+0.985=log 0.966으로 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일정 비율 하락 문제를 지수방정식으로 세우고 음의 상용로그 값을 정수 부분과 양의 소수 부분으로 분리해 하락률을 구하는 3단계 문항이다.",
    "primaryMethod": "(1-r/100)^12=2/3에 상용로그를 취해 log(1-r/100)=-0.18/12=-0.015=-1+0.985=log 0.966으로부터 하락률 r=3.4(%)를 구한다.",
    "decisiveStep": "음의 상용로그 값 -0.015를 정수 부분 -1과 양의 소수 부분 0.985(=log 9.66)의 합으로 변형해 진수 0.966을 찾는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_COMMON_LOG",
    "templateKey": "TPL_H22A_01_COMMON_LOG_077",
    "rpmPrimaryRecordId": "H2-M1-RPM-077"
  }
];
