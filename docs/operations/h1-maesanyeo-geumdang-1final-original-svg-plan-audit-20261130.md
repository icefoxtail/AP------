# 고1 original 1final SVG PLAN_ONLY — 2019 매산여고 · 2025 금당고 기출c

## 실행 경계와 대상 선택

- 날짜 2026-11-30, repository `icefoxtail/AP------`, 작업 시작 `main` `8d084988c804f1f7917947018d87adfb48aee8d8`.
- 지정된 앞선 PR #3875·#3880은 merged로 확인해 재작업하지 않음. GitHub open PR 171건을 조회하고 170건의 변경 파일 3,698개 고유 경로와 두 소스·plan 경로를 교차검증하여 직접 충돌 없음. #956은 GitHub 초대형 diff 422 오류로 경로를 확보할 수 없어 유보 예외. 원격 PR 목록은 시점 스냅샷.
- 실제 작업 대상은 `archive/exams/original/high/h1/1final/19_매산여고_1학기_기말_고1_기출.js` (23문항) 및 `.../25_금당고_1학기_기말_고1_기출c.js` (22문항) 정확히 두 건. 2025 금당고 시험 내부 제목에 c 접미사가 없는 표기는 원본 유지.
- 최신 루트·archive AGENTS, visual-svg, common, git-evidence, outcome-method-review 및 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`와 실제 capability schema/lint 코드를 확인. 수직선 계약은 비지원 필드를 임의 허용하지 않는다.

## 전 문항 P/S 독립 감사와 그림 대비

| 시험 | 문항 | P REQUIRED / BENEFICIAL / EXEMPT | S REQUIRED / BENEFICIAL / EXEMPT | 현행 P / S 그림 | 기존 공식 plan | 이번 신규 공식 plan |
| --- | ---: | --- | --- | --- | --- | --- |
| 2019 매산여고 | 23 | 5 / 0 / 18 | 0 / 17 / 6 | 5 / 17 | q3, q5, q11, q19 | q06, q21, q23 |
| 2025 금당고 기출c | 22 | 1 / 0 / 21 | 0 / 8 / 14 | 1 / 8 | q20 | 없음 |

- 합계 45문항 × 2축 = 90축; P REQUIRED 6, S BENEFICIAL 25, 나머지 EXEMPT 59. BLOCKED 0.
- 31개 기존 그림 경로는 모두 존재. P PNG 다섯 건(2019 q07·11·17·22 및 2025 q17)을 직접 열었고, 2019 P q18 SVG 및 기존 해설 그림들과 JS에 기록된 수학·도형 의미를 정적 대조. 두 `VISUAL_AUDIT.md`에 45문항별 검산, P/S 판정 및 이유 기록.
- 수학 핵심 재검산: 2019 q06 F(t)=4(t−2)²+14, q11 y(36)=103/2, q19 m∈[−3,4), q21 a∈(0,1]∪[8,9), q23 k∈(−2,2); 2025 q17 팔각형 비인접 세 꼭짓점 16가지, q20 2√3<m<4, q22 k=7/6 또는 175/192. 그 외 전 문항은 VISUAL_AUDIT 표에 개별 기록.

## 공식 plan 보존·출처 연결·정적 패리티

- 기존 공식 plan 다섯 건 중 2019 q3·q5·q11·q19는 도형·capability·이름을 보존하며 낡은 `sourceConditions.mappedTo` 가상 참조 `PRESERVED_ARCHIVE_BANK`를 제거하고 실제 JSON 경로로 수정. 2025 q20은 수정 없이 유지.
- 신규 2019 q06 `polynomial-spike-v1` (최솟점), q21·q23 `number-line-figure-v1` (정답 구간) 3건만 생성. 기존 원본 SVG에 없는 설명을 S축에만 보완하고 P 문제 선공개 그림을 만들지 않음.
- 원문 `sourceQuote`는 계약상 지원되는 q06·q11과 기존 2025 q20에서 실제 JS에서 인용한 12~40자 값으로 검사. 2019 수직선 q3·q5·q19·q21·q23은 number-line-figure-v1 최상위 sourceQuote **비지원**이므로 NOT_APPLICABLE; sourceConditions 원천 조건 및 mappedTo는 필수 경로로 유지.
- `mappedTo`: 2019 7 plan의 14 sourceConditions 중 모두 실제 JSON 필드/배열 인덱스에 일치; 2025 q20 3 sourceConditions의 필드도 실재. 세부 대조는 각 시험의 `DRAWN_FEATURE_PARITY_AUDIT.md`에 기록.
- 원본 저장소 지정 NotoSansKR exact SHA `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 및 npm 의존성 준비 후 공식 `plan-lint.cjs` 실행: shallow **OK 8/FAIL 0/SKIP 0**, full **OK 8/FAIL 0/SKIP 0**.

## 제외·예외·산출 범위

- 원본 시험 JS, 기존 SVG·PNG·기타 자산, geometry production 엔진, 작업 외 시험지, Windows 큐를 변경·사용하지 않음.
- 신규 렌더: NOT_RUN; 신규 PNG: NOT_RUN; PC: NOT_RUN; 390px: NOT_RUN; A4: NOT_RUN; 픽셀 비교: NOT_RUN. 현행 원본 그림 파일을 연 동작은 신규 렌더가 아님.
- 원격 작업 도중 로컬 executor가 unavailable로 변경되어 커밋 전 `git diff --check`는 NOT_RUN. 파일 JSON 파싱·sourceConditions 경로 검증·기수행 공식 lint는 별개 검증으로 기록. GitHub 원격 PR/병합/파일별 SHA는 이 문서에서 사후 결과를 예단하지 않고 외부 실행 기록으로 최종 확인한다.
- 최종 원격 PR 병합 이후 main 파일별 blob SHA와 지정 원본 두 JS 및 비수정 q20 SHA를 대조하는 것이 완료 게이트다.
