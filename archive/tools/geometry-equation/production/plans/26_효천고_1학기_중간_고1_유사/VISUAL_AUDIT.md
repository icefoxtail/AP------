# 26_효천고_1학기_중간_고1_유사 — P/S 독립 시각 감사 (PLAN_ONLY)

- Source JS Blob: `a0c8960baaf6f9a0498a440f037c3da33f7bc874`
- 착수 main: `845e4e25d941b3ad93368bfc465f41ac6d4f5e87`; 작업 기준 HEAD: `f2101184f6c4886a190e79fb872cf6aeaa7559c6`.
- 전체 26문항 / P/S 52축. 신규 제작 필요성: REQUIRED 0, BENEFICIAL 10, EXEMPT 40, BLOCKED 2.
- 기존 SVG는 Git 파일·정적 title/desc/data-role 확인 수준이며 실물/조판 검수는 NOT_RUN. EXEMPT 재사용 판정은 신규 plan 필요성에 대한 정적 판단이며 기존 자산의 최종 픽셀 승인 아님. 기존 판정/제작 plan은 삭제하지 않는다.
- 열린 PR 206건 제목·본문·변경 경로 조회. #3735의 효천고 q18-P reviewed plan/JS/asset 작업은 보호한다. #956 및 다른 WIP 변경 없음.

| 문항 | 문제 P 판정 및 사유 | 해설 S 판정 및 사유 | 독립 수학 확인값 |
|---|---|---|---|
| 01 | EXEMPT — 곱셈 공식 | EXEMPT — 차의 세제곱 대입 | 26 |
| 02 | EXEMPT — 기존 q02-problem.svg 빈 몫·나머지 칸 재사용 | EXEMPT — 조립제법과 나눗셈 식 | 2x-1,2 |
| 03 | EXEMPT — 켤레복소수 조건 | EXEMPT — 허수부=0 | 3-√5 |
| 04 | EXEMPT — 삼차식과 켤레 근 | EXEMPT — 근과 계수 비교 | 7 |
| 05 | EXEMPT — 정수 분수식 | EXEMPT — 세제곱 차 인수분해 | 2025 |
| 06 | EXEMPT — 두 다항식 관계 | EXEMPT — 합·차 및 나머지정리 | -12 |
| 07 | EXEMPT — 공통인수 선택 | EXEMPT — 근 대입과 최대공약수 | x-2 |
| 08 | EXEMPT — 항등식 계수합 | EXEMPT — 이항전개와 ±1 대입 | 128 |
| 09 | EXEMPT — 포물선과 직선 조건 텍스트 완결 | BENEFICIAL — q09-S 보완: 경계 전후 교점 0,1,2 | k≥-6 |
| 10 | EXEMPT — 다항식 완전제곱 | EXEMPT — 최고차항의 부호 | x²+x-1 |
| 11 | EXEMPT — 사차식 허근 조건 | EXEMPT — t 치환 및 판별식 | -6 |
| 12 | EXEMPT — 역수인 두 근 | EXEMPT — 합·곱 또는 역수 치환 | x²-5x+3 |
| 13 | EXEMPT — 복소수 보기의 조건 명시 | EXEMPT — 켤레근 합·곱·주기; 보호된 STATIC_PARTIAL 상태 변경 없음 | 2개 |
| 14 | EXEMPT — 두 이차방정식으로 조건 명시 | BENEFICIAL — q14-S 신규: 두 원과 두 수평 조건, 원점 제외 | 4 |
| 15 | EXEMPT — 기존 q15-problem.svg: 주어진 두 x절편 재사용 | BENEFICIAL — q15-S 보완: 두 곡선 이동과 a=2 표본 표기 | 2 |
| 16 | EXEMPT — 다항식 항등식과 보기 | EXEMPT — 차수·계수 비교로 네 이차식 | 2개 |
| 17 | EXEMPT — 정의역과 극값 조건 명시 | BENEFICIAL — q17-S 보완: 두 허용 구간의 끝점과 최솟값 1·최댓값 13의 수평 기준선 | 2 |
| 18 | BENEFICIAL — q18-P 기존 plan 유지; #3735 q18 reviewed plan/JS/asset WIP 보존 | BENEFICIAL — q18-S 보완: 평행, 수선, a=6 사례 표기 | ㄱ,ㄷ |
| 19 | EXEMPT — 인수정리 | EXEMPT — P(2)=0 | 10 |
| 20 | EXEMPT — 조립제법 조건 명확 | EXEMPT — 계수와 몫·나머지 | 1/3,x³+x-1 |
| 21 | EXEMPT — 허수 거듭제곱 합 | EXEMPT — 4주기 합 0 | -1 |
| 22 | EXEMPT — 두 이차방정식 텍스트 완결 | BENEFICIAL — q22-S 신규: 원과 두 직선 네 교점 | (±2√5,±2√5), (∓4√2,±2√2) |
| 23 | EXEMPT — 나머지정리 | EXEMPT — 두 일차 조건 연립 | 2x+3 |
| 24 | BLOCKED — 발문 일차인수의 최고차항 계수 미지정; JS 수정 금지 | BLOCKED — 같은 조건에서 14/3뿐 아니라 3 가능; 그림으로 해결 불가 | CONTENT_CONFLICT_SOURCE |
| 25 | EXEMPT — 매개변수 접촉 조건 명시 | BENEFICIAL — q25-S 보완: k=0 표본과 접점 1개를 referenceLines.intersectionX로 명시 | 10 |
| 26 | BENEFICIAL — q26-P 기존 plan: 연속 구간별 모양, 정답 미표시 | BENEFICIAL — q26-S 기존 합성 plan: 경계 및 중근 두 사례 | -9/2 |

