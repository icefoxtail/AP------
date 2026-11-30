# 2021 강남여고 고1 1학기 중간 기출 — 문제/해설 독립 SVG 감사 (PLAN_ONLY)

- 정본: `archive/exams/original/high/h1/1mid/21_강남여고_1학기_중간_고1_기출.js`의 현재 `window.questionBank`, **26문항**. 문항별 `standardCourse` **26/26 모두 미정의**. 시기·수학 내용·다른 메타로 교육과정 값을 생성·추정·수정하지 않는다. 원시 PDF는 확보되지 않아 `EVIDENCE_DEBT`.
- 판정: P **REQUIRED_EXISTING 2(q16,q21 PNG)** / EXEMPT 24, S **BENEFICIAL_EXISTING 8(q03,q08,q09,q15,q21,q22,q25,q26 SVG)** / BENEFICIAL_PLAN 1(q16) / EXEMPT 17. BLOCKED 0. `EXEMPT`는 문항별·축별 교육적 불필요를 뜻한다. 신규 그림 완성/학생 게시 완료와 구별한다.

| qid | P 판정·독립 사유 | S 판정·독립 사유 | 수학 재계산 및 현행 자산 대조 |
|---|---|---|---|
| 01 | EXEMPT — 두 합·곱 조건이 수식으로 완결 | EXEMPT — 합의 세제곱 전개만 필요 | `3³−3·2·3=9` → ④ |
| 02 | EXEMPT — 다항식 인수분해 | EXEMPT — `t=x²−x` 치환·곱 전개 | `(x+1)(x−2)(x²−x−1)` → ④ |
| 03 | EXEMPT — 구간과 이차함수 식 명시 | BENEFICIAL_EXISTING — 구간의 꼭짓점/양 끝값 비교를 `q3-solution.svg`로 표시 | `V(1,−3)`, `f(−1)=1`, `f(4)=6`, 합 `3` → ② |
| 04 | EXEMPT — 허근 거듭제곱 계산 | EXEMPT — `ω³=1`, `1+ω+ω²=0`의 반복 | 두 주기의 합 `2(1+ω+ω²)=0` → ① |
| 05 | EXEMPT — 다항식 계수 계산 | EXEMPT — 전개와 동류항 정리 | `2A−2B+C=7x²−7xy` → ⑤ |
| 06 | EXEMPT — 나머지정리 | EXEMPT — 한 점의 값 계산 | `f(2)=16−12+8−2=10` → ③ |
| 07 | EXEMPT — 켤레복소수 연산 | EXEMPT — 실수부 두 배 계산 | `(1+2i)(2−i)²=11+2i`, 켤레와 합 `22` → ⑤ |
| 08 | EXEMPT — 두 교점의 x좌표 합만 물음, 그림 없이 문제 성립 | BENEFICIAL_EXISTING — 교점 `(-1,1),(5,25)`가 보이는 현행 연결 `q8-solution-v2.svg` | `x²=4x+5 ⇒ (x−5)(x+1)=0`, `a+c=4` → ① |
| 09 | EXEMPT — k 미정인 포물선의 정답 범위 선노출 위험 | BENEFICIAL_EXISTING — `q9-solution.svg`의 k=3 예시 및 x축 교점 변화 | `D=4+20k>0 ⇒ k>−1/5` → ② |
| 10 | EXEMPT — 인수·나머지 수식만 필요 | EXEMPT — `x=3` 대입 | `f(3)=3+1=4` → ④ |
| 11 | EXEMPT — 복소수의 주기 | EXEMPT — 거듭제곱 환원 | `(1+i)/(1−i)=i`, 역비 `−i`; `i²⁰²⁰+(−i)²⁰²¹=1−i` → ④ |
| 12 | EXEMPT — 근과 계수 관계 | EXEMPT — 합·곱 대입 | `(3²−2·1)/1=7` → ① |
| 13 | EXEMPT — 다항식 나눗셈 | EXEMPT — 조립제법/긴 나눗셈식으로 충분 | `2x³−x²−8x+16=(x+2)(2x²−5x+2)+12` → ③ |
| 14 | EXEMPT — 치환 인수분해 | EXEMPT — 인수 묶기·정수성 | `t=x²+x`: `(t−2)(t−12)+24=(t−6)(t−8)`, `a+b+c=−7` → ③ |
| 15 | EXEMPT — 매개변수의 허근 여부를 물음 | BENEFICIAL_EXISTING — `q15-solution.svg`의 판별식 양/음 대표값 비교 | `D=13−4k<0`, 최소 자연수 `k=4` → ④ |
| 16 | REQUIRED_EXISTING — 벽면이 빗변인 직각삼각형 구성을 발문 인라인 `q16.png`로 제시, 원본 PNG 유지 | BENEFICIAL_PLAN — 신규 `q16-solution.plan.json`에 `S(a)=20a−a²/2`의 **구간 포물선과 최대점 V(20,200)** 제시, 기존 AM-GM 풀이와 독립적으로 등호 조건 설명 | 직각변 `a+b=40`, `S=ab/2≤200`, 등호 `a=b=20` → ①. 원본 PNG 직접 열람, 직각 표시·벽면 배치 확인 |
| 17 | EXEMPT — 나머지정리 진위 네 항 | EXEMPT — `f(−1)=1,g(−1)=−1` 대입표만 필요 | ㄱ/ㄴ/ㄷ 각각 0, ㄹ 3 → ④ |
| 18 | EXEMPT — 단항식 인수정리 | EXEMPT — 원래 항등식의 인수 비교 | `g=(x+1)(x−1)`, `g(3)=8` → ③ |
| 19 | EXEMPT — 근과 계수의 합·곱 | EXEMPT — 계수 배수 관계 | `r=3p`, `p=9q`, `r/q=27` → ⑤ |
| 20 | EXEMPT — 켤레근 관계를 말로 제공 | EXEMPT — 복소근 곱 3과 이차근 곱 4의 모순 후 실근 계산 | 삼차 다항식 `(x²−2x+3)(x−m)`, `a=−(m+2)` → `m=2` → ① |
| 21 | REQUIRED_EXISTING — 반원에 내접한 직사각형의 위치관계가 발문 인라인 `q21.png`에 필수, 원본 유지 | BENEFICIAL_EXISTING — `q21-solution.svg`에서 `OB=OC=u`, 높이 `v`와 반지름 비교 | `(u+v,3u+v)=(x+y+5,3x+y+9)`, `u=x+2,v=y+3`, 면적 `2(x+2)(y+3)` → ② |
| 22 | EXEMPT — 두 판별식의 명제를 수식으로 판정 | BENEFICIAL_EXISTING — `q22-solution.svg`에 매개변수 a의 두 판별식 경계 비교 | `D_P=8a−4`, `D_Q=8a+4`, ㄱ·ㄴ 참, ㄷ `a=0` 반례 → ① |
| 23 | EXEMPT — 항등식 계수 비교 | EXEMPT — 선형 연립만 필요 | `a+b=5,−2a+b=−1,c=−1`, `(a,b)=(2,3)`, 합 `4` |
| 24 | EXEMPT — 실수부·허수부 판정 | EXEMPT — `z=0` 제외라는 핵심을 대수로 전달 | 실수 `a=1`만, 순허수 `a=3`만(`a=−2`는 z=0), `pq=3` |
| 25 | EXEMPT — 꼭짓점과 x절편 사이 거리로 문제 성립 | BENEFICIAL_EXISTING — `q25-solution.svg`에 대칭축·두 근 `0,4`와 꼭짓점 표시 | `a(x−2)²−1=0`의 두 근이 `0,4` → `a=1/4`, `a+b+c=−3/4` |
| 26 | EXEMPT — 1차 조건을 식으로 주어 문제 성립 | BENEFICIAL_EXISTING — `q26-solution.svg`에서 제한 구간과 꼭짓점·끝점 비교 | `0≤x≤3`, `S=3(x−1)²+6`, 최소 `6`, 최대 `18`, 합 `24` |

