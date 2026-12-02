# 2025 매산고 1학기 중간 고2 대수 유사2 — P/S 전수 감사

- 원본: `archive/exams/similar/high/h2/1mid/25_매산고_1학기_중간_고2_대수_유사2.js`; `window.questionBank` 21개.
- 변경 범위: 이 공식 production folder 안의 신규 JSON 6개와 이 감사 문서만. 기존 JS·원본 SVG·레거시 `_plans`는 불변.
- 판정: 21문항 × 문제(P)/해설(S) = **42축**. REQUIRED 3, BENEFICIAL 3, EXEMPT 36 (P: R2/E19; S: R1/B3/E17).
- 수학 독립검산: 21/21 (문항의 실제 조건을 재풀이·정확 대수 재대입). 객관식 선택 정답과 해설 일치. 틀린 값을 다른 파일로 고치지 않음.
- 정확성의 근거: 각 항의 최대·최소·판별식·치환범위, 삼각함수 극대의 주기, 로그 정의역을 독립적으로 계산했다.
- 현행 자산: q11 P/S는 유사2 폴더에 직접 SVG 연결, q18-P는 기출 대수의 `q18-problem-readable-v2.svg` 참조. 셋 모두 보존. q11의 레거시 problem 계획은 `INTERVAL_PI` 열린 양끝으로 함수 정의역과 충돌하므로 이번 공식 계획은 `ALL_REALS`. q18은 발문의 둘레가 40이지만 원본 그림이 숫자 길이를 갖고 있다고 추정하지 않음.
- 정적 한계: q18-P의 대표 배치(작도 반지름 6·12, 각 60°)는 실제 둘레 40의 척도와 일치하지 않는다. 이 값은 라벨로 공개하지 않았으며 정적 `DRAWN_FEATURE_PARITY=PARTIAL`; 공식 엔진에 '주어진 무리수 원호 길이·둘레의 정확한 모형' 지원 필요. 색칠 영역은 큰 부채꼴에서 작은 부채꼴을 빼는 `planeMarks.regions` 실제 필드로 표현.
- `sourceQuote`는 현행 JS의 연속 부분 문자열, `sourceConditions[].mappedTo`는 존재하는 JSON 필드로 검사한다.

