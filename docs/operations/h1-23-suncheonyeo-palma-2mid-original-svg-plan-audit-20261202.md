# 고1 2023 순천여고·팔마고 2중간 기출 SVG PLAN_ONLY 감사 — 2026-12-02

## 범위와 기준

- 이전 #4112 완료분 강남여고·금당고 제외. 정확히 두 시험지 45문항/90축.
- 착수 main `65bc539cb87b5260978813acea7e59ed26d1cc0a`, 작성 직전 main `ee22aaea0d8b6b515295283e8ecaa8a71a94219c`. 두 JS와 AUTHOR_GUIDE/AGENTS Blob 변경 없음; 중간 비교 두 커밋 대상 경로 변경 없음.
- 필독 문서 직접 열람: AGENTS.md (`6efb525aa526edeb3413845e20d79f5784fbacbf`), archive/AGENTS.md (`ea550cf69dde6fb60817ca1895341b80734908d2`), docs/agents/visual-svg.md (`5fe26cf63f2aac18893a4626292e31a899740576`), docs/agents/typebank-figure-plan-execution.md (`8119da9a027949776b6f17be26b5ae0de045a375`), AUTHOR_GUIDE.md (`20ffcaf22119e78134ba6cd307d3a0351afd8637` 해당 계약 절), common/outcome-method-review/git-evidence 관련 절. number-line-v1.mjs 및 render-plan.mjs 실제 계약 확인.
- 열린 PR 188개 중 187개 파일 경로 조회, 최종 대상 직접 충돌 0. #956은 GitHub 422로 미조회(EVIDENCE_DEBT). 매산여고는 #1985와 JS/문제 SVG/plan이 겹쳐 제외. 최신 열린 상위 PR 목록 재확인. 보호 규칙 우회 금지.
- 대상 공식 plan 디렉터리 착수 시 없음. 기존 연결 자산 26개 원격 존재: P PNG 2개, S SVG 24개(title/desc 확인). 실제 이미지 픽셀·렌더 검수 NOT_RUN.

## P/S 판정

| 시험지 | 문항 | 축 | KEEP | EXEMPT | BENEFICIAL | REQUIRED | BLOCKED |
|---|---:|---:|---:|---:|---:|---:|---:|
| 순천여고 | 23 | 46 | 13 | 31 | 2 | 0 | 0 |
| 팔마고 | 22 | 44 | 10 | 33 | 1 | 0 | 0 |
| 합계 | 45 | 90 | 23 | 64 | 3 | 0 | 0 |

신규 S plan 3개, 신규 P plan 0개. 기존 자산 유지. 상세 90축은 각 VISUAL_AUDIT.md.

## 신규 plan 및 독립 검산

- 순천여고 q19-S: f(f(x))-32=(x-2)^2(x²-4x-8). t=-4와 8에서 각각 1개, 2개 실근. SymPy 인수분해 및 정확 근 확인.
- 순천여고 q22-S: (a-1)(x+1)^2-a-1로 완전제곱. a=-1의 꼭짓점 (-1,0)과 a=1의 수평선 y=-2, 포물선과 수평선의 교점 x=-2,0을 SymPy 검산. 두 경계 포함.
- 팔마고 q09-S: A={3,5}; a=9와 a=25의 구간 끝점을 OPEN으로 명시. 자연수 1~100 전수 집합 계산과 경계 직접 계산으로 m=9,n=26 확인.
- JSON parse 3/3, 원문 인용 3/3(12~40자), mappedTo 실제 경로 10/10. number-line-figure-v1은 엔진 최상위 허용 키에 sourceQuote가 없어서 q09 인용을 sourceConditions.c2.condition에 기록했다. 최상위 sourceQuote 미기재는 해당 엄격 계약 우선이며 실행기 별도 인용 게이트 적합성 NOT_RUN.
- 별도 외부 검수 에이전트 없음. 위 수학은 원문에서 재도출 후 독립 계산. 정적 판정만으로 공식 엔진 PASS나 실제 표시 품질을 주장하지 않는다.

## 후속 검증

공식 shallow/full lint, 비렌더 테스트, 정규 로컬 git diff --check, 렌더·픽셀 관측: NOT_RUN. RENDER_NOT_RUN. 정적 JSON/조건/수학 검산만 수행. 후속 Codex가 공식 실행 및 렌더 수행. 엔진·기존 JS·SVG·PNG·타 WIP 변경 금지. 신규 6개 파일만 PR에 포함한다.
