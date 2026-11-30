# 고2 수학Ⅰ 유사 SVG PLAN_ONLY — 2022 효천고·2021 순천여고 1학기 중간 (2026-12-01)

## 선정·변경 범위

- 기준 원격 `main`: `1f52681d417ac461eb0489bcf6a662e75ce0c948`(직전 #4011 병합 SHA). 열린 PR **188건**, 실제 변경 경로 **4,004개** 확인, 두 정확한 stem의 직접 중복 **0건**. #956의 파일 조회 실패는 `NOT_AVAILABLE`로 남기며 0개 파일인 정상 PR로 해석하지 않는다. #3960·#1985·#893·#1243의 엔진/AUTHOR_GUIDE 변경은 다른 작업이므로 보존했다.
- 정확한 대상: `archive/exams/similar/high/h2/1mid/22_효천고_1학기_중간_고2_수학I_유사.js`(25문항, SHA-256 `062204bce1e9727c5f599f164c237ad5a9cc204e8be0c296b2a18994d2f7678b`), `21_순천여고_1학기_중간_고2_수학I_유사.js`(23문항, SHA-256 `22fe44296e4b73aca0deb83d82686ff7ff01508ac2a3a11d8f964cf219803606`). **48문항·96축(P48/S48)**.
- 기존 공식 production plan은 효천고 **4개**(`q14-P`, `q20-S`, `q22-S`, `q23-S`), 순천여고 **9개**(`q11-S`, `q13-S`, `q14-S`, `q15-P/S`, `q18-S`, `q20-S`, `q21-S`, `q23-S`). 신규 도판 plan 0개. 2022 효천 및 2021 순천여고의 `VISUAL_AUDIT.md`에 이미 상세한 P/S 독립 사유와 수학 계산이 있으므로 그 파일은 보존하고, **현행 JS를 다시 읽어** 아래 표로 재판정했다. 이전 감사의 JS SHA-256은 현재의 자산 연결 뒤 SHA와 달라 이번 현행 값을 기준으로 했다.
- 현행 `production/AUTHOR_GUIDE.md` §4·§3-수직선에 따라, 최상위 `sourceQuote`가 빠진 비수직선 공식 plan **9개만** 현행 해당 qid의 발문·해설에서 정확히 12~40자로 보완했다. **수직선 4개**는 허용 최상위 키 집합에 `sourceQuote`가 없어 그대로 뒀다. `mappedTo`·`newVisualInformation`과 그리기 필드가 기존에 유효해 수정하지 않았다. 기존 JS·SVG·PNG·레거시 `_plans`·메타·4-slot·엔진·다른 Draft는 편집하지 않았다.

## 효천고 — 독립 P/S 감사 및 검산

| qid | P | S | 현재 조건·풀이/그림 판정과 독립 검산 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 세제곱근 실수는 −4 하나, 도식 불필요. |
| 02 | EXEMPT | EXEMPT | cos 양·tan 음이면 sin 음, 4사분면. |
| 03 | EXEMPT | EXEMPT | 60°=π/3이므로 π/4 칸이 오기. |
| 04 | EXEMPT | EXEMPT | 현행 표의 행 3.2·열 3: 0.5092. |
| 05 | EXEMPT | EXEMPT | 1·9·3=27; 지수 곱만 계산. |
| 06 | EXEMPT | EXEMPT | aˣ=N과 logₐN=x의 동치식. |
| 07 | EXEMPT | EXEMPT | 각의 360° 잔여값으로 2사분면 4개. |
| 08 | EXEMPT | EXEMPT | log 묶음은 7, 중첩근호는 3, 차 4. |
| 09 | BENEFICIAL | BENEFICIAL | 3⁻ˣ+2는 감소·점근선 y=2, x축 반사와 다른 개형; 별도 공식 plan 없음. |
| 10 | EXEMPT | EXEMPT | sin=−12/13·tan=12/5, 합 96/65. |
| 11 | EXEMPT | EXEMPT | log40=1.6, 규모 7. |
| 12 | EXEMPT | BENEFICIAL | 로그 증가: f(−1)=3, f(5)=5, 합 8; S 보조 그래프 미제작. |
| 13 | EXEMPT | EXEMPT | t=3ˣ>0, (t−7)(t+1)=0 ⇒ x=log₃7. |
| 14 | REQUIRED | EXEMPT | 안쪽 4·바깥 8, 중심각 3π/4의 띠 포함관계 P 도식; 넓이 18π는 문제 도판에 미노출. |
| 15 | EXEMPT | EXEMPT | (sin−cos)²=17/9, 양의 부호로 √17/3. |
| 16 | EXEMPT | BENEFICIAL | x=1 높이 1/a를 숫자로 고르는 P, S 개형 비교 유익. |
| 17 | BENEFICIAL | BENEFICIAL | 3^abs(x+1)+5의 최솟값 6, 만나지 않을 k<6; 미정 수평선과 절댓값 지수곡선 결합은 엔진 대기. |
| 18 | EXEMPT | EXEMPT | log₃(x) 항등식 반례 대입으로 ②가 거짓. |
| 19 | BENEFICIAL | BENEFICIAL | 로그 현의 절편·두 점 대응은 도식 유익, 선택지 ⑤의 900 대신 계산 450. |
| 20 | BENEFICIAL | BENEFICIAL | −2<x<0이면 n=3^(x+2)−2^(x+2)−1 ∈(−1,4), 정수 0…3 총4; S 실제 열린 끝 수직선. |
| 21 | EXEMPT | BENEFICIAL | 밑 0~1 로그의 감소 방향과 부등호를 S 그래프로 보조 가능; ㄱ만 참. |
| 22 | EXEMPT | BENEFICIAL | 진수 x>2, 부등식 x≤16, 정수 3…16 = 14; S 수직선 개폐 보존. |
| 23 | EXEMPT | BENEFICIAL | (x−2)(8−x)=9−(x−5)², 2<x<8에서 최대 로그₃9=2; S 정점. |
| 24 | BENEFICIAL | BENEFICIAL | 역함수 y=log₃(x+1), a+b=4; 지수·역함수·기울기−1 공동 도식은 엔진 대기. |
| 25 | BENEFICIAL | BENEFICIAL | 지수·로그 두 곡선, x=k, 사각형 넓이10; √2 치수와 교점 동시 표시는 엔진 대기. |

효천고: P REQUIRED 1 / BENEFICIAL 6 / EXEMPT 18, S REQUIRED 0 / BENEFICIAL 11 / EXEMPT 14. **REQUIRED 1·BENEFICIAL 17·EXEMPT 32 = 50축**.

## 순천여고 — 독립 P/S 감사 및 검산

| qid | P | S | 현재 조건·풀이/그림 판정과 독립 검산 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 지수합 4−2−2+0=0, 값 1. |
| 02 | EXEMPT | EXEMPT | 거듭제곱근 선지의 실수·부호 검산으로 ③. |
| 03 | EXEMPT | EXEMPT | 주어진 로그표 0.8627+2=2.8627. |
| 04 | EXEMPT | EXEMPT | 13π/4=225°인 ②만 제3사분면. |
| 05 | EXEMPT | EXEMPT | 8^(n/4)=2^(3n/4) 정수 ⇔ 4|n, 총25개. |
| 06 | EXEMPT | EXEMPT | n제곱근 정의·실수근 개수에 따른 ②. |
| 07 | EXEMPT | EXEMPT | x³+3x=3/2, 2x³+6x−1=2. |
| 08 | EXEMPT | EXEMPT | 밑변환으로 (2a+b)/(1+b). |
| 09 | EXEMPT | EXEMPT | 3사분면 cos=−2/3, sin²=5/9 ⇒ −11. |
| 10 | EXEMPT | EXEMPT | 진수 이차식 판별식 D<0, 2≤a≤9 ⇒8개. |
| 11 | EXEMPT | BENEFICIAL | 지수의 지수 h=−(x−1)²+2는 x=1에서 2, x=4에서 −7, Mm=3⁻⁵; S 포물선. |
| 12 | EXEMPT | EXEMPT | A=9/2,B=2,C=4, B<C<A. |
| 13 | EXEMPT | BENEFICIAL | 로그 범위 [1/3,27]∩지수 (−∞,0]∪[2,∞)=[2,27], 정수 26; S 수직선. |
| 14 | BENEFICIAL | BENEFICIAL | A=−3/5,C=0,B=9/5, AC:CB=1:3, k⁵=256; P는 미지 k 그래프에 해 값을 선공개하지 않음, S 수직선. |
| 15 | BENEFICIAL | BENEFICIAL | 2r+l=24, S(r)=12r−r², r=6·l=12, 원뿔 밑넓이 36/π; P 부채꼴 라벨에 미지 답 미노출. |
| 16 | EXEMPT | EXEMPT | 삼각 항등식으로 sin x=√3/2. |
| 17 | EXEMPT | EXEMPT | 부채/자본 비 (3·0.8ⁿ)/(1.1ⁿ)<1의 첫 정수 n=4. |
| 18 | EXEMPT | BENEFICIAL | t=cos x∈[−1,1], 1+t−t²의 최대5/4·최소−1, 16M+m=19; S 포물선. |
| 19 | BENEFICIAL | BENEFICIAL | f의 x=0·3 대칭과 주기6, 5교점을 만드는 a=13…17 합75; P/S 주기 로그·교점은 엔진 대기. |
| 20 | EXEMPT | BENEFICIAL | 위쪽 단위원 P, Q(−2,−1)의 접선 기울기 최대4/3·끝점 최소1/3 ⇒ 합5/3. |
| 21 | BENEFICIAL | BENEFICIAL | 범위 [−1,5] ⇒ a=3,c=2, 반주기 π/3 ⇒ b=3, abc=18; P의 미정 매개변수 선공개 금지. |
| 22 | EXEMPT | EXEMPT | 밑변환에 의해 두 로그가 서로 역수: log₃4·log₄3=1. |
| 23 | EXEMPT | BENEFICIAL | sin²3x≥1/4 ⇒ [π/18,5π/18]∪[7π/18,π/2); S 기준선과 오른쪽 OPEN. |

순천여고: P REQUIRED 0 / BENEFICIAL 4 / EXEMPT 19, S REQUIRED 0 / BENEFICIAL 9 / EXEMPT 14. **REQUIRED 0·BENEFICIAL 13·EXEMPT 33 = 46축**.

## 공식 계약과 보존한 미완료

- 기존 13개 공식 plan의 `sourceConditions[].mappedTo`는 **58개 실존 엔진 필드**에 결속돼 있다. 인용 필요 9개는 모두 **12~40자·현행 해당 qid 직접 포함**이며, 수직선 4개는 최상위 금지 필드를 삽입하지 않았다. `newVisualInformation` 13/13 비어 있지 않다. 문제 P 2개는 원문 조건만 노출하며 최종 답값(18π, 36/π)을 표시하지 않는다.
- 정적 `DRAWN_FEATURE_PARITY` 13개는 기존 수치·점/구간·개폐·수선·호/음영·기준선을 그대로 보존한다: 효천 q14의 4·8·135°·띠, q20의 (−1,4), q22의 (2,16], q23의 (2,8)·정점(5,9); 순천 q11의 (1,2)/(4,−7), q13의 [2,27], q14의 A/C/B와 1:3 괄호, q15의 부채꼴 r/l·(6,36), q18의 (1/2,5/4), q20의 P/Q 접선·직각, q21의 0→π/3 반주기, q23의 ±1/2 기준선과 오른쪽 열린 끝이다. 이 평가는 plan 필드·현재 연결 SVG의 **정적** 비교이지 렌더된 픽셀 검증이 아니다.
- 기존 현행 JS가 연결한 SVG는 효천고 4개(P1/S3), 순천여고 8개(P1/S7), 총 **12개**다. 순천여고 q23-S는 공식 plan이 있지만 아직 JS 연결 SVG는 없다. 기존 이미지·접근성 원문·레거시 자료는 보존하며 원 기출의 다른 수치·그림 변형을 재사용하지 않았다.
- **ENGINE_CAPABILITY_PENDING 8축:** 효천 q17 P/S — `ABS_EXP_WITH_UNKNOWN_HORIZONTAL_INTERSECTION`(절댓값 지수의 꺾임과 미정 y=k의 교점/비교); q24 P/S — `EXP_LOG_INVERSE_NEGATIVE_SLOPE_JOINT_CONSTRAINT`(미정 지수·역함수·기울기−1 동시 관계); q25 P/S — `EXP_LOG_LINE_QUADRILATERAL_EXACT_DISTANCE`(두 곡선·x=k·길이 2√2·사각형 공동 표현); 순천 q19 P/S — `PERIODIC_REFLECTED_LOG_EXP_INTERSECTIONS`(로그 대칭·주기 반복과 지수곡선 다중 교점·열린 경계). 기존 BENEFICIAL 중 미계획 축은 `NOT_PLANNED`이며 지원 완료로 세지 않는다.
- 기존 내용 충돌·원본 도판 변형 및 별도 Draft는 각 `VISUAL_AUDIT.md`의 `ORIGINAL_EXAM_PNG_CONFLICT`·`ORIGINAL_EXAM_SVG_VARIANT_CONFLICT` 등으로 보존했다. 이번 사이클에서 JS를 고치거나 새 내용 충돌을 확정하지 않았다.

## 검증과 PLAN_ONLY 경계

- 확인 대상: 현재 JS `node --check` 2개, 문제 ID/발문·답·해설 48/48, P/S 96축, 공식 JSON 13개, literal `sourceQuote` 9개·금지 인용 부재 4개, `mappedTo` 58개, `newVisualInformation` 13개, 연결 SVG 12개의 정적 필드 및 XML 제목/설명.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <13 plans>`: **13 OK / 0 FAIL / 0 SKIP**. 같은 명령에서 `--shallow`를 제거한 full: **13 OK / 0 FAIL / 0 SKIP**. 공식 `setup-spikes.mjs`의 잠금 의존성을 임시 폴더에 설치하고 NotoSansKR.ttf SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`를 직접 확인했다. 첫 full 시도에서 9건 폰트 부재는 환경 수리 후 0건으로 재검했다.
- `node --test tests/h2-2022-hyocheon-2021-suncheonyeo-plan-source-binding.test.mjs`: **4/4 PASS**(48문항 P/S 독립 감사 행·sourceQuote/매핑/수학 도판 관계/현행 연결 SVG). 현행 JS `node --check` **2/2 PASS**, XML ElementTree로 기존 SVG **12/12 구조·title·desc PASS**, 수정 JSON **9/9 파싱** 및 미수정 4개를 포함한 공식 plan **13/13 JSON 파싱 PASS**. `git diff --check` **PASS**; staged diff는 커밋 준비 때 별도 확인한다.
- SVG/PNG 신규 생성·렌더·복구·기존 파일 수정·JS 이미지 연결·학생 화면(PC·모바일/390px·A4)·인쇄·게시·배포는 **NOT_RUN / RENDER_NOT_RUN**. 정적 패리티는 실제 표시 확인을 대체하지 않는다.
