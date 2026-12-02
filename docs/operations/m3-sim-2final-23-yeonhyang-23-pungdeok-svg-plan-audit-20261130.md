# 중3 2학기 기말 유사 SVG PLAN_ONLY — 2023 연향중·2023 풍덕중 감사서

- 기준일: 2026-11-30 (KST)
- 기준 `main`: `7ee1e998f1bf3708a836f0afcd9217fb03a62055` (작업 시작 시)
- 제출 직전 `origin/main`: `bc722cb9e0d72e44a9b2abae73ef8e564484db03`. 시작 이후 추가된 파일 4개는 강남여고·금당고 고1 도형 감사/plan이므로 이번 두 시험지의 공식 경로와 비중복. 제출 브랜치는 이 최신 main으로 재기준화한다.
- 대상 원본: `archive/exams/similar/middle/m3/2final/23_연향중_2학기_기말_중3_유사.js` (blob `b7954dd3d02de22e77100ccb34d75186f21325f2`), `23_풍덕중_2학기_기말_중3_유사.js` (blob `d9f12991ed4f3529398e0daa8c713fdf8919c197`)
- 적용 문서: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`.

## 충돌·선행작업·경계

- 직전 PR #3919 (2023 순여중·2022 연향중)은 병합됨; 신고된 신규 68파일/원격 SHA 68/68은 재작업하거나 다시 덮어쓰지 않았다.
- 시작 시 열린 PR 185개를 열람하고 184개의 변경 경로를 조회했다. #956은 GitHub 파일목록 API 422라 base~head 비교로 보충했으며 변경은 `.github/workflows/ci.yml` 하나. 확인된 열린 PR에서 이번 두 시험지의 공식 `production/plans/...`, 원본 JS, 이 감사서 경로와 중복은 없었다.
- PR #3455의 연향 q17/q20/q24와 #3457의 풍덕 q07/q21/q22/q23는 **`archive/exams/similar/.../_plans/` 레거시** 수정안이다. 공식 산출물 위치인 `archive/tools/geometry-equation/production/plans/`가 아니며, 레거시 PR을 병합·수정하지 않았다. 이들의 좌표/구성은 교차 검토용 자료이며 원본 이미지의 독립 대체 증거는 아니다.
- 원본 JS·SVG·자산·Windows 큐·기존 운영물은 변경하지 않았다. 브랜치 작업물은 공식 plan과 본 감사서뿐이다.

## 축별 판정 범위

- 2개 시험지 × 24문항 × P/S = **96축** 독립 판정.
- 공식 plan **69개**: 연향 P16/S16=32, 풍덕 P19/S18=37.
- `EXEMPT` **24축**(연향 8문항×2축, 풍덕 4문항×2축).
- `BLOCKED` **3축**(풍덕 01-S, 13-P, 13-S). 연향 09는 P/S가 개념적으로 EXEMPT이지만 **원본 수학 결함**으로 별도 차단 기록.
- 표의 `PLAN`은 생성된 공식 파일, `EXEMPT`는 그림 없이 풀이 가능한 축, `BLOCKED`는 원본 충돌 때문에 산출하지 않은 축을 뜻한다. `†`는 원본 오류/차단, `‡`는 기존 이미지가 없거나 레거시 초안 참고에 따라 증거수준 제한을 뜻한다.

### 2023 연향중 24문항

| 번호 | P 문제축 | S 해설축 | 독립 수학 검산 및 근거 |
|---:|---|---|---|
| 01 | EXEMPT | EXEMPT | 원주각 정비례 설명 ④가 거짓; 도형 없이 개념 판단. |
| 02 | PLAN | PLAN | 큰 호 중심각 2×115°=230°, 보각 중심각 x=130°. |
| 03 | PLAN | PLAN | 지름에 대한 원주각 90°, x=90°−54°=36°. |
| 04 | PLAN | PLAN | 호 길이 비 x:12=25:75, x=4 cm. |
| 05 | PLAN | PLAN | 접선·현 정리와 평행선의 엇각으로 x=65°. |
| 06 | PLAN | PLAN | 두 호 대응 원주각 30°,45°를 더해 75°. |
| 07 | PLAN | PLAN | x+y=(360°+64°)/2=212°; x,y 각자 값은 결정 불가. |
| 08 | PLAN | PLAN | 반현 8, 현~호 높이 4: (r−4)²+8²=r², r=10. |
| 09 | EXEMPT† | EXEMPT† | CONTENT_CONFLICT_SOURCE: 발문 7,5,x,4,14 / 해설 9,5,x,3,13 상이. x=15 대입 시 평균 9, 중앙값 7. 실제 발문에 자연수 해 없음. |
| 10 | PLAN | PLAN | 6:2회, 7:1, 8:2, 10:5, 11:1, 12:1 → 최빈값 10. |
| 11 | EXEMPT | EXEMPT | 중앙값 80은 x≥82, 평균≤80은 x≤88: 자연수 7개. |
| 12 | EXEMPT | EXEMPT | 표준편차 작을수록 평균 가까이 모임. 반대 설명 ⑤ 거짓. |
| 13 | PLAN | PLAN | 합 63/7=9, 변량 9의 편차 0. |
| 14 | PLAN | PLAN | 평균 72/8=9; 편차제곱합 42, 분산 42/8, 평균 초과 3개. |
| 15 | EXEMPT | EXEMPT | a+b=10, 분산에서 ab=24, a²+b²=52. |
| 16 | EXEMPT | EXEMPT | 평균 34, 분산 27, 차 7. |
| 17 | PLAN‡ | PLAN‡ | 레거시 초안 좌표에서 A가 좌상단; 원문 산점도 이미지 없음. |
| 18 | PLAN | PLAN | 20점 중 y=x 6개, y>x 10개: a=16,b=10,a+b=26. |
| 19 | EXEMPT | EXEMPT | 주행거리 증가·남은 연료 감소: 음의 상관관계 ①. |
| 20 | PLAN‡ | PLAN‡ | 레거시 초안 16점 중 x=y 4점: 4/16=25%; 원본 이미지 없음. |
| 21 | PLAN | PLAN | 내접사각형 대각의 합/접선-현 정리: x=63°. |
| 22 | PLAN | PLAN | a+b=76°,a−b=32° → b=x=22°. |
| 23 | EXEMPT | EXEMPT | 전체 편차제곱합 12×4+18×5=138, 분산 138/30=23/5, 표준편차 √(23/5). |
| 24 | PLAN‡ | PLAN‡ | 레거시 초안 20점의 음의 경향·동일 x에서 다른 y·동일 y에서 다른 x; 원본 이미지 없음. |

### 2023 풍덕중 24문항

| 번호 | P 문제축 | S 해설축 | 독립 수학 검산 및 근거 |
|---:|---|---|---|
| 01 | PLAN | BLOCKED† | CONTENT_CONFLICT_SOURCE: ① △OBM≡△ODN은 O↔O,B↔D,M↔N 대응이 올바르고 참. 나머지 ②~⑤도 참; 정답/해설 자기모순. |
| 02 | PLAN | PLAN | 접선과 반지름 직교: PB=√(13²−5²)=12. |
| 03 | PLAN | PLAN | 원주각은 중심각 74°의 절반: 37°. |
| 04 | PLAN | PLAN | 접선 PR-현 PA의 각과 같은 호의 원주각 ABP가 같음(⑤). |
| 05 | PLAN | PLAN | 정렬 5,5,6,9,9,80의 중앙값 (6+9)/2=15/2. |
| 06 | PLAN | PLAN | BH=√(36−9)=3√3, CD=6√3, 중심거리 3 → 넓이 9√3. |
| 07 | PLAN‡ | PLAN‡ | 접은 현은 반지름의 수직이등분선, R=2r, 3r²=27 → r=3. #3457 레거시 초안은 참고만. |
| 08 | PLAN | PLAN | 반둘레 18, B 쪽 접선 BE=18−9=9. |
| 09 | PLAN | PLAN | BP=BR, 2BP=BA+BC+AC=22 → 11. |
| 10 | PLAN | PLAN | 접선차 8, x+y=10 → OD=√10, OC=3√10, 둘레 10+4√10. |
| 11 | PLAN | PLAN | 내접각·호의 합산으로 DAB=116°. |
| 12 | PLAN | PLAN | 현 중점 거리 3, 중심각 120°, 반지름 6, 호 길이 4π. |
| 13 | BLOCKED† | BLOCKED† | CONTENT_CONFLICT_SOURCE: 두 원이 서로 외접하면 비퇴화 공통현은 성립 불가. 해설의 겹치는 두 원/교차 현 구성 불가능. |
| 14 | EXEMPT | EXEMPT | 최빈값은 여러 개 또는 없을 수 있음; 모두 유일하다는 ④ 거짓. |
| 15 | EXEMPT | EXEMPT | 제곱의 평균=분산+평균²=2+36=38. |
| 16 | PLAN | PLAN | 반현 6, 현~호 높이 2: (R−2)²+36=R² → R=10. |
| 17 | PLAN | PLAN | 같은 삼각형의 넓이 12r=6R → r:R=1:2. |
| 18 | PLAN | PLAN | 방멱 PA·PB=PC·PD=PE·PF, PC² 등식 ④는 일반적으로 거짓. |
| 19 | PLAN | PLAN | 원본 접선/내접각 전제에 따라 DHB=54°; 별도 원본 도형 사실관계는 정적 점검만. |
| 20 | EXEMPT | EXEMPT | 두 집단 평균이 8로 같아 전체 분산 (6×4+4×9)/10=6 → 표준편차 √6. |
| 21 | PLAN‡ | PLAN‡ | PE=8/3, ED=10/3, 삼각형 CDE 넓이 40/3; #3457 레거시 구성 참조. |
| 22 | PLAN‡ | PLAN‡ | 두 이등변삼각형에서 QOA=2a,QOB=2b → AOB=2(b−a)=2x; #3457 참조. |
| 23 | PLAN‡ | PLAN‡ | 중심각 COD=30°, r²=144, AB=r인 정삼각형의 중심각 60° → AQB=30°; #3457 참조. |
| 24 | EXEMPT | EXEMPT | 편차 −1,−3,2,4,−2: 제곱합34, 분산34/5, 표준편차√(34/5). |

## 원본 증거 결함과 정적 패리티

1. **연향 09**: 발문 `7,5,x,4,14` vs 해설 `9,5,x,3,13`. 정답 ②의 x=15는 발문 중앙값 7과 평균 9를 일치시키지 못한다. 자연수 x에 대해 발문의 평균=중앙값을 만족하는 해가 없다. 기존 JS 수정은 이 사이클 범위 밖이며 본 감사서에서 추적한다.
2. **풍덕 01**: ① 삼각형 OBM과 ODN의 합동 대응이 실제로 적법해 ①을 오답이라고 할 수 없다. P 원도형 배치는 보존 가능하나 S 해설 도식화는 보류했다.
3. **풍덕 13**: 서로 외접하는 원의 비퇴화 공통현은 성립하지 않는다. 원문이 내포한 교차 배치는 수학적으로 불가능하며 P/S 모두 공식 plan 보류.
4. **연향 17·20·24**: 원본 JS에 `image` 필드가 없고 원본 SVG도 없어, 레거시 초안의 좌표를 정적 참고값으로 전사했다. 문장/해설과의 점수·점 개수·상관관계 정합성은 확인했으나 **실제 시험지 이미지와의 시각 패리티는 검증 불가**. 원본 그림 확보 시 좌표를 다시 판정해야 한다.
5. **풍덕 07·21·22·23**: 기존 JS 이미지가 없으며 #3457의 생성 중인 레거시 구성에서 기하 노드의 정합성을 검토했다. 문제의 수학조건은 풀이로 교차검산했으나 독립 시험지 그림과의 동형성 검사는 불가능. 풍덕 13의 비정상 레거시 뼈대는 공식 plan으로 승격하지 않았다.
6. 이미 존재한 28개 source SVG는 `title`·`desc`의 조건, 각도·수선·길이·점 식별자를 해당 JS 및 공식 P 계획과 문자열/구조로 정적 대조했다. 외부 렌더링·화면 비교 없이 수행한 정적 감사이며 픽셀 패리티 주장이 아니다. 신규 SVG는 생성·교체하지 않았다.
7. 연향 07에서는 x+y=212°만 고정된다. `mathPlan`의 개별 각 좌표는 도해 실현용 예시이며 **x=110°, y=102°를 추론값으로 해설 화면에 확정하지 않았다**.

## 공식 정적 검증

- 실제 `ops/claude-batch/plan-lint.cjs`를 해당 공식 plan 69개에 **`--shallow --json` 및 `--json`(full)** 각각 실행, 두 모드 모두 **69 OK / 0 FAIL / 0 SKIP**. full은 정적 plan/spec 검증에 사용했으며 출력 SVG·PNG·브라우저 렌더를 생성하지 않았다.
- Construction plan **53개**의 `sourceQuote`가 해당 문항 content/solution의 원문에 포함되는 12~40자 문자열인지 대조해 **53/53 일치**. Stat chart 16개는 AUTHOR_GUIDE 규약상 `sourceQuote` 금지이므로 넣지 않았다.
- 전체 69개 plan의 `sourceConditions[].mappedTo` 경로 **209/209**가 실제 plan 속성에 존재함을 검사했다. `PRESERVED_ARCHIVE_BANK` 등 추상 경로를 사용하지 않았다. `newVisualInformation`·`sourceConditions` 필수 필드도 전수 존재.
- 검증 명령(범위의 `*.plan.json`으로 69파일 지정):

```bash
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow --json archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/*.plan.json archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_기말_중3_유사/*.plan.json
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --json archive/tools/geometry-equation/production/plans/23_연향중_2학기_기말_중3_유사/*.plan.json archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_기말_중3_유사/*.plan.json
```

## PLAN_ONLY 경계 및 잔여 업무

| 검사·작업 | 상태 | 사유 |
|---|---|---|
| 원본 JS/기존 SVG/레거시 계획 변경 | NOT_RUN | 사용자 보존 지시 |
| 실제 SVG 렌더 및 렌더 실패 복구 | NOT_RUN | PLAN_ONLY |
| 학생 화면 및 모바일 점검 | NOT_RUN | PLAN_ONLY |
| A4·인쇄 및 픽셀 캡처 | NOT_RUN | PLAN_ONLY |
| 공식 shallow/full lint | PASS | 69/69 양쪽 모드 |
| sourceQuote / mappedTo 정적 검사 | PASS | 53/53 및 209/209 |
| 기존 SVG와 원문 정적 대조 | PARTIAL | source SVG 28개; 누락 이미지 및 레거시 의존 도형은 원본 패리티 불가 |

후속 작업은 원본 내용 결함 3문항(연향09, 풍덕01/13)을 **별도 소스 정정 승인과 검증**으로 다루고, 누락 산점도/도형 원본 이미지를 확보한 후 계획 좌표의 패리티를 재감사하는 것이다. 이 문서는 렌더 적합성이나 학생 화면 배포 적합성을 승인하지 않는다.