## 현행 그림·계약 및 검증 한계

- 문제 인라인 `<img>` **2개**(q16/q21 PNG). 두 파일 **직접 열람**; 문제의 직각·벽·반원·직사각형·O 위치 확인. 학생 보이는 기존 해상도와 장차 개선 여지는 별도 작업에서 다루고 원본을 교체하지 않는다.
- 해설 `solutionImage` 연결 **8개**(q03,q08,q09,q15,q21,q22,q25,q26). 연결된 SVG **8/8 실재·XML 파싱·role/title/desc** 확인. 미연결 `q8-solution.svg`와 실제 연결 `q8-solution-v2.svg`를 혼동하지 않음. 정적 title/desc의 함수식·교점·판별식·기하 관계는 해당 행의 JS/수학과 대조; PNG 픽셀이나 학생 화면 승인으로 확장하지 않음.
- 신규 q16은 해설 축에만 그림을 더하는 PLAN_ONLY. 원래 주어진 것은 두 직각변이 철망의 양 끝을 쓴다는 것과 합 40이며, 넓이 포물선은 **해설 계산값**이므로 문제 축에 연결하지 않는다. `graphPlan.coefficients` `[0,20,−1/2]`, 제한 구간 `[0,40]`, 핵심점 `(20,200)`, 실제 두 축의 단위를 위한 `applicationAxes`와 눈금이 그려지는 필드다. `sourceQuote`는 현행 발문에서 연속 발췌한 **12~40자**. `sourceConditions.mappedTo`는 실제 `graphPlan` 경로, `newVisualInformation`은 최대점·경계를 설명.
- 신규 q16의 정적 수학 의미는 대조하지만 label 배치·실제 drawable glyph·모바일 가독성은 측정하지 않았다. q16 원본 문제 그림에 해설 좌표 `V(20,200)`가 새로 삽입되지 않는다. 실제 엔진 렌더·PNG·Chromium·PC/390px/A4·인쇄·학생 화면·픽셀 parity는 **NOT_RUN**.
