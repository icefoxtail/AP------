# 2026 제일고 고2 1학기 중간 대수 발전형 유사2 — P/S 전수 감사

- JS: `archive/exams/similar/high/h2/1mid/26_제일고_1학기_중간_고2_대수_유사2.js`
- 기준 `main`: `13490a59a0fc6554a1713139ad803548abd20c29`; JS blob: `a548df71971391a0e5f88658aafe9827e3049876`
- PR 준비 직전 최신 원격 `main`은 `df3bb723fcc8aee23e2dc27c5b63b6e262cf5a3b`로 이동했으나, 같은 JS blob과 공식 대상 폴더의 부재를 다시 확인했다.
- 원문 23문항, 독립 P/S 46축. `EXISTING`은 현행 JS가 실제로 참조하는 SVG이며, legacy `<stem>_plans` 파일은 신규 공식 plan이 아니다.
- 약속: 문제(P)는 주어진 조건만 사용하며 답/풀이 좌표를 선공개하지 않는다. 해설(S)은 결정적 관계를 담고, 중복·장식 그림은 만들지 않는다.

| qid | 문제 P — 독립 판정·근거 | 해설 S — 독립 판정·근거 | 독립 수학·기존 그림 대조 |
|---|---|---|---|
| 01 | EXEMPT — 세제곱근 등식 자체가 완전 | EXEMPT — 근호 지수 합산만 필요 | `5∛2−a∛2=2∛2` → a=3 |
| 02 | EXEMPT — 로그 등식·양수 조건 | EXEMPT — 진수 일치로 산술 완결 | `log(3x/10)=log12` → x=40 |
| 03 | EXEMPT — 음수 t와 주값 지정 | EXEMPT — 절댓값/지수 계산 | A=B=−t, C=t; A=B=−C |
| 04 | EXEMPT — 부채꼴 l·S·각 수치 완전 | EXEMPT — `S=rl/2` 한 줄 계산 | r=18, θ=2π/3, l=12π |
| 05 | EXEMPT — 밑·진수 식 충분 | **PLAN `q05-solution`** — 빠지기 쉬운 x=7과 정수 후보 표시 | `1<x<8`, `x≠7`; 정수 2~6, 합 20 |
| 06 | EXEMPT — 사분면과 삼각식 명시 | **EXISTING SVG** — 단위원 P와 부호 배치 | sinθ=5/13, cosθ=−12/13 → tanθ=−5/12; 기존 SVG 좌표 부호 일치 |
| 07 | EXEMPT — 세 지수와 식 완전 | EXEMPT — 역수로 나눈 뒤 로그 산술 | `log k=log81`, `log₃k=4` |
| 08 | **EXISTING SVG** — 점 (5,2)·점근선만 주는 문제 도식 | **EXISTING SVG** — 증가 로그곡선과 (7,4) 반례 | f(x)=log₂(x−3)+1, f(7)=3; 기존 P는 해답을 노출하지 않음 |
| 09 | EXEMPT — 데시벨 관계 수치 완전 | EXEMPT — 로그 차 3에서 비 계산 | 65−35=30, 세기 비 10³ |
| 10 | EXEMPT — 두 로그 조건과 순서 | EXEMPT — x+1/x=3 대수 계산 | x=(3+√5)/2, 값 (15−√5)/10 |
| 11 | EXEMPT — x≥0과 지수식 주어짐 | **EXISTING SVG** — t≥2 포물선 최솟값 | `f=(t−3)²−2`, t=3, 최종 1; 기존 SVG 꼭짓점 일치 |
| 12 | EXEMPT — 역함수 점 조건 전부 문자화 | EXEMPT — 교환 관계·두 일차식이면 충분 | f(3)=2,f(27)=5 → k=3/2,p=1/2,g(8)=243 |
| 13 | EXEMPT — 삼각함수 참거짓 선지 | **EXISTING SVG** — 탄젠트 수직 점근선 비교 | 첫 양의 점근선 π/9 ≠ π/6; 기존 SVG 두 위치 구분 |
| 14 | EXEMPT — 합성함수와 닫힌 구간 | **EXISTING SVG** — f의 꼭짓점 x=3 | f 최대 10, `M=log₂17`, `m=−4log₃2` → k=−4 |
| 15 | **EXISTING SVG** — 원·직선·P/Q 사분면만 표시 | **EXISTING SVG** — 두 교점의 실제 좌표 | P(−2,3), Q(3,−2), 합 6√13/13; 기존 P는 좌표 미노출 |
| 16 | **EXISTING SVG** — 원 C, 원점 O만 표시 | **EXISTING SVG** — 거리 2·6의 접원과 중간 두 교점 | n=2,8 접점 각 1, n=3~7 각 2 → 12점 |
| 17 | **EXISTING SVG** — 주기·최댓값을 읽는 원본 곡선 | **EXISTING SVG** — 진폭·주기·위상 | a=−3,b=3,c=π/3 → abc=−3π; 기존 그래프 꼭짓점 일치 |
| 18 | EXEMPT — 두 로그 교점·넓이 조건 문장으로 완전 | **EXISTING SVG** — 밑변 길이 1과 2^k, 높이 k | `k(1+2^k)=27`, k=3; 기존 그림 넓이 27/2 일치 |
| 19 | EXEMPT — 두 함수와 제4사분면 조건 충분 | **EXISTING SVG** — 수평이 아닌 직선과 음의 반주기별 교점 | n=9~12 각각 3개, n=13부터 ≥4개; 대표 n=10 SVG 교점 3개 확인 |
| 20 | EXEMPT — 시계방향 390°의 일반각 | **EXISTING SVG** — 음의 각 동경 위치 | −390°≡330°=11π/6, 제4사분면; 기존 동경 일치 |
| 21 | EXEMPT — 모든 x에서 양수인 식 | **EXISTING SVG** — cosθ의 열린 각 구간 | 판별식 <0 ⇔ cosθ<−1/2, `−√3<tanθ<√3`; 기존 경계 표시 일치 |
| 22 | EXEMPT — n=2~12의 짝·홀 식 | EXEMPT — 부호에 따른 실근 수 표 계산 | 홀수 5개×1, 짝수 0+1+2+2+1+0=6, 총 11 |
| 23 | EXEMPT — 조각식·직선 y=n·n 범위 충분 | **EXISTING SVG** — 열린 (-2,1)과 닫힌 (-2,4), 꺾임 | g=0:8개, g=1:5개, g=2:2개, g=3:2개 → 순서쌍 52; 기존 SVG 경계 일치 |

