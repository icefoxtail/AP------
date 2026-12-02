# 고1 기출 SVG production plan — 2021 고흥고·금당고 1학기 기말 (2026-11-30)

## 범위·선정 증거

- 방식: **PLAN_ONLY**; 정확히 두 시험지, 제3시험지 제작 없음. 원본 JS·기존 SVG/PNG·레거시·엔진 소스 변경 없음. Windows 로컬 큐 접근 없음.
- 착수 시 원격 `main`: `8a65291b6bd8f383e58089d39bf55123cd0bbd13`. 최신 GitHub 열린 PR **146/146** 제목·본문과 변경 파일 **3,714경로(고유 3,565)** 대조; 대상 시험지명·공식 plan 경로에 직접 충돌 **0**. 기존 완료 감사 및 두 정확한 stem의 공식 plan **0**, 기존 source JS는 각각 존재.
- 직전 PR [#3823](https://github.com/icefoxtail/AP------/pull/3823)은 별도 완료(MERGED, `2f9a3442aa16663aa46f3aa6de7c1610e984cb08`). 2022 효천고·2021 강남여고는 손대지 않음.
- PR 준비 직전 재조회한 원격 `main`은 `a2e0acdeefbb2044686eadb5f60d6118dfda8ea9`(착수 뒤 9커밋·변경 11파일). 변경 파일 11개에 두 대상 JS·plan·감사서 충돌 0. 열린 PR은 144건으로 줄었으며 새 #3825의 변경 4파일 역시 직접 충돌 0. 이 시점의 PR 목록은 변경된 건만 추가 대조했고, 착수 시 146건 전수 변경 파일 대조를 재사용했다.
- 원문 경로:
  1. `archive/exams/original/high/h1/1final/21_고흥고_1학기_기말_고1_기출.js` — 22문항, 수학(상).
  2. `archive/exams/original/high/h1/1final/21_금당고_1학기_기말_고1_기출.js` — 22문항, 수학(상).

## 44문항 / 88축 결과

| 감사 대상 | 문항 | P 기존 그림 충족 | P EXEMPT | S 기존 그림 충족 | S 새 BENEFICIAL plan | S EXEMPT |
|---|---:|---:|---:|---:|---:|---:|
| 고흥고 | 22 | 2 | 20 | 18 | 1 (q16) | 3 |
| 금당고 | 22 | 3 | 19 | 18 | 1 (q11) | 3 |
| **합계** | **44** | **5** | **39** | **36** | **2** | **6** |

- 각 문항의 **P와 S를 따로** 판단한 구체적인 교육적 사유·독립 수학 결과·연결 그림 대조는 아래 두 공식 폴더 `VISUAL_AUDIT.md`의 각각 22행에 기록했다. **44/44 문항의 문제·정답·해설·선택지 또는 서답형을 독립 대조했고 수학 불일치 0**. 별도 SymPy 재계산 9개(접선, 최단거리, 정수 범위, 신발끈·외접원·대칭·면적 방정식 등) 전부 참.
- 기존 JS가 가리키는 PNG **5/5**는 실제 열어 원본 점 이름·축·순서·각·수선·도형을 확인. 연결 SVG **36/36** 존재·`title`/`desc`/`role=img` 정적 확인. 이미지 폴더의 구버전/미연결 변형까지 합쳐 SVG XML **60/60** 파싱 PASS; 링크된 36개 외 변형 24개는 건드리지 않았다.
- 금당고 q15·q21 연결 SVG는 엔진 버전 속성 미관측. **EVIDENCE_DEBT(제작 출처)**이며 이것만으로 수학·화면 결함 또는 수동 제작이라고 판단하지 않았다. 신규 생성하지 않고 기존 연결·자산 그대로 보존.
- 기존 연결 그림의 존재·XML·제목 검사는 **새 plan의 실제 렌더 또는 픽셀 패리티를 대신하지 않는다**.

## 신규 공식 실행형 production plan 2개

1. `archive/tools/geometry-equation/production/plans/21_고흥고_1학기_기말_고1_기출/q16-solution.plan.json` — `construction-spike-v1` / `SOURCE_COORDINATE_AXES_v1`. `(x-3)^2+(y+4)^2=25-2k`의 중심 C(3,-4), **k=8 경계 사례** 원 r=3과 선분 CR의 3 치수선. 한 경계만 그리며 모든 k의 원인 척하지 않는다. 원문의 `sourceQuote` **18자**, JS 발문 내 연속 부분문자열 검증.
2. `archive/tools/geometry-equation/production/plans/21_금당고_1학기_기말_고1_기출/q11-solution.plan.json` — `number-line-figure-v1`. `11(a-2)<9a+6≤11(a-1)`로 구한 `9≤a<14`에서 양끝 닫힘/열림 및 정수 9…13을 수직선에 그린다. 원문 인용 `한 상자에 복숭아를 9개씩 담으면` **18자**가 현행 JS에 연속 일치. 이 capability의 지원 계약에 따라 `sourceQuote`는 해당 `VISUAL_AUDIT.md`에 보관하고 plan에는 지원되는 필드만 둔다.

두 plan 모두 **해설 축**만 신설하므로 문제 화면의 정답·풀이 좌표 선공개가 없다. `sourceConditions` 4건, `mappedTo` 6/6 실제 노드 ID·선분 ID·렌더 필드·numberLine 속성 경로 확인. 독립 정적 수학·그려지는 필드 패리티 **2/2 PASS**:

- 고흥 q16: C=(3,-4), R=(6,-4), `CR=3`, 원 중심=C/반지름=3, `displayCircles` K, `displaySegments` rad, 실제 `planeMarks.dimensions[0].label="3"`. 단순 캡션에만 반지름을 적지 않았다.
- 금당 q11: 변수 `a`, `rows[0].pieces[0].lo=(9,CLOSED)`, `hi=(14,OPEN)`, `integerPoints=true`. 정수 9~13의 합 55와 직접 대조.

## 실행한 검증 / 계획 단계 한계

| 검사 | 실제 판정 |
|---|---|
| JS 원문·객관식 정답·서답형 검산, 현행 자산 링크 대조 | 44/44 수학 검산, 41/41 연결 참조 확인 |
| 원문 `sourceQuote` | 2/2 일치, 각 18자(12~40자) |
| `sourceConditions.mappedTo` | 6/6 실제 값·경로 |
| DRAWN_FEATURE_PARITY 정적 대조 | 신규 plan 2/2 PASS (렌더/픽셀은 불포함) |
| `plan-lint.cjs --shallow` | 2 OK / 0 FAIL / 0 SKIP |
| 공식 `plan-lint.cjs` full | 2 OK / 0 FAIL / 0 SKIP |
| 기존 SVG XML | 60/60 파싱 PASS (이전 버전 포함), 새 그림 검증 아님 |
| 신규 SVG 렌더·PNG 생성·Chromium·PC·390px·A4·학생 화면·픽셀 패리티·게시·JS 연결 | **NOT_RUN (PLAN_ONLY)** |

full lint는 공식 `production/setup-spikes.mjs`로 현재 체크아웃의 재현 가능 의존성을 `.tmp`에 격리 복원한 뒤 재실행했다. 잠금 `NotoSansKR.ttf` SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 일치. 최초 의존 누락/폰트 누락 시도는 PASS로 세지 않고, 최종 재시도 OK만 기록한다. 렌더러/엔진/소스 변경 없이 lint 수행.

실제 SVG 출력/표시 크기에 따른 라벨 충돌·크기·클리핑 여부는 이 문서로 판정하지 못한다. 후속 렌더 담당자가 엔진 실행·학생 화면·A4를 별도 검수한다. 이 보고는 기출 원본을 새 SVG로 교체하거나 게시한 보고가 아니다.

## 다음 사이클 예비 후보 (이번 제작 범위 밖)

1. `archive/exams/original/high/h1/1final/21_매산고_1학기_기말_고1_기출.js` — 20문항 / 예상 40축, 수학(상).
2. `archive/exams/original/high/h1/1final/21_매산여고_1학기_기말_고1_기출.js` — 22문항 / 예상 44축, 수학(상).

선정 시점의 main에 정확한 stem 공식 plan·감사 완료 일치가 없고 위 146개 열린 PR의 직접 경로 충돌 0. **다음 착수 시 새 `main`·열린 PR 전건·문항·자산·감사를 다시 확인**하고, 충돌/기완료 시 대체한다. 두 후보의 제작은 착수하지 않았다.
