# 2019 매산여고 1학기 기말 — DRAWN_FEATURE_PARITY_AUDIT (PLAN_ONLY)

- 기준: 2026-11-30 main `8d084988c804f1f7917947018d87adfb48aee8d8`. JS 23문항을 독립 검산한 뒤 원본 그림과 정적 비교. 신규 렌더·PNG·PC·390px·A4·픽셀 대조는 NOT_RUN.
- 아래 `mappedTo`는 JSON 모델 내 실재 경로에 대응한다. 수직선 capability(`number-line-figure-v1`)는 계약상 최상위 `sourceQuote` 비지원이므로 관련 다섯 plan의 `sourceQuote` 생략은 정상이며, 출처·도식 대응은 `sourceConditions`로 남긴다.

| 문항/plan | 도식화 원천 조건 | 실제 그릴 특징과 수학 패리티 | 기존 그림과 비교 | 상태 |
| --- | --- | --- | --- | --- |
| q03/q3 | −x−7≤3x+1, 3x+1<6+2x | x≥−2와 x<5; 왼쪽 닫힘 −2·오른쪽 열림 5 → [−2,5) | 기존 SVG의 구간 풀이를 그대로 보존하며 도식 경계를 보강 | 정적 PASS |
| q05/q5 | x가 10−x의 두 배보다 큼, 10−x>0 및 넓이 제약 | x>20/3, x<10; 양 끝 열린 (20/3,10), x≥6 조건도 포괄 | 기존 정적 해설 SVG와 경계 논리 일치 | 정적 PASS |
| q06/q06 (신규) | P=(t,t+1), A·B와 거리 제곱 합 | F(t)=4t²−16t+30=4(t−2)²+14; vertex M(2,14), t=2 | 기존 S SVG는 직선 y=x+1만 표시; 새 plan은 부재한 이차함수 최솟값 설명 보강 | 정적 PASS |
| q11/q11 | (15,48),(27,50)과 온도 36°C | y=x/6+91/2, (36,103/2); `graphPlan.pieces[0].coefficients` 및 세 점에 대응 | 기존 P PNG의 표·S SVG의 선형식과 일치 | 정적 PASS |
| q19/q19 | D(x)=(m+3)(x−1)²+4−m>0, 모든 x | m=−3 허용, m=4 제외 → [−3,4) | 기존 S SVG의 m 경계에 새 plan의 열린·닫힌 점 대응 | 정적 PASS |
| q21/q21 (신규) | 조건을 만족하는 정수가 정확히 세 개 | 정수 2,3,4 또는 5,6,7 경우의 매개변수 구간 (0,1]∪[8,9) | 기존 S SVG는 a=1/2 예시에 한정; 두 결과 구간 추가 | 정적 PASS |
| q23/q23 (신규) | 원 중심~직선 거리 | 거리 abs(k)/√2<√2 ⇔ −2<k<2; 접점 k=±2 배제 | 기존 S SVG의 k=1 내부 사례에 열린 경계 구간 추가 | 정적 PASS |

## 검증 방식·예외

- 4개 기등록 공식 plan(q3, q5, q11, q19) 기존 capability·도형 구조·파일명 보존. SourceConditions의 폐기된 가상값 `PRESERVED_ARCHIVE_BANK`를 실재 JSON 경로와 판정 조건으로 교체했다.
- 3개 신규 공식 plan(q06, q21, q23)은 풀이 축 전용. P 문제 그림을 답안 도식으로 대체하지 않는다.
- `sourceQuote`는 지원 capability q06·q11에 원본 JS 원문 발췌를 기록했다. 2025 금당고 q20도 기존 인용이 유효하다. 수직선 다섯 건에는 계약상 `sourceQuote` 키를 억지로 추가하지 않았다.
- 8개 plan(두 시험 합산) shallow lint: OK 8, FAIL 0, SKIP 0; full lint: OK 8, FAIL 0, SKIP 0. 원본 NotoSansKR 해시 및 의존성 점검 후 로컬에서 완료했다.
- 원본 JS·SVG·PNG·엔진 무변경. 시각 품질의 실제 렌더 검증과 자동 산출물 배포는 범위 밖이므로 NOT_RUN.
