# 23_순천여고_2학기_중간_고1_기출 — PLAN_ONLY P/S 감사

- 기준 main: `ee22aaea0d8b6b515295283e8ecaa8a71a94219c`
- 원문: `archive/exams/original/high/h1/2mid/23_순천여고_2학기_중간_고1_기출.js`
- 원문 Blob: `466673bff1aa7085e93f6d45f4d1343d50cf25eb`
- 문항 23개 / P·S 46축 / 연결 자산 15개 원격 존재 확인
- P는 문제, S는 해설. KEEP=기존 연결 자료 보존, EXEMPT=별도 그림 불필요, BENEFICIAL=기존 자료를 보존하며 실제 풀이 경계 보강. REQUIRED/BLOCKED 없음.
- 기존 SVG는 원격 Blob과 title/desc 등 정적 텍스트를 대조했다. PNG 픽셀 및 SVG 실제 화면 비교는 NOT_RUN; KEEP은 렌더 품질 PASS가 아니다. 전수 판정은 원문·해설의 수학 관계와 연결 자산 기준이다.

| 문항 | P | S | 판정 근거·수학 검토 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | b=1; a=1,2,5; 합 2,3,6 |
| 02 | EXEMPT | EXEMPT | 원소와 부분집합 구별; {1,2}는 부분집합 아님 |
| 03 | EXEMPT | EXEMPT | 항등함수와 상수함수; 5+3=8 |
| 04 | KEEP | KEEP | q04.png / q4-solution.svg; 합성값 2+2+3=7 |
| 05 | EXEMPT | EXEMPT | 대우의 동치; x<-1이면 x²>1 |
| 06 | EXEMPT | KEEP | q6-solution.svg; 감소 전단사 양 끝점 교환; a=-1,b=1 |
| 07 | EXEMPT | KEEP | q7-solution.svg; P⊂Q이면 p→q |
| 08 | EXEMPT | KEEP | q8-solution.svg; 닫힌구간이 열린구간 안에 있어 -2<a<3, 4개 |
| 09 | EXEMPT | EXEMPT | 드모르간과 (x-1)(y-1)>0 |
| 10 | EXEMPT | KEEP | q10-solution-v2.svg; A=[-5,3], B=(-∞,-5)∪(-1,∞); a-b=1 |
| 11 | EXEMPT | EXEMPT | 판별식 -3(a-6)(a+2)≥0; 정수 최솟값 -2 |
| 12 | EXEMPT | EXEMPT | f(t)=-9t; 역함수값 1/3 |
| 13 | EXEMPT | KEEP | q13-solution-v2.svg; (3m-1)²<5(m²+1); -1/2<m<2 |
| 14 | EXEMPT | EXEMPT | 2^6-2^4=48 |
| 15 | EXEMPT | KEEP | q15-solution.svg; Q⊂P, R⊂Pᶜ; ㄱㄴㄹ |
| 16 | EXEMPT | KEEP | q16-solution-v2.svg; A(3,0), B(0,6), 4l1l2≤45 |
| 17 | EXEMPT | KEEP | q17-solution-v2.svg; P(0,3), Q(3,4), R(4,1); PR²=20, 넓이 5π |
| 18 | EXEMPT | KEEP | q18-solution.svg; 소수 3주기와 비소수 2주기; 5+1=6 |
| 19 | EXEMPT | BENEFICIAL | q19-solution.svg 보존; 실제 t=-4,8에서 1+2교점; k=32; q19-solution.plan.json |
| 20 | EXEMPT | EXEMPT | B={5,10,15}, k≤5; 5개 |
| 21 | EXEMPT | KEEP | q21-solution-v2.svg; 최대 17, 최소 9의 두 집합 배치 |
| 22 | EXEMPT | BENEFICIAL | q22-solution.svg 보존; a=-1 접점, a=1 상수; -1≤a≤1; q22-solution.plan.json |
| 23 | EXEMPT | KEEP | q23-solution.svg; 증가함수와 역함수의 교점 y=x; 2≤k<9/4 |

집계: {"EXEMPT":31,"KEEP":13,"BENEFICIAL":2}.

신규 plan은 공식 계약 필드와 원문 조건을 정적 대조했다. 공식 shallow/full lint, 렌더, 실제 픽셀 parity는 NOT_RUN. 기존 JS/SVG/PNG 수정 없음. 후속 Codex 실행·렌더 담당.
