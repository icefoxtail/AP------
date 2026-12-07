window.examTitle = "23_순천여고_1학기_중간_고2_확률과통계_유사";

window.examDisplayTitle = "23_순천여고_1학기_중간_고2_확률과통계_유사";

window.examMeta = {
  "stem": "23_순천여고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_순천여고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-21",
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_REPEATED_COMB_DIRECT_4H6",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_REPEATED_COMB_DIRECT_4H6"
    ],
    "content": "${}_{4}\\mathrm{H}_{6}$의 값은? [3점]",
    "choices": [
      "$56$",
      "$70$",
      "$84$",
      "$96$",
      "$120$"
    ],
    "answer": "③",
    "solution": "$${}_{4}\\mathrm{H}_{6} = \\binom{4+6-1}{6} = \\binom{9}{6} = \\binom{9}{3} = \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$$\n\n이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복조합 공식에 바로 대입하는 기초 연산 문항이다.",
    "primaryMethod": "중복조합 공식 4H6=9C3을 직접 계산한다.",
    "decisiveStep": "9C3 = 84를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복조합의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 기호 4H6 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "조합",
      "primaryMethod": "중복조합 공식 4H6 = 9C3 직접 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-005"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_PERM_DIRECT_6",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_PERM_DIRECT_6"
    ],
    "content": "$6$명이 원탁에 둘러앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [3.3점]",
    "choices": [
      "$24$",
      "$120$",
      "$240$",
      "$360$",
      "$720$"
    ],
    "answer": "②",
    "solution": "$6$명의 원순열의 수는 $(6-1)! = 5! = 120$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원순열 공식 (6-1)!을 바로 계산하는 기초 문항이다.",
    "primaryMethod": "6명의 원순열 (6-1)!=5!=120을 계산한다.",
    "decisiveStep": "5! = 120을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "원순열",
      "l4": "원순열의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "원순열 기본 공식 (n-1)! 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "순열",
      "primaryMethod": "원순열 공식 (6-1)! = 120 직접 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_CIRCULAR_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_FOUR_DIGIT_ZERO_REPEATED",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_FOUR_DIGIT_ZERO_REPEATED"
    ],
    "content": "$0, 1, 2, 3, 4, 5$에서 중복을 허용하여 $4$개를 뽑아 만들 수 있는 네 자리 자연수의 개수는? [3.4점]",
    "choices": [
      "$960$",
      "$1020$",
      "$1080$",
      "$1120$",
      "$1296$"
    ],
    "answer": "③",
    "solution": "천의 자리에는 $0$이 올 수 없으므로 $1, 2, 3, 4, 5$의 $5$가지이고, 나머지 세 자리는 각각 $0$부터 $5$까지 $6$가지씩 선택할 수 있다. 따라서 구하는 네 자리 자연수의 개수는 $5 \\times 6^3 = 5 \\times 216 = 1080$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "천의 자리 0 제외 조건만 반영해 5×6^3을 계산하는 기초 문항이다.",
    "primaryMethod": "천의 자리 0 제외 5가지와 나머지 세 자리 중복순열 6^3을 곱한다.",
    "decisiveStep": "5 × 6^3 = 1080을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "0을 포함한 자연수의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "0 제외 최고차 자리 제한 중복순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "자연수",
      "primaryMethod": "최고차 자리 5가지와 나머지 6^3 곱하기"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_STAIR_CLIMBING_1_2",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_STAIR_CLIMBING_1_2"
    ],
    "content": "$7$개의 계단을 한 번에 한 계단 또는 두 계단씩 올라가는 경우의 수는? [3.5점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "두 계단을 오르는 횟수를 $k$($0 \\le k \\le 3$)라 하면 한 계단을 오르는 횟수는 $(7-2k)$이므로 전체 이동 횟수는 $(7-k)$이고, 이 중 두 계단 이동의 순서를 정하는 경우의 수는 $\\binom{7-k}{k}$이다.\n\n$$\\binom{7}{0} + \\binom{6}{1} + \\binom{5}{2} + \\binom{4}{3} = 1 + 6 + 10 + 4 = 21$$\n\n이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2계단 이동 횟수 k=0..3으로 나누어 조합을 합산하는 기본 문항이다.",
    "primaryMethod": "2계단 횟수 k=0,1,2,3별로 같은 것이 있는 순열 (7-k)Ck를 계산해 합산한다.",
    "decisiveStep": "7C0 + 6C1 + 5C2 + 4C3 = 21을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "계단 오르기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "2계단 횟수별 같은 것이 있는 순열 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "합의법칙",
      "concept": "조합",
      "primaryMethod": "2계단 횟수 k=0..3 분류 후 (7-k)Ck 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H2-PS-RPM-001"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_SUM_POWER_BOUNDS",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_SUM_POWER_BOUNDS"
    ],
    "content": "부등식 $$200 \\lt \\binom{n}{0} + \\binom{n}{1} + \\binom{n}{2} + \\cdots + \\binom{n}{n} \\lt 10000$$ 을 만족시키는 모든 자연수 $n$ 중에서 최댓값을 $a$, 최솟값을 $b$라고 할 때, $a-b$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "이항계수의 성질에 의하여 $\\binom{n}{0} + \\binom{n}{1} + \\cdots + \\binom{n}{n} = 2^n$이므로\n\n$$200 \\lt 2^n \\lt 10000$$\n\n이다. $2^7 = 128 \\lt 200 \\lt 256 = 2^8$이고 $2^{13} = 8192 \\lt 10000 \\lt 16384 = 2^{14}$이므로 $8 \\le n \\le 13$이다. 따라서 최댓값은 $a=13$, 최솟값은 $b=8$이므로 $a - b = 13 - 8 = 5$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항계수 총합 2^n의 거듭제곱 값을 비교해 n의 범위를 구하는 기초 문항이다.",
    "primaryMethod": "이항계수 총합 2^n이 200과 10000 사이인 자연수 n의 최솟값 8과 최댓값 13을 구해 차를 계산한다.",
    "decisiveStep": "2^8=256과 2^13=8192에서 8<=n<=13을 확정한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "이항계수의 합과 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 총합 2^n의 지수 부등식 범위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "부등식",
      "concept": "자연수",
      "primaryMethod": "이항계수 합 2^n 부등식 범위 8<=n<=13 도출"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-009"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_PASCAL_DIAGONAL_SUM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_PASCAL_DIAGONAL_SUM"
    ],
    "content": "파스칼의 삼각형에서 $n=2,3,\\ldots,9$인 각 행의 이항계수 $\\binom n1$과 $\\binom n2$에 해당하는 두 수를 색칠했다. 색칠한 모든 수의 합은? [3.6점]\n\n<table class=\"question-table\" aria-label=\"파스칼의 삼각형\"><tbody><tr><td colspan=\"9\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"9\" style=\"border:0\"></td></tr><tr><td colspan=\"8\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"8\" style=\"border:0\"></td></tr><tr><td colspan=\"7\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>2</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>1</mark></td><td colspan=\"7\" style=\"border:0\"></td></tr><tr><td colspan=\"6\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>3</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>3</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"6\" style=\"border:0\"></td></tr><tr><td colspan=\"5\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>4</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>6</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">4</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"5\" style=\"border:0\"></td></tr><tr><td colspan=\"4\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>5</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>10</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">10</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">5</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"4\" style=\"border:0\"></td></tr><tr><td colspan=\"3\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>6</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>15</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">20</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">15</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">6</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"3\" style=\"border:0\"></td></tr><tr><td colspan=\"2\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>7</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>21</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">35</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">35</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">21</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">7</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"border:0\"></td></tr><tr><td colspan=\"1\" style=\"border:0\"></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>8</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>28</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">56</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">70</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">56</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">28</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">8</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"1\" style=\"border:0\"></td></tr><tr><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>9</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\"><mark>36</mark></td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">84</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">126</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">126</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">84</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">36</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">9</td><td colspan=\"2\" style=\"padding:1px 3px;text-align:center\">1</td></tr></tbody></table>",
    "choices": [
      "$158$",
      "$160$",
      "$162$",
      "$164$",
      "$166$"
    ],
    "answer": "④",
    "solution": "색칠한 두 대각선은 각각 $n=2$부터 $n=9$까지의 $\\binom{n}{1}$과 $\\binom{n}{2}$이다.\n\n첫 번째 대각선의 합: $\\binom{2}{1} + \\binom{3}{1} + \\cdots + \\binom{9}{1} = 2 + 3 + \\cdots + 9 = 44$\n\n두 번째 대각선의 합: $\\binom{2}{2} + \\binom{3}{2} + \\cdots + \\binom{9}{2} = \\binom{10}{3} = 120$\n\n따라서 색칠한 부분의 모든 수의 합은 $44 + 120 = 164$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "KEEP",
      "reason": "공식 도형 엔진에 파스칼 숫자 배열 없음. 원래 표시할 10행·두 대각선을 Archive 숫자 표로 구현한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "하키스틱 공식과 이항계수 성질로 합을 구하는 수식 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "파스칼의 삼각형 그림에서 두 대각선 항을 읽고 하키스틱 공식으로 합산하는 기본 문항이다.",
    "primaryMethod": "색칠한 두 대각선을 n=2..9의 nC1 합(44)과 nC2 합(10C3=120)으로 읽어 더한다.",
    "decisiveStep": "파스칼 대각선 합 공식으로 2C2+...+9C2 = 10C3 = 120을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "파스칼의 삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "파스칼의 삼각형 대각선 합(하키스틱) 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "합의법칙",
      "concept": "이항정리",
      "primaryMethod": "두 대각선 nC1 합 44와 nC2 합 10C3=120 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-010"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_FIXED_NEIGHBORS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_FIXED_NEIGHBORS"
    ],
    "content": "지휘자 $1$명과 연주자 $6$명(제1바이올린, 제2바이올린 포함)이 원형으로 둘러앉을 때, 지휘자의 양옆에 바이올린 연주자 $2$명이 앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [3.8점]",
    "choices": [
      "$24$",
      "$36$",
      "$48$",
      "$72$",
      "$96$"
    ],
    "answer": "③",
    "solution": "회전하여 일치하는 경우를 제외하기 위해 지휘자의 자리를 고정한다. 지휘자의 양옆 두 자리에 제1·제2바이올린 연주자를 앉히는 방법은 $2! = 2$가지이고, 나머지 $4$명의 연주자를 남은 $4$자리에 앉히는 방법은 $4! = 24$가지이다. 따라서 구하는 경우의 수는 $2 \\times 24 = 48$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지휘자를 기준으로 고정하면 양옆 2!과 나머지 4!의 단순 곱으로 해결되는 기본 문항이다.",
    "primaryMethod": "지휘자 자리를 고정한 뒤 양옆 바이올린 연주자 2!과 나머지 4명의 배열 4!을 곱한다.",
    "decisiveStep": "지휘자 고정으로 회전 대칭을 제거하고 2! × 4! = 48을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "원순열",
      "l4": "특정 위치 제한 원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "기준 원소 고정 후 인접 자리와 나머지 자리 순열 곱하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "곱의법칙",
      "primaryMethod": "지휘자 자리 고정 후 양옆 2!×나머지 4! 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_CIRCULAR_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CONCENTRIC_DISK_COLORING",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CONCENTRIC_DISK_COLORING"
    ],
    "content": "중심이 같은 두 원 사이를 $5$등분한다. 안쪽 원 내부 한 영역과 두 원 사이의 다섯 영역을 합해 총 $6$영역이다. 서로 다른 $7$개의 색 중에서 $6$개의 색을 골라 고른 색을 모두 사용하여 이 도형의 각 영역을 칠하는 경우의 수는? (단, 한 영역에는 한 가지 색만 칠하고, 회전하여 일치하는 것은 같은 것으로 본다.) [3.9점]",
    "choices": [
      "$840$",
      "$1008$",
      "$1120$",
      "$1260$",
      "$1440$"
    ],
    "answer": "②",
    "solution": "도형은 가운데 원 $1$개와 바깥 고리 $5$개, 총 $6$개의 영역으로 이루어져 있다. 먼저 $7$개의 색 중 $6$개를 고르는 방법은 $\\binom{7}{6} = 7$가지이다. 고른 $6$색 중 가운데 원에 칠할 색을 정하는 방법은 $6$가지이고, 남은 $5$색을 바깥쪽 $5$개의 영역에 칠하는 방법은 원순열에 의해 $(5-1)! = 4! = 24$가지이다. 따라서 구하는 경우의 수는 $7 \\times 6 \\times 24 = 1008$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서도 같은 관계 그림을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7색 중 6색 선택 후 가운데 고정과 바깥 5개 영역의 원순열을 곱하는 표준 문항이다.",
    "primaryMethod": "6색 선택 7C6=7, 가운데 원 색 6가지, 바깥 5영역 원순열 4!=24를 곱한다.",
    "decisiveStep": "7 × 6 × 4! = 1008을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "원순열",
      "l4": "도형 영역 색칠하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "중심 영역과 바깥 원형 영역의 순차 색칠"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "조합",
      "primaryMethod": "6색 선택 7C6, 중심 6가지, 바깥 원순열 4! 곱하기"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_ROTATION",
    "image": "assets/images/23_순천여고_1학기_중간_고2_확률과통계_유사/q8-problem.svg",
    "imageAlt": "같은 중심의 안쪽 원과 바깥 원 사이에 중심에서 뻗은 방향의 경계가 같은 간격으로 놓이며, 안쪽 원은 나누지 않는다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_확률과통계_유사/q8-problem.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_확률과통계_유사/q8-problem.svg",
    "solutionImageAlt": "같은 중심의 안쪽 원과 바깥 원 사이에 중심에서 뻗은 방향의 경계가 같은 간격으로 놓이며, 안쪽 원은 나누지 않는다.",
    "solutionImageSize": "full"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_TRIANGLE_TABLE_SEATING",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_TRIANGLE_TABLE_SEATING"
    ],
    "content": "정삼각형 모양 탁자의 각 변에 서로 다른 두 자리씩 총 여섯 자리가 있다. 남자 $3$명과 여자 $3$명이 이 자리에 앉을 때, 각 변에 남자가 한 명씩 앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [4점]",
    "choices": [
      "$48$",
      "$64$",
      "$72$",
      "$96$",
      "$144$"
    ],
    "answer": "④",
    "solution": "정삼각형의 세 변(모서리)마다 $2$자리씩 총 $6$개의 자리가 있다. 남자 $3$명이 서로 다른 모서리에 앉아야 하므로 각 변마다 남자가 $1$명, 여자가 $1$명씩 앉는다. 각 변에서 남자가 앉을 자리를 택하는 방법은 $2^3 = 8$가지이고, 세 남자를 세 변에 배정하는 방법은 $3! = 6$가지, 남은 세 자리에 여자 $3$명을 배정하는 방법은 $3! = 6$가지이다. 정삼각형 탁자를 $120^\\circ$씩 회전하여 일치하는 $3$가지 배치는 같으므로 $3$으로 나누면\n\n$$\\dfrac{2^3 \\times 3! \\times 3!}{3} = \\dfrac{8 \\times 6 \\times 6}{3} = 96$$\n\n이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "문제에 주어진 점과 도형의 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서도 같은 관계 그림을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변의 좌석 선택(2^3), 남녀 순열(3!×3!), 정삼각형의 3회 회전 대칭 나눗셈을 결합한 문항이다.",
    "primaryMethod": "각 변에 남자 1명·여자 1명씩 자리 선택 2^3과 남녀 배정 3!×3!을 곱한 뒤 정삼각형 회전 대칭 3으로 나눈다.",
    "decisiveStep": "(2^3 × 3! × 3!) / 3 = 96을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "원순열",
      "l4": "다각형 탁자 원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "정삼각형 탁자 변별 배정 후 회전 대칭수 3으로 나누기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "원순열",
      "concept": "대칭성",
      "primaryMethod": "변별 좌석 선택 2^3×3!×3! 후 회전 대칭 3 나눗셈"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_ROTATION",
    "image": "assets/images/23_순천여고_1학기_중간_고2_확률과통계_유사/q9-problem.svg",
    "imageAlt": "정삼각형의 각 변 바깥쪽에 앉는 위치를 작은 원 두 개로 표시하며, 누구를 어느 자리에 배정할지는 표시하지 않는다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_확률과통계_유사/q9-problem.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_확률과통계_유사/q9-problem.svg",
    "solutionImageAlt": "정삼각형의 각 변 바깥쪽에 앉는 위치를 작은 원 두 개로 표시하며, 누구를 어느 자리에 배정할지는 표시하지 않는다.",
    "solutionImageSize": "full"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_BALL_SELECTION_UPPER_BOUND",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_BALL_SELECTION_UPPER_BOUND"
    ],
    "content": "빨간 공 $4$개, 노란 공 $10$개, 파란 공 $10$개 중에서 $10$개의 공을 택하는 경우의 수는? (단, 같은 색의 공은 서로 구별하지 않는다.) [4.1점]",
    "choices": [
      "$45$",
      "$48$",
      "$51$",
      "$54$",
      "$66$"
    ],
    "answer": "①",
    "solution": "빨간 공, 노란 공, 파란 공의 개수를 각각 $r, y, b$라 하면 $r+y+b=10$($0 \\le r \\le 4,\\ y,b \\ge 0$)이다. $r \\le 4$ 제한을 제외한 전체 음이 아닌 정수해는 ${}_{3}\\mathrm{H}_{10} = \\binom{12}{2} = 66$이다. 이 중 $r \\ge 5$인 경우를 빼면 $r'=r-5 \\ge 0$에 대해 $r'+y+b=5$이므로 ${}_{3}\\mathrm{H}_{5} = \\binom{7}{2} = 21$가지이다. 따라서 구하는 경우의 수는 $66 - 21 = 45$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빨간 공 최대 4개 제한을 r>=5 여사건 차감으로 깔끔하게 처리하는 기본 문항이다.",
    "primaryMethod": "전체 중복조합 3H10=66에서 빨간 공 5개 이상인 여사건 3H5=21을 뺀다.",
    "decisiveStep": "66 - 21 = 45를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "상한이 있는 중복조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "단일 변수 상한 조건이 있는 중복조합을 여사건으로 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "여사건",
      "primaryMethod": "전체 3H10에서 빨간 공 5개 이상 여사건 3H5 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-005"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_MULTIPLICITY_SELECT_AND_ARRANGE",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_MULTIPLICITY_SELECT_AND_ARRANGE"
    ],
    "content": "$1, 1, 1, 2, 3, 4, 5, 6$의 $8$개의 숫자 중에서 $4$개의 숫자를 뽑아 일렬로 나열하는 경우의 수는? [4.2점]",
    "choices": [
      "$460$",
      "$480$",
      "$490$",
      "$500$",
      "$520$"
    ],
    "answer": "④",
    "solution": "뽑은 $4$개의 숫자 중 $1$의 개수를 $r$($0 \\le r \\le 3$)이라 하고 경우를 나눈다. 나머지 $(4-r)$개는 서로 다른 $5$개의 숫자 $2, 3, 4, 5, 6$에서 뽑는다.\n\n\n* $r=0$: $\\binom{5}{4} \\times 4! = 5 \\times 24 = 120$\n* $r=1$: $\\binom{5}{3} \\times 4! = 10 \\times 24 = 240$\n* $r=2$: $\\binom{5}{2} \\times \\dfrac{4!}{2!} = 10 \\times 12 = 120$\n* $r=3$: $\\binom{5}{1} \\times \\dfrac{4!}{3!} = 5 \\times 4 = 20$\n\n\n따라서 구하는 경우의 수는 $120 + 240 + 120 + 20 = 500$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1이 포함된 개수에 따라 같은 것이 있는 순열의 분모 r!이 달라지므로 r=0..3으로 나누어 계산해야 하는 문항이다.",
    "primaryMethod": "중복 원소 1의 개수 r=0,1,2,3별로 나머지 숫자 선택 5C(4-r)와 배열 4!/r!을 곱해 합산한다.",
    "decisiveStep": "r=0,1,2,3의 4가지 경우 120+240+120+20=500을 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "중복 원소 포함 선택 후 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "중복 숫자 포함 횟수별 경우 분류 후 같은 것이 있는 순열 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "조합",
      "concept": "합의법칙",
      "primaryMethod": "1의 개수 r=0..3별 조합 선택 및 같은 것이 있는 순열 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_ORDER_FIXED_EIGHT_DIGITS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ORDER_FIXED_EIGHT_DIGITS"
    ],
    "content": "$8$개의 숫자 $1, 1, 1, 2, 2, 3, 4, 5$를 모두 사용하여 여덟 자리 자연수를 만들 때, $3, 4, 5$는 큰 수부터 순서대로 오도록 만드는 경우의 수는? [4.2점]",
    "choices": [
      "$420$",
      "$490$",
      "$560$",
      "$630$",
      "$700$"
    ],
    "answer": "③",
    "solution": "$5, 4, 3$이 큰 수부터 차례대로 와야 하므로 $8$개의 자리 중 이 세 숫자가 들어갈 $3$자리를 고르면 배열 순서는 $5, 4, 3$ 한 가지로 정해진다. 그 방법의 수는 $\\binom{8}{3} = 56$가지이다. 남은 $5$자리에 $1, 1, 1, 2, 2$를 배열하는 방법은 $\\dfrac{5!}{3!,2!} = 10$가지이다. 따라서 구하는 경우의 수는 $56 \\times 10 = 560$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순서가 고정된 세 숫자의 자리를 8C3으로 정하고 나머지를 같은 것이 있는 순열로 처리하는 문항이다.",
    "primaryMethod": "순서가 정해진 3,4,5의 자리 8C3=56을 고른 뒤 남은 5자리에 1,1,1,2,2를 5!/(3!2!)=10으로 배열한다.",
    "decisiveStep": "8C3 × 5!/(3!2!) = 56 × 10 = 560을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "같은 것이 있는 순열",
      "l4": "순서가 정해진 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순서 고정 숫자군 자리 선택 후 나머지 같은 것이 있는 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "조합",
      "concept": "순열",
      "primaryMethod": "순서 고정 3자리 선택 8C3 후 나머지 5!/(3!2!) 곱하기"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-002"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_POWER_X9_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_POWER_X9_COEFF"
    ],
    "content": "$(2x^3-3x)^5$의 전개식에서 $x^9$의 계수는? [4.2점]",
    "choices": [
      "$-1620$",
      "$-1080$",
      "$-540$",
      "$540$",
      "$1080$"
    ],
    "answer": "②",
    "solution": "$(2x^3-3x)^5$의 전개식에서 $2x^3$을 $k$번, $-3x$를 $(5-k)$번 택하면 $x$의 지수는 $3k + (5-k) = 2k + 5$이다. $2k + 5 = 9$에서 $k = 2$이므로 $x^9$의 계수는\n\n$$\\binom{5}{2} \\cdot 2^2 \\cdot (-3)^3 = 10 \\times 4 \\times (-27) = -1080$$\n\n이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항정리 일반항에서 지수 조건 2k+5=9를 풀고 부호를 정확히 계산하는 기본 문항이다.",
    "primaryMethod": "일반항 지수 2k+5=9에서 k=2를 구하고 5C2×2^2×(-3)^3=-1080을 계산한다.",
    "decisiveStep": "음수 항 (-3)^3의 부호를 포함해 -1080을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "일반항 계수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 일반항 지수 방정식 풀이 후 계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "이항정리",
      "concept": "다항식",
      "primaryMethod": "일반항 지수 2k+5=9 풀이 후 계수 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-008"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_LEXICOGRAPHIC_RANK_REPEATED",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_LEXICOGRAPHIC_RANK_REPEATED"
    ],
    "content": "$4$개의 숫자 $1, 3, 5, 7$에서 중복을 허용하여 만든 네 자리의 자연수를 크기가 큰 것부터 순서대로 나열할 때, $5355$는 몇 번째 수인가? [4.3점]",
    "choices": [
      "$99$",
      "$100$",
      "$101$",
      "$102$",
      "$103$"
    ],
    "answer": "④",
    "solution": "$5355$보다 큰 수를 천의 자리부터 차례로 센다.\n\n\n* 천의 자리가 $7$인 수: $4^3 = 64$개\n* 앞 두 자리가 $57$ 또는 $55$인 수: $2 \\times 4^2 = 32$개\n* 앞 세 자리가 $537$인 수: $4$개\n* $5357$: $1$개\n\n\n따라서 $5355$보다 큰 수는 $64 + 32 + 4 + 1 = 101$개이므로 $5355$는 $102$번째 수이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수부터 내림차순 나열에서 자릿수 접두사별 중복순열 개수를 더해 순번을 구하는 문항이다.",
    "primaryMethod": "천의 자리부터 5355보다 큰 접두사 7xxx, 57xx, 55xx, 537x, 5357의 개수를 합산해 +1한다.",
    "decisiveStep": "앞서는 수 64+32+4+1=101개에 1을 더해 102번째를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "사전식 배열의 순서"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "큰 수부터 사전식 나열 시 자릿수 접두사별 중복순열 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "중복순열",
      "concept": "합의법칙",
      "primaryMethod": "접두사별 앞서는 수 중복순열 합산 후 +1"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_H1_ARRANGEMENT_LEXICOGRAPHIC_RANK"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_SURJECTION_6_TO_3",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SURJECTION_6_TO_3"
    ],
    "content": "두 집합 $X=\\{1,2,3,4,5,6\\}$, $Y=\\{a,b,c\\}$에 대하여 $X$에서 $Y$로의 함수 중에서 공역과 치역이 일치하는 함수의 개수는? [4.3점]",
    "choices": [
      "$420$",
      "$480$",
      "$504$",
      "$520$",
      "$540$"
    ],
    "answer": "⑤",
    "solution": "전체 함수의 개수는 $3^6 = 729$이다. 치역의 원소가 $2$개 이하인 경우를 포함·배제의 원리로 빼면\n\n$$3^6 - \\binom{3}{1} \\cdot 2^6 + \\binom{3}{2} \\cdot 1^6 = 729 - 3 \\times 64 + 3 = 729 - 192 + 3 = 540$$\n\n이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공역=치역 전사함수 개수를 중복순열과 포함·배제의 원리로 구하는 표준 문항이다.",
    "primaryMethod": "전체 함수 3^6에서 치역이 1·2원소 부분집합인 경우를 포함·배제 원리 3^6-3×2^6+3으로 뺀다.",
    "decisiveStep": "729 - 192 + 3 = 540을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "공역과 치역이 같은 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "전사함수의 개수를 포함·배제 원리로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "함수",
      "concept": "여사건",
      "primaryMethod": "전사함수 포함·배제 공식 3^6 - 3×2^6 + 3 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_SURJECTION_COUNT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_INEQUALITY_REPEATED_COMB_SLACK",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INEQUALITY_REPEATED_COMB_SLACK"
    ],
    "content": "부등식 $x+y+z\\le 11$을 만족시키는 자연수 $x, y, z$의 순서쌍 $(x,y,z)$의 개수는? [4.4점]",
    "choices": [
      "$120$",
      "$144$",
      "$165$",
      "$180$",
      "$220$"
    ],
    "answer": "③",
    "solution": "$x, y, z$가 자연수이므로 $x'=x-1$, $y'=y-1$, $z'=z-1$로 두면 $x', y', z' \\ge 0$이고 $x'+y'+z' \\le 8$이다. 여기에 음이 아닌 정수 $w = 8 - (x'+y'+z')$를 도입하면 $x'+y'+z'+w = 8$의 음이 아닌 정수해의 개수와 같으므로\n\n$${}_{4}\\mathrm{H}_{8} = \\binom{11}{3} = \\dfrac{11 \\times 10 \\times 9}{3 \\times 2 \\times 1} = 165$$\n\n이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하한 1 치환과 부등식 여유 변수 w를 결합해 한 번의 중복조합 4H8로 푸는 문항이다.",
    "primaryMethod": "x'=x-1 치환과 여유 변수 w 도입으로 x'+y'+z'+w=8의 중복조합 4H8=11C3을 계산한다.",
    "decisiveStep": "부등식을 4변수 등식 x'+y'+z'+w=8로 바꾸어 11C3=165를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "부등식의 정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등식 자연수해를 여유 변수를 도입한 4H8로 환원"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "중복조합",
      "concept": "부등식",
      "primaryMethod": "자연수 치환 및 여유 변수 w 도입으로 4H8 = 11C3 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_REMAINDER_MOD_T2",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_REMAINDER_MOD_T2"
    ],
    "content": "$(x^2+5)^5$을 $(x^2+4)^2$으로 나눈 나머지를 $R(x)$라고 할 때, $R(1)$의 값은? [4.5점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "$t = x^2 + 4$라 놓으면 $x^2 + 5 = t + 1$이다. 이항정리에 의해\n\n$$(x^2+5)^5 = (t+1)^5 = 1 + 5t + 10t^2 + 10t^3 + 5t^4 + t^5$$\n\n이고, $t^2 = (x^2+4)^2$ 이상의 항은 모두 $(x^2+4)^2$으로 나누어떨어지므로 나머지는\n\n$$R(x) = 1 + 5t = 1 + 5(x^2+4) = 5x^2 + 21$$\n\n이다. 따라서 $R(1) = 5 + 21 = 26$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t=x^2+4 치환을 통해 (t+1)^5에서 t^2 이상의 항을 모두 소거하고 나머지를 바로 구하는 문항이다.",
    "primaryMethod": "t=x^2+4 치환으로 (t+1)^5을 전개하여 t^2 미만 항 1+5t를 나머지 R(x)로 구한다.",
    "decisiveStep": "R(x)=1+5(x^2+4)=5x^2+21에서 R(1)=26을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리의 활용",
      "l4": "다항식의 나눗셈과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "치환 후 이항전개식에서 저차항만 추출해 나머지 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "치환",
      "concept": "다항식",
      "primaryMethod": "t=x^2+4 치환 후 (t+1)^5 저차항 1+5t 추출"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_THEOREM_REMAINDER"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_PRODUCT_EXPONENT_REPEATED_COMB",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_PRODUCT_EXPONENT_REPEATED_COMB"
    ],
    "content": "두 집합 $A=\\{a,b,c,d\\}$, $B=\\{2,4,8\\}$에 대하여 함수 $f:A\\to B$ 중에서 $$f(a)\\times f(b)\\times f(c)\\times f(d) = 1024$$ 를 만족시키는 함수 $f$의 개수는? [4.5점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "①",
    "solution": "$f(a)=2^{m_1}, f(b)=2^{m_2}, f(c)=2^{m_3}, f(d)=2^{m_4}$($m_i \\in \\{1, 2, 3\\}$)라 두면 $1024 = 2^{10}$이므로\n\n$$m_1 + m_2 + m_3 + m_4 = 10$$\n\n이다. $d_i = 3 - m_i$로 치환하면 $d_i \\in \\{0, 1, 2\\}$이고 $d_1 + d_2 + d_3 + d_4 = 2$이다. 이를 만족하는 순서쌍 $(d_1, d_2, d_3, d_4)$의 개수는 ${}_{4}\\mathrm{H}_{2} = \\binom{5}{2} = 10$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값의 곱을 지수 합으로 바꾸고 상한 3에서의 여분 d_i=3-m_i 치환으로 중복조합을 적용하는 문항이다.",
    "primaryMethod": "밑 2의 지수 합 m1+m2+m3+m4=10을 d_i=3-m_i로 치환하여 d1+d2+d3+d4=2의 중복조합 4H2=10을 구한다.",
    "decisiveStep": "d_i=3-m_i 치환으로 상한 제약 없이 4H2=10을 바로 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "함숫값의 곱 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "곱 조건을 지수의 합 부정방정식으로 변환해 중복조합 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "치환",
      "concept": "중복조합",
      "primaryMethod": "지수 합 전환 후 d_i=3-m_i 치환으로 4H2=10 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_TWO_COLOR_BALLS_MIN2_BOX",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_TWO_COLOR_BALLS_MIN2_BOX"
    ],
    "content": "흰 공 $3$개와 검은 공 $7$개를 세 상자 $\\mathrm{A, B, C}$에 남김없이 나누어 넣을 때, 각 상자에 공이 $2$개 이상씩 들어가도록 나누어 넣는 경우의 수는? (단, 같은 색 공끼리는 서로 구별하지 않는다.) [4.6점]",
    "choices": [
      "$129$",
      "$132$",
      "$135$",
      "$138$",
      "$141$"
    ],
    "answer": "③",
    "solution": "전체 분배 방법은 흰 공 ${}_{3}\\mathrm{H}_{3} = \\binom{5}{2} = 10$가지와 검은 공 ${}_{3}\\mathrm{H}_{7} = \\binom{9}{2} = 36$가지의 곱인 $10 \\times 36 = 360$가지이다. 특정 상자(예: $\\mathrm{A}$)에 공이 $1$개 이하 들어가는 경우를 센다.\n\n\n* $0$개일 때: 나머지 두 상자에 흰 공 $3$개, 검은 공 $7$개를 나누는 방법 $4 \\times 8 = 32$가지\n* $1$개일 때: 흰 공 $1$개 넣는 경우 $3 \\times 8 = 24$가지, 검은 공 $1$개 넣는 경우 $4 \\times 7 = 28$가지로 합 $52$가지\n\n\n따라서 한 상자가 조건을 어기는 경우는 $32 + 52 = 84$가지이다. 두 상자(예: $\\mathrm{A, B}$)가 모두 $1$개 이하인 경우는 각 상자에 ($0$개, 흰 $1$개, 검은 $1$개) 중 하나를 넣는 $3^2 = 9$가지이다(세 상자 모두 $1$개 이하일 수는 없다). 포함·배제의 원리에 의해 구하는 경우의 수는\n\n$$360 - \\binom{3}{1} \\cdot 84 + \\binom{3}{2} \\cdot 9 = 360 - 252 + 27 = 135$$\n\n이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "흰 공과 검은 공의 합이 2 이상이라는 결합 제약을 0개·1개 부족 여사건과 포함·배제로 풀어야 하는 고난도 문항이다.",
    "primaryMethod": "전체 분배 3H3×3H7=360에서 1상자 1개 이하(84)와 2상자 1개 이하(9)를 포함·배제의 원리로 보정한다.",
    "decisiveStep": "360 - 3×84 + 3×9 = 135를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "두 종류 물건 분배와 포함·배제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "두 색 공의 총합 하한 조건을 포함·배제 원리로 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "여사건",
      "concept": "중복조합",
      "primaryMethod": "전체 360에서 1상자·2상자 부족 여사건 포함·배제 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_BOUNDED_PARITY_DISTRIBUTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_BOUNDED_PARITY_DISTRIBUTION"
    ],
    "content": "네 명의 학생 $\\mathrm{A, B, C, D}$에게 같은 종류의 공 $12$개를 다음 규칙에 따라 남김없이 나누어 주는 경우의 수는? [4.7점]\n\n\n(가) 각 학생은 $1$개 이상의 공을 받는다. (나) 각 학생이 받는 공의 개수는 $7$ 이하이다. (다) 적어도 한 학생은 짝수 개의 공을 받는다.",
    "choices": [
      "$114$",
      "$118$",
      "$122$",
      "$126$",
      "$130$"
    ],
    "answer": "②",
    "solution": "네 학생이 받는 공의 개수를 $x_1, x_2, x_3, x_4$라 하면 $x_1+x_2+x_3+x_4=12$, $1 \\le x_i \\le 7$이다. 먼저 상한 $7$을 무시한 양의 정수해는 ${}_{4}\\mathrm{H}_{8} = \\binom{11}{3} = 165$가지이다. 이 중 $8$개 이상 받는 학생을 고르는 방법은 $4$가지이다. 그 학생을 첫 번째라 하면 $x_1'=x_1-7 \\ge 1$이므로 $x_1'+x_2+x_3+x_4=5$의 양의 정수해 ${}_{4}\\mathrm{H}_{1} = 4$가지씩, 총 $4 \\times 4 = 16$가지이다(두 명이 동시에 $8$ 이상일 수 없다). 따라서 (가), (나)를 만족하는 경우는 $165 - 16 = 149$가지이다.\n\n\n이제 이 중 네 학생 모두 홀수 개의 공을 받는 여사건을 빼자. $x_i = 2a_i + 1$($0 \\le a_i \\le 3$)로 두면 $a_1+a_2+a_3+a_4=4$이다. 상한 $3$을 무시한 음이 아닌 정수해는 ${}_{4}\\mathrm{H}_{4} = \\binom{7}{3} = 35$가지이고, 어떤 $a_i = 4$인 경우는 $4$가지이므로 모두 홀수인 경우는 $35 - 4 = 31$가지이다.\n\n\n따라서 구하는 경우의 수는 $149 - 31 = 118$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상한(7 이하) 여사건 차감과 적어도 하나 짝수 조건의 모두 홀수(2a+1 치환) 여사건 차감을 2중으로 수행해야 하는 고난도 문항이다.",
    "primaryMethod": "1<=xi<=7 정수해(165-16=149)에서 모두 홀수인 여사건(xi=2ai+1, 35-4=31)을 뺀다.",
    "decisiveStep": "(가),(나) 만족 개수 149에서 모두 홀수(2ai+1 치환) 31을 차감한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "상하한과 홀짝 조건 분배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "상·하한 조건과 적어도 하나 짝수 조건을 2단계 여사건으로 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "여사건",
      "concept": "중복조합",
      "primaryMethod": "상한 7 이하 분배 149에서 모두 홀수 2a+1 치환 여사건 31 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-006"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_VENN_DISJOINT_PARTITION_SUBSETS",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_VENN_DISJOINT_PARTITION_SUBSETS"
    ],
    "content": "<서술형 1> 집합 $U={x\\mid x\\text{는 }10\\text{ 이하의 자연수}}$의 공집합이 아닌 서로 다른 세 부분집합 $A, B, C$가 다음 조건을 만족시킨다.\n\n\n(가) $A\\cap B=\\{5,6\\}$, $(A\\cup B)\\cap C=\\varnothing$ (나) $(A\\cup B\\cup C)^c=\\{1,2,3,4\\}$\n\n\n세 집합 $A, B, C$의 모든 순서쌍 $(A,B,C)$의 개수를 구하는 풀이 과정과 답을 서술하시오. (7점)",
    "choices": [],
    "answer": "$64$",
    "solution": "조건 (가), (나)에 의하여 $1, 2, 3, 4$는 어느 집합에도 속하지 않고, $5, 6$은 $A$와 $B$에만 속한다($C$에는 속하지 않음). 남은 원소 $7, 8, 9, 10$의 $4$개는 모두 $A\\cup B\\cup C$에 속해야 하며, $A\\cap B$와 $(A\\cup B)\\cap C$에는 들어갈 수 없으므로 각 원소는 $A$에만, $B$에만, 또는 $C$에만 속하는 $3$가지 중 하나에 배정된다. 따라서 전체 배정 수는 $3^4 = 81$가지이다.\n\n\n이 중 조건에 어긋나는 경우를 제외한다.\n\n\n1. $C = \\varnothing$인 경우: $7, 8, 9, 10$이 모두 $A$ 또는 $B$에만 들어가므로 $2^4 = 16$가지($A, B$는 이미 $5, 6$을 포함하므로 공집합이 아니다).\n2. $A = B$인 경우: $A, B$가 모두 $5, 6$을 가지므로 $7, 8, 9, 10$이 모두 $C$에 들어가야만 $A=B=\\{5,6\\}$이 된다. 이 경우는 $1$가지이며 $C \\ne \\varnothing$이므로 앞의 경우와 겹치지 않는다. ($A=C$ 또는 $B=C$는 $5, 6$ 때문에 불가능하다.)\n\n\n따라서 구하는 순서쌍 $(A, B, C)$의 개수는 $81 - 16 - 1 = 64$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벤 다이어그램 단독 영역 3곳에 4개 원소를 배정하고 공집합(C=∅)과 집합 상등(A=B) 예외를 빠짐없이 제외해야 하는 서술형 문항이다.",
    "primaryMethod": "남은 원소 7,8,9,10을 A,B,C 단독 영역에 중복순열 3^4=81로 배정한 뒤 C=∅(2^4)과 A=B(1)를 제외한다.",
    "decisiveStep": "C=∅인 16가지와 A=B인 1가지를 배반으로 제외하여 81-16-1=64를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복순열",
      "l4": "부분집합 순서쌍의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "벤 다이어그램 영역 분할 배정 후 공집합·상등 예외 제거"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "skill": "부분집합",
      "concept": "여사건",
      "primaryMethod": "남은 4원소 3영역 배정 3^4에서 C=∅(2^4)과 A=B(1) 차감"
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_REPEATED_ASSIGNMENT",
    "templateKey": "TPL_REPEATED_PERMUTATION_ASSIGNMENT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_COMPOSITE_ORDER_FUNCTION_C4",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_COMPOSITE_ORDER_FUNCTION_C4"
    ],
    "content": "<서술형 2> 집합 $X=\\{1,2,3,4,5\\}$에 대하여 다음 조건을 만족시키는 함수 $f:X\\to X$의 개수를 구하는 풀이 과정과 답을 서술하시오. (7점)\n\n\n(가) $f(f(5))=4$ (나) $f(1)\\le f(3)\\le f(5)$",
    "choices": [],
    "answer": "$65$",
    "solution": "$c = f(5)$라 두고 $c$의 값에 따라 경우를 나눈다. ($a=f(1), b=f(3)$이라 하면 $1 \\le a \\le b \\le c \\le 5$이다.)\n\n\n* $c=1$: $f(1)=4$이어야 하므로 $a \\le 1$과 모순이다. ($0$개)\n* $c=2$: $f(2)=4$이고 $1 \\le a \\le b \\le 2$인 $(a, b)$는 ${}_{2}\\mathrm{H}_{2} = 3$가지, $f(4)$는 $5$가지이므로 $3 \\times 5 = 15$개이다.\n* $c=3$: $f(3)=4$이어야 하므로 $b \\le 3$과 모순이다. ($0$개)\n* $c=4$: $f(4)=4$이고 $1 \\le a \\le b \\le 4$인 $(a, b)$는 ${}_{4}\\mathrm{H}_{2} = \\binom{5}{2} = 10$가지, $f(2)$는 $5$가지이므로 $10 \\times 5 = 50$개이다.\n* $c=5$: $f(5)=5$이면 $f(f(5))=f(5)=5 \\ne 4$이므로 모순이다. ($0$개)\n\n\n따라서 구하는 함수 $f$의 개수는 $15 + 50 = 65$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(f(5))=4와 부등식 f(1)<=f(3)<=f(5)가 충돌하는 c=1,3,5를 모두 가려내고 c=2,4의 함수 개수를 세는 서술형 문항이다.",
    "primaryMethod": "f(5)=c를 1~5로 분류하여 f(c)=4와 f(1)<=f(3)<=c 조건의 모순(c=1,3,5)을 배제하고 c=2, 4를 합산한다.",
    "decisiveStep": "c=1,3,5 모순 제거 후 c=2(15)와 c=4(50)를 합해 65를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "합성함수와 순서 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "f(5)=c별 분류 후 모순 제거 및 중복조합 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "skill": "함수",
      "concept": "합의법칙",
      "primaryMethod": "f(5)=c별 모순(1,3,5) 배제 후 c=2,4 경우 합산"
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_CONSTRAINED_FUNCTION_COUNT"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_FIXED_ELEMENTS_ODD_SUBSET",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_FIXED_ELEMENTS_ODD_SUBSET"
    ],
    "content": "<서술형 3> 집합 $X={x\\mid x\\text{는 }25\\text{ 이하의 자연수}}$의 부분집합 중 두 원소 $2, 3$을 반드시 포함하고 원소의 개수가 홀수인 부분집합의 개수를 $2^a$라고 할 때, 자연수 $a$의 값을 구하는 풀이 과정과 답을 서술하시오. (6점)",
    "choices": [],
    "answer": "$22$",
    "solution": "집합 $X$의 원소 $25$개 중 $2$와 $3$을 반드시 포함하므로, 나머지 $23$개의 원소에서 선택하는 경우를 생각한다. 이미 $2$개의 원소($2, 3$)를 포함하였으므로 전체 부분집합의 원소 개수가 홀수가 되려면 나머지 $23$개에서 홀수 개의 원소를 선택해야 한다. $23$개의 원소 중 홀수 개를 선택하는 부분집합의 개수는 이항계수의 성질에 의하여\n\n$$\\binom{23}{1} + \\binom{23}{3} + \\cdots + \\binom{23}{23} = 2^{23-1} = 2^{22}$$\n\n이다. 따라서 $2^a = 2^{22}$이므로 $a = 22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2개 원소 고정 포함 후 나머지 23개 원소의 홀수 부분집합 개수 2^22를 구하는 기본 서술형 문항이다.",
    "primaryMethod": "2, 3을 고정 포함시킨 뒤 나머지 23개 원소에서 홀수 개를 고르는 이항계수 합 2^(23-1)=2^22를 구한다.",
    "decisiveStep": "나머지 23개에서 홀수 개 선택이 2^(23-1)=2^22임을 적용해 a=22를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수의 성질",
      "l4": "특정 원소 포함 홀수 부분집합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "고정 원소 제외 후 홀수 부분집합 개수를 2^(n-1)로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "이항정리",
      "skill": "부분집합",
      "concept": "이항정리",
      "primaryMethod": "고정 원소 2개 제외 후 23개 홀수 부분집합 2^22 계산"
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_THEOREM",
    "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-010"
  }
];
