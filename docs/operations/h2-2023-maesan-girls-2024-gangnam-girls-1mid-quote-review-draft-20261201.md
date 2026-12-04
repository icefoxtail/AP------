# 2023 매산여고·2024 강남여고 고2 수학Ⅰ 유사 — PLAN_ONLY 인용 보완 Draft (2026-12-01)

> **DRAFT / 공식 lint ENV_BLOCKED.** 이 문서는 기존 PR #4016·#4021을 완료/교체한 것이 아니다. 두 Draft, 별도 로컬 2021 WIP, 기존 CONTENT_CONFLICT_SOURCE·ENGINE_CAPABILITY_PENDING·#956 OPEN을 유지한다. 본 변경으로 SVG/PNG/엔진/JS/학생 화면을 수정하거나 검증하지 않았다.

## 기준과 두 시험지의 전 문항 P/S 범위

- 작성 시작 원격 `main`: `ed008d546c1c10d391c8a5dfb8fe1da4035f7fab`. 당시 열린 PR 195건 중 194건 실제 변경 경로 4,055개(고유 3,873개) 확인. 후보 stem의 직접 경로 중복 0. `#956`은 GitHub 422 `diff_not_available`로 **EVIDENCE_DEBT / OPEN**이므로 완전 무충돌 확증은 아님.
- `archive/exams/similar/high/h2/1mid/23_매산여고_1학기_중간_고2_수학I_유사.js`: Git blob `d950b9ee86e2310f835d334d00390226b7d5e0d1`. 현재 **23문항 / P23+S23=46축**, 기존 공식 `VISUAL_AUDIT.md` 23개 행과 id·원문·정답·해설 필드 대조. REQUIRED 4 / BENEFICIAL 13 / EXEMPT 29. 기존 공식 plan 9개.
- `archive/exams/similar/high/h2/1mid/24_강남여고_1학기_중간_고2_수학I_유사.js`: Git blob `dbe84b44af15711e14741bd680e69c740fb323cc`. 현재 **25문항 / P25+S25=50축**, 기존 공식 `VISUAL_AUDIT.md` 25개 행과 id·원문·정답·해설 필드 대조. REQUIRED 0 / BENEFICIAL 21 / EXEMPT 29. 기존 공식 plan 5개.
- 합계 **48문항/96축, REQUIRED 4 / BENEFICIAL 34 / EXEMPT 58**. 기존 P/S 감사의 개별 교육적 사유 및 과거 23/23·25/25 수학 검산을 계승·재대조했다. **이번 실행에서 48문항 수학을 모두 새로 독립 검산한 것은 아니다.**
- 선정 당시 인계의 공식 plan 15개 예상은 잘못됨. `24_강남여고/.../q18-problem.plan.json`은 현재 공식 폴더에 404로 존재하지 않고 기존 감사에 언급된 레거시·엔진 보류 영역이다. **실재하는 공식 plan 14개**로 확정하며 결손 축을 완성했다고 주장하지 않는다.

## 이번 수정: 공식 plan 13개의 sourceQuote만 추가

- 기존 공식 14개 JSON을 읽음. `23_매산여고` q13-S `number-line-figure-v1`는 실제 `AUTHOR_GUIDE.md` 1319행 허용 최상위 키 목록에 `sourceQuote`가 없어 **CAPABILITY_SOURCEQUOTE_EXEMPT 1개 / 무변경**.
- 나머지 13개(`23_매산여고` 8개, `24_강남여고` 5개)에 원문 `content`에서 정확하게 복사한 연속 **12~40자 `sourceQuote`** 13개 추가. 문제축 q07-P·q09-P·q24-P의 인용에는 해설 결과·정답 값을 포함하지 않음.
- 14/14 JSON.parse, 13/13 정확한 인용 및 길이, 기존 `sourceConditions` 39개·`mappedTo` 실제 경로 79/79 존재, `newVisualInformation` 14/14. 13개 변경 plan의 `sourceQuote` 이외 필드 및 그리는 수학 데이터 불변 13/13. 이는 **정식 shallow/full lint나 DRAWN_FEATURE_PARITY의 대체가 아님**.

## 현행 JS에서 다시 계산한 표본 12문항

