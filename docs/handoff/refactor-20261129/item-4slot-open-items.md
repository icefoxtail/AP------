# item-4slot OPEN 항목 (2026-11-29, main cb0ab800d6 기준)

`tests/item-4slot-data.test.cjs` 실행 시 OPEN 353건 / 등록 전 compact 파일 21개. 모두 4칸 색인(`archive/data/item-4slot-index.json`)의 `files`에는 있고 `records`(등록 문항)는 0건이며 pending 1건씩이다. 등록기는 이 파일들을 pending으로 빼므로 화면에는 나가지 않는다. 자료를 고치면 다음 등록기 실행 때 등록된다. 이번 작업에서는 자료 파일을 고치지 않았다.

공통 경로 접두: `archive/data/item-4slot/similar/`

## 1. format 값이 목록에 없음: 142건, 18개 파일

허용 목록은 `docs/architecture/JS_Archive_Item_4Slot_Term_Contract_CURRENT_v1.md:87`과 `tools/4slot/build-4slot-runtime.cjs:23`에 있다.
- 허용값: 단일 정답, 옳은 것 고르기, 옳지 않은 것 고르기, 보기(ㄱㄴㄷ) 판정, 보기 판정, 빈칸 채우기, 단답, 서술, 증명, 소문항 묶음.
- **문서·사전에 정해진 별칭 변환표는 없다.** 아래 표는 제안이다.

| 지금 값 | 건수 | 맞출 값 (제안) | 기계 변환 |
| --- | --- | --- | --- |
| 서술형 | 30 | 서술 | 가능 |
| 풀이 서술 | 8 | 서술 | 가능 |
| SUBJECTIVE | 13 | 서술 | 가능(발문이 값 하나만 묻는 단답이면 단답) |
| 단답형 | 3 | 단답 | 가능 |
| SHORT | 4 | 단답 | 가능 |
| SHORT_ANSWER | 3 | 단답 | 가능 |
| 서답형 | 11 | 단답 또는 서술 | 문항마다 발문 확인 필요 |
| CHOICE | 70 | 단일 정답 / 옳은 것 고르기 / 옳지 않은 것 고르기 / 보기(ㄱㄴㄷ) 판정 | 문항마다 발문 확인 필요(대부분 "~의 값은?"이면 단일 정답) |

파일별 건수:

| 건수 | 파일 |
| --- | --- |
| 24 | high/h1/1mid/26_강남여고_1학기_중간_고1_유사2 |
| 20 | high/h1/1mid/26_금당고_1학기_중간_고1_유사2 |
| 20 | high/h1/1mid/26_매산고_1학기_중간_고1_유사2 |
| 4 | high/h1/1mid/26_팔마고_1학기_중간_고1_유사2 |
| 26 | high/h1/1mid/26_효천고_1학기_중간_고1_유사2 |
| 3 | high/h2/1final/26_강남여고_1학기_2차_고2_대수_유사2 |
| 2 | high/h2/1final/26_금당고_1학기_기말_고2_대수_유사2 |
| 3 | high/h2/1final/26_제일고_1학기_기말_고2_대수_유사2 |
| 3 | high/h2/1final/26_팔마고_1학기_기말_고2_대수_유사2 |
| 4 | high/h2/1final/26_효천고_1학기_기말_고2_대수_유사2 |
| 7 | high/h2/1mid/25_매산고_1학기_중간_고2_대수_유사2 |
| 6 | high/h2/1mid/26_매산고_1학기_중간_고2_기하_유사2 |
| 3 | high/h2/1mid/26_제일고_1학기_중간_고2_기하_유사2 |
| 4 | high/h2/1mid/26_제일고_1학기_중간_고2_대수_유사2 |
| 2 | high/h2/2mid/26_금당고_2학기_중간_고2_기하_유사2 |
| 4 | high/h2/2mid/26_순천고_2학기_중간_고2_확률과통계_유사 |
| 4 | high/h2/2mid/26_순천고_2학기_중간_고2_확률과통계_유사2 |
| 3 | middle/m3/1mid/26_연향중_1학기_중간_중3_유사2 |

## 2. 사전 번호 대신 용어 이름 문자열: 133건, 1개 파일

- 파일: `high/h1/1mid/26_효천고_1학기_중간_고1_유사2`
- **기계 변환 가능.** 133개 이름 모두 사전 v1.6(`docs/architecture/4slot/term-dictionary-v1.6.json`)의 `ko` 또는 별칭과 하나씩 맞는다.
- 고치는 법: 각 칸(given/goal/method/condition)의 문자열을 `terms.find(t => t.ko === name).id`로 바꾼다. 바꾼 결과가 RETIRED·CANDIDATE가 아닌지, 한 칸 안에 중복이 없는지 확인한다.
- 이 파일에는 format 26건(CHOICE 등)도 함께 있다. 1번 표를 같이 적용한다.

## 3. 퇴역 용어 221(방정식구하기): 5건, 3개 파일

- 221의 사전 note: "[RETIRED v1.3: 행위어. 새 기록에 쓰지 않는다]". 대체 번호는 사전에 정해져 있지 않다.
- 고치는 법: goal/method 칸에서 221을 빼고, 문항 해설을 보고 대상어(예: 직선의 방정식 등 사전의 ACTIVE 용어)로 바꾼다. 문항마다 판단이 필요하므로 기계 변환은 불가.

| 건수 | 파일 |
| --- | --- |
| 1 | high/h2/1mid/26_매산고_1학기_중간_고2_기하_유사2 (goal) |
| 3 | high/h2/1mid/26_제일고_1학기_중간_고2_기하_유사2 (method) |
| 1 | high/h2/2mid/26_금당고_2학기_중간_고2_기하_유사2 (method) |

## 4. compact 폴더에 v0 형식 파일: 73건, 3개 파일

- 대상 파일:

| 건수 | 파일 |
| --- | --- |
| 25 | middle/m3/1final/26_삼산중_1학기_기말_중3_유사2 |
| 24 | middle/m3/1final/26_왕운중_1학기_기말_중3_유사2 |
| 24 | middle/m3/1mid/26_왕운중_1학기_중간_중3_유사2 |

- 지금 모양: `schemaVersion: archive-meta-4slot-v0`이고, 항목은 `{sourceOrdinal, format, slots:{given:[{term, src, quote, ...}], ...}}`이다. 건수는 schema 1건과 ordinal 없음(문항 수만큼)을 더한 값이다. 이 파일들은 `evidence`·`reviewedBy`도 없어 DRAFT로도 센다.
- **기계 변환 가능(대부분).** `sourceOrdinal`을 `ordinal`로 바꾸고, `slots.<칸>[].term`(이름)을 사전 v1.6 id로 바꿔 `given/goal/method/condition` 정수 배열로 펼친다. `schemaVersion`은 `archive-meta-4slot-compact-v1`, `candidates`는 항목별 `[]`로 둔다.
- 이름이 사전에 없는 것이 있는지는 아직 확인하지 않았다(NOT_RUN). 있으면 그 항목은 새 키 신설(registryChanges) 대상이다.
