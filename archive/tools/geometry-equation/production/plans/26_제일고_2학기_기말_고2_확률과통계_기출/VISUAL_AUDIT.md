# 2026 제일고 고2 2학기 기말 확률과 통계 — 5단계 P/S 시각 감사

- Source JS blob: 900bd6ff72954b810c06a54bdc9a5b2528e3f03d
- 21문항 42축. REQUIRED 1 / BENEFICIAL 12 / EXEMPT 29. 공식 엔진 후보 plan 13개. 수동 SVG 0.
- AUTHOR_GUIDE blob 70091ae499da9c1125f04a1a3ffb2ab28125 및 현행 production plan/golden 예제 참조.
- sourceQuote 13/13, mappedTo 74/74 실제 JS 문자열 및 경로 확인. 자체 정적 확인이며 공식 lint 결과가 아님.
- 기존 JS/메타/4-slot/검수 초안 보존. 표 q3,4,6,7,15,20은 AP Table Engine 유지.

| 번호 | P | 근거 | S | 근거 | plan |
|---:|---|---|---|---|---|
| 1 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | 개념 분류 | — |
| 2 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | 조사 방식 판별 | — |
| 3 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | AP Table Engine 확률분포표·총합 | — |
| 4 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | AP Table Engine 분포표·기댓값 | — |
| 5 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 모집단과 표본평균 폭 비교 | q05-solution.plan.json |
| 6 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 표준화 구간 두 영역 합 | q06-solution.plan.json |
| 7 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | AP Table Engine 성적표·직접 대입 | — |
| 8 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 표본평균 오른쪽 꼬리 | q08-solution.plan.json |
| 9 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 표본비율 왼쪽 꼬리 | q09-solution.plan.json |
| 10 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 정규분포 대칭·동일 넓이 | q10-solution.plan.json |
| 11 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 불연속 밀도함수 넓이 | q11-solution.plan.json |
| 12 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | 이항분포 분산·비 계산 | — |
| 13 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 신뢰구간 중심·반길이 | q13-solution.plan.json |
| 14 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 같은 표본 두 신뢰구간 | q14-solution.plan.json |
| 15 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | AP Table Engine 분포표·분산 | — |
| 16 | REQUIRED | 필수 그래프 미연결 | BENEFICIAL | 필수 그래프·두 확률 영역 | q16-problem.plan.json, q16-solution.plan.json |
| 17 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | 치환·이항분포 계산 | — |
| 18 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | 정의·신뢰구간 길이 공식 | — |
| 19 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 불량 양쪽 꼬리 | q19-solution.plan.json |
| 20 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 두 정규근사 확률 | q20-solution.plan.json |
| 21 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 절댓값 밀도함수 넓이 | q21-solution.plan.json |

## q16-P 필수 그래프
이전 사용자 제공 설명: (0,2k),(a,0),(3,k), 0<a<3; 원점 O, x/y축, 높이 k 수평 점선, x=3 수직 점선, y=f(x). 원본 이미지 실물 재열람 NOT_RUN. 문제 plan의 내부 a=2,k=1은 개형 배치용 대표값이다. 실제 풀이값, m, 음영, 답은 학생용 라벨/캡션/alt에 넣지 않는다. 실제 렌더의 문자 라벨·자동 눈금·정답 비노출·점선 및 원본 대조 후 image 연결 필수.

## 후속
- 공식 shallow/full plan-lint: NOT_RUN. 현재 연결에서 저장소 런타임 실행 불가.
- DRAWN_FEATURE_PARITY, SVG/PNG 렌더, 학생 화면, JS 연결: NOT_RUN.
- q11-S 불연속 및 열린/닫힌 끝, q13-S 백분율 척도, q19-S 3σ 꼬리 및 q16-P 기호 라벨 실제 배치를 점검한다.
- PLAN_ONLY. Codex 후속 lint·렌더·실물 검수·JS 연결·등록·운영병합. 4단계 검수 기록의 미등록 바인딩/후보 보존.
