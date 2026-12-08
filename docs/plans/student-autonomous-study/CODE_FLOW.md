# 학생 자율학습: 코드 연결·API·저장 계약

## 1. 목적과 근거 범위

학생이 시험 결과나 주제 검색에서 시작해 짧게 공부하고, 도움을 받고, 다른 문제로 확인한 뒤 다음 공부까지 스스로 이어간다.
정상 경로의 **교사 API 쓰기 0회, 교사 필수 조작 0회, 학습 불확실성으로 인한 승인 대기 0회**가 고정 요구다.
파일명·함수명·세부 스키마는 구현자가 개선할 수 있다. 아래의 권한·기록·멱등성·학생 선택권은 결과로 검증한다.

- 문서 기준: 2026-12-08 KST, 계획 브랜치의 출발 main `11b7d2d21d785c13499914b2657138f2199b130e`.
- 코드 감사는 `aead4bb42ef59694b3c33fe1ecbd4cdc04605a7a`에서 수행했다.
- 총괄이 위 두 SHA의 `apmath/student`, `apmath/js`, `apmath/worker-backup/worker` tree 및 학생 shard builder blob 동일성을 확인했다. 이 영역의 정적 조사 사실은 문서 기준 main에도 적용된다.
- 아래의 **현재**는 읽은 구현, **제안**은 아직 없는 기능이다. 이번 문서 작성에서는 앱 실행·브라우저·D1 운영 검증을 수행하지 않았다: `NOT_RUN`.
- v2 계획의 학생 소유 세션 계약을 승계한다. 기존 교사 중심 처방·승인 단계는 자습의 선행조건으로 넣지 않는다.

## 2. 현재 호출·저장 흐름

| 단계 | 실제 파일·함수 | 현재 동작과 재사용 경계 |
| --- | --- | --- |
| 시험 진입 | [index.html][S01] `loadOmrExams`(L1878), `openSelfStudy`(L2278) | 본인 시험 목록과 오답에서 `wrong`/`similar` 자습 시작. 주제 검색 세션은 없음 |
| 연결 유사문항 | `apmath/student/self-study-similar.js` | 연결된 유사 시험지를 이용. 부족한 원오답은 유형 후보 경로와 연결 |
| 유형 후보 | [self-study-type.js][S02] `wrongRefs`(L109), `collectExclusions`(L153), `pickRound`(L187) | 원오답 출처→TPL 우선/PT 후순위→근접 난도→중복·미제출 시험 제외. 기본 원오답당 2문항 |
| 작은 자료 로딩 | 같은 파일 `loadRound`(L302), `decodeShard`(L69) | `student-type/index.json`→필요 학년·과목 shard→선정된 시험 JS만 로딩 |
| 빌드 공급 | [build-archive2-student-type-part.mjs][S03] `studentTypeRows`(L55), `projectStudentType`(L104) | 현재 행은 파일·번호·TPL/PT·flags·난도·UID 중심. 학생용 단원 검색 projection 추가 필요 |
| 문항 표시 | [self-study-view.js][S04] `loadExamQuestions`(L261), `show`(L440), `renderCard`(L131), `applyCard`(L398) | 수식·그림·객관식 확인·주관식 자가확인·모르겠어요·해설·재풀이 |
| 현재 교정 반영 | [current-question-content.js][S05] `overlay`(L120), `overlayOne`(L75) | 현재 발문·보기·정답·해설·그림을 반영하는 경로. 과거 결과와 실제 본 내용을 구분해야 함 |
| 로컬 기록 | [self-study-record.js][S06] `createRecorder`(L280), `record`(L348), `flush`(L322), `load`(L363) | 학생×배정×kind의 문항별 최신 상태. 즉시 로컬 저장, 지연 전송, 원격 병합 |
| 네트워크 연결 | `index.html` `selfStudyFetch`(L2183) 및 remote adapter | `GET/POST student-portal/self-study`; 기존 자습은 `assignment_id` 필요 |
| Worker | [routes/student-portal.js][S07] `findStudentOwnAssignment`(L119), self-study 분기(L744, L784) | 학생 인증·본인 배정 확인·요청 정규화 후 저장 helper 호출 |
| D1 | [helpers/student-self-study.js][S08] `upsertSelfStudySet`(L174), `listSelfStudySetsForStudent`(L214) | `student_self_study_sets`의 최신 JSON과 집계. 불변 시도 원장이 아님 |
| 다시 열기 | `readRounds`/`writeRounds`, recorder `load` | 유형 회차는 기기 로컬 저장; 기록은 로컬·원격 최신 상태 병합. 새 세션의 기기 간 일관성 계약으로 그대로 간주하면 안 됨 |

