# 2021 팔마중 중2 2학기 중간 유사 — P/S 독립 SVG 감사 (PLAN_ONLY)

- 최신 기준: `archive/exams/similar/middle/m2/2mid/21_팔마중_2학기_중간_중2_유사.js`; 24문항·48개 독립 P/S 축. `standardCourse=중2`, `curriculum=2015` 전 문항 확인. 해당 exact-stem 공식 production plan 사전 0개. 레거시 `_plans`는 공식 plan과 분리.
- 원래 문제 SVG 19개는 JS image와 저장소의 실제 경로 19/19 대조. XML 루트 SVG 수, `role=img`, `title/desc`, ARIA 제목/설명 존재 19/19 정적 확인; 기존 바이트·자산·JS는 변경하지 않음. 이 검사는 브라우저 렌더·픽셀·완전한 DRAWN_FEATURE_PARITY가 아님.
- P와 S는 각 행에서 독립 판정. `KEEP`은 기존 문제 SVG 보존, `EXEMPT`는 새 공식 그림 없이도 주어진 정보·풀이식 전달 가능, `PLAN`은 기존 문제축에 없는 결정적 해설 관계의 신규 plan, `BLOCKED_CONTENT`는 내용 모순으로 시각화 확정 불가.

| qid | 문제 P축 감사 | 해설 S축 감사·독립 검산 |
| --- | --- | --- |
| 01 | KEEP — B=C·AB/AC 표기 | EXEMPT — 2x−5=x+4 → x=9 |
| 02 | EXEMPT — BA=BC·BD=DC=CA가 문자로 정의됨 | EXEMPT — x+2x+2x=180° → ADC=72° |
| 03 | KEEP — 직각삼각형 두 개와 직각표식 | EXEMPT — AAA만 합동 불충분(①) |
| 04 | BLOCKED_CONTENT — 기존 SVG 보존, 선택지 결함 | BLOCKED_CONTENT — ㄴ·ㄷ·ㄹ·ㅁ 참인데 해당 선택지 없음; ⑤는 ㄴ 누락 |
| 05 | EXEMPT — 삼각형의 외심·내심 성질 판단 | EXEMPT — 세 변까지 등거리는 내심, ③ |
| 06 | KEEP — M 중점·MD=ME·수선 | EXEMPT — RHS로 B=C=(180−116)/2=32° |
| 07 | KEEP — 외심 O·23°/32° | EXEMPT — BOC=110°, OBC=35°, 합145° |
| 08 | KEEP — 내심 I·D/E·84°/78° | EXEMPT — a+b=90−c/2, a+c=78, b+c=84 → c=48° |
| 09 | KEEP — 외접원·내접원·빗금 | EXEMPT — R=10,r=4, 차집합 84π |
| 10 | KEEP — 이웃각 7x/5x | EXEMPT — D=B=180×5/12=75° |
| 11 | KEEP — 평행사변형 대각선 교점 O | EXEMPT — ㄱ·ㄷ·ㄹ·ㅁ 참, ② |
| 12 | KEEP — OA=OC·OB=OD 표시 | EXEMPT — (나)는 COD, OCD가 아님(④) |
| 13 | EXEMPT — 네 삼각형 넓이의 문제조건은 문자로 확정 | PLAN q13-S — 13+17=11+19, P 분할면과 넓이 17을 직접 대응 |
| 14 | KEEP — 평행사변형 대각선 | EXEMPT — OA=OD → AC=BD → 직사각형(③) |
| 15 | EXEMPT — 사각형 포함관계 참거짓 | EXEMPT — 90° 각 하나로 직사각형 보장 불가(⑤) |
| 16 | KEEP — 닮은 사각형 AB6·EF9·AD8 | EXEMPT — EH=8×9/6=12 |
| 17 | KEEP — 두 닮은 원뿔 | EXEMPT — 큰 108π, 작은 32π, 차76π |
| 18 | KEEP — AC 위 D·다섯 길이 | EXEMPT — ABC~ADB 비 3:2, ③·⑤ |
| 19 | EXEMPT — A 직각·H 수선의 발 문장 정의 | EXEMPT — BC=36/5, CH=11/5 |
| 20 | KEEP — 직사각형·EF 수직이등분 | EXEMPT — DE:20=10:16 → DE=25/2 |
| 21 | KEEP — 이등변삼각형·외심 O·내심 I | EXEMPT — B64°, ABI32°, ABO26°, IBO6° |
| 22 | KEEP — 내심 I·세 중심각 | EXEMPT — AIC=100°, B=20° |
| 23 | KEEP — CD 중점 M·AM 연장 P | EXEMPT — AMD≡PMC, BP=7+7=14 |
| 24 | KEEP — 접기·BD·P·Q | EXEMPT — DQ10, DQP~BCD, PD25/2 |

## 보존·판정

- 신규 q13-S plan은 실제 넓이 11·13·19·17을 만족하는 평행사변형 분할을 별도로 검산한다. q04는 **새 CONTENT_OPEN**: 해설이 ㄴ을 참이라고 설명하지만 선택지 ⑤(정답)는 ㄴ을 포함하지 않으며, ㄴ·ㄷ·ㄹ·ㅁ을 모두 포함한 선택지가 없다. JS·정답·SVG는 PLAN_ONLY 범위 밖이므로 고치지 않음. P/S 두 축 모두 BLOCKED_CONTENT로 보존.

- **SOURCE_FEATURE_MAP:** 신규 해설 plan의 점·선·면적 또는 중점·무게중심은 원문·풀이와 정적 대조. `sourceQuote`는 원문 연속 12~40자, `sourceConditions.mappedTo`는 실제 엔진 입력 필드, `newVisualInformation`은 그림으로 추가되는 관계를 설명한다. `sourceQuote`를 금지하는 통계 capability를 쓰지 않았다.
- **NOT_RUN:** 렌더·이미지 생성·기존 SVG 복구·JS 이미지 연결·Chrome·실제 생성 SVG의 `DRAWN_FEATURE_PARITY`·학생 PC/390px·A4·인쇄·게시·배포. 엔진·메타·4-slot·레거시 plan·큐 파일 무수정.
