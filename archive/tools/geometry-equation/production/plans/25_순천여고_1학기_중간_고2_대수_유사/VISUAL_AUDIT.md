# 2025 순천여고 1학기 중간 고2 대수 유사 — P/S 독립 전수 감사

- 대상: archive/exams/similar/high/h2/1mid/25_순천여고_1학기_중간_고2_대수_유사.js
- 원본 Git blob: f41a754a699aef91efc6ce25554bb85ee8bbb6e5, 착수 main: e8e248bf5001eaaf5bd4b35510602f89eb762f2a
- **23문항·46축**. P: REQUIRED 1 / BENEFICIAL 0 / EXEMPT 22. S: REQUIRED 0 / BENEFICIAL 8 / EXEMPT 15.
- 신규 공식 plan 8건: q03, q09, q10, q14, q18, q19, q20, q21의 solution.plan.json.
- 원본 JS·기존 이미지·레거시 plan 무수정. 문제 그림의 정답 선노출 금지.

| qid | P 판정과 독립 사유 | S 판정과 독립 사유 | 수학 독립 검산 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 지수법칙 계산 | EXEMPT — 지수 합 계산 | 지수 4, 81 (①) |
| 02 | EXEMPT — 진수 범위 수식 | EXEMPT — 로그 방정식 직접 풀이 | x>4, x=5 (③) |
| 03 | EXEMPT — 전후 함수식 제공 | BENEFICIAL — 반사와 평행이동 두 지수곡선, q03-S | 반사 후 3ˣ+2, (a,b)=(4,3), 12 |
| 04 | EXEMPT — 다섯 지수·로그 크기 비교 | EXEMPT — 값 계산으로 완결 | −3, 3/2, 3/2, 5, 16 →⑤ |
| 05 | EXEMPT — 360° 주기 숫자 | EXEMPT — 나머지 계산 | 80,320,40,330,280 →④ |
| 06 | EXEMPT — 삼각비 항등식 | EXEMPT — 제곱식만 필요 | sinθcosθ=−4/9 (②) |
| 07 | EXEMPT — 지수식 대수 변형 | EXEMPT — a^(2x)=2 대입 | 5/3 (①) |
| 08 | EXEMPT — 역함수 점 조건 | EXEMPT — 좌표 교환과 로그 대입 | a=−1 (③) |
| 09 | EXEMPT — 제2사분면·절댓값 수식 | BENEFICIAL — 3:4:5 직각삼각형, q09-S | sinθ=3/5, cosθ=−4/5 (④) |
| 10 | EXEMPT — 로그 함수·보기 명시 | BENEFICIAL — 점·수직 점근선·사분면, q10-S | ㄱ·ㄷ만 참 (⑤) |
| 11 | EXEMPT — 거듭제곱 연산 | EXEMPT — 지수 분수 계산 | 1/12−1/8=−1/24, n=24 |
| 12 | EXEMPT — 동경 일치 조건 | EXEMPT — θ=2nπ/5 | n=2, p−q=1 |
| 13 | EXEMPT — 부채꼴 둘레·넓이 수식 | EXEMPT — S=r(8−r) 꼭짓점 | r=4, a=16, b=2, 합 18 |
| 14 | EXEMPT — 함수식과 교점 질문 완결 | BENEFICIAL — y축 대칭 4지수 조각과 y=4 교점, q14-S | k=0:2개, 0<k<4:4개, k=4:3개, k>4:2개 |
| 15 | EXEMPT — 판별식·로그 범위 | EXEMPT — t=log₃k 이차 부등식 | 0<k≤1/3 또는 k≥9 |
| 16 | EXEMPT — n 유한 범위의 근 개수 | EXEMPT — 정수별 함수값 목록으로 충분 | n=9,11 →20 |
| 17 | EXEMPT — 로그 세 등식 | EXEMPT — 로그 곱 항등식 | b=a², log₃a=5, 값2/5, p+q=7 |
| 18 | EXEMPT — 함수·주기·로그 수식 명시 | BENEFICIAL — 대표 구간 [1,5] 두 주기만, q18-S | 처음1+내부 꼭짓점36×2+끝1=74, n=15 |
| 19 | EXEMPT — 조각 함수와 교점 조건 명시 | BENEFICIAL — x<6 지수·x≥6 로그의 근, q19-S | a=2, A=5,B=12,b=1/2,(ab)³=1 |
| 20 | REQUIRED — 기존 SVG에 A/B/C/D, 2 지수곡선, y=2/k 실제 있음, 유지 | BENEFICIAL — 결정된 평행사변형 밑변·높이, q20-S | k=1/2, AB=1, a=√2, ak=2^(−1/2) |
| 21 | EXEMPT — x≤2와 함수식 제공 | BENEFICIAL — t=3ˣ 치환 포물선, q21-S | t∈(0,9], M=22 at x=2, m=−14 at x=1 |
| 22 | EXEMPT — 매 장당 10% 감쇠 | EXEMPT — 지수 감쇠 식 | 제시 로그값으로 10^(−0.6870)=0.2056 |
| 23 | EXEMPT — 로그 연쇄·자연수 조건 | EXEMPT — 완전 네제곱 판정 | a=16,81,256; 합 353 |

