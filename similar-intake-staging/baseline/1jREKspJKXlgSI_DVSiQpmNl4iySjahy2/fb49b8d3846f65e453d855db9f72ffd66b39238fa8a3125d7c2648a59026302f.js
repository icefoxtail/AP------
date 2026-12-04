/* 26_왕운중_2학기_기말_중3_유사1 */
window.examTitle = "26_왕운중_2학기_기말_중3_유사1";
window.examDisplayTitle = "26_왕운중_2학기_기말_중3_유사1";
window.examMeta = {
  "stem": "26_왕운중_2학기_기말_중3_유사1",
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
      "$108$",
      "$112$",
      "$126$",
      "$136$",
      "$162$"
    ],
    "answer": "①",
    "solution": "그림에서 원주각의 크기는 $54^\\circ$이고, 중심각의 크기는 $x^\\circ$이다.\n같은 호를 바라보는 중심각의 크기는 원주각의 크기의 $2$배이므로\n$$\n\\begin{aligned}\nx &= 54 \\times 2 \\\\\n&= 108\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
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
                "value": "216"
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
                "value": "324"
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
                "value": "82"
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
            "value": 54,
            "label": "54",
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
            "value": 108,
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
      "caption": "중심이 O인 원에서 같은 호에 대한 원주각이 54°이고 중심각이 x°로 표시된 그림이다.",
      "accessibilityDescription": "원 O에서 아래쪽 호를 바라보는 원주각 54도와 중심각 x도가 표시되어 있다.",
      "sourceQuote": "원 $O$에서 $x$의 값은?",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "원 O에서 원주각이 54도",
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
        "원주각 54°와 중심각 x°의 위치"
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
                "value": "216"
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
                "value": "324"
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
                "value": "82"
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
            "value": 54,
            "label": "54",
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
            "value": 108,
            "label": "108",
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
      "caption": "파란 호에 대한 원주각 54°의 2배가 중심각 108°이다.",
      "accessibilityDescription": "원 O에서 파란색으로 강조한 호에 대한 원주각 54도와 중심각 108도를 보인다.",
      "sourceQuote": "원주각의 크기는 $54^\\circ$이고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "같은 호에 대한 원주각 54도와 중심각",
          "mappedTo": [
            "arcMain",
            "aInscribed",
            "aCenter"
          ]
        }
      ],
      "newVisualInformation": [
        "같은 호 강조와 중심각 108°"
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 54°에서 중심각 2배 공식만 1단계로 직접 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "같은 호에 대한 원주각 54°를 2배하여 중심각 x=108을 구한다.",
    "decisiveStep": "중심각은 같은 호에 대한 원주각의 2배이므로 x = 54 × 2 = 108",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "중심각과 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC",
      "why": "같은 호를 바라보는 원주각과 중심각의 2배 관계를 직접 적용해 중심각 x를 구하는 문항"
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
            "quote": "원주각의 크기는 $54^\\circ$"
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
    "content": "그림에서 직선 $AT$가 원 $O$의 접선이고 $\\angle CAT=55^\\circ$일 때, $\\angle x$의 크기를 구하면? [4점]",
    "choices": [
      "$110^\\circ$",
      "$115^\\circ$",
      "$120^\\circ$",
      "$125^\\circ$",
      "$130^\\circ$"
    ],
    "answer": "①",
    "solution": "점 $A$는 원 $O$의 접점이므로 반지름 $\\overline{OA}$와 접선 $AT$는 수직이다.\n따라서 $\\angle OAT = 90^\\circ$이고, 그림에서 $\\angle CAT = 55^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle CAO &= 90^\\circ - 55^\\circ \\\\\n&= 35^\\circ\n\\end{aligned}\n$$\n$\\overline{OA}=\\overline{OC}$는 원 $O$의 반지름이므로 $\\triangle AOC$는 이등변삼각형이다.\n그러므로 $\\angle ACO = \\angle CAO = 35^\\circ$이다.\n삼각형 $AOC$의 내각의 합은 $180^\\circ$이므로\n$$\n\\begin{aligned}\nx &= 180^\\circ - (35^\\circ + 35^\\circ) \\\\\n&= 110^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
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
                "value": "160"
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
                "value": "340"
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
            "value": 55,
            "label": "55",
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
            "value": 110,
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
      "caption": "접점 A의 접선 AT와 현 AC가 55°를 이루고 중심각 COA가 x로 표시된 원 O이다.",
      "accessibilityDescription": "원 O의 접선 AT와 현 AC가 55도를 이루고, 원 위의 점 B, C와 중심 O가 연결되어 중심각 COA가 x로 주어졌다.",
      "sourceQuote": "직선 $AT$가 원 $O$의 접선이고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "직선 AT는 점 A에서 원 O에 접하고 ∠CAT=55°",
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
        "접선 AT, ∠CAT=55°, 중심각 x의 문제 배치"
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
                "value": "160"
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
            "value": 55,
            "label": "55",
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
            "value": 35,
            "label": "35",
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
            "value": 35,
            "label": "35",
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
            "value": 110,
            "label": "110",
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
        "height": 400
      },
      "caption": "접점 A의 직각에서 55°를 빼면 밑각 35°이고, OA=OC이므로 중심각은 110°이다.",
      "accessibilityDescription": "접선 AT와 반지름 OA가 수직이고 OA=OC인 이등변삼각형 AOC의 두 밑각이 35도, 꼭지각 COA가 110도임을 나타낸다.",
      "sourceQuote": "반지름 $\\overline{OA}$와 접선 $AT$는 수직",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "접선과 반지름 수직 ∠OAT=90°, ∠CAT=55°",
          "mappedTo": [
            "rA",
            "aCAT"
          ]
        },
        {
          "id": "c2",
          "condition": "OA=OC 이등변삼각형, 중심각 ∠COA=110°",
          "mappedTo": [
            "eRadius",
            "aCAO",
            "aACO",
            "aO"
          ]
        }
      ],
      "newVisualInformation": [
        "직각 표식, 반지름 같음 눈금, 이등변삼각형 두 밑각 35° 및 중심각 110°"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 수직 관계와 이등변삼각형 성질을 순차 적용하는 3단계 표준 문항이다.",
    "level": "중",
    "primaryMethod": "접점의 직각에서 ∠CAT=55°를 빼 밑각 35°를 얻고 이등변삼각형으로 중심각 110°를 구한다.",
    "decisiveStep": "OA⊥AT로 ∠CAO=35°를 구하고 OA=OC인 △AOC에서 x=180°-70°=110°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "복합 각 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
      "why": "접선과 반지름의 수직 및 이등변삼각형의 성질을 결합해 중심각을 구하는 복합 각 문항"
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
            "quote": "원 $O$"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선이고"
          },
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $\\overline{OA}$"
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
            "term": "직각",
            "src": "solution",
            "quote": "반지름 $\\overline{OA}$와 접선 $AT$는 수직이다",
            "evidenceType": "IMPLIED",
            "justification": "접점에서 반지름과 접선이 이루는 각이 90도인 직각 성질을 사용함"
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
    "content": "다음 그림에서 두 점 $A$, $B$는 원 $O$의 접점이고 $\\angle APB=49^\\circ$일 때, $\\angle x$의 크기를 구하면? [4점]",
    "choices": [
      "$64.5^\\circ$",
      "$65^\\circ$",
      "$65.5^\\circ$",
      "$66^\\circ$",
      "$66.5^\\circ$"
    ],
    "answer": "③",
    "solution": "접점 $A$, $B$에서 원의 반지름과 접선은 각각 수직이므로 $\\angle OAP = \\angle OBP = 90^\\circ$이다.\n사각형 $OAPB$의 네 내각의 크기의 합은 $360^\\circ$이고 $\\angle APB = 49^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle AOB &= 360^\\circ - (90^\\circ + 90^\\circ + 49^\\circ) \\\\\n&= 131^\\circ\n\\end{aligned}\n$$\n중심각 $\\angle AOB$와 원주각 $\\angle AQB = x$는 같은 호 $AB$를 바라보므로\n$$\n\\begin{aligned}\nx &= \\dfrac{131^\\circ}{2} \\\\\n&= 65.5^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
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
                "numerator": "131",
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
                "numerator": "589",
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
            "value": 49,
            "label": "49",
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
            "value": 65.5,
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
      "caption": "원 O 밖의 점 P에서 그은 두 접선 PA, PB가 49°를 이루고 원주각 AQB가 x로 표시되어 있다.",
      "accessibilityDescription": "원 O 밖의 점 P에서 원 위의 접점 A, B로 접선을 긋고 각 APB가 49도, 원 위의 점 Q에서 각 AQB가 x로 표시된 그림이다.",
      "sourceQuote": "두 점 $A$, $B$는 원 $O$의 접점이고",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "점 A, B는 원 O의 접점이고 ∠APB=49°",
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
        "두 접선과 ∠APB=49° 및 원주각 x 배치"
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
                "numerator": "131",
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
                "numerator": "589",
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
            "value": 49,
            "label": "49",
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
            "value": 131,
            "label": "131",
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
            "value": 65.5,
            "label": "65.5",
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
      "caption": "두 접점 A, B에 반지름 OA, OB를 그어 중심각 131°를 구하고 절반인 원주각 65.5°를 얻는다.",
      "accessibilityDescription": "두 반지름 OA, OB와 접선 PA, PB가 각각 직각을 이루어 중심각 AOB가 131도가 되고 원주각 AQB가 65.5도가 됨을 나타낸다.",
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
          "condition": "중심각 ∠AOB=131°와 원주각 65.5°",
          "mappedTo": [
            "aO",
            "aQ"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 OA, OB, 두 직각 표식, 중심각 131° 및 원주각 65.5°"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점 보조선과 직각을 스스로 세워 중심각을 거친 뒤 원주각을 구해야 하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "사각형 OAPB의 내각 합으로 중심각 131°를 구한 뒤 절반인 원주각 65.5°를 찾는다.",
    "decisiveStep": "∠AOB = 180° - 49° = 131°이므로 원주각 x = 131° ÷ 2 = 65.5°",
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
    "content": "그림에서 $\\overline{BC}$는 원 $O$의 지름이고, 직선 $AT$는 원 $O$의 접선이다. 원 $O$의 반지름의 길이가 $4\\rm\\,cm$이고 $\\angle CAT=60^\\circ$일 때, $\\triangle ABC$의 넓이를 구하면? [4점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "원 $O$의 반지름의 길이가 $4\\,\\mathrm{cm}$이므로 지름의 길이는 $\\overline{BC}=8\\,\\mathrm{cm}$이다.\n$\\overline{BC}$가 원의 지름이므로 지름에 대한 원주각 $\\angle BAC = 90^\\circ$이다.\n접선과 현이 이루는 각의 성질에 의하여\n$$\n\\begin{aligned}\n\\angle ABC &= \\angle CAT \\\\\n&= 60^\\circ\n\\end{aligned}\n$$\n직각삼각형 $ABC$에서 삼각비를 이용하면\n$$\n\\begin{aligned}\n\\overline{AC} &= \\overline{BC}\\sin 60^\\circ = 8 \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}\\,(\\mathrm{cm}) \\\\\n\\overline{AB} &= \\overline{BC}\\cos 60^\\circ = 8 \\times \\dfrac{1}{2} = 4\\,(\\mathrm{cm})\n\\end{aligned}\n$$\n따라서 $\\triangle ABC$의 넓이는\n$$\n\\begin{aligned}\n\\dfrac{1}{2} \\times \\overline{AB} \\times \\overline{AC} &= \\dfrac{1}{2} \\times 4 \\times 4\\sqrt{3} \\\\\n&= 8\\sqrt{3}\\,(\\mathrm{cm}^2)\n\\end{aligned}\n$$\n따라서 정답은 ⑤이다.",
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
                "value": "4"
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
                "value": "4"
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
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "4"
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
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "4"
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
            "id": "T",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "-4"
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
                "value": "4"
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
            "value": 60,
            "label": "60",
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
      "caption": "지름 BC를 포함하는 원 O에 내접하는 삼각형 ABC와 접점 A의 접선 AT가 이루는 각 60°를 나타낸 그림이다.",
      "accessibilityDescription": "지름 BC를 가진 원 O에 내접한 삼각형 ABC와 점 A에서 접하는 직선 AT가 있고 각 CAT가 60도로 표시되어 있다.",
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
          "condition": "직선 AT는 접선이고 ∠CAT=60°",
          "mappedTo": [
            "sTT2",
            "aCAT"
          ]
        }
      ],
      "newVisualInformation": [
        "지름 BC, 내접삼각형 ABC, 접선 AT와 ∠CAT=60° 배치"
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
                "value": "4"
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
                "value": "4"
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
            "id": "B",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "4"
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
            "id": "C",
            "op": "POLAR_POINT",
            "inputs": [
              "O",
              "X"
            ],
            "args": {
              "length": {
                "kind": "integer",
                "value": "4"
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
            "id": "T",
            "op": "TRANSLATE_POINT",
            "inputs": [
              "A"
            ],
            "args": {
              "dx": {
                "kind": "integer",
                "value": "-4"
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
            "value": 60,
            "label": "60",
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
            "value": 60,
            "label": "60",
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
            "label": "8",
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
      "caption": "반원의 원주각 ∠BAC=90°, 접선-현 각 ∠ABC=60°이고 지름 BC=8cm이다.",
      "accessibilityDescription": "지름 BC=8cm에 대한 원주각 BAC가 직각이고 접선-현 각의 성질로 각 ABC가 60도임을 표시한 해설 그림이다.",
      "sourceQuote": "지름에 대한 원주각 $\\angle BAC = 90^\\circ$",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "지름 BC=8cm와 원주각 ∠BAC=90°",
          "mappedTo": [
            "dBC",
            "rA"
          ]
        },
        {
          "id": "c2",
          "condition": "접현각 ∠ABC=∠CAT=60°",
          "mappedTo": [
            "aCAT",
            "aABC"
          ]
        }
      ],
      "newVisualInformation": [
        "직각 표식 ∠BAC=90°, 접현각 60° 일치 호, 지름 8cm 표시"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름의 원주각 90°, 접현각 성질, 특수각 삼각비 넓이 공식의 3개 개념을 연결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "접현각으로 ∠ABC=60°와 지름의 원주각 90°를 찾고 삼각비로 두 변을 구해 넓이를 계산한다.",
    "decisiveStep": "∠BAC=90°, ∠ABC=60°인 직각삼각형에서 AC=4√3, AB=4로 넓이 8√3을 구함",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "접선과 현이 이루는 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_TANGENT_CHORD",
      "why": "접선과 현이 이루는 각, 반원의 원주각, 특수각 삼각비 넓이를 순차 결합한 문항"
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
            "quote": "원 $O$의 지름이고"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "원 $O$의 접선이다"
          },
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $4"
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
            "quote": "접선과 현이 이루는 각의 성질",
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
      "$28^\\circ$",
      "$29^\\circ$",
      "$30^\\circ$",
      "$31^\\circ$",
      "$32^\\circ$"
    ],
    "answer": "①",
    "solution": "그림에서 $\\angle CBA = 31^\\circ$는 호 $CA$에 대한 원주각이다.\n같은 호 $CA$에 대한 중심각의 크기는 원주각의 $2$배이므로\n$$\n\\begin{aligned}\n\\angle COA &= 2 \\times 31^\\circ \\\\\n&= 62^\\circ\n\\end{aligned}\n$$\n직선 $PA$는 점 $A$에서의 접선이므로 반지름 $\\overline{OA}$와 수직이고, $\\angle OAP = 90^\\circ$이다.\n세 점 $P$, $C$, $O$가 한 직선 위에 있으므로 $\\triangle POA$의 내각의 합에서\n$$\n\\begin{aligned}\nx &= 180^\\circ - (90^\\circ + 62^\\circ) \\\\\n&= 28^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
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
                "value": "208"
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
                "value": "28"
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
            "value": 31,
            "label": "31",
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
            "value": 28,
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
      "caption": "지름 BC의 연장선과 접선 PA가 점 P에서 만나고 ∠CBA=31°, ∠P=x인 그림이다.",
      "accessibilityDescription": "지름 BC의 연장선과 점 A에서의 접선 PA가 점 P에서 만나며, 각 CBA는 31도, 각 CPA는 x로 주어졌다.",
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
          "condition": "∠CBA=31°, ∠CPA=x",
          "mappedTo": [
            "aCBA",
            "aP"
          ]
        }
      ],
      "newVisualInformation": [
        "원주각 31°와 접선 연장 교각 x의 문제 배치"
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
                "value": "208"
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
                "value": "28"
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
            "value": 31,
            "label": "31",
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
            "value": 62,
            "label": "62",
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
            "value": 28,
            "label": "28",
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
      "caption": "반지름 OA 보조선으로 중심각 ∠COA=62°와 직각 ∠OAP=90°를 확인해 x=28°를 얻는다.",
      "accessibilityDescription": "보조선 OA를 그으면 중심각 COA가 62도, 접선과의 각 OAP가 90도가 되어 각 CPA가 28도임을 보인다.",
      "sourceQuote": "중심각의 크기는 원주각의 $2$배",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "반지름 보조선 OA와 직각 ∠OAP=90°",
          "mappedTo": [
            "sOA",
            "rA"
          ]
        },
        {
          "id": "c2",
          "condition": "중심각 ∠COA=62°와 결론각 28°",
          "mappedTo": [
            "aCOA",
            "aP"
          ]
        }
      ],
      "newVisualInformation": [
        "보조선 OA, 직각 표식, 중심각 62° 및 각 P=28°"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접점에 반지름 보조선을 그어 중심각과 직각삼각형을 동시에 구성해야 하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "원주각 31°로 중심각 62°를 구하고 접선과 반지름의 직각을 이용해 x=28°를 구한다.",
    "decisiveStep": "OA 보조선에서 ∠COA=2×31°=62°이고 ∠OAP=90°이므로 x=90°-62°=28°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "복합 각 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
      "why": "원주각→중심각 전환과 접선 수직 성질을 결합해 직각삼각형 내각을 구하는 문항"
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
            "term": "지름",
            "src": "stem",
            "quote": "지름이고,"
          },
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선일 때,"
          },
          {
            "term": "원주각",
            "src": "solution",
            "quote": "호 $CA$에 대한 원주각이다."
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
            "term": "중심각",
            "src": "solution",
            "quote": "중심각의 크기는 원주각의 $2$배",
            "evidenceType": "NAMED"
          },
          {
            "term": "직각",
            "src": "solution",
            "quote": "$\\angle OAP = 90^\\circ$이다.",
            "evidenceType": "IMPLIED",
            "justification": "반지름 OA와 접선 PA가 수직을 이룬다는 성질을 사용함"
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
    "content": "그림과 같이 원 모양의 시계가 8시 20분을 나타내고 있을 때, $\\angle APB$의 크기를 구하면? (단, 시계의 바늘은 일정한 속도로 움직인다.) [4점]",
    "choices": [
      "$61^\\circ$",
      "$63^\\circ$",
      "$65^\\circ$",
      "$67^\\circ$",
      "$69^\\circ$"
    ],
    "answer": "③",
    "solution": "시계의 시침은 $1$시간에 $30^\\circ$, $1$분에 $0.5^\\circ$씩 움직인다.\n$8$시 $20$분에 시침이 $12$시 방향에서 시계 방향으로 회전한 각도는\n$$\n\\begin{aligned}\n8 \\times 30^\\circ + 20 \\times 0.5^\\circ &= 240^\\circ + 10^\\circ \\\\\n&= 250^\\circ\n\\end{aligned}\n$$\n분침은 $1$분에 $6^\\circ$씩 움직이므로 $20$분 동안 $12$시 방향에서 회전한 각도는\n$$\n\\begin{aligned}\n20 \\times 6^\\circ = 120^\\circ\n\\end{aligned}\n$$\n따라서 두 바늘이 이루는 작은 쪽 중심각 $\\angle AOB$의 크기는\n$$\n\\begin{aligned}\n\\angle AOB &= 250^\\circ - 120^\\circ \\\\\n&= 130^\\circ\n\\end{aligned}\n$$\n같은 호 $AB$에 대한 원주각 $\\angle APB$의 크기는 중심각의 절반이므로\n$$\n\\begin{aligned}\n\\angle APB &= \\dfrac{130^\\circ}{2} \\\\\n&= 65^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "원형 시계 문자판(1~12 눈금·숫자)과 특정 시각의 시침·분침 바늘 삽화",
      "spec": "중심이 O인 원형 시계 테두리 안에 12시 기준 60개 분 눈금과 1~12 숫자 표기. 8시 20분 위치(12시 기준 시계방향 250°)에 짧은 굵은 시침이 연장선으로 원주와 만나는 점 A, 4시 위치(시계방향 120°)에 분침이 원주와 만나는 점 B를 찍고, 12시~1시 사이 원 위의 점 P를 잡아 선분 PA, PB를 잇고 ∠APB를 구하는 문제 그림."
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
                "value": "200"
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
                "value": "330"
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
                "value": "75"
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
            "value": 130,
            "label": "130",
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
            "value": 65,
            "label": "65",
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "arcs": [
          {
            "id": "arcAB",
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
        "height": 400
      },
      "caption": "8시 20분에 시침과 분침이 이루는 중심각은 250°-120°=130°이므로 원주각은 65°이다.",
      "accessibilityDescription": "시침 끝 A와 분침 끝 B가 중심 O와 이루는 각 AOB가 130도이고, 같은 호 AB에 대한 원주각 APB가 65도임을 나타내는 해설 도식이다.",
      "sourceQuote": "중심각 $\\angle AOB$의 크기는",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "8시 20분 두 바늘이 이루는 중심각 ∠AOB=130°",
          "mappedTo": [
            "aO",
            "arcAB"
          ]
        },
        {
          "id": "c2",
          "condition": "같은 호에 대한 원주각 ∠APB=65°",
          "mappedTo": [
            "aP"
          ]
        }
      ],
      "newVisualInformation": [
        "중심각 130°와 원주각 65°의 기하 도식"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시침과 분침의 각속도로 중심각을 구하고 절반으로 나누는 익숙한 실생활 문항이다.",
    "level": "중",
    "primaryMethod": "8시 20분의 시침(250°)과 분침(120°) 각도의 차 130°를 절반으로 나누어 원주각 65°를 구한다.",
    "decisiveStep": "중심각 ∠AOB = 250° - 120° = 130°이므로 원주각 ∠APB = 65°",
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
      "scenarioNote": "시계 8시 20분",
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
    "content": "그림과 같이 무대의 길이가 $7\\rm\\,m$인 원형 극장이 있다. 원 위의 한 점에서 무대의 양 끝을 바라본 각의 크기가 $45^\\circ$일 때, 이 원형 극장의 지름의 길이를 구하면? [4점]",
    "choices": [
      "$\\dfrac{7}{2}\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$9\\sqrt{2}$",
      "$14\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "원 위의 한 점에서 길이 $7\\,\\mathrm{m}$인 무대의 양 끝을 바라본 원주각의 크기가 $45^\\circ$이다.\n같은 호를 바라보는 중심각의 크기는 원주각의 $2$배이므로\n$$\n\\begin{aligned}\n2 \\times 45^\\circ = 90^\\circ\n\\end{aligned}\n$$\n원의 중심에서 무대의 양 끝으로 두 반지름을 그으면 두 반지름의 길이를 각각 $r\\,\\mathrm{m}$라 할 때, 빗변의 길이가 $7\\,\\mathrm{m}$인 직각이등변삼각형이 만들어진다.\n피타고라스 정리에 의하여\n$$\n\\begin{aligned}\nr^2 + r^2 &= 7^2 \\\\\n2r^2 &= 49 \\\\\nr &= \\dfrac{7\\sqrt{2}}{2}\n\\end{aligned}\n$$\n따라서 구하는 원형 극장의 지름의 길이는\n$$\n\\begin{aligned}\n2r &= 2 \\times \\dfrac{7\\sqrt{2}}{2} \\\\\n&= 7\\sqrt{2}\\,(\\mathrm{m})\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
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
                        "value": "7"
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
                  "numerator": "-7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "7",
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
                  "numerator": "7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "7",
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
                        "value": "7"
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
            "label": "7",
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
      "caption": "무대의 길이가 7m이고 원 위의 한 점에서 무대의 양 끝을 바라본 각이 45°인 원형 극장이다.",
      "accessibilityDescription": "원형 극장에서 길이가 7미터인 무대 양 끝을 원 위의 한 점에서 바라본 원주각이 45도인 문제 그림이다.",
      "sourceQuote": "무대의 길이가 $7\\rm\\,m$인 원형 극장",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "현의 길이 7m",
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
                        "value": "7"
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
                  "numerator": "-7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "7",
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
                  "numerator": "7",
                  "denominator": "2"
                },
                {
                  "kind": "rational",
                  "numerator": "7",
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
                        "value": "7"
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
                        "value": "7"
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
        },
        {
          "id": "sCD",
          "refs": [
            "C",
            "D"
          ],
          "dashed": true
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
            "label": "7",
            "unit": "m",
            "side": "ABOVE",
            "style": "CURVE",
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
        "width": 480,
        "height": 420
      },
      "caption": "무대 길이 7m가 중심각 90°의 빗변이므로 2r²=49에서 지름은 7√2m이다.",
      "accessibilityDescription": "무대 길이 7미터를 바라보는 원주각이 45도일 때 중심각이 90도인 직각이등변삼각형이 만들어져 지름이 7루트2미터가 됨을 보인다.",
      "sourceQuote": "무대의 길이가 $7\\rm\\,m$인 원형 극장",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "현의 길이 7m",
          "mappedTo": [
            "sAB",
            "dStage"
          ]
        },
        {
          "id": "c2",
          "condition": "원주각 45°와 중심각 90° 직각이등변삼각형",
          "mappedTo": [
            "aAudience",
            "rO",
            "sOA",
            "sOB"
          ]
        }
      ],
      "newVisualInformation": [
        "중심에서 무대 양 끝으로 그은 반지름, 중심각 직각 표식, 지름 점선"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장제 조건에서 원주각-중심각 관계와 직각삼각형 피타고라스 정리를 연결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "원주각 45°에서 중심각 90°를 얻고 직각이등변삼각형에 피타고라스 정리를 적용해 지름 7√2를 구한다.",
    "decisiveStep": "중심각 90°인 직각삼각형에서 r²+r²=7²이므로 지름 2r=7√2",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "중심각과 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_CENTER_ARC",
      "why": "실생활 상황의 원주각 45°를 중심각 90°로 전환한 뒤 피타고라스 정리로 지름을 구하는 문항"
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
            "term": "현",
            "src": "stem",
            "quote": "무대의 길이가 $7"
          },
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각의 크기가 $45^\\circ$"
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
    "content": "다음 그림과 같이 네 꼭짓점이 한 원 위에 있는 $\\square ABCD$에서 각 변의 연장선의 교점을 $P$, $Q$라 하자. $\\angle APB=26^\\circ$, $\\angle BQC=39^\\circ$일 때, $\\angle x$의 크기를 구하면? [4점]",
    "choices": [
      "$57.5^\\circ$",
      "$58^\\circ$",
      "$58.5^\\circ$",
      "$59^\\circ$",
      "$59.5^\\circ$"
    ],
    "answer": "①",
    "solution": "구하는 각 $\\angle ADC = x$라 하자.\n점 $P, A, D$가 한 직선 위에 있으므로 $\\angle PDC = x$이다.\n$\\triangle PCD$에서 세 내각의 합이 $180^\\circ$이고 $\\angle APB = 26^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle PCD &= 180^\\circ - 26^\\circ - x \\\\\n&= 154^\\circ - x\n\\end{aligned}\n$$\n점 $Q, C, D$가 한 직선 위에 있으므로 $\\angle QCB = 180^\\circ - (154^\\circ - x) = 26^\\circ + x$이다.\n$\\triangle QBC$에서 $\\angle BQC = 39^\\circ$이므로\n$$\n\\begin{aligned}\n\\angle QBC &= 180^\\circ - 39^\\circ - (26^\\circ + x) \\\\\n&= 115^\\circ - x\n\\end{aligned}\n$$\n점 $Q, B, A$가 한 직선 위에 있으므로 $\\angle ABC = 180^\\circ - (115^\\circ - x) = 65^\\circ + x$이다.\n$\\square ABCD$는 원에 내접하므로 마주 보는 두 내각의 크기의 합이 $180^\\circ$이다.\n$$\n\\begin{aligned}\n(65^\\circ + x) + x &= 180^\\circ \\\\\n2x &= 115^\\circ \\\\\nx &= 57.5^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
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
                "value": "39"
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
                "numerator": "193",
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
                "numerator": "245",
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
            "value": 26,
            "label": "26",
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
            "value": 39,
            "label": "39",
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
            "value": 57.5,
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
      "caption": "원에 내접하는 사각형 ABCD의 변 연장선 교점 P, Q에서 ∠APB=26°, ∠BQC=39°, ∠ADC=x를 나타낸다.",
      "accessibilityDescription": "원에 내접한 사각형 ABCD의 연장선 교점 P에서 26도, Q에서 39도가 주어지고 각 ADC가 x로 표시되어 있다.",
      "sourceQuote": "$\\angle APB=26^\\circ$, $\\angle BQC=39^\\circ$",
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
          "condition": "∠APB=26°, ∠BQC=39°, ∠ADC=x",
          "mappedTo": [
            "aP",
            "aQ",
            "aD"
          ]
        }
      ],
      "newVisualInformation": [
        "내접사각형과 연장선 교각 26°, 39°, 미지각 x"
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
                "value": "39"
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
                "numerator": "193",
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
                "numerator": "245",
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
            "value": 26,
            "label": "26",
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
            "value": 39,
            "label": "39",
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
            "value": 122.5,
            "label": "122.5",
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
            "value": 57.5,
            "label": "57.5",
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
      "caption": "연장선 두 외각 26°, 39°로 맞은편 내각 ∠ABC=122.5°를 유도해 x=57.5°를 구한다.",
      "accessibilityDescription": "두 연장선 외각 26도와 39도로부터 내접사각형의 두 대각 122.5도와 57.5도가 합이 180도가 됨을 표시한 해설 그림이다.",
      "sourceQuote": "마주 보는 두 내각의 크기의 합이 $180^\\circ$",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "연장선 삼각형 외각에서 ∠ABC=122.5°",
          "mappedTo": [
            "aP",
            "aQ",
            "aB"
          ]
        },
        {
          "id": "c2",
          "condition": "내접사각형 대각 합 180°로 ∠ADC=57.5°",
          "mappedTo": [
            "aD"
          ]
        }
      ],
      "newVisualInformation": [
        "내접사각형의 두 대각 122.5°와 57.5° 표시"
      ]
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 연장선 교점을 거쳐 미지수 x를 포함한 각을 연쇄 추적해야 하므로 사고 단계가 높은 문항이다.",
    "level": "상",
    "primaryMethod": "연장선 삼각형들의 외각·내각 합으로 ∠ABC를 x로 표현한 뒤 내접사각형 대각 합 180° 방정식을 푼다.",
    "decisiveStep": "(65°+x)+x=180°에서 2x=115°, x=57.5°",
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
    "content": "아래의 활동을 보고 (가)에 들어갈 내용으로 옳은 것은? [4점]\n\n1. 아래 그림과 같이 직각자의 꼭짓점이 원 위에 오도록 하고 자와 원이 만나는 두 점을 $P$와 $Q$로 표시한다.\n2. 선분 $PQ$를 긋는다.\n3. 직각자를 돌려 다시 꼭짓점이 원 위에 오도록 하고 자와 원이 만나는 두 점을 $R$와 $S$로 표시한다.\n4. 선분 $RS$를 그으면 $\\overline{PQ}$와 $\\overline{RS}$의 교점이 원의 중심이다.\n\n$\\overline{PQ}$와 $\\overline{RS}$의 교점이 원의 중심인 이유는 아래와 같다.\n\n(가)\n\n따라서 $\\overline{PQ}$와 $\\overline{RS}$의 교점이 원의 중심이다.",
    "choices": [
      "원의 중심에서 현에 내린 수선은 그 현을 이등분한다.",
      "한 원에서 중심으로부터 같은 거리에 있는 두 현 $\\overline{PQ}$, $\\overline{RS}$의 길이는 서로 같다.",
      "원에서 두 현 $\\overline{PQ}$, $\\overline{RS}$의 수직이등분선은 그 원의 중심을 지난다.",
      "한 원에서 길이가 같은 두 현 $\\overline{PQ}$, $\\overline{RS}$는 원의 중심으로부터 서로 같은 거리에 있다.",
      "$\\overline{PQ}$, $\\overline{RS}$는 각각 원주각이 직각인 현이므로 원의 지름이다."
    ],
    "answer": "⑤",
    "solution": "직각자의 꼭짓점을 원 위에 놓았으므로 두 직각자의 변이 원 위에서 이루는 원주각의 크기는 $90^\\circ$이다.\n크기가 $90^\\circ$인 원주각이 바라보는 현은 원의 지름이므로 처음 그은 $\\overline{PQ}$는 원의 지름이다.\n직각자를 돌려 그은 선분 $\\overline{RS}$도 마찬가지로 원주각이 $90^\\circ$인 현이므로 원의 지름이다.\n원의 모든 지름은 원의 중심을 지나므로 두 지름 $\\overline{PQ}$와 $\\overline{RS}$의 교점이 곧 원의 중심이다.\n따라서 옳은 것은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "폭이 있는 L자형 직각자 도구가 원 위에 놓인 2단계 활동 삽화",
      "spec": "상하 2패널 구성. 위 패널은 원 위에 L자형 직각자 꼭짓점을 대고 두 변이 원과 만나는 점 P, Q를 이어 현 PQ를 긋는 그림. 아래 패널은 직각자를 다른 위치로 돌려 R, S를 찍고 두 선분 PQ, RS가 원 안에서 교차하는 활동 그림."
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
                "value": "205"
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
                "value": "25"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "R",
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
                "value": "165"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "S",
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
                "value": "125"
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
          "id": "sPQ",
          "refs": [
            "P",
            "Q"
          ]
        },
        {
          "id": "sRS",
          "refs": [
            "R",
            "S"
          ]
        },
        {
          "id": "sPA",
          "refs": [
            "P",
            "A"
          ],
          "dashed": true
        },
        {
          "id": "sQA",
          "refs": [
            "Q",
            "A"
          ],
          "dashed": true
        },
        {
          "id": "sRB",
          "refs": [
            "R",
            "B"
          ],
          "dashed": true
        },
        {
          "id": "sSB",
          "refs": [
            "S",
            "B"
          ],
          "dashed": true
        }
      ],
      "displayPoints": [
        "O",
        "P",
        "Q",
        "R",
        "S",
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
            "P",
            "A",
            "Q"
          ]
        },
        {
          "id": "rB",
          "refs": [
            "R",
            "B",
            "S"
          ]
        }
      ],
      "planeMarks": {
        "facts": [
          {
            "kind": "ON_CIRCLE",
            "circle": "k",
            "points": [
              "P",
              "Q",
              "R",
              "S",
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
      "caption": "90° 원주각이 바라보는 두 현 PQ와 RS는 모두 지름이므로 교점이 원의 중심 O이다.",
      "accessibilityDescription": "원 위의 두 점에서 직각 원주각을 이루는 현 PQ와 RS가 모두 원의 중심 O에서 교차하는 지름임을 나타내는 해설 도식이다.",
      "sourceQuote": "원주각이 직각인 현이므로 원의 지름이다",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "직각 원주각의 두 현 PQ, RS",
          "mappedTo": [
            "rA",
            "rB",
            "sPQ",
            "sRS"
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
        "두 직각 원주각과 두 지름 PQ, RS의 교점 O 강조"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "활동 절차에서 직각 원주각의 현이 지름이라는 핵심 원리를 바로 연결하는 개념 판정 문항이다.",
    "level": "중",
    "primaryMethod": "직각자의 꼭짓점이 원 위에 있으므로 원주각 90°에 대한 현 PQ와 RS가 모두 지름이 되어 교점이 중심이다.",
    "decisiveStep": "90° 원주각이 바라보는 현 PQ, RS는 각각 원의 지름이므로 교점이 중심이다.",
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
    "content": "그림과 같이 $\\angle BCA=90^\\circ$, $\\overline{BC}=12$, $\\overline{AC}=5$인 직각삼각형 $ABC$가 있다. $\\overline{AB}$의 중점 $M$과 $\\overline{BC}$의 중점 $N$에 대하여 $\\overline{MN}$의 연장선 위에 $\\overline{ND}=4$가 되도록 점 $D$를 잡는다. 또 $\\overline{AC}$의 연장선 위에 $\\overline{ND}=\\overline{CE}$가 되도록 점 $E$를 잡는다. $\\angle ADC=x^\\circ$일 때, $\\sin x$를 구하는 과정이다. 아래의 (가), (나)에 들어갈 내용을 바르게 짝지은 것은? [5점]\n\n선분 $BD$를 긋고 나면\n삼각형 $BND$는 직각삼각형이므로\n$4^2+6^2=\\overline{BD}^2$, $\\overline{BD}=2\\sqrt{13}$\n삼각형 $AED$는 직각삼각형이므로\n$6^2+9^2=\\overline{AD}^2$, $\\overline{AD}=3\\sqrt{13}$\n삼각형 $ABC$는 직각삼각형이므로\n$12^2+5^2=\\overline{AB}^2$, $\\overline{AB}=13$\n$\\overline{AD}^2+\\overline{BD}^2=\\overline{AB}^2$이 성립하므로\n삼각형 $ABD$는 직각삼각형이다.\n그러므로 $A$, $B$, $D$, $C$는 한 원 위에 있다.\n호 $AC$에 대한 크기가 같은 원주각이므로 (가)\n$\\sin x=$ (나)",
    "choices": [
      "(가) $\\angle ADC=\\angle ANC$, (나) $\\dfrac{5}{13}$",
      "(가) $\\angle BDA=\\angle BCA$, (나) $\\dfrac{12}{13}$",
      "(가) $\\angle ABC=\\angle ADC$, (나) $\\dfrac{12}{13}$",
      "(가) $\\angle BDA=\\angle BCA$, (나) $\\dfrac{5}{13}$",
      "(가) $\\angle ABC=\\angle ADC$, (나) $\\dfrac{5}{13}$"
    ],
    "answer": "⑤",
    "solution": "점 $N$은 $\\overline{BC}$의 중점이므로 $\\overline{BN}=\\overline{CN}=12\\div 2=6$이다.\n$\\overline{ND}=\\overline{CE}=4$이고 사각형 $CEDN$은 직사각형이므로 $\\overline{AE}=5+4=9$, $\\overline{ED}=6$이다.\n직각삼각형 $BND$에서\n$$\n\\begin{aligned}\n\\overline{BD}^2 &= 6^2 + 4^2 = 52 \\\\\n\\overline{BD} &= 2\\sqrt{13}\n\\end{aligned}\n$$\n직각삼각형 $AED$에서\n$$\n\\begin{aligned}\n\\overline{AD}^2 &= 9^2 + 6^2 = 117 \\\\\n\\overline{AD} &= 3\\sqrt{13}\n\\end{aligned}\n$$\n직각삼각형 $ABC$에서 $\\overline{AB}^2 = 5^2 + 12^2 = 169$이므로 $\\overline{AB}=13$이다.\n이때 $\\overline{AD}^2 + \\overline{BD}^2 = 117 + 52 = 169 = \\overline{AB}^2$이므로 피타고라스 정리의 역에 의하여 $\\angle ADB = 90^\\circ$이다.\n$\\angle ACB = \\angle ADB = 90^\\circ$이므로 네 점 $A, B, C, D$는 $\\overline{AB}$를 지름으로 하는 한 원 위에 있다.\n같은 호 $AC$에 대한 원주각이므로 (가)는 $\\angle ABC = \\angle ADC$이다.\n따라서 직각삼각형 $ABC$에서\n$$\n\\begin{aligned}\n\\sin x &= \\sin(\\angle ABC) \\\\\n&= \\dfrac{\\overline{AC}}{\\overline{AB}} \\\\\n&= \\dfrac{5}{13}\n\\end{aligned}\n$$\n이므로 (나)는 $\\dfrac{5}{13}$이다. 따라서 정답은 ⑤이다.",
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
                  "value": "5"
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
                "value": "-4"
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
                "value": "-4"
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
            "value": 22.61986494804043,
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
                  "value": "5"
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
                "value": "-4"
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
                "value": "-4"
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
                "numerator": "13",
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
            "value": 22.61986494804043,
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
            "value": 22.61986494804043,
            "noLabel": true,
            "equalGroup": 1,
            "style": "ARC",
            "factRole": "CONCLUSION"
          }
        ],
        "dimensions": [
          {
            "id": "dAC",
            "from": "A",
            "to": "C",
            "label": "5",
            "style": "CURVE",
            "side": "LEFT",
            "crossArcs": true,
            "factRole": "GIVEN"
          }
        ],
        "callouts": [
          {
            "id": "k1",
            "kind": "SEGMENT",
            "path": [
              "N",
              "D"
            ],
            "at": "RIGHT",
            "scale": 1.5,
            "orientation": "VERTICAL",
            "link": "ENDS",
            "dimensions": [
              {
                "id": "dND",
                "from": "N",
                "to": "D",
                "label": "4",
                "side": "RIGHT",
                "factRole": "GIVEN"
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
            "scale": 0.7,
            "orientation": "HORIZONTAL",
            "link": "NONE",
            "dimensions": [
              {
                "id": "dBC",
                "from": "C",
                "to": "B",
                "label": "12",
                "side": "ABOVE",
                "factRole": "GIVEN"
              }
            ]
          },
          {
            "id": "k3",
            "kind": "ANGLE",
            "vertex": "D",
            "rays": [
              "A",
              "C"
            ],
            "at": "BELOW",
            "radius": 6,
            "link": "VERTEX",
            "angles": [
              {
                "id": "aDc",
                "refs": [
                  "A",
                  "D",
                  "C"
                ],
                "value": 22.61986494804043,
                "label": "x",
                "style": "ARC",
                "factRole": "CONCLUSION"
              }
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
        "width": 720,
        "height": 600
      },
      "caption": "AD²+BD²=AB²에서 A,B,C,D가 지름 AB의 원 위에 있으므로 ∠ABC=∠ADC=x이고 sin x=5/13이다.",
      "accessibilityDescription": "BC=12, AC=5, ND=4일 때 보조선 BD를 그어 점 A,B,C,D가 지름 AB의 원 위에 있고 원주각 ABC와 ADC가 같음을 나타낸다.",
      "sourceQuote": "네 점 $A, B, C, D$는 $\\overline{AB}$를 지름으로",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "BC=12, AC=5, ND=4",
          "mappedTo": [
            "dBC",
            "dAC",
            "dND"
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
    "level": "상",
    "primaryMethod": "피타고라스 역으로 ∠ADB=90°를 확인해 A,B,C,D 공원점을 보인 뒤 같은 호의 원주각과 삼각비로 sin x=5/13을 구한다.",
    "decisiveStep": "AD²+BD²=117+52=169=AB²이므로 네 점이 한 원 위, sin x=AC/AB=5/13",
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
    "content": "그림에서 $\\widehat{QR}=\\widehat{RS}$일 때, 원주각의 크기와 호의 길이 사이의 관계를 이용하여 $\\triangle PQR$와 닮은 삼각형인 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? (단, $\\angle QRT\\ne\\angle TRS$, $\\angle QPT\\ne\\angle PQT$) [5점]\n\n&lt;보기&gt;\nㄱ. $\\triangle PRS$\nㄴ. $\\triangle PTS$\nㄷ. $\\triangle QTR$\nㄹ. $\\triangle PQS$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ"
    ],
    "answer": "④",
    "solution": "호 $QR$과 호 $RS$의 길이가 같으므로 같은 길이의 호에 대한 원주각의 크기는 같다.\n따라서 $\\angle QPR = \\angle RPS$이다.\n점 $P, T, R$이 한 직선 위에 있으므로 $\\angle QPR = \\angle TPS$이다.\n또한 같은 호 $PQ$에 대한 원주각이므로 $\\angle PRQ = \\angle PSQ = \\angle PST$이다.\n두 쌍의 대응각의 크기가 각각 같으므로 $\\triangle PQR \\sim \\triangle PTS$이다. 따라서 ㄴ은 옳다.\n같은 호 $RS$에 대한 원주각이므로 $\\angle RQS = \\angle RPS = \\angle QPR$이다.\n점 $Q, T, S$가 한 직선 위에 있으므로 $\\angle RQT = \\angle QPR$이고, 점 $P, T, R$이 한 직선 위에 있으므로 $\\angle QRT = \\angle QRP$이다.\n두 쌍의 대응각의 크기가 각각 같으므로 $\\triangle PQR \\sim \\triangle QTR$이다. 따라서 ㄷ도 옳다.\nㄱ과 ㄹ은 주어진 각 조건만으로 두 쌍의 대응각이 같음이 성립하지 않는다.\n따라서 닮은 삼각형은 ㄴ, ㄷ이고 정답은 ④이다.",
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
                "value": "40"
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
                "value": "175"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "R",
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
                "value": "238"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "S",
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
                "value": "301"
              },
              "turn": "CCW"
            },
            "outputType": "POINT",
            "factRole": "GIVEN"
          },
          {
            "id": "lPR",
            "op": "LINE_THROUGH",
            "inputs": [
              "P",
              "R"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "lQS",
            "op": "LINE_THROUGH",
            "inputs": [
              "Q",
              "S"
            ],
            "args": {},
            "outputType": "LINE",
            "factRole": "DERIVED_INTERMEDIATE"
          },
          {
            "id": "T",
            "op": "LINE_INTERSECTION",
            "inputs": [
              "lPR",
              "lQS"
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
          "id": "sPQ",
          "refs": [
            "P",
            "Q"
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
          "id": "sRS",
          "refs": [
            "R",
            "S"
          ]
        },
        {
          "id": "sSP",
          "refs": [
            "S",
            "P"
          ]
        },
        {
          "id": "sPR",
          "refs": [
            "P",
            "R"
          ]
        },
        {
          "id": "sQS",
          "refs": [
            "Q",
            "S"
          ]
        }
      ],
      "displayPoints": [
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T"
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
              "P",
              "Q",
              "R",
              "S"
            ]
          }
        ]
      },
      "coordinateCanvas": {
        "width": 460,
        "height": 420
      },
      "caption": "원 위의 네 점 P, Q, R, S와 대각선 PR, QS의 교점 T를 나타낸 그림이다.",
      "accessibilityDescription": "원 위에 네 점 P, Q, R, S가 차례로 있고 대각선 PR과 QS가 점 T에서 만나는 문제 그림이다.",
      "sourceQuote": "원주각의 크기와 호의 길이 사이의 관계",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "원 위 네 점 P, Q, R, S와 대각선 교점 T",
          "mappedTo": [
            "k",
            "P",
            "Q",
            "R",
            "S",
            "T"
          ]
        }
      ],
      "newVisualInformation": [
        "호 QR=호 RS를 만족하는 원 내접사각형 PQRS와 교점 T"
      ]
    },
    "solutionPlan": {
      "capability": "composite-panels-v1",
      "columns": 2,
      "caption": "같은 호의 원주각으로 △PQR, △PTS, △QTR의 두 쌍 대응각이 같음을 보인다.",
      "accessibilityDescription": "세 삼각형 PQR, PTS, QTR을 분리해 한 호와 두 호로 표시한 대응각이 각각 같아 AA 닮음임을 비교한다.",
      "sourceQuote": "두 쌍의 대응각의 크기가 각각 같으므로",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "호 QR=호 RS로 ∠QPR=∠RPS",
          "mappedTo": [
            "p1",
            "p2"
          ]
        },
        {
          "id": "c2",
          "condition": "호 PQ 원주각 ∠PRQ=∠PSQ",
          "mappedTo": [
            "p1",
            "p2"
          ]
        },
        {
          "id": "c3",
          "condition": "호 RS 원주각 ∠RQS=∠RPS 및 공통각 ∠QRT",
          "mappedTo": [
            "p1",
            "p3"
          ]
        }
      ],
      "newVisualInformation": [
        "△PQR, △PTS(ㄴ), △QTR(ㄷ) 분리 및 1호·2호 대응각 표시"
      ],
      "panels": [
        {
          "caption": {
            "text": "△PQR (기준)"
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
                      "value": "40"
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
                      "value": "175"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "R",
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
                      "value": "238"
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
                "id": "sPQ",
                "refs": [
                  "P",
                  "Q"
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
                "id": "sRP",
                "refs": [
                  "R",
                  "P"
                ]
              }
            ],
            "displayPoints": [
              "O",
              "P",
              "Q",
              "R"
            ],
            "hiddenPointNames": [
              "O"
            ],
            "hiddenPointStyle": "NONE",
            "planeMarks": {
              "angles": [
                {
                  "id": "aP",
                  "refs": [
                    "Q",
                    "P",
                    "R"
                  ],
                  "value": 31.5,
                  "noLabel": true,
                  "arcs": 1,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aR",
                  "refs": [
                    "P",
                    "R",
                    "Q"
                  ],
                  "value": 67.5,
                  "noLabel": true,
                  "arcs": 2,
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
            "text": "△PTS (ㄴ)"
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
                      "value": "40"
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
                      "value": "175"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "R",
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
                      "value": "238"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "S",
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
                      "value": "301"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "lPR",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "P",
                    "R"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "lQS",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "Q",
                    "S"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "T",
                  "op": "LINE_INTERSECTION",
                  "inputs": [
                    "lPR",
                    "lQS"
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
                "id": "sPT",
                "refs": [
                  "P",
                  "T"
                ]
              },
              {
                "id": "sTS",
                "refs": [
                  "T",
                  "S"
                ]
              },
              {
                "id": "sSP",
                "refs": [
                  "S",
                  "P"
                ]
              }
            ],
            "displayPoints": [
              "O",
              "P",
              "Q",
              "R",
              "S",
              "T"
            ],
            "hiddenPointNames": [
              "O",
              "Q",
              "R"
            ],
            "hiddenPointStyle": "NONE",
            "planeMarks": {
              "angles": [
                {
                  "id": "aP",
                  "refs": [
                    "T",
                    "P",
                    "S"
                  ],
                  "value": 31.5,
                  "noLabel": true,
                  "arcs": 1,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aS",
                  "refs": [
                    "P",
                    "S",
                    "T"
                  ],
                  "value": 67.5,
                  "noLabel": true,
                  "arcs": 2,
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
            "text": "△QTR (ㄷ)"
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
                      "value": "40"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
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
                      "value": "175"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "R",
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
                      "value": "238"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "GIVEN"
                },
                {
                  "id": "S",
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
                      "value": "301"
                    },
                    "turn": "CCW"
                  },
                  "outputType": "POINT",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "lPR",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "P",
                    "R"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "lQS",
                  "op": "LINE_THROUGH",
                  "inputs": [
                    "Q",
                    "S"
                  ],
                  "args": {},
                  "outputType": "LINE",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "T",
                  "op": "LINE_INTERSECTION",
                  "inputs": [
                    "lPR",
                    "lQS"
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
                "id": "sQT",
                "refs": [
                  "Q",
                  "T"
                ]
              },
              {
                "id": "sTR",
                "refs": [
                  "T",
                  "R"
                ]
              },
              {
                "id": "sRQ",
                "refs": [
                  "R",
                  "Q"
                ]
              }
            ],
            "displayPoints": [
              "O",
              "P",
              "Q",
              "R",
              "S",
              "T"
            ],
            "hiddenPointNames": [
              "O",
              "P",
              "S"
            ],
            "hiddenPointStyle": "NONE",
            "planeMarks": {
              "angles": [
                {
                  "id": "aQ",
                  "refs": [
                    "T",
                    "Q",
                    "R"
                  ],
                  "value": 31.5,
                  "noLabel": true,
                  "arcs": 1,
                  "style": "ARC",
                  "factRole": "DERIVED_INTERMEDIATE"
                },
                {
                  "id": "aR",
                  "refs": [
                    "Q",
                    "R",
                    "T"
                  ],
                  "value": 67.5,
                  "noLabel": true,
                  "arcs": 2,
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
    "difficultyReason": "다수의 호와 교점에서 대응각 쌍을 헷갈리지 않고 찾아야 하며 AA 닮음을 복수로 검증해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "같은 길이의 호와 같은 호에 대한 원주각이 같음을 찾아 △PQR과 AA 닮음인 삼각형 ㄴ, ㄷ을 판별한다.",
    "decisiveStep": "∠QPR=∠TPS=∠RQT 및 ∠PRQ=∠PST=∠QRT로 두 삼각형과 AA 닮음 성립",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각과 중심각",
      "l4": "같은 호에 대한 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
      "why": "같은 호와 길이가 같은 호의 원주각 성질로 원 안의 닮은 삼각형을 판정하는 복합 각 문항"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "보기(ㄱㄴㄷ) 판정",
      "slots": {
        "given": [
          {
            "term": "호",
            "src": "stem",
            "quote": "호의 길이 사이의"
          },
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "닮은 삼각형인 것만을"
          }
        ],
        "goal": [
          {
            "term": "닮음",
            "src": "stem",
            "quote": "닮은 삼각형인"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "호에 대한 원주각의 크기는 같다",
            "evidenceType": "NAMED"
          },
          {
            "term": "닮음조건",
            "src": "solution",
            "quote": "두 쌍의 대응각의 크기가 각각 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "두 쌍의 대응각이 같을 때 AA 닮음 조건이 성립함을 사용함"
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
    "content": "다음은 지호네 반 학생들의 한 학기 동안 도서 대출 횟수를 조사하여 나타낸 줄기와 잎 그림이다. 중앙값을 $a$회, 최빈값을 $b$회라고 할 때, $a-b$의 값을 구하면? [3점]\n\n도서 대출 횟수 ($1|2$는 $12$회)\n\n| 줄기 | 잎 |\n| :---: | :--- |\n| 1 | 2 5 8 |\n| 2 | 1 3 3 3 6 9 |\n| 3 | 0 4 4 7 |\n| 4 | 2 5 |",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "줄기와 잎 그림에서 전체 학생 수는\n$$\n\\begin{aligned}\n3 + 6 + 4 + 2 = 15\\,(\\text{명})\n\\end{aligned}\n$$\n자료가 $15$개이므로 중앙값은 작은 값부터 $\\dfrac{15+1}{2} = 8$번째 값이다.\n첫째 줄(줄기 $1$)에 $3$개, 둘째 줄(줄기 $2$)에 $6$개가 있으므로 작은 값부터 $8$번째 값은 줄기 $2$의 $5$번째 잎인 $26$이다.\n따라서 중앙값은 $a = 26$이다.\n가장 자주 나타나는 값은 $3$번 나온 $23$이므로 최빈값은 $b = 23$이다.\n따라서 구하는 값은\n$$\n\\begin{aligned}\na - b &= 26 - 23 \\\\\n&= 3\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "줄기와 잎 그림 자료가 발문의 마크다운 표로 직접 제시되어 별도 SVG 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "capability": "stat-chart-figure-v1",
      "chart": {
        "kind": "STEM_LEAF",
        "values": [
          12,
          15,
          18,
          21,
          23,
          23,
          23,
          26,
          29,
          30,
          34,
          34,
          37,
          42,
          45
        ],
        "unitText": "회",
        "title": "도서 대출 횟수",
        "marks": [
          {
            "median": true
          }
        ]
      },
      "caption": "15개 자료 중 작은 쪽에서 8번째인 중앙값 26을 동그라미로 표시한다.",
      "accessibilityDescription": "줄기가 1부터 4까지인 15개의 도서 대출 횟수 자료에서 8번째 값인 중앙값 26에 동그라미 표시를 한 줄기와 잎 그림이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "15개 학생의 도서 대출 횟수 줄기와 잎",
          "mappedTo": "chart.values"
        },
        {
          "id": "c2",
          "condition": "8번째 중앙값 26 강조",
          "mappedTo": "chart.marks"
        }
      ],
      "newVisualInformation": [
        "15개 자료의 중앙값 26 위치 동그라미 강조"
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "줄기와 잎 그림에서 개수를 세어 8번째 값과 최빈값을 읽고 차를 구하는 기본 대푯값 문항이다.",
    "level": "하",
    "primaryMethod": "15개 자료의 8번째 값인 중앙값 26과 3번 등장한 최빈값 23의 차 3을 구한다.",
    "decisiveStep": "중앙값 a=26(8번째 값), 최빈값 b=23이므로 a-b=3",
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
            "quote": "최빈값은 $b = 23$이다",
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
    "content": "다음은 수아네 모둠 $10$명이 일주일 동안 줄넘기를 한 시간(단위: 분)을 조사하여 나타낸 자료이다. 이 자료의 평균이 $8.4$분일 때, 최빈값을 구하면? [4점]\n\n줄넘기 시간 (단위: 분)\n$5,\\ 10,\\ 6,\\ 11,\\ 8,\\ x,\\ 12,\\ 7,\\ 10,\\ 9$",
    "choices": [
      "$6$",
      "$6,\\ 10$",
      "$8$",
      "$10$",
      "$8,\\ 10$"
    ],
    "answer": "②",
    "solution": "자료 $10$개의 평균이 $8.4$분이므로 전체 자료의 합은\n$$\n\\begin{aligned}\n8.4 \\times 10 = 84\n\\end{aligned}\n$$\n$x$를 제외한 $9$개의 수의 합은\n$$\n\\begin{aligned}\n5 + 10 + 6 + 11 + 8 + 12 + 7 + 10 + 9 = 78\n\\end{aligned}\n$$\n이므로\n$$\n\\begin{aligned}\nx &= 84 - 78 \\\\\n&= 6\n\\end{aligned}\n$$\n자료를 작은 순서대로 정리하면 $5, 6, 6, 7, 8, 9, 10, 10, 11, 12$이다.\n$6$과 $10$이 각각 $2$번씩 가장 많이 나타나므로 최빈값은 $6$과 $10$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치 자료가 텍스트로 모두 나열된 순수 대푯값 계산 문항이므로 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평균으로 미지수 x를 역산하고 도수를 세어 최빈값을 찾는 순수 수식·산술 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 공식으로 미지수를 복원하고 중복 최빈값을 확인하는 2단계 계산 문항이다.",
    "level": "중",
    "primaryMethod": "평균 8.4에서 총합 84로 x=6을 역산한 뒤 2번씩 나온 중복 최빈값 6, 10을 구한다.",
    "decisiveStep": "x = 84 - 78 = 6을 구하면 6과 10이 각각 2번 나와 최빈값은 6, 10이다.",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "대푯값",
      "l4": "평균·중앙값·최빈값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CENTRAL_TENDENCY_MEDIAN_MODE",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 평균 역산 후 최빈값을 구하는 전용 TPL이 없어 null 처리"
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
            "quote": "평균이 $8.4$분일 때"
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
            "quote": "x &= 84 - 78",
            "evidenceType": "IMPLIED",
            "justification": "주어진 평균과 총합 관계에서 빠진 자료값 x를 역산함"
          },
          {
            "term": "최빈값",
            "src": "solution",
            "quote": "가장 많이 나타나므로 최빈값은",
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
    "content": "다음은 학생 $6$명이 영어 단어 시험 $10$문제를 풀었을 때, 맞힌 개수에 대한 편차를 나타낸 표이다. 맞힌 개수의 분산을 $y$라 할 때, $x+y$의 값은? [4점]\n\n(단위: 개)\n\n| 학생 | 서준 | 하은 | 도현 | 지아 | 태오 | 예린 |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| 편차 | $5$ | $x$ | $-1$ | $-2$ | $1$ | $-4$ |",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "모든 편차의 합은 항상 $0$이므로\n$$\n\\begin{aligned}\n5 + x + (-1) + (-2) + 1 + (-4) &= 0 \\\\\nx - 1 &= 0 \\\\\nx &= 1\n\\end{aligned}\n$$\n분산은 각 편차의 제곱의 평균이므로\n$$\n\\begin{aligned}\ny &= \\dfrac{5^2 + 1^2 + (-1)^2 + (-2)^2 + 1^2 + (-4)^2}{6} \\\\\n&= \\dfrac{25 + 1 + 1 + 4 + 1 + 16}{6} \\\\\n&= \\dfrac{48}{6} \\\\\n&= 8\n\\end{aligned}\n$$\n따라서\n$$\n\\begin{aligned}\nx + y &= 1 + 8 \\\\\n&= 9\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "편차 표가 발문에 직접 제시된 순수 분산 계산 문항이므로 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "편차의 합이 0임과 편차 제곱의 평균 식만으로 완결되는 순수 계산 문항이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "편차의 합이 0이라는 성질과 분산 정의식을 차례로 적용하는 기본 계산 문항이다.",
    "level": "하",
    "primaryMethod": "편차의 합 0에서 x=1을 구한 뒤 편차 제곱의 평균으로 분산 y=8을 계산해 합 9를 얻는다.",
    "decisiveStep": "편차 합 0에서 x=1, 분산 y = 48/6 = 8이므로 x+y=9",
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
            "quote": "편차를 나타낸 표이다"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem",
            "quote": "$x+y$의 값은?"
          }
        ],
        "method": [
          {
            "term": "편차",
            "src": "solution",
            "quote": "모든 편차의 합은 항상 $0$이므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "분산",
            "src": "solution",
            "quote": "분산은 각 편차의 제곱의 평균이므로",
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
    "content": "다음은 두 반 $A$, $B$의 수학 성적의 평균과 표준편차를 나타낸 표이다. 두 반 전체 학생의 수학 성적의 분산을 구하면? [4점]\n\n| 반 | 학생 수(명) | 평균(점) | 표준편차(점) |\n| :---: | :---: | :---: | :---: |\n| $A$ | $15$ | $75$ | $4$ |\n| $B$ | $25$ | $75$ | $8$ |",
    "choices": [
      "$34$",
      "$38$",
      "$40$",
      "$46$",
      "$52$"
    ],
    "answer": "④",
    "solution": "두 반의 평균이 모두 $75$점으로 같으므로 전체 학생 $15+25=40$명의 전체 평균도 $75$점이다.\n$A$반의 표준편차가 $4$점이므로 $A$반의 분산은 $4^2 = 16$이고, 편차의 제곱의 합은 $15 \\times 16 = 240$이다.\n$B$반의 표준편차가 $8$점이므로 $B$반의 분산은 $8^2 = 64$이고, 편차의 제곱의 합은 $25 \\times 64 = 1600$이다.\n따라서 두 반 전체 학생 $40$명의 수학 성적의 분산은\n$$\n\\begin{aligned}\n\\dfrac{240 + 1600}{40} &= \\dfrac{1840}{40} \\\\\n&= 46\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 반의 인원수, 평균, 표준편차가 표로 직접 제시되어 별도 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "편차 제곱의 총합을 학생 수로 나누는 가중평균 계산이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집단의 평균이 같을 때만 각 집단 편차 제곱 합을 그대로 더할 수 있음을 이해하고 가중평균을 계산해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "평균이 75점으로 같은 두 반의 분산을 각각 제곱으로 구해 학생 수(15, 25)로 가중평균한다.",
    "decisiveStep": "전체 분산 = (15×16 + 25×64) / 40 = 1840 / 40 = 46",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료 비교",
      "l4": "평균과 산포도 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 두 집단 전체 분산 계산 전용 TPL이 없어 null 처리"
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
            "quote": "평균과 표준편차를"
          },
          {
            "term": "표준편차",
            "src": "stem",
            "quote": "표준편차를 나타낸 표이다"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem",
            "quote": "분산을 구하면?"
          }
        ],
        "method": [
          {
            "term": "표준편차",
            "src": "solution",
            "quote": "표준편차가 $4$점이므로 $A$반의 분산은",
            "evidenceType": "NAMED"
          },
          {
            "term": "분산",
            "src": "solution",
            "quote": "수학 성적의 분산은",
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
    "content": "다음 $8$개 자료의 평균이 $9$이고, 최빈값이 $10$이다. 이 자료의 분산을 구하면? (단, $x<y$) [4점]\n\n$3,\\ 5,\\ 7,\\ 10,\\ x,\\ y,\\ 14,\\ 15$",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "②",
    "solution": "자료가 $8$개이고 평균이 $9$이므로 전체 자료의 합은\n$$\n\\begin{aligned}\n8 \\times 9 = 72\n\\end{aligned}\n$$\n$x, y$를 제외한 여섯 수의 합은 $3 + 5 + 7 + 10 + 14 + 15 = 54$이므로\n$$\n\\begin{aligned}\nx + y &= 72 - 54 \\\\\n&= 18\n\\end{aligned}\n$$\n이 자료의 최빈값이 $10$이려면 $x$ 또는 $y$ 중 적어도 하나가 $10$이어야 한다.\n$x < y$이고 $x + y = 18$이므로 $x=10$이면 $y=8$이 되어 $x<y$에 어긋난다.\n따라서 $y=10$, $x=8$이다.\n평균 $9$에 대한 각 자료 $3, 5, 7, 8, 10, 10, 14, 15$의 편차는 순서대로 $-6, -4, -2, -1, 1, 1, 5, 6$이다.\n따라서 구하는 분산은\n$$\n\\begin{aligned}\n\\dfrac{(-6)^2 + (-4)^2 + (-2)^2 + (-1)^2 + 1^2 + 1^2 + 5^2 + 6^2}{8} &= \\dfrac{36 + 16 + 4 + 1 + 1 + 1 + 25 + 36}{8} \\\\\n&= \\dfrac{120}{8} \\\\\n&= 15\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "8개의 수와 문자 x, y만 나열된 순수 대수·통계 계산 문항이므로 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평균과 최빈값 조건으로 x, y를 결정하고 편차 제곱 평균을 계산하는 순수 수식 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균, 최빈값, 대소 부등식 조건을 모두 충족하는 경우를 판별해 두 미지수를 확정한 뒤 분산까지 구해야 한다.",
    "level": "상",
    "primaryMethod": "평균 9에서 x+y=18을 구하고 최빈값 10과 x<y 조건으로 x=8, y=10을 결정한 뒤 분산을 계산한다.",
    "decisiveStep": "x+y=18과 최빈값 10, x<y로부터 x=8, y=10을 확정하고 분산 120/8=15를 구함",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료 비교",
      "l4": "조건으로 자료 추론"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 미지수 포함 대푯값-분산 연계 전용 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_MEAN",
      "CC_MODE",
      "CC_VARIANCE"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "given": [
          {
            "term": "평균",
            "src": "stem",
            "quote": "평균이 $9$이고"
          },
          {
            "term": "최빈값",
            "src": "stem",
            "quote": "최빈값이 $10$이다"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem",
            "quote": "분산을 구하면?"
          }
        ],
        "method": [
          {
            "term": "복원",
            "src": "solution",
            "quote": "x + y &= 72 - 54",
            "evidenceType": "IMPLIED",
            "justification": "전체 평균에서 나머지 수의 합을 빼서 미지수 x, y의 합을 역산함"
          },
          {
            "term": "분산",
            "src": "solution",
            "quote": "따라서 구하는 분산은",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "대소비교",
            "src": "stem",
            "quote": "$x<y$"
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
    "content": "$3$개의 수 $a$, $b$, $c$의 평균이 $15$, 분산이 $16$일 때, $5$개의 수 $a$, $b$, $c$, $9$, $21$의 분산을 구하면? [5점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "③",
    "solution": "처음 세 수 $a, b, c$의 평균이 $15$이므로 세 수의 합은 $15 \\times 3 = 45$이다.\n새로 추가된 두 수 $9, 21$의 합은 $9 + 21 = 30$이므로 다섯 수 $a, b, c, 9, 21$의 평균은\n$$\n\\begin{aligned}\n\\dfrac{45 + 30}{5} &= \\dfrac{75}{5} \\\\\n&= 15\n\\end{aligned}\n$$\n로 처음 평균 $15$와 같다.\n처음 세 수의 분산이 $16$이므로 세 수의 편차 제곱의 합은 $16 \\times 3 = 48$이다.\n평균 $15$에 대한 $9$와 $21$의 편차는 각각 $9 - 15 = -6$, $21 - 15 = 6$이므로\n$$\n\\begin{aligned}\n(-6)^2 + 6^2 &= 36 + 36 \\\\\n&= 72\n\\end{aligned}\n$$\n따라서 다섯 수의 분산은\n$$\n\\begin{aligned}\n\\dfrac{48 + 72}{5} &= \\dfrac{120}{5} \\\\\n&= 24\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "문자와 수치만으로 주어진 순수 분산 변환 계산 문항이므로 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "편차 제곱 합의 보존 성질로 새 분산을 구하는 순수 수식 전개이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 a, b, c의 개별 값 없이 평균 유지 여부와 편차 제곱 합으로 새 분산을 유도하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "새 두 수 9, 21 추가 후에도 평균 15가 유지됨을 확인하고 편차 제곱 합 48+72를 5로 나눈다.",
    "decisiveStep": "다섯 수의 평균도 15로 불변이므로 분산 = (48 + (-6)² + 6²) / 5 = 24",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "산포도",
      "l4": "분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 변량 추가 시 분산 변화 전용 TPL이 없어 null 처리"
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
            "quote": "평균이 $15$,"
          },
          {
            "term": "분산",
            "src": "stem",
            "quote": "분산이 $16$일 때"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem",
            "quote": "분산을 구하면?"
          }
        ],
        "method": [
          {
            "term": "평균",
            "src": "solution",
            "quote": "처음 평균 $15$와 같다.",
            "evidenceType": "NAMED"
          },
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
    "content": "다음 &lt;보기&gt;에서 두 집단 $A$, $B$의 자료의 분포를 해석한 세 사람의 대화를 읽고 옳은 것만을 있는 대로 고른 것은? [4점]\n\n(가) 아래 그림은 두 양궁 선수 $A$와 $B$가 $9$번의 화살을 쏜 과녁이다.\n\n(나) 아래는 두 학교 $A$, $B$의 시험 점수 분포를 나타낸 그래프이다.\n\n(다) 아래는 두 영화 $A$, $B$를 관람한 $10$명의 평점을 조사하여 나타낸 자료이다.\n\n| $A$ 영화 평점(단위: 점) | $B$ 영화 평점(단위: 점) |\n| :---: | :---: |\n| $4, 3, 4, 4, 3$ | $2, 3, 6, 5, 5$ |\n| $5, 5, 4, 3, 5$ | $4, 6, 2, 5, 2$ |\n\n&lt;보기&gt;\n지훈: (가)를 보면 선수 $B$가 얻은 점수는 선수 $A$가 얻은 점수보다 평균 점수를 중심으로 더 모여 있다.\n서연: (나)를 보면 학교 $B$의 시험 점수 분포가 학교 $A$의 시험 점수 분포보다 고르다.\n현우: (다)를 보면 $B$ 영화 평점이 $A$ 영화 평점보다 산포도가 더 크다.",
    "choices": [
      "지훈",
      "서연",
      "지훈, 현우",
      "서연, 현우",
      "지훈, 서연, 현우"
    ],
    "answer": "④",
    "solution": "(가)에서 선수 $A$의 화살은 과녁의 중심 부근에 모여 있고 선수 $B$의 화살은 넓게 퍼져 있으므로, 평균 점수를 중심으로 더 모여 있는 쪽은 선수 $A$이다. 따라서 지훈의 말은 옳지 않다.\n(나)에서 두 학교의 평균 점수는 모두 $70$점이다. 학교 $A$의 다섯 구간($50, 60, 70, 80, 90$점) 도수는 모두 $2$명씩 고르게 퍼져 있고, 학교 $B$의 도수는 각각 $1, 2, 4, 2, 1$명으로 평균 $70$점 주변에 집중되어 있다. 따라서 산포도가 더 작은 학교 $B$의 분포가 더 고르므로 서연의 말은 옳다.\n(다)에서 $A$ 영화 평점 $10$개의 합은 $4+3+4+4+3+5+5+4+3+5 = 40$이므로 평균은 $4$점이고, 분산은\n$$\n\\begin{aligned}\n\\dfrac{3(3-4)^2 + 4(4-4)^2 + 3(5-4)^2}{10} &= \\dfrac{3 + 0 + 3}{10} \\\\\n&= 0.6\n\\end{aligned}\n$$\n$B$ 영화 평점 $10$개의 합은 $2+3+6+5+5+4+6+2+5+2 = 40$이므로 평균은 $4$점이고, 분산은\n$$\n\\begin{aligned}\n\\dfrac{3(2-4)^2 + (3-4)^2 + (4-4)^2 + 3(5-4)^2 + 2(6-4)^2}{10} &= \\dfrac{12 + 1 + 0 + 3 + 8}{10} \\\\\n&= 2.4\n\\end{aligned}\n$$\n$2.4 > 0.6$이므로 $B$ 영화 평점의 산포도가 더 크다. 따라서 현우의 말도 옳다.\n옳은 사람은 서연과 현우이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "양궁 과녁 표적 삽화(선수 A·B 비교) 및 히스토그램 2패널 나란히 배치",
      "spec": "상하 2단 구성. 상단(가)에는 선수 A(과녁 중앙 10~9점 영역에 9발 밀집)와 선수 B(과녁 외곽까지 9발 넓게 분산)의 과녁 표적 그림 2개. 하단(나)에는 x축 계급 50·60·70·80·90(점), y축 도수(명)인 히스토그램 2개(학교 A: 2,2,2,2,2 / 학교 B: 1,2,4,2,1)를 좌우로 배치."
    },
    "solutionPlan": {
      "capability": "stat-chart-figure-v1",
      "chart": {
        "kind": "FREQUENCY_POLYGON",
        "boundaries": [
          "45",
          "55",
          "65",
          "75",
          "85",
          "95"
        ],
        "series": [
          {
            "name": "학교 A",
            "frequencies": [
              2,
              2,
              2,
              2,
              2
            ]
          },
          {
            "name": "학교 B",
            "frequencies": [
              1,
              2,
              4,
              2,
              1
            ]
          }
        ],
        "xTitle": "점수",
        "yTitle": "명",
        "grid": true
      },
      "caption": "두 학교 모두 평균 70점이나 학교 B가 중앙 70점 부근에 모여 있어 분포가 더 고르다.",
      "accessibilityDescription": "학교 A의 도수는 2,2,2,2,2이고 학교 B의 도수는 1,2,4,2,1로 학교 B가 평균 70점 주변에 더 집중되어 있음을 비교하는 도수분포다각형이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "학교 A의 50~90점 다섯 구간 도수 2,2,2,2,2",
          "mappedTo": "chart.series[0]"
        },
        {
          "id": "c2",
          "condition": "학교 B의 50~90점 다섯 구간 도수 1,2,4,2,1",
          "mappedTo": "chart.series[1]"
        }
      ],
      "newVisualInformation": [
        "두 학교의 도수를 동일 축에 겹쳐 평균 주변 집중도와 퍼짐 비교"
      ]
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직관적 그림 해석(과녁·히스토그램)과 직접 분산 계산을 함께 점검해 참·거짓을 가리는 복합 판단 문항이다.",
    "level": "중",
    "primaryMethod": "과녁 집중도, 히스토그램의 평균 주변 집중도, 표 자료의 분산(0.6 vs 2.4)을 각각 판별해 옳은 대화를 고른다.",
    "decisiveStep": "(가) A 집중(지훈 거짓), (나) B 집중(서연 참), (다) B 분산 2.4 > A 분산 0.6(현우 참)",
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
            "term": "히스토그램",
            "src": "stem",
            "quote": "시험 점수 분포를 나타낸 그래프이다"
          },
          {
            "term": "평균",
            "src": "solution",
            "quote": "평균은 $4$점이고,"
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
            "quote": "산포도가 더 크다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "분산",
            "src": "solution",
            "quote": "분산은",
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
    "content": "&lt;보기&gt;에서 양의 상관관계가 있는 산점도만을 있는 대로 고른 것은? [3점]",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ"
    ],
    "answer": "②",
    "solution": "양의 상관관계는 $x$의 값이 커질수록 $y$의 값도 커지는 경향이 있어 점들이 대체로 오른쪽 위로 향하는 분포를 보인다.\nㄱ은 점들이 오른쪽 아래 방향으로 흩어져 있으므로 음의 상관관계이다.\nㄴ은 점들이 오른쪽 위 방향으로 흩어져 있으므로 양의 상관관계이다.\nㄷ은 점들이 고르게 퍼져 있어 뚜렷한 상관관계가 없다.\nㄹ은 점들이 오른쪽 아래 방향으로 흩어져 있으므로 음의 상관관계이다.\n따라서 양의 상관관계가 있는 것은 ㄴ뿐이므로 정답은 ②이다.",
    "questionPlan": {
      "capability": "composite-panels-v1",
      "caption": "네 산점도 ㄱ, ㄴ, ㄷ, ㄹ의 분포 모양을 비교하는 보기 그림이다.",
      "accessibilityDescription": "ㄱ, ㄴ, ㄷ, ㄹ 네 개의 산점도 패널이 2x2 격자로 배치되어 각각 음의 상관, 양의 상관, 상관 없음, 음의 상관 분포를 보인다.",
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
                  "y": 9
                },
                {
                  "x": 2,
                  "y": 8
                },
                {
                  "x": 3,
                  "y": 7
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
                  "y": 5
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
                },
                {
                  "x": 9,
                  "y": 1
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
                  "y": 2
                },
                {
                  "x": 2,
                  "y": 2
                },
                {
                  "x": 3,
                  "y": 4
                },
                {
                  "x": 4,
                  "y": 4
                },
                {
                  "x": 5,
                  "y": 6
                },
                {
                  "x": 6,
                  "y": 5
                },
                {
                  "x": 7,
                  "y": 7
                },
                {
                  "x": 8,
                  "y": 8
                },
                {
                  "x": 9,
                  "y": 9
                },
                {
                  "x": 9,
                  "y": 10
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
                  "y": 8
                },
                {
                  "x": 2,
                  "y": 2
                },
                {
                  "x": 3,
                  "y": 6
                },
                {
                  "x": 4,
                  "y": 9
                },
                {
                  "x": 5,
                  "y": 3
                },
                {
                  "x": 6,
                  "y": 7
                },
                {
                  "x": 7,
                  "y": 1
                },
                {
                  "x": 8,
                  "y": 8
                },
                {
                  "x": 9,
                  "y": 4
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
                  "y": 9
                },
                {
                  "x": 3,
                  "y": 7
                },
                {
                  "x": 4,
                  "y": 6
                },
                {
                  "x": 5,
                  "y": 5
                },
                {
                  "x": 6,
                  "y": 5
                },
                {
                  "x": 7,
                  "y": 3
                },
                {
                  "x": 8,
                  "y": 2
                },
                {
                  "x": 9,
                  "y": 2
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
      "caption": "오른쪽 위 방향 추세 화살표를 갖는 ㄴ만 양의 상관관계이다.",
      "accessibilityDescription": "ㄱ과 ㄹ은 오른쪽 아래 추세 화살표로 음의 상관관계를, ㄴ은 오른쪽 위 추세 화살표로 양의 상관관계를, ㄷ은 상관관계 없음을 보이는 해설 그림이다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "ㄱ, ㄹ 오른쪽 아래(음) / ㄴ 오른쪽 위(양) / ㄷ 상관 없음",
          "mappedTo": [
            "p1",
            "p2",
            "p3",
            "p4"
          ]
        }
      ],
      "newVisualInformation": [
        "추세 화살표로 각 산점도의 상관 방향 시각화"
      ],
      "panels": [
        {
          "caption": {
            "text": "ㄱ (음의 상관)"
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
                  "y": 7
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
                  "y": 5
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
        },
        {
          "caption": {
            "text": "ㄴ (양의 상관)"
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
                  "y": 2
                },
                {
                  "x": 3,
                  "y": 4
                },
                {
                  "x": 4,
                  "y": 4
                },
                {
                  "x": 5,
                  "y": 6
                },
                {
                  "x": 6,
                  "y": 5
                },
                {
                  "x": 7,
                  "y": 7
                },
                {
                  "x": 8,
                  "y": 8
                },
                {
                  "x": 9,
                  "y": 9
                },
                {
                  "x": 9,
                  "y": 10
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
                  "y": 8
                },
                {
                  "x": 2,
                  "y": 2
                },
                {
                  "x": 3,
                  "y": 6
                },
                {
                  "x": 4,
                  "y": 9
                },
                {
                  "x": 5,
                  "y": 3
                },
                {
                  "x": 6,
                  "y": 7
                },
                {
                  "x": 7,
                  "y": 1
                },
                {
                  "x": 8,
                  "y": 8
                },
                {
                  "x": 9,
                  "y": 4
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
                  "y": 9
                },
                {
                  "x": 3,
                  "y": 7
                },
                {
                  "x": 4,
                  "y": 6
                },
                {
                  "x": 5,
                  "y": 5
                },
                {
                  "x": 6,
                  "y": 5
                },
                {
                  "x": 7,
                  "y": 3
                },
                {
                  "x": 8,
                  "y": 2
                },
                {
                  "x": 9,
                  "y": 2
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
    "difficultyReason": "산점도의 점 분포 방향만 보고 양의 상관관계를 1단계로 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "네 산점도 중 x가 증가할 때 y도 증가하는 오른쪽 위 방향 분포 ㄴ만 양의 상관관계로 고른다.",
    "decisiveStep": "ㄴ만 오른쪽 위 방향 분포이므로 양의 상관관계이다.",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "상관관계",
      "l3": "상관관계",
      "l4": "양의 상관관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "메타_키선택표_중3.json의 activeTypes에 산점도 상관관계 판별 전용 PT가 없어 null 처리"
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
            "quote": "산점도만을 있는 대로"
          }
        ],
        "goal": [
          {
            "term": "상관관계",
            "src": "stem",
            "quote": "양의 상관관계가 있는"
          }
        ],
        "method": [
          {
            "term": "판정",
            "src": "solution",
            "quote": "오른쪽 위 방향으로 흩어져 있으므로 양의 상관관계이다",
            "evidenceType": "IMPLIED",
            "justification": "x 증가에 따라 y가 증가하는 분포 방향성으로 양의 상관관계를 판정함"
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
    "content": "다음 그림은 어느 학급 학생 $10$명의 국어 성적과 영어 성적을 조사하여 나타낸 산점도이다. 다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "영어 성적이 $80$점 이상인 학생은 전체의 $50\\%$이다.",
      "$D$보다 국어 성적이 낮은 학생은 $5$명이다.",
      "두 과목의 성적 차이가 가장 큰 학생은 $A$이다.",
      "국어 성적보다 영어 성적이 높은 학생은 전체의 절반이다.",
      "$C$는 영어 성적보다 국어 성적이 높다."
    ],
    "answer": "⑤",
    "solution": "산점도에서 가로축은 국어 성적, 세로축은 영어 성적을 나타낸다.\n① 영어 성적이 $80$점 이상인 점은 $(50, 90), (70, 80), (80, 90), (90, 100), (100, 90)$의 $5$개이므로 전체의 $\\dfrac{5}{10}\\times 100 = 50\\%$이다. 옳다.\n② 점 $D$의 좌표는 $(80, 70)$으로 국어 성적이 $80$점이다. $80$점보다 왼쪽에 있는 점은 $(50, 90), (50, 70), (60, 60), (70, 80), (70, 60)$의 $5$개이므로 $5$명이다. 옳다.\n③ 점 $A$는 국어 $50$점, 영어 $90$점으로 두 성적의 차가 $|90-50|=40$점이며 나머지 학생들의 점수 차는 모두 $20$점 이하이므로 $A$가 가장 크다. 옳다.\n④ 직선 $y=x$ 위쪽에 놓인(국어 성적보다 영어 성적이 높은) 점은 $(50, 90), (50, 70), (70, 80), (80, 90), (90, 100)$의 $5$개이므로 전체 $10$명의 절반이다. 옳다.\n⑤ 점 $C$는 국어 $70$점, 영어 $80$점이므로 국어 성적보다 영어 성적이 더 높다. 따라서 옳지 않다.\n따라서 옳지 않은 것은 ⑤이다.",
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
        "xTitle": "국어(점)",
        "yTitle": "영어(점)",
        "grid": true,
        "points": [
          {
            "x": 50,
            "y": 90,
            "name": "A"
          },
          {
            "x": 50,
            "y": 70
          },
          {
            "x": 60,
            "y": 60,
            "name": "B"
          },
          {
            "x": 70,
            "y": 80,
            "name": "C"
          },
          {
            "x": 70,
            "y": 60
          },
          {
            "x": 80,
            "y": 70,
            "name": "D"
          },
          {
            "x": 80,
            "y": 90
          },
          {
            "x": 90,
            "y": 70
          },
          {
            "x": 90,
            "y": 100
          },
          {
            "x": 100,
            "y": 90,
            "name": "E"
          }
        ]
      },
      "caption": "학생 10명의 국어 성적(가로축)과 영어 성적(세로축)을 나타낸 산점도이다.",
      "accessibilityDescription": "50점에서 100점 범위의 국어 성적과 영어 성적 산점도에 이름 있는 점 A, B, C, D, E를 포함한 10개의 점이 표시되어 있다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "10명의 국어, 영어 성적 좌표와 A~E 점 이름",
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
        "xTitle": "국어(점)",
        "yTitle": "영어(점)",
        "grid": true,
        "diagonal": true,
        "refLines": [
          {
            "type": "x=k",
            "value": "80"
          }
        ],
        "regions": [
          {
            "yMin": "80",
            "countLabel": true,
            "countUnit": "명"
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
            "y": 70
          },
          {
            "x": 60,
            "y": 60,
            "name": "B"
          },
          {
            "x": 70,
            "y": 80,
            "name": "C"
          },
          {
            "x": 70,
            "y": 60
          },
          {
            "x": 80,
            "y": 70,
            "name": "D"
          },
          {
            "x": 80,
            "y": 90
          },
          {
            "x": 90,
            "y": 70
          },
          {
            "x": 90,
            "y": 100
          },
          {
            "x": 100,
            "y": 90,
            "name": "E"
          }
        ]
      },
      "caption": "기준선 x=80, y=80과 대각선 y=x를 함께 표시하여 각 보기의 학생 수와 C(70,80)를 확인한다.",
      "accessibilityDescription": "산점도 위에 대각선 y=x와 기준선 x=80, y=80을 추가해 80점 이상 인원, D보다 낮은 인원, 영어 성적이 더 높은 점들을 구분한 해설 그림이다.",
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
    "difficultyReason": "산점도 격자에서 각 점의 좌표와 기준선 위아래 개수를 정확히 읽어야 하는 표준 해석 문항이다.",
    "level": "중",
    "primaryMethod": "산점도의 각 점 좌표를 읽고 기준선 y=x, x=80, y=80 기준으로 보기 5개를 대조해 틀린 C 해석을 찾는다.",
    "decisiveStep": "점 C(70, 80)은 국어 70점, 영어 80점이므로 영어가 더 높다.",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "상관관계",
      "l3": "산점도",
      "l4": "산점도 읽기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "메타_키선택표_중3.json의 activeTypes에 산점도 읽기 전용 PT가 없어 null 처리"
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
            "quote": "나타낸 산점도이다"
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
            "term": "대소비교",
            "src": "solution",
            "quote": "국어 성적보다 영어 성적이 높은",
            "evidenceType": "IMPLIED",
            "justification": "대각선 y=x를 기준으로 두 변량의 대소를 비교함"
          },
          {
            "term": "비율",
            "src": "solution",
            "quote": "50\\%$",
            "evidenceType": "IMPLIED",
            "justification": "전체 10명 중 조건을 만족하는 학생 수의 백분율을 계산함"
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
    "content": "[서술형1] 다음 표는 $A$반, $B$반의 학생들이 필통에 갖고 있는 볼펜의 개수를 조사하여 나타낸 것이다. $A$반, $B$반의 학생들이 갖고 있는 볼펜의 개수의 평균, 표준편차를 각각 구하고 $A$반, $B$반 중에서 학생들이 갖고 있는 볼펜의 개수가 더 고르게 나타난 반을 찾으시오. [7점]\n($A$반, $B$반의 평균, 표준편차 구하는 과정 각각 $3$점, 학생들이 갖고 있는 볼펜의 개수가 더 고르게 나타난 반 찾기 $1$점)\n\n| 볼펜(자루) | $A$반 학생 수(명) | $B$반 학생 수(명) |\n| :---: | :---: | :---: |\n| $2$ | $3$ | $1$ |\n| $3$ | $1$ | $6$ |\n| $4$ | $9$ | $5$ |\n| $5$ | $7$ | $8$ |",
    "choices": [],
    "answer": "A반: 평균 $4$자루, 표준편차 $1$자루 / B반: 평균 $4$자루, 표준편차 $\\dfrac{3}{\\sqrt{10}}$자루 / 더 고른 반: B반",
    "solution": "먼저 $A$반과 $B$반의 전체 학생 수는 각각 $3+1+9+7=20$(명), $1+6+5+8=20$(명)이다.\n\n[A반 평균·표준편차 계산: 3점]\n$A$반의 볼펜 개수의 총합과 평균은\n$$\n\\begin{aligned}\n\\text{총합} &= 2 \\times 3 + 3 \\times 1 + 4 \\times 9 + 5 \\times 7 = 6 + 3 + 36 + 35 = 80\\,(\\text{자루}) \\\\\n\\text{평균} &= \\dfrac{80}{20} = 4\\,(\\text{자루})\n\\end{aligned}\n$$\n$A$반의 분산과 표준편차는\n$$\n\\begin{aligned}\n\\text{분산} &= \\dfrac{3(2-4)^2 + 1(3-4)^2 + 9(4-4)^2 + 7(5-4)^2}{20} \\\\\n&= \\dfrac{12 + 1 + 0 + 7}{20} = \\dfrac{20}{20} = 1 \\\\\n\\text{표준편차} &= \\sqrt{1} = 1\\,(\\text{자루})\n\\end{aligned}\n$$\n\n[B반 평균·표준편차 계산: 3점]\n$B$반의 볼펜 개수의 총합과 평균은\n$$\n\\begin{aligned}\n\\text{총합} &= 2 \\times 1 + 3 \\times 6 + 4 \\times 5 + 5 \\times 8 = 2 + 18 + 20 + 40 = 80\\,(\\text{자루}) \\\\\n\\text{평균} &= \\dfrac{80}{20} = 4\\,(\\text{자루})\n\\end{aligned}\n$$\n$B$반의 분산과 표준편차는\n$$\n\\begin{aligned}\n\\text{분산} &= \\dfrac{1(2-4)^2 + 6(3-4)^2 + 5(4-4)^2 + 8(5-4)^2}{20} \\\\\n&= \\dfrac{4 + 6 + 0 + 8}{20} = \\dfrac{18}{20} = \\dfrac{9}{10} \\\\\n\\text{표준편차} &= \\sqrt{\\dfrac{9}{10}} = \\dfrac{3}{\\sqrt{10}}\\,(\\text{자루})\n\\end{aligned}\n$$\n\n[더 고른 반 판단: 1점]\n두 반의 평균은 모두 $4$자루로 같고, 표준편차는 $\\dfrac{3}{\\sqrt{10}} < 1$이므로 $B$반의 표준편차가 $A$반의 표준편차보다 작다.\n따라서 볼펜의 개수가 더 고르게 나타난 반은 $B$반이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 반의 도수표가 발문 안에 직접 제시되어 별도 문제 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "도수표로부터 두 반의 평균과 표준편차를 직접 계산해 비교하는 순수 산술·서술 문항이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도수 가중 평균과 분산을 두 집단에 대해 계산한 뒤 표준편차 크기를 비교해 서술하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "도수분포표에서 A반(평균 4, 표준편차 1)과 B반(평균 4, 표준편차 3/√10)을 구해 더 작은 B반을 고른다.",
    "decisiveStep": "두 반 평균 4로 동일, 분산 A=1 vs B=9/10이므로 표준편차가 작은 B반이 더 고르다.",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "대푯값과 산포도",
      "l3": "자료 비교",
      "l4": "평균과 산포도 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DISPERSION_DEVIATION_PROPERTIES",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 도수분포표 평균·표준편차 계산 비교 전용 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_MEAN",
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
            "quote": "나타낸 것이다."
          }
        ],
        "goal": [
          {
            "term": "평균",
            "src": "stem",
            "quote": "평균, 표준편차를 각각 구하고"
          },
          {
            "term": "표준편차",
            "src": "stem",
            "quote": "표준편차를 각각 구하고"
          }
        ],
        "method": [
          {
            "term": "분산",
            "src": "solution",
            "quote": "분산과 표준편차는",
            "evidenceType": "NAMED"
          },
          {
            "term": "산포도",
            "src": "solution",
            "quote": "더 고르게 나타난 반은",
            "evidenceType": "IMPLIED",
            "justification": "표준편차가 작은 집단이 평균 중심으로 더 고르게 분포함을 이용함"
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
    "content": "[서술형2] 그림과 같이 반지름의 길이가 각각 $5$, $10$인 두 원 $O$, $P$가 점 $Q$에서 접한다. 원 $P$의 두 현 $QA$, $QB$가 원 $O$와 만나는 점을 각각 $C$, $D$라 할 때, $\\square ACDB$의 넓이는 $\\triangle QDC$의 넓이의 몇 배인지 구하는 과정이다. 설명 과정을 완성하기 위해 (가), (나), (다)에 알맞은 내용을 구하시오. [6점]\n\n(1) 그림과 같이 점 $Q$에서 그은 두 원의 공통인 접선을 $EF$라 하면 $\\triangle QDC$와 $\\triangle QBA$에서\n(가)\n$\\triangle QDC$와 $\\triangle QBA$는 닮음이다.\n이때 $\\angle EQO=\\angle EQP=90^\\circ$이므로 $\\overline{QO}$의 연장선이 원 $P$와 만나는 점을 $R$이라 하면 선분 $QR$은 원 $P$의 지름이다.\n즉, $\\triangle QCP$와 $\\triangle QAR$에서\n(나)\n$\\overline{QC}:\\overline{QA}=\\overline{QP}:\\overline{QR}=10:20=1:2$\n$\\square ACDB$의 넓이는 $\\triangle QDC$의 넓이의 (다)배이다.",
    "choices": [],
    "answer": "(가) AA 닮음, (나) AA 닮음, (다) $3$",
    "solution": "[빈칸 (가): 첫 번째 닮음 조건]\n점 $Q, C, A$가 한 직선 위에 있고 점 $Q, D, B$도 한 직선 위에 있으므로 $\\angle DQC = \\angle BQA$이다.\n공통접선 $EF$와 작은 원 $O$의 현 $QC$가 이루는 각은 원주각 $\\angle QDC$와 같고, 큰 원 $P$의 현 $QA$가 이루는 각은 원주각 $\\angle QBA$와 같다.\n두 현 $QC, QA$가 같은 직선 위에 있으므로 $\\angle QDC = \\angle QBA$이다.\n두 쌍의 대응각이 각각 같으므로 $\\triangle QDC \\sim \\triangle QBA$이다. 따라서 (가)는 AA 닮음이다.\n\n[빈칸 (나): 두 번째 닮음 조건]\n작은 원 $O$의 반지름이 $5$이므로 작은 원의 지름은 $\\overline{QP} = 10$이고, 큰 원 $P$의 반지름이 $10$이므로 큰 원의 지름은 $\\overline{QR} = 20$이다.\n지름에 대한 원주각은 직각이므로 $\\angle QCP = \\angle QAR = 90^\\circ$이다.\n또한 세 점 $Q, C, A$와 세 점 $Q, P, R$이 각각 한 직선 위에 있으므로 $\\angle CQP = \\angle AQR$이다.\n두 쌍의 대응각이 각각 같으므로 $\\triangle QCP \\sim \\triangle QAR$이다. 따라서 (나)는 AA 닮음이다.\n\n[빈칸 (다): 넓이 비교]\n두 번째 닮음에서 $\\overline{QC}:\\overline{QA} = \\overline{QP}:\\overline{QR} = 10:20 = 1:2$이므로 $\\triangle QDC$와 $\\triangle QBA$의 닮음비는 $1:2$이다.\n닮은 두 삼각형의 넓이의 비는 닮음비의 제곱의 비와 같으므로\n$$\n\\begin{aligned}\n\\triangle QDC : \\triangle QBA &= 1^2 : 2^2 \\\\\n&= 1 : 4\n\\end{aligned}\n$$\n사각형 $ACDB$는 $\\triangle QBA$에서 $\\triangle QDC$를 뺀 도형이므로 넓이의 비는\n$$\n\\begin{aligned}\n\\square ACDB : \\triangle QDC &= (4 - 1) : 1 \\\\\n&= 3 : 1\n\\end{aligned}\n$$\n따라서 (다)는 $3$이다.",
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
                  "value": "5"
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
                  "value": "10"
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
                  "value": "20"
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
                  "value": "-10"
                },
                {
                  "kind": "integer",
                  "value": "10"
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
                  "value": "8"
                },
                {
                  "kind": "integer",
                  "value": "16"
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
                  "value": "-13"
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
                  "value": "13"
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
                "value": "5"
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
                "value": "10"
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
      "planeMarks": {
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
      "caption": "반지름이 5와 10인 두 원 O, P가 점 Q에서 접하고 공통접선 EF와 현 QA, QB가 그려진 그림이다.",
      "accessibilityDescription": "반지름이 각각 5와 10인 두 내접원 O, P가 점 Q에서 공통접선 EF와 접하며 현 QA, QB가 작은 원과 C, D에서 만나는 문제 그림이다.",
      "sourceQuote": "각각 $5$, $10$인 두 원 $O$, $P$가 점 $Q$에서",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "반지름 5, 10인 두 내접원 O, P와 접점 Q",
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
                  "value": "5"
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
                  "value": "10"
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
                  "value": "20"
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
                  "value": "-10"
                },
                {
                  "kind": "integer",
                  "value": "10"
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
                  "value": "8"
                },
                {
                  "kind": "integer",
                  "value": "16"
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
                  "value": "-13"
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
                  "value": "13"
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
                "value": "5"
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
                "value": "10"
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
            "value": 71.565051177,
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
            "value": 71.565051177,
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
      "accessibilityDescription": "반지름 5와 10인 두 원의 접점 Q에서 보조선 CP, AR을 긋고 직각 표식과 대응각 호를 통해 닮음비 1:2 및 넓이비 1:4를 나타내는 해설 그림이다.",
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
    "difficultyReason": "접선과 현의 각, 반원의 원주각, 2단계 AA 닮음, 닮음비 제곱 넓이비를 빈칸 추론으로 연결하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "공통접선-현 각과 지름의 원주각으로 두 차례 AA 닮음을 이끌어 닮음비 1:2, 넓이비 1:4로 사각형 넓이 3배를 구한다.",
    "decisiveStep": "닮음비 QP:QR=10:20=1:2이므로 넓이비 1:4, □ACDB는 4-1=3배",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "접선과 현이 이루는 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": null,
      "why": "메타_키선택표_중3.json에 접현각·두 원 닮음·넓이비 결합 전용 TPL이 없어 null 처리"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "빈칸 채우기",
      "slots": {
        "given": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 각각 $5$, $10$인"
          },
          {
            "term": "공통접선",
            "src": "solution",
            "quote": "공통접선 $EF$와"
          }
        ],
        "goal": [
          {
            "term": "비율",
            "src": "stem",
            "quote": "넓이의 몇 배인지"
          }
        ],
        "method": [
          {
            "term": "접선과현이이루는각",
            "src": "solution",
            "quote": "현 $QC$가 이루는 각은 원주각 $\\angle QDC$와 같고",
            "evidenceType": "IMPLIED",
            "justification": "접선과 현이 이루는 각이 그 호의 원주각과 같다는 정리를 사용함"
          },
          {
            "term": "닮음조건",
            "src": "solution",
            "quote": "두 쌍의 대응각이 각각 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "AA 닮음 조건으로 두 삼각형의 닮음을 판정함"
          },
          {
            "term": "닮음비",
            "src": "solution",
            "quote": "닮음비의 제곱의 비와 같으므로",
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
    "content": "[서술형3] 그림과 같이 $\\overline{AC}=\\overline{BC}$인 이등변삼각형 $ABC$가 원에 내접한다. 점 $B$에서 $\\angle ABD=64^\\circ$가 되도록 현 $BD$를 긋고 그 연장선 위에 $\\overline{AD}=\\overline{BE}$가 되도록 점 $E$를 잡을 때, $\\angle BCE$의 크기를 구하시오. [7점]",
    "choices": [],
    "answer": "$116^\\circ$",
    "solution": "같은 호 $CD$에 대한 원주각의 크기는 서로 같으므로\n$$\n\\begin{aligned}\n\\angle DAC = \\angle DBC\n\\end{aligned}\n$$\n세 점 $B, D, E$가 한 직선 위에 있으므로 $\\angle DBC = \\angle EBC$이고, 따라서 $\\angle DAC = \\angle EBC$이다.\n$\\triangle DAC$와 $\\triangle EBC$에서\n- $\\overline{AC} = \\overline{BC}$ (주어진 이등변삼각형)\n- $\\overline{AD} = \\overline{BE}$ (주어진 조건)\n- $\\angle DAC = \\angle EBC$ (끼인각)\n이므로 두 변의 길이와 그 끼인각의 크기가 각각 같아 $\\triangle DAC \\cong \\triangle EBC$ (SAS 합동)이다.\n따라서 대응각의 크기가 같으므로 $\\angle DCA = \\angle BCE$이다.\n사각형 $ABDC$는 원에 내접하므로 마주 보는 두 내각의 크기의 합이 $180^\\circ$이다.\n$$\n\\begin{aligned}\n\\angle DCA &= 180^\\circ - \\angle ABD \\\\\n&= 180^\\circ - 64^\\circ \\\\\n&= 116^\\circ\n\\end{aligned}\n$$\n그러므로 구하는 각의 크기는\n$$\n\\begin{aligned}\n\\angle BCE &= \\angle DCA \\\\\n&= 116^\\circ\n\\end{aligned}\n$$\n이다.",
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
                "value": "10"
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
                "value": "260"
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
                "value": "352"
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
                "numerator": "9",
                "denominator": "5"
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
      "planeMarks": {
        "angles": [
          {
            "id": "aABD",
            "refs": [
              "A",
              "B",
              "D"
            ],
            "value": 64,
            "label": "64",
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
      "caption": "원에 내접한 이등변삼각형 ABC와 현 BD의 연장선 위 점 E를 나타낸 그림이다.",
      "accessibilityDescription": "AC=BC인 이등변삼각형 ABC가 원에 내접하고 각 ABD가 64도가 되도록 현 BD와 그 연장선 위 점 E가 놓인 문제 그림이다.",
      "sourceQuote": "이등변삼각형 $ABC$가 원에 내접한다.",
      "sourceConditions": [
        {
          "id": "c1",
          "condition": "원 위 A, B, C, D와 ∠ABD=64°",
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
        "합동 표시가 없는 순수 발문 도형"
      ]
    },
    "solutionPlan": {
      "capability": "composite-panels-v1",
      "columns": 2,
      "caption": "AC=BC, AD=BE, 끼인각 ∠DAC=∠CBE로 두 삼각형은 SAS 합동이므로 ∠BCE=180°-64°=116°이다.",
      "accessibilityDescription": "△DAC와 △EBC를 분리해 파란 변 AC=BC, 주황 변 AD=BE, 같은 끼인각을 비교하고 대응각 116도를 표시한 해설 그림이다.",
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
          "condition": "내접사각형 대각 ∠DCA=180°-64°=116°",
          "mappedTo": [
            "p1",
            "p2"
          ]
        }
      ],
      "newVisualInformation": [
        "합동 삼각형 △DAC와 △EBC 분리, 대응변 색 구분 및 결론각 116° 표시"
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
                        "value": "8"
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
                      "value": "116"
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
              "D",
              "A",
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
                  "value": 26.8685,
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
                  "value": 116,
                  "label": "116",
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
                        "value": "8"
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
                      "value": "116"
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
                  "value": 26.8685,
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
                  "value": 116,
                  "label": "116",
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
    "difficultyReason": "합동 삼각형을 스스로 찾아내어 각을 이동시킨 뒤 내접사각형 대각 성질로 마무리하는 서술형 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "같은 호 CD의 원주각으로 ∠DAC=∠EBC를 얻어 SAS 합동을 증명한 뒤 내접사각형 대각 116°로 옮긴다.",
    "decisiveStep": "△DAC ≡ △EBC (SAS)이므로 ∠BCE = ∠DCA = 180° - 64° = 116°",
    "rpm": {
      "majorUnit": "원의 성질",
      "midUnit": "원주각",
      "l3": "원주각의 활용",
      "l4": "내접사각형의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_ANGLE_RELATIONS",
      "templateKey": "TPL_CIRCLE_ANGLE_COMPOSITE",
      "why": "원주각의 성질, SAS 삼각형 합동, 원에 내접하는 사각형의 대각 성질을 순차 결합한 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "서술",
      "slots": {
        "given": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "이등변삼각형 $ABC$가 원에 내접한다"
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
            "quote": "$\\angle BCE$의 크기를 구하시오"
          }
        ],
        "method": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "같은 호 $CD$에 대한 원주각의 크기는 서로 같으므로",
            "evidenceType": "NAMED"
          },
          {
            "term": "합동조건",
            "src": "solution",
            "quote": "(SAS 합동)이다",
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
