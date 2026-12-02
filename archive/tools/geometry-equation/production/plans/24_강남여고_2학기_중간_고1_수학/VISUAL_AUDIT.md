# 24_강남여고_2학기_중간_고1_수학 — PLAN_ONLY P/S 감사

기준 main `42f61ca284e574754058ea9e2a961a381066bc84`; 원문 `archive/exams/original/high/h1/2mid/24_강남여고_2학기_중간_고1_수학.js`; Blob `6160c3f01b88b0c697ddc4c869b0ec7fb4f0598a`.

KEEP은 기존 자산 재사용에 따른 신규 제작 면제, EXEMPT는 별도 그림 불필요, BENEFICIAL은 신규 조판·설명 보강 plan. REQUIRED/BLOCKED 0. 기존 PNG 픽셀 및 SVG 렌더 관측 NOT_RUN; SVG title/desc와 원문 해설, 자산 경로·Blob 확인 기준의 정적 감사이며 실제 가독성 PASS 아님.

| q | P | S | 기존 연결 P / S | 독립 검토 및 필요성 |
|---|---|---|---|---|
| 01 | EXEMPT | KEEP | — / q1-solution.svg | 유한 정의역 5점, 치역 {-2,-1,2}; 연속 포물선은 참고선임을 기존 SVG 명시 |
| 02 | EXEMPT | EXEMPT | — / — | 유한소수는 유리수; 명제 판별 |
| 03 | EXEMPT | EXEMPT | — / — | 공집합 원소와 부분집합 구별 |
| 04 | EXEMPT | KEEP | — / q4-solution.svg | 역함수 y=-2x/3+1/3, y=x 대칭 |
| 05 | EXEMPT | KEEP | — / q5-solution.svg | 이동 후 5x+2y-6=0 |
| 06 | EXEMPT | EXEMPT | — / — | 자연수 1<x<3은 2만 포함 |
| 07 | EXEMPT | EXEMPT | — / — | t=x+1>0, t+9/t≥6; 최솟값 5 |
| 08 | KEEP | KEEP | q08.png / q8-solution.svg | 원본 대응도 및 기존 해설; 3→4→1→2, 4→1→2; 합 6 |
| 09 | KEEP | KEEP | q09.png / q9-solution.svg | A'=(2,-3), P=(5,0), 최단거리 4√2 |
| 10 | EXEMPT | EXEMPT | — / — | 대우 x+y<2 ⇒ x=1 또는 y<1 |
| 11 | EXEMPT | KEEP | — / q11-solution.svg | B∪(A∩C)={1,2,4,6,8,16} |
| 12 | EXEMPT | EXEMPT | — / — | 여사건 2^60-2^48 |
| 13 | EXEMPT | EXEMPT | — / — | 제곱 전개로 2ax,2by,2(ax+by),1 |
| 14 | EXEMPT | KEEP | — / q14-solution.svg | A 안 Bᶜ∩C는 {3}; A 밖 미정 |
| 15 | EXEMPT | EXEMPT | — / — | 서로 다른 세 수; III만 |
| 16 | KEEP | KEEP | q16.png / q16-solution.svg | 반복 변환 (-b,a), 주기 4, 30회 (-1,-2) |
| 17 | EXEMPT | EXEMPT | — / — | I·II 반례, III·IV 참 |
| 18 | EXEMPT | BENEFICIAL | — / q18-solution.svg | 기존 f 부호 SVG 보존; g 최솟값 5-a²/4≥4; q18-S 경계 a=2 접점 |
| 19 | EXEMPT | EXEMPT | — / — | 64 약수의 세 쌍과 고정점 8; 2^4-1=15 |
| 20 | KEEP | BENEFICIAL | q20-trimmed.png / q20-solution.svg | 문제 선택지 PNG 보존; 기존 a=0 예시 보존; q20-S a=2,b=1 연결 꼭짓점 |
| 21 | EXEMPT | KEEP | — / q21-solution-v2.svg | 중심 이동 (-3,3), k=-4; 절댓값 4 |
| 22 | EXEMPT | EXEMPT | — / — | 완전제곱 (x+2)^2+(y-4)^2+k-20; k≥20 |
| 23 | EXEMPT | KEEP | — / q23-solution.svg | f 순환과 교환 조건; g(3),g(4),g(5)=6,2,3 |
| 24 | EXEMPT | EXEMPT | — / — | 유리/무리수 분류에 따른 자기역함수; g=2; 연속 그래프 오인 방지 |

집계 {"KEEP":14,"EXEMPT":32,"BENEFICIAL":2}; 48축. 신규 plan만 작성. 기존 JS/SVG/PNG 변경 없음. 공식 shallow/full lint, 비렌더 테스트, 정규 로컬 diff, 렌더·픽셀 검수 NOT_RUN.
