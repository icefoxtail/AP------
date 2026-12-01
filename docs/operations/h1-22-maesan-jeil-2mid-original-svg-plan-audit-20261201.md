# 고1 2022 매산고·제일고 2mid 기출 — SVG production PLAN_ONLY 감사 (2026-12-01 KST)

## 대상·원격 충돌 대조

- 확인한 main: 최초 `929482938b75aefde1a99e6068b011c91e6ac7ec`, 감사 도중 최신 `391de7fd4d5913bae7738c80f47f225aab6601b7`. 후자의 2커밋 compare 변경 7경로는 이 두 시험지 및 이번 감사 경로와 무관하다. #4037은 앞서 MERGED로 확인했고 해당 4파일은 수정하지 않는다.
- 정확히 두 원본: `archive/exams/original/high/h1/2mid/22_매산고_2학기_중간_고1_기출.js` (blob `aca3fa5c25f011483a1be4fbac086e2eda38a857`, 20문항, 수학(하) 20개), `.../22_제일고_2학기_중간_고1_기출.js` (blob `01816b2aff73e64d5f8f1ca75c0c7ec6af189d9a`, 22문항, 수학(상)·(하) 혼재). **합계 42문항·84 P/S축**.
- GitHub 열린 PR **200건** 중 **199건**의 실제 변경 경로 **4,098개 / 고유 3,916개**를 전수 조회. 두 정확한 JS stem, 공식 production plan 폴더와 새 감사서의 경로에 직접 겹침 **0**. 나머지 **#956**의 파일 diff API는 GitHub `422 diff not_available`이므로 **`EVIDENCE_DEBT / OPEN`** (전체 무충돌 PASS 아님). 타 Draft/PR 본문과 파일 수정 없음.
- 정확한 stem의 `production/plans/<stem>/` 디렉터리와 레거시 `_plans`은 이 시작 main에서 둘 다 없음(404); 기존 동일 stem 감사서도 없음. 다른 학기/유사/학교 명의 plan을 이 두 시험지 것으로 복사하지 않았다.
- 읽은 정본: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{common,visual-svg,typebank-figure-plan-execution,outcome-method-review,git-evidence}.md`와 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` (blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`). PLAN_ONLY 범위와 최신 사용자 금지가 최우선.

## 전 문항 P/S 독립 판단과 수학 검산

| 시험지 | 문항 / 축 | P KEEP | S KEEP | P EXEMPT | S EXEMPT | 새 공식 plan |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2022 매산고 | 20 / 40 | 2 | 9 | 18 | 11 | 0 |
| 2022 제일고 | 22 / 44 | 1 | 16 | 21 | 6 | 0 |
| **합계** | **42 / 84** | **3** | **25** | **39** | **17** | **0** |

- **KEEP 28 / EXEMPT 56 / 신규 PLAN 0**: 문제와 해설을 통째로 면제하지 않고 각 qid마다 P·S 각각 원문, 제공 자산 및 학습상 필요를 재판정한 상세 **42행**은 두 `VISUAL_AUDIT.md`에 보존. 수학적/그래프적 의미가 필요한 qid에는 기존 연결 이미지가 있어 중복 신규 plan 생성 근거가 없어 현행 `EXEMPT`와 `KEEP`를 선택했다. 기존 S SVG가 존재하므로 `KEEP`가 무조건 품질 완료를 뜻하지 않음.
- 기존 이미지 참조는 매산 P PNG q09/q20 2·S SVG 9, 제일 P PNG q17 1·S SVG 16. 원격 파일 **28/28 실재·양의 파일 크기**, SVG **25/25**의 `<svg>`·`<title>`·`<desc>`·`role="img"` 문자열 확인. **PNG 실물 픽셀 및 SVG 표식 의미/독립 XML 파싱은 미검증**. GitHub binary blob UTF-8 decode가 실패하므로 원본 PNG 실제 선·점·화살표는 `EVIDENCE_DEBT`.
- 수학 독립 재계산: 매산 q03 AM–GM 8, q06 자유 집합원소 2개→4, q08 일대일 치역, q09 주기3(원문 그래프 미열람 조건부), q10 양측 기울기 임계 ±1/4, q12 반례 정수 -1·0의 k 경계 1/2·1, q14 짝함수/배수식 2^22, q15 접점 x=7/4·a=-49/8, q17 Bn 최소 크기 10의 유일 n=21, q19 최대85·최소30, q20 근 7/6·23/6 합5 등.
- 제일 q01 중심대칭 직선 `3x+y+8=0`, q03 대칭점 `(-3/5,-19/5)`, q05 반사최단거리 13, q06 최대정수 a=0·최소 b=4, q10 경계 a=-2,b=6, q11 a=3, q12 주기4, q15 배수포함배제 26, q16 잔여류 선택 4, q17 좌표 `(v-1,u)` 변환(원본 그림 미열람 조건부), q20 1·2·3·9·11의 유일 조합, q21 제곱 차 `a²/4>0`, q22 기약분수 모순 등을 발문·정답·풀이와 독립 대조.
- 별도 비공식 순수 계산 12건(경계 전후 정수집합, 1~20 전수 Bn, 정육각형 중첩 함수값, 평면 대칭, 약수·배수, 7의 배수 나머지, 다섯 원소 자연수 제한 탐색 등)은 **12/12 일치**. 이는 **공식 Node 저장소 테스트가 아니며** 일부 PNG 의존 판단·전 42문항의 형식 수학 증명 완료라는 주장으로 확대하지 않는다.

## 계획 필드와 공식 검사 결과의 정확한 상태

- 이번에는 새 공식 실행형 `*.plan.json` **0**: 새 capability별 `sourceQuote` 허용 12~40자, `sourceConditions`·실제 필드 `mappedTo`, `newVisualInformation`, 신설 plan의 `DRAWN_FEATURE_PARITY_STATIC` = **0/0 N/A (분모 0, PASS 아님)**. 조건이 있는 새 그림을 무계획으로 대체하거나 기존 그림의 문구만으로 parity PASS를 쓰지 않는다.
- **ENV_BLOCKED / NOT_RUN**: 현재 작업공간에 Git checkout이 없음. 공식 `plan-lint.cjs --shallow --json`, full lint, 관련 Node 비렌더 테스트, `node --check`, 정규 `git diff --check`와 `git diff --cached --check`, 독립 엔진 observer/전체 정적 `DRAWN_FEATURE_PARITY`는 실행하지 않음. 단 0개 plan이므로 plan-lint의 새 플랜 분모도 0이다.
- **사용자 금지로 NOT_RUN**: Chromium 의존 테스트, 엔진 개발·수정, 렌더·복구, SVG/PNG 생성·교체, JS 이미지 연결, 학생 PC/모바일/A4/인쇄·출고·배포, 렌더 후 도형 parity. 데이터/자산/학생용 게시 상태 변경 0.
- 기존 #956 `EVIDENCE_DEBT`, 효천고 q13-S `STATIC_PARTIAL`, 과거 q14-S/q15-S·복성고 q16-S 및 다른 OPEN/ENGINE_CAPABILITY_PENDING/Draft와 타 작업은 그대로 보존. 새 감사로 해결되었다고 적지 않는다.
- **병합 게이트 미충족**: 로컬 공식 lint·비렌더·Git diff 결과 부재 및 이미지 원문/표식의 EVIDENCE_DEBT로 정상 PR 전환·병합·원격 main blob 확인은 **NOT_RUN**. 후속 허용 Git checkout에서 검사와 필요한 실물 조건 검토를 수행해야 한다.

## 다음 사이클 후보 및 인계

- 다음 정확히 2시험지: `22_팔마고_2학기_중간_고1_기출.js` (22문항·44축; blob `326d36fd5e08020029a86e09fb3dbb5394cd0f29`; 공식 plan 0), `22_효천고_2학기_중간_고1_기출.js` (22문항·44축; blob `20dc094ef8d1dd0d141a8e6d4173eefe35332cae`; 기존 `q19-solution.plan.json` 1). 합계 **44문항·88축**. 조회 가능한 199건 PR의 두 정확 stem 직접 충돌 0. 효천고의 기존 plan은 임의 재작성 금지; 같은 stem의 다른 학기·기존 STATIC_PARTIAL과 혼동 금지.
- 착수 전 최신 main·열린 PR 변경 경로·감사서·실제 AUTHOR_GUIDE·원본 자산 재확인; 다음 작업도 PLAN_ONLY로 분리, 현재 미완료 비렌더 검증을 먼저 처리할 수 있는 승인된 체크아웃이 있으면 우선 검증.


## 후속 원격 정적 재검토 — 2026-12-01

- 확인된 최신 `main` `e47cd34a4628799f0e0b0ba16810d44934118016`: 본 Draft 기준점 이후 12커밋·157 변경 경로 중 본 PR 3경로와 직접 중복 0. 최신 열린 PR 전체 경로 재조사를 뜻하지 않는다. 기존 #956 `EVIDENCE_DEBT / OPEN`은 그대로다.
- 현행 JS 20+22개와 두 감사표 20+22행을 원격에서 다시 읽어 P/S 84축의 `KEEP` 28·`EXEMPT` 56을 실제 `image`/`solutionImage` 연결 여부와 교차 확인했다. **분류-연결 불일치 0/84**. 이는 이미지 안의 수학적 표식 검증은 아니다.
- 원격 PR 패치 3파일의 추가 행 108개를 독립 문자열 검사한 결과 말미 공백 문제 0. **비공식 정적 패치 검사**이며 공식 `git diff --check`·`git diff --cached --check`의 새 실행 결과가 아니다. 이전 기록의 #4040 diff PASS는 당시 기준 증거로만 유지한다.
- 작업 환경 재점검: 이번 실행의 기본 작업 디렉터리는 Git 저장소가 아니고, 발견된 기존 체크아웃은 고1 소스·`archive/tools/pipeline-core/canonical.mjs`가 없는 별도 중등 sparse 작업용이다. 정식 고1 전체 체크아웃과 공식 의존성은 **미확보**. 거절·취소 접근은 재시도·우회하지 않았다.
- 새 실행형 plan 0개이므로 이 PR의 공식 plan lint 대상은 **0/0 N/A**. 관련 Node 비렌더 테스트·독립 SVG XML/전체 DRAWN_FEATURE_PARITY·공식 diff 재실행은 **ENV_BLOCKED / NOT_RUN**. 기존 SVG 수학 표식, PNG 실물은 `EVIDENCE_DEBT`; 효천고 q13-S는 별도 Draft의 `STATIC_PARTIAL / OPEN` 유지. 정상 ready/merge/main SHA는 조건 미충족으로 **NOT_RUN**.
- Chromium 의존 테스트, 엔진·렌더·SVG/PNG·JS 연결·학생 화면·인쇄·배포는 사용자 금지 **NOT_RUN**.

## 후속 기존 체크아웃·원본 문법 재검증 — 2026-12-01

- GitHub 확인 `main` `da583b4cc7612d3474f4d01f072f9996395125df`, Draft HEAD `a232a0a143e4e2ec48a9f969a5fdeb653de29a2c`. compare `diverged`(HEAD 기준 ahead 4 / behind 18)이며 PR 변경 경로는 이 감사 3개만; 최신 main의 전체 열린 PR 경로 전수 재조회는 하지 않음. #956 `EVIDENCE_DEBT / OPEN` 보존.
- 두 JS를 GitHub의 해당 Git blob에서 읽어 별도 임시 읽기용 파일로 저장하고 `git hash-object`로 매산 `aca3fa5c25f011483a1be4fbac086e2eda38a857`, 제일 `01816b2aff73e64d5f8f1ca75c0c7ec6af189d9a` 원본 SHA가 그대로임을 확인했다. `node --check` **2/2 PASS**(문법 검사이며 정답·이미지·런타임 테스트 아님). 전체 20+22 문항과 감사표 20+22행, **84 P/S축 KEEP/EXEMPT와 image/solutionImage 연결 불일치 0/84**를 다시 확인했다.
- #4040 GitHub PR diff는 추가 118행/삭제 0행, 추가행 말미 공백 0·충돌 표식 0인 **비공식 문자열 검토**. 이 최신 HEAD의 실제 `git diff --check`와 `git diff --cached --check`는 **NOT_RUN**(고1 전체 정식 checkout 및 해당 브랜치 작업용 index 없음). 기존 중등 WIP 작업용 워크트리는 건드리지 않았으며 거절·취소된 sparse 복원·Git 네트워크 접근도 반복·우회하지 않았다.
- 신규 실행형 plan **0개**, capability별 shallow/full lint **0/0 N/A**. 관련 비렌더 테스트·독립 SVG XML 파싱·전체 정적 DRAWN_FEATURE_PARITY·PNG 도형 의미 검토는 **ENV_BLOCKED / NOT_RUN / EVIDENCE_DEBT**. 효천고 q13-S `STATIC_PARTIAL / OPEN`, 다른 Draft/WIP 보존. 기존 PR은 **Draft 유지 / Ready·merge·main SHA NOT_RUN**. Chromium·엔진 수정·렌더·SVG/PNG 생성·JS 연결·학생 화면·인쇄·배포 **NOT_RUN**.
