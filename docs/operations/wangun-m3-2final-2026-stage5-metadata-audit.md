# 2026 왕운중 중3 2학기 2차 수학 — 5단계 메타·18번 정정 기록

- 작업일: 2026-12-01 (KST)
- 범위: 사용자 원본 스캔 7쪽 / 총 23문항 / 원본 PNG 16문항
- Git 대상: `codex/wangun-m3-2final-2026-source-only-20261201` 전용 브랜치
- 이전 기준: `5aac942d7fbe0c75b06e5a7c1a792ab574f2b3ee`
- 최종 JS blob SHA: `1b3d3eb06a23e3f07be259e5ff304f3cca6304f6`
- 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/question-js-flow.md`, `docs/agents/metadata.md`, `docs/architecture/JS_Archive_Metadata_Required_On_Create_Edit_Review_CURRENT_v1.md`, `JS_Archive_Small_JSON_Meta_Write_Contract_CURRENT_v1.md`, `JS_Archive_Meta_Single_Entry_Resolver_CURRENT.md`, `JS_Archive_Item_4Slot_Term_Contract_CURRENT_v1.md`, 현재 ACTIVE taxonomy/bindings, 중3 RPM crosswalk 및 4slot 사전 v1.6.

## 1. 18번의 실제 오류와 최소 정정

직전 단계 JS의 18번 정답 `⑤`를 **`③`**으로 정정했다. 선행 해설이 (나)의 B 학교 히스토그램에 대해 **도수가 구간마다 일정하다는 사실**을 **평균 주위에 점수가 더 조밀하다는 산포 개념**으로 잘못 읽었다.

| 자료 | 독립 판정 근거 | 문장 참·거짓 |
|---|---|---|
| (가) 과녁 | B 선수의 화살이 A보다 한 구역에 더 집중 | 승민 참 |
| (나) 학교별 히스토그램 | A 구간 도수 `1,2,4,2,1`, B는 `2,2,2,2,2`; 공통 평균 80, 계급값 60·70·80·90·100 기준 분산 A=120, B=200 | 민재 거짓 |
| (다) 영화 평점 10명 | 분산 A=0.6, B=2.4 | 강인 참 |

따라서 옳은 사람은 **승민·강인**, 18번 객관식 **③**. 학교의 실제 공식 답안은 이 작업에 별도 제공되지 않았으므로 공식 답안과의 대조 자체를 완료했다고 주장하지 않는다. 다만 원본 발문·보기·그림을 독립 검산한 정답이다.

기존 stage4 JS와 새 JS를 `id/content/choices/image/answer/solution` 필드별 비교한 결과, 변경은 **18번 `answer`·`solution` 두 필드뿐**이다. 다른 22문항의 학생용 본문·정답·해설 및 16개 PNG 경로는 완전 동일하다. 18번 풀이의 ③ 안내만 해당 문항에 반영했다.

## 2. 23문항 메타 판정

- 2015 개정 중3: `M3-06` 원의 성질 13문항(1–11, 22–23), `M3-07` 통계 10문항(12–21).
- 세부단원: `M3-06-CIRCLE_INSCRIBED_ANGLE`, `M3-07-STATISTICS_REPRESENTATIVE`, `M3-07-STATISTICS_DATA_INTERPRETATION`.
- 각 문항에 `standardUnitKey/standardUnit/standardUnitOrder`, `subUnitKey/subUnit`, `conceptClusterKey`, `problemTypeKey/templateKey`, `difficultyBucket`, `primaryMethod/decisiveStep`, 적용 시 `crossConceptKeys/conditionKeys/integrationPattern`을 기록했다.
- 23개 PT/TPL이 모두 **ACTIVE**, 부모 PT 일치, `2015/중3 수학/표준·세부단원` 직접 ACTIVE 바인딩 일치.
- 공식 RPM 중3 crosswalk의 기존 실제 23개 record ID에서 L1–L4 경로를 가져왔다. crosswalk에서 PT/TPL과 직접 일치 14문항, 나머지 9문항은 문항별 결정 단계에 근거하여 다른 공식 ACTIVE PT/TPL로 직접 판정했다. `RPM_ONLY`를 유형 미작성의 이유로 쓰지 않았다.
- 난이도는 학생이 실제로 수행하는 사고 단계를 기준으로 `difficultyBucket` 정수 1–5를 각각 판정했다. 배점이나 예전 `level`을 환산하지 않았다.
- 사용하지 않는 교차개념·조건은 빈 배열, 통합 사고가 없으면 `NONE`으로 남겼다. 16번 `x<y`의 실제 제약은 `COND_INEQUALITY_CONSTRAINT`로 기록했다.

세부 L1–L4 경로, 키별 결정 단계, 난이도 근거, 지문 SHA는 동반 **`stage5-meta-ledger.json`**에 문항별로 기록했다.

## 3. 네 칸 메타(4slot) 초안

- 현행 사전 버전: `term-dict-v1.6-2026-11-15`.
- 원본 23문항의 `given/goal/method/condition`, `format`, 방법 근거를 각 문항의 실제 발문·풀이에서 직접 작성했다.
- 원문 부분 인용 118건을 글자 단위로 대조: **118/118 일치**.
- 모든 문항 `QBODY`/`QFULL` SHA-256 및 그림 문항 16개의 `QASSET` raw SHA-256을 기록했다. 세 그림 18·20·23번은 4단계에 교체된 최종 PNG 바이트를 사용했다.
- 현재 2026 신설 시험지가 중앙 identity map에 등록되지 않아 **23개 `questionUid`는 `UID_PENDING`**이다. 계약에 따라 임의의 UID를 만들지 않았으며 `sourceArchiveFile + sourceOrdinal`로 stage-local 결속했다. **운영 4slot importer 등록과 독립 검토는 아직 미완료**다. 현재 `.4slot.json`은 완성된 독립 승인물이 아닌 작업 브랜치 증거/초안으로 인계한다.

## 4. 실행 검증 및 범위

| 검사 | 실제 결과 |
|---|---|
| `node --check` JS | PASS |
| 시험지 23문항·원본 에셋 참조 | 23문항 / 그림 16개 / 기존 경로 보존 |
| ACTIVE PT/TPL·부모·교육과정 바인딩 | 23/23 PASS |
| 공식 중3 RPM record / subunit | 23/23 기존 행 확인 |
| CC/COND 공식 활성 키 | 참조한 모든 키 확인 |
| 난도 1–5 정수 | 23/23 PASS |
| 4slot 인용·형식 자체 검사 | 23문항 / 118 인용 확인, 불일치 0 |
| AP Table Engine 공식 정적 검사 | 시험지 1파일·표 5개·FAIL 0 |
| 이전 JS 학생용 본문 diff | Q18 `answer`/`solution` 외 0 |
| 실제 PC/모바일 브라우저 화면 | NOT_RUN (환경에 Chromium 없음) |
| 공식 UID/운영 등록·Consumer parity | UID_PENDING / NOT_RUN |
| 독립 의미 검수·4slot 승인 | UNREVIEWED / NOT_RUN |
| 문제용·해설용 SVG | NOT_RUN — 다음 6단계 |

## 5. 보존·후속 작업

현재 작업에서는 `main`, 타 시험지, 공용 엔진, 중앙 메타·레지스트리·identity map을 건드리지 않는다. 16개 원본 PNG·발문·보기·작은 칠판 해설은 모두 보존하며, 확인된 오류인 18번만 내용 수정을 허용했다.

다음 6단계: 원본 PNG 16개와 기능 중복이 없는 **해설용 SVG 필요성**을 23문항 각각 판단하고, 필요한 그림만 공식 Geometry Equation/Visual SVG 계약 및 렌더 검수에 따라 추가한다. 신설 시험지의 공식 UID 결속·독립 검수·학생용 실제 브라우저 렌더는 별도 인계 부채로 명시한다.
