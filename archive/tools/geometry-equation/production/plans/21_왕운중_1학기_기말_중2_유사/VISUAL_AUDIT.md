# VISUAL AUDIT — 21_왕운중_1학기_기말_중2_유사

기준 main: `b5176db58b98e30685c34b33c39d4754af42a52b`
JS blob: `dad4f098559f4d360366b0e03283efb468c6309f`
24문항 / P·S 48축. PLAN_ONLY. 공식 shallow/full lint, 렌더, DRAWN_FEATURE_PARITY: NOT_RUN. 기존 SVG 원격 XML·title·desc 확인; 실제 픽셀 검수 NOT_RUN.

| 문항 | P | S | 수학 검산 |
|---|---|---|---|
| 1 | EXEMPT / 발문·식 충분 | BENEFICIAL / q01-solution.plan.json | ① −7 |
| 2 | EXEMPT / 발문·식 충분 | EXEMPT / 대입·계산·분류 충분 | ③ x>7/a |
| 3 | EXEMPT / 발문·식 충분 | BENEFICIAL / q03-solution.plan.json | ② 3/2 |
| 4 | EXEMPT / 발문·식 충분 | BENEFICIAL / q04-solution.plan.json | ④ 13편 |
| 5 | EXEMPT / 발문·식 충분 | EXEMPT / 대입·계산·분류 충분 | ②⑤ |
| 6 | EXEMPT / 발문·식 충분 | BENEFICIAL / q06-solution.plan.json | ① (2,5/2),(4,3/2),(6,1/2) |
| 7 | EXEMPT / 발문·식 충분 | BENEFICIAL / q07-solution.plan.json | ③ 11 |
| 8 | EXEMPT / 발문·식 충분 | BENEFICIAL / q08-solution.plan.json | ⑤ −24 |
| 9 | EXEMPT / 발문·식 충분 | EXEMPT / 대입·계산·분류 충분 | ② 624 |
| 10 | EXEMPT / 발문·식 충분 | EXEMPT / 대입·계산·분류 충분 | ④ y=5000−400x |
| 11 | EXEMPT / 발문·식 충분 | EXEMPT / CONTENT_OPEN 해설 불일치 | ① 정답 일치, 설명 ②~⑤ 대조 필요 |
| 12 | EXEMPT / 발문·식 충분 | BENEFICIAL / q12-solution.plan.json | ③ −3 |
| 13 | EXEMPT / 발문·식 충분 | BENEFICIAL / q13-solution.plan.json | ⑤ 17/2 |
| 14 | EXEMPT / 발문·식 충분 | BENEFICIAL / q14-solution.plan.json | ② −1 |
| 15 | EXEMPT / 발문·식 충분 | BENEFICIAL / q15-solution.plan.json | ④ 1 |
| 16 | EXEMPT / 발문·식 충분 | BENEFICIAL / q16-solution.plan.json | ③ 2/3≤a≤3 |
| 17 | REQUIRED / q17-problem.plan.json (교체 후보) | BENEFICIAL / q17-solution.plan.json | ① 2/3, 양쪽 넓이6 |
| 18 | EXEMPT / 발문·식 충분 | BLOCKED / CONTENT_OPEN | CONTENT_OPEN: a=0,b<0도 가능 |
| 19 | EXEMPT / 발문·식 충분 | BENEFICIAL / q19-solution.plan.json | ④ x−y+3=0 |
| 20 | EXEMPT / 기존 SVG 보존 | BENEFICIAL / q20-solution.plan.json | ② P=(1,3), 합4 |
| 21 | EXEMPT / 발문·식 충분 | EXEMPT / 대입·계산·분류 충분 | x=3,y=−2 |
| 22 | EXEMPT / 발문·식 충분 | EXEMPT / 대입·계산·분류 충분 | 10회,14회 |
| 23 | EXEMPT / 발문·식 충분 | BENEFICIAL / q23-solution.plan.json | a=−1,2,1; 곱−2 |
| 24 | EXEMPT / 기존 SVG 보존 | BENEFICIAL / q24-solution.plan.json | a=−5,b=−7; x<−7/5 |

R1/B16/E30/BLOCKED1. 신규 plan 17개. JS·SVG·PNG·메타·4-slot·엔진·기존 _plans 보존.
CONTENT_OPEN: q11 정답 ①은 맞으나 ②~⑤ 해설이 실제 보기의 명제를 그대로 반박하지 않는다. q18은 a=0,b<0일 때 x=-b>0인 수직선도 제2사분면을 지나지 않는다. q17-P 기존 SVG가 정확히 기울기 2/3인 직선을 그려 정답 단서 가능성. 새 P plan은 미지 직선을 생략한 교체 후보이고 기존 자산과 연결은 보존. q03 제2사분면의 열린 구간과 경계까지의 넓이 구분.
열린 PR 192건: 이전 190건 직접 충돌 없음, 신규 #4156 36경로 충돌 없음. #956 100/133 확인, 잔여 33개 API422 EVIDENCE_DEBT. main 8커밋 전진 31경로에 대상·계약 변경 없음. 기존 main CI 결함은 이전 기록으로 보존, 현재 CI 신규/상속 판정 NOT_RUN.
