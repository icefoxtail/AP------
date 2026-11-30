# 2025 금당고 1학기 기말 기출c — DRAWN_FEATURE_PARITY_AUDIT (PLAN_ONLY)

- 기준 main `8d084988c804f1f7917947018d87adfb48aee8d8` 및 기출c JS 22문항·44개 P/S 판정. 기존 수학 검산과 원본 팔각형 PNG를 직접 대조하고, 풀이 SVG를 정적으로 확인했다.

| 문항 | 도식 원천 및 수학 검산 | 기존 해설 SVG와 공식 plan 사이의 그려야 하는 특징 | sourceQuote·mappedTo | 판정 |
| --- | --- | --- | --- | --- |
| q20 | 두 근이 (1,3) 안에 서로 다르게 존재. 인수분해 (x+1)(x²−mx+3), D=m²−12>0 및 끝값 g(1)=g(3)=4−m>0 → 2√3<m<4 | 기존 해설 SVG는 내부 사례 m=7/2만 제시; 공식 construction-spike-v1은 2√3과 4의 두 열린 원과 양 끝을 제외한 굵은 선분을 구성한다. source-point A=(2√3,0), B=(4,0), openA/openB 원, displaySegments[1] 범위가 경계와 일치 | 기존 원문 `sourceQuote` 유지. sourceConditions 3항이 `mathPlan.nodes[0]`, `mathPlan.nodes[1]`, `mathPlan.nodes[4]`, `mathPlan.nodes[5]`, `displaySegments[1]`, `displayCircles` 및 해당 textLabels 실재 필드에 매핑됨 | 정적 PASS |

## 계약·운영 확인

- 기존 q20-solution.plan.json은 공식 plan의 세부 도형·출처·수학이 원본과 일치하여 수정하지 않았다. 2025 금당고에 신규 plan을 만들지 않았다.
- P q17의 팔각형은 `archive/assets/images/25_금당고_1학기_기말_고1_기출/q17.png`에서 참조되는 실제 원본이며, 기출c 디렉터리로 이동하거나 복제하지 않았다.
- 두 시험지의 여덟 plan을 한 번에 검사한 shallow/full lint는 각 OK 8, FAIL 0, SKIP 0. 본 감사에는 소스 JS·그림·엔진 변경이 없다.
- 새 렌더·PNG·PC·390px·A4·픽셀 비교는 모두 NOT_RUN; 정적 패리티 PASS는 실제 렌더 품질 통과를 주장하지 않는다.
