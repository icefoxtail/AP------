# 고1 2021 순천고·제일고 1학기 중간 기출 — SVG production PLAN_ONLY 1사이클 감사

- 기준일: **2026-11-30**. 착수 당시 최신 `origin/main` = `fd41ebee43cc3bae8c97d6395bff9a6bce3b9816` (2021 매산여고·복성고 PR **#3959** 병합 반영). 별도 작업 분기 `codex/h1-21-suncheon-jeil-planonly-20261130`, 독립 worktree에서 계획만 작성했다. PR 직전/병합 후 main SHA는 별도로 재검증한다.
- 작업 범위: **정확히 두 시험지, 44문항, 문제 P 44축 + 해설 S 44축 = 독립 감사 88축**. 기존 JS·기존 PNG/SVG·분류 메타·다른 공식 plan·엔진·Windows 큐를 변경하거나 렌더하지 않는다.
- 제출 직전 재조회한 최신 `origin/main` = **`7deeadb87fbe1739865b06d266e3c47bd4ae7731`** (PR **#3885** 병합). 착수 SHA에서 신규 changed path **8개**를 대조했으며 이번 두 JS·기존 자산·신규 5경로와 **충돌 0**이었다. 제출 커밋은 이 최신 main 기준으로 재배치한다.
- 적용한 지침: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md` 및 **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`. `archive/exams/.../_plans`의 레거시 파일, `archive/data/item-4slot`의 분류 메타와 `archive/tools/geometry-equation/production/plans`의 공식 생산 계획을 서로 구분한다.

## 1. 최신 원천과 열린 PR의 실제 변경 경로

| 처리 대상 원본 JS | Git blob SHA | 문항·교과 | JS 연결 문제 PNG | JS 연결 해설 SVG | 기존 공식 plan·감사 |
|---|---|---|---|---|---|
| `archive/exams/original/high/h1/1mid/21_순천고_1학기_중간_고1_기출.js` | `17435073ed4e46d1594c9950cf0ab82559f26257` | 22, 전부 수학(상) | 없음 | q06,14,15-v2,16-v2,19,20-v2 = **6** | 없음 |
| `archive/exams/original/high/h1/1mid/21_제일고_1학기_중간_고1_기출.js` | `0868d0b21cda1d653c4f5dff788b56b92cdae0a8` | 22, 전부 수학(상) | q04, q16 = **2** | q14,16,17-v2,18-v2,19,21-v2,22-v2 = **7** | 없음 |

두 JS는 `questionBank`를 독립 로드해 ID 1–22의 연속성, 발문 `content`, 보기를 포함한 문제 정보, `answer`·`solution`, `image`·`solutionImage`, `standardCourse`를 문항별로 대조했다. 현행 링크 **기존 PNG 2/2**는 실물·파일 헤더·크기(q04 1090×930, q16 540×550)를, **기존 SVG 13/13**은 실물·유효 XML·`<title>`·`<desc>`를 확인했다. JS가 가리키지 않는 동일 디렉터리의 구버전은 현행 자산에 합산하거나 재제작하지 않았다. 원시험지 PDF 바이트와 원본 페이지 대조는 **EVIDENCE_DEBT**로 남긴다.

GitHub에서 열린 PR을 목록 양 끝에서 수집한 **192건** 전부의 실제 changed-file 조회를 시도했다. **191건**은 조회 성공하여 변경 항목 **4,020개**, 고유 **3,827경로**를 수집했고, 두 원본 JS·현행 PNG/SVG·이번 신규 공식 plan/감사/운영 문서와 **직접 경로 충돌 0건**이었다. **#956**은 실제 파일 조회가 `422 diff is taking too long to generate`로 실패했다. 따라서 전 PR 변경 경로의 완전 열람을 주장하지 않으며 **#956 조회 예외 / EVIDENCE_DEBT OPEN**을 유지한다. #956 경로가 확인되거나 main/PR이 변하면 제출 경로를 재검증한다.

| PR·기존 경계 | 실제 확인 및 처리 |
|---|---|
| **#3959** 2021 매산여고·복성고 1mid | **MERGED** 확인. 직전 사이클의 신규 blob **SHA 6/6 일치 보고를 승계**하되 이 시험지는 재작업·재제출하지 않음 |
| **#1405** 4-slot | 두 시험지의 `.4slot.json`을 포함한 별도 분류 메타 경로를 실제 changed files에서 확인. 공식 `.plan.json` 또는 `VISUAL_AUDIT.md`가 아니므로 손대지 않음 |
| **#1985** | 확인 시 **OPEN/Draft**, 실제 **282경로** 중 이번 두 원본·자산·제출 경로 직접 충돌 0. 다른 학교의 PNG/SVG·미리보기 변경과 별개 |
| **#3930** | 확인 시 **OPEN/Draft**, 실제 **6경로**는 배포 workflow·tests·tools이며 이번 제출 경로 충돌 0 |
| **2022 효천고 q14-S** | 기존 시각 매핑 부채 **OPEN**. 다른 시험지의 문제이므로 이번 성공 판정에 합산하거나 해결·폐쇄하지 않음 |

## 2. P/S 독립 감사 88축 결과

모든 문항의 **P와 S 독립 필요성 판단·수학 계산·현행 링크**를 아래 두 파일에 각각 22행 전수 기록했다.

- `archive/tools/geometry-equation/production/plans/21_순천고_1학기_중간_고1_기출/VISUAL_AUDIT.md`
- `archive/tools/geometry-equation/production/plans/21_제일고_1학기_중간_고1_기출/VISUAL_AUDIT.md`

| 시험지 | 문제 P, 22축 | 해설 S, 22축 | 전체 |
|---|---|---|---:|
| 순천고 | 기존 0, 신규 0, EXEMPT **22** | 기존 **6**, 신규 **1**(q17), EXEMPT **15** | 44 |
| 제일고 | 기존 **2**(q04·16), 신규 **1**(q19), EXEMPT **19** | 기존 **7**, 신규 0, EXEMPT **15** | 44 |
| **합계** | **기존 2, 신규 1, 면제 41** | **기존 13, 신규 1, 면제 30** | **88** |

EXEMPT는 그림이 수학적 새 정보를 보태지 못하거나 문제 답을 과도하게 암시한다는 **문항별 판정**이지 감사 누락이 아니다. BENEFICIAL_EXISTING은 현행 JS 링크를 그대로 보존한 기존 도식이며 신규 렌더가 아니다. 신규 2개는 공식 plan일 뿐 학생 배포 자산이 아니다.

## 3. 공식 plan, 수학 검산, 그려지는 필드의 패리티

1. **순천고 q17 해설 S**: `q17-solution.plan.json`의 `piecewise-polynomial-spike-v1`. `x+y=-2`, `xy=(3-a)/2`이므로 x,y가 보조식 `t²+2t+(3-a)/2=0`의 두 근이다. 순서쌍이 오직 하나이려면 중근 `x=y=-1`, `a=1`; 그때 `(t+1)²`이므로 계수 `graphPlan.pieces[0].coefficients=[1,2,1]` 및 실제 `requiredPoints[0]=T(-1,0)`가 접촉을 표현한다. `ab-2c=1`로 검산. 원·직선의 방정식 등 교과 밖 시각 은유는 쓰지 않는다. **해설축에서만** 중근과 접점을 공개한다.
2. **제일고 q19 문제 P**: `q19-problem.plan.json`의 `solid-figure-v1`, `solids[0]` 직육면체, `dims[0..2]`의 문자 `a,b,c`, `segments[0]`의 아래-맞은편 위 꼭짓점 공간대각선. `a+b+c=10`, `ab+bc+ca=18`이므로 `a²+b²+c²=100-36=64`, 답 `d=8`을 **감사에서만** 검산한다. 문제 도식의 세 모서리는 임의의 수치 정답이 아닌 문자이며 대각선 길이 숫자는 표시하지 않는다. 예시 모양은 조건을 만족하는 한 사례 `a=b=(10-√46)/3 ≈1.072557`, `c≈7.854886`의 근사 비율로만 설정했다. 이 예시는 `a=b`가 문제의 추가 조건이라는 뜻이 아니다.

| 공식 계약·정적 검사 | 결과 | 검증 범위 |
|---|---|---|
| `sourceQuote` | **2/2** 현행 JS 발문 안의 연속 문자열; 길이 **28/33자**, 계약 12–40 충족 | PDF 원본과 동일성은 미검증 |
| `sourceConditions.mappedTo` | **8/8** 실제 JSON 필드 경로 존재(순천 3, 제일 5) | 필드와 수학적 설명을 별도로 판독 |
| `newVisualInformation` | **4항목**(2+2), 각각 실제 곡선·접점 / 세 치수·공간대각선과 대응 | 단순 caption의 말만 새 정보로 계상하지 않음 |
| 정적 `DRAWN_FEATURE_PARITY` | **2/2 PASS**: 순천 계수·T 좌표, 제일 PRISM/치수 문자열/대각선 참조 및 정답 숫자 비노출 | 렌더된 픽셀/학생 화면의 동일성 주장이 아님 |
| 공식 shallow lint | `plan-lint.cjs --shallow`에 두 파일 개별 전달 → **OK 2 / FAIL 0 / SKIP 0** | plan 명세 정적 검사 |
| 공식 full lint | `plan-lint.cjs --json`에 두 파일 개별 전달 → **OK 2 / FAIL 0 / SKIP 0** | 엔진 명세 검사, 신규 SVG 파일 생성/출판 아님 |
| 현재 JS 구문·원천 자산 | `node --check` JS **2/2**, 연결 PNG **2/2**, SVG XML **13/13** | 기존 그림의 PC/390px/A4 실측 제외 |

full lint 최초 실행에서 독립 worktree의 필수 NotoSansKR 폰트·`opentype.js`·`mathjax-full`가 누락되어 **환경 원인 SKIP**을 관찰했다. 이후 공식 `dependency-lock.json`의 NotoSansKR SHA-256 **`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`**을 맞춰 받았으며 `runtime-package-lock.json`에 명시된 두 Node 패키지 버전을 worktree의 미추적 `.tmp`에만 준비해 위 최종 **SKIP 0** 결과를 얻었다. 저장소의 엔진·lock·영구 의존 파일은 수정하지 않았다.

## 4. 보존 경계·PR·다음 사이클 인계

- **NOT_RUN**: 신규 렌더링, 신규 SVG 이미지 생성, PNG 래스터화·교체, 실제 PC/Chromium 화면, **390px** 모바일, **A4**, 인쇄, 신규 이미지 픽셀 검수, 학생용 `image`·`solutionImage` 연결 및 Windows 렌더 큐 실행. 새 그림은 plan 입력 필드까지의 정적 패리티만 주장한다.
- **기존 자산 수정 0**: 두 원본 JS, 기존 2 PNG/13 SVG, 레거시 `_plans`, 공식 타 계획, #1405 4-slot 및 다른 메타, #1985·#3930의 타 작업, Windows 큐, 2022 효천고 q14-S OPEN 상태 전부 보존한다.
- 이번 신규 제출물: 두 공식 `.plan.json` **2개** + 시험지별 `VISUAL_AUDIT.md` **2개** + 본 운영 감사 **1개** = **신규 5경로**. `git diff --check`, staging 후 `git diff --cached --check`, 최신 main 재대조, 보존 경로 변경 0을 확인해 PR 제출한다.
- 정상 PR을 병합한 다음 신규 **5개 파일별 로컬 Git blob SHA와 원격 `origin/main` blob SHA를 각각 비교**하고, PR의 실제 **MERGED/merge commit**을 확인한다. 보호 규칙·검사 실패를 우회하거나 force push하지 않는다.
- **다음 적격 후보 두 시험지**: `21_팔마고_1학기_중간_고1_기출`(**21문항**)과 `21_효천고_1학기_중간_고1_기출`(**22문항**), 모두 현행 JS 교과 `수학(상)`/ID 연속성 확인. 현재 main의 동일 이름 공식 plan·감사나 조회 성공한 열린 PR의 해당 원본·공식 plan 경로 직접 충돌은 없고, #1405의 `.4slot.json`만 별도 경계로 있음. 다음 착수자는 main과 열린 PR 실제 경로를 **그 시점에 재조회**해 충돌/기완료면 다른 적격 시험지로 대체한다. **#956 조회 예외**와 **2022 효천고 q14-S OPEN**을 그대로 인계한다.
