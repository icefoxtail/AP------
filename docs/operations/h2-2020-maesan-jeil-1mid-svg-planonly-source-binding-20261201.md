# 고2 유사 SVG PLAN_ONLY — 2020 매산고·제일고 수학Ⅰ 1중간 공식 plan 출처·매핑 재감사 (2026-12-01)

## 범위와 최신성

- 기준 `main`: `9c40e1044167f5d4a3678fd49eb998a44b10331f` (직전 #4004 병합 커밋). 이 사이클 대상은 정확히 `archive/exams/similar/high/h2/1mid/20_매산고_1학기_중간_고2_수학I_유사.js` 및 `20_제일고_1학기_중간_고2_수학I_유사.js` 두 건이다. 2020 매산여고·2024 팔마고 #4004의 변경 파일은 수정하지 않는다.
- 2026-12-01 현재 열린 PR **187건 제목·본문** 및 **실제 변경 파일 경로 186/187건**을 조사했다. 두 정확한 stem과 이번 운영 감사·테스트 경로에 직접 충돌하는 PR 파일은 **0**. PR **#956**은 GitHub 변경 파일 API의 422 `diff is taking too long` 예외로 **EVIDENCE_DEBT**이며, 충돌 없다는 증거로 간주하지 않는다. #3362·#3348·#3883·#3910·#3960 등 다른 Draft는 수정·병합하지 않는다.
- 현행 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{common,visual-svg,typebank-figure-plan-execution,outcome-method-review,git-evidence}.md` 및 **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 capability 계약을 대조했다. `*_plans`는 레거시이며 공식 `production/plans/<정확한 stem>/`과 구분한다.

## 전 문항 P/S 독립 감사와 수학적 결론

| 시험지 | 문항 / 독립 P·S | REQUIRED | BENEFICIAL | EXEMPT | 기존 공식 제작 plan | 이번 기존 plan 보완 | 실제 새 제작 plan |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2020 매산고 수학Ⅰ | 20 / 40축 | 0 | 9 | 31 | 6 | 6 | 0 |
| 2020 제일고 수학Ⅰ | 24 / 48축 | 0 | 15 | 33 | 11 | 11 | 0 |
| **합계** | **44 / 88축** | **0** | **24** | **64** | **17** | **17** | **0** |

- 문항별 문제축·해설축·독립 사유·수학 검산·plan 및 OPEN은 기존 [매산고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/20_매산고_1학기_중간_고2_수학I_유사/VISUAL_AUDIT.md)와 [제일고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/VISUAL_AUDIT.md)의 20행 및 24행을 그대로 보존했다. 독립 재검은 현행 JS의 **44개 서로 다른 qid**에 문제·해설·정답이 모두 있고 감사서에 각각 P/S·수학 열이 있음을 확인한다. 분류의 P/S 축을 복제하거나 EXEMPT를 가짜 plan으로 만들지 않았다.
- 기존 감사의 전 문항 수학 계산 20/20 + 24/24를 현행 소스와 재연결했다. 이번 관련 비렌더 테스트에서 매산고 q06(양끝 함수값)·q07(절편/점근선)·q11(진폭/주기)·q17(볼록 함수의 부호 변화)·q20(3·9·27에서 교점 2+2+1과 극값), 제일고 q03(로그 경계)·q05(5-12-13)·q16(삼각비 합식)·q18(반지름 계산)·q24(치환 이차식 극값)의 **10개 결정적 관계를 별도 재계산**했다. 이 검사는 44개 문항을 새로 전부 SymPy 검산했다고 주장하지 않는다.
- **CONTENT_CONFLICT_SOURCE OPEN 유지:** 매산고 q14의 두 밑 지수를 부당하게 독립 비교한 기존 해설은 반례 `a=0`에서 `-ab=0`이 가능해 현행 표기답 `7/3`과 충돌한다. 문제·선지·정답·해설은 사용자 지시의 PLAN_ONLY 범위 밖이므로 수정하거나 이 결함을 그림으로 가리지 않았다.

## 보완한 공식 plan — 출처와 실제 필드 연결

- `sourceQuote`: 매산고 **6개 신규 인용**, 제일고 **기존 10개 정확한 원문 일치 확인**, q16-S **초과·불일치 인용 1개를 현행 발문의 34자 연속 구절로 정정**. 전체 **17/17**, 길이 12~40자, 해당 qid의 실제 `content` 또는 `solution`의 연속 부분 문자열 **17/17**.
- `sourceConditions[].mappedTo`: 기존 `GRAPH_DOMAIN_AND_ENDPOINTS`, `EXPONENTIAL_GRAPH`, `PRESERVED_ARCHIVE_BANK`, `diagram`, `graph`, `panel-1` 등의 추상 토큰을, 실제 존재하는 `graphPlan.*`, `mathPlan.nodes[*]`, `displaySegments[*]`, `planeMarks.*`, `panels[*].plan.*`의 경로로 바꾸었다. **20개 조건 / 모든 바인딩 경로 존재 20/20** (하나의 조건이 여러 필드를 가리킬 수 있다). `newVisualInformation`은 **17/17 비어 있지 않고** 기존 수학·교육 정보를 보존한다.
- **문제축 정답 비노출:** 매산고 q11-P의 `abc=9π`는 학생용 caption·접근성 문구·원문 조건·새 시각정보에 새지 않는다. 제일고 q05-P·q18-P는 기존 주어진 점·부채꼴 정보만 유지한다. 해설축은 결정적 풀이 좌표·표식·경계 관계를 유지한다.
- `GRAPH_STATIC_FIELD_PARITY` **17/17**: 이번 변경은 `sourceQuote`와 매핑 문자열뿐이며 곡선 식, 그래프 영역·정의역, 점·선, 작도 연산, 캡션, 접근성 및 시각정보 필드의 JSON 값이 모두 기존과 동일하다. 이전 독립 `DRAWN_FEATURE_PARITY`의 **완전 15/17, 부분 2/17(제일고 q18-P·S)** 상태를 승격시키지 않는다. 두 시험지에 이미 연결된 유사 SVG **11개 XML 루트 파싱 11/11**. 이는 실제 그림의 화소 검수가 아니다.

## ENGINE_CAPABILITY_PENDING 및 다른 미완료 항목

| 시험지 / 축 | 그대로 유지할 기능 공백 | 이번 상태 |
|---|---|---|
| 매산고 q15 P·S | `abs(log₃(2x))` 등 서로 다른 세 함수의 정확한 동일 좌표축 합성 | ENGINE_CAPABILITY_PENDING |
| 매산고 q19 S | 내부 수직이동 뒤 절댓값을 적용한 `abs(4sin3x+1)`와 `2abs(cos x)-3`의 정확한 두 파형 | ENGINE_CAPABILITY_PENDING |
| 제일고 q08 P·S | 지수곡선 위 미정 로그좌표 `a=log₃4`, `b=log₃144`의 symbolic 점·수평선 결속 | ENGINE_CAPABILITY_PENDING |
| 제일고 q17 P·S | `log₃x` 위 미정 점 `a,b`, 수선·세로 거리 AB=2의 단일 매개변수 결속 | ENGINE_CAPABILITY_PENDING |
| 제일고 q18 P·S | 고정밀 유리근사 V가 정확한 라디안 극좌표 점이 아닌 기존 계획; 완전한 `EXACT_RADIAN_POLAR_POINT` | DRAWN_FEATURE_PARITY PARTIAL / ENGINE_CAPABILITY_PENDING |

- 기존 유사 SVG 11개 및 기출 PNG·SVG는 유지. 매산고 q11·q15, 제일고 q08·q17에서 기출 원본과 현행 유사의 수치가 달라지는 `ORIGINAL_EXAM_PNG_CONFLICT`는 기존 감사의 사실 구분대로 보존했다.
- 엔진 코드·JS·레거시 plan·이미지·4-slot·메타·다른 Draft의 기존 OPEN은 수정하지 않았다. #956 조회 예외와 q14 내용 충돌을 `NONE`으로 변경하지 않았다.

## 검증 및 실행 경계

- 관련 비렌더 회귀: `node --test tests/h2-2020-maesan-jeil-plan-source-binding.test.mjs` → **3/3 PASS** (44 P/S 장부의 존재, 17 sourceQuote·20 매핑 조건, 중요 수학 관계 별도 계산).
- 공식 JSON 파싱 및 `plan-lint.cjs`에서 **각각 17개의 명시적인 `q*.plan.json` 경로**를 입력했다. 디렉터리 경로만 넣었을 때 검사 대상 0개를 PASS로 계산하지 않았다. Shallow **17 OK / FAIL 0 / SKIP 0**, Full **17 OK / FAIL 0 / SKIP 0**. Full은 고정 NotoSansKR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 공식 `setup-spikes.mjs`의 잠금 Node·Python 의존성을 복원하여 재실행한 결과다. 초기 의존 파일·글꼴 누락 실패는 최종 검사 집계에서 제외하고 원인을 기록했다.
- `git diff --check`와 `git diff --cached --check`, 개정 plan의 JSON·원문·실제 매핑 테스트 및 변경 경로 범위 검사를 병합 전 수행한다.
- **NOT_RUN (명시 제외):** 공식 `render-plan.mjs`, 새 SVG/PNG 생성·복구, 기존 그림의 픽셀 단위 관측, 학생 화면, PC·390px 모바일·A4·인쇄, JS `image`/`solutionImage` 연결, 출고·배포, 엔진 개발·수정. Shallow/Full 통과는 실제 렌더와 독립 시각 검수의 PASS를 의미하지 않는다.

## 다음 작업자 인계

1. 이번 사이클의 출처·매핑 보정만 수납한다. q14 내용 충돌 및 ENGINE_CAPABILITY_PENDING 9축(미제작 7축 + 정적 부분 2축)은 별도 소유·엔진 작업 후 재검수하고, 이 PLAN_ONLY PR의 병합으로 해결된 것으로 표시하지 않는다.
2. 잠정 후보는 `archive/exams/similar/high/h2/1mid/21_매산여고_1학기_중간_고2_수학I_유사.js`와 `22_팔마고_1학기_중간_고2_수학I_유사.js` (기존 공식 plan 각각 4개, VISUAL_AUDIT 각 1개, 이번 열린 PR 실제 경로와 직접 중복 0). **선정 확정 아님**: 착수 시 fresh main·열린 PR·sourceQuote·mappedTo·실질 보완 가능성을 재확인하고, 기완료·충돌·보완 불가이면 다른 비충돌 두 시험지로 바꾼다. 이번 매산고·제일고와 직전 #4004 매산여고·팔마고는 재선정하지 않는다.
