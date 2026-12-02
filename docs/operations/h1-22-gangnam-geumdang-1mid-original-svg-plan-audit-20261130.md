# 2022 강남여고·금당고 고1 1학기 중간 원본 SVG production 1사이클 — 운영 감사 (PLAN_ONLY)

**작업일:** 2026-11-30 (KST)
**기준:** `icefoxtail/AP------` `main` `0f75c96c4489913d65b1e4ea255f455ada7042b5` (직전 #3929 merge commit)
**범위:** 시험지 정확히 2건, 신규 production **해설 plan 2개** + 시험지별 `VISUAL_AUDIT.md` 2개 + 본 운영 감사 1개. JS·기존 자산·엔진·메타·Windows 큐 변경 **없음**.

## 선행 확인과 선택 게이트

1. PR **#3929**: closed/merged 확인, merge SHA `0f75c96c4489913d65b1e4ea255f455ada7042b5`. 선행 팔마고·한영고 5개 파일은 재생산·재수정하지 않음. 이전 보고의 blob SHA 5/5 결과는 선행 증거로만 취급한다.
2. `main`의 실제 JS 경로·기존 production plan 경로·운영 감사 경로를 비교했다. 대상 `22_강남여고_1학기_중간_고1_기출`와 `22_금당고_1학기_중간_고1_기출`은 이번 조합의 기존 official production plan/VISUAL_AUDIT가 없고, 작업 JS는 모두 존재한다. 다른 학기·기말 또는 4-slot 메타의 유사 파일은 **기완료 근거로 오인하지 않음**.
3. 열린 PR **185개**를 실제 변경 파일 API로 확인 시도했다. **184개 성공**(반환 경로 3,962개 / 고유 경로 3,789개), 대상 JS·신규 공식 plan 2개·감사문서 3개 및 두 대상의 기존 이미지 디렉터리와 **정확 경로 충돌 0개**. 단 **#956 Draft**의 changed-files API는 `422: Sorry, this diff is taking too long to generate`로 조회 실패 → **EVIDENCE_DEBT**이며 **185/185 무충돌 확증은 아님**. #956 예외를 침묵 처리하지 않는다.
4. PR **#1405**는 열린 변경 경로의 `archive/data/item-4slot/original/high/h1/1mid/22_강남여고_1학기_중간_고1_기출.4slot.json` 및 대응 금당고 `.4slot.json`을 변경한다. 이는 **4-slot 메타**이고 공식 plan이 아니다. 두 메타 파일을 유지하고 경로 충돌로 분류하지 않는다.
5. PR **#1985 Draft**의 2023 여수여고 JS·q16/q17 SVG·설정은 여수여고 대상으로 **실제 경로 충돌**하므로 차기 대체 후보에서 제외. 이번 2022 두 시험지와 직접 충돌하지 않는다.
6. PR **#3930 Draft** 상태 재확인. `.github/workflows/archive-pages-release.yml`, 관련 테스트 2개, 도구 3개의 **6개 경로**를 바꾸며 이번 다섯 파일과 경로가 겹치지 않는다. 배포 동작·표시 결과를 검증했다고 주장하지 않는다.

## 원문 P/S·수학·자산 증거

| 시험 | 현행 JS 전체 | P 독립 | S 독립 | 현행 직접 연결 자산 | 신규 공식 plan |
| --- | ---: | --- | --- | --- | --- |
| `22_강남여고_1학기_중간_고1_기출` | 24문항 (수학(상) 24) | EXEMPT 24 | EXEMPT 23, BENEFICIAL q18 1 | P PNG q03·q16·q19·q20 = 4, S SVG q04·q11·q16·q18·q19·q20·q24 = 7 | `q18-solution.plan.json` |
| `22_금당고_1학기_중간_고1_기출` | 21문항 (수학(상) 21) | EXEMPT 21 | EXEMPT 20, BENEFICIAL q17 1 | P PNG 0, S SVG q04·q07·q10·q11·q21 = 5 | `q17-solution.plan.json` |

- **합계 45문항, P/S 90축**: P EXEMPT 45, S EXEMPT 43·BENEFICIAL 2, REQUIRED/BLOCKED 각각 0. 모든 번호별 P/S 사유와 답·수식의 독립 검산 핵심은 각 `VISUAL_AUDIT.md`에 빠짐없이 수록했다.
- 기존 연결 자산 **16/16 경로 존재**, SVG **12/12 XML과 접근성 `role=img`/`title`/`desc`** 정적 확인. PNG 4/4를 실제 파일로 열어 판별식 표·원 속 현·포물선 비행거리·직사각형 구조를 확인했다. 그 밖의 미연결 구버전 파일은 보존하고 분모에 넣지 않는다.
- 두 JS는 `node --check` 각각 통과. SymPy 1.14.0으로 q18의 내적 0, 길이 3·4·5 비례 및 q17의 세 다항식 실근·x=3, x=4 값을 독립 확인했다. **원본 출제 PDF 바이트 동등성은 EVIDENCE_DEBT**(이번 체크아웃에서 부재).

## 계획 계약과 공식 검증

- `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 실제 계약, `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`를 확인했다. 도형 하나는 `construction-spike-v1` + `PLANE_FIGURE_v1`, 함수 세 경우는 `multi-curve-figure-v1` + `EXPRESSION` 경로로 작성했다.
- `sourceQuote`: 현행 JS 발문에서 연속 발췌, 두 길이 **33·29자**, 지원 capability에 속함. `sourceConditions[].mappedTo` **10+11=21개 경로 / 21개 실존**. `newVisualInformation` 각 2개는 실제 작도 `rightAngles`·`expressionLabels`, 함수곡선 `expression`·`overlays.points`에 대응하므로 캡션만의 약속이 아니다.
- **정적 DRAWN_FEATURE_PARITY PASS**: 강남 q18의 직각 표식은 `rightAngles[0]`이고 `sAB=a`, `sCA=c`, `sBC=b`, `AB ⟂ AC`, `b²=a²+c²`; 수치 3·4·5는 내부 대표 비례척도일 뿐 원문 조건이 아니다. 금당 q17은 세 `f−g` 후보가 정확히 두 실근 1,2 및 `h(3)=−4`를 만족하고 `h(4)=−12,−18,−24`인 그래프 값과 표시 점의 좌표가 맞는다.
- 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 두 plan 대상으로 **`--shallow`: OK 2 / FAIL 0 / SKIP 0**, 이어 **full: OK 2 / FAIL 0 / SKIP 0** 통과. 락된 실제 의존성을 참조했으며 런타임 소스는 손대지 않았다.
- 제출 직전 `git diff --check`, 변경 경로/파일 수와 원격 기준을 재점검한다. 단계별 PR과 신규 blob SHA는 후속 병합 섹션에 실제 검증 결과로만 적는다.

## 수행하지 않은 단계 (NOT_RUN)

**신규 SVG 렌더, 새 PNG 생성, Chromium/브라우저, PC viewport, 390px 모바일, A4 레이아웃, 인쇄, 학생 화면, 실제 픽셀 시각 패리티, Windows 실행 큐, 배포 및 출고는 모두 `NOT_RUN`.** 기존 연결 PNG 열람과 기존 SVG XML 파싱은 신규 렌더 검증이 아니다. JS 참조를 새 plan으로 바꾸지 않았다.

## 다음 1사이클 후보 및 인계

- 순서대로 **`22_매산고_1학기_중간_고1_기출.js`**, **`22_매산여고_1학기_중간_고1_기출.js`**. 현재 `main`에 두 JS가 있고 해당 official production plan 디렉터리가 없으며, #956을 제외한 열린 PR의 같은 시험지 **원본 JS/공식 plan/기존 이미지 자산 정확 경로 충돌은 0**. 유사시험지 플랜(`archive/exams/similar/...`)과 #1405의 `.4slot.json`은 별개 경로다.
- 실제 다음 실행 직전 새 `main`/열린 PR 변경 파일을 **반드시 재조회**하고 #956처럼 조회 불가한 PR의 `EVIDENCE_DEBT`를 계승할 것. 새 충돌·기완료가 나타나면 다음 자격 시험으로 대체한다. 2023 여수여고는 #1985 종료까지 제외한다.
