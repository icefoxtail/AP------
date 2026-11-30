# 고2 유사 SVG PLAN_ONLY — 2021 금당고 수학Ⅰ·2025 제일고 수학Ⅱ 재감사 (2026-12-01)

## 범위와 독립성

- 감사 시작 기준 main: `b43f173f0b5879ad110e3479d143053b42fd7e1d`. 이후 원격 최신 `f9bd74ffe066a24760271d18b5cd8d6d7d8f09fe`까지의 2커밋·변경 10경로를 추가 비교했고 모두 다른 중등 stem으로 본 세 파일과 직접 충돌 **0**이다. 직전 완료 PR #3997은 재작업하지 않았다. 대상은 **정확히 두** JS: `archive/exams/similar/high/h2/1mid/21_금당고_1학기_중간_고2_수학I_유사.js`, `archive/exams/similar/high/h2/2mid/25_제일고_2학기_중간_고2_수학II_유사.js`.
- 현행 `window.questionBank`: 각 22문항, 총 44문항. 문제 P 44축·해설 S 44축 = **88축**을 각각 판정했다. 기존 공식 `VISUAL_AUDIT.md` 2건과 총 7개 plan은 유지했다. 레거시 `_plans` 및 다른 Draft는 수정하지 않았다.
- 열린 PR **188건**의 제목·본문을 조회하고 변경 파일은 **187/188건**, 총 4,004개 경로(고유 3,822개)를 확인했다. **#956**은 GitHub 파일 조회 예외로 미확인; 두 stem과 직접 겹친 조회 가능 경로는 **0개**. 미확인 한 건을 충돌 없음으로 확정하지 않는다.
- 해당 작업 브랜치에서 실제 `production/AUTHOR_GUIDE.md`의 `polynomial-spike-v1`·`piecewise-polynomial-spike-v1`·`logarithmic-affine-spike-v1`·`graphPlan.overlays`·`piecewise-discontinuous-spike-v1`·`construction-spike-v1` 계약과 lint 코드를 대조했다. 손 SVG, 엔진 변경, 기존 JS·자산 변경 없음.
- 다음 표에서 **R=REQUIRED**, **B=BENEFICIAL**, **E=EXEMPT**이며 모든 P·S 판정은 서로 독립이다. `—`는 해당 축의 **신규** plan이 없다는 뜻이지 기존 그림의 부재 또는 검증 완료라는 뜻이 아니다. 수학란은 현행 JS의 발문·보기·해설을 다시 읽고 확인한 관계/값이다.

## A. 21 금당고 수학Ⅰ — 22문항 / 44축

기존 공식 plan `q16-problem`, `q16-solution`, `q19-problem`, `q19-solution` 4개 유지. **신규 `q21-solution.plan.json`**: 정확한 풀이의 `sinθ=3/5`, `cosθ=−4/5`를 단위원의 점 P(−4/5,3/5), 수선의 발 Q(−4/5,0), 반지름 OP 및 실제 삼각형 선분으로 표시한다. 문제축에 풀이값을 노출하지 않고 해설축만 작성했다.

