/* 26_왕운중_2학기_기말_중3_유사3 */
window.examTitle = "26_왕운중_2학기_기말_중3_유사3";
window.examDisplayTitle = "26_왕운중_2학기_기말_중3_유사3";
window.examMeta = {
  "stem": "26_왕운중_2학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/2final/26_왕운중_2학기_기말_중3_기출.js",
  "examFolder": "2final",
  "grade": "중3",
  "subject": "수학",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-12-01",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "다음 원 $O$에서 $x$의 값은? [3점]",
    "choices": [
      "$118$",
      "$120$",
      "$121$",
      "$122$",
      "$124$"
    ],
    "answer": "④",
    "solution": "그림에서 원주각의 크기는 $61^\\circ$이고, 중심각의 크기는 $x^\\circ$이다.\n같은 호를 바라보는 중심각의 크기는 원주각의 크기의 $2$배이므로\n$$\n\\begin{aligned}\nx &= 61 \\times 2 \\\\\n&= 122\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "209"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "331"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "P",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "85"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "sOB",
          "refs": [
            "O",
            "B"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "P"
      ],
      "hiddenPointNames": [
        "A",
        "B",
        "P"
      ],
      "hiddenPointStyle": "DOT",
      "planeMarks": {
        "angles": [
          {
            "id": "aInscribed",
            "refs": [
              "A",
              "P",
              "B"
            ],
            "value": 61,
            "label": "61",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aCenter",
            "refs": [
              "A",
              "O",
              "B"
            ],
            "value": 122,
            "label": "x",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "P"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 440,
        "height": 380
      },
      "caption": "중심이 O인 원에서 같은 호에 대한 원주각이 61°이고 중심각이 x°로 표시된 그림이다.",
      "accessibilityDescription": "원 O에서 아래쪽 호를 바라보는 원주각 61도와 중심각 x도가 표시되어 있다.",
      "sourceQuote": "원 $O$에서 $x$의 값은?",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "원 O에서 원주각이 61도",
          "mappedTo": [
            "aInscribed"
          ]
        },
        {
          "id": "c2",
          "condition": "같은 호의 중심각이 x도",
          "mappedTo": [
            "aCenter"
          ]
        }
      ],
      "newVisualInformation": [
        "원주각 61°와 중심각 x°의 위치"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "209"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "331"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "P",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "85"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "sOB",
          "refs": [
            "O",
            "B"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "P"
      ],
      "hiddenPointNames": [
        "A",
        "B",
        "P"
      ],
      "hiddenPointStyle": "DOT",
      "planeMarks": {
        "angles": [
          {
            "id": "aInscribed",
            "refs": [
              "A",
              "P",
              "B"
            ],
            "value": 61,
            "label": "61",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aCenter",
            "refs": [
              "A",
              "O",
              "B"
            ],
            "value": 122,
            "label": "122",
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "arcs": [
          {
            "id": "arcMain",
            "circle": "k",
            "center": "O",
            "from": "A",
            "to": "B",
            "side": "MINOR",
            "color": "BLUE"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "P"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 440,
        "height": 380
      },
      "caption": "파란 호에 대한 원주각 61°의 2배가 중심각 122°이다.",
      "accessibilityDescription": "원 O에서 파란색으로 강조한 호에 대한 원주각 61도와 중심각 122도를 보인다.",
      "sourceQuote": "원주각의 크기는 $61^\\circ$이고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "같은 호에 대한 원주각 61도와 중심각",
          "mappedTo": [
            "arcMain",
            "aInscribed",
            "aCenter"
          ]
        }
      ],
      "newVisualInformation": [
        "같은 호 강조와 중심각 122°"
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 61°에서 중심각 2배 공식만 1단계로 직접 적용하는 기초 문항이다.",
    "level": 1,
    "primaryMethod": "같은 호에 대한 원주각 61°를 2배하여 중심각 x=122를 구한다.",
    "decisiveStep": "중심각은 같은 호에 대한 원주각의 2배이므로 x = 61 × 2 = 122",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "중심각과 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC",
      "why": "같은 호를 바라보는 원주각 61°와 중심각의 2배 관계를 직접 적용하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$"
          },
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각의 크기는 $61^\\circ$"
          },
          {
            "term": "중심각",
            "src": "solution",
            "quote": "중심각의 크기는 $x^\\circ$"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "$x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "같은 호를 바라보는 중심각의 크기는 원주각의 크기의 $2$배",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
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
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "그림에서 직선 $AT$가 원 $O$의 접선이고 $\\angle CAT=52^\\circ$일 때, $\\angle x$의 크기를 구하면? [4점]",
    "choices": [
      "$104^\\circ$",
      "$108^\\circ$",
      "$112^\\circ$",
      "$116^\\circ$",
      "$124^\\circ$"
    ],
    "answer": "①",
    "solution": "점 $A$는 원 $O$의 접점이므로 반지름 $\\overline{OA}$와 접선 $AT$는 수직이다.\n따라서 $\\angle OAT = 90^\\circ$이고, 그림에서 $\\angle CAT = 52^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle CAO &= 90^\\circ - 52^\\circ \\\\\n&= 38^\\circ\n\\end{aligned}\n$$\n$\\overline{OA}=\\overline{OC}$는 원 $O$의 반지름이므로 $\\triangle AOC$는 이등변삼각형이다.\n그러므로 $\\angle ACO = \\angle CAO = 38^\\circ$이다.\n삼각형 $AOC$의 내각의 합은 $180^\\circ$이므로\n$$\n\\begin{aligned}\nx &= 180^\\circ - (38^\\circ + 38^\\circ) \\\\\n&= 104^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "270"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "166"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "345"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "T",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "-5"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "T2",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "5"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sTT2",
          "refs": [
            "T",
            "T2"
          ]
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sCB",
          "refs": [
            "C",
            "B"
          ]
        },
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "sOC",
          "refs": [
            "O",
            "C"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "T",
        "T2"
      ],
      "hiddenPointNames": [
        "T2"
      ],
      "hiddenPointStyle": "NONE",
      "planeMarks": {
        "angles": [
          {
            "id": "aCAT",
            "refs": [
              "C",
              "A",
              "T"
            ],
            "value": 52,
            "label": "52",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aCOA",
            "refs": [
              "C",
              "O",
              "A"
            ],
            "value": 104,
            "label": "x",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sTT2"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 480,
        "height": 420
      },
      "caption": "접점 A의 접선 AT와 현 AC가 52°를 이루고 중심각 COA가 x로 표시된 원 O이다.",
      "accessibilityDescription": "원 O의 접선 AT와 현 AC가 52도를 이루고, 원 위의 점 B, C와 중심 O가 연결되어 중심각 COA가 x로 주어졌다.",
      "sourceQuote": "직선 $AT$가 원 $O$의 접선이고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "직선 AT는 점 A에서 원 O에 접하고 ∠CAT=52°",
          "mappedTo": [
            "sTT2",
            "aCAT"
          ]
        },
        {
          "id": "c2",
          "condition": "구하는 각 ∠COA=x",
          "mappedTo": [
            "aCOA"
          ]
        }
      ],
      "newVisualInformation": [
        "접선 AT, ∠CAT=52°, 중심각 x의 문제 배치"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "270"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "166"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "T",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "-5"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sAT",
          "refs": [
            "A",
            "T"
          ]
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "sOC",
          "refs": [
            "O",
            "C"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "C",
        "T"
      ],
      "rightAngles": [
        {
          "id": "rA",
          "refs": [
            "O",
            "A",
            "T"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aCAT",
            "refs": [
              "C",
              "A",
              "T"
            ],
            "value": 52,
            "label": "52",
            "ring": 2,
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aCAO",
            "refs": [
              "C",
              "A",
              "O"
            ],
            "value": 38,
            "label": "38",
            "equalGroup": 1,
            "arcs": 1,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aACO",
            "refs": [
              "A",
              "C",
              "O"
            ],
            "value": 38,
            "label": "38",
            "equalGroup": 1,
            "arcs": 1,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aO",
            "refs": [
              "C",
              "O",
              "A"
            ],
            "value": 104,
            "label": "104",
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "equalLengths": [
          {
            "id": "eRadius",
            "count": 1,
            "segments": [
              "sOA",
              "sOC"
            ]
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "C"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sAT"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 480,
        "height": 420
      },
      "caption": "반지름과 접선이 수직이므로 ∠CAO=38°, 이등변삼각형 OAC에서 중심각 x=104°이다.",
      "accessibilityDescription": "접점 A에서 반지름 OA와 접선 AT가 수직임을 표시하고, 두 밑각이 38도인 이등변삼각형 AOC를 통해 중심각이 104도임을 보인다.",
      "sourceQuote": "반지름 $\\overline{OA}$와 접선 $AT$는 수직이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "∠OAT=90°, ∠CAT=52° → ∠CAO=38°",
          "mappedTo": [
            "rA",
            "aCAT",
            "aCAO"
          ]
        },
        {
          "id": "c2",
          "condition": "OA=OC 이등변삼각형, x=104°",
          "mappedTo": [
            "eRadius",
            "aACO",
            "aO"
          ]
        }
      ],
      "newVisualInformation": [
        "직각 OAT 표시, 반지름 등변 눈금, 두 밑각 38° 및 중심각 104°"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 수직 성질과 반지름 이등변삼각형 성질을 두 단계로 연결하는 기본 문항이다.",
    "level": 2,
    "primaryMethod": "접선과 반지름의 수직(90°)으로 ∠CAO=38°를 구한 뒤 이등변삼각형 OAC의 내각 합으로 중심각 104°를 구한다.",
    "decisiveStep": "∠CAO=90°-52°=38°이고 OA=OC이므로 x=180°-76°=104°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "복합 각 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD",
      "why": "접선과 반지름이 이루는 수직과 이등변삼각형을 함께 쓰는 기본 접선-현 각 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "원 $O$의 접선이고"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$의"
          }
        ],
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle x$의 크기"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $\\overline{OA}$와 접선 $AT$는 수직",
            "evidenceType": "NAMED"
          },
          {
            "term": "이등변삼각형",
            "src": "solution",
            "quote": "$\\triangle AOC$는 이등변삼각형이다",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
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
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "다음 그림에서 두 점 $A$, $B$는 원 $O$의 접점이고 $\\angle APB=59^\\circ$일 때, $\\angle x$의 크기를 구하면? [4점]",
    "choices": [
      "$59.5^\\circ$",
      "$60^\\circ$",
      "$60.5^\\circ$",
      "$61^\\circ$",
      "$61.5^\\circ$"
    ],
    "answer": "③",
    "solution": "접점 $A$, $B$에서 원의 반지름과 접선은 각각 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$이다.\n사각형 $OAPB$의 네 내각의 크기의 합은 $360^\\circ$이고 $\\angle APB = 59^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle AOB &= 360^\\circ - (90^\\circ + 90^\\circ + 59^\\circ) \\\\\n&= 121^\\circ\n\\end{aligned}\n$$\n중심각 $\\angle AOB$와 원주각 $\\angle AQB = x$는 같은 호 $AB$를 바라보므로\n$$\n\\begin{aligned}\nx &= \\dfrac{121^\\circ}{2} \\\\\n&= 60.5^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "121",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "599",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "Q",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "180"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "tA",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "A"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "tB",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "B"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "pA",
            "op": "PERPENDICULAR_THROUGH",
            "inputs": [
              "A",
              "tA"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "pB",
            "op": "PERPENDICULAR_THROUGH",
            "inputs": [
              "B",
              "tB"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "P",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "pA",
              "pB"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sQA",
          "refs": [
            "Q",
            "A"
          ]
        },
        {
          "id": "sQB",
          "refs": [
            "Q",
            "B"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "Q",
        "P"
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aP",
            "refs": [
              "A",
              "P",
              "B"
            ],
            "value": 59,
            "label": "59",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aQ",
            "refs": [
              "A",
              "Q",
              "B"
            ],
            "value": 60.5,
            "label": "x",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "Q"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sPA"
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "B",
            "tangent": "sPB"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 540,
        "height": 380
      },
      "caption": "원 O 밖의 점 P에서 그은 두 접선 PA, PB가 59°를 이루고 원주각 AQB가 x로 표시되어 있다.",
      "accessibilityDescription": "원 O 밖의 점 P에서 원 위의 접점 A, B로 접선을 긋고 각 APB가 59도, 원 위의 점 Q에서 각 AQB가 x로 표시된 그림이다.",
      "sourceQuote": "두 점 $A$, $B$는 원 $O$의 접점이고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "점 A, B는 원 O의 접점이고 ∠APB=59°",
          "mappedTo": [
            "sPA",
            "sPB",
            "aP"
          ]
        },
        {
          "id": "c2",
          "condition": "구하는 원주각 ∠AQB=x",
          "mappedTo": [
            "aQ"
          ]
        }
      ],
      "newVisualInformation": [
        "두 접선과 ∠APB=59° 및 원주각 x 배치"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "121",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "599",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "Q",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "180"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "tA",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "A"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "tB",
            "op": "LINE_THROUGH",
            "inputs": [
              "O",
              "B"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "pA",
            "op": "PERPENDICULAR_THROUGH",
            "inputs": [
              "A",
              "tA"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "pB",
            "op": "PERPENDICULAR_THROUGH",
            "inputs": [
              "B",
              "tB"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "P",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "pA",
              "pB"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sQA",
          "refs": [
            "Q",
            "A"
          ]
        },
        {
          "id": "sQB",
          "refs": [
            "Q",
            "B"
          ]
        },
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ],
          "dashed": true
        },
        {
          "id": "sOB",
          "refs": [
            "O",
            "B"
          ],
          "dashed": true
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "Q",
        "P"
      ],
      "rightAngles": [
        {
          "id": "rA",
          "refs": [
            "O",
            "A",
            "P"
          ]
        },
        {
          "id": "rB",
          "refs": [
            "O",
            "B",
            "P"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aP",
            "refs": [
              "A",
              "P",
              "B"
            ],
            "value": 59,
            "label": "59",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aO",
            "refs": [
              "A",
              "O",
              "B"
            ],
            "value": 121,
            "label": "121",
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aQ",
            "refs": [
              "A",
              "Q",
              "B"
            ],
            "value": 60.5,
            "label": "60.5",
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "Q"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sPA"
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "B",
            "tangent": "sPB"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 540,
        "height": 380
      },
      "caption": "두 접점 A, B에 반지름 OA, OB를 그어 중심각 121°를 구하고 절반인 원주각 60.5°를 얻는다.",
      "accessibilityDescription": "두 반지름 OA, OB와 접선 PA, PB가 각각 직각을 이루어 중심각 AOB가 121도가 되고 원주각 AQB가 60.5도가 됨을 나타낸다.",
      "sourceQuote": "사각형 $OAPB$의 네 내각의 크기의 합",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "접선과 반지름 수직 보조선 OA, OB",
          "mappedTo": [
            "sOA",
            "sOB",
            "rA",
            "rB"
          ]
        },
        {
          "id": "c2",
          "condition": "중심각 ∠AOB=121°와 원주각 60.5°",
          "mappedTo": [
            "aO",
            "aQ"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 OA, OB, 두 직각 표식, 중심각 121° 및 원주각 60.5°"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 보조선과 직각을 스스로 세워 중심각을 거친 뒤 원주각을 구해야 하는 표준 문항이다.",
    "level": 3,
    "primaryMethod": "사각형 OAPB의 내각 합으로 중심각 121°를 구한 뒤 절반인 원주각 60.5°를 찾는다.",
    "decisiveStep": "∠AOB = 180° - 59° = 121°이므로 원주각 x = 121° ÷ 2 = 60.5°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "복합 각 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
      "why": "두 접선과 반지름이 이루는 사각형에서 중심각을 구하고 원주각으로 연결하는 복합 각 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $O$의"
          },
          {
            "term": "접선",
            "src": "solution",
            "quote": "반지름과 접선은"
          }
        ],
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle x$의 크기"
          }
        ],
        "method": [
          {
            "term": "사각형",
            "src": "solution",
            "quote": "사각형 $OAPB$의 네 내각의 크기의 합",
            "evidenceType": "NAMED"
          },
          {
            "term": "중심각",
            "src": "solution",
            "quote": "중심각 $\\angle AOB$와 원주각",
            "evidenceType": "NAMED"
          },
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각 $\\angle AQB = x$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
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
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "그림에서 $\\overline{BC}$는 원 $O$의 지름이고, 직선 $AT$는 원 $O$의 접선이다. 원 $O$의 반지름의 길이가 $8\\rm\\,cm$이고 $\\angle CAT=30^\\circ$일 때, $\\triangle ABC$의 넓이를 구하면? [4점]",
    "choices": [
      "$24$",
      "$16\\sqrt{3}$",
      "$24\\sqrt{3}$",
      "$32\\sqrt{3}$",
      "$64$"
    ],
    "answer": "④",
    "solution": "원 $O$의 반지름의 길이가 $8\\,\\mathrm{cm}$이므로 지름의 길이는 $\\overline{BC}=16\\,\\mathrm{cm}$이다.\n$\\overline{BC}$가 원의 지름이므로 지름에 대한 원주각 $\\angle BAC = 90^\\circ$이다.\n접선과 현이 이루는 각의 성질에 의하여\n$$\n\\begin{aligned}\n\\angle ABC &= \\angle CAT \\\\\n&= 30^\\circ\n\\end{aligned}\n$$\n직각삼각형 $ABC$에서 삼각비를 이용하면\n$$\n\\begin{aligned}\n\\overline{AC} &= \\overline{BC}\\sin 30^\\circ = 16 \\times \\dfrac{1}{2} = 8\\,(\\mathrm{cm}) \\\\\n\\overline{AB} &= \\overline{BC}\\cos 30^\\circ = 16 \\times \\dfrac{\\sqrt{3}}{2} = 8\\sqrt{3}\\,(\\mathrm{cm})\n\\end{aligned}\n$$\n따라서 $\\triangle ABC$의 넓이는\n$$\n\\begin{aligned}\n\\dfrac{1}{2} \\times \\overline{AB} \\times \\overline{AC} &= \\dfrac{1}{2} \\times 8\\sqrt{3} \\times 8 \\\\\n&= 32\\sqrt{3}\\,(\\mathrm{cm}^2)\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "8"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "230"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "350"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "170"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "T",
            "op": "POLAR_POINT",
            "inputs": [
              "A",
              "O"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "90"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "T2",
            "op": "POLAR_POINT",
            "inputs": [
              "A",
              "O"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "90"
              },
              "turn": "CW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sTT2",
          "refs": [
            "T",
            "T2"
          ]
        },
        {
          "id": "sBC",
          "refs": [
            "B",
            "C"
          ]
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "T",
        "T2"
      ],
      "hiddenPointNames": [
        "T2"
      ],
      "hiddenPointStyle": "NONE",
      "planeMarks": {
        "angles": [
          {
            "id": "aCAT",
            "refs": [
              "C",
              "A",
              "T"
            ],
            "value": 30,
            "label": "30",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sTT2"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 460,
        "height": 420
      },
      "caption": "지름 BC를 포함하는 원 O에 내접하는 삼각형 ABC와 접점 A의 접선 AT가 이루는 각 30°를 나타낸 그림이다.",
      "accessibilityDescription": "지름 BC를 가진 원 O에 내접한 삼각형 ABC와 점 A에서 접하는 직선 AT가 있고 각 CAT가 30도로 표시되어 있다.",
      "sourceQuote": "$\\overline{BC}$는 원 $O$의 지름이고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "BC는 원 O의 지름이고 A, B, C는 원 위의 점",
          "mappedTo": [
            "sBC",
            "k"
          ]
        },
        {
          "id": "c2",
          "condition": "직선 AT는 접선이고 ∠CAT=30°",
          "mappedTo": [
            "sTT2",
            "aCAT"
          ]
        }
      ],
      "newVisualInformation": [
        "지름 BC, 내접삼각형 ABC, 접선 AT와 ∠CAT=30° 배치"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "8"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "230"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "350"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "170"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "T",
            "op": "POLAR_POINT",
            "inputs": [
              "A",
              "O"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "8"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "90"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sAT",
          "refs": [
            "A",
            "T"
          ]
        },
        {
          "id": "sBC",
          "refs": [
            "B",
            "C"
          ]
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "T"
      ],
      "rightAngles": [
        {
          "id": "rA",
          "refs": [
            "C",
            "A",
            "B"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aCAT",
            "refs": [
              "C",
              "A",
              "T"
            ],
            "value": 30,
            "label": "30",
            "equalGroup": 1,
            "arcs": 1,
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aABC",
            "refs": [
              "C",
              "B",
              "A"
            ],
            "value": 30,
            "label": "30",
            "equalGroup": 1,
            "arcs": 1,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ],
        "dimensions": [
          {
            "id": "dBC",
            "from": "B",
            "to": "C",
            "label": "16",
            "unit": "cm",
            "side": "ABOVE",
            "style": "CURVE",
            "crossArcs": true,
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sAT"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 460,
        "height": 420
      },
      "caption": "지름 BC=16cm에 대한 원주각 ∠BAC=90°와 접현각 ∠ABC=30°를 표시한다.",
      "accessibilityDescription": "원 O에서 지름 BC=16cm, 직각 BAC, 그리고 접현각 30도가 ∠ABC=30도로 이동함을 나타낸 해설 그림이다.",
      "sourceQuote": "접선과 현이 이루는 각의 성질에 의하여",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "지름 BC=16과 원주각 ∠BAC=90°",
          "mappedTo": [
            "dBC",
            "rA"
          ]
        },
        {
          "id": "c2",
          "condition": "접선과 현의 각 ∠ABC=∠CAT=30°",
          "mappedTo": [
            "aCAT",
            "aABC"
          ]
        }
      ],
      "newVisualInformation": [
        "직각 BAC, 지름 16cm 치수 및 30° 대응각"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름 원주각 90°, 접선과 현이 이루는 각, 특수각 삼각비와 삼각형 넓이를 순차 결합한다.",
    "level": 3,
    "primaryMethod": "지름의 원주각 90°와 접선-현 각 30°로 직각삼각형 ABC의 두 변을 삼각비로 구해 넓이 32√3을 계산한다.",
    "decisiveStep": "BC=16, ∠BAC=90°, ∠ABC=30°이므로 넓이 = 1/2 × 8√3 × 8 = 32√3",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "접선과 현이 이루는 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD",
      "why": "접선과 현의 각으로 직각삼각형의 예각을 옮겨 삼각비와 넓이를 구하는 융합 문항"
    },
    "crossConceptKeys": [
      "CC_TRIG_RATIO",
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "원 $O$의 지름이고,"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "직선 $AT$는 원 $O$의 접선이다."
          },
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $8\\rm\\,cm$이고"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "$\\triangle ABC$의 넓이"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "지름에 대한 원주각 $\\angle BAC = 90^\\circ$",
            "evidenceType": "NAMED"
          },
          {
            "term": "접선과현이이루는각",
            "src": "solution",
            "quote": "접선과 현이 이루는 각의 성질에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "직각삼각형 $ABC$에서 삼각비를 이용하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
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
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "다음 그림에서 $\\overline{BC}$는 원 $O$의 지름이고, 직선 $PA$가 원 $O$의 접선일 때, $\\angle x$의 크기를 구하면? [4점]",
    "choices": [
      "$48^\\circ$",
      "$49^\\circ$",
      "$50^\\circ$",
      "$51^\\circ$",
      "$52^\\circ$"
    ],
    "answer": "⑤",
    "solution": "그림에서 $\\angle CBA = 19^\\circ$는 호 $CA$에 대한 원주각이다.\n같은 호 $CA$에 대한 중심각의 크기는 원주각의 $2$배이므로\n$$\n\\begin{aligned}\n\\angle COA &= 2 \\times 19^\\circ \\\\\n&= 38^\\circ\n\\end{aligned}\n$$\n직선 $PA$는 점 $A$에서의 접선이므로 반지름 $\\overline{OA}$와 수직이고, $\\angle OAP = 90^\\circ$이다.\n세 점 $P$, $C$, $O$가 한 직선 위에 있으므로 $\\triangle POA$의 내각의 합에서\n$$\n\\begin{aligned}\nx &= 180^\\circ - (90^\\circ + 38^\\circ) \\\\\n&= 52^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "270"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "232"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "52"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "lBC",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "C"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "tA",
            "op": "TANGENT_AT_POINT",
            "inputs": [
              "k",
              "A"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "P",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lBC",
              "tA"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "T2",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "5"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPT2",
          "refs": [
            "P",
            "T2"
          ]
        },
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "P",
        "T2"
      ],
      "hiddenPointNames": [
        "T2"
      ],
      "hiddenPointStyle": "NONE",
      "planeMarks": {
        "angles": [
          {
            "id": "aCBA",
            "refs": [
              "C",
              "B",
              "A"
            ],
            "value": 19,
            "label": "19",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aP",
            "refs": [
              "O",
              "P",
              "A"
            ],
            "value": 52,
            "label": "x",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sPT2"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 540,
        "height": 390
      },
      "caption": "지름 BC의 연장선과 접선 PA가 점 P에서 만나고 ∠CBA=19°, ∠P=x인 그림이다.",
      "accessibilityDescription": "지름 BC의 연장선과 점 A에서의 접선 PA가 점 P에서 만나며, 각 CBA는 19도, 각 CPA는 x로 주어졌다.",
      "sourceQuote": "$\\overline{BC}$는 원 $O$의 지름이고, 직선 $PA$",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "지름 BC와 접선 PA의 교점 P",
          "mappedTo": [
            "sPB",
            "sPT2",
            "P"
          ]
        },
        {
          "id": "c2",
          "condition": "∠CBA=19°, ∠CPA=x",
          "mappedTo": [
            "aCBA",
            "aP"
          ]
        }
      ],
      "newVisualInformation": [
        "원주각 19°와 접선 연장 교각 x의 문제 배치"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "270"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "232"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "52"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "lBC",
            "op": "LINE_THROUGH",
            "inputs": [
              "B",
              "C"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "tA",
            "op": "TANGENT_AT_POINT",
            "inputs": [
              "k",
              "A"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "P",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lBC",
              "tA"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ],
          "dashed": true
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "P"
      ],
      "rightAngles": [
        {
          "id": "rA",
          "refs": [
            "O",
            "A",
            "P"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aCBA",
            "refs": [
              "C",
              "B",
              "A"
            ],
            "value": 19,
            "label": "19",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aCOA",
            "refs": [
              "C",
              "O",
              "A"
            ],
            "value": 38,
            "label": "38",
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aP",
            "refs": [
              "O",
              "P",
              "A"
            ],
            "value": 52,
            "label": "52",
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "A",
            "tangent": "sPA"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 540,
        "height": 390
      },
      "caption": "반지름 OA를 그어 중심각 ∠COA=38°와 직각 ∠OAP=90°로부터 ∠x=52°를 구한다.",
      "accessibilityDescription": "보조선 OA를 그어 직각삼각형 OAP에서 중심각 38도를 이용해 각 P가 52도임을 나타낸다.",
      "sourceQuote": "중심각의 크기는 원주각의 $2$배이므로",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "보조선 OA와 중심각 ∠COA=38°",
          "mappedTo": [
            "sOA",
            "aCOA"
          ]
        },
        {
          "id": "c2",
          "condition": "∠OAP=90°와 ∠x=52°",
          "mappedTo": [
            "rA",
            "aP"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 OA, 직각 OAP, 중심각 38° 및 결과 52°"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심각 2배와 접선 수직 90°를 연결해 바로 답이 나오는 기본 복합 문항이다.",
    "level": 2,
    "primaryMethod": "원주각 19°에서 중심각 38°를 구하고 접점 직각삼각형 POA에서 90°-38°=52°를 계산한다.",
    "decisiveStep": "∠COA = 2 × 19° = 38°, ∠OAP = 90°이므로 x = 90° - 38° = 52°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "복합 각 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
      "why": "원주각을 중심각으로 바꾸고 접선 직각삼각형을 풀어내는 2단계 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "원 $O$의 지름이고,"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "직선 $PA$가 원 $O$의 접선일 때,"
          }
        ],
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle x$의 크기"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "호 $CA$에 대한 원주각이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "중심각",
            "src": "solution",
            "quote": "같은 호 $CA$에 대한 중심각의 크기는",
            "evidenceType": "NAMED"
          },
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $\\overline{OA}$와 수직이고,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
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
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "그림과 같이 원 모양의 시계가 10시 16분을 나타내고 있을 때, $\\angle APB$의 크기를 구하면? (단, 시계의 바늘은 일정한 속도로 움직인다.) [4점]",
    "choices": [
      "$74^\\circ$",
      "$76^\\circ$",
      "$78^\\circ$",
      "$80^\\circ$",
      "$82^\\circ$"
    ],
    "answer": "①",
    "solution": "시계의 시침은 $1$시간에 $30^\\circ$, $1$분에 $0.5^\\circ$씩 움직인다.\n$10$시 $16$분에 시침이 $12$시 방향에서 시계 방향으로 회전한 각도는\n$$\n\\begin{aligned}\n10 \\times 30^\\circ + 16 \\times 0.5^\\circ &= 300^\\circ + 8^\\circ \\\\\n&= 308^\\circ\n\\end{aligned}\n$$\n분침은 $1$분에 $6^\\circ$씩 움직이므로 $16$분 동안 $12$시 방향에서 회전한 각도는\n$$\n\\begin{aligned}\n16 \\times 6^\\circ = 96^\\circ\n\\end{aligned}\n$$\n따라서 두 바늘이 이루는 작은 쪽 중심각 $\\angle AOB$의 크기는\n$$\n\\begin{aligned}\n\\angle AOB &= 360^\\circ - (308^\\circ - 96^\\circ) \\\\\n&= 360^\\circ - 212^\\circ \\\\\n&= 148^\\circ\n\\end{aligned}\n$$\n같은 호 $AB$에 대한 원주각 $\\angle APB$의 크기는 중심각의 절반이므로\n$$\n\\begin{aligned}\n\\angle APB &= \\dfrac{148^\\circ}{2} \\\\\n&= 74^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "원형 시계 문자판(1~12 눈금·숫자)과 특정 시각의 시침·분침 바늘 삽화",
      "spec": "중심이 O인 원형 시계 테두리 안에 12시 기준 60개 분 눈금과 1~12 숫자 표기. 10시 16분 위치(12시 기준 시계방향 308°)에 시침 연장선 점 A, 16분 위치(시계방향 96°)에 분침 연장선 점 B를 찍고, 아래쪽 원 위의 점 P를 잡아 선분 PA, PB를 잇고 ∠APB를 구하는 문제 그림."
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "142"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "354"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "248"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ]
        },
        {
          "id": "sOB",
          "refs": [
            "O",
            "B"
          ]
        },
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "P"
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aO",
            "refs": [
              "A",
              "O",
              "B"
            ],
            "value": 148,
            "label": "148",
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aP",
            "refs": [
              "A",
              "P",
              "B"
            ],
            "value": 74,
            "label": "74",
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "arcs": [
          {
            "id": "arcAB",
            "circle": "k",
            "center": "O",
            "from": "B",
            "to": "A",
            "side": "MINOR",
            "color": "BLUE"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "P"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 440,
        "height": 400
      },
      "caption": "10시 16분에 시침과 분침이 이루는 중심각은 148°이므로 원주각은 74°이다.",
      "accessibilityDescription": "시침 끝 A와 분침 끝 B가 중심 O와 이루는 작은 쪽 각 AOB가 148도이고, 같은 호 AB에 대한 원주각 APB가 74도임을 나타내는 해설 도식이다.",
      "sourceQuote": "중심각 $\\angle AOB$의 크기는",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "10시 16분 두 바늘이 이루는 중심각 ∠AOB=148°",
          "mappedTo": [
            "aO",
            "arcAB"
          ]
        },
        {
          "id": "c2",
          "condition": "같은 호에 대한 원주각 ∠APB=74°",
          "mappedTo": [
            "aP"
          ]
        }
      ],
      "newVisualInformation": [
        "중심각 148°와 원주각 74°의 기하 도식"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시침과 분침의 각속도로 중심각을 구하고 절반으로 나누는 익숙한 실생활 문항이다.",
    "level": 2,
    "primaryMethod": "10시 16분의 시침(308°)과 분침(96°) 각도에서 작은 쪽 중심각 148°를 구해 절반인 원주각 74°를 찾는다.",
    "decisiveStep": "중심각 ∠AOB = 360° - (308° - 96°) = 148°이므로 원주각 ∠APB = 74°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "중심각과 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC",
      "why": "시계 바늘 각도에서 중심각을 구한 뒤 같은 호의 원주각으로 환산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 모양의 시계가"
          }
        ],
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle APB$의 크기"
          }
        ],
        "method": [
          {
            "term": "중심각",
            "src": "solution",
            "quote": "중심각 $\\angle AOB$의 크기는",
            "evidenceType": "NAMED"
          },
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각 $\\angle APB$의 크기는 중심각의 절반",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "일정한 속도로 움직인다",
            "justification": ""
          }
        ]
      },
      "steps": [],
      "scenarioNote": "시계 10시 16분",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "그림과 같이 무대의 길이가 $13\\rm\\,m$인 원형 극장이 있다. 원 위의 한 점에서 무대의 양 끝을 바라본 각의 크기가 $45^\\circ$일 때, 이 원형 극장의 지름의 길이를 구하면? [4점]",
    "choices": [
      "$\\dfrac{13}{2}\\sqrt{2}$",
      "$10\\sqrt{2}$",
      "$11\\sqrt{2}$",
      "$12\\sqrt{2}$",
      "$13\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "원 위의 한 점에서 길이 $13\\,\\mathrm{m}$인 무대의 양 끝을 바라본 원주각의 크기가 $45^\\circ$이다.\n같은 호를 바라보는 중심각의 크기는 원주각의 $2$배이므로\n$$\n\\begin{aligned}\n2 \\times 45^\\circ = 90^\\circ\n\\end{aligned}\n$$\n원의 중심에서 무대의 양 끝으로 두 반지름을 그으면 두 반지름의 길이를 각각 $r\\,\\mathrm{m}$라 할 때, 빗변의 길이가 $13\\,\\mathrm{m}$인 직각이등변삼각형이 만들어진다.\n피타고라스 정리에 의하여\n$$\n\\begin{aligned}\nr^2 + r^2 &= 13^2 \\\\\n2r^2 &= 169 \\\\\nr &= \\dfrac{13\\sqrt{2}}{2}\n\\end{aligned}\n$$\n따라서 구하는 원형 극장의 지름의 길이는\n$$\n\\begin{aligned}\n2r &= 2 \\times \\dfrac{13\\sqrt{2}}{2} \\\\\n&= 13\\sqrt{2}\\,(\\mathrm{m})\n\\end{aligned}\n$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "expression",
                "op": "div",
                "args": [
                  {
                    "kind": "expression",
                    "op": "mul",
                    "args": [
                      {
                        "kind": "integer",
                        "value": "13"
                      },
                      {
                        "kind": "expression",
                        "op": "sqrt",
                        "args": [
                          {
                            "kind": "integer",
                            "value": "2"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "kind": "integer",
                    "value": "2"
                  }
                ]
              }
            },
            "outputType": "CIRCLE",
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
                  "numerator": "-13",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "13",
                  "denominator": "2"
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
                  "kind": "rational",
                  "numerator": "13",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "13",
                  "denominator": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "expression",
                "op": "div",
                "args": [
                  {
                    "kind": "expression",
                    "op": "mul",
                    "args": [
                      {
                        "kind": "integer",
                        "value": "13"
                      },
                      {
                        "kind": "expression",
                        "op": "sqrt",
                        "args": [
                          {
                            "kind": "integer",
                            "value": "2"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "kind": "integer",
                    "value": "2"
                  }
                ]
              },
              "angleDeg": {
                "kind": "integer",
                "value": "270"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sBC",
          "refs": [
            "B",
            "C"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C"
      ],
      "hiddenPointNames": [
        "O",
        "A",
        "B",
        "C"
      ],
      "hiddenPointStyle": "DOT",
      "planeMarks": {
        "angles": [
          {
            "id": "aAudience",
            "refs": [
              "A",
              "C",
              "B"
            ],
            "value": 45,
            "label": "45",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "dimensions": [
          {
            "id": "dStage",
            "from": "A",
            "to": "B",
            "label": "13",
            "unit": "m",
            "side": "ABOVE",
            "style": "CURVE",
            "crossArcs": true,
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 460,
        "height": 400
      },
      "caption": "무대의 길이가 13m이고 원 위의 한 점에서 무대의 양 끝을 바라본 각이 45°인 원형 극장이다.",
      "accessibilityDescription": "원형 극장에서 길이가 13미터인 무대 양 끝을 원 위의 한 점에서 바라본 원주각이 45도인 문제 그림이다.",
      "sourceQuote": "무대의 길이가 $13\\rm\\,m$인 원형 극장",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "현의 길이 13m",
          "mappedTo": [
            "sAB",
            "dStage"
          ]
        },
        {
          "id": "c2",
          "condition": "원주각 45°",
          "mappedTo": [
            "aAudience"
          ]
        }
      ],
      "newVisualInformation": []
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "expression",
                "op": "div",
                "args": [
                  {
                    "kind": "expression",
                    "op": "mul",
                    "args": [
                      {
                        "kind": "integer",
                        "value": "13"
                      },
                      {
                        "kind": "expression",
                        "op": "sqrt",
                        "args": [
                          {
                            "kind": "integer",
                            "value": "2"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "kind": "integer",
                    "value": "2"
                  }
                ]
              }
            },
            "outputType": "CIRCLE",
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
                  "numerator": "-13",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "13",
                  "denominator": "2"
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
                  "kind": "rational",
                  "numerator": "13",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "13",
                  "denominator": "2"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "expression",
                "op": "div",
                "args": [
                  {
                    "kind": "expression",
                    "op": "mul",
                    "args": [
                      {
                        "kind": "integer",
                        "value": "13"
                      },
                      {
                        "kind": "expression",
                        "op": "sqrt",
                        "args": [
                          {
                            "kind": "integer",
                            "value": "2"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "kind": "integer",
                    "value": "2"
                  }
                ]
              },
              "angleDeg": {
                "kind": "integer",
                "value": "270"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "expression",
                "op": "div",
                "args": [
                  {
                    "kind": "expression",
                    "op": "mul",
                    "args": [
                      {
                        "kind": "integer",
                        "value": "13"
                      },
                      {
                        "kind": "expression",
                        "op": "sqrt",
                        "args": [
                          {
                            "kind": "integer",
                            "value": "2"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "kind": "integer",
                    "value": "2"
                  }
                ]
              },
              "angleDeg": {
                "kind": "integer",
                "value": "90"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sOA",
          "refs": [
            "O",
            "A"
          ],
          "dashed": true
        },
        {
          "id": "sOB",
          "refs": [
            "O",
            "B"
          ],
          "dashed": true
        },
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sBC",
          "refs": [
            "B",
            "C"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "D"
      ],
      "hiddenPointNames": [
        "O",
        "A",
        "B",
        "C",
        "D"
      ],
      "hiddenPointStyle": "DOT",
      "rightAngles": [
        {
          "id": "rO",
          "refs": [
            "A",
            "O",
            "B"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aC",
            "refs": [
              "A",
              "C",
              "B"
            ],
            "value": 45,
            "label": "45",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "dimensions": [
          {
            "id": "dAB",
            "from": "A",
            "to": "B",
            "label": "13",
            "unit": "m",
            "side": "ABOVE",
            "style": "CURVE",
            "crossArcs": true,
            "factRole": "GIVEN"
          }
        ],
        "equalLengths": [
          {
            "id": "eR",
            "count": 1,
            "segments": [
              "sOA",
              "sOB"
            ]
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C",
              "D"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 460,
        "height": 420
      },
      "caption": "45° 원주각에 대한 중심각은 90°이므로 반지름 r이 직각이등변삼각형의 등변이 되어 지름 13√2 m를 얻는다.",
      "accessibilityDescription": "무대 현 AB=13m에 대한 원주각 45도와 중심각 90도를 이용해 직각이등변삼각형 AOB에서 지름 13루트2를 구하는 해설 도식이다.",
      "sourceQuote": "빗변의 길이가 $13\\,\\mathrm{m}$인 직각이등변삼각형",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "현 AB=13m와 원주각 45°",
          "mappedTo": [
            "dAB",
            "aC"
          ]
        },
        {
          "id": "c2",
          "condition": "중심각 ∠AOB=90°와 등변 OA=OB",
          "mappedTo": [
            "rO",
            "eR"
          ]
        }
      ],
      "newVisualInformation": [
        "중심 O에서 반지름 보조선, 직각 O, 등변 눈금"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 상황 속 원주각 45°를 중심각 90°로 바꿔 직각이등변삼각형 비를 적용해야 한다.",
    "level": 3,
    "primaryMethod": "원주각 45°에서 중심각 90°(직각이등변삼각형)를 유도하고 피타고라스 정리로 지름 13√2를 구한다.",
    "decisiveStep": "중심각 90°이므로 반지름 r은 1:1:√2 비에서 13/√2 → 지름 13√2",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "중심각과 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC",
      "why": "45° 원주각을 90° 중심각으로 변환해 직각이등변삼각형으로 지름을 구하는 문항"
    },
    "crossConceptKeys": [
      "CC_ISOSCELES_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원형 극장이 있다"
          }
        ],
        "goal": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "지름의 길이를"
          }
        ],
        "method": [
          {
            "term": "중심각",
            "src": "solution",
            "quote": "중심각의 크기는 원주각의 $2$배",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각이등변삼각형",
            "src": "solution",
            "quote": "직각이등변삼각형이 만들어진다",
            "evidenceType": "NAMED"
          },
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "원형 극장 무대",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "다음 그림과 같이 네 꼭짓점이 한 원 위에 있는 $\\square ABCD$에서 각 변의 연장선의 교점을 $P$, $Q$라 하자. $\\angle APB=32^\\circ$, $\\angle BQC=21^\\circ$일 때, $\\angle x$의 크기를 구하면? [4점]",
    "choices": [
      "$62.5^\\circ$",
      "$63^\\circ$",
      "$63.5^\\circ$",
      "$64^\\circ$",
      "$64.5^\\circ$"
    ],
    "answer": "③",
    "solution": "구하는 각 $\\angle ADC = x$라 하자.\n점 $P, A, D$가 한 직선 위에 있으므로 $\\angle PDC = x$이다.\n$\\triangle PCD$에서 세 내각의 합이 $180^\\circ$이고 $\\angle APB = 32^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle PCD &= 180^\\circ - 32^\\circ - x \\\\\n&= 148^\\circ - x\n\\end{aligned}\n$$\n점 $Q, C, D$가 한 직선 위에 있으므로 $\\angle QCB = 180^\\circ - (148^\\circ - x) = 32^\\circ + x$이다.\n$\\triangle QBC$에서 $\\angle BQC = 21^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle QBC &= 180^\\circ - 21^\\circ - (32^\\circ + x) \\\\\n&= 127^\\circ - x\n\\end{aligned}\n$$\n점 $Q, B, A$가 한 직선 위에 있으므로 $\\angle ABC = 180^\\circ - (127^\\circ - x) = 53^\\circ + x$이다.\n$\\square ABCD$는 원에 내접하므로 마주 보는 두 내각의 크기의 합이 $180^\\circ$이다.\n$$\n\\begin{aligned}\n(53^\\circ + x) + x &= 180^\\circ \\\\\n2x &= 127^\\circ \\\\\nx &= 63.5^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
        "nodes": [
          {
            "id": "Q",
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
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "6"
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
            "id": "D",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "12"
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
            "id": "XQ",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "Q"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "XC",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "C"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "XD",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "D"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "UQ",
            "op": "POLAR_POINT",
            "inputs": [
              "Q",
              "XQ"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "1"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "21"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "UC",
            "op": "POLAR_POINT",
            "inputs": [
              "C",
              "XC"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "1"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "169",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "UD",
            "op": "POLAR_POINT",
            "inputs": [
              "D",
              "XD"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "1"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "233",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lQB",
            "op": "LINE_THROUGH",
            "inputs": [
              "Q",
              "UQ"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lBC",
            "op": "LINE_THROUGH",
            "inputs": [
              "C",
              "UC"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lAD",
            "op": "LINE_THROUGH",
            "inputs": [
              "D",
              "UD"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "B",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lQB",
              "lBC"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lQB",
              "lAD"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lBC",
              "lAD"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "k",
            "op": "CIRCLE_THROUGH_3",
            "inputs": [
              "A",
              "B",
              "C"
            ],
            "args": {},
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sBC",
          "refs": [
            "B",
            "C"
          ]
        },
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sAD",
          "refs": [
            "A",
            "D"
          ]
        },
        {
          "id": "sQB",
          "refs": [
            "Q",
            "B"
          ]
        },
        {
          "id": "sBA",
          "refs": [
            "B",
            "A"
          ]
        },
        {
          "id": "sQC",
          "refs": [
            "Q",
            "C"
          ]
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ]
        }
      ],
      "displayPoints": [
        "P",
        "Q",
        "A",
        "B",
        "C",
        "D"
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aP",
            "refs": [
              "A",
              "P",
              "B"
            ],
            "value": 32,
            "label": "32",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aQ",
            "refs": [
              "B",
              "Q",
              "C"
            ],
            "value": 21,
            "label": "21",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aD",
            "refs": [
              "A",
              "D",
              "C"
            ],
            "value": 63.5,
            "label": "x",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C",
              "D"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 560,
        "height": 500
      },
      "caption": "원에 내접하는 사각형 ABCD의 변 연장선 교점 P, Q에서 ∠APB=32°, ∠BQC=21°, ∠ADC=x를 나타낸다.",
      "accessibilityDescription": "원에 내접한 사각형 ABCD의 연장선 교점 P에서 32도, Q에서 21도가 주어지고 각 ADC가 x로 표시되어 있다.",
      "sourceQuote": "$\\angle APB=32^\\circ$, $\\angle BQC=21^\\circ$",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "사각형 ABCD가 한 원 위",
          "mappedTo": [
            "k",
            "A",
            "B",
            "C",
            "D"
          ]
        },
        {
          "id": "c2",
          "condition": "∠APB=32°, ∠BQC=21°, ∠ADC=x",
          "mappedTo": [
            "aP",
            "aQ",
            "aD"
          ]
        }
      ],
      "newVisualInformation": [
        "내접사각형과 연장선 교각 32°, 21°, 미지각 x"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
        "nodes": [
          {
            "id": "Q",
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
            "id": "C",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "6"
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
            "id": "D",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "12"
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
            "id": "XQ",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "Q"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "XC",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "C"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "XD",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "D"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "UQ",
            "op": "POLAR_POINT",
            "inputs": [
              "Q",
              "XQ"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "1"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "21"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "UC",
            "op": "POLAR_POINT",
            "inputs": [
              "C",
              "XC"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "1"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "169",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "UD",
            "op": "POLAR_POINT",
            "inputs": [
              "D",
              "XD"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "1"
              },
              "angleDeg": {
                "kind": "rational",
                "numerator": "233",
                "denominator": "2"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lQB",
            "op": "LINE_THROUGH",
            "inputs": [
              "Q",
              "UQ"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lBC",
            "op": "LINE_THROUGH",
            "inputs": [
              "C",
              "UC"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lAD",
            "op": "LINE_THROUGH",
            "inputs": [
              "D",
              "UD"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "B",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lQB",
              "lBC"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lQB",
              "lAD"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lBC",
              "lAD"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "k",
            "op": "CIRCLE_THROUGH_3",
            "inputs": [
              "A",
              "B",
              "C"
            ],
            "args": {},
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sPB",
          "refs": [
            "P",
            "B"
          ]
        },
        {
          "id": "sBC",
          "refs": [
            "B",
            "C"
          ]
        },
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ]
        },
        {
          "id": "sAD",
          "refs": [
            "A",
            "D"
          ]
        },
        {
          "id": "sQB",
          "refs": [
            "Q",
            "B"
          ]
        },
        {
          "id": "sBA",
          "refs": [
            "B",
            "A"
          ]
        },
        {
          "id": "sQC",
          "refs": [
            "Q",
            "C"
          ]
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ]
        }
      ],
      "displayPoints": [
        "P",
        "Q",
        "A",
        "B",
        "C",
        "D"
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aP",
            "refs": [
              "A",
              "P",
              "B"
            ],
            "value": 32,
            "label": "32",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aQ",
            "refs": [
              "B",
              "Q",
              "C"
            ],
            "value": 21,
            "label": "21",
            "style": "ARC",
            "factRole": "GIVEN"
          },
          {
            "id": "aB",
            "refs": [
              "A",
              "B",
              "C"
            ],
            "value": 116.5,
            "label": "116.5",
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aD",
            "refs": [
              "A",
              "D",
              "C"
            ],
            "value": 63.5,
            "label": "63.5",
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C",
              "D"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 560,
        "height": 500
      },
      "caption": "연장선 두 외각 32°, 21°로 맞은편 내각 ∠ABC=116.5°를 유도해 x=63.5°를 구한다.",
      "accessibilityDescription": "두 연장선 외각 32도와 21도로부터 내접사각형의 두 대각 116.5도와 63.5도가 합이 180도가 됨을 표시한 해설 그림이다.",
      "sourceQuote": "마주 보는 두 내각의 크기의 합이 $180^\\circ$",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "연장선 삼각형 외각에서 ∠ABC=116.5°",
          "mappedTo": [
            "aP",
            "aQ",
            "aB"
          ]
        },
        {
          "id": "c2",
          "condition": "내접사각형 대각 합 180°로 ∠ADC=63.5°",
          "mappedTo": [
            "aD"
          ]
        }
      ],
      "newVisualInformation": [
        "내접사각형의 두 대각 116.5°와 63.5° 표시"
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 연장선 교점을 거쳐 미지수 x를 포함한 각을 연쇄 추적해야 하므로 사고 단계가 높은 문항이다.",
    "level": 4,
    "primaryMethod": "연장선 삼각형들의 외각·내각 합으로 ∠ABC를 x로 표현한 뒤 내접사각형 대각 합 180° 방정식을 푼다.",
    "decisiveStep": "(53°+x)+x=180°에서 2x=127°, x=63.5°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "내접사각형의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 내접사각형 대각과 연장선 방정식 전용 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "한 원 위에 있는"
          },
          {
            "term": "사각형",
            "src": "stem",
            "quote": "$\\square ABCD$에서"
          }
        ],
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle x$의 크기"
          }
        ],
        "method": [
          {
            "term": "내각",
            "src": "solution",
            "quote": "세 내각의 합이 $180^\\circ$",
            "evidenceType": "NAMED"
          },
          {
            "term": "원에내접하는사각형",
            "src": "solution",
            "quote": "$\\square ABCD$는 원에 내접하므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "아래의 활동을 보고 (가)에 들어갈 내용으로 옳은 것은? [4점]\n\n1. 아래 그림과 같이 직각자의 꼭짓점이 원 위에 오도록 하고 자와 원이 만나는 두 점을 $W$와 $X$로 표시한다.\n2. 선분 $WX$를 긋는다.\n3. 직각자를 돌려 다시 꼭짓점이 원 위에 오도록 하고 자와 원이 만나는 두 점을 $Y$와 $Z$로 표시한다.\n4. 선분 $YZ$를 그으면 $\\overline{WX}$와 $\\overline{YZ}$의 교점이 원의 중심이다.\n\n$\\overline{WX}$와 $\\overline{YZ}$의 교점이 원의 중심인 이유는 아래와 같다.\n\n(가)\n\n따라서 $\\overline{WX}$와 $\\overline{YZ}$의 교점이 원의 중심이다.",
    "choices": [
      "원의 중심에서 현에 내린 수선은 그 현을 이등분한다.",
      "$\\overline{WX}$, $\\overline{YZ}$는 각각 원주각이 직각인 현이므로 원의 지름이다.",
      "한 원에서 중심으로부터 같은 거리에 있는 두 현 $\\overline{WX}$, $\\overline{YZ}$의 길이는 서로 같다.",
      "원에서 두 현 $\\overline{WX}$, $\\overline{YZ}$의 수직이등분선은 그 원의 중심을 지난다.",
      "한 원에서 길이가 같은 두 현 $\\overline{WX}$, $\\overline{YZ}$는 원의 중심으로부터 서로 같은 거리에 있다."
    ],
    "answer": "②",
    "solution": "직각자의 꼭짓점을 원 위에 놓았으므로 두 직각자의 변이 원 위에서 이루는 원주각의 크기는 $90^\\circ$이다.\n크기가 $90^\\circ$인 원주각이 바라보는 현은 원의 지름이므로 처음 그은 $\\overline{WX}$는 원의 지름이다.\n직각자를 돌려 그은 선분 $\\overline{YZ}$도 마찬가지로 원주각이 $90^\\circ$인 현이므로 원의 지름이다.\n원의 모든 지름은 원의 중심을 지나므로 두 지름 $\\overline{WX}$와 $\\overline{YZ}$의 교점이 곧 원의 중심이다.\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "폭이 있는 L자형 직각자 도구가 원 위에 놓인 2단계 활동 삽화",
      "spec": "상하 2패널 구성. 위 패널은 원 위에 L자형 직각자 꼭짓점을 대고 두 변이 원과 만나는 점 W, X를 이어 현 WX를 긋는 그림. 아래 패널은 직각자를 다른 위치로 돌려 Y, Z를 찍고 두 선분 WX, YZ가 원 안에서 교차하는 활동 그림."
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "id": "U",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "W",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "U"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "205"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "X",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "U"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "25"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "Y",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "U"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "150"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "Z",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "U"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "330"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "U"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "115"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "U"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "70"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sWX",
          "refs": [
            "W",
            "X"
          ]
        },
        {
          "id": "sYZ",
          "refs": [
            "Y",
            "Z"
          ]
        },
        {
          "id": "sWA",
          "refs": [
            "W",
            "A"
          ],
          "dashed": true
        },
        {
          "id": "sXA",
          "refs": [
            "X",
            "A"
          ],
          "dashed": true
        },
        {
          "id": "sYB",
          "refs": [
            "Y",
            "B"
          ],
          "dashed": true
        },
        {
          "id": "sZB",
          "refs": [
            "Z",
            "B"
          ],
          "dashed": true
        }
      ],
      "displayPoints": [
        "O",
        "W",
        "X",
        "Y",
        "Z",
        "A",
        "B"
      ],
      "hiddenPointNames": [
        "A",
        "B"
      ],
      "hiddenPointStyle": "DOT",
      "rightAngles": [
        {
          "id": "rA",
          "refs": [
            "W",
            "A",
            "X"
          ]
        },
        {
          "id": "rB",
          "refs": [
            "Y",
            "B",
            "Z"
          ]
        }
      ],
      "planeMarks": {
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "W",
              "X",
              "Y",
              "Z",
              "A",
              "B"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 440,
        "height": 400
      },
      "caption": "90° 원주각이 바라보는 두 현 WX와 YZ는 모두 지름이므로 교점이 원의 중심 O이다.",
      "accessibilityDescription": "원 위의 두 점에서 직각 원주각을 이루는 현 WX와 YZ가 모두 원의 중심 O에서 교차하는 지름임을 나타내는 해설 도식이다.",
      "sourceQuote": "원주각이 직각인 현이므로 원의 지름이다",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "직각 원주각의 두 현 WX, YZ",
          "mappedTo": [
            "rA",
            "rB",
            "sWX",
            "sYZ"
          ]
        },
        {
          "id": "c2",
          "condition": "두 지름의 교점이 원의 중심 O",
          "mappedTo": [
            "O"
          ]
        }
      ],
      "newVisualInformation": [
        "두 직각 원주각과 두 지름 WX, YZ의 교점 O 강조"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "활동 절차에서 직각 원주각의 현이 지름이라는 핵심 원리를 바로 연결하는 개념 판정 문항이다.",
    "level": 2,
    "primaryMethod": "직각자의 꼭짓점이 원 위에 있으므로 원주각 90°에 대한 현 WX와 YZ가 모두 지름이 되어 교점이 중심이다.",
    "decisiveStep": "90° 원주각이 바라보는 현 WX, YZ는 각각 원의 지름이므로 교점이 중심이다.",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "반원에 대한 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC",
      "why": "직각 원주각과 지름의 성질을 이용한 원의 중심 작도 원리를 판정하는 문항"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_CENTER_CONSTRUCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "옳은 것 고르기",
      "slots": {
        "given": [
          {
            "term": "직각",
            "src": "stem",
            "quote": "직각자의 꼭짓점이 원 위에"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각의 크기는 $90^\\circ$이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "지름",
            "src": "solution",
            "quote": "바라보는 현은 원의 지름이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "직각자로 원의 중심 찾기",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "그림과 같이 $\\angle BCA=90^\\circ$, $\\overline{BC}=24$, $\\overline{AC}=7$인 직각삼각형 $ABC$가 있다. $\\overline{AB}$의 중점 $M$과 $\\overline{BC}$의 중점 $N$에 대하여 $\\overline{MN}$의 연장선 위에 $\\overline{ND}=9$가 되도록 점 $D$를 잡는다. 또 $\\overline{AC}$의 연장선 위에 $\\overline{ND}=\\overline{CE}$가 되도록 점 $E$를 잡는다. $\\angle ADC=x^\\circ$일 때, $\\sin x$를 구하는 과정이다. 아래의 (가), (나)에 들어갈 내용을 바르게 짝지은 것은? [5점]\n\n선분 $BD$를 긋고 나면\n삼각형 $BND$는 직각삼각형이므로\n$9^2+12^2=\\overline{BD}^2$, $\\overline{BD}=15$\n삼각형 $AED$는 직각삼각형이므로\n$12^2+16^2=\\overline{AD}^2$, $\\overline{AD}=20$\n삼각형 $ABC$는 직각삼각형이므로\n$24^2+7^2=\\overline{AB}^2$, $\\overline{AB}=25$\n$\\overline{AD}^2+\\overline{BD}^2=\\overline{AB}^2$이 성립하므로\n삼각형 $ABD$는 직각삼각형이다.\n그러므로 $A$, $B$, $D$, $C$는 한 원 위에 있다.\n호 $AC$에 대한 크기가 같은 원주각이므로 (가)\n$\\sin x=$ (나)",
    "choices": [
      "(가) $\\angle BDA=\\angle BCA$, (나) $\\dfrac{7}{25}$",
      "(가) $\\angle BDA=\\angle BCA$, (나) $\\dfrac{24}{25}$",
      "(가) $\\angle ADC=\\angle ANC$, (나) $\\dfrac{7}{25}$",
      "(가) $\\angle ABC=\\angle ADC$, (나) $\\dfrac{24}{25}$",
      "(가) $\\angle ABC=\\angle ADC$, (나) $\\dfrac{7}{25}$"
    ],
    "answer": "⑤",
    "solution": "점 $N$은 $\\overline{BC}$의 중점이므로 $\\overline{BN}=\\overline{CN}=24\\div 2=12$이다.\n$\\overline{ND}=\\overline{CE}=9$이고 사각형 $CEDN$은 직사각형이므로 $\\overline{AE}=7+9=16$, $\\overline{ED}=12$이다.\n직각삼각형 $BND$에서\n$$\n\\begin{aligned}\n\\overline{BD}^2 &= 12^2 + 9^2 = 225 \\\\\n\\overline{BD} &= 15\n\\end{aligned}\n$$\n직각삼각형 $AED$에서\n$$\n\\begin{aligned}\n\\overline{AD}^2 &= 16^2 + 12^2 = 400 \\\\\n\\overline{AD} &= 20\n\\end{aligned}\n$$\n직각삼각형 $ABC$에서 $\\overline{AB}^2 = 7^2 + 24^2 = 625$이므로 $\\overline{AB}=25$이다.\n이때 $\\overline{AD}^2 + \\overline{BD}^2 = 400 + 225 = 625 = \\overline{AB}^2$이므로 피타고라스 정리의 역에 의하여 $\\angle ADB = 90^\\circ$이다.\n$\\angle ACB = \\angle ADB = 90^\\circ$이므로 네 점 $A, B, C, D$는 $\\overline{AB}$를 지름으로 하는 한 원 위에 있다.\n같은 호 $AC$에 대한 원주각이므로 (가)는 $\\angle ABC = \\angle ADC$이다.\n따라서 직각삼각형 $ABC$에서\n$$\n\\begin{aligned}\n\\sin x &= \\sin(\\angle ABC) \\\\\n&= \\dfrac{\\overline{AC}}{\\overline{AB}} \\\\\n&= \\dfrac{7}{25}\n\\end{aligned}\n$$\n이므로 (나)는 $\\dfrac{7}{25}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
        "nodes": [
          {
            "id": "C",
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
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "7"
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
                  "value": "24"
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
            "id": "M",
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "N",
            "op": "MIDPOINT",
            "inputs": [
              "B",
              "C"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "D",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "N"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "0"
              },
              "dy": {
                "kind": "integer",
                "value": "-9"
              }
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "E",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "C"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "0"
              },
              "dy": {
                "kind": "integer",
                "value": "-9"
              }
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [],
      "displaySegments": [
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sCB",
          "refs": [
            "C",
            "B"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sMN",
          "refs": [
            "M",
            "N"
          ]
        },
        {
          "id": "sND",
          "refs": [
            "N",
            "D"
          ]
        },
        {
          "id": "sCE",
          "refs": [
            "C",
            "E"
          ]
        },
        {
          "id": "sED",
          "refs": [
            "E",
            "D"
          ]
        },
        {
          "id": "sAD",
          "refs": [
            "A",
            "D"
          ]
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ]
        }
      ],
      "displayPoints": [
        "A",
        "B",
        "C",
        "M",
        "N",
        "D",
        "E"
      ],
      "rightAngles": [
        {
          "id": "rC",
          "refs": [
            "A",
            "C",
            "B"
          ]
        },
        {
          "id": "rE",
          "refs": [
            "C",
            "E",
            "D"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aD",
            "refs": [
              "A",
              "D",
              "C"
            ],
            "value": 16.260204708311957,
            "label": "x",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 540,
        "height": 420
      },
      "caption": "직각삼각형 ABC와 중점 M, N, 연장선 위의 점 D, E 및 각 ADC=x를 나타낸 그림이다.",
      "accessibilityDescription": "직각삼각형 ABC에서 중점 M, N과 연장선 위 점 D, E가 있고 직각 C, E와 각 ADC=x가 표시된 문제 그림이다.",
      "sourceQuote": "직각삼각형 $ABC$가 있다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "∠BCA=90°, ∠CED=90°",
          "mappedTo": [
            "rC",
            "rE"
          ]
        },
        {
          "id": "c2",
          "condition": "M, N 중점과 점 D, E 및 ∠ADC=x",
          "mappedTo": [
            "M",
            "N",
            "D",
            "E",
            "aD"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 BD와 외접원 없는 순수 발문 도형 배치"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
        "nodes": [
          {
            "id": "C",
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
                  "value": "0"
                },
                {
                  "kind": "integer",
                  "value": "7"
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
                  "value": "24"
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
            "id": "M",
            "op": "MIDPOINT",
            "inputs": [
              "A",
              "B"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "N",
            "op": "MIDPOINT",
            "inputs": [
              "B",
              "C"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "D",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "N"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "0"
              },
              "dy": {
                "kind": "integer",
                "value": "-9"
              }
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "E",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "C"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "0"
              },
              "dy": {
                "kind": "integer",
                "value": "-9"
              }
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "M"
            ],
            "args": {
              "radius": {
                "kind": "rational",
                "numerator": "25",
                "denominator": "2"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sAC",
          "refs": [
            "A",
            "C"
          ]
        },
        {
          "id": "sCB",
          "refs": [
            "C",
            "B"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sMN",
          "refs": [
            "M",
            "N"
          ]
        },
        {
          "id": "sND",
          "refs": [
            "N",
            "D"
          ]
        },
        {
          "id": "sCE",
          "refs": [
            "C",
            "E"
          ]
        },
        {
          "id": "sED",
          "refs": [
            "E",
            "D"
          ]
        },
        {
          "id": "sAD",
          "refs": [
            "A",
            "D"
          ]
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ]
        },
        {
          "id": "sBD",
          "refs": [
            "B",
            "D"
          ],
          "dashed": true
        }
      ],
      "displayPoints": [
        "A",
        "B",
        "C",
        "M",
        "N",
        "D",
        "E"
      ],
      "rightAngles": [
        {
          "id": "rC",
          "refs": [
            "A",
            "C",
            "B"
          ]
        },
        {
          "id": "rE",
          "refs": [
            "C",
            "E",
            "D"
          ]
        },
        {
          "id": "rD",
          "refs": [
            "A",
            "D",
            "B"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aB",
            "refs": [
              "A",
              "B",
              "C"
            ],
            "value": 16.260204708311957,
            "noLabel": true,
            "equalGroup": 1,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aD",
            "refs": [
              "A",
              "D",
              "C"
            ],
            "value": 16.260204708311957,
            "noLabel": true,
            "equalGroup": 1,
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "callouts": [
          {
            "id": "k1",
            "kind": "ANGLE",
            "vertex": "D",
            "rays": [
              "A",
              "C"
            ],
            "at": "BELOW",
            "radius": 10,
            "link": "VERTEX",
            "angles": [
              {
                "id": "aDc",
                "refs": [
                  "A",
                  "D",
                  "C"
                ],
                "value": 16.260204708311957,
                "label": "x",
                "style": "ARC",
                "factRole": "CONCLUSION"
              }
            ]
          },
          {
            "id": "k2",
            "kind": "SEGMENT",
            "path": [
              "C",
              "B"
            ],
            "at": "ABOVE",
            "scale": 0.6,
            "orientation": "HORIZONTAL",
            "link": "NONE",
            "dimensions": [
              {
                "id": "dBC",
                "from": "C",
                "to": "B",
                "label": "24",
                "side": "ABOVE",
                "factRole": "GIVEN"
              }
            ]
          }
        ],
        "dimensions": [
          {
            "id": "dAC",
            "from": "A",
            "to": "C",
            "label": "7",
            "style": "CURVE",
            "side": "LEFT",
            "crossArcs": true,
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C",
              "D"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 720,
        "height": 600
      },
      "caption": "AD²+BD²=AB²에서 A,B,C,D가 지름 AB의 원 위에 있으므로 ∠ABC=∠ADC=x이고 sin x=7/25이다.",
      "accessibilityDescription": "BC=24, AC=7, ND=9일 때 보조선 BD를 그어 점 A,B,C,D가 지름 AB의 원 위에 있고 원주각 ABC와 ADC가 같음을 나타낸다.",
      "sourceQuote": "네 점 $A, B, C, D$는 $\\overline{AB}$를 지름으로",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "BC=24, AC=7",
          "mappedTo": [
            "dBC",
            "dAC"
          ]
        },
        {
          "id": "c2",
          "condition": "보조선 BD와 ∠ADB=90°, 공원점 원 k",
          "mappedTo": [
            "sBD",
            "rD",
            "k"
          ]
        },
        {
          "id": "c3",
          "condition": "같은 호 AC의 원주각 ∠ABC=∠ADC",
          "mappedTo": [
            "aB",
            "aD"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 BD, 지름 AB의 외접원, 직각 ADB 및 같은 원주각 표시"
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 역을 이용한 직각 판별, 네 점 공원점 추론, 원주각 전환, 삼각비 계산이 단계적으로 결합되어 있다.",
    "level": 4,
    "primaryMethod": "피타고라스 역으로 ∠ADB=90°를 확인해 A,B,C,D 공원점을 보인 뒤 같은 호의 원주각과 삼각비로 sin x=7/25를 구한다.",
    "decisiveStep": "AD²+BD²=400+225=625=AB²이므로 네 점이 한 원 위, sin x=AC/AB=7/25",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "네 점이 한 원 위에 있을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 공원점 판별과 삼각비 결합 전용 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_TRIG_RATIO"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "빈칸 채우기",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "stem",
            "quote": "직각삼각형 $ABC$가 있다"
          },
          {
            "term": "지름",
            "src": "solution",
            "quote": "지름으로 하는 한 원 위에"
          }
        ],
        "goal": [
          {
            "term": "삼각비",
            "src": "stem",
            "quote": "$\\sin x$를 구하는"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리의 역에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "원주각",
            "src": "solution",
            "quote": "같은 호 $AC$에 대한 원주각",
            "evidenceType": "NAMED"
          },
          {
            "term": "삼각비",
            "src": "solution",
            "quote": "직각삼각형 $ABC$에서",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형의 대변과 빗변의 비로 사인 값을 계산함"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "그림에서 $\\widehat{UV}=\\widehat{VW}$일 때, 원주각의 크기와 호의 길이 사이의 관계를 이용하여 $\\triangle TUV$와 닮은 삼각형인 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? (단, $\\angle VWX\\ne\\angle UXV$, $\\angle UTX\\ne\\angle TUX$) [5점]\n\n&lt;보기&gt;\nㄱ. $\\triangle TXW$\nㄴ. $\\triangle TUW$\nㄷ. $\\triangle UXV$\nㄹ. $\\triangle TVW$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ"
    ],
    "answer": "②",
    "solution": "호 $UV$와 호 $VW$의 길이가 같으므로 같은 길이의 호에 대한 원주각의 크기는 같다.\n따라서 $\\angle UTV = \\angle VTW$이다.\n점 $T, X, V$가 한 직선 위에 있으므로 $\\angle UTV = \\angle XTW$이다.\n또한 같은 호 $TU$에 대한 원주각이므로 $\\angle TVU = \\angle TWU = \\angle TWX$이다.\n두 쌍의 대응각의 크기가 각각 같으므로 $\\triangle TUV \\sim \\triangle TXW$이다. 따라서 ㄱ은 옳다.\n같은 호 $VW$에 대한 원주각이므로 $\\angle VUW = \\angle VTW = \\angle UTV$이다.\n점 $U, X, W$가 한 직선 위에 있으므로 $\\angle VUX = \\angle UTV$이고, 점 $T, X, V$가 한 직선 위에 있으므로 $\\angle UVX = \\angle UVT$이다.\n두 쌍의 대응각의 크기가 각각 같으므로 $\\triangle TUV \\sim \\triangle UXV$이다. 따라서 ㄷ도 옳다.\nㄴ과 ㄹ은 주어진 각 조건만으로 두 쌍의 대응각이 같음이 성립하지 않는다.\n따라서 닮은 삼각형은 ㄱ, ㄷ이고 정답은 ②이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "R0",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "T",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "R0"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "45"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "U",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "R0"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "180"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "V",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "R0"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "240"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "W",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "R0"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "300"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "lTV",
            "op": "LINE_THROUGH",
            "inputs": [
              "T",
              "V"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lUW",
            "op": "LINE_THROUGH",
            "inputs": [
              "U",
              "W"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "X",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lTV",
              "lUW"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sTU",
          "refs": [
            "T",
            "U"
          ]
        },
        {
          "id": "sUV",
          "refs": [
            "U",
            "V"
          ]
        },
        {
          "id": "sVW",
          "refs": [
            "V",
            "W"
          ]
        },
        {
          "id": "sWT",
          "refs": [
            "W",
            "T"
          ]
        },
        {
          "id": "sTV",
          "refs": [
            "T",
            "V"
          ]
        },
        {
          "id": "sUW",
          "refs": [
            "U",
            "W"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "T",
        "U",
        "V",
        "W",
        "X"
      ],
      "hiddenPointNames": [
        "O"
      ],
      "hiddenPointStyle": "NONE",
      "planeMarks": {
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "T",
              "U",
              "V",
              "W"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 460,
        "height": 420
      },
      "caption": "원 위의 네 점 T, U, V, W와 대각선 TV, UW의 교점 X를 나타낸 그림이다.",
      "accessibilityDescription": "원 위에 네 점 T, U, V, W가 차례로 있고 대각선 TV와 UW가 점 X에서 만나는 문제 그림이다.",
      "sourceQuote": "원주각의 크기와 호의 길이 사이의 관계",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "원 위 네 점 T, U, V, W와 대각선 교점 X",
          "mappedTo": [
            "k",
            "T",
            "U",
            "V",
            "W",
            "X"
          ]
        }
      ],
      "newVisualInformation": [
        "호 UV=호 VW를 만족하는 원 내접사각형 TUVW와 교점 X"
      ]
    },
    "solutionPlan": {
      "capability": "composite-panels-v1",
      "columns": 2,
      "caption": "같은 호의 원주각으로 △TUV, △TXW, △UXV의 두 쌍 대응각이 같음을 보인다.",
      "accessibilityDescription": "세 삼각형 TUV, TXW, UXV를 분리해 한 호와 두 호로 표시한 대응각이 각각 같아 AA 닮음임을 비교한다.",
      "sourceQuote": "두 쌍의 대응각의 크기가 각각 같으므로",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "호 UV=호 VW로 ∠UTV=∠VTW",
          "mappedTo": [
            "p1",
            "p2"
          ]
        },
        {
          "id": "c2",
          "condition": "호 TU 원주각 ∠TVU=∠TWU",
          "mappedTo": [
            "p1",
            "p2"
          ]
        },
        {
          "id": "c3",
          "condition": "호 VW 원주각 ∠VUW=∠VTW 및 공통각 ∠UVX",
          "mappedTo": [
            "p1",
            "p3"
          ]
        }
      ],
      "newVisualInformation": [
        "△TUV, △TXW(ㄱ), △UXV(ㄷ) 분리 및 1호·2호 대응각 표시"
      ],
      "panels": [
        {
          "caption": {
            "text": "△TUV (기준)"
          },
          "plan": {
            "capability": "construction-spike-v1",
            "mathPlan": {
              "schemaVersion": "construction-spike-v1",
              "realization": {
                "recipeId": "PLANE_FIGURE_v1",
                "unit": "source-length",
                "reflectionEquivalent": false
              },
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
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "R0",
                  "op": "TRANSLATE_POINT",
                  "inputs": [
                    "O"
                  ],
                  "args": {
                    "dx": {
                      "kind": "integer",
                      "value": "1"
                    },
                    "dy": {
                      "kind": "integer",
                      "value": "0"
                    }
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "T",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "45"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "U",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "180"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "V",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "240"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                }
              ]
            },
            "axisTickValues": {
              "x": [],
              "y": []
            },
            "displayLines": [],
            "displayCircles": [],
            "displaySegments": [
              {
                "id": "sTU",
                "refs": [
                  "T",
                  "U"
                ]
              },
              {
                "id": "sUV",
                "refs": [
                  "U",
                  "V"
                ]
              },
              {
                "id": "sVT",
                "refs": [
                  "V",
                  "T"
                ]
              }
            ],
            "displayPoints": [
              "O",
              "T",
              "U",
              "V"
            ],
            "hiddenPointNames": [
              "O"
            ],
            "hiddenPointStyle": "NONE",
            "planeMarks": {
              "angles": [
                {
                  "id": "aT",
                  "refs": [
                    "U",
                    "T",
                    "V"
                  ],
                  "value": 30,
                  "arcs": 1,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aV",
                  "refs": [
                    "T",
                    "V",
                    "U"
                  ],
                  "value": 67.5,
                  "arcs": 2,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                }
              ]
            },
            "coordinateCanvas": {
              "width": 384,
              "height": 330
            }
          }
        },
        {
          "caption": {
            "text": "ㄱ: △TXW (AA 닮음)"
          },
          "plan": {
            "capability": "construction-spike-v1",
            "mathPlan": {
              "schemaVersion": "construction-spike-v1",
              "realization": {
                "recipeId": "PLANE_FIGURE_v1",
                "unit": "source-length",
                "reflectionEquivalent": false
              },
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
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "R0",
                  "op": "TRANSLATE_POINT",
                  "inputs": [
                    "O"
                  ],
                  "args": {
                    "dx": {
                      "kind": "integer",
                      "value": "1"
                    },
                    "dy": {
                      "kind": "integer",
                      "value": "0"
                    }
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "T",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "45"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "U",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "180"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "V",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "240"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "W",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "300"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "lTV",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "T",
                    "V"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "lUW",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "U",
                    "W"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "X",
                  "op": "LINE_INTERSECTION",
                  "inputs": [
                    "lTV",
                    "lUW"
                  ],
                  "args": {},
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                }
              ]
            },
            "axisTickValues": {
              "x": [],
              "y": []
            },
            "displayLines": [],
            "displayCircles": [],
            "displaySegments": [
              {
                "id": "sTX",
                "refs": [
                  "T",
                  "X"
                ]
              },
              {
                "id": "sXW",
                "refs": [
                  "X",
                  "W"
                ]
              },
              {
                "id": "sWT",
                "refs": [
                  "W",
                  "T"
                ]
              }
            ],
            "displayPoints": [
              "O",
              "T",
              "U",
              "V",
              "W",
              "X"
            ],
            "hiddenPointNames": [
              "O",
              "U",
              "V"
            ],
            "hiddenPointStyle": "NONE",
            "planeMarks": {
              "angles": [
                {
                  "id": "aT",
                  "refs": [
                    "X",
                    "T",
                    "W"
                  ],
                  "value": 30,
                  "arcs": 1,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aW",
                  "refs": [
                    "T",
                    "W",
                    "X"
                  ],
                  "value": 67.5,
                  "arcs": 2,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                }
              ]
            },
            "coordinateCanvas": {
              "width": 384,
              "height": 330
            }
          }
        },
        {
          "caption": {
            "text": "ㄷ: △UXV (AA 닮음)"
          },
          "plan": {
            "capability": "construction-spike-v1",
            "mathPlan": {
              "schemaVersion": "construction-spike-v1",
              "realization": {
                "recipeId": "PLANE_FIGURE_v1",
                "unit": "source-length",
                "reflectionEquivalent": false
              },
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
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "R0",
                  "op": "TRANSLATE_POINT",
                  "inputs": [
                    "O"
                  ],
                  "args": {
                    "dx": {
                      "kind": "integer",
                      "value": "1"
                    },
                    "dy": {
                      "kind": "integer",
                      "value": "0"
                    }
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "T",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "45"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "U",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "180"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "V",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "240"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "W",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "O",
                    "R0"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "5"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "300"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "lTV",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "T",
                    "V"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "lUW",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "U",
                    "W"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "X",
                  "op": "LINE_INTERSECTION",
                  "inputs": [
                    "lTV",
                    "lUW"
                  ],
                  "args": {},
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                }
              ]
            },
            "axisTickValues": {
              "x": [],
              "y": []
            },
            "displayLines": [],
            "displayCircles": [],
            "displaySegments": [
              {
                "id": "sUX",
                "refs": [
                  "U",
                  "X"
                ]
              },
              {
                "id": "sXV",
                "refs": [
                  "X",
                  "V"
                ]
              },
              {
                "id": "sVU",
                "refs": [
                  "V",
                  "U"
                ]
              }
            ],
            "displayPoints": [
              "O",
              "T",
              "U",
              "V",
              "W",
              "X"
            ],
            "hiddenPointNames": [
              "O",
              "T",
              "W"
            ],
            "hiddenPointStyle": "NONE",
            "planeMarks": {
              "angles": [
                {
                  "id": "aU",
                  "refs": [
                    "V",
                    "U",
                    "X"
                  ],
                  "value": 30,
                  "arcs": 1,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aV",
                  "refs": [
                    "U",
                    "V",
                    "X"
                  ],
                  "value": 67.5,
                  "arcs": 2,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                }
              ]
            },
            "coordinateCanvas": {
              "width": 384,
              "height": 330
            }
          }
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 삼각형의 대응각을 같은 호의 원주각으로 일일이 찾아 AA 닮음 여부를 가려내야 하는 고난도 문항이다.",
    "level": 4,
    "primaryMethod": "같은 호 UV=VW에서 얻은 원주각 같음과 호 TU, 호 VW의 원주각 성질로 AA 닮음인 삼각형 ㄱ, ㄷ을 찾는다.",
    "decisiveStep": "∠UTV=∠VTW와 호 TU, 호 VW 원주각으로 △TXW(ㄱ)와 △UXV(ㄷ)가 AA 닮음",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "같은 호에 대한 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
      "why": "같은 호의 원주각 성질과 삼각형 AA 닮음을 결합한 보기 판정 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기(ㄱㄴㄷ) 판정",
      "slots": {
        "given": [
          {
            "term": "원주각",
            "src": "stem",
            "quote": "원주각의 크기와 호의 길이"
          }
        ],
        "goal": [
          {
            "term": "닮음",
            "src": "stem",
            "quote": "닮은 삼각형인 것만을"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "같은 길이의 호에 대한 원주각의 크기는 같다",
            "evidenceType": "NAMED"
          },
          {
            "term": "닮음",
            "src": "solution",
            "quote": "닮은 삼각형은 ㄱ, ㄷ이고",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "다음은 서준이네 모둠 학생들의 윗몸일으키기 횟수를 조사하여 나타낸 줄기와 잎 그림이다. 중앙값을 $a$회, 최빈값을 $b$회라고 할 때, $a-b$의 값을 구하면? [3점]\n\n윗몸일으키기 횟수 ($2|3$은 $23$회)\n\n| 줄기 | 잎 |\n| :---: | :--- |\n| 2 | 3 6 9 |\n| 3 | 2 2 2 7 9 |\n| 4 | 1 4 5 7 |\n| 5 | 0 3 6 |",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "줄기와 잎 그림에서 전체 학생 수는\n$$\n\\begin{aligned}\n3 + 5 + 4 + 3 = 15\\,(\\text{명})\n\\end{aligned}\n$$\n자료가 $15$개이므로 중앙값은 작은 값부터 $\\dfrac{15+1}{2} = 8$번째 값이다.\n첫째 줄(줄기 $2$)에 $3$개, 둘째 줄(줄기 $3$)에 $5$개가 있으므로 작은 값부터 $8$번째 값은 줄기 $3$의 마지막 잎인 $39$이다.\n따라서 중앙값은 $a = 39$이다.\n가장 자주 나타나는 값은 $3$번 나온 $32$이므로 최빈값은 $b = 32$이다.\n따라서 구하는 값은\n$$\n\\begin{aligned}\na - b &= 39 - 32 \\\\\n&= 7\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "줄기와 잎 그림 자료가 발문의 마크다운 표로 직접 제시되어 별도 SVG 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "capability": "stat-chart-figure-v1",
      "chart": {
        "kind": "STEM_LEAF",
        "values": [
          23,
          26,
          29,
          32,
          32,
          32,
          37,
          39,
          41,
          44,
          45,
          47,
          50,
          53,
          56
        ],
        "unitText": "회",
        "title": "윗몸일으키기 횟수",
        "marks": [
          {
            "median": true
          }
        ]
      },
      "caption": "15개 자료 중 작은 쪽에서 8번째인 중앙값 39를 동그라미로 표시한다.",
      "accessibilityDescription": "줄기가 2부터 5까지인 15개의 윗몸일으키기 횟수 자료에서 8번째 값인 중앙값 39에 동그라미 표시를 한 줄기와 잎 그림이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "15개 학생의 윗몸일으키기 횟수 줄기와 잎",
          "mappedTo": "chart.values"
        },
        {
          "id": "c2",
          "condition": "8번째 중앙값 39 강조",
          "mappedTo": "chart.marks"
        }
      ],
      "newVisualInformation": [
        "15개 자료의 중앙값 39 위치 동그라미 강조"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "줄기와 잎 그림에서 개수를 세어 8번째 값과 최빈값을 읽고 차를 구하는 기본 대푯값 문항이다.",
    "level": 2,
    "primaryMethod": "15개 자료의 8번째 값인 중앙값 39와 3번 등장한 최빈값 32의 차 7을 구한다.",
    "decisiveStep": "중앙값 a=39(8번째 값), 최빈값 b=32이므로 a-b=7",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "평균·중앙값·최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "줄기와잎",
            "src": "stem",
            "quote": "줄기와 잎 그림이다"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "$a-b$의 값을"
          }
        ],
        "method": [
          {
            "term": "중앙값",
            "src": "solution",
            "quote": "중앙값은 작은 값부터 $\\dfrac{15+1}{2} = 8$번째 값이다",
            "evidenceType": "NAMED"
          },
          {
            "term": "최빈값",
            "src": "solution",
            "quote": "최빈값은 $b = 32$이다",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "다음은 예린이네 모둠 $10$명이 일주일 동안 독서한 시간(단위: 시간)을 조사하여 나타낸 자료이다. 이 자료의 평균이 $9.1$시간일 때, 최빈값을 구하면? [4점]\n\n독서 시간 (단위: 시간)\n| $4$ | $8$ | $10$ | $11$ | $5$ | $x$ | $13$ | $12$ | $11$ | $9$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
    "choices": [
      "$8$",
      "$8, 11$",
      "$9$",
      "$9, 11$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$10$명의 독서 시간의 평균이 $9.1$시간이므로 전체 합은\n$$\n\\begin{aligned}\n9.1 \\times 10 = 91\n\\end{aligned}\n$$\n주어진 $9$개의 값의 합을 구하면\n$$\n\\begin{aligned}\n4 + 8 + 10 + 11 + 5 + 13 + 12 + 11 + 9 = 83\n\\end{aligned}\n$$\n따라서 $x$의 값은\n$$\n\\begin{aligned}\nx &= 91 - 83 \\\\\n&= 8\n\\end{aligned}\n$$\n자료를 작은 값부터 크기순으로 나열하면\n$4,\\ 5,\\ 8,\\ 8,\\ 9,\\ 10,\\ 11,\\ 11,\\ 12,\\ 13$\n이므로 가장 많이 나타나는 값은 각각 $2$번 나온 $8$과 $11$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원본이 10개 수치 표만으로 구성되어 있으며 도형이 없음."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합계 방정식 $9.1 \\times 10 = 91$과 크기순 나열로 최빈값을 바로 확인하는 대수·통계 문항임."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균으로 빠진 자료 하나를 구하고 두 개의 최빈값을 모두 찾는 표준 역산 문항이다.",
    "level": 2,
    "primaryMethod": "평균×도수로 총합 91을 구해 미지수 x=8을 복원한 뒤, 최빈값이 두 개(8, 11)임을 판정한다.",
    "decisiveStep": "총합 83+x=91에서 x=8이므로 8과 11이 각각 2회 등장",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "평균·중앙값·최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_MODE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "평균",
            "src": "stem",
            "quote": "이 자료의 평균이 $9.1$시간일 때,"
          }
        ],
        "goal": [
          {
            "term": "최빈값",
            "src": "stem",
            "quote": "최빈값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "복원",
            "src": "solution",
            "quote": "전체 합은",
            "evidenceType": "IMPLIED",
            "justification": "평균과 도수의 곱으로 총합을 세워 미지수 x를 역산 복원한다."
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "다음 표는 학생 $6$명의 과학 수행평가 점수의 편차를 나타낸 것이다. $x$와 분산 $y$에 대하여 $x+y$의 값은? [4점]\n\n| 학생 | A | B | C | D | E | F |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| 편차(점) | $-6$ | $4$ | $x$ | $3$ | $-3$ | $-2$ |",
    "choices": [
      "$15$",
      "$16$",
      "$18$",
      "$19$",
      "$21$"
    ],
    "answer": "④",
    "solution": "모든 편차의 합은 항상 $0$이므로\n$$\n\\begin{aligned}\n(-6) + 4 + x + 3 + (-3) + (-2) &= 0 \\\\\nx - 4 &= 0 \\\\\nx &= 4\n\\end{aligned}\n$$\n분산은 편차의 제곱의 평균이므로\n$$\n\\begin{aligned}\ny &= \\dfrac{(-6)^2 + 4^2 + 4^2 + 3^2 + (-3)^2 + (-2)^2}{6} \\\\\n&= \\dfrac{36 + 16 + 16 + 9 + 9 + 4}{6} \\\\\n&= \\dfrac{90}{6} \\\\\n&= 15\n\\end{aligned}\n$$\n따라서 구하는 값은\n$$\n\\begin{aligned}\nx + y &= 4 + 15 \\\\\n&= 19\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "편차 표가 발문의 마크다운 표로 직접 제시되어 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "편차의 합 0과 제곱의 평균 계산 과정만으로 충분히 명확함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차의 합이 0이라는 성질로 미지수를 찾고 분산을 계산하는 기본 산포도 문항이다.",
    "level": 2,
    "primaryMethod": "편차의 합이 0임을 이용해 x=4를 구하고, 편차 제곱의 평균으로 분산 y=15를 계산한다.",
    "decisiveStep": "-6+4+x+3-3-2=0에서 x=4, y=(36+16+16+9+9+4)/6=15",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "산포도",
      "l4": "분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_DISPERSION_DEVIATION_PROPERTIES 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_SUM_OF_DEVIATIONS_ZERO",
      "CC_VARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "편차",
            "src": "stem",
            "quote": "점수의 편차를 나타낸 것이다."
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem",
            "quote": "분산 $y$에 대하여 $x+y$의 값은?"
          }
        ],
        "method": [
          {
            "term": "편차",
            "src": "solution",
            "quote": "모든 편차의 합은 항상 $0$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "$A$반 학생 $18$명의 미술 실기 성적은 평균이 $68$점, 표준편차가 $5$점이고, $B$반 학생 $36$명의 미술 실기 성적은 평균이 $68$점, 표준편차가 $8$점이다. 두 반 전체 학생 $54$명의 미술 실기 성적의 분산을 구하면? [4점]",
    "choices": [
      "$47$",
      "$49$",
      "$51$",
      "$53$",
      "$55$"
    ],
    "answer": "③",
    "solution": "두 반의 평균이 모두 $68$점으로 같으므로 전체 $54$명의 평균도 $68$점이다.\n$A$반의 분산은 $5^2 = 25$이므로 $A$반 편차 제곱의 합은\n$$\n\\begin{aligned}\n18 \\times 25 = 450\n\\end{aligned}\n$$\n$B$반의 분산은 $8^2 = 64$이므로 $B$반 편차 제곱의 합은\n$$\n\\begin{aligned}\n36 \\times 64 = 2304\n\\end{aligned}\n$$\n따라서 전체 학생 $54$명의 미술 실기 성적의 분산은\n$$\n\\begin{aligned}\n\\dfrac{450 + 2304}{18 + 36} &= \\dfrac{2754}{54} \\\\\n&= 51\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서술 텍스트 문항으로 도형이 없음."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 집단 분산의 가중평균 공식 적용 과정이 수식으로 자명함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균이 같은 두 집단의 표준편차와 인원수로부터 전체 분산을 합산해 구하는 대표 응용 문항이다.",
    "level": 3,
    "primaryMethod": "두 반의 평균이 같으므로 각 반의 편차 제곱의 합(도수×분산)을 더해 전체 학생 수 54로 나눈다.",
    "decisiveStep": "(18×25+36×64)/54=2754/54=51",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료 비교",
      "l4": "평균과 산포도 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_DISPERSION_DEVIATION_PROPERTIES 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_STANDARD_DEVIATION",
      "CC_VARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "평균",
            "src": "stem",
            "quote": "평균이 $68$점,"
          },
          {
            "term": "표준편차",
            "src": "stem",
            "quote": "표준편차가 $5$점이고,"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem",
            "quote": "미술 실기 성적의 분산을 구하면?"
          }
        ],
        "method": [
          {
            "term": "편차",
            "src": "solution",
            "quote": "편차 제곱의 합은",
            "evidenceType": "IMPLIED",
            "justification": "분산과 학생 수의 곱으로 각 집단 편차 제곱의 합을 복원해 합산한다."
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "자료 $2,\\ 4,\\ 5,\\ 9,\\ x,\\ y,\\ 11,\\ 14$의 평균이 $8$, 최빈값이 $9$일 때, 이 자료의 분산은? (단, $x < y$) [4점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$8$개 자료의 평균이 $8$이므로 전체 합은\n$$\n\\begin{aligned}\n8 \\times 8 = 64\n\\end{aligned}\n$$\n따라서 $x + y$의 값은\n$$\n\\begin{aligned}\n2 + 4 + 5 + 9 + x + y + 11 + 14 &= 64 \\\\\nx + y &= 19\n\\end{aligned}\n$$\n최빈값이 $9$이므로 $x$ 또는 $y$ 중 적어도 하나는 $9$이어야 한다.\n만약 $y = 9$이면 $x = 10$이 되어 $x < y$에 모순이다.\n따라서 $x = 9$, $y = 10$이다.\n평균 $8$에 대한 각 자료의 편차를 구하면 $-6,\\ -4,\\ -3,\\ 1,\\ 1,\\ 2,\\ 3,\\ 6$이므로 분산은\n$$\n\\begin{aligned}\n\\dfrac{(-6)^2 + (-4)^2 + (-3)^2 + 1^2 + 1^2 + 2^2 + 3^2 + 6^2}{8} &= \\dfrac{36 + 16 + 9 + 1 + 1 + 4 + 9 + 36}{8} \\\\\n&= \\dfrac{112}{8} \\\\\n&= 14\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치 자료 나열 문항으로 별도 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평균 합과 최빈값·대소 조건으로 x, y를 확정한 뒤 편차 제곱 평균으로 마무리하는 대수·통계 문항임."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균·최빈값·대소 조건을 연립해 두 미지수를 확정하고 분산까지 계산하는 2단계 문항이다.",
    "level": 3,
    "primaryMethod": "평균으로 x+y=19를 구하고 최빈값 9 및 x<y 조건으로 x=9, y=10을 결정한 뒤 분산을 계산한다.",
    "decisiveStep": "x+y=19, 최빈값 9, x<y에서 x=9, y=10 → 분산=112/8=14",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료 비교",
      "l4": "조건으로 자료 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_DISPERSION_DEVIATION_PROPERTIES 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_MODE",
      "CC_VARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "평균",
            "src": "stem",
            "quote": "평균이 $8$,"
          },
          {
            "term": "최빈값",
            "src": "stem",
            "quote": "최빈값이 $9$일 때,"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem",
            "quote": "이 자료의 분산은?"
          }
        ],
        "method": [
          {
            "term": "복원",
            "src": "solution",
            "quote": "따라서 $x = 9$, $y = 10$이다.",
            "evidenceType": "IMPLIED",
            "justification": "평균의 합과 최빈값 조건으로 미지수 x, y를 결정해 자료를 복원한다."
          },
          {
            "term": "편차",
            "src": "solution",
            "quote": "각 자료의 편차를 구하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "(단, $x < y$)"
          }
        ]
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "$3$개의 수 $a,\\ b,\\ c$의 평균이 $8$, 분산이 $11$이다. 이 자료에 $2$개의 수 $2,\\ 14$를 추가한 $5$개의 수 $a,\\ b,\\ c,\\ 2,\\ 14$의 분산을 구하면? [5점]",
    "choices": [
      "$21$",
      "$22$",
      "$24$",
      "$25$",
      "$27$"
    ],
    "answer": "①",
    "solution": "$3$개의 수 $a,\\ b,\\ c$의 평균이 $8$이므로\n$$\n\\begin{aligned}\na + b + c = 3 \\times 8 = 24\n\\end{aligned}\n$$\n$5$개의 수 $a,\\ b,\\ c,\\ 2,\\ 14$의 평균은\n$$\n\\begin{aligned}\n\\dfrac{(a+b+c) + 2 + 14}{5} &= \\dfrac{24 + 16}{5} \\\\\n&= 8\n\\end{aligned}\n$$\n로 변하지 않는다.\n기존 $3$개 수의 분산이 $11$이므로 편차 제곱의 합은\n$$\n\\begin{aligned}\n(a-8)^2 + (b-8)^2 + (c-8)^2 = 3 \\times 11 = 33\n\\end{aligned}\n$$\n따라서 $5$개 수의 분산은\n$$\n\\begin{aligned}\n\\dfrac{(a-8)^2 + (b-8)^2 + (c-8)^2 + (2-8)^2 + (14-8)^2}{5} &= \\dfrac{33 + 36 + 36}{5} \\\\\n&= \\dfrac{105}{5} \\\\\n&= 21\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "변량 추가 시 분산 계산 문항으로 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평균 불변 확인과 편차 제곱의 합 덧셈식으로 완결됨."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모르는 세 변량 a, b, c의 편차 제곱의 합 3×11을 통째로 보존해 새 변량의 분산을 구하는 고난도 원리 문항이다.",
    "level": 4,
    "primaryMethod": "추가된 두 수 2, 14의 평균도 8이므로 평균이 유지됨을 확인하고, 편차 제곱의 합 33에 36+36을 더해 5로 나눈다.",
    "decisiveStep": "새 평균=8 불변, 분산=(33+(2-8)^2+(14-8)^2)/5=105/5=21",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "산포도",
      "l4": "분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_DISPERSION_DEVIATION_PROPERTIES 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_VARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "평균",
            "src": "stem",
            "quote": "평균이 $8$,"
          },
          {
            "term": "분산",
            "src": "stem",
            "quote": "분산이 $11$이다."
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem",
            "quote": "$a,\\ b,\\ c,\\ 2,\\ 14$의 분산을 구하면?"
          }
        ],
        "method": [
          {
            "term": "편차",
            "src": "solution",
            "quote": "편차 제곱의 합은",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "다음 &lt;보기&gt;에서 두 집단 $A$, $B$의 자료의 분포를 해석한 세 사람의 대화를 읽고 옳은 것만을 있는 대로 고른 것은? [4점]\n\n(가) 아래 그림은 두 다트 선수 $A$와 $B$가 $9$개의 다트를 던진 과녁이다.\n\n(나) 아래는 두 모둠 $A$, $B$의 과학 점수 분포를 나타낸 그래프이다.\n\n(다) 아래는 두 카페 $A$, $B$를 이용한 $10$명의 만족도 점수를 조사하여 나타낸 자료이다.\n\n| $A$ 카페 만족도(단위: 점) | $B$ 카페 만족도(단위: 점) |\n| :---: | :---: |\n| $6, 5, 7, 6, 6$ | $4, 8, 5, 6, 7$ |\n| $5, 7, 6, 5, 7$ | $4, 8, 6, 5, 7$ |\n\n&lt;보기&gt;\n민호: (가)에서 과녁의 중심에 가까이 모인 선수 $B$의 기록이 선수 $A$의 기록보다 산포도가 더 작다.\n유진: (나)를 보면 모둠 $B$의 과학 점수 분포가 모둠 $A$의 과학 점수 분포보다 더 고르다.\n태오: (다)를 보면 $B$ 카페 만족도가 $A$ 카페 만족도보다 분산이 더 크다.",
    "choices": [
      "민호",
      "유진",
      "민호, 태오",
      "유진, 태오",
      "민호, 유진, 태오"
    ],
    "answer": "④",
    "solution": "(가)에서 선수 $A$의 다트는 과녁의 중심 부근에 모여 있고 선수 $B$의 다트는 바깥쪽까지 넓게 퍼져 있으므로, 평균 점수를 중심으로 더 모여 있는 쪽은 선수 $A$이다. 따라서 민호의 말은 옳지 않다.\n(나)에서 두 모둠의 평균 점수는 모두 $85$점이다. 모둠 $A$의 다섯 구간($65, 75, 85, 95, 105$점) 도수는 $2, 2, 4, 2, 2$명이고, 모둠 $B$의 도수는 $1, 2, 6, 2, 1$명으로 모둠 $B$가 평균 $85$점 주변에 더 많이 모여 있다. 따라서 산포도가 더 작은 모둠 $B$의 분포가 더 고르므로 유진의 말은 옳다.\n(다)에서 $A$ 카페 만족도 $10$개의 합은 $6+5+7+6+6+5+7+6+5+7 = 60$이므로 평균은 $6$점이고, 분산은\n$$\n\\begin{aligned}\n\\dfrac{3(5-6)^2 + 4(6-6)^2 + 3(7-6)^2}{10} &= \\dfrac{3 + 0 + 3}{10} \\\\\n&= 0.6\n\\end{aligned}\n$$\n$B$ 카페 만족도 $10$개의 합은 $4+8+5+6+7+4+8+6+5+7 = 60$이므로 평균은 $6$점이고, 분산은\n$$\n\\begin{aligned}\n\\dfrac{2(4-6)^2 + 2(5-6)^2 + 2(6-6)^2 + 2(7-6)^2 + 2(8-6)^2}{10} &= \\dfrac{8 + 2 + 0 + 2 + 8}{10} \\\\\n&= 2.0\n\\end{aligned}\n$$\n$2.0 > 0.6$이므로 $B$ 카페 만족도의 분산이 더 크다. 따라서 태오의 말도 옳다.\n옳은 사람은 유진과 태오이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "다트 과녁 표적 삽화(선수 A·B 비교) 및 히스토그램 2패널 나란히 배치",
      "spec": "상하 2단 구성. 상단(가)에는 선수 A(과녁 중앙 10~9점 영역에 9발 밀집)와 선수 B(과녁 외곽까지 9발 넓게 분산)의 과녁 표적 그림 2개. 하단(나)에는 x축 계급 65·75·85·95·105(점), y축 도수(명)인 히스토그램 2개(모둠 A: 2,2,4,2,2 / 모둠 B: 1,2,6,2,1)를 좌우로 배치."
    },
    "solutionPlan": {
      "capability": "stat-chart-figure-v1",
      "chart": {
        "kind": "FREQUENCY_POLYGON",
        "boundaries": [
          "60",
          "70",
          "80",
          "90",
          "100",
          "110"
        ],
        "series": [
          {
            "name": "모둠 A",
            "frequencies": [
              2,
              2,
              4,
              2,
              2
            ]
          },
          {
            "name": "모둠 B",
            "frequencies": [
              1,
              2,
              6,
              2,
              1
            ]
          }
        ],
        "xTitle": "점수",
        "yTitle": "명",
        "grid": true
      },
      "caption": "두 모둠 모두 평균 85점이나 모둠 B가 중앙 85점 부근에 모여 있어 분포가 더 고르다.",
      "accessibilityDescription": "모둠 A의 도수는 2,2,4,2,2이고 모둠 B의 도수는 1,2,6,2,1로 모둠 B가 평균 85점 주변에 더 집중되어 있음을 비교하는 도수분포다각형이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "모둠 A의 65~105점 다섯 구간 도수 2,2,4,2,2",
          "mappedTo": "chart.series[0]"
        },
        {
          "id": "c2",
          "condition": "모둠 B의 65~105점 다섯 구간 도수 1,2,6,2,1",
          "mappedTo": "chart.series[1]"
        }
      ],
      "newVisualInformation": [
        "두 모둠의 도수를 동일 축에 겹쳐 평균 주변 집중도와 퍼짐 비교"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직관적 그림 해석(과녁·히스토그램)과 직접 분산 계산을 함께 점검해 참·거짓을 가리는 복합 판단 문항이다.",
    "level": 3,
    "primaryMethod": "과녁 집중도, 히스토그램의 평균 주변 집중도, 표 자료의 분산(0.6 vs 2.0)을 각각 판별해 옳은 대화를 고른다.",
    "decisiveStep": "(가) A 집중(민호 거짓), (나) B 집중(유진 참), (다) B 분산 2.0 > A 분산 0.6(태오 참)",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료 비교",
      "l4": "평균과 산포도 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_STATISTICS_CONCEPTS_TRUE_FALSE",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_STATISTICS_CONCEPTS_TRUE_FALSE 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_VARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기(ㄱㄴㄷ) 판정",
      "slots": {
        "given": [
          {
            "term": "평균",
            "src": "solution",
            "quote": "평균은 $6$점이고,"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "산포도",
            "src": "stem",
            "quote": "산포도가 더 작다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "분산",
            "src": "stem",
            "quote": "분산이 더 크다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "상관관계",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_DATA_INTERPRETATION",
      "STATISTICS_DATA_INTERPRETATION"
    ],
    "content": "&lt;보기&gt;에서 음의 상관관계가 있는 산점도만을 있는 대로 고른 것은? [3점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "음의 상관관계는 $x$의 값이 커질수록 $y$의 값은 작아지는 경향이 있어 점들이 대체로 오른쪽 아래로 향하는 분포를 보인다.\nㄱ은 점들이 오른쪽 위 방향으로 흩어져 있으므로 양의 상관관계이다.\nㄴ은 점들이 오른쪽 아래 방향으로 흩어져 있으므로 음의 상관관계이다.\nㄷ은 점들이 고르게 퍼져 있어 뚜렷한 상관관계가 없다.\nㄹ은 점들이 오른쪽 아래 방향으로 흩어져 있으므로 음의 상관관계이다.\n따라서 음의 상관관계가 있는 것은 ㄴ, ㄹ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "capability": "composite-panels-v1",
      "caption": "네 산점도 ㄱ, ㄴ, ㄷ, ㄹ의 분포 모양을 비교하는 보기 그림이다.",
      "accessibilityDescription": "ㄱ, ㄴ, ㄷ, ㄹ 네 개의 산점도 패널이 2x2 격자로 배치되어 각각 양의 상관, 음의 상관, 상관 없음, 음의 상관 분포를 보인다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "보기 ㄱ~ㄹ 네 산점도 분포",
          "mappedTo": [
            "p1",
            "p2",
            "p3",
            "p4"
          ]
        }
      ],
      "newVisualInformation": [
        "네 산점도의 점 분포 방향성 제시"
      ],
      "panels": [
        {
          "caption": {
            "text": "ㄱ"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 2
                },
                {
                  "x": 2,
                  "y": 1
                },
                {
                  "x": 3,
                  "y": 4
                },
                {
                  "x": 4,
                  "y": 5
                },
                {
                  "x": 5,
                  "y": 4
                },
                {
                  "x": 6,
                  "y": 7
                },
                {
                  "x": 7,
                  "y": 8
                },
                {
                  "x": 8,
                  "y": 7
                },
                {
                  "x": 9,
                  "y": 9
                }
              ]
            }
          }
        },
        {
          "caption": {
            "text": "ㄴ"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 8
                },
                {
                  "x": 2,
                  "y": 9
                },
                {
                  "x": 3,
                  "y": 6
                },
                {
                  "x": 4,
                  "y": 7
                },
                {
                  "x": 5,
                  "y": 5
                },
                {
                  "x": 6,
                  "y": 3
                },
                {
                  "x": 7,
                  "y": 4
                },
                {
                  "x": 8,
                  "y": 2
                },
                {
                  "x": 9,
                  "y": 2
                }
              ]
            }
          }
        },
        {
          "caption": {
            "text": "ㄷ"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 4
                },
                {
                  "x": 2,
                  "y": 9
                },
                {
                  "x": 3,
                  "y": 2
                },
                {
                  "x": 4,
                  "y": 7
                },
                {
                  "x": 5,
                  "y": 5
                },
                {
                  "x": 6,
                  "y": 1
                },
                {
                  "x": 7,
                  "y": 8
                },
                {
                  "x": 8,
                  "y": 4
                },
                {
                  "x": 9,
                  "y": 7
                }
              ]
            }
          }
        },
        {
          "caption": {
            "text": "ㄹ"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 9
                },
                {
                  "x": 2,
                  "y": 8
                },
                {
                  "x": 3,
                  "y": 8
                },
                {
                  "x": 4,
                  "y": 6
                },
                {
                  "x": 5,
                  "y": 4
                },
                {
                  "x": 6,
                  "y": 5
                },
                {
                  "x": 7,
                  "y": 2
                },
                {
                  "x": 8,
                  "y": 3
                },
                {
                  "x": 9,
                  "y": 1
                }
              ]
            }
          }
        }
      ]
    },
    "solutionPlan": {
      "capability": "composite-panels-v1",
      "caption": "각 산점도에 점 분포의 추세 방향을 함께 확인한 해설 그림이다.",
      "accessibilityDescription": "ㄱ은 오른쪽 위, ㄴ과 ㄹ은 오른쪽 아래, ㄷ은 방향성 없음으로 구분된 네 산점도 패널이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "ㄱ 오른쪽 위(양) / ㄴ, ㄹ 오른쪽 아래(음) / ㄷ 상관 없음",
          "mappedTo": [
            "p1",
            "p2",
            "p3",
            "p4"
          ]
        }
      ],
      "newVisualInformation": [
        "상관관계 방향 판정 결과 구분"
      ],
      "panels": [
        {
          "caption": {
            "text": "ㄱ (양의 상관)"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 2
                },
                {
                  "x": 2,
                  "y": 1
                },
                {
                  "x": 3,
                  "y": 4
                },
                {
                  "x": 4,
                  "y": 5
                },
                {
                  "x": 5,
                  "y": 4
                },
                {
                  "x": 6,
                  "y": 7
                },
                {
                  "x": 7,
                  "y": 8
                },
                {
                  "x": 8,
                  "y": 7
                },
                {
                  "x": 9,
                  "y": 9
                }
              ],
              "trendArrow": {
                "direction": "UP"
              }
            }
          }
        },
        {
          "caption": {
            "text": "ㄴ (음의 상관)"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 8
                },
                {
                  "x": 2,
                  "y": 9
                },
                {
                  "x": 3,
                  "y": 6
                },
                {
                  "x": 4,
                  "y": 7
                },
                {
                  "x": 5,
                  "y": 5
                },
                {
                  "x": 6,
                  "y": 3
                },
                {
                  "x": 7,
                  "y": 4
                },
                {
                  "x": 8,
                  "y": 2
                },
                {
                  "x": 9,
                  "y": 2
                }
              ],
              "trendArrow": {
                "direction": "DOWN"
              }
            }
          }
        },
        {
          "caption": {
            "text": "ㄷ (상관 없음)"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 4
                },
                {
                  "x": 2,
                  "y": 9
                },
                {
                  "x": 3,
                  "y": 2
                },
                {
                  "x": 4,
                  "y": 7
                },
                {
                  "x": 5,
                  "y": 5
                },
                {
                  "x": 6,
                  "y": 1
                },
                {
                  "x": 7,
                  "y": 8
                },
                {
                  "x": 8,
                  "y": 4
                },
                {
                  "x": 9,
                  "y": 7
                }
              ]
            }
          }
        },
        {
          "caption": {
            "text": "ㄹ (음의 상관)"
          },
          "plan": {
            "capability": "stat-chart-figure-v1",
            "chart": {
              "kind": "SCATTER",
              "xRange": [
                "0",
                "10"
              ],
              "yRange": [
                "0",
                "10"
              ],
              "xStep": 2,
              "yStep": 2,
              "labelEvery": 2,
              "xTitle": "x",
              "yTitle": "y",
              "points": [
                {
                  "x": 1,
                  "y": 9
                },
                {
                  "x": 2,
                  "y": 8
                },
                {
                  "x": 3,
                  "y": 8
                },
                {
                  "x": 4,
                  "y": 6
                },
                {
                  "x": 5,
                  "y": 4
                },
                {
                  "x": 6,
                  "y": 5
                },
                {
                  "x": 7,
                  "y": 2
                },
                {
                  "x": 8,
                  "y": 3
                },
                {
                  "x": 9,
                  "y": 1
                }
              ],
              "trendArrow": {
                "direction": "DOWN"
              }
            }
          }
        }
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점들의 전체 분포 방향만 보고 양·음·무상관을 구분하는 기본 개념 확인 문항이다.",
    "level": 1,
    "primaryMethod": "산점도 네 보기의 점 분포 방향을 보고 오른쪽 아래로 감소하는 음의 상관관계 ㄴ, ㄹ을 고른다.",
    "decisiveStep": "ㄱ 양, ㄴ 음, ㄷ 상관없음, ㄹ 음 → ㄴ, ㄹ",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "상관관계",
      "l3": "상관관계",
      "l4": "양의 상관관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "메타_키선택표_중3.json activeTypes에 산점도 상관관계 판별 PT 키가 없어 null 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "보기(ㄱㄴㄷ) 판정",
      "slots": {
        "given": [
          {
            "term": "산점도",
            "src": "stem",
            "quote": "산점도만을 있는 대로 고른 것은?"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "음의 상관관계가 있는 산점도만을"
          }
        ],
        "method": [
          {
            "term": "상관관계",
            "src": "solution",
            "quote": "음의 상관관계는 $x$의 값이 커질수록 $y$의 값은 작아지는 경향이 있어",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_DATA_INTERPRETATION",
    "conceptClusterKey": "STATISTICS_DATA_INTERPRETATION",
    "category": "상관관계",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_DATA_INTERPRETATION",
      "STATISTICS_DATA_INTERPRETATION"
    ],
    "content": "다음은 학생 $10$명의 음악 성적과 미술 성적을 조사하여 나타낸 산점도이다. 이 산점도에 대한 설명으로 옳지 않은 것은? [4점]",
    "choices": [
      "미술 성적이 $80$점 이상인 학생은 전체의 $60\\%$이다.",
      "학생 $D$보다 음악 성적이 낮은 학생은 $6$명이다.",
      "음악 성적과 미술 성적의 차가 가장 큰 학생은 $A$이다.",
      "음악 성적보다 미술 성적이 더 높은 학생은 전체의 절반이다.",
      "학생 $C$는 음악 성적보다 미술 성적이 더 높다."
    ],
    "answer": "②",
    "solution": "① 미술 성적이 $80$점 이상인 점은 $(50, 90), (60, 80), (70, 90), (80, 80), (90, 100), (100, 80)$의 $6$개이므로 전체의 $\\dfrac{6}{10}\\times 100 = 60\\%$이다. 옳다.\n② 점 $D$의 좌표는 $(80, 70)$으로 음악 성적이 $80$점이다. $80$점보다 왼쪽에 있는 점은 $(50, 90), (50, 60), (60, 80), (70, 90), (70, 50)$의 $5$개이므로 $5$명이다. 따라서 $6$명이라는 설명은 옳지 않다.\n③ 점 $A$는 음악 $50$점, 미술 $90$점으로 두 성적의 차가 $|90-50|=40$점이며 나머지 학생들의 점수 차는 모두 $20$점 이하이므로 $A$가 가장 크다. 옳다.\n④ 직선 $y=x$ 위쪽에 놓인(음악 성적보다 미술 성적이 높은) 점은 $(50, 90), (50, 60), (60, 80), (70, 90), (90, 100)$의 $5$개이므로 전체 $10$명의 절반이다. 옳다.\n⑤ 점 $C$는 음악 $70$점, 미술 $90$점이므로 음악 성적보다 미술 성적이 더 높다. 옳다.\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "capability": "stat-chart-figure-v1",
      "chart": {
        "kind": "SCATTER",
        "xRange": [
          "50",
          "100"
        ],
        "yRange": [
          "50",
          "100"
        ],
        "xStep": 10,
        "yStep": 10,
        "xTitle": "음악(점)",
        "yTitle": "미술(점)",
        "grid": true,
        "points": [
          {
            "x": 50,
            "y": 90,
            "name": "A"
          },
          {
            "x": 50,
            "y": 60
          },
          {
            "x": 60,
            "y": 80,
            "name": "B"
          },
          {
            "x": 70,
            "y": 90,
            "name": "C"
          },
          {
            "x": 70,
            "y": 50
          },
          {
            "x": 80,
            "y": 70,
            "name": "D"
          },
          {
            "x": 80,
            "y": 80
          },
          {
            "x": 90,
            "y": 60
          },
          {
            "x": 90,
            "y": 100
          },
          {
            "x": 100,
            "y": 80,
            "name": "E"
          }
        ]
      },
      "caption": "학생 10명의 음악 성적(가로축)과 미술 성적(세로축)을 나타낸 산점도이다.",
      "accessibilityDescription": "50점에서 100점 범위의 음악 성적과 미술 성적 산점도에 이름 있는 점 A, B, C, D, E를 포함한 10개의 점이 표시되어 있다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "10명의 음악, 미술 성적 좌표와 A~E 점 이름",
          "mappedTo": "chart.points"
        }
      ],
      "newVisualInformation": [
        "10명 성적 좌표와 A~E 점 배치"
      ]
    },
    "solutionPlan": {
      "capability": "stat-chart-figure-v1",
      "chart": {
        "kind": "SCATTER",
        "xRange": [
          "50",
          "100"
        ],
        "yRange": [
          "50",
          "100"
        ],
        "xStep": 10,
        "yStep": 10,
        "xTitle": "음악(점)",
        "yTitle": "미술(점)",
        "grid": true,
        "diagonal": true,
        "refLines": [
          {
            "type": "x=k",
            "value": "80"
          },
          {
            "type": "y=k",
            "value": "80"
          }
        ],
        "points": [
          {
            "x": 50,
            "y": 90,
            "name": "A"
          },
          {
            "x": 50,
            "y": 60
          },
          {
            "x": 60,
            "y": 80,
            "name": "B"
          },
          {
            "x": 70,
            "y": 90,
            "name": "C"
          },
          {
            "x": 70,
            "y": 50
          },
          {
            "x": 80,
            "y": 70,
            "name": "D"
          },
          {
            "x": 80,
            "y": 80
          },
          {
            "x": 90,
            "y": 60
          },
          {
            "x": 90,
            "y": 100
          },
          {
            "x": 100,
            "y": 80,
            "name": "E"
          }
        ]
      },
      "caption": "기준선 x=80, y=80과 대각선 y=x를 함께 표시하여 각 보기의 학생 수와 D(80,70) 왼쪽 인원을 확인한다.",
      "accessibilityDescription": "산점도 위에 대각선 y=x와 기준선 x=80, y=80을 추가해 80점 이상 인원, D보다 낮은 인원, 미술 성적이 더 높은 점들을 구분한 해설 그림이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "기준선 x=80, y=80과 대각선 y=x",
          "mappedTo": [
            "chart.refLines",
            "chart.diagonal"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 y=x, x=80, y=80 표시"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "10개 점의 좌표를 읽어 비율·개수·차·대소 관계 다섯 선지를 확인하는 표준 산점도 해석 문항이다.",
    "level": 2,
    "primaryMethod": "산점도의 격자 좌표와 기준선 y=x, x=80, y=80을 기준으로 각 보기의 학생 수와 비율·성적 차이를 판정한다.",
    "decisiveStep": "D(80,70)보다 음악 성적이 낮은(x<80) 학생은 5명이지 6명이 아니다.",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "상관관계",
      "l3": "산점도",
      "l4": "산점도 읽기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "메타_키선택표_중3.json activeTypes에 산점도 해석 PT 키가 없어 null 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "옳지 않은 것 고르기",
      "slots": {
        "given": [
          {
            "term": "산점도",
            "src": "stem",
            "quote": "이 산점도에 대한 설명으로"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "비율",
            "src": "solution",
            "quote": "전체의 $\\dfrac{6}{10}\\times 100 = 60\\%$이다.",
            "evidenceType": "IMPLIED",
            "justification": "조건을 만족하는 학생 수 6을 전체 10으로 나누어 백분율 비율을 계산한다."
          },
          {
            "term": "대소비교",
            "src": "solution",
            "quote": "$80$점보다 왼쪽에 있는 점은",
            "evidenceType": "IMPLIED",
            "justification": "기준선 x=80, y=80 및 y=x와 점 좌표를 대소비교해 인원을 센다."
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-07",
    "subUnitKey": "M3-07-STATISTICS_REPRESENTATIVE",
    "conceptClusterKey": "STATISTICS_REPRESENTATIVE",
    "category": "대푯값과 산포도",
    "tags": [
      "M3-07",
      "M3-07-STATISTICS_REPRESENTATIVE",
      "STATISTICS_REPRESENTATIVE"
    ],
    "content": "[서술형1] 다음 표는 $A$, $B$ 두 반 학생 각 $20$명씩을 대상으로 한 달 동안 읽은 책의 권수를 조사하여 나타낸 것이다. 책을 읽은 권수가 더 고른 반을 찾고, 그 이유를 서술하시오. [7점]\n\n| 책 권수(권) | $4$ | $5$ | $6$ | $7$ | 합계 |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| $A$반(명) | $1$ | $6$ | $5$ | $8$ | $20$ |\n| $B$반(명) | $4$ | $1$ | $6$ | $9$ | $20$ |",
    "choices": [],
    "answer": "$A$반 ($A$반의 분산은 $\\dfrac{9}{10}$이고 $B$반의 분산은 $\\dfrac{13}{10}$이므로 표준편차가 작은 $A$반이 더 고르다.)",
    "solution": "각 반의 평균을 구하면\n$$\n\\begin{aligned}\nA\\text{반 평균} &= \\dfrac{4\\times 1 + 5\\times 6 + 6\\times 5 + 7\\times 8}{20} = \\dfrac{120}{20} = 6\\,(\\text{권}) \\\\\nB\\text{반 평균} &= \\dfrac{4\\times 4 + 5\\times 1 + 6\\times 6 + 7\\times 9}{20} = \\dfrac{120}{20} = 6\\,(\\text{권})\n\\end{aligned}\n$$\n두 반의 평균이 모두 $6$권으로 같으므로 각 반의 분산을 구한다.\n$$\n\\begin{aligned}\nA\\text{반 분산} &= \\dfrac{1(4-6)^2 + 6(5-6)^2 + 5(6-6)^2 + 8(7-6)^2}{20} \\\\\n&= \\dfrac{4 + 6 + 0 + 8}{20} = \\dfrac{18}{20} = \\dfrac{9}{10} \\\\\nB\\text{반 분산} &= \\dfrac{4(4-6)^2 + 1(5-6)^2 + 6(6-6)^2 + 9(7-6)^2}{20} \\\\\n&= \\dfrac{16 + 1 + 0 + 9}{20} = \\dfrac{26}{20} = \\dfrac{13}{10}\n\\end{aligned}\n$$\n각 반의 표준편차는 $A$반이 $\\sqrt{\\dfrac{9}{10}} = \\dfrac{3\\sqrt{10}}{10}$권, $B$반이 $\\sqrt{\\dfrac{13}{10}} = \\dfrac{\\sqrt{130}}{10}$권이다.\n분산(또는 표준편차)이 더 작을수록 자료의 분포 상태가 고르므로, $\\dfrac{9}{10} < \\dfrac{13}{10}$에서 $A$반의 책을 읽은 권수가 더 고르다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도수분포 표가 발문의 마크다운 표로 직접 제시되어 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평균·분산·표준편차 계산 비교가 수식으로 완전히 표현됨."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 도수분포표의 평균이 같음을 먼저 보인 뒤 분산을 비교해 고른 정도를 논술하는 대표 서술형 문항이다.",
    "level": 3,
    "primaryMethod": "A, B반의 평균이 모두 6권임을 보이고 각 분산(9/10 vs 13/10)을 계산해 산포도가 작은 A반이 더 고름을 서술한다.",
    "decisiveStep": "평균 6권 동일, A 분산=9/10 < B 분산=13/10 → A반이 더 고르다",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료 비교",
      "l4": "평균과 산포도 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 PT_M3_DISPERSION_DEVIATION_PROPERTIES 하위 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_VARIANCE",
      "CC_STANDARD_DEVIATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술",
      "slots": {
        "given": [
          {
            "term": "도수분포표",
            "src": "stem",
            "quote": "조사하여 나타낸 것이다."
          }
        ],
        "goal": [
          {
            "term": "산포도",
            "src": "stem",
            "quote": "권수가 더 고른 반을 찾고,"
          }
        ],
        "method": [
          {
            "term": "평균",
            "src": "solution",
            "quote": "두 반의 평균이 모두 $6$권으로 같으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "분산",
            "src": "solution",
            "quote": "분산(또는 표준편차)이 더 작을수록",
            "evidenceType": "NAMED"
          },
          {
            "term": "표준편차",
            "src": "solution",
            "quote": "표준편차는 $A$반이",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "[서술형2] 그림과 같이 반지름의 길이가 각각 $7$, $14$인 두 원 $O$, $P$가 점 $Q$에서 접한다. 원 $P$의 두 현 $QA$, $QB$가 원 $O$와 만나는 점을 각각 $C$, $D$라 할 때, $\\square ACDB$의 넓이는 $\\triangle QDC$의 넓이의 몇 배인지 구하는 과정이다. 설명 과정을 완성하기 위해 (가), (나), (다)에 알맞은 내용을 구하시오. [6점]\n\n(1) 그림과 같이 점 $Q$에서 그은 두 원의 공통인 접선을 $EF$라 하면 $\\triangle QDC$와 $\\triangle QBA$에서\n(가)\n$\\triangle QDC$와 $\\triangle QBA$는 닮음이다.\n이때 $\\angle EQO=\\angle EQP=90^\\circ$이므로 $\\overline{QO}$의 연장선이 원 $P$와 만나는 점을 $R$이라 하면 선분 $QR$은 원 $P$의 지름이다.\n즉, $\\triangle QCP$와 $\\triangle QAR$에서\n(나)\n$\\overline{QC}:\\overline{QA}=\\overline{QP}:\\overline{QR}=14:28=1:2$\n$\\square ACDB$의 넓이는 $\\triangle QDC$의 넓이의 (다)배이다.",
    "choices": [],
    "answer": "(가) AA 닮음, (나) AA 닮음, (다) $3$",
    "solution": "[빈칸 (가): 첫 번째 닮음 조건]\n점 $Q, C, A$가 한 직선 위에 있고 점 $Q, D, B$도 한 직선 위에 있으므로 $\\angle DQC = \\angle BQA$이다.\n공통접선 $EF$와 작은 원 $O$의 현 $QC$가 이루는 각은 원주각 $\\angle QDC$와 같고, 큰 원 $P$의 현 $QA$가 이루는 각은 원주각 $\\angle QBA$와 같다.\n두 현 $QC, QA$가 같은 직선 위에 있으므로 $\\angle QDC = \\angle QBA$이다.\n두 쌍의 대응각이 각각 같으므로 $\\triangle QDC \\sim \\triangle QBA$이다. 따라서 (가)는 AA 닮음이다.\n\n[빈칸 (나): 두 번째 닮음 조건]\n작은 원 $O$의 반지름이 $7$이므로 작은 원의 지름은 $\\overline{QP} = 14$이고, 큰 원 $P$의 반지름이 $14$이므로 큰 원의 지름은 $\\overline{QR} = 28$이다.\n지름에 대한 원주각은 직각이므로 $\\angle QCP = \\angle QAR = 90^\\circ$이다.\n또한 세 점 $Q, C, A$와 세 점 $Q, P, R$이 각각 한 직선 위에 있으므로 $\\angle CQP = \\angle AQR$이다.\n두 쌍의 대응각이 각각 같으므로 $\\triangle QCP \\sim \\triangle QAR$이다. 따라서 (나)는 AA 닮음이다.\n\n[빈칸 (다): 넓이 비교]\n두 번째 닮음에서 $\\overline{QC}:\\overline{QA} = \\overline{QP}:\\overline{QR} = 14:28 = 1:2$이므로 $\\triangle QDC$와 $\\triangle QBA$의 닮음비는 $1:2$이다.\n닮은 두 삼각형의 넓이의 비는 닮음비의 제곱의 비와 같으므로\n$$\n\\begin{aligned}\n\\triangle QDC : \\triangle QBA &= 1^2 : 2^2 \\\\\n&= 1 : 4\n\\end{aligned}\n$$\n사각형 $ACDB$는 $\\triangle QBA$에서 $\\triangle QDC$를 뺀 도형이므로 넓이의 비는\n$$\n\\begin{aligned}\n\\square ACDB : \\triangle QDC &= (4 - 1) : 1 \\\\\n&= 3 : 1\n\\end{aligned}\n$$\n따라서 (다)는 $3$이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
        "nodes": [
          {
            "id": "Q",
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
                  "value": "7"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P",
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
                  "value": "14"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "R",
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
                  "value": "28"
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
                  "value": "-14"
                },
                {
                  "kind": "integer",
                  "value": "14"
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
                  "kind": "rational",
                  "numerator": "42",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "126",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "MIDPOINT",
            "inputs": [
              "Q",
              "A"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "D",
            "op": "MIDPOINT",
            "inputs": [
              "Q",
              "B"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-18"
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
            "id": "F",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "18"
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
            "id": "small",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "7"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "large",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "P"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "14"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "small",
        "large"
      ],
      "displaySegments": [
        {
          "id": "sEF",
          "refs": [
            "E",
            "F"
          ]
        },
        {
          "id": "sQR",
          "refs": [
            "Q",
            "R"
          ]
        },
        {
          "id": "sQA",
          "refs": [
            "Q",
            "A"
          ]
        },
        {
          "id": "sQB",
          "refs": [
            "Q",
            "B"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "P",
        "Q",
        "R",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F"
      ],
      "rightAngles": [],
      "planeMarks": {
        "angles": [],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "small",
            "points": [
              "Q",
              "C",
              "D",
              "P"
            ]
          },
          {
            "kind": "ON_CIRCLE",
            "circle": "large",
            "points": [
              "Q",
              "A",
              "B",
              "R"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "Q",
            "tangent": "sEF"
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "P",
            "contact": "Q",
            "tangent": "sEF"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 620,
        "height": 520
      },
      "caption": "반지름이 7, 14인 두 원 O, P가 점 Q에서 접하고 현 QA, QB가 작은 원과 C, D에서 만난다.",
      "accessibilityDescription": "반지름 7인 원 O와 반지름 14인 원 P가 점 Q에서 내접하고, 공통접선 EF, 지름 QR, 두 현 QA와 QB, 선분 CD와 AB가 그려진 문제 그림이다.",
      "sourceQuote": "반지름의 길이가 각각 $7$, $14$인 두 원 $O$, $P$가 점 $Q$에서 접한다",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "반지름 7, 14인 두 내접원 O, P와 접점 Q",
          "mappedTo": [
            "small",
            "large",
            "O",
            "P",
            "Q"
          ]
        },
        {
          "id": "c2",
          "condition": "현 QA, QB와 교점 C, D, 지름 QR, 공통접선 EF",
          "mappedTo": [
            "sQA",
            "sQB",
            "sQR",
            "sEF",
            "C",
            "D"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선과 닮음 각 표시가 없는 순수 문제 조건 그림"
      ]
    },
    "solutionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
        "nodes": [
          {
            "id": "Q",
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
                  "value": "7"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "P",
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
                  "value": "14"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "R",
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
                  "value": "28"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "A",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-14"
                },
                {
                  "kind": "integer",
                  "value": "14"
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
                  "kind": "rational",
                  "numerator": "42",
                  "denominator": "5"
                },
                {
                  "kind": "rational",
                  "numerator": "126",
                  "denominator": "5"
                }
              ]
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "MIDPOINT",
            "inputs": [
              "Q",
              "A"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "D",
            "op": "MIDPOINT",
            "inputs": [
              "Q",
              "B"
            ],
            "args": {},
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "E",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "-18"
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
            "id": "F",
            "op": "SOURCE_POINT",
            "inputs": [],
            "args": {
              "coordinates": [
                {
                  "kind": "integer",
                  "value": "18"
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
            "id": "small",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "7"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "large",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "P"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "14"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "small",
        "large"
      ],
      "displaySegments": [
        {
          "id": "sEF",
          "refs": [
            "E",
            "F"
          ]
        },
        {
          "id": "sQR",
          "refs": [
            "Q",
            "R"
          ]
        },
        {
          "id": "sQA",
          "refs": [
            "Q",
            "A"
          ]
        },
        {
          "id": "sQB",
          "refs": [
            "Q",
            "B"
          ]
        },
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ]
        },
        {
          "id": "sCP",
          "refs": [
            "C",
            "P"
          ],
          "dashed": true
        },
        {
          "id": "sAR",
          "refs": [
            "A",
            "R"
          ],
          "dashed": true
        }
      ],
      "displayPoints": [
        "O",
        "P",
        "Q",
        "R",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F"
      ],
      "rightAngles": [
        {
          "id": "rQ",
          "refs": [
            "E",
            "Q",
            "O"
          ]
        },
        {
          "id": "rC",
          "refs": [
            "Q",
            "C",
            "P"
          ]
        },
        {
          "id": "rA",
          "refs": [
            "Q",
            "A",
            "R"
          ]
        }
      ],
      "planeMarks": {
        "angles": [
          {
            "id": "aD",
            "refs": [
              "Q",
              "D",
              "C"
            ],
            "value": 45,
            "equalGroup": 1,
            "arcs": 1,
            "noLabel": true,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aB",
            "refs": [
              "Q",
              "B",
              "A"
            ],
            "value": 45,
            "equalGroup": 1,
            "arcs": 1,
            "noLabel": true,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aSmallQ",
            "refs": [
              "C",
              "Q",
              "D"
            ],
            "value": 63.434948823,
            "equalGroup": 2,
            "arcs": 2,
            "noLabel": true,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "aLargeQ",
            "refs": [
              "A",
              "Q",
              "B"
            ],
            "value": 63.434948823,
            "equalGroup": 2,
            "arcs": 2,
            "noLabel": true,
            "style": "ARC",
            "factRole": "DERIVED_INTERMEDIATE"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "small",
            "points": [
              "Q",
              "C",
              "D",
              "P"
            ]
          },
          {
            "kind": "ON_CIRCLE",
            "circle": "large",
            "points": [
              "Q",
              "A",
              "B",
              "R"
            ]
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "O",
            "contact": "Q",
            "tangent": "sEF"
          },
          {
            "kind": "TANGENT_PERPENDICULAR",
            "center": "P",
            "contact": "Q",
            "tangent": "sEF"
          }
        ]
      },
      "coordinateCanvas": {
        "width": 620,
        "height": 520
      },
      "caption": "두 쌍의 닮음으로 닮음비 QC:QA=1:2를 얻으므로 넓이비는 1:4이고 사각형 ACDB는 3배이다.",
      "accessibilityDescription": "반지름 7과 14인 두 원의 접점 Q에서 보조선 CP, AR을 긋고 직각 표식과 대응각 호를 통해 닮음비 1:2 및 넓이비 1:4를 나타내는 해설 그림이다.",
      "sourceQuote": "두 번째 닮음에서 $\\overline{QC}:\\overline{QA}",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "접점 직각과 두 지름 원주각 직각 보조선 CP, AR",
          "mappedTo": [
            "rQ",
            "rC",
            "rA",
            "sCP",
            "sAR"
          ]
        },
        {
          "id": "c2",
          "condition": "△QDC와 △QBA 대응각 같음",
          "mappedTo": [
            "aD",
            "aB",
            "aSmallQ",
            "aLargeQ"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 CP, AR, 직각 Q·C·A 표식, 닮음 대응각 호 표시"
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 현이 이루는 각, 지름의 원주각, 두 번의 AA 닮음과 넓이비까지 연결해 빈칸을 논증하는 고난도 서술형 문항이다.",
    "level": 4,
    "primaryMethod": "공통접선-현 각과 지름의 원주각으로 두 차례 AA 닮음을 이끌어 닮음비 1:2, 넓이비 1:4로 사각형 넓이 3배를 구한다.",
    "decisiveStep": "공통접선-현 각으로 △QDC~△QBA(AA), 지름 원주각으로 △QCP~△QAR(AA) → 닮음비 1:2 → 넓이비 1:4 → 3배",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "접선과 현이 이루는 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": null,
      "why": "메타_키선택표_중3.json activeTemplates에 접선·닮음 빈칸 전용 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "빈칸 채우기",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "반지름의 길이가 각각 $7$, $14$인 두 원 $O$, $P$가 점 $Q$에서 접한다."
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "공통인 접선을 $EF$라 하면"
          },
          {
            "term": "지름",
            "src": "stem",
            "quote": "선분 $QR$은 원 $P$의 지름이다."
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "$\\square ACDB$의 넓이는 $\\triangle QDC$의 넓이의 몇 배인지"
          }
        ],
        "method": [
          {
            "term": "닮음",
            "src": "stem",
            "quote": "$\\triangle QDC$와 $\\triangle QBA$는 닮음이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "닮음조건",
            "src": "solution",
            "quote": "따라서 (가)는 AA 닮음이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "닮음비",
            "src": "solution",
            "quote": "닮음비는 $1:2$이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "접선과현이이루는각",
            "src": "solution",
            "quote": "공통접선 $EF$와 작은 원 $O$의 현 $QC$가 이루는 각은 원주각 $\\angle QDC$와 같고,",
            "evidenceType": "IMPLIED",
            "justification": "공통접선 EF와 현 QC·QA가 이루는 각을 각 원의 원주각과 같다고 놓아 접선과 현이 이루는 각 성질을 적용한다."
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서술형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중3 수학",
    "courseKey": "M3-2",
    "curriculum": "2015",
    "standardUnitKey": "M3-06",
    "subUnitKey": "M3-06-CIRCLE_INSCRIBED_ANGLE",
    "conceptClusterKey": "CIRCLE_INSCRIBED_ANGLE",
    "category": "원주각",
    "tags": [
      "M3-06",
      "M3-06-CIRCLE_INSCRIBED_ANGLE",
      "CIRCLE_INSCRIBED_ANGLE"
    ],
    "content": "[서술형3] 그림과 같이 $\\overline{AC}=\\overline{BC}$인 이등변삼각형 $ABC$가 원에 내접한다. 점 $B$에서 $\\angle ABD=73^\\circ$가 되도록 현 $BD$를 긋고 그 연장선 위에 $\\overline{AD}=\\overline{BE}$가 되도록 점 $E$를 잡을 때, $\\angle BCE$의 크기를 구하시오. [7점]",
    "choices": [],
    "answer": "$107^\\circ$",
    "solution": "같은 호 $CD$에 대한 원주각의 크기는 서로 같으므로\n$$\n\\begin{aligned}\n\\angle DAC = \\angle DBC\n\\end{aligned}\n$$\n세 점 $B, D, E$가 한 직선 위에 있으므로 $\\angle DBC = \\angle EBC$이고, 따라서 $\\angle DAC = \\angle EBC$이다.\n$\\triangle DAC$와 $\\triangle EBC$에서\n- $\\overline{AC} = \\overline{BC}$ (주어진 이등변삼각형)\n- $\\overline{AD} = \\overline{BE}$ (주어진 조건)\n- $\\angle DAC = \\angle EBC$ (끼인각)\n이므로 두 변의 길이와 그 끼인각의 크기가 각각 같아 $\\triangle DAC \\cong \\triangle EBC$ (SAS 합동)이다.\n따라서 대응각의 크기가 같으므로 $\\angle DCA = \\angle BCE$이다.\n사각형 $ABDC$는 원에 내접하므로 마주 보는 두 내각의 크기의 합이 $180^\\circ$이다.\n$$\n\\begin{aligned}\n\\angle DCA &= 180^\\circ - \\angle ABD \\\\\n&= 180^\\circ - 73^\\circ \\\\\n&= 107^\\circ\n\\end{aligned}\n$$\n그러므로 구하는 각의 크기는\n$$\n\\begin{aligned}\n\\angle BCE &= \\angle DCA \\\\\n&= 107^\\circ\n\\end{aligned}\n$$\n이다.",
    "questionPlan": {
      "capability": "construction-spike-v1",
      "mathPlan": {
        "schemaVersion": "construction-spike-v1",
        "realization": {
          "recipeId": "PLANE_FIGURE_v1",
          "unit": "source-length",
          "reflectionEquivalent": false
        },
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
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "X",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "O"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "1"
              },
              "dy": {
                "kind": "integer",
                "value": "0"
              }
            },
            "outputType": "POINT",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "k",
            "op": "CIRCLE_CENTER_RADIUS",
            "inputs": [
              "O"
            ],
            "args": {
              "radius": {
                "kind": "integer",
                "value": "5"
              }
            },
            "outputType": "CIRCLE",
            "factRole": "GIVEN"
          },
          {
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "15"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "A",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "120"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "270"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "D",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "5"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "334"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "E",
            "op": "POLAR_POINT",
            "inputs": [
              "D",
              "B"
            ],
            "args": {
              "length": {
                "kind": "rational",
                "numerator": "213",
                "denominator": "50"
              },
              "angleDeg": {
                "kind": "integer",
                "value": "180"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          }
        ]
      },
      "axisTickValues": {
        "x": [],
        "y": []
      },
      "displayLines": [],
      "displayCircles": [
        "k"
      ],
      "displaySegments": [
        {
          "id": "sAB",
          "refs": [
            "A",
            "B"
          ]
        },
        {
          "id": "sBC",
          "refs": [
            "B",
            "C"
          ]
        },
        {
          "id": "sCA",
          "refs": [
            "C",
            "A"
          ]
        },
        {
          "id": "sAD",
          "refs": [
            "A",
            "D"
          ]
        },
        {
          "id": "sBE",
          "refs": [
            "B",
            "E"
          ]
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ]
        },
        {
          "id": "sCE",
          "refs": [
            "C",
            "E"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "hiddenPointNames": [
        "O"
      ],
      "hiddenPointStyle": "NONE",
      "rightAngles": [],
      "planeMarks": {
        "angles": [
          {
            "id": "aABD",
            "refs": [
              "A",
              "B",
              "D"
            ],
            "value": 73,
            "label": "73",
            "style": "ARC",
            "factRole": "GIVEN"
          }
        ],
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "A",
              "B",
              "C",
              "D"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 520,
        "height": 460
      },
      "caption": "원에 내접하는 이등변삼각형 ABC와 현 BD의 연장선 위 점 E, ∠ABD=73°이다.",
      "accessibilityDescription": "원에 내접하는 이등변삼각형 ABC에서 ∠ABD=73°가 되도록 현 BD를 긋고, 그 연장선 위에 AD=BE가 되도록 점 E를 잡아 선분 CD, CE, AD를 연결한 문제 그림이다.",
      "sourceQuote": "$\\angle ABD=73^\\circ$가 되도록 현 $BD$를 긋고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "원 위 A, B, C, D와 ∠ABD=73°",
          "mappedTo": [
            "k",
            "aABD"
          ]
        },
        {
          "id": "c2",
          "condition": "BD 연장선 위 E와 선분 CE",
          "mappedTo": [
            "sBE",
            "sCE"
          ]
        }
      ],
      "newVisualInformation": [
        "합동 삼각형 분리나 각의 이동 표시가 없는 순수 문제 그림"
      ]
    },
    "solutionPlan": {
      "capability": "composite-panels-v1",
      "columns": 2,
      "caption": "원주각으로 ∠DAC=∠EBC를 찾아 △DAC≡△EBC(SAS 합동)임을 보이고, 내접사각형 대각 180°-73°=107°를 얻는다.",
      "accessibilityDescription": "합동인 두 삼각형 △DAC와 △EBC를 나란히 떼어 놓고, 대응변 AC=BC, AD=BE, 끼인각과 구하는 각 107°를 표시한 해설 그림이다.",
      "sourceQuote": "$\\triangle DAC \\cong \\triangle EBC$ (SAS 합동)",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "AC=BC 이등변삼각형",
          "mappedTo": [
            "p1",
            "p2"
          ]
        },
        {
          "id": "c2",
          "condition": "E는 BD 연장선 위, AD=BE",
          "mappedTo": [
            "p1",
            "p2"
          ]
        },
        {
          "id": "c3",
          "condition": "같은 호 CD의 원주각 ∠DAC=∠CBE, SAS 합동",
          "mappedTo": [
            "p1",
            "p2"
          ]
        },
        {
          "id": "c4",
          "condition": "내접사각형 대각 ∠DCA=180°-73°=107°",
          "mappedTo": [
            "p1",
            "p2"
          ]
        }
      ],
      "newVisualInformation": [
        "합동인 두 삼각형 △DAC와 △EBC 분리 제시 및 107° 표시"
      ],
      "panels": [
        {
          "caption": {
            "text": "△DAC"
          },
          "plan": {
            "capability": "construction-spike-v1",
            "mathPlan": {
              "schemaVersion": "construction-spike-v1",
              "realization": {
                "recipeId": "PLANE_FIGURE_v1",
                "unit": "source-length",
                "reflectionEquivalent": false
              },
              "nodes": [
                {
                  "id": "C",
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
                        "value": "9"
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
                  "id": "D",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "C",
                    "A"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "6"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "107"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                }
              ]
            },
            "axisTickValues": {
              "x": [],
              "y": []
            },
            "displayLines": [],
            "displayCircles": [],
            "displaySegments": [
              {
                "id": "sAC",
                "refs": [
                  "A",
                  "C"
                ]
              },
              {
                "id": "sAD",
                "refs": [
                  "A",
                  "D"
                ]
              },
              {
                "id": "sDC",
                "refs": [
                  "D",
                  "C"
                ]
              }
            ],
            "displayPoints": [
              "A",
              "D",
              "C"
            ],
            "planeMarks": {
              "angles": [
                {
                  "id": "aA",
                  "refs": [
                    "D",
                    "A",
                    "C"
                  ],
                  "value": 28.1816,
                  "arcs": 2,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aC",
                  "refs": [
                    "D",
                    "C",
                    "A"
                  ],
                  "value": 107,
                  "label": "107",
                  "style": "ARC",
                  "factRole": "CONCLUSION"
                }
              ],
              "segmentColors": [
                {
                  "segments": [
                    "sAC"
                  ],
                  "color": "BLUE"
                },
                {
                  "segments": [
                    "sAD"
                  ],
                  "color": "WARM"
                }
              ]
            },
            "coordinateCanvas": {
              "width": 384,
              "height": 330
            }
          }
        },
        {
          "caption": {
            "text": "△EBC (SAS 합동)"
          },
          "plan": {
            "capability": "construction-spike-v1",
            "mathPlan": {
              "schemaVersion": "construction-spike-v1",
              "realization": {
                "recipeId": "PLANE_FIGURE_v1",
                "unit": "source-length",
                "reflectionEquivalent": false
              },
              "nodes": [
                {
                  "id": "C",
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
                        "value": "9"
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
                  "id": "E",
                  "op": "POLAR_POINT",
                  "inputs": [
                    "C",
                    "B"
                  ],
                  "args": {
                    "length": {
                      "kind": "integer",
                      "value": "6"
                    },
                    "angleDeg": {
                      "kind": "integer",
                      "value": "107"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                }
              ]
            },
            "axisTickValues": {
              "x": [],
              "y": []
            },
            "displayLines": [],
            "displayCircles": [],
            "displaySegments": [
              {
                "id": "sBC",
                "refs": [
                  "B",
                  "C"
                ]
              },
              {
                "id": "sBE",
                "refs": [
                  "B",
                  "E"
                ]
              },
              {
                "id": "sEC",
                "refs": [
                  "E",
                  "C"
                ]
              }
            ],
            "displayPoints": [
              "E",
              "B",
              "C"
            ],
            "planeMarks": {
              "angles": [
                {
                  "id": "aB",
                  "refs": [
                    "E",
                    "B",
                    "C"
                  ],
                  "value": 28.1816,
                  "arcs": 2,
                  "noLabel": true,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aC",
                  "refs": [
                    "E",
                    "C",
                    "B"
                  ],
                  "value": 107,
                  "label": "107",
                  "style": "ARC",
                  "factRole": "CONCLUSION"
                }
              ],
              "segmentColors": [
                {
                  "segments": [
                    "sBC"
                  ],
                  "color": "BLUE"
                },
                {
                  "segments": [
                    "sBE"
                  ],
                  "color": "WARM"
                }
              ]
            },
            "coordinateCanvas": {
              "width": 384,
              "height": 330
            }
          }
        }
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 호의 원주각 성질을 삼각형 SAS 합동의 끼인각으로 연결하고, 내접사각형의 대각 성질로 각을 옮겨 구하는 최고난도 서술형 문항이다.",
    "level": 4,
    "primaryMethod": "같은 호 CD의 원주각 같음으로 △DAC≡△EBC (SAS 합동)임을 보이고, 내접사각형 ABDC 대각 180°-73°=107°를 구한다.",
    "decisiveStep": "원주각 ∠DAC=∠EBC + AC=BC + AD=BE → SAS 합동 → ∠BCE=∠DCA=180°-73°=107°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "내접사각형의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": null,
      "why": "메타_키선택표_중3.json activeTemplates에 내접사각형·합동 서술형 전용 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "서술",
      "slots": {
        "given": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "이등변삼각형 $ABC$가"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원에 내접한다."
          },
          {
            "term": "현",
            "src": "stem",
            "quote": "현 $BD$를 긋고"
          }
        ],
        "goal": [
          {
            "term": "각",
            "src": "stem",
            "quote": "$\\angle BCE$의 크기를 구하시오."
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각의 크기는 서로 같으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "합동조건",
            "src": "solution",
            "quote": "$\\triangle DAC \\cong \\triangle EBC$ (SAS 합동)이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "원에내접하는사각형",
            "src": "solution",
            "quote": "사각형 $ABDC$는 원에 내접하므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "steps": [],
      "scenarioNote": "",
      "reasons": {}
    },
    "hold": ""
  }
];
