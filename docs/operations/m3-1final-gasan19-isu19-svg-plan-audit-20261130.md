# 중3 1학기 기말 유사 — 2019 가산중·2019 이수중 SVG PLAN_ONLY 전수 감사 (2026-11-30)

## 원격 기준선·작업 경계

- 기준 원격 main: bdff7a466908eb3f1b4ef20ef4dc40a610bbe116 (직전 PR #3827 병합 커밋). 2019 동산중·신흥중 계획 및 감사 25개는 변경하지 않았다.
- 원본 JS: 가산중 9318a7697562107359df2089dee7d7a0ee8ce8df (20문항), 이수중 d1f3d13e1912678c9ee5b4966cc79c5c15827d6c (22문항). 모든 문항의 content·choices·answer·solution을 분리해 검토했으며 합계 42문항·84 P/S축이다.
- 열린 PR 146건을 실제 변경 경로로 조사: 145건 확인, PR #956은 GitHub 422 (diff 생성 지연)로 경로 NOT_VERIFIED. PR #3457 가산중 q20, #3454 이수중 q13·20·21의 레거시 <stem>_plans/와 겹치지만 이번 공식 production 경로 및 감사서는 달라 직접 수정 충돌이 아니다. 따라서 전체 146건 무충돌 절대 보증은 하지 않는다.
- 두 stem의 공식 production/plans/<stem>/에는 착수 시 계획이 없고 해당 두 학교의 완료 감사 문서도 없었다. 레거시 plan은 공식 제작 수에 넣지 않는다.
- 실제 읽은 정본: 루트 AGENTS.md, archive/AGENTS.md, docs/agents/{visual-svg,typebank-figure-plan-execution,common,git-evidence,outcome-method-review}.md, 실제 production/AUTHOR_GUIDE.md와 그림 capability 계약.
- 허용 변경: 공식 production/plans/<두 stem>/의 실행형 JSON 16개와 이 감사서 1개뿐. 원본 JS·SVG·PNG·메타·레거시 plan·다른 라인·Windows 큐는 무변경. 실제 렌더, 기존 렌더 오류 해결, PNG, PC/390px, A4/인쇄는 모두 NOT_RUN.

## 2019 가산중 — 20문항, P/S 독립 판단

| qid | P 판단 및 고유 근거 | S 판단 및 고유 근거 | 직접 수학 검산 |
|---|---|---|---|
| 01 | EXEMPT: 두 인수의 곱이 0인 식만 필요 | EXEMPT: 인수별 해 계산으로 완결 | -7+2=-5 → ② |
| 02 | EXEMPT: 완전제곱식 후보가 문자로 제시 | EXEMPT: 판별식 0을 확인하면 충분 | ① (x-6)²=0 |
| 03 | EXEMPT: 이차항 상쇄 계수 문제 | EXEMPT: 계수 조건으로 충분 | 4-(a-2)²=0 → a=0,4 |
| 04 | EXEMPT: 두 근이 수로 주어짐 | EXEMPT: 4(x+3)(x-2) 전개 | a=4,b=-24,ab=-96 |
| 05 | EXEMPT: 근의 공식 대수 문제 | EXEMPT: 판별식 33을 계산 | a=-3,b=33,10a+b=3 |
| 06 | EXEMPT: 완전제곱 변환 | EXEMPT: (x+3)²=11만으로 충분 | pq=3×11=33 |
| 07 | EXEMPT: 근 대입형 식 | EXEMPT: 근의 방정식으로 항 교체 | a(a-6)=4,(a²-4)/a=6 → 8 |
| 08 | EXEMPT: 꽃밭 가로·세로 증가가 문자로 명시 | EXEMPT: 두 넓이의 차 대수식 | (9+x)(6+x)-54=34 → ⑤ |
| 09 | EXEMPT: 정수 곱 조건 | EXEMPT: 인수분해로 해 구함 | n(n+2)=63 → n=7 → 7×4=28 |
| 10 | EXEMPT: 두 정사각형 둘레·넓이 비가 직접 제시 | EXEMPT: 둘레 24와 x²:y² 계산 | x=3(√3-1) |
| 11 | EXEMPT: 원식 두 근 조건만 주어짐 | BENEFICIAL: q11: 그래프 꼭짓점 확인 | a=2,b=8,y=2(x-2)²-8 |
| 12 | EXEMPT: 공유 보기의 계수 부호를 직접 비교 | EXEMPT: 양의 계수 판별만 필요 | ①,② |
| 13 | EXEMPT: 대칭되는 함수식이 명시 | BENEFICIAL: q13: x축 반사 대응을 도식화 | 3x² ↔ -3x² → ①,④ |
| 14 | EXEMPT: 절댓값 5개가 식에 명시 | BENEFICIAL: q14: 포물선 폭 차이 시각화 | |-6|=6 최댓값 → ③ |
| 15 | EXEMPT: 두 함숫값 단순 대입 | EXEMPT: 대입 숫자로 종료 | f(0)=-1,f(-1)=-2 → -3 |
| 16 | EXEMPT: 함수식·점 역할이 모두 주어짐 | BENEFICIAL: q16: 해설 삼각형 경계·영역 도식 | A(-1,0),B(3,0),C(1,-12),넓이24 |
| 17 | EXEMPT: 최솟값·대칭축·절편 조건이 텍스트 | BENEFICIAL: q17: 꼭짓점과 y절편 연결 | a=2,b=8,c=9 → b=8 |
| 18 | EXEMPT: 제1사분면 비통과가 식의 부호 조건 | BENEFICIAL: q18: 등호 경계 포물선 | y(0)=9a+4≤0 → a≤-4/9 |
| 19 | EXEMPT: 차 8인 두 수의 곱 최적화 | EXEMPT: 완전제곱으로 최대·최소 확인 | P(x)=(x+4)²-16, 수 -4·4 → 8 |
| 20 | EXEMPT: 기존 q20-problem.svg 실제 보존 | BENEFICIAL: q20: 해설용 평행이동 가지·수평 경계 | 기존 3점으로 a=2,b=-8,c=5; 꼭짓점(2,-3), k=9, 넓이 4×8=32 |

가산중: P EXEMPT 20/20; S BENEFICIAL 7, EXEMPT 13 → 공식 S plan 7개.

## 2019 이수중 — 22문항, P/S 독립 판단

| qid | P 판단 및 고유 근거 | S 판단 및 고유 근거 | 직접 수학 검산 |
|---|---|---|---|
| 01 | EXEMPT: 후보 방정식 수치 대입 | EXEMPT: x=3 대입 차이만 계산 | ①만 좌변 -5 ≠0 |
| 02 | EXEMPT: 근의 대수 항 변형 | EXEMPT: 3a로 나눠 계산 | a+1/a=6 |
| 03 | EXEMPT: 중근 선택지의 식 비교 | EXEMPT: 완전제곱 (x-3)² | ② |
| 04 | EXEMPT: 인수분해 가능한 방정식 | EXEMPT: 근 -3,5 직접 검산 | x²-2x-15=(x+3)(x-5) |
| 05 | EXEMPT: 정수해 존재의 제곱수 조건 | EXEMPT: 25-m 제곱수 검사 | m=20만 25-m=5 → ③ |
| 06 | EXEMPT: 근의 공식 | EXEMPT: 완전제곱 풀이로 충분 | x=(-3±√5)/2, a+b=2 |
| 07 | EXEMPT: 주어진 근 2로 k 결정 | EXEMPT: 인수분해 해 검산 | k=2, 다른 근 -4 |
| 08 | EXEMPT: 행·열 합 29, 곱 204 | EXEMPT: 두 근 12,17 선택 | 세로줄 17 |
| 09 | EXEMPT: 후보 식을 이차식으로 정리 | EXEMPT: 차수만 판정 | ③ y=6x², ④ y=-x²+x+1 |
| 10 | EXEMPT: y=ax² 특성 텍스트 | EXEMPT: x 대신 -x 대입하면 같음 | 대칭축 x=0, ⑤ |
| 11 | EXEMPT: 함수식이 완전히 주어짐 | BENEFICIAL: q11: 꼭짓점·절편 위치 설명 | V(2,-4), x절편 -2·6, y절편 -3 |
| 12 | BLOCKED: 직선 원화는 있으나 ①~⑤ 그래프 선택지 누락 | BENEFICIAL: q12: 부호 조건의 대표 포물선 | a>0,b<0, 꼭짓점 IV사분면; 선택지 ③ 독립 대조 불가 |
| 13 | EXEMPT: 기존 포물선 q13-problem.svg 보존 | BENEFICIAL: q13: 계수 부호 대표 도식 | a<0,p<0,q>0 → ②; SVG title·desc 정적 대조 |
| 14 | EXEMPT: 두 함수식·꼭짓점 일치 조건 명시 | BENEFICIAL: q14: 공통 꼭짓점·다른 폭 | b=-2,a=11, a+b=9 |
| 15 | EXEMPT: 전후 두 식이 명시 | BENEFICIAL: q15: 평행이동 전후 꼭짓점 | (3,4)→(2,-3), a+b=-8 |
| 16 | EXEMPT: 함수식과 점 역할 명시 | BENEFICIAL: q16: 삼각형 AB·BC·CA 및 면 영역 | A(-4,0), B(4,0), C(0,-16), 넓이64 |
| 17 | EXEMPT: 시간-높이 함수식 제공 | BENEFICIAL: q17: 최고점과 착지 시간 표시 | h=-5(t-3)²+45 → 최고높이 45 |
| 18 | EXEMPT: 다섯 함수의 식이 명시 | EXEMPT: 완전제곱 비교가 더 직접적 | 최적값 5,12,9,-1/4,6 → ② |
| 19 | EXEMPT: 완전제곱 방정식 | EXEMPT: 대수 풀이가 곧 해설 | (x+4)²=18 → -4±3√2 |
| 20 | EXEMPT: 문장에서 사진의 가로 10·세로 16·양쪽 폭 x가 명확 | EXEMPT: 외곽 넓이식으로 풀이가 완결 | (10+2x)(16+2x)-160=192 → x=3 |
| 21 | REQUIRED: q21: 현행 원그림 없음, 대표 비교 도식(원화 동등성 부채) | EXEMPT: P의 폭 비교 개념을 해설문이 재사용 | 해설 0<a<4, 원그림 부재로 실제 폭·라벨 독립 확증 불가 |
| 22 | EXEMPT: 꼭짓점이 직선 위라는 원문 조건 충분 | BENEFICIAL: q22: 파라볼라 꼭짓점과 직선 접속 | V=(2k,4k²-k+4); 4k²-7k-2=0, 정수 k=2 |

이수중: P REQUIRED 1, BLOCKED 1, EXEMPT 20; S BENEFICIAL 8, EXEMPT 14 → 공식 P1/S8 plan 9개.

## 원문·기존 그림과 독립 수학 대조

| 자료 | 정적 근거 | 판단·부채 |
|---|---|---|
| 가산 q20 문제 SVG | blob 4b676a6420134ab98b26bf8da0d6c7ef1fc199da, title/desc의 (0,5),(4,5),(3,-1), 1개 곡선·3점 확인 | 세 점에 y=ax²+bx+c 대입: c=5, 16a+4b=0, 9a+3b=-6 → a=2,b=-8. V(2,-3). 기존 문제 그림 보존 |
| 이수 q12 문제 SVG | blob 57bd7aeafbcf54c49d764bb2316d6e983071ffcb, 제목·설명에 오른쪽 위로 향하는 직선, 음의 y절편 명시 | a>0,b<0 도출은 검산. 하지만 선택지 ①~⑤가 JS에 번호만 있고 다섯 그래프 없음. ③의 원화 대응은 BLOCKED / SOURCE_CHOICES_IMAGE_MISSING; 대표 S가 이것을 해소하지 않음 |
| 이수 q13 문제 SVG | blob cd04c3eb43e84f2265c43e0b0638835ec4cbbe80, 제목·설명에 위로 볼록·제2사분면 꼭짓점 | a<0,p<0,q>0 → ②는 정적 근거와 일치. 기존 문제 그림 보존 |
| 이수 q21 문제 그림 | JS image 연결 없음, 현행 이미지 폴더에도 q21 SVG 없음. 레거시 SOURCE_COORDINATE_AXES_v1은 두 곡선 y=x², y=4x²을 대표 도식으로 기술 | 공식 P는 a=1의 대표 기하 배치이며 실제 원본 계수·눈금의 복원이 아님. 해설의 0<a<4 판단은 원화 없이 독립 확정 불가: EVIDENCE_DEBT |
| 이수 q20 사진틀 | 현행 JS 이미지 없음, 레거시 concentric-rectangles plan은 참고용 | 문장에 사진 10×16, 일정 폭 x, 외곽 면적 조건이 모두 있어 문자로 풀이 가능. 제작할 신규 P는 없음 |

수학 대조의 별도 핵심: 가산 q20의 수평 이동 두 왼쪽 가지는 x좌표 차가 정확히 4이고, y=-3부터 5까지 높이는 8이므로 면적 32다. 이수 q22의 꼭짓점 (2k,4k²-k+4)에 y=3x+6을 대입하면 4k²-7k-2=0, 가능한 정수 k는 2뿐이다. SVG·원그림이 없는 이수 q12 선택지 답번호와 q21 그림 폭 관계는 수학 계산 자체와 구분하여 EVIDENCE_DEBT로 남긴다.

## 공식 production plan과 정적 기능 대조

- 공식 폴더: archive/tools/geometry-equation/production/plans/19_가산중_1학기_기말_중3_유사/ 와 .../19_이수중_1학기_기말_중3_유사/.
- 가산 S 계획 q11, q13, q14, q16, q17, q18, q20의 7개. 이수 S 계획 q11, q12, q13, q14, q15, q16, q17, q22의 8개, P 계획 q21의 1개.
- 공식 capability: polynomial-spike-v1과 multi-curve-figure-v1만 사용. q16 삼각형은 단순 꼭짓점만이 아니라 overlays.points·segments·polygons[0]으로 세 변과 넓이 영역을 도식화했다. q20 S는 양쪽 가지·동일 높이 연결 선분·y=5/-3 경계를 그리는 필드를 사용한다.
- 문제 P q21의 계수 a=1은 도식의 위치만 정하는 예시이며 원래 답을 확정하거나 풀이 수치를 문제 그림에 넣은 것이 아니다. 원그림 유사성은 출처 미확인 상태로 남긴다.
- sourceQuote 문자열과 sourceConditions[].mappedTo 실재 JSON 경로를 계획마다 검사한다. DRAWN_FEATURE_PARITY는 계획의 실재 렌더 필드·수학적 위치를 정적 대조하는 별도 결과이며 학생 화면·원그림 실측과 동일시하지 않는다.

## 검증 및 인계 상태

- plan-lint shallow: 공식 `ops/claude-batch/plan-lint.cjs --shallow`를 16개 `*.plan.json` 전체에 실행. **OK 16 / FAIL 0 / SKIP 0 (exit 0)**.
- plan-lint full: 동일 16개를 `--shallow` 없이 실제 실행했으나 **16/16 ENOENT (exit 1), 환경 차단(ENV_BLOCKED)**. 전 건 동일한 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf` 부재다. 이 결과를 성공이나 계획 본문 오류로 둔갑시키지 않는다. 해당 글꼴은 현재 작업 환경에 없고, 본 PLAN_ONLY 범위에서 복구·우회하지 않았다.
- sourceQuote 원문 JS `content` 부분문자열 일치 **16/16**, sourceConditions[].mappedTo의 JSON 경로 실재 **46/46**, capability·curves 및 삼각형 2건의 points/segments/polygons 정적 DRAWN_FEATURE_PARITY **16/16**. 후자는 엔진의 실측 렌더 또는 원그림 동등성 검증이 아니다.
- 렌더/SVG 출력/PNG/PC/390px/A4/PDF/인쇄/기존 렌더 복구: PLAN_ONLY에 따라 모두 NOT_RUN.
- 원본 파일 수정·Windows 큐 접근: 없음. 정상 PR 병합 및 원격 blob SHA는 이 감사 작성 후 별도 확인해 실행 인계에서 보고한다. 병합·SHA를 이 문서의 실행 시점에 선확정하지 않았다.
- EVIDENCE_DEBT: 이수 q12 그래프 보기 누락, 이수 q21 원본 문제 그림 누락 및 대표 도식의 원화 패리티 미검증. 이 둘은 lint PASS·정적 패리티로 해소되지 않는다.
