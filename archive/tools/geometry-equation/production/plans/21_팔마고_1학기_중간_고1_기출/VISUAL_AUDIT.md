# 팔마고 2021 고1 1학기 중간 — P/S 전수 시각 감사 (PLAN_ONLY · DRAFT)

- 원본 JS: `archive/exams/original/high/h1/1mid/21_팔마고_1학기_중간_고1_기출.js` (Git blob `6088545a67ecffd60e2f9444a04c4978bf987705`), **21문항** / 독립 **42축**, QID 1–21 연속, 문항별 교과 `수학(상)`.
- 기준 원격 main: `337bb668eae79b307755c23076ccd1f7dabc73ae`의 JS·기존 링크를 대조했으며, 뒤따른 `2e81c3aab316e5ab8cde642d1382352d84eed750` 변경은 테스트 경로 5개로 이 JS/자산과 무관하다.
- 문제축 P는 발문·선택지와 **정답 선공개 금지** 관점, 해설축 S는 풀이의 결정적 관계 관점에서 각각 별도 판정했다. 아래 수학 검산은 원본·현행 JS 수식의 대입·인수분해·판별식 등을 다시 확인한 텍스트 검산이며 PDF 원본 이미지 대조 및 독립 CAS 증명은 아니다.
- 집계: P 기존 링크 1, 신규 계획 0, EXEMPT 20; S 기존 링크 6, 신규 계획 0, EXEMPT 15. **모두 42축**.
- 기존 링크 파일은 원격 Git tree의 파일명·blob·크기를 확인했다. 연결된 SVG는 `<svg>`, `<title>`, `<desc>`, `</svg>` 텍스트 존재를 검사했으나 완전한 XML 파싱·렌더 및 PNG 픽셀 검수는 **NOT_RUN**이다. `*_plans` 레거시와 #1405 4-slot 메타는 공식 plan으로 세지 않는다.
- 상태 경계: 신규 계획안은 공식 shallow/full lint **NOT_RUN / ENV_BLOCKED**, 렌더·PNG·PC·390px·A4·인쇄·학생 화면 **NOT_RUN**. 이것은 publish/QA PASS가 아니다.

