# P/S 48축 감사 — 26_삼산중_2학기_기말_중3_유사

JS blob f5ca3475567316644900f61f8d296291a29474f2
REQUIRED 0 / BENEFICIAL 30 / EXEMPT 18. 모든 발문은 그림 없이 성립한다. 문제 plan에는 답 및 풀이 보조선 금지. 공식 lint shallow/full NOT_RUN; RENDER_NOT_RUN; DRAWN_FEATURE_PARITY NOT_RUN; 원본 PNG 직접 시각검수 NOT_RUN. 해당 plan은 후속 검증이 필요한 초안이다.

| q | 축 | 판정 | 근거 | plan |
|---:|---|---|---|---|
| 1 | P | BENEFICIAL | 호와 점 위치 | q01-problem.plan.json |
| 1 | S | BENEFICIAL | 같은 호의 두 각 | q01-solution.plan.json |
| 2 | P | BENEFICIAL | 네 점 순서와 접선 | q02-problem.plan.json |
| 2 | S | BENEFICIAL | 같은 호의 각 | q02-solution.plan.json |
| 3 | P | EXEMPT | 수치 완전 | — |
| 3 | S | BENEFICIAL | 수정 전후 비교 | q03-solution.plan.json |
| 4 | P | EXEMPT | 수치 완전 | — |
| 4 | S | EXEMPT | 분산 산술 | — |
| 5 | P | BENEFICIAL | 이등변과 접선 | q05-problem.plan.json |
| 5 | S | BENEFICIAL | 밑각과 접선각 | q05-solution.plan.json |
| 6 | P | BENEFICIAL | 남는 영역 | q06-problem.plan.json |
| 6 | S | BENEFICIAL | 활꼴 분해 | q06-solution.plan.json |
| 7 | P | EXEMPT | 미지 반지름 비 노출 방지 | — |
| 7 | S | BENEFICIAL | 두 원의 비 | q07-solution.plan.json |
| 8 | P | BENEFICIAL | 평행과 반직선 순서 | q08-problem.plan.json |
| 8 | S | BENEFICIAL | 중심각 합 | q08-solution.plan.json |
| 9 | P | EXEMPT | 수치 완전 | — |
| 9 | S | BENEFICIAL | 최빈값 위치 | q09-solution.plan.json |
| 10 | P | EXEMPT | 줄기잎 표 완전 | — |
| 10 | S | BENEFICIAL | 중앙값과 빈도 | q10-solution.plan.json |
| 11 | P | EXEMPT | 표 완전 | — |
| 11 | S | BENEFICIAL | 두 반의 대푯값 | q11-solution.plan.json |
| 12 | P | EXEMPT | 편차 표 완전 | — |
| 12 | S | EXEMPT | 편차 합 산술 | — |
| 13 | P | EXEMPT | 식으로 완전 | — |
| 13 | S | EXEMPT | 분산식 계산 | — |
| 14 | P | EXEMPT | 표 완전 | — |
| 14 | S | BENEFICIAL | 편차 비교 | q14-solution.plan.json |
| 15 | P | EXEMPT | 진술형 | — |
| 15 | S | EXEMPT | 개념 판별 | — |
| 16 | P | BENEFICIAL | 산점도 형태 | q16-problem.plan.json |
| 16 | S | BENEFICIAL | 증감 방향 | q16-solution.plan.json |
| 17 | P | BENEFICIAL | 내접 오각형 | q17-problem.plan.json |
| 17 | S | BENEFICIAL | 지름과 호 | q17-solution.plan.json |
| 18 | P | BENEFICIAL | 같은 쪽 배치 | q18-problem.plan.json |
| 18 | S | BENEFICIAL | 수선 차 | q18-solution.plan.json |
| 19 | P | EXEMPT | 표 완전 | — |
| 19 | S | EXEMPT | 연립식 계산 | — |
| 20 | P | BENEFICIAL | 점 자료 | q20-problem.plan.json |
| 20 | S | BENEFICIAL | 대각선·기준 영역 | q20-solution.plan.json |
| 21 | P | BENEFICIAL | 부분도 | q21-problem.plan.json |
| 21 | S | BENEFICIAL | 한 변의 중심각 | q21-solution.plan.json |
| 22 | P | BENEFICIAL | 반원과 접선 | q22-problem.plan.json |
| 22 | S | BENEFICIAL | 호 합 | q22-solution.plan.json |
| 23 | P | EXEMPT | 수치식 완전 | — |
| 23 | S | EXEMPT | 제곱합 계산 | — |
| 24 | P | BENEFICIAL | 기존 점만 | q24-problem.plan.json |
| 24 | S | BENEFICIAL | 복원과 대각선 | q24-solution.plan.json |

## 작성자 수치·구조 검증

30/30 JSON 파싱 및 sourceQuote exact substring (12~40자 보완 10개), mappedTo 68/68 존재, 작도 각도·직각 37/37 수치 대조, 표시된 길이·등분·평행 검산, 통계 점 범위·평균/중앙값 마크 검산. 실제 source 데이터 118점/관측값(패널 포함) 수치 검사. 공식 lint 또는 엔진 관측기와 동일한 검증 아님. RENDER_NOT_RUN.

## 후속 검증
현행 main의 stat-chart-v1.mjs 실제 checkStatChartPlan / solveStatPanel 및 statChartSize를 V8에서 실행했다. 통계 plan 11개, chart 모델 17개 모두 정상. 로컬 전체 공식 shallow/full lint와 실제 렌더는 NOT_RUN. q07-S는 절대값 그림이 아닌 정규화 비례 모형임을 명시하고 q18-S는 HM=7/5 치수 추가. q18 H=(96/25,72/25), M=(3,4), 거리 7/5. 추가 치수의 배치·닮음 펼침 및 픽셀 관측은 후속 확인 대상.