| q | 문제축 P — 독립 판정·근거 | 해설축 S — 독립 판정·근거 | 수학 재검산 핵심 |
|---|---|---|---|
| 01 | E: 거듭제곱식 하나 | E: 지수 차 계산 | `3^(6−4)=9` |
| 02 | E: 상수 로그 한 값 | E: 정의만 적용 | `log₆₄1=0` |
| 03 | E: 구간·증가식 명료 | B: 양 끝에서 극값 비교 | `0≤x≤2`에서 `0+8=8` |
| 04 | E: 진수 방정식 | E: 정의역·등식 | `x=7`, 진수 양수 |
| 05 | B: 동경 반직선 비교 | B: 240°·225° 위치 비교 | 240°와 `5π/4=225°`는 불일치 |
| 06 | E: 삼각함수 한 식 | E: 제곱 항등식 | `sinθcosθ=0` |
| 07 | E: 지수·로그 관계식 | E: 양변 로그로 선형화 | `ab=125` |
| 08 | E: 로그 소수부 계산 | E: 수치 합동 판정 | `N=400` |
| 09 | E: 대수식만으로 문제 해독 | B: 치환 후 구간 최솟점 (미제작) | `t≥2`, `(t−1)²` 최소 1 |
| 10 | E: 판별식 조건 | E: 정수 범위 계산 | `a∈{1,2,3}`: 3개 |
| 11 | B: 동경의 x축 대칭 | B: 각 θ와 6θ 비교 | `θ=2π/7`, `cos(π/4)=√2/2` |
| 12 | E: 모든 실수 지수 부등식 | E: 0에 접근하는 하한 | `t>0`, 최대 `k=0` |
| 13 | B: 반사·이동 로그곡선 | B: 이등변삼각형의 높이 | `B(−8,2)`, 넓이 16; 엔진 공백 유지 |
| 14 | E: 부호 조건 명료 | B: 제4사분면 부호 시각화 | `sin<0`, `cos>0` |
| 15 | **R**: 원 내접 직교 대각선 | B: 피타고라스 합 제곱 관계 | `a=2(t²−t)`, `t³=10`, `p−q=60` |
| 16 | **R**: 호 CB·둘러싼 영역 | B: 삼각형·부채꼴 분할 | `9√3+12π`, `ab=108` (기존 P/S) |
| 17 | B: 로그 두 곡선과 PQ·RQ | B: 매개변수 최대 비교 | `t≥0`, `12≤n≤50`: 39개 |
| 18 | B: 이동하는 원과 접선 | B: 반지름·최대/최소 거리 | `f(3)+f(4)+f(5)=17/10`, `p+q=27` |
| 19 | B: 세 조각 f의 경계 | B: `a>1`/`a<1`의 역전 | `f∈[0,1]`, 짝함수 (기존 P/S; S 부분) |
| 20 | B: 4개 텐트 함수의 겹침 | B: 곡선별 교점 개수 | 기존 해설의 2·4·1 교차 유형 분리 |
| 21 | E: 삼각비 한 방정식 | **B: 단위원·직각삼각형의 부호 (신규 q21-S)** | `sin=3/5`, `cos=−4/5` |
| 22 | B: 짝함수·주기 4 파형 | B: 여러 곡선 교점 열거 | 구간 분리 교점 합계 71 |

합계 **P R2/B8/E12, S R0/B14/E8**; 합산 **R2/B22/E20**. 이전 감사의 q17 해설 설명 일부에 `t<0`라고 쓰인 문구는 **현행 발문 `t≥0`과 불일치**한다. 이번 수학 재판정은 `t≥0`을 사용했으며 기존 감사의 이력을 지우거나 JS를 수정하지 않았다.

### 금당고 ENGINE_CAPABILITY_PENDING 및 별도 backlog

1. **q13-S `LOG_CURVE_DISTANT_ISOSCELES_OVERLAY`**: 현행 로그 `log₃(1−x)`와 A(−16,0), B(−8,2), O, 높이 선분을 하나의 해설 그림으로 표현하려고 `domain=[−17,0.8]`, `viewport=[−19,2,−3,5]` 및 정확한 overlay를 재시도했다. 공식 shallow에서 **`OVERLAY_POINT_OUTSIDE_VIEWPORT:A`** 재현. 프레이밍이 좌표 A를 포함하지 않아 후보 JSON은 **미채택·미커밋**; 엔진의 로그 overview 프레임과 먼 점을 함께 담는 기능 필요.
2. **q15-P/S `EXACT_CUBERT_CYCLIC_ORTHODIAGONAL`**: 현행 `∛10`·`∛100`을 임의 근사하지 않고 정확한 원·직교 현을 구현할 세제곱근 typed scalar/기하 계약 필요. 기존 q15-P SVG와 레거시 근사 JSON은 보존.
3. **q17-P/S `PARAMETRIC_LOG_VERTICAL_TRIAD`**, **q18-P/S `PARAMETRIC_CIRCLE_TANGENCY_EXTREMA`**: 각각 기호 `n,t`의 로그 삼점·접선 및 가변 `n`의 원/접점 관계를 일관되게 보존할 기능 필요.
4. **q19-S `SYMBOLIC_EXPONENTIAL_BASE_A`**: 현재 계획은 f의 조각과 0·1을 표시하지만 `g=a^{f(x)}`에서 `a>1` 및 `0<a<1` 두 경우를 실제 선으로 나타내지 않아 `DRAWN_FEATURE_PARITY=PARTIAL` 유지. **q20-S**, **q22-S**는 여러 함수·넓은 교점 범위를 정확히 표현하는 계획을 별도 backlog로 둔다. **q09-S**는 치환 후 `t≥2`의 무한 반직선을 현행 이차함수의 `sourceDomain:INTERVAL` 유한 상한(예: `5`)으로 제한하면 허위 닫힌 끝점을 그리므로 최종 plan에서 제외했다. 반직선 계약 확인 전까지 backlog로 둔다. 그 외 B 축은 수학적 필요 판정이지 자동 완료가 아니다.

## B. 25 제일고 수학Ⅱ — 22문항 / 44축

