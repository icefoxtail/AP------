# Codex UID 검수

사용자가 검수나 특정 단계를 맡겼을 때 대상 시험지 JS 경로를 전달한다. 검수 단계와 범위는 사용자 배정에 따른다. 작업 중 이미 끝난 검수와 사용자 승인을 병합·등록 단계에서 다시 요구하지 않는다. 검수 범위는 도구가 **문항 UID와 항목**으로 정한다. CREATE 작성자는 자기 문항을 완성하고, R1·R2·R3는 아래 큐에서 배정받은 품질 검사와 근거만 기록한다.

| 항목 | 비교하는 자료 | 담당 |
| --- | --- | --- |
| item | 발문, 보기, 정답, 조건, 공통 지문·그림 | R1 |
| solution | 해설과 해설에 직접 붙는 비SVG 자료 | R2 |
| svg | 참조한 문제·해설 SVG, 포함 자산과 해당 표시 설정 | R3 |
| meta | JS와 등록 메타의 분류 값 | R1 |

발문 등 item이 바뀌면 해당 UID의 solution과 해당 SVG도 확인한다. 각 항목의 마지막 통과 판본에서 실제 값을 읽어 비교하므로, 의존 항목을 먼저 확인해도 같은 입력으로 다시 큐에 오르지 않는다. JS 문법상 공백, 객체 키 순서, 줄바꿈과 문자열 앞뒤 공백은 정규화한다. 보기 순서와 의미 있는 본문 공백은 보존한다. 문항 표시 번호와 문항 배열 위치는 비교에서 제외한다. 등록된 UID나 문항의 기존 UID를 확인할 수 없으면 기계 오류로 보고한다. 새 지문을 저장하지 않는다. 기록의 Git 판본은 당시 자료를 불러오는 위치다. 작업 중 문항은 실제 비교값을 로컬 장부에 보관할 수 있다.

## 검수 시작과 기록

작업용 체크아웃에서 실행한다. 여러 시험지가 한 배정에 들어가면 `--source`를 반복한다. 단계 옵션을 생략하면 도구가 전체 항목의 큐를 계산한다. 학생 입력을 보는 R1 작업자는 항상 `--stage R1`로 시작한다.

```text
node tools/uid-review.mjs queue --stage R1 --source archive/exams/original/...js
node tools/uid-review.mjs freeze --run <queue.run> --input <independent-answer.json>
node tools/uid-review.mjs record --input <review-results.json>
node tools/uid-review.mjs check --source archive/exams/original/...js
```

- `review/queue.json`의 `rows[].file`과 해당 `review/bundle/` 자료만 사용한다. **0건이면 검수는 종료한다.** 기계 결함·근거 부족을 별도로 보고한다. 검수자는 시험지 전체 JS, 도구 내부 `review/.state/`, 다른 단계의 파일을 검수 입력으로 열지 않는다.
- R1의 item 번들은 정답·해설·메타를 가린다. 독립 풀이의 `{uid, answer, reasoning, assets}`를 `freeze`에 전달한다. `assets`는 직접 확인한 번들 자산의 `ref` 배열이다. 동결 뒤 공개된 답과 대조하고 정답 유일성·보기·조판·교육과정을 필요한 범위에서 확인한다. 같은 UID의 메타가 함께 올라왔으면 동결 뒤 분류를 확인한다. 독립 풀이 원시 자료는 로컬 장부와 같은 보관 위치에 남긴다. 장기 보존 자료는 기존 증거 보관 규칙을 따른다.
- R2는 배정된 해설의 계산·중간 설명·교육과정을 학생 관점에서 검산한다. R3는 배정된 문제·해설 그림의 수학·표시·실제 연결과 기존 공식 렌더 근거를 확인한다. SVG 게시에는 [SVG 출고 범위](visual-svg.md#svg-출고-범위)를 적용한다.
- 기록 입력은 `{"run":"<queue.run>","results":[{"uid":"…","facet":"solution","result":"PASS","evidence":{"solution_review":"…","curriculum":"…"}}]}` 형식이다. 근거 이름은 [required_evidence.json](../../review/required_evidence.json)의 목록을 사용한다. `FAIL`에는 `note`를 적는다. `record`는 큐 밖 항목, 이전 큐, 큐 생성 후 바뀐 검수 입력의 기록을 거부한다.
- 큐 사유는 `NEW`, `CHANGED`, `DEPENDENCY`, `MISSING_EVIDENCE`, `MANUAL`이다. `MISSING_EVIDENCE`는 표시된 누락 근거만 보완한다. 규칙 버전만 바뀌면 기존 PASS를 재사용한다. 사용자가 UID와 항목을 직접 지정하면 `[{ "uid":"…", "facet":"…" }]` 파일을 `--manual`로 넘긴다.
- 수정한 뒤 같은 배정으로 큐를 다시 계산한다. 다시 오른 항목만 검수한다. 큐 밖에서 발견한 사항은 UID와 이유만 보고한다. 보고에는 사유별 큐 건수, 실제 PASS·FAIL, 재사용 수, 큐 밖 발견 UID를 적는다.

`check`는 문항 수·번호/UID 중복·참조 자산·JS 로드를 기계적으로 확인한다. 실제 렌더를 했으면 공식 [capture 도구](../../archive/tools/capture-codex-exam.mjs)가 만든 `machine-capture.json`을 `--render-report`로 넘긴다. 결함 자산을 참조하는 UID가 확인되면 그 UID를 보고한다. 전체 화면 오류에 위치 근거가 없으면 기계 오류로 표시한다. 캡처를 하지 않은 경우 `NOT_RUN`으로 남긴다.

## 기존 통과 기록 이관

```text
node tools/uid-review.mjs migrate --existing --dry-run
node tools/uid-review.mjs migrate --existing
```

이관은 기존 통과 기록만 읽는다. 현재 지원하는 저장소 형식은 R2E 문항별 물리 검수, 승인된 등록 메타, 대상 SVG 경로가 연결된 게시 장부다. 다른 증거 형식은 해당 승인 자료의 담당자가 `--input`에 `[{ "uid":"…", "facet":"…", "source":"archive/exams/…js", "result":"PASS", "revision":"<알려진 판본>", "evidence":{ "검수 항목":"근거 위치" } }]`를 작성한다. 판본을 모르면 `revision`을 빼고 도구가 현행 내용에 `baseline: true`를 남긴다. 알려진 판본을 읽을 수 없거나 UID·그림 역할 결속이 불명확하면 이관 결과의 `unresolved`에 남긴다. 실제 기록이 없는 항목은 다음 배정에서 `NEW`가 된다. 기존 장부 항목은 다시 쓰지 않는다.

이관된 로컬 공용 장부가 있으면 해당 저장소의 모든 연결된 워크트리에서 사용한다. 공용 장부가 없는 체크아웃에서 장부는 기본으로 `review/ledger/<uid>.json`에 저장한다. 여러 워크트리가 같은 장부를 쓸 때는 운영 담당자가 공용 `review/ledger`의 절대경로를 Git 로컬 옵션 `apmath.uidReviewLedger`로 한 번 지정하거나 같은 `--ledger`를 전달한다. 큐와 번들은 작업용 체크아웃마다 새로 만든다. 기존 아카이브 등록기는 이 장부를 읽지 않는다.