`pickRound`는 원오답 난도와 가까운 후보를 고른다. 최근 자습 결과를 바탕으로 다음 활동을 조절하는 정책은 별도 제안이다.
현재 `commit`/`retry`는 같은 문항 상태를 수정하므로 도움 전 최초 시도와 해설 후 재시도를 복원할 수 없다.
현재 일반 OMR 제출은 별도 `omr-submit` 경로다. 동일 제출 재전송과 변경 재제출을 구분하는 기존 정책을 유지한다.

## 3. 제안하는 연결 구조

| 계층 | 재사용·추가 위치 | 책임 |
| --- | --- | --- |
| 진입·검색 | 기존 `index.html`; 제안 `apmath/student/study-home.js` | 이어 하기, 복습 제안, 제출 시험, 직접 주제 검색을 같은 자습 입구로 연결 |
| 세션 실행 | 제안 `apmath/student/study-session.js` | 시작·로딩·풀이·도움·다음·종료·재개 상태. 기존 카드 renderer에 recorder adapter 제공 |
| 후보·정책 | 기존 `self-study-type.js`; 제안 `shared/learning/student-study-policy.js` | 후보 필터와 학생 선택을 분리. 작은 순수 정책으로 다음 활동과 이유 계산 |
| 자료 공급 | 기존 학생 shard builder 확장 | 주제 projection과 후보 shard를 같은 `indexVersion`으로 빌드 |
| 서버 | 기존 student-portal route; 제안 `helpers/student-practice-sessions.js` | 학생 소유 세션, 허용 후보 검증, 명령 멱등 처리, DB 버전 조건부 갱신 |
| 저장 | 제안 `student_practice_sessions` | 짧은 세션의 manifest·시도·관찰·진행·요약·요청 수용 기록을 한 행에 보관 |

최소 연결은 **진입 맥락 → 서버가 수용한 세션 manifest → 필요한 shard/문항 로딩 → 기존 renderer → 세션 recorder → Worker 명령 → D1 → 같은 sessionId 재개**다.
브라우저 후보 계산은 미리보기로 사용할 수 있다. 서버는 제공 범위와 현재 제외 조건을 확인하고 실제 수용한 문항을 반환한다.
학생이 더 쉽게·비슷하게·도전·다른 주제·여기까지 중 선택하면 정책이 다음 후보를 제안한다. 기본 문제 오답을 이유로 심화를 잠그지 않는다.
다음 활동 결정에 교사 배정 생성·클리닉 발행·교사 확인 API를 호출하지 않는다. APMS 조회는 선택적 읽기 기능이다.

## 4. 검색에서 시작하는 학생 경험과 자료 계약

1. 학생이 “이차함수의 최대최소”를 검색하면 주제와 **기본 확인 / 자주 나오는 유형 / 심화 도전** 진입을 제시한다.
2. 여러 교육과정·과목에 걸치면 필요한 학년·과목만 확인한다. 검색 결과를 문항 수백 개 목록으로 시작하지 않는다.
3. 목표를 고르고 기본 분량으로 바로 시작한다. 시간·분량은 원하면 바꿀 수 있다. 출발 문제 1~2개는 권장할 수 있으나 진단 통과를 시작 조건으로 두지 않는다.
4. 짧은 연습 중 힌트·기존 해설·개념/실험실·외부 AI 이용 후 돌아오기 중 필요한 도움을 고른다.
5. 같은 문제의 암기 효과와 구별하도록 다른 UID 문항으로 확인한다. 후보가 없으면 그 사실과 대체 선택을 표시한다.
6. 실제 수행과 확인 방식으로 요약하고, 조금 더·다른 주제·다음에 확인·종료를 제공한다.

