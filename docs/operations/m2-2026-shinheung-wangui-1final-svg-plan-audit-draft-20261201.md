# 중등 유사 SVG PLAN_ONLY — 2026 신흥중·왕의중 중2 1학기 기말 원격 감사 및 인계 (2026-12-01)

## 범위 선정·충돌 판단

- 사용자 우선 후보: 2026 신흥중·왕운중 중2 **2학기 중간** 유사. 원격 JS 실재 확인: 신흥 23문항/46축, 왕운 24문항/48축(합계 47/94). 공식 production 기본명 plan은 각각 40/44개나 sourceQuote 0/84, sourceConditions[].mappedTo는 84개 모두 `PRESERVED_ARCHIVE_BANK` (이는 출처-필드의 실측 매핑이 아니며 단순 문자열과 실제 엔진 허용 계약은 구별). **PR #3746이 두 시험지 JS를 직접 변경하고 reviewed SVG·plan도 수정**하므로 신규 대상에서 제외, 두 JS 및 plan은 본 작업에서 변경 0.
- 2026 왕의중 2mid도 #3746, 2026 팔마중 2mid도 #3907·#3878과 직접 중첩. 나머지 확인된 2mid는 기존 Draft 또는 완료된 운영라인에 속함. 동일 2mid의 비충돌 신규 두 건을 확보하지 못해 **중등 유사 / 중2 학년을 유지**하면서 2026 **1학기 기말** 신흥중·왕의중으로 대체. 학기 변경은 의도적이며 2mid 작업 완료를 뜻하지 않음.
- 새로운 정확한 두 stem은 열린 PR 경로 충돌 0, 기존 생산 `plans/<exact-stem>/` 두 디렉터리 GitHub 404, 기존 `VISUAL_AUDIT.md` 0, 공식 `qNN-problem|solution.plan.json` 0. JS 원본 SHA 신흥 `2f5c06706cf53c9a4f2dac3f44af5ae7dbf90c1c`, 왕의 `53cb9afd0b5238dbc06247e502a41250315728d5`.
- 기준 확인 `main 391de7fd4d5913bae7738c80f47f225aab6601b7`. 열린 PR **200건** 수집 및 **199건 실제 changed paths 4,098개** 검사. **#956 422 diff_not_available → EVIDENCE_DEBT / OPEN**(무충돌 완전 증명 아님). 비교 시점 이후 PR/main 이동은 병합 전 재확인 필요.

## 실제 문항별 감사

| 시험지 | 문항/P/S축 | 기존 P SVG | 기존 S SVG | KEEP | EXEMPT | PLAN_REVIEW | 신규 공식 plan JSON |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2026 신흥중 1final | 23 / 46 | 0 | 2 | 2 | 34 | 10 | 0 |
| 2026 왕의중 1final | 24 / 48 | 0 | 2 | 2 | 37 | 9 | 0 |
| **계** | **47 / 94** | **0** | **4** | **4** | **71** | **19** | **0** |

