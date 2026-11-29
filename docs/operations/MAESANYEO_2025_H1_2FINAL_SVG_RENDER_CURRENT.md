# 2025 매산여고 고1 2학기 기말 — SVG 재렌더·검수 완료

대상은 기출과 유사1·2·3의 기존 플랜 66개(문제 9개, 해설 57개)다. 플랜 재설계 PR #3576의 후속 자산 게시이며, 자산 커밋은 `7dc97bd59c`다. 렌더한 엔진 체크아웃은 `73f4322b26`이고 공식 `production/render-plan.mjs`와 잠금 의존성·한글 글꼴 및 실제 Chrome 157을 사용했다.

| 시험지 | SVG | 최종 렌더 | PNG 전수 검수 |
| --- | ---: | --- | --- |
| 기출 | 14 | ARCHIVE_BOUND | PASS |
| 유사1 | 17 | ARCHIVE_BOUND | PASS |
| 유사2 | 17 | ARCHIVE_BOUND | PASS |
| 유사3 | 18 | ARCHIVE_BOUND | PASS |

## 반영 내용

- 기출·유사1·유사2 q14는 두 함수의 전체 개형을 보여 주고 문제의 제한 구간만 굵게 강조했다. 교점, 정의역 시작점과 점근선의 실제 위치를 대조했다. 유사3 q14는 원문에 정의된 두 조각의 열린·닫힌 경계와 두 교점을 보존했다.
- 중복 눈금과 자동 시작점 좌표가 명시 좌표와 충돌하던 부분을 정리했다. 핵심 좌표·열린 점·닫힌 점은 유지했다. q13의 내부 곡선 ID 대신 수학적 함수 이름을 사용했다.
- 유사2 q18의 잘못된 직선 라벨을 `y=-x+6`으로 고쳤다. 영역 안에 대응 선분을 배치하고 두 선분의 동일한 이동과 길이를 독립 계산했다. 임의로 택한 보조점의 긴 좌표 대신 점 이름과 핵심 길이를 표시한다.
- 기출·유사3 q19의 두 조각이 이어지는 곳에는 포함되는 점을 명시해 열린 구멍처럼 보이지 않도록 했다. 유사1의 제외 후보와 유사3 q23의 제외점은 열린 원으로 유지했다.
- SVG는 새 파일명에 최종 SHA 앞 8자리를 넣고 JS의 `image`·`solutionImage` 참조만 바꿨다. 4세트 92문항의 나머지 모든 필드를 전후 대조했으며 발문·보기·정답·해설·메타 변경은 없다. 기존 메타·4칸·검수 영수증은 유지한다.

## 검증과 제외 범위

- 최종 plan SHA와 렌더 기록 결속: 66/66, 재렌더 대기 0.
- 공식 full lint: 66 OK / 0 FAIL / 0 SKIP.
- 공식 실제 브라우저 렌더: 66 ARCHIVE_BOUND / 0 FAILED.
- 원문 식·대응·좌표·경계의 독립 SymPy 대조: 66 PASS.
- 최종 PNG 전수 검수: 66 PASS. 첫 전수 확인에서 찾은 접합점 2개는 재렌더 후 개별 PNG를 다시 열어 확인했다. 검수자는 Codex/root이며 별도 하위 모델을 사용하지 않았다.
- 학생용 SVG 언어·접근성 검사: 66 PASS.
- 연결된 최종 자산 SHA와 보호 필드 대조: 66 자산 / 4 JS / 92문항 PASS.
- 관련 회귀 테스트: `archive-student-svg-refresh.test.mjs`, `archive-question-image-map-regression.test.js`, 6 PASS / 0 FAIL / 0 SKIP.
- `git diff --check`: PASS.
- 별도 학생 화면·A4 수동 시각 검수: **NOT_RUN_USER_DIRECTED**. 사용자가 이번 범위에서 제외했다. 렌더러에 내장된 자동 브라우저 측정·캡처와 구분한다.
- main 병합, CI, R2 복사와 학생 배포 상태는 PR 기록에서 별도로 확인한다. 로컬 SVG 검수 통과가 배포 완료를 뜻하지 않는다.

## 증거 보관

[Drive 증거 ZIP](https://drive.google.com/file/d/1ZFt1lM8HFBTCLbmD6TsBRdjbjwVB4vKc/view)에 원시 렌더 기록, 최종 plan/SVG/PNG SHA, 문항별 수학 대조·전수 판정표와 캡처를 보관했다. Git에는 원시 로그·PNG를 넣지 않는다.

- Drive ID: `1ZFt1lM8HFBTCLbmD6TsBRdjbjwVB4vKc`
- 부모: `1rCUfGWKyTTVktV7HzEyYhF0p4lZmo9E4` (AP------ Evidence Vault)
- 파일명: `maesan-svg-render-20261129.zip`, MIME: `application/zip`
- 크기: 9,678,240 bytes, 718개 증거 파일
- SHA-256: `4e7b3fcbcc3a35f1e9b7b5093a39db695a82a9a4ad788e7f3b13e0d8c9c2f9a7`
- 업로드 후 ID·부모·이름·MIME·크기를 readback했고, 전체 파일을 재다운로드해 SHA-256 일치를 확인했다.

미해결 SVG: 0. 이 범위의 후속 렌더 작업은 없다.