기존 공식 `q18-solution`, `q20-problem`, `q20-solution` 3개 유지. **신규 `q03-solution.plan.json`**: `x≤2`의 `3x+1`과 연속 조건으로 결정한 `x>2`의 `x²+5x/2−2`가 `P(2,7)`에서 이어지는 해설 도식. 문제 단계의 미지수 `a`는 건드리지 않았다.

| q | 문제축 P — 독립 판정·근거 | 해설축 S — 독립 판정·근거 | 수학 재검산 핵심 |
|---|---|---|---|
| 01 | E: 조임 부등식 | E: 두 극한 비교 | `4/7` |
| 02 | E: 극한 선형 연산 | E: `p,q` 대입 계산 | `q→5`, 결과 `−2/3` |
| 03 | B: 경계 x=2의 조각 비교 | **B: 양쪽 조각의 연속 접합 (신규 q03-S)** | `2a+2=7`, `a=5/2` |
| 04 | E: 평균변화율 두 값 | E: 할선 기울기 계산 | `(12−9)/3=1` |
| 05 | B: 접선과 법선 | B: 법선의 y절편 | `P(3,3)`, 법선 `−1/2`, 절편 `9/2` |
| 06 | E: 이차 극한·최솟값 | E: 근과 꼭짓점 계산 | `f=(x−2)(x+1)`, 최소 `−9/4` |
| 07 | E: 유리화 극한 | E: 동치식 계산 | 극한 `2` |
| 08 | B: 주차 시간 계단 구간 | B: 23⁻·47⁺ 한쪽 극한 | `2000+3100=5100` |
| 09 | **R**: p·q 두 불연속 그래프 | B: 합·곱·변환 극한 비교 | ㄱ 거짓·ㄴ 참·ㄷ 거짓 |
| 10 | E: 홀연속함수 부호 | E: 근 개수 논증 | 양의 2개·음의 2개·원점: 최소 5 |
| 11 | E: 다항함수 중근 조건 | E: `(x+1)²` 인수 | 극한 `3` |
| 12 | E: 홀다항 미분계수 | E: 제곱의 차 계산 | `f'(2)=−20`, 결과 `−120` |
| 13 | B: 분기점 미지수 | B: 미분 가능 접합 | `c=3`, `d=8`, `f(11)=85` |
| 14 | E: 접선이 원점 통과 | B: 접점·기울기 연결 | `t=1`, 기울기 `−2` |
| 15 | B: 주기 4의 조각 | B: `x=1,4` 접합 검증 | `f(19)=f(3)=4` |
| 16 | B: 직선·근호 곡선 교차 | B: 교점 수의 전이 | 경계 `t=0,9/4`, `a+b=−9/4` |
| 17 | B: 직선·포물선 선택 분기 | B: 접합점 선택별 합 | `3±√3`에서 전환, 최솟합 `11` |
| 18 | B: 원의 접점 추론 | **R**: C·T·접선과 반지름 수직 | `T(1,1)`, `f(2)=4` (기존 S) |
| 19 | E: 분모 양성 부등식 | E: 판별식 음수 | `−2√10<k<2√10` |
| 20 | **R**: 중심·원·접선 | **R**: 최대거리 `OP+r` | `d/a→√5` (기존 P/S) |
| 21 | E: 다항함수 미분식 | E: 계수 비교 | `f(1)=24/5` |
| 22 | E: 도함수 극솟값 | B: 기울기 최소 접선 | `x=2`, 접선 `y=−3x+17` |

합계 **P R2/B8/E12, S R2/B10/E10**; 합산 **R4/B18/E22**.

### 제일고 ENGINE_CAPABILITY_PENDING 및 별도 backlog

1. **q09-P `SHARED_DISCONTINUOUS_PAIR_WITH_SECOND_CURVE_QUADRATIC_EXTREMUM`**: 실제 p·q 그래프의 열린/닫힌 경계, p 실선·q 점선, q의 안쪽 꼭짓점 `(1/2,3)`을 모두 같은 축에 표현해야 한다. 현행 `piecewise-discontinuous-spike-v1`은 **`layout=STACKED`만 지원**하고, `piecewise-polynomial-spike-v1`의 `SHARED`는 끊어진 조각의 endpoint state를 대체하지 못한다. `referenceCurves.requiredPoints`도 해당 SHARED 계약에서 지원하지 않는다. 기존 q09 SVG와 콘텐츠 판정은 보존하며, 미지원 그림을 단순화한 공식 plan은 추가하지 않는다.
2. **q20-P `TRANSPARENT_CANVAS_OPTION`**: 기존 q20 문제 SVG에 전면 흰색 배경 직사각형이 있다. 현행 AUTHOR_GUIDE에서 해당 capability의 투명 캔버스 옵션 계약을 확인할 수 없다. 기존 정상 내용의 원·접선 plan과 SVG를 임의 수정하지 않는다.
3. 나머지 B 축은 교육적 유익성 판단이며 **이번 두 신규 plan과 기존 3개만 lint 통과를 주장**한다. q09 내용·기출 PNG 수치 불일치, q20의 원 기출 `y=x` 대 유사 `y=2x` 차이, 이전 Draft 및 내용 관련 OPEN은 유지한다.

