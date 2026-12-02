# 순천고 2023 고2 수학Ⅰ — 그려지는 필드 대응 감사

`STATIC_PASS`는 **현행 JS의 그림 필요조건 ↔ JSON의 실제 그리기 필드**를 검증한 것이다. 새 엔진에서 생성된 SVG·PNG의 화소 일치, 학생 화면, A4 검증은 이 문서의 PASS 범위가 아니다. 오직 SVG를 실제로 다시 그리는 공식 엔진만 후속으로 사용한다.

| 공식 plan | 원문/해설의 결정적 관계 | 실제 engine 필드 | 기존 연결 자산·상태 |
| --- | --- | --- | --- |
| q02-S | `3^{x−2}+4` 증가·점근선 `y=4` | `graphPlan.base`, `shiftX`, `coefficients`, `overlays.lines[0]` | `q2-solution.svg` 벡터, `STATIC_PASS` |
| q03-P | y=x 기준점·수평선·감소 로그곡선, 해답 a 비노출 | `graphPlan.curves[0..2]`, `overlays.points[0]` | `q3-problem.svg`, `STATIC_PASS` |
| q03-S | 해설로 얻은 교점 `a=1/√3` | `graphPlan.curves`, `overlays.points[0]` | 현행 S 이미지 없음; 필드 `STATIC_PASS`, 렌더 `NOT_RUN` |
| q04-S | `log(x²)` 양·음 두 가지와 y축 대칭 | `graphPlan.curves[0..1]`와 각 `domain` | `q4-solution.svg`, `STATIC_PASS` |
| q05-S | `−510°≡210°`, QIII 동경·각호 | `mathPlan.nodes`, `displaySegments[2]` 및 각 표식 | `q5-solution.svg`, `STATIC_PASS` |
| q11-S | `t=log x`, `q(t)=−t²+6t−2`, 정점(3,7) | `graphPlan.coefficients`, `requiredPoints[0]`, `axisTickValues` | `q11-solution.svg`, `STATIC_PASS` |
| q12-P | 두 평행 직선·평행이동된 로그곡선 두 개 | `graphPlan.curves[0..3]`의 `LOGARITHMIC`·`LINE` 4종 | 미연결, 원본 그림 직접 패리티 불가; 필드 `STATIC_PASS` |
| q15-S | `t=|x|≥0`, 대표 a=6, 수준 `3,9,27`과 교점 개수 | `graphPlan.curves[0..3]`, `overlays.points[0]` | `q15-solution.svg`, `STATIC_PASS` |
| q17-P | 반감기 `(1/2)^u`, 수평선 `1/5`, 연수 비노출 | `graphPlan.base`, `coefficients`, `overlays.lines[0]` | `q17-problem.svg`, `STATIC_PASS` |
| q18-S | 원 중심(17/8,0)·반지름17/8, 로그교점 `(1/4,−1),(4,1)` | `graphPlan.overlays.circles[0]`, `points[0..2]`, `segments[0]` | 현행 S 이미지 없음, `STATIC_PASS` |
| q19-P | 원 O/C₅, P₅=(4,6), 직각 접선 OAP | `mathPlan.nodes`, `displayCircles`, `rightAngles`, `planeMarks` | `q19-problem.svg`, `STATIC_PASS` |
| q19-S | 최근·최원거리 `(n−1)√2,(n+1)√2`의 예시 | `mathPlan.nodes`, `displaySegments`, `planeMarks.dimensions` | 미연결, `STATIC_PASS` |
| q21-P | 정사각형 ABCD, CD의 위쪽 연장선 E, 최종비 비노출 | `mathPlan.nodes[0..4]`, `displaySegments[0..5]`, `rightAngles` | 신규 plan, 미연결/렌더 실패 환경 `STATIC_PASS` |
| q21-S | h:DE=3:4로 정규화, `S₂=h²`, `S₁=h·DE/2` | `mathPlan.nodes`, `displaySegments`, `planeMarks.expressionLabels[0..1]` | 신규 plan, 실제 렌더 `FAILED:ARCHIVE_PREFLIGHT_FAIL` |
| q22-P | `y=5/x`, QI의 동경과 θ, P(1,5) 임의 예시 | `graphPlan.numerator`, `denominator`, `overlays.points`, `segments`, `angles` | `q22-problem.svg`, `STATIC_PASS` |
| q22-S | 최댓값 때 P=(√5,√5), `θ=π/4` | `graphPlan.overlays.lines[0]`, `points`, `angles` | 미연결, `STATIC_PASS` |

## 정적·실행 증거

- **16개 plan / 37개 sourceConditions / 105개 `mappedTo` 세부 JSON 경로**, 모두 정확한 실제 필드 존재(105/105). `sourceQuote` **16/16** 원문 정확 부분문자열·12~40자. `newVisualInformation` **16/16 비어 있지 않음**.
- 레거시 JSON **14/14 도형 사양 불변**: 공식 계획에서 추가한 `sourceQuote`를 제거하면 원래 레거시 JSON과 동일한 객체. q21 P/S 2개는 새 설계이며 정사각형 A(3,3), B(3,0), C(0,0), D(0,3), E(0,7)의 직각, 길이 h=3, DE=4, `2S₂=3S₁`을 독립 검산했다. 그 정규화 수치는 실제 지수함수 좌표가 아님을 캡션에 명시했다.
- 기존 JS 연결 SVG 9/9 XML 파싱·루트 제목/설명·벡터 원소 확인. 문제 SVG의 정답 비노출 및 해설의 수학적 요소를 SVG 제목/설명과 JSON 필드로 대조했다. **원본 SVG↔새 엔진 SVG 픽셀 parity `NOT_RUN`**, 새 q21-S 실제 render **`FAILED`** (브라우저 실행파일 없음), 나머지는 `NOT_RUN`.
- 공식 shallow/full lint **16/16 PASS**. 이는 출판용 SVG 완성이나 운영 연결과 구별한다. 필수 도형을 만능 `caption`으로 대체하거나 임의 도형 내부 면 채움 없이 제출했다.
