# 부영여고 2023 고2 수학Ⅰ — 그려지는 필드 대응 감사

이 표는 **source의 수학적 요구 ↔ production plan의 실제 그리기 필드**만 대조한다. 원본 연결 SVG가 있을 때 구조·캡션·수학 요소와 대조했지만 새 엔진 산출물의 픽셀·레이아웃 검증은 실시하지 않았다. `caption`·`accessibilityDescription`·`newVisualInformation`은 실제 그리기 필드의 대체가 아니다.

| 공식 plan | 조건의 결정적 표현 | 실제 도형 필드 | 기존 연결 자산 및 판정 |
| --- | --- | --- | --- |
| q02-S | 열린 `2<x<6`, 자연수 `3,4,5` | `numberLine.rows[0].pieces[0]`, `integerPoints` | `q2-solution.svg` 래스터 포함 합성; 필드 PASS, 자산 픽셀 `EVIDENCE_DEBT` |
| q03-P | `2≤x≤4`인 감소 지수 함수, 양끝 닫힘 | `graphPlan.curves[0].domain`, `graphPlan.overlays.points` | `q3-problem.svg` 벡터·원문 대응 `STATIC_PASS` |
| q03-S | `M=9` at 2, `m=6` at 4 | `graphPlan.curves[0]`, `graphPlan.overlays.points[0..1]` | `q3-solution.svg` `STATIC_PASS` |
| q05-S | 부채꼴 반지름 9, 호 6π, 중심각 2π/3 | `mathPlan.nodes`, `displaySegments`, `planeMarks.arcs[0]`, `planeMarks.angles[0]` | `q5-solution.svg` `STATIC_PASS` |
| q06-S | QIII의 음수 좌표, 직각삼각형, 변 `5,12,13` | `mathPlan.nodes`, `rightAngles[0]`, `planeMarks.expressionLabels`, `displaySegments` | `q6-solution.svg` `STATIC_PASS` |
| q11-S | 역함수 `f<3`, `g>10`, 수평선 두 개 | `graphPlan.curves[0..3]`, `graphPlan.axisTickValues` | `q11-solution.svg` `STATIC_PASS` |
| q13-S | cos 진폭4·주기2π/3·위상3π/4 | `graphPlan.coefficients`, `phasePi`, `axisTickValues` | 기존 JS S 이미지 없음; plan 필드 `STATIC_PASS`, 산출 `NOT_RUN` |
| q15-S | 진수 `(x−2)(10−x)`의 열림 영역과 정점 `(6,16)` | `graphPlan.coefficients`, `sourceDomain`, `requiredPoints` | `q15-solution.svg` `STATIC_PASS` |
| q16-S | 치환 `t∈[-1,1]`, 최대 `13/4`, 최소 1 | `graphPlan.coefficients`, `sourceDomain`, `requiredPoints` | `q16-solution.svg` `STATIC_PASS` |
| q18-S | sin과 `−1/2` 수평선 두 교점, π 경계 | `graphPlan.referenceLines[0]`, `sourceDomain`, `axisTickValues` | `q18-solution.svg` `STATIC_PASS` |
| q19-S | `|sin πx|`와 `x/5`의 원점 포함 10개 교점 | `graphPlan.function`, `absolute`, `ratePi`, `referenceLines[0]` | `q19-solution.svg` `STATIC_PASS` |
| q21-S | 정수점 4·5·6·7의 순서 | `numberLine.rows[0].points`, `numberLineCaption` | `q21-solution.svg` 래스터 포함 합성; 필드 PASS, 자산 픽셀 `EVIDENCE_DEBT` |

## 독립 검증 분모

- 실제 engine plan 12개, `sourceConditions` 34행, `mappedTo` 쉼표 분리 참조 **56/56 실제 JSON 경로 존재**. `newVisualInformation` **12/12 비어 있지 않음**, `sourceQuote` **10/10 정확 원문 발췌 및 12~40자**, 수직선 2개는 계약 거절로 제외하고 `VISUAL_AUDIT.md`에 원문 보존.
- **도형 사양 불변 12/12:** 레거시의 각 JSON에서 `sourceQuote`만 제거한 객체와 공식 production JSON을 필드·값·배열 순서까지 비교하여 완전 동일. 원본 JS·SVG·PNG·레거시와 엔진 코드는 변경 0건.
- 원본 연결 SVG 11/11 파일·XML·제목/설명 확인. 일반 벡터 자산 9개는 정적 관계 대응, 합성 래스터 2개는 정적 구조 외 픽셀 확인 불가. 공식 엔진 신규 렌더 이 시험지 `NOT_RUN`; 실제 pixel/DRAWN parity `NOT_RUN`이지 PASS가 아니다.
- shallow/full `12/12 PASS`는 엔진 plan 형식·수학 모델의 해당 단계 검증일 뿐 브라우저 실견 증명이 아니다. 기존 PNG와 숫자 바뀐 유사/원본을 무조건 동일시하지 않으며 현재 유사 JS를 기준으로 본다.
