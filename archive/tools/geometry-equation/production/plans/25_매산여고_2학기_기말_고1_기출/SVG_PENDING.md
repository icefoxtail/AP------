# 2025 매산여고 고1 2학기 기말 — 해설 SVG R2 후속

- 검수 목적: 5등급 학생도 읽을 수 있도록 영문 그래프 라벨을 수학 기호·한글 의미로 바꾸고, 18번의 평행이동 단면을 추가한다.
- 현재 상태: **SVG_TO_CREATE / NOT_RUN** (해설 보조 그림 8개). 기존 학생용 `solutionImage`는 변경하지 않았다. JS 해설은 그림 교체 없이도 풀이가 완결된다.
- 공식 `plan-lint.cjs` **shallow 14/14 OK, full 14/14 OK** (해당 시험지의 문제·해설 전체 플랜).
- 실제 렌더 재시도: `q11-solution.plan.json` → **FAILED**, stage=`measure`, code=`ARCHIVE_PREFLIGHT_FAIL`; Chromium 실행 파일 `/opt/google/chrome/chrome` 없음. `/usr/bin/chromium`도 `/usr/lib/chromium/chromium` 부재(exit 127). **렌더 0/8, 학생 화면·PNG·A4 시각 검수 NOT_RUN**. 이는 플랜 수학 오류가 아닌 실행 환경의 사전 점검 실패다.
- 새 SVG는 반드시 공식 `production/render-plan.mjs`로 생성한다. 손글씨·직접 SVG 편집·임의 대체 렌더 금지. 성공한 엔진 산출물을 PNG로 실제 확인한 뒤, 기존과 이름이 다른 `qNN-solution-v2.svg`로 게시하고 시험지 JS의 해당 `solutionImage`만 연결한다.

| 문항 | 축 | 확정된 플랜 | 다음 그림 수정 요점 | 예정 새 자산 |
| --- | --- | --- | --- | --- |
| 11 | 해설 | `q11-solution.plan.json` | `sym` 대신 대칭축 `y=x+1` | `q11-solution-v2.svg` |
| 13 | 해설 | `q13-solution.plan.json` | `start/final` 대신 `f/g` | `q13-solution-v2.svg` |
| 14 | 해설 | `q14-solution.plan.json` | `F/root` 대신 `f/g` | `q14-solution-v2.svg` |
| 16 | 해설 | `q16-solution.plan.json` | `left/right` 대신 `f1/f2` | `q16-solution-v2.svg` |
| 17 | 해설 | `q17-solution.plan.json` | `inverse/diag` 대신 `g`, `y=x` | `q17-solution-v2.svg` |
| 18 | 해설 | `q18-solution.plan.json` | 대응 선분 AB·CD와 직선 `y=-x`, `y=-x+5` | `q18-solution-v2.svg` |
| 19 | 해설 | `q19-solution.plan.json` | `h(t)=t+f(t)`의 두 조각·높이 4·눈금 | `q19-solution-v2.svg` |
| 22 | 해설 | `q22-solution.plan.json` | `root/line` 대신 `f/g` | `q22-solution-v2.svg` |

다음 작업자는 Chromium과 잠금 폰트·Python/Node 의존성이 준비된 작업 환경에서 각 플랜을 공식 렌더한 후 결과·시각 검수를 기록한다. 수학적 개정 내용은 같은 시험지 JS 9·11·14·15·16·17·18·23번(주요 수정)과 10·13·19·20·22번(그림 해석 보충)에 반영되어 있다.
