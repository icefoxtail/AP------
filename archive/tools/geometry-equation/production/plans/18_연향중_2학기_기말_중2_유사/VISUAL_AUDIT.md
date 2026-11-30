# 18_연향중_2학기_기말_중2_유사 — P/S 독립 전수 감사

- 기준: 2026-12-01 KST, `main` `dc08b6b42403106bcd39fb92f9d4c110a4fa8b92`; 현행 JS: `archive/exams/similar/middle/m2/2final/18_연향중_2학기_기말_중2_유사.js`.
- 24문항/48축, 모든 `standardCourse=중2`. 기존 문제 그림 SVG 19개, 해설 그림 0개. 공식 production plan(감사 전) 0개. `_plans`는 레거시로 분리.
- 범례: P `KEEP`(기존 SVG 보존), `EXEMPT`(문제 도판 불필요), `BLOCKED_CONTENT`(본문 조건과 도형의 수학적 모순). S `PLAN`(이 사이클의 공식 해설 plan), `EXEMPT`(문자 풀이·기존 문제 그림으로 충분), `BLOCKED_CONTENT`(수정된 출제 조건 없이 수학적으로 확정 불가).
- 기존 SVG는 파일 존재·XML 구조·title/desc·JS의 조건·기하 관계를 정적으로 대조하였다. 실제 렌더·픽셀 패리티를 의미하지 않는다.

| qid | 문제 P | 해설 S | 독립 검산 및 도판 판단 |
| --- | --- | --- | --- |
| 01 | KEEP | EXEMPT | 정사각형은 이웃 변 같고 한 내각 90°인 ③. P는 대각선 O의 위치를 보임; 보기별 판별은 문자 충분. |
| 02 | EXEMPT | EXEMPT | ① RHS, ② RHA, ③④ ASA; 각만 같은 ⑤는 닮음뿐. 별도 그림 불필요. |
| 03 | KEEP | PLAN | DC∥AF에서 [ADC]=[FDC] → [ADEC]=[DEF]. 같은 높이에서 [DBE]:[DEF]=BE:EF=3:4; 12×4/3=16(②). S plan은 두 영역·변형을 표시. |
| 04 | KEEP | EXEMPT | OA=OB=OC, ∠BAC=55−25=30. ∠B=55+x, ∠C=x−25 → x=60(④). 외심 O가 AC 바깥인 배치는 P SVG에서 확인. |
| 05 | KEEP | EXEMPT | 합동에서 BE=CD=6, EC=AB=4, AE²=6²+4²=52; DE=AE, 서로 직각 → [AED]=52/2=26(①). P 직각·같은 길이 표시 충분. |
| 06 | KEEP | EXEMPT | 접선 길이 AD=AF=3, BD=BE=5, CE=CF=11−5=6 → AC=9(③). P 내접원·접점 표기 유지. |
| 07 | KEEP | EXEMPT | 밑각 64, B 이등분 32, C 외각 절반 58 → ∠BCD=122, ∠BDC=26(②). P 연장선 E 포함. |
| 08 | EXEMPT | EXEMPT | 대변 길이·대각·이등분·한 쌍 평행동일조건 확인; ⑤ 한 쌍 평행이지만 길이 6≠7. 문자로 충분. |
| 09 | KEEP | EXEMPT | BC 중점 M이면 ABMD 평행사변형, DM=AB=DC=MC → △DMC 정삼각형, 이등변 사다리꼴 밑각 60(④). P 길이 관계 유지. |
| 10 | KEEP | PLAN | BD의 마름모 각 이등분으로 △ABF≡△CBF. AF 연장과 BC의 교점 G에서 △ABG≡△CBE → BG=BE=10; BF:FD=BG:AD=10:15 → BD=25(①). 신규 G·보조선을 S plan에만 표시. |
| 11 | KEEP | EXEMPT | B밑각68, BI가 반각34, AO가 A반각22, OA=OB → ABO=22; ∠OBI=12(③). P O·I 위치 유지. |
| 12 | KEEP | EXEMPT | 높이비 [PAD]:[PBC]=AP:PE=3:4, 28×3/4=21(②). P에 P·E·두 삼각형이 있어 추가 그림 불필요. |
| 13 | KEEP | EXEMPT | ABC∼DFE 대응에서 F각=180−72−48=60, AB=12×6/18=4 → 64(④). P 두 삼각형의 대응 유지. |
| 14 | KEEP | EXEMPT | 닮음비 3:4, FG=6×4/3=8, 둘레=2(8+12)=40(⑤). P 병렬 두 평행사변형 유지. |
| 15 | BLOCKED_CONTENT | BLOCKED_CONTENT | **모순:** 접기로 AE=DE=10, EC=8 → 정삼각형 변=18, BD=18−DC(12)=6. 좌표 B(0,0), C(18,0), A(9,9√3), E(14,4√3), D(6,0)에서 DE²=8²+(4√3)²=112, 따라서 DE=4√7≠10. 답 AF=7.5를 확정할 수 없음. 기존 SVG 변경 금지, 별도 수정 필요. |
| 16 | KEEP | EXEMPT | BD=9−5=4; BA:BC=6:9=BD:BA=4:6 → △BAD∼△BCA, AC=8×3/2=12(③). P D와 네 길이 유지. |
| 17 | EXEMPT | EXEMPT | AE=18−10=8; △ADC∼△AEB에서 AB=18×8/6=24, BD=24−6=18(②). 관계는 발문·해설로 충분. |
| 18 | KEEP | PLAN | △PAB∼△PCD로 BP:PD=10:15=2:3, BP:BD=2:5. PQ∥DC이므로 PQ=15×2/5=6(④). S plan에서 PQ를 강조. |
| 19 | EXEMPT | EXEMPT | 대각선 15, 수선의 발 위치 AF=12²/15=9.6, AE=9²/15=5.4 → EF=4.2(①). 수식만으로 검산 가능. |
| 20 | EXEMPT | EXEMPT | 6²+8²=10², BD=6²/10=18/5, DC=32/5, DE=18/5. FE/AC=DE/DC=9/16 → FE=9/2, BD/FE=4/5(⑤). |
| 21 | KEEP | EXEMPT | AE=AC=5, AD 공통 빗변, ∠AED=∠ACD=90° → RHS. BE=13−5=8, DE=DC → △BDE 둘레=BE+BC=8+12=20. P 수선·발 유지. |
| 22 | KEEP | EXEMPT | 외접반지름 20/2=10, 내접반지름 (12+16−20)/2=4 → 넓이 차 (100−16)π=84π. P 두 원 확인. |
| 23 | KEEP | EXEMPT | △ABD∼△ACB에서 AB/AC=AD/AB → 12/(8+x)=8/12, x=10. P 각 등호·길이 유지. |
| 24 | KEEP | EXEMPT | AB∥DE로 △ABC∼△EDC; 18/x=12/8 → x=12. P 모래시계와 평행선 유지. |

집계: P `KEEP 18 / EXEMPT 5 / BLOCKED_CONTENT 1`; S `PLAN 3 / EXEMPT 20 / BLOCKED_CONTENT 1`. 신규 S 공식 plan: `q03`, `q10`, `q18`. q15 본문 오류는 수정 권한 밖 OPEN. 현재 단계에서는 원본 SVG·JS·메타의 어느 바이트도 고치지 않는다.
