# eng-unsupported 인계 (2026-11-29 21:53)
브랜치 svg-engine/unsupported-capabilities-20261129, head e882386d8fb5b2cbf6af68c034deaa853f5c1c15 (PR 없음)

## 한 것
- main 전체 plan 전수: UNSUPPORTED 표시 253파일(raw.tsv), status=UNSUPPORTED 185건 -> classify.tsv(키워드 자동 분류, 경계 사례는 수동 확인 필요)
- 엔진: multi-curve-figure-v1에 `kind:"EXPRESSION"` 추가(y=f(x) 식 문자열: x, 정수, pi, e, + - * / ^, sqrt sin cos tan ln log exp abs).
  domain 끝과 multi-curve regions from/to에 상수(pi, e^(2*sqrt(2))) 허용. regions·emphasis 가능, inverseOf/abs 불가.
  framer(graph_framing.py)=엔진 문법, observer(graph_observer.py)=sympy로 독립 재계산, graph_spike.py·phase2.mjs 반영, AUTHOR_GUIDE 사용법.
- 테스트: tests/graph-multi-curve-expression.test.mjs 3/3 통과. author-guide.test.mjs 1건 실패는 main에서도 같은 실패(기존).
- 예제 PNG(직접 확인, 수학 정확): expr-t265q09.png((2x-2)/(x^2-2x+2)+영역 A,B), expr-t171q04.png(e^x+e^-x+직선+삼각형), expr-t274q04.png(ln x/x, 영역 끝 e^(2√2)). plan은 examples/*/plan.json.

## 분류표 (건수 / 처리)
| 기능 | plan 수 | 처리 |
|---|---|---|
| 일반 함수(곱·몫·합성 지수/로그/삼각, 이차분모 유리 등) | 44 | EXPRESSION으로 처리 가능(plan 재작성 필요) |
| 원·접선·내접 등 평면 작도 | 49 | 대부분 plan-only(PLANE_FIGURE/construction), 호 단독은 eng-arc |
| 입체(가변 단면, 기울어진 원뿔·원기둥 절단, 구) | 27 | 미처리 — 다음 기능 후보 1순위 |
| 정규분포 곡선 | 21 | plan-only: stat-chart NORMAL_CURVE 이미 있음 |
| 배치·배율(라벨 자리, axisScale) | 21 | plan-only 또는 eng-label |
| 그림 불필요(서술형) | 8 | plan-only: EXEMPT |
| 통계 그래프(히스토그램·다각형·산점도) | 6 | plan-only: stat-chart-figure-v1 |
| 매개곡선(사이클로이드) | 일부(기타 포함) | 미처리 |
plan-only 목록: plan-only.tsv (56건; typebank-fig는 유형은행 키를 여기서 읽음. GENERAL_FUNCTION 유형은행 키도 EXPRESSION으로 재작성 가능)

## 남은 기능 (메인 전달 포함)
1. 가변 단면 입체(SOLID_3D) 공통 기능
2. conics 곡선 최대 2개 -> 3개 이상(기하 031 q2, 051 q3, 054 q1·q2)
3. exponential-affine 단일 그래프 regions·기준점 라벨 숨김(d044, leak32) — 우회: multi-curve EXPONENTIAL/EXPRESSION + regions
4. 사인 그래프 최고점·끝점 y 라벨 끄기
5. 매개곡선 kind(PARAMETRIC: x(t),y(t))
6. EXPRESSION 축 눈금에 pi·e 상수 글자(현재 axisTickValues는 유리수), overlay 세로선 x에 상수

## 이어 갈 명령
cd D:/AP-par/eng-unsup-wt
export GEOMETRY_NODE_MODULES=D:/AP-par/eng-unsup-wt/.tmp/apmath-visual-engine/dependencies/node_modules
node --test --test-concurrency=1 archive/tools/geometry-equation/tests/graph-multi-curve-expression.test.mjs
bash D:/AP-par/out/eng-unsupported/tools/render.sh D:/AP-par/out/eng-unsupported/examples/t265q09
node .tmp/svg2png.mjs <svg> <png>   (작업 폴더 임시 도구, 커밋 안 함)
전수 재실행: node D:/AP-par/out/eng-unsupported/tools/census.js . D:/AP-par/out/eng-unsupported/raw.tsv
