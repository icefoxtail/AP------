# VISUAL AUDIT — 21_팔마중_1학기_기말_중2_유사

기준 main: `e4d45b323903ad14c94d2c92cb66b1570074a125`
JS blob: `661901b34c887b97efd56b5b066241640a85fa01`
24문항 / P·S 48축. PLAN_ONLY. 공식 shallow/full lint, 렌더, DRAWN_FEATURE_PARITY, 로컬 git diff NOT_RUN. 기존 SVG 원격 XML/title/desc 확인, 실물 픽셀/학생 화면 NOT_RUN.

| 문항 | P | S | 수학 검산 |
|---|---|---|---|
| 1 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | ④ ㉠×5−㉡×4 |
| 2 | EXEMPT / 발문·식 충분 | BENEFICIAL / q02-solution.plan.json | ① a=−12 |
| 3 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | ③ (4,−10),10 |
| 4 | EXEMPT / 발문·식 충분 | BENEFICIAL / q04-solution.plan.json | ⑤ (−2,3),a=3,b=−2 |
| 5 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | ② x=3,y=2, 합5 |
| 6 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | ④ 257 |
| 7 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | ③ 소수8개 |
| 8 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | ① a=3,b=2,합5 |
| 9 | EXEMPT / 발문·식 충분 | BENEFICIAL / q09-solution.plan.json | ⑤ k=−6 |
| 10 | EXEMPT / 발문·식 충분 | BENEFICIAL / q10-solution.plan.json | ② y=−3x/4−2 |
| 11 | EXEMPT / 발문·식 충분 | BENEFICIAL / q11-solution.plan.json | ④ 8π |
| 12 | EXEMPT / 발문·식 충분 | BENEFICIAL / q12-solution.plan.json | ③ (25−3)/2=11 |
| 13 | EXEMPT / 발문·식 충분 | BENEFICIAL / q13-solution.plan.json | ① −4≤k<3,합−1 |
| 14 | EXEMPT / 발문·식 충분 | BENEFICIAL / q14-solution.plan.json | ⑤ k=10 |
| 15 | EXEMPT / 기존 SVG 보존 (정답 단서 검토) | BENEFICIAL / q15-solution.plan.json | ② 절편 −3,4 |
| 16 | EXEMPT / 발문·식 충분 | BENEFICIAL / q16-solution.plan.json | ④ y절편3 |
| 17 | EXEMPT / 발문·식 충분 | BENEFICIAL / q17-solution.plan.json | ③ a=2,b=−2,합0 |
| 18 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | ① x=−4 |
| 19 | EXEMPT / 발문·식 충분 | BENEFICIAL / q19-solution.plan.json | ⑤ (2,1),합3 |
| 20 | EXEMPT / 발문·식 충분 | BENEFICIAL / q20-solution.plan.json | ② −3<m<−1 |
| 21 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | a=2,b=−1; (3,−1) |
| 22 | EXEMPT / 발문·식 충분 | EXEMPT / 식·대입·분류 충분 | 1000원,1300원 |
| 23 | EXEMPT / 발문·식 충분 | BENEFICIAL / q23-solution.plan.json | y=−6x+28,4km |
| 24 | EXEMPT / 기존 SVG 보존 | BENEFICIAL / q24-solution.plan.json | A:3x/5+4,B:4x/5;20분,위치16 |

R0/B15/E33/BLOCKED0. 신규 plan 15개. 기존 JS·SVG·PNG·메타·4-slot·엔진·시험지 옆 _plans 보존.

CONTENT_OPEN 검토: q15-P는 발문에 식만 주고 절편을 묻는데 직선의 부호가 선택지 배제 단서가 될 수 있다. 기존 P 연결 보존, 후속 내용 검수에서 그림 제거 여부 검토. q24-P는 시간·위치 값만 수직선에 놓았으며 교점·정답 노출 없음. q12-S는 제1사분면의 네 경계 사각형(큰 삼각형−작은 삼각형)만 색칠. q02-S 근접 평행선, q23-S 이종 물리 단위 축 배율은 후속 렌더 가독성 확인.

기존 P SVG SHA: q15 06a4e012dfaf575e6e796c5ac1ca0bd24ab318c3; q24 1f74f8d76e5163f061b39f0b60e0a4c6737b78f9.

열린 PR 189건 중 188건 변경 경로 전수 확인, 직접 충돌 0. #956 100/133 경로 확인, 잔여 33 기존 API422 EVIDENCE_DEBT 유지. 기존 CI 결함 기록 유지, 현행 CI 판정 별도 확인.
