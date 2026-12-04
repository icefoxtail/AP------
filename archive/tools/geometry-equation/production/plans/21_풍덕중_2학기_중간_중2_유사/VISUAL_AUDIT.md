# 2021 풍덕중 중2 2학기 중간 유사 — P/S 독립 SVG 감사 (PLAN_ONLY)

- 최신 기준: `archive/exams/similar/middle/m2/2mid/21_풍덕중_2학기_중간_중2_유사.js`; 25문항·50개 독립 P/S 축. `standardCourse=중2`, `curriculum=2015` 전 문항 확인. 해당 exact-stem 공식 production plan 사전 0개. 레거시 `_plans`는 공식 plan과 분리.
- 원래 문제 SVG 12개는 JS image와 저장소의 실제 경로 12/12 대조. XML 루트 SVG 수, `role=img`, `title/desc`, ARIA 제목/설명 존재 12/12 정적 확인; 기존 바이트·자산·JS는 변경하지 않음. 이 검사는 브라우저 렌더·픽셀·완전한 DRAWN_FEATURE_PARITY가 아님.
- P와 S는 각 행에서 독립 판정. `KEEP`은 기존 문제 SVG 보존, `EXEMPT`는 새 공식 그림 없이도 주어진 정보·풀이식 전달 가능, `PLAN`은 기존 문제축에 없는 결정적 해설 관계의 신규 plan, `BLOCKED_CONTENT`는 내용 모순으로 시각화 확정 불가.

| qid | 문제 P축 감사 | 해설 S축 감사·독립 검산 |
| --- | --- | --- |
| 01 | EXEMPT — 일차방정식 후보 표기 | EXEMPT — ㄱ,ㄹ만 두 미지수 일차방정식(2개) |
| 02 | EXEMPT — 순서쌍 대입형 | EXEMPT — (1,−2)는 2x−3y=8 ≠7 |
| 03 | EXEMPT — x−y=4 대입 | EXEMPT — 2a−(a+1)=4 → a=5 |
| 04 | EXEMPT — 연립식 다섯 보기 | EXEMPT — (−1,2)는 ③ 두 식만 만족 |
| 05 | EXEMPT — 대입법 가~마 | EXEMPT — y=2, x=3이므로 마=−3은 오류(⑤) |
| 06 | EXEMPT — 소거법 판정 문장 | EXEMPT — x=1,y=3; ①·④ 부호·소거 오류 |
| 07 | EXEMPT — 소수·분수 연립식 | EXEMPT — x=y=−1 → k=8 |
| 08 | EXEMPT — 자리 바꾸기 문장 | EXEMPT — 100y+50+x=(100x+50+y)−198(⑤) |
| 09 | EXEMPT — 함수 판별 문장 | EXEMPT — 나머지와 정삼각형 둘레만 유일 대응(②⑤) |
| 10 | EXEMPT — 함수값 대입 | EXEMPT — a=3, b=−2, ab=−6 |
| 11 | KEEP — 닮은 사각형·각 C75°·EH8 | EXEMPT — 대응변은 일반적으로 같지 않음(③) |
| 12 | EXEMPT — 정다각형·구 참거짓 | EXEMPT — 정오각형·구만 항상 닮음(①④) |
| 13 | KEEP — 사각기둥 3cm·6cm·(나)96cm³ | EXEMPT — 부피비 1:8, 96/8=12(④); 2020 풍덕 q13 OPEN과 구분 |
| 14 | KEEP — 삼각형 두 개·B/E55° | EXEMPT — 10:5=14:7 → SAS 닮음(②) |
| 15 | KEEP — AC 위 D·42°·8/10 | EXEMPT — AD=8²/10=32/5 |
| 16 | KEEP — 직각삼각형·고도 AD6·BD3 | EXEMPT — DC=6²/3=12 |
| 17 | KEEP — 평행사변형·연장선 F/E | EXEMPT — AF12, BE=6×3/12=3/2, EC=9/2 |
| 18 | KEEP — 사다리꼴·M/N·P/Q | PLAN q18-S — MP=5, MQ=9, PQ=4 |
| 19 | KEEP — 삼각형 무게중심 G와 면적 음영 | EXEMPT — GDC=42/(2×3)=7 |
| 20 | KEEP — 중선 AD·두 무게중심 G/G' | PLAN q20-S — GG'=4, G'D=2, GD=6, AD=18 |
| 21 | KEEP — 중점 E·F 및 G·중선 | PLAN q21-S — AFE/ABC=1/8, GEF/AFE=1/3 → 1/24 |
| 22 | EXEMPT — 연립식 두 쌍 | EXEMPT — x=3,y=1; a=−1,b=−2 |
| 23 | EXEMPT — 밀가루·설탕 연립 모델 | EXEMPT — 2x+y=14,x+2y=13 → (x,y)=(5,4) |
| 24 | KEEP — ADE~ACB 각·AD6·AC10 | EXEMPT — 넓이 27×25/9=75; 나머지 48 |
| 25 | KEEP — 제품 A/B 정사면체 그림 | EXEMPT — 4:8의 부피 1:8, A7V < B8V |

## 보존·판정

- 신규 q18-S·q20-S·q21-S 3개는 기존 문제 SVG가 표시하지 않은 중점선 분할·중첩 무게중심·면적비를 추가한다. q13의 현재 2021 시험지 `3:6→1:8`, `96/8=12`는 성립한다. 앞선 **2020 풍덕중 q13 BLOCKED_CONTENT**는 다른 stem이므로 상태를 해제하거나 이번 q13과 혼동하지 않음.

- **SOURCE_FEATURE_MAP:** 신규 해설 plan의 점·선·면적 또는 중점·무게중심은 원문·풀이와 정적 대조. `sourceQuote`는 원문 연속 12~40자, `sourceConditions.mappedTo`는 실제 엔진 입력 필드, `newVisualInformation`은 그림으로 추가되는 관계를 설명한다. `sourceQuote`를 금지하는 통계 capability를 쓰지 않았다.
- **NOT_RUN:** 렌더·이미지 생성·기존 SVG 복구·JS 이미지 연결·Chrome·실제 생성 SVG의 `DRAWN_FEATURE_PARITY`·학생 PC/390px·A4·인쇄·게시·배포. 엔진·메타·4-slot·레거시 plan·큐 파일 무수정.
