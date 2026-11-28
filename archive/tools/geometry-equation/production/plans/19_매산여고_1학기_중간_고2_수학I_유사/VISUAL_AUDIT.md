# VISUAL_AUDIT — 19_매산여고_1학기_중간_고2_수학I_유사

- 기준 GitHub `main`: `21ffd49acb7cfc563dafc3ee2819c2b84993067f` (착수 스냅샷; 병합 직전 재조회).
- 원문 JS: `archive/exams/similar/high/h2/1mid/19_매산여고_1학기_중간_고2_수학I_유사.js`, Git blob `1bf55a2fa0c8192ea5ddc30d288b5af01ba592b7`.
- 문항 22개, 문제 P 22축 + 해설 S 22축 = 총 44축. **BENEFICIAL 12 / REQUIRED 0 / EXEMPT 32**. 각 축은 별도 이유로 판정했다. q15는 도식 면제와 별개로 **CONTENT_CONFLICT_SOURCE 2축**이다.
- 모든 content·choices·answer·solution 필드, 기존 직접연결 유사 SVG, 기출 PNG/SVG 및 공식·레거시 계획을 기준으로 판정. 현행 JS가 수학·수치 정본이며 원본과 달라도 원본으로 되돌리지 않는다.
- 기존 `DRAWN_FEATURE_PARITY.md`의 "공식 19개 lint PASS"는 과거 기록이다. **현행 공식 폴더에는 11개만 존재**하므로 이번 실제 분모는 11이다.

## 문항별 두 축 독립 판정 및 독립 수학 검산