작은 주제 projection의 최소 필드는 `curriculumKey`, `grade`, `subject`, `topicKey`, `displayName`, 검색 별칭, 실제 유형 참조, 제공 가능한 난도별 후보, shard 참조, `indexVersion`이다.
별칭은 검색용 표현이다. 검색어만으로 없는 유형·선행관계·문항 메타를 생성하지 않는다.
후보는 **문항의 실제 단원과 PT/TPL의 교집합**으로 제한한다. 같은 PT 문자열이 다른 단원에 있다는 이유로 섞지 않는다.
학생용 기본·유형·심화 경로는 실제 후보와 학습 목표에 매핑한다. 내부 난도는 정수 1~5를 유지하며, RPM을 PT/TPL로 임의 변환하지 않는다.
현재 전체 해설만 있는 문항은 전체 해설을 제공한다. 검수된 단계별 자료가 없는데 기존 해설을 자동 분절해 검증된 힌트처럼 표시하지 않는다.
실험실 연결은 실제 장면·개념 매핑이 있을 때 사용한다. 실험실을 열었다는 사실을 이해·정답으로 계산하지 않는다.

## 5. 최소 세션 모델 — 제안

`student_practice_sessions` 한 테이블과 크기가 제한된 JSON으로 시작한다. 초기부터 범용 행동·모든 클릭 이벤트·복습 스케줄 테이블을 따로 만들 필요는 없다.
기존 `student_exam_practice_rounds`의 `assignment_id`를 단순 nullable로 바꾸지 않는다. 시험 전체 회차와 자유 주제 세션은 식별·완료 범위가 다르다.

| 필드군 | 최소 계약 |
| --- | --- |
| 식별 | `sessionId`, 서버 인증으로 결정한 `studentId`, `startRequestId`; 학생+시작 요청키에 DB 유일성 제약 |
| 출발 | `origin: assignment/topic/review/question`, `sourceAssignmentId?`, `topicKey?`, `parentSessionId?` |
| 목표 | 목적, 선택 경로·목표 난도, 시간·분량, `policyVersion`; 시간은 예상치이며 강제 종료 기준 아님 |
| manifest | 선택된 문항의 세션 내 itemId·UID·출처 파일/순서·주제·제공 판본·후보 근거; 다음 이동 시 명시적으로 추가 |
| 시도 | 불변 `attemptId`, `itemId`, 첫 시도/재시도 관계, 응답·결과·확인 방식·도움 상태·실제 표시 판본 |
| 관찰 | `operationId`, 대상 item/attempt, 도움·해설 노출·원인 자기보고 및 정정 관계; 시도 후 정보는 시도와 분리 |
| 진행 | `status: active/paused/finished`, 현재 위치, `version`, 서버 수용 시각, `finishedAt?` |
| 수용 기록 | 시작·시도·다음·관찰·종료 요청의 ID, 정규화 payload 지문, 수용 결과 참조 |
| 마무리 | 실제 수행 요약, 복습 제안·미루기/건너뛰기 선택, 다음 세션 연결; 숙달도 확률은 만들지 않음 |

`sourceAssignmentId`는 topic 세션에 필요 없다. assignment origin은 실제 본인 제출 시험 참조가 필수이고, review origin의 부모 세션도 본인 소유여야 한다.
문항 본문·이미지 전체를 JSON에 반복 복사하지 않는다. 참조·판본·시도 근거를 보관하고 자산은 기존 경로로 읽는다.
자료는 교정될 수 있다. manifest의 문항 정체성과 각 시도에서 실제 본 판본을 기록하되, 해시 변경만으로 정상 교정을 막지 않는다.
부모가 완료된 뒤 복습을 시작하면 새 sessionId를 만든다. 완료 세션을 다시 active로 돌려 이전 요약의 의미를 바꾸지 않는다.
구세션의 최신 상태를 읽기 adapter로 표시할 수 있으나, 알 수 없는 과거 최초 시도·도움 이력을 새 시도로 추정 생성하지 않는다.

