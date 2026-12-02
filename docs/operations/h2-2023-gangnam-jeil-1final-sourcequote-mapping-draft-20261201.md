# 고2 2023 강남여고·제일고 1학기 기말 수학I 유사 — PLAN_ONLY 원문 인용·조건 매핑 재감사 (2026-12-01)

## 실행 범위 및 확정 기준

- `main` 원격 관측 SHA: `b68abe3ad25401e42ce6111a4f404c76950dac43`; 작업 브랜치 `plan/h2-2023-gangnam-jeil-1final-quote-mappedto-20261201`. 원격 GitHub 파일 API로만 조회·수정했다. 이 실행 환경에는 저장소 Git checkout이 없으며, 과거 거절된 체크아웃 복원은 재시도·우회하지 않았다.
- 정확한 JS: `archive/exams/similar/high/h2/1final/23_강남여고_1학기_기말_고2_수학I_유사.js` (Git blob `b8dffd331a962acf71df0425c8a42ad1c440bb39`) 및 `archive/exams/similar/high/h2/1final/23_제일고_1학기_기말_고2_수학I_유사.js` (Git blob `b4bf1bde95aac9b7402a97c47c37288be5a51a38`). 전자 25문항/50 P·S축, 후자 23문항/46 P·S축: **48문항/96축**. 두 JS 각각 id 1..25, id 1..23, content·answer·solution 전부 존재. 2015 수학I 유사 현행 JS를 우선했다.
- 열린 PR **198건**의 제목·본문과 실제 변경 파일 확인: **197/198건, 4,080경로(고유 3,898)**, 정확한 두 stem 경로 직접 충돌 **0**. #956의 변경 파일 조회는 GitHub 422 `diff_not_available`이므로 **EVIDENCE_DEBT / OPEN**; 완전 무충돌 판정이 아니다.
- 공식 production의 기존 `VISUAL_AUDIT.md` 2개와 **실제 JSON plan 14개**(강남7·제일7), 현행 JS 48개를 대조했다. 기존 BENEFICIAL 14·EXEMPT 82·REQUIRED 0 판정은 아래 P/S별 이유와 문항 내용에 부합한다. 신규 제작 plan **0개**; EXEMPT placeholder도 만들지 않았다.

## 전 문항 P/S 독립축 재대조 — 강남여고 25문항

아래 두 축별 원판정의 근거를 현행 JS 발문·정답·풀이와 다시 읽어 확인했다. 기존 운영 감사의 설명을 재사용했으며, 이 표를 모두 새로 독립 증명·렌더했다고 주장하지 않는다. 마지막 열은 해설 수치와 원문 조건을 대조한 수학 체크 요약이다.

