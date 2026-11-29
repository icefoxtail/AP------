# 2025 매산여고 고1 2학기 기말 유사1 — 해설 SVG R2 후속

- 학생용 해설 23문항은 정답·발문을 유지하고 조건→계산→결론의 판서형으로 수정했다. 기존 그림 17장(문제 2·해설 15)은 Inkscape PNG로 실제 변환하여 수학 조건과 정적으로 대조했다. 기존 자산은 삭제하거나 덮어쓰지 않았다.
- **SVG_TO_CREATE / NOT_RUN: 해설 보조 그림 10장.** 영문 그래프 라벨 및 18번 면적 단면을 개선하는 실행형 plan 수정은 완료했으나 새 SVG는 아직 없다.
- 해당 시험지의 공식 플랜 **shallow 17/17 OK, full 17/17 OK**. 공식 렌더 실측 **0/10**: q11을 `render-plan.mjs`로 시도했으나 `FAILED / measure / ARCHIVE_PREFLIGHT_FAIL` — `/opt/google/chrome/chrome` 실행 파일 부재. 신규 PNG·A4·학생 브라우저 육안 검수는 **NOT_RUN**이며, 이를 렌더 PASS로 표시하지 않는다.
- 기존 `solutionImage`는 현행 SVG를 계속 가리킨다. 텍스트만으로 풀이가 완결되므로 해설 개선은 먼저 운영에 반영한다. 새 SVG는 반드시 공식 엔진으로만 생성하고, PNG 표본을 발문·정답·해설과 대조한 뒤 새 파일명 `qNN-solution-v2.svg`로 게시해 JS 참조를 바꾼다. 손으로 SVG를 수정하지 않는다.

| 문항 | 축 | 실행 플랜 | 후속 렌더·시각 검수 내용 | 새 이름 |
| --- | --- | --- | --- | --- |
| 11 | 해설 | `q11-solution.plan.json` | `sym` → `y=x+1`, 점근선과 제3사분면 | `q11-solution-v2.svg` |
| 12 | 해설 | `q12-solution.plan.json` | `left/right` → `f1/f2`, 꺾임점 | `q12-solution-v2.svg` |
| 13 | 해설 | `q13-solution.plan.json` | `start/final` → `f/g`, 시작점 이동 | `q13-solution-v2.svg` |
| 14 | 해설 | `q14-solution.plan.json` | `F/root` → `f/g`, `k=1` 경계 | `q14-solution-v2.svg` |
| 16 | 해설 | `q16-solution.plan.json` | `left/right` → `f1/f2`, 치역 접합 | `q16-solution-v2.svg` |
| 17 | 해설 | `q17-solution.plan.json` | `inverse/diag` → `g/y=x` | `q17-solution-v2.svg` |
| 18 | 해설 | `q18-solution.plan.json` | `upper/lower` → 직선식, 대응 선분 AB·CD로 넓이 설명 | `q18-solution-v2.svg` |
| 19 | 해설 | `q19-solution.plan.json` | `h(t)` 두 조각·`y=4`·눈금 및 `t=4` 제외 | `q19-solution-v2.svg` |
| 22 | 해설 | `q22-solution.plan.json` | `root/line` → `f/g`, `k=0` 예시 | `q22-solution-v2.svg` |
| 23 | 해설 | `q23-solution.plan.json` | `plus/minus` → `y=14/y=-14`, `x=2` 점근선, 제외근 | `q23-solution-v2.svg` |

이 목록은 완료된 SVG가 아니라 **렌더 대기 플랜**의 운영 인계이다. 유사2·3 및 원본 기출은 이 작업에서 변경하지 않는다.
