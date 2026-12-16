window.examTitle = "백발백중_대수_지수함수_P064-071_유사";
window.examDisplayTitle = "백발백중_대수_지수함수_P064-071_유사";
window.examMeta = {
  "stem": "백발백중_대수_지수함수_P064-071_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P064-071",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 23,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P064-Q3-1",
    "sourceLocation": "P064 #3-1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "방정식 $4^x + 2a \\times 2^x - 5 \\times 2^{x+2} + 5a = 0$이 서로 다른 두 실근을 갖도록 하는 모든 정수 $a$의 값의 합은?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 정리하면 $$\\left(2^x\\right)^2 + 2(a - 10) \\times 2^x + 5a = 0$$ 이다. $2^x = t$ ($t > 0$)로 놓으면 $$t^2 + 2(a - 10)t + 5a = 0 \\quad \\cdots\\cdots; \\text{㉠}$$ 주어진 지수방정식이 서로 다른 두 실근을 가지려면 $t$에 대한 이차방정식 ㉠이 서로 다른 두 양의 실근을 가져야 한다.\n\n\n1. 이차방정식 ㉠의 판별식을 $D$라 하면 $\\dfrac{D}{4} > 0$이어야 하므로 $$\\begin{aligned} \\dfrac{D}{4} = (a - 10)^2 - 5a &= a^2 - 25a + 100 \\\\ &= (a - 5)(a - 20) > 0 \\implies a < 5;\\text{ 또는 }; a > 20 \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$\n2. $($두 근의 합$) > 0$이어야 하므로 $$-2(a - 10) > 0 \\implies a < 10 \\quad \\cdots\\cdots; \\text{㉢}$$\n3. $($두 근의 곱$) > 0$이어야 하므로 $$5a > 0 \\implies a > 0 \\quad \\cdots\\cdots; \\text{㉣}$$\n\n\n㉡, ㉢, ㉣의 공통 범위는 $0 < a < 5$이므로 이를 만족시키는 정수 $a$는 $1$, $2$, $3$, $4$이다. 따라서 모든 정수 $a$의 값의 합은 $$1 + 2 + 3 + 4 = 10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수방정식이 서로 다른 두 실근을 가질 조건을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        14
      ],
      "yRange": [
        -8,
        18
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "x^2 - 14*x + 15",
          "domain": [
            -0.5,
            13.5
          ],
          "style": "solid",
          "label": "y=t^2+2(a-10)t+5a"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 7,
          "style": "dashed",
          "label": "축 t=10-a>0"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 15,
          "style": "filled",
          "label": "(0, 5a)"
        },
        {
          "x": 7,
          "y": -34,
          "style": "hollow",
          "label": ""
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^x=t 치환 시 서로 다른 두 실근 조건이 이차방정식의 두 양근 조건(판별식, 합, 곱)과 동치임을 적용하는 3단계 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환한 이차방정식 t^2+2(a-10)t+5a=0이 서로 다른 두 양근을 가질 조건(D/4=(a-5)(a-20)>0, 합>0에서 a<10, 곱>0에서 a>0)을 연립해 0<a<5의 정수 합 10을 구한다.",
    "decisiveStep": "지수방정식이 서로 다른 두 실근을 가질 조건을 치환된 이차방정식이 서로 다른 두 양의 실근을 가질 조건(D>0, 합>0, 곱>0)으로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 2,
    "sourceQid": "P064-Q3-2",
    "sourceLocation": "P064 #3-2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "방정식 $4^x = 5 \\times 2^x + k$가 서로 다른 두 실근을 갖도록 하는 실수 $k$의 값의 범위는 $\\alpha < k < \\beta$이다. $\\beta - \\alpha$의 값은?",
    "choices": [
      "$\\dfrac{25}{4}$",
      "$\\dfrac{27}{4}$",
      "$\\dfrac{29}{4}$",
      "$\\dfrac{31}{4}$",
      "$\\dfrac{33}{4}$"
    ],
    "answer": "①",
    "solution": "$4^x = 5 \\times 2^x + k$에서 $2^x = t$ ($t > 0$)로 놓으면 $$t^2 - 5t - k = 0 \\quad \\cdots\\cdots; \\text{㉠}$$ 이다. 주어진 방정식이 서로 다른 두 실근을 가지려면 $t$에 대한 이차방정식 ㉠이 서로 다른 두 양의 실근을 가져야 한다.\n\n\n1. 판별식 $D > 0$이어야 하므로 $$D = (-5)^2 - 4 \\times 1 \\times (-k) = 25 + 4k > 0 \\implies k > -\\dfrac{25}{4}$$\n2. $($두 근의 합$) = 5 > 0$이므로 성립한다.\n3. $($두 근의 곱$) = -k > 0$이어야 하므로 $$k < 0$$\n\n\n따라서 공통 범위는 $-\\dfrac{25}{4} < k < 0$이므로 $\\alpha = -\\dfrac{25}{4}$, $\\beta = 0$이다. 그러므로 $$\\beta - \\alpha = 0 - \\left(-\\dfrac{25}{4}\\right) = \\dfrac{25}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수방정식이 서로 다른 두 실근을 가질 상수 k의 범위를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t^2-5t-k=0의 판별식 D=25+4k>0과 두 근의 곱 -k>0을 연립하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 이차방정식이 서로 다른 두 양근을 가질 판별식과 두 근의 곱 조건을 결합하는 3단계 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환한 이차방정식 t^2-5t-k=0에서 판별식 D=25+4k>0과 두 근의 곱 -k>0을 연립해 -25/4<k<0을 얻고 beta-alpha=25/4를 구한다.",
    "decisiveStep": "판별식 D>0 조건(k>-25/4)뿐만 아니라 두 양근의 곱 -k>0 조건(k<0)을 함께 교집합하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 3,
    "sourceQid": "P065-Q4-1",
    "sourceLocation": "P065 #4-1",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $$k \\times 4^x - k \\times 2^{x+1} - k^2 - k + 15 \\ge 0$$ 이 성립하도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k > 0$",
      "$0 < k \\le 3$",
      "$1 \\le k < 3$",
      "$0 \\le k \\le 3$",
      "$3 \\le k \\le 5$"
    ],
    "answer": "④",
    "solution": "$2^x = t$로 놓으면 모든 실수 $x$에 대하여 $t > 0$이므로 모든 양수 $t$에 대하여 부등식 $$kt^2 - 2kt - k^2 - k + 15 \\ge 0 \\quad \\cdots\\cdots; \\text{㉠}$$ 이 성립해야 한다.\n\n\n(i) $k > 0$일 때 $$f(t) = kt^2 - 2kt - k^2 - k + 15 = k(t - 1)^2 - k^2 - 2k + 15$$ 라 하면 이차함수 $y = f(t)$는 아래로 볼록하고 꼭짓점의 $t$좌표가 $t = 1 > 0$이다. 따라서 모든 양수 $t$에 대하여 $f(t) \\ge 0$이 성립하려면 $$\\begin{aligned} f(1) &= -k^2 - 2k + 15 \\ge 0 \\\\ k^2 + 2k - 15 &\\le 0 \\implies (k + 5)(k - 3) \\le 0 \\implies -5 \\le k \\le 3 \\end{aligned}$$ 그런데 $k > 0$이므로 $0 < k \\le 3$이다.\n\n\n(ii) $k = 0$일 때 ㉠에 $k = 0$을 대입하면 $15 \\ge 0$이므로 모든 양수 $t$에 대하여 성립한다.\n\n\n(iii) $k < 0$일 때 이차함수 $y = f(t)$의 그래프가 위로 볼록하므로 모든 양수 $t$에 대하여 $f(t) \\ge 0$이 성립할 수 없다.\n\n\n(i), (ii), (iii)에서 구하는 실수 $k$의 값의 범위는 $$0 \\le k \\le 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항에 미지수 k가 있는 지수 절대부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        4
      ],
      "yRange": [
        -2,
        10
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2*(x - 1)^2 + 1",
          "domain": [
            0,
            3.2
          ],
          "style": "solid",
          "label": "y=f(t) (t>0, k>0)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 1,
          "style": "dashed",
          "label": "t=1"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 3,
          "style": "hollow",
          "label": ""
        },
        {
          "x": 1,
          "y": 1,
          "style": "filled",
          "label": "(1, f(1))"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 부등식의 최고차항 계수 k가 0보다 클 때와 0일 때로 경우를 나누어 절대부등식 조건을 구하는 3단계 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환한 부등식 kt^2-2kt-k^2-k+15>=0에서 k>0일 때 꼭짓점 f(1)=-k^2-2k+15>=0(0<k<=3)과 k=0일 때(15>=0 성립)를 합쳐 0<=k<=3을 구한다.",
    "decisiveStep": "이차항의 계수 k가 0일 때도 상수항 15>=0에 의해 부등식이 항상 성립함을 확인하여 k=0을 해에 포함시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALWAYS_TRUE_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_084",
    "rpmPrimaryRecordId": "H2-M1-RPM-084"
  },
  {
    "id": 4,
    "sourceQid": "P065-Q4-2",
    "sourceLocation": "P065 #4-2",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $3^{2x} \\ge a \\times 3^x - 2a - 12$가 성립하도록 하는 실수 $a$의 값의 범위는?",
    "choices": [
      "$a \\le -6$",
      "$-6 \\le a \\le 12$",
      "$-4 \\le a \\le 12$",
      "$a \\ge -6$",
      "$0 \\le a \\le 12$"
    ],
    "answer": "②",
    "solution": "주어진 부등식을 이항하고 $3^x = t$ ($t > 0$)로 놓으면 모든 양수 $t$에 대하여 부등식 $$f(t) = t^2 - at + 2a + 12 = \\left(t - \\dfrac{a}{2}\\right)^2 - \\dfrac{a^2}{4} + 2a + 12 \\ge 0$$ 이 성립해야 한다. 대칭축 $t = \\dfrac{a}{2}$의 위치에 따라 나누어 구하면:\n\n\n(i) $\\dfrac{a}{2} > 0$, 즉 $a > 0$일 때 $t > 0$에서 $f(t)$는 $t = \\dfrac{a}{2}$일 때 최솟값을 가지므로 $$\\begin{aligned} f\\left(\\dfrac{a}{2}\\right) &= -\\dfrac{a^2}{4} + 2a + 12 \\ge 0 \\\\ a^2 - 8a - 48 &\\le 0 \\implies (a + 4)(a - 12) \\le 0 \\implies -4 \\le a \\le 12 \\end{aligned}$$ 그런데 $a > 0$이므로 $0 < a \\le 12$이다.\n\n\n(ii) $\\dfrac{a}{2} = 0$, 즉 $a = 0$일 때 $f(t) = t^2 + 12 > 0$이므로 모든 양수 $t$에 대하여 성립한다.\n\n\n(iii) $\\dfrac{a}{2} < 0$, 즉 $a < 0$일 때 $t > 0$에서 $f(t)$는 증가하므로 $f(0) \\ge 0$이어야 한다. $$f(0) = 2a + 12 \\ge 0 \\implies a \\ge -6$$ 그런데 $a < 0$이므로 $-6 \\le a < 0$이다.\n\n\n(i), (ii), (iii)에서 구하는 실수 $a$의 값의 범위는 $$-6 \\le a \\le 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축에 미지수 a가 있는 지수 절대부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        5
      ],
      "yRange": [
        -2,
        14
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(x - 2)^2 + 1",
          "domain": [
            0,
            4.5
          ],
          "style": "solid",
          "label": "a>0 (축 t=a/2>0)"
        },
        {
          "expr": "(x + 1.5)^2 + 1",
          "domain": [
            0,
            2.2
          ],
          "style": "dashed",
          "label": "a<0 (축 t=a/2<0)"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 1,
          "style": "filled",
          "label": "(a/2, f(a/2))"
        },
        {
          "x": 0,
          "y": 3.25,
          "style": "hollow",
          "label": "(0, f(0))"
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수 치환 후 제한 변역 t>0에 대하여 대칭축 t=a/2의 위치를 3가지로 경우분류하여 합집합을 구하는 4단계 심화 문항이다.",
    "primaryMethod": "3^x=t(t>0)로 치환한 f(t)=(t-a/2)^2-a^2/4+2a+12>=0에서 대칭축 a/2의 부호에 따라 a>0일 때 f(a/2)>=0(0<a<=12), a=0일 때 성립, a<0일 때 f(0)>=0(-6<=a<0)을 합쳐 -6<=a<=12를 구한다.",
    "decisiveStep": "대칭축 t=a/2가 양수 영역(t>0) 안에 있는지 밖에 있는지에 따라 최솟값 조건이 f(a/2)>=0과 f(0)>=0으로 달라짐을 경우분류하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALWAYS_TRUE_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_084",
    "rpmPrimaryRecordId": "H2-M1-RPM-084"
  },
  {
    "id": 5,
    "sourceQid": "P066-Q01",
    "sourceLocation": "P066 #1",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 함수 $f(x) = x^2 - 2x + 2$, $g(x) = a^x$에 대하여 $0 \\le x \\le 3$에서 함수 $(g \\circ f)(x)$의 최솟값이 $3$일 때, 최댓값을 구하고, 그 풀이 과정을 서술하시오. (단, $a > 1$)",
    "choices": [],
    "answer": "$243$",
    "solution": "$(g \\circ f)(x) = g(f(x)) = a^{f(x)}$이고, 밑 $a > 1$이므로 함수 $(g \\circ f)(x)$는 $f(x)$가 최대일 때 최댓값, $f(x)$가 최소일 때 최솟값을 갖는다. 이차함수 $f(x)$를 완전제곱식으로 변형하면 $$f(x) = x^2 - 2x + 2 = (x - 1)^2 + 1$$ 이므로 $0 \\le x \\le 3$에서 $f(x)$는\n\n\n* $x = 1$일 때 최솟값 $1$\n* $x = 3$일 때 최댓값 $(3 - 1)^2 + 1 = 5$ 를 갖는다. 따라서 함수 $(g \\circ f)(x)$의 최솟값은 $a^1 = a$, 최댓값은 $a^5$이다. 이때 최솟값이 $3$이므로 $a = 3$이고, 구하는 최댓값은 $$a^5 = 3^5 = 243$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 (g o f)(x) = a^f(x)의 최대·최소를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=(x-1)^2+1의 구간 [0, 3] 최솟값 1(a=3), 최댓값 5(3^5=243)를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 밑이 1보다 큰 지수함수의 합성에서 지수의 최솟값·최댓값으로 밑과 최댓값을 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "0<=x<=3에서 f(x)=(x-1)^2+1의 최솟값 1과 최댓값 5를 구하고 밑 a>1이므로 최솟값 a^1=3에서 a=3, 최댓값 3^5=243을 얻는다.",
    "decisiveStep": "밑 a>1 조건에 의해 지수 f(x)의 최솟값 1에서 합성함수의 최솟값 a^1=3이 되어 밑 a=3이 결정되는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTED"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 6,
    "sourceQid": "P066-Q02",
    "sourceLocation": "P066 #2",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 함수 $f(x) = x^2 - 4x + 2$, $g(x) = a^x$에 대하여 $1 \\le x \\le 4$에서 함수 $(g \\circ f)(x)$의 최댓값이 $9$일 때, 최솟값을 $m$이라 하자. $\\dfrac{a}{m}$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $0 < a < 1$)",
    "choices": [],
    "answer": "$3$",
    "solution": "$(g \\circ f)(x) = g(f(x)) = a^{f(x)}$이고, 밑 $0 < a < 1$이므로 함수 $(g \\circ f)(x)$는 $f(x)$가 최소일 때 최댓값, $f(x)$가 최대일 때 최솟값을 갖는다. $$f(x) = x^2 - 4x + 2 = (x - 2)^2 - 2$$ 이므로 $1 \\le x \\le 4$에서 $f(x)$는\n\n\n* $x = 2$일 때 최솟값 $-2$\n* $x = 4$일 때 최댓값 $(4 - 2)^2 - 2 = 2$ 를 갖는다. 따라서 함수 $(g \\circ f)(x)$의 최댓값은 $a^{-2}$, 최솟값은 $m = a^2$이다. 이때 최댓값이 $9$이므로 $$a^{-2} = 9 \\implies a^2 = \\dfrac{1}{9} \\implies a = \\dfrac{1}{3} \\quad (\\because 0 < a < 1)$$ 또한 최솟값은 $m = a^2 = \\dfrac{1}{9}$이므로 $$\\dfrac{a}{m} = \\dfrac{\\dfrac{1}{3}}{\\dfrac{1}{9}} = 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 0<a<1인 합성 지수함수의 최대·최소를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=(x-2)^2-2의 최솟값 -2에서 a^(-2)=9(a=1/3), 최댓값 2에서 m=a^2=1/9를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 0과 1 사이인 지수함수와 이차함수의 합성에서 최대·최소가 역전됨을 이용해 밑과 최솟값을 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "1<=x<=4에서 f(x)=(x-2)^2-2의 최솟값 -2와 최댓값 2를 구하고 0<a<1이므로 최댓값 a^(-2)=9에서 a=1/3, 최솟값 m=a^2=1/9를 얻어 a/m=3을 구한다.",
    "decisiveStep": "0<a<1이므로 지수 f(x)가 최솟값 -2일 때 합성함수가 최댓값 a^(-2)=9를 가짐을 이용해 a=1/3과 m=a^2=1/9를 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTED"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 7,
    "sourceQid": "P067-Q03",
    "sourceLocation": "P067 #3",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "방정식 $2^{2x+1} = 15 \\times 2^x + 8$의 실근을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$x = 3$",
    "solution": "주어진 방정식을 정리하면 $$2 \\times \\left(2^x\\right)^2 - 15 \\times 2^x - 8 = 0$$ 이다. $2^x = t$ ($t > 0$)로 놓으면 $$\\begin{aligned} 2t^2 - 15t - 8 &= 0 \\\\ (2t + 1)(t - 8) &= 0 \\end{aligned}$$ 이때 $t > 0$이므로 $t = 8$이다. 즉, $2^x = 8 = 2^3$이므로 $$x = 3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^x=t 치환으로 지수방정식의 실근을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2t^2-15t-8=0을 인수분해하여 t=8(x=3)을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^x=t로 치환하고 인수분해와 양수 조건으로 유일한 실근을 구하는 2단계 서술형 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환하여 2t^2-15t-8=(2t+1)(t-8)=0을 풀고 양근 t=8=2^3에서 실근 x=3을 구한다.",
    "decisiveStep": "2^(2x+1) = 2*(2^x)^2으로 변형해 이차방정식 (2t+1)(t-8)=0을 세우고 t>0 조건으로 t=8만 택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 8,
    "sourceQid": "P067-Q04",
    "sourceLocation": "P067 #4",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "방정식 $4^x = 3 \\times 2^{x+1} - 5$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $2^{2\\alpha} + 2^{2\\beta}$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$26$",
    "solution": "$4^x = 3 \\times 2^{x+1} - 5$에서 $4^x - 6 \\times 2^x + 5 = 0$이므로 $$\\left(2^x\\right)^2 - 6 \\times 2^x + 5 = 0$$ 이다. $2^x = t$ ($t > 0$)로 놓으면 $$\\begin{aligned} t^2 - 6t + 5 &= 0 \\\\ (t - 1)(t - 5) &= 0 \\implies t = 1;\\text{ 또는 }; t = 5 \\end{aligned}$$ 즉, $2^x = 1$ 또는 $2^x = 5$이므로 $$2^\\alpha = 1,; 2^\\beta = 5 \\quad \\text{또는} \\quad 2^\\alpha = 5,; 2^\\beta = 1$$ 이다. 따라서 $$2^{2\\alpha} + 2^{2\\beta} = \\left(2^\\alpha\\right)^2 + \\left(2^\\beta\\right)^2 = 1^2 + 5^2 = 26$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2^x=t 치환으로 두 근에 대한 거듭제곱 제곱합을 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(t-1)(t-5)=0에서 2^alpha, 2^beta가 1, 5임을 구해 1^2+5^2=26을 얻는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2^x=t 치환으로 구한 두 양근을 바로 (2^alpha)^2+(2^beta)^2에 대입해 계산하는 2단계 서술형 문항이다.",
    "primaryMethod": "2^x=t(t>0)로 치환한 이차방정식 t^2-6t+5=(t-1)(t-5)=0에서 두 근 2^alpha, 2^beta가 1, 5임을 구하여 2^(2alpha)+2^(2beta)=1^2+5^2=26을 얻는다.",
    "decisiveStep": "구하는 식 2^(2alpha)+2^(2beta) = (2^alpha)^2+(2^beta)^2이므로 alpha, beta를 개별 로그로 바꾸지 않고 치환된 근 t=1, 5를 바로 제곱해 더하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
    "rpmPrimaryRecordId": "H2-M1-RPM-082"
  },
  {
    "id": 9,
    "sourceQid": "P068-Q05",
    "sourceLocation": "P068 #5",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 3^{x+1}$의 그래프 위의 한 점 $\\mathrm{A}$를 지나고 $x$축, $y$축에 각각 평행한 두 직선이 함수 $y = 3^{x-2}$의 그래프와 만나는 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$일 때, 점 $\\mathrm{C}$의 $y$좌표를 $m$이라 하자. $52m$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, 점 $\\mathrm{A}$는 제$1$사분면 위의 점이다.)",
    "choices": [],
    "answer": "$6$",
    "solution": "함수 $y = 3^{x-2}$의 그래프는 함수 $y = 3^{x+1}$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동한 것이므로 $$\\overline{\\mathrm{AB}} = 3$$ 이다. 조건에서 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AB}}$이므로 $\\overline{\\mathrm{AC}} = 3$이다. 두 점 $\\mathrm{A}$, $\\mathrm{C}$의 $x$좌표를 $a$ ($a > 0$)라 하면 $$\\mathrm{A}\\left(a, 3^{a+1}\\right), \\quad \\mathrm{C}\\left(a, 3^{a-2}\\right)$$ 이고, $\\overline{\\mathrm{AC}} = 3$이므로 $$\\begin{aligned} 3^{a+1} - 3^{a-2} &= 3 \\[4pt] \\left(3^3 - 1\\right) \\times 3^{a-2} &= 3 \\[4pt] 26 \\times 3^{a-2} &= 3 \\implies 3^{a-2} = \\dfrac{3}{26} \\end{aligned}$$ 따라서 점 $\\mathrm{C}$의 $y$좌표는 $m = 3^{a-2} = \\dfrac{3}{26}$이므로 $$52m = 52 \\times \\dfrac{3}{26} = 6$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        5
      ],
      "yRange": [
        -0.5,
        5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3^(x + 1)",
          "domain": [
            -1,
            0.5
          ],
          "style": "solid",
          "label": "y=3^(x+1)"
        },
        {
          "expr": "3^(x - 2)",
          "domain": [
            -0.5,
            3.5
          ],
          "style": "solid",
          "label": "y=3^(x-2)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0.3,
            4.17
          ],
          "to": [
            3.3,
            4.17
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0.3,
            0.15
          ],
          "to": [
            0.3,
            4.17
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 3,
          "style": "filled",
          "label": "3"
        },
        {
          "x": 0.3,
          "y": 4.17,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 3.3,
          "y": 4.17,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 0.3,
          "y": 0.15,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x축 방향 평행이동량으로부터 AB=AC=3을 얻고 3^(a+1)-3^(a-2)=26*3^(a-2)=3을 푸는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 그래프의 평행이동 거리로부터 선분 AB와 AC의 길이를 구하고 지수방정식으로 점 C의 y좌표를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "y=3^(x-2)가 y=3^(x+1)을 x축 방향으로 3만큼 평행이동한 것임을 이용해 AB=AC=3을 얻고 3^(a+1)-3^(a-2)=26*3^(a-2)=3에서 m=3/26, 52m=6을 구한다.",
    "decisiveStep": "두 그래프가 x축 방향으로 3만큼 평행이동 관계이므로 점 A의 위치에 관계없이 수평 선분 AB의 길이가 항상 3임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 10,
    "sourceQid": "P068-Q06",
    "sourceLocation": "P068 #6",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 2^{x+1}$의 그래프 위의 한 점 $\\mathrm{A}$를 지나고 $x$축, $y$축에 각각 평행한 두 직선이 함수 $y = 2^{x-3}$의 그래프와 만나는 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$일 때, 점 $\\mathrm{C}$의 $y$좌표를 $m$이라 하자. $75m$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, 점 $\\mathrm{A}$는 제$1$사분면 위의 점이다.)",
    "choices": [],
    "answer": "$20$",
    "solution": "함수 $y = 2^{x-3}$의 그래프는 함수 $y = 2^{x+1}$의 그래프를 $x$축의 방향으로 $4$만큼 평행이동한 것이므로 $$\\overline{\\mathrm{AB}} = 4$$ 이다. $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{AB}} = 4$이고 두 점 $\\mathrm{A}$, $\\mathrm{C}$의 $x$좌표를 $a$ ($a > 0$)라 하면 $$\\mathrm{A}\\left(a, 2^{a+1}\\right), \\quad \\mathrm{C}\\left(a, 2^{a-3}\\right)$$ 이므로 $$\\begin{aligned} 2^{a+1} - 2^{a-3} &= 4 \\[4pt] \\left(2^4 - 1\\right) \\times 2^{a-3} &= 4 \\[4pt] 15 \\times 2^{a-3} &= 4 \\implies 2^{a-3} = \\dfrac{4}{15} \\end{aligned}$$ 따라서 점 $\\mathrm{C}$의 $y$좌표는 $m = 2^{a-3} = \\dfrac{4}{15}$이므로 $$75m = 75 \\times \\dfrac{4}{15} = 20$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        6
      ],
      "yRange": [
        -0.5,
        6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^(x + 1)",
          "domain": [
            -1,
            1.3
          ],
          "style": "solid",
          "label": "y=2^(x+1)"
        },
        {
          "expr": "2^(x - 3)",
          "domain": [
            -0.5,
            5.3
          ],
          "style": "solid",
          "label": "y=2^(x-3)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            1.1,
            4.29
          ],
          "to": [
            5.1,
            4.29
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            1.1,
            0.27
          ],
          "to": [
            1.1,
            4.29
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 2,
          "style": "filled",
          "label": "2"
        },
        {
          "x": 1.1,
          "y": 4.29,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 5.1,
          "y": 4.29,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 1.1,
          "y": 0.27,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동량 4로부터 AB=AC=4를 얻고 2^(a+1)-2^(a-3)=15*2^(a-3)=4를 푸는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프의 x축 평행이동 거리와 연직 선분 길이의 등식을 결합해 점 C의 y좌표를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "y=2^(x-3)이 y=2^(x+1)을 x축 방향으로 4만큼 평행이동한 그래프이므로 AB=AC=4를 얻고 2^(a+1)-2^(a-3)=15*2^(a-3)=4에서 m=4/15, 75m=20을 구한다.",
    "decisiveStep": "2^(a+1) - 2^(a-3)을 점 C의 y좌표인 2^(a-3)으로 묶어 (2^4 - 1)*2^(a-3) = 15m = 4로 바로 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 11,
    "sourceQid": "P069-Q07",
    "sourceLocation": "P069 #7",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 3^{x-k} + \\dfrac{7}{2}$의 그래프와 그 역함수의 그래프가 서로 다른 두 점 $\\mathrm{A}(a, b)$, $\\mathrm{B}(c, d)$에서 만나고 $\\overline{\\mathrm{AB}} = \\sqrt{2}$일 때, $ab + cd$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $k$는 상수이다.)",
    "choices": [],
    "answer": "$41$",
    "solution": "함수 $y = 3^{x-k} + \\dfrac{7}{2}$은 증가함수이므로 그 그래프와 역함수의 그래프의 교점은 직선 $y = x$ 위에 있다. 따라서 $a < c$라 하면 $\\mathrm{A}(a, a)$, $\\mathrm{B}(c, c)$이고, $\\overline{\\mathrm{AB}} = \\sqrt{2}$에서 $$\\overline{\\mathrm{AB}} = \\sqrt{(c - a)^2 + (c - a)^2} = \\sqrt{2}(c - a) = \\sqrt{2} \\implies c - a = 1 \\implies c = a + 1$$ 이므로 $\\mathrm{A}(a, a)$, $\\mathrm{B}(a+1, a+1)$이다. 두 점 $\\mathrm{A}$, $\\mathrm{B}$가 곡선 $y = 3^{x-k} + \\dfrac{7}{2}$ 위의 점이므로 두 점의 $y$좌표의 차는 $1$이다. $$\\begin{aligned} \\left(3^{a+1-k} + \\dfrac{7}{2}\\right) - \\left(3^{a-k} + \\dfrac{7}{2}\\right) &= 1 \\[4pt] 3 \\times 3^{a-k} - 3^{a-k} &= 1 \\[4pt] 2 \\times 3^{a-k} &= 1 \\implies 3^{a-k} = \\dfrac{1}{2} \\end{aligned}$$ 따라서 점 $\\mathrm{A}$의 $y$좌표는 $$a = 3^{a-k} + \\dfrac{7}{2} = \\dfrac{1}{2} + \\dfrac{7}{2} = 4$$ 이고 $c = a + 1 = 5$이므로 $\\mathrm{A}(4, 4)$, $\\mathrm{B}(5, 5)$이다. 그러므로 $a = b = 4$, $c = d = 5$에서 $$ab + cd = 4 \\times 4 + 5 \\times 5 = 41$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 역함수의 두 교점 사이의 거리가 수식으로 주어진 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0,
        6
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
      "functions": [
        {
          "expr": "0.5*3^(x - 4) + 3.5",
          "domain": [
            0,
            5.3
          ],
          "style": "solid",
          "label": "y=3^(x-k)+7/2"
        },
        {
          "expr": "x",
          "domain": [
            0,
            5.8
          ],
          "style": "dashed",
          "label": "y=x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            4,
            4
          ],
          "to": [
            5,
            4
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            5,
            4
          ],
          "to": [
            5,
            5
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 4,
          "y": 4,
          "style": "filled",
          "label": "A(4, 4)"
        },
        {
          "x": 5,
          "y": 5,
          "style": "filled",
          "label": "B(5, 5)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가 지수함수와 역함수의 교점이 직선 y=x 위에 있음을 이용해 두 교점의 좌표 차로부터 좌표를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "역함수와의 두 교점이 y=x 위에 있고 거리가 sqrt(2)이므로 A(a, a), B(a+1, a+1)로 두고 y좌표 차 3^(a+1-k)-3^(a-k)=1에서 3^(a-k)=1/2을 구해 A(4, 4), B(5, 5)로부터 ab+cd=41을 얻는다.",
    "decisiveStep": "직선 y=x 위의 두 점 A, B 사이의 거리가 sqrt(2)이므로 두 점의 x좌표의 차와 y좌표의 차가 모두 1(c=a+1)임을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 12,
    "sourceQid": "P069-Q08",
    "sourceLocation": "P069 #8",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 2^{x-k} + \\dfrac{3}{2}$의 그래프와 그 역함수의 그래프가 서로 다른 두 점 $\\mathrm{A}(a, b)$, $\\mathrm{B}(c, d)$에서 만나고, 선분 $\\mathrm{AB}$를 대각선으로 하는 정사각형의 한 변의 길이가 $1$일 때, $a + b + c + d$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $k$는 상수이다.)",
    "choices": [],
    "answer": "$12$",
    "solution": "함수 $y = 2^{x-k} + \\dfrac{3}{2}$은 증가함수이므로 그 그래프와 역함수의 그래프의 교점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $y = x$ 위에 있다. $a < c$라 하면 $\\mathrm{A}(a, a)$, $\\mathrm{B}(c, c)$이고, 선분 $\\mathrm{AB}$를 대각선으로 하는 정사각형의 한 변의 길이가 $1$이므로 $$c - a = 1 \\implies c = a + 1$$ 이다. 두 점 $\\mathrm{A}(a, a)$, $\\mathrm{B}(a+1, a+1)$이 곡선 $y = 2^{x-k} + \\dfrac{3}{2}$ 위의 점이므로 $$\\begin{aligned} \\left(2^{a+1-k} + \\dfrac{3}{2}\\right) - \\left(2^{a-k} + \\dfrac{3}{2}\\right) &= 1 \\[4pt] 2 \\times 2^{a-k} - 2^{a-k} &= 1 \\implies 2^{a-k} = 1 \\end{aligned}$$ 따라서 점 $\\mathrm{A}$의 $y$좌표는 $$a = 2^{a-k} + \\dfrac{3}{2} = 1 + \\dfrac{3}{2} = \\dfrac{5}{2}$$ 이고 $c = a + 1 = \\dfrac{7}{2}$이므로 $\\mathrm{A}\\left(\\dfrac{5}{2}, \\dfrac{5}{2}\\right)$, $\\mathrm{B}\\left(\\dfrac{7}{2}, \\dfrac{7}{2}\\right)$이다. 그러므로 $$a + b + c + d = \\dfrac{5}{2} + \\dfrac{5}{2} + \\dfrac{7}{2} + \\dfrac{7}{2} = 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수와 역함수의 두 교점을 대각선으로 하는 정사각형 조건이 수식으로 주어진 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        0,
        5
      ],
      "yRange": [
        0,
        5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^(x - 2.5) + 1.5",
          "domain": [
            0,
            4.1
          ],
          "style": "solid",
          "label": "y=2^(x-k)+3/2"
        },
        {
          "expr": "x",
          "domain": [
            0,
            4.5
          ],
          "style": "dashed",
          "label": "y=x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            2.5,
            2.5
          ],
          "to": [
            3.5,
            2.5
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            3.5,
            2.5
          ],
          "to": [
            3.5,
            3.5
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 2.5,
          "y": 2.5,
          "style": "filled",
          "label": "A(5/2, 5/2)"
        },
        {
          "x": 3.5,
          "y": 3.5,
          "style": "filled",
          "label": "B(7/2, 7/2)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수와의 교점이 y=x 위에 있다는 성질과 정사각형 한 변의 길이 조건으로 두 교점의 좌표를 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "직선 y=x 위의 두 교점 A(a, a), B(a+1, a+1)의 y좌표 차 2^(a+1-k)-2^(a-k)=1에서 2^(a-k)=1을 구해 A(5/2, 5/2), B(7/2, 7/2)로부터 a+b+c+d=12를 얻는다.",
    "decisiveStep": "2^(a+1-k) - 2^(a-k) = 2^(a-k) = 1을 도출하여 상수 k를 구하지 않고도 a = 1 + 3/2 = 5/2를 바로 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 13,
    "sourceQid": "P070-Q01",
    "sourceLocation": "P070 #01",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $f(x) = 5^x$에 대하여 $f^{-1}(a) = 3$, $f^{-1}(b) = 6$일 때, $f^{-1}(ab)$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "역함수의 성질에 의하여 $$f^{-1}(a) = 3 \\iff f(3) = a \\implies a = 5^3$$ $$f^{-1}(b) = 6 \\iff f(6) = b \\implies b = 5^6$$ 이다. $f^{-1}(ab) = k$라 하면 $f(k) = ab$이므로 $$5^k = 5^3 \\times 5^6 = 5^{3+6} = 5^9$$ 함수 $f(x) = 5^x$은 일대일함수이므로 $$k = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 역함수 함숫값과 지수법칙을 이용하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a=5^3, b=5^6에서 ab=5^9=f(9)를 유도하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 정의와 지수법칙을 결합하여 역함수의 함숫값을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "역함수 정의로 a=f(3)=5^3, b=f(6)=5^6을 구하고 ab=5^3*5^6=5^9=f(9)로부터 f^(-1)(ab)=9를 얻는다.",
    "decisiveStep": "f^(-1)(a)=3, f^(-1)(b)=6을 f(3)=a, f(6)=b로 바꾸어 지수법칙 f(3)*f(6)=f(3+6)을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 14,
    "sourceQid": "P070-Q02",
    "sourceLocation": "P070 #02",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 4^x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프가 점 $(-1, 13)$을 지날 때, 상수 $a$의 값은?",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "함수 $y = 4^x$의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프의 식은 $$y = 4^{x-a} - 3$$ 이다. 이 그래프가 점 $(-1, 13)$을 지나므로 $$\\begin{aligned} 13 &= 4^{-1-a} - 3 \\\\ 4^{-1-a} &= 16 = 4^2 \\\\ -1 - a &= 2 \\implies a = -3 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 지수함수 식에 지나는 점의 좌표를 대입하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "13 = 4^(-1-a) - 3에서 -1-a=2(a=-3)를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프의 평행이동 식을 세우고 지나는 점의 좌표를 대입해 상수를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "평행이동한 함수식 y=4^(x-a)-3에 점 (-1, 13)을 대입하여 4^(-1-a)=16=4^2에서 a=-3을 구한다.",
    "decisiveStep": "평행이동한 그래프의 식을 y = 4^(x-a) - 3으로 세우고 점 (-1, 13)을 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 15,
    "sourceQid": "P070-Q03",
    "sourceLocation": "P070 #03",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "다음 중 함수 $y = 3^{-x+1} - 2$에 대한 설명으로 옳은 것은?",
    "choices": [
      "정의역은 양의 실수 전체의 집합이다.",
      "그래프는 점 $(0, -1)$을 지난다.",
      "그래프의 점근선의 방정식은 $y = -2$이다.",
      "그래프는 함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다.",
      "그래프는 제$1$사분면을 지나지 않는다."
    ],
    "answer": "③",
    "solution": "함수 $y = 3^{-x+1} - 2 = \\left(\\dfrac{1}{3}\\right)^{x-1} - 2$의 그래프는 함수 $y = \\left(\\dfrac{1}{3}\\right)^x$의 그래프를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다.\n\n\n① 정의역은 실수 전체의 집합이다. (거짓) ② $x = 0$일 때 $y = 3^1 - 2 = 1$이므로 그래프는 점 $(0, 1)$을 지난다. (거짓) ③ 모든 실수 $x$에 대하여 $3^{-x+1} > 0$이므로 치역은 ${y \\mid y > -2}$이고, 점근선의 방정식은 $y = -2$이다. (참) ④ 함수 $y = 3^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다. (거짓) ⑤ $y$절편이 $(0, 1)$이고 점 $(1, -1)$을 지나므로 제$1$사분면을 지난다. (거짓)\n\n\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 y=3^(-x+1)-2의 그래프 성질을 판별하는 선지 선택형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의역, y절편 (0, 1), 점근선 y=-2, 대칭·평행이동을 차례로 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동과 평행이동이 결합된 지수함수의 점근선, 절편, 사분면 통과 여부를 판별하는 2단계 기본 문항이다.",
    "primaryMethod": "함수 y=3^(-x+1)-2=(1/3)^(x-1)-2의 정의역(실수 전체), y절편 (0, 1), 점근선 y=-2, 대칭·평행이동 및 지나는 사분면을 판별해 옳은 것 ③을 고른다.",
    "decisiveStep": "y=3^(-(x-1))-2는 y=3^x를 y축 대칭이동한 뒤 평행이동한 것이고 점근선은 직선 y=-2임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 16,
    "sourceQid": "P070-Q04",
    "sourceLocation": "P070 #04",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = a^x$의 그래프가 다음 조건을 만족한다. $x$가 증가하면 $y$도 증가한다. 이때 다음 중 함수 $y = a^{-x+2} + 3$의 그래프의 개형에 대한 설명으로 알맞은 것은?",
    "choices": [
      "점근선의 방정식은 $y = 2$이고, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "점근선의 방정식은 $y = 3$이고, 점 $(2, 4)$를 지나며 $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "점근선의 방정식은 $y = 3$이고, $x$의 값이 증가하면 $y$의 값도 증가한다.",
      "점근선의 방정식은 $y = -3$이고, 제$3$, $4$사분면을 지난다.",
      "점근선의 방정식은 $y = 3$이고, 제$1$, $2$, $4$사분면을 지난다."
    ],
    "answer": "②",
    "solution": "주어진 함수 $y = a^x$의 그래프가 오른쪽 위로 향하는 증가함수이므로 $$a > 1$$ 이다. 한편 $$y = a^{-x+2} + 3 = a^{-(x-2)} + 3 = \\left(\\dfrac{1}{a}\\right)^{x-2} + 3$$ 이므로 이 함수의 그래프는 함수 $y = a^x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다. 따라서:\n\n\n* 점근선의 방정식은 직선 $y = 3$이다.\n* $x = 2$일 때 $y = a^0 + 3 = 4$이므로 점 $(2, 4)$를 지난다.\n* 밑이 $0 < \\dfrac{1}{a} < 1$이므로 $x$의 값이 증가하면 $y$의 값은 감소하고, 제$1$, $2$사분면만 지난다.\n\n\n그러므로 알맞은 것은 ②이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        3
      ],
      "yRange": [
        -1,
        5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^x",
          "domain": [
            -2.8,
            2.2
          ],
          "style": "solid",
          "label": "y=a^x"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "1"
        }
      ]
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        5
      ],
      "yRange": [
        -1,
        8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^(-x + 2) + 3",
          "domain": [
            -0.2,
            4.8
          ],
          "style": "solid",
          "label": "y=a^(-x+2)+3"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 3,
          "style": "dashed",
          "label": "y=3"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 4,
          "style": "filled",
          "label": "(2, 4)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 지수함수 개형에서 밑의 범위를 파악하고 대칭·평행이동된 그래프의 개형을 찾는 2단계 기본 문항이다.",
    "primaryMethod": "주어진 그래프에서 a>1임을 파악하고 y=a^(-(x-2))+3=(1/a)^(x-2)+3이 점근선 y=3을 가지며 점 (2, 4)를 지나는 감소함수임을 확인해 ②를 고른다.",
    "decisiveStep": "발문 그래프에서 밑 a>1임을 읽어낸 뒤 y=a^(-x+2)+3의 밑이 1/a(<1)이 되어 감소함수로 바뀜을 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 17,
    "sourceQid": "P070-Q05",
    "sourceLocation": "P070 #05",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = \\left(\\dfrac{1}{2}\\right)^{-x-3} + k$의 그래프가 제$2$사분면을 지나지 않도록 하는 상수 $k$의 최댓값은?",
    "choices": [
      "$-11$",
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$"
    ],
    "answer": "④",
    "solution": "$f(x) = \\left(\\dfrac{1}{2}\\right)^{-x-3} + k = 2^{x+3} + k$라 하면, 함수 $y = f(x)$의 그래프는 밑이 $2 > 1$인 증가함수 $y = 2^x$의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $k$만큼 평행이동한 것이다. 오른쪽 위로 증가하는 함수 $y = f(x)$의 그래프가 제$2$사분면을 지나지 않으려면 $y$절편 $f(0)$이 $0$ 이하이어야 하므로 $$\\begin{aligned} f(0) &= 2^3 + k \\le 0 \\\\ 8 + k &\\le 0 \\implies k \\le -8 \\end{aligned}$$ 따라서 상수 $k$의 최댓값은 **$-8$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 그래프가 특정 사분면을 지나지 않을 상수 k의 최댓값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -4,
        2
      ],
      "yRange": [
        -9,
        4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^(x + 3) - 8",
          "domain": [
            -3.8,
            0.5
          ],
          "style": "solid",
          "label": "y=2^(x+3)+k"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -8,
          "style": "dashed",
          "label": "y=k"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "style": "filled",
          "label": "f(0)<=0"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프가 제2사분면을 지나지 않을 조건을 증가 개형과 y절편의 부호(f(0)<=0)로 판정하는 2단계 문항이다.",
    "primaryMethod": "y=(1/2)^(-x-3)+k=2^(x+3)+k는 증가함수이므로 제2사분면을 지나지 않을 조건 f(0)=8+k<=0에서 상수 k의 최댓값 -8을 구한다.",
    "decisiveStep": "(1/2)^(-x-3) = 2^(x+3)으로 고쳐 단조증가함을 확인하고 제2사분면을 지나지 않을 필요충분조건을 y절편 f(0)<=0으로 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 18,
    "sourceQid": "P071-Q06",
    "sourceLocation": "P071 #06",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "실수 $n$에 대하여 함수 $y = 2^{|x-2|} + 3$의 그래프와 직선 $y = n$의 교점의 개수를 $f(n)$이라 할 때, $f(2) + f(3) + f(4) + f(5) + f(6)$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = 2^{|x-2|} + 3$을 범위에 따라 나누어 쓰면 $$y = \\begin{cases} 2^{x-2} + 3 & (x \\ge 2) \\\\ 2^{-x+2} + 3 & (x < 2) \\end{cases}$$ 이므로 그래프는 직선 $x = 2$에 대하여 대칭이고, $x = 2$일 때 최솟값 $2^0 + 3 = 4$를 갖는다. 따라서 직선 $y = n$과의 교점의 개수 $f(n)$은 $$f(n) = \\begin{cases} 0 & (n < 4) \\\\ 1 & (n = 4) \\\\ 2 & (n > 4) \\end{cases}$$ 이다. 그러므로 $$f(2) = 0, \\quad f(3) = 0, \\quad f(4) = 1, \\quad f(5) = 2, \\quad f(6) = 2$$ 에서 $$f(2) + f(3) + f(4) + f(5) + f(6) = 0 + 0 + 1 + 2 + 2 = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 절댓값이 있는 함수와 수평선 y=n의 교점 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        5
      ],
      "yRange": [
        0,
        8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^(abs(x - 2)) + 3",
          "domain": [
            -0.2,
            4.2
          ],
          "style": "solid",
          "label": "y=2^|x-2|+3"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 4,
          "style": "dashed",
          "label": "y=4"
        },
        {
          "type": "vertical",
          "x": 2,
          "style": "dotted",
          "label": "x=2"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 4,
          "style": "filled",
          "label": "(2, 4)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수에 절댓값이 포함된 함수의 대칭축과 최솟값을 기준으로 수평선과의 교점 개수를 분류하는 3단계 문항이다.",
    "primaryMethod": "함수 y=2^(|x-2|)+3이 x=2에서 최솟값 4를 갖고 x=2에 대칭임을 이용해 n<4에서 f(n)=0, f(4)=1, n>4에서 f(n)=2를 구하여 합 0+0+1+2+2=5를 얻는다.",
    "decisiveStep": "|x-2|>=0으로부터 함수 y=2^(|x-2|)+3의 최솟값이 x=2에서 2^0+3=4이고 x<2에서 감소, x>2에서 증가하는 V자형 곡선임을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 19,
    "sourceQid": "P071-Q07",
    "sourceLocation": "P071 #07",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "직선 $x = 1$이 두 함수 $y = a^{x-k}$, $y = \\left(\\dfrac{1}{a}\\right)^{x-k}$의 그래프와 만나는 점을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. $\\overline{\\mathrm{PQ}} = \\dfrac{8}{3}$이고, 두 함수 $y = a^{x-k}$, $y = \\left(\\dfrac{1}{a}\\right)^{x-k}$의 그래프가 직선 $x = 2$에 대하여 대칭일 때, 상수 $a$, $k$에 대하여 $a + k$의 값은? (단, $a > 1$)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "두 함수 $y = a^{x-k}$, $y = \\left(\\dfrac{1}{a}\\right)^{x-k}$의 그래프가 직선 $x = 2$에 대하여 대칭이므로 두 그래프의 교점의 $x$좌표는 $2$이다. $$a^{2-k} = \\left(\\dfrac{1}{a}\\right)^{2-k} = a^{-2+k} \\implies 2 - k = -2 + k \\implies k = 2$$ 따라서 두 함수는 $y = a^{x-2}$, $y = \\left(\\dfrac{1}{a}\\right)^{x-2}$이고, 직선 $x = 1$과 만나는 두 점의 좌표는 $$\\mathrm{P}\\left(1, \\dfrac{1}{a}\\right), \\quad \\mathrm{Q}(1, a)$$ 이다. $a > 1$이고 $\\overline{\\mathrm{PQ}} = \\dfrac{8}{3}$이므로 $$\\begin{aligned} a - \\dfrac{1}{a} &= \\dfrac{8}{3} \\\\ 3a^2 - 8a - 3 &= 0 \\\\ (3a + 1)(a - 3) &= 0 \\end{aligned}$$ $a > 1$이므로 $a = 3$이다. 따라서 $$a + k = 3 + 2 = 5$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        4.5
      ],
      "yRange": [
        -0.5,
        4.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3^(x - 2)",
          "domain": [
            -0.2,
            3.3
          ],
          "style": "solid",
          "label": "y=a^(x-k)"
        },
        {
          "expr": "(1/3)^(x - 2)",
          "domain": [
            0.7,
            4.2
          ],
          "style": "solid",
          "label": "y=(1/a)^(x-k)"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 1,
          "style": "solid",
          "label": "x=1"
        },
        {
          "type": "vertical",
          "x": 2,
          "style": "dashed",
          "label": "x=2"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0.33,
          "style": "filled",
          "label": "P"
        },
        {
          "x": 1,
          "y": 3,
          "style": "filled",
          "label": "Q"
        },
        {
          "x": 2,
          "y": 1,
          "style": "filled",
          "label": "(2, 1)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 x=2에서 k=2를 바로 확정하고 x=1에서의 선분 길이 a-1/a=8/3을 풀어 a=3을 구하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수 그래프의 선대칭 성질로 평행이동 상수 k를 구하고 선분의 길이 조건으로 밑 a를 구하는 3단계 문항이다.",
    "primaryMethod": "두 그래프의 대칭축 x=2로부터 k=2를 확정하고 x=1에서의 선분 길이 PQ = a - 1/a = 8/3((3a+1)(a-3)=0, a>1)에서 a=3을 구해 a+k=5를 얻는다.",
    "decisiveStep": "두 함수 y=a^(x-k)와 y=(1/a)^(x-k)의 대칭축이 직선 x=k이므로 x=2에 대칭이라는 조건에서 k=2를 먼저 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 20,
    "sourceQid": "P071-Q08",
    "sourceLocation": "P071 #08",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "두 함수 $y = \\dfrac{1}{3} \\times 2^x$, $y = 2^x - \\dfrac{16}{3}$의 그래프가 $y$축과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 두 함수의 그래프가 만나는 점을 $\\mathrm{C}$라 할 때, 삼각형 $\\mathrm{ABC}$의 넓이는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 함수의 식에 $x = 0$을 각각 대입하면 $$\\mathrm{A}\\left(0, \\dfrac{1}{3}\\right), \\quad \\mathrm{B}\\left(0, 1 - \\dfrac{16}{3}\\right) = \\mathrm{B}\\left(0, -\\dfrac{13}{3}\\right)$$ 이므로 선분 $\\mathrm{AB}$의 길이는 $$\\overline{\\mathrm{AB}} = \\dfrac{1}{3} - \\left(-\\dfrac{13}{3}\\right) = \\dfrac{14}{3}$$ 이다. 또, 두 그래프의 교점 $\\mathrm{C}$의 $x$좌표는 $$\\begin{aligned} \\dfrac{1}{3} \\times 2^x &= 2^x - \\dfrac{16}{3} \\[4pt] \\dfrac{2}{3} \\times 2^x &= \\dfrac{16}{3} \\implies 2^x = 8 = 2^3 \\implies x = 3 \\end{aligned}$$ 이므로 점 $\\mathrm{C}$에서 $y$축(선분 $\\mathrm{AB}$)에 내린 수선의 길이는 $3$이다. 따라서 삼각형 $\\mathrm{ABC}$의 넓이는 $$\\dfrac{1}{2} \\times \\dfrac{14}{3} \\times 3 = 7$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.5,
        4
      ],
      "yRange": [
        -5,
        4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "(1/3)*(2^x)",
          "domain": [
            -1.3,
            3.5
          ],
          "style": "solid",
          "label": "y=(1/3)*2^x"
        },
        {
          "expr": "2^x - 16/3",
          "domain": [
            -1.3,
            3.3
          ],
          "style": "solid",
          "label": "y=2^x-16/3"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            0,
            0.33
          ],
          "to": [
            3,
            2.67
          ],
          "style": "solid",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            0,
            -4.33
          ],
          "to": [
            3,
            2.67
          ],
          "style": "solid",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0.33,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 0,
          "y": -4.33,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 3,
          "y": 2.67,
          "style": "filled",
          "label": "C"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y절편 A(0, 1/3), B(0, -13/3)과 교점 C의 x좌표 3으로 삼각형 넓이를 바로 계산하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수함수의 y절편과 교점의 x좌표를 구해 삼각형의 넓이를 계산하는 3단계 문항이다.",
    "primaryMethod": "y절편 A(0, 1/3), B(0, -13/3)에서 밑변 AB=14/3을 구하고 교점 방정식 (1/3)*2^x=2^x-16/3에서 높이 x_C=3을 구해 삼각형 넓이 (1/2)*(14/3)*3=7을 얻는다.",
    "decisiveStep": "삼각형 ABC의 밑변을 y축 위의 선분 AB(길이 14/3)로 잡으면 높이가 교점 C의 x좌표(3)가 됨을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H2-M1-RPM-086"
  },
  {
    "id": 21,
    "sourceQid": "P071-Q09",
    "sourceLocation": "P071 #09",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "정의역이 ${x \\mid 1 \\le x \\le 3}$인 함수 $y = a^{x^2 - 6x + 7}$의 최댓값이 $\\dfrac{9}{4}$일 때, 최솟값은? (단, $0 < a < 1$)",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "②",
    "solution": "지수 $f(x) = x^2 - 6x + 7 = (x - 3)^2 - 2$라 하면, $1 \\le x \\le 3$에서 $f(x)$는\n\n\n* $x = 3$일 때 최솟값 $-2$\n* $x = 1$일 때 최댓값 $(1 - 3)^2 - 2 = 2$ 를 갖는다. 밑이 $0 < a < 1$이므로 함수 $y = a^{f(x)}$은 $f(x)$가 최소일 때 최댓값, $f(x)$가 최대일 때 최솟값을 갖는다. 최댓값이 $\\dfrac{9}{4}$이므로 $$a^{-2} = \\dfrac{9}{4}$$ 따라서 구하는 최솟값은 $$a^2 = \\left(a^{-2}\\right)^{-1} = \\left(\\dfrac{9}{4}\\right)^{-1} = \\dfrac{4}{9}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "0<a<1이고 지수가 이차식인 함수의 최대·최소 역수 관계를 이용하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=(x-3)^2-2의 최솟값 -2와 최댓값 2로부터 a^2=(a^(-2))^(-1)=4/9를 바로 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수의 최댓값과 최솟값이 부호가 반대인 관계를 이용해 밑 a를 직접 구하지 않고도 최댓값의 역수로 최솟값을 구하는 3단계 문항이다.",
    "primaryMethod": "1<=x<=3에서 지수 f(x)=(x-3)^2-2의 최솟값 -2와 최댓값 2를 구하고 0<a<1이므로 최댓값 a^(-2)=9/4의 역수인 최솟값 a^2=4/9를 구한다.",
    "decisiveStep": "구간 [1, 3]에서 지수 f(x)의 최솟값이 -2이고 최댓값이 2로 부호만 반대이므로 함수의 최솟값 a^2이 최댓값 a^(-2)의 역수임을 이용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTED"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 22,
    "sourceQid": "P071-Q10",
    "sourceLocation": "P071 #10",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 9^x - 2 \\times 3^{x+1} + a + 5$가 $x = p$에서 최솟값 $3$을 가질 때, $a + p$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$3^x = t$ ($t > 0$)로 놓으면 주어진 함수는 $$\\begin{aligned} y &= t^2 - 6t + a + 5 \\\\ &= (t - 3)^2 + a - 4 \\end{aligned}$$ 이다. $t > 0$에서 이 함수는 $t = 3$일 때 최솟값 $a - 4$를 갖는다. 최솟값이 $3$이므로 $$a - 4 = 3 \\implies a = 7$$ 또, $t = 3$에서 $3^x = 3 = 3^1$이므로 $x = 1$, 즉 $p = 1$이다. 따라서 $$a + p = 7 + 1 = 8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "3^x=t 치환으로 이차함수의 최솟값과 그때의 x값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=(t-3)^2+a-4에서 t=3(p=1), a-4=3(a=7)을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3^x=t로 치환하여 완전제곱식의 꼭짓점에서 상수 a와 그때의 x값 p를 구하는 2단계 문항이다.",
    "primaryMethod": "3^x=t(t>0)로 치환하여 y=(t-3)^2+a-4로 변형한 뒤 t=3(3^p=3에서 p=1)일 때 최솟값 a-4=3(a=7)을 구해 a+p=8을 얻는다.",
    "decisiveStep": "치환 변수 t=3에서 최솟값을 가질 때 원래 변수 x의 값 p를 3^p=3으로부터 p=1로 환원하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 23,
    "sourceQid": "P071-Q11",
    "sourceLocation": "P071 #11",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $f(x)$에 대하여 함수 $g(x) = \\left(\\dfrac{1}{3}\\right)^{f(x)}$이 다음 조건을 만족시킨다.\n\n\n$0 \\le x \\le 4$일 때, 함수 $g(x)$는 $x = 0$ 또는 $x = 4$에서 최솟값 $\\dfrac{1}{9}$을 갖는다.\n\n\n$0 \\le x \\le 4$에서 함수 $g(x)$의 최댓값은?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$1$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "주어진 조건에서 $$g(0) = \\left(\\dfrac{1}{3}\\right)^{f(0)} = \\dfrac{1}{9}, \\quad g(4) = \\left(\\dfrac{1}{3}\\right)^{f(4)} = \\dfrac{1}{9}$$ 이므로 $f(0) = f(4) = 2$이다. $f(0) = f(4)$이므로 이차함수 $y = f(x)$의 그래프의 대칭축은 직선 $x = \\dfrac{0 + 4}{2} = 2$이다. $f(x)$의 최고차항의 계수가 $1$이므로 $$f(x) = (x - 2)^2 + c \\quad (c\\text{는 상수})$$ 라 하면 $f(0) = 2$에서 $$f(0) = (-2)^2 + c = 4 + c = 2 \\implies c = -2$$ 따라서 $f(x) = (x - 2)^2 - 2$이고, $0 \\le x \\le 4$에서 $f(x)$는 $x = 2$일 때 최솟값 $-2$를 갖는다. 밑이 $0 < \\dfrac{1}{3} < 1$이므로 함수 $g(x) = \\left(\\dfrac{1}{3}\\right)^{f(x)}$은 $f(x)$가 최소일 때 최댓값을 갖는다. 그러므로 $0 \\le x \\le 4$에서 함수 $g(x)$의 최댓값은 $$g(2) = \\left(\\dfrac{1}{3}\\right)^{-2} = 9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 지수함수의 합성 조건으로부터 최댓값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(0)=f(4)=2에서 대칭축 x=2를 이용해 f(x)=(x-2)^2-2를 결정하고 g(2)=(1/3)^(-2)=9를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝점에서의 합성함수 최솟값 조건으로 이차함수의 대칭축과 식을 결정하고 꼭짓점에서 최댓값을 구하는 3단계 문항이다.",
    "primaryMethod": "g(0)=g(4)=1/9에서 f(0)=f(4)=2를 얻어 대칭축이 x=2인 이차함수 f(x)=(x-2)^2-2를 결정하고 x=2에서의 최솟값 f(2)=-2를 대입해 g(x)의 최댓값 (1/3)^(-2)=9를 구한다.",
    "decisiveStep": "g(0)=g(4)=1/9로부터 f(0)=f(4)=2를 이끌어내어 이차함수 f(x)의 대칭축이 x=2임을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTED"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  }
];