| qid | 문제 P: 판단·이유·plan | 해설 S: 판단·이유·plan | 수학 재확인 / OPEN |
| --- | --- | --- | --- |
| q01 | **EXEMPT** — 두 유한합과 계수 4,3이 수식에 명시; plan 없음 | **EXEMPT** — 합의 선형성으로 50 산출; plan 없음  50 |
| q02 | **EXEMPT** — 초항 1/27과 공비 3이 수식에 명시; plan 없음 | **EXEMPT** — 지수법칙으로 a₆=9; plan 없음  9 |
| q03 | **EXEMPT** — 제4·7항으로 공차를 결정; plan 없음 | **EXEMPT** — 공차 4를 계산해 a₁₂=45; plan 없음  45 |
| q04 | **EXEMPT** — Sₙ=2ⁿ−5의 식만으로 충분; plan 없음 | **EXEMPT** — S₅−S₄=16 계산; plan 없음  16 |
| q05 | **EXEMPT** — 3배 제곱합의 범위·항이 완전 명시; plan 없음 | **EXEMPT** — 제곱합 공식으로 165; plan 없음  165 |
| q06 | **BENEFICIAL** — a=BC=8, c=AB=15와 sin(A+C)=1/5를 한 가능한 삼각형에 배치; `q06-problem.plan.json` | **EXEMPT** — sin(A+C)=sin B와 면적 공식으로 12; plan 없음  면적 12 |
| q07 | **EXEMPT** — 초항 23·공차 −3, 음수 조건으로 충분; plan 없음 | **EXEMPT** — 26−3n<0의 첫 자연수 9; plan 없음  첫 음수항 n=9 |
| q08 | **EXEMPT** — 외접원 반지름 10·둘레 36은 문자로 완결; plan 없음 | **EXEMPT** — 사인법칙을 세 변에 합산하여 9/5; plan 없음  사인합 9/5 |
| q09 | **EXEMPT** — 등차·등비 조건 자체는 문자로 완전하지만 상호 모순; 그림으로 교정 불가; plan 없음 | **EXEMPT** — 자연수 해가 없고 인수분해가 잘못됨. 아래 CONTENT_CONFLICT_SOURCE에 반례 기록; plan 없음  **CONTENT_CONFLICT_SOURCE — 자연수해 없음** |
| q10 | **EXEMPT** — S₅=55, S₉=153이 수식에 명시; plan 없음 | **EXEMPT** — a₃=11,a₅=17,d=3,a₈=26; plan 없음  a₈=26 |
| q11 | **EXEMPT** — 삼각형 AB=6, A=95°, B=40°를 문자로 완전 제공; plan 없음 | **EXEMPT** — C=45°와 사인법칙으로 R=3√2; plan 없음  R=3√2 |
| q12 | **EXEMPT** — 등비 a₄=15, a₂a₃=45를 문자로 제시; plan 없음 | **EXEMPT** — a₁=3, r³=5에서 a₇=75; plan 없음  a₇=75 |
| q13 | **EXEMPT** — 초항·분기별 점화식·n≤25가 모두 명시; plan 없음 | **EXEMPT** — 주기 4의 n=4,8,...,24가 6개; plan 없음  n≤25에 6개 |
| q14 | **EXEMPT** — 초항 2·공차 2·합 범위가 문자로 명시; plan 없음 | **EXEMPT** — Sₖ=k(k+1)과 망원합 14/15; plan 없음  14/15 |
| q15 | **EXEMPT** — 두 중첩 유한합을 수식으로 지정; plan 없음 | **EXEMPT** — 내부합 k, n=19; plan 없음  n=19 |
| q16 | **EXEMPT** — b≠c와 삼각함수·변 정의가 글로 완결; plan 없음 | **EXEMPT** — 코사인법칙으로 a²=b²+c², A=π/2; plan 없음  ∠A=90° |
| q17 | **EXEMPT** — 일반항 −4cos(nπ)와 합 상한을 명시; plan 없음 | **EXEMPT** — 홀수항 모두 4이므로 m=12; plan 없음  m=12 |
| q18 | **EXEMPT** — 귀납법 텍스트 빈칸 가·나·다가 완전 제시; plan 없음 | **EXEMPT** — f(2)=1/9, g(3)=13, h(12)=1/13에서 1/9; plan 없음  귀납 빈칸으로 1/9 |
| q19 | **EXEMPT** — 두 인물의 복리 조건·월초·근삿값 모두 제시; plan 없음 | **EXEMPT** — 5,030,000−4,824,000=206,000원; plan 없음  복리 차 206000원 |
| q20 | **BENEFICIAL** — 단위 정사각형 격자와 A₀..Aₙ, 수직 높이2가 삼각형의 구조를 명확히 함; `q20-problem.plan.json` | **EXEMPT** — Sₙ=n으로 연립하여 a=2, b=−4, 2a+b=0; plan 없음  Sₙ=n, 2a+b=0 |
| q21 | **BENEFICIAL** — 외접원 O·현 BC·거리 OM=2와 A각·양변비의 배치가 유익; `q21-problem.plan.json` | **BENEFICIAL** — 반지름 R=6, 현 BC=8√2, 높이 관계를 실제 선분으로 표시; `q21-solution.plan.json`  R=6, 넓이 256√2/9 |
| q22 | **EXEMPT** — 실수 2,a,b 등비와 두 로그가 수식에 명시; plan 없음 | **EXEMPT** — a=4,b=8로 a+b=12; plan 없음  a+b=12 |
| q23 | **BENEFICIAL** — AB=4, AC=8, A=120°와 각이등분선 AD를 표시; `q23-problem.plan.json` | **BENEFICIAL** — 두 60° 부분삼각형의 넓이 분할과 AD=8/3을 실제 선분에 표기; `q23-solution.plan.json`  넓이 8√3, AD=8/3 |
| q24 | **EXEMPT** — 등차항·근호 유한합 조건으로 충분; plan 없음 | **EXEMPT** — 유리화한 망원합에서 n=18; plan 없음  n=18 |
| q25 | **EXEMPT** — 사인비 8:7:5와 반각 식이 수식으로 명시; plan 없음 | **BENEFICIAL** — 사인법칙으로 얻은 변의 비 8:7:5를 대표 삼각형에 표시; `q25-solution.plan.json`  p=2 |

**강남여고:** 문제 25/25, 해설 25/25. BENEFICIAL 7, EXEMPT 43. q09의 수학적 모순은 그림으로 해결할 수 없고 **CONTENT_CONFLICT_SOURCE**로 계속 OPEN이다.

## 전 문항 P/S 독립축 재대조 — 제일고 23문항

