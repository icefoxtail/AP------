# 삼산중 2026 중3 2학기 기말 SVG PLAN_ONLY: P/S 독립 감사

- 작성일: 2026-12-01
- 대상: `26_삼산중_2학기_기말_중3_기출.js`, 24문항/100점
- 계속 작업하는 곳: Draft PR #4098, `work/samsan-m3-2final-stage1-20261201`
- 기준선: Stage3 HEAD `2e80d0f612b1bbc828e923364cdc14dcde2c584b`
- 공식 정책: `docs/agents/visual-svg.md`, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`

## 판정 및 충족 방식

- **P축:** REQUIRED 14(전부 Stage3 원본 PNG가 이미 존재하여 충족), EXEMPT 10. 신규 P축 SVG 계획 0건. 문제에 정답선·추론값·복원점 추가하지 않는다.
- **S축:** REQUIRED 10, BENEFICIAL 3, EXEMPT 11. 필요한 해설 SVG 제작 plan 13건을 모두 이 디렉터리에 작성했다.
- 각 P축의 REQUIRED는 '새 SVG 반드시 제작'을 뜻하지 않는다. 원본 그림을 그대로 사용하는 것이 공식 시각정책 제15행 및 중복제작 금지 규칙에 부합한다.
- 각 S축은 P 판정과 무관하게 해설의 결정적 도형·자료 변화를 기준으로 판정했다.

| 문항 | P 판정 | P 사유·충족 상태 | S 판정 | S 사유·계획 |
|---:|:---:|---|:---:|---|
| 1 | REQUIRED | 정삼각형의 외접원과 O·A·B·C의 배치가 발문의 핵심 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q1.png`로 충족) | BENEFICIAL | 원주각 ACB=60°와 중심각 AOB=120°를 동일 호 AB에 표시하면 관계가 즉시 보임 (`q1-solution.plan.json`) |
| 2 | REQUIRED | 접점 D·접선 DE·원 위 A,B,C의 순서가 각 계산의 전제 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q2.png`로 충족) | REQUIRED | 접선-현 각의 보각과 원주각을 삼각형 ABD의 60°·10°·110°로 연결해야 함 (`q2-solution.plan.json`) |
| 3 | EXEMPT | 선택지마다 숫자 배열이 완전하며 중앙값 대 평균의 판단은 숫자만으로 가능 (추가 계획 없음) | BENEFICIAL | 선택지 ②의 값 85가 중앙값보다 멀리 떨어진 이상치임을 점도표로 비교하면 개념 이해에 도움 (`q3-solution.plan.json`) |
| 4 | EXEMPT | 자료 6개가 텍스트로 모두 제시되어 표준편차 계산에 그림 불필요 (추가 계획 없음) | EXEMPT | 평균 5, 편차제곱합 18, 분산 3의 숫자 계산은 한 줄씩 판서로 완결 (추가 계획 없음) |
| 5 | REQUIRED | 접선 방향과 AB=AC 표식, 점 B,C의 위치 필요 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q5.png`로 충족) | REQUIRED | 접선-현 각 70°가 C의 원주각으로 옮겨지고 이등변 밑각과 같음을 그림으로 설명 (`q5-solution.plan.json`) |
| 6 | REQUIRED | 색칠 영역은 삼각형과 원호의 경계로 정의됨 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q6.png`로 충족) | REQUIRED | 칠한 영역을 정삼각형·부채꼴·겹친 삼각형으로 나누는 면적 보조선이 필수 (`q6-solution.plan.json`) |
| 7 | REQUIRED | 두 원의 크기 비교와 두 호의 위치가 자료 조건 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q7.png`로 충족) | REQUIRED | 중심각 50°→100° 및 반지름 1:2의 이중 비례를 두 원에서 비교해야 함 (`q7-solution.plan.json`) |
| 8 | REQUIRED | 반지름 OA와 현 BC의 평행 관계가 그림에 표시됨 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q8.png`로 충족) | REQUIRED | OA∥BC의 동위·보각, 두 이등변삼각형과 54°·72°·63°의 각 추적 필요 (`q8-solution.plan.json`) |
| 9 | EXEMPT | 단어 개수 여덟 개가 텍스트로 완전하여 평균·최빈값 계산 가능 (추가 계획 없음) | EXEMPT | 평균 120/8과 빈도 12·15의 계산이 간명하며 별도 도수 그림은 중복 (추가 계획 없음) |
| 10 | EXEMPT | 줄기·잎을 파이프 표로 숫자까지 재현해 별도 SVG 불필요 (추가 계획 없음) | EXEMPT | 줄기와 잎 표가 이미 있고 11·12번째 자료 24,26 및 최빈값 26을 글로 직접 집계 (추가 계획 없음) |
| 11 | EXEMPT | A·B반 비교표를 파이프 표로 온전히 재현함 (추가 계획 없음) | EXEMPT | 원본 A·B반 표와 작은 순서별 값·평균·중앙값·최빈값이 판서에 모두 제시됨 (추가 계획 없음) |
| 12 | EXEMPT | 편차표와 평균이 텍스트로 완전하며 합 0 성질만 사용 (추가 계획 없음) | EXEMPT | 편차 합 0에서 C=-4, 점수=81로 바로 이어지는 표·대수 풀이 (추가 계획 없음) |
| 13 | EXEMPT | a에 관한 다섯 식이 전부 텍스트이며 표준편차 대수 계산 (추가 계획 없음) | EXEMPT | 분산식 정리와 인수분해가 결정 단계이며 추가 자료 분포 그림은 불필요 (추가 계획 없음) |
| 14 | REQUIRED | 학생 A~E의 세 영역별 점 위치와 평균선이 주어짐 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q14.png`로 충족) | EXEMPT | 문제 PNG의 세 점도표와 평균선이 그대로 보이고 해설은 세 분산 4.8·3.2·8을 전부 계산 (추가 계획 없음) |
| 15 | EXEMPT | 산점도의 정의 및 상관관계 설명의 옳고 그름을 묻는 텍스트 문제 (추가 계획 없음) | EXEMPT | ㄱ~ㅁ 각 개념 진위를 문장으로 판정하며 특정 좌표의 산점도 필요 없음 (추가 계획 없음) |
| 16 | REQUIRED | 양·음의 상관관계를 나타내는 산점도 A·B가 선택 조건 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q16.png`로 충족) | EXEMPT | 양·음의 상관 방향은 문제 PNG의 A·B에 이미 시각화되고 해설은 다섯 사례의 분류 (추가 계획 없음) |
| 17 | REQUIRED | 원에 내접하는 오각형의 꼭짓점 순서와 길이·직각 필요 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q17.png`로 충족) | REQUIRED | AC 지름·동일 현의 호·270°의 큰 호를 표시해야 135° 원주각의 근거가 보임 (`q17-solution.plan.json`) |
| 18 | REQUIRED | A,C가 대각선 BD의 반대쪽인 사각형 배치가 필요 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q18.png`로 충족) | REQUIRED | 두 직각삼각형과 수선 AH·CM 및 중점 M의 관계가 길이 계산의 결정적 보조선 (`q18-solution.plan.json`) |
| 19 | EXEMPT | A·B모둠의 인원·평균·분산을 파이프 표로 제공 (추가 계획 없음) | EXEMPT | 두 집단의 분산 식 36/6과 60/8 계산을 기존 표·판서로 비교 가능 (추가 계획 없음) |
| 20 | REQUIRED | 10명의 1·2차 점수쌍이 산점도로 제시됨 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q20.png`로 충족) | BENEFICIAL | 원점 10개에서 대각선, 9점 이상 영역, 양의 추세를 표시하면 여러 진술을 구분 가능 (`q20-solution.plan.json`) |
| 21 | REQUIRED | 정구각형의 A,C,H와 다른 꼭짓점의 원둘레 순서가 필요 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q21.png`로 충족) | REQUIRED | 정구각형 9등분 호에서 C를 지나지 않는 AH 두 칸(80°)을 직접 강조해야 함 (`q21-solution.plan.json`) |
| 22 | REQUIRED | 접선·지름·호 BC와 AD의 위치가 조건 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q22.png`로 충족) | REQUIRED | 접선으로 얻은 호 AD=50°, 반원에서 남은 CD=30°, 호 AC=80°의 순서를 읽어야 함 (`q22-solution.plan.json`) |
| 23 | EXEMPT | 5개 자료와 평균·분산을 텍스트로 완전 제시 (추가 계획 없음) | EXEMPT | 평균의 합과 분산식 전개라는 대수 연산만 있어 그림 중복 (추가 계획 없음) |
| 24 | REQUIRED | 원본 산점도 일부가 찢어졌다는 상태 자체가 필수 조건 (기존 `archive/assets/images/26_삼산중_2학기_기말_중3_기출/q24.png`로 충족) | REQUIRED | 조건에서 복원한 3점과 원본 7점을 분리·대조하고 y=x 위 4점을 셀 해설 그림이 필요 (`q24-solution.plan.json`) |

