# 24_금당중_1학기_기말_중2_유사 — P/S 전수 감사 (PLAN_ONLY)

- 기준 main 65bc539cb87b5260978813acea7e59ed26d1cc0a, JS blob bd054612d6a641428cbcd25f6d707c36fccc4d42, 25문항/50축. 현행 AGENTS·archive AGENTS·visual-svg·common·outcome-method-review·git-evidence·typebank-figure-plan-execution·AUTHOR_GUIDE (blob 20ffcaf22119e78134ba6cd307d3a0351afd8637) 원격 본문 조회. 적용 §2·3-8·3-9·3-14·3-40. P/S 독립 필요성 판정. 기존 production plan 0(직전 main 디렉터리 404 확인).

| qid | P 판정 | S 판정 및 검산 |
|---|---|---|
| 01 | EXEMPT — 식 계산 | EXEMPT — A-4B=7x-13y |
| 02 | EXEMPT — 식 역산 | EXEMPT — 5x²+3x-2-2(3x²-x+4)=-x²+5x-10 |
| 03 | EXEMPT — 괄호 정리 | EXEMPT — 8x-y, ab=-8 |
| 04 | EXEMPT — 전개 | EXEMPT — 9x²-11x, 합 -2 |
| 05 | EXEMPT — 단항식 나눗셈 | EXEMPT — 3x²+4x-8 |
| 06 | EXEMPT — 부등식 분류 | EXEMPT — ①⑤ |
| 07 | EXEMPT — 부등호 | EXEMPT — a≥b, ⑤는 일반적으로 거짓 |
| 08 | EXEMPT — 일차부등식 | EXEMPT — x≥9, 8 제외 |
| 09 | EXEMPT — 최댓값 | EXEMPT — (3a-6)/2=6 → a=6 |
| 10 | EXEMPT — 해집합 동일 | EXEMPT — x≤-17, (2-3a)/2=-17 →12 |
| 11 | EXEMPT — 기존 평행사변형·대각선 SVG | EXEMPT — 엇각 38,47 합85; 기존 주어진 각 그림 재사용 |
| 12 | EXEMPT — 기존 변 비 SVG | BENEFICIAL q12-solution.plan.json — 반둘레15, AB=CD=6, AD=9 |
| 13 | EXEMPT — 기존 두 이등분선 SVG | BENEFICIAL q13-solution.plan.json — BE=CF=x, BC=y, B-F-E-C; EF=2x-y |
| 14 | EXEMPT — 기존 115°·65°·8cm SVG | BENEFICIAL q14-solution.plan.json — 합180으로 평행, 길이8 동일 |
| 15 | EXEMPT — 정사각형 판정 | EXEMPT — ②③ 직사각형 조건만, ①④⑤ 두 조건 |
| 16 | EXEMPT — 기존 접힌 선·절단 8cm SVG | BENEFICIAL q16-solution.plan.json — 펼친 마름모, 대각선 수직이나 서로 다름; ①⑤ 거짓 |
| 17 | EXEMPT — 기존 일반 사각형 SVG | BENEFICIAL q17-solution.plan.json — ⑤ 한 쌍 대변 평행·동길이→평행사변형, 대각선 직교→마름모 |
| 18 | EXEMPT — 기존 네 이등분선 SVG | CONTENT_OPEN — CONTENT_OPEN: AB≠BC만으로 안쪽 사각형이 정사각형 아님을 보장 못함. 예: 6×4 직사각형 A(0,4),B(0,0),C(6,0),D(6,4), 이등분선 교점 (2,2),(3,3),(4,2),(3,1)은 정사각형. 따라서 ②가 참일 수도 있음. 원문 조건 보완 필요 |
| 19 | EXEMPT — 사각형 분류 | EXEMPT — 평행사변형·정사각형·직사각형·마름모 4개 |
| 20 | EXEMPT — 중점 연결 문장 | BENEFICIAL q20-solution.plan.json — 일반 평행사변형의 중점 사각형은 평행사변형, 직사각형 보장 없음 |
| 21 | EXEMPT — 문장으로 등변사다리꼴 조건 충분 | BENEFICIAL q21-solution.plan.json — ADB=ABD=28, C=56, BDC=96 |
| 22 | EXEMPT — 식 정리 | EXEMPT — -5x+8y=21 |
| 23 | EXEMPT — 시간 부등식 | EXEMPT — x/10+1/4+(8-x)/5≤3/2 → x≥7/2 |
| 24 | EXEMPT — 기존 사다리꼴·대각선·영역14 SVG | BENEFICIAL q24-solution.plan.json — 같은 높이·밑변으로 OAB=ODC=14, 비2:5 → OBC35 |
| 25 | EXEMPT — 기존 대각선·a,b 각 SVG | EXEMPT — a=b→OC=OD→AC=BD; a+b=90→COD 직각; 기존 P와 두 경우의 텍스트 재사용 |

## 증거·보존
- P EXEMPT 25; S BENEFICIAL 8, CONTENT_OPEN 1, EXEMPT 16. REQUIRED 0. 기존 문제 이미지 9개 원격 SVG title/desc 및 라벨 글리프 정적 검토: 11:472e63c6398c8c17b2dd3ac1cad2c18bddf96293, 12:bf4eadf00691b5d31a7ea4af66df8c0c82152b43, 13:ea5d6e2b737da4f27078f92d3a5cc7c1f861a668, 14:0ac1a84e63040f404fe12256fb53fd484a1c125c, 16:ab5624eda9e7a550d6bffb448273c7b3dd309b58, 17:5695183aa42edfdd939a00f4aa9e5db448de630a, 18:eb609850ab392d4914f29bce253531fc7f76803b, 24:801ced47b5dcc9a608ebbc297a0b92914bc2305c, 25:b2d285eb3cdf817054df58c0c803cf03a17dd68d. 실제 렌더·정답 노출/가독성 픽셀 검수 NOT_RUN. 기존 이미지 재사용 또는 발문만으로 해결 가능 판단. 새 S는 신규 시각관계를 실제 plan에 추가.
- 금당 q18의 원문 조건 문제는 JS 수정 범위 밖; 기존 WIP·OPEN·ENGINE_CAPABILITY_PENDING 보존. 금당 q13·16·17·20은 수학 조건을 만족하는 예시 배치. q21 POLAR_POINT 각도 작도. q24 실제 넓이 비를 보존한다. 삼산 q12 대표 개형 계수는 예시.
- 열린 PR 188건 제목/본문, 187건 변경 경로 직접 확인 결과 대상 충돌 0; #956 기존 GitHub 422 유지, 재시도하지 않음. 기존 JS/PNG/SVG/메타/4-slot/엔진 변경 없음.
- plan 원격 HEAD 081a8af506d2f89a28cc53668ef157abf4f31c3c 재독: JSON 15/15, sourceQuote 34/34(12~40자 원문 연속), mappedTo 77/77 실재 경로, 독립 길이·평행·각·직교·넓이·교점 산술 98/98 PASS. GitHub compare 신규 JSON 15개 확인, 감사서 2개 추가. 최신 main ee22aaea0d8b6b515295283e8ecaa8a71a94219c, 착수 이후 2커밋, 대상 변경 0.
- 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 git diff, 실제 DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결 NOT_RUN. 후속 Codex 담당. 운영병합은 plan 보존이며 출고 승인 아님.