| qid | 문제 P: 판단·이유·plan | 해설 S: 판단·이유·plan | 수학 재확인 |
| --- | --- | --- | --- |
| 01 | **EXEMPT** — 삼각방정식 cos x=1/2가 구간과 함께 완전 지정 | **EXEMPT** — 해 두 각을 빼는 연산만으로 완료 | x=π/3,5π/3; β−α=4π/3(②) |
| 02 | **EXEMPT** — 변 BC와 두 각이 문장으로 충분히 주어짐 | **BENEFICIAL** — 사인법칙의 대응변·대응각 위치를 삼각형에 표시하면 도움 → `q02-solution.plan.json` | AC=6 sin45°/sin60°=2√6(④) |
| 03 | **EXEMPT** — 제곱합의 전개식만 문제 조건 | **EXEMPT** — 계수별 합을 대입하면 바로 종료 | 9+6·4+9·10=123(①) |
| 04 | **EXEMPT** — 등차중항·등비중항이 수치 관계로 충분 | **EXEMPT** — 두 연립방정식의 인수분해만 수행 | a=−8,b=4,ab=−32(③) |
| 05 | **EXEMPT** — 사분면과 tan 값이 텍스트에 명시됨 | **EXEMPT** — 각 변환식을 적용하고 cosθ만 부호 판단 | cosθ=−12/13, 계산값−12(⑤) |
| 06 | **EXEMPT** — 사인비가 세 변의 비를 직접 제시 | **BENEFICIAL** — 한 각이 둔각인 실제 삼각형에서 코사인법칙 대변 관계를 보여 줌 → `q06-solution.plan.json` | BC:CA:AB=2√3:3:1,cosA=−1/3(②) |
| 07 | **EXEMPT** — 한 주기 내 cos의 두 해만 고르면 충분 | **EXEMPT** — 해의 합을 분수로 정리하면 충분 | x=2π/3,π; p=3,q=5,p+q=8(④) |
| 08 | **EXEMPT** — 원뿔·모선·한 바퀴 경로는 텍스트로 전부 규정 | **BENEFICIAL** — 90° 전개도에서 B와 C를 잇는 직선이 최단경로임을 도식화 → `q08-solution.plan.json` | 중심각=(2π·3)/12=π/2,AC=5,CB=7,2m+n=17(①) |
| 09 | **EXEMPT** — 주기와 점근선 최솟값이 대수적으로 주어짐 | **BENEFICIAL** — 탄젠트 그래프의 주기와 첫 양의 점근선·평가 지점 위치가 유익 → `q09-solution.plan.json` | a=2,b=π/4,tan(π/6)=√3/3(③) |
| 10 | **BENEFICIAL** — 원·현·호·BD:CD를 동시에 읽어야 하므로 내접 배치와 넓이 영역의 강조가 유익 → `q10-problem.plan.json` | **BENEFICIAL** — BD와 CD의 길이 및 ∠BDC를 연결하는 해설 도형이 유익 → `q10-solution.plan.json` | R=4,BC=2√7,BD=2√14,CD=√14,cosD=3/4,S=7√7/2,4S²=343(⑤) |
| 11 | **EXEMPT** — 수열 제4항과 합만 수식으로 제시 | **EXEMPT** — 공차와 합 공식의 연립 계산으로 완료 | a₁=9,d=3,a₆=24(②) |
| 12 | **EXEMPT** — 1+⋯+n의 역수꼴만 주어짐 | **EXEMPT** — 부분분수 망원합을 식으로 정확히 표현 가능 | ∑₁ⁿ6/[k(k+1)]=6n/(n+1)(④) |
| 13 | **EXEMPT** — 등비수열 지수 관계만 제시 | **EXEMPT** — 로그의 지수법칙으로 산출 | a₆=2^(32/5),5log₂a₆=32(①) |
| 14 | **EXEMPT** — 이중합의 선형성만 묻는 조건 | **EXEMPT** — 두 유한합을 5배 하는 수식으로 충분 | 5(62−45)=85(③) |
| 15 | **EXEMPT** — 2ᵏaₖ의 부분합 등식으로 완결 | **EXEMPT** — 인접 부분합 차이로 a₁=5, n≥2에서 5/2 | 5+14·5/2=40(⑤) |
| 16 | **EXEMPT** — 복리 적립 주기·금액·기간이 문장으로 명확 | **EXEMPT** — 등비급수의 첫항과 공비 산술로 충분 | 80·1.05·(1.63−1)/0.05=1058.4→1058(②) |
| 17 | **EXEMPT** — 귀납법 빈칸 문장과 부등식만 사용 | **EXEMPT** — (가)=2ᵏ−1,(나)=(k+1)² 대입으로 충분 | f(6)/g(6)=63/49=9/7(④) |
| 18 | **EXEMPT** — 2n/2n+1 점화식 자체가 정확 | **EXEMPT** — 이진 인덱스 블록 합을 대수로 누적 | a₁=3;∑₁³¹aₙ=3(1+3+9+27+81)=363(①) |
| 19 | **EXEMPT** — 두 등비수열 정의가 모두 식으로 주어짐 | **EXEMPT** — T₂²=T₁T₃ 연립으로 공비 결정 | r=1/2,p=−48,a₇=−3/8,pa₇=18(③) |
| 20 | **EXEMPT** — 절댓값 사인식의 주기·범위를 직접 구하는 발문 | **BENEFICIAL** — 절댓값 사인의 접힌 꼭짓점과 반주기를 곡선으로 보여 주면 도움 → `q20-solution.plan.json` | 주기π/3, 최대2, 최소−2(서술형) |
| 21 | **EXEMPT** — 등비수열 두 부분합이 수치로 주어짐 | **EXEMPT** — r⁴=3에서 합을 식으로 연산 | S₁₆=5(1+3+9+27)=200 |
| 22 | **EXEMPT** — 등차수열의 제k항은 ka로 직접 지정됨 | **EXEMPT** — 유리화 후 연쇄 소거만 필요 | (√25−√1)/√a=4/√a=2√5/5→a=20 |
| 23 | **EXEMPT** — 등차·등비수열 정수성 및 부호 조건이 대수적 | **EXEMPT** — m의 후보를 소거한 뒤 절댓값 합 계산 | m=−3,b₄=−2,k=6,a₇=−5,b₇=54,합49 |

