# AP Math 학생포털 UX — 현행 계약과 디자인 인계

대상: `apmath/student/`, 학생이 사용하는 과제·플래너, 실험실 진입·복귀.
관련 변경: [PR #1661](https://github.com/icefoxtail/AP------/pull/1661), [공통 이동 #1667](https://github.com/icefoxtail/AP------/pull/1667), [플래너 보호 #1693](https://github.com/icefoxtail/AP------/pull/1693), [이슈 #1653](https://github.com/icefoxtail/AP------/issues/1653).
기준: `apmath/DESIGN.md`, `apmath/playground/DESIGN.md`, 최신 사용자 지시.

## 정보 구조와 이동 계약

홈 첫 화면에는 **내 시험지 / 내 오답노트 / 도형·수학 실험실 / 학습 플래너 / 과제 / 학습 기록**가 보인다. 카드는 최소 높이 76px이며, 1024px 미만에서는 2열, 그 이상에서는 3열이다. 카드 아래에는 최근 시험지 한 건을 보여 준다. 상세 학습 기록·클리닉·수업자료 목록은 해당 화면을 열 때 불러온다.

공통 메뉴는 **홈 / 시험지 / 실험실 / 플래너 / 더보기**다. 모바일 하단에 고정하고 PC에서는 상단에 둔다. `apmath/js/student-navigation.js`와 `apmath/css/student-navigation.css`가 포털, 과제, 플래너, 실험실 허브·장면, 시험지·정답·해설·클리닉 뷰어에서 같은 메뉴를 제공한다. 인쇄에는 나오지 않으며 제출 바·타이머·사진 조작을 가리지 않는다.

**내 오답노트 → 오답 클리닉**에서 교사가 내준 복습 문제를 연다. 클리닉 버튼은 시험 오답 목록 위에 표시하며, 그 목록의 조회 결과와 독립적이다. `더보기`에서도 내 오답노트, 학습 기록, 오답 클리닉, 수업자료 오답, 과제를 열 수 있다. `?view=clinic`과 두 메뉴는 같은 클리닉 목록으로 연결된다. 포털은 `view=home|exams|labs|planner|more|history|clinic|materials|assignments|wrong-notebook`을 복원한다. 브라우저 뒤로 가기는 화면과 같은 입력 항목의 메모리 초안을 복원한다. 외부 페이지로 떠날 때는 미저장 작업 경고를 유지한다.

학생의 실험실 진입은 `playground/next/?portal=1`로 실제 실험실 목록을 바로 연다. 학년 해시와 읽기 전용 미리보기 메타데이터를 보존한다. 독립 방문자의 Universe 입구는 그대로 유지한다.

선생님 미리보기에도 홈 카드 6개와 모든 더보기 항목을 표시한다. 시험지·과제 내용·학습 기록은 기존 읽기 전용 권한으로 확인하고 공개 실험실은 이용할 수 있다. 플래너·개인 클리닉·수업자료 오답은 학생 인증이 필요한 현행 API 때문에 내용을 조회할 수 없다는 사유를 별도 화면에 표시한다. 미리보기에서 저장된 학생 PIN을 대신 사용하거나 학생 세션을 만들지 않는다. 직접 하위 URL을 열어도 동일한 제한을 적용한다.

내비게이션 문맥은 배포 경로별 sessionStorage의 `{preview, studentId}` 메타데이터만 사용한다. 권한을 부여하지 않으며 PIN·토큰을 저장·전달하지 않는다. `studentReturnTo`는 현재 배포 프로젝트의 정확한 학생포털 경로만 허용한다. 따라서 GitHub Pages `/AP------/`에서도 미리보기 복귀가 유지되고 외부 주소·다른 프로젝트로 우회하지 않는다.

PWA 버전은 `node tools/bump-student-portal-version.mjs --write`로 HTML, manifest, version JSON, service worker 및 정적 리소스 쿼리를 함께 올린다.

## 화면 및 코드 소유

| 화면 | 구현 | 디자인·동작 기준 |
|---|---|---|
| 로그인 | `apmath/student/index.html`, `student-portal.css` | 짧은 학습 소개, 이름/PIN 레이블, 모바일에서 로그인까지 짧은 이동 |
| 홈·시험지 목록 | 같은 파일 | 홈 카드 6개, 최근 시험지 한 건, 전체 목록·상태 필터, 공통 내비게이션 |
| 오답 선택·OMR 결과 | 같은 파일 | 44px 이상 번호 버튼, `aria-pressed`, 선택 시 초점·스크롤 유지, 예상/기록 점수 구분 |
| 클리닉·수업자료 입력 | 같은 파일 | 시험 OMR과 저장 의미 분리, 로딩/실패/재시도, 수업자료 전체 목록 접근 |
| 학습 기록 | `clinic-learning-view.js` | 기간·조건·기록 읽기, 현재 페이지/누적/부분 기록의 의미 보존 |
| 기준 시험·보충 시험 관계 | `clinic-lineage-view.js` | 취소/제외/미확인 링크 경계 보존, 학생 표현과 44px 버튼 |
| 사진 과제 제출 | `apmath/homework/index.html`, `css/student-tools.css` | PIN·사진 선택·완료 단계, 실제 썸네일·장수·삭제, 실패 후 재시도와 포털 복귀 |
| 플래너 | `apmath/planner/index.html`, `css/student-tools.css` | 모바일 날짜 이동·접이식 월력, 할 일·집중 타이머·모달, 기존 다크 모드 |
| 실험실 진입·복귀 | `apmath/playground/index.html`, `universe/universe.css`, `next/kit/apl-hub.js`, `apl-hub.css` | 학생은 실험실 목록 직행, 독립 Universe/board/paper 유지, 공통 이동과 학년 해시 유지 |

`student-portal.css`가 포털의 토큰과 화면 스타일을 소유한다. 구형 APMS override를 다시 겹쳐 로드하지 않는다. 과제·플래너는 `student-tools.css`의 화면 범위 선택자를 사용하며, 선생님 APMS 전체 스타일을 덮지 않는다.

## 시각 기준

- 웜 스톤 `#faf9f7`, 흰 표면, 본문 `#1c1917`, 보조 글자 `#6b645f`.
- 주요 행동은 `#1c1917`; 파랑 `#2563eb`는 선택·링크·포커스에 쓴다.
- 완료 `#15803d`, 진행/주의 `#b45309`, 오류 `#b91c1c`를 의미에 맞게 제한한다. 상태는 색과 함께 문구로 표시한다.
- 본문 400/500, 제목 600을 기본으로 한다. 학생이 읽는 글자는 12px 이상, 입력은 16px, 터치 조작은 최소 44px.
- 카드 16px, 입력·버튼 8px. 카드에 장식용 그림자·그라데이션·여러 색 버튼을 추가하지 않는다.
- 모바일에서는 제목과 주 행동을 먼저 읽는다. 내비게이션·제출 바·업데이트 알림이 서로를 덮지 않아야 한다.
- 실험실은 수학 무대의 기존 별도 색 체계를 유지한다. 포털 색으로 3D·도형·그래프의 의미색을 다시 칠하지 않는다.

## 보호할 기능 계약

- Worker·인증·학생 권한·실제 학생 데이터·시험지/정답/해설의 수학적 내용을 디자인 변경으로 수정하지 않는다.
- 홈의 시험 목록과 전체 시험지 화면은 서버에서 같은 학생별 배정 조회를 사용한다. 홈은 `/student-portal/home` 응답으로 먼저 그리고, 전체 시험지 화면을 열 때 `/student-portal/exams` 목록을 조회한다. 같은 날 재출제된 다른 assignment ID를 합치지 않는다.
- 레거시 OMR은 `wrong_ids`를 보내고 기록 점수와 오답 번호를 서버에서 확인한다. 예상 점수는 문항 수 기준 예상임을 표시한다. 실점수 OMR은 배점 버전과 입력 점수를 보낸다.
- 레거시 OMR은 한 번만 제출한다. 실점수 OMR의 수정·철회는 서버가 허용한 경우에 1회 제공한다. 상태 미확인·취소·대체·열람 전용은 입력을 막고 기존 열람 권한을 유지한다. 서버 응답에서 제출을 확인하지 못하면 입력을 보관하고 재시도를 안내한다.
- 동일 시험 제출 중 재진입해도 두 번째 POST를 보내지 않는다. 실패 시 선택을 보존하고 다시 제출할 수 있게 한다.
- 선생님 미리보기는 UI와 `apiPost` 양쪽에서 쓰기를 금지한다.
- async 요청은 인증 세대·resource sequence·화면 세대·draft identity를 확인한다. 이전 학생이나 이전 자료의 응답이 현재 화면/선택을 덮지 않아야 한다.
- 같은 입력 항목으로 되돌아가면 메모리의 선택을 보존한다. 로그아웃·학생 전환은 데이터를 지운다. 앱 재시작 후 초안 복원은 제공하지 않는다.
- PWA 자동 업데이트는 입력·미저장 선택·전송 중 상태를 보호한다. 앱 버전, manifest, `student-version.json`, service worker 및 정적 리소스 query를 함께 올린다.
- 플래너의 잘못된 링크·PIN 확인 화면에서는 편집 동작을 노출하지 않는다. 모바일 추가 버튼은 정상 플래너가 열린 뒤에만 표시하며, 공통 버튼 스타일이 이 기본 숨김 상태를 덮지 않아야 한다.
- 플래너는 같은 모바일/PC 레이아웃 안의 크기 변화에서 입력 DOM을 유지한다. 768px 경계를 넘나들 때에도 작성 중인 빠른 추가 제목·과목을 보존한다. 높이 변화, PC 폭 변경, 모바일 왕복 뒤 정확한 제목·과목·날짜로 한 번만 저장되는지 실제 브라우저에서 확인한다.
- 플래너의 공통 메뉴로 이동할 때 작성 중인 빠른 추가 제목이 있으면 저장하지 않고 이동할지 확인한다. 취소하면 기존 제목·과목과 현재 화면을 유지한다. 이 보호는 공통 메뉴 이동에 적용하며 브라우저 종료 뒤 초안 복원을 뜻하지 않는다.
- Archive 원본/MIXED 복습·PDF·snapshot 복원 계약은 기존 엔진을 그대로 사용한다. 원문이 없는 시험은 파일이 없는 이유를 안내하고 임의 내용을 만들지 않는다.
- 스스로 공부(2026-11-23): 제출했고 틀린 번호가 1개 이상인 시험 카드와 결과 화면에 "오답 다시 풀기" 한 단추. 틀린 번호는 서버가 `wrong_answers`에서 읽어 `wrong_ids`로 채운다(`exam_sessions`에는 그 열이 없다; 못 읽으면 `null`이라 "오답 없음"으로 보이지 않는다). 문항 카드 화면은 `apmath/student/self-study-view.js`가 `{title, questions:[{no, sourceLabel, content, choices, image, answer, solution}]}`만 받아 그린다(유사 문항 단계는 이 입력만 바꿔 쓴다). 정답·해설은 문항마다 학생이 누를 때 펼치며 잠금·순서 강제·기록·서버 쓰기가 없다. 렌더는 `archive/render-text.js`·`archive-asset-base.js`·`js/ap-table-engine.js`·`student-svg-refresh.js`와 vendored MathJax를 처음 열 때 불러 재사용한다(포털 첫 화면에는 싣지 않는다). 해설이 `[JS 기준 풀이]` 틀 문구이거나 비면 "해설 보기"를 숨긴다. 문항 하나의 그림·수식 실패는 그 카드에만 표시한다.
- 유사 문항 풀어보기(3단계, 2026-11-24): 유사 시험지가 없는 시험(만든 모의고사 등)은 틀린 문항과 같은 유형의 문항(`self-study-type.js`, 상세는 docs/agents/archive2-code.md "학생 포털: 만든 모의고사에도"), "다른 유사 문항 더 풀기"로 여러 판. 아래는 2단계(같은 번호) 설명이다.
- 유사 문항 풀어보기(2단계): 같은 카드 화면에 틀린 문항 각각의 유사 문항. 공급은 `apmath/student/self-study-similar.js`: 기출의 유사 시험지(`similar-links-v1.json`) 중 문항 수가 같은 것만, 기출 N번 ↔ 유사 N번(유사가 sourceQuestionNo/sourceQid로 원본을 밝히면 그것을 따름), 정답 없는 문항 제외, 문항당 최대 2개(유사1 먼저), 맞는 게 없으면 내지 않고 하나도 없으면 단추를 숨긴다. 기출 파일 1개와 유사 파일 1~2개만 받고 카탈로그는 받지 않는다. MIXED·문제지 만들기 출제본은 범위 밖. 시험 파일 주소는 `safeExamPath`(엔진 normalizeArchiveExamScriptPath와 같은 규칙: exams/<이름>.js, 같은 출처)를 통과해야 받아 실행한다.

## 검증 방법

정적/계약 회귀:

```sh
node --test tests/student-portal-*.test.js tests/apmath-student-teacher-preview.test.js tests/apmath-dark-mode-modals.test.js
node tools/run-tests.js
```

실제 Chromium:

```sh
NODE_PATH=/path/to/playwright/node_modules node tests/student-portal-ux-browser.cjs --output=/tmp/student-portal-ux
```

`.github/workflows/student-portal-ux-browser.yml`은 정확한 PR head와 baseline을 별도 checkout한다. 실제 제품 HTML에 합성 API 응답을 연결하며 함수 교체나 로그인 화면 숨김으로 제품 동작을 대체하지 않는다. 사진 업로드·OMR POST도 합성 API만 사용한다. 결과는 screenshot/report artifact에 남으며 원시 캡처·로그를 Git에 커밋하지 않는다.

대표 화면 폭은 360/390, 태블릿 800·1280, PC 1440이며 실험실 헤더는 320도 확인한다. 정상/빈 목록/통신 실패/늦은 응답/teacher preview/unknown·cancelled·replaced·review-only/원문 없음/legacy MIXED를 구분한다. 새 결과 화면, 번호 선택, 제출 payload, 서버 점수, 뒤로가기, 모달·사진·타이머 동작도 확인한다.

추가 `tests/student-portal-accessibility-browser.cjs`는 변경하지 않은 전체 Worker를 격리된 D1에서 실행한다. 합성 학생과 담당/비담당 교사를 만들고 실제 이름·PIN 인증, 교사 세션과 권한 검증, 모바일 기능 노출·이동, OMR·플래너·과제 흐름을 검사한다. API 성공 응답을 가짜로 만드는 검사와 구분한다. 실행에는 Playwright, esbuild, Miniflare가 필요하며 CI가 동일 버전을 설치한다. 운영 DB에 검수 데이터를 만들지 않는다.

인증이 필요한 합성 동작 검증과 실제 운영 계정 검증을 혼동하지 않는다. 운영에서는 배포 SHA, 리소스 버전/내용, 공개 로그인·하위 공개 화면을 실제 브라우저로 확인한다. 학생 데이터에 테스트 제출을 만들지 않는다.

## Claude Code / Impeccable 최종 미감 검수

최신 main에서 저장소의 Impeccable 스킬을 읽고 시작한다. 이번 화면의 기준은 **홈 카드 6개가 첫 화면에 보이는 짧은 흐름, APMS 웜 체계, 모바일에서 한눈에 읽히는 상태와 행동**이다.

검토할 부분은 360/390px의 정보 밀도·줄바꿈, 800px 카드/관계 정보 배치, 1280/1440px 여백·카드 균형, 제출 전후 버튼 위계, 클리닉/기록의 긴 목록, 플래너 다크 모드, Universe 복귀 헤더다. 스타일을 다듬더라도 위 보호 계약과 실제 검증 분모를 유지한다. 변경 후 관련 브라우저 흐름을 다시 실행하고 자신의 PR·배포 근거를 남긴다.

사용 흐름을 먼저 검증한 뒤 간격·글자 크기·터치 영역을 정리한다. 실제 완료 SHA·CI·배포 결과는 PR 및 최종 보고에서 확인하며, 이 문서는 실행하지 않은 검사에 PASS를 부여하지 않는다.

운영 허브를 브라우저 확대 상태의 340 CSS px 폭으로 확인했을 때, `AP Math 실험실` 이름의 끝 글자가 다음 줄로 내려갔다. 이 좁은 폭의 헤더 줄바꿈을 다듬고, 실험실 수업 모드·테마 아이콘은 실제 터치 환경에서 확장된 터치 영역까지 확인한다. 기존 board/paper 테마와 수학 무대의 의미색은 유지한다.

GPT의 구현·검수·운영 반영을 완료한 뒤 Claude Code가 독립적으로 최종 미감을 검수한다. 후속 미감 검토를 기다리며 기능 수정이나 운영 검증을 미루지 않는다.