## 6. API 최소 명세 — 모두 새 endpoint 제안

아래 경로는 현재 구현되어 있다는 뜻이 아니다. 기존 학생 인증 체계를 사용하며 세션 소유자는 요청의 임의 studentId를 믿지 않고 인증 결과로 결정한다.
`startRequestId` 또는 `operationId`는 재전송 때 유지한다. `attemptId`는 실제 새 풀이 시도 때만 새로 만든다.

| API | 핵심 입력 | 응답·동작 |
| --- | --- | --- |
| `GET /api/student-portal/study-home` | 본인 인증, 필요 시 페이지 커서 | 진행 세션·복습 제안·제출 시험·탐색 입구. 읽기로 새 세션이나 배정을 생성하지 않음 |
| `POST /api/student-portal/practice-sessions` | `startRequestId`, origin 참조, 목표·시간·분량, 주제/후보 요청 | 출발 권한·후보를 검증한 sessionId, manifest, version, 현재 상태 |
| `GET /api/student-portal/practice-sessions/:id` | 본인 인증 | 저장 상태·수용 요청 참조·현재 자료 상태·재개 위치. 현재 제외 조건도 확인 |
| `POST .../:id/attempts` | `operationId`, `expectedVersion`, 불변 attempt | 수용 시도, 새 version·진행·다음 선택. 클라이언트 결과의 확인 방식 보존 |
| `POST .../:id/observations` | `operationId`, `expectedVersion`, 대상·관찰·인과 참조 | 도움·해설·원인 자기보고·복습 미루기 등을 별도 수용. 제출된 시도 덮어쓰기 금지 |
| `POST .../:id/next` | `operationId`, `expectedVersion`, 학생의 방향 선택 | 서버가 수용한 다음 manifest/위치 또는 후보 부족과 대체 선택 |
| `POST .../:id/finish` | `operationId`, `expectedVersion`, 종료 선택 | 종료 상태·사실 요약·다음 제안. 모두 정답일 것을 요구하지 않음 |

응답은 최소 `sessionId`, `version`, `status`, `acceptedOperationId`, 저장 시각을 포함한다. 충돌은 현재 version과 재조회 방법을 반환한다.
동일 ID·동일 정규화 payload 재전송은 성공한 요청의 수용 결과를 반환한다. 응답 유실을 새 학습 행동으로 만들지 않는다.
동일 ID·다른 payload는 `409`로 분리한다. 새 내용이면 새 시도/새 요청인지 사용 의도에 맞게 처리하며 자동으로 기존 ID를 재사용하지 않는다.
목록·주제 검색은 가벼운 정적 projection과 읽기 API로 구성할 수 있다. 검색어마다 신규 서버 엔진을 먼저 만들 필요는 없다.

## 7. D1 동시성·멱등성 계약

1. 학생 인증·세션 소유권을 확인하고 요청을 정규화한다. 개인정보·토큰은 수용 지문이나 학습 JSON에 저장하지 않는다.
2. 시작 요청은 학생+startRequestId 유일성으로 처리한다. 재전송으로 두 세션이 생기지 않아야 한다.
3. 기존 operation/attempt가 수용됐는지 먼저 확인한다. 동일 요청이면 오래된 expectedVersion이어도 수용 결과를 복구한다.
4. 새 요청은 현재 행과 expectedVersion을 대조한 뒤 순수 정책으로 다음 상태를 계산한다.
5. `UPDATE ... WHERE session_id = ? AND student_id = ? AND version = ?` 같은 **실제 DB 조건부 갱신**으로 JSON·진행·수용 기록·version을 함께 반영한다.
6. 변경 행 수 0이면 동시 변경으로 취급한다. 재조회 후 서로 다른 시도를 보존하여 재평가하거나 명시적 충돌을 반환한다.
7. 동일 operation으로 next를 다시 보내도 후보·위치·후속 세션이 늘어나지 않는다. finish 재전송도 요약·복습 제안을 중복 생성하지 않는다.
8. 수용 시도와 진행 요약을 별도 쓰기로 남기는 구현이라면 중간 실패의 멱등 복구가 필요하다. 가능하면 한 행 조건부 갱신으로 함께 처리한다.

