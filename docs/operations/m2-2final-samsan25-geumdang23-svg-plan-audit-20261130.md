# 중등 유사 SVG PLAN_ONLY — 2026-11-30 1사이클 인계·감사

## 범위 확정과 충돌 재대조

- **시작 시 원격 main**: `icefoxtail/AP------` `b97263ae0d24c785e1cc3c69796494ee3507bd57`. 반영 직전에 main과 PR 목록을 다시 확인한다.
- **게시 직전 main 재조회**: `c0c5978b3a13616b87b49fb5760ce4a2d2c891fb`. 시작점 대비 9개 파일 변경(워크플로 2, 중1 1학기 중간 원본 공식 plan 2·문항 감사서 2·운영 감사서 1, 테스트 2)이 확인되며 이번 중2 대상 두 폴더·감사 경로와 겹치지 않는다. 새 분기는 이 최신 main SHA에서 출발한다.
- 이전 사이클 `#3949`의 **2025 연향중·2015 신흥중** 관련 4파일은 이미 정상 병합 및 원격 blob SHA 4/4 일치로 **보고된 완료 범위**여서 재작성·재확인 병합하지 않았다.
- 열린 PR을 작성일별로 나눠 **188건** 조회; 이 중 **187건의 실제 changed-files 경로** 조회 가능. `#956`은 API `422 diff not_available`로 changed-files 조회 불가. 제목/본문으로 실제 변경 경로를 단정하지 않는다. 따라서 충돌 없다는 표현은 **187개 경로 확인분에 한정**되며 `#956`은 조회 예외/남은 미상 리스크다.
- M3/2final `#1862`(2025 신흥중 JS+metadata)와 `#1893`(2025 풍덕중 JS+metadata와 plan 묶음)이 아직 열려 있고, RPM/PT/TPL·문항 의미 충돌의 확정 해결 근거가 없다. `#1865`(2025 금당중) 등도 열려 있다. 2025 신흥·풍덕 문항은 추정 조정·파일 변경 대상에서 제외. M3/2final에서 즉시 명확한 새 적격 두 건을 입증하지 못해 요청받은 대체 규칙 적용.
- 다른 중등 유사 시험지 **중2/2final** `25_삼산중_2학기_기말_중2_유사`(24문항)와 `23_금당중_2학기_기말_중2_유사`(25문항)를 **정확히 2건** 선정. 187개 changed-files 조회분에서 대상 두 JS, 두 자산 폴더, 두 공식 plan 폴더 및 새 감사서의 직접 경로 충돌 없음. 기존 운영 감사서에서 동일 두 건의 완료 판정 없음, main 공식 plan 폴더에도 신규 파일 없음. JS의 `*_plans/`와 `problemPlanRef`는 **레거시 참조**이며 공식 경로는 `archive/tools/geometry-equation/production/plans/<시험지>/`이다.

## 적용 문서와 98축 P/S 독립 점검

- 최신 `AGENTS.md` + `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md` 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 확인. 원문 문제/정답·해설, 기존 도형의 관계, plan 언어 계약을 기준으로 P/S를 독립 판정.
- 문항별 **49×2 = 98축** 상세 판정과 수학 검산은 두 공식 폴더의 `VISUAL_AUDIT.md`에 기재. 단순 그림 교체를 피하고 원래 P SVG를 보존; 해설에서 새로운 시각 정보가 있는 **5축**에만 공식 production plan 생성.
- 요약: 삼산 P `KEEP 16 / TEXT 6 / HOLD 2`, S `PLAN 1 / TEXT 21 / HOLD 2`; 금당 P `KEEP 8 / TEXT 16 / HOLD 1`, S `PLAN 4 / TEXT 20 / HOLD 1`. 합계 **기존 P SVG 유지 24축, 신규 S plan 5축, 의미 보류 6축(서로 다른 3문항), 나머지 텍스트 충분 63축**.
- 원본 의미 부채: 삼산 q11 보기 ㄱ의 `AA 닮음`과 해설의 `SAS로만 판정` 표현 충돌(닮은 두 삼각형에는 대응각도 같음); 삼산 q18 두 학생 합격 사건의 독립성 불명; 금당 q20 두 수의 홀짝 사건의 독립성 불명. 후자의 두 문항은 원본 합격/짝수 주변확률만으로 **유일 확률을 도출할 수 없음**. 해당 원본 JS/정답은 변경하지 않고 `SOURCE_CONFLICT_UNRESOLVED`로 기록.
- 재계산 증거: 삼산 q21 주사위 (x,y∈\{1,...,6\}), x별 `2x+y<9` 경우 `[6,4,2,0,0,0]` → `12/36=1/3`; 금당 q16 `C(3,1)·C(4,2)=18`; q18 합 4/8/12 경우 `3+5+1=9` → `1/4`; q23 두 위치 직선 `y=x/2+5`와 `y=x+1`의 교점 `(8,9)`; q25 `(b+2)%a=0`인 `1≤a,b≤6` 쌍 **15/36=5/12**. 문항 전체의 각 계산 결과는 두 감사표에 기재.

## 새 plan 5건과 계약/검증

