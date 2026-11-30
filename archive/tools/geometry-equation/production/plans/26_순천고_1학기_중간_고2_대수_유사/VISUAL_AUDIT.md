# 2026 순천고 고2 1학기 중간 대수 유사 — P/S 독립 시각 감사 (2026-11-30)

- 현행 JS: `archive/exams/similar/high/h2/1mid/26_순천고_1학기_중간_고2_대수_유사.js` (main blob `88d5633f3d1c487a73d8c161fa4d31996a49dd54`).
- 원본 참조: `archive/exams/original/high/h2/1mid/26_순천고_1학기_중간_고2_대수.js` (blob `c4ec3929741001316582f80911041a6a02a9a5e6`), sourceQid 24/24 존재. 원본은 출처·풀이 방법의 참고, 현재 유사 JS의 조건/정답이 판단 기준이다.
- 시작 main `8f4203aac5529f3ab214c9723da4111473fa4e59`. 정확히 24문항, P=24축, S=24축. **REQUIRED 1 / BENEFICIAL 5 / EXEMPT 42**(48축). 필요 축 6개 중 Draft #3368에 3개, 이 사이클의 **별도 신규 Draft에 3개**(q10-S, q11-S, q22-S)가 있다.
- 현행 학생 연결 그림은 q05 문제 `archive/assets/images/26_순천고_1학기_중간_고2_대수_유사/q05.svg` 1개뿐이다. 존재·SVG 라벨과 점 (−2,−2), (1,0), 점근선 x=−3을 실견했으며 원본/현행 자산·JS는 보존한다. Draft와 이 PR의 JSON은 렌더·학생 연결이 완료된 자산이 아니다.

