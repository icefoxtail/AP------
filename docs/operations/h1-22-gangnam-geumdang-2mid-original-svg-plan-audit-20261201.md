# 고1 2022 강남여고·금당고 2mid 원본 — SVG production PLAN_ONLY 1사이클 감사 (2026-12-01 KST)

## 직전 Draft PR #4024 게이트 해소와 원격 main 검증

- **Draft HEAD** `3ed7dff643f972dee02896f0b8512f5905905db7`, 범위 변경 **5파일** 그대로. 공식 `setup-spikes.mjs`의 pinned npm·Python·폰트 설치 **INSTALLED**; `NotoSansKR.ttf` SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 잠금값과 일치. 접근제한 우회·Chromium 설치/실행 없음.
- 공식 `plan-lint.cjs --shallow` **2/2 PASS**; 공식 full **2/2 PASS** (2021 팔마 q21-S와 효천 q20-S). 관련 비렌더 Node 테스트 **10/10 PASS**, `git diff --check`·`git diff --cached --check` PASS. 변경 없이 최신 main `ed008d546c1c10d391c8a5dfb8fe1da4035f7fab`과 `git merge-tree --write-tree` 무충돌 확인. 정상 PR 전환 후 **#4024 병합 완료**, merge SHA `bf0329edec751406a564e8f7549474f8f9fc7c86`.
- PR HEAD와 **원격 `main` Git blob SHA 5/5 일치**:

| 신규 파일 | main blob SHA |
| --- | --- |
| `plans/21_팔마고_2학기_중간_고1_기출/VISUAL_AUDIT.md` | `99c2bd92b1f5fd88dadf10c14d8190d4026f6cc0` |
| `plans/21_팔마고_2학기_중간_고1_기출/q21-solution.plan.json` | `d19e0dae1ce942dfad5b090174c405c45f11749a` |
| `plans/21_효천고_2학기_중간_고1_기출/VISUAL_AUDIT.md` | `f3e30ec2a04c09d0e6b5dd3db91ec8dd41901c49` |
| `plans/21_효천고_2학기_중간_고1_기출/q20-solution.plan.json` | `e905828ccc03fbe2895630e69d90e7a481bc2f80` |
| `docs/operations/h1-21-palma-hyocheon-2mid-original-svg-plan-audit-draft-20261201.md` | `fe2f057460d88675dbbe4e5e065cfd43f8af9350` |

위의 `plans/` 상대경로는 `archive/tools/geometry-equation/production/` 아래이다. 2021 효천 q13-S `STATIC_PARTIAL`·복성 q16-S·효천 q14-S/q15-S·매산 q20-S와 다른 OPEN은 이 병합으로 닫히지 않는다.

## 정확한 두 신규 원본 시험지와 동시 변경 조사

- 기준 원격 main `bf0329edec751406a564e8f7549474f8f9fc7c86`. 사용자 지정 2건 모두 존재하며 교체 없음:
  1. `archive/exams/original/high/h1/2mid/22_강남여고_2학기_중간_고1_기출.js`, blob `c9421a72447c89c72df2e7a877266b7e84e5c436`, **24문항/48축**.
  2. `archive/exams/original/high/h1/2mid/22_금당고_2학기_중간_고1_기출.js`, blob `7bf45e7fc1ffbc245f08bc42e6c693fa18eacb6a`, **21문항/42축**.