## 원본·현재 SVG 정적 대조와 검증 상태

- JS 실제 이미지 연결은 금당고 **q15-P/q16-P·S/q19-P·S = 5축**, 제일고 **q09-P/q18-S/q20-P·S = 4축**으로 총 **9개 연결**이다. 연결 대상 외에 보존된 variant SVG 두 개가 더 있다. 두 stem의 기존 SVG **11파일 전부 XML 파서 성공(11/11)**. XML 태그 존재가 기하 정확성이나 렌더 성공을 의미하지 않는다.
- 금당고 q16 기존 SVG는 현행 `4π`에 맞는 호 C의 위치가 아니었음이 기존 감사에서 확인됐고, 정확한 공식 P/S plan을 그대로 유지한다. 금당고 q15 레거시 근사와 제일고 q09/q20 기출 PNG·유사 SVG의 조건 차이는 `SOURCE_INTERPRETATION_RISK` / `ORIGINAL_EXAM_PNG_CONFLICT`를 구별해 OPEN으로 보존한다. 이번 **새 q21-S·q03-S와 동일 축의 기존 SVG는 없어** 신규 plan의 `EXISTING_SVG_SAME_AXIS_PARITY=NOT_APPLICABLE`이다.
- 새 plan의 `sourceQuote`는 각 JS 원문 그대로 **19자/33자, 2/2 존재**. `sourceConditions.mappedTo`는 생성 JSON의 실제 필드에 연결되며, `newVisualInformation`은 단위원·수선과 조각 경계점의 실제 그리기 필드에 대응한다. 해설용 신규 2축이므로 문제 그림 정답 선공개 없음(`P_ANSWER_EXPOSURE=NOT_APPLICABLE`). `STATIC_FIELD_PARITY`·`DRAWN_FEATURE_PARITY`는 각각 **정적 2/2 PASS**(실제 렌더 그림의 관측 아님).
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`: `--shallow` **9 OK/0 FAIL**, full **9 OK/0 FAIL** (기존 7+신규 2). 공식 `setup-spikes.mjs`가 설치한 임시 잠금 의존성만 사용했고, 고정 font `NotoSansKR.ttf`의 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`가 `dependency-lock.json`과 일치한다. 초기 폰트가 없어 발생한 full ENOENT는 설치 전 환경 실패였으며 최종 결과로 세지 않는다.
- 비렌더 회귀: `node --test archive/tools/geometry-equation/tests/graph-overlays.test.mjs archive/tools/geometry-equation/tests/plan-lint-notes.test.mjs` **11/11 PASS**. SymPy 1.14.0 독립 산술 검사 11항목 및 q16 원호·삼각형 면적 재검 PASS. 실제 문제·해설 수학 판정은 위 44개 문항을 각각 확인했다. 엔진의 최종 SVG 생성 여부·브라우저 시각 판정은 추론하지 않는다.
- 신규 JSON 2개 `JSON.parse` PASS. `sourceQuote` 원문 존재/길이, `mappedTo` 실제 경로 **14/14**, `newVisualInformation` 실제 그리기 항목 존재를 별도 스크립트로 재대조했다. 3개 신규 파일만 staging한 `git diff --check`·`git diff --cached --check` **PASS**. 허용 범위 이외의 변경 0건.

## PLAN_ONLY 중단선 및 인계

**NOT_RUN**: 엔진 개발/수정, 모든 render/repair, PNG·SVG 생성, JS 이미지 연결, 학생 PC·모바일·390px·A4·인쇄·배포 화면, 최종 실제 도판 픽셀 패리티. 기존 파일과 다른 PR의 OPEN을 덮지 않는다. 승인 범위에서 lint/정적 검사 완료 후 plan PR만 병합하고 `main` 신규 blob SHA를 개별 재조회한다. 다음 라인은 최신 `main`/열린 PR을 재확인하고 충돌 없는 정확히 두 시험지의 P/S 감사로 이동한다.