브라우저 타임스탬프 최신값이나 프로세스 내 lock만으로 DB 동시 저장을 해결했다고 보지 않는다.
두 기기가 각기 다른 시도를 제출하면 한쪽을 버리는 대신 모두 보존한다. 같은 현재 문항의 동시 풀이인 경우 순서 불확실성을 남기고 근거를 높여 해석하지 않는다.
한 기기의 finish 뒤 다른 기기의 미전송 시도가 도착하는 규칙을 구현 전에 정한다. 이미 종료된 요약을 몰래 수정하거나 시도를 조용히 폐기하지 않는다.
권장 최소안은 종료 전 pending 제출을 먼저 확정하고, 늦게 발견한 미수용 시도는 원 세션을 참조하는 후속 세션에 명시적으로 보존하는 것이다.
이 경우 원 attemptId와 이관 출처를 유지해 원 세션 수용 여부를 확인한 뒤 이동한다. 재전송·이관이 두 번의 정답으로 집계되지 않아야 한다.

## 8. 시도·도움·확인 방식

| 근거 | 저장·표시 원칙 |
| --- | --- |
| 앱 객관식 확인 | 실제 선택과 정답 비교 경로를 기록. 클라이언트 확인이면 `auto_mc`와 수행 위치를 명시하고 서버 채점으로 부르지 않음 |
| 주관식 자가확인 | `self_check`로 표시. 학생의 “맞았어요”는 공식 채점 결과와 별도 |
| 모르겠어요 | `unknown` 결과로 다음 도움을 제안. 무응답·자료 로딩 실패와 구별 |
| 제출 전 도움 | 앱에서 확인한 힌트/정답/해설 노출을 해당 시도에 기록. 숨겼다가 재풀이해도 이미 본 정답 노출은 지우지 않음 |
| 제출 후 도움 | 별도 observation으로 추가. 이미 확정한 시도의 제출 전 도움 필드를 뒤늦게 바꾸지 않음 |
| 외부 AI·외부 도움 | 사용을 허용. 학생의 자기보고 또는 `unknown`; 앱 미사용을 외부 도움 없음으로 해석하지 않음 |
| 오답 원인 | calc/misread/concept/method/guess 등은 자기보고. 건너뛰기·수정 가능하며 정확한 진단으로 확정하지 않음 |

새 attempt는 새 attemptId를 사용하고 이전 attemptId를 참조한다. 자동 저장·화면 재진입은 시도 수를 늘리지 않는다.
도움과 제출의 순서는 클라이언트 시각만으로 확정하지 않는다. 기기·operation 인과 참조로도 확정할 수 없으면 `unknown`을 보존한다.
자가채점·앱 도움 상태·외부 도움 자기보고는 서로 다른 축이다. 하나의 “혼자 풀었음” boolean으로 합치지 않는다.
정책은 이 신호로 다른 문제·더 쉬운 연습·선택적 자기설명을 제안할 수 있다. 설명 입력·원인 입력은 다음 학습의 필수 통과 조건이 아니다.
공식 시험 결과, 시험 연습 회차, 새 세션 시도, 기존 self-study 최신뷰에는 source를 붙인다. 읽기용 projection을 새로운 성취 증거로 중복 계산하지 않는다.
요약은 “다른 문제 2개를 앱 해설을 열지 않고 맞힘”, “주관식 1개는 스스로 확인함”처럼 관찰 가능한 사실로 쓴다.
해설을 본 뒤 같은 문제를 맞혔다고 유형 극복·숙달 85%·예상 점수 상승을 산출하지 않는다.

## 9. 한도·복습·재개

