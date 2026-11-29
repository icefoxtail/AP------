# 학생 사이트 배포 관문 (archive-pages-release.yml "Pages release gate") 검사표

작성 2026-11-29, 브랜치 `claude/release-gate-advisory`. 원칙: 막는 것은 실제 결함(사이트가 안 만들어짐·안 열림·깨진 화면)뿐, 나머지는 경고+OPEN.

## 실패 집계 근거

- 14일(11-15 00:17Z ~ 11-29) 실행 952회: success 478 / failure 241 / cancelled 231 / 진행 2. (`gh run list --created '>=2026-11-15'`)
- 최신 실패 30건(11-26 23:54Z ~ 11-29 10:35Z)의 `--log-failed` 관문 줄 집계(전수 아님, 표본):
  - `archive2_runtime` 18건(그중 2건은 image_order와 동시), `image_order` 13건, 그 밖 0건.
  - 11-29 실패 15건은 전부 `archive2_runtime` 단독 → #3621(벽시계 한도 제거) 이전 실행.
  - `image_order` 실패는 모두 "R2의 같은 키에 옛 바이트가 있음(byte length mismatch)" 또는 미복사. 학생에겐 새 그림 대신 옛 그림이 보이는 상태.
- 그보다 오래된 실패 표본(아래 "오래된 표본" 절)은 7건 간격으로 추가 집계.
- `chrome_geumdang`, `chrome_qid9_student`: 표본에서 실패 0건. 그래도 내린 이유는 "한 캠페인 증인 검사 하나가 깨지면 학생 사이트 갱신 전체가 멈추는 구조" 자체(고정 198행·22문항×9·특정 UID·특정 한글 문구).

## 13개 필수 검사

| id | 무엇을 보나 | 실패 시 학생이 겪는 문제 | 벽시계·고정값·캠페인 의존 | 14일 실패(표본 30) | 권고로 내려도 되나 (의견) |
| --- | --- | --- | --- | --- | --- |
| registered | 등록기 결과가 현재 main 스냅숏과 맞는지(`archive-registration-writer --check`) | 옛 자료(등록 안 된 자료가 나감) | 없음 | 0 | 아니오. 등록 증거 없이 배포하면 자료가 어긋남. 필수 유지 |
| package_shards | 등록 카탈로그에서 패키지 조각 생성 | 사이트가 안 만들어짐 | 없음 | 0 | 아니오. 실제 결함 |
| identity | 라이브 영수증과 패키지·외부 의존 내용 비교(no-op 판정) | 없음(판정 실패 시 검사만 다시 돎) | GitHub API 응답 | 0 | 아니오. 크래시도 needed=true로 안전하게 떨어지고, 진짜 실패만 막음 |
| selection_tests | node 테스트 4개(생성 SVG 네임스페이스, main-source 소비자 동기화, 생성은행 등록, 생성 모의 선택) | 깨진 화면 가능(생성문항 조회·선택) | 일부 테스트가 워크플로 글자·자료 구조를 고정 | 0 | 보류. 지금은 필수 유지, 다만 테스트 안의 글자 고정이 깨지면 바로 권고 후보 |
| ~~chrome_geumdang~~ | 금당25 2기말 생성문항 198행·Q02-C2 검색·미리보기·인쇄 (실제 Chrome) | 없음(그 캠페인 문항 한 묶음의 증인) | 고정 198행, 22문항×9, 특정 UID·한글 문구, 대기 15초 | 0 | **이번에 권고로 내림** |
| ~~chrome_qid9_student~~ | QID9 가져온 루트 3개(0/1/2)의 표본 문항 조회·선택·시험지·정답·해설 (실제 Chrome, 3회) | 없음~깨진 화면 일부(해당 표본 문항) | `QID9_SAMPLE_QID=17/23` 고정 표본, 루트 목록 순서 의존 | 0 | **이번에 권고로 내림** |
| mock_qa | 팔마 생성 모의고사 선택→미리보기→인쇄→정답→해설 전 흐름 (실제 Chrome) | 깨진 화면(모의고사 만들기) | `SOURCE_SHA` 고정, `SOURCE_COUNT=23` 고정(10-10 팔마 캠페인), step 5분 한도 | 0 (오래된 표본 3, 1건은 5분 초과) | 예(다음 후보). 흐름 자체는 학생 기능이지만 기준이 한 캠페인 고정값. 고정값을 성질 검사로 바꾸면 필수로 남겨도 됨 |
| archive2_runtime | Archive 2.0 런타임 계약(`check-archive2-runtime --registered`) | 깨진 화면 가능(검색·출력·저장) | 벽시계 한도는 #3621로 제거, 그 밖 시간 의존은 미확인 | 18 | 보류. 최다 차단원. #3621 이후 실행에서 계속 실패하면 원인별로 나눠 결함만 필수로 |
| pages_build | 학생 Pages 파일 묶음 생성(1GB 상한) | 사이트가 안 만들어짐 | 상한 1,000,000,000바이트(Pages 실제 한도) | 0 | 아니오. 실제 결함 |
| staged_site_chrome | 만들어진 `_site`를 실제 Chrome으로 열어 첫 화면·아카이브 출력 확인 | 사이트가 안 열림 | 없음(브라우저 대기만) | 0 | 아니오. "열리는가"의 유일한 증거 |
| worker_order | Worker 번들 파일이 바뀐 배포는 APMS Worker 배포 성공을 기다림(최대 14분 폴링) | 깨진 화면(옛 Worker가 새 행을 못 읽음) | 벽시계 14분 폴링 | 0 (오래된 표본 1) | 아니오. 순서가 깨지면 실제 결함. 다만 14분 초과는 "기다리다 끝남"이라 재실행 안내가 중요 |
| image_order | 이번 범위의 그림이 R2에 같은 바이트로 올라갔는지(최대 14분 폴링) | 미복사(404)=깨진 그림, 바이트 불일치=옛 그림 | 벽시계 14분 폴링, `r2-archive-assets-copy.yml`과 얽힘 | 13 | 부분 의견: 404(그림 없음)는 필수, "옛 바이트가 있음"은 권고가 맞아 보임. 단 `tools/ci/archive-pages-image-r2-gate.mjs`·`r2-archive-assets-copy.yml`은 이번 범위 밖이라 표에만 적음 |
| snapshot_guard | 모든 검사 뒤 작업 트리가 등록 SHA 그대로인지 | 옛/섞인 자료(검사 중 바뀐 트리가 나감) | 없음 | 0 | 아니오. 실제 결함 |

