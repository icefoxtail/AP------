# 24_매산여고_2학기_기말_고1_기출 — PLAN_ONLY P/S 감사

기준 main `cd7c1952a32cb929fe434e184de450bfe954c8ff`; 원문 `archive/exams/original/high/h1/2final/24_매산여고_2학기_기말_고1_기출.js`; Blob `b1f944a80d133cf944021d930c19a627cb2a0756`.

KEEP은 기존 자산 또는 문제 그림 재사용, EXEMPT는 별도 그림 불필요, BENEFICIAL은 신규 조판·설명 보강 plan. BLOCKED는 원문 그림과 본문 표기 충돌 의심으로 직접 실물 관측이 필요한 축이며 기존 자산을 변경하지 않는다. 원문·해설·연결 경로 및 SVG title/desc 기준 정적 감사. PNG 픽셀 및 실제 SVG 렌더·학생 화면 가독성 NOT_RUN.

| q | P | S | 기존 연결 P / S | 검토 및 필요성 |
|---|---|---|---|---|
| 01 | EXEMPT | BENEFICIAL | — / q1-solution.svg | 기존 a=0 예시 보존; 제외 경계 a=2의 상수 조각, q01-S 신규 |
| 02 | EXEMPT | EXEMPT | — / — | 2k+3=9+k, k=6, g(1)=9 |
| 03 | EXEMPT | KEEP | — / q3-solution-v2.svg | 7/(x-1)+2, a+b+c=10 |
| 04 | KEEP | KEEP | q4.png / q4-solution.svg | 끝점 (1,1) 및 (0,-1)로 a=-2,b=4,c=1 |
| 05 | EXEMPT | KEEP | — / q5-solution-v2.svg | 5/(x+1)-3, 제1사분면 0<x<2/3 |
| 06 | EXEMPT | KEEP | — / q6-solution-v2.svg | 두 곡선 반대 단조, x=8에서 k=-11/2 |
| 07 | EXEMPT | KEEP | — / q7-solution-v2.svg | N(1),N(2),N(3)=2,1,2 |
| 08 | EXEMPT | KEEP | — / q8-solution.svg | 100-(50+20-10)=40 |
| 09 | EXEMPT | EXEMPT | — / — | 완전순열 5: 2+3 순환 20, 5 순환 24, 합44 |
| 10 | EXEMPT | EXEMPT | — / — | 6P2+5C0=31 |
| 11 | EXEMPT | EXEMPT | — / — | 24+12+2+1+1=40 |
| 12 | EXEMPT | EXEMPT | — / — | t²(t²-1)=600, t=5, n=9,m=20 |
| 13 | EXEMPT | EXEMPT | — / — | z=1,2,3,4의 경우 3+3+2+1=9 |
| 14 | EXEMPT | EXEMPT | — / — | 16C2-8=112 |
| 15 | KEEP | KEEP | q15.png / q15-solution.svg | u=√3일 때 정사각형, 둘레4√3 |
| 16 | EXEMPT | KEEP | — / q16-solution.svg | k≤2에서 최대1개, k=3에서 왼쪽 한 개와 (3,0); 기존 해설 그림의 실물 확인 NOT_RUN |
| 17 | EXEMPT | KEEP | — / q17-solution.svg | 현행 제한 정의역 해석에서 q-4r²≤12, 예시 x≥0; 자연 정의역만 허용하는 해석과 구분 필요, JS 보존 |
| 18 | EXEMPT | BENEFICIAL | — / q18-solution.svg | 기존 k 수직선 보존; 실제 두 가지 및 접점/끝점 경계, q18-S 신규 |
| 19 | EXEMPT | EXEMPT | — / — | 교사 위치 9+4=13, A=13×3!=78 |
| 20 | EXEMPT | EXEMPT | — / — | 홀짝 교대 144+72=216 |
| 21 | EXEMPT | KEEP | — / q21-solution.svg | f(3)=6, 위 3C2 아래4C2, 18 |
| 22 | EXEMPT | KEEP | — / q22-solution-v2.svg | 첫째 k>4, 둘째 k≤9; 기존 경계 그림 설명 |
| 23 | EXEMPT | KEEP | — / q23-solution-v2.svg | A(4,4), B(5/3,3), C(3,5/3), 넓이20/9 |

집계 {"KEEP":14,"EXEMPT":30,"BENEFICIAL":2,"BLOCKED":0}; 46축. 기존 JS/SVG/PNG 변경 없음. 공식 shallow/full lint, 비렌더 테스트, 정규 로컬 diff, 렌더·픽셀 검수 NOT_RUN.
