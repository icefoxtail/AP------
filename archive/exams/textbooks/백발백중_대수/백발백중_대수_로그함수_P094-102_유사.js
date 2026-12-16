window.examTitle = "백발백중_대수_로그함수_P094-102_유사";
window.examDisplayTitle = "백발백중_대수_로그함수_P094-102_유사";
window.examMeta = {
  "stem": "백발백중_대수_로그함수_P094-102_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P094-102",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 21,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P094-Q1-1",
    "sourceLocation": "P094 #1-1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 함수 $y = \\log_2 8x - 5$, $y = \\log_2 x + 5$의 그래프와 두 직선 $x = 2$, $x = 8$로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$36$",
      "$42$",
      "$48$",
      "$54$",
      "$60$"
    ],
    "answer": "②",
    "solution": "첫째 함수를 정리하면 $$y = \\log_2 8x - 5 = \\log_2 8 + \\log_2 x - 5 = \\log_2 x - 2$$ 이다. 따라서 함수 $y = \\log_2 8x - 5$의 그래프는 함수 $y = \\log_2 x + 5$의 그래프를 $y$축의 방향으로 $-7$만큼 평행이동한 것이다. 평행이동을 이용하여 곡선으로 둘러싸인 부분을 잘라 붙이면 구하는 도형의 넓이는 가로의 길이가 $8 - 2 = 6$, 세로의 길이가 $5 - (-2) = 7$인 직사각형의 넓이와 같으므로 $$6 \\times 7 = 42$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수와 두 세로선으로 둘러싸인 넓이를 구하는 문항으로 원본에 발문 그림이 없어 EXEMPT 처리함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.5,
        9.5
      ],
      "yRange": [
        -2.5,
        9.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(2) + 5",
          "domain": [
            0.5,
            8.8
          ],
          "style": "solid",
          "label": "y=log_2 x+5"
        },
        {
          "expr": "ln(x)/ln(2) - 2",
          "domain": [
            0.5,
            8.8
          ],
          "style": "solid",
          "label": "y=log_2 8x-5"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 2,
          "style": "solid",
          "label": "x=2"
        },
        {
          "type": "vertical",
          "x": 8,
          "style": "solid",
          "label": "x=8"
        },
        {
          "type": "segment",
          "from": [
            2,
            6
          ],
          "to": [
            8,
            6
          ],
          "style": "dashed",
          "label": ""
        },
        {
          "type": "segment",
          "from": [
            2,
            -1
          ],
          "to": [
            8,
            -1
          ],
          "style": "dashed",
          "label": ""
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 6,
          "style": "filled",
          "label": "(2, 6)"
        },
        {
          "x": 8,
          "y": 8,
          "style": "filled",
          "label": "(8, 8)"
        },
        {
          "x": 2,
          "y": -1,
          "style": "filled",
          "label": "(2, -1)"
        },
        {
          "x": 8,
          "y": 1,
          "style": "filled",
          "label": "(8, 1)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 성질로 평행이동량을 구하고 곡선 영역을 직사각형으로 등적변형해 넓이를 구하는 2단계 문항이다.",
    "primaryMethod": "y=log_2(8x)-5=log_2 x-2가 y=log_2 x+5를 y축 방향으로 -7만큼 평행이동한 것임을 이용해 가로 8-2=6, 세로 7인 직사각형 넓이 42를 구한다.",
    "decisiveStep": "log_2(8x)-5 = log_2 x - 2로 변형하여 두 곡선의 y축 방향 평행이동 거리가 7임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 2,
    "sourceQid": "P094-Q1-2",
    "sourceLocation": "P094 #1-2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "두 함수 $y = \\log_2(x + 1)$, $y = \\log_2(x - 2) - 6$의 그래프와 두 직선 $y = -2x$, $y = -2x + 4$로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$8$",
      "$10$",
      "$14$",
      "$12$",
      "$16$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\log_2(x - 2) - 6$의 그래프는 함수 $y = \\log_2(x + 1)$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-6$만큼 평행이동한 것이다. 이때 직선 $y = -2x$의 기울기가 $\\dfrac{-6}{3} = -2$이므로, 원점 $\\mathrm{O}(0, 0)$을 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-6$만큼 평행이동한 점 $\\mathrm{A}(3, -6)$은 함수 $y = \\log_2(x - 2) - 6$의 그래프와 직선 $y = -2x$의 교점이다. 직선 $y = -2x + 4$와 직선 $y = -6$의 교점을 $\\mathrm{B}(5, -6)$, 직선 $y = -2x + 4$와 $x$축의 교점을 $\\mathrm{C}(2, 0)$이라 하면, 평행이동에 의하여 구하는 도형의 넓이는 밑변의 길이가 $\\overline{\\mathrm{OC}} = 2$이고 높이가 $6$인 평행사변형 $\\mathrm{OABC}$의 넓이와 같으므로 $$2 \\times 6 = 12$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.2,
        6.5
      ],
      "yRange": [
        -7.2,
        3.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x + 1)/ln(2)",
          "domain": [
            -0.8,
            5.5
          ],
          "style": "solid",
          "label": "y=log_2(x+1)"
        },
        {
          "expr": "ln(x - 2)/ln(2) - 6",
          "domain": [
            2.2,
            6.2
          ],
          "style": "solid",
          "label": "y=log_2(x-2)-6"
        },
        {
          "expr": "-2*x",
          "domain": [
            -1,
            3.5
          ],
          "style": "solid",
          "label": "y=-2x"
        },
        {
          "expr": "-2*x + 4",
          "domain": [
            0.4,
            5.4
          ],
          "style": "solid",
          "label": "y=-2x+4"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "style": "filled",
          "label": "O"
        }
      ]
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.2,
        6.5
      ],
      "yRange": [
        -7.2,
        3.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x + 1)/ln(2)",
          "domain": [
            -0.8,
            5.5
          ],
          "style": "solid",
          "label": "y=log_2(x+1)"
        },
        {
          "expr": "ln(x - 2)/ln(2) - 6",
          "domain": [
            2.2,
            6.2
          ],
          "style": "solid",
          "label": "y=log_2(x-2)-6"
        },
        {
          "expr": "-2*x",
          "domain": [
            -1,
            3.5
          ],
          "style": "solid",
          "label": "y=-2x"
        },
        {
          "expr": "-2*x + 4",
          "domain": [
            0.4,
            5.4
          ],
          "style": "solid",
          "label": "y=-2x+4"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -6,
          "style": "dashed",
          "label": "y=-6"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "style": "filled",
          "label": "O(0, 0)"
        },
        {
          "x": 3,
          "y": -6,
          "style": "filled",
          "label": "A(3, -6)"
        },
        {
          "x": 5,
          "y": -6,
          "style": "filled",
          "label": "B(5, -6)"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "C(2, 0)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 평행이동 벡터와 두 직선의 기울기가 일치함을 이용해 곡선 영역을 평행사변형 넓이로 변환하는 3단계 문항이다.",
    "primaryMethod": "두 로그함수의 평행이동 벡터 (3, -6)이 직선 y=-2x의 기울기 -2와 일치함을 이용해 밑변 OC=2, 높이 6인 평행사변형 OABC의 넓이 12를 구한다.",
    "decisiveStep": "평행이동량 (3, -6)의 비 -6/3=-2가 두 직선의 기울기 -2와 같아 곡선 영역이 평행사변형 OABC와 넓이가 같음을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 3,
    "sourceQid": "P095-Q2-1",
    "sourceLocation": "P095 #2-1",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "$1$이 아닌 세 양수 $a$, $b$, $c$에 대하여 세 함수 $y = \\log_a x$, $y = \\log_b x$, $y = \\log_c x$의 그래프가 다음 조건을 만족한다. $x=2$에서 $y=\\log_b x$, $y=\\log_c x$, $y=\\log_a x$의 함숫값은 이 순서로 커지며 앞의 두 값만 음수이다. 이때 $a$, $b$, $c$의 대소 관계는?",
    "choices": [
      "$c < b < a$",
      "$a < b < c$",
      "$b < a < c$",
      "$b < c < a$",
      "$c < a < b$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\log_a x$는 $x$의 값이 증가할 때 $y$의 값도 증가하므로 $$a > 1$$ 이고, 두 함수 $y = \\log_b x$, $y = \\log_c x$는 $x$의 값이 증가할 때 $y$의 값이 감소하므로 $$0 < b < 1, \\quad 0 < c < 1$$ 이다. 또한 세 함수 $y = \\log_a x$, $y = \\log_b x$, $y = \\log_c x$의 그래프가 직선 $y = 1$과 만나는 점의 $x$좌표는 각각 $a$, $b$, $c$이다. 주어진 그래프에서 직선 $y = 1$과의 교점의 $x$좌표를 비교하면 $$c < b < 1 < a$$ 이므로 $c < b < a$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3.6
      ],
      "yRange": [
        -2.2,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(2)",
          "domain": [
            0.22,
            3.3
          ],
          "style": "solid",
          "label": "y=log_a x"
        },
        {
          "expr": "-ln(x)/ln(4)",
          "domain": [
            0.08,
            3.3
          ],
          "style": "solid",
          "label": "y=log_c x"
        },
        {
          "expr": "-ln(x)/ln(2)",
          "domain": [
            0.22,
            3.3
          ],
          "style": "solid",
          "label": "y=log_b x"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        }
      ]
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3.6
      ],
      "yRange": [
        -2.2,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(2)",
          "domain": [
            0.22,
            3.3
          ],
          "style": "solid",
          "label": "y=log_a x"
        },
        {
          "expr": "-ln(x)/ln(4)",
          "domain": [
            0.08,
            3.3
          ],
          "style": "solid",
          "label": "y=log_c x"
        },
        {
          "expr": "-ln(x)/ln(2)",
          "domain": [
            0.22,
            3.3
          ],
          "style": "solid",
          "label": "y=log_b x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 1,
          "style": "dashed",
          "label": "y=1"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 0.25,
          "y": 1,
          "style": "filled",
          "label": "(c, 1)"
        },
        {
          "x": 0.5,
          "y": 1,
          "style": "filled",
          "label": "(b, 1)"
        },
        {
          "x": 2,
          "y": 1,
          "style": "filled",
          "label": "(a, 1)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 그래프 개형과 직선 y=1과의 교점의 x좌표를 이용해 세 밑의 대소를 비교하는 2단계 문항이다.",
    "primaryMethod": "세 로그함수 그래프와 직선 y=1의 교점의 x좌표가 각각 a, b, c임을 이용해 왼쪽부터 c < b < 1 < a 순서로 대소를 판별한다.",
    "decisiveStep": "log_a x = 1의 해가 x = a임을 이용해 직선 y = 1과 세 곡선의 교점의 x좌표 순서로 밑의 크기를 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 4,
    "sourceQid": "P095-Q2-2",
    "sourceLocation": "P095 #2-2",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "$1$이 아닌 세 양수 $a$, $b$, $c$에 대하여 세 함수 $y = \\log_a x$, $y = \\log_b x$, $y = \\log_c x$의 그래프가 다음 조건을 만족한다. $x=2$에서 $y=\\log_a x$, $y=\\log_c x$, $y=\\log_b x$의 함숫값은 이 순서로 커지며 첫 번째 값만 음수이다. 이때 $a^{x_1} = b^{x_2} = c^{x_3} > 1$일 때, $x_1$, $x_2$, $x_3$의 대소 관계는?",
    "choices": [
      "$x_1 < x_2 < x_3$",
      "$x_2 < x_1 < x_3$",
      "$x_2 < x_3 < x_1$",
      "$x_3 < x_2 < x_1$",
      "$x_1 < x_3 < x_2$"
    ],
    "answer": "⑤",
    "solution": "$a^{x_1} = b^{x_2} = c^{x_3} = k$ ($k > 1$)라 하면 로그의 정의에 의하여 $$x_1 = \\log_a k, \\quad x_2 = \\log_b k, \\quad x_3 = \\log_c k$$ 이다. 주어진 그래프에서 $x = k > 1$일 때의 세 함수의 함숫값을 비교하면 $$\\log_a k < 0 < \\log_c k < \\log_b k$$ 이므로 $$x_1 < x_3 < x_2$$ 이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3.6
      ],
      "yRange": [
        -2,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(2)",
          "domain": [
            0.25,
            3.3
          ],
          "style": "solid",
          "label": "y=log_b x"
        },
        {
          "expr": "ln(x)/ln(4)",
          "domain": [
            0.15,
            3.3
          ],
          "style": "solid",
          "label": "y=log_c x"
        },
        {
          "expr": "-ln(x)/ln(2.5)",
          "domain": [
            0.22,
            3.3
          ],
          "style": "solid",
          "label": "y=log_a x"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        }
      ]
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3.6
      ],
      "yRange": [
        -2,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(2)",
          "domain": [
            0.25,
            3.3
          ],
          "style": "solid",
          "label": "y=log_b x"
        },
        {
          "expr": "ln(x)/ln(4)",
          "domain": [
            0.15,
            3.3
          ],
          "style": "solid",
          "label": "y=log_c x"
        },
        {
          "expr": "-ln(x)/ln(2.5)",
          "domain": [
            0.22,
            3.3
          ],
          "style": "solid",
          "label": "y=log_a x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 2.4,
          "style": "dashed",
          "label": "x=k"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 2.4,
          "y": 1.263,
          "style": "filled",
          "label": "log_b k"
        },
        {
          "x": 2.4,
          "y": 0.632,
          "style": "filled",
          "label": "log_c k"
        },
        {
          "x": 2.4,
          "y": -0.955,
          "style": "filled",
          "label": "log_a k"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱의 공통 값 k>1을 매개로 세 지수를 x=k에서의 로그함숫값으로 바꾸어 그래프에서 대소를 읽는 2단계 문항이다.",
    "primaryMethod": "a^(x_1)=b^(x_2)=c^(x_3)=k(k>1)로 놓아 x_1=log_a k, x_2=log_b k, x_3=log_c k로 바꾸고 x=k>1에서 그래프의 높이를 비교해 x_1 < x_3 < x_2를 얻는다.",
    "decisiveStep": "공통 값 k>1을 도입해 지수 x_1, x_2, x_3을 x=k에서의 세 로그함수의 함숫값으로 해석하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 5,
    "sourceQid": "P096-Q3-1",
    "sourceLocation": "P096 #3-1",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "정의역이 $\\left\\{x ;\\middle|; \\dfrac{1}{10} \\le x \\le 100\\right\\}$인 함수 $y = 2^{\\log 100x} x^{\\log 2} - 16 \\times 2^{\\log x} - 10^{\\log 3}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값을 구하시오.",
    "choices": [],
    "answer": "$16$",
    "solution": "로그의 성질에 의하여 $x^{\\log 2} = 2^{\\log x}$, $10^{\\log 3} = 3$이므로 주어진 함수를 정리하면 $$\\begin{aligned} y &= 2^{2 + \\log x} \\times 2^{\\log x} - 16 \\times 2^{\\log x} - 3 \\\\ &= 4 \\times \\left(2^{\\log x}\\right)^2 - 16 \\times 2^{\\log x} - 3 \\end{aligned}$$ 이다. $2^{\\log x} = t$로 놓으면 $\\dfrac{1}{10} \\le x \\le 100$에서 $$\\log \\dfrac{1}{10} \\le \\log x \\le \\log 100 \\implies -1 \\le \\log x \\le 2 \\implies 2^{-1} \\le 2^{\\log x} \\le 2^2$$ 즉, $\\dfrac{1}{2} \\le t \\le 4$이고 $$y = 4t^2 - 16t - 3 = 4(t - 2)^2 - 19$$ 이다. $\\dfrac{1}{2} \\le t \\le 4$일 때, 함수 $y = 4(t - 2)^2 - 19$는 $t = 4$에서 최댓값 $M = -3$, $t = 2$에서 최솟값 $m = -19$를 갖는다. 따라서 $$M - m = -3 - (-19) = 16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 상용로그가 포함된 함수의 최대·최소를 치환으로 구하는 서답형 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2^(log x)=t(1/2<=t<=4)로 치환해 이차함수 4(t-2)^2-19의 최대·최소를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 밑과 진수 교환 성질로 식을 정리한 뒤 2^(log x)=t로 치환해 이차함수의 최대·최소를 구하는 3단계 문항이다.",
    "primaryMethod": "x^(log 2)=2^(log x), 10^(log 3)=3을 이용해 2^(log x)=t(1/2<=t<=4)로 치환하고 y=4(t-2)^2-19의 최댓값 M=-3, 최솟값 m=-19에서 M-m=16을 구한다.",
    "decisiveStep": "2^(log 100x)*x^(log 2) = 4*(2^(log x))^2으로 변형하여 2^(log x)=t에 대한 이차함수로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 6,
    "sourceQid": "P096-Q3-2",
    "sourceLocation": "P096 #3-2",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "정의역이 ${x \\mid 1 \\le x \\le 100}$인 함수 $y = 3^{\\log x} x^{\\log 3} - 18 \\times 3^{\\log \\frac{x}{10}}$은 $x = a$에서 최댓값 $M$, $x = b$에서 최솟값 $m$을 갖는다. $a + M - b - m$의 값은?",
    "choices": [
      "$118$",
      "$122$",
      "$126$",
      "$130$",
      "$134$"
    ],
    "answer": "③",
    "solution": "$x^{\\log 3} = 3^{\\log x}$이므로 주어진 함수를 정리하면 $$\\begin{aligned} y &= 3^{\\log x} \\times 3^{\\log x} - 18 \\times 3^{\\log x - 1} \\\\ &= \\left(3^{\\log x}\\right)^2 - 18 \\times \\dfrac{1}{3} \\times 3^{\\log x} \\\\ &= \\left(3^{\\log x}\\right)^2 - 6 \\times 3^{\\log x} \\end{aligned}$$ 이다. $3^{\\log x} = t$로 놓으면 $1 \\le x \\le 100$에서 $$\\log 1 \\le \\log x \\le \\log 100 \\implies 0 \\le \\log x \\le 2 \\implies 3^0 \\le 3^{\\log x} \\le 3^2$$ 즉, $1 \\le t \\le 9$이고 $$y = t^2 - 6t = (t - 3)^2 - 9$$ 이다. $1 \\le t \\le 9$일 때, 함수 $y = (t - 3)^2 - 9$는\n\n\n* $t = 9$일 때 최댓값 $M = (9 - 3)^2 - 9 = 27$을 갖고, 이때 $3^{\\log x} = 9 = 3^2$에서 $\\log x = 2 \\implies x = 100$이므로 $a = 100$이다.\n* $t = 3$일 때 최솟값 $m = -9$를 갖고, 이때 $3^{\\log x} = 3 = 3^1$에서 $\\log x = 1 \\implies x = 10$이므로 $b = 10$이다.\n\n\n따라서 $$a + M - b - m = 100 + 27 - 10 - (-9) = 126$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "3^(log x)=t 치환으로 최댓값·최솟값과 그때의 x값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t^2-6t=(t-3)^2-9(1<=t<=9)에서 t=9(x=100), t=3(x=10)을 역산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 변수 t의 범위에서 이차함수의 최대·최소를 구하고 다시 x=a, x=b를 역산하는 3단계 문항이다.",
    "primaryMethod": "3^(log x)=t(1<=t<=9)로 치환해 y=(t-3)^2-9의 최댓값 M=27(t=9, a=100), 최솟값 m=-9(t=3, b=10)를 구하고 a+M-b-m=126을 얻는다.",
    "decisiveStep": "최댓값·최솟값을 갖는 치환 변수 t=9, t=3으로부터 원래 변수 a=100, b=10을 다시 복원하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-093"
  },
  {
    "id": 7,
    "sourceQid": "P097-Q4-1",
    "sourceLocation": "P097 #4-1",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $x^2 + 2x\\log_3 a + 2\\log_3 a > 0$이 성립하도록 하는 자연수 $a$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "진수의 조건에서 $a > 0$이다. 모든 실수 $x$에 대하여 이차부등식 $x^2 + 2x\\log_3 a + 2\\log_3 a > 0$이 성립하려면 이차방정식 $x^2 + 2x\\log_3 a + 2\\log_3 a = 0$의 판별식을 $D$라 할 때 $\\dfrac{D}{4} < 0$이어야 하므로 $$\\begin{aligned} \\dfrac{D}{4} &= (\\log_3 a)^2 - 2\\log_3 a \\\\ &= \\log_3 a(\\log_3 a - 2) < 0 \\end{aligned}$$ 이다. 따라서 $$0 < \\log_3 a < 2 \\implies \\log_3 1 < \\log_3 a < \\log_3 9$$ 밑이 $3 > 1$이므로 $$1 < a < 9$$ 그러므로 자연수 $a$는 $2$, $3$, $4$, $\\cdots$, $8$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식이 항상 성립할 판별식 조건으로 로그부등식을 푸는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "D/4 = (log_3 a)(log_3 a - 2) < 0에서 1 < a < 9를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식이 항상 성립할 판별식 조건(D<0)과 로그부등식을 결합한 2단계 문항이다.",
    "primaryMethod": "이차부등식이 모든 실수 x에서 성립할 조건 D/4=(log_3 a)^2-2*log_3 a < 0을 풀어 0 < log_3 a < 2, 즉 1 < a < 9의 자연수 7개를 구한다.",
    "decisiveStep": "x에 대한 이차부등식이 항상 양수일 조건을 판별식 D/4 < 0으로 세워 log_3 a에 대한 이차부등식으로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALWAYS_TRUE_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 8,
    "sourceQid": "P097-Q4-2",
    "sourceLocation": "P097 #4-2",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "모든 양수 $x$에 대하여 부등식 $\\left(\\log_2 \\dfrac{x}{a}\\right)\\left(\\log_2 \\dfrac{x^3}{4a}\\right) + 3 \\ge 0$이 성립하도록 하는 양수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $Mm$의 값은?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "④",
    "solution": "주어진 부등식을 로그의 성질로 전개하면 $$(\\log_2 x - \\log_2 a)(3\\log_2 x - 2 - \\log_2 a) + 3 \\ge 0$$ 이다. $\\log_2 x = t$로 놓으면 $x > 0$일 때 $t$는 모든 실수이고, $$3t^2 - 2(2\\log_2 a + 1)t + (\\log_2 a)^2 + 2\\log_2 a + 3 \\ge 0$$ 이 모든 실수 $t$에 대하여 성립해야 한다. 따라서 $t$에 대한 이차방정식 $3t^2 - 2(2\\log_2 a + 1)t + (\\log_2 a)^2 + 2\\log_2 a + 3 = 0$의 판별식을 $D$라 하면 $\\dfrac{D}{4} \\le 0$이어야 하므로 $$\\begin{aligned} \\dfrac{D}{4} &= (2\\log_2 a + 1)^2 - 3\\left\\{(\\log_2 a)^2 + 2\\log_2 a + 3\\right\\} \\\\ &= (\\log_2 a)^2 - 2\\log_2 a - 8 \\\\ &= (\\log_2 a + 2)(\\log_2 a - 4) \\le 0 \\end{aligned}$$ 이다. 그러므로 $$-2 \\le \\log_2 a \\le 4 \\implies \\log_2 \\dfrac{1}{4} \\le \\log_2 a \\le \\log_2 16 \\implies \\dfrac{1}{4} \\le a \\le 16$$ 따라서 $M = 16$, $m = \\dfrac{1}{4}$이므로 $$Mm = 16 \\times \\dfrac{1}{4} = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 양수 x에서 성립하는 치환형 로그부등식으로부터 a의 최대·최소를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_2 x=t로 치환한 이차부등식의 판별식 D/4 <= 0을 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 성질로 식을 전개하고 log_2 x=t가 모든 실수임을 이용해 판별식 D/4<=0으로부터 log_2 a의 이차부등식을 푸는 3단계 문항이다.",
    "primaryMethod": "log_2 x=t(모든 실수)로 치환해 3t^2-2(2*log_2 a+1)t+(log_2 a)^2+2*log_2 a+3>=0의 판별식 D/4=(log_2 a+2)(log_2 a-4)<=0을 풀어 1/4<=a<=16에서 Mm=4를 구한다.",
    "decisiveStep": "양수 x 전체에서 log_2 x=t가 모든 실수 값을 가짐을 이용해 t에 대한 이차부등식의 판별식 D/4 <= 0을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALWAYS_TRUE_INEQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_092",
    "rpmPrimaryRecordId": "H2-M1-RPM-092"
  },
  {
    "id": 9,
    "sourceQid": "P098-Q01",
    "sourceLocation": "P098 #1",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = -\\log_2{k(x + 2)}$의 그래프가 제$3$사분면을 지나지 않도록 하는 양수 $k$의 최댓값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{1}{2}$",
    "solution": "진수의 조건에서 $k(x + 2) > 0$이고 $k > 0$이므로 $x > -2$이다. 주어진 함수를 변형하면 $$y = -\\log_2{k(x + 2)} = \\log_{\\frac{1}{2}}(x + 2) + \\log_{\\frac{1}{2}} k$$ 이므로 이 함수의 그래프는 함수 $y = \\log_{\\frac{1}{2}} x$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $\\log_{\\frac{1}{2}} k$만큼 평행이동한 감소함수이다. 따라서 그래프가 제$3$사분면을 지나지 않으려면 $x = 0$일 때의 함숫값($y$절편)이 $0$ 이상이어야 하므로 $$\\begin{aligned} -\\log_2(2k) &\\ge 0 \\ \\log_2(2k) &\\le 0 = \\log_2 1 \\\\ 2k &\\le 1 \\implies k \\le \\dfrac{1}{2} \\end{aligned}$$ 이때 $k > 0$이므로 $0 < k \\le \\dfrac{1}{2}$이다. 따라서 양수 $k$의 최댓값은 **$\\dfrac{1}{2}$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수가 특정 사분면을 지나지 않을 조건을 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        4.5
      ],
      "yRange": [
        -2.5,
        3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-ln(0.5*(x + 2))/ln(2)",
          "domain": [
            -1.85,
            4
          ],
          "style": "solid",
          "label": "y=-log_2(k(x+2))"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -2,
          "style": "dashed",
          "label": "x=-2"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "style": "filled",
          "label": "(0, -log_2(2k)>=0)"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 평행이동 개형과 점근선을 파악하고 제3사분면을 지나지 않을 y절편 부호 조건을 세우는 3단계 서술형 문항이다.",
    "primaryMethod": "점근선이 x=-2인 감소함수 y=-log_2(k(x+2))가 제3사분면을 지나지 않을 조건인 y절편 -log_2(2k)>=0을 풀어 양수 k의 최댓값 1/2을 구한다.",
    "decisiveStep": "점근선이 x=-2이고 감소하는 로그함수 그래프가 제3사분면을 지나지 않을 필요충분조건이 y절편 >= 0임을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 10,
    "sourceQid": "P098-Q02",
    "sourceLocation": "P098 #2",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_3\\left\\{k\\left(x + \\dfrac{1}{3}\\right)\\right\\}$의 그래프가 제$2$사분면을 지나지 않도록 하는 양수 $k$의 최댓값을 구하시오.",
    "choices": [],
    "answer": "$3$",
    "solution": "진수의 조건에서 $k\\left(x + \\dfrac{1}{3}\\right) > 0$이고 $k > 0$이므로 $x > -\\dfrac{1}{3}$이다. 주어진 함수를 변형하면 $$y = \\log_3\\left(x + \\dfrac{1}{3}\\right) + \\log_3 k$$ 이므로 이 함수의 그래프는 함수 $y = \\log_3 x$의 그래프를 $x$축의 방향으로 $-\\dfrac{1}{3}$만큼, $y$축의 방향으로 $\\log_3 k$만큼 평행이동한 증가함수이다. 따라서 그래프가 제$2$사분면을 지나지 않으려면 $x = 0$일 때의 함숫값($y$절편)이 $0$ 이하이어야 하므로 $$\\begin{aligned} \\log_3 \\dfrac{k}{3} &\\le 0 = \\log_3 1 \\ \\dfrac{k}{3} &\\le 1 \\implies k \\le 3 \\end{aligned}$$ 이때 $k > 0$이므로 $0 < k \\le 3$이다. 따라서 양수 $k$의 최댓값은 **$3$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가하는 로그함수가 제2사분면을 지나지 않을 조건을 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.2,
        3.5
      ],
      "yRange": [
        -2.5,
        2.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(2*(x + 1/3))/ln(3)",
          "domain": [
            -0.28,
            3.2
          ],
          "style": "solid",
          "label": "y=log_3(k(x+1/3))"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -0.333,
          "style": "dashed",
          "label": "x=-1/3"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": -0.369,
          "style": "filled",
          "label": "log_3(k/3)<=0"
        }
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선이 음수인 증가 로그함수가 제2사분면을 지나지 않기 위한 y절편 부호 조건을 세워 푸는 3단계 서술형 문항이다.",
    "primaryMethod": "점근선이 x=-1/3인 증가함수 y=log_3(k(x+1/3))가 제2사분면을 지나지 않을 조건인 y절편 log_3(k/3)<=0을 풀어 양수 k의 최댓값 3을 구한다.",
    "decisiveStep": "점근선이 x=-1/3이고 증가하는 로그함수 그래프가 제2사분면을 지나지 않을 조건이 y절편 <= 0임을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 11,
    "sourceQid": "P099-Q03",
    "sourceLocation": "P099 #3",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "이차방정식 $(\\log k - 1)x^2 - 4(\\log k - 1)x + 3\\log k = 0$이 서로 다른 두 실근을 갖도록 하는 양수 $k$의 값의 범위는 $0 < k < m$ 또는 $k > 10^n$이다. $mn$의 값을 구하시오.",
    "choices": [],
    "answer": "$40$",
    "solution": "진수의 조건에서 $$k > 0 \\quad \\cdots\\cdots;\\text{㉠}$$ 주어진 방정식이 이차방정식이므로 이차항의 계수가 $0$이 아니어야 한다. $$\\log k - 1 \\ne 0 \\implies \\log k \\ne 1 \\implies k \\ne 10 \\quad \\cdots\\cdots;\\text{㉡}$$ 이차방정식이 서로 다른 두 실근을 가지려면 판별식을 $D$라 할 때 $\\dfrac{D}{4} > 0$이어야 하므로 $$\\begin{aligned} \\dfrac{D}{4} &= {2(\\log k - 1)}^2 - (\\log k - 1) \\times 3\\log k \\\\ &= (\\log k - 1){4(\\log k - 1) - 3\\log k} \\\\ &= (\\log k - 1)(\\log k - 4) > 0 \\end{aligned}$$ 이다. 따라서 $\\log k < 1$ 또는 $\\log k > 4$이므로 $$k < 10;\\text{ 또는 }; k > 10^4 \\quad \\cdots\\cdots;\\text{㉢}$$ ㉠, ㉡, ㉢의 공통 범위는 $$0 < k < 10;\\text{ 또는 }; k > 10^4$$ 이므로 $m = 10$, $n = 4$이다. 그러므로 $$mn = 10 \\times 4 = 40$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 계수를 포함한 이차방정식이 서로 다른 두 실근을 가질 조건을 구하는 서답형 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 k>0, 이차항 계수 log k != 1, 판별식 (log k - 1)(log k - 4) > 0을 연립하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건, 이차방정식 최고차항 계수 조건, 판별식 조건을 모두 확인해 로그이차부등식을 푸는 3단계 서술형 문항이다.",
    "primaryMethod": "진수 조건 k>0, 이차항 계수 조건 k!=10, 판별식 D/4=(log k-1)(log k-4)>0을 연립해 0<k<10 또는 k>10^4에서 m=10, n=4, mn=40을 구한다.",
    "decisiveStep": "판별식 D/4에서 공통인수 (log k - 1)로 묶어 (log k - 1)(log k - 4) > 0으로 인수분해하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 12,
    "sourceQid": "P099-Q04",
    "sourceLocation": "P099 #4",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "이차방정식 $(4 + \\log_3 a)x^2 + 2(2 + \\log_3 a)x + 1 = 0$이 서로 다른 두 실근을 갖도록 하는 양수 $a$의 값의 범위는 $0 < a < \\dfrac{1}{81}$ 또는 $\\dfrac{1}{81} < a < m$ 또는 $a > n$이다. $\\dfrac{n}{m}$의 값을 구하시오.",
    "choices": [],
    "answer": "$27$",
    "solution": "진수의 조건에서 $$a > 0 \\quad \\cdots\\cdots;\\text{㉠}$$ 주어진 방정식이 이차방정식이므로 이차항의 계수가 $0$이 아니어야 한다. $$4 + \\log_3 a \\ne 0 \\implies \\log_3 a \\ne -4 \\implies a \\ne \\dfrac{1}{81} \\quad \\cdots\\cdots;\\text{㉡}$$ 이차방정식이 서로 다른 두 실근을 가지려면 판별식을 $D$라 할 때 $\\dfrac{D}{4} > 0$이어야 하므로 $$\\begin{aligned} \\dfrac{D}{4} &= (2 + \\log_3 a)^2 - (4 + \\log_3 a) \\times 1 \\\\ &= (\\log_3 a)^2 + 3\\log_3 a \\\\ &= \\log_3 a(\\log_3 a + 3) > 0 \\end{aligned}$$ 이다. 따라서 $\\log_3 a < -3$ 또는 $\\log_3 a > 0$이므로 $$a < \\dfrac{1}{27};\\text{ 또는 }; a > 1 \\quad \\cdots\\cdots;\\text{㉢}$$ ㉠, ㉡, ㉢의 공통 범위는 $$0 < a < \\dfrac{1}{81};\\text{ 또는 }; \\dfrac{1}{81} < a < \\dfrac{1}{27};\\text{ 또는 }; a > 1$$ 이므로 $m = \\dfrac{1}{27}$, $n = 1$이다. 그러므로 $$\\dfrac{n}{m} = \\dfrac{1}{\\frac{1}{27}} = 27$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 계수 조건과 판별식 조건으로 로그부등식의 해를 구하는 서답형 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a>0, a!=1/81, log_3 a(log_3 a + 3)>0을 연립하여 m=1/27, n=1을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 최고차항 계수가 0이 아닌 조건(a!=1/81)과 판별식 조건(D>0)을 결합해 구간을 세분하는 3단계 서술형 문항이다.",
    "primaryMethod": "진수 조건 a>0, 최고차항 조건 a!=1/81, 판별식 D/4=log_3 a(log_3 a+3)>0을 연립해 m=1/27, n=1을 구하고 n/m=27을 얻는다.",
    "decisiveStep": "판별식 해 0 < a < 1/27 구간 내부에 이차항 계수가 0이 되는 a = 1/81이 포함되어 구간이 두 개로 나뉨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 13,
    "sourceQid": "P100-Q05",
    "sourceLocation": "P100 #5",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "어떤 기업의 올해 부채와 자기 자본의 비율은 $16 : 1$이라고 한다. 이 기업이 구조조정을 통하여 매년 부채를 $10%$씩 줄이고 자기 자본을 $20%$씩 늘릴 때, 이 기업의 자기 자본이 부채보다 처음으로 커지는 것은 올해로부터 $N$년 후이다. 자연수 $N$의 값을 구하시오. (단, $\\log 2 = 0.301$, $\\log 3 = 0.478$로 계산한다.)",
    "choices": [],
    "answer": "$10$",
    "solution": "올해 기업의 부채와 자기 자본의 비율이 $16 : 1$이므로 올해 부채를 $16k$, 자기 자본을 $k$ ($k > 0$)라 하자. $n$년 후 부채와 자기 자본은 각각 $$16k\\left(1 - \\dfrac{10}{100}\\right)^n = 16k\\left(\\dfrac{9}{10}\\right)^n, \\quad k\\left(1 + \\dfrac{20}{100}\\right)^n = k\\left(\\dfrac{6}{5}\\right)^n$$ 이다. $n$년 후 자기 자본이 부채보다 커진다고 하면 $$k\\left(\\dfrac{6}{5}\\right)^n > 16k\\left(\\dfrac{9}{10}\\right)^n \\implies \\left(\\dfrac{\\frac{6}{5}}{\\frac{9}{10}}\\right)^n > 16 \\implies \\left(\\dfrac{4}{3}\\right)^n > 16$$ 이다. 양변에 상용로그를 취하면 $$\\begin{aligned} \\log\\left(\\dfrac{4}{3}\\right)^n &> \\log 16 \\\\ n(2\\log 2 - \\log 3) &> 4\\log 2 \\\\ n(2 \\times 0.301 - 0.478) &> 4 \\times 0.301 \\\\ 0.124n &> 1.204 \\\\ n &> \\dfrac{1.204}{0.124} = 9.709\\cdots \\end{aligned}$$ 따라서 자기 자본이 부채보다 처음으로 커지는 것은 올해로부터 $10$년 후이므로 $$N = 10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채 감소와 자기 자본 증가를 비교하는 상용로그 부등식 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(4/3)^n > 16의 양변에 상용로그를 취해 n > 9.709...를 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 증감률을 갖는 두 양의 대소 역전 시점을 지수·상용로그 부등식으로 모델링하여 푸는 3단계 서술형 문항이다.",
    "primaryMethod": "k*(6/5)^n > 16k*(9/10)^n을 (4/3)^n > 16으로 정리하고 양변에 상용로그를 취해 n(2*log 2 - log 3) > 4*log 2에서 n > 9.709..., N=10을 구한다.",
    "decisiveStep": "(6/5)^n / (9/10)^n = (4/3)^n으로 약분하여 양변에 상용로그를 취할 수 있는 단일 거듭제곱 부등식으로 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 14,
    "sourceQid": "P100-Q06",
    "sourceLocation": "P100 #6",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "어느 밀폐된 실험실의 이산화탄소의 농도는 $400\\text{ ppm}$이다. 실험을 시작하면 이산화탄소의 농도가 $10$분마다 $10%$씩 증가한다고 할 때, 실험실의 이산화탄소의 농도가 처음으로 $3200\\text{ ppm}$보다 커지는 것은 $N$분 후이다. 자연수 $N$의 값을 구하시오. (단, $\\log 2 = 0.301$, $\\log 1.1 = 0.0414$로 계산한다.)",
    "choices": [],
    "answer": "$219$",
    "solution": "이산화탄소의 농도가 $10$분마다 $10%$씩 증가하므로 $n$분 후의 이산화탄소의 농도는 $$400 \\times \\left(1 + \\dfrac{10}{100}\\right)^{\\frac{n}{10}} = 400 \\times 1.1^{\\frac{n}{10}}\\text{ (ppm)}$$ 이다. $n$분 후 이산화탄소의 농도가 $3200\\text{ ppm}$보다 커진다고 하면 $$400 \\times 1.1^{\\frac{n}{10}} > 3200 \\implies 1.1^{\\frac{n}{10}} > 8$$ 이다. 양변에 상용로그를 취하면 $$\\begin{aligned} \\dfrac{n}{10}\\log 1.1 &> \\log 8 = 3\\log 2 \\\\ n\\log 1.1 &> 30\\log 2 \\\\ 0.0414n &> 30 \\times 0.301 = 9.03 \\\\ n &> \\dfrac{9.03}{0.0414} = 218.11\\cdots \\end{aligned}$$ 따라서 이산화탄소의 농도가 처음으로 $3200\\text{ ppm}$보다 커지는 것은 $219$분 후이므로 $$N = 219$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "10분 주기로 증가하는 농도에 대한 상용로그 부등식 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "400 * 1.1^(n/10) > 3200의 양변에 상용로그를 취해 n > 218.11...을 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10분 단위 증감 주기를 지수 n/10으로 나타내고 상용로그 부등식을 풀어 최소 시간을 구하는 3단계 서술형 문항이다.",
    "primaryMethod": "10분마다 1.1배 증가하므로 n분 후 농도를 400*1.1^(n/10)으로 세우고 1.1^(n/10)>8의 양변에 상용로그를 취해 n>9.03/0.0414=218.11...에서 N=219를 구한다.",
    "decisiveStep": "10분마다 10% 증가하는 주기를 반영해 n분 후의 지수를 n/10으로 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
    "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
    "rpmPrimaryRecordId": "H2-M1-RPM-091"
  },
  {
    "id": 15,
    "sourceQid": "P101-Q07",
    "sourceLocation": "P101 #7",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "직선 $x = k$ ($k > 1$)가 두 함수 $y = \\log_2 x$, $y = \\log_a x$ ($0 < a < 1$)의 그래프와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, $x$축과 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AC}} : \\overline{\\mathrm{BC}} = 1 : 3$일 때, $a^n < \\dfrac{1}{100}$을 만족시키는 자연수 $n$의 최솟값을 구하시오. (단, $\\log 2 = 0.3010$으로 계산한다.)",
    "choices": [],
    "answer": "$20$",
    "solution": "세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$의 좌표는 $$\\mathrm{A}(k, \\log_2 k), \\quad \\mathrm{B}(k, \\log_a k), \\quad \\mathrm{C}(k, 0)$$ 이고 $k > 1$, $0 < a < 1$이므로 $$\\overline{\\mathrm{AC}} = \\log_2 k, \\quad \\overline{\\mathrm{BC}} = -\\log_a k$$ 이다. $\\overline{\\mathrm{AC}} : \\overline{\\mathrm{BC}} = 1 : 3$에서 $\\overline{\\mathrm{BC}} = 3\\overline{\\mathrm{AC}}$이므로 $$\\begin{aligned} -\\log_a k &= 3\\log_2 k \\ \\log_{a^{-1}} k &= \\log_{2^{\\frac{1}{3}}} k \\implies a^{-1} = 2^{\\frac{1}{3}} ;;(\\because k > 1) \\ \\therefore  a &= 2^{-\\frac{1}{3}} \\end{aligned}$$ 이다. 따라서 $a^n < \\dfrac{1}{100}$에서 $$2^{-\\frac{n}{3}} < \\dfrac{1}{100} \\implies 2^{\\frac{n}{3}} > 100$$ 이고, 양변에 상용로그를 취하면 $$\\begin{aligned} \\dfrac{n}{3}\\log 2 &> \\log 100 = 2 \\\\ n &> \\dfrac{6}{\\log 2} = \\dfrac{6}{0.3010} = 19.93\\cdots \\end{aligned}$$ 그러므로 자연수 $n$의 최솟값은 **$20$**이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        4.5
      ],
      "yRange": [
        -3.6,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(2)",
          "domain": [
            0.3,
            4.2
          ],
          "style": "solid",
          "label": "y=log_2 x"
        },
        {
          "expr": "-3*ln(x)/ln(2)",
          "domain": [
            0.55,
            2.3
          ],
          "style": "solid",
          "label": "y=log_a x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 2,
          "style": "solid",
          "label": "x=k"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 2,
          "y": 1,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 2,
          "y": 0,
          "style": "filled",
          "label": "C(k)"
        },
        {
          "x": 2,
          "y": -3,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 세 점 A, B, C로부터 AC=log_2 k, BC=-log_a k를 세워 a=2^(-1/3)을 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 로그함수 그래프와 세로선의 교점 거리 비로 밑 a를 구한 뒤 상용로그 부등식을 푸는 3단계 서술형 문항이다.",
    "primaryMethod": "AC=log_2 k, BC=-log_a k에서 BC=3*AC로 a=2^(-1/3)을 구하고 a^n < 1/100의 양변에 상용로그를 취해 n > 6/0.3010 = 19.93...에서 최솟값 20을 얻는다.",
    "decisiveStep": "0<a<1, k>1에서 점 B의 y좌표 log_a k가 음수이므로 선분 BC의 길이를 -log_a k = log_(a^(-1)) k로 놓는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 16,
    "sourceQid": "P101-Q08",
    "sourceLocation": "P101 #8",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "직선 $x = \\alpha$ ($0 < \\alpha < 1$)가 두 함수 $y = \\log_3 x$, $y = \\log_{\\frac{1}{9}} x$의 그래프와 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, $x$축과 만나는 점을 $\\mathrm{C}$라 하자. 또, 직선 $x = \\beta$ ($\\beta > 1$)가 두 함수 $y = \\log_3 x$, $y = \\log_{\\frac{1}{9}} x$의 그래프와 만나는 점을 각각 $\\mathrm{D}$, $\\mathrm{E}$라 하고, $x$축과 만나는 점을 $\\mathrm{F}$라 하자. $\\overline{\\mathrm{BA}} : \\overline{\\mathrm{DE}} = 2 : 1$이고, $\\overline{\\mathrm{OC}} : \\overline{\\mathrm{CF}} = 1 : 26$일 때, $18\\alpha\\beta$의 값을 구하시오. (단, $\\mathrm{O}$는 원점이다.)",
    "choices": [],
    "answer": "$6$",
    "solution": "$\\log_{\\frac{1}{9}} x = \\log_{3^{-2}} x = -\\dfrac{1}{2}\\log_3 x$이고 $0 < \\alpha < 1 < \\beta$이므로 $$\\begin{aligned} \\overline{\\mathrm{BA}} &= \\log_{\\frac{1}{9}} \\alpha - \\log_3 \\alpha = -\\dfrac{1}{2}\\log_3 \\alpha - \\log_3 \\alpha = -\\dfrac{3}{2}\\log_3 \\alpha \\[4pt] \\overline{\\mathrm{DE}} &= \\log_3 \\beta - \\log_{\\frac{1}{9}} \\beta = \\log_3 \\beta - \\left(-\\dfrac{1}{2}\\log_3 \\beta\\right) = \\dfrac{3}{2}\\log_3 \\beta \\end{aligned}$$ 이다. $\\overline{\\mathrm{BA}} : \\overline{\\mathrm{DE}} = 2 : 1$에서 $\\overline{\\mathrm{BA}} = 2\\overline{\\mathrm{DE}}$이므로 $$-\\dfrac{3}{2}\\log_3 \\alpha = 2 \\times \\dfrac{3}{2}\\log_3 \\beta \\implies \\log_3 \\alpha^{-1} = \\log_3 \\beta^2 \\implies \\alpha = \\dfrac{1}{\\beta^2} \\quad \\cdots\\cdots;\\text{㉠}$$ 한편 $\\mathrm{C}(\\alpha, 0)$, $\\mathrm{F}(\\beta, 0)$에서 $\\overline{\\mathrm{OC}} : \\overline{\\mathrm{CF}} = 1 : 26$이므로 $$\\alpha : (\\beta - \\alpha) = 1 : 26 \\implies \\beta - \\alpha = 26\\alpha \\implies \\beta = 27\\alpha \\quad \\cdots\\cdots;\\text{㉡}$$ ㉠을 ㉡에 대입하면 $$\\beta = \\dfrac{27}{\\beta^2} \\implies \\beta^3 = 27 \\implies \\beta = 3, \\quad \\alpha = \\dfrac{1}{9}$$ 따라서 $$18\\alpha\\beta = 18 \\times \\dfrac{1}{9} \\times 3 = 6$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        3.6
      ],
      "yRange": [
        -2.4,
        1.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x)/ln(3)",
          "domain": [
            0.09,
            3.4
          ],
          "style": "solid",
          "label": "y=log_3 x"
        },
        {
          "expr": "-0.5*ln(x)/ln(3)",
          "domain": [
            0.09,
            3.4
          ],
          "style": "solid",
          "label": "y=log_(1/9) x"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 0.25,
          "style": "solid",
          "label": "x=alpha"
        },
        {
          "type": "vertical",
          "x": 3,
          "style": "solid",
          "label": "x=beta"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 0,
          "style": "filled",
          "label": "1"
        },
        {
          "x": 0.25,
          "y": -1.26,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 0.25,
          "y": 0.63,
          "style": "filled",
          "label": "B"
        },
        {
          "x": 0.25,
          "y": 0,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 3,
          "y": 1,
          "style": "filled",
          "label": "D"
        },
        {
          "x": 3,
          "y": -0.5,
          "style": "filled",
          "label": "E"
        },
        {
          "x": 3,
          "y": 0,
          "style": "filled",
          "label": "F"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점 A~F 좌표를 밑 3인 로그로 나타내어 alpha=1/beta^2과 beta=27*alpha를 연립하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1보다 작은 구간과 큰 구간에서 두 로그함수 교점 사이의 세로 길이 비와 가로 선분 비를 연립하는 3단계 서술형 문항이다.",
    "primaryMethod": "BA=(-3/2)log_3(alpha), DE=(3/2)log_3(beta)에서 BA=2*DE로 alpha=1/beta^2을 얻고 OC:CF=1:26에서 beta=27*alpha와 연립해 alpha=1/9, beta=3, 18*alpha*beta=6을 구한다.",
    "decisiveStep": "0<alpha<1에서 log_3(alpha)<0이므로 BA = (-1/2)log_3(alpha) - log_3(alpha) = (-3/2)log_3(alpha)로 부호를 정확히 처리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 17,
    "sourceQid": "P102-Q01",
    "sourceLocation": "P102 #01",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "다음 중 함수 $y = \\log_4(-x + 3) - 2$에 대한 설명으로 옳은 것은?",
    "choices": [
      "그래프의 점근선은 직선 $x = 3$이다.",
      "정의역은 ${x \\mid x > 3}$이다.",
      "치역은 ${y \\mid y > -2}$이다.",
      "그래프는 점 $(2, 0)$을 지난다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "①",
    "solution": "함수 $y = \\log_4(-x + 3) - 2 = \\log_4{-(x - 3)} - 2$에 대하여:\n\n\n* 진수가 $0$이 되는 직선 $-x + 3 = 0$, 즉 $x = 3$이 그래프의 점근선이다. (참)\n* 진수의 조건에서 $-x + 3 > 0 \\implies x < 3$이므로 정의역은 ${x \\mid x < 3}$이다. (거짓)\n* 치역은 실수 전체의 집합이다. (거짓)\n* $x = 2$일 때 $y = \\log_4(-2 + 3) - 2 = \\log_4 1 - 2 = -2$이므로 그래프는 점 $(2, -2)$를 지난다. (거짓)\n* 함수 $y = \\log_4 x$의 그래프를 $y$축에 대하여 대칭이동한 후 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행·대칭이동된 로그함수의 정의역·치역·점근선·증감을 판별하는 선지 선택형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        4.2
      ],
      "yRange": [
        -3.5,
        1.5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(-x + 3)/ln(4) - 2",
          "domain": [
            -2.8,
            2.92
          ],
          "style": "solid",
          "label": "y=log_4(-x+3)-2"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": 3,
          "style": "dashed",
          "label": "x=3"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": -2,
          "style": "filled",
          "label": "(2, -2)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y축 대칭 및 평행이동된 로그함수의 정의역, 점근선, 지나는 점, 증감을 판별하는 2단계 기본 문항이다.",
    "primaryMethod": "함수 y=log_4(-x+3)-2의 정의역(x<3), 치역(실수 전체), 지나는 점 (2, -2), 점근선 x=3, 감소 성질을 확인해 옳은 선지를 고른다.",
    "decisiveStep": "진수 -x+3=0이 되는 직선 x=3이 점근선이고 -x+3>0에서 정의역이 x<3임을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 18,
    "sourceQid": "P102-Q02",
    "sourceLocation": "P102 #02",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "직선 $y = ax + b$가 다음 조건을 만족한다. 직선은 오른쪽 아래로 향하고 $y$절편은 $1$보다 크다. 이때 함수 $y = \\log_b(ax)$의 그래프에 대한 설명으로 옳은 것은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "정의역은 ${x \\mid x < 0}$이고, 점 $\\left(\\dfrac{1}{a}, 0\\right)$을 지나며 $x$의 값이 증가할 때 $y$의 값도 증가한다.",
      "정의역은 ${x \\mid x > 0}$이고, 점 $\\left(-\\dfrac{1}{a}, 0\\right)$을 지나며 $x$의 값이 증가할 때 $y$의 값은 감소한다.",
      "정의역은 ${x \\mid x > 0}$이고, 점 $\\left(-\\dfrac{1}{a}, 0\\right)$을 지나며 $x$의 값이 증가할 때 $y$의 값도 증가한다.",
      "정의역은 실수 전체의 집합이고, 점 $(0, 1)$을 지나며 $x$의 값이 증가할 때 $y$의 값은 감소한다.",
      "정의역은 ${x \\mid x < 0}$이고, 점 $\\left(\\dfrac{1}{a}, 0\\right)$을 지나며 $x$의 값이 증가할 때 $y$의 값은 감소한다."
    ],
    "answer": "⑤",
    "solution": "주어진 직선 $y = ax + b$의 그래프에서 직선의 기울기는 음수이고 $y$절편은 $1$보다 크므로 $$a < 0, \\quad b > 1$$ 이다. 따라서 함수 $y = \\log_b(ax)$에 대하여:\n\n\n* 진수의 조건에서 $ax > 0$이고 $a < 0$이므로 $x < 0$, 즉 정의역은 ${x \\mid x < 0}$이다.\n* $ax = 1$, 즉 $x = \\dfrac{1}{a} < 0$일 때 $y = \\log_b 1 = 0$이므로 점 $\\left(\\dfrac{1}{a}, 0\\right)$을 지난다.\n* 밑이 $b > 1$이고 $a < 0$이므로 함수 $y = \\log_b(-ax)$ ($x > 0$에서 증가)의 그래프를 $y$축에 대하여 대칭이동한 것과 같아 $x < 0$에서 $x$의 값이 증가할 때 $y$의 값은 감소한다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.2,
        3.2
      ],
      "yRange": [
        -1,
        2.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "-0.8*x + 1.8",
          "domain": [
            -0.8,
            2.8
          ],
          "style": "solid",
          "label": "y=ax+b"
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
        -3.5,
        1.2
      ],
      "yRange": [
        -2.2,
        2.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(-0.8*x)/ln(1.8)",
          "domain": [
            -3.2,
            -0.15
          ],
          "style": "solid",
          "label": "y=log_b(ax)"
        }
      ],
      "points": [
        {
          "x": -1.25,
          "y": 0,
          "style": "filled",
          "label": "(1/a, 0)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 그래프에서 계수 a<0, b>1의 범위를 읽어 로그함수의 정의역과 증감 개형을 추론하는 2단계 문항이다.",
    "primaryMethod": "직선 y=ax+b의 기울기 a<0과 y절편 b>1을 판독해 y=log_b(ax)의 정의역이 x<0이고 점 (1/a, 0)을 지나며 감소하는 개형임을 판별한다.",
    "decisiveStep": "직선의 그래프에서 a<0, b>1을 읽어 진수 조건 ax>0으로부터 정의역이 x<0(y축 왼쪽)임을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 19,
    "sourceQid": "P102-Q03",
    "sourceLocation": "P102 #03",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "보기에서 함수 $y = \\log_3 x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 있는 그래프의 식의 개수는?\n\n\n[보기] ㄱ. $y = \\log_3(x - 2)$ ㄴ. $y = \\log_3 x^2$ ㄷ. $y = \\log_3 9x$ ㄹ. $y = 3^{2x} - 1$ ㅁ. $y = \\log_3 \\dfrac{1}{x}$ ㅂ. $y = \\left(\\dfrac{1}{3}\\right)^{x-2}$",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "각 식을 변형하여 확인하면:\n\n\n* ㄱ. $y = \\log_3(x - 2)$의 그래프는 함수 $y = \\log_3 x$의 그래프를 $x$축의 방향으로 $2$만큼 평행이동한 것이다. (가능)\n* ㄴ. $y = \\log_3 x^2 = 2\\log_3 x$ ($x > 0$일 때)이므로 로그 앞의 계수가 $\\pm 1$이 아니어서 평행이동 또는 대칭이동하여 겹칠 수 없다. (불가)\n* ㄷ. $y = \\log_3 9x = \\log_3 x + 2$이므로 함수 $y = \\log_3 x$의 그래프를 $y$축의 방향으로 $2$만큼 평행이동한 것이다. (가능)\n* ㄹ. $y = 3^{2x} - 1 = 9^x - 1$이므로 밑이 $9$인 지수함수여서 밑이 $3$인 로그함수와 평행·대칭이동으로 겹칠 수 없다. (불가)\n* ㅁ. $y = \\log_3 \\dfrac{1}{x} = -\\log_3 x$이므로 함수 $y = \\log_3 x$의 그래프를 $x$축에 대하여 대칭이동한 것이다. (가능)\n* ㅂ. $y = \\left(\\dfrac{1}{3}\\right)^{x-2} = 3^{-(x-2)}$이므로 함수 $y = \\log_3 x$의 그래프를 직선 $y = x$에 대하여 대칭이동($y = 3^x$)한 후 $y$축에 대하여 대칭이동($y = 3^{-x}$)하고, $x$축의 방향으로 $2$만큼 평행이동한 것이다. (가능)\n\n\n따라서 겹칠 수 있는 그래프의 식은 ㄱ, ㄷ, ㅁ, ㅂ의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "보기의 6개 함수 중 평행·대칭이동으로 겹칠 수 있는 개수를 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 성질과 역함수(y=x 대칭) 관계를 이용해 각 식을 판별하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 평행·대칭이동뿐만 아니라 직선 y=x 대칭(역함수인 지수함수)까지 포함해 겹침 여부를 판정하는 3단계 문항이다.",
    "primaryMethod": "y=log_3 x의 평행·대칭이동(y=x 대칭인 지수함수 포함) 가능 여부를 판정해 ㄱ, ㄷ, ㅁ, ㅂ의 4개를 고른다.",
    "decisiveStep": "ㅂ의 y=(1/3)^(x-2)=3^(-(x-2))가 y=log_3 x를 직선 y=x와 y축에 대칭이동한 뒤 평행이동한 것임을 포착하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  },
  {
    "id": 20,
    "sourceQid": "P102-Q04",
    "sourceLocation": "P102 #04",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "집합 $A = {(x, y) \\mid y = \\log_a x, x > 0, y\\text{는 실수}}$에 대하여 $(p, q) \\in A$일 때, 보기에서 항상 집합 $A$의 원소인 것만을 있는 대로 고른 것은? (단, $a > 0$, $a \\ne 1$)\n\n\n[보기] ㄱ. $\\left(a^2 p, q + 2\\right)$ ㄴ. $\\left(p^5, 5q\\right)$ ㄷ. $\\left(\\dfrac{p}{a}, q - 1\\right)$ ㄹ. $\\left(\\dfrac{1}{p}, \\dfrac{1}{q}\\right)$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "$(p, q) \\in A$이므로 $p > 0$이고 $$q = \\log_a p$$ 이다.\n\n\n* ㄱ. $\\log_a\\left(a^2 p\\right) = \\log_a a^2 + \\log_a p = 2 + q = q + 2$이므로 $\\left(a^2 p, q + 2\\right) \\in A$이다. (참)\n* ㄴ. $\\log_a p^5 = 5\\log_a p = 5q$이므로 $\\left(p^5, 5q\\right) \\in A$이다. (참)\n* ㄷ. $\\log_a \\dfrac{p}{a} = \\log_a p - \\log_a a = q - 1$이므로 $\\left(\\dfrac{p}{a}, q - 1\\right) \\in A$이다. (참)\n* ㄹ. $\\log_a \\dfrac{1}{p} = \\log_a p^{-1} = -\\log_a p = -q \\ne \\dfrac{1}{q}$이므로 $\\left(\\dfrac{1}{p}, \\dfrac{1}{q}\\right) \\notin A$이다. (거짓)\n\n\n따라서 항상 집합 $A$의 원소인 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 그래프 위의 점 집합의 원소 여부를 로그의 성질로 판별하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "q = log_a p로부터 각 순서쌍의 x좌표를 log_a에 대입해 y좌표와 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 그래프를 나타내는 집합 조건을 등식 q=log_a p로 바꾸어 로그의 연산 성질을 확인하는 2단계 문항이다.",
    "primaryMethod": "(p, q) in A에서 q=log_a p임을 이용해 log_a(a^2*p)=q+2, log_a(p^5)=5q, log_a(p/a)=q-1, log_a(1/p)=-q를 확인해 ㄱ, ㄴ, ㄷ을 고른다.",
    "decisiveStep": "(p, q) in A를 등식 q = log_a p로 번역하고 각 보기의 첫째 성분에 밑이 a인 로그를 취해 둘째 성분과 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-087"
  },
  {
    "id": 21,
    "sourceQid": "P102-Q05",
    "sourceLocation": "P102 #05",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOGARITHMIC_FUNCTION"
    ],
    "content": "함수 $y = \\log_2(x + a) + b$의 그래프가 다음 조건을 만족한다. 점근선은 $x=-4$이고 점 $(0,5)$를 지난다. 이때 상수 $a$, $b$에 대하여 $a + b$의 값은?",
    "choices": [
      "$5$",
      "$7$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "주어진 그래프에서 점근선은 직선 $x = -4$이고, 함수 $y = \\log_2(x + a) + b$의 그래프의 점근선은 직선 $x = -a$이므로 $$-a = -4 \\implies a = 4$$ 이다. 따라서 $y = \\log_2(x + 4) + b$의 그래프가 점 $(0, 5)$를 지나므로 $$5 = \\log_2 4 + b = 2 + b \\implies b = 3$$ 그러므로 $$a + b = 4 + 3 = 7$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -5,
        4.5
      ],
      "yRange": [
        -1.5,
        6.8
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "ln(x + 4)/ln(2) + 3",
          "domain": [
            -3.88,
            4
          ],
          "style": "solid",
          "label": "y=log_2(x+a)+b"
        }
      ],
      "lines": [
        {
          "type": "vertical",
          "x": -4,
          "style": "dashed",
          "label": "-4"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 5,
          "style": "filled",
          "label": "5"
        },
        {
          "x": -4,
          "y": 0,
          "style": "filled",
          "label": "-4"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 점근선 x=-4와 y절편 (0, 5)를 읽어 a=4, b=3을 구하는 대수 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 점근선과 y절편을 읽어 평행이동한 로그함수의 미정계수를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "그래프의 점근선 x=-4에서 a=4를 구하고 y절편 (0, 5)를 대입해 5=log_2 4+b에서 b=3, a+b=7을 얻는다.",
    "decisiveStep": "그래프의 점근선 x=-4로부터 진수 x+a=0이 되는 a=4를 먼저 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-088"
  }
];
