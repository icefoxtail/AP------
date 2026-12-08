# UID 검수 기록 양식

실행 때 생성할 기록의 형식이다. 아래 필드 설명은 실제 문항 검수 결과가 아니다.

## 1. inventory.tsv

한 운영 UID당 한 행으로 기록한다. 기준 분모에서 누락되지 않도록 source와 UID 등록부의 합집합을 확인한다.

```text
questionUid	sourceArchiveFile	sourceOrdinal	displayNo	family	grade	course	curriculum	auditBaseSha	batchId
```

- `sourceOrdinal`은 배열 내 위치, `displayNo`는 표시 번호다. UID를 대신하지 않는다.
- 같은 UID가 여러 표현/소비 경로에 있으면 정본 경로 한 개를 적고 관련 경로를 별도 연결 메모에 기록한다.
- UID를 찾지 못한 source는 `unresolved-identity.tsv`에 경로·위치·이유를 적는다. 가짜 UID를 채우지 않는다.
- 과정의 근거가 불명확하면 추정값을 확정해 쓰지 말고 근거 보완 상태를 남긴다.

## 2. queue.tsv

닷 메인만 갱신한다.

```text
batchId	phase	owner	sourceFiles	expectedUidCount	state	primaryReviewer	secondaryReviewer	outputPaths	remoteCommit
```

- `phase`: `PRIMARY` 또는 `SECONDARY`.
- `state`: `PENDING / IN_PROGRESS / SAVED / COMPLETE / NEEDS_EVIDENCE`.
- 인계/중단 때 담당자가 바뀌면 기록을 남긴다. 끝난 묶음을 새 담당자가 처음부터 중복 검수하지 않는다.

## 3. coverage/Bxxxx.jsonl

모든 UID에 한 행씩 기록한다. 정상 문항도 모든 요청 축을 실제로 확인했는지 알 수 있어야 한다.

| 필드 | 내용 |
| --- | --- |
| `questionUid`, `sourceArchiveFile`, `sourceOrdinal`, `displayNo` | 실제 identity와 위치 |
| `reviewedAt`, `reviewer`, `reviewedCommit` | 검수자와 판본 |
| `revision` | 아래 판본 묶음 |
| `curriculumBasis` | 학년·과목·교육과정·확인된 시험 범위와 판단에 쓴 정확한 근거 경로/항목 |
| `axes` | 아래 축별 확인 상태 |
| `primaryMethod`, `decisiveStep` | 문항별 핵심 풀이와 결정 단계의 짧은 설명 |
| `alignmentEvidence` | 해설이 현재 발문의 어떤 조건/요구를 푸는지 한두 문장 |
| `metaEvidence` | 주요 메타가 핵심 개념/방법과 맞는 이유 또는 문제 위치 |
| `presentationEvidence` | 실제 확인한 줄·수식 전개/학생 화면 근거. 화면 미확인은 구별 |
| `primaryDisposition` | 1차 결과: `KEEP / FIX_REQUIRED / IMPROVEMENT_OPTIONAL / NEEDS_EVIDENCE`. 재검 때 덮어쓰지 않음 |
| `finalDisposition` | 처음에는 null. 담당자의 기록 제출 후 닷 메인이 재검·차이분을 반영하여 위 네 값 중 하나로 확정 |
| `finalization` | 닷 메인의 최종 근거·재검 참조·적용 판본·축별 상태·시각. 1차 기록과 다른 결론이면 이유를 명시 |
| `findingIds` | 후보 상세 기록 ID 목록, 정상은 빈 배열 |
| `priorReviewRefs` | 실제 읽은 과거 검수 자료. 없으면 빈 배열 |

`axes`에는 `identityAlignment`, `mathAndAnswer`, `solutionCurriculum`, `easierMethod`, `studentUnderstanding`, `smallBoard`, `metadataCurriculum`, `metadataMeaning`, `fourSlot`, `visualParity`를 둔다. 각 상태는 `CHECKED / NEEDS_REVIEW / NOT_RUN / NOT_APPLICABLE` 중 하나다. `NOT_APPLICABLE`은 해당 축이 실제로 적용되지 않는 이유가 있을 때만 쓰고, 메타가 없다는 이유로 적용 제외하지 않는다. 시각자료가 없고 필요하지 않은 경우의 visualParity처럼 근거를 남긴다.

