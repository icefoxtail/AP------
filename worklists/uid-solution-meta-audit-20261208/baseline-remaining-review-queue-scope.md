# AP Math 고정 컷오프 기준 후속 검수 큐 설계

## 검증 기준과 수치
- 기준 main `ecbaaaee1fbb17086f0cdf4ffefbe9a6e176dcf8`, 컷오프 main `0bc5db707dd5650818c90972c7e0845ea7b34600`. 컷오프 정적 운영 분모 64,954 = 기존 64,581 + 추가 373 − 삭제 0. 이미 별도 검수된 추가분을 baseline 큐에 다시 넣지 않는다. 이후 main은 구판 지적의 운영판 제외/참고에만 이용하고 컷오프 분모·판본을 늘리지 않는다.
- `work/uid-solution-meta-audit-20261208`의 고정 Git 매니페스트 정확 Git 오브젝트 매니페스트와 대조하여 로컬 검증된 범위의 원격 검수 장부 및 복구 스테이지에서 coverage 1,746/1,746개 Git blob 바이트를 검증했다. 중복 없이 64,581 UID. 검증된 범위의 원격 검수 장부에서 `primaryBatchesSaved=1746`, `baselineUnrecordedUidCount=0`, `executionStatus=IN_PROGRESS` 확인. 애초 1차 기록 전수 완료는 모든 축 통과가 아니다. 현재 로컬 git의 오래된 remote-tracking ref만 읽어 최신으로 부르지 않는다.
- 고정 baseline 최종장부는 KEEP 7,074 / FIX_REQUIRED 7,998 / IMPROVEMENT_OPTIONAL 446 / NEEDS_EVIDENCE 49,063. 실제 baseline 큐 씨앗은 `finalization.axes`의 미완료 47,054 UID(53,258 UID×축)와, 축은 모두 닫혀 보이지만 `finalDisposition=NEEDS_EVIDENCE`인 별도 2,009 UID(후보별 독립 증거·심각도·판본 판정 대기 등)의 합 49,063. 2,009는 축을 추정하지 말고 우선 `confirmationRefs`, `groupedConfirmationRefs`, `dispositionChangeEvidence`를 조인한다.
- `STATUS.uidWithRequiredFindingAndSeparatelyUnresolvedDispositionCount=13,288`은 독립 확인 필수 지적을 이미 가진 동시에 다른 조사 건이 열려 있는 역사적 UID 중첩수. 49,063에 더하거나 빼지 않으며, 수정·정상·현재 결함으로 일괄 보지 않는다. 저장된 1차 `axes` 49,012 UID와도 다르다(원시 1차 FIX_REQUIRED+미완료 13,790은 독립 확정 중첩이 아니다).
- 아래는 저장된 baseline **최종화 축**의 수치(현 컷오프 근거 교차반영 전). 실제 컷오프 잔여 수치로 발표하려면 후술한 판본·소비자·증거 조인을 완료해야 한다. 한 UID가 여러 열에 걸린다.

| 축 | NEEDS_REVIEW | raw 1차 비교 |
|---|---:|---:|
| metadataMeaning | 43,490 | 43,525 |
| fourSlot | 4,596 | 8,336 |
| metadataCurriculum | 2,286 | 2,357 |
| smallBoard | 887 | 864 |
| studentUnderstanding | 745 | 727 |
| mathAndAnswer | 554 | 557 |
| solutionCurriculum | 400 | 381 |
| easierMethod | 167 | 144 |
| visualParity | 68 | 81 |
| identityAlignment | 65 | 65 |
| UID×축 합계 | 53,258 | 57,037 |

