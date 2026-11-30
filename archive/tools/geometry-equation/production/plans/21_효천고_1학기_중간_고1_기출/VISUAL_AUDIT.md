# 효천고 2021 고1 1학기 중간 — P/S 전수 시각 감사 (PLAN_ONLY)

- 원본 JS: `archive/exams/original/high/h1/1mid/21_효천고_1학기_중간_고1_기출.js` (Git blob `83378212a00060ca3b5b37a534ce1d10f450e7fa`), **22문항** / 독립 **44축**, QID 1–22 연속, 문항별 교과 `수학(상)`.
- 기준 원격 main: `337bb668eae79b307755c23076ccd1f7dabc73ae`의 JS·기존 링크를 대조했으며, 뒤따른 `2e81c3aab316e5ab8cde642d1382352d84eed750` 변경은 테스트 경로 5개로 이 JS/자산과 무관하다.
- 문제축 P는 발문·선택지와 **정답 선공개 금지** 관점, 해설축 S는 풀이의 결정적 관계 관점에서 각각 별도 판정했다. 아래 수학 검산은 원본·현행 JS 수식의 대입·인수분해·판별식 등을 다시 확인한 텍스트 검산이며 PDF 원본 이미지 대조 및 독립 CAS 증명은 아니다.
- 집계: P 기존 링크 1, 신규 계획 0, EXEMPT 21; S 기존 링크 5, 신규 계획 1, EXEMPT 16. **모두 44축**.
- 기존 링크 파일은 원격 Git tree의 파일명·blob·크기를 확인했다. 연결된 SVG는 `<svg>`, `<title>`, `<desc>`, `</svg>` 텍스트 존재를 검사했으나 완전한 XML 파싱·렌더 및 PNG 픽셀 검수는 **NOT_RUN**이다. `*_plans` 레거시와 #1405 4-slot 메타는 공식 plan으로 세지 않는다.
- 상태 경계: 신규 q12-S 계획은 후속 실행에서 공식 shallow/full 각각 **OK 1 / FAIL 0 / SKIP 0**으로 통과했다. 렌더·PNG·PC·390px·A4·인쇄·학생 화면 **NOT_RUN**. 이것은 publish/시각 QA PASS가 아니다.

