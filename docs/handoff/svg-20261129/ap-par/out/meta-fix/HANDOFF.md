# meta-fix HANDOFF (2026-11-29 21:45 KST)

## 재집계 (기준 origin/main bc24061a8e, 등록기 lastProcessedCommit 8eff0f01cc)
- 전체 pending 32,820 QID (GPT 기준 f5211f1d16과 같은 수): 시도 후 거절 14,892 / 미시도 17,928.
  - 시도분 중 서명 불변(등록기가 다시 안 봄) 2,918, 서명 바뀜(다음 digest에서 재시도) 11,974.
  - 등록기 예산 300 QID/회라 재시도+미시도 약 3만 건 소화가 병목(등록기는 건드리지 않음).
- 사유 상위: ADVANCED_META_FIELD_MISSING 11,034(난이도 보조 3칸 각 3.2~3.4k) / DIFFICULTY_INCOMPLETE 4,383 / IDENTITY_SOURCE_FINGERPRINT_MISMATCH 4,149 / DECLARED_PT_TPL_MISSING 2,270 / INTEGRATION_PATTERN_REQUIRED 1,919 / CANONICAL_LABELS_MISSING 1,733 / ACTIVE_BINDING_MISSING 1,452 / CURRICULUM_BINDING_INVALID 1,415 / SOURCE_SEMANTIC_RATIONALE_MISSING 495.
- #1397 장부: 73요청·72소스, 모두 아직 pending 있음(이 시험지들 합계 1,281 QID). 요청별 표: ps.head.json.
  - 지문 불일치가 있는 요청 41 / 근거(primaryMethod·decisiveStep) 누락만 2 / 기타 30. (GPT 37/6/30과 묶는 방식 차이)

## 지문 불일치 4,159 QID 분석 (fp-all.json, 행 contentFingerprint 기준 git 이력 대조)
- 이미 결속됨(등록기 재시도 때 이 사유 통과) 2,930 ← "이미 해결" 분
- 발문·보기 동일(그림·해설만 바뀜) 894 → revisions edit=figure
- 표기만 바뀜(태그·점수 표기·$$·\frac 등) 134 → edit=format
- 내용 교정 198 (그중 #1397의 8건은 직접 보고 유형·난이도 유지 확인 → edit=content), 나머지 190은 재판정 필요(content-all.txt 목록)
- AMBIGUOUS 3, 그 외 0
- #1397 시험지만: 결속됨 250 / figure 32 / format 77 / content 8 (전부 이번 PR 대상)

## 고친 것
- PR1: archive/data/meta-foundation/text-binding-rebinds.v1.json revisions 1,036건 추가(figure 894, format 134, content 8). 승인 목록 approved-pr1.tsv(uid, edit, 교정 커밋=그 지문을 바꾼 main 커밋).
  PR #3674 head fac980a77f763be53efc07a451719702a4cf76e8 (브랜치 work/meta-fix-rebind-revisions-20261129), 병합 대기열 등록. 병합 전이라 선점(text-binding-rebinds.v1.json)은 release 안 함 → 병합 뒤 bash D:/AP-par/tools/release.sh meta-fix archive/data/meta-foundation/text-binding-rebinds.v1.json

## 남은 것
1. revisions 중 서명 불변(stuck) 약 660건은 등록기가 원본·메타행·레지스트리가 바뀔 때까지 재시도하지 않음(서명에 재결속 파일이 없음). 레지스트리가 11-26 이후 그대로라 다음 registryChanges 병합 때 풀림. 등록기 코드 변경은 범위 밖이라 보고만.
2. 내용 교정 190 QID: 유형·난이도 재판정 필요(content-all.txt). 
3. SOURCE_SEMANTIC_RATIONALE_MISSING #1397 19 QID(11개 시험지, 목록은 status.md 위 명령으로 재생성) — 원본 JS에 해설 근거로 primaryMethod·decisiveStep 추가. NOT_RUN.
4. 난이도 보조 3칸·PT/TPL 누락·CANONICAL_LABELS: NOT_RUN.

## 이어 갈 명령 (D:/AP-par/out/meta-fix)
- 집계: node ps-recount.mjs <wt> HEAD <state.json> ps.json ; node recount.mjs ...
- 지문 분석: node fp-analyze.mjs <wt> <state.json> fp-all.json && node classify.mjs fp-all.json --show > content-all.txt
- 서명 재시도 여부: node sig-check.mjs <wt> <state.json> fp-all.json
- 재결속 기록: node archive/tools/meta-foundation/build-text-binding-rebinds.mjs --revisions approved.tsv --write-revisions (wt에서 assemble 먼저: question-metadata-format.mjs assemble)
- 분석용 작업 폴더 D:/AP-par/meta-fix-wt(detached, 병합 뒤 삭제 가능)