문항 수·시도 수·관찰 수·요청 수·JSON 바이트 한도를 함께 정한다. 한도를 채우려고 과거 시도나 중복 방지 ID를 자르지 않는다.
한도 도달 시 기존 세션을 보존하고 parentSessionId가 있는 후속 세션으로 이어 간다. 후속 생성도 시작 요청키로 중복을 막는다.
첫 구현의 복습 후보는 완료 세션을 읽어 계산한다. 학생이 실제 시작할 때 새 세션을 만들며 별도 스케줄 테이블은 필요가 입증될 때 분리한다.
복습 제안은 주제별 중복을 줄이고 소량만 보여 준다. 한국 시간 기준으로 미루기·건너뛰기를 반영하며 의무 숙제를 누적하지 않는다.
재개 시 로컬 큐와 서버 수용 요청을 대조한다. 수용되지 않은 시도만 다시 보내고, 화면 위치는 서버 상태와 미전송 변경을 함께 설명한다.
새 배정·제외 변경과 현재 학생 자료 제공 범위를 다시 확인한다. 과거 로컬 회차의 picks가 있다는 이유만으로 무조건 다시 표시하지 않는다.
index와 shard 판본 불일치는 다시 로딩한다. 문항 정체성은 같고 내용만 교정됐으면 현재 내용을 사용하면서 실제 본 판본을 기록한다.
현재 볼 수 없는 문항의 과거 결과는 보존한다. 새 풀이 문항은 이유를 표시하고 교체하며 기존 item/attempt의 UID를 다른 문항으로 바꾸지 않는다.

## 10. 권한·실패·오프라인 경로

| 상황 | 학생에게 제공할 경로와 서버 계약 |
| --- | --- |
| 제출 시험에서 시작 | 기존 본인 배정·학생 접근 검증을 재사용하고 제출 여부 확인. 원 OMR 재제출·점수 변경을 자습 명령에 연결하지 않음 |
| topic에서 시작 | 본인 인증+학생용 제공 후보 검증. 가짜 교사 배정 생성 없이 sourceAssignmentId 없는 세션 허용 |
| 후보 검증 | start·next·재개에 현재 미제출 시험·혼합 시험 constituent 제외 적용. 클라이언트가 보낸 임의 UID만으로 수용하지 않음 |
| 메타 없음 | 현재 허용 문항 재풀이·해설은 제공. 새 연습은 학생이 확인 가능한 주제를 직접 선택 |
| 후보 부족 | 더 적게 풀기·같은 주제의 다른 유형·명시적 범위 넓히기·끝내기. 비유사 후보를 몰래 같은 유형으로 표시하지 않음 |
| 연속 막힘 | 더 쉬운 문제·도움·실험실·다른 주제·종료 제안. 심화 잠금이나 교사 승인 대기 없음 |
| 자료 404/필수 자산 실패 | 문항 실패로 표시하고 대체/재시도. 학생 오답·모르겠어요로 저장하지 않음 |
| 네트워크 실패 | “자료 없음”과 구별하여 재시도. 기존 큐 보존, 저장 대기 표시 |
| 오프라인 | 이미 받은 본인 세션·허용 자료의 범위에서 계속. 없는 자료·새 권한 판단이 필요한 새 후보는 연결 후 진행 |
| 인증 만료·접근 변경 | 본인 재인증·다른 허용 학습 경로 제공. 다른 계정의 큐를 현재 계정 세션에 제출하지 않음 |
| 서버 기능 미배포 | 로컬 보관 여부를 명확히 알리고 기존 가능한 자습 제공. 원격 저장·기기 간 복원이 된 것처럼 표시하지 않음 |

저장 상태는 최소 저장됨·기기에 보관/전송 대기·재시도 필요를 구분한다. “선생님도 볼 수 있어요”를 원격 저장 실패 상태에 일괄 표시하지 않는다.
앱 셸 캐시만으로 문항·해설까지 오프라인 지원한다고 주장하지 않는다. 실제 받은 자료와 큐의 내구성을 검증해야 한다.
SW 정리 범위는 앱 자신의 캐시로 제한한다. 학생 포털과 APMS 캐시의 상호 삭제 위험은 별도 회귀 반례로 확인한다.
외부 AI로 이동할 때 문제 복사·공유는 학생 선택으로 제공한다. 토큰·개인 성적·학생 식별정보를 자동으로 전송하지 않는다.

## 11. 재사용 PR과 구현자가 확정할 결정