| QID | 문제 P 판단·근거 | 해설 S 판단·근거 | 수학 대조 요점 | 현행 JS 연결 그림 |
|---|---|---|---|---|
| 01 | EXEMPT — 다항식 덧셈·뺄셈 | EXEMPT — 다항식 동류항 | 다항식 차 -x³+5x²-4x+2 | — |
| 02 | EXEMPT — 세제곱 공식 | EXEMPT — 세제곱 공식 | (x+y)³-3xy(x+y)=95 | — |
| 03 | EXEMPT — f(1) 대입 | EXEMPT — f(1) 대입 | f(1)=1+a+b+c=5, 따라서 a+b+c=4 | — |
| 04 | EXEMPT — 몫·나머지의 배수 관계 | EXEMPT — 몫·나머지 등식 | 3x+1=3(x+1/3), 새 몫 Q/3·나머지 R | — |
| 05 | EXEMPT — 인수분해 | EXEMPT — 차의 제곱 공식 | (x+y)²-16=(x+y-4)(x+y+4) | — |
| 06 | EXEMPT — 복소수 분모 유리화 | EXEMPT — 복소수 분모 유리화 | (2+i)/(1-2i)=i | — |
| 07 | EXEMPT — 판별식의 부등식 | BENEFICIAL_EXISTING — 현행 해설 SVG q07 보존 | 판별식 -4(k+1)>0이므로 k<-1 | S: q7-solution.svg |
| 08 | EXEMPT — 두 켤레근의 다항식 | EXEMPT — 근과 계수 계산 | 근의 합 -4, 곱 5 → x²+4x+5 | — |
| 09 | EXEMPT — 접선 판별식 미지 k | BENEFICIAL_EXISTING — 현행 해설 SVG q09 보존 | 접점 판별식 4(k+3)=0, k=-3 | S: q9-solution-v2.svg |
| 10 | EXEMPT — 최대값은 완전제곱으로 유도 | BENEFICIAL_EXISTING — 현행 해설 SVG q10 보존 | -(x-1)²+5, 최대 높이 5 | S: q10-solution-v2.svg |
| 11 | EXEMPT — 세제곱 차 공식 | EXEMPT — 세제곱 차 공식 | x-y=2, xy=1, x²+xy+y²=7 → x³-y³=14 | — |
| 12 | EXEMPT — 원기둥이지만 미지 반지름·높이 결과의 문제축 선공개 방지 | BENEFICIAL_NEW_PLAN_LINTED — 신규 원기둥 반지름·높이의 공간상 위치 계획(렌더 미검증) | 부피 (x+2)²(x+5)π, r=x+2,h=x+5; 2πr(r+h)로 ab=4 | — |
| 13 | EXEMPT — 복소수 항등식·부등식 | EXEMPT — 실수부·허수부 연립 | 허수·실수 조건과 x<y를 비교하여 (x,y)=(-1/4,1/2) | — |
| 14 | BENEFICIAL_EXISTING — 현행 문제 PNG q14 보존 | BENEFICIAL_EXISTING — 현행 해설 SVG q14 보존 | t=x-8, g=a(t²-32), f=4at; |g|+f=0의 해 x=0,4 두 개 | P: q14.png; S: q14-solution-v2.svg |
| 15 | EXEMPT — 고차 다항식의 나머지 계산 | EXEMPT — 나머지의 점화식 | x²≡x+1 (mod x²-x-1)와 계수 비교로 a=21,b=-34 | — |
| 16 | EXEMPT — 다항식 나머지정리 | EXEMPT — f(0),f(2)값 결정 | f=(x²-1)(2x-1)로 f(3)=40 | — |
| 17 | EXEMPT — 자연수 순서쌍 인수 조건 | EXEMPT — 정수약수와 제곱수 대조 | 자연수 조건·판별식으로 (x,y,z)=(6,4,3), 합 13 | — |
| 18 | EXEMPT — 삼차다항식의 근과 계수 | EXEMPT — 삼차근 대칭식과 완전제곱 | t=b/a≠0에서 식 1/2-(1+1/t)², 최댓값 1/2 | — |
| 19 | EXEMPT — 항등식의 계수 비교 | EXEMPT — 계수 비교 | 계수비교 a=1,b=3,c=4 | — |
| 20 | EXEMPT — 다항식의 몫·나머지 | EXEMPT — u=x-1의 몫·나머지 | u=x-1로 Q=R, R(0)=R(3); R(x)=2x²-6x+6 | — |
| 21 | EXEMPT — 정수 k의 세 교점을 문제축에서 선공개 금지 | BENEFICIAL_EXISTING — 현행 해설 SVG q21 보존 | 세 교점 수평 높이 k=2 또는 17/4, 정수 k=2; 8k=16 | S: q21-solution-v2.svg |
| 22 | EXEMPT — 몫·나머지 항등식 | EXEMPT — 나눗셈 항등식 | 나눗셈 항등식으로 몫 (a+b)x+2, 나머지 (a+b-3)x-4 | — |

## 신규 해설 그림 후보

- **q12-S**: `solid-figure-v1` 원기둥 계획안 `q12-solution.plan.json`을 제안한다. `r`을 밑원의 반지름, `h`를 두 밑면 사이 높이에 각기 표시하여 해설의 `V=πr²h`와 `S=2πr(r+h)`를 연결한다. 도식 수치 비율 3:6은 비율 예시일 뿐 특정 `x` 값을 강요하지 않는다. **공식 shallow/full lint는 통과했으며 렌더는 미실행**이다.
- **q14**의 원본 문제 PNG와 기존 해설 SVG는 계속 보존한다. 원본 PDF와의 픽셀 대조 및 학생 화면 검수는 별개로 NOT_RUN이다.

## 잔여 경계

- 기존 원본 JS·PNG·SVG·legacy `_plans`·4-slot·다른 공식 plan 변경 0. 이번 문서는 새 문서이다.
- `#956` changed-file 조회 422는 EVIDENCE_DEBT OPEN; 2022 효천고 q14-S 매핑 부채는 범위 밖 OPEN 유지.