## 원본 및 금지사항

1. 원본 PNG 14개는 P축에 계속 연결한다. 신규 plan으로 이 파일을 덮어쓰거나 `image` 경로를 바꾸지 않는다.
2. 24번의 문제용 산점도는 찢긴 부분을 **절대 복원하지 않는다**. `q24-solution.plan.json`에만 3개 복원점 (80,100), (90,90), (100,90)이 있고 청색 그룹으로 원본 7개와 구분한다.
3. S축의 도형은 수학적 관계를 정확히 재구성한 해설 도식이다. 원본 PNG의 픽셀 좌표를 임의로 흉내 내거나 원본에 없는 문제 조건을 만들지 않는다.
4. `q6-solution.plan.json`은 실제 색칠 영역 A→B→호 BC→C→A와 수선 OM을 명시한다. `q18-solution.plan.json`은 C가 직선 BD를 사이에 두고 A 반대쪽임을 보존한다.
5. 새 SVG 생성·렌더·JS `solutionImage` 연결은 Stage5 Codex 작업이다. 미생성 경로를 JS에 미리 적지 않는다.

## 검사 기록

| 검사 | 상태 | 증거/제한 |
|---|---|---|
| 24문항 × P/S 총 48개 분류 | PASS (정적) | P 14+10=24, S 10+3+11=24 |
| P축 PNG 실물 존재 | PASS (파일 존재) | q1,q2,q5,q6,q7,q8,q14,q16,q17,q18,q20,q21,q22,q24 |
| S축 필요 판정과 plan 1:1 | PASS (정적) | q1, q2, q3, q5, q6, q7, q8, q17, q18, q20, q21, q22, q24; 13건 |
| JSON 파싱·경로·기본 계약 검증 | PASS (정적) | JSON 13건 파싱, capability·caption·sourceConditions·newVisualInformation, 작도 노드 위상·표시 대상 검사 |
| 각·직각·평행·같은 길이 및 산점도 자료 수치 검산 | PASS (독립 수치 검사) | 10개 기하 계획의 좌표를 별도 계산해 각·길이 표식 일치, 3개 통계 계획의 자료 수·중앙값·표시 조건 점검. **렌더 검수나 수학적 R1/R2 승인 아님** |
| 공식 `plan-lint.cjs` shallow/full | NOT_RUN | 임시 sparse checkout에서 shallow 기동을 시도했으나 엔진 의존 모듈 일부 미복원으로 실행 불가. 전체 저장소가 있는 Codex에서 반드시 재실행 |
| 엔진 렌더·Cindy 독립 관측·시각 QA·JS 연결 | NOT_RUN | Stage4 범위 밖 |
| 기존 메타 등록 dry-run/4-slot 독립 검수 | NOT_RUN | Stage3에서 이관된 별도 잔여 작업 |

## Codex Stage5 인수인계의 추가 메타 잔여

- q3의 ACTIVE TPL 미확정: 새 템플릿 등록 필요성 검토.
- q18의 중2 피타고라스와 중3 기출 유형 연계 검토.
- 메타 등록기 dry-run 및 4-slot 독립 검수는 별도 증거로 수행하고, 단순 스키마 검사와 혼동하지 않는다.
