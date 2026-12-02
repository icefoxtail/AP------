# 2026 삼산중 중3 2학기 기말 — Stage5 SVG 렌더·검수 증거

- 기준: 기존 Draft PR #4098 / 브랜치 `work/samsan-m3-2final-stage1-20261201`, 착수 HEAD `b7259a49aefe13a6a03a3b3c478cdeb565d4a15d`.
- 원본: Library 원본 `S28BW-826120114390_0008.webp` ~ `_0012.webp` 실제 열람(5/5). 기존 `SVG_PLAN_ONLY_AUDIT.md`의 P/S 48축 판정과 13개 해설 Plan의 대상 번호를 유지한다.
- 검사 환경: 공식 `production/render-plan.mjs`, `ops/claude-batch/plan-lint.cjs`, Python SymPy 1.14, 핀된 엔진 JS/폰트, headless Chromium 158.0.8127.0. 원격 CDN 브라우저 다운로드 403으로 실패했으므로 npm 배포 브라우저 바이너리로 실행. 공용 엔진 변경 없음.
- **최종 제출 Plan 13건 모두** 공식 shallow lint 13/13 PASS, full lint 13/13 PASS. 이는 렌더·수학적 R1/R2·시각 PASS의 대체가 아니다.
- 실제 공식 렌더 `ARCHIVE_BOUND` 7/13. **완료·게시 판정은 아님**. 나머지 6/13은 각 단계 실패를 그대로 남긴다. `solutionImage` 연결 0/13, 실제 학생 공개 0/13.

## 문항별 분리 판정

| S축 | shallow / full lint | 엔진 렌더 | 좌표·자료 모델 | 레이블 / 수식 시각 | 원본·해설 그림 실물 | JS 연결 |
|---:|---|---|---|---|---|---|
| 1 | PASS / PASS | PASS `ARCHIVE_BOUND` | PASS (엔진) | PASS (캡처) | PASS (원주각 60°→중심각 120°) | NOT_RUN |
| 2 | PASS / PASS | FAIL `LAYOUT_INVENTORY_INCOMPLETE` | PASS (정적 엔진 모델) | FAIL (각 120°·10°·110° 등 배치) | NOT_RUN | NOT_RUN |
| 3 | PASS / PASS | PASS `ARCHIVE_BOUND` | PASS (원자료 8개·중앙값 5) | PASS (축 생략 표식·중앙값) | PASS (85 이상치 분리, 원본 보기 ②) | NOT_RUN |
| 5 | PASS / PASS | PASS `ARCHIVE_BOUND` | PASS (엔진) | PASS (70° 및 같은 길이) | PASS (접선-현 각과 이등변 밑각) | NOT_RUN |
| 6 | PASS / PASS | FAIL `TARGET_SVG_LOAD_FAIL` | PASS (정적 엔진 모델) | NOT_RUN (최종 캡처 실패) | NOT_RUN | NOT_RUN |
| 7 | PASS / PASS | FAIL `LAYOUT_INVENTORY_INCOMPLETE` | PASS (정적 엔진 모델) | FAIL (중심 P·50° 표기) | NOT_RUN | NOT_RUN |
| 8 | PASS / PASS | FAIL `TARGET_SVG_LOAD_FAIL` | PASS (정적 엔진 모델) | NOT_RUN (모바일 이미지 로드) | NOT_RUN | NOT_RUN |
| 17 | PASS / PASS | FAIL `LAYOUT_INVENTORY_INCOMPLETE` | PASS (정적 엔진 모델) | FAIL (BC/CD 길이 표기) | NOT_RUN | NOT_RUN |
| 18 | PASS / PASS | PASS `ARCHIVE_BOUND` | PASS (엔진) | PASS (6, 8, 5√2·보조점) | PASS (AC와 수선/중점, C는 BD를 사이에 두고 A 반대편) | NOT_RUN |
| 20 | PASS / PASS | PASS `ARCHIVE_BOUND` | PASS (10개 점) | PASS (점 라벨·대각선) | PASS (9점 이상 점 3개 강조) | NOT_RUN |
| 21 | PASS / PASS | PASS `ARCHIVE_BOUND` | PASS (정구각형) | PASS (80° 호·40° 원주각) | PASS (C를 피한 AH 호 두 칸) | NOT_RUN |
| 22 | PASS / PASS | FAIL `LAYOUT_INVENTORY_INCOMPLETE` | PASS (정적 엔진 모델) | FAIL (25°/호 AD 50° 배치) | NOT_RUN | NOT_RUN |
| 24 | PASS / PASS | PASS `ARCHIVE_BOUND` | PASS (원래 7점+복원 3점) | PASS (복원점 청색 분리) | PASS (찢긴 문제 PNG 불변, 대각선 y=x) | NOT_RUN |

