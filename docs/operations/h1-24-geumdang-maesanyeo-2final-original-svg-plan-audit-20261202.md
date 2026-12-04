# 고1 2024 금당고·매산여고 2기말 기출 SVG PLAN_ONLY

- 기준 main `cd7c1952a32cb929fe434e184de450bfe954c8ff`; 최근 #4112/#4121/#4122/#4127 완료분 및 #1985 충돌 시험지 제외. 열린 PR 192개 제목·본문 확인, 191개 변경 경로 조회(4,147개 경로, 중복 포함). 대상 JS/자산/plan 직접 충돌 없음. #1405 두 시험지 4-slot 변경은 비대상 보존. #956 기존 422 EVIDENCE_DEBT 유지, 재시도하지 않음.
- 현행 AGENTS `6efb525aa526edeb3413845e20d79f5784fbacbf`, archive/AGENTS `ea550cf69dde6fb60817ca1895341b80734908d2`, visual-svg `5fe26cf63f2aac18893a4626292e31a899740576`, AUTHOR_GUIDE `20ffcaf22119e78134ba6cd307d3a0351afd8637`, typebank-figure-plan-execution `8119da9a027949776b6f17be26b5ae0de045a375`, common `48df1d7db6e91e8f087bad9fb8ce6a05106ff702`, outcome-method-review `909dfdc6a30abcc9625a2450e55765796f65ec82` 직접 확인. AUTHOR_GUIDE 3-2/3-14/3-15/3-40 계약 확인.
- 44문항/88축. 공식 plan 디렉터리 미존재 확인. 연결 자산 32개(문제 PNG 5, 해설 SVG 27) 원격 존재 및 SVG title/desc 확인. 일부 title이 x로 짧아 현행 caption을 함께 근거로 삼음. PNG 픽셀 및 실제 SVG 표시 품질 NOT_RUN.
- 금당고 42축 {"KEEP":14,"EXEMPT":25,"BENEFICIAL":2,"BLOCKED":1}, 매산여고 46축 {"KEEP":14,"EXEMPT":30,"BENEFICIAL":2,"BLOCKED":0}, 합계 {"KEEP":28,"EXEMPT":55,"BENEFICIAL":4,"BLOCKED":1}. REQUIRED 0; 신규 S plan 4개, P 0개. BLOCKED 1축은 기존 그림 표기 충돌 의심 및 원본 보존 요구에 따른 후속 검토.

## 신규 plan 검산

- 금당 q20: g(2)=2, g(4)=4; g(5/2)=3 및 도함수 1; g(3+√2)=7/2+√2. t=0과 1/2 각각 두 교점. 무리함수 조각에서 t=1/2-(u-1)^2/2, 이차 조각에서 t=(x-2)(x-4)/2의 증가를 확인. 표시 창은 유한 표시 범위이다.
- 금당 q21: k=3에서 x²+3x+2=0, A(-2,1), B(-1,2), C(2,-1), 모두 xy=-2, AB 기울기 1, BC 기울기 -1, AC²=20. 원점 대칭 및 실제 길이 조건 확인. A/B를 서로 바꾸는 대칭적 선택도 가능.
- 매산여고 q01: a=2일 때 x<0에서 y=3, x≥0에서 y=x+3. 동일 값 3에 여러 입력 대응; 일대일 실패. 경계 연결점 (0,3).
- 매산여고 q18: 왼쪽 t=1/2에서 x=-13/4,y=1/2,k=-11/4, 미분 기울기 -1; 오른쪽 t=0에서 (5,0), k=5. 두 영역의 k 범위는 각각 k≤-11/4, k≥5로 분리.
- JSON 4/4, 원문 인용 4/4(12~40자), mappedTo 25/25. 수학 독립 검산은 직접 대입·식 전개로 수행; 별도 외부 검수자 없음.

## 남은 사항

금당 q17-P: 기존 caption에서 A/B 명칭 불일치를 명시. PNG 실물 미관측으로 충돌 확정 아님; 현행 문제 원본과 JS를 변경하지 않고 후속 확인 요청. 매산여고 q17의 제한 정의역 해석은 기존 풀이를 유지하고 내용 검토 대상으로 별도 표시. 공식 shallow/full lint, 비렌더 테스트, 정규 로컬 diff --check, 렌더 및 학생 화면/픽셀 parity NOT_RUN. 기존 JS·SVG·PNG·엔진·타 WIP 보존. 후속 Codex 공식 실행 및 렌더. 신규 7개 파일만 병합 대상.
