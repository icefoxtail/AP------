# 2026 매산고 고2 1학기 중간 기하 유사2 — P/S 독립 시각 감사 (2026-11-30)

- 현행 JS: `archive/exams/similar/high/h2/1mid/26_매산고_1학기_중간_고2_기하_유사2.js` (main blob `1246c66c4c9e71d121501a41f43445c03970bcae`).
- 원본 참조: `archive/exams/original/high/h2/1mid/26_매산고_1학기_중간_고2_기하.js` (blob `c727b51be75bbb117c5ae67804d7bc4943bba0da`). sourceQid 21/21 존재. 현재 JS를 판단의 우선 근거로 사용하고, 원본 그림은 배치·문맥 검산에 사용했다.
- 시작 main `8f4203aac5529f3ab214c9723da4111473fa4e59`. 정확히 21문항, P=21축, S=21축. **REQUIRED 6 / BENEFICIAL 18 / EXEMPT 18**(42축). 여기서 PLAN은 Draft #3368의 *미병합·미렌더* plan이며 학생에게 연결된 그림이라는 뜻이 아니다.
- 현행 연결 그림: 문제 q04 SVG, q08/q12/q13/q15/q18 PNG(6개); 해설 q08/q13/q18 SVG(3개). 모두 파일 존재를 확인했고 q04·q13 SVG 및 q08/q13/q15/q18 PNG의 기호·점 이름·상대 배치를 직접 확인했다. 연결 참조/원본과 Draft plan은 덮어쓰지 않는다.

| qid | 문제(P) 독립 판단 | 해설(S) 독립 판단 | 독립 수학 검산·기존 그림 대조 |
| --- | --- | --- | --- |
| 01 | EXEMPT — 다섯 방정식 판별, 그림 선택지가 아님 | EXEMPT — ⑤ 인수분해가 결정적 | `x²−y²=(x−y)(x+y)`, 두 직선이므로 ⑤ |
| 02 | EXEMPT — 평면 결정의 정의 자체를 묻는 문장 | EXEMPT — 직선 위 점은 별도 평면 결정조건이 아님 | 평면 결정 ①②③⑤, ④는 무수히 많은 평면 |
| 03 | EXEMPT — 완전제곱 가능한 식 | BENEFICIAL — PLAN #3368 `q03-solution`, 타원 중심/축 | `2(x−2)²+5(y+2)²=10`, 중심 (2,−2), ① |
| 04 | REQUIRED — 기존 `q4_question-v2.svg`에 ABCD-EFGH 배치; PLAN #3368 `q04-problem` | BENEFICIAL — PLAN #3368 `q04-solution`, 수직 모서리와 양쪽 면 | CG는 윗면 ABCD와 아랫면 EFGH 양쪽에 수직, ③. 원본 SVG 꼭짓점 대응 확인 |
| 05 | EXEMPT — 쌍곡선 계수/절편이 전부 제시됨 | BENEFICIAL — PLAN #3368 `q05-solution`, 접선 기울기 | `16=5m²−4`, 양의 m=2, ⑤ |
| 06 | EXEMPT — 타원/접점 좌표가 명시됨 | BENEFICIAL — PLAN #3368 `q06-solution`, 접선과 절편 삼각형 | `4x+5y=25`, 절편 25/4,5, 넓이 125/8 |
| 07 | EXEMPT — 초점·직선 거리의 기호 조건 | BENEFICIAL — PLAN #3368 `q07-solution`, 초점 이동/거리 | 위 초점 (1,k+4), 거리 `4|k|/5=4`, 곱 −25 |
| 08 | REQUIRED — 기존 `q8.png` 정사각뿔 A-BCDE; PLAN #3368 `q08-problem` | BENEFICIAL — 기존 `q8-solution.svg` 보존, PLAN #3368 `q08-solution` 이면각 단면 | AM=√3s/2, OM=s/2 → cos θ=1/√3, ③. PNG 꼭짓점 확인 |
| 09 | EXEMPT — 접선 후보의 식이 보기로 제공됨 | BENEFICIAL — PLAN #3368 `q09-solution`, 접선/점근선 위치 | `n²=4m²−9`, ②에서 16=16만 참 |
| 10 | EXEMPT — 공간 명제의 진위 판별, 특정 배치 없음 | EXEMPT — 평면 z=0과 법선 방향의 반례·논리 완결 | ㄱ 거짓, ㄴ·ㄷ 참 → ④ |
| 11 | EXEMPT — 포물선과 타원 중심으로 접선 식 결정 | BENEFICIAL — PLAN #3368 `q11-solution`, 중심 관통 접선 | 타원 중심 (−2,3), `b=8,a=8`, 접선 `y=x/2+4`, x절편 −8 |
| 12 | REQUIRED — 기존 `q12.png` 정사면체/무게중심 G; PLAN #3368 `q12-problem` | BENEFICIAL — PLAN #3368 `q12-solution`, 정사영 T,G′ | 투영 G′의 AC에 대한 높이 4/9, 넓이 `64√3/9`, ⑤ |
| 13 | REQUIRED — 기존 `q13.png` 점근선·접선·P; PLAN #3368 `q13-problem` | BENEFICIAL — 기존 `q13-solution-v3.svg` 및 PLAN #3368 `q13-solution` | 접선 y=2x−6; U(6,6), V(2,−2), 둘레 `8√2+4√5`. **현행 SVG는 교점 이름 A/B를 사용해 JS의 U/V와 다름**; Draft plan은 U/V로 정정해 둠. 시각적 parity 미완료 |
| 14 | EXEMPT — 삼수선 조건·길이가 텍스트에 있음 | BENEFICIAL — PLAN #3368 `q14-solution`, 직각삼각형 PAH | AH=6, PH=10 → PA=8, ⑤ |
| 15 | REQUIRED — 기존 `q15.png` 포물선·준선·BF 교점 C; PLAN #3368 `q15-problem` | BENEFICIAL — PLAN #3368 `q15-solution`, 길이 2:1·정삼각형 | a=3p, BF=4p, BC:CF=2:1, p=3 → AF=12. 원본 PNG에서 B,C,F 순서 확인 |
| 16 | EXEMPT — P(0,4)와 쌍곡선 식만 필요 | BENEFICIAL — PLAN #3368 `q16-solution`, 두 접선 비교 | `16=7m²−12`, m=±2, 두 직선 모두 |
| 17 | EXEMPT — 빈칸은 판별식 항등식 | BENEFICIAL — PLAN #3368 `q17-solution`, 쌍곡선과 접선 위치 | x항 −2a²mn, D/4a²b²=`n²+b²−a²m²`. **JS category는 '타원의 접선'이지만 발문은 쌍곡선**(범위 밖 메타 결함) |
| 18 | REQUIRED — 기존 `q18.png` 정육면체의 L/M; PLAN #3368 `q18-problem` | BENEFICIAL — 기존 `q18-solution.svg`과 PLAN #3368 `q18-solution`, 수선 MN | DL²=52, DM²=45, LM²=73 → MN²=549/13, 넓이 `3√61`. PNG·SVG의 점 소속 확인 |
| 19 | EXEMPT — 수직 조건의 참·거짓 판단을 요구, 문제 그림은 결론 힌트 우려 | BENEFICIAL — PLAN #3368 `q19-solution`, 반례와 추가 수선 | 2)는 l에만 수직; PO⊥OH 추가하면 α의 독립 두 방향에 수직 |
| 20 | EXEMPT — 접점/축이 수치로 정해짐 | BENEFICIAL — PLAN #3368 `q20-solution`, 접선과 법선·절편 | 접선 3x+2y=12, Q(4,0), R(−5/2,0), QR=13/2 |
| 21 | EXEMPT — 초점·주축·점 배열을 조건으로 모두 명시 | BENEFICIAL — PLAN #3368 `q21-solution`, 단 c=5의 대표 배치만 | 둘레 `2PF+12=32` → PF=10, PF′=16, `2c=10 또는 16`, c=5,8, 곱 40. **c=8 패널은 Draft에 없음**; 선택적 보조 그림인지 시각 검수에서 판정 필요 |