- 검색 기준 main의 두 **정확한** production `plans/<stem>/` 폴더에 기존 plan·감사서 0개. 2022 다른 학기·다른 학교의 비슷한 이름 및 레거시 작업과 혼동하지 않았다. 처음 열린 PR 195건/194건·4,055경로 조사 후 최신으로 **196건 중 조회 성공 195건의 실제 변경 파일명 4,067개**를 다시 받아 두 원본·신규 plan·감사 경로를 대조했고 직접 중복 **0**. 유일한 #956 API 422는 여전히 `EVIDENCE_DEBT`이고 충돌 0으로 가장하지 않는다.
- PR 준비 직전 원격 main이 **`223171f72fed7217184844ea2d9db32b8683dc0e`**로 추가 이동했음을 감지하고 새로 fetch했다. `bf0329ede..223171f72` 구간의 두 원본·정확한 production plan/감사 경로·이번 운영 문서·공식 엔진/린터 변경 **0**, `git merge-tree --write-tree` 무충돌. 새 PR은 이 원격 main 기준으로 생성하고 사후 main 병합·blob SHA를 다시 점검한다.
- 실제 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{common,visual-svg,outcome-method-review,git-evidence}.md` 및 현재 `production/AUTHOR_GUIDE.md`의 3-12 집합과 capability 계약·최종 author 지침을 직접 열어 판정했다. 2022 JS 두 파일은 `node --check` 통과; 원본은 수정하지 않는다.

## P/S 전수 독립 감사 및 수학·정적 자산

| 시험지 | 문항 / P+S | KEEP 실물 연결 | KEEP_INLINE | EXEMPT | 신규 PLAN | 기존 P PNG / S SVG |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 22 강남여고 | 24 / 48 | 17 | 1 | 30 | 0 | 2 / 15 |
| 22 금당고 | 21 / 42 | 13 | 0 | 28 | 1 | 2 / 11 |
| **합계** | **45 / 90** | **30** | **1** | **58** | **1** | **4 / 26** |

- 각 45문항의 P와 S를 분리한 90행 상당의 개별 판정·발문 조건·기존 이미지·수학 검산은 각 `VISUAL_AUDIT.md`의 **qid 24+21행 × P/S 2축**에 기재. 특히 22 강남 q06 마름모 (6,14), q09 대칭 넓이(4), q17 순열 전수열거(48), q20 AM–GM(√3); 22 금당 q16 U=129의 128개 부분집합 중 31개, q17 전단사(8), q20 역함수 넓이(15/8), q21 세 교점 집합(9/2)을 독립 검산했다.
- 기존 연결 P PNG **4/4**는 실제 원본 그림을 눈으로 대조. 기존 S SVG **26/26** 경로 존재 및 XML 파싱·`role=img`·`title`·`desc` 정적 확인. 이 검사는 픽셀·최종 도형값·화면 배치 패리티 PASS가 아니다. 강남 q15-P 카드 네 장의 문자 레이아웃은 JS 안의 HTML로 존재(`KEEP_INLINE`)하며 실제 브라우저 출력 상태는 `NOT_RUN`.
- **신규 공식 plan 1개**: `production/plans/22_금당고_2학기_중간_고1_기출/q07-solution.plan.json`의 `set-diagram-figure-v1`/VENN disjoint(A,B). 원문 `n(A∪B)=n(A)+n(B)`에서 A∩B=∅가 되지만 `A∪B=B`는 필연이 아님을 설명하는 S 반례. 문항에서 주지 않은 수나 원소를 plan에 가공해서 넣지 않았다. P 정답 선공개 없음.

## capability별 계약, 게이트, 한계

- 유일한 신규 capability `set-diagram-figure-v1`의 `PLAIN_KEYS`는 `sourceQuote`를 허용하지 않으므로 JSON의 **`CAPABILITY_SOURCEQUOTE_EXEMPT` 1/1**. 현행 원본에서 인용 `다음 중 항상 성립한다고 할 수 없는 것은?`을 audit에 별도로 실물 대조. 허용되지 않는 키를 추가해 통과시키지 않는다.
- `sourceConditions` **2/2**, `mappedTo` **2/2** (`diagram.disjoint`, `diagram.sets` 실존), `newVisualInformation` **2/2** 각각 독립 설명. **`DRAWN_FEATURE_PARITY_STATIC` 1/1 PASS** (서로 떨어진 A/B 원·교집합 없음·A가 비어 있지 않은 반례의 합집합). 수학적 비례·원소 수를 꾸미지 않음.
- 공식 `plan-lint.cjs --shallow` **1/1 PASS**, 공식 full **1/1 PASS**. 최신 main과 이전 #4024 검증 worktree의 엔진·공식 lint 코드 blob 변경 0을 Git diff로 확인한 뒤 그 공식 엔진으로 신규 plan의 절대경로를 전달해 검사. Chromium·렌더·SVG 생성은 수행하지 않았다.
- 관련 비렌더 `author-guide.test.mjs`·`plan-lint-notes.test.mjs` **10/10 PASS**(기존 #4024 검사 및 2022 사이클 재실행), 원본 JS 두 파일 `node --check` **2/2 PASS**. `git diff --check`와 `git diff --cached --check` **각 PASS**, 변경은 **신규 4파일만**(P/S 감사 2, 공식 S plan 1, 운영 감사 1)이며 기존 내용 수정·삭제 0. 원격 PR 생성·병합과 main SHA는 성공 후에만 별도 결과로 보고한다.
- 사용자 금지 항목: **Chromium 의존 테스트, 실물 렌더·복구, SVG/PNG 생성, JS 이미지 연결, 학생 화면·모바일·A4·인쇄·출고·배포 검증, 엔진 개발·수정 전부 `NOT_RUN`**. 따라서 `RENDERED_DRAWN_FEATURE_PARITY`, 실물 교육적 픽셀 합격과 게시 완료도 **`NOT_RUN`**이다. 이번 작업의 종료점은 공식 plan 및 감사서의 Git 병합(가능한 경우)이지 학생 이미지 출고가 아니다.

## 범위 밖 OPEN 보존 및 인계

- #956 변경 경로 조회 `GitHub 422/EVIDENCE_DEBT`는 여전히 미해결. 복성고 q16-S, 효천고 q14-S/q15-S, 매산고 q20-S, 2021 효천고 q13-S `STATIC_PARTIAL`, 기존 OPEN/Draft/다른 담당 작업은 변경·정리·동결하지 않는다.
- 본 plan에는 아직 SVG 자산/JS 참조가 없으므로 다음 승인된 렌더 사이클에서 `q07-S`: 공식 엔진 생성→drawn feature 실물 독립 관측→학생용 참조·모바일/A4 검수→출고/배포 여부를 각각 별도 기록해야 한다.
- 후속 **정확한 두 후보**: `archive/exams/original/high/h1/2mid/22_복성고_2학기_중간_고1_기출.js`, `archive/exams/original/high/h1/2mid/22_순천여고_2학기_중간_고1_기출.js`. 현행 main의 두 JS 존재·정확한 production stem 계획 0·조회 가능한 195개 열린 PR 변경 경로 중 직접 충돌 0 확인. 다만 **착수 당시 최신 main 및 열린 PR 실제 경로·정확한 공식 plan 재검사**를 선행하며, #956 `EVIDENCE_DEBT`를 보존한다. 미완료 검증·충돌 발견 시 대체 적격 두 시험지로 조정한다.
