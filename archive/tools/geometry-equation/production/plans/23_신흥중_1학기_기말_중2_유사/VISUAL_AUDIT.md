# 23_신흥중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- 기준 main 646badd54759dedc4c5317fd68ca63d0f8485b3b, JS blob 9730c77535787f5c44f01a5f2c0d5aaf014e5446, 24문항/48축. 현행 AGENTS·archive AGENTS·visual-svg·common·outcome-method-review·git-evidence·typebank-figure-plan-execution·AUTHOR_GUIDE (blob 20ffcaf22119e78134ba6cd307d3a0351afd8637) 원격 본문 조회, 적용 §2·3-14·3-40·number-line-figure-v1. 기존 production plan 0(직전 main 디렉터리 404, 대상 경로 변화 없음).

| qid | P 판정 | S 판정 및 독립 검산 |
|---|---|---|
| 01 | REQUIRED q01-problem.plan.json — 기존 문제 SVG가 5의 열린 점 및 오른쪽 반직선을 직접 제시; 중립 눈금 필요 | BENEFICIAL q01-solution.plan.json — -0.5x<-2.5 → x>5; 정답 반직선을 해설축에 배치 |
| 02 | EXEMPT — 부등식 경계 | EXEMPT — x≤2a-8, 최대3 → a=11/2 |
| 03 | EXEMPT — 해 대입 | EXEMPT — a=3,b=-2, 차5 |
| 04 | EXEMPT — 나이 연립식 | EXEMPT — x+6=2(y-6),x-6=y+6 → x-2y=-18,x-y=12 |
| 05 | EXEMPT — 대입 | EXEMPT — ② 두 식 성립 |
| 06 | EXEMPT — 대입 | EXEMPT — x=-4, -4a-2=14 → a=-4 |
| 07 | EXEMPT — 분모 제거 | EXEMPT — 3x+6y=-2,x-2y=10 |
| 08 | EXEMPT — 일치 조건 | EXEMPT — x-3y/4=3 → a=-3/4 |
| 09 | EXEMPT — 함수 정의 | EXEMPT — ②③ 여러 대응값 |
| 10 | EXEMPT — 함숫값 | EXEMPT — a=4,f(2)=-2 |
| 11 | EXEMPT — 일차함수 분류 | EXEMPT — ②④ |
| 12 | EXEMPT — 증가·감소 문장 | BENEFICIAL q12-solution.plan.json — Δx=4,Δy=-12 → m=-3,② |
| 13 | EXEMPT — 기존 두 점 SVG | BENEFICIAL q13-solution.plan.json — m=2,y절편 -4, y=2x-4 |
| 14 | EXEMPT — 절편 계산 | EXEMPT — x=-1/3,y=0 → a=-2,y절편 -1 |
| 15 | EXEMPT — 평행이동 계수 | EXEMPT — a=-1/4,b=-8,곱2 |
| 16 | EXEMPT — 평행이동 문장 | BENEFICIAL q16-solution.plan.json — -1=-8+k → k=7 |
| 17 | EXEMPT — 평행 조건 문장 | BENEFICIAL q17-solution.plan.json — m=-3, -2=-3+b→b=1 |
| 18 | EXEMPT — 직선 성질 | EXEMPT — ③④; y=-3x-4의 음의 기울기 및 절편 |
| 19 | REQUIRED — 기존 연결 제거 필요, 새 plan 없음 — REQUIRED_REMOVE: 기존 SVG가 감소·양의 y절편인 정답 개형과 (0,2),(2,0)을 직접 표시. 발문만으로 해결 가능; 새 P 그림 없음, 연결 제거 후속 Codex | BENEFICIAL q19-solution.plan.json — -b<0,a>0 → ④; 대표 개형을 S로만 보존 |
| 20 | EXEMPT — 온도 변화 문장 | BENEFICIAL q20-solution.plan.json — 분당6도, y=6x+10, y=100→15분 |
| 21 | EXEMPT — 비용 비교 문장 | BENEFICIAL q21-solution.plan.json — 4000+80x<120x → x>100, 최소101; (100,12000) 교점 |
| 22 | EXEMPT — 가감법 | EXEMPT — 4x+6y=14,4x-6y=2→(2,1) |
| 23 | EXEMPT — 두 점 문장 | BENEFICIAL q23-solution.plan.json — m=-3,b=1 |
| 24 | EXEMPT — 절편 계산 | EXEMPT — 0=-4x/3+8→x=6,y절편8 |

## 증거·보존
- P REQUIRED 2(신규 plan 1, 기존 연결 제거 1), EXEMPT 22; S BENEFICIAL 9, EXEMPT 15. 신규 CONTENT_OPEN/ENGINE_CAPABILITY_PENDING 없음. 기존 문제 SVG 3개 원격 본문/title/desc 및 수식·좌표 글리프 정적 검토: 01:e2d7d442b7f1ddaf3073eb731e1324b478511b35, 13:10fc0e83a4be8f270a13e7eccd9a8ba070fa04f9, 19:6429e38f263847b9a7dcce3983cf31d8a18c6087. 기존 P SVG 모두 보존. 실제 렌더·픽셀·학생 화면·정답 노출 최종 검수 NOT_RUN.
- 순천여중 q19-P는 A,B,C의 정확한 조건 관계는 유지하되 유도된 숫자 절편·좌표·기울기를 눈금 또는 라벨로 표시하지 않는 중립 도형. 신흥중 q01-P는 양측 후보 경계에 TICK만 표시, 열린/닫힌 점 및 해집합 반직선 없음. q19-P는 새 그림이 필요하지 않으므로 기존 연결 제거를 권고하며 파일 자체는 보존. 세 REQUIRED 모두 아직 현행 JS에 반영되지 않았음. q18-S 순천과 q19-S 신흥의 계수는 부호 조건에 맞는 대표 예시. 순천 q20/q24 기존 해설 단위 ext 오탈자 별도 기록, JS 수정 없음.
- 열린 PR 188건 제목/본문, 187건 변경 경로 직접 확인, 두 대상 직접 충돌 0. #956 기존 GitHub 422 기록 유지(재시도 없음). 기존 CONTENT_OPEN·ENGINE_CAPABILITY_PENDING·다른 WIP 보존.
- plan 원격 HEAD e2d8deed8bff12fbf6c63a5d6b52cafa9d86239a 재독: JSON 20/20, sourceQuote 38/38(12~40자 연속 원문), mappedTo 79/79 실재 경로, 독립 좌표·기울기·넓이·증감·부등식 경계 산술 109/109 PASS. 학교별 JSON 10, quote17, mapped34, 산술51. compare 신규 JSON 20개, 감사서 2개 추가. 최신 main b64993bf7a6a01c5ece90c5961a0d2602e069142, 착수 이후 13커밋, 대상 변경 0.
- 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 git diff, 실제 DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결 NOT_RUN. 후속 Codex 담당. 기존 JS/PNG/SVG/메타/4-slot/엔진 불변. 운영병합은 plan 보존이며 학생 출고 승인 아님.