## 기존 그림·품질 경계

1. q20 원본 archive/assets/images/25_순천여고_1학기_중간_고2_대수_유사/q20-problem.svg를 Inkscape PNG로 직접 열고 도형과 발문 대조: A(0,2), 오른쪽 B, 왼쪽 아래 D/C, 두 지수곡선 및 y=2, y=k의 관계가 맞다. 기존 학생용 그림 유지.
2. q18 plan은 대표 두 주기만 그린다. x=75 접점을 그림에 표시하거나 전체 74 교점을 직접 그렸다는 뜻이 아니다. 최종 개수는 위 독립 계산으로 확인.
3. q22 엄밀값 0.9¹⁵≈0.205891…과 문제에서 **제시한 로그 근사치**로 얻는 0.2056은 차이가 있다. 발문에서 특정 로그값 사용을 지시하므로 해설의 0.2056을 해당 조건에 맞는 답으로 판정했다.
4. 모든 plan의 sourceQuote는 JS 연속 원문, sourceConditions[].mappedTo는 실재 렌더 필드, newVisualInformation은 실제 점·선·곡선에 대응시키는 정적 검사를 요구한다. 정적 패리티와 shallow/full lint는 실제 PNG, PC/390px, A4 검수의 PASS가 아니다.

## 실행 검증 (2026-11-30)

- 실제 production/AGENTS·AUTHOR_GUIDE, 문항별 원문/정답/해설, 기존 q20 SVG를 기준으로 전 23문항 P/S를 독립 검토했다. 원문 JS Git blob `f41a754a699aef91efc6ce25554bb85ee8bbb6e5` 보존.
- `plan-lint.cjs --shallow` **8/8 OK**, 공식 엔진 `plan-lint.cjs` **full 8/8 OK** (둘 다 FAIL 0, SKIP 0). full은 기존 격리된 의존성을 읽기 전용 참조했고 정본 `NotoSansKR.ttf`의 SHA-256이 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`임을 확인했다.
- JS bank에서 실제 `sourceQuote`를 검사하고 JSON의 `mappedTo`를 경로 탐색한 정적 패리티 **8/8 PASS**. 타 과목 포함 전체 14 plan, 총 **55개 mapping 참조**, 누락 0. 추정 좌표나 답 노출이 학생 문제에 들어가지 않도록 P/S를 분리했다.
- q21은 공식 이차곡선 엔진의 닫힌 구간 표현 제약으로 **곡선은 [0,9]의 폐포**를 표시한다. 실제 정의역 `0<t≤9`는 caption에 명시하며 t=0을 허용한다고 해석하면 안 된다.
- 공식 렌더는 타 과목 q14-P로 실제 실행을 시도했으나 `ARCHIVE_PREFLIGHT_FAIL` / Chrome 실행 파일 `/opt/google/chrome/chrome` 부재로 실패. **실제 SVG·PNG 렌더, PC·390px·A4 육안 검수: NOT_RUN**. 이 상태에서 게시/배포 PASS를 주장하지 않는다.