| QID | 문제 P 판단·근거 | 해설 S 판단·근거 | 수학 대조 요점 | 현행 JS 연결 그림 |
|---|---|---|---|---|
| 01 | EXEMPT — 두 다항식 나눗셈 식만 | EXEMPT — 두 몫과 나머지의 다항식 계산 | 몫·나머지 항등식 두 개를 곱해 P(x) 재구성, 정답 ② | — |
| 02 | EXEMPT — 대칭식 값의 자릿수 계산 | EXEMPT — 대칭식 계산 | 대칭 세제곱 합 2·2021²+6·2022, 일의 자리 4 | — |
| 03 | EXEMPT — 항등식 계수 비교 | EXEMPT — 계수 비교 | b=2, c=-2, a=-1, 합 -1 | — |
| 04 | EXEMPT — 나머지 다항식 결정 | EXEMPT — 나머지 조건 세 개 | R=x-4+4(x-1)², R(3)=15 | — |
| 05 | EXEMPT — 인수분해 인수정리 | EXEMPT — 인수분해 | (x²-3)(x²-9)=x⁴-12x²+27, 2a+b=3 | — |
| 06 | EXEMPT — 함수값 교환식은 미지 a,b를 대수적으로 결정 | BENEFICIAL_EXISTING — 현행 해설 SVG q06 보존 | (a,b)=(-4,-2), (x+3)²-1의 꼭짓점 (-3,-1), 곱 3 | S: q6-solution-v2.svg |
| 07 | EXEMPT — 복소수 계산 | EXEMPT — 복소수 거듭제곱 | z=(1+3i)/2, 2z³-z+3=-4-6i | — |
| 08 | EXEMPT — 복소수 실수 조건·보기 판정 | EXEMPT — 허수부 조건·보기 판정 | 허수부 b(2a-1)=0, a=1/2; 보기 ㄱ·ㄴ 참 | — |
| 09 | EXEMPT — 복소수 인수분해의 보기 대조 | EXEMPT — 다섯 보기의 계수 비교 | 보기 다섯 개의 인수식 계수를 재대조, ②만 원식과 일치 | — |
| 10 | EXEMPT — i의 거듭제곱 주기 | EXEMPT — 4주기 합 | 4항 주기합 2+2i를 505회, 마지막 -2021i; 실·허수 합 -1 | — |
| 11 | BENEFICIAL_EXISTING — 현행 문제 PNG q11 보존 | BENEFICIAL_EXISTING — 현행 해설 SVG q11 보존 | 교점 방정식의 근 1,4: m=-3, n=-1, m-n=-2 | P: q11.png; S: q11-solution.svg |
| 12 | EXEMPT — 복소수의 근호 정리; a=0 정의 경계 별도 | EXEMPT — a<0 정의 경계와 복소수 근호 정리 | a=0에서 원식 정의 불능; 실제 a<0에서 값 -2 (경계 EVIDENCE_DEBT) | — |
| 13 | EXEMPT — 복소수 거듭제곱 밑 비교 | EXEMPT — 두 밑의 동치 | 두 거듭제곱의 밑이 유리화 후 같아 차 0 | — |
| 14 | EXEMPT — 다항식 동류항 연산 | EXEMPT — 동류항 연산 | A+3B+C=x+8 | — |
| 15 | EXEMPT — 문자 n의 직사각형 바닥과 타일 개수는 식으로 충분 | EXEMPT — 직사각형 타일 행·열 개수는 식의 인수분해가 핵심 | 가로 (n+1)(n+2)(n+3), 세로 (n+2)(n+3); 타일 수 (n+1)(n+3)² | — |
| 16 | EXEMPT — 근과 계수 계산 | EXEMPT — 근과 계수의 관계 | 1과 α의 합·곱으로 a=-1, α=-2, 합 -3 | — |
| 17 | EXEMPT — 모든 a에서 중근인 조건은 계수 항등식 | EXEMPT — 판별식이 항등적으로 0인 계수 계산; 특정 a 그래프로 일반성 대체 불가 | 모든 a에서 판별식 0: m=2,n=-4, 합 -2 | — |
| 18 | EXEMPT — 미지 접선 계수 값은 문제 단계에서 노출하지 않음 | BENEFICIAL_EXISTING — 현행 해설 SVG q18 보존 | x(x+2-a)=0이 x=0 중근이려면 a=2, b=5; a-b=-3 | S: q18-solution-v2.svg |
| 19 | EXEMPT — 삼각형 종류를 구하는 대수 조건, 풀이 전 직각 그림 금지 | BENEFICIAL_EXISTING — 현행 해설 SVG q19 보존 | (a²+b²-c²)(a²+b²+c²)=0, c의 맞은편 C가 직각 | S: q19-solution-v2.svg |
| 20 | EXEMPT — 미지 포물선 계수·극값 경우, 정답 예측 그림 금지 | BENEFICIAL_EXISTING — 현행 해설 SVG q20 보존 | 축 x=2, 극값 후보 두 개; 접선 판별식 0은 p=-2,q=8만, x절편 0,4 | S: q20-solution-v2.svg |
| 21 | EXEMPT — 매개변수 a의 공통점·절편을 묻는 문제축 | BENEFICIAL_EXISTING — 현행 해설 SVG q21 보존 | 공통점 P=(1,-1), 꼭짓점 조건 a=-2, 절편 2,0; 결과 -4 | S: q21-solution.svg |

## 원본 조건 주의

- **q12**: 발문에는 `a≤0`가 쓰였으나 분모 `2a`, `√(-a)` 때문에 `a=0`에서는 식 자체가 정의되지 않는다. 현행 해설은 `a<0`에서 `-2`로 계산한다. 이를 발문 수정이나 해당 결함 해결로 간주하지 않고 **SOURCE_CONDITION_EVIDENCE_DEBT OPEN**으로 남긴다.
- q15는 문자 `n`에 따른 행·열 타일 개수를 인수분해로 정확히 전달한다. 임의 `n`을 고정해 원문에 없는 타일 숫자를 시각화하지 않는다.

## 잔여 경계

- 기존 원본 JS·PNG·SVG·legacy `_plans`·4-slot·다른 공식 plan 변경 0. 이번 문서는 새 문서이다.
- `#956` changed-file 조회 422는 EVIDENCE_DEBT OPEN; 2022 효천고 q14-S 매핑 부채는 범위 밖 OPEN 유지.
