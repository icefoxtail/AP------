# 중3 1학기 기말 유사 — 신흥중·이수중 SVG plan 렌더 후속 검증 (2026-11-30)

## 범위와 판정 경계

- 선행 근거: [PR #3778](https://github.com/icefoxtail/AP------/pull/3778)에서 병합한 공식 plan 8개와 `m3-1final-20-shinheung-isu-svg-plan-audit-20261130.md`의 **48문항·96축 독립 감사 및 수학 검산**을 승계한다. 당시 `ENV_BLOCKED` / `NOT_RUN`은 당시 시점의 참된 기록이며, 이 문서는 그 뒤의 **별도 실제 실행**을 기록한다.
- 확인 시점 `origin/main`: `4cc39cde1f236765170396ea49f529dfc7882c0d`. 대상 원본 시험 JS·원본 문제 SVG·레거시 `_plans`·공용 엔진·런타임·Windows 큐는 바꾸지 않는다. PR에는 **기존 plan JSON 4개 수정과 본 감사서 1개**만 포함한다.
- 판정 층위는 구별한다. `lint`는 정적·수식 검사, `render`는 실제 Chromium에서 생성·측정, `SVG/PNG 대조`는 생성물 시각 검토, `학생 화면`은 **임시 바인딩한 로컬 Archive 해설 프리뷰**의 PC·390px 휴대폰, `A4`는 그 프리뷰를 실제 PDF로 출력한 확인이다. 새 SVG 파일을 상시 학생 서비스의 JS `image/solutionImage`에 게시하는 작업은 **하지 않았으므로 운영 배포/출고는 NOT_RUN**이다.

## 정상 렌더 환경 확보

1. 선행 실행 실패의 원인은 `/opt/google/chrome/chrome` 실행 파일 부재였다. 작업 공간에 npm의 정식 `@sparticuz/chromium@158.0.0` 패키지를 일반 설치(`--no-save --ignore-scripts --no-package-lock`)하여 해당 패키지가 제공하는 Chromium을 정상 압축 해제했다. Playwright `chromium.launch({executablePath:'/tmp/chromium'})` 자체를 실행해 확인했다. `GEOMETRY_BROWSER_EXECUTABLE=/tmp/chromium`으로 **저장소 공식 브라우저 오버라이드**를 사용했다. 엔진 파일·검증 기준·시스템 Chrome 경로는 고치지 않았다.
2. 소스에서 제공하는 Archive의 MathJax·폰트·CSS·JS·자산을 작업용 sparse checkout에 복원했다. 정식 `question-metadata-format.mjs assemble`로 로컬 메타를 조립하고 `build-archive2-catalog-shards.mjs --write`로 공식 로컬 catalog(13 shard, 44,807건/2,236시험지)를 생성했다. 산출물·브라우저 설치는 모두 무시되는 임시 디렉터리이며 저장소 변경에 포함하지 않았다.
3. 독립 Archive 진입 검사에서 24문항/6쪽, 로컬 MathJax, `RENDER_READY`, 필수 리소스 404 없음, 페이지 오류 없음까지 확인했다. 각 plan은 `production/render-plan.mjs --item … --plan … --out …`을 실제 실행했으며, 원래 실패했던 캔버스/표기 문제도 공식 재렌더로 판정했다.

## 최종 결과 — 8개 전수

공식 `ops/claude-batch/plan-lint.cjs`를 **실제 파일 8개를 명시**해 `--shallow`와 full로 다시 실행: 각 **8 OK / 0 FAIL / 0 SKIP**. 폴더 스캔은 파일명이 `qXX-*.plan.json`인 본 자료를 자동 수집하지 않으므로, 파일 글롭 전개 결과 8개를 인자로 전달했다.

| 시험·문항·축 | 공식 렌더 | 생성 SVG SHA-256 앞 16자리 | 실제 원본/설명·PNG 대조 | 로컬 PC·390px / A4 |
| --- | --- | --- | --- | --- |
| 신흥 q04 P | `ARCHIVE_BOUND` | `cf4ddfc7cd64fb04` | 원본의 중심 `1`, 좌 Q·우 P·모눈의 대각선/원호 보임. **P/Q 값은 숨김** | PASS / 6쪽 A4 |
| 신흥 q21 P | `ARCHIVE_BOUND` | `5444a62a245bee99` | 기존 사다리꼴 상·하 밑변 `√12∓2`, 높이 `√6` 길이·위치 확인 | PASS / 6쪽 A4 |
| 이수 q06 P | `ARCHIVE_BOUND` | `a2e1d7cc1d4761a7` | 기존 정사각형 A=2, B=3, P/Q 바깥 원호·교차 대각선 확인. 정답 수 미표시 | PASS / 6쪽 A4 |
| 이수 q11 P | `ARCHIVE_BOUND` | `4f368c79725c62c5` | 기존 ㄱ자 `(가)`와 동면적 직사각형 `(나)`, `x/y`와 영역 구분 확인. 원본의 주황 채움을 **중성 회색**으로 치환한 차이는 아래 기록 | PASS / 6쪽 A4 |
| 이수 q12 P | `ARCHIVE_BOUND` | `b1d471c3d22d9281` | 기존 큰 x×x, 가는 x×1, 작은 1×1 타일, `1개/?개/24개` 확인. 정답 `10` 미노출 | PASS / 6쪽 A4 |
| 이수 q12 S | `ARCHIVE_BOUND` | `ca58441905db026f` | 원본 문제도 아닌 **신규 해설 도해**. `x²,4x,6x,24` 4구획과 `x+4`,`x+6` 구성은 원문 해설의 `4·6=24,4+6=10`과 맞음 | PASS / 6쪽 A4 |
| 이수 q14 P | `ARCHIVE_BOUND` | `7c2793f25ec5baad` | 기존 직사각형·가로 `3a+1`만 보이며 세로(답) 미노출 | PASS / 6쪽 A4 |
| 이수 q19 S | `ARCHIVE_BOUND` | `282322476bffd161` | 원본 문제 그림은 없음. **신규 해설 전개도** 2cm 절단·접는 점선·`(y+2)`,`(y−4)`는 `2(y−4)(y+2)=110`, `y=9` 검산과 일치 | PASS / 6쪽 A4 |

- 위 SHA는 **각 렌더의 실제 `figure-solution.svg` 바이트**를 해시한 값이다. 8개 모두 공식 `capture.checks`의 `network/assetResponse/bankResponse/naturalSize/displayScale/layout`이 `PASS`; `capture.layout.status=PASS`, `capture.phone.status=PASS`, 휴대폰 검사 폭 390px, 외부 요청/필수 리소스 누락/페이지 오류 0이었다.
- 생성 SVG에 대응하는 공식 이미지 PNG·Archive 문항 문맥 PNG를 각각 열어 내용·표식·정답 노출 여부를 대조했다. **원본 문제 SVG 6장**과도 모양·발문 조건·숫자·치수 표기를 대조했다. 신흥 q04의 초기 렌더에서 빠진 중심 숫자, 이수 q12의 겹치던 `1`, 이수 q19 치수선의 배치를 바로잡았다. 이수 q11은 아래 기술한 색조 차이를 문항 판독에 지장이 없는 의도적 차이로 확인했다.
- 실제 Archive `engine.html?mode=sol&qpp=4`의 **임시 JS 후보 바인딩**으로 PC 1440px 및 390px 뷰를 읽었다. 8개 모두 24문항/6 `.page`, 대상 SVG `complete && naturalWidth>0`, local `RENDER_READY`, 오류/404 0. 공식 휴대폰 캡처 및 문맥 PNG도 남겼다. `mode=exam`의 **신규 자산 운영 연결**까지 검증했다는 뜻은 아니다.
- 실제 headless Chromium `page.pdf({format:'A4', printBackground:true, preferCSSPageSize:true})`를 각 8개 후보에 실행하고 `pdfinfo`로 **8/8 A4 594.96×841.92pt, 모두 정확히 6쪽** 확인했다. 해당 문항이 포함된 PDF 쪽도 PNG로 펼쳐 문항·그림·상하 경계/다음 문항을 검사했다. 11번의 과도한 600px 캔버스 시안은 실제 A4 **7쪽**으로 밀렸으므로 폐기하고 원래 400px 높이로 다시 렌더하여 **6쪽**으로 복구했다. 해설 SVG의 A4 기본 단폭은 현재 가이드의 **80%**이며, 과거 감사서의 60% 표기는 구판 정보다.

## 필요한 plan 수정만 적용

| 공식 plan | 수정과 필요성 |
| --- | --- |
| 신흥 q04 P | 점 `A`의 값 `1`만 `showValue:true`: 원본 중심 눈금 복원, P/Q 정답은 계속 숨김 |
| 이수 q11 P | `(나)` 영역 `WARM → MEDIUM`: 문제 인쇄 흑백 변환이 두 번째 유채색 채움에 해칭 `<pattern>`을 생성하며, 이 패턴 속 이름 없는 선이 검증기의 `GEOMETRY_VIEWPORT_CLIPPING`에 걸렸다. 엔진/검사기를 수정하지 않고 두 영역의 **그레이스케일 시각 구분**을 보존했다. **원본의 주황색을 정확히 유지하는 색상 일치는 아님** |
| 이수 q12 P | `tallOne` 라벨을 `(7.5,-0.55) → (7.5,0.8)`로 가는 타일 내부에 배치. 원래 700×350 캔버스를 유지하고 원본에 맞는 `1` 위치와 아래 `?개`와의 간격 회복 |
| 이수 q19 S | `dCut.side: ABOVE → BELOW`, `dHeight.side: RIGHT → LEFT`로 치수선 간섭 해소. 원래 680×440 크기를 유지. 공식 러너는 `dHeight`에 지원되는 `ROOM_MARGIN`(dimensionOffsetPx=60) 자동 확보 후 최종 `ARCHIVE_BOUND`를 반환했고, 최종 SVG/PNG/A4에 치수 라벨 보임 |

## 경계·미실행 항목

- 이 후속 작업은 **plan-only** 검증과 그 시안의 학생용 Archive 해설 화면·A4 확인을 마친 것이다. 실제 운영 `questionBank`의 신규 이미지 참조 교체/배포, `capture.publication`, `qualification`, `productionAuthorized` 승인은 **NOT_RUN / false**다. 8개 `ARCHIVE_BOUND`가 상시 배포 허가를 뜻하지 않는다. 학생 서비스에 **신규 자산이 게시됐다**고 기록하거나 큐를 체크하지 않는다.
- 렌더 SVG·문맥 PNG·A4 PDF는 재현 가능한 로컬 `.tmp/render-resume-*`, `.tmp/archive/pilot-capture-*`, `.tmp/a4-verification` 경로의 작업 증거이며 **PR에 자산으로 추가하지 않았다**. 재실행 시 공식 `render-plan.mjs`와 로컬 Chromium, 공식 Archive 메타/카탈로그 빌드를 같은 방식으로 사용한다.
- 선행 왕의중 #3766 / 팔마중 #3768 재작업·연향중 q20 임의 복원·원본 JS/SVG/레거시/공용 엔진 수정·Windows 큐 접근은 모두 하지 않았다. 후속 PR의 Git 보호 검사·병합·원격 파일별 읽기 검증은 실제 처리 후 PR 기록으로 별도 확인한다.
