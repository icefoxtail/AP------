# 24_왕운중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- main 6d606fe130d9195b6a9f1d4fb8a3b257799ffc91, JS blob 746e57f7a27446106e089885b8826995b39b7b4e, 24문항/48축, 중2. 기존 production plan 디렉터리 없음(직전 조회 및 현재 대상 경로 확인). 현행 AGENTS·visual-svg·AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §2·3-8·3-14·3-40 참조. P/S 각각 신규 필요성 판단. 기존 자산 보존, plan은 미렌더/미연결.

| qid | P 판정 | S 판정 및 독립 검산 |
|---|---|---|
| 01 | EXEMPT — 함수 대입 | EXEMPT — f(3)=7 |
| 02 | EXEMPT — 해 대입 | EXEMPT — 3×4-2=10 |
| 03 | EXEMPT — 평행이동 | EXEMPT — a=4,b=-3,합1 |
| 04 | EXEMPT — 가감 | EXEMPT — x=2,y=3,합5 |
| 05 | EXEMPT — 함수 정의 | EXEMPT — ⑤ 약수 여러 개 |
| 06 | EXEMPT — 절편 | EXEMPT — a=6,b=3,합9 |
| 07 | EXEMPT — 부등식 | EXEMPT — x+6<5 → x<-1 |
| 08 | EXEMPT — 일차함수 | EXEMPT — ㄱㄹ ④ |
| 09 | EXEMPT — 속력 거리 | EXEMPT — (8-x)/2+x/4=3 →4 |
| 10 | EXEMPT — 둘레 | EXEMPT — 4x+8≤64 →14 |
| 11 | EXEMPT — 절편 문장 | BENEFICIAL q11-solution.plan.json — 6/3=2 |
| 12 | EXEMPT — 평행 | EXEMPT — y=-3x+5와 y=-3x+2, ④ |
| 13 | EXEMPT — 일치 | EXEMPT — a=6,b=-4,합2 |
| 14 | EXEMPT — 수직선 | EXEMPT — x=-3 |
| 15 | EXEMPT — 정수해 | EXEMPT — y=1,3,5,7,9 →5개 |
| 16 | EXEMPT — 계수비 | EXEMPT — a=-3,b=-4,곱12 |
| 17 | EXEMPT — 문장 부호 조건 | CONTENT_OPEN — CONTENT_OPEN: b=0인 경우 누락. a<0,b≤0이며 b=0이면 x=-1/a>0, y=ax는 제1·3사분면을 모두 지나지 않으므로 제1사분면 제외는 모든 허용 경우에 성립하지만 b=0일 때 선택지 ③도 해당한다. b≠0 전제 누락으로 단일 정답 표현 보완 필요. a=0은 일차함수 조건 제외 |
| 18 | EXEMPT — 기존 형 이동 그래프 | BENEFICIAL q18-solution.plan.json — 형 250m/분, 만남8분, 동생125m/분, 도착12분(일정 속력 전제) |
| 19 | EXEMPT — 자연수 경계 | EXEMPT — 2<a/3≤3 → 6<a≤9 |
| 20 | REQUIRED q20-problem.plan.json — 기존 두 수직선은 직사각형 관계 부족 | BENEFICIAL q20-solution.plan.json — 면적16, min4/5,max8, 중심(3,5)에서 a=2, ㄱㄴㄷ |
| 21 | EXEMPT — 해 대입 | EXEMPT — y=3,a=4 |
| 22 | EXEMPT — 평행이동 | EXEMPT — 3=-4+k+4 → k=3 |
| 23 | EXEMPT — 두 점 기울기 | BENEFICIAL q23-solution.plan.json — m=2,b=5 |
| 24 | EXEMPT — 가격 부등식 | EXEMPT — 120000<5000x → x>24, 최소25 |

## 보존·검증
- P REQUIRED 1, EXEMPT 23; S BENEFICIAL 4, CONTENT_OPEN 1, EXEMPT 19. 신규 JSON 5개. 기존 P SVG blob 18:20272a51f8619b4213e9ce5f9395f3076eb4a9e3, 20:a48f086c15442659018153d56a01df29cb4e4e13. 원격 본문·title/desc·라벨 글리프 정적 확인; 기존 15-P는 넓이 그래프, 20-P는 범위 수직선으로 실제 문제 도형 부족. 기존 자산 변경 없이 계획만 보완. 실제 픽셀/화면 가독성·정답 노출 검사는 NOT_RUN.
- 연향 q15 P는 BP=4의 예시 위치(정답 BP=8 아님), 구하는 시간·BP·PC 수치 미표기. 왕운 q20 P는 네 주어진 직선과 경계만, 중심·경계 기울기·면적 답 미표기. 왕운 q17 S b=0 누락 기록, 기존 JS 수정 범위 밖. 연향 q23 배수 중 최초 교점 명시; 이후 두 통이 빈 상태도 동일하므로 최초 시점 전제 주의. 왕운 q18은 풀이의 일정 속력 전제를 따른다.
- 열린 PR 188건 제목·본문, 187건 변경경로 조회 성공, 두 대상 직접 충돌 0; #956은 직전 422 확인 기록으로 미조회(재시도 없음). 다른 WIP·OPEN·ENGINE_CAPABILITY_PENDING 보존.
- sourceQuote 12~40자 원문 연속 부분 및 mappedTo 실제 경로 작성 시 검사. 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 diff, 실제 DRAWN_FEATURE_PARITY, 렌더/실물/화면/JS 연결 NOT_RUN; 후속 Codex. JS/PNG/SVG/메타/4slot/엔진 불변.

- 최종 plan 원격 HEAD 52d87eb86093b7a86bf987bb713e882f8c3baf41 재독: JSON 12/12, sourceQuote 31/31(12~40자 연속 원문), mappedTo 67/67 실재 경로, 독립 산술 67/67 PASS. 원격 GitHub compare 변경 14개 모두 신규 plan 12개와 감사서 2개. 최신 main 6d606fe130d9195b6a9f1d4fb8a3b257799ffc91, 착수 이후 0커밋, 대상 직접 변경 0. 공식 lint·관련 비렌더 테스트·정규 로컬 diff·실물 검사 NOT_RUN. plan 보존 병합이며 출고 승인 아님.
