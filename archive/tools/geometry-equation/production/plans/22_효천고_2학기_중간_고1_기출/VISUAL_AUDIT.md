# 2022 효천고 고1 2학기 중간 원본 — P/S 독립 시각 감사 (PLAN_ONLY)

- 대상: `archive/exams/original/high/h1/2mid/22_효천고_2학기_중간_고1_기출.js` (22문항 / 44축). exact stem 기준; 다른 학기·유사·레거시 _plans과 분리.
- 분류: P KEEP 3, S KEEP 13, P EXEMPT 19, S EXEMPT 9. KEEP는 기존 연결 자산 유지이며 표식 패리티의 최종 PASS가 아니다.
- 모든 22문항은 P와 S를 독립 판단했다. 수학 열은 현행 JS 발문·정답·해설을 대조한 계산 또는 논증의 주요 근거다.

| qid | 문제 P 독립 판단 | 해설 S 독립 판단 | 수학·조건 대조 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 원점과 이동량이 명시된 점 계산 | KEEP — 이동 전후 점 SVG 유지 | (2,1)+(−1,3)=(1,4) |
| 02 | EXEMPT — 명제 기호와 보기로 완결 | EXEMPT — 대우 작성으로 충분 | p⇒¬q의 대우는 q⇒¬p |
| 03 | KEEP — 함수 여부를 결정하는 보기 PNG 필수 | EXEMPT — 수직선 판정법을 문장으로 설명 | 같은 x에 여러 y가 대응하는 ④는 함수 아님; 원본 보기 PNG 실물 검토 부채 |
| 04 | EXEMPT — 상수함수 정의가 문자로 주어짐 | EXEMPT — 반복 덧셈으로 충분 | 5를 20번 더해 100 |
| 05 | EXEMPT — 양수 치환 가능한 식 제시 | EXEMPT — AM–GM 등호 확인 | t=x+2>0, t+9/t−2≥4, 등호 t=3 |
| 06 | EXEMPT — 일차함수 반복 정의가 명시 | EXEMPT — 귀납식 계산으로 충분 | fⁿ(x)=x+n, f²⁰(1)=21 |
| 07 | EXEMPT — 두 직선 조각의 식 제공 | KEEP — 좌우 치역 비교 SVG 유지 | 왼쪽 치역이 (−∞,1)이 되려면 1−a>0, 즉 a<1 |
| 08 | EXEMPT — 합성함수 식 두 개만 필요 | EXEMPT — 계수 비교의 대수식으로 완결 | −k+2=4+k → k=−1, g(2)=3 |
| 09 | EXEMPT — 충분·필요관계가 문장으로 주어짐 | KEEP — Q와 P의 여집합 포함관계 SVG 유지 | Q⊊Pᶜ, P∩Q=∅이지만 P∪Q=P는 필연 아님 |
| 10 | EXEMPT — 두 집합의 사람 수만 제시 | KEEP — 교집합 최대·최소 도식 SVG 유지 | 최댓값 23, 최솟값 28+23−45=6, 합29 |
| 11 | EXEMPT — 집합 항등식이 문자로 완결 | KEEP — 양쪽 차집합 비어 있음 SVG 유지 | A−B=∅ 및 B−A=∅ → A=B |
| 12 | EXEMPT — 두 유한집합 식 제공 | KEEP — 대칭차집합 후보 비교 SVG 유지 | a=2만 원 조건 충족, A={1,2,3}, b−a=6−2=4 |
| 13 | EXEMPT — 점과 이동 직선을 좌표로 제시 | KEEP / STATIC_PARTIAL OPEN — 기존 반사 경로 SVG의 표식 패리티 미해결 | A′=(0,5), B′=(5,−2), P의 x=25/17, Q의 x=25/7, 최소 √74. 기존 q13-S STATIC_PARTIAL 보존 |
| 14 | KEEP — 원문 빈칸 증명 PNG 필수 | KEEP — 완전제곱·등호조건 SVG 유지 | 제곱 차=(\|a\|−\|b\|)²≥0, 등호 \|a\|=\|b\|; PNG 원문 가시성 부채 |
| 15 | KEEP — 여러 조건쌍의 원문 표 PNG 필수 | EXEMPT — 조건별 함의·반례를 문장으로 설명 | r⇒s만·t⇔u 등 각 쌍 검토, 답 ⑤; PNG 내용 검토 부채 |
| 16 | EXEMPT — 두 함수방정식이 문자로 주어짐 | EXEMPT — 연립방정식 대입으로 충분 | 2f(x)+f(2−x)=5x−2 → f=5x−4 → f(f(2))=26 |
| 17 | EXEMPT — 네 점·축 조건을 좌표로 제공 | KEEP — 대칭축의 6+2 경우 SVG 유지 | 네 점 중 2개를 지나는 6개 축 + 서로 바꾸는 2개 =8 |
| 18 | EXEMPT — 홀수 원소 집합이 명시 | EXEMPT — 공집합 제외 계산으로 완결 | 홀수 {1,3,5,7}의 비공집합 부분집합 2⁴−1=15 |
| 19 | EXEMPT — 세 함수 조건을 문자로 제시 | KEEP — 기존 q19 SVG 및 공식 MAPPING plan 보완 | f≡2, g=항등, h=(1→3,2→2,3→1), 합 6 |
| 20 | EXEMPT — 귀류법으로 무리수 증명 문제 | KEEP — 모순 연쇄의 기존 SVG 유지 | m²=3n² → 3\|m,3\|n은 서로소에 모순 |
| 21 | EXEMPT — 좌표 변환의 식이 완결 | KEEP — 이동·회전 변환 SVG 유지 | (u,v)→(v−1,3−u), (2,3)→(2,1) |
| 22 | EXEMPT — 절댓값 함수와 직선이 수식 | KEEP — 구간별 교점 수·영점 SVG 유지 | 구간별 조건을 나누면 f(a)=g(a)는 a=5 |

## 보존과 미완료

- P PNG 3, S SVG 13 기존 링크 보존. GitHub main 파일 readback에서 모든 기존 자산의 파일 존재·양의 길이·PNG 시그니처 또는 SVG 루트·title·desc·role 확인. SVG 실제 그려진 점·수치·각·방향의 전수 패리티는 확인하지 못했다.
- 기존 `q19-solution.plan.json`은 가상 매핑을 실제 `diagram`으로 교정했고, 발문 원문은 `sourceConditions.condition`에 보존했다. `set-diagram-figure-v1`의 허용 최상위 키에 없는 `sourceQuote`는 공식 검증기 계약에 맞춰 제거했다. q13-S STATIC_PARTIAL은 해결하지 않았고 OPEN 유지.
- 외부 Git 네트워크 프록시 차단 및 허용된 기존 로컬 체크아웃의 sparse 누락(`archive/tools/pipeline-core/canonical.mjs`, 대상 이미지  16개)으로 공식 shallow/full lint, 온전한 전체 SVG 정적 패리티는 ENV_BLOCKED/NOT_RUN. 원본 PNG 화면 검토 및 Chromium/렌더/배포는 사용자 금지 NOT_RUN.
- 문제 정답 선공개하는 신규 P plan 없음. `EXEMPT`는 해당 축에 실제로 새 제작할 교육적 정보가 없는 경우로만 기록; 기존 SVG 유무가 수학 정확성의 증거는 아니다.
