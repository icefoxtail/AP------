# 클리닉 출제를 아카이브 안으로 — 설계 조사 (2026-11-29)

앞 문서: `clinic-archive-design-20261129.md`(같은 폴더, §1 구조·§3 설계·§6 원장 말씀). 이 문서는 그 다음 단계 "출제 자체를 아카이브에서"의 조사·설계다.
조사 기준 코드: `D:/AP-worktrees/clinic-archive-20261129`(PR #3595 브랜치, head `ef14d43817`). 줄 번호는 이 판 기준이며 착수 때 main에서 다시 확인한다.
읽기만 했다. 실행·브라우저 확인은 하지 않았다(전부 NOT_RUN). "추정"은 코드를 읽고 짐작한 것이다.

---

## 0. 한 줄 요약

- 출제 서버(`POST wrong-clinics`)와 학생 포털 연결은 이미 다 있다. **Worker는 안 고쳐도 된다.**
- 막히는 곳은 하나다: "오답 모으기·payload 만들기" 로직이 `clinic-print.js` 안에서 APMS 전역 `state.db`와 화면 DOM(체크박스)을 직접 읽는다. 아카이브에는 `state.db`가 없다.
- 권고: 이 로직을 **공용 모듈 한 개로 빼서**(APMS와 아카이브가 같이 부름) 아카이브에 새 출제 화면을 얹는다. 같은 로직을 두 벌 두지 않는다.

---

## 1. APMS 클리닉이 지금 하는 일

### 1-1. 화면 구조
- 입구 함수 `openClinicCenter(classId)` (`apmath/js/clinic-print.js:6114`) → `wsClinicOpen` (`js/ws-clinic-shell.js:162`) → 모달 하나에 **반 전환 탭 + 보기 탭 `[오답 출력 | 유사문항]`**.
  - 오답 출력 = `openClinicPrintCenter(classId, options)` (`clinic-print.js:6408~6668`). 왼쪽 설정, 오른쪽 미리보기 iframe.
  - 유사문항 = `wsClinicOpenSimilar` (`js/ws-clinic-similar.js:19`). 취약 단원 목록 → `[오답 문항 | 유사문항 추천 | 바구니]`.

### 1-2. 출력 센터(오답 출력) 단계와 고르는 값
| 단계 | 화면 칸 (줄) | 선생님이 고르는 값 |
|---|---|---|
| ① 자료 받기 | 열 때 자동: `clinicPrintRefreshClassAssignments` → `GET exam-sessions/by-class?class=` (4398~4435), `clinicPrintRefreshGradeClinicData` → `GET exam-sessions/by-grade?class=&grade=&from=&to=` (4437~4475) | — (결과를 `state.db`의 exam_sessions·wrong_answers·exam_blueprints·class_exam_assignments·exclusions·result_items·assignment_questions에 합침) |
| ② 출제 기준 | 라디오 `clinic-print-mode` (6477~6501) | **학생**(학생별 개인 오답) / **반**(반 공통 오답, 반 전체 통계로 중복 제거) / **학년**(같은 학년 공통 오답, 최근 기간 창) / **유형**(최다빈출: 정답률 50% 초과 · 최다오답: 50% 이하 · 단원별: 단원 고르고 순서 끌기, 범위 현재 반/같은 학년) |
| ③ 시험 | 연도 select + 학기 필터 + 시험 체크 목록 + "전체 선택" (6503~6515) | 시험(여러 개). 기간은 학기·연도 필터로만 좁힌다(날짜 범위 입력 없음) |
| ④ 학생 | 체크 목록 `clinic-print-student` + 전체 선택/해제 (6550~6559) | 받을 학생. **반·학년·유형 모드도 학생을 직접 골라야 한다**(5244 주석, 6051 검사: 반 전체 자동 배포 금지) |
| ⑤ 유사 문항 추천 | 3347 `clinicPrintRenderRecommendationPanel`, 옵션 273 (학생별 문항 수 `clinic-print-recommendation-count`, 기준 `개념 경로`/`틀린 유형`) → "후보 찾기" `clinicPrintLoadRecommendations` (3572) → `ClinicRecommendations.build` (`js/clinic-recommendations.js`, UMD 순수 모듈) → 후보 체크 `clinicPrintToggleRecommendation` (3821) → 원본 확인 `clinicPrintValidateSelectedRecommendations` (3991) | 학생별 문항 수, 기준, 후보 체크. **학생 모드에서만 payload에 들어간다** (`clinicPrintApplySelectedRecommendations` 3957: `mode !== 'student'`이면 그대로 반환) |
| ⑤' 목표 문항 자동 채우기 | 학생 상세·시험 결과 화면에서 목표(20·30)를 골라 열었을 때만: `clinicPrintAutoRecommendForTarget` (6722), 반 전체는 `clinicPrintAutoRecommendBatch` (6832, 학생마다 목표−틀린 수만큼), "유사 다시 채우기" (6681) | 목표 문항 수 |
| ⑥ 선택 문항 시험 배정 | 6570~6590, `clinicPrintCreateRecommendationAssessment` (1756) → `js/clinic-assessment.js` → `POST class-exam-assignments` (+ `archive-saved-papers/save-batches`) | 시험 제목·날짜. 체크한 추천 문항을 **일반 시험(OMR)** 으로 배정 |
| ⑦ 추천클리닉 반복 운영 | 6592~6599, `js/clinic-repeat.js` → `clinic-repeat/policies/.../rounds` 등 | 회차 예약·확정·해제(교사 확인) |
| ⑧ 인쇄 설정 | 6601~6620 | 제목·부제목, 이름칸·점수칸·날짜·해설지·정답표 체크 |
| ⑨ 미리보기 | `clinicPrintPreview` (5951) → `clinicPrintPushPreview` (5358): iframe `wrong_print_engine.html?preview=1`에 `postMessage({type:'AP_PRINT_PREVIEW', payload})` | — 저장 안 함 |
| ⑩ 출제하기 | `clinicPrintSubmit` (6035) → `clinicPrintBuildPayload` (5155) / `clinicPrintBuildTypePayload` (5506) → 추천 수신 확인 `confirm` (6013) → `clinicPrintSaveAndOpen` (5274) → **`POST wrong-clinics`** `{title, mode, source:{scope_type, class_id, class_name, grade}, targets:[{type:'student', student_id, …}], payload}` → 응답 `public_set_key`로 `wrong_print_engine.html?set=<KEY>` 새 탭(인쇄용) | — |

### 1-3. 서버에서 일어나는 일 (`apmath/worker-backup/worker/routes/wrong-clinics.js`)
- `createWrongClinic` (517~643): 표 4개에 한 번에(batch) 쓴다.
  - `wrong_clinic_sets` 1행(출제 한 번) — 제목·mode·출처 반/학년·시험 키 JSON·인쇄 머리글·유형 메타·`public_set_key`.
  - `wrong_clinic_set_items` — 반/학년/유형 모드의 공통 문항.
  - `wrong_clinic_distributions` — 대상 묶음(student / custom_group / class).
  - `wrong_clinic_packets` 학생 1명당 1행(`packet_key`, `item_count`) + `wrong_clinic_packet_items` — **학생 모드는 그 학생의 wrongItems(유사 추가분 포함), 그 밖은 공통 문항**(602줄).
- 권한 `assertCreatePermission` (468): 반 접근 + 학생 접근 일괄 확인, 학년 범위는 같은 학년 재검증(445).
- 문항 정체성 `normalizeItem` (185): `sourceQuestionUid`(qid_v1_…)·`sourceIdentityStatus`가 맞아야 VERIFIED로 저장. 유사 추천 문항은 클라이언트가 원본 확인한 뒤 VERIFIED로 넣는다(`clinicPrintBuildRecommendationPrintItem` 3893).
- 선생님 읽기 API(라우터 1239~1262): `GET wrong-clinics/packets?student_id=`, `GET wrong-clinics/class-status?class_id=&from=&to=`(최대 500건), `GET wrong-clinics/review-wrongs?student_id=&packet_key=`, `GET wrong-clinics/packet/<KEY>`·`set/<KEY>`(공개 읽기, `index.js:3644`), `DELETE wrong-clinics/packet/<KEY>`.

### 1-4. 출력(인쇄)과 출제(학생 포털 배정)의 차이
| | 저장 | 학생에게 감 | 어디서 |
|---|---|---|---|
| 미리보기 | 안 함 | 안 감 | 출력 센터 iframe |
| **출제하기** | `wrong_clinic_*` | **감**(학생 포털 "클리닉" 목록) | 출력 센터. 저장 뒤 `?set=` 인쇄 창도 같이 열림 |
| 출제 실패 시 임시 출력 | sessionStorage/localStorage `AP_CLINIC_PRINT_PAYLOAD` (5219, 5300 `clinicPrintOpenStoredOrFallback`) | **안 감** | 저장 실패 때 자동으로 넘어감 — 선생님은 "냈다"고 착각할 수 있다 |
| 바구니 `클리닉지 출력` | 이 브라우저 localStorage만 (`core.js:2362 openClinicWorksheet`, `ws-clinic-similar.js:279`) | **안 감** | 유사문항 보기 |
| 선택 문항 시험 배정 | `class_exam_assignments` | 감(일반 시험, OMR) | 출력 센터 ⑥ |

### 1-5. 그 밖의 출제 길
- **재출제(오답의 오답)**: 학생 상세 오답 탭 → `reissueStudentWrongClinicPacket` (`js/student.js:1827`) → `GET wrong-clinics/review-wrongs` → `POST wrong-clinics` (`scope_type:'student_review_wrong'`, 학생 1명). 학생이 오답 체크를 저장한 packet에서만.
- **입구들**(모두 같은 출력 센터를 연다): 서랍 `ui.js:1466`, 반 화면 기능 단추 `classroom.js:1656`, 반 화면 월간 오답 줄 `classroom.js:1487`(이건 `openClinicPrintCenter`를 직접 부름), 시험 결과 화면 학생 줄·반 전체 `ws-exam-workspace.js:172·230`, 학생 상세 성적 탭 시험 하나/여러 개+목표 `student.js:2435·2510`, 아카이브 클리닉 란 `#clinic=<반>&student=<학생>` (`ui.js:490~607`, 학생은 아직 미리 고르지 않음).

---

## 2. 학생 포털 연결 현황

### 2-1. 선생님이 낸 클리닉(서버 저장분)
- 목록: `apmath/student/index.html` `loadWrongClinicPackets` (801) → `GET student-portal/wrong-clinics?student_id=` (학생 토큰) → `listWrongClinicPacketsForStudent` (`wrong-clinics.js:1224`, 최근 100건) → `renderWrongClinicPackets` (1077).
  - 한 줄 모양: 제목 / 알약 `나의 오답·반 공통 오답·…` · `출처 반 · 날짜` · `n문항` · 상태(`학습 가능`·`클리닉 제출 완료`·`오답 n개 저장`) / 단추 `문제 · 정답 · 해설 · 오답 체크`. 탭: 상태(모든 상태·학습 가능·제출 완료·상태 확인 필요), 보기(최근 6개·조회된 전체).
- 풀기: `openWrongClinicPacket` (849) → `wrong_print_engine.html?packet=<KEY>&mode=exam|ans|sol&fit=screen&studentReview=1`.
- 제출: `POST student-portal/wrong-clinics/<KEY>/submit` → `is_submitted=1, submitted_at` (`wrong-clinics.js:1147`).
- 오답 체크: `renderWrongClinicReview` (940) → `POST student-portal/wrong-clinics/<KEY>/review-wrongs` `{wrong_ids}` → `review_wrong_ids_json` (`wrong-clinics.js:1174`, 제출 뒤에만).
- 선생님에게 돌아오는 길: `class-status`의 학생 packet마다 `is_submitted`·`submitted_at`·`review_wrong_count`·`packet_key` → 아카이브 클리닉 란(#3595)·반 화면 월간 오답 줄(`classroom.js:1440~1490`, "제출 m/n · 재오답 k문항")·학생 상세 오답 탭(`packets?student_id=`). 재오답이 있으면 재출제(1-5)로 이어진다.
- **유사 문항도 이 길로 간다**: 학생 모드에서 추천을 체크하면 그 학생 packet 문항에 붙어 같이 저장된다(제목 `유사 추천 · …`, `similarOf`로 원 문항 연결). 학생 포털에 별도 "유사" 칸은 없다 — 같은 클리닉 한 건 안에 섞여 나온다.

### 2-2. 학생 스스로 공부(선생님 출제 아님)
- 시험 목록 카드의 `오답 다시 풀기`·`유사 문항 풀어보기` (`student/index.html:2073~2215`, `self-study-similar.js`·`self-study-type.js`): 제출했고 틀린 문항이 있는 **일반 시험**마다 학생이 스스로 연다. 유사는 연결된 유사 시험지의 같은 번호 또는 같은 유형 문항.
- 기록: `POST/GET student-portal/self-study` (2120~2132). 선생님 화면: `js/ws-self-study.js`(시험 결과 화면·학생 상세에 집계 표시).
- 판단: 원장 말씀의 "이미 학생 포털에 다 연결돼 있잖아"는 이 두 길(클리닉 packet + 스스로 공부)을 말하는 것으로 읽힌다. **이번 출제 화면이 만드는 것은 2-1(클리닉 packet)이다.** 스스로 공부는 학생 몫이라 출제 대상이 아니고, 아카이브 화면에는 "이 학생이 스스로 푼 기록" 표시만 후속 후보로 둔다(EVIDENCE_DEBT: 원장이 둘을 하나로 묶길 원하는지 미확인 → 7절 2번).

---

## 3. 중복·헷갈리는 것

| 하는 일 | 지금 있는 곳 | 제안 | 원장 확인 |
|---|---|---|---|
| 오답 클리닉 내기 | APMS 출력 센터 `출제하기` | **아카이브 클리닉 란 "출제"로 옮김.** APMS 입구는 아카이브를 연다(5절 PR4) | — (말씀으로 확정) |
| 미리보기 | 출력 센터 `미리보기` 단추 + 오른쪽 iframe(설정 바꿀 때마다 자동 갱신) | 아카이브에서는 "미리보기" 단계 하나(자동 갱신 iframe). 단추 따로 없음 | — |
| 출제 실패 시 임시 출력 | `clinicPrintOpenStoredOrFallback` 자동 전환 | **아카이브에서는 쓰지 않는다.** 실패면 "학생에게 가지 않았습니다 · 다시 시도"만. 인쇄만 원하면 미리보기에서 인쇄 | — |
| 유사 문항 고르기 | ① 출력 센터 "유사 문항 추천" ② 유사문항 보기 "유사문항 추천"(단원 기준, `buildSimilarQuestionCandidates`) ③ 목표 문항 자동 채우기 ④ 반복 운영 | 아카이브에는 **①+③만**(학생별 "유사 n개 더하기" / "목표 n문항까지 채우기"). ②는 지움 후보 | ②: 확인 필요 |
| 유사 문항 내보내기 | ① `출제하기`에 합침 ② `선택 문항 시험 배정`(일반 시험) ③ 바구니 `클리닉지 출력`(학생에게 안 감) | ①만 아카이브로. **③ 삭제**(앞 문서 §3-3과 같음). ②는 남길지 결정 | ②③: 확인 필요 (7절 1번) |
| 반 공통 / 학년 공통 / 유형(최다빈출·최다오답·단원별) | 출력 센터 출제 기준 4칸 | 아카이브 1차는 **학생별 + 반 공통**("학생별로 반별로"). 학년·유형은 2차 또는 지움 | 확인 필요 (7절 1번) |
| 추천클리닉 반복 운영 | 출력 센터 ⑦ | 아카이브로 안 옮김. 쓰는지부터 확인 | 확인 필요 (7절 1번) |
| 재출제(오답의 오답) | 학생 상세 오답 탭 | 아카이브 클리닉 란 학생 줄에도 같은 단추(같은 함수 — 공용 모듈로). APMS 쪽은 유지 | — |
| 낸 것 보기·열기·삭제 | 학생 상세 오답 탭, 반 화면 월간 오답 줄, 아카이브 클리닉 란 | 셋 다 유지(보는 곳은 여러 곳이어도 된다). 월간 오답 줄 클릭은 지금 출력 센터를 여는데, **아카이브 클리닉 란 "출제별"을 열게** 바꾼다 | — |
| 클리닉 열기 입구 | 서랍·반 화면 단추·월간 줄·시험 결과 화면·학생 상세·아카이브 | 입구는 두되 **모두 아카이브 클리닉 란**을 연다(반·학생·시험을 주소로 넘김) | — |

---

## 4. 아카이브 안 출제 화면 설계

### 4-1. 자리와 주소
- 기존 클리닉 란(`workspace.html?view=clinic`) 안에 **"출제" 단계 화면**을 둔다. 새 메뉴 칸 없음.
- 주소: `workspace.html?view=clinic&clinic_class=<반>&issue=1[&clinic_students=<id,id>][&sessions=<응시id,…>][&target=20]`.
  - `issue=1`이면 출제 화면. 뒤로 가기 = 보기 화면. `sessions`·`target`은 APMS 입구(시험 결과·학생 상세)가 넘기는 미리 고름(지금 `openClinicForStudentExams`의 preselect와 같은 값).
- 들어오는 곳: 보기 화면 머리의 `새 클리닉 출제`(#3595에서 APMS로 가던 단추) — 학생 상세가 열려 있으면 그 학생을 고른 채로.

### 4-2. 단계 (위에서 아래로 한 화면, 단계마다 접힌 요약 줄)
1. **받을 학생** — 반 칩(보기 화면과 같은 칩) → 학생 알약 목록, 기본 전원 꺼짐. `전원` `오답 있는 학생만` 단추. 학생 알약에 "오답 n" 작은 숫자(고른 시험 기준).
2. **어느 시험의 오답** — 기본: **최근 1달 시험**만 보이고 "더 보기"로 학기·연도 필터(출력 센터의 학기·연도 필터를 그대로). 시험 줄 = 날짜 · 제목 · 응시 n명 · 오답 n. 여러 개 체크.
3. **무엇을** — 탭 두 개 `[학생별 오답 | 반 공통 오답]`.
   - 학생별: 학생마다 자기 틀린 문항.
   - 반 공통: 반 전체 통계로 모은 공통 오답(고른 학생 모두 같은 문항). 정답률 기준 선택은 1차에 넣지 않는다(지금 반 모드도 없음).
4. **유사 문제** (학생별일 때만) — `[안 넣음 | 틀린 문항마다 n개 | 목표 n문항까지 채우기]`. n: 1·2·3 / 목표 20·30·직접. 기준은 `틀린 유형`(아카이브 다시 만들기와 같은 유형 사다리)을 기본으로, `개념 경로`는 접힌 고급 칸.
   - 누르면 학생마다 진행 줄 "유사 고르는 중 3/12명", 끝나면 학생 줄에 `틀린 7 + 유사 13 = 20`. 모자라면 `유사 부족(5)` 알약.
5. **미리보기** — 오른쪽(PC) / 아래(폰)에 iframe `../apmath/wrong_print_engine.html?preview=1` + `postMessage AP_PRINT_PREVIEW`(같은 출처라 그대로 된다 — 추정, 6절 PR2에서 확인). 학생 고르기 select로 학생별 미리보기. 제목 한 칸(기본 "<반> 오답 클리닉 · 11/29"), 정답표·해설지 체크는 접힌 칸.
6. **출제** — 단추 하나 `12명에게 출제`. 누르기 전 확인 상자에 "학생 12명 · 문항 합계 · 유사 포함 n명". 서버 `POST wrong-clinics` **한 번**에 여러 학생(지금도 학생 여러 명이 한 set·학생별 packet으로 저장된다, `wrong-clinics.js:398~411`).
   - 성공: 토스트 "12명에게 냈습니다", 출제 화면을 닫고 **보기 화면 "출제별"을 펼친 상태로 그 set이 맨 위에** 보이게(`class-status` 다시 읽기, 응답 `packets[]`로 먼저 끼워 넣어도 된다). 인쇄가 필요하면 그 줄의 `인쇄`(= `?set=<KEY>`) 단추.
   - 실패: "학생에게 가지 않았습니다" + 다시 시도. 임시 출력으로 넘어가지 않는다.

### 4-3. PC 화면 (글상자)
```
┌ 클리닉 · 출제 ─────────────────────────────────────────── [보기로 돌아가기] ┐
│ [중2A] [중2B] [고1A] …                                                        │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ 1 받을 학생   12명 ▾                  │  미리보기  [김하늘 ▾]                  │
│   (김하늘 오답5)(이도윤 오답3)(…)      │  ┌──────────────────────────────┐    │
│   [전원] [오답 있는 학생만]            │  │  wrong_print_engine 미리보기   │    │
│ 2 시험   최근 1달 · 2개 ▾              │  │  (iframe, 설정 바꾸면 갱신)    │    │
│   ☑ 11.20 2학기 중간 대비 · 오답 41    │  │                                │    │
│   ☑ 11.27 단원평가 · 오답 18  [더 보기]│  └──────────────────────────────┘    │
│ 3 [학생별 오답 | 반 공통 오답]          │                                        │
│ 4 유사 [안 넣음|문항마다 n|목표 20까지] │                                        │
│   김하늘  틀린 5 + 유사 15 = 20         │                                        │
│   이도윤  틀린 3 + 유사 17 = 20         │                                        │
│ 제목 [중2A 오답 클리닉 · 11/29]        │                                        │
│                     [12명에게 출제]    │                                        │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

### 4-4. 폰 화면 (한 단계씩 아래로, 미리보기는 마지막)
```
┌ 클리닉 · 출제     [닫기] ┐
│ 중2A ▾                   │
│ 1 받을 학생 · 12명    ▾  │  ← 눌러 펼침, 알약 2줄 흐름
│ 2 시험 · 2개          ▾  │
│ 3 [학생별 | 반 공통]      │
│ 4 유사 · 목표 20      ▾  │
│ 5 미리보기 [김하늘 ▾]     │  ← 화면 폭 iframe, fit=screen
│ ──────────────────────── │
│ [   12명에게 출제   ]     │  ← 아래 고정 단추
└──────────────────────────┘
```
- 모양은 학생 포털 줄·알약·탭(`student-portal.css`의 `portal-assignment-*`)과 같은 결. #3595의 `archive2-clinic.css`가 이미 그 모양(`cl-row`·`cl-pill`·`cl-tab`)이므로 그것을 이어 쓴다.

### 4-5. 자료 (아카이브에서 부르는 API — 모두 이미 있음)
| 필요 | API | 비고 |
|---|---|---|
| 반 목록 | `GET qr-classes` | #3595가 이미 씀. 학년 값 확인 필요(반 공통에는 불필요) |
| 반 명단 | `GET class-exam-assignments/roster?class_id=` | #3595가 이미 씀 |
| 시험·응시·오답·문항 정보 | `GET exam-sessions/by-class?class=` | APMS 출력 센터와 같은 것. 응답 크기·속도 EVIDENCE_DEBT(반 하나 전체 기간이 한 번에 옴) |
| 유사 후보 | 아카이브 카탈로그(이미 아카이브에 있음) + `ClinicRecommendations.build` | 서버 없음 |
| 출제 | `POST wrong-clinics` | 인증은 `Archive2Api`(`archive2-workspace-core.js:515~599`)가 APMS와 같은 `APMATH_SESSION` 토큰을 쓴다 |
| 출제 뒤 목록 | `GET wrong-clinics/class-status?class_id=` | #3595가 이미 씀 |

---

## 5. 재사용 방법 판단

`clinic-print.js`(6,874줄)에서 아카이브 출제에 필요한 것: 시험 묶기·오답 모으기·payload 만들기(약 4154~5217, 약 1,060줄), 대상 만들기(5246~5272), 유사 후보 → 인쇄 문항 만들기·원본 확인(약 3217~4050 중 일부, 약 400줄 추정), 반 전체 목표 계획(6763~6789). 이 중 `state.db` 직접 읽기 36곳(4224~4782), 화면 체크박스 읽기(`clinicPrintGetCheckedValues`)는 상위 함수(5951·6035·5506 등)에 몰려 있다.

| 방법 | 변경 규모(추정) | 위험 | 한 벌 원칙 |
|---|---|---|---|
| (a) 공용 모듈로 빼기: `apmath/js/clinic-issue-core.js`(UMD, `clinic-recommendations.js`와 같은 모양). 함수가 `state.db` 대신 `db` 인자(같은 표 이름의 배열 묶음)를 받는다. APMS는 `clinicPrint*` 이름을 남긴 얇은 감싸개(`(…) => Core.fn(state.db, …)`)로 바꾼다 | 옮김 약 1,300줄(새로 쓰는 줄 아님), APMS 감싸개 약 80줄, 아카이브 새 화면 약 600~800줄 + 모델 약 150줄 | 중: 옮기는 중 APMS 출력 결과가 바뀌면 안 됨. 기존 테스트 18개(`tests/*clinic*`)가 `clinic-print.js`를 vm으로 불러 검사하므로 그대로 통과해야 함 | **지킴** — 오답 모으기·payload·대상 로직이 한 벌 |
| (b) 아카이브가 APMS 화면을 여는 연결만(지금 #3595의 `#clinic=`를 학생·시험까지 넓힘) | 약 50~100줄 | 낮음 | 지킴(로직은 APMS에만) — 하지만 **원장 말씀("아카이브 안에서", "세련되게 정리")을 못 채운다**. 모달·탭 겹침이 그대로 |
| (c) 아카이브에 새로 쓰기 | 약 1,500~2,000줄 | 높음: 오답 묶기 규칙(시험 묶음 키, 응시 중복 제거 `clinicPrintDedupeLatestSessionByStudent`, 원본 정체성 `clinicPrintGetSourceIdentity`, 반 공통 통계 모집단 분리 5162 주석)을 다시 맞춰야 하고 어긋나면 학생에게 다른 문항이 간다 | **어김** — 두 벌 |

**권고: (a).** 이유: 서버·학생 포털은 그대로 두고 화면만 아카이브로 옮길 수 있는 유일한 길이고, 오답 묶기 규칙이 한 곳에 남는다. 다 옮긴 뒤 APMS 출력 센터는 PR4에서 입구만 아카이브로 돌리고, 학년·유형 등 남길 것만 남긴다(7절 1번).
- 아카이브가 `../apmath/js/…`를 불러오는 것은 처음이다(지금 `workspace.html`은 apmath 스크립트를 안 부름. 반대 방향은 있다: `clinic-print.js:69~140`이 archive2 스크립트를 지연 로드). `tools/archive-pages-release-manifest.json`과 Pages 배포 범위에 apmath 파일이 들어가는지 착수 때 확인(EVIDENCE_DEBT). 안 되면 공용 모듈 자리를 `archive/`로 두고 APMS가 불러가는 쪽으로 뒤집는다(클리닉이 이미 그렇게 archive2를 부르므로 이쪽이 더 자연스러울 수 있다 — PR1 착수 때 정함).

---

## 6. PR 나누기 (4개)

공통 확인 방법: 단위 테스트 + 로컬 `wrangler dev`(시험 계정) + 로컬 정적 서버로 아카이브·APMS를 같은 출처에서 열기. **운영 API·운영 D1 요청 금지, 운영 화면에서 출제·로그인 단추 누르지 않기.** Worker 파일은 네 PR 모두 고치지 않는다(필드가 모자라면 그때 따로 1건).

### PR1 — 공용 모듈 빼기 (APMS 동작 그대로)
- 범위: 새 `clinic-issue-core.js`(자리는 5절 끝 판단), `apmath/js/clinic-print.js`(감싸개로), `apmath/index.html` 스크립트 한 줄, `tests/clinic-issue-core.test.js`(새, `tests/` 바로 아래라 자동 실행), 필요하면 `tests/test-inventory.json`.
- 옮길 함수: 시험 묶음(`GetClassExamGroups`·`MakeExamKey`·`ParseExamKey`·`GetSessionsForExamGroup`·학기/연도 판정), 오답(`GetWrongIdsBySession`·`FindBlueprint`·`FindQuestionSnapshot`·`GetSourceIdentity`·`BuildWrongItemFromSession`·`DedupeWrongItemsBySource`·`BuildStudentWrongItems`·`BuildExamCohortCounts`·`BuildClassWrongItems`), `BuildPayload`(체크박스 대신 config), `BuildWrongClinicTargets`, `PlanBatchTargets`·`BatchSummaryText`, `BuildRecommendationPrintItem`(검증 결과를 인자로), 재출제 payload(`buildStudentWrongClinicReissuePayload`, student.js).
- 완료 기준: 같은 `state.db`로 옮기기 전·후 payload가 같다(테스트에 고정 표본 2~3개: 학생 모드 1명/여러 명, 반 모드). 기존 클리닉 테스트 전부 통과. 선생님 입장: APMS 출력 센터가 전과 똑같이 미리보기·출제된다(로컬 wrangler dev에서 시험 계정으로 1회).

### PR2 — 아카이브 출제 화면: 학생별 오답 · 반 공통 오답 (유사 없이)
- 범위: `archive/archive2-clinic.js`(출제 단계 화면), `archive/archive2-clinic-model.js`(단계 상태·주소 인자·확인 문구), `archive/archive2-clinic.css`, `archive/workspace.html`(공용 모듈 스크립트), `tools/archive-pages-release-manifest.json`, `tests/archive2-clinic-model.test.js`, `docs/agents/archive2-code.md` 클리닉 절.
- 흐름: 4-2의 1·2·3·5·6. 출제 뒤 보기 화면 "출제별" 맨 위에 그 set.
- 완료 기준(선생님이 쓸 때): 반 고르고 학생 여러 명·시험 둘을 골라 미리보기에 학생별 문항이 보이고, `n명에게 출제` 한 번으로 학생마다 packet이 생기며, 바로 보기 화면에 그 출제가 대상 n명·제출 0명으로 보인다. 같은 학생으로 학생 포털(로컬)에 들어가면 그 클리닉이 "학습 가능"으로 보이고 문제가 열린다. 폰 폭(375)에서 단계·미리보기·출제 단추가 가리지 않는다.
- 확인: 모델 단위 테스트, `node tools/check-archive2-runtime.cjs`, 로컬 wrangler dev + 시험 계정으로 출제 1회(PC·폰 폭 화면 각 1장), 학생 포털 로컬 확인. 전체 테스트는 병합 직전 1회.

### PR3 — 유사 문제 포함 (문항마다 n개 / 목표 n문항까지)
- 범위: PR2 파일 + 공용 모듈(유사 후보 → 원본 확인 → 인쇄 문항), 아카이브에서 `ClinicRecommendations`(`apmath/js/clinic-recommendations.js`) 불러오기. 카탈로그·유형 사다리는 아카이브 것(`archive2-derive.js`)을 바로 쓴다(APMS처럼 지연 로드할 필요 없음).
- 완료 기준: 학생 10명 반에서 "목표 20문항까지"를 누르면 학생마다 `틀린 a + 유사 b` 줄이 채워지고(진행 줄 보임, 한 학생 실패해도 나머지 진행), 미리보기에 유사 문항이 원 문항 옆에 보이며, 출제한 packet 문항 수가 화면 합계와 같다. 유사 문항이 VERIFIED로 저장된다(`wrong_clinic_packet_items.item_json`의 `sourceIdentityStatus`, 로컬 D1에서 확인).
- 확인: 공용 모듈 테스트(목표 계산·중복 제외), 로컬 출제 1회, 학생 포털에서 유사 문항 열림.

### PR4 — APMS 정리 (원장 결정 뒤)
- 범위: APMS 입구들(`ui.js` 서랍, `classroom.js:1487·1656`, `ws-exam-workspace.js:184·230`, `student.js:2435·2510`)이 아카이브 `workspace.html?view=clinic&issue=1&clinic_class=…&clinic_students=…&sessions=…&target=…`을 열게. 7절 1번 결정대로 출력 센터에서 지울 칸(바구니 `클리닉지 출력`·유사문항 보기·임시 출력 fallback 등) 삭제, 관련 테스트 정리.
- 완료 기준: APMS 어느 입구를 눌러도 같은 아카이브 출제 화면이 그 반·학생·시험이 고른 채 열린다. 지운 단추가 화면에 없다. 남긴 기능(학년·유형 등)이 있다면 그것만 APMS에서 그대로 된다.
- 확인: 입구별 단위 테스트(주소 만들기), 로컬에서 입구 3곳 눌러 보기.

---

## 7. 원장만 정할 수 있는 것

1. **아카이브로 안 옮기는 출제 칸을 어떻게 할지** — 학년 공통 오답, 유형(최다빈출·최다오답·단원별), 선택 문항 시험 배정(일반 시험으로), 추천클리닉 반복 운영, 유사문항 보기의 바구니 `클리닉지 출력`.
   권고: 아카이브에는 **학생별 + 반 공통 + 유사 포함**만 옮긴다. 바구니 `클리닉지 출력`은 삭제(학생에게 안 가서 헷갈림의 원인). 나머지 넷은 실제로 쓰는지 원장께 묻고, 안 쓰면 PR4에서 삭제, 쓰면 2차로 아카이브에 옮긴다(그 전까지 APMS에 남김).
2. **학생 스스로 공부(오답 다시 풀기·유사 풀어보기)와 선생님 클리닉을 화면에서 묶을지** — 지금 학생 포털에서 둘은 다른 칸이다.
   권고: 이번에는 묶지 않는다. 아카이브 클리닉 란 학생 상세에 "스스로 푼 기록 n건" 한 줄만 후속으로 보여 준다(학생 포털은 서비스 워커·버전 대상이라 따로).
3. **출제 때 시험 기본 범위** — 출력 센터는 학기·연도 필터, 보기 화면은 최근 1달.
   권고: 출제 화면도 **최근 1달 시험을 기본**으로 보이고 "더 보기"로 학기·연도 필터를 연다(보기 화면과 같은 규칙, 같은 문구).

---

## 8. 확인 못 한 것

- NOT_RUN: 모든 화면·API 실행, `exam-sessions/by-class` 응답 크기와 속도, 아카이브에서 `wrong_print_engine.html?preview=1` iframe postMessage 미리보기(같은 출처라 될 것으로 추정).
- EVIDENCE_DEBT: Pages 배포·`archive-pages-release-manifest.json`이 `apmath/js` 파일을 아카이브 쪽에서 쓰는 것을 허용하는지; `qr-classes` 응답에 학년 값이 늘 있는지; 학년·유형·시험 배정·반복 운영의 실제 사용 빈도.
