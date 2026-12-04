# 고1 기출 SVG PLAN_ONLY 16차 — 2026 매산고·복성고 2중간

- 직전 #4185 MERGED 직접 확인. 초기 main a36f58262918a4dc6c71a5eda6b196792dd0786b; 작성 기준 f63cefd31005db07f3f8d6a5d4b8e7ff2bec9000. 사이 3커밋 비교에서 대상 JS·자산·plan·계약 변경 없음.
- 열린 PR 184건 목록, #956 제외 183건 변경경로 조회: 두 stem 직접 충돌 0. #956 EVIDENCE_DEBT 재접근하지 않음. #1405 및 기존 #1985/#3740/#3741/#1442 충돌 작업 변경 없음. 과거 PR 검색에서 두 대상의 완료 기록 미발견; 각각의 production plan 디렉터리 404. 2026 매산고·복성고 1final #3789와 구별.
- 매산고 JS e12c566f55a9f2d5c59c181a34dac741eb57c676 21문항; 복성고 JS c22bab9417887fe60a238440ba2733f887602a62 22문항. 양쪽 공통수학2, 총 43문항/86축. inline img/svg 없음.
- 문제 PNG 4/4 실제 판독: 매산 12,15,18; 복성 9. 매산 18 원본 중심(-1,-2), 끝점(-2,-2),(-1,-3) 확인; 복성 9 양의 기울기·음의 y절편·양의 x절편 확인. 매산 12·15 그림의 조건과 원·직선·점 관계 확인. 가장자리 잘린 축/식 일부는 JS가 보충하므로 원본 보존.
- 기존 해설 SVG 41/41 원격 본문 구조·viewBox·요소·닫힘 확인: 매산 19/19, 복성 22/22. 복성 6·17 합성 SVG 내부 이미지 픽셀은 NOT_RUN. 복성 12 기존 polyline 기반 수동형 도식은 aria-label 있으나 title/desc 없음; 공식 conics plan 신규 편성. 나머지 자산 정상 재사용 후보, 현행 SVG 전체 픽셀·학생 화면 검수는 NOT_RUN.
- 실제 AGENTS.md 6efb525aa526edeb3413845e20d79f5784fbacbf, archive/AGENTS.md ea550cf69dde6fb60817ca1895341b80734908d2, visual-svg 5fe26cf63f2aac18893a4626292e31a899740576, common 48df1d7db6e91e8f087bad9fb8ce6a05106ff702, outcome-method-review 909dfdc6a30abcc9625a2450e55765796f65ec82, typebank-figure-plan-execution 8119da9a027949776b6f17be26b5ae0de045a375, AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637 관련 부분 확인. 전체 장문 계약 완독 및 외부 독립 검수자 실행은 주장하지 않음. AUTHOR_GUIDE 2절 및 conics G2c, 동일 문항 골든 item154circleparabolatangent 전문 확인.

## 매산고 42축
| qid | P | S | 독립 수학 및 시각 판단 |
|---|---|---|---|
| 01 | EXEMPT | EXEMPT | 기준 명확한 ㄴ, ㄹ; 2개 |
| 02 | EXEMPT | KEEP | 합집합 원소의 합 24 |
| 03 | EXEMPT | KEEP | 3(1-k)=-1, k=4/3 |
| 04 | EXEMPT | KEEP | a=8, b=1, 합 9 |
| 05 | EXEMPT | KEEP | 중심(-2,1), 반지름3, 나머지4 |
| 06 | EXEMPT | KEEP | (1-4+k)/3=0, k=3 |
| 07 | EXEMPT | KEEP | 반지름 제곱4-k>0, 제외4 |
| 08 | EXEMPT | KEEP | 접선 기울기2, 평행선 y=2x-1, 합 -1 |
| 09 | EXEMPT | KEEP | 중심(k-1,1), r=5, |2k+1|=5√13, 두 근 합 -1 |
| 10 | EXEMPT | KEEP | 작은 각에서 m=(4-3m)/5, m=1/2 |
| 11 | EXEMPT | KEEP | 거리 분자15와 a-9, 서로 반대쪽이므로 a=19 |
| 12 | KEEP | KEEP | 반사점(0,2), 중심(8,4), 최단 √68-1; 원본 PNG와 기존 반사 그림 |
| 13 | EXEMPT | KEEP | 대칭차, ㄱㄴ 참·ㄷ 반례; 3원소 전수 열거 |
| 14 | EXEMPT | KEEP | |8-7a|=5|a|, a=2/3,4; 합14/3 |
| 15 | KEEP | KEEP | OH²/BH²=3, (1+m)²=6m, 2-√3 |
| 16 | EXEMPT | EXEMPT | 2⁴-1=15, 순수 계산 |
| 17 | EXEMPT | KEEP | M(-2,6), N(4,1), P(4,2), G(2,3) |
| 18 | KEEP | KEEP | (u,v)→(v-1,u+1), 중심(-3,0), 끝점(-4,0),(-3,-1), 좌하 사분원호 |
| 19 | EXEMPT | KEEP | 두 거리의 차 최대 3√5, 직선의 x절편6, 곱18√5 |
| 20 | EXEMPT | KEEP | B⊂A, 남은 원소4, 비공집합 부분집합15 |
| 21 | EXEMPT | KEEP | 중점(4,2), 두 중심(7,4),(1,0), 곱7 |