| qid | 문제(P) 독립 판단 | 해설(S) 독립 판단 | 독립 수학 검산 및 경계/그림 대조 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 지수 계산식 | EXEMPT — 밑 통일로 곧바로 계산 | `3^(−3)·81^(5/4)=3²=9`, ③ |
| 02 | EXEMPT — 거듭제곱근 연산 자체 | EXEMPT — 두 양의 근호 곱이 2 | `⁴√16/⁸√4=2^(3/4)=⁴√8`, ① |
| 03 | EXEMPT — 로그 두 개의 곱 | EXEMPT — 밑의 변환 항등식 | `3·(3/2)·log₅2·log₂5=9/2`, ④ |
| 04 | EXEMPT — 상용로그 수치만 제시 | EXEMPT — 특성부 조정으로 끝남 | `0.5340−3=log(0.00342)`, ② |
| 05 | REQUIRED — 현행 q05.svg 그래프 보존, PLAN #3368 `q05-problem` | EXEMPT — 두 점을 대입한 로그 차의 계산 | `(a+1)/(a−2)=4`, a=3, b=−2, ab=−6. 원본 SVG의 두 통과점·점근선 x=−3 확인 |
| 06 | EXEMPT — 일반각 문장·참/거짓 | EXEMPT — 도수 환산·대칭 판정 완결 | 150°=5π/6, 210°는 30°의 원점대칭, −7π/4≡π/4 → ㄱ,ㄷ, ③ |
| 07 | EXEMPT — 부호 조건·각 보기 | EXEMPT — sin<0, cos<0의 사분면 추론 | `sin·tan=sin²/cos<0` 및 `tan·cos=sin<0`; 제3사분면 ① |
| 08 | EXEMPT — 로그 정의조건이 식에 있음 | EXEMPT — 유한 정수 7개에서 3개 배제 | `−3<x<5`, x≠0,1,2, 허용 −2,−1,3,4, 합 4 |
| 09 | EXEMPT — 지수 밑의 부등식 | EXEMPT — 정수 후보 세 개 직접 열거 | `0<((a−5)²+2)/4<1` → a=4,5,6, 합 15 |
| 10 | EXEMPT — 로그부등식으로 조건 완전 정의 | **BENEFICIAL — 신규 `q10-solution` 수직선**, 열린 진수 경계와 정수 교집합 | `−1<x<5`와 `(x−1)(x−3)≥0` → 정수 0,1,3,4, 합 8. 개방/폐쇄 경계 별도 대조 |
| 11 | EXEMPT — 이동 전후 식·점 제공 | **BENEFICIAL — 신규 `q11-solution`** 두 감소 지수곡선과 점근선 | `4^((log₂3)/2)=3` → a=9, `11=3·2+c` → c=5, b=1, 합 15 |
| 12 | EXEMPT — 소음 로그 모델의 비 | EXEMPT — 공통항 소거 | `L_A−L_B=24log(5/2)`, ④ |
| 13 | EXEMPT — 제4사분면·항등식 명시 | EXEMPT — tan θ=−2로 유일 | `sin=−2/√5`, `cos=1/√5`, 차 `−3√5/5`, ⑤ |
| 14 | EXEMPT — 두 지수모형과 자연수 t가 정의됨 | EXEMPT — 지수 크기의 일차부등식으로 임계 연도 계산 | `2+t/2>10−t/5` → t>80/7; 최초 자연수 12 |
| 15 | EXEMPT — P를 지나는 수평/수직선 및 Q·R 방향을 정확히 서술, 좌표는 미지 | BENEFICIAL — PLAN #3368 `q15-solution`, 두 곡선과 PQ=PR | `√t=t+2/9` → t=1/9,4/9; Q가 오른쪽인 경우는 t=1/9만. QR=8√2/9 |
| 16 | EXEMPT — 치환 가능한 지수부등식 | EXEMPT — 양의 t 정의역을 포함한 매개변수 부호 분석 | `f(t)=t²−8kt+40k`; k=0은 t>0 해 없음, k=5/2에는 중근 t=10, 결과 `0≤k<5/2` |
| 17 | EXEMPT — 세 부채꼴의 조건을 기호로 제시, 특정 배치 불요 | EXEMPT — 정수 피타고라스 변의 유일성과 호길이 계산 | `ab=120`, (8,15,17)만 정수 빗변, `θ=π/4`, S₃=289π/8 |
| 18 | EXEMPT — 접선·원의 관계가 식으로 규정됨, 특정 접점 불요 | EXEMPT — 절편 곱과 AM–GM가 결정 관계 | `S_n=2^(3n+12/n−5)`, 최솟값 n=2, S₂=128 → 130. 접점은 존재 가능 |
| 19 | EXEMPT — 직선상 점의 로그좌표 | EXEMPT — 밑 변환 뒤 산술기하평균 | `s⁴−s=78`의 양의 해 s=3, `1/u+4/v=2`, 최소 `u+v=9/2` |
| 20 | EXEMPT — f₁~f₅의 산 모양을 함수식으로 직접 구성하는 것이 문제의 핵심; 문제 그림이 교점 개수 힌트가 될 수 있음 | BENEFICIAL — PLAN #3368 `q20-solution`, 다섯 산형 그래프와 두 로그의 교점 패널 | 증가 로그 교점 0+3+1+1+1=6, 감소 로그 왼쪽 한 점씩 5 → 11. 정의역 x>1·중복 꼭짓점 확인 |
| 21 | EXEMPT — 소수 거듭제곱 조건 | EXEMPT — 정수 지수의 최소공배수 | lcm(4,6,10)=60 |
| 22 | EXEMPT — 정의역/진수 이차식 제공 | **BENEFICIAL — 신규 `q22-solution`**, 진수 포물선의 꼭짓점·양 끝점 | `t=16−(x−2)²∈[7,16]`, 감소 로그가 최대일 때 t=7, a=1/7 |
| 23 | EXEMPT — 근 개수의 부호·홀짝 판별 | EXEMPT — f(3..13) 표 직접 열거가 결정적 | 증가 지점 6,8,9,11 → 합 34. n+1=13도 포함 |
| 24 | EXEMPT — 절댓값/양수 치환이 문제의 핵심 | EXEMPT — d=3−b,4−b의 해 수 경우 분리 | b=3: 9쌍, b=2: 1쌍, b=1: 1쌍; 총 11쌍. y>0 경계의 중복 없음 |