| 공식 production plan | P/S | 핵심 신규 정보 | 소스 추적 |
|---|---|---|---|
| `25_삼산중.../q21-solution.plan.json` | S | 6×6 주사위 부등식 영역 12칸 | 조건 3, `newVisualInformation` 2 |
| `23_금당중.../q16-solution.plan.json` | S | 4×3 격자 중계 P, 구간별 3·6경로 | 원문 `sourceQuote` 일치, 조건 4, 새 정보 2 |
| `23_금당중.../q18-solution.plan.json` | S | 두 주사위 합 4·8·12의 9개 순서쌍 | 조건 3, 새 정보 2 |
| `23_금당중.../q23-solution.plan.json` | S | 시간-위치 직선 두 개와 교점 (8,9) | 원문 `sourceQuote` 일치, 조건 3, 새 정보 2 |
| `23_금당중.../q25-solution.plan.json` | S | `a|(b+2)`를 충족하는 15개 눈쌍 | 조건 3, 새 정보 2 |

- `sourceQuote`: lattice/multi-curve 2/2가 각 JS `content`의 정확한 부분문자열. stat-chart 3/3은 capability 공식 `PLAIN_KEYS`에 `sourceQuote`가 **허용되지 않아 미기재**; 원본의 구체 수치/조건을 `sourceConditions`와 두 감사서에 별도 인용·대조. 정해진 필드 외 임의 키를 삽입하지 않았다.
- `mappedTo`: 모든 5개 plan의 16개 `sourceConditions` 경로가 실제 JSON 내부 속성·배열 요소로 해석됨, 미해석 0. `newVisualInformation` 각 2개, 공백/복제 SVG가 아닌 수학적 대응 근거 포함. 수치 조건과 완전한 경우의 수는 독립 열거로 검산.
- **공식 lint**: `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow --json <공식 q*-solution.plan.json 5개를 각각 인자로 지정>` → **5 OK / 0 FAIL / 0 SKIP**. `--shallow` 제외한 **full**도 **5 OK / 0 FAIL / 0 SKIP**. 공식 파일명 `*.plan.json`은 lint의 **폴더 자동 수집 정규식에는 해당하지 않으므로 파일별 명시 입력 필수**(폴더 입력 시 0건은 유효한 통과가 아니다). `q23` 그래프 full 확인 시 repository `dependency-lock.json`의 Noto Sans KR SHA `194018e6…e252`와 일치하는 공유 폰트 파일 경로를 `GEOMETRY_KOREAN_FONT`, 잠긴 node modules를 `GEOMETRY_NODE_MODULES`로 공급. 재검증 환경에서 같은 SHA/모듈 사용 필요. lint는 렌더 검수가 아니다.
- 기존 SVG 정적 패리티: 두 자산 폴더 **16+8=24개**, XML 구조 파싱 **24/24 성공**, 모든 파일 루트 `role`/`viewBox`, 중복 ID **0**, 기존 main/HEAD blob **24/24 동일**. 기존 `title`/`desc`는 **23/24**이며 금당 `q16-problem.svg` 1건 부족(접근성 추적 부채); 원본 무변경. 화면 픽셀 패리티는 시험하지 않았음.
- **NOT_RUN**: 실제 SVG 렌더, 렌더 실패 복구, 학생 화면, 모바일, A4, 인쇄 (각각 모두). 원본 SVG/JS/자산을 생성·수정·재포맷하지 않음.

## 보호 대상·인계

- 보존: 다른 과목·학년/학기, 기존 JS/metadata/SVG/이미지 자산, 기존 `*_plans` 및 production plans, Windows 실행 큐, publication follow-up, 열려 있는 PR과 그 변경 파일, 원격 타 작업. 본 사이클 변경 대상은 **신규 공식 plan 5개 + 두 시험지 P/S 감사서 2개 + 본 운영 감사서 1개(총 8개)**로 제한.
- 다음 사전 후보(미감사, 자동 확정 금지): **2023 이수중 중2 2학기 기말 유사**(24문항/P SVG 8)와 **2022 풍덕중 중2 2학기 기말 유사**(24문항/P SVG 5). 187개 조회 가능한 PR 경로 기준 직접 충돌/기존 공식 plan 없음. 새 사이클에서 최신 main·열린 PR 및 `#956` 예외를 다시 대조하고 실제 source semantic 조건을 먼저 전수 확인할 것.
- 인계 문구: “최신 main/열린 PR/운영 감사 및 공식 production plans를 재조회한다. 이전 완료 사이클 파일은 재작업하지 않는다. #1862/#1893 의미 충돌과 #956 changed-files 조회 예외를 별도 기록한다. 다음 후보 23 이수중·22 풍덕중 중2 2학기 기말 유사의 적격성·원본 소스 충돌을 먼저 조사하고, 충돌 없으면 정확히 2건에 대해 P/S 독립 전수 감사·수학 검산 → 필요한 공식 plan만 작성 → 기존 SVG 정적 패리티/원본 인용·필드 매핑/공식 shallow·full lint → 정상 PR/병합 후 원격 파일별 blob SHA 확인. 렌더/실패 복구/학생 화면/모바일/A4/인쇄는 모두 NOT_RUN으로 유지한다.”
