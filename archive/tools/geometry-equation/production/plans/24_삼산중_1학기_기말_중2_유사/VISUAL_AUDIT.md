# 24_삼산중_1학기_기말_중2_유사 — P/S 전수 감사 (PLAN_ONLY)

- 기준 main 65bc539cb87b5260978813acea7e59ed26d1cc0a, JS blob 43f1d9d1163f18886c0b88e8778bc9f50153065b, 24문항/48축. 현행 AGENTS·archive AGENTS·visual-svg·common·outcome-method-review·git-evidence·typebank-figure-plan-execution·AUTHOR_GUIDE (blob 20ffcaf22119e78134ba6cd307d3a0351afd8637) 원격 본문 조회. 적용 §2·3-8·3-9·3-14·3-40. P/S 독립 필요성 판정. 기존 production plan 0(직전 main 디렉터리 404 확인).

| qid | P 판정 | S 판정 및 검산 |
|---|---|---|
| 01 | EXEMPT — 해 대입 | EXEMPT — ② |
| 02 | EXEMPT — 해 대입 | EXEMPT — b=2,a=-1,곱 -2 |
| 03 | EXEMPT — 정수해 | EXEMPT — (1,8),(3,5),(5,2) 3개 |
| 04 | EXEMPT — 함수 정의 | EXEMPT — ④ 약수 여러 개 |
| 05 | EXEMPT — 함수값 | EXEMPT — -10+5=-5 |
| 06 | EXEMPT — 일차함수 분류 | EXEMPT — ⑤ |
| 07 | EXEMPT — 평행이동 대입 | EXEMPT — -4=-9+k→5 |
| 08 | EXEMPT — 직선과 축 조건 | BENEFICIAL q08-solution.plan.json — x절편4,y절편12, 넓이24 |
| 09 | EXEMPT — 기존 수직선 SVG | EXEMPT — x=-3, b=0,a=2, 차 -2; 기존 그림 충분 |
| 10 | EXEMPT — 세로선과 사선 | BENEFICIAL q10-solution.plan.json — x=-3, y=4,합1 |
| 11 | EXEMPT — 기울기 | EXEMPT — -2/(k-2)=1/4→-6 |
| 12 | EXEMPT — 기존 여섯 직선 SVG | BENEFICIAL q12-solution.plan.json — ㄴ,ㅁ |
| 13 | EXEMPT — 게임 횟수 | EXEMPT — 4x-3y=6,-3x+4y=13→x+y=19, +4=23 |
| 14 | EXEMPT — 평행이동·절편 | EXEMPT — 기울기 -3/2,b=4,x절편8/3 |
| 15 | EXEMPT — 기존 두 절편 SVG | EXEMPT — 기울기 -1/4, y=-x/4+2; 기존 두 점과 식 충분 |
| 16 | EXEMPT — 연립식 대입 | EXEMPT — y=2x, x=2,y=4,k=-0.3 |
| 17 | EXEMPT — 기존 두 식과 교점 SVG | EXEMPT — 2a+1=5,2b-2=4→a=2,b=3,차 -1 |
| 18 | EXEMPT — 두 축 위 교점 | BENEFICIAL q18-solution.plan.json — (4,0),(0,6)→a=-3/2,b=6,b/a=-4 |
| 19 | EXEMPT — 기존 이동점 직사각형 SVG | BENEFICIAL q19-solution.plan.json — BP=10-x, y=3(10-x), y=18→x=4 |
| 20 | EXEMPT — 기존 세 직선 SVG | BENEFICIAL q20-solution.plan.json — 교점(-2,6),(8,6),(2,2), 넓이20 |
| 21 | EXEMPT — 절편·기울기 | EXEMPT — -4,5, y=5x/4+5, 증가 |
| 22 | EXEMPT — 온도 감소 | EXEMPT — y=34-3x, y=22→4시간 |
| 23 | EXEMPT — 기존 세 직선 개형 SVG | BENEFICIAL q23-solution.plan.json — y=2x+3,3x-3,2x-5, 교점(6,15),(-2,-9), 두 직선 평행 |
| 24 | EXEMPT — 연립식 | EXEMPT — x+y=3,4x+2y=10→2,1 |

## 증거·보존
- P EXEMPT 24; S BENEFICIAL 7, CONTENT_OPEN 0, EXEMPT 17. REQUIRED 0. 기존 문제 이미지 7개 원격 SVG title/desc 및 라벨 글리프 정적 검토: 09:f878724206b464fe1b2662eb39ecda5e7974d44f, 12:82b07bc137af19bc3c25f278b0e4f33a0960c01c, 15:8b8719aa59d8aa7129b9c133e6214564bcc41a7f, 17:e6a4ce48f5d2cafad33a2f7bf76f9fb453e18eed, 19:c191a131678abb07bd2375f3c14ff1b2b766b043, 20:527585a97ac5483fef1aa53734894f966e065136, 23:5b4d9ca32f1ad0283e919c10222e1f3820ae3603. 실제 렌더·정답 노출/가독성 픽셀 검수 NOT_RUN. 기존 이미지 재사용 또는 발문만으로 해결 가능 판단. 새 S는 신규 시각관계를 실제 plan에 추가.
- 금당 q18의 원문 조건 문제는 JS 수정 범위 밖; 기존 WIP·OPEN·ENGINE_CAPABILITY_PENDING 보존. 금당 q13·16·17·20은 수학 조건을 만족하는 예시 배치. q21 POLAR_POINT 각도 작도. q24 실제 넓이 비를 보존한다. 삼산 q12 대표 개형 계수는 예시.
- 열린 PR 188건 제목/본문, 187건 변경 경로 직접 확인 결과 대상 충돌 0; #956 기존 GitHub 422 유지, 재시도하지 않음. 기존 JS/PNG/SVG/메타/4-slot/엔진 변경 없음.
- plan 원격 HEAD 081a8af506d2f89a28cc53668ef157abf4f31c3c 재독: JSON 15/15, sourceQuote 34/34(12~40자 원문 연속), mappedTo 77/77 실재 경로, 독립 길이·평행·각·직교·넓이·교점 산술 98/98 PASS. GitHub compare 신규 JSON 15개 확인, 감사서 2개 추가. 최신 main ee22aaea0d8b6b515295283e8ecaa8a71a94219c, 착수 이후 2커밋, 대상 변경 0.
- 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 git diff, 실제 DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결 NOT_RUN. 후속 Codex 담당. 운영병합은 plan 보존이며 출고 승인 아님.