권고 1개(기존): `chrome_generated_bank` — 그대로.

## 이번 변경

- 필수에서 `chrome_geumdang`, `chrome_qid9_student` 제거 → `--advisory chrome_generated_bank,chrome_geumdang,chrome_qid9_student`. `skip_ok`에서도 둘 제거(권고는 skipped를 원래 통과로 봄).
- 관문 스크립트: 권고 실패를 `WARN advisory <id>` 줄 + `OPEN advisory <id>: outcome=...; deploy continued, see the step log with id <id> ...` 줄로 로그·증거 파일(context.txt)·실행 요약(별도 "OPEN advisory warnings" 절)에 남기고, `::warning title=Advisory verification failed (deploy continues)::step <id> ...` 주석을 냄. 종료 코드는 필수 실패만 1.
- 테스트: 필수 목록 13개 글자 고정(`deepEqual`) → "등록·패키지·identity·빌드·사이트 열림·스냅숏은 필수", "권고 id는 실제 단계이고 필수와 겹치지 않음", "skip_ok는 필수의 부분집합" 구조 단언. CLI 권고 실패 → 종료 0 + 경고/OPEN/요약 단언 추가.

## 오래된 표본

11-15 ~ 11-26 실패 211건 중 7건 간격 30건(`fail-lines-older.txt`, `D:\AI_WS\tmp\main-green\release-gate\`):
- `archive2_runtime` 24, `image_order` 4, `mock_qa` 3(그중 1건 11-22 "5분 step timeout" = 벽시계), `worker_order` 1, 관문 전 `release_receipt` "built package does not match the probed registered identity" 1.
- `chrome_geumdang`·`chrome_qid9_student` 0.
- 합계(표본 60): archive2_runtime 42, image_order 17, mock_qa 3, worker_order 1, 나머지 필수 0.
- 결론: 실제로 배포를 막아 온 것은 `archive2_runtime`(벽시계 한도, #3621로 제거)과 `image_order`(R2 복사 지연·옛 바이트). 이번에 내린 두 검사는 막은 기록이 없고 "막을 수 있는 구조"만 없앤 것. 다음 한 걸음은 `mock_qa` 고정값(SOURCE_SHA·SOURCE_COUNT) 제거와 image_order의 "옛 바이트" 경고화(범위 밖 파일이라 별도 승인 필요).
- 주의: 옛 로그 grep에 보이는 `::error::Pages workflow version differs ...`는 로그에 찍힌 스크립트 본문 글자이고 실제 오류가 아님.
