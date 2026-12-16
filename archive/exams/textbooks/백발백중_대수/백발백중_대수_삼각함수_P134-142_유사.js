window.examTitle = "백발백중 대수(상) 삼각함수 P134-142 유사 22문항";
window.examDisplayTitle = "백발백중 대수(상) 삼각함수 (P134~142) 1:1 유사문항 22제";
window.examMeta = {
  "stem": "백발백중_대수_삼각함수_P134-142_유사",
  "sourceType": "TEXTBOOK",
  "generationMode": "STRICT_VARIANT",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P134-142",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 22,
  "generatedAt": "2026-12-02"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P134-Q1",
    "sourceLocation": "P134 #1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴",
      "호도법"
    ],
    "content": "선분 $\\mathrm{AB}$를 지름으로 하는 반원의 호 $\\mathrm{AB}$ 위에 점 $\\mathrm{C}$가 있다. 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{O}$라 할 때, 호 $\\mathrm{AC}$의 길이가 $2\\pi$이고 부채꼴 $\\mathrm{OBC}$의 넓이가 $24\\pi$이다. 선분 $\\mathrm{OA}$의 길이를 구하시오. (단, 점 $\\mathrm{C}$는 점 $\\mathrm{A}$도 아니고 점 $\\mathrm{B}$도 아니다.)",
    "choices": [],
    "answer": "$8$",
    "solution": "$\\overline{\\mathrm{OA}} = r$ ($r > 0$), $\\angle\\mathrm{COA} = \\theta$ ($0 < \\theta < \\pi$)라 하면 호 $\\mathrm{AC}$의 길이가 $2\\pi$이므로\n$$2\\pi = r\\theta \\implies \\theta = \\dfrac{2\\pi}{r}$$\n부채꼴 $\\mathrm{OBC}$의 중심각의 크기는 $\\pi - \\theta$이고, 넓이가 $24\\pi$이므로\n$$24\\pi = \\dfrac{1}{2}r^2(\\pi - \\theta) = \\dfrac{1}{2}r^2\\left(\\pi - \\dfrac{2\\pi}{r}\\right) = \\dfrac{1}{2}r^2\\pi\\left(1 - \\dfrac{2}{r}\\right)$$\n양변을 $\\pi$로 나누고 $2$를 곱하면\n$$48 = r^2 - 2r \\implies r^2 - 2r - 48 = 0 \\implies (r + 6)(r - 8) = 0$$\n따라서 $r > 0$이므로 $r = 8$, 즉 $\\overline{\\mathrm{OA}} = 8$이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-4"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "4"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "-14",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "14",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "A",
        "B",
        "C"
      ],
      "displaySegments": [
        {
          "id": "AB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "OC",
          "refs": [
            "O",
            "C"
          ]
        }
      ],
      "planeMarks": {
        "arcs": [
          {
            "id": "semiAB",
            "center": "O",
            "from": "B",
            "to": "A"
          }
        ]
      },
      "caption": "반원 AB의 호 위의 점 C와 중점 O"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "호의 길이 rθ=2π와 부채꼴 넓이 (1/2)r^2(π-θ)=24π를 연립해 이차방정식 r^2-2r-48=0을 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호 AC의 길이 2π와 부채꼴 OBC의 넓이 24π를 연립해 반지름 r에 대한 이차방정식을 푸는 2단계 서답형 문항이다.",
    "primaryMethod": "θ=2π/r를 (1/2)r^2(π-θ)=24π에 대입해 r^2-2r-48=0을 얻고 r>0에서 r=8을 구한다.",
    "decisiveStep": "두 부채꼴의 중심각 합이 π임을 이용해 ∠COB=π-2π/r로 넓이 식에 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 2,
    "sourceQid": "P134-Q2",
    "sourceLocation": "P134 #2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "부채꼴",
      "넓이이등분"
    ],
    "content": "중심각의 크기가 $\\dfrac{\\pi}{6}$인 부채꼴 $\\mathrm{AOB}$에서 선분 $\\mathrm{AC}$가 부채꼴 $\\mathrm{AOB}$의 넓이를 이등분하고 $\\overline{\\mathrm{OC}} = \\dfrac{2\\pi}{3}$일 때, 부채꼴 $\\mathrm{AOB}$의 반지름의 길이는?",
    "choices": [
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\pi + 1$",
      "$\\dfrac{9}{2}$"
    ],
    "answer": "③",
    "solution": "$\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OB}} = r$ ($r > 0$)이라 하면 부채꼴 $\\mathrm{AOB}$의 넓이는\n$$\\dfrac{1}{2} \\times r^2 \\times \\dfrac{\\pi}{6} = \\dfrac{\\pi}{12}r^2$$\n점 $\\mathrm{A}$에서 선분 $\\mathrm{OB}$에 내린 수선의 발을 $\\mathrm{H}$라 하면 직각삼각형 $\\mathrm{AOH}$에서 $\\overline{\\mathrm{AH}} = \\overline{\\mathrm{OA}}\\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2}r$이므로\n$$\\triangle\\mathrm{AOC} = \\dfrac{1}{2} \\times \\overline{\\mathrm{OC}} \\times \\overline{\\mathrm{AH}} = \\dfrac{1}{2} \\times \\dfrac{2\\pi}{3} \\times \\dfrac{1}{2}r = \\dfrac{\\pi}{6}r$$\n이때 선분 $\\mathrm{AC}$가 부채꼴 $\\mathrm{AOB}$의 넓이를 이등분하므로 $(\\text{부채꼴 }\\mathrm{AOB}\\text{의 넓이}) = 2\\triangle\\mathrm{AOC}$에서\n$$\\dfrac{\\pi}{12}r^2 = 2 \\times \\dfrac{\\pi}{6}r \\implies r^2 = 4r \\implies r(r - 4) = 0$$\n$r > 0$이므로 부채꼴 $\\mathrm{AOB}$의 반지름의 길이는 $4$이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "nodes": [
          {
            "id": "O",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "4"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "17",
                  "denominator": "5"
                },
                {
                  "kind": "integer",
                  "value": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "rational",
                  "numerator": "21",
                  "denominator": "10"
                },
                {
                  "kind": "integer",
                  "value": "0"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "displayPoints": [
        "O",
        "A",
        "B",
        "C"
      ],
      "displaySegments": [
        {
          "id": "OA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "OB",
          "refs": [
            "O",
            "B"
          ]
        },
        {
          "id": "AC",
          "refs": [
            "A",
            "C"
          ]
        }
      ],
      "planeMarks": {
        "arcs": [
          {
            "id": "arcAB",
            "center": "O",
            "from": "B",
            "to": "A"
          }
        ],
        "angles": [
          {
            "id": "angAOB",
            "vertex": "O",
            "from": "B",
            "to": "A",
            "label": "π/6"
          }
        ]
      },
      "caption": "부채꼴 AOB의 넓이를 이등분하는 선분 AC"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수선 AH=r/2로 △AOC의 넓이를 구하고 부채꼴 AOB 넓이 등식 (π/12)r^2=(π/3)r를 푸는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 AOB 넓이를 선분 AC가 이등분하는 조건을 (π/12)r^2 = 2×△AOC로 세워 r=4를 구하는 2단계 문항이다.",
    "primaryMethod": "높이 AH=r/2로 △AOC=(π/6)r를 구하고 (π/12)r^2=(π/3)r에서 r=4를 구한다.",
    "decisiveStep": "부채꼴 넓이를 선분 AC가 이등분하므로 부채꼴 AOB 넓이가 △AOC 넓이의 2배임을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
    "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
    "rpmPrimaryRecordId": "H2-M1-RPM-096"
  },
  {
    "id": 3,
    "sourceQid": "P135-Q3",
    "sourceLocation": "P135 #3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "서답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수정의",
      "대칭이동"
    ],
    "content": "좌표평면에서 제$1$사분면에 점 $\\mathrm{P}$가 있다. 점 $\\mathrm{P}$를 직선 $y = x$에 대하여 대칭이동한 점을 $\\mathrm{Q}$라 하고, 점 $\\mathrm{Q}$를 원점에 대하여 대칭이동한 점을 $\\mathrm{R}$이라 할 때, 세 동경 $\\mathrm{OP}$, $\\mathrm{OQ}$, $\\mathrm{OR}$가 나타내는 각을 각각 $\\alpha$, $\\beta$, $\\gamma$라 하자. $\\sin\\alpha = \\dfrac{1}{4}$일 때, $16(\\sin^2\\beta + \\tan^2\\gamma)$의 값을 구하시오. (단, $\\mathrm{O}$는 원점이고, 시초선은 $x$축의 양의 방향이다.)",
    "choices": [],
    "answer": "$255$",
    "solution": "$\\sin\\alpha = \\dfrac{1}{4}$이므로 점 $\\mathrm{P}$를 중심이 원점이고 반지름의 길이가 $4$인 원 $x^2 + y^2 = 4^2$ 위의 점으로 생각하면 점 $\\mathrm{P}$의 $y$좌표는 $1$이다.\n$x^2 + 1^2 = 16$에서 $x^2 = 15$이고, 점 $\\mathrm{P}$는 제$1$사분면 위의 점이므로 $x = \\sqrt{15}$, 즉 $\\mathrm{P}(\\sqrt{15},\\, 1)$이다.\n점 $\\mathrm{Q}$는 점 $\\mathrm{P}$를 직선 $y = x$에 대하여 대칭이동한 점이므로 $\\mathrm{Q}(1,\\, \\sqrt{15})$이고,\n점 $\\mathrm{R}$은 점 $\\mathrm{Q}$를 원점에 대하여 대칭이동한 점이므로 $\\mathrm{R}(-1,\\, -\\sqrt{15})$이다.\n세 점 $\\mathrm{P}$, $\\mathrm{Q}$, $\\mathrm{R}$은 모두 원 $x^2 + y^2 = 4^2$ 위의 점이므로\n$$\\sin\\beta = \\dfrac{\\sqrt{15}}{4}, \\qquad \\tan\\gamma = \\dfrac{-\\sqrt{15}}{-1} = \\sqrt{15}$$\n따라서\n$$16(\\sin^2\\beta + \\tan^2\\gamma) = 16\\left\\{\\left(\\dfrac{\\sqrt{15}}{4}\\right)^2 + (\\sqrt{15})^2\\right\\} = 16\\left(\\dfrac{15}{16} + 15\\right) = 15 + 240 = 255$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표평면 위 점의 대칭이동과 삼각함수의 정의로 값을 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반지름 4인 원 위의 점 P(√15, 1)에서 대칭점 Q(1, √15), R(-1, -√15)의 좌표를 구해 대입하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sinα=1/4로부터 원 x^2+y^2=16 위 점 P(√15, 1)을 잡고 y=x 대칭·원점 대칭 이동한 Q, R의 삼각함수를 구하는 3단계 서답형 문항이다.",
    "primaryMethod": "P(√15,1)에서 Q(1,√15), R(-1,-√15)를 구해 sinβ=√15/4, tanγ=√15로부터 16(15/16+15)=255를 구한다.",
    "decisiveStep": "반지름 4인 원 위의 점 P(√15, 1)로 좌표를 구체화해 대칭점 Q, R의 좌표를 바로 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 4,
    "sourceQid": "P135-Q4",
    "sourceLocation": "P135 #4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수정의",
      "대칭이동"
    ],
    "content": "좌표평면에서 제$4$사분면에 점 $\\mathrm{P}$가 있다. 점 $\\mathrm{P}$를 원점에 대하여 대칭이동한 점을 $\\mathrm{Q}$라 하고, 점 $\\mathrm{Q}$를 $y$축에 대하여 대칭이동한 점을 $\\mathrm{R}$이라 할 때, 세 동경 $\\mathrm{OP}$, $\\mathrm{OQ}$, $\\mathrm{OR}$가 나타내는 각의 크기를 각각 $\\alpha$, $\\beta$, $\\gamma$라 하자. $\\cos\\alpha = \\dfrac{5}{13}$일 때, $\\sin\\alpha + \\cos\\beta + \\tan\\gamma$의 값은? (단, $\\mathrm{O}$는 원점이고, 시초선은 $x$축의 양의 방향이다.)",
    "choices": [
      "$\\dfrac{47}{65}$",
      "$\\dfrac{53}{65}$",
      "$\\dfrac{59}{65}$",
      "$\\dfrac{63}{65}$",
      "$\\dfrac{71}{65}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos\\alpha = \\dfrac{5}{13}$이므로 점 $\\mathrm{P}$를 중심이 원점이고 반지름의 길이가 $13$인 원 $x^2 + y^2 = 13^2$ 위의 점으로 생각하면 점 $\\mathrm{P}$의 $x$좌표는 $5$이다.\n$5^2 + y^2 = 169$에서 $y^2 = 144$이고, 점 $\\mathrm{P}$는 제$4$사분면 위의 점이므로 $y = -12$, 즉 $\\mathrm{P}(5,\\, -12)$이다.\n점 $\\mathrm{Q}$는 점 $\\mathrm{P}$를 원점에 대하여 대칭이동한 점이므로 $\\mathrm{Q}(-5,\\, 12)$이고,\n점 $\\mathrm{R}$은 점 $\\mathrm{Q}$를 $y$축에 대하여 대칭이동한 점이므로 $\\mathrm{R}(5,\\, 12)$이다.\n세 점 $\\mathrm{P}$, $\\mathrm{Q}$, $\\mathrm{R}$은 모두 원 $x^2 + y^2 = 13^2$ 위의 점이므로\n$$\\sin\\alpha = -\\dfrac{12}{13}, \\qquad \\cos\\beta = -\\dfrac{5}{13}, \\qquad \\tan\\gamma = \\dfrac{12}{5}$$\n따라서\n$$\\sin\\alpha + \\cos\\beta + \\tan\\gamma = -\\dfrac{12}{13} + \\left(-\\dfrac{5}{13}\\right) + \\dfrac{12}{5} = -\\dfrac{17}{13} + \\dfrac{12}{5} = \\dfrac{71}{65}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제4사분면 점 P의 대칭이동 점 Q, R에 대한 삼각함수 값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원 x^2+y^2=169 위 점 P(5,-12)에서 Q(-5,12), R(5,12)를 구해 삼각함수 값을 합하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 점 P(5,-12)를 원점 및 y축 대칭이동해 얻은 Q, R의 삼각함수 합을 계산하는 2단계 문항이다.",
    "primaryMethod": "P(5,-12), Q(-5,12), R(5,12)에서 sinα=-12/13, cosβ=-5/13, tanγ=12/5를 구해 합 71/65를 계산한다.",
    "decisiveStep": "cosα=5/13과 제4사분면 조건으로부터 P의 좌표를 (5, -12)로 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 5,
    "sourceQid": "P136-Q5",
    "sourceLocation": "P136 #5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수정의",
      "무리함수"
    ],
    "content": "좌표평면에서 곡선 $y = \\sqrt{2x}$ ($x > 0$) 위의 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 하자. $\\cos^2\\theta - 3\\sin^2\\theta = -2$일 때, 선분 $\\mathrm{OP}$의 길이는? (단, $\\mathrm{O}$는 원점이고, $x$축의 양의 방향을 시초선으로 한다.)",
    "choices": [
      "$\\dfrac{4}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{5}{3}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{P}$의 좌표를 $(a,\\, \\sqrt{2a})$ ($a > 0$)라 하면\n$$\\overline{\\mathrm{OP}} = \\sqrt{a^2 + (\\sqrt{2a})^2} = \\sqrt{a^2 + 2a}$$\n이므로\n$$\\sin\\theta = \\dfrac{\\sqrt{2a}}{\\sqrt{a^2 + 2a}}, \\qquad \\cos\\theta = \\dfrac{a}{\\sqrt{a^2 + 2a}}$$\n이것을 $\\cos^2\\theta - 3\\sin^2\\theta = -2$에 대입하면\n$$\\left(\\dfrac{a}{\\sqrt{a^2 + 2a}}\\right)^2 - 3\\left(\\dfrac{\\sqrt{2a}}{\\sqrt{a^2 + 2a}}\\right)^2 = -2$$\n$$\\dfrac{a^2}{a^2 + 2a} - \\dfrac{6a}{a^2 + 2a} = -2 \\implies a^2 - 6a = -2a^2 - 4a$$\n$$3a^2 - 2a = 0 \\implies a(3a - 2) = 0 \\implies a = \\dfrac{2}{3} \\quad (\\because a > 0)$$\n따라서 $\\overline{\\mathrm{OP}} = \\sqrt{\\left(\\dfrac{2}{3}\\right)^2 + 2 \\times \\dfrac{2}{3}} = \\sqrt{\\dfrac{4}{9} + \\dfrac{12}{9}} = \\sqrt{\\dfrac{16}{9}} = \\dfrac{4}{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곡선 y=√(2x) 위 점 P에 대해 삼각함수의 정의로 선분 OP 길이를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "P(a, √(2a))에서 cosθ, sinθ를 a로 표현해 방정식을 풀어 a=2/3을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 y=√(2x) 위 점 P(a, √(2a))의 삼각함수를 등식 cos^2θ-3sin^2θ=-2에 대입해 a=2/3과 OP=4/3을 구하는 3단계 문항이다.",
    "primaryMethod": "P(a,√(2a))에서 (a^2-6a)/(a^2+2a)=-2를 풀어 a=2/3을 얻고 OP=√(a^2+2a)=4/3을 구한다.",
    "decisiveStep": "곡선 위 점 P를 (a, √(2a))로 두고 sinθ, cosθ를 모두 a의 식으로 표현해 대입하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 6,
    "sourceQid": "P136-Q6",
    "sourceLocation": "P136 #6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "삼각함수정의",
      "이차함수"
    ],
    "content": "좌표평면에서 곡선 $y = x^2$ ($x > 0$) 위의 점 $\\mathrm{P}$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 하자. $\\sin^2\\theta - 9\\cos^2\\theta = 0$일 때, 선분 $\\mathrm{OP}$의 길이는? (단, $\\mathrm{O}$는 원점이고, $x$축의 양의 방향을 시초선으로 한다.)",
    "choices": [
      "$\\sqrt{10}$",
      "$2\\sqrt{10}$",
      "$3\\sqrt{10}$",
      "$4\\sqrt{10}$",
      "$9$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{P}(a,\\, a^2)$ ($a > 0$)에 대하여 $\\overline{\\mathrm{OP}} = \\sqrt{a^2 + a^4} = a\\sqrt{1 + a^2}$이므로\n$$\\sin\\theta = \\dfrac{a^2}{a\\sqrt{1 + a^2}} = \\dfrac{a}{\\sqrt{1 + a^2}}, \\qquad \\cos\\theta = \\dfrac{a}{a\\sqrt{1 + a^2}} = \\dfrac{1}{\\sqrt{1 + a^2}}$$\n이것을 $\\sin^2\\theta - 9\\cos^2\\theta = 0$에 대입하면\n$$\\dfrac{a^2}{1 + a^2} - \\dfrac{9}{1 + a^2} = 0 \\implies a^2 = 9 \\implies a = 3 \\quad (\\because a > 0)$$\n따라서 $\\overline{\\mathrm{OP}} = 3\\sqrt{1 + 3^2} = 3\\sqrt{10}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 곡선 y=x^2 위 점 P의 삼각함수 조건으로 OP 길이를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "P(a, a^2)에서 sinθ, cosθ를 a로 나타내어 a^2=9를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 y=x^2 위 점 P(a, a^2)의 sinθ, cosθ를 등식 sin^2θ-9cos^2θ=0에 대입해 a=3과 OP=3√10을 구하는 2단계 문항이다.",
    "primaryMethod": "P(a,a^2)에서 (a^2-9)/(1+a^2)=0으로부터 a=3을 구하고 OP=3√(1+9)=3√10을 계산한다.",
    "decisiveStep": "P(a, a^2)의 거리 OP=a√(1+a^2)을 이용해 분모를 통일한 뒤 a^2=9를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
    "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
    "rpmPrimaryRecordId": "H2-M1-RPM-098"
  },
  {
    "id": 7,
    "sourceQid": "P140-Q01",
    "sourceLocation": "P140 #01",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "평행이동"
    ],
    "content": "함수 $y = 3\\sin(2x - 4) + 5$의 그래프는 함수 $y = 3\\sin 2x$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 것이다. $m + n$의 값은? (단, $0 < m < \\pi$)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$y = 3\\sin(2x - 4) + 5 = 3\\sin\\{2(x - 2)\\} + 5$이므로 함수 $y = 3\\sin(2x - 4) + 5$의 그래프는 함수 $y = 3\\sin 2x$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $5$만큼 평행이동한 것이다.\n따라서 $m = 2$, $n = 5$이므로 $m + n = 2 + 5 = 7$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 식을 변형해 평행이동량 m, n을 읽어내는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2x-4=2(x-2)로 x의 계수를 묶어 m=2, n=5를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=3sin(2x-4)+5를 2(x-2)로 묶어 x축·y축 평행이동량을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "y=3sin{2(x-2)}+5에서 m=2, n=5를 구해 m+n=7을 계산한다.",
    "decisiveStep": "x의 계수 2로 2x-4를 묶어 x축 방향 평행이동량이 4가 아니라 2임을 정확히 읽는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 8,
    "sourceQid": "P140-Q02",
    "sourceLocation": "P140 #02",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "탄젠트"
    ],
    "content": "다음 중 함수 $y = 2\\tan\\left(3x + \\dfrac{\\pi}{2}\\right) - 3$에 대한 설명으로 옳은 것은?",
    "choices": [
      "주기는 $\\pi$이다.",
      "그래프의 점근선의 방정식은 $x = n\\pi + \\dfrac{\\pi}{6}$ ($n$은 정수)이다.",
      "그래프는 함수 $y = 2\\tan 3x$의 그래프를 $x$축의 방향으로 $-\\dfrac{\\pi}{6}$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 것이다.",
      "그래프는 점 $\\left(-\\dfrac{\\pi}{6},\\, 0\\right)$을 지난다.",
      "정의역은 실수 전체의 집합이다."
    ],
    "answer": "③",
    "solution": "① 주기는 $\\dfrac{\\pi}{3}$이다. (거짓)\n② 그래프의 점근선의 방정식은 $3x + \\dfrac{\\pi}{2} = n\\pi + \\dfrac{\\pi}{2}$ ($n$은 정수)에서 $x = \\dfrac{n}{3}\\pi$ ($n$은 정수)이다. (거짓)\n③ $y = 2\\tan\\left(3x + \\dfrac{\\pi}{2}\\right) - 3 = 2\\tan\\left\\{3\\left(x + \\dfrac{\\pi}{6}\\right)\\right\\} - 3$의 그래프는 함수 $y = 2\\tan 3x$의 그래프를 $x$축의 방향으로 $-\\dfrac{\\pi}{6}$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 것이다. (참)\n④ $x = -\\dfrac{\\pi}{6}$일 때 $y = 2\\tan 0 - 3 = -3$이므로 그래프는 점 $\\left(-\\dfrac{\\pi}{6},\\, -3\\right)$을 지난다. (거짓)\n⑤ 정의역은 $\\left\\{x \\;\\middle|\\; x \\ne \\dfrac{n}{3}\\pi\\,(n\\text{은 정수})\\text{인 모든 실수}\\right\\}$이다. (거짓)\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 주기, 점근선, 평행이동, 지나는 점, 정의역을 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수의 주기와 점근선 공식, 평행이동 변형을 차례로 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트함수 y=2tan(3x+π/2)-3의 주기, 점근선, 정의역, 대입점, 평행이동을 모두 판별하는 2단계 문항이다.",
    "primaryMethod": "3x+π/2=3(x+π/6)으로 변형해 x축 -π/6, y축 -3 평행이동을 확인하고 ③을 고른다.",
    "decisiveStep": "점근선 3x+π/2=nπ+π/2에서 x=nπ/3을 구하고 3으로 묶어 평행이동량 -π/6을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 9,
    "sourceQid": "P140-Q03",
    "sourceLocation": "P140 #03",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "주기"
    ],
    "content": "함수 $y = -\\dfrac{1}{3}\\sin\\left(\\dfrac{\\pi}{4}x - \\pi\\right) + 4$의 최댓값을 $M$, 최솟값을 $m$, 주기를 $p$라 할 때, $M + m + p$의 값은?",
    "choices": [
      "$16$",
      "$12$",
      "$14$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "함수 $y = -\\dfrac{1}{3}\\sin\\left(\\dfrac{\\pi}{4}x - \\pi\\right) + 4$의 최댓값은\n$$M = \\left|-\\dfrac{1}{3}\\right| + 4 = \\dfrac{13}{3}$$\n최솟값은\n$$m = -\\left|-\\dfrac{1}{3}\\right| + 4 = \\dfrac{11}{3}$$\n주기는\n$$p = \\dfrac{2\\pi}{\\dfrac{\\pi}{4}} = 8$$\n따라서 $M + m + p = \\dfrac{13}{3} + \\dfrac{11}{3} + 8 = 8 + 8 = 16$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 진폭, 상수항 이동, x 계수로 최댓값·최솟값·주기를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "M=|a|+d, m=-|a|+d, p=2π/|b| 공식을 바로 적용해 합산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인함수의 계수 |-1/3|, +4, π/4로부터 최댓값, 최솟값, 주기를 구해 더하는 1단계 기본 문항이다.",
    "primaryMethod": "M=13/3, m=11/3, p=2π/(π/4)=8을 구해 M+m+p=16을 계산한다.",
    "decisiveStep": "주기를 구할 때 x의 계수 π/4로 2π를 나누어 무리수 π가 약분됨을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 10,
    "sourceQid": "P140-Q04",
    "sourceLocation": "P140 #04",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "양수 $a$, $b$, $c$, $d$에 대하여 함수 $f(x) = a\\sin(bx + c) + d$가 다음 조건을 만족시킬 때, $\\dfrac{ac}{b} + d$의 값은? (단, $0 < c < 2\\pi$)\\n\\n(가) $f\\left(\\dfrac{1}{4}\\right) = 6$\\n(나) 함수 $f(x)$의 최댓값은 $6$, 최솟값은 $2$이다.\\n(다) 모든 실수 $x$에 대하여 $f(x + p) = f(x)$를 만족시키는 양수 $p$의 최솟값은 $3$이다.",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$a > 0$이므로 조건 (나)에서\n$$a + d = 6, \\qquad -a + d = 2$$\n두 식을 연립하여 풀면 $a = 2$, $d = 4$이다.\n조건 (다)에서 함수 $f(x)$의 주기가 $3$이고 $b > 0$이므로\n$$\\dfrac{2\\pi}{b} = 3 \\implies b = \\dfrac{2}{3}\\pi$$\n따라서 $f(x) = 2\\sin\\left(\\dfrac{2}{3}\\pi x + c\\right) + 4$이다.\n조건 (가)에서\n$$f\\left(\\dfrac{1}{4}\\right) = 2\\sin\\left(\\dfrac{2}{3}\\pi \\times \\dfrac{1}{4} + c\\right) + 4 = 6 \\implies \\sin\\left(\\dfrac{\\pi}{6} + c\\right) = 1$$\n$0 < c < 2\\pi$에서 $\\dfrac{\\pi}{6} < \\dfrac{\\pi}{6} + c < \\dfrac{13}{6}\\pi$이므로 $\\dfrac{\\pi}{6} + c = \\dfrac{\\pi}{2} \\implies c = \\dfrac{\\pi}{3}$이다.\n그러므로 $\\dfrac{ac}{b} + d = \\dfrac{2 \\times \\dfrac{\\pi}{3}}{\\dfrac{2}{3}\\pi} + 4 = 1 + 4 = 5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최댓값·최솟값·주기·함숫값 조건으로 사인함수의 미정계수를 결정하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a+d=6, -a+d=2 연립과 주기 2π/b=3, f(1/4)=6 대입으로 계수를 확정하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최대·최소·주기·함숫값 조건을 순차 적용해 미정계수 a, b, c, d를 확정하는 2단계 문항이다.",
    "primaryMethod": "a=2, d=4와 2π/b=3(b=2π/3)을 구한 뒤 f(1/4)=6에서 sin(π/6+c)=1로 c=π/3을 구해 5를 얻는다.",
    "decisiveStep": "양수 p의 최솟값이 주기 3임을 파악해 b=2π/3을 구하고 f(1/4)=6을 대입해 c를 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 11,
    "sourceQid": "P140-Q05",
    "sourceLocation": "P140 #05",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "미정계수"
    ],
    "content": "함수 $y = a\\sin(bx + c)$의 그래프가 다음 조건을 만족한다. 최댓값은 $2$이며 $x=\\pi/12$에서 최댓값을 갖는다. 연속한 세 영점은 $-\\pi/12$, $\\pi/4$, $7\\pi/12$이다. 이때 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? (단, $a > 0$, $b > 0$, $0 \\le c < \\pi$)",
    "choices": [
      "$\\dfrac{3}{2}\\pi$",
      "$\\pi$",
      "$2\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$3\\pi$"
    ],
    "answer": "①",
    "solution": "그래프에서 함수 $y = a\\sin(bx + c)$의 최댓값이 $2$, 최솟값이 $-2$이므로\n$$|a| = 2 \\implies a = 2 \\quad (\\because a > 0)$$\n주기가 $\\dfrac{7}{12}\\pi - \\left(-\\dfrac{\\pi}{12}\\right) = \\dfrac{2}{3}\\pi$이므로\n$$\\dfrac{2\\pi}{|b|} = \\dfrac{2}{3}\\pi \\implies b = 3 \\quad (\\because b > 0)$$\n따라서 함수 $y = 2\\sin(3x + c)$의 그래프가 점 $\\left(\\dfrac{\\pi}{12},\\, 2\\right)$를 지나므로\n$$2 = 2\\sin\\left(3 \\times \\dfrac{\\pi}{12} + c\\right) \\implies \\sin\\left(\\dfrac{\\pi}{4} + c\\right) = 1$$\n$0 \\le c < \\pi$에서 $\\dfrac{\\pi}{4} \\le \\dfrac{\\pi}{4} + c < \\dfrac{5}{4}\\pi$이므로 $\\dfrac{\\pi}{4} + c = \\dfrac{\\pi}{2} \\implies c = \\dfrac{\\pi}{4}$이다.\n그러므로 $abc = 2 \\times 3 \\times \\dfrac{\\pi}{4} = \\dfrac{3}{2}\\pi$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.5,
        3
      ],
      "yRange": [
        -2.6,
        2.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2*sin(3*x + pi/4)",
          "domain": [
            -1.4,
            2.8
          ],
          "style": "solid",
          "label": "y=a*sin(bx+c)"
        }
      ],
      "lines": [],
      "points": [
        {
          "x": -0.2618,
          "y": 0,
          "style": "filled",
          "label": "(-π/12, 0)"
        },
        {
          "x": 0.2618,
          "y": 2,
          "style": "filled",
          "label": "(π/12, 2)"
        },
        {
          "x": 1.8326,
          "y": 0,
          "style": "filled",
          "label": "(7π/12, 0)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 최댓값 2, 주기 2π/3, 정점 (π/12, 2)를 읽어 a, b, c를 구하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 사인 그래프에서 최댓값 a=2와 주기 2π/3(b=3)을 읽고 정점 (π/12, 2)를 대입해 c=π/4를 구하는 2단계 문항이다.",
    "primaryMethod": "a=2, 주기 2π/3에서 b=3을 구하고 (π/12, 2) 대입으로 c=π/4, abc=3π/2를 계산한다.",
    "decisiveStep": "한 주기의 양 끝 x절편 -π/12와 7π/12의 차로부터 주기 2π/3을 읽어내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_GRAPH_TRANSFORM",
    "templateKey": "TPL_H22A_04_TRIG_GRAPH_TRANSFORM_105",
    "rpmPrimaryRecordId": "H2-M1-RPM-105"
  },
  {
    "id": 12,
    "sourceQid": "P141-Q06",
    "sourceLocation": "P141 #06",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "대칭성"
    ],
    "content": "$0 \\le x \\le \\dfrac{5}{4}\\pi$에서 함수 $y = \\cos 2x$의 그래프와 직선 $y = \\dfrac{1}{4}$이 만나는 점의 $x$좌표를 각각 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $\\cos\\{2(\\beta + \\gamma - \\alpha)\\}$의 값은? (단, $\\alpha < \\beta < \\gamma$)",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "③",
    "solution": "함수 $y = \\cos 2x$의 주기는 $\\dfrac{2\\pi}{2} = \\pi$이므로 $0 \\le x \\le \\dfrac{5}{4}\\pi$에서 두 점 $\\left(\\beta,\\, \\dfrac{1}{4}\\right)$, $\\left(\\gamma,\\, \\dfrac{1}{4}\\right)$은 직선 $x = \\pi$에 대하여 대칭이다.\n따라서 $\\dfrac{\\beta + \\gamma}{2} = \\pi$에서 $\\beta + \\gamma = 2\\pi$이다.\n그러므로\n$$\\begin{aligned}\n\\cos\\{2(\\beta + \\gamma - \\alpha)\\} &= \\cos\\{2(2\\pi - \\alpha)\\} \\\\\n&= \\cos(4\\pi - 2\\alpha) = \\cos(-2\\alpha) = \\cos 2\\alpha = \\dfrac{1}{4}\n\\end{aligned}$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.3,
        4.3
      ],
      "yRange": [
        -1.3,
        1.3
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(2*x)",
          "domain": [
            0,
            3.927
          ],
          "style": "solid",
          "label": "y=cos 2x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.25,
          "style": "solid",
          "label": "y=1/4"
        }
      ],
      "points": [
        {
          "x": 0.659,
          "y": 0.25,
          "style": "filled",
          "label": "α"
        },
        {
          "x": 2.483,
          "y": 0.25,
          "style": "filled",
          "label": "β"
        },
        {
          "x": 3.8,
          "y": 0.25,
          "style": "filled",
          "label": "γ"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭축 x=π를 이용해 β+γ=2π를 얻고 cos(4π-2α)=cos2α=1/4을 계산하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인함수 y=cos2x와 직선 y=1/4의 교점 β, γ가 x=π에 대칭임을 이용해 cos{2(β+γ-α)}를 구하는 2단계 문항이다.",
    "primaryMethod": "β+γ=2π를 대입해 cos{2(2π-α)}=cos(4π-2α)=cos2α=1/4을 구한다.",
    "decisiveStep": "두 교점 β, γ의 중점이 y=cos2x의 대칭축 x=π임을 파악해 β+γ=2π를 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 13,
    "sourceQid": "P141-Q07",
    "sourceLocation": "P141 #07",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "등적변형"
    ],
    "content": "$-3 \\le x \\le 3$에서 함수 $y = 3\\cos\\dfrac{\\pi}{3}x$의 그래프와 직선 $y = -3$으로 둘러싸인 도형의 넓이는?",
    "choices": [
      "$24$",
      "$36$",
      "$42$",
      "$48$",
      "$54$"
    ],
    "answer": "②",
    "solution": "함수 $y = 3\\cos\\dfrac{\\pi}{3}x$의 주기는 $\\dfrac{2\\pi}{\\dfrac{\\pi}{3}} = 6$이고 최댓값은 $3$, 최솟값은 $-3$이다.\n그래프의 대칭성에 의하여 곡선 $y = 3\\cos\\dfrac{\\pi}{3}x$와 직선 $y = -3$으로 둘러싸인 도형의 넓이는 가로의 길이가 $3 - (-3) = 6$, 세로의 길이가 $3 - (-3) = 6$인 직사각형의 넓이와 같다.\n따라서 구하는 도형의 넓이는 $6 \\times 6 = 36$이다.",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3.8,
        3.8
      ],
      "yRange": [
        -3.6,
        3.6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3*cos(pi*x/3)",
          "domain": [
            -3,
            3
          ],
          "style": "solid",
          "label": "y=3cos(πx/3)"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -3,
          "style": "solid",
          "label": "y=-3"
        }
      ],
      "points": [
        {
          "x": -3,
          "y": -3,
          "style": "filled",
          "label": "-3"
        },
        {
          "x": 3,
          "y": -3,
          "style": "filled",
          "label": "3"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프의 대칭성을 이용해 직사각형 넓이 6×6=36으로 등적변형하는 풀이이므로 별도 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인함수 그래프와 직선 y=-3으로 둘러싸인 영역을 점대칭·선대칭으로 잘라 붙여 직사각형 넓이 36을 구하는 2단계 문항이다.",
    "primaryMethod": "그래프의 대칭성으로 곡선 영역을 가로 6, 세로 6인 직사각형으로 등적변형해 넓이 36을 구한다.",
    "decisiveStep": "함수 y=3cos(πx/3)의 점대칭성으로 양쪽 튀어나온 부분을 안쪽 빈 영역에 채워 직사각형을 만드는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 14,
    "sourceQid": "P141-Q08",
    "sourceLocation": "P141 #08",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수그래프",
      "절댓값주기"
    ],
    "content": "보기에서 함수 $y = |\\cos x| + 2$와 주기가 같은 함수인 것만을 있는 대로 고른 것은?\\n\\n| 보기 |\\nㄱ. $y = \\sin\\dfrac{x}{3}$\\nㄴ. $y = \\sin 2x$\\nㄷ. $y = \\tan x$\\nㄹ. $y = |\\tan 2x|$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "함수 $y = \\cos x$의 주기는 $2\\pi$이고, 함수 $y = |\\cos x|$의 그래프는 $y = \\cos x$의 그래프에서 $x$축 아래 부분을 $x$축에 대하여 대칭이동한 것이므로 주기는 $\\pi$이다. 따라서 $y = |\\cos x| + 2$의 주기도 $\\pi$이다.\nㄱ. 주기는 $\\dfrac{2\\pi}{\\dfrac{1}{3}} = 6\\pi$이다.\nㄴ. 주기는 $\\dfrac{2\\pi}{2} = \\pi$이다.\nㄷ. 주기는 $\\pi$이다.\nㄹ. $y = \\tan 2x$의 주기가 $\\dfrac{\\pi}{2}$이고 절댓값을 씌워도 주기는 그대로 $\\dfrac{\\pi}{2}$이다.\n따라서 함수 $y = |\\cos x| + 2$와 주기가 같은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 삼각함수의 주기를 비교·판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=|cosx|+2의 주기가 π임을 확인하고 ㄱ~ㄹ의 주기를 공식으로 비교하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 코사인함수 y=|cosx|+2의 주기 π와 같은 함수를 보기에서 고르는 1단계 기본 문항이다.",
    "primaryMethod": "y=|cosx|+2의 주기가 π임을 구하고 ㄴ(sin2x, 주기 π)과 ㄷ(tanx, 주기 π)을 고른다.",
    "decisiveStep": "|cosx|는 주기가 반으로 줄어 π가 되지만 |tan2x|는 주기가 변하지 않고 π/2 그대로임을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 15,
    "sourceQid": "P141-Q09",
    "sourceLocation": "P141 #09",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "삼각함수의성질"
    ],
    "content": "$\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right)\\cos(-\\theta) - \\cos\\left(\\dfrac{\\pi}{2} + \\theta\\right)\\sin(\\pi - \\theta) + \\dfrac{\\sin(\\pi + \\theta)}{\\cos(\\pi - \\theta)}$를 간단히 하면?",
    "choices": [
      "$1 - \\tan\\theta$",
      "$2$",
      "$-1 + \\tan\\theta$",
      "$1 + \\tan\\theta$",
      "$\\sin\\theta + \\cos\\theta$"
    ],
    "answer": "④",
    "solution": "각 변환 공식에 의하여\n$$\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right) = \\cos\\theta, \\quad \\cos(-\\theta) = \\cos\\theta, \\quad \\cos\\left(\\dfrac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$$\n$$\\sin(\\pi - \\theta) = \\sin\\theta, \\quad \\sin(\\pi + \\theta) = -\\sin\\theta, \\quad \\cos(\\pi - \\theta) = -\\cos\\theta$$\n이므로 주어진 식은\n$$\\begin{aligned}\n\\cos\\theta \\times \\cos\\theta - (-\\sin\\theta) \\times \\sin\\theta + \\dfrac{-\\sin\\theta}{-\\cos\\theta}\n&= \\cos^2\\theta + \\sin^2\\theta + \\tan\\theta \\\\\n&= 1 + \\tan\\theta\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여러 가지 각의 삼각함수 변환 공식으로 식을 간단히 하는 순수 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "π/2±θ, π±θ, -θ 변환 공식을 각 항에 적용해 cos^2θ+sin^2θ+tanθ로 정리하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "π/2+θ, π±θ, -θ 각 변환 공식을 차례로 적용해 cos^2θ+sin^2θ+tanθ=1+tanθ로 정리하는 1단계 문항이다.",
    "primaryMethod": "각 항을 변환해 cos^2θ+sin^2θ+(-sinθ)/(-cosθ)=1+tanθ를 얻는다.",
    "decisiveStep": "cos(π/2+θ)=-sinθ와 cos(π-θ)=-cosθ의 음의 부호를 빠뜨리지 않고 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 16,
    "sourceQid": "P141-Q10",
    "sourceLocation": "P141 #10",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환"
    ],
    "content": "$\\cos\\dfrac{5}{6}\\pi + \\sin\\left(\\dfrac{5}{2}\\pi + \\dfrac{\\pi}{3}\\right) + \\tan\\left(\\pi + \\dfrac{\\pi}{3}\\right)$의 값은?",
    "choices": [
      "$\\dfrac{1 + \\sqrt{3}}{2}$",
      "$\\dfrac{1 - \\sqrt{3}}{2}$",
      "$\\dfrac{2 + \\sqrt{3}}{2}$",
      "$\\dfrac{3 - \\sqrt{3}}{2}$",
      "$\\dfrac{3 + \\sqrt{3}}{2}$"
    ],
    "answer": "①",
    "solution": "각 변환 공식에 의하여\n$$\\cos\\dfrac{5}{6}\\pi = \\cos\\left(\\pi - \\dfrac{\\pi}{6}\\right) = -\\cos\\dfrac{\\pi}{6} = -\\dfrac{\\sqrt{3}}{2}$$\n$$\\sin\\left(\\dfrac{5}{2}\\pi + \\dfrac{\\pi}{3}\\right) = \\sin\\left(2\\pi + \\dfrac{\\pi}{2} + \\dfrac{\\pi}{3}\\right) = \\sin\\left(\\dfrac{\\pi}{2} + \\dfrac{\\pi}{3}\\right) = \\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}$$\n$$\\tan\\left(\\pi + \\dfrac{\\pi}{3}\\right) = \\tan\\dfrac{\\pi}{3} = \\sqrt{3}$$\n따라서 구하는 값은\n$$-\\dfrac{\\sqrt{3}}{2} + \\dfrac{1}{2} + \\sqrt{3} = \\dfrac{1 + \\sqrt{3}}{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각이 아닌 일반 라디안 각을 예각의 삼각함수로 변환해 계산하는 순수 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 항을 각각 -√3/2, 1/2, √3으로 변환해 더하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 공식을 이용해 세 삼각함수 값을 구한 뒤 합산하는 1단계 기본 문항이다.",
    "primaryMethod": "cos(5π/6)=-√3/2, sin(5π/2+π/3)=1/2, tan(π+π/3)=√3을 더해 (1+√3)/2를 구한다.",
    "decisiveStep": "5π/2+π/3에서 주기 2π를 빼고 sin(π/2+π/3)=cos(π/3)으로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 17,
    "sourceQid": "P142-Q11",
    "sourceLocation": "P142 #11",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "각변환",
      "규칙성"
    ],
    "content": "$\\sin^2 1^\\circ + \\sin^2 2^\\circ + \\sin^2 3^\\circ + \\cdots + \\sin^2 90^\\circ$의 값은?",
    "choices": [
      "$\\dfrac{89}{2}$",
      "$\\dfrac{91}{2}$",
      "$45$",
      "$46$",
      "$\\dfrac{93}{2}$"
    ],
    "answer": "②",
    "solution": "$\\sin(90^\\circ - \\theta) = \\cos\\theta$이므로\n$$\\sin 89^\\circ = \\sin(90^\\circ - 1^\\circ) = \\cos 1^\\circ, \\quad \\sin 88^\\circ = \\cos 2^\\circ, \\quad \\dots, \\quad \\sin 46^\\circ = \\cos 44^\\circ$$\n따라서 $1^\\circ$부터 $89^\\circ$까지 대칭인 쌍을 묶으면 $\\sin^2\\theta + \\cos^2\\theta = 1$이므로\n$$\\begin{aligned}\n&\\sin^2 1^\\circ + \\sin^2 2^\\circ + \\cdots + \\sin^2 89^\\circ + \\sin^2 90^\\circ \\\\\n&= (\\sin^2 1^\\circ + \\cos^2 1^\\circ) + (\\sin^2 2^\\circ + \\cos^2 2^\\circ) + \\cdots + (\\sin^2 44^\\circ + \\cos^2 44^\\circ) + \\sin^2 45^\\circ + \\sin^2 90^\\circ \\\\\n&= \\underbrace{1 + 1 + \\cdots + 1}_{44\\text{개}} + \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 + 1^2 \\\\\n&= 44 + \\dfrac{1}{2} + 1 = \\dfrac{91}{2}\n\\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여각 공식 sin(90°-θ)=cosθ와 sin^2θ+cos^2θ=1을 이용해 제곱합을 구하는 수식 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1°~89°를 44쌍의 1과 가운데 sin^2 45°, 그리고 끝항 sin^2 90°로 묶어 더하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여각 공식으로 대칭항을 묶어 sin^2θ+cos^2θ=1을 44쌍 만들고 sin^2 45°와 sin^2 90°를 더하는 2단계 문항이다.",
    "primaryMethod": "sin(90°-k°)=cos k°로 44쌍의 합 44를 얻고 sin^2 45°=1/2, sin^2 90°=1을 더해 91/2를 구한다.",
    "decisiveStep": "1°~89°의 대칭 쌍 44개 외에 짝이 없는 sin^2 45°와 끝항 sin^2 90°를 정확히 분리해 더하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
    "rpmPrimaryRecordId": "H2-M1-RPM-100"
  },
  {
    "id": 18,
    "sourceQid": "P142-Q12",
    "sourceLocation": "P142 #12",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "각변환",
      "최대최소"
    ],
    "content": "함수 $y = 4\\sin(\\pi + x) + \\cos\\left(x - \\dfrac{\\pi}{2}\\right) - 2$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$\\sin(\\pi + x) = -\\sin x$, $\\cos\\left(x - \\dfrac{\\pi}{2}\\right) = \\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$이므로\n$$y = -4\\sin x + \\sin x - 2 = -3\\sin x - 2$$\n이때 $-1 \\le \\sin x \\le 1$이므로 $-3 \\le -3\\sin x \\le 3$, 즉\n$$-5 \\le -3\\sin x - 2 \\le 1$$\n따라서 최댓값은 $M = 1$, 최솟값은 $m = -5$이므로 $M - m = 1 - (-5) = 6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환으로 일차 사인식으로 통일한 뒤 최댓값과 최솟값의 차를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=-3sinx-2로 정리하고 -1<=sinx<=1 범위를 적용해 M=1, m=-5를 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환으로 두 항을 sinx로 통일해 y=-3sinx-2의 최댓값 1과 최솟값 -5의 차를 구하는 1단계 문항이다.",
    "primaryMethod": "y=-3sinx-2와 -1<=sinx<=1에서 M=1, m=-5, M-m=6을 구한다.",
    "decisiveStep": "cos(x-π/2)=cos(π/2-x)=sinx로 변환해 두 항을 동류항 -3sinx로 합치는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 19,
    "sourceQid": "P142-Q13",
    "sourceLocation": "P142 #13",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수최대최소",
      "치환"
    ],
    "content": "$0 \\le x \\le \\dfrac{\\pi}{2}$일 때, 함수 $y = -\\cos^2 x + 2\\sin x - 2$의 최솟값은?",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$이므로\n$$y = -(1 - \\sin^2 x) + 2\\sin x - 2 = \\sin^2 x + 2\\sin x - 3$$\n이때 $\\sin x = t$로 놓으면 $0 \\le x \\le \\dfrac{\\pi}{2}$에서 $0 \\le t \\le 1$이고\n$$y = t^2 + 2t - 3 = (t + 1)^2 - 4$$\n$0 \\le t \\le 1$에서 이 이차함수는 $t = 0$일 때 최솟값 $-3$을 갖는다.\n따라서 구하는 함수의 최솟값은 $-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "sinx=t 치환으로 닫힌구간에서의 이차함수 최솟값을 구하는 순수 대수 문항이므로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=(t+1)^2-4에서 0<=t<=1 범위의 최솟값이 t=0일 때 -3임을 구하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cos^2x=1-sin^2x로 통일하고 sinx=t(0<=t<=1)로 치환해 이차함수 최솟값 -3을 구하는 2단계 문항이다.",
    "primaryMethod": "y=(t+1)^2-4(0<=t<=1)에서 꼭짓점 t=-1이 범위 밖이므로 t=0일 때 최솟값 -3을 구한다.",
    "decisiveStep": "주어진 범위 0<=x<=π/2에 따른 치환 범위 0<=t<=1에서 이차함수의 대칭축 t=-1이 구간 밖에 있음을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 20,
    "sourceQid": "P142-Q14",
    "sourceLocation": "P142 #14",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각함수최대최소",
      "유리함수"
    ],
    "content": "함수 $y = \\dfrac{2 - \\cos x}{\\cos x + 3} + 5$의 최댓값과 최솟값의 합은?",
    "choices": [
      "$\\dfrac{41}{4}$",
      "$\\dfrac{43}{4}$",
      "$11$",
      "$\\dfrac{45}{4}$",
      "$\\dfrac{47}{4}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos x = t$로 놓으면 $-1 \\le t \\le 1$이고\n$$y = \\dfrac{2 - t}{t + 3} + 5 = \\dfrac{-(t + 3) + 5}{t + 3} + 5 = \\dfrac{5}{t + 3} + 4$$\n$-1 \\le t \\le 1$일 때 분모 $t + 3 > 0$이고 $t$가 증가할수록 $y$는 감소하므로\n$t = -1$일 때 최댓값 $\\dfrac{5}{-1 + 3} + 4 = \\dfrac{5}{2} + 4 = \\dfrac{13}{2}$,\n$t = 1$일 때 최솟값 $\\dfrac{5}{1 + 3} + 4 = \\dfrac{5}{4} + 4 = \\dfrac{21}{4}$를 갖는다.\n따라서 최댓값과 최솟값의 합은 $\\dfrac{13}{2} + \\dfrac{21}{4} = \\dfrac{26 + 21}{4} = \\dfrac{47}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "cosx=t 치환으로 [-1, 1] 구간에서 유리함수의 최댓값과 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=5/(t+3)+4(-1<=t<=1)의 감소 성질로 양 끝점 함숫값을 계산해 더하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "cosx=t(-1<=t<=1) 치환 후 유리함수 y=5/(t+3)+4의 단조감소 성질로 양 끝점의 합 47/4를 구하는 2단계 문항이다.",
    "primaryMethod": "y=5/(t+3)+4(-1<=t<=1)에서 t=-1일 때 13/2, t=1일 때 21/4를 구해 합 47/4를 얻는다.",
    "decisiveStep": "분수식을 5/(t+3)+4 표준형으로 변형해 [-1, 1]에서 점근선 t=-3이 포함되지 않고 단조감소함을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
    "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_099",
    "rpmPrimaryRecordId": "H2-M1-RPM-099"
  },
  {
    "id": 21,
    "sourceQid": "P142-Q15",
    "sourceLocation": "P142 #15",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식"
    ],
    "content": "$0 \\le x \\le \\pi$일 때, 방정식 $2\\cos\\left(x - \\dfrac{\\pi}{3}\\right) = 1$의 모든 실근의 합은?",
    "choices": [
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\pi$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{4}{3}\\pi$"
    ],
    "answer": "④",
    "solution": "$2\\cos\\left(x - \\dfrac{\\pi}{3}\\right) = 1$에서 $\\cos\\left(x - \\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$이다.\n$x - \\dfrac{\\pi}{3} = t$로 놓으면 $0 \\le x \\le \\pi$에서 $-\\dfrac{\\pi}{3} \\le x - \\dfrac{\\pi}{3} \\le \\dfrac{2}{3}\\pi$, 즉 $-\\dfrac{\\pi}{3} \\le t \\le \\dfrac{2}{3}\\pi$이다.\n$-\\dfrac{\\pi}{3} \\le t \\le \\dfrac{2}{3}\\pi$에서 방정식 $\\cos t = \\dfrac{1}{2}$의 해는\n$$t = -\\dfrac{\\pi}{3} \\quad \\text{또는} \\quad t = \\dfrac{\\pi}{3}$$\n이므로\n$$x - \\dfrac{\\pi}{3} = -\\dfrac{\\pi}{3} \\quad \\text{또는} \\quad x - \\dfrac{\\pi}{3} = \\dfrac{\\pi}{3}$$\n따라서 $x = 0$ 또는 $x = \\dfrac{2}{3}\\pi$이므로 구하는 모든 실근의 합은 $0 + \\dfrac{2}{3}\\pi = \\dfrac{2}{3}\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 삼각방정식 cos(x-π/3)=1/2을 치환 범위 [-π/3, 2π/3]에서 푸는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1.3,
        2.4
      ],
      "yRange": [
        -1.2,
        1.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "t",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(t)",
          "domain": [
            -1.047,
            2.094
          ],
          "style": "solid",
          "label": "y=cos t"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 0.5,
          "style": "solid",
          "label": "y=1/2"
        }
      ],
      "points": [
        {
          "x": -1.047,
          "y": 0.5,
          "style": "filled",
          "label": "-π/3"
        },
        {
          "x": 1.047,
          "y": 0.5,
          "style": "filled",
          "label": "π/3"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x-π/3=t로 치환한 범위 [-π/3, 2π/3]에서 cost=1/2의 해를 모두 구해 원래 x의 합을 구하는 2단계 문항이다.",
    "primaryMethod": "t∈[-π/3, 2π/3]에서 cost=1/2의 해 t=-π/3, π/3을 구해 x=0, 2π/3, 합 2π/3을 얻는다.",
    "decisiveStep": "치환된 t의 범위 -π/3<=t<=2π/3에서 양 끝점 t=-π/3도 cost=1/2을 만족함을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_101",
    "rpmPrimaryRecordId": "H2-M1-RPM-101"
  },
  {
    "id": 22,
    "sourceQid": "P142-Q16",
    "sourceLocation": "P142 #16",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "삼각방정식",
      "이차식"
    ],
    "content": "$0 \\le x < 2\\pi$에서 방정식 $2\\sin^2 x - \\cos x - 2 = 0$의 네 실근을 큰 것부터 차례로 $\\alpha$, $\\beta$, $\\gamma$, $\\delta$라 할 때, $\\alpha - \\beta + \\gamma - \\delta$의 값은?",
    "choices": [
      "$\\dfrac{\\pi}{6}$",
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2}{3}\\pi$",
      "$\\dfrac{\\pi}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$이므로 주어진 방정식은\n$$2(1 - \\cos^2 x) - \\cos x - 2 = 0 \\implies -2\\cos^2 x - \\cos x = 0 \\implies \\cos x(2\\cos x + 1) = 0$$\n따라서 $\\cos x = 0$ 또는 $\\cos x = -\\dfrac{1}{2}$이다.\n(i) $\\cos x = 0$일 때, $0 \\le x < 2\\pi$이므로 $x = \\dfrac{\\pi}{2}$ 또는 $x = \\dfrac{3}{2}\\pi$\n(ii) $\\cos x = -\\dfrac{1}{2}$일 때, $0 \\le x < 2\\pi$이므로 $x = \\dfrac{2}{3}\\pi$ 또는 $x = \\dfrac{4}{3}\\pi$\n(i), (ii)에서 네 실근을 큰 것부터 차례로 나열하면 $\\alpha = \\dfrac{3}{2}\\pi$, $\\beta = \\dfrac{4}{3}\\pi$, $\\gamma = \\dfrac{2}{3}\\pi$, $\\delta = \\dfrac{\\pi}{2}$이므로\n$$\\alpha - \\beta + \\gamma - \\delta = \\dfrac{3}{2}\\pi - \\dfrac{4}{3}\\pi + \\dfrac{2}{3}\\pi - \\dfrac{\\pi}{2} = \\pi - \\dfrac{2}{3}\\pi = \\dfrac{\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 삼각방정식 2sin^2x-cosx-2=0의 네 실근을 구해 선형결합 값을 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -0.2,
        6.5
      ],
      "yRange": [
        -1.2,
        1.2
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "cos(x)",
          "domain": [
            0,
            6.283
          ],
          "style": "solid",
          "label": "y=cos x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -0.5,
          "style": "solid",
          "label": "y=-1/2"
        }
      ],
      "points": [
        {
          "x": 1.571,
          "y": 0,
          "style": "filled",
          "label": "π/2"
        },
        {
          "x": 2.094,
          "y": -0.5,
          "style": "filled",
          "label": "2π/3"
        },
        {
          "x": 4.189,
          "y": -0.5,
          "style": "filled",
          "label": "4π/3"
        },
        {
          "x": 4.712,
          "y": 0,
          "style": "filled",
          "label": "3π/2"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin^2x=1-cos^2x로 통일해 인수분해한 뒤 [0, 2π)에서 네 실근의 크기 순서를 매겨 계산하는 2단계 문항이다.",
    "primaryMethod": "cosx(2cosx+1)=0에서 네 실근 3π/2>4π/3>2π/3>π/2를 구해 α-β+γ-δ=π/3을 얻는다.",
    "decisiveStep": "구한 네 실근을 크기 내림차순으로 α, β, γ, δ에 정확히 대응시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_04_TRIG_EQUATION",
    "templateKey": "TPL_H22A_04_TRIG_EQUATION_102",
    "rpmPrimaryRecordId": "H2-M1-RPM-102"
  }
];