`CHECKED`는 오류 없음이라는 뜻이 아니다. 해당 축을 읽고 판단했다는 뜻이며 실제 결론은 primaryDisposition과 findingIds에 기록한다. 이 구분으로 결함을 찾은 문항도 검수 완료 수에 정확히 센다. 근거가 부족해서 결론을 못 냈다면 `NEEDS_REVIEW`이며 검수 완료로 닫지 않는다.

최종 집계는 cutoff의 UID 집합과 `finalDisposition`을 사용한다. 필수/선택 문제가 함께 있으면 필수 수정으로 한 번, 모든 후보가 오탐이면 정상으로 한 번 센다. 최종 축에 `NOT_RUN` 또는 `NEEDS_REVIEW`가 있으면 finalDisposition을 정상으로 닫지 않는다. 닷 메인은 작업자가 제출을 끝낸 묶음에만 최종 필드를 추가하여 동시 쓰기를 피한다.

cutoff 전 삭제된 UID의 과거 coverage는 지우지 않는다. inventory의 변경 내역에 `REMOVED_BEFORE_CUTOFF`와 근거를 남기고 최종 운영 분모에서만 제외한다. 번호가 같은 신규/대체 문항의 검수 완료 근거로 재사용하지 않는다.

`presentationEvidence`는 source 문자열의 구조 확인과 실제 화면 확인을 구분한다. 실제 화면을 보지 않았다면 render 확인은 `NOT_RUN`으로 남긴다. 문자열만 읽고 화면 가독성까지 확인했다고 쓰지 않는다. 표시 문제의 판정에 실제 화면이 필요한 UID는 그 확인이 끝나기 전 해당 축을 완료로 닫지 않는다.

### revision: 같은 UID의 검수 판본

| 필드 | 역할 |
| --- | --- |
| `textBindingFingerprint` | 저장소 현행 발문·보기 결속 규칙으로 계산 |
| `contentHash`, `choicesHash` | 실제 읽은 원문·보기 판본 |
| `answerHash` | 정답 판본 |
| `beforeSolutionHash` | 읽은 해설 판본 |
| `imageRefHash` | 문제/해설 이미지 참조 판본 |
| `neededAssetHashes` | 판단에 실제 필요한 그림/표 자산의 경로와 바이트 지문 |
| `metadataHash`, `metadataRefs` | 실제 사용한 운영 메타 레코드와 출처 |
| `fourSlotHash`, `fourSlotRef` | 적용되는 4칸 기록 판본. 실제 없음은 null 및 사유 |
| `registryRefs` | 판단에 영향을 준 과정·유형·용어 등록부 판본 |

전체 시험지 blob은 참고로 둘 수 있지만 하나가 바뀌었다고 모든 UID 판단을 폐기하지 않는다. 그림 참조가 같아도 자산 내용이 달라질 수 있으므로 필요한 자산의 지문을 별도로 확인한다. 해시는 검수 대상의 판본이며 내용 정확성 증거가 아니다.

## 4. findings/Bxxxx.jsonl

후보만 기록한다. 한 UID에 여러 실제 문제가 있으면 문제별 findingId를 부여하되, UID 수와 finding 수를 구분한다.

| 필드 | 내용 |
| --- | --- |
| `findingId`, `batchId`, `questionUid` | 서로 연결되는 실제 식별자 |
| `sourceArchiveFile`, `sourceOrdinal`, `displayNo`, `revisionRef` | 현행 source와 coverage의 판본 참조 |
| `category` | 아래 코드 중 실제 해당 사유 |
| `proposal` | `FIX_REQUIRED / IMPROVEMENT_OPTIONAL / NEEDS_EVIDENCE` |
| `severity` | `P0 / P1 / P2`, 아래 뜻을 따름 |
| `fieldPath` | 예: `solution`, `metadata.templateKey`, `fourSlot.method` |
| `currentExcerptOrValue` | 현재 문장·식·값의 정확한 최소 인용 |
| `reason` | 무엇이 왜 잘못되었거나 부족한가 |
| `studentImpact` | 학생이 어느 단계에서 틀리거나 멈추는가 |
| `evidenceRefs` | 문항·해설·공식 과정·등록부 등 실제 근거 |
| `suggestedDirection` | 최소 수정 방향. 완성된 대체 해설을 대신 작성하지 않음 |
| `alternativeSketch` | 쉬운 풀이 후보일 때만 핵심 단계 2~4개와 범위 내 근거 |
| `expectedBenefit` | 선택 개선일 때 실제로 줄어드는 학습/계산 부담 |
| `relatedUids` | 실제로 대조한 관련 UID만, 같은 번호로 추정 금지 |
| `overlappingPrs` | 같은 UID를 변경 중인 열린 PR을 실제 확인한 경우 |
| `primaryReviewer`, `state` | 후보 상태. 최초 `CANDIDATE` |