- [#3932][P01]: 시험 전체 `student_exam_practice_rounds` 원장은 유지하고 recorder·회차·DB CAS 패턴만 새 세션 adapter에 재사용할 후보다.
- [#3853][P02]: 기존 self-study 동시 저장 개선 후보. 새 세션의 불변 시도·명령 멱등성까지 해결한 것으로 간주하지 않는다.
- [#3842][P03]: 시험 목록과 보조 자료의 로딩 분리 후보. 주제 인덱스 실패가 전체 학생 진입을 막지 않는 원칙에 재사용한다.
- 총괄의 문서 기준 확인에서 세 PR은 open/unmerged다. 상세 head와 최신 상태는 [HANDOFF.md](HANDOFF.md)의 확인 기록을 따른다. PR branch 실행·병합·배포는 이 문서의 PASS 근거가 아니다.

구현 전 확정할 결정은 ① Worker가 동일 빌드의 허용 후보를 조회할 방식, ② JSON/시도/operation 한도, ③ 종료 후 늦은 큐의 이관 규칙, ④ 주제키·별칭 및 기본/유형/심화 매핑이다.
서버 후보 근거는 빌드 산출물을 실제 접근 가능한 binding/저장소로 공급해야 한다. 현재 Worker가 아카이브 파일 시스템을 읽을 수 있다고 가정하지 않는다.
파일 분리와 API 세부는 위 계약을 더 단순하게 만족하면 바꿀 수 있다. 테이블·선행 승인·새 AI 호출을 늘리는 것 자체를 진척으로 삼지 않는다.

## 12. 구현 완료를 판정할 반례

| 검증 | 통과 조건 |
| --- | --- |
| 시험 없는 검색 | sourceAssignmentId 없이 검색→시작→도움→다른 문항 확인→종료→다음 복습까지 완료 |
| 교사 0 | 위 흐름과 제출 시험 흐름에서 교사 API 쓰기·필수 로그인·승인 대기 모두 0 |
| 중복·응답 유실 | start/attempt/next/finish 재전송이 세션·시도·문항·복습을 늘리지 않음; 동일 ID 다른 payload는 충돌 |
| 두 기기 | 서로 다른 시도 보존, DB CAS 충돌 복구, 순서 불명확 도움은 unknown; 전체 JSON 덮어쓰기로 한쪽 소실 없음 |
| 도움 후 정답 | 최초 오답·해설·재시도 정답·새 문항 확인이 구분되고 공식 시험 점수 불변 |
| 큐·종료·한도 | 오프라인 큐·종료 후 도착·한도 후 후속 세션에서 무음 소실과 이중 집계 없음 |
| 자료·권한 변경 | 새 미제출 배정·혼합시험 제외·판본 불일치·교정·자료 실패를 서로 구분하고 정체성 바꿔치기 없음 |
| 학생 선택 | 이유 미입력·연속 오답·후보 부족·심화 선택·중간 종료가 교사 호출 없이 처리됨 |

기존 일반 OMR·본인 열람·교사 미리보기 읽기 범위·기존 자습을 함께 회귀 확인한다. 새 테스트는 저장소 테스트 목록 규칙에 등록한다.
실제 모바일에서 검색 결과 첫 진입, 수식/그림, 도움 닫기, 뒤로 가기, 네트워크 복귀와 이어 풀기를 확인한다. 실행 전까지 상태는 `NOT_RUN`이다.

[S01]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/apmath/student/index.html
[S02]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/apmath/student/self-study-type.js
[S03]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/tools/lib/build-archive2-student-type-part.mjs
[S04]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/apmath/student/self-study-view.js
[S05]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/apmath/student/current-question-content.js
[S06]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/apmath/student/self-study-record.js
[S07]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/apmath/worker-backup/worker/routes/student-portal.js
[S08]: https://github.com/icefoxtail/AP------/blob/11b7d2d21d785c13499914b2657138f2199b130e/apmath/worker-backup/worker/helpers/student-self-study.js
[P01]: https://github.com/icefoxtail/AP------/pull/3932
[P02]: https://github.com/icefoxtail/AP------/pull/3853
[P03]: https://github.com/icefoxtail/AP------/pull/3842