- 표의 좌표·자료 모델 PASS는 **해당 엔진 단계의 정적 검증**만 의미한다. 별도 블라인드 독립 R1/R2, Cindy 별도 승인, 학생 390px/A4 수동 최종 출고 승인은 모두 **NOT_RUN**. 최종 연결과 정식 게시 전에 다시 검증할 것.
- 실패 건의 시각 관측은 완료되지 않았으므로 FAIL로 추정하지 않고 NOT_RUN으로 구분한다. 엔진이 돌려준 실제 레이블 배치 실패만 레이블 FAIL.

## 렌더 실패와 제한된 수리 시도

1. q2: 각도 라벨 4곳 미해결 → 캔버스 확대/LEADER 재시도 후 3곳 잔존. 완성되지 않은 임시 배치 변경은 롤백해 기존 좌표·도형 Plan 보존. `LAYOUT_INVENTORY_INCOMPLETE`.
2. q6: `radius2` CURVE 치수선이 sAB와 충돌하여 `DIMENSION_CROSSES_STROKE`. 원본 값·도형은 유지하고 RIGHT/INLINE 치수로 바꿔 이 단계는 해소되었으나, 공식 데스크톱 캡처에서 `TARGET_SVG_LOAD_FAIL`·`ACTUAL_LOADED_ASSET_SHA_MISMATCH`로 실패(단독 재현). **HOLD**, 픽셀 PASS 없음.
3. q7: 중심각 50° 라벨 및 중심 P 이름이 겹침. 캔버스 확대/LEADER 시도에도 두 라벨 잔존, 미완성 변경 롤백. `LAYOUT_INVENTORY_INCOMPLETE`.
4. q8: 모바일 390px에서 `TARGET_SVG_LOAD_FAIL` 및 실제 로드 자산 SHA 불일치. 배치 2회와 단독 1회 모두 같은 종류 실패. **HOLD**.
5. q17: 원래 길이 표시 `\\sqrt{3}`는 공식 수식 파서가 `UNRESOLVED_EXPRESSION`으로 거절. 동일한 값 `√3`으로 교정해 full lint PASS. 이후 BC·CD 치수 레이블 자리가 없어 `LAYOUT_INVENTORY_INCOMPLETE`; 확대/side/INLINE 재시도에서는 도리어 치수선 교차가 발생해 되돌림. **HOLD**.
6. q18: `5\\sqrt{2}` 표기를 `5√2`로 최소 교정. full lint와 실제 `ARCHIVE_BOUND` 확인.
7. q22: 각/호 라벨 미해결. 확대/LEADER 시도 후에도 실패하여 임시 변경 롤백. **HOLD**.

q3: 원본 1쪽의 보기 ②는 단위 없는 수치자료인데 Plan 축에 '맞힌 단어 수'라는 다른 문항 단위가 들어간 실제 결함 발견. 축을 '자료의 값'으로 정정하고 다시 `ARCHIVE_BOUND`/스크린샷 직접 확인.

q14 문제 PNG: 원본 3쪽 `_0010.webp`의 지정 영역 `620×210+100+711`을 픽셀 그대로 잘라 교체. 오른쪽 마지막 `(학생)` 표기가 더는 잘리지 않으며 `compare -metric AE` 결과 **0픽셀 차이**. 점 15개·평균선·수치를 임의 수정하지 않음.

q24 문제 PNG: **불변**. 찢어진 부분을 채우거나 복원점 (80,100), (90,90), (100,90)을 문제에 추가하지 않았음. 해당 좌표들은 해설 전용 `q24-solution.plan.json`과 그 임시 렌더에만 청색 구별로 표시됨.

## 성공 렌더의 출력 바이트 증거