- **매산여고 q07:** 좌표축 이동·y축 대칭 후 계수 `3^(1−m)=27`, `n=2` → `(m,n)=(-2,2)`; q09: `3^|x−2|+5`의 최소 6, 두 교점 조건 `k>6`.
- **매산여고 q11:** 반대 동경 조건과 `π/2<θ<π` → `θ=3π/4`, `tan(θ−7π/12)=√3/3`; q13: 수직선 정규화 `A∪B=[0,3π/4]∪{5π/4}`, 경계합 2π.
- **매산여고 q20:** `u=cos(x−π/3)`, `f=-u²-u+19/4`, `u∈[-1,1]` → 최대5·최소11/4; q21: 해설 좌표 A(1,6), C(0,1), D(1,0), B(6,1)의 shoelace 넓이18, `a=6`; q22: 주기6π에서 `b=1/3`, 진폭2, 수직이동3 → `f(5π/4)=4`.
- **강남여고 q04:** 호길이2π·중심각π/4 → 반지름8·넓이8π; q15: `6sin(πx/12)≥3√3` → `4≤x≤8`, 지속 4시간; q17: `2log₂a=8` → a=16·최댓값15·최댓점 x=16 → 합31.
- **강남여고 q18:** 점근선 x=2에서 A(2,6), 직선 기울기−1·AB=3√2 → B(5,3), `log₃3+k=3` → k=2; q24: 최대5·최소−1에서 a=3,c=2, 연속 최소 간격2π → b=1, `f(4π/3)=7/2`.
- 숫자 표본 12개와 기존 감사의 미해결/부분 상태를 분리. 그 외 36문항 **이번 신규 독립 검산 NOT_RUN**.

## 정적 패리티와 기존 보류 분리

- 선행 감사의 매산여고 공식 9축: 정적 FULL 7 / PARTIAL 2(q07-P: 이동 화살표 부재, q09-P: 미지 y=k 수평선 부재). 이번 변경은 그리기 필드 불변 확인만 시행.
- 선행 감사의 강남여고 공식 5축: FULL 3(q04-S는 호 길이 텍스트 라벨 부재로 조건부 FULL, q17-S, q24-P) / PARTIAL 2(q15-S: 3√3 수평 기준선 부재, q18-S: 3√2 길이 라벨 부재).
- 매산여고 `ENGINE_CAPABILITY_PENDING` q10-S·q14-P/S·q17-P/S·q18-P/S·q21-P, 강남여고 q09-P/S·q15-S·q17-P·q18-P·q21-P/S 및 기존 미작성 BENEFICIAL을 보호. 캡션·인용만으로 실제 표식 누락을 해결했다고 기록하지 않는다.
- 다른 Draft #4016의 강남 q15/q26 `CONTENT_CONFLICT_SOURCE`, #4021의 금당 정적 PARTIAL, 2021 효천고·강남여고 로컬 WIP `187664c8e02873fb3b4b71792d36e54eb7c41b4c` 및 타 작업 보존.

## 미실행·병합 제한

| 검사 | 상태·정확한 이유 |
|---|---|
| 공식 `ops/claude-batch/plan-lint.cjs` shallow/full (14 plans) | **ENV_BLOCKED / NOT_RUN**; 사용 가능한 작업환경에 Git 체크아웃 없음, 이전 거절·취소된 복원 재시도 없음 |
| 관련 Node 비렌더 테스트 | **NOT_RUN** |
| 14개 신규 독립 `DRAWN_FEATURE_PARITY` | **NOT_RUN**; 위의 이전 정적 FULL/PARTIAL 참고만 |
| `git diff --check` 및 `git diff --cached --check` | **NOT_RUN**; GitHub 원격 비교는 따로 확인 가능 |
| 엔진 개발·수정, 공식 렌더, SVG/PNG 생성·복구, JS 이미지 연결 | **NOT_RUN (사용자 제외)** |
| 학생 PC·모바일390px·A4·인쇄·배포·시각검수 | **NOT_RUN (사용자 제외)** |
| 정상 PR 병합·main blob SHA | **NOT_RUN**; 필수 검사 전 병합 금지 |

인가된 Git 체크아웃에서 두 기존 Draft 검증을 우선 재개하고, 본 14개 공식 shallow/full lint·관련 Node 테스트·정적 파트별 필드 대조·누락 수학 검산·git diff 2종, 최신 PR 충돌을 다시 확인한 후에만 Draft ready/보호병합 및 main SHA 증명. 원본 JS·SVG/PNG·레거시·엔진·타 작업 미수정.
