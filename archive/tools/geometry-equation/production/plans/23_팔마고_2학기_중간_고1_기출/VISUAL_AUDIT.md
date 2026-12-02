# 23_팔마고_2학기_중간_고1_기출 — PLAN_ONLY P/S 감사

- 기준 main: `ee22aaea0d8b6b515295283e8ecaa8a71a94219c`
- 원문: `archive/exams/original/high/h1/2mid/23_팔마고_2학기_중간_고1_기출.js`
- 원문 Blob: `d860f958ce2c760749f3cdca1b0a5486a73c5687`
- 문항 22개 / P·S 44축 / 연결 자산 11개 원격 존재 확인
- P는 문제, S는 해설. KEEP=기존 연결 자료 보존, EXEMPT=별도 그림 불필요, BENEFICIAL=기존 자료를 보존하며 실제 풀이 경계 보강. REQUIRED/BLOCKED 없음.
- 기존 SVG는 원격 Blob과 title/desc 등 정적 텍스트를 대조했다. PNG 픽셀 및 SVG 실제 화면 비교는 NOT_RUN; KEEP은 렌더 품질 PASS가 아니다. 전수 판정은 원문·해설의 수학 관계와 연결 자산 기준이다.

| 문항 | P | S | 판정 근거·수학 검토 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 원소와 부분집합 구별; ④ |
| 02 | EXEMPT | EXEMPT | a=b=1; ab=1 |
| 03 | EXEMPT | KEEP | q3-solution-v2.svg; a=-1,b=7, 합 6 |
| 04 | EXEMPT | EXEMPT | 3³+3!+3=36 |
| 05 | EXEMPT | EXEMPT | a²-2a=3, a=-1은 B에서 배제; a=3 |
| 06 | EXEMPT | EXEMPT | 서로소 가정 후 분자·분모 모두 짝수 |
| 07 | EXEMPT | KEEP | q7-solution-v2.svg; y=2x+a-5, 접점 x=0, a=8 |
| 08 | EXEMPT | EXEMPT | n=3k-1 또는 3k-2; n²의 나머지 1 |
| 09 | EXEMPT | BENEFICIAL | q9-solution-v2.svg 보존; a=9에서 3 제외, a=25에서 5 제외; m=9,n=26; q09-solution.plan.json |
| 10 | EXEMPT | EXEMPT | 2→4→8→6→2의 4주기; 100회 |
| 11 | EXEMPT | KEEP | q11-solution-v2.svg; B-A 크기 4~15; 합19 |
| 12 | EXEMPT | EXEMPT | r→t→p→q→r, s는 일방향; 3개 |
| 13 | EXEMPT | KEEP | q13-solution-v2.svg; 대칭점 (-4,2), 거리 2√10 |
| 14 | EXEMPT | EXEMPT | ㄱㄷ 참 |
| 15 | KEEP | KEEP | q15.png / q15-solution-v2.svg; y=2x+5, A(-1,3), B(-3,-1), D(-4,-3); OD=5 |
| 16 | EXEMPT | KEEP | q16-solution-v2.svg; 반사 중심 (8,2),(-4,2); 반지름 2,1; 최단 9 |
| 17 | EXEMPT | EXEMPT | m=24, k=-1; A={3,4,5,8}, B={4,5,6,9}; k+m=23 |
| 18 | EXEMPT | KEEP | q18-solution-v2.svg; y=x 및 y=x±2와 교점 4개; r²=2 |
| 19 | EXEMPT | EXEMPT | 약수 8개; 2⁸-1=255 |
| 20 | EXEMPT | KEEP | q20-solution-v2.svg; 중점 (3,0), 수직이등분선 기울기 2/3; a=2,b=-3,c=30 |
| 21 | EXEMPT | EXEMPT | (√a-√b)²≥0 |
| 22 | EXEMPT | KEEP | q22-solution.svg; 전 원 -5≤x+2y≤5; 제1사분면 최댓값 5, 하한 √5 미포함 |

집계: {"EXEMPT":33,"KEEP":10,"BENEFICIAL":1}.

신규 plan은 공식 계약 필드와 원문 조건을 정적 대조했다. 공식 shallow/full lint, 렌더, 실제 픽셀 parity는 NOT_RUN. 기존 JS/SVG/PNG 수정 없음. 후속 Codex 실행·렌더 담당.
