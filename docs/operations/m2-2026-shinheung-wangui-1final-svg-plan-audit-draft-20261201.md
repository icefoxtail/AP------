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