category 권장값:

- `SOLUTION_IDENTITY_MISMATCH`, `META_IDENTITY_MISMATCH`
- `MATH_ERROR`, `ANSWER_SOLUTION_MISMATCH`
- `OUT_OF_CURRICULUM_METHOD`, `OUT_OF_EXAM_SCOPE_METHOD`, `UNNECESSARILY_HARD_METHOD`
- `LOGIC_JUMP`, `CALCULATION_OMISSION`, `CONDITION_USAGE_OMISSION`, `CASE_SPLIT_OMISSION`
- `INVALID_EQUALITY`, `SMALL_BOARD_READABILITY`
- `META_CURRICULUM_MISMATCH`, `META_SEMANTIC_MISMATCH`, `META_REQUIRED_VALUE_MISSING`
- `PT_TPL_BINDING_ERROR`, `RPM_MISMATCH`, `DIFFICULTY_MISMATCH`, `FOUR_SLOT_MISMATCH`
- `VISUAL_SOLUTION_MISMATCH`, `EVIDENCE_UNAVAILABLE`

우선순위:

- `P0`: 다른 문항의 해설/메타, 정답·핵심 수학 오류 등 직접적인 오답/오연결.
- `P1`: 교육과정 밖 핵심 방법, 학생 재현을 막는 생략, 실제 학습 분류 오류 등 필수 보완.
- `P2`: 현재도 타당한 해설의 선택적 이해·풀이 개선.

동일 문장 반복·길이·등호 개수 같은 자동 지표만으로 사유를 확정하지 않는다.

## 5. confirmations/Bxxxx.jsonl

| 필드 | 내용 |
| --- | --- |
| `findingId`, `questionUid`, `revisionRef` | 같은 후보·판본의 재확인 |
| `reviewer` | 1차 검수자와 다른 에이전트 |
| `independentObservation` | 1차 결론을 읽기 전에 기록한 실제 문항 판단 |
| `comparison` | 1차 지적의 어떤 부분에 동의/반대하는가 |
| `result` | `CONFIRMED_REQUIRED / CONFIRMED_OPTIONAL / FALSE_POSITIVE / NEEDS_EVIDENCE` |
| `reason`, `evidenceRefs` | 재확인 근거 |
| `coordinatorDecision` | 의견 불일치가 있었을 때 닷 메인의 근거 기반 결정 |

오탐은 삭제하지 않고 기록을 보존한다. 최종 수정 인계 대상에는 넣지 않는다.

## 6. HANDOFF.md

전수 완료 때만 작성한다. 최소 내용:

1. `auditBaseSha`, `auditCutoffSha`, 검수 브랜치 HEAD와 원격 readback 결과.
2. 전체 UID 분모, 종류/학년별 분모, 제외 및 UID 누락 처리 내역.
3. 최종 정상/필수 수정/선택 개선 UID 수, 별도 finding 수, 독립 재확인 결과.
4. 확정 후보 파일과 우선순위, P0/P1부터 정독할 순서.
5. cutoff까지의 변경분 확인 및 cutoff 이후 변경에 대한 범위 설명.
6. `NOT_RUN`, 근거 부족, 미해결 항목 수. 0이 아니면 완료 인계라고 쓰지 않음.
7. '검수 중 운영 문항 수정 없음'과 이를 확인한 diff 범위.

ChatGPT는 수정할 때 원래 findingId와 UID를 이어서 `ACCEPTED / REJECTED_WITH_REASON / ALREADY_FIXED / NEEDS_RECHECK` 중 하나를 먼저 기록한다. 수정한 문항은 변경 필드·수정 커밋·영향 검수 결과를 남긴다. 검수 당시 판정을 최신 수정 결과인 것처럼 덮어쓰지 않는다.
