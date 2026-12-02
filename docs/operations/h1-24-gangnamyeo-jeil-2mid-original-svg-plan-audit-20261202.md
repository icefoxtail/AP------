# 고1 2024 강남여고·제일고 2중간 기출 SVG PLAN_ONLY

- 기준 main `42f61ca284e574754058ea9e2a961a381066bc84`. #4112/#4121 완료분 제외; #1985와 충돌한 23 매산여고 제외. 열린 PR 188건 제목·본문 확인, 187건 변경 경로 조회, 4142개 경로(중복 포함) 대상 직접 충돌 0. #956은 직전 GitHub 422 EVIDENCE_DEBT 유지(재시도 없음).
- 현행 AGENTS `6efb525aa526edeb3413845e20d79f5784fbacbf`, archive/AGENTS `ea550cf69dde6fb60817ca1895341b80734908d2`, visual-svg `5fe26cf63f2aac18893a4626292e31a899740576`, AUTHOR_GUIDE `20ffcaf22119e78134ba6cd307d3a0351afd8637` 직접 확인. 해당 계약 3-3, 3-4, 3-12, 4절 확인. 이전 동일 판본 공통 계약 재사용.
- 원문 두 파일 46문항/92축, 기존 공식 plan 디렉터리 없음. 원격 연결 자산 27개(문제 PNG 5, 해설 SVG 22), SVG title/desc 22개 확인. PNG 픽셀과 실제 SVG 표시 품질 NOT_RUN.
- 강남여고 48축 {"KEEP":14,"EXEMPT":32,"BENEFICIAL":2}, 제일고 44축 {"KEEP":10,"EXEMPT":31,"BENEFICIAL":3}, 합계 {"KEEP":24,"EXEMPT":63,"BENEFICIAL":5}. 신규 S plan 5개, P plan 0개.

## 신규 수학 검산

- 강남 q18: a=2에서 g(1)=4, g'(1)=0, a=-2에서 g(-1)=4; 치역 하한 4. q20: a=2,b=1에서 양쪽 경계값 0, 오른쪽 꼭짓점 x=1. 
- 제일 q03: 4원소 전체집합에서 256개 A/B 조합을 독립 Boolean 계산하여 ① B⊂A, ②~⑤ A⊂B 동치 확인. 중첩 원은 엄격 포함인 일반 예시; 등집합도 가능. q08: k=26/5에서 근 1/5,5, 꼭짓점 (13/5,-144/25). q22: a=2,b=-4에서 양쪽 경계값 1, 왼쪽 도함수 0, 오른쪽 도함수 -2; 두 치역 y>1과 y≤1.
- JSON parse 5/5, 원문 인용 5/5(12~40자), mappedTo 23/23. 합성 VENN q03은 엄격 패널 계약에 맞춰 인용을 sourceConditions에 두었으며 최상위 별도 인용 게이트 NOT_RUN. 독립 수학 계산은 JS의 직접 대입과 유한집합 전수로 수행, 공식 엔진 검사 아님. 별도 외부 검수자 없음.

## 남은 검사

공식 shallow/full lint, 비렌더 테스트, 정규 로컬 diff --check, 렌더 및 학생 화면/픽셀 parity NOT_RUN. 기존 JS·SVG·PNG·엔진 및 타 WIP 보존. 후속 Codex가 공식 실행·렌더 담당. 신규 8개 파일만 운영병합 대상.