**제일고:** 문제 23/23, 해설 23/23. BENEFICIAL 7, EXEMPT 39. 두 시험지 합계 P 48/48, S 48/48 = 96/96.

## 독립 수학·정적 필드 검산

- 이번 실행에서 기존 문항 풀이를 읽어 핵심 연산을 점검했고, 기존 plan 14개가 가리키는 핵심 수치 관계를 **독립 수치식 14개/14개 확인**했다(별도 수치 계산): 강남 q06 면적12, q20 S₃=3, q21 R=6 및 면적 256√2/9, q23 면적 8√3 및 AD=8/3, q25 cos A=1/7; 제일 q02 AC=2√6, q06 cos A=−1/3, q08 √(12²+5²)=13, q09 tan(π/6)=√3/3, q10 cos D=3/4 및 4S²=343, q20 주기 π/3. 나머지 34문항은 기존 표의 풀이식·답과 현행 JS를 대조했다. **수학 전수 독립 프로그램 검산 PASS로 확대 주장하지 않음**.
- **강남 q09 명확한 반례:** 등차에서 b=2a+3, 등비에서 ab=36 → 2a²+3a−36=0, 판별식 297은 제곱수 아님. 원문 해설의 `(2a+9)(a−4)`는 다른 식 2a²+a−36을 인수분해한 것. 답 a=4,b=11이면 ab=44≠36. 원본 JS·답·해설은 이번 작업 범위 밖이라 손대지 않음.
- 기존 공식 plan 14개 JSON 자체는 조회·파싱 완료. 도형·그래프 수치 및 표시 필드를 메타 변경 전후 깊은 객체 비교해 **14/14 불변**. 문제축에 풀이로 얻는 좌표·수치 라벨 추가 없음.
- **정적 DRAWN_FEATURE_PARITY 재평가:** 11 FULL / 3 PARTIAL(강남 q06-P, q21-P, q21-S). q06-P의 `sin(A+C)=1/5`은 caption/설명에는 있지만 `planeMarks`의 각도 표식으로는 나타나지 않는다. q21 P/S의 `cos A=1/3`, `sin B:sin C=2:3`도 각도 A 문자 또는 caption·접근성 설명만으로 남아 있어 수치/비율에 대응하는 실제 표식은 검토 필요. 두 후보의 기존 감사에 적힌 14/14 PASS와 **판단 차이**를 명시하고, 공식 렌더 전에는 FULL 승격하지 않는다. 기존 그리기 필드를 무검증 변경하지 않았다.
- **의미 역할 REVIEW:** 제일 q02-S(AC=2√6), q08-S(AC=5), q10-S(BD·CD·각D), q06-S(사인법칙에서 유도된 세 변비)의 일부 `planeMarks` 라벨이 `factRole:GIVEN`으로 지정되어 도출/대표 수치 역할과 맞지 않을 여지가 있다. 현재 그림 표기값 자체는 수학적으로 맞지만, factRole의 후속 공식 검사·교정 검토를 OPEN으로 남긴다.

## 공식 plan 인용·매핑 보완 14건

- 기존 14개 모두 `sourceQuote` 부재, `sourceConditions[0].mappedTo`가 실제 필드가 아닌 `PRESERVED_ARCHIVE_BANK`였다. 현행 JS `content`에서 **12~40자 정확한 연속 문자열**을 인용하고, 기존 실제 필드 경로 배열로 교체. `newVisualInformation` 및 caption/accessibilityDescription 원문은 유지했다.
- 변경 전후 JSON 파싱, quote의 원문 포함 여부와 길이, `mappedTo`의 실제 경로 존재, `sourceQuote`·`sourceConditions[0].mappedTo` 제거 후 나머지 JSON 객체 동일성은 **14/14 사전 정적 PASS**.

