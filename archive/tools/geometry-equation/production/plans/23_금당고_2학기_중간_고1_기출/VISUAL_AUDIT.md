# 23_금당고_2학기_중간_고1_기출 — P/S 독립 PLAN_ONLY 감사

- 기준 main: `1b16856e5ff5382c9af8a026d329822b8288b5a9`; 원문 JS blob: `72268c03b007613546ac85a0cbd94fdb4070423c`.
- 21문항/42축. 기존 P PNG 2개·S SVG 12개 모두 원격 파일과 blob 확인. SVG title/desc 기본 구조 확인, PNG 실물 및 기존 SVG 픽셀/전체 표식 검수 NOT_RUN. KEEP은 현행 자산 재사용 판정이며 시각 품질 PASS가 아니다.
- 신규 plan 필요 여부는 발문·해설·기존 연결 그림의 설명을 기준으로 독립 P/S 분류. 학생용 JS/자산 변경 없음.

| qid | P | S | 수학 핵심값/현행 해설 대조 |
|---|---|---|---|
| 01 | EXEMPT — 좌표와 대칭축 명시 | KEEP — x축 대칭·등거리 | (3,-4) |
| 02 | EXEMPT — 평행이동량 명시 | KEEP — 두 평행선과 이동 | -2 |
| 03 | EXEMPT — 집합 정의 보기 | EXEMPT — 모호한 기준 판정 | ④ |
| 04 | EXEMPT — 원소와 소수 명시 | EXEMPT — 제외 원소 나열 | 3 |
| 05 | EXEMPT — 명제 보기 | EXEMPT — 참거짓 판정 가능성 | ⑤ |
| 06 | EXEMPT — 명제와 대우 | EXEMPT — 결론·조건 부정 | ② |
| 07 | EXEMPT — 포물선 이동 조건 | KEEP — 두 꼭짓점과 y=x | -2 |
| 08 | EXEMPT — 약수와 부분집합 | EXEMPT — 여사건 계산 | 56 |
| 09 | EXEMPT — 배수 대응 집합 | KEEP — 1,3/2,6/4,12 영역 | 16 |
| 10 | EXEMPT — 충분·필요조건 보기 | EXEMPT — 역의 반례 (1,-1) | ① |
| 11 | EXEMPT — 귀류법 빈칸 | EXEMPT — 나머지 1 계산 | ③ |
| 12 | EXEMPT — 대칭 중심 조건 | KEEP — 점대칭과 두 직선 | 3x+y-8=0 |
| 13 | EXEMPT — 집합 수치 명시 | KEEP — 대칭차 세 영역 | 6+4+2=12 |
| 14 | EXEMPT — 진리집합 식 | KEEP — P⊂Q와 R 분리 | 4개 |
| 15 | EXEMPT — 유한집합 닫힘 조건 | EXEMPT — 최소·최대와 포함 분류 | 6+6+3=15 |
| 16 | EXEMPT — 두 그래프와 중점 조건 | KEEP — 대표 a=2, MH 관계 | √2 |
| 17 | EXEMPT — 원 이동 조건 명시 | KEEP — h(x)와 세 수평선 | 9 |
| 18 | KEEP — 기존 최단경로 문제 PNG | KEEP — 반사점 및 두 직선거리 | 3√10 |
| 19 | EXEMPT — 집합 포함·합 조건 | EXEMPT — k≤8 상계와 k=9 예시 | 9 |
| 20 | EXEMPT — 명제 세 진리집합 | KEEP — 네 구간 경계 수직선 | 9 |
| 21 | KEEP — 큰 원과 반원 원본 PNG | BENEFICIAL — 기존 5교점 그림 보존, 4교점 접선 경계 q21-S 신규 plan | 3/5/4/3 |

집계: REQUIRED 0 / BENEFICIAL 1 / KEEP 13 / EXEMPT 28 / BLOCKED 0. q21-S는 기존 a=1/2 그림을 유지하고 접선 경계 a=√3/3의 4교점을 신규 plan으로 보완한다. 큰 원 2점, 아래 반원 1점, 위 반원 접점 1점. T=(1,√3), CT=2, CT⊥l, L=(-2-√3,-1), 큰 원 교점 x=(-1±3√5)/2. 두 왼쪽 교점이 매우 가까우므로 후속 Codex가 실제 렌더에서 두 점과 라벨 분리를 확인할 것. 신규 plan은 기존 SVG를 교체하거나 JS에 연결하지 않는다.

공식 실행·렌더는 후속 Codex 담당. 본 PR 공식 shallow/full lint, 관련 비렌더 테스트, 정규 Git diff 및 독립 렌더 관측 NOT_RUN. PLAN_ONLY 선병합은 SVG 게시·최종 실물 승인 아님.
