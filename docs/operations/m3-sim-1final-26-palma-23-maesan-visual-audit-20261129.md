# 중3 1학기 기말 유사시험지 — 26 팔마중·23 매산중 SVG production plan 전수 감사

- 작업일: 2026-11-29 (KST). 정확히 **한 사이클, 두 시험지**만 처리.
- 작업 시작 `origin/main`: `c0fd2ff0fc87d28e5673700bb3c55ab8c073cd56`.
- 작업 브랜치: `work/m3-sim-26palma-23maesan-20261129`, 별도 sparse worktree `AP-m3-palma-maesan-wt`. 기존 main 체크아웃 변경 없음.
- 대상 원본: `archive/exams/similar/middle/m3/1final/26_팔마중_1학기_기말_중3_유사.js` **24문항**; `archive/exams/similar/middle/m3/1final/23_매산중_1학기_기말_중3_유사.js` **27문항**. 원격 main에서 읽은 JS의 `window.questionBank`를 독립 파싱하여 확정.
- 감사 대상 **51문항, 문제축 P 51 + 해설축 S 51 = 102축**. 분류 **REQUIRED 7 / BENEFICIAL 14 / EXEMPT 76 / BLOCKED 5**, 합계 102. 한 축에 한 판정만 부여.
- 공식 실행형 계획 **21개**(팔마 13 / 매산 8). 원본 JS·SVG·레거시 plan·다른 시험지·Windows 큐는 수정하지 않음.

## 1. 저장소 규칙·원격·열린 PR 충돌

