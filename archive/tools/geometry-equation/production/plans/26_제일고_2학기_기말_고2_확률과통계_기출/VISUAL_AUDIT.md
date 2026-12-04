# 2026 제일고 고2 2학기 기말 확률과 통계 — P/S 시각 감사 및 렌더 검수

- Source JS blob: 900bd6ff72954b810c06a54bdc9a5b2528e3f03d
- 21문항 42축. REQUIRED 1 / BENEFICIAL 12 / EXEMPT 29. 공식 엔진 plan 13개. 수동 SVG 0.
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
| 16 | REQUIRED | 확률밀도함수 문자 그래프 연결 | BENEFICIAL | 필수 그래프·두 확률 영역 | q16-problem.plan.json, q16-solution.plan.json |
| 17 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | 치환·이항분포 계산 | — |
| 18 | EXEMPT | 발문·보기·기존 표로 조건 완결 | EXEMPT | 정의·신뢰구간 길이 공식 | — |
| 19 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 불량 양쪽 꼬리 | q19-solution.plan.json |
| 20 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 두 정규근사 확률 | q20-solution.plan.json |
| 21 | EXEMPT | 발문·보기·기존 표로 조건 완결 | BENEFICIAL | 절댓값 밀도함수 넓이 | q21-solution.plan.json |


## 렌더 및 실물 검수

원본 JS 기준 Blob은 `900bd6ff72954b810c06a54bdc9a5b2528e3f03d`, 이번 검수의 엔진 기준은 `43e01d1a5edbe442f0299443ddc418d975d621fe`이다. 13개 plan 모두 실제 해당 발문 또는 해설에서 인용을 확인했고 모든 mappedTo 경로가 존재한다. 수직선 엔진은 최상위 sourceQuote 필드를 거절하므로 13·14번은 첫 sourceConditions 항목에 인용을 보존했다.

- 공식 shallow/full plan-lint는 각각 13/13 통과했다. 공식 render-plan으로 ARCHIVE_BOUND 13/13을 얻었고, 결과 SVG를 캡처 상태에 들어 있는 SVG와 바이트로 대조했다.
- 16번 문제 그림은 기존 전사 기록의 (0,2k)–(a,0)–(3,k)와 안내 점선을 사용했다. 내부 가로 비례를 조건 (가)의 두 넓이 3:1에 맞췄다. 학생 그림에는 a, k, 2k와 주어진 3, 좌표축·함수명만 나온다. 원본 시험지의 스캔 이미지는 두 Git 트리에서 찾지 못해 실물 대조는 하지 못했다.
- 11번은 x=2에서 위 점이 열리고 아래 점이 닫힌 것을 확인했다. 13번에는 양 끝 86.13%, 93.87%와 중심 90%가 같은 척도에 있다. 16번 해설은 m=9/10, a=9/5, 12/5로 나눈 두 영역이 각각 3/16, 1/16이다.
- 19번은 합 S의 평균 1800과 양쪽 꼬리(0.0228, 0.0013)를 표시했다. 20번에는 불만족과 만족 학생 수의 표준화 경계를 두 패널로 표시했다. 21번의 왼쪽 사다리꼴 1/2과 오른쪽 두 삼각형 2/5, 1/10을 확인했다.
- SVG 13개의 XML title·desc와 JS image 1개, solutionImage 12개를 확인했다. 1440px 및 390px 아카이브 시험·해설 화면에서 21문항과 각 그림이 로드되어 페이지 경계 안에 표시됐다. 표 6개 유지, MathJax 오류 및 대체 오류 문구 없음. Chromium A4 PDF의 문제 6쪽·해설 12쪽을 열어 실제 페이지와 그림을 확인했다.