| qid | 문제축 P 판정과 구체적 사유 | 해설축 S 판정과 구체적 사유 | 독립 계산 근거 |
|---|---|---|---|
| 01 | EXEMPT — 실수 세제곱근을 묻는 기호식뿐 | EXEMPT — x³=-125의 유일 실근 계산으로 충분 | (-5)³=-125 → -5 |
| 02 | EXEMPT — 근의 개수 설명을 고르는 언어형 | EXEMPT — 홀짝·부호별 실근 수 판별표 역할을 식이 수행 | 홀수/음수 1개, 짝수/양수 2개, 짝수/음수 0개 → ④ |
| 03 | EXEMPT — 상수 지수 연산식 | EXEMPT — 4^-2×4=1/4을 대입하면 끝 | k=1 |
| 04 | EXEMPT — 세 거듭제곱근의 지수 조건 | EXEMPT — 서로 다른 소인수의 지수 정수성 계산 | lcm(4,7,2)=28; 세 자리 최소 n=112 |
| 05 | EXEMPT — 로그 성질을 이용하는 대수식 | EXEMPT — 밑 변환으로 a=4,b=4,c=16 계산 | log₂(4·4·16)=8 |
| 06 | EXEMPT — 다섯 후보가 각각 좌표로 주어져 원문만으로 비교 가능 | BENEFICIAL — 다섯 지수곡선과 (1,4),(1,2),(2,9),(-1,3),(1,1/5)의 대응 | a=1/4,1/2,1/3,3,5 → 최소 ① |
| 07 | EXEMPT — 박테리아 수·시간 모델 수식 | EXEMPT — log(C/C₀)=-0.2t에 수치 대입 | C/C₀=0.0313, t≈7.52 |
| 08 | EXEMPT — 로그의 정수 차와 구간 | EXEMPT — 2<log x<3에서 7<(7/2)log x<10.5 | log x=16/7,18/7,20/7; 합 54/7 |
| 09 | EXEMPT — 감소 지수함수와 구간이 발문에 완전히 명시됨 | BENEFICIAL — y=3 점근선과 x=2 오른쪽 끝의 최소를 그래프로 확인 | k=3,m=4 → 7 |
| 10 | BENEFICIAL — A·B·C·D, 두 수직 경계와 둘러싸인 영역의 상대 위치 도식 필요 | BENEFICIAL — 높이차 5, 수평거리 6을 곡선 그림으로 이해; 현재 계획은 곡선만 구현 | (log₂8x)−log₂(x/4)=5; AB=6 → 면적 30 |
| 11 | EXEMPT — 판별식 조건의 방정식 | EXEMPT — L=log a, L(L−3)<0 풀이 | 1<a<1000 정수 998개 |
| 12 | EXEMPT — 제3사분면과 cosθ만으로 부호·비를 정할 수 있음 | BENEFICIAL — P(−3,−4), 수선 F, 직각과 길이 3·4·5의 위치를 명시 | sinθ=−4/5,tanθ=4/3 → −1/2 |
| 13 | EXEMPT — 동경 위치 선지의 각도 환산 | EXEMPT — 360° 나머지와 경계축을 숫자로 판별 | 210°는 제3사분면, 보기 환산으로 ④ |
| 14 | EXEMPT — cos(πx/2)=x/7 식 자체가 충분한 조건 | BENEFICIAL — 코사인 굴곡과 직선의 교점 7개를 시각적으로 세는 풀이 | −7≤x≤7에서 부호 변화·볼록성으로 7개 |
| 15 | EXEMPT·CONTENT_CONFLICT_SOURCE — 실수 제곱근의 등식이 성립 불가 | EXEMPT·CONTENT_CONFLICT_SOURCE — 해설은 복소 제곱근 가지를 실수 문제처럼 취급 | √cosθ가 실수이면 cosθ>0; 두 변 부호가 반대 → 실수해 없음 |
| 16 | EXEMPT — 함수 식·보기만으로 진위 판단 가능 | BENEFICIAL — 진폭 3, 중심 −1, 주기 π의 두 파형과 극값 대비 | f=3sin2x−1, f(0)+f(π)=−2 |
| 17 | EXEMPT — 삼각함수 방정식 자체가 완전함 | BENEFICIAL — cosθ=−√3/2의 두 교점과 각 위치 | θ=5π/6,7π/6; 합 2π |
| 18 | EXEMPT — 지수함수의 여섯 성질을 텍스트 번호로 지정 | BENEFICIAL — 증가·감소 두 대표 그래프와 (0,1) 및 x축 점근선 | 5−6+7−8+2−9=−9 |
| 19 | EXEMPT — sin x 치환을 요구하는 식 | BENEFICIAL — t∈[−1,1]에서 포물선 꼭짓점과 양 끝값 비교 | 2t²+2t−2의 min −5/2,max2 → pq=−5 |
| 20 | EXEMPT — 두 로그 부등식이 식으로 정확히 표현됨 | BENEFICIAL — 교집합 3≤x<7과 정수 3,4,5,6의 수직선 | 가:log₂3<x<7, 나:x≥3 → 합 18 |
| 21 | EXEMPT — 상용로그 값이 이미 마크다운 표로 제공됨 | EXEMPT — 표 값의 덧셈·자리 이동으로 계산 끝 | 0.6284+1=1.6284; 0.6232−1=−0.3768; 최종 −0.5993 |
| 22 | EXEMPT — 망각 모형과 대입 조건이 모두 수식으로 있음 | BENEFICIAL — t≥8의 경계를 수직선에 표시 | t≥8; log P=1.87 → P=74.1 |


## 공식 plan의 정적 필드 대조

| plan | 엔진 필드에 실제 그려지는 요소 | 판정 |
|---|---|---|
| q06-solution | `curves` 지수곡선 5개 + `overlays.points` 좌표 5개 | STATIC_FIELD_PARITY / DRAWN_FEATURE_PARITY 정적 PASS |
| q09-solution | 밑 1/2, x평행이동 2, y평행이동 3, x=−1·2의 표식, 점근선 | PASS |
| q10-solution | 서로 5만큼 높이차 나는 로그곡선 두 개 | STATIC_FIELD_PARITY PASS, **DRAWN_FEATURE_PARITY PARTIAL / ENGINE_CAPABILITY_PENDING** |
| q12-solution | P(−3,−4), 수선 PF·OF, `rightAngles`와 `planeMarks.dimensions`의 3·4·5 | PASS (존재하지 않는 `graphPlan` 매핑을 실제 `mathPlan/planeMarks`로 교정) |
| q14-solution | COS ratePi=1/2, 직선 기울기 1/7, 교점 개수 7 | PASS |
| q16-solution | SIN 계수 3·2·−1, π 눈금·극값 | PASS |
| q17-solution | COS와 y=−√3/2, 두 교점 | PASS |
| q18-solution | 증가/감소 EXPONENTIAL 두 곡선, 공통점 (0,1) | PASS |
| q19-solution | t축 포물선 2t²+2t−2, 꼭짓점·양 끝값 | PASS |
| q20-solution | `numberLine.rows`의 닫힌 3·열린 7 및 정수점 | PASS |
| q22-solution | 정수 t=8의 경계를 표시하는 수직선 | PASS |

