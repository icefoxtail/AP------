# 고1 2024 금당고 2중간·강남여고 2기말 기출 SVG PLAN_ONLY

- 기준 main `646badd54759dedc4c5317fd68ca63d0f8485b3b`; 최근 #4112/#4121/#4122 완료분 및 #1985 충돌 시험지 제외. 열린 PR 188개 중 187개 변경 경로 조회(4,142개 경로, 중복 포함). 대상 JS/자산/plan 직접 충돌 없음. #1405 강남여고 4-slot 변경 경로는 비대상으로 보존. #956 기존 422 EVIDENCE_DEBT 유지, 재시도하지 않음.
- 현행 AGENTS `6efb525aa526edeb3413845e20d79f5784fbacbf`, archive/AGENTS `ea550cf69dde6fb60817ca1895341b80734908d2`, visual-svg `5fe26cf63f2aac18893a4626292e31a899740576`, AUTHOR_GUIDE `20ffcaf22119e78134ba6cd307d3a0351afd8637`, typebank-figure-plan-execution `8119da9a027949776b6f17be26b5ae0de045a375` 직접 확인. 해당 계약 집합 3단 포함/서로소, 유리함수 및 overlays 확인; set-diagram-v1.mjs 엄격 최상위 키 확인.
- 45문항/90축; 두 시험지 공식 plan 디렉터리 없음 확인. 연결 자산 30개(문제 PNG 8, 해설 SVG 22) 원격 존재 및 SVG title/desc 확인. PNG 픽셀 및 실제 SVG 표시 품질 NOT_RUN.
- 금당고 42축 {"KEEP":17,"EXEMPT":23,"BENEFICIAL":2}, 강남여고 48축 {"KEEP":12,"EXEMPT":35,"BENEFICIAL":1}, 합계 {"KEEP":29,"EXEMPT":58,"BENEFICIAL":3}. 신규 S plan 3개, P plan 0개. REQUIRED/BLOCKED 0.

## 신규 plan 수학 검산

- 금당 q13: b=0 또는 1, c=1,1/2,1/3 후보와 Q의 원소 a를 전수 검사해 (2,0,1) 유일 확인. 3단 포함 및 원소 소속 직접 검증.
- 금당 q14: 일요일 인원 정수 t를 0~228 전수 조사하여 가능한 91가지의 최대 토요일 단독 110, 일요일 90, 공통 0, 미시청 28 확인.
- 강남 q21: k=6이면 y=2x/(x-3), x<0에서 양수, 원점 통과; k=7에서는 네 사분면의 예시 좌표 직접 대입 및 k>6 조건 확인.
- JSON 3/3; 원문 인용 3/3(12~40자); mappedTo 13/13. 집합 plan 2개는 실제 엄격 계약상 sourceQuote가 최상위 허용 키가 아니므로 sourceConditions의 인용으로 보존. 작성기 별도 인용 게이트 NOT_RUN. 수학 검산은 JS 계산 및 유한 경우 전수로 수행; 별도 외부 검수자 없음.
- 강남 q11: 십의 자리 0의 포함 여부는 현행 해설의 양의 배수 해석과 구분할 원문·정답 검토 사항. 이 PR에서는 수정하지 않음. 강남 q19의 인접관계는 현행 해설 기준이며 PNG 실물 확인 NOT_RUN.

## 후속 검증

공식 shallow/full lint, 비렌더 테스트, 정규 로컬 diff --check, 렌더 및 학생 화면/픽셀 parity NOT_RUN. 기존 JS·SVG·PNG·엔진·타 WIP 변경 금지. 후속 Codex 공식 실행 및 렌더. 신규 파일 6개만 운영병합.
