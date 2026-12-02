# VISUAL_AUDIT — 20_연향중_1학기_기말_중2_유사

기준 main: `0718c18fb791993db1ebaf44a09bf621ef47b311`
JS blob: `255912e7cdd7efdf2a6ddd7c4d3269ca493d5c9a`
23문항 / P·S 46축. R0/B12/E34/BLOCKED0. 신규 해설 plan 12개. PLAN_ONLY.

| 문항 | P | S | 수학 검산 |
|---|---|---|---|
| 1 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | ③: x−2y=5 |
| 2 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | ①: 11≠10 |
| 3 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | ④: (2,1) 양식 성립 |
| 4 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | ②: 4㉠+3㉡ |
| 5 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | (5,3) |
| 6 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | a=15 |
| 7 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | ③: 13x+30y=17; x−2y=8 |
| 8 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q08-solution.plan.json | ②: 1에 여러 짝수 |
| 9 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | ④·⑤: 반비례 및 이차식 |
| 10 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | 15 |
| 11 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | a=5; f(4)=−7 |
| 12 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q12-solution.plan.json | ④·⑤: 제2·4사분면; (−1,3) |
| 13 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q13-solution.plan.json | ②: |5| 최대 |
| 14 | EXEMPT / 기존 SVG: 원점과 (5,4), 미지 기울기; 수식·좌표 구조 보존 | BENEFICIAL / q14-solution.plan.json | 4/5 |
| 15 | EXEMPT / 기존 SVG: (-2,6), x=3인 P, 미지 p; 축 배율 UNEQUAL_UNIT_DECLARED, 해설은 확정 좌표 | BENEFICIAL / q15-solution.plan.json | −9 |
| 16 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q16-solution.plan.json | −12 |
| 17 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q17-solution.plan.json | −2+4−2+4=4 |
| 18 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q18-solution.plan.json | p=3,q=10; 7 |
| 19 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q19-solution.plan.json | −5,5 |
| 20 | EXEMPT / 기존 SVG: (0,4)와 x축 P, 미지 p; 해설은 확정 절편 | BENEFICIAL / q20-solution.plan.json | b=4,p=6 |
| 21 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 대수 계산·정의·대입으로 충분 | m=3,n=7 |
| 22 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q22-solution.plan.json | 6km,4km |
| 23 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q23-solution.plan.json | 13 |

기존 P SVG blob:
- q14: fb813533374ff6d1cb4a767dbd59ddcc12941db3
- q15: f6d67025cb18a2e124c19ff83071dcf6008a661b
- q20: 65b3897d29bede5af8dc79fd609f28a4a8e257f4

q08-S는 무한 대응 전체가 아닌 반례 1→2,4,6의 유한 예시. q13-S는 다섯 직선의 기울기 비교. q14/15/20-S는 기존 P와 별도로 계산한 변화량·미지 좌표·절편을 표현. q15-P의 원본 축 배율은 동일하지 않으므로 시각 각도를 기울기의 수치로 해석하지 않는다.

sourceQuote 35개: 실제 JS 문자열의 12~40자 연속 인용 및 mappedTo 실경로 정적 확인. JSON parse 및 그래프 창 내 점 확인. 수학 검산은 위 표. 공식 shallow/full lint·DRAWN_FEATURE_PARITY·엔진 실행·렌더·학생 화면·정규 로컬 git diff NOT_RUN. 기존 SVG XML/접근성 및 구조 조회, 실물 렌더 NOT_RUN. 열린 PR 188건, 187건 변경 경로 확인(직접 충돌 0), #956 기존 EVIDENCE_DEBT 유지. 기존 JS·SVG·PNG·메타·4-slot·엔진·타 WIP 불변. 기존 main 오류와 신규 CI 결과는 별도 확인.