| 공식 plan | 정확한 sourceQuote | 실제 mappedTo 경로 | 독립 정적 패리티 |
| --- | --- | --- | --- |
| 강남 q06-problem.plan.json | 삼각형 $ABC$에서 $a = 8$, $c = 15$ | `mathPlan.nodes`, `displaySegments`, `planeMarks.expressionLabels` | PARTIAL (조건 표식 누락 검토) |
| 강남 q20-problem.plan.json | 격자 간격이 $1$인 정사각형 격자에서 | `mathPlan.nodes`, `displaySegments`, `planeMarks.equalLengths`, `planeMarks.expressionLabels` | FULL |
| 강남 q21-problem.plan.json | 외접원의 중심과 직선 $BC$ 사이의 거리가 $2$ | `mathPlan.nodes`, `displayCircles`, `displaySegments`, `planeMarks.expressionLabels`, `rightAngles` | PARTIAL (조건 표식 누락 검토) |
| 강남 q21-solution.plan.json | 외접원의 중심과 직선 $BC$ 사이의 거리가 $2$ | `mathPlan.nodes`, `displayCircles`, `displaySegments`, `planeMarks.expressionLabels`, `rightAngles` | PARTIAL (조건 표식 누락 검토) |
| 강남 q23-problem.plan.json | $\overline{AB} = 4$ | `mathPlan.nodes`, `displaySegments`, `planeMarks.angles`, `planeMarks.expressionLabels` | FULL |
| 강남 q23-solution.plan.json | $\overline{AB} = 4$ | `mathPlan.nodes`, `displaySegments`, `planeMarks.angles`, `planeMarks.expressionLabels` | FULL |
| 강남 q25-solution.plan.json | 상수 $p$의 값을 구하시오. | `mathPlan.nodes`, `displaySegments`, `planeMarks.expressionLabels` | FULL |
| 제일 q02-solution.plan.json | $\angle A = 60^\circ$ | `mathPlan.nodes`, `displaySegments`, `planeMarks.angles`, `planeMarks.expressionLabels` | FULL / factRole REVIEW |
| 제일 q06-solution.plan.json | = 2\sqrt{3} : 3 : 1$이 성립할 때 | `mathPlan.nodes`, `displaySegments`, `planeMarks.expressionLabels` | FULL / factRole REVIEW |
| 제일 q08-solution.plan.json | 모선의 길이가 $12$인 원뿔의 꼭짓점을 | `mathPlan.nodes`, `displaySegments`, `planeMarks.arcs`, `planeMarks.angles`, `planeMarks.expressionLabels` | FULL / factRole REVIEW |
| 제일 q09-solution.plan.json | 함수 $f(x) = \tan(ax + b)$ | `graphPlan.function`, `graphPlan.coefficients`, `graphPlan.phasePi`, `graphPlan.axisTickValues` | FULL |
| 제일 q10-problem.plan.json | 반지름의 길이가 $4$인 원에 내접하고 | `mathPlan.nodes`, `displayCircles`, `displaySegments`, `planeMarks.expressionLabels`, `planeMarks.regions` | FULL |
| 제일 q10-solution.plan.json | 반지름의 길이가 $4$인 원에 내접하고 | `mathPlan.nodes`, `displayCircles`, `displaySegments`, `planeMarks.expressionLabels`, `planeMarks.regions` | FULL / factRole REVIEW |
| 제일 q20-solution.plan.json | 함수 $y = 4\|\sin 3x\| - 2$의 주기 | `graphPlan.function`, `graphPlan.coefficients`, `graphPlan.absolute`, `graphPlan.axisTickValues` | FULL |

## 원격 반영 후 파일 무결성 확인

- 브랜치 원격 재조회: 수정 plan 14개와 신규 운영 감사서 1개, **파일 내용 exact 15/15 MATCH**. 각 Git blob SHA도 조회해 확인했다.
- GitHub compare 기준 변경 경로 **정확히 15개**(기존 plan 14, 감사서 1), 그 외 JS·SVG/PNG·엔진·WIP 변경 0. 비교 상태 `ahead`, 15 커밋, 0 behind. 이 비교는 정규 로컬 `git diff --check` 및 `--cached --check`의 대체가 아니다.

## 보존·검증 경계

| 항목 | 현 실행 판정 |
| --- | --- |
| 원격 plan 14개의 JSON.parse·quote 정확성·mappedTo 존재·렌더 데이터 불변 | **사전 정적 PASS 14/14** 및 원격 exact readback 15/15 PASS |
| 공식 `ops/claude-batch/plan-lint.cjs` shallow/full | **ENV_BLOCKED / NOT_RUN** — 인증된 Git checkout 없음 |
| Node 비렌더 회귀 테스트·공식 독립 엔진 관측 | **NOT_RUN** — checkout 없음 |
| 정규 `git diff --check`, `git diff --cached --check` | **NOT_RUN** — Git checkout 없음; 원격 파일 비교는 대체 불가 |
| 실제 SVG·PNG 렌더, Chromium·복구, 학생 화면/390px/A4·인쇄·배포 | **NOT_RUN (사용자 금지)** |
| GitHub Draft → ready/병합 및 main SHA | **NOT_RUN** — lint/diff/패리티 미완료, Draft 보류 |

기존의 ENGINE_CAPABILITY_PENDING/CONTENT_CONFLICT_SOURCE/OPEN, #956 예외, #4031 매산 q04-S·제일 q20-S의 정적 PARTIAL 두 건, 타 작업·미병합 Draft·로컬 WIP `187664c8e02873fb3b4b71792d36e54eb7c41b4c`를 변경 없이 보존한다. JS·SVG/PNG·엔진·화면·레거시 plan 및 타 PR를 수정하지 않았다.

### 보존 중인 Draft