| qid | P 독립 판정·근거 | S 독립 판정·근거 | 독립 수학 검산 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 두 개의 부채꼴 수치가 텍스트로 완전 제시됨 | EXEMPT — 반지름 6·중심각 π/2는 두 공식의 대입으로 완결 | r=6, θ=π/2 |
| 02 | EXEMPT — 음수의 5제곱근·양수의 4제곱근은 숫자만 비교 | EXEMPT — −5−(−4)=−1 | −1 |
| 03 | EXEMPT — 코사인 등식과 정의역으로 문제 조건 완결 | BENEFICIAL — 두 코사인 교점의 사분면을 그래프로 해설 · `q03-solution.plan.json` | 3π/4×5π/4=15π²/16 |
| 04 | EXEMPT — 상용로그 지표·가수의 계산 | EXEMPT — 10⁴·2의 곱셈으로 완결 | 4−2=2 |
| 05 | EXEMPT — 직선 기울기 −1의 값이 발문에 명시됨 | EXEMPT — θ=3π/4, 삼각비 직접 계산 | −√2/2 |
| 06 | EXEMPT — 역수의 대수 항등식 | EXEMPT — (x²+1+x⁻²)/(x+x⁻¹)=24/5 | 24/5 |
| 07 | EXEMPT — 함수 설명의 참거짓을 문장으로 판정 | BENEFICIAL — 밑 2 로그 증가·수직점근선·기준점 보조 시각 · `q07-solution.plan.json` | 증가, 역함수 2^((x+1)/3) |
| 08 | EXEMPT — 로그의 밑과 진수 부호 대수조건 | EXEMPT — a=4,5,6,7,8 정확히 5개 | 5 |
| 09 | EXEMPT — 두 로그비가 본문 수치로 결정 | EXEMPT — 진폭비 10² 직접 계산 | 100:1 |
| 10 | EXEMPT — 유한곱 인수분해 문제 | EXEMPT — 2−P=2^(1−2^m)에서 m=5 | 5 |
| 11 | REQUIRED — 원래 제시된 두 극대의 상대위치와 최대·최소의 모양 필요 · `q11-problem.plan.json` | REQUIRED — 주기 π·위상 11π/6·중심선 4를 정확한 곡선에 표시 · `q11-solution.plan.json` | a=3,b=2,c=11π/6,d=4; 8/3 |
| 12 | EXEMPT — 매개변수 최댓값은 sin t 치환으로 완결 | EXEMPT — M(−2)=4, M(1/2)=5/4, M(3)=6 직접 비교 | −3/4 |
| 13 | EXEMPT — 양의 치환근 존재를 묻는 대수조건 | EXEMPT — 합·곱·판별식으로 최대 정수 −9 | −9 |
| 14 | EXEMPT — 교점의 큰 근과 바닥함수 변화는 글로 정의 | EXEMPT — n=4^m−m−1의 m=2,3,4만 해당 | 13+60+251=324 |
| 15 | EXEMPT — 로그 밑변환 공식만 적용 | EXEMPT — (1−a+b)/(a+b) | (1−a+b)/(a+b) |
| 16 | EXEMPT — 로그의 곱셈법칙 | EXEMPT — 12=2²·3 | 2a+b |
| 17 | EXEMPT — 로그 치환 후 이차방정식 | EXEMPT — t=5,−2, x 지수 −15와 6의 합 | −9 |
| 18 | REQUIRED — 공통 중심 두 부채꼴·동심호·색칠 부분이 발문에 필요 · `q18-problem.plan.json` | BENEFICIAL — 둘레 40에서 넓이 포물선의 정점 시각화 · `q18-solution.plan.json` | S(x)=−x²+20x, max100 |
| 19 | EXEMPT — 지수값의 3차 항등식 | EXEMPT — t²+t−30=0, t=5에서 125−15 | 110 |
| 20 | EXEMPT — 두 삼각비의 합·곱 근과 계수관계 | EXEMPT — 3a²−2a−3=0 음의 해 선택 | a=(1−√10)/3, sum cubes=(−2−7√10)/27 |
| 21 | EXEMPT — 로그 두 진수의 등식이 이차방정식으로 환원 | EXEMPT — 양의 두 근 조건은 a<0 및 (a+10)(a−6)>0 | a<−10 |

## 검사·전달 상태

- JSON parse: 6/6 PASS. `node .../ops/claude-batch/plan-lint.cjs --shallow <6개 파일>` **6/6 PASS**; 같은 명령에서 `--shallow` 없이 **full 6/6 PASS** (정식 pinned font·Python·npm 의존을 `production/setup-spikes.mjs`로 복원한 뒤 재시도).
- `sourceQuote` 6/6 현행 JS의 정확한 연속 부분 문자열. `sourceConditions[].mappedTo` 6/6 모든 실제 plan 필드 경로 존재. 독립 정적 패리티 **FULL 5 / PARTIAL 1**(q18-P: 도형의 값 없는 대표 반지름/각도로는 둘레 40의 수치 정합을 증명하지 못함). `q11`에서 두 극대값·주기를 별도 계산으로 검산.
- 렌더는 **6/6 실제 실행을 시도했지만 전부 `ARCHIVE_PREFLIGHT_FAIL` at measure**. 원인: `browserType.launch: Chromium distribution 'chrome' is not found` (`/usr/lib/chromium/chromium` 실행 파일도 부재). `playwright install chromium`은 CDN 응답 **HTTP 403**으로 설치 실패. 따라서 **RENDER_NOT_RUN 6/6**. SVG 출력·PNG 비교·학생 390px·A4 검증 모두 `NOT_RUN`이며 시각 품질 PASS가 아니다.
- 다음 조치: 공식 Chromium 설치 가능한 허용 환경에서 이 6개를 재렌더·실물 비교한다. q18-P는 `ENGINE_CAPABILITY_PENDING`(둘레 40과 실제 원호 치수의 완전 정합)으로 별도 엔진 보강 후 FULL 판정한다. 기존 연결 SVG는 변경하지 않았다.