| 문항 | 최종 엔진 SVG SHA-256 | 화면 캡처 PNG SHA-256 |
|---:|---|---|
| 1 | `a86fd7b5ae6d89748c6a1e82cb4d0caa6bcb322fd7a3e69bce589bf78290f107` | `8b297d583f73553835e775225f59b7e0dde01976c5ce4d15b0b65cee5e89a0ce` |
| 3 (축 교정 후) | `3255f478b38e15cb3ed4f98656c3c0d71f0eb1df3ec54295fdd0ffbb8e3addfd` | `9046b4bce9d6beb744422ad3b6a3a5e7ff6c6291167892f8a796e04c59bcb323` |
| 5 | `25aebce2cf19145050440e595c0c2eb8e206cc8310ca4b84665d03ab1ec1c482` | `4d5529208f00465a76f1ee27abf986619b4909030a0264db28ecc366d2803c42` |
| 18 | `ff7f22e93770c4b7cde8364e182e4d00392889f34f51c2cc5a7d924de0666171` | `957203680b38c6d9e53ac939993478bc123bc0fdb5dc35bf5b49acc2c8f3f75e` |
| 20 | `e56fc0c46fdcaed2b13f47b1dff2db6fc0a155e2e38fe25b60db5d3a86be6abf` | `0e5a6466e3eb7421ae976942d8940fd2f7ba2afad9704d32cf4d1d69cddea9e4` |
| 21 | `85aafdfbbfc4eafc38a0402c0684ff9d4af04148c582c19ee9f0bd683bb0f4cb` | `cbde8974a78c9519e7ba820f803ec10b38bb8af10dd6009f5f5cf155d811fba5` |
| 24 | `08dd434a04812283bd7fc0ee0c4f9c3007ff0d15d2a7fcab7ac61bb146e1e0e4` | `b80c7bf9cd0b1d6234637bbaab4a64568d7da2cae5f54698e9af5271d0ccf207` |

7개 SVG와 캡처는 **로컬 엔진 임시 산출물**이다. 정식 자산 폴더 및 JS로 연결·게시하지 않았으며, Git 저장 산출물로 간주하지 않는다.

## 4-slot·메타 선행 및 게시 보류

- 공식 `auto-register-merged-source.mjs --plan` 실제 실행: `status: DISABLED, processed: 0`. 활성 등록기가 아니므로 dry-run 성공/UID-Consumer 연동 PASS가 아님. **공식 메타 등록 및 Search 결속 NOT_RUN**.
- 공식 `tools/4slot/import-4slot.cjs --from-ref HEAD --only ... --dry-run` 실제 실행: `NO_OUT_FILE`, `imported: []`. 이미 있는 compact의 JSON 유무와 별개로 해당 importer가 요구하는 작성 증거 소스가 없으므로 **4-slot 공식 수입 NOT_RUN**.
- 기존 미해결 그대로: q3 ACTIVE TPL 신규 승인, q18 중2 유형·중3 시험의 적합한 TPL 재연결, q6/q7/q21 RPM crosswalk↔TPL 차이, RPM_ONLY 15개, 공식 UID→등록 메타→Consumer/Search 24문항. 이번 작업에서 공식 등록 데이터/엔진 수정 없음.
- 블라인드 독립 R1/R2 승인, 전 계획 학생 화면 최종 QA, 공식 접근성 게시 게이트, PR CI, JS `solutionImage` 연결 **NOT_RUN**. **Draft 유지**, main 병합 금지.

## 후속 HOLD 기준

- q2/q7/q17/q22: 라벨 기하 공간 재설계·공식 엔진 기준 실렌더 재시도. 설명 정보 누락 금지.
- q6/q8: 캡처 단계 로드 이미지/바이트 SHA 불일치 원인 분리, 공유 엔진 개정은 별도 승인. 문제 PNG는 그대로 둔다.
- q3/q18 Plan의 교정은 문제 조건이나 JS 정답·해설 수치를 바꾸지 않았다. SVG 계획의 수학적 전제 변경 없음.
- 원본 5쪽·본 장부·기존 48축 감사 장부를 함께 검토한 뒤 성공 Plan도 독립 R1/R2 및 최종 학생 화면 승인 없이는 `solutionImage`를 쓰지 않는다.
