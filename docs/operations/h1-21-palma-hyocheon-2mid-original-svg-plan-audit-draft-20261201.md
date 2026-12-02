# 고1 원본 SVG production PLAN_ONLY — 2021 팔마고·효천고 2mid 감사 (2026-12-01 KST)

## 범위와 고정선

- 기준 원격 `main`: `652a0279256cff2a2283e2f76a7a12413f704e06` (직전 #4022 병합, 2021 순천고·제일고 재작업 없음).
- 정확히 두 시험지: `archive/exams/original/high/h1/2mid/21_팔마고_2학기_중간_고1_기출.js` (`d60a60a518ce6fe53a787c02dbab909eba74d93c`, 21문항, 수학(하)), `archive/exams/original/high/h1/2mid/21_효천고_2학기_중간_고1_기출.js` (`2e4dc55265b07be053f99c7036d7a8dcbb07a95c`, 22문항, 수학(상) 5문항·수학(하) 17문항).
- 합계 **43문항 / P·S 86축**. 원본 연결 P PNG 3+3=6, 해설 SVG 14+16=30(참조 누락 0). 문제 PNG 6개 실물 확인; 해설 SVG 30개 XML 구문·제목·설명·`role=img` 정적 확인. 픽셀·학생 화면 합격 주장이 아니다.
- 루트 AGENTS, archive AGENTS, visual-svg, common, outcome-method-review, git-evidence, typebank 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`(3-3, 3-6-영역, 3-12와 최종 plan 계약) 대조.
- 2026-12-01 조회 열린 PR **193건** 중 192건의 변경 파일명 **4,047개** 모두 조회; 이번 두 정확한 stem 및 신규 감사 경로와의 직접 중복 0. **#956**은 GitHub 422 `diff_not_available`이어서 유일하게 `EVIDENCE_DEBT/OPEN`: 미조회 변경 경로까지 충돌 0이라고 확정하지 않는다.
- 원격 git tree에서 두 정확한 stem의 기존 production `plans/<stem>/` 감사·JSON 0개 확인. 레거시 `_plans`, 확장 메타·4-slot와 구별. 다른 학년·연도·학기의 효천고 동명이인 stem으로 대체하지 않음.

## 전수 감사 결과와 제작 범위

| 시험지 | 문항 | P/S 축 | KEEP | EXEMPT | 신규 PLAN | P PNG | S SVG |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2021 팔마고 고1 2mid | 21 | 42 | 16 | 25 | 1 (q21-S) | 3 | 14 |
| 2021 효천고 고1 2mid | 22 | 44 | 18 | 25 | 1 (q20-S) | 3 | 16 |
| **합계** | **43** | **86** | **34** | **50** | **2** | **6** | **30** |

qid별 P/S 독립 판정, 현행 `content`·`choices`·`answer`·`solution`, 원본 자산 및 문항별 검산은 각 `VISUAL_AUDIT.md`의 전 43행에 기록한다. 풀이의 조건 해석·경계·등호 실현·경우 구분을 직접 재계산했다. 독립 비렌더 수학 검증에는 팔마 q21의 정확한 적분 넓이 `1+1/2=3/2`, 효천 q20의 `90+50+60=200`·인원 차 40·신청/미신청 차 80, 효천 q15의 순열 8개 유효 함수쌍 전수열거 중 최솟값 3, 효천 q22의 삼차식 인수분해 항등식이 포함된다.

### 신규 공식 solution plan

1. `archive/tools/geometry-equation/production/plans/21_팔마고_2학기_중간_고1_기출/q21-solution.plan.json` — `piecewise-polynomial-spike-v1`. 기존 q21-S SVG는 f·g 원래 그래프만 있고 실제 **g∘f**와 넓이 분할이 없다. 새 plan은 정의역 [0,2]에서 두 조각 `1`, `2-x`, 접합점 (1,1), 요구점 (0,1)·(1,1)·(2,0), 넓이 영역 [0,1]·[1,2]를 엔진 필드로 선언했다. `sourceQuote` 27자, 현행 `content` 정확 연속 부분문자열, 허용 키. `sourceConditions` 2개·실제 `mappedTo` 2/2, `newVisualInformation` 2개. 넓이를 묻는 S에만 면색 사용. 문제 P와 정답 노출 무변경.
2. `archive/tools/geometry-equation/production/plans/21_효천고_2학기_중간_고1_기출/q20-solution.plan.json` — `set-diagram-figure-v1`. 기존 q20-S SVG는 교집합 60명의 가능 예시(120·80명)여서 최댓값 경계를 표현하지 않는다. 새 plan의 `VENN/disjoint`는 A=90명, B=50명, U=200명, 외부=60명으로 **A∩B=0**인 실현 경우를 나타낸다. `sourceConditions` 3개·실제 `mappedTo` 3/3, `newVisualInformation` 2개. **CAPABILITY_SOURCEQUOTE_EXEMPT:** 실제 `set-diagram-v1.mjs`의 `PLAIN_KEYS`는 `sourceQuote`를 허용하지 않아 최상위에 넣으면 `SET_DIAGRAM_PLAN_INVALID`로 거절된다. 인용 텍스트는 원본 `content`에서 따로 대조했고 계약에 맞게 JSON 필드에서는 제외했다.

두 plan의 `DRAWN_FEATURE_PARITY_STATIC`은 필드-수학 관계에 대해 **2/2 PASS**: q21 구간·경계·영역·축·답 선공개 금지 확인, q20 전체·각 집합 개수·서로소·외부 영역과 일치. `RENDERED_DRAWN_FEATURE_PARITY`·실제 픽셀/관측기 검증은 **NOT_RUN**. 기존 q13 효천 S의 m=1 그림은 올바른 예시지만 최솟값 등호 m=3/2는 그림에 없으므로 `STATIC_PARTIAL` 후속 후보로 보존하며 새 엔진 미지원 결론을 내리지 않음.

## 실제 검증 기록

| 검사 | 결과 | 근거·정직한 경계 |
| --- | --- | --- |
| JSON parse / sourceQuote 계약 / mappedTo / 신규 시각정보 | PASS | JSON 2/2, sourceQuote 허용 1/1(27자), capability 면제 1/1, mappedTo 5/5, newVisualInformation 4/4 |
| 공식 `plan-lint.cjs --shallow` | **PASS 2/2** | 공식 엔진의 두 plan 형식 검증 |
| 공식 `plan-lint.cjs` full | **PASS 1/2, ENV_BLOCKED 1/2** | 효천 q20 PASS. 팔마 q21은 고정 `NotoSansKR.ttf` 부재(`ENOENT`)로 차단; 통과로 보고 금지 |
| 의존성 복구 시도 | ENV_BLOCKED | `setup-spikes.mjs`의 npm 15개·Python sympy/mpmath pinned 설치는 완료, 이어서 pin SHA가 지정된 폰트를 raw.githubusercontent.com에서 가져올 때 네트워크 프록시 HTTP 403. 차단을 우회하지 않음 |
| 관련 비렌더 Node 테스트 | **PASS 10/10** | `author-guide.test.mjs`, `plan-lint-notes.test.mjs`만 실행; SVG 생성·Chrome이 필요한 집합·그래프 렌더 테스트 제외 |
| 현행 JS 구문·참조·정적 XML | PASS 범위 한정 | 2개 JS JSON 구성 21+22 확인, 이미지 참조 36/36 존재, SVG 30/30 XML·title·desc·role만 검사. 엔진 관측기·표시 품질 아님 |
| 수학·정적 계획 내용 | PASS 범위 한정 | 전 43문항 문서 검산과 신규 두 plan의 계산·경계·면적·집합 수치 직접 확인. Chromium 렌더와 독립 |
| `git diff --check` / `git diff --cached --check` | **PASS / PASS** | 신규 5파일만 정확히 stage한 후 두 검사에서 공백 오류 0. 실행 명령과 파일 목록은 Draft PR 변경 목록으로 보존 |

실제 Chromium 의존 테스트·렌더·복구·SVG/PNG 생성·JS 이미지 연결·학생 화면·390px 모바일·A4·인쇄·출고·배포 검증, 엔진 개발·수정은 사용자 지시에 따라 모두 **NOT_RUN**이다. `RENDER_NOT_RUN`과 `PLAN_ONLY`는 학생 화면 품질 PASS가 아니다. 엔진 기능을 실행해 거부된 미지원은 없으므로 본 사이클 신규 `ENGINE_CAPABILITY_PENDING` 확정 0건; q21의 full lint는 미지원이 아닌 **환경 차단**이다.

## 병합 조건·보존·다음 후보

- 공식 full lint 미완료 때문에 **정상 PR 전환/운영병합 금지**. 작업 파일 5개를 별도 Draft PR에 보존하여 full lint를 실행할 수 있는 승인된 환경에서 완료·충돌 재점검하고 정상 병합 후 신규 각 파일의 main blob SHA를 확인한다. 현재는 `main` 반영·배포를 주장하지 않는다.
- 기존 #956 `EVIDENCE_DEBT`, 2019 복성고 q16-S 내용/정적 패리티·엔진 OPEN, 이전 효천고 q15-S 접근성·q14-S 매핑, 매산고 q20-S, 다른 모든 OPEN과 Draft/타 브랜치를 그대로 보존. 별도 보완으로 상태를 닫지 않음.
- 다음 우선 후보 정확히 두 건: `22_강남여고_2학기_중간_고1_기출.js`, `22_금당고_2학기_중간_고1_기출.js` (둘 다 원본 `h1/2mid` 존재; 선정 당시 192개 조회 PR에서 두 정확한 stem 직접 중복 0, 원격 main의 공식 production stem 파일 0). 착수 직전에 fresh main·전체 열린 PR·기존 감사·실제 JS/이미지·문항 수를 다시 확인하고 충돌/기완료면 대체.
