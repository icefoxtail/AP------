# 24_금당고_2학기_기말_고1_기출 — PLAN_ONLY P/S 감사

기준 main `cd7c1952a32cb929fe434e184de450bfe954c8ff`; 원문 `archive/exams/original/high/h1/2final/24_금당고_2학기_기말_고1_기출.js`; Blob `b00e562df011e376962dfa4b01258a92c2be9b43`.

KEEP은 기존 자산 또는 문제 그림 재사용, EXEMPT는 별도 그림 불필요, BENEFICIAL은 신규 조판·설명 보강 plan. BLOCKED는 원문 그림과 본문 표기 충돌 의심으로 직접 실물 관측이 필요한 축이며 기존 자산을 변경하지 않는다. 원문·해설·연결 경로 및 SVG title/desc 기준 정적 감사. PNG 픽셀 및 실제 SVG 렌더·학생 화면 가독성 NOT_RUN.

| q | P | S | 기존 연결 P / S | 검토 및 필요성 |
|---|---|---|---|---|
| 01 | EXEMPT | EXEMPT | — / — | 4!=24 |
| 02 | EXEMPT | EXEMPT | — / — | (x-3)/(x+3), x≠0,-3 |
| 03 | EXEMPT | KEEP | — / q3-solution-v2.svg | 점근선 x=-2,y=2 |
| 04 | EXEMPT | EXEMPT | — / — | 20C2=190 |
| 05 | EXEMPT | KEEP | — / q5-solution-v2.svg | 끝점 (2,3), 곱 6 |
| 06 | EXEMPT | EXEMPT | — / — | f(5)=2 |
| 07 | EXEMPT | EXEMPT | — / — | 6P2=30 |
| 08 | EXEMPT | KEEP | — / q8-solution-v2.svg | 제한 구간 증가, 3/2+5/3=19/6 |
| 09 | EXEMPT | EXEMPT | — / — | n(Y)=5, 5!+5=125 |
| 10 | EXEMPT | KEEP | — / q10-solution-v2.svg | t≥0, (t-1)^2=2k+3; -3/2<k≤-1, 기존 경계 설명 |
| 11 | EXEMPT | KEEP | — / q11-solution-v2.svg | √a+√c=1, PQ 기울기 3 |
| 12 | EXEMPT | EXEMPT | — / — | 6C3×5C2×5!=24000 |
| 13 | EXEMPT | KEEP | — / q13-solution.svg | 일대일 대응 f(-4),f(-2),f(0),f(2),f(4)=-2,0,4,2,-4; 기존 대응 |
| 14 | EXEMPT | KEEP | — / q14-solution-v2.svg | 90도 회전으로 두 곡선 조각 넓이 상쇄; 삼각형 넓이10 |
| 15 | KEEP | KEEP | q15.png / q15-solution-v2.svg | a=1, H=(1/2,1/2), 최대 √2/2 |
| 16 | EXEMPT | KEEP | — / q16-solution-v2.svg | t=√2에서 S=6+4√2; 기존 해설 |
| 17 | BLOCKED | KEEP | q17.png / q17-solution-v2.svg | 기존 해설 caption이 문제 그림 A/B 명칭과 본문 불일치를 명시; PNG 실물 미관측이므로 CONTENT_CONFLICT_SOURCE 의심, P는 후속 확인 필요. 본문 기준 S: k²=54; 원본 보존 |
| 18 | EXEMPT | KEEP | — / q18-solution-v2.svg | 왼쪽 교점은 k≤-1에서만 1개, 오른쪽 항상 1개; 기존 경계 비교 |
| 19 | KEEP | KEEP | q19.png / 문제 PNG 재사용 | 원본 도형 재사용; 인접 조건 p≠q, q≠r, 32+90+96+44=262; PNG 실물 대조 NOT_RUN |
| 20 | EXEMPT | BENEFICIAL | — / q20-solution-v2.svg | g의 두 조각 및 t=0,1/2 경계 교점 각 2개; q20-S 신규 |
| 21 | EXEMPT | BENEFICIAL | — / q21-solution-v2.svg | 기존 k=9/2 예시 보존; 실제 k=3, A(-2,1), B(-1,2), C(2,-1), q21-S 신규 |

집계 {"KEEP":14,"EXEMPT":25,"BENEFICIAL":2,"BLOCKED":1}; 42축. 기존 JS/SVG/PNG 변경 없음. 공식 shallow/full lint, 비렌더 테스트, 정규 로컬 diff, 렌더·픽셀 검수 NOT_RUN.