## 큐 정규화 및 이전 증거 승계
1. 기계적으로 모으되 semantic status는 부여하지 않는다. 원본 `inventory.tsv`/정본 cutoff inventory + `coverage/B*.jsonl` + `findings/B*.jsonl` + `confirmations/B*.jsonl` + `supplemental`/errata/그룹 영수증 + cutoff 확인/수정 제외 자료를 Git blob 검증해 읽는다. 관계는 `questionUid` + `sourceArchiveFile/sourceOrdinal` + `findingId/axis` + 실제 소비 판본으로 잇는다. 배열 순번·표시 번호·다른 UID의 비슷한 답/문항은 대신 못 한다.
2. 각 work-item은 `batchId, uid, cutoffSourcePath, cutoffOrdinal, axisOrFindingId, baselineFinalAxes, cutoffAxisStatus, disposition, priority, baselineEvidenceRefs, exactCutoffEvidenceRefs, previousFindingIds, revisionFingerprints, evidenceMissingReason, reviewer, independentReviewer, coordinatorDecision, remoteReceipt`. 첫 상태 `QUEUED_UNADJUDICATED`; 현행 단일 정확 증거가 해소한 축만 `CARRY_EXACT` 또는 `REVIEWED_AT_CUTOFF`. 후보 대기/등록 보류/상위 판단 보류에는 각각 이유. 중복은 UID×축/후보 기준으로 묶되 원 지적 ID와 provenance 유지.
3. 과거에 끝난 축은 현재 근거가 실제 동등한 경우만 승계: 문항별 content/choices/answer/solution/imageRef/selectedAsset bytes, applicable meta + registry + course/scope and actual active consumer, 4slot payload/asset binding, renderer/390px evidence snapshot을 축별 비교한다. 시험지 blob 변경만으로 전 문항·전 축을 폐기하지 않고, blob 동일만으로 선택 SVG/ALTs/등록부/소비자 변경을 건너뛰지 않는다. generated는 selected consumer revision과 local ordinal 포함; 기본 호환성 허용인 compact 부재는 규정과 실제 빈 상태가 증명되면 결함 아님(결측만으로 정답 판정 금지).
4. 현재 컷오프에서 해결·명시적으로 독립 재검된 동일 UID×축은 readback과 소비자 근거가 충분할 때만 남은 큐에서 제외한다. 현재 컷오프에서 판본이 바뀌거나 근거가 상충하면 관련 축만 다시 연다. 귀속 불명/근거 파일 부족/필수 그림 복구 근거 부족은 hold. 동일 학생 문제의 확정 오답·논리 오류만 정확 현재 수식과 독립 증거로 집계; 이미 운영병합된 수정은 수정 대기에서 별도 제외 기록하되 고정 과거 장부에서 삭제하지 않는다.
5. 독립 확인 완료 finding과 별개 미완료 축을 따로 추적한다. 새 효과적 잔여 산식: cutoff roster에서 명시적인 open 축/미판정 evidence/finding을 합한 UID union; 우선순위/확정 결함은 별도 finding+UID 카운트, 선택 개선 별도. 390px 보지 않았으면 정적 검수만 표시. 고정 컷오프 검수만 하고 운영 문항·등록·브랜치 main 수정 없음. 외부 인쇄물 다시 찾지 않음, 확보된 원문 근거만 provenance.

## 실행 순서와 작업 묶음
- W0 정합성: source/hash/ordinal·실제 소비 라우트, 수학/정답·필수 그림 등 P0 축을 오래된 finding 신호와 교차해 우선. 동일 UID에서 문제/정답/해설/이미지 축은 작업자가 같이 보되, 독립 검수자는 1차 결론 전 독립 풀이/화면을 읽는다.
- W1: 유지된 교육과정·시험범위, 핵심 해설 오류·학생 재현, 메타 과목·대단원 오류, 유실된 미지정 drill/filter를 정확한 등록과 실제 소비자별로 본다. 본문·정답·해설·그림·메타 묶음을 같은 시험지 안에서 이동할 수 있게 정렬한다.
- W2: 가장 큰 metadataMeaning 및 4slot 전수 큐. 기존 시험지·학년·과정·활성 PT/TPL·RPM·저장/표시 결속으로 10~20 UID(또는 연속 한 시험지)씩 나누되 같은 템플릿이라는 이유로 의미를 자동 승인하지 않는다. 4slot은 실제 조건/목표/풀이/개념과 active vs pending을 분리한다. 이미 확인된 한 축은 반복하지 않는다.
- W3: 축 없는 2,009 evidence 행은 finding/confirmation 링크로 재귀 좁히고, availability 발판과 결론에 필요한 보충 증거를 분리해 병렬 처리한다. 선택적 쉬운 풀이·판서 개선은 필수 오류와 섞지 않는다.
- 3명 1차 + 3명 독립 고정 동시 풀, 담당 경로 충돌 금지, 끝난 묶음 즉시 새 묶음 배치. 닷 메인이 이전 증거·최종 의견충돌 결정·공식 소비자 분리·원격 읽기 확인을 책임진다. 별도 audit 장부로 증거 묶음 보관; 완료한 축·현재 결함·선택·보류와 실제 적용 범위를 구분한다. 전수 종료 또는 수정 최종 인계는 열린 축/근거를 검증하기 전 선언하지 않는다.