| PR | 관측 HEAD | 상태 | 이 실행 |
| --- | --- | --- | --- |
| [#4016](https://github.com/icefoxtail/AP------/pull/4016) | `b414cf24903e4f43a04a2661d19a1e888a2bb15c` | Draft / 보호 | 공식 lint·비렌더·git diff 이 실행에서 NOT_RUN |
| [#4021](https://github.com/icefoxtail/AP------/pull/4021) | `ed099a14fce8b8801b2072471e70e2c72fb4838a` | Draft / 보호 | 공식 lint·비렌더·git diff 이 실행에서 NOT_RUN |
| [#4027](https://github.com/icefoxtail/AP------/pull/4027) | `8a66fbbbca7e8ebe58400687662ef13e5e8897b1` | Draft / 보호 | 공식 lint·비렌더·git diff 이 실행에서 NOT_RUN |
| [#4031](https://github.com/icefoxtail/AP------/pull/4031) | `7cd9c88caef4ebb52d5c61e198b5d6212ec15593` | Draft / 보호 | 공식 lint·비렌더·git diff 이 실행에서 NOT_RUN |

### 다음 적격 후보 (착수 전 fresh 검증 필수)

1. `archive/exams/similar/high/h2/1final/23_금당고_1학기_기말_고2_수학I_유사.js` — 실제 JS 존재, 기존 공식 production plan 16개.
2. `archive/exams/similar/high/h2/1final/23_복성고_1학기_기말_고2_수학I_유사.js` — 실제 JS 존재, 기존 공식 production plan 8개.

두 후보 모두 작업 전 새 main·열린 PR **실제 파일**·현행 감사/원문·sourceQuote/mappedTo를 재조회해야 한다. #956은 그대로 EVIDENCE_DEBT로 남겨야 한다.

## 2026-12-01 후속 — 각·변 표식 실질 보완 (PLAN_ONLY)

- 원격 main 관측 `6c963d6f49e9aabd1573ebe49976ee3865f864be`; 현행 강남여고 유사 JS blob `b8dffd331a962acf71df0425c8a42ad1c440bb39`. 이 PR의 원본 JS·엔진·SVG/PNG·연결·학생 화면·인쇄·배포는 수정하거나 실행하지 않았다.
- q06-P `q06-problem.plan.json`: 원문의 `sin(A+C)=1/5` 대상 각 A, C를 별도 `planeMarks.angles` 호로 지정. 현재 B 예각 한 대표 배치만 유지해 다른 가능한 B의 경우를 배제하지 않음. q06 수학 검산: BA=15, BC=8, sin B=1/5, 넓이=12(이 값은 문제 그림의 라벨에 넣지 않음). 같은 sin B의 둔각 배치도 수학상 존재함.
- q21-P `q21-problem.plan.json`: 각 B, C 호 추가로 원문의 sin B:sin C 대상 각을 실제 도형에 지정. 문제축에 t·해설 수치 추가 없음. q21-S `q21-solution.plan.json`: B/C 호와 해설의 CA:AB=2:3에 대응하는 CA=2t, AB=3t의 실재 변 라벨 추가. 독립 검산: cos A=1/3, OM=2, 외접원 R=6, BC=8√2, CA/AB=2/3; 문항 답 265는 문제축 라벨에 노출하지 않음.
- 세 plan의 원격 UTF-8 내용 readback **3/3 EXACT MATCH**: q06-P `9281428852808a641b3b0b058dfacd6df5678d56`, q21-P `bd25ba4b62084670a3efe9c11fb7f515f91081ea`, q21-S `034f8675763912306c259810b51f0cab0c4361e1`.
- 세 plan JSON.parse **3/3**, 현행 발문의 연속 `sourceQuote` **3/3**(29/28/28자), `mappedTo` 실재 필드 **16/16**, 각 호의 3점 존재·표시 및 새 변 라벨의 ownerSegment 존재 **PASS**. 독립 수치 검산 PASS.
- 단, 원문의 수치 조건 `sin(A+C)=1/5`와 `cos A=1/3`은 여전히 표식 자체에 숫자 수식으로 직접 결합되지 않았고 q06의 모든 삼각형 경우를 별도 패널로 비교하지 않았다. 따라서 정적 **FULL을 주장하지 않고 q06-P·q21-P/S 3축 PARTIAL/OPEN 유지**. 공식 lint 또는 실제 SVG 관측으로 해소를 확인한 상태가 아니다.
- 승인된 현재 작업용 Git 체크아웃은 없음. 읽기 전용으로 발견한 과거 체크아웃은 `main=a38e737a48ea99a76ff915efb4ca12c7fce28a73`이며 origin/main 대비 현저히 오래되고 해당 경로 AUTHOR_GUIDE.md·plan-lint.cjs가 없음. 이전 거절된 복원은 시도하지 않았다.
- **공식 shallow/full lint, 관련 비렌더 테스트, 현행 엔진 관측, 정규 `git diff --check`/`git diff --cached --check` = NOT_RUN (현행 Git 객체·공식 의존 체크아웃 부재)**. 렌더·복구·SVG/PNG 생성·JS 연결·학생 화면·인쇄·배포 = NOT_RUN (사용자 금지). 필수 조건 미충족으로 Draft 유지, Ready/병합/main post-merge SHA = NOT_RUN.
- 기존 #956 `EVIDENCE_DEBT`, 강남 q09 `CONTENT_CONFLICT_SOURCE`, 기타 `ENGINE_CAPABILITY_PENDING` 및 #4031 q04-S PARTIAL, 타 Draft·WIP·OPEN 보존.

---

### 2026-12-01 후속 의미역할 정정 — 좌표·표시 수치 불변(실제 렌더 미검증)

- 제일고 **q02-S**: 사인법칙으로 산출된 AC=2√6 길이 라벨 `lAC`의 `factRole`을 `GIVEN` → `DERIVED_INTERMEDIATE`로 교정했다. BC=6과 A/B각은 원문 GIVEN 유지.
- 제일고 **q06-S**: 사인법칙으로 전환한 대표 변 길이 비율 `lAB=1`, `lAC=3`, `lBC=2√3`의 3개 역할을 `DERIVED_INTERMEDIATE`로 교정했다. 발문에서 주어진 것은 세 각의 **사인비**이며 변 길이 자체가 아니다.
- 제일고 **q08-S**: 피타고라스 정리로 구한 `lAC=5`만 `DERIVED_INTERMEDIATE`로 교정했다. 원문 최단거리 13, 모선 12는 GIVEN, CB=7은 기존 파생 역할을 유지.
- 제일고 **q10-S**: 코사인법칙으로 구한 `lBD=2√14`, `lCD=√14`과 각 `aD`의 3개 역할을 `DERIVED_INTERMEDIATE`로 교정했다. 원문 BC=2√7, 반지름 4는 GIVEN 유지. 기존 수치 각 라벨은 변경하지 않았다.
- 이상 **4 plan / 8 factRole**만 변경했다. 좌표·기하 구성·표시 수치·caption·sourceQuote·mappedTo·newVisualInformation 및 원본 JS/이미지/엔진 무변경. 변경 전후 JSON 파싱, 역할 대상 8개, 나머지 깊은 객체 동일성 **정적 PASS**. 해당 PR의 현행 14 plan에 대해 sourceQuote 발문 포함 및 12~40자 **14/14**, mappedTo 실제 필드 **61/61**, 새 그림 설명 **14/14**를 독립 정적 확인했다.
- 강남 q06-P·q21-P/S의 **STATIC_PARTIAL 3 및 q09 CONTENT_CONFLICT_SOURCE** 그대로 OPEN. 관련 공식 shallow/full lint·비렌더·정규 Git diff·렌더는 현행 허용된 작업환경 객체/의존성 부족으로 **NOT_RUN**; 이전 PASS를 이번 수정의 PASS로 재사용하지 않는다. **Draft 유지**, Ready·병합·main SHA **NOT_RUN**.

---

### 2026-12-01 추가 실사용 표식·두 경우 보완 (HEAD 2041d96935d944933b1860e292442e9d246cfc4f)

- **강남 q06-P**: 단일 예각 대표 도형을 공식 `composite-panels-v1`의 평면도형 세로 2패널로 교체. A=(15,0), B=(0,0), C=(±16√6/5,8/5)를 각각 배치하여 B가 예각/둔각인 **양 경우**를 모두 보여 준다. 두 패널에서 BA=15, BC=8, sin(A+C)=sin B=1/5가 동일하게 성립. 수치식 원문 `sin(A+C)=1/5`는 `planeMarks.textLabels`의 `labelKind:TEXT`로 점 A 부근에 표시. `TEXT`는 현재 AUTHOR_GUIDE 3-10의 함수식 MATH 제한을 지키기 위한 선택이다. 문제축에는 넓이 12·답 인덱스를 적지 않았다.
- **강남 q21-P/S**: 각각 원문 `cos A=1/3`을 A 부근, `sin B:sin C=2:3`을 B 부근의 `planeMarks.textLabels`에 `TEXT` 형식으로 직접 연결했다. P축에는 R=6, BC=8√2, t, 정답 265를 추가하지 않았다. S축의 기존 파생 길이 표식 R=6·BC=8√2·CA=2t·AB=3t는 유지했다.
- 현행 `AUTHOR_GUIDE.md`의 3-8/3-10/3-16: 두 평면 패널, 자유 텍스트 라벨의 `at`·`labelKind`, 최상위 `caption`·`sourceQuote`·`sourceConditions` 구조를 대조. 공식 골든 `ops/golden/item149colstackplane/plan.json`의 패널 내부 필드와 구조를 대조했다.
- 독립 산술: q06 두 경우 각각 BA=15, BC=8, sinB=0.2, 넓이=12; q21 CA/AB=2/3, cosA=1/3, OM=2. 작성 직전 JSON 직렬화·원문 sourceQuote 포함·mappedTo 실존·P축 CONCLUSION 미삽입 검사는 **사전 정적 PASS 3/3**.
- **DRAWN_FEATURE_PARITY=STATIC_PARTIAL 3축 유지**: 수치 조건이 실제 표시 필드에 배정되었으나 TEXT 타이포그래피·배치 충돌/패널 크기·엔진 출력에 대한 공식 확인이 없다. FULL/학생 시각품질 PASS로 승격하지 않는다. 필요하면 공식 lint 결과에 따라 TEXT 라벨 위치/앵커·패널 크기 등을 **plan만** 보정한다.
- 원격 변경은 위 production plan 3개와 본 운영 감사서뿐이다. 공식 shallow/full lint, 비렌더 테스트, 현행 `git diff --check`/`git diff --cached --check`, 실제 SVG 관측 **NOT_RUN** — 인증된 현행 비-sparse 작업 체크아웃 및 공식 테스트 의존성 부재. GitHub PR patch/비교는 정규 Git diff·공식 검사의 대체가 아니다.
- 최신 CI 관측(수정 전 HEAD a96c2f41): SVG Engine Tests pending, CI queued, Shared Meta success, Archive2 Runtime Guard failure(공통 `Verify the closed problem UI evidence contract` 단계). 새 HEAD의 CI는 재확인 필요. #956 EVIDENCE_DEBT, 강남 q09 CONTENT_CONFLICT_SOURCE, #4031 q04-S ENGINE_CAPABILITY_PENDING, 기타 Draft/OPEN/WIP 보존.
- 엔진 개발·수정, 렌더/복구, SVG·PNG 생성·JS 연결, 학생 화면·인쇄·배포 **NOT_RUN(사용자 금지)**. 필수 검사와 실제 정적 패리티 미완료이므로 Draft 유지·병합 NOT_RUN.


## 2026-12-01 현행 공식 plan-lint 후속 실행 및 q06-P 교정

- 기존 #4036 HEAD `9a00c47ee01d924390d183f21f812919e17c6137`에서 plan 14개, #4031 HEAD `ec442d9e1ef092a930ca5a2df291dd865362bba9`에서 10개, #4042 HEAD `2ee04976d6ae4acfa34b6e9fbdd666beeda26833`에서 24개를 각각 원격 UTF-8 파일 API로 다시 읽어 JSON.parse **48/48** 확인했다.
- 기존의 다른 미커밋 작업이 있는 체크아웃은 **읽기 전용**으로 사용했다. 그 체크아웃과 #4036·#4031 HEAD의 Geometry Equation production 및 claude-batch 실행기(계획 JSON 제외), completion-contract.json **646/646 Git blob SHA 동일**. #4042의 공식 `plan-lint.cjs`, `AUTHOR_GUIDE.md`, `phase2.mjs`, `completion-contract.json` blob도 각각 동일했다. 재클론·거절된 부분 체크아웃 복원·네트워크 Git fetch는 하지 않았다.
- 그 공식 `plan-lint.cjs`의 공개 `createLinter` API에 각 HEAD의 JSON을 **메모리 입력**으로 전달해 shallow와 full을 별도로 실행했다. 처음에는 **shallow 47/48 PASS, 1 FAIL**: 강남 q06-P 둔각 패널의 `ANGLE_ARC_TOO_SMALL:angleA`. 이 결함을 감추지 않고 원인인 실제 각 `∠A≈4.007454°`(공식 5° 미만 거절)을 독립 좌표계산으로 확인했다.
- q06-P 둔각 패널의 미지원 `angleA` 각호 하나만 제외하고, 꼭짓점 A·C와 식 `sin(A+C)=1/5`, BA=15·BC=8 및 예각/둔각 두 패널은 보존했다. 해당 plan 교정 커밋 `d6ceab43354dab74b8f5ced0a79850470b0725a4`; 이후 수정 후보 포함 **shallow 48/48 OK, full 48/48 OK, FAIL 0, SKIP 0**. 산출 SVG/PNG는 만들지 않았다. 이는 정규 파일 경로 CLI가 아니라 동일 공식 검사기 API의 메모리 입력 실행으로 구분한다.
- 6개 실제 유사 JS 내용을 기준으로 `sourceQuote` **48/48**(12~40자 정확 일치), `sourceConditions[].mappedTo` 실재 경로 **216/216**, 문제축 `DERIVED_CONCLUSION` **0**을 따로 확인했다. 강남 q06 양 패널의 BA=15, BC=8, sin B=1/5 및 면적 12를 독립 계산했고 q21의 OA=OB=OC=6, OM=2, cos A=1/3, AB:AC=3:2를 별도 확인했다. 정적 필드 검증은 실제 출력물의 배치/화소 관측을 대체하지 않는다.
- 관련 비렌더 Node 테스트는 이번 읽기 전용 체크아웃의 `tests/` 파일 집합이 없어 **NOT_RUN**. #4042의 과거 82/82 PASS 이력과 구분한다. 원래 `git diff --check base HEAD`는 #4036에서 누락 blob `5281e0fd8d70cd54bbb52c1a3b4078a3b2aabe9a`, #4031에서 `b8888a3d467b9eb603ca9b254cc848f858720317`로 종료 코드 128. #4042 HEAD는 로컬 객체 자체가 없어 **NOT_RUN / OBJECT_MISSING**. `git diff --cached --check`도 대상 Draft 인덱스 부재로 **NOT_RUN**. lazy fetch를 끄고 확인했으며 객체 복원을 시도하지 않았다.
- #4031·#4042의 Archive2 Runtime Guard 실패는 공통 `tests/archive-problem-renderer-ui-contract.test.js` 147번째 검사에서 workflow의 `continue-on-error` 발견. 해당 `.github/workflows/archive2-runtime-guard.yml`의 blob `8759cb0070f82752401e790888a5c46e4cdde01b`이 두 HEAD와 확인 당시 main에서 동일해 **plan 수정으로 생긴 차이는 아님**. 남은 CI 결론과 다른 병합 게이트는 최신 재조회가 필요하다.
- 강남 q06-P·q21-P/S **STATIC_PARTIAL 3축**은 미렌더/실제 라벨 배치 미관측으로 유지. #4031 q04-S **ENGINE_CAPABILITY_PENDING**, 강남 q09 **CONTENT_CONFLICT_SOURCE**, #956 **EVIDENCE_DEBT**, 다른 Draft·OPEN·WIP도 보존. 비렌더 테스트·정규 diff·최신 CI/충돌 게이트 미완료로 **Draft 유지, Ready·병합·main 원격 SHA NOT_RUN**. 엔진 수정·렌더·SVG/PNG·JS 연결·화면·인쇄·배포 **NOT_RUN**.