## Draft #3368 보존 검증과 차단

- 24개 공식 JSON은 #3368에서만 추가 예정이며, **이 감사서 PR은 그 JSON의 바이트를 수정하거나 복제하지 않는다**. 해당 계획의 P 6개와 S 18개를 위 표에 대응시켜 계획 누락 0건을 확인했다. 본 사이클 신규 geometry plan은 0개다.
- Draft HEAD `26a8c14f0f5f7e807d041761e43ace4b079454ee`에서 원문·sourceConditions를 읽어 정적 검사: `sourceConditions[].mappedTo` 실재 필드 **71/71**, `newVisualInformation` **24/24**. `sourceQuote` **18/24 누락**, 존재 6개 중 4개는 현행 JS 연속 문자열, **q15-P/S 2개는 현행 문장과 불일치**. 존재하는 인용 중 q04-P=56자, q08-S/q13-S=41자는 캠페인 12~40자 권고를 넘음(엔진의 `solid` 계약은 최대 200자로 별도). 누락/불일치는 원 Draft 담당자에게 되돌릴 독립 수리 항목이며 여기서 덮어쓰지 않는다.
- q13 현재 연결 SVG는 A/B 라벨과 JS U/V가 불일치한다. Draft의 q13-S는 U/V 좌표를 사용하지만 **실제 출력·교점 소속·학생 가독성**을 검사하기 전에는 교정 완료로 계산하지 않는다.
- q21의 c=8 경우는 해설 텍스트에서 검산했지만 Draft SVG는 c=5만 그림으로 나타낸다. 두 해를 모두 도형에 표현할지 판단할 근거는 실제 엔진 렌더·독립 리뷰에 남겨 둔다.
- 공식 linter에 24개 기존 plan을 개별 파일 glob으로 넣고 고정 의존성 환경에서 확인했다. **shallow 24/24 PASS, full 24/24 PASS, FAIL 0, SKIP 0** (#3368 전체는 각 27/27). 단 lint는 원문 인용 품질과 화면 출력의 통과를 뜻하지 않는다.
- 공식 `render-plan.mjs`는 동일 사이클 순천고 신규 q10-S로 실제 실행했으나 `ARCHIVE_PREFLIGHT_FAIL`: 브라우저 wrapper `/usr/bin/chromium`이 실제 `/usr/lib/chromium/chromium`을 찾지 못한다(`chromium --version` exit 127). Playwright 고정 버전 Chromium 다운로드도 HTTP 403으로 차단됐다. **SVG/PNG 산출·390px/A4·학생 화면·기존 그림 pixel parity = NOT_RUN**, PASS로 기록하지 않는다.
- 원본 PNG/SVG, 현행 JS, 레거시 `*_plans`, 엔진, Windows 큐는 모두 불변. 이 문서는 감사 결과만 저장하며, 미렌더 plan은 기존 Draft에 그대로 보존한다.
