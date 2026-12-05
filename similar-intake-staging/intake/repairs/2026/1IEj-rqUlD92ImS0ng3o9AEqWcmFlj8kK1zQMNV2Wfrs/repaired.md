\`\`\`json:exam  
{"stem": "26\_금당고\_1학기\_중간\_고2\_대수\_유사3", "sourceArchiveFile": "original/high/h2/1mid/26\_금당고\_1학기\_중간\_고2\_대수.js", "examFolder": "1mid", "grade": "고2", "subject": "대수", "curriculum": "2022", "questionCount": 21, "totalScore": 100, "generatedAt": "2026-11-28"}  
\`\`\`  
\#\# Q01  
- 형식: 객관식  
- 배점: 3  
\#\#\# 발문  
\$\\left(\\dfrac{b^5}{a^2}\\right)^3\\times\\left(\\sqrt\[4\]{a^3}\\right)^8\$을 간단히 하면? (단, \$a\>0\$, \$b\\ne 0\$)  
\#\#\# 선지  
① \$a^6\$ ② \$b^8\$ ③ \$a^{12}\$ ④ \$b^{15}\$ ⑤ \$b^{18}\$  
\#\#\# 정답  
④  
\#\#\# 해설  
\$\\begin{aligned}\\left(\\frac{b^5}{a^2}\\right)^3\\times\\left(\\sqrt\[4\]{a^3}\\right)^8 &= \\frac{b^{15}}{a^6}\\times\\left(a^{\\frac{3}{4}}\\right)^8 \\\\&= \\frac{b^{15}}{a^6}\\times a^6 \\\\&= b^{15}\\end{aligned}\$  
따라서 간단히 한 식은 ④이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "거듭제곱근과 지수법칙 계산 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "유리수 지수 변환과 지수법칙 적용으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "1",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-01",  
  "subUnitKey": "H22-A-01-EXPONENT\_LOG",  
  "conceptClusterKey": "H22-A-01-EXPONENT\_LOG",  
  "primaryMethod": "거듭제곱근 \$\\\\sqrt\[4\]{a^3}\$을 유리수 지수 \$a^{\\\\frac{3}{4}}\$로 고친 뒤 지수법칙으로 \$a\$의 거듭제곱을 소거한다.",  
  "decisiveStep": "\$\\\\left(a^{\\\\frac{3}{4}}\\\\right)^8=a^6\$을 계산해 분모의 \$a^6\$과 약분한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "지수",  
    "l3": "지수법칙",  
    "l4": "유리수 지수 계산"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 1,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "지수법칙과 거듭제곱근의 기본 변환을 바로 적용하는 단순 계산 문항이다.",  
  "level": "하",  
  "item4slot": {  
    "format": "식 간단히 하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "식의값",  
          "src": "stem",  
          "quote": "간단히 하면?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "지수법칙",  
          "src": "solution",  
          "quote": "\\\\frac{b^{15}}{a^6}\\\\times a^6=b^{15}"  
        }  
      \],  
      "given": \[  
        {  
          "term": "거듭제곱근",  
          "src": "stem",  
          "quote": "\\\\left(\\\\sqrt\[4\]{a^3}\\\\right)^8"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "양수",  
          "src": "stem",  
          "quote": "a\>0, b\\\\ne 0"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q02  
- 형식: 객관식  
- 배점: 3  
\#\#\# 발문  
\$\\log\_4 10+\\log\_4 8-\\dfrac{1}{\\log\_5 4}\$의 값은?  
\#\#\# 선지  
① \$1\$ ② \$2\$ ③ \$3\$ ④ \$\\log\_4 10\$ ⑤ \$\\log\_4 20\$  
\#\#\# 정답  
②  
\#\#\# 해설  
\$\\begin{aligned}\\log\_4 10 \+ \\log\_4 8 \- \\frac{1}{\\log\_5 4} &= \\log\_4(10\\times 8\) \- \\log\_4 5 \\\\&= \\log\_4 80 \- \\log\_4 5 \\\\&= \\log\_4 \\frac{80}{5} \= \\log\_4 16 \= \\log\_4 4^2 \= 2\\end{aligned}\$  
따라서 구하는 값은 ②이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "로그의 성질과 밑변환을 이용한 계산 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "밑이 \$4\$인 로그로 통일하여 계산하므로 도형이 불필요하다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "2",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-01",  
  "subUnitKey": "H22-A-01-EXPONENT\_LOG",  
  "conceptClusterKey": "H22-A-01-EXPONENT\_LOG",  
  "primaryMethod": "밑변환 공식 \$\\\\frac{1}{\\\\log\_5 4}=\\\\log\_4 5\$로 밑을 \$4\$로 통일한 뒤 로그의 합과 차 성질을 적용한다.",  
  "decisiveStep": "\$\\\\log\_4 80 \- \\\\log\_4 5 \= \\\\log\_4 16 \= 2\$로 계산한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그",  
    "l3": "로그의 성질",  
    "l4": "밑변환"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 1,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "로그의 기본 연산과 역수 밑변환을 한 번에 적용하는 기본 문항이다.",  
  "level": "하",  
  "item4slot": {  
    "format": "단답 계산형",  
    "slots": {  
      "goal": \[  
        {  
          "term": "식의값",  
          "src": "stem",  
          "quote": "값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "밑변환",  
          "src": "solution",  
          "quote": "\\\\frac{1}{\\\\log\_5 4}=\\\\log\_4 5"  
        }  
      \],  
      "given": \[  
        {  
          "term": "로그",  
          "src": "stem",  
          "quote": "\\\\log\_4 10+\\\\log\_4 8-\\\\frac{1}{\\\\log\_5 4}"  
        }  
      \],  
      "condition": \[\]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q03  
- 형식: 객관식  
- 배점: 3  
\#\#\# 발문  
함수 \$y=\\left(\\dfrac{1}{7}\\right)^x\$의 역함수를 \$y=\\log\_a x\$라 하자. \$a\$의 값은?  
\#\#\# 선지  
① \$\\dfrac{1}{49}\$ ② \$\\dfrac{1}{14}\$ ③ \$\\dfrac{1}{7}\$ ④ \$7\$ ⑤ \$49\$  
\#\#\# 정답  
③  
\#\#\# 해설  
\$y=\\left(\\dfrac{1}{7}\\right)^x\$에서 \$x\$와 \$y\$를 서로 바꾸면  
\$\\begin{aligned}x &= \\left(\\frac{1}{7}\\right)^y \\iff y \= \\log\_{\\frac{1}{7}} x\\end{aligned}\$  
따라서 \$a=\\dfrac{1}{7}\$이므로 ③이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "지수함수의 역함수를 구하는 기본 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "변수 교환과 로그 정의로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "3",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-02",  
  "subUnitKey": "H22-A-02-FUNCTION\_INVERSE",  
  "conceptClusterKey": "H22-A-02-FUNCTION\_INVERSE",  
  "primaryMethod": "지수함수 \$y=a^x\$의 역함수가 \$y=\\\\log\_a x\$임을 이용해 밑 \$a=\\\\frac{1}{7}\$을 구한다.",  
  "decisiveStep": "\$x=\\\\left(\\\\frac{1}{7}\\\\right)^y\$를 \$y=\\\\log\_{\\\\frac{1}{7}}x\$로 고친다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그함수",  
    "l3": "역함수",  
    "l4": "지수함수와 로그함수의 관계"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 1,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "지수함수의 역함수가 같은 밑을 갖는 로그함수임을 확인하는 기본 문항이다.",  
  "level": "하",  
  "item4slot": {  
    "format": "미지수 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "값",  
          "src": "stem",  
          "quote": "a의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "역함수",  
          "src": "stem",  
          "quote": "역함수를 y=\\\\log\_a x"  
        }  
      \],  
      "given": \[  
        {  
          "term": "지수함수",  
          "src": "stem",  
          "quote": "y=\\\\left(\\\\frac{1}{7}\\\\right)^x"  
        }  
      \],  
      "condition": \[\]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q04  
- 형식: 객관식  
- 배점: 3.2  
\#\#\# 발문  
\$\\sin\\dfrac{23\\pi}{6}\$의 값으로 올바른 것은?  
\#\#\# 선지  
① \$-\\dfrac{\\sqrt{3}}{2}\$ ② \$-\\dfrac{1}{2}\$ ③ \$\\dfrac{1}{2}\$ ④ \$\\dfrac{\\sqrt{3}}{2}\$ ⑤ \$1\$  
\#\#\# 정답  
②  
\#\#\# 해설  
\$\\begin{aligned}\\sin\\frac{23\\pi}{6} &= \\sin\\left(4\\pi \- \\frac{\\pi}{6}\\right) \= \\sin\\left(-\\frac{\\pi}{6}\\right) \\\\&= \-\\sin\\frac{\\pi}{6} \= \-\\frac{1}{2}\\end{aligned}\$  
따라서 올바른 값은 ②이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "삼각함수 특수각 값 계산 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "주기성과 음각 공식 적용으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "4",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-04",  
  "subUnitKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "conceptClusterKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "primaryMethod": "주기 \$2\\\\pi\$를 이용해 각을 줄이고 \$\\\\sin(-\\\\theta)=-\\\\sin\\\\theta\$로 특수각의 값을 구한다.",  
  "decisiveStep": "\$\\\\sin\\\\left(4\\\\pi-\\\\frac{\\\\pi}{6}\\\\right)=-\\\\sin\\\\frac{\\\\pi}{6}=-\\\\frac{1}{2}\$임을 계산한다.",  
  "rpm": {  
    "majorUnit": "삼각함수",  
    "midUnit": "삼각함수",  
    "l3": "삼각함수의 성질",  
    "l4": "특수각의 삼각함수 값"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 1,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "호도법 각의 사인 값을 바로 계산하는 기본 문항이다.",  
  "level": "하",  
  "item4slot": {  
    "format": "단답 계산형",  
    "slots": {  
      "goal": \[  
        {  
          "term": "식의값",  
          "src": "stem",  
          "quote": "\\\\sin\\\\frac{23\\\\pi}{6}의 값"  
        }  
      \],  
      "method": \[  
        {  
          "term": "삼각함수의성질",  
          "src": "solution",  
          "quote": "\\\\sin\\\\left(4\\\\pi-\\\\frac{\\\\pi}{6}\\\\right)=-\\\\sin\\\\frac{\\\\pi}{6}"  
        }  
      \],  
      "given": \[  
        {  
          "term": "삼각함수",  
          "src": "stem",  
          "quote": "\\\\sin\\\\frac{23\\\\pi}{6}"  
        }  
      \],  
      "condition": \[\]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q05  
- 형식: 객관식  
- 배점: 3.3  
\#\#\# 발문  
\$y=2\\cos 3x-1\$의 치역으로 올바른 것은?  
\#\#\# 선지  
① \$\\{y\\mid \-3\\le y\\le 3\\}\$ ② \$\\{y\\mid \-3\\le y\\le 1\\}\$ ③ \$\\{y\\mid \-1\\le y\\le 1\\}\$ ④ \$\\{y\\mid \-1\\le y\\le 3\\}\$ ⑤ \$\\{y\\mid 0\\le y\\le 2\\}\$  
\#\#\# 정답  
②  
\#\#\# 해설  
모든 실수 \$x\$에 대하여 \$-1\\le \\cos 3x\\le 1\$이므로  
\$\\begin{aligned}-2 \\le 2\\cos 3x &\\le 2 \\\\-3 \\le 2\\cos 3x \- 1 &\\le 1\\end{aligned}\$  
따라서 치역은 \$\\{y\\mid \-3\\le y\\le 1\\}\$이므로 ②이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "코사인함수의 치역을 구하는 기본 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "\$-1\\\\le \\\\cos 3x\\\\le 1\$ 부등식 변형으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "5",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-04",  
  "subUnitKey": "H22-A-04-TRIGONOMETRIC\_FUNCTION",  
  "conceptClusterKey": "H22-A-04-TRIGONOMETRIC\_FUNCTION",  
  "primaryMethod": "\$-1\\\\le \\\\cos 3x\\\\le 1\$의 양변에 \$2\$를 곱하고 \$1\$을 빼서 치역을 구한다.",  
  "decisiveStep": "최솟값 \$-2-1=-3\$, 최댓값 \$2-1=1\$을 계산한다.",  
  "rpm": {  
    "majorUnit": "삼각함수",  
    "midUnit": "삼각함수의 그래프",  
    "l3": "코사인함수의 성질",  
    "l4": "치역"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 1,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "코사인함수의 진폭과 상하 평행이동을 반영해 치역을 구하는 기본 문항이다.",  
  "level": "하",  
  "item4slot": {  
    "format": "치역 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "치역",  
          "src": "stem",  
          "quote": "치역으로 올바른 것은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "부등식의성질",  
          "src": "solution",  
          "quote": "-3\\\\le 2\\\\cos 3x-1\\\\le 1"  
        }  
      \],  
      "given": \[  
        {  
          "term": "삼각함수",  
          "src": "stem",  
          "quote": "y=2\\\\cos 3x-1"  
        }  
      \],  
      "condition": \[\]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q06  
- 형식: 객관식  
- 배점: 3.5  
\#\#\# 발문  
\$1240^\\circ\$의 동경이 나타내는 일반각을 \$360^\\circ\\times n+\\alpha^\\circ\$로 올바르게 나타낸 것은? (단, \$n\$은 정수, \$0^\\circ\\le \\alpha^\\circ\<360^\\circ\$)  
\#\#\# 선지  
① \$360^\\circ\\times n+160^\\circ\$ ② \$360^\\circ\\times n+140^\\circ\$ ③ \$360^\\circ\\times n+180^\\circ\$ ④ \$360^\\circ\\times n+200^\\circ\$ ⑤ \$360^\\circ\\times n+220^\\circ\$  
\#\#\# 정답  
①  
\#\#\# 해설  
\$\\begin{aligned}1240^\\circ &= 360^\\circ\\times 3 \+ 160^\\circ\\end{aligned}\$  
(\$0^\\circ\\le 160^\\circ\<360^\\circ\$)이므로 일반각은 \$360^\\circ\\times n+160^\\circ\$ (\$n\$은 정수)이다. 따라서 ①이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "육십분법 각을 일반각으로 표현하는 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "\$360^\\\\circ\$로 나눈 몫과 나머지 계산으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "6",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-04",  
  "subUnitKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "conceptClusterKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "primaryMethod": "\$1240^\\\\circ\$를 \$360^\\\\circ\$로 나눈 나머지 \$160^\\\\circ\$를 구하여 일반각 \$360^\\\\circ\\\\times n+160^\\\\circ\$로 나타낸다.",  
  "decisiveStep": "\$1240=360\\\\times 3+160\$에서 \$\\\\alpha=160\$을 구한다.",  
  "rpm": {  
    "majorUnit": "삼각함수",  
    "midUnit": "삼각함수",  
    "l3": "일반각",  
    "l4": "일반각의 표현"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 1,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "일반각의 정의에 따라 양의 최소각을 구하는 기본 문항이다.",  
  "level": "하",  
  "item4slot": {  
    "format": "표현 고르기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "일반각",  
          "src": "stem",  
          "quote": "일반각을 360^\\\\circ\\\\times n+\\\\alpha^\\\\circ로"  
        }  
      \],  
      "method": \[  
        {  
          "term": "나머지",  
          "src": "solution",  
          "quote": "360^\\\\circ\\\\times 3+160^\\\\circ"  
        }  
      \],  
      "given": \[  
        {  
          "term": "각",  
          "src": "stem",  
          "quote": "1240^\\\\circ"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "정수",  
          "src": "stem",  
          "quote": "n은 정수"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q07  
- 형식: 객관식  
- 배점: 4  
\#\#\# 발문  
\$n\\ge 2\$인 자연수 \$n\$에 대하여 \$-n^2+8n-12\$의 \$n\$제곱근 중에서 실수인 것의 개수를 \$f(n)\$이라 할 때, \$f(2)+f(3)+f(4)+f(5)+f(6)\$의 값은?  
\#\#\# 선지  
① \$3\$ ② \$4\$ ③ \$5\$ ④ \$6\$ ⑤ \$7\$  
\#\#\# 정답  
④  
\#\#\# 해설  
\$A(n)=-n^2+8n-12=-(n-2)(n-6)\$이라 두자.  
\$\\begin{aligned}n=2 &: \\; A(2)=0 \\text{ (짝수제곱근)} \\implies f(2)=1 \\\\n=3 &: \\; A(3)=3\>0 \\text{ (홀수제곱근)} \\implies f(3)=1 \\\\n=4 &: \\; A(4)=4\>0 \\text{ (짝수제곱근)} \\implies f(4)=2 \\\\n=5 &: \\; A(5)=3\>0 \\text{ (홀수제곱근)} \\implies f(5)=1 \\\\n=6 &: \\; A(6)=0 \\text{ (짝수제곱근)} \\implies f(6)=1\\end{aligned}\$  
따라서 \$f(2)+f(3)+f(4)+f(5)+f(6)=1+1+2+1+1=6\$이므로 ④이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "실수인 \$n\$제곱근의 개수를 판별하는 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "\$n\$의 홀짝과 식의 부호 분류로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "7",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-01",  
  "subUnitKey": "H22-A-01-EXPONENT\_LOG",  
  "conceptClusterKey": "H22-A-01-EXPONENT\_LOG",  
  "primaryMethod": "\$n=2,3,4,5,6\$일 때 \$-n^2+8n-12\$의 부호와 \$n\$의 홀짝에 따라 실수인 \$n\$제곱근의 개수를 합산한다.",  
  "decisiveStep": "\$n=2,6\$일 때 \$0\$의 \$n\$제곱근이 \$1\$개, \$n=4\$일 때 양수의 짝수제곱근이 \$2\$개임을 구분한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "지수",  
    "l3": "거듭제곱근",  
    "l4": "실수인 거듭제곱근의 개수"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 3,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "\$n\$의 홀짝과 이차식의 부호(\$0\$ 포함)를 함께 분류해야 하는 중 난이도 문항이다.",  
  "level": "중",  
  "item4slot": {  
    "format": "함숫값 합 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "합",  
          "src": "stem",  
          "quote": "f(2)+f(3)+f(4)+f(5)+f(6)의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "경우분류",  
          "src": "solution",  
          "quote": "A(2)=0, A(4)=4\>0"  
        }  
      \],  
      "given": \[  
        {  
          "term": "거듭제곱근",  
          "src": "stem",  
          "quote": "-n^2+8n-12의 n제곱근"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "실수",  
          "src": "stem",  
          "quote": "실수인 것의 개수"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q08  
- 형식: 객관식  
- 배점: 4  
\#\#\# 발문  
함수 \$y=4^x\$의 그래프가 오른쪽 그림과 같을 때, 이 그래프 위의 두 점 \$P(a,64)\$, \$Q(2,b)\$에 대하여 \$b-a\$의 값은?  
\#\#\# 선지  
① \$11\$ ② \$12\$ ③ \$13\$ ④ \$14\$ ⑤ \$15\$  
\#\#\# 정답  
③  
\#\#\# 해설  
점 \$P(a,64)\$가 곡선 \$y=4^x\$ 위의 점이므로  
\$\\begin{aligned}4^a &= 64 \= 4^3 \\implies a \= 3\\end{aligned}\$  
점 \$Q(2,b)\$가 곡선 \$y=4^x\$ 위의 점이므로  
\$\\begin{aligned}b &= 4^2 \= 16\\end{aligned}\$  
따라서 \$b-a=16-3=13\$이므로 ③이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "ENGINE\_CAPABILITY\_PENDING",  
    "neededCapability": "지수함수 곡선 y=4^x 및 점선 좌표 보조선(P(a,64), Q(2,b)) 작도 지원",  
    "spec": "제1·2사분면 좌표축 위에 증가하는 지수함수 y=4^x 곡선을 그리고, 점 P(a,64)와 점 Q(2,b)를 표시한 뒤 각 점에서 x축·y축으로 내린 점선 보조선과 좌표 라벨 a, 2, 64, b 및 y절편 (0,1)을 표기한다."  
  },  
  "solutionPlan": {  
    "status": "ENGINE\_CAPABILITY\_PENDING",  
    "neededCapability": "지수함수 곡선 y=4^x 및 점선 좌표 보조선(P(a,64), Q(2,b)) 작도 지원",  
    "spec": "제1·2사분면 좌표축 위에 증가하는 지수함수 y=4^x 곡선을 그리고, 점 P(a,64)와 점 Q(2,b)를 표시한 뒤 각 점에서 x축·y축으로 내린 점선 보조선과 좌표 라벨 a, 2, 64, b 및 y절편 (0,1)을 표기한다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "8",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-02",  
  "subUnitKey": "H22-A-02-EXPONENTIAL\_FUNCTION",  
  "conceptClusterKey": "H22-A-02-EXPONENTIAL\_FUNCTION",  
  "primaryMethod": "지수함수 \$y=4^x\$에 두 점 \$P(a,64), Q(2,b)\$의 좌표를 대입해 \$a, b\$를 구한다.",  
  "decisiveStep": "\$4^a=64\$에서 \$a=3\$, \$b=4^2=16\$을 구한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "지수함수",  
    "l3": "지수함수의 그래프",  
    "l4": "그래프 위의 점"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 2,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "지수함수 그래프 위의 두 점 좌표를 대입하여 차를 구하는 기본\~중 난이도 문항이다.",  
  "level": "하",  
  "item4slot": {  
    "format": "그래프 해석형",  
    "slots": {  
      "goal": \[  
        {  
          "term": "식의값",  
          "src": "stem",  
          "quote": "b-a의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "대입",  
          "src": "solution",  
          "quote": "4^a=64=4^3"  
        }  
      \],  
      "given": \[  
        {  
          "term": "지수함수",  
          "src": "stem",  
          "quote": "함수 y=4^x의 그래프"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "좌표",  
          "src": "stem",  
          "quote": "두 점 P(a,64), Q(2,b)"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q09  
- 형식: 객관식  
- 배점: 4  
\#\#\# 발문  
함수 \$y=\\log\_3(x+a)+b\$의 그래프가 점 \$(7,-1)\$을 지나고 점근선이 직선 \$x=-2\$일 때, \$a+b\$의 값은? (단, \$a,b\$는 상수이다.)  
\#\#\# 선지  
① \$-5\$ ② \$-4\$ ③ \$-3\$ ④ \$-2\$ ⑤ \$-1\$  
\#\#\# 정답  
⑤  
\#\#\# 해설  
함수 \$y=\\log\_3(x+a)+b\$의 점근선은 직선 \$x=-a\$이므로 \$-a=-2\$에서 \$a=2\$이다.  
또 이 그래프가 점 \$(7,-1)\$을 지나므로  
\$\\begin{aligned}-1 &= \\log\_3(7+2) \+ b \= \\log\_3 9 \+ b \= 2 \+ b \\implies b \= \-3\\end{aligned}\$  
따라서 \$a+b=2+(-3)=-1\$이므로 ⑤이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "로그함수의 점근선과 지나는 점을 식으로 대입해 푸는 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "점근선 식과 점 대입으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "9",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-03",  
  "subUnitKey": "H22-A-03-LOGARITHMIC\_FUNCTION",  
  "conceptClusterKey": "H22-A-03-LOGARITHMIC\_FUNCTION",  
  "primaryMethod": "로그함수의 점근선 \$x=-a\$로 \$a\$를 먼저 구한 뒤 점 \$(7,-1)\$을 대입해 \$b\$를 구한다.",  
  "decisiveStep": "\$x=-a=-2\$에서 \$a=2\$를 구하고 \$\\\\log\_3 9=2\$를 대입한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그함수",  
    "l3": "로그함수의 그래프",  
    "l4": "점근선과 평행이동"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 3,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "로그함수의 점근선과 지나는 점을 이용해 상수를 결정하는 중 난이도 문항이다.",  
  "level": "중",  
  "item4slot": {  
    "format": "미지수 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "합",  
          "src": "stem",  
          "quote": "a+b의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "대입",  
          "src": "solution",  
          "quote": "-1=\\\\log\_3(7+2)+b"  
        }  
      \],  
      "given": \[  
        {  
          "term": "로그함수",  
          "src": "stem",  
          "quote": "y=\\\\log\_3(x+a)+b"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "점근선",  
          "src": "stem",  
          "quote": "점근선이 직선 x=-2"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q10  
- 형식: 객관식  
- 배점: 4  
\#\#\# 발문  
\$\\theta\$가 제4사분면의 각이고 \$\\sin\\theta\\cos\\theta=-\\dfrac{1}{5}\$일 때, \$\\sin^4\\theta+\\cos^4\\theta\$의 값은?  
\#\#\# 선지  
① \$\\dfrac{23}{25}\$ ② \$\\dfrac{21}{25}\$ ③ \$\\dfrac{19}{25}\$ ④ \$\\dfrac{17}{25}\$ ⑤ \$\\dfrac{14}{25}\$  
\#\#\# 정답  
①  
\#\#\# 해설  
\$\\sin^2\\theta+\\cos^2\\theta=1\$이므로  
\$\\begin{aligned}\\sin^4\\theta+\\cos^4\\theta &= (\\sin^2\\theta+\\cos^2\\theta)^2 \- 2\\sin^2\\theta\\cos^2\\theta \\\\&= 1^2 \- 2\\left(-\\frac{1}{5}\\right)^2 \\\\&= 1 \- \\frac{2}{25} \= \\frac{23}{25}\\end{aligned}\$  
따라서 구하는 값은 ①이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "삼각함수 항등식과 곱셈공식 변형 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "\$(\\\\sin^2\\\\theta+\\\\cos^2\\\\theta)^2\$ 전개식으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "10",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-04",  
  "subUnitKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "conceptClusterKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "primaryMethod": "\$\\\\sin^4\\\\theta+\\\\cos^4\\\\theta=(\\\\sin^2\\\\theta+\\\\cos^2\\\\theta)^2-2(\\\\sin\\\\theta\\\\cos\\\\theta)^2\$에 주어진 곱을 대입한다.",  
  "decisiveStep": "\$1-2\\\\left(-\\\\frac{1}{5}\\\\right)^2=\\\\frac{23}{25}\$를 계산한다.",  
  "rpm": {  
    "majorUnit": "삼각함수",  
    "midUnit": "삼각함수",  
    "l3": "삼각함수 사이의 관계",  
    "l4": "곱셈공식의 변형"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 3,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "삼각함수 제곱 관계와 곱셈공식 변형을 결합한 중 난이도 문항이다.",  
  "level": "중",  
  "item4slot": {  
    "format": "단답 계산형",  
    "slots": {  
      "goal": \[  
        {  
          "term": "식의값",  
          "src": "stem",  
          "quote": "\\\\sin^4\\\\theta+\\\\cos^4\\\\theta의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "곱셈공식",  
          "src": "solution",  
          "quote": "(\\\\sin^2\\\\theta+\\\\cos^2\\\\theta)^2-2\\\\sin^2\\\\theta\\\\cos^2\\\\theta"  
        }  
      \],  
      "given": \[  
        {  
          "term": "등식",  
          "src": "stem",  
          "quote": "\\\\sin\\\\theta\\\\cos\\\\theta=-\\\\frac{1}{5}"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "부호",  
          "src": "stem",  
          "quote": "\\\\theta가 제4사분면의 각"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q11  
- 형식: 객관식  
- 배점: 4  
\#\#\# 발문  
다음 중 \$\\sin\\theta+\\cos\\theta\>0\$이고 \$\\sin\\theta\\cos\\theta\>0\$을 동시에 만족시키는 각 \$\\theta\$의 크기가 될 수 있는 것은?  
\#\#\# 선지  
① \$\\dfrac{3}{5}\\pi\$ ② \$\\dfrac{4}{5}\\pi\$ ③ \$\\dfrac{6}{5}\\pi\$ ④ \$\\dfrac{8}{5}\\pi\$ ⑤ \$\\dfrac{3}{10}\\pi\$  
\#\#\# 정답  
⑤  
\#\#\# 해설  
\$\\sin\\theta\\cos\\theta\>0\$이므로 \$\\sin\\theta\$와 \$\\cos\\theta\$의 부호가 같다.  
여기에 \$\\sin\\theta+\\cos\\theta\>0\$이므로 \$\\sin\\theta\>0\$, \$\\cos\\theta\>0\$이다.  
따라서 \$\\theta\$는 제1사분면의 각이어야 한다.  
선택지 중 제1사분면의 각은 \$0\<\\dfrac{3}{10}\\pi\<\\dfrac{\\pi}{2}\$인 ⑤이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "삼각함수의 부호로 사분면을 판별하는 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "합과 곱의 부호 조건 해석으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "11",  
  "variationType": "CONDITION",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-04",  
  "subUnitKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "conceptClusterKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "primaryMethod": "합과 곱이 모두 양수이면 두 삼각함수가 모두 양수이므로 제1사분면 각을 고른다.",  
  "decisiveStep": "\$\\\\sin\\\\theta\>0, \\\\cos\\\\theta\>0\$에서 제1사분면임을 판단한다.",  
  "rpm": {  
    "majorUnit": "삼각함수",  
    "midUnit": "삼각함수",  
    "l3": "삼각함수의 부호",  
    "l4": "사분면 판별"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 3,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "삼각함수의 합·곱 부호 조건으로 사분면을 판별하는 중 난이도 문항이다.",  
  "level": "중",  
  "item4slot": {  
    "format": "객관식 선별형",  
    "slots": {  
      "goal": \[  
        {  
          "term": "양수",  
          "src": "solution",  
          "quote": "\\\\theta는 제1사분면의 각"  
        }  
      \],  
      "method": \[  
        {  
          "term": "부호",  
          "src": "solution",  
          "quote": "\\\\sin\\\\theta\>0, \\\\cos\\\\theta\>0"  
        }  
      \],  
      "given": \[  
        {  
          "term": "부등식",  
          "src": "stem",  
          "quote": "\\\\sin\\\\theta+\\\\cos\\\\theta\>0이고 \\\\sin\\\\theta\\\\cos\\\\theta\>0"  
        }  
      \],  
      "condition": \[\]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q12  
- 형식: 객관식  
- 배점: 4  
\#\#\# 발문  
둘레의 길이가 \$36\$으로 일정한 부채꼴의 넓이가 최대가 될 때, 이 부채꼴의 반지름의 길이 \$r\$와 중심각의 크기 \$\\theta\$(호도법)에 대하여 \$r+\\theta\$의 값은?  
\#\#\# 선지  
① \$11\$ ② \$12\$ ③ \$13\$ ④ \$14\$ ⑤ \$15\$  
\#\#\# 정답  
①  
\#\#\# 해설  
부채꼴의 반지름의 길이를 \$r\$, 호의 길이를 \$l\$이라 하면 \$2r+l=36\$에서 \$l=36-2r\$ (\$0\<r\<18\$)이다.  
부채꼴의 넓이를 \$S\$라 하면  
\$\\begin{aligned}S &= \\frac{1}{2}rl \= \\frac{1}{2}r(36-2r) \= \-r^2+18r \= \-(r-9)^2+81\\end{aligned}\$  
따라서 \$r=9\$일 때 넓이 \$S\$는 최대이고, 이때 \$l=36-2\\times 9=18\$이므로  
\$\\begin{aligned}\\theta &= \\frac{l}{r} \= \\frac{18}{9} \= 2\\end{aligned}\$  
그러므로 \$r+\\theta=9+2=11\$이므로 ①이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "부채꼴 둘레 조건에서의 넓이 최댓값 문항으로 발문에 도형이 없다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "이차함수의 완전제곱식 변형으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "12",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-04",  
  "subUnitKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "conceptClusterKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "primaryMethod": "\$2r+l=36\$을 넓이 \$S=\\\\frac{1}{2}rl\$에 대입해 이차함수의 최댓값을 구하고 \$\\\\theta=\\\\frac{l}{r}\$을 계산한다.",  
  "decisiveStep": "\$S=-(r-9)^2+81\$에서 \$r=9\$, \$\\\\theta=2\$를 얻는다.",  
  "rpm": {  
    "majorUnit": "삼각함수",  
    "midUnit": "삼각함수",  
    "l3": "부채꼴의 호의 길이와 넓이",  
    "l4": "넓이의 최댓값"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 3,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "이차함수의 최댓값을 이용해 부채꼴의 최대 넓이 조건을 구하는 중 난이도 문항이다.",  
  "level": "중",  
  "item4slot": {  
    "format": "최대/최소 조건 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "합",  
          "src": "stem",  
          "quote": "r+\\\\theta의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "완전제곱식",  
          "src": "solution",  
          "quote": "-(r-9)^2+81"  
        }  
      \],  
      "given": \[  
        {  
          "term": "부채꼴",  
          "src": "stem",  
          "quote": "둘레의 길이가 36으로 일정한 부채꼴"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "최댓값",  
          "src": "stem",  
          "quote": "넓이가 최대가 될 때"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q13  
- 형식: 객관식  
- 배점: 5  
\#\#\# 발문  
\$\\sqrt\[3\]{\\dfrac{n}{7}}\$, \$\\sqrt\[5\]{\\dfrac{n}{2}}\$이 모두 자연수가 되도록 하는 자연수 \$n\$의 최솟값이 \$n=2^a\\times 7^b\$이다. 이때 \$a+b\$의 값은?  
\#\#\# 선지  
① \$16\$ ② \$17\$ ③ \$18\$ ④ \$19\$ ⑤ \$20\$  
\#\#\# 정답  
①  
\#\#\# 해설  
\$n=2^a\\times 7^b\$ (\$a,b\$는 자연수)이라 하면  
\$\\begin{aligned}\\sqrt\[3\]{\\frac{n}{7}} &= 2^{\\frac{a}{3}}\\times 7^{\\frac{b-1}{3}}, \\quad \\sqrt\[5\]{\\frac{n}{2}} \= 2^{\\frac{a-1}{5}}\\times 7^{\\frac{b}{5}}\\end{aligned}\$  
두 수가 모두 자연수가 되려면  
\$\\begin{aligned}\&a\\text{는 } 3\\text{의 배수이고 } a-1\\text{은 } 5\\text{의 배수} \\implies \\text{최소 } a \= 6 \\\\\&b-1\\text{은 } 3\\text{의 배수이고 } b\\text{는 } 5\\text{의 배수} \\implies \\text{최소 } b \= 10\\end{aligned}\$  
따라서 \$a+b=6+10=16\$이므로 ①이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "거듭제곱근의 자연수 조건을 연립합동식으로 푸는 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "소인수 지수의 배수 조건 비교로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "13",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-01",  
  "subUnitKey": "H22-A-01-EXPONENT\_LOG",  
  "conceptClusterKey": "H22-A-01-EXPONENT\_LOG",  
  "primaryMethod": "소인수 \$2, 7\$의 지수가 각각 세제곱·다섯제곱 배수 조건을 동시에 만족하는 최소 자연수 \$a, b\$를 찾는다.",  
  "decisiveStep": "\$3\\\\mid a,\\\\; 5\\\\mid (a-1)\$에서 최소 \$a=6\$, \$3\\\\mid (b-1),\\\\; 5\\\\mid b\$에서 최소 \$b=10\$을 구한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "지수",  
    "l3": "거듭제곱근",  
    "l4": "자연수 조건"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "두 거듭제곱근이 동시에 자연수가 되도록 하는 지수 연립 조건을 구하는 중상 난이도 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "최솟값 조건 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "합",  
          "src": "stem",  
          "quote": "a+b의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "배수",  
          "src": "solution",  
          "quote": "a는 3의 배수이고 a-1은 5의 배수"  
        }  
      \],  
      "given": \[  
        {  
          "term": "거듭제곱근",  
          "src": "stem",  
          "quote": "\\\\sqrt\[3\]{\\\\frac{n}{7}}, \\\\sqrt\[5\]{\\\\frac{n}{2}}"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "최솟값",  
          "src": "stem",  
          "quote": "자연수 n의 최솟값"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q14  
- 형식: 객관식  
- 배점: 5  
\#\#\# 발문  
자연수 \$a,b\$에 대하여 \$a^5\$이 \$12\$자리의 수이고, \$ab^3\$이 \$16\$자리의 수이다. 이때 \$b\$는 몇 자리의 수인가?  
\#\#\# 선지  
① \$1\$ ② \$2\$ ③ \$3\$ ④ \$4\$ ⑤ \$5\$  
\#\#\# 정답  
⑤  
\#\#\# 해설  
\$a^5\$이 \$12\$자리의 수이므로  
\$\\begin{aligned}11 \\le \\log a^5 \< 12 \\implies \\frac{11}{5} \\le \\log a \< \\frac{12}{5} \\quad (2.2 \\le \\log a \< 2.4)\\end{aligned}\$  
\$ab^3\$이 \$16\$자리의 수이므로  
\$\\begin{aligned}15 \\le \\log a \+ 3\\log b \< 16\\end{aligned}\$  
위 두 부등식에서  
\$\\begin{aligned}15 \- 2.4 \< 3\\log b \< 16 \- 2.2 &\\implies 12.6 \< 3\\log b \< 13.8 \\\\4.2 \< \\log b \< 4.6\\end{aligned}\$  
따라서 \$\\log b\$의 정수부분이 \$4\$이므로 \$b\$는 \$4+1=5\$자리의 수이다. 즉, ⑤이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "상용로그의 자릿수 부등식 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "부등식 사칙연산으로 \$\\\\log b\$의 범위를 구해 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "14",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-01",  
  "subUnitKey": "H22-A-01-EXPONENT\_LOG",  
  "conceptClusterKey": "H22-A-01-EXPONENT\_LOG",  
  "primaryMethod": "자릿수 조건을 상용로그 부등식으로 바꾼 뒤 \$\\\\log a\$를 소거해 \$\\\\log b\$의 정수부분을 구한다.",  
  "decisiveStep": "\$4.2\<\\\\log b\<4.6\$에서 \$\\\\log b\$의 정수부분이 \$4\$로 유일함을 확인한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그",  
    "l3": "상용로그",  
    "l4": "자릿수 판별"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "연립 상용로그 부등식의 차로 미지수의 자릿수를 정밀하게 추정하는 중상 난이도 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "자릿수 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "정수부분",  
          "src": "solution",  
          "quote": "\\\\log b의 정수부분이 4"  
        }  
      \],  
      "method": \[  
        {  
          "term": "상용로그",  
          "src": "solution",  
          "quote": "11\\\\le \\\\log a^5\<12"  
        }  
      \],  
      "given": \[  
        {  
          "term": "자연수",  
          "src": "stem",  
          "quote": "a^5이 12자리의 수이고, ab^3이 16자리의 수"  
        }  
      \],  
      "condition": \[\]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q15  
- 형식: 객관식  
- 배점: 5  
\#\#\# 발문  
\$x\$에 대한 로그부등식 \$\\left(\\log\_3\\dfrac{x}{a}\\right)\\left(\\log\_3\\dfrac{x^4}{a}\\right)+9\\ge 0\$이 모든 양의 실수 \$x\$에 대하여 성립할 때, 양의 실수 \$a\$의 최솟값을 \$m\$이라 하자. 이때 \$m\$의 값은?  
\#\#\# 선지  
① \$\\dfrac{1}{3}\$ ② \$\\dfrac{1}{9}\$ ③ \$\\dfrac{1}{27}\$ ④ \$\\dfrac{1}{81}\$ ⑤ \$\\dfrac{1}{243}\$  
\#\#\# 정답  
④  
\#\#\# 해설  
\$t=\\log\_3 x\$, \$k=\\log\_3 a\$라 하면 \$x\>0\$일 때 \$t\$는 실수 전체의 값을 가진다.  
주어진 부등식은  
\$\\begin{aligned}(t-k)(4t-k)+9 \\ge 0 \\implies 4t^2 \- 5kt \+ k^2 \+ 9 \\ge 0\\end{aligned}\$  
이 이차부등식이 모든 실수 \$t\$에 대하여 성립해야 하므로 판별식 \$D\\le 0\$이어야 한다.  
\$\\begin{aligned}D &= (-5k)^2 \- 4\\cdot 4(k^2+9) \= 9k^2 \- 144 \\le 0 \\\\k^2 &\\le 16 \\implies \-4 \\le k \\le 4\\end{aligned}\$  
즉, \$-4\\le \\log\_3 a\\le 4\$에서 \$\\dfrac{1}{81}\\le a\\le 81\$이므로 최솟값은 \$m=\\dfrac{1}{81}\$이다. 따라서 ④이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "치환 후 이차부등식의 절대부등식 조건을 푸는 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "치환과 판별식 \$D\\\\le 0\$ 계산으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "15",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-03",  
  "subUnitKey": "H22-A-03-LOGARITHMIC\_FUNCTION",  
  "conceptClusterKey": "H22-A-03-LOGARITHMIC\_FUNCTION",  
  "primaryMethod": "\$t=\\\\log\_3 x\$로 치환하여 모든 실수 \$t\$에 대한 이차부등식이 성립하도록 판별식 \$D\\\\le 0\$을 푼다.",  
  "decisiveStep": "\$9k^2-144\\\\le 0\$에서 \$-4\\\\le \\\\log\_3 a\\\\le 4\$를 얻어 최솟값 \$\\\\frac{1}{81}\$을 구한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그함수",  
    "l3": "로그부등식",  
    "l4": "항상 성립하는 부등식"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "로그식의 치환과 이차부등식의 절대부등식 판별식을 결합한 중상 난이도 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "최솟값 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "최솟값",  
          "src": "stem",  
          "quote": "양의 실수 a의 최솟값"  
        }  
      \],  
      "method": \[  
        {  
          "term": "판별식",  
          "src": "solution",  
          "quote": "D=9k^2-144\\\\le 0"  
        }  
      \],  
      "given": \[  
        {  
          "term": "로그부등식",  
          "src": "stem",  
          "quote": "\\\\left(\\\\log\_3\\\\frac{x}{a}\\\\right)\\\\left(\\\\log\_3\\\\frac{x^4}{a}\\\\right)+9\\\\ge 0"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "절대부등식",  
          "src": "stem",  
          "quote": "모든 양의 실수 x에 대하여 성립"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q16  
- 형식: 객관식  
- 배점: 5.2  
\#\#\# 발문  
좌표평면에서 곡선 \$y=\\sqrt{x}\$ (\$x\>0\$) 위의 점 \$P\$에 대하여 동경 \$OP\$가 나타내는 각의 크기를 \$\\theta\$라 하자. \$8\\cos^2\\theta-\\sin^2\\theta=7\$일 때, 점 \$P\$의 \$y\$좌표의 값은? (단, \$O\$는 원점이고, \$x\$축의 양의 방향을 시초선으로 한다.)  
\#\#\# 선지  
① \$\\dfrac{\\sqrt{2}}{4}\$ ② \$\\sqrt{2}\$ ③ \$2\$ ④ \$2\\sqrt{2}\$ ⑤ \$4\$  
\#\#\# 정답  
④  
\#\#\# 해설  
점 \$P\$가 곡선 \$y=\\sqrt{x}\$ (\$x\>0\$) 위에 있으므로 제1사분면의 점이고, \$0\<\\theta\<\\dfrac{\\pi}{2}\$이다.  
\$8\\cos^2\\theta-\\sin^2\\theta=7\$에 \$\\cos^2\\theta=1-\\sin^2\\theta\$를 대입하면  
\$\\begin{aligned}8(1-\\sin^2\\theta) \- \\sin^2\\theta &= 7 \\\\9\\sin^2\\theta &= 1 \\implies \\sin\\theta \= \\frac{1}{3} \\quad (\\sin\\theta\>0)\\end{aligned}\$  
\$\\cos\\theta=\\sqrt{1-\\dfrac{1}{9}}=\\dfrac{2\\sqrt{2}}{3}\$이므로 \$\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}=\\dfrac{1}{2\\sqrt{2}}\$이다.  
점 \$P\$의 좌표를 \$(y^2,y)\$ (\$y\>0\$)라 하면 직선 \$OP\$의 기울기가 \$\\tan\\theta\$이므로  
\$\\begin{aligned}\\frac{y}{y^2} &= \\frac{1}{y} \= \\frac{1}{2\\sqrt{2}} \\implies y \= 2\\sqrt{2}\\end{aligned}\$  
따라서 점 \$P\$의 \$y\$좌표는 ④이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "동경의 기울기와 곡선 방정식을 연립하는 문항으로 발문에 도형이 없다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "삼각함수 방정식에서 \$\\\\tan\\\\theta\$를 구해 점 좌표를 계산하므로 도형이 불필요하다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "16",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-04",  
  "subUnitKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "conceptClusterKey": "H22-A-04-TRIGONOMETRIC\_BASIC",  
  "primaryMethod": "\$8\\\\cos^2\\\\theta-\\\\sin^2\\\\theta=7\$에서 \$\\\\tan\\\\theta\$를 구한 뒤 곡선 위의 점 \$(y^2,y)\$의 기울기 \$\\\\frac{1}{y}\$과 같음을 이용한다.",  
  "decisiveStep": "\$\\\\tan\\\\theta=\\\\frac{1}{2\\\\sqrt{2}}=\\\\frac{y}{y^2}\$에서 \$y=2\\\\sqrt{2}\$를 구한다.",  
  "rpm": {  
    "majorUnit": "삼각함수",  
    "midUnit": "삼각함수",  
    "l3": "삼각함수의 정의",  
    "l4": "동경과 기울기"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "삼각함수 관계식과 무리곡선 위 점의 기울기를 연결하는 중상 난이도 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "좌표 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "좌표",  
          "src": "stem",  
          "quote": "점 P의 y좌표의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "기울기",  
          "src": "solution",  
          "quote": "\\\\frac{y}{y^2}=\\\\frac{1}{2\\\\sqrt{2}}"  
        }  
      \],  
      "given": \[  
        {  
          "term": "등식",  
          "src": "stem",  
          "quote": "8\\\\cos^2\\\\theta-\\\\sin^2\\\\theta=7"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "양수",  
          "src": "solution",  
          "quote": "제1사분면의 점"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q17  
- 형식: 객관식  
- 배점: 5.5  
\#\#\# 발문  
\$2\$ 이상의 자연수 \$m\$에 대하여 집합 \$A\_m\$을 \$A\_m=\\{x\\mid 0\<x\\le 120\\text{이고 }\\log\_m x\\text{는 자연수}\\}\$라 할 때, 다음 중 옳은 것만을 \<보기\>에서 있는 대로 고른 것은?  
\[보기\]  
ㄱ. \$n(A\_3)=4\$  
ㄴ. \$2\$ 이상의 자연수 \$p\$가 \$2\$의 배수이면 \$n(A\_p)\$도 \$2\$의 배수이다.  
ㄷ. \$n(A\_m)=1\$을 만족시키는 모든 자연수 \$m\$의 개수는 \$110\$개이다.  
\#\#\# 선지  
① ㄱ ② ㄴ ③ ㄱ, ㄷ ④ ㄴ, ㄷ ⑤ ㄱ, ㄴ, ㄷ  
\#\#\# 정답  
③  
\#\#\# 해설  
\$\\log\_m x=k\$ (\$k\$는 자연수)라 하면 \$x=m^k\\le 120\$이다.  
\$\\begin{aligned}\\text{ㄱ. } \&m=3\\text{일 때 } 3^1=3,\\; 3^2=9,\\; 3^3=27,\\; 3^4=81 \\le 120 \< 3^5=243\\text{이므로 } n(A\_3)=4\\text{이다. (참)} \\\\\\text{ㄴ. } &\\text{반례: } p=4\\text{일 때 } 4^1=4,\\; 4^2=16,\\; 4^3=64 \\le 120 \< 4^4=256\\text{이므로 } n(A\_4)=3\\text{으로 } 2\\text{의 배수가 아니다. (거짓)} \\\\\\text{ㄷ. } \&n(A\_m)=1 \\iff m^1\\le 120 \< m^2 \\iff 11\\le m\\le 120\\text{이므로 개수는 } 120-11+1=110\\text{이다. (참)}\\end{aligned}\$  
따라서 옳은 것은 ③이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "로그 조건 집합의 원소 개수 합답형 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "거듭제곱 부등식 나열과 반례 제시로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "17",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-01",  
  "subUnitKey": "H22-A-01-LOGARITHMIC\_FUNCTION",  
  "conceptClusterKey": "H22-A-01-LOGARITHMIC\_FUNCTION",  
  "primaryMethod": "\$\\\\log\_m x=k\$를 \$x=m^k\\\\le 120\$으로 번역하여 각 보기의 원소 개수와 반례를 판별한다.",  
  "decisiveStep": "\$n(A\_m)=1 \\\\iff m\\\\le 120 \< m^2\$에서 \$11\\\\le m\\\\le 120\$을 구한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그",  
    "l3": "로그의 정의",  
    "l4": "자연수 조건과 원소의 개수"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "자연수 로그 조건을 거듭제곱 부등식으로 바꾸어 반례와 개수를 판별하는 중상 난이도 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "합답형(ㄱㄴㄷ)",  
    "slots": {  
      "goal": \[  
        {  
          "term": "원소의개수",  
          "src": "stem",  
          "quote": "n(A\_m)=1을 만족시키는 모든 자연수 m의 개수"  
        }  
      \],  
      "method": \[  
        {  
          "term": "반례",  
          "src": "solution",  
          "quote": "반례: p=4일 때"  
        }  
      \],  
      "given": \[  
        {  
          "term": "로그",  
          "src": "stem",  
          "quote": "\\\\log\_m x는 자연수"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "자연수",  
          "src": "stem",  
          "quote": "2 이상의 자연수 m"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q18  
- 형식: 객관식  
- 배점: 5.5  
\#\#\# 발문  
서로 다른 두 함수 \$f(x)=\\log\_5(2x-10)\$, \$g(x)=-\\log\_a(bx+c)\$와 직선 \$l\$이 다음 조건을 만족시킬 때, \$abc\$의 값은? (단, \$a,b,c\$는 상수이다.)  
(가) 두 곡선 \$y=f(x)\$, \$y=g(x)\$의 점근선은 모두 직선 \$l\$이다.  
(나) 실수 \$t\$에 대하여 직선 \$y=t\$가 두 곡선 \$y=f(x)\$, \$y=g(x)\$ 및 직선 \$l\$과 만나는 점을 각각 \$P,Q,R\$라 하면 모든 실수 \$t\$에 대하여 \$\\overline{PR}=\\overline{QR}\$이다.  
\#\#\# 선지  
① \$-20\$ ② \$-12\$ ③ \$-10\$ ④ \$-8\$ ⑤ \$-4\$  
\#\#\# 정답  
⑤  
\#\#\# 해설  
조건 (가)에서 \$f(x)=\\log\_5(2x-10)\$의 점근선이 \$x=5\$이므로 직선 \$l\$은 \$x=5\$이고 \$R(5,t)\$이다.  
조건 (나)에서 \$y=t\$와 \$y=f(x)\$의 교점 \$P(x\_1,t)\$, \$y=g(x)\$의 교점 \$Q(x\_2,t)\$가 \$\\overline{PR}=\\overline{QR}\$를 만족하고 두 함수가 서로 다르므로 \$x\_2=10-x\_1\$이다.  
\$\\begin{aligned}t &= \\log\_5(2x\_1-10) \\implies 2x\_1-10 \= 5^t \\\\x\_1 &= 5 \+ \\frac{1}{2}\\cdot 5^t \\implies x\_2 \= 10 \- x\_1 \= 5 \- \\frac{1}{2}\\cdot 5^t \\\\10 \- 2x\_2 &= 5^t \\implies t \= \\log\_5(-2x\_2+10) \= \-\\log\_{\\frac{1}{5}}(-2x\_2+10)\\end{aligned}\$  
따라서 \$a=\\dfrac{1}{5}\$, \$b=-2\$, \$c=10\$이므로 \$abc=\\dfrac{1}{5}\\times(-2)\\times 10=-4\$이다. 즉, ⑤이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "로그함수의 대칭성과 점근선을 식으로 분석하는 문항으로 발문에 도형이 없다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "수직선 \$x=5\$에 대한 대칭 관계식 \$x\_2=10-x\_1\$로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "18",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-03",  
  "subUnitKey": "H22-A-03-LOGARITHMIC\_FUNCTION",  
  "conceptClusterKey": "H22-A-03-LOGARITHMIC\_FUNCTION",  
  "primaryMethod": "조건 (가)로 점근선 \$x=5\$를 구하고 조건 (나)의 \$x=5\$ 대칭 관계 \$x\_2=10-x\_1\$로 \$g(x)\$의 식을 역산한다.",  
  "decisiveStep": "\$f(10-x)=-\\\\log\_{\\\\frac{1}{5}}(-2x+10)\$으로 변형해 \$a,b,c\$를 구한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그함수",  
    "l3": "로그함수의 대칭",  
    "l4": "점근선과 대칭성"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "점근선과 선분 길이 등식 조건을 직선 \$x=5\$ 대칭으로 해석하는 중상 난이도 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "조건 해석형",  
    "slots": {  
      "goal": \[  
        {  
          "term": "곱",  
          "src": "stem",  
          "quote": "abc의 값은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "대칭이동",  
          "src": "solution",  
          "quote": "x\_2=10-x\_1"  
        }  
      \],  
      "given": \[  
        {  
          "term": "로그함수",  
          "src": "stem",  
          "quote": "f(x)=\\\\log\_5(2x-10)"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "점근선",  
          "src": "stem",  
          "quote": "점근선은 모두 직선 l"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q19  
- 형식: 객관식  
- 배점: 5.8  
\#\#\# 발문  
함수 \$f(x)=\|x-k\|-3\$ (\$k\$는 실수)와 양의 실수 \$a\$ (\$a\\ne 1\$)에 대하여 함수 \$g(x)\$를  
\$g(x)=\\begin{cases}a^{-f(x)} & (f(x)\<0)\\\\ a^{f(x)} & (f(x)\\ge 0)\\end{cases}\$  
이라 하자. 함수 \$y=g(x)\$의 그래프와 직선 \$y=27\$의 교점의 개수가 \$3\$이고 \$g(2)=27\$일 때, 모든 \$k\$의 값의 합은?  
\#\#\# 선지  
① \$-6\$ ② \$0\$ ③ \$6\$ ④ \$10\$ ⑤ \$12\$  
\#\#\# 정답  
③  
\#\#\# 해설  
\$g(x)=a^{\|f(x)\|}\$이다. \$0\<a\<1\$이면 \$\|f(x)\|\\ge 0\$에서 \$a^{\|f(x)\|}\\le 1\<27\$이므로 교점이 없다. 따라서 \$a\>1\$이다.  
\$a^{\|f(x)\|}=27 \\iff \|f(x)\|=\\log\_a 27\$ (\$\>0\$).  
그런데 \$f(x)=\|x-k\|-3\$의 최솟값이 \$x=k\$에서 \$-3\$이므로, \$\|f(x)\|=c\$ (\$c\>0\$)의 실근 개수는 \$c=3\$일 때만 \$3\$개(\$x=k, k-6, k+6\$)이다.  
\$\\begin{aligned}\\log\_a 27 &= 3 \\implies a^3 \= 27 \\implies a \= 3\\end{aligned}\$  
\$g(2)=27\$이므로 \$2\\in\\{k, k-6, k+6\\}\$에서 \$k=2\$, \$k=8\$, \$k=-4\$이다.  
따라서 모든 \$k\$의 값의 합은 \$2+8+(-4)=6\$이므로 ③이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "절댓값 지수함수의 방정식 실근 개수 문항으로 발문에 도형이 없다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "\$g(x)=a^{\|f(x)\|}\$ 변환과 \$\|f(x)\|=3\$의 실근 3개 조건 해석으로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "19",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-02",  
  "subUnitKey": "H22-A-02-EXPONENTIAL\_FUNCTION",  
  "conceptClusterKey": "H22-A-02-EXPONENTIAL\_FUNCTION",  
  "primaryMethod": "\$g(x)=a^{\|f(x)\|}\$로 통합한 뒤 \$\|f(x)\|=\\\\log\_a 27\$의 실근이 \$3\$개가 되려면 \$\\\\log\_a 27=3\$이어야 함을 이용한다.",  
  "decisiveStep": "\$f(x)=\|x-k\|-3\$에서 \$\|f(x)\|=c\$의 근이 \$3\$개인 경우는 \$c=3\$뿐임을 파악한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "지수함수",  
    "l3": "지수함수의 그래프",  
    "l4": "절댓값 함수와 교점의 개수"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "절댓값 지수함수의 교점 개수 조건에서 밑 \$a\$와 \$k\$의 후보를 연쇄적으로 결정하는 중상 난이도 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "합 구하기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "합",  
          "src": "stem",  
          "quote": "모든 k의 값의 합은?"  
        }  
      \],  
      "method": \[  
        {  
          "term": "절댓값",  
          "src": "solution",  
          "quote": "g(x)=a^{\|f(x)\|}"  
        }  
      \],  
      "given": \[  
        {  
          "term": "지수함수",  
          "src": "stem",  
          "quote": "y=g(x)의 그래프와 직선 y=27"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "실수",  
          "src": "stem",  
          "quote": "k는 실수"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q20  
- 형식: 서답형  
- 배점: 8  
\#\#\# 발문  
\$45\$ 이하의 두 자연수 \$a,b\$에 대하여 \$\\dfrac{1}{\\log\_{a+1}8}+\\dfrac{2}{\\log\_{b+1}64}\$의 값이 자연수가 되도록 하는 \$a,b\$의 모든 순서쌍 \$(a,b)\$의 개수를 구하는 과정을 서술하시오.  
\#\#\# 정답  
9  
\#\#\# 해설  
밑변환 공식에 의하여  
\$\\begin{aligned}\\frac{1}{\\log\_{a+1}8} \+ \\frac{2}{\\log\_{b+1}64} &= \\log\_8(a+1) \+ \\frac{2}{2}\\log\_8(b+1) \\\\&= \\log\_8\\{(a+1)(b+1)\\}\\end{aligned}\$  
이 값이 자연수 \$m\$이 되려면 \$(a+1)(b+1)=8^m\$이어야 한다. 또한 \$1\\le a,b\\le 45\$에서 \$2\\le a+1\\le 46\$, \$2\\le b+1\\le 46\$이다.  
\$\\begin{aligned}m=1 &: \\; (a+1)(b+1)=8 \\implies (2,4),\\; (4,2) \\quad (2\\text{개}) \\\\m=2 &: \\; (a+1)(b+1)=64 \\implies (2,32),\\; (4,16),\\; (8,8),\\; (16,4),\\; (32,2) \\quad (5\\text{개}) \\\\m=3 &: \\; (a+1)(b+1)=512 \\implies (16,32),\\; (32,16) \\quad (2\\text{개}) \\\\m\\ge 4 &: \\; 8^m\\ge 4096 \> 46^2=2116 \\quad (0\\text{개})\\end{aligned}\$  
따라서 구하는 순서쌍 \$(a,b)\$의 개수는 \$2+5+2=9\$이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "로그 식의 자연수 조건과 순서쌍 개수 문항으로 도형이 불필요하다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "밑변환 후 \$(a+1)(b+1)=8^m\$의 약수 순서쌍 분류로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "20",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-01",  
  "subUnitKey": "H22-A-01-EXPONENT\_LOG",  
  "conceptClusterKey": "H22-A-01-EXPONENT\_LOG",  
  "primaryMethod": "밑변환으로 식을 \$\\\\log\_8\\\\{(a+1)(b+1)\\\\}\$로 합친 뒤 \$8^m\$의 범위 내 순서쌍을 \$m\$별로 센다.",  
  "decisiveStep": "\$2\\\\le a+1, b+1\\\\le 46\$ 범위에서 \$8^1, 8^2, 8^3\$의 약수 순서쌍을 빠짐없이 구한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "로그",  
    "l3": "로그의 성질",  
    "l4": "순서쌍의 개수"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "밑변환 후 부정방정식 \$(a+1)(b+1)=8^m\$의 해를 범위 제한 아래 세는 중상 난이도 서술형 문항이다.",  
  "level": "중상",  
  "item4slot": {  
    "format": "개수 세기",  
    "slots": {  
      "goal": \[  
        {  
          "term": "원소의개수",  
          "src": "stem",  
          "quote": "모든 순서쌍 (a,b)의 개수"  
        }  
      \],  
      "method": \[  
        {  
          "term": "밑변환",  
          "src": "solution",  
          "quote": "\\\\log\_8(a+1)+\\\\log\_8(b+1)"  
        }  
      \],  
      "given": \[  
        {  
          "term": "로그",  
          "src": "stem",  
          "quote": "\\\\frac{1}{\\\\log\_{a+1}8}+\\\\frac{2}{\\\\log\_{b+1}64}"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "자연수",  
          "src": "stem",  
          "quote": "45 이하의 두 자연수 a,b"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
\#\# Q21  
- 형식: 서답형  
- 배점: 12  
\#\#\# 발문  
자연수 \$k\$에 대하여 두 함수 \$f(x)=3^x\$, \$g(x)=2\\times 9^x+\\left(\\dfrac{1}{3}\\right)^k\$이 있다. 실수 \$t\$에 대하여 직선 \$x=t\$가 두 곡선 \$y=f(x)\$, \$y=g(x)\$와 만나는 점을 각각 \$A,B\$라 하자. 두 점 \$A,B\$ 사이의 거리가 \$\\dfrac{8}{27}\$이 되도록 하는 실수 \$t\$의 개수가 \$2\$이고 이 두 실수의 합을 \$p\$라 할 때, \$k+\\left(\\dfrac{1}{3}\\right)^p\$의 값을 구하는 과정을 서술하시오.  
\#\#\# 정답  
55  
\#\#\# 해설  
\$u=3^t\$ (\$u\>0\$)이라 하면 \$\\overline{AB}=\|g(t)-f(t)\|=\\left\|2u^2-u+3^{-k}\\right\|=\\dfrac{8}{27}\$이다.  
\$h(u)=2u^2-u+3^{-k}=2\\left(u-\\dfrac{1}{4}\\right)^2+3^{-k}-\\dfrac{1}{8}\$이라 두자.  
자연수 \$k\\ge 1\$에 대하여 \$3^{-k}-\\dfrac{1}{8}\\ge \-\\dfrac{1}{8}\>-\\dfrac{8}{27}\$이므로 \$h(u)=-\\dfrac{8}{27}\$은 실근을 갖지 않는다.  
따라서 \$h(u)=\\dfrac{8}{27}\$, 즉 \$2u^2-u+3^{-k}-\\dfrac{8}{27}=0\$이 서로 다른 두 양의 실근 \$u\_1, u\_2\>0\$을 가져야 한다.  
두 근의 합은 \$\\dfrac{1}{2}\>0\$이고, 두 근의 곱이 양수여야 하므로  
\$\\begin{aligned}\\frac{1}{2}\\left(3^{-k}-\\frac{8}{27}\\right) \> 0 \\implies 3^{-k} \> \\frac{8}{27}\\end{aligned}\$  
\$k\\ge 1\$인 자연수 중 이를 만족하는 값은 \$k=1\$뿐이다. (\$k=1\$일 때 판별식 \$D=1-8\\left(\\frac{1}{3}-\\frac{8}{27}\\right)=\\frac{19}{27}\>0\$으로 조건을 만족한다.)  
이때 이차방정식 \$2u^2-u+\\dfrac{1}{27}=0\$의 두 근 \$3^{t\_1}, 3^{t\_2}\$의 곱은  
\$\\begin{aligned}3^{t\_1}\\cdot 3^{t\_2} &= 3^{t\_1+t\_2} \= 3^p \= \\frac{1}{54} \\implies \\left(\\frac{1}{3}\\right)^p \= 54\\end{aligned}\$  
따라서 \$k+\\left(\\dfrac{1}{3}\\right)^p=1+54=55\$이다.

\`\`\`json:plan  
{  
  "questionPlan": {  
    "status": "EXEMPT",  
    "reason": "두 지수함수 사이의 거리와 실근 개수 조건 문항으로 발문에 도형이 없다."  
  },  
  "solutionPlan": {  
    "status": "EXEMPT",  
    "reason": "\$u=3^t\>0\$ 치환 후 이차함수의 최솟값과 근과 계수의 관계로 풀이가 완결된다."  
  }  
}  
\`\`\`

\`\`\`json:meta  
{  
  "sourceQid": "21",  
  "variationType": "NUMERIC",  
  "standardCourse": "대수",  
  "courseKey": "대수",  
  "curriculum": "2022",  
  "standardUnitKey": "H22-A-02",  
  "subUnitKey": "H22-A-02-EXPONENTIAL\_FUNCTION",  
  "conceptClusterKey": "H22-A-02-EXPONENTIAL\_FUNCTION",  
  "primaryMethod": "\$u=3^t\>0\$으로 치환해 \$\|2u^2-u+3^{-k}\|=\\\\frac{8}{27}\$이 두 양근을 갖기 위한 자연수 \$k\$를 정하고 근과 계수의 관계를 쓴다.",  
  "decisiveStep": "\$3^{-k}\>\\\\frac{8}{27}\$에서 \$k=1\$이 유일함을 보이고 \$3^p=u\_1 u\_2=\\\\frac{1}{54}\$을 구한다.",  
  "rpm": {  
    "majorUnit": "지수함수와 로그함수",  
    "midUnit": "지수함수",  
    "l3": "지수함수의 그래프",  
    "l4": "두 곡선 사이의 거리와 근과 계수의 관계"  
  },  
  "ptTplCandidate": {  
    "problemTypeKey": null,  
    "templateKey": null,  
    "why": "high2-math1-algebra.json에서 별도 PT/TPL 키가 매핑되어 있지 않음"  
  },  
  "crossConceptKeys": \[\],  
  "conditionKeys": \[\],  
  "integrationPattern": "NONE",  
  "difficultyBucket": 4,  
  "difficultyConfidence": "high",  
  "difficultyBoundaryFlag": "NONE",  
  "difficultyReason": "절댓값 지수방정식의 양근 개수 조건으로 \$k\$를 유일 결정하고 근과 계수의 관계를 적용하는 중상 난이도 서술형 문항이다.",  
  "level": "상",  
  "item4slot": {  
    "format": "서술형 종합",  
    "slots": {  
      "goal": \[  
        {  
          "term": "식의값",  
          "src": "stem",  
          "quote": "k+\\\\left(\\\\frac{1}{3}\\\\right)^p의 값"  
        }  
      \],  
      "method": \[  
        {  
          "term": "근과계수의관계",  
          "src": "solution",  
          "quote": "3^{t\_1}\\\\cdot 3^{t\_2}=3^p=\\\\frac{1}{54}"  
        }  
      \],  
      "given": \[  
        {  
          "term": "지수함수",  
          "src": "stem",  
          "quote": "f(x)=3^x, g(x)=2\\\\times 9^x+\\\\left(\\\\frac{1}{3}\\\\right)^k"  
        }  
      \],  
      "condition": \[  
        {  
          "term": "자연수",  
          "src": "stem",  
          "quote": "자연수 k에 대하여"  
        }  
      \]  
    },  
    "steps": \[\]  
  },  
  "hold": ""  
}  
\`\`\`  