- 두 JS 모두 id 연속, 표준과목 중2, 2022 개정, 정답·해설 누락 없음. 문항별 P/S 별개 수학 판정 총 **94축**은 정확한 stem별 `VISUAL_AUDIT.md` 2개에 47행으로 기록.
- 수학: 원문·선택지·정답·풀이를 qid별 대조. 별도 JS 산술·방정식 대입·경우 목록 **47/47 참**(신흥 23, 왕의 24). 정답 표기 대조에서 신규 확정 `CONTENT_CONFLICT_SOURCE` 없음. 단 이는 기존 렌더 원본의 시각 관계나 공식 테스트가 아니다.
- 기존 해설 SVG 네 개: 신흥 q09 `984629bedeb766cfc96aa47ed5f1c773e5fb6cb8`, q10 `437b942ed19a5be9242bccb55e3fc836c9504849`; 왕의 q03 `931edbc1f6172e455ca28de3960bd5aee5a4ec0d`, q10 `97ee0c1eba2427fcace94c59db87978abfac1cc0`. 실제 JS 참조→GitHub 파일 확인, SVG root/closing·role/img·aria/title/desc 문자열 검사 **4/4**. XML 독립 파싱, 눈에 그려지는 경계값·선분·좌표 패리티 및 full DRAWN_FEATURE_PARITY **NOT_RUN**.
- 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`, root·archive AGENTS 및 visual-svg/common/typebank/outcome/git-evidence 문서 확인. **19축** 각각 원문 연속 **12~40자 sourceQuote 후보 19/19**, 실재 렌더 필드의 `mappedTo` 경로 **후보**, `newVisualInformation` 허용 범위, P 선공개 금지 및 S 관계를 감사서에 기술. **실제 plan JSON 필드가 없으므로 VALID/PARITY PASS 아님**.

## 차단·검증 상태

- 승인된 로컬 Git 체크아웃이 없음. **거절된 부분 체크아웃 복원은 재시도 또는 우회하지 않음**. GitHub 커넥터로 원본·파일·열린 PR만 조회, 원격 감사서 별도 Draft 보존.
- `production` 제작용 plan JSON 0, 공식 shallow lint **ENV_BLOCKED/NOT_RUN**, full lint **ENV_BLOCKED/NOT_RUN**, 관련 비렌더 테스트 **NOT_RUN**, independent graph/geometry observer **NOT_RUN**, 정적 DRAWN_FEATURE_PARITY **NOT_RUN**, `git diff --check` 및 `git diff --cached --check` **NOT_RUN**.
- 그래프/직선/수직선 표기 등 필요한 기능은 실제 정본 계약을 기준으로 후속 판단. 엔진 미실행이므로 `ENGINE_CAPABILITY_PENDING` 오류 확정 건수 **0**, 지원 여부 **NOT_DETERMINED**. 구체 엔진 거절 코드와 반드시 표시할 점·선·값 없이 미지원 확정 선언을 하지 않음.
- 엔진 수정, 렌더·복구, SVG/PNG 생성·수정, JS 이미지 연결, 학생 화면/인쇄/배포 검증 **사용자 금지 → NOT_RUN**. P/S plan 제작과 렌더링·배포는 서로 독립된 진척이다.
- 완전한 제작 plan·공식 lint·수학/정적 패리티·diff 검증 불충족 → **Draft 유지 / ready·merge·main 사후 SHA 검증 NOT_RUN**.

## 보존·다음 작업

1. #3964·#4014·#4017·#4020·#4023·#4029·#4032·#4035와 타 PR/로컬 WIP, 기존 CONTENT/ENGINE/접근성 OPEN 모두 유지. 특히 **#4032 왕운중 q22의 A–P–Q–C 점 순서**와 역순 122° 반례 변경·재해석 금지.
2. 허용된 기존 작업용 Git checkout에서 이번 `PLAN_REVIEW 19축`의 공식 `qNN-problem.plan.json`·`qNN-solution.plan.json`을 실제 작성. 각 capability의 `sourceQuote`, 실제 `sourceConditions[].mappedTo`, `newVisualInformation`, caption/accessibilityDescription와 **그려지는 선·좌표·교점·영역** 필드를 문항별 대조. 신흥 q18-P는 **주어진 세 직선**만, 신흥 q19-S는 경계 기울기 2·8, 왕의 q18-S와 q19-S는 **서로 다른 경우**를 실제 graph/panel로 구분.
3. 공식 shallow/full `plan-lint.cjs`, 관련 Node 비렌더, 독립 수학·정적 `DRAWN_FEATURE_PARITY`, `git diff --check` 및 cached diff를 완료. 미지원 시 공식 오류 코드/필요 엔진 표식을 `ENGINE_CAPABILITY_PENDING`으로 작성하고 해당 그림 PASS 제외. 완료 조건 충족 전 Draft 병합 금지.
4. 후보 미착수 후속 2건: **2026 팔마중·2026 금당중 중2 1학기 중간 유사** (각 24문항, 합계 예상 48문항/96축). 확인 당시 원격 JS 존재, 열린 199개 변경 경로 정확 stem 충돌 0; 시작 시 최신 main/PR·기존 공식 plan·감사 다시 조회.


## 2026-12-01 후속 제작·검증 상태 (초기 감사 이후)

- 초기 감사의 `공식 plan JSON 0`은 **당시 상태**이며 현재 수치가 아니다. Draft #4041에 왕의중 기존 5개와 신흥중 신규 10개·왕의중 신규 4개, **총 19축/19개 실제 제작 JSON**이 존재한다. 이 중 왕의중 q11-S·q12-S는 증가량·밑변·높이를 실제 `overlays.segments`로 추가 보강하였다.
- 새 14축의 독립 수학 산식 재검산 **14/14 일치**(좌표·직선·절편·삼각형 넓이·경계 기울기·경우 분리·기울기/절편 재구성); 기존 5축의 원문 인용·매핑도 재확인. **19개 JSON 전체** `sourceConditions[].sourceQuote` 연속 원문 12~40자 **53/53**, `mappedTo` 실제 객체 경로 **88/88**, `newVisualInformation` **19/19** 정적 확인. 이는 공식 lint·최종 SVG 패리티 PASS를 뜻하지 않는다.
- P축 **신흥 q12-P, q18-P** 및 기존 **왕의 q17-P**는 계산된 미지 기울기·교점·넓이·정답 좌표를 annotation으로 선공개하지 않는다. S축의 교점·높이·기울기 등은 실제 그래프 점·선분 필드를 우선 사용했다.
- **STATIC_PARTIAL: 왕의 q18-S·q19-S.** 현행 plan은 세 경계 경우를 한 그래프에 색으로 구별한다. 최초 감사가 요구한 경우별 **분리 패널**은 아직 구현·검증하지 않았으므로 `DRAWN_FEATURE_PARITY=PASS`로 세지 않는다. 공식 렌더/관측기 결과가 없어 엔진 실패코드와 `ENGINE_CAPABILITY_PENDING` 여부는 **NOT_DETERMINED**이다. 나머지 17축도 렌더 필드에 대한 자체 정적 확인까지만 했고 엔진/관측기 PASS는 아니다.
- 공식 `plan-lint.cjs --shallow`, full lint, 관련 Node 비렌더 테스트, 독립 SVG observer, 전체 `DRAWN_FEATURE_PARITY`, `git diff --check`와 `git diff --cached --check`는 모두 **ENV_BLOCKED / NOT_RUN**. 이번 실행환경 `/workspace/scratch/d50317d9cfd1`에는 Git 체크아웃이 없고 남은 디스크는 약 **17GB**로 현행 워크트리 생성 전 권장 **20GB**보다 작다. 앞서 거절·취소된 부분 체크아웃/의존 파일 접근은 재시도·우회하지 않았다. 이전 sparse 환경의 `archive/tools/pipeline-core/canonical.mjs` 누락도 해결된 것으로 간주하지 않는다.
- GitHub 커넥터로 지정 Draft에만 작성하고 신규 14개에 대해 원격 JSON 내용 readback **14/14 MATCH**. 기존 왕의중 q11-S·q12-S 두 보강본도 원격 JSON 내용 readback **2/2 MATCH** (blob `21ecf0714e6fdfe2ebf3009b3b8ba15adac5acec`, `96d3e7ac94d73198e703cb3d2b2d165b0e61a83e`). 원격 GitHub 변경 경로·내용 검사는 공식 로컬 `git diff` 검사와 다르다. 조건 미충족이므로 **Draft 유지 / ready·merge·main blob 검증 NOT_RUN**.
- **범위 보존:** #956 `422 diff_not_available` EVIDENCE_DEBT, 기존 Draft·OPEN·타 작업, 특히 #4032 왕운중 q22의 **A–P–Q–C** 순서는 변경하지 않았다. 엔진·SVG/PNG·원본 JS·이미지 연결·학생 화면·인쇄·배포 작업 **NOT_RUN (금지)**.

### 신규 JSON blob SHA readback

| 축 | 원격 blob SHA | JSON 내용 |
| --- | --- | --- |
| 신흥 4S | `0a7fe20c5441474d3aa5b6ed90229e45dda9a24c` | MATCH |
| 신흥 8S | `3efd4e5db2958b21259d8aab1c6eb759dda4d84c` | MATCH |
| 신흥 12P | `3eb031cf1055e27aa91f69bf5e940487a5766b7a` | MATCH |
| 신흥 12S | `d6a178f9e84daaf9a51c201b92881a2166a9d15d` | MATCH |
| 신흥 13S | `67590cfe930c973cc6c0d82b2e133aea084ddb1f` | MATCH |
| 신흥 18P | `a34d66b45d1e3e98239bd593d4351fb40a16d11a` | MATCH |
| 신흥 18S | `1d1b6e94b1b92c4a95294b1f4825200df1f3c5ad` | MATCH |
| 신흥 19S | `ed6d3cbd84ced29bbfe37bb962981102d5a50b7a` | MATCH |
| 신흥 22S | `4ebd7d65f76ba51df126bae8a0780bf4da2b43f2` | MATCH |
| 신흥 23S | `4e283c6f072b597750cb42ff6873c7da045b714b` | MATCH |
| 왕의 16S | `7ce5a99ceb2f6c435be9f72d2ac7abaeb87071fd` | MATCH |
| 왕의 18S | `825bb906c2d72d7ed7ed9e08868af4c4cb426cc8` | MATCH |
| 왕의 19S | `515b7638e47f2b9bb37e5121ff0030be53bb0f49` | MATCH |
| 왕의 22S | `4c852da43042b181bf565db497e7b2d49ba77537` | MATCH |

## 2026-12-01 후속 보완 — 왕의 q18-S·q19-S의 세 경우 독립 패널

- **계약 확인**: 당시 Draft와 현재 main의 production/AUTHOR_GUIDE.md는 같은 Git blob 0eadbdb50f12626b903024fb0b6ea43fc7c43164. 3-16절의 composite-panels-v1 + construction-spike-v1/PLANE_FIGURE_v1 2~5패널 계약 및 골든 ops/golden/item155linecasespanels/plan.json을 직접 대조했다. multi-curve-figure-v1 합성은 두 패널만 지원하므로 세 경우를 그 family로 묶지 않았다. 새 그림은 좌표축 없는 평면 패널이다.
- **q18-S 보완**: 겹친 한 좌표평면 대신 ① a=-2,b=6의 일치(한 직선), ② a=-1,b=3의 평행(기울기 1/3, 절편 -1·-2, 평행 표식), ③ a=0,b=-3의 교차(y=2, P(9,2))를 세 독립 패널로 작성했다.
- **q19-S 보완**: ① a=3에서 첫째 직선과 평행, ② a=-1에서 둘째 직선과 평행, ③ a=-3에서 세 직선이 P(1,-1)에 모임을 세 독립 패널로 작성했다. 모든 선분 끝점을 각 직선의 방정식에 대입 확인하고 두 평행 패널에 planeMarks.parallels를 썼다. 경우의 합은 -1.
- **자체 정적 검증**: 새 두 plan 패널 형식·끝점·평행·공점·인용·매핑 등 별도 검사 41/41 일치. 전체 19개 plan의 발문·해설 대비 핵심 수학 19/19 일치. 전체 sourceQuote는 원문 content의 연속 12~40자 53/53, mappedTo 실제 JSON 경로 97/97, newVisualInformation 기재 19/19 일치. 3개 문제축(신흥 q12-P·q18-P, 왕의 q17-P)은 유도 교점·정답 좌표 annotation을 선공개하지 않는다. 원격 내용 readback 2/2 exact: q18 blob ab1653864bc2b1a045c27504a5ba18114dbb63d4, q19 blob 871155260ab670265d107bba29d749bedb734411. 이는 공식 lint·SVG DRAWN_FEATURE_PARITY의 PASS가 아니다.
- **불가 검증**: 현재 세션에 해당 Git 체크아웃 없음, 디스크 약 17GB로 새 worktree 생성 전 20GB 지침 미달. 앞선 sparse checkout의 archive/tools/pipeline-core/canonical.mjs 누락은 해소된 것으로 간주하지 않고 거절·취소된 접근은 재시도·우회하지 않았다. 공식 shallow/full plan-lint, 관련 Node 비렌더 테스트, 독립 SVG observer, 출력 DRAWN_FEATURE_PARITY, git diff --check 및 --cached --check는 모두 ENV_BLOCKED/NOT_RUN. 새 패널의 실제 레이아웃 수용과 엔진 실패코드는 NOT_DETERMINED이며 확정 ENGINE_CAPABILITY_PENDING 0건.
- **후속 게이트**: 최신 main·열린 PR 변경 경로/충돌, 공식 lint·비렌더 테스트·diff, 정적/독립 패리티가 충족될 때까지 Draft #4041 유지. Ready/merge/main blob 검증 NOT_RUN. 다른 Draft·OPEN·WIP, #956 EVIDENCE_DEBT 및 #4032 왕운중 q22 A–P–Q–C 순서를 보존했다. 엔진 수정·렌더/복구·SVG/PNG 생성·JS 연결·학생 화면·인쇄·배포는 수행하지 않았다.
