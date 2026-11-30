# 2025 금당고 고1 1학기 기말 기출c — P/S 독립 SVG PLAN_ONLY 감사

- 원문: archive/exams/original/high/h1/1final/25_금당고_1학기_기말_고1_기출c.js
- 기준 main: 8d084988c804f1f7917947018d87adfb48aee8d8 (2026-11-30).
- 22문항·44축. P: REQUIRED 1 / BENEFICIAL 0 / EXEMPT 21. S: REQUIRED 0 / BENEFICIAL 8 / EXEMPT 14.
- 기존 P 그림 q17 PNG 한 건, 해설 S 그림 q04·09·11·13·15·17·20·22 SVG 여덟 건. q17 문제 PNG는 파일명에 c가 없는 별도 이미지 폴더를 사용하므로 경로 변경 금지.
- 총 9개 현행 그림 참조의 실재를 확인했고 q17 원본 문제 PNG를 직접 열어 팔각형을 대조했다. 현행 SVG는 JS 설명·도형 형상과 정적으로 비교했다.

| 문항 | 문제 P (독립 판정) | 해설 S (독립 판정) | 수학 독립 검산 |
| --- | --- | --- | --- |
| 01 | EXEMPT · 대수식의 거듭제곱 조건으로 충분 | EXEMPT · 반복 제곱 및 대수 계산 | 결과 20 |
| 02 | EXEMPT · 약수 개수 조건으로 충분 | EXEMPT · 정수론 인수분해 | 300=2²·3·5² → 약수 18개 |
| 03 | EXEMPT · 순서쌍 관계로 충분 | EXEMPT · 좌표 대입 | (7,−6) → 13 |
| 04 | EXEMPT · 부등식과 정수 조건 완전 | BENEFICIAL · 양 끝 경계 포함 여부, 현행 SVG | −4≤x≤6 → 정수 11개 |
| 05 | EXEMPT · 순열 조건 완전 | EXEMPT · 곱셈원리 | 8P2=56 |
| 06 | EXEMPT · 연립식 완전 | EXEMPT · 일차연립 대입 | x=−5,y=4 → −1 |
| 07 | EXEMPT · 다항식 계수 및 나머지 조건 완전 | EXEMPT · 인수정리·근의 합 | a=14, 나머지 두 근의 합=5 → 19 |
| 08 | EXEMPT · 조합 조건 완전 | EXEMPT · 이차방정식 계산 | C(n,2)=66 → n=12 |
| 09 | EXEMPT · 이차부등식 완전 | BENEFICIAL · 열린·닫힌 경계의 구간, 현행 SVG | 3≤x≤17/3 → 3+4+5=12 |
| 10 | EXEMPT · 행렬 등식 완전 | EXEMPT · 대수적 행렬곱 | A+B=I, AB=−5I → 22 |
| 11 | EXEMPT · 이차식·정수 조건 완전 | BENEFICIAL · 부등식과 정수점, 현행 SVG | p∈{0,1,2,3} → 합 6 |
| 12 | EXEMPT · 복소수 식과 보기 완전 | EXEMPT · 근의 관계 계산 | α²−α+1=0 → 결과 0 |
| 13 | EXEMPT · 두 주사위 경우의 수 조건 완전 | BENEFICIAL · 판별식 경계와 격자, 현행 SVG | b²≥4(a+3), 경우의 수 10 |
| 14 | EXEMPT · 서로 다른 두 집합에서 선택 조건 완전 | EXEMPT · 조합식 | C(3,2)C(7,3)+C(3,3)C(7,2)=126 |
| 15 | EXEMPT · 함숫값·부등식 조건 완전 | BENEFICIAL · 해 구간 수직선, 현행 SVG | 5a·x(x−1)<0 → 0<x<1, 정수 없음 |
| 16 | EXEMPT · 근과 계수 조건 완전 | EXEMPT · 대칭식 계산 | α²+β²=22 |
| 17 | REQUIRED · 팔각형 원본 P PNG로 인접 정점 확인 | BENEFICIAL · 사이에 인접 두 점 금지 배치, 현행 SVG | 원형 8정점에서 서로 비인접 3점 선택=16 |
| 18 | EXEMPT · 자리 선택·경우의 수 조건 완전 | EXEMPT · 순열·조합 곱 | 4P2·C(4,3)=48 |
| 19 | EXEMPT · 이차식 근과 계수 조건 완전 | EXEMPT · 비에타 대입 | s+t=9, st=9 → p=−27, q=9, 합 −18 |
| 20 | EXEMPT · 근의 허수 조건과 식 완전 | BENEFICIAL · 정수 m 구간 원본 SVG+기존 공식 plan | (x+1)(x²−mx+3), 2√3<m<4 → 16 |
| 21 | EXEMPT · 자릿수·배수 조건 완전 | EXEMPT · 자릿수 나머지별 개수 | 1·4 제외, 3000보다 큰 4자리 3의 배수 18개 |
| 22 | EXEMPT · 다항식 조건 완전 | BENEFICIAL · 접점·이차식 대조, 현행 SVG | (x−1)²(3x²−4x+k), k=7/6 또는 175/192 |

## 기존 공식 plan 보존 및 계약

- 기존 q20-solution.plan.json은 원문 조건·수학·캡처된 패턴과 일치하며 수정 없이 보존한다. 새 plan은 필요하지 않다.
- q20 sourceQuote는 실제 원문에서 발췌한 구간으로 계약 허용 범위를 충족한다. 그래프의 조각·표시점·문자열 대응(mappedTo)을 유지한다.
- 신규 렌더·PNG·PC·390px·A4·픽셀 비교: 모두 NOT_RUN. 원본 JS, P PNG, S SVG, 엔진, 외부 작업에는 변경이 없다.