## 원문 수학 결함 (q24)

인수정리로 a=1,b=6, f=(x−1)(x−2)(x+1)(x+3). 기존 g=x+3,h=x+1이면 14/3. 하지만 g=−x−1,h=−x−3 역시 두 일차 인수이고 g−h=2, 곱도 동일하며 대입하면 3. 최고차항 계수 조건 없이 답이 유일하지 않다. CONTENT_CONFLICT_SOURCE; JS 수정 권한 범위 밖이므로 원문 보존 및 별도 수리 필요.

## 검증 상태

- 독립 대수·기하 핵심값 계산: 25/26 일치, q24 비유일성 1 (공식 엔진 검사 아님).
- 공식 shallow/full plan-lint, 관련 비렌더 테스트, 정규 git diff --check / --cached --check, 전체 DRAWN_FEATURE_PARITY: NOT_RUN. 완전한 허용 Git 체크아웃·공식 의존성·고정 글꼴 미확보.
- RENDER_NOT_RUN, SVG/PNG 생성·교체 없음, JS 연결·변경 없음, 화면·인쇄·배포 미실행. 기존 Draft 렌더 게이트를 해제하지 않는다.
- PLAN_ONLY 감사 및 계획 보완 기록이다. 사이클 완료/운영 병합 판정 아님.

## 2026-12-02 후속 정적 보완

- q17-S: y=1, y=13의 정확한 교점 목록 [0,4], [-2,6]을 추가해 최솟값·최댓값을 실제 표시 필드로 결속. q25-S: k=0에서 접선과 단일 교점 x=-2를 referenceLines로 선언. 두 plan의 원문 인용, 기존 좌표·문항 및 축 판정은 보존한다.
- 원격 CI (이전 HEAD 2bd3d3c): SVG Engine Tests run 46791153883의 6개 분할 중 5 성공, lattice 접근성 실패 1; Archive2 Runtime Guard run 46791153701의 UI evidence 계약 실패는 이전 main과 동일. CI 및 Problem Bank Shared Meta 성공. 이 기록은 새 HEAD의 공식 plan-lint가 아니다.
- 현행 완전 checkout 미확보로 공식 shallow/full lint·관련 비렌더 테스트·정규 Git diff 및 전체 DRAWN_FEATURE_PARITY는 NOT_RUN. 렌더 금지 유지.