## 복성고 44축
| qid | P | S | 독립 수학 및 시각 판단 |
|---|---|---|---|
| 01 | EXEMPT | KEEP | 기울기 -5/6, y절편 -7/6 |
| 02 | EXEMPT | KEEP | A={1,3,5,7,9,11}, B에 2 포함, ㄹ만 참 |
| 03 | EXEMPT | KEEP | (5+2a)/√50=2√2, a=15/2 |
| 04 | EXEMPT | KEEP | 이동 후 x-3y+7-a=0, a=3 |
| 05 | EXEMPT | KEEP | a=-4, b²=53, 합69; 기존 CD 거리 그림과 수직선 계산으로 충분 |
| 06 | EXEMPT | KEEP | a=2, b=9, 곱18; 합성 내부 픽셀 NOT_RUN |
| 07 | EXEMPT | KEEP | A(-1/2,0), B(0,-1), C(-1/10,-4/5), 비8 |
| 08 | EXEMPT | KEEP | 접선 기울기1,-7, x=1에서 양수13 |
| 09 | KEEP | KEEP | 기울기 양·절편 음, b/c>0,-a/c>0, ㄱㄴ 참 |
| 10 | EXEMPT | KEEP | 25-(k-3)²>0, 정수 -1~7, 차8 |
| 11 | EXEMPT | KEEP | 반사점(4,1), B(4,8), 길이7+5=12 |
| 12 | EXEMPT | BENEFICIAL | 접선 y=2x-10, T(4,-2), S(10,10); a=9. 동일 문항 공식 골든의 생산용 plan 보완 |
| 13 | EXEMPT | KEEP | 두 직선 교점(2,2), 축 절편4/3, 넓이8/3 |
| 14 | EXEMPT | KEEP | 1728-864-576+288=576 |
| 15 | EXEMPT | KEEP | 교집합20~60, 합집합100~140, 차40 |
| 16 | EXEMPT | KEEP | 공통 합17, 나머지 합28, 최솟값17×45=765 |
| 17 | EXEMPT | KEEP | 3원소 전수 열거 ㄱㄴㄷ 모두 참; 합성 내부 픽셀 NOT_RUN |
| 18 | EXEMPT | KEEP | 19회 이동, 직선26·대각선12√2, 차14 |
| 19 | EXEMPT | KEEP | 반지름2, 접선 기울기 12m²+40m+21=0, 4-10/3=2/3 |
| 20 | EXEMPT | KEEP | 법선(3,4), 자연수 a=3,b=4, k=-22/25 |
| 21 | EXEMPT | KEEP | 소수2개와 비소수1개, 17원소 전체 부분집합 열거로 50 |
| 22 | EXEMPT | KEEP | |k|>√6/3 또는 양의 경계 접점만 y=√6, 음의 경계 제외 |

합계 KEEP 44 / EXEMPT 41 / BENEFICIAL 1 / BLOCKED 0 (새 제작 필요성 분류; 기존 자산 실물 렌더 PASS를 뜻하지 않음).
매산 KEEP22/EXEMPT20; 복성 KEEP22/EXEMPT21/BENEFICIAL1. 신규 문제 plan 없음.

## 신규 공식 해설 plan
- archive/tools/geometry-equation/production/plans/26_복성고_2학기_중간_고1_기출/q12-solution.plan.json
- 실제 AUTHOR_GUIDE 동일 문항 골든 ops/golden/item154circleparabolatangent/plan.json blob 4852b6a7c5128fa8d4abe08574194611ff212020의 conics/points/lines/segments와 동일. 정확한 JS 수식 인용, 매핑, 접근성 설명을 보완했다. 새 기하 좌표 임의 추정 없음. 기존 SVG 보존.
- V8 독립 계산: T가 원과 직선 위, S가 포물선과 직선 위, OT·접선 방향의 내적 0, 두 접선 판별식 0, 양수 근 유일. 기존 골든은 반지름과 접선의 실제 수직 관계를 그리지만 별도 직각 기호를 선언하지 않는다. 후속 렌더에서 기존 도식의 직각 표시와 비교하고 필요 시 공식 필드로 보완할 것.
- JSON round-trip 1/1, sourceQuote 1/1 정확히 일치(추가 조건 수식 인용 3/3), mappedTo 13/13 실재, 기하 핵심 배열 골든과 동일.
- 43문항 독립 수식·집합 열거·정답 대조. V8 정답 대조 38개 직접 일치, 매산 q19의 비중괄호 근호 파서 오류는 6√45=18√5 직접 별도 계산으로 해소(실제 정답 결함 아님). 좌표/도형/범위 서답 4개는 독립 수식 및 원본 그림을 수동 대조. 전체 43/43 일치. 별도 검수자 세션 NOT_RUN.
- 현행 완전 Git 체크아웃이 없는 실행 환경에서 공식 shallow/full lint, 비렌더 테스트, 독립 SVG 관측기, 정규 git diff --check, 신규 렌더/PNG/학생 화면/A4/JS 연결: NOT_RUN. 공식 실행 및 렌더는 후속 Codex. 기존 JS·SVG·PNG·엔진·타 WIP 보존. 신규 plan 1 및 이 운영 감사 장부만 추가.