시작 시 최신 `origin/main`을 fetch. 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, `docs/agents/outcome-method-review.md`, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`를 읽고 권한·품질 게이트 적용.

GitHub의 `repo:icefoxtail/AP------ is:open` 전체 PR 검색 후 **87개 PR 각각에 대해 `list_pr_changed_filenames` 실제 파일 목록 전수 호출**, 조회 실패 **0개**. 총 **3,573 경로 엔트리, 중복 제거 3,432 고유 경로**. 제목·PR 번호만의 추정 및 샘플링 불사용. 모든 각 PR 파일 목록은 작업 중 실시간 비교에 사용.

두 stem 각각의 검사 대상: 원본 `.js`; `archive/assets/images/<stem>/` 아래 SVG/이미지; `archive/exams/similar/middle/m3/1final/<stem>_plans/` 레거시 계획; `archive/tools/geometry-equation/production/plans/<stem>/` 공식 계획; `docs/operations/`의 해당 stem 관련 감사문서. 실제 변경 경로 3,573건과 대조한 직접 충돌 **팔마 0건, 매산 0건**. 원격 main Git tree에서 두 원본 JS 각각 존재, 공식 계획 폴더의 파일 각각 **0개**, 따라서 선정 유지. 본 작업 전 이미 제작·병합한 PR #3522, #3514, #3515, #3506, #3505, #3502, #3499, #3494, #3491, #3489, #3487, #3486, #3480, #3476, #3473, #3469, #3467, #3464, #3460, #3450, #3447, #3442, #3441, #3436 대상과 경로를 분리.

## 2. P/S 102축 전수 판정과 독립 수학 재풀이

기호: **R** REQUIRED(학생 판단에 원본 그림 필수), **B** BENEFICIAL(원본 수학을 보강하는 공식 작도), **E** EXEMPT(축마다 별개의 수학·교육 사유), **X** BLOCKED(원본 결함; 아래 반례 참조). 다음 표의 각 P와 S 셀은 서로 독립적인 축 판정·사유다. 오른쪽 열은 원문 선택지·해설과 별도로 직접 재계산한 결과로서 **51문항 전부** 기록했다.

### 26 팔마중 — 24문항·48축

| 문항 | P축 판정·고유 사유 | S축 판정·고유 사유 | 독립 수학 검산 |
|---|---|---|---|
| 01 | E — `x²−3x−18` 인수 구조만으로 두 근을 고르므로 좌표평면이 과잉 정보 | E — `(x−6)(x+3)`의 영인수 원리를 수식으로 보이는 편이 오류 검토에 직접적 | `(x−6)(x+3)=0`; 근 −3, 6, ③ |
| 02 | E — 한 근 6의 대입과 비에타로 상수를 구하며 길이·위치의 대상 없음 | E — 다른 근 −2는 근의 합 4에서 도출, 시각 도식은 불필요한 단계 | `36+6a−12=0`, `a=−4`; 다른 근 −2, 합 −6 |
| 03 | E — 완전제곱식 변형을 묻는 기호 조작, 포물선 위치는 요구하지 않음 | E — `6/2=3`의 제곱 9를 보태는 항등식 증명만으로 충분 | `(x+3)²=13`, `p+q=16` |
| 04 | E — 중근 조건은 판별식 또는 제곱식의 계수 관계로 결정 | E — `3k+1=16` 대입이 핵심이라 중근 접점 그림은 계산을 대체하지 못함 | `D=64−4(3k+1)=0`, `k=5` |
| 05 | E — 근의 공식 분자·판별식 비교 문제, 학생에게 별도 그림 단서 없음 | E — `49−8p=65`의 부호 비교를 수식으로 보이는 것이 정확 | `p=−2, q=−7, pq=14` |
| 06 | E — 서로 다른 두 방정식의 크고 작은 근은 근호 비교로 확정 | E — 두 근호 `√13`의 공통 출현과 합 소거는 기호 계산이 간명 | `m=(5+√13)/2, n=(−3−√13)/2, m+n=1` |
| 07 | E — 실근 존재는 판별식 부등식으로 완결, 그래프 요구 없음 | E — 경계 `D=0`의 포함 여부를 `≥`로 확인하면 됨 | `D=36−4k≥0` ⇒ `k≤9` |
| 08 | E — 연속 두 자연수의 제곱 차 11은 정수 방정식으로 충분 | E — 계수는 근 5,6의 합·곱이므로 수직선 그림은 추가 증명력 없음 | `2r+1=11` ⇒ 5,6; `a=−11,b=30,(a+b)²=361` |
| 09 | E — 다섯 식의 최고차항 차수를 분류하는 문항, 함수 그래프는 정의 검사에 불필요 | E — 분모의 변수·삼차항 유무를 전개식으로 제시하면 판정 근거가 검증됨 | ② `x²−6x+9`, ④ `−5x²+4`만 이차함수 |
| 10 | E — 보기 ㄱ~ㅁ이 축·폭·꼭짓점을 이미 기호로 표현, 개별 곡선 재그림은 본질 아님 | E — `|5|<11/2`와 `|5|=|−5|` 비교 및 축 `x=0`로 판단 가능 | 참 ㄱ,ㄹ,ㅁ ⇒ ② |
| 11 | R — 원본 세 곡선의 좁음/넓음 관계를 실제로 비교해야 `a` 범위를 판정 | B — `2/3<a<4`로 표시된 상대 폭과 배제 선택지를 풀이에 시각 보강 | 세 곡선 계수 4, 미지 `a`, 2/3; `2/3<a<4`; 1/2 불가⑤ |
| 12 | E — 두 점의 좌표가 원문에 완전 명시되어 대입만으로 `a,k²` 확정 | E — `k=±4`의 곱은 −16으로 곱셈만 요구, 두 점 표시 추가 불필요 | `a=12/4=3, k²=48/3=16, k_1k_2=−16` |
| 13 | X — 학생 SVG 접근성 제목이 찾아야 할 `y=3x²−5`를 직접 공개 | B — 정답을 알고 검토하는 S축에 `−5` 평행이동 그림을 공식 plan으로 구현 | 꼭짓점 (0,−5), `a+b=3−5=−2`; 학생 제목 노출 때문에 P BLOCKED |
| 14 | E — 주어진 두 함수식의 `|a|=3`만 비교하면 공통 폭 확정 | B — 같은 폭·서로 다른 볼록 방향을 두 실제 함수 곡선으로 대조 가능 | `3(x−2)²`, `−3x²+2`; 폭 동일④ |
| 15 | E — 이미 두 꼭짓점 이동값이 함수식 `(x−4)²+3`에 기호화되어 있음 | B — S축에서 원점→(4,3) 평행이동을 두 포물선으로 확인 | `m=4,n=3,m+n=7` |
| 16 | R — 원본 곡선의 꼭짓점 V(1,−2), 다른 점 Y(0,1) 판독이 계수 결정에 필수 | B — 해설 곡선에 두 표시점과 `3(x−1)²−2`를 연계해 계산 검산 | `a=3`, `y=3x²−6x+1`, `abc=−18` |
| 17 | R — 원본 포물선의 열림·축 위치·y절편 부호를 읽는 문제 | B — 풀이축에 계수의 부호와 실제 굴곡을 겹쳐 부호판정 보강 | `a>0,b<0,c<0, bc>0`; 옳은 보기 ① |
| 18 | E — 제3사분면 꼭짓점 조건은 `(a,a+2)`의 두 부등식으로 완결 | E — 꼭짓점 좌표의 두 성분을 음수로 제한하는 수직선 부등식 비교가 직접적 | `y=(x−a)²+a+2` ⇒ `a<−2` |
| 19 | E — `(1,−1)`과 꼭짓점이 `y=−3x` 위라는 두 식으로 `p,q` 산출 | B — S축에서 직선·포물선의 교점과 꼭짓점 정렬을 실제 곡선으로 검증 | `q=−3p; -1=2(1−p)²−3p` ⇒ `2p²−7p+3=0`, `p=3`(p>1), `q=−9`, 합 −6 |
| 20 | R — 원본 포물선·삼각형 ABC·B(5,0)·y절편 5를 판독해야 넓이 결정 | B — S축은 x절편 A(−1,0), B(5,0), 꼭짓점 C(2,9)의 풀이 보조 표시 | `b=5, a=4; y=−(x−5)(x+1)`; 밑변 6, 높이 9, 넓이 `27` |
| 21 | E — 두 방정식의 해집합 일치 조건은 단위·좌표 없는 일차식 계수 일치 | E — `a−4=−2, −4a=b`를 비교하는 대수 증명이 학생 채점에 적합 | `a=2,b=−8, a²+b²=68` |
| 22 | X — 점 좌표 `(k−2, , 2k²−3k−14)`가 2차원 점으로 문법적으로 성립하지 않음 | X — 해설은 추가 쉼표를 조용히 삭제한 뒤 유효한 점처럼 대입하므로 원문 조건 불일치 | 구문 수정 **가정 시에만** `k²−k−20=0`, `k=5` 또는 −4, 제1사분면 `k>2`로 5; 원문 그대로는 정의 안 됨 |
| 23 | E — 꼭짓점 (−2,0)와 점 (−3,−4)는 문제 문장에 주어져 대입으로 계수 확정 | B — S축에서 원함수와 해함수의 동일 꼭짓점·부호 반전을 실제 곡선으로 확인 | `−4=a(−3+2)²` ⇒ `a=−4`, y절편 `−4·4=−16` |
| 24 | E — 주어진 다항식의 완전제곱식 분해만 요구, 학생용 작도는 산술 힌트가 됨 | E — `(x²−4x)+4−4`를 전개·역전개하면 `p,q` 증명 완료 | `y=(1/2)(x−2)²+3`; `a=1/2,p=2,q=3` |

### 23 매산중 — 27문항·54축

| 문항 | P축 판정·고유 사유 | S축 판정·고유 사유 | 독립 수학 검산 |
|---|---|---|---|
| 01 | E — `x(y−2)(z+3)`는 곱의 인수 식별, 2차원 모델과 무관 | E — `x,y−2,z+3`의 곱셈 구조를 대수적으로 읽는 법이 직접 설명 | 인수 `y−2`, ② |
| 02 | E — 두 정수의 합·곱을 찾아 이차식을 인수분해하는 순수 계산 | E — `7+(−4)=3`, `7·(−4)=−28`의 검산은 면적 그림보다 정확 | `x²+3x−28=(x+7)(x−4)` |
| 03 | E — 항등식 양변 계수 비교, 특정 길이·각도 조건 없음 | E — 상수항 `−A=−5` 후 일차항 `B=4A−1`을 순서대로 계산 | `A=5, B=19` |
| 04 | E — `9x²`·`16y²`의 제곱근 계수로 가운데 항 산출 | E — `(3x+4y)²`의 교차항 `24xy`를 전개해 증명 가능 | 양수 빈칸 `24` |
| 05 | E — `83²−17²`의 합차 항등식 선택 문제에 길이 단서 없음 | E — `(83+17)(83−17)=100·66`의 계산으로 공식 타당성 검증 | `6600`, 합차공식⑤ |
| 06 | R — 원본 12개 타일(큰 정사각형2·직사각형7·단위 정사각형3)의 실제 배치가 문제 조건 | B — S축에서 `(2x+1)(x+3)`으로 한 변 표현을 라벨 보강 | `2x²+7x+3=(2x+1)(x+3)`, 변 길이 합 `3x+4` |
| 07 | E — 보기 식의 최고차와 분모 변수 유무로 이차방정식 판단 | E — ① 유리식·② 삼차·③ 일차와 ④ 이차를 항 구조로 비교하면 됨 | ④ `3x²+4x−5=0`만 이차방정식 |
| 08 | E — 주어진 수가 방정식의 근인지 각 식에 대입하는 검산 | E — 각 보기 대입 후 좌변이 0인지 비교해 진위를 바로 확정 | ① `6²−36=0`만 만족 |
| 09 | E — 근 6을 다른 이차방정식에 대입하는 수치 조건 | E — `36−6k−24=0` 단일 등식이면 k의 유일성 입증 | 첫 식 근 6,−2; `k=2` |
| 10 | E — 다섯 이차방정식의 중근 여부는 인수/판별식 검사로 결정 | E — `(x+5)²=0`의 유일 근과 타 보기의 서로 다른 근을 비교 | 중근 `x=−5`인 ⑤ |
| 11 | E — `(x−4)²=3`의 제곱근 양부호 처리가 핵심 | E — `x=4±√3`와 문제 표기를 바로 일치시키면 됨 | `a=4,b=3,a−b=1` |
| 12 | E — 소수 계수에 10을 곱해 근의 공식에 적용하는 수치 계산 | E — 판별식 17의 양수·근호는 정확한 수식 자체로 표현 | `2x²+3x−1=0` ⇒ `x=(−3±√17)/4` |
| 13 | E — `3x²+4x+p=0`의 근 공식 형식 비교, 그래프 주어지지 않음 | E — `(-2±√(4−3p))/3`를 문제 근과 동형 비교하면 됨 | `q=−2, 4−3p=19` ⇒ `p=−5` |
| 14 | E — 두 사람 나이 차와 곱은 숫자 방정식이며 길이나 그림 없음 | E — `(x+16)(x−11)=0`에서 자연수 양수 제약이 핵심 | `x(x+5)=176` ⇒ 동생 11살 |
| 15 | E — ㄱ~ㄹ 식의 다항식 차수 식별로만 참/거짓 판단 | E — `x(x−5)+3=x²−5x+3` 전개가 별도 그림보다 직접적 | 이차함수 ㄴ,ㄷ ⇒ ⑤ |
| 16 | E — 함수식에 특정 정수를 대입해 오류 보기를 선택 | E — `f(−1)=1+2−5=−2`의 부호 계산이 설명의 핵심 | ②가 주장한 −3은 거짓 |
| 17 | E — `−5x²`의 축·볼록 방향·폭은 계수 부호와 크기로 알 수 있음 | E — `a=−5<0`, `|−5|<|−8|`의 정의 비교로 판정 가능 | 위로 볼록, 원점 꼭짓점, ④ |
| 18 | E — `−2` 수평·`+5` 수직 평행이동은 함수 치환 규칙으로 완결 | E — `x→x+2`의 방향 오류를 대입식으로 확인하는 편이 명료 | `y=(1/4)(x+2)²+5` |
| 19 | X — `오른쪽 그림` 필수인데 학생 JS의 해당 그림 참조·SVG 자산 없음 | X — 해설이 꼭짓점 제4사분면을 관측한 것처럼 사용하나 원본 근거 없음 | `−(x−2)²−1`이면 ③, `−(x−2)²+1`이면 ④; 식 없이 부호 확정 불가 |
| 20 | E — 평행이동 전후 함수식 비교로 `a,b,c`의 유일값 결정 | E — 원함수 `a(x−5)²−3`의 대입 `x→x+2`, `y→y+7` 직접 전개로 증명 | `a=−3/4,b=−3,c=4, abc=9` |
| 21 | R — 원본 오른쪽 삼각형 그림의 밑변 `2x−4`와 면적 `x²+3x−10` 관계 | B — S축에서 높이 발·고도선을 추가하되 P축에는 `x+5` 미노출 | `(x−2)h=(x−2)(x+5)`, `x>2` ⇒ `h=x+5` |
| 22 | R — 큰 정사각형 x·작은 정사각형 y의 구조가 원본 도형으로 제시됨 | B — S축에서 각 변 라벨과 유도된 `x+y=14`, `x−y=6` 보강 | `4(x+y)=56`, `(x−y)(x+y)=84` ⇒ `x−y=6`; `x=10,y=4` |
| 23 | E — 두 다항식 한쪽으로 이항 후 인수분해하는 대수 서술형 | E — 두 근 2,6의 인수 확인은 두 일차식의 곱만으로 채점 근거 충족 | `x²−8x+12=(x−2)(x−6)`; `a=−8,b=12,a+b=4` |
| 24 | E — 연속하는 짝수 자연수의 제곱차 36은 정수 수열 조건 | E — `8k+4=36`로 k를 구하고 비에타를 적용하는 수식 논증으로 충분 | `k=4`, 두 근 8,10; `a=−18,b=80` |
| 25 | E — 6개 `ax²` 함수의 부호·절댓값을 표기 ㄱ~ㅂ별로 비교하는 문제 | E — 부호(위로 볼록), 절댓값(폭), 반대 부호(축 대칭)를 표기 기호로 증명 | (1) ㄱ·ㄹ·ㅂ, (2) ㄴ·ㅂ, (3) ㅁ |
| 26 | E — 원함수 대칭과 `(+3,−4)` 이동이 모두 수식으로 명시되어 있음 | B — S축에서 원함수·대칭함수·최종함수를 실제 세 곡선으로 비교 | `−2(x−3)²−4`, 꼭짓점 `(3,−4)` |
| 27 | E — 축 `x=2`와 공통 y절편이라는 두 대수 조건으로 계수 유일 | B — S축에 두 포물선 및 y축 공통점 `(0,5)`를 표시하여 조건 확인 | `p=−2; 2(0+2)²−3=5; 3·4−q=5` ⇒ `q=7,p+q=5` |

## 3. 원본 BLOCKED의 독립 근거

1. **팔마 13 P — 정답 선노출.** `archive/assets/images/26_팔마중_1학기_기말_중3_유사/q13-problem.svg`의 `<title id="visual-title">이차함수 y=3x^2-5의 그래프</title>`가 학생이 구해야 하는 식 자체를 공개한다. 문제는 `a+b`를 계산하도록 하는데 접근성 제목의 `a=3,b=−5`를 읽으면 즉시 `−2`가 나온다. 제목/설명은 수학 조건 은닉 대상이다. S축 그림은 정상 계산 증빙용으로만 작성.
2. **팔마 22 P/S — 좌표 구문 모순.** 원문 `$(k-2, , 2k^2 - 3k - 14)$`는 쉼표 2개로 좌표 성분이 셋인데 가운데 성분은 공백이다. 주어진 일차함수의 그래프 위의 *2차원 점*으로 해석할 수 없다. 해설은 이를 `(k−2,2k²−3k−14)`로 **임의 보정**하여 `k²−k−20=0`에서 5를 얻었다. 보정 가정의 계산은 별도 기록했지만 원본 자체 P·S는 BLOCKED. 원본 JS 불변.
3. **매산 19 P/S — 필수 원본 그래프 결손.** 원문이 “오른쪽 그림과 같을 때”라고 하고 해설에서 꼭짓점의 제4사분면을 가정하지만, `q19` 이미지 참조도 `archive/assets/images/23_매산중_1학기_기말_중3_유사/q19-problem.svg` 파일도 없다. `y=−(x−2)²−1`은 `(a,p,q)=(−1,2,−1)`로 선택지 ③; `y=−(x−2)²+1`은 `(−1,2,1)`로 선택지 ④가 된다. 그림 부재 시 정답 고정 불가능. 추정 이미지 제작 금지.

BLOCKED 5축과 아래 RENDER_NOT_RUN 때문에 **시험지 전체 완료·큐 체크 보류**.

## 4. 공식 실행형 계획 21개·실제 그리기 필드·원문 결속

공식 `archive/tools/geometry-equation/production/plans/<stem>/` 디렉터리만 신규 작성한다. 모든 파일은 `capability`를 가진 정식 실행형 JSON. `mathPlan.nodes`, `displaySegments`, `displayPoints`, `graphPlan.curves`, `graphPlan.pieces`, `graphPlan.requiredPoints`, `graphPlan.overlays`, `graphPlan.axisTickValues`, `planeMarks`, `chart.points/regions` 같은 **실제 엔진 소비 필드만** 그리기 항목으로 집계했다. `caption`, `accessibilityDescription`, `newVisualInformation`, `sourceConditions` 설명문은 항목 수에서 제외한다. 중첩 `mathPlan.nodes`의 한 점은 한 항목, `displaySegments`의 한 변은 한 항목으로 센다. 분류 결과와 파일 수 대응: R 7파일, B 14파일, BLOCKED·EXEMPT축 계획 없음.

| 팔마 공식 계획 파일명 (`plans/26_팔마중_1학기_기말_중3_유사/`) | 실제 그리기 항목 |
|---|---:|
| `q11-problem.plan.json` | 4 |
| `q11-solution.plan.json` | 4 |
| `q13-solution.plan.json` | 3 |
| `q14-solution.plan.json` | 2 |
| `q15-solution.plan.json` | 6 |
| `q16-problem.plan.json` | 4 |
| `q16-solution.plan.json` | 4 |
| `q17-problem.plan.json` | 3 |
| `q17-solution.plan.json` | 3 |
| `q19-solution.plan.json` | 8 |
| `q20-problem.plan.json` | 10 |
| `q20-solution.plan.json` | 15 |
| `q23-solution.plan.json` | 7 |
| **13파일 소계** | **73** |

| 매산 공식 계획 파일명 (`plans/23_매산중_1학기_기말_중3_유사/`) | 실제 그리기 항목 |
|---|---:|
| `q06-problem.plan.json` | 91 |
| `q06-solution.plan.json` | 93 |
| `q21-problem.plan.json` | 11 |
| `q21-solution.plan.json` | 15 |
| `q22-problem.plan.json` | 26 |
| `q22-solution.plan.json` | 28 |
| `q26-solution.plan.json` | 7 |
| `q27-solution.plan.json` | 6 |
| **8파일 소계** | **277** |

**전체 실제 그리기 항목 350개.** 매산 06은 12개 타일의 모서리와 내부 분할을 구성하기 위해 `mathPlan.nodes`(24개), `displaySegments`(31개) 등의 작은 요소를 따로 세어 도형 전체 객체 수보다 수치가 높다. 같은 원본 타일을 두 축에서 각각 그리므로 학생/해설 집계는 따로 함. 중복된 설명 라벨만을 새로운 실행형 계획으로 세지 않음.

원격 JS를 직접 `window.questionBank`로 읽고 각 JSON의 `sourceQuote`를 문항의 `content + choices + solution` 및 원본 JS 문자열과 대조: **21/21 실제 부분문자열 일치**. `sourceConditions[].mappedTo`를 배열 인덱스까지 실제 JSON 경로로 해석하여 값 존재와 타입 검사: **102/102 존재**, 경로 유실 0. 주요 수학 결속 검산:

- 팔마 11 `graphPlan.curves[*].coefficients`: 원본 고정값 4, 2/3은 정확; 미지 `a`의 곡선은 **대표 형상 2**로 두되 학생에게 숫자 2 노출 없이 원본 범위 `2/3<a<4`의 내부 샘플임을 명기. 특정 정답 계수라는 주장 금지.
- 팔마 13 S `graphPlan.pieces[0].coefficients`: 순서 상수·일차·이차항 = `−5,0,3`; 원본 꼭짓점 (0,−5), 이동량 −5. P는 선노출 BLOCKED로 plan 없음.
- 팔마 16 `3(x−1)²−2`의 계수 `[1,−6,3]`과 (1,−2), (0,1) 일치; P축에는 계산한 `abc` 표시 안 함.
- 팔마 17 원본의 곡률과 축은 `(1/2)x²−2x−1/2` 대표 포물선에 일치; 질문은 부호만 묻기에 수치 계수는 학생 라벨로 공개하지 않음.
- 팔마 19 S: 꼭짓점 `(3,−9)`, 직선 `y=−3x`, 점 (1,−1) 실제 `graphPlan` 점·선·곡선 필드 대응.
- 팔마 20 P: `graphPlan.pieces[0].coefficients=[5,4,−1]`; `A=(-1,0),B=(5,0),C=(2,9)`와 삼각형 AB/BC/CA 실제 객체 대응. P에서는 주어진 B(5,0)·y절편5만 표시, 구해야 할 A,C 수치 및 넓이 27 숨김. S에만 넓이 계산 보강.
- 매산 06: `2x²+7x+3`이 2개의 `x²`, 7개의 `x`, 3개의 단위 타일과 일치; P에는 요인 `2x+1`, `x+3` 완성값을 라벨로 노출하지 않음. S만 변 표시.
- 매산 21: `x>2`의 대표치 `x=5`로 밑변6·높이10을 **내부 작도에만 사용**, P 텍스트에는 `x+5` 숨김. `displaySegments`의 밑변 라벨 `2x−4`, `planeMarks`의 면적 `x²+3x−10`를 확인.
- 매산 22: `x+y=14`, `x−y=6`의 실현값 `x=10,y=4`로 두 정사각형의 실제 내부 비율을 배치. P 표기는 `x,y`뿐이고 숨겨진 10,4 및 차 6을 공개하지 않음; S에서는 풀이값 표시.
- S 전용 팔마 14·15·23, 매산 26·27의 그래프 역시 실제 `curves`/`pieces` 필드에 식을 넣었고, 단순 캡션으로 그래프를 대체하지 않음.

**학생용 정답 비노출 정적 검사:** P plan 7개의 `caption`, `accessibilityDescription`, `graphPlan` 점 `coordinates` 플래그, 도형 라벨 및 치수 텍스트를 별도 확인. 좌표·계수는 도형 구현용 내부 필드에는 존재할 수 있으나 학생에게 표시되는 제목·좌표 라벨·풀이 텍스트에는 문제에서 숨긴 답을 적지 않음. 단, 원본 팔마 13의 별도 학생용 SVG 제목 선노출은 원본 수정 금지 때문에 **그대로 BLOCKED**.

## 5. 원본 SVG 8개와 기하·좌표·라벨 대응

원본 존재 축은 학생용 P의 아래 **8개**뿐이다. 다른 94축에는 원본 SVG가 없으므로 “원본 SVG parity PASS”라는 표현을 사용하지 않는다. 이번 신규 S축은 원본 도형 대비 풀이 보조 그림으로서 수학적 근거를 앞 표와 4절에 기록. 공식 렌더 결과 자체는 NOT_RUN이며, 아래 결과는 **원본 정적 파일의 좌표 역변환·plan 필드 대조**다.

| 원본 파일 `archive/assets/images/<stem>/qNN-problem.svg` | 원본 고유 특징과 plan 내 대응 | 의도적 차이 및 한계 |
|---|---|---|
| 팔마 11 | 3개 원점 공유 포물선 `f-c1/c2/c3`, 양 좌표축, O, 곡선 계수 4·a·2/3; 실제 `graphPlan.curves[0..2]` 및 `overlays.points[0]` | 원본 라벨에 `a` 수치 없음. 내부 대표값 2는 미지 계수의 유일값이 아니며 숫자 라벨 비표시. 해설에 범위 설명 추가. |
| 팔마 13 | 1개 곡선·`tick-y--5-label`, 정점 (0,−5); S `pieces`와 y축 눈금 대응 | P 원본 제목의 `y=3x²−5` 누출 때문에 P 계획 미작성. S는 해설에 이미 공개된 값을 사용. |
| 팔마 16 | 곡선 `f-p`, 꼭짓점 `V(1,−2)`, 점 `Y(0,1)` 표식; 두 `graphPlan` 점과 일치 | 해설 S의 함수식·계수 보조만 추가; 학생용 P에 `abc=−18` 없음. |
| 팔마 17 | 1개 포물선, 원점 O, 개형상 `a>0,b<0,c<0`; 실제 `pieces`와 O 대응 | 원본에 구체 `a,b,c` 수치 없음. 대표계수 `1/2,−2,−1/2` 내부 형상이며 정답 확정값 아님. |
| 팔마 20 | 곡선 1개, `overlay-polygon-T-fill`, x축 A·B, 꼭짓점 C, `tick-y-5-label`, B(5,0). 계획의 곡선·AB/BC/CA·`polygons.ABC`·눈금 5 대응 | P 내부 A,C 좌표는 비표시; S에 각 좌표·보조 계산을 추가. 계획 렌더의 실제 픽셀 위치는 미검증. |
| 매산 06 | 12 타일 식별자 `rS1,rS2,rT,rB1..rB6,rU1..rU3`; 27개 `s*` 경계/분할 id; 정해진 개수·구성 | 원본의 타일 배치 조합과 다항식 계수는 보존. 공식 엔진의 새 노드·선분 좌표는 원본 SVG의 픽셀 좌표와 동일하다고 주장하지 않음. |
| 매산 21 | 삼각형 변 `sAB,sBC,sCA`, 밑변 지시선 `dBC` 및 값 `2x−4`; `mathPlan.nodes` + `displaySegments` + `planeMarks` 대응 | P에서 높이 미지수 답 숨김, S에서 높이 발·보조선과 `x+5` 추가. |
| 매산 22 | 두 정사각형 선분 `sAB,sBC,sCD,sDA` 및 `sEF,sFG,sGH,sHE`, 두 변 치수 지시선 `dAB,dEF`, 라벨 `x,y` | 실제 비율 10:4는 풀이 일관성용 내부값, P에는 문자 라벨만. S에 연립식 보조 표시. |

### 원본 SVG 포물선 2,269픽셀 수학 역검산

5개 팔마 원본 SVG에 수록된 **7개의 `<polyline data-role="curve">`의 모든 점 2,269개**를 파싱했다. 각 점 `(u,v)`에서 축 교점 `(u₀,v₀)`, 가로·세로 단위 스케일 `sₓ,sᵧ`를 독립 해석한 뒤 `x=(u−u₀)/sₓ`, `y=(v₀−v)/sᵧ`로 복원하고 정답을 지정하지 않은 미지 개형의 대표함수까지 실제 원본 곡선식에 대조했다. 픽셀 잔차 `|v−(v₀−sᵧ·f(x))|`의 최대값을 기록한다.

| 팔마 원본 | 함수별 polyline 샘플 | 역변환에 사용한 좌표·실제 함수 | 최대 오차(px) |
|---|---:|---|---:|
| 11 | 301+449+301 = **1,051** | 원점 (256,469.72), 단위 61.333333333; `4x²,2x²,(2/3)x²` | 6.47×10⁻⁹ |
| 13 | **305** | (256,445.333333333), `sₓ=74.666666667,sᵧ=37.333333333`, `3x²−5` | 9.56×10⁻⁹ |
| 16 | **303** | (209.333333333,538.666666667), 단위46.666666667, `3(x−1)²−2` | 9.26×10⁻⁹ |
| 17 | **305** | (173.712698428,380.859126965), 단위41.143650786, `(1/2)x²−2x−1/2` | 2.13×10⁻⁹ |
| 20 | **305** | (200,324), 단위28, `−x²+4x+5` | 4.02×10⁻⁹ |
| **합계** | **2,269/2,269** | **원본 곡선 픽셀 수학 값 전수 일치** | **9.56×10⁻⁹ 이하** |

원본 좌표 대조가 신작 S축의 실렌더를 검증한 것은 아니다. 기하 라벨, 점, 타일 개수 및 순서의 정적 의미 대응과 실제 화면의 시각 정렬·잘림·겹침은 별개 게이트다. 매산 원본 직선·직사각형 SVG에는 포물선 픽셀 샘플이 없으므로 2,269에 합산하지 않았다.

## 6. 공식 shallow/full lint 실측

저장소 루트에서 **21개 실제 JSON 파일 경로를 각 명령의 인자로 넘겼다**. 쉘 와일드카드 확장 결과 각 모드 21개. 파일 인자가 아닌 폴더만 전달하거나 레거시 상태 파일을 집계하지 않았다.

```bash
node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow \
  archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/*.plan.json \
  archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/*.plan.json
# 최종: plan-lint: 21개 중 FAIL 0, SKIP 0, OK 21

node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs \
  archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/*.plan.json \
  archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/*.plan.json
# 최종: plan-lint: 21개 중 FAIL 0, SKIP 0, OK 21
```

| 모드 | 계획 | PASS/OK | FAIL | SKIP | 종료 코드 |
|---|---:|---:|---:|---:|---:|
| Shallow | 21 | 21 | 0 | 0 | 0 |
| Full | 21 | 21 | 0 | 0 | 0 |

Full 중간 실행에서 신작 S축 3개 파일의 `axisTickValues`에 0이 들어 있어 `INVALID_AXIS_TICK_VALUE`가 검출됨. 0을 실제 눈금 명시 배열에서 제거하고 **전체 21개**를 다시 full lint하여 21/21 PASS. 실패를 기록에서 지우지 않고 최종 통과와 구분. 정적 lint 성공을 렌더 성공으로 보고하지 않음.

## 7. 공식 렌더 직접 실행: RENDER_NOT_RUN

실제 작성한 P 계획 `q20-problem.plan.json`로 공식 `render-plan.mjs`를 직접 호출. 아이템 지정 `.tmp/render-palma-q20-item.json`은 `{"sourcePath":"archive/exams/similar/middle/m3/1final/26_팔마중_1학기_기말_중3_유사.js","ordinal":20}`. **정확한 명령**:

```bash
node archive/tools/geometry-equation/production/render-plan.mjs \
  --item .tmp/render-palma-q20-item.json \
  --plan archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q20-problem.plan.json \
  --out .tmp/render-palma-q20-output
```

첫 시도는 별도 sparse worktree에서 `ops/tools/hints.mjs`가 미체크아웃이라 Node `ERR_MODULE_NOT_FOUND` 종료1. 해당 추적 파일만 sparse checkout에 추가하여 **같은 정확한 공식 명령을 다시 실행**했다. 최종 직접 재현 로그:

```json
{"status":"FAILED","stage":"measure","code":"ARCHIVE_PREFLIGHT_FAIL",
 "detail":"browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome",
 "capability":"piecewise-polynomial-spike-v1","detailFile":true}
```

- 최종 프로세스 **종료 코드 1**. Chrome 본체 `/opt/google/chrome/chrome` 부재로 stage=`measure`, 오류 `ARCHIVE_PREFLIGHT_FAIL`.
- 출력 디렉터리의 `figure-result.json`, `attempts.jsonl` **진단 파일 2개 존재**; **SVG 이미지 생성 0개**.
- 공식 렌더 성공 **아님 / RENDER_NOT_RUN**. 실제 SVG 시각 검사 **NOT_RUN**, 학생 화면 확인 **NOT_RUN**, A4 인쇄 레이아웃 검증 **NOT_RUN**. 설치 불가를 이유로 가짜 SVG나 다른 생성기 사용 안 함.

## 8. 정상 PR·병합·원격 blob readback 증거

병합 직전 최신 `origin/main`과 열린 PR 실제 변경 경로 전수를 다시 조회해 두 대상의 신규 직접 충돌 유무를 판정할 것. 정상 GitHub PR을 통해서만 main 병합. 병합 후 고유 변경 파일 각각을 `git hash-object`로 계산한 로컬 Git blob SHA와 **원격 main Git tree의 경로별 blob SHA**로 대조한다. 아래에 추가되는 결과는 동일 사이클 정상 문서 보완 PR로 마무리하며 main 직접 수정 금지.

**병합 직전 재검사 완료:** `git fetch origin main` 후 `origin/main`은 시작 SHA `c0fd2ff0fc87d28e5673700bb3c55ab8c073cd56`에서 **`1a829e6aa75a54d63873d2d81684e5fa1c21049c`로 이동**. 두 커밋 사이 실제 변경 경로에서 본 두 stem 및 전용 감사 문서 일치 **0건**. 새 원격 main에 해당 공식 계획 폴더도 기존 **0개**. 열린 PR 전체를 새로 검색한 결과 **87개**, 전 PR의 paginated 실제 파일 경로를 다시 **87/87개 성공, 누락 0, 3,573 엔트리 / 3,432 고유 경로**로 전수 재수집했고 두 stem·전용 감사 문서 관련 경로 일치 각각 **0건**. 새 main 이동을 확인했으므로 PR은 새 main 위에 올리되, 원래 worktree의 수정본과 Git blob 동일성을 유지한다.

### 제작 PR #3530 및 병합 직후 원격 readback

- 정상 제작 PR: **[#3530](https://github.com/icefoxtail/AP------/pull/3530)**, head `work/m3-sim-26palma-23maesan-20261129`, merge method squash. GitHub 실제 정상 병합 결과 `merged=true`.
- 제작 PR 병합 SHA: **`c29cd18f66a7c7148ece5caae753fad5e1f998d0`**.
- 병합 직후 `git fetch origin main`으로 새 원격 main SHA를 재확인한 결과 `c29cd18f66a7c7148ece5caae753fad5e1f998d0`.
- 고유 변경 파일 **22개**(실행형 plan 21 + 감사 문서 1). 각각 **`git hash-object -- <local-path>`**와 **`git rev-parse origin/main:<path>`**로 독립 1:1 SHA 비교한 결과 **22/22 일치, 0 불일치**. PR 병합 성공 메시지만으로 대체하지 않음.

| 변경 파일 경로 | 로컬 Git blob SHA | 병합 후 원격 main blob SHA | 결과 |
|---|---|---|---|
+| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q06-problem.plan.json` | `64cfed7a3f765ebf04d5089f8536b396f89322bd` | `64cfed7a3f765ebf04d5089f8536b396f89322bd` | PASS |
| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q06-solution.plan.json` | `dd8f834b688888329239c79ea8a9ddb30b34acf2` | `dd8f834b688888329239c79ea8a9ddb30b34acf2` | PASS |
| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q21-problem.plan.json` | `833e7b8ed6b813e0c7b8ca38df1ac51de7aea961` | `833e7b8ed6b813e0c7b8ca38df1ac51de7aea961` | PASS |
| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q21-solution.plan.json` | `2328415175418ab926fb0552a9cfd90435a393bb` | `2328415175418ab926fb0552a9cfd90435a393bb` | PASS |
| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q22-problem.plan.json` | `a801ba9198a4f50d6f505accc0427fa38bd95f93` | `a801ba9198a4f50d6f505accc0427fa38bd95f93` | PASS |
| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q22-solution.plan.json` | `7d86eb73dfaa692975a090c46dfcb2e1783413a0` | `7d86eb73dfaa692975a090c46dfcb2e1783413a0` | PASS |
| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q26-solution.plan.json` | `dbadb7011bb31816c8d954675ec3fa6c9680767a` | `dbadb7011bb31816c8d954675ec3fa6c9680767a` | PASS |
| `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중3_유사/q27-solution.plan.json` | `9186e09dc45991c323c8e3a5332b346f674bf1ab` | `9186e09dc45991c323c8e3a5332b346f674bf1ab` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q11-problem.plan.json` | `49de66d9ede6197e0df0dbd3c92a1a0e6bf9ae56` | `49de66d9ede6197e0df0dbd3c92a1a0e6bf9ae56` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q11-solution.plan.json` | `61db36bbd20b22db3b1bf33696a379b2a76a67b7` | `61db36bbd20b22db3b1bf33696a379b2a76a67b7` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q13-solution.plan.json` | `61b2a26c1fa355ee91a2deafd18866e8fdc2e83e` | `61b2a26c1fa355ee91a2deafd18866e8fdc2e83e` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q14-solution.plan.json` | `22e18a0154397579ff9c75ce2cc9508abf3dbdc3` | `22e18a0154397579ff9c75ce2cc9508abf3dbdc3` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q15-solution.plan.json` | `0be77d463eb8b57b9d275d295d8045a5c85e50ad` | `0be77d463eb8b57b9d275d295d8045a5c85e50ad` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q16-problem.plan.json` | `bc9fc1fdc9c06ae6c04fdfcbcd1211b36d81e4ff` | `bc9fc1fdc9c06ae6c04fdfcbcd1211b36d81e4ff` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q16-solution.plan.json` | `eed9f5d315e9d36382044254211e58b7ab8c0f80` | `eed9f5d315e9d36382044254211e58b7ab8c0f80` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q17-problem.plan.json` | `e32b41dd1ccfdacbe69fa606147d181032c545e9` | `e32b41dd1ccfdacbe69fa606147d181032c545e9` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q17-solution.plan.json` | `6c6c4f7afdbd062c4a75a431c48d3896742ede9f` | `6c6c4f7afdbd062c4a75a431c48d3896742ede9f` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q19-solution.plan.json` | `7ecd6004f3905e083f21055bfe7564d7729c3831` | `7ecd6004f3905e083f21055bfe7564d7729c3831` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q20-problem.plan.json` | `f30cd777cd480e53afeb786746094fc3319a3bf7` | `f30cd777cd480e53afeb786746094fc3319a3bf7` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q20-solution.plan.json` | `7efc520d5ccf8e9225878de48d8ffd2083b0fc7d` | `7efc520d5ccf8e9225878de48d8ffd2083b0fc7d` | PASS |
| `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q23-solution.plan.json` | `2411175ec7e3ae7a7d94ef6a238fbf63f1db7fcb` | `2411175ec7e3ae7a7d94ef6a238fbf63f1db7fcb` | PASS |
| `docs/operations/m3-sim-1final-26-palma-23-maesan-visual-audit-20261129.md` | `5fe77fb5a5af8fa3ded22613d2527224cf0a230a` | `5fe77fb5a5af8fa3ded22613d2527224cf0a230a` | PASS |

위 감사 문서는 증거 보완으로 다시 수정하므로 **문서 자체의 최종 Git blob SHA는 위 제작 PR 시점 SHA와 달라질 예정**이다. 따라서 증거 보완 PR 병합 뒤 원격 main에서 *다시* 전체 22개 파일을 개별 조회해야 한다. 보완 PR 자체 번호·병합 SHA 및 최종 readback 결과는 같은 사이클 최종 보고에도 명시하며 보호된 main 직접 커밋을 하지 않는다.

## 9. 다음 한 사이클 후보 선정 — 선정만, 제작 금지

이번 두 대상과 별도로, 선정 시점 origin/main의 중3 1학기 기말 유사 JS 전체 파일 트리와 공식 `production/plans` Git tree의 **직속 stem 디렉터리 1,096개**를 대조했다. 열린 87개 PR 실제 변경 경로 3,573건과 stem 별로 관련 경로를 비교. 다음 후보는:

1. `archive/exams/similar/middle/m3/1final/23_연향중_1학기_기말_중3_유사.js` — 원격 원본 존재, `questionBank` **24문항**, 공식 plan 디렉터리 **0개**, 현재 열린 PR 관련 직접 경로 충돌 **0건**.
2. `archive/exams/similar/middle/m3/1final/23_풍덕중_1학기_기말_중3_유사.js` — 원격 원본 존재, `questionBank` 구조상 **24문항**, 공식 plan 디렉터리 **0개**, 현재 열린 PR 관련 직접 경로 충돌 **0건**.

따라서 **다음 예상 48문항·96축**. 원격 시점의 후보일 뿐 다음 실제 작업에서는 최신 main fetch·전체 열린 PR 파일 경로 재검사 필수. 이 문서 작성 사이클에서는 두 다음 후보의 **작도·계획 작성·감사 문서 제작을 시작하지 않았다**. 후속 독립 프롬프트는 문서 하단에 수록한다.

## 10. 보류·접근 상태

- **완료 범위:** 공식 실행형 계획 21개 작성, 102축 독립 판정, 원문 문자열·필드 검증, SVG 원본 정적 수학 감사, shallow/full lint. 정상 PR 병합 및 최종 SHA 확인은 8절의 실제 확정 증거에 따른다.
- **BLOCKED:** 팔마 13 P 학생 SVG 정답 선노출, 팔마 22 P/S 잘못된 좌표 구문, 매산 19 P/S 필수 그래프 결손 → 합계 **5축**.
- **NOT_RUN:** 공식 렌더 `stage=measure, ARCHIVE_PREFLIGHT_FAIL, exit=1`로 생성 SVG 없음. 실제 SVG·학생 화면·A4 시각 검증 모두 미실시.
- **미완료:** 각 시험지 전체 완료 선언 및 모든 큐 완료 체크 **보류**.
- **Windows 큐:** **미접근 / 상태 미확인 / 체크·변경 없음**. Windows 큐의 실제 상태 추정 금지.

## 11. 새 창 독립 실행 후속 인수인계 프롬프트 (다음 제작은 아직 시작하지 않음)

> **독립 실행 — 중3 유사 1학기 기말 SVG production plan 다음 정확히 1사이클**
>
> 저장소: `icefoxtail/AP------`.
>
> 이번 배정은 정확히 두 파일:
>
> 1. `archive/exams/similar/middle/m3/1final/23_연향중_1학기_기말_중3_유사.js` (현재 확인 당시 24문항).
> 2. `archive/exams/similar/middle/m3/1final/23_풍덕중_1학기_기말_중3_유사.js` (현재 확인 당시 24문항).
>
> 예상 48문항·96축(P/S). 원격 main에서 두 JS 존재·공식 `archive/tools/geometry-equation/production/plans/<stem>/` 각각 0개·열린 87 PR의 실제 파일 경로 3,573건과 직접 충돌 0건을 확인해 선정했지만 **반드시 새 작업 시 최신 origin/main fetch·PR 전수 재조회**. 이미 완료되었거나 충돌하면 공식 계획 0건·무충돌인 다른 중3 유사 두 시험지를 재선정하고 증거를 남긴다. 이번 전 사이클의 팔마·매산, PR #3522, #3514/#3515, #3506/#3505, #3502, #3499, #3494, #3491, #3489, #3487, #3486, #3480, #3476, #3473, #3469, #3467, #3464, #3460, #3450, #3447, #3442, #3441, #3436 대상은 재제작 금지. 새 PR 증거는 이번 8절에서 최종 확정되는 번호도 확인할 것.
>
> **반드시 지킬 순서**
>
> 1. 최신 `origin/main` fetch 후 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/git-evidence.md`, 관련 품질게이트, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`를 직접 읽는다. 기존 main 작업트리 깨끗하게 유지하고 별도 브랜치·worktree를 만든다.
> 2. 열린 PR **전체**를 조회하고 각 PR의 **실제 변경 파일 경로 전부**를 페이지 누락 없이 수집한다. 두 stem 각각 원본 JS, 원본 `archive/assets/images/<stem>/` SVG/이미지, 레거시 `<stem>_plans/`, 공식 `production/plans/<stem>/`, 관련 감사 문서 경로와 직접 대조한다. 원격 Git tree에서 공식 계획 0건을 확인한다. PR 제목 검색·샘플링은 무효.
> 3. 원격 최신 JS에서 문항 수를 직접 세고 **전 문항 P와 S축을 각각** REQUIRED/BENEFICIAL/EXEMPT/BLOCKED로 전수 분류한다. 모든 EXEMPT 축은 해당 문항만의 수학적·교육적 이유를 별도로 쓴다. 원문 오류, 조건 부족·모순, 필수 도형·표·선택지 누락, 정답 불일치·복수정답·정답 부재, 학생용 접근성 제목·설명·라벨의 정답 선노출은 BLOCKED로 두고 **독립 계산이나 실제 반례**를 제시한다. 원본 추정 보정 금지.
> 4. 필요한 도형은 오직 공식 geometry-equation 엔진의 JSON 실행형 plan으로 두 확정 stem의 `archive/tools/geometry-equation/production/plans/<stem>/`에만 작성한다. 원본 JS/SVG·이미지·레거시 계획 수정, 손 SVG, 임의 생성기, 설명용 상태 JSON, 엔진 우회 금지. 수학 조건을 `mathPlan.nodes`, `displayPoints/Segments/Lines/Circles`, `planeMarks`, `graphPlan.pieces/curves/requiredPoints/overlays`, `chart.points/regions` 등 실제 엔진 소비 필드에 결속한다. `caption/accessibilityDescription/sourceConditions` 설명만으로 그리기 성공으로 세지 않는다. P에 미지수 정답·숨길 좌표/길이/각도/통계값 노출 금지, S에만 풀이 보조값.
> 5. 원본 JS·실제 원본 SVG 기준으로 sourceQuote 원문 부분문자열, 모든 `sourceConditions[].mappedTo` 실제 JSON 경로·수학값, DRAWN_FEATURE_PARITY, 기하 점·곡선·선분·원·호·각·영역·통계 마커·라벨·순서, 원본 SVG 점·곡선 픽셀 역변환, **모든 문항 독립 수학 재풀이**. 원본 SVG 없는 축은 “원본 SVG PASS” 금지, 신규 작도 수학 근거와 추가된 보조선·라벨의 차이를 기록.
> 6. 작성한 모든 실제 `*.plan.json` 파일 경로를 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`에 직접 인자로 주고 `--shallow` 및 full(옵션 없이)을 각각 실행. PASS/FAIL/SKIP 합계가 파일 수와 맞는지 검사하고 실패 수정·전수 재실행. 정적 lint PASS는 실제 렌더 PASS가 아님.
> 7. `node archive/tools/geometry-equation/production/render-plan.mjs --item <item.json> --plan <plan.json> --out <out>`를 실제 공식 계획으로 직접 실행. 정확한 명령·stage·오류 코드·종료 코드·Chrome 본체·결과 SVG 유무를 보고. Chrome 없으면 `RENDER_NOT_RUN`; 실제 SVG·학생 화면·A4 인쇄 미검증 각각 `NOT_RUN`.
> 8. `docs/operations/`에 이번 두 시험지만 다루는 새 감사 문서 작성. 작업 시작/병합 직전 원격 SHA, 열린 PR 전체·실제 경로 수, 무충돌 선정 근거, P/S 전수 판정표와 **모든 EXEMPT 개별 이유**, BLOCKED 반례, 공식 계획 전체 목록·실제 그리기 필드 수·원문/SVG/수학 결속 결과, shallow/full 로그, 공식 렌더 결과 및 학생/A4 NOT_RUN, 완료 보류 근거 포함.
> 9. 병합 직전 `origin/main`이 움직였는지 및 열린 PR 경로 신규 충돌을 **다시** 조사. 정상 PR을 생성·main에 병합하며 보호 규칙·승인 요건 우회 금지. 병합 후 **고유 변경 파일 하나씩** 로컬 `git hash-object` blob SHA와 원격 main의 경로별 Git blob SHA를 readback 비교하고 PR 번호 모두·각 병합 SHA·원격 최종 SHA·일치/불일치 수를 기록. 병합 이후 증거 보강은 동일 사이클의 정상 문서 전용 PR로 가능하나 main 직접 커밋 금지.
> 10. 원본 BLOCKED 또는 렌더/학생 화면/A4 미검증이 남으면 시험지 전체 완료·큐 체크 보류. Windows 큐 **미접근 / 상태 미확인 / 체크·변경 없음**. 기출·고등학교·다른 시험지·원본 자산·레거시 계획·Windows 큐는 별도 승인 없이는 변경 금지. 최종 보고에서는 완료(계획·정적검증·PR 병합·원격 SHA), BLOCKED, NOT_RUN, 미완료, 접근 불가/미확인을 구분하며 수치 전부를 포함.
>
> 마지막에 공식 계획 없는, 열린 PR 실제 변경 경로와 무충돌인 **다음** 두 중3 유사시험지를 다시 직접 선정하고 이만큼 상세한 새 독립 인수인계 프롬프트를 작성한다. 그 다음 두 건은 **선정만** 하며 계획 제작 시작 금지. **한 호출 = 정확히 한 사이클.**
