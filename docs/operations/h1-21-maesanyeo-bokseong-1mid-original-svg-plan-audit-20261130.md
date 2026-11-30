# 고1 2021 매산여고·복성고 1학기 중간 기출 — SVG production PLAN_ONLY 1사이클 감사

- 기준일: **2026-11-30**. 착수 시 `origin/main` = `e6d0ae6a0b4a0494f0bbde6b818dea767893737d` (PR #3956 병합 커밋). 작업 분기 `codex/h1-21-maesanyeo-bokseong-planonly-20261130`, 독립 worktree.
- 범위: **정확히 두 시험지, 44문항 = 독립 문제 P 44축 + 해설 S 44축 = 88축**. **PLAN_ONLY**. 기존 문항 JS·분류 메타·기존 SVG/PNG·엔진·타인 작업물·Windows 큐 파일은 수정하지 않는다. 신규 학생 연결·렌더는 수행하지 않는다.
- PR 직전 재조회 시 `origin/main` = **`3ec03823f7a139f46a1487835327606dc68e0edf`** (#3958 병합). 두 원본 JS Git blob은 착수 시와 동일했고 새 공식 plan·감사 6경로는 **main에 아직 없었다**. 따라서 제출 커밋은 이 더 최신 main을 기반으로 옮겨야 한다.
- 적용 지침: 루트 `AGENTS.md`, `archive/AGENTS.md`, `visual-svg`, `common`, `git-evidence`, `outcome-method-review`, `typebank`, **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`와 해당 공식 plan lint. 레거시 `_plans`는 공식 production plan과 동일시하지 않는다.

## 1. 시험지 선정과 동시 변경 경로의 충돌 감사

| 시험지 | 현재 원본 JS의 Git blob | 문항·과목 | 기존 문제 PNG | 연결된 해설 SVG | 시작 시 공식 production plan |
|---|---|---|---:|---:|---:|
| `archive/exams/original/high/h1/1mid/21_매산여고_1학기_중간_고1_기출.js` | `db7818154d726589a163b84b3413145032ddbcec` | 22, 전부 `수학(상)` | 1 (q22) | 4 (q11,q13-v2,q16,q22) | 0 |
| `archive/exams/original/high/h1/1mid/21_복성고_1학기_중간_고1_기출.js` | `dc164cf039ebc0051eafe92dc816f3cca7647708` | 22, 전부 `수학(상)` | 1 (q22) | 7 (q04,q06-v2,q07,q13-v2,q14-v2,q19-v2,q22-v2) | 0 |

두 JS를 독립 로드해 `questionBank` 각 1–22번의 `content`, `choices`, `answer`, `solution`, `image`, `solutionImage`, `standardCourse`를 판독. 매산여고 22/22, 복성고 22/22 순차 ID를 확인했다. 기존 링크 **PNG 2/2 실물·도형 내용**, SVG **11/11 XML 파싱과 `<title>`·`<desc>`·좌표/표식**을 확인했다. 디렉터리에 존재하지만 JS가 링크하지 않은 구형 SVG는 11개 실물 집계에 섞지 않았다. 원시험지 PDF 원시 파일의 직접 입수·원본 픽셀 동일성은 **EVIDENCE_DEBT**이다.

GitHub **열린 PR 191건**의 목록에서 변경 파일 조회를 시도했다. **190건은 실제 changed-file 목록 4,008개 항목(고유 3,819경로)**을 대조했고, 두 JS·11개 링크 SVG·2개 PNG·이번 공식 plan/audit 경로와 **직접 경로 충돌 0**이다. 단, **#956은 변경 파일 조회가 `422 diff is taking too long to generate`로 실패**했으므로 전체 PR을 191/191 완전 증명했다고 주장하지 않는다. #956은 **조회 예외 / EVIDENCE_DEBT OPEN**으로 남기고 후속 조회/머지 감시가 필요하다.

| 이력/PR | 판정·유지할 경계 |
|---|---|
| **#3956** 2021 금당고·매산고 | **MERGED**, 신규 파일 원격 blob SHA **5/5 일치**를 직전 사이클에서 확인함. 본 사이클 **재작업·재제출 없음** |
| **#1405** 4-slot | 두 후보와 다음 후보에 대응하는 `.4slot.json` 경로가 존재하나 **분류 메타**일 뿐 공식 `production/plans`의 `.plan.json`이나 `VISUAL_AUDIT.md`가 아니다. **수정·재생성 안 함** |
| **#1985** | 다른 시험지·기존 작업의 충돌 이력을 재확인했고 이번 두 후보의 제출 예정 경로와 직접 충돌은 확인되지 않음. 해당 PR 영역은 건드리지 않음 |
| **#3930** | 확인 시 **OPEN**. 실제 변경 6경로는 이번 공식 plan·감사·원본 자산과 불일치. 본문/제목만으로 충돌 판정하지 않음 |
| **2022 효천고 q14-S** | **매핑 부채 OPEN**, 이번 범위와 무관. 해결·폐쇄 주장 금지 |

## 2. 모든 P/S를 독립 판정한 결과

각 문항별 두 판정의 독립 사유, 답/계산식, 기존 자산, 신규 plan의 존재 여부는 다음 두 파일에 **22행씩 전부 명시**했다.

- `archive/tools/geometry-equation/production/plans/21_매산여고_1학기_중간_고1_기출/VISUAL_AUDIT.md`
- `archive/tools/geometry-equation/production/plans/21_복성고_1학기_중간_고1_기출/VISUAL_AUDIT.md`

| 대상 | 문제축 P | 해설축 S | 전체 축 |
|---|---|---|---:|
| 매산여고 22문항 | 기존 필수 원그림 q22 **1**, EXEMPT **21** | 기존 유익 4, 신규 계획 유익 **2**(q07,q14), EXEMPT 16 | 44 |
| 복성고 22문항 | 기존 필수 원그림 q22 **1**, EXEMPT **21** | 기존 유익 7, 신규 계획 유익 **1**(q21), EXEMPT 14 | 44 |
| **합계** | **기존 2, 면제 42** | **기존 11, 신규 plan 3, 면제 30** | **88** |

`EXEMPT`는 해당 문항의 수학/도형 정보를 독립 검토한 교육적 판정으로, 감사 생략·시각 테스트 완료를 의미하지 않는다. 기존 SVG를 신규 plan으로 덮거나 삭제하지 않는다. 선택된 신규 plan 3개는 전부 **해설축**이고, 문제에 결론을 먼저 노출시키지 않는다.

## 3. 공식 plan 3개, 수학 재검산과 그려질 필드

1. **매산여고 q07 S** — `q07-solution.plan.json`, `construction-spike-v1 / PLANE_FIGURE_v1`. 판별식 0으로 `a²+b²=c²`, 넓이 `ab/2` 독립 검산. `rightAngles[0]`·세 `expressionLabels`가 두 직각변 `a,b`와 빗변 `c`를 실제 표기한다. 대표 좌표 3:4:5는 **원문 변 길이의 비율이 아니라** 직각 관계를 설명하는 예시이며 감사에도 명시.
2. **매산여고 q14 S** — `q14-solution.plan.json`, 동일 recipe. 길이 10cm 막대 10개로 직사각형을 만들 때 `2m+2n=10`; 가능한 양의 정수 변 조합 `(1,4),(2,3)`의 넓이 400·600, 최대 **600cm²**. `displaySegments[10]`으로 3+2+3+2 분할, `equalLengths[0]`에 동일 막대, `dimensions[0/1]`에 가로 **30**·세로 **20**을 실제 그리는 필드로 명시.
3. **복성고 q21 S** — `q21-solution.plan.json`, 동일 recipe. `(a+b)(b-c)(a+b+c)=0`, 삼각형 양의 변이므로 `b=c`; `5a=6b`, 높이 4, 피타고라스로 `(a,b,c)=(6,5,5)`, 둘레 **16**. `PERPENDICULAR_FOOT` H, `rightAngles[0]`, `equalLengths[0]` AB=AC와 **`equalLengths[1]` BH=HC**, 높이/밑변 `dimensions`, 양쪽 `expressionLabels`로 5-5-6을 표시한다.

검산은 원 JS 해설 문장과 분리해 인수분해·정수조합·좌표거리·선분 수·대입으로 수행했고 핵심 다항식 등식은 SymPy로 재확인했다. 정적 `DRAWN_FEATURE_PARITY`는 **새 정보가 SVG 생성 입력의 실재 필드에 있는지**를 검사한 것으로, 이미지 렌더 픽셀/인쇄 패리티 통과를 뜻하지 않는다.

| 계약/검증 | 실제 결과 | 한계 |
|---|---|---|
| `sourceQuote` top-level 지원 | construction-spike-v1의 AUTHOR_GUIDE 계약 확인; 현행 JS에서 연속 발췌 **3/3** (문자 수 **26, 30, 19**, 모두 12–40) | PDF 원본 인용의 직접 대조는 아님 |
| `sourceConditions.mappedTo` | 실제 JSON 중첩 경로 **15/15 존재** (4+5+6); 수학 대응은 위와 개별 감사에 적시 | 필드 경로 존재만으로 화면 렌더를 보증하지 않음 |
| `newVisualInformation` | **6개(2+2+2)** 모두 새로운 표시 요소·관계에 대응 | caption-only 주장 아님 |
| JSON parse / 노드 ID / segment refs | **3/3 PASS**, 표시 선분 **18/18**의 끝점 노드 참조 유효 | 정적 검사 |
| 공식 shallow lint | `plan-lint.cjs --shallow`에 **개별 3개 plan 파일** 지정 → **OK 3, FAIL 0, SKIP 0** | 실제 SVG 렌더 아님 |
| 공식 full lint | `plan-lint.cjs --json`에 **개별 3개 plan 파일** 지정 → **OK 3, FAIL 0, SKIP 0** | 실제 SVG 렌더 아님 |
| 현행 JS 구문 / 기존 자산 | JS `node --check` **2/2 PASS**, 링크 PNG **2/2**, SVG **11/11** | 원본 PDF 비교 불가 |
| `git diff --check` / `--cached --check` | **PASS / PASS**, 정확히 신규 여섯 경로만 stage 후 확인 | 별도 아래 제출 집계 |

full lint의 실행 환경에 필요한 엔진 고정 버전 **NotoSansKR.ttf**와 **MathJax SVG JS**의 실제 SHA-256을 `production/dependency-lock.json`과 대조했다. 폰트/JS/OpenType 패키지는 **독립 worktree의 무추적 임시 실행 의존성**에서만 사용했고 저장소의 lock·엔진·배포 자산은 변경하지 않았다. 디렉터리만 lint에 전달하면 자동 탐색이 0건일 수 있으므로, 실제 최종 검증에서는 정확히 세 `.plan.json` **개별 파일**을 인자로 전달했다.

## 4. 범위 제한, 보존, PR 및 원격 검증 인계

- **NOT_RUN**: 신규 SVG 엔진 렌더, PNG 생성/교체, 실제 Chromium/PC 학생 화면, 모바일 **390px**, **A4**, 인쇄, 시각 스냅샷·픽셀 비교, 실서비스 `solutionImage` 연결. **계획과 정적 감사만** 수행.
- **수정 금지 보존**: 기존 두 JS와 이미지, 기존 plan/legacy `_plans`, #1405의 모든 `.4slot.json`, #1985 및 #3930의 다른 파일, Windows 렌더 큐와 메타, 2022 효천고 q14-S OPEN 상태.
- 신규 제출물: 공식 `q07-solution`, `q14-solution`, `q21-solution` **plan 3개** + 두 시험지 `VISUAL_AUDIT.md` **2개** + 본 운영 감사 **1개**, **정확히 6개 새 파일**. 기존 파일 수정 **0개**.
- PR 직전 원격 main·동시 PR 변경 경로를 다시 비교하고, 정상 PR 병합(보호 규칙/상태 검사 우회·force push 금지) 후 **각 신규 파일의 로컬 Git blob SHA ↔ `origin/main` 원격 blob SHA 6/6** 및 PR MERGED/merge commit을 반드시 실제 확인해 보고한다. 본 문서의 착수 SHA는 병합 이후 SHA라고 주장하지 않는다.
- 다음 1사이클 적격 **우선 후보**: **2021 순천고·2021 제일고 고1 1학기 중간**. 착수 시 동일한 최신 main·열린 PR **실제 경로**·공식 plan·개별 JS/자산을 재대조하고, 완료/충돌이면 무충돌 다음 후보로 대체한다. #1405의 두 `.4slot.json`을 공식 plan 완성으로 오인하지 않는다. **#956 경로 조회 부채**와 **2022 효천고 q14-S OPEN**은 명시해 인계한다.