## 기존 자산·수학·정적 패리티

- Git blob에서 현행 연결 SVG **17개(P 4, S 13)**를 직접 열어 존재·`<title>`·`<desc>`와 핵심 점·곡선 관계를 대조했다. 각각 해당 슬롯의 문제/해설과 맞으며 기존 SVG·JS·레거시 plan은 수정하지 않는다. SVG 파일 메타와 렌더 픽셀 품질의 검증은 서로 다르다.
- 신규 해설 plan: `q05-solution.plan.json` 1개. 렌더 필드 `numberLine.rows[0].pieces`에 `(1,7)∪(7,8)`의 양 끝 열린 점, `integerPoints:true`에 2~6의 정수 후보를 대응했다. P축의 선공개는 없다.
- 수학 재검산: 발문·보기·정답·해설 23개 독립 대입. 특히 q19에서 n=7~14의 제4사분면 교점 수를 별도 수치 스캔으로 확인(2,2,3,3,3,3,4,4). 이 검산은 엔진 그림 렌더 확인을 대체하지 않는다.
- 현행 plan은 신규 그림이 아닌 **제작 계획**이다. `sourceConditions[0].sourceQuote`는 JS 해설의 정확한 연속 부분 문자열(30자)이다. `number-line-figure-v1`은 최상위 `sourceQuote`를 계약상 거절하므로 인용을 조건 내부에 보존했다. `mappedTo`는 실제 필드를 가리키며, `newVisualInformation`은 실제 그릴 정수·경계 관계다.

## 검증 기록

- 공식 `plan-lint.cjs --shallow`: **PASS 1/1**, FAIL 0, SKIP 0 (전체 배치 4/4 OK).
- 공식 `plan-lint.cjs` full: **PASS 1/1**, FAIL 0, SKIP 0 (전체 배치 4/4 OK). 공식 잠금 글꼴 SHA256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 npm 런타임으로 실제 검증.
- 원문 연속 인용 **PASS 1/1**(30자), mappedTo 실제 경로 **PASS 2/2**, 정적 `DRAWN_FEATURE_PARITY` **PASS 1/1**. 렌더 검수의 PASS는 아니다.
- 공식 `render-plan.mjs`로 q05를 실제 **시도했으나 `ARCHIVE_PREFLIGHT_FAIL`**: `browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`. 따라서 생성 SVG/PNG·실제 렌더·PC·390px·A4 시각 검수 **NOT_RUN**, JS 게시 연결 **NOT_RUN/UNCHANGED**.
- 원격 PR 감사: 기준 시점 열린 PR 143건의 제목·본문·변경 경로 전수 확인(기본 조회 142건 3,709개 경로 + 오류난 #956의 페이지별 133개 경로 직접 재조회); 이 시험지 및 공식 plan 경로와 직접 충돌 0.
- Windows 큐 미사용. 수작업 SVG·기존 자산 편집 없음.