## 새 plan의 원문·정적 패리티와 Draft 상태

- `q10-solution`: `numberLine.rows[0]`의 (−1,5) 열린 진수 구간과 `rows[1]`의 (−∞,1]∪[3,∞)를 분리, `RESULT` 정수점 0·1·3·4는 **엔진이 교집합에서 계산하도록** 설계했다. `number-line-figure-v1`은 실제 AUTHOR_GUIDE/코드에서 최상위 `sourceQuote`를 허용하지 않으므로 **미지원 필드를 추가하지 않고** `sourceConditions`에 정확한 현행 풀이 조건을 기록한다.
- `q11-solution`: 두 `graphPlan.curves`를 각각 `F(x)=3·4^(−x)+5`, `G(x)=9·4^(−x)+1`로 설정했다. 원문에서 구한 a=9,b=1,c=5와 곡선의 수평 점근선 y=5,1을 일치시켰다. 시각적으로 오른쪽 이동 h, 아래로 4의 관계를 설명하되 그래프에 새로운 정답점은 임의 추가하지 않는다.
- `q22-solution`: `graphPlan.curves[0]`의 계수 [12,4,−1], 양 끝 L(−1,7)/R(5,7), 꼭짓점 V(2,16), 최솟값 보조선 y=7을 식으로 독립 대조했다. 원문에 없는 근사 좌표를 쓰지 않는다.
- 별도 신규 Draft의 q11/q22 `sourceQuote`는 현행 JS에서 연속으로 뽑은 문자열을, `sourceConditions[].mappedTo`는 **실제 값이 있는 plan 필드**를 가리키도록 했다. q10의 비지원 예외를 포함해 원문 매핑과 실 렌더 검증을 구분한다. `newVisualInformation`은 세 plan 모두 구체적 새 관계를 명시한다. 신규 3개는 mappedTo **10/10 실재**, sourceQuote 지원형 **2/2 원문 정확**, newVisualInformation **3/3 명시**.
- Draft #3368에만 있는 q05-P, q15-S, q20-S 세 JSON은 감사서나 신규 Draft가 변경하지 않는다. 그 세 plan의 `mappedTo` **9/9 실제 필드**, `newVisualInformation` **3/3 존재**; 최상위 `sourceQuote`는 **q05-P 1/3만 존재·현행 발문과 정확히 일치**, q15-S/q20-S는 누락. 현재 연결된 q05.svg의 두 점과 수직 점근선은 Draft의 그래프 값과 정적으로 일치하지만, Draft 전체의 최종 렌더·독립 pixel parity는 여전히 미완료다.
- 공식 `plan-lint.cjs`에 개별 JSON 파일 glob을 주어 확인: #3368 순천고 기존 **shallow/full 각 3/3 PASS**, 신규 q10/q11/q22 **shallow/full 각 3/3 PASS**, FAIL 0, SKIP 0. 고정 NotoSansKR 폰트와 npm/Python 의존성 SHA·버전을 복원한 환경이며, Draft #3368 두 시험지 합계는 각 **27/27 PASS**다. *디렉터리 경로만 넘긴 lint의 0개 결과는 검증에 포함하지 않았다*.
- 공식 `render-plan.mjs`를 신규 q10-S에 직접 적용했으나 `ARCHIVE_PREFLIGHT_FAIL`: 시스템 Chromium wrapper가 실제 실행 바이너리를 찾지 못해 exit 127이고, 고정 Playwright Chromium 다운로드도 CDN HTTP 403 차단. **렌더/SVG·PNG 출력/390px/A4/학생 UI/pixel parity 전부 NOT_RUN**. 이 감사를 통과 판정으로 확장하지 않고 신규 3개는 Draft 상태로 보류한다.
- 기존 SVG/PNG, JS, legacy `*_plans`, 엔진, 타 PR 파일, Windows 큐 불변. 이 문서는 수학·기존 연결 자산 실견 및 정적 구조 감사이다.