- 기존 공식 plan **11개 중 신규 0·수정 1(q12의 sourceConditions.mappedTo 2곳)·보존 10**, 레거시 편입 0.
- plan이 담는 선언값과 실제 그려지는 필드의 정적 대응: **11/11 확인**. 단, q10의 A·B·C·D 기호 교점, 수직선분 AC/BD, 정확한 곡선 경계는 미구현이므로 축 기준 완성 아님.
- **ENGINE_CAPABILITY_PENDING:** q10 P/S — 상징적 높이 `k`에 대한 정확 교점과 수직 경계, 두 로그곡선 사이 영역 경계(임의 사각형 채움 금지). q15 P/S는 엔진 문제가 아닌 원문 실수해 모순.
- 비교 근거: 기출 `q06.png`에는 별도 5개 지수곡선이 그려져 있으나 **현행 유사 q06은 점 5개를 텍스트 보기로 제시**한다. 기출 `q14-solution.svg`의 aria-label은 `x/9`·교점 **9개**, 현행 유사는 `x/7`·교점 **7개**다. 기출 `q21.png`의 표는 5.2~5.4행, 유사의 계산표는 4.1~4.3행이다. 이 숫자를 서로 섞지 않았다. 확인된 별도 `-v2/-v3/-v4` SVG 변형 없음.
- 실제 SVG/PNG 렌더·모바일·A4 시각 검수는 **NOT_RUN**. 공식 renderer 재실행에서 `ARCHIVE_PREFLIGHT_FAIL`을 확인했고, Chromium 런처 `/usr/bin/chromium`의 실제 본체 `/usr/lib/chromium/chromium`이 없다. 계획의 정적 PASS를 시각 PASS로 표시하지 않는다.

## 원문 충돌과 인계

1. **CONTENT_CONFLICT_SOURCE q15 P/S:** 실수 범위에서는 `sqrt(cosθ)`가 정의되려면 `cosθ>0`; `sinθcosθ≠0`이므로 좌변은 0보다 크고 우변은 0보다 작아 해가 없다. 현행 선택지 ③ `3π/4`는 실수 정의역 밖이다. JS는 이번 plan-only 범위에서 변경하지 않았다.
2. **ENGINE_CAPABILITY_PENDING q10 P/S:** 기존 S plan은 정확한 두 로그곡선을 지원하지만 면적 30을 결정하는 원문 도형 전체를 그리지 못한다. 후속 엔진 기능은 수직 연결선·곡선 경계와 상징적 k 교점, 폭 AB=6의 관계를 정확하게 그리는 것이다.
3. 기존 유사 SVG는 정적 비교 자료이지 이번 JSON의 실제 새 SVG 렌더 결과가 아니다. 운영 재렌더와 학생/A4 검수의 실행 여부를 구분한다.

## 검증 상태

- JSON 파싱·공식 schema/engine 계약·공식 shallow lint·full lint: **11/11 PASS** (두 시험지 합계 26/26). 독립 SymPy/수치 교차검산 **22/22 PASS**; q15는 계산 실패가 아니라 원문 자체의 실수해 모순을 식별한 것.
- STATIC_FIELD_PARITY: 11개 필드 매핑 확인; DRAWN_FEATURE_PARITY 정적: 10개 완전, q10 1개 부분.
- 독립 수학 검산: 위 전 문항 식·조건·선택지 재대조. q15 충돌 이외 새로 확정된 소스 오류 없음.
- 렌더: 0/11, `RENDER_NOT_RUN` 11/11. SVG·PNG·모바일·A4: `NOT_RUN`.
