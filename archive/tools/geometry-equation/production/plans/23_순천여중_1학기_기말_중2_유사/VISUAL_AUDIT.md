# 23_순천여중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- 기준 main 646badd54759dedc4c5317fd68ca63d0f8485b3b, JS blob 51e33af4b58b43e17e9a1d75f5ca56b5902c31cb, 24문항/48축. 현행 AGENTS·archive AGENTS·visual-svg·common·outcome-method-review·git-evidence·typebank-figure-plan-execution·AUTHOR_GUIDE (blob 20ffcaf22119e78134ba6cd307d3a0351afd8637) 원격 본문 조회, 적용 §2·3-14·3-40·number-line-figure-v1. 기존 production plan 0(직전 main 디렉터리 404, 대상 경로 변화 없음).

| qid | P 판정 | S 판정 및 독립 검산 |
|---|---|---|
| 01 | EXEMPT — 식 분류 | EXEMPT — ㄹㅁㅂ 3개; ㄴ x항 소거 |
| 02 | EXEMPT — 해 대입 | EXEMPT — 2(a-1)+3a-23=0 → a=5 |
| 03 | EXEMPT — 대입법 판단 | EXEMPT — ④ x-(-3x)=4 |
| 04 | EXEMPT — 기존 구매 조건 두 직선 SVG | BENEFICIAL q04-solution.plan.json — 2x+y=6000,x+y=3500 → x=2500,y=1000; 교점 추가 |
| 05 | EXEMPT — 순서쌍 목록 | EXEMPT — 공통 자연수 해 (2,4) |
| 06 | EXEMPT — 비율 대입 | EXEMPT — x=2k,y=3k,12k=36 → x=6,y=9,a=3 |
| 07 | EXEMPT — 기존 A,B 중립 직선 SVG | BENEFICIAL q07-solution.plan.json — x+y=4,2x-y=5 → (3,1), 차2 |
| 08 | EXEMPT — 가감·대입 판단 | EXEMPT — 현수, 찬영만 옳음 |
| 09 | EXEMPT — 공통해 | EXEMPT — x-y=1,2x-y=3 → (2,1), a=1,b=0,합1 |
| 10 | EXEMPT — 해 대입 | EXEMPT — b=3,-2a-6=2→a=-4,2a-b=-11 |
| 11 | EXEMPT — 나이 연립식 | EXEMPT — x+y=54,x-2y=12 → (40,14), 차26 |
| 12 | EXEMPT — 함수 정의 | EXEMPT — ④ 생일별 키 하나(정의역은 해당 생일) |
| 13 | EXEMPT — 함숫값 대입 | EXEMPT — f(-4)=1≠-1, ① |
| 14 | EXEMPT — 기울기·절편 판단 | EXEMPT — x=3일 때 y=0≠-4, ① |
| 15 | EXEMPT — 기존 주어진 두 점 SVG | BENEFICIAL q15-solution.plan.json — 가로4, 세로2, 기울기1/2, y=x/2-2 |
| 16 | EXEMPT — 평행이동 문장 | BENEFICIAL q16-solution.plan.json — y=-2x/3+4, x절편6 |
| 17 | EXEMPT — 평행 조건 문장 | BENEFICIAL q17-solution.plan.json — (a-2)/(-9)=2/3 → a=-4 |
| 18 | EXEMPT — 기존 감소 개형 SVG, (0,2)는 대표 배치 | BENEFICIAL q18-solution.plan.json — a<0,b<0, y=-ax-b는 증가 및 양의 y절편 → 제4사분면 제외 |
| 19 | REQUIRED q19-problem.plan.json — 기존 삼각형 SVG의 수치 눈금으로 미지 절편을 추정 가능; 중립 도형 필요 | BENEFICIAL q19-solution.plan.json — A(-3,0),C(0,1), 높이3, (b-1)×3/2=12 → b=9,a=3, 합12 |
| 20 | EXEMPT — 용수철 변화량 문장 | EXEMPT — 25+52/4=38; 해설의 ext 단위 표기 오류는 JS 수정 범위 밖 |
| 21 | EXEMPT — 분모 제거 | EXEMPT — 3x-4y=1,3x-2y=5 → (3,2),합5 |
| 22 | EXEMPT — 자릿수 연립식 | EXEMPT — x+y=8,y-x=4 → x=2,y=6,286 |
| 23 | EXEMPT — 두 점 문장 | BENEFICIAL q23-solution.plan.json — m=1,b=4,x절편 -4 |
| 24 | EXEMPT — 연료량 문장 | BENEFICIAL q24-solution.plan.json — 1500/25=60, y=60-x/25, y=35→x=625; 해설 ext 단위 표기 보존 |

## 증거·보존
- P REQUIRED 1(신규 plan 1, 기존 연결 제거 0), EXEMPT 23; S BENEFICIAL 9, EXEMPT 15. 신규 CONTENT_OPEN/ENGINE_CAPABILITY_PENDING 없음. 기존 문제 SVG 5개 원격 본문/title/desc 및 수식·좌표 글리프 정적 검토: 04:719f28a2d6f191724b9d41e4b5f8fac218b6e3a6, 07:a1fe99e6f1fb2716e5cea100973cec190514b1df, 15:13a53d4fdd4f32254769ca013660d4bbc02b86e6, 18:cf54392340f08f8c37fd896491d8fbaeaa8feb5b, 19:b48e601d799164b92cc8660acd439ddbdff7f0ce. 기존 P SVG 모두 보존. 실제 렌더·픽셀·학생 화면·정답 노출 최종 검수 NOT_RUN.
- 순천여중 q19-P는 A,B,C의 정확한 조건 관계는 유지하되 유도된 숫자 절편·좌표·기울기를 눈금 또는 라벨로 표시하지 않는 중립 도형. 신흥중 q01-P는 양측 후보 경계에 TICK만 표시, 열린/닫힌 점 및 해집합 반직선 없음. q19-P는 새 그림이 필요하지 않으므로 기존 연결 제거를 권고하며 파일 자체는 보존. 세 REQUIRED 모두 아직 현행 JS에 반영되지 않았음. q18-S 순천과 q19-S 신흥의 계수는 부호 조건에 맞는 대표 예시. 순천 q20/q24 기존 해설 단위 ext 오탈자 별도 기록, JS 수정 없음.
- 열린 PR 188건 제목/본문, 187건 변경 경로 직접 확인, 두 대상 직접 충돌 0. #956 기존 GitHub 422 기록 유지(재시도 없음). 기존 CONTENT_OPEN·ENGINE_CAPABILITY_PENDING·다른 WIP 보존.
- plan 원격 HEAD e2d8deed8bff12fbf6c63a5d6b52cafa9d86239a 재독: JSON 20/20, sourceQuote 38/38(12~40자 연속 원문), mappedTo 79/79 실재 경로, 독립 좌표·기울기·넓이·증감·부등식 경계 산술 109/109 PASS. 학교별 JSON 10, quote21, mapped45, 산술58. compare 신규 JSON 20개, 감사서 2개 추가. 최신 main b64993bf7a6a01c5ece90c5961a0d2602e069142, 착수 이후 13커밋, 대상 변경 0.
- 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 git diff, 실제 DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결 NOT_RUN. 후속 Codex 담당. 기존 JS/PNG/SVG/메타/4-slot/엔진 불변. 운영병합은 plan 보존이며 학생 출고 승인 아님.
