# 2019 복성고 고1 2학기 중간 원본 — P/S 독립 시각·수학 감사

- 정확한 원본: `archive/exams/original/high/h1/2mid/19_복성고_2학기_중간_고1_기출.js`, 착수 `origin/main` `b13ed709644ae7b6854cccca989c2cf7c2670c10`. `questionBank` **22문항**, id 1~22 중복 없음, `standardCourse` **22/22 수학(하)**. 원본·메타·기존 자산 수정 없음.
- P/S **각 22축**, **44축** 독립 감사. P는 연결 원본 PNG **2**(q06·q14), `EXEMPT` **20**, 새 plan 0. S는 기존 연결 SVG **14** 중 충분 **12**, q19의 기존 도형에 **추가 범위 plan 1**, q16 기존 SVG의 구조·내용 오류로 **ENGINE_CAPABILITY_PENDING 1**(아래 OPEN); 기존 미연결 축 q17에 **신규 plan 1**, 그 외 `EXEMPT` **7**. S 비중복 상태 `EXISTING 12 / BENEFICIAL 2 / ENGINE_CAPABILITY_PENDING 1 / EXEMPT 7 = 22`.
- `EXISTING`은 파일과 설명의 **정적 증거**만 뜻하며 렌더 품질 보증이 아니다. `BENEFICIAL`은 설명에 결정적인 추가 그림의 *plan*만 작성했음을 뜻한다. `ENGINE_CAPABILITY_PENDING`은 기존 잘못된 SVG를 덮어쓰기보다, 정확한 원명제/역/판정 비교를 위한 공식 **명제 진릿값/역 표 capability가 아직 없는 것**을 뜻한다. 별도 SymPy **15그룹**을 교차 계산했고, 22행 전체도 원문·보기·해설을 별도로 검토했다.

| qid | P 독립 판정·시각 이유 | S 독립 판정·수학 검산 |
|---|---|---|
| 01 | EXEMPT — 두 집합 원소를 문자로 열거 | EXEMPT — `A∩B={1,3}`이므로 개수 2 |
| 02 | EXEMPT — 전체집합의 구간 부등식만 주어짐 | EXEMPT — `2≤x<5`인 자연수/정수 원소는 `{2,3,4}`, 개수 3 |
| 03 | EXEMPT — 두 함수식 합성은 대입 순서 | EXEMPT — `f(1)=3`, `g(3)=0` |
| 04 | EXEMPT — 역함수의 원상 계산 | EXEMPT — `−3x+5=2`에서 `f⁻¹(2)=1` |
| 05 | EXEMPT — `A⊂B`와 집합 연산의 항등식 비교 | EXEMPT — ⑤의 `Aᶜ−Bᶜ`는 예시 `A={1},B={1,2}`에서 `{2}`, 반면 `A−B=∅` |
| 06 | **EXISTING `q6.png`** — 도식 속 `c,d,e` 대응이 핵심 정보 | **EXISTING `q6-solution-v2.svg`** — 원 그림에서 `f(d)=e`,`f(c)=d`, 따라서 `(f∘f)⁻¹(e)=c` |
| 07 | EXEMPT — 필요·충분 관계를 대입식으로 전부 제공 | EXEMPT — (가) `x²=x ⇒ x³=x`, 역은 `x=−1`로 거짓; (나) `x²+y²=0 ⇔ x=y=0` |
| 08 | EXEMPT — 영화 관객 집합 두 크기와 전체 수가 제시됨 | **EXISTING `q8-solution-v2.svg`** — 교집합 하한 `23+14−30=7`, 상한 14, 합 21; 벤 다이어그램으로 포함/겹침 대응 |
| 09 | EXEMPT — 명제 `~p⇒q`의 기호 변환 문제 | EXEMPT — 진리집합 `Pᶜ⊆Q`, 등식 `Pᶜ∪Q=Q`인 ④ |
| 10 | EXEMPT — 모든 실수에 대한 이차식 부등식 | **EXISTING `q10-solution-v2.svg`** — `(x+2k)²−k²+2k+3≥0`의 경계 `−1≤k≤3`, `M−m=4` |
| 11 | EXEMPT — 4원소 일대일대응의 일부 값 제공 | **EXISTING `q11-solution-v2.svg`** — `g(1)=3`, `f(1)=4`, 남은 `f(2)=1`, 합 4; 기존 대응 화살표 |
| 12 | EXEMPT — 구간별 함수 정의와 함수 합성 | **EXISTING `q12-solution-v2.svg`** — `f(−4)=1`, `g(1)=4`; `f⁻¹(4)=1` (`x<0` 가지의 해 2는 제외) |
| 13 | EXEMPT — A,B의 원소식과 대칭차 식이 문자로 완전 지정 | **EXISTING `q13-solution-v2.svg`** — `a∈{−2,2,3}` 중 `a=2`만 대칭차 `{0,1}`, `A={1,2,3}`, `b=6`, `ab=12`; 기존 SVG는 세 경우를 비교 |
| 14 | **EXISTING `q14.png`** — 입력 범위가 정해진 꺾은선의 원 그래프 | **EXISTING `q14-solution-v2.svg`** — `f(t)=2`의 `t=−1/3,1` 중 `−1/3`은 치역 밖, `f(x)=1`의 두 해 `−2/3,2`, 곱 `−4/3` |
| 15 | EXEMPT — 양의 a,b와 선형 제약만 제시 | **EXISTING `q15-solution-v2.svg`** — `u=4a,v=3b,u+v=6`, Cauchy `4/u+1/v≥9/6=3/2`, 등호 `(u,v)=(4,2)`; 기존 SVG 상단 `(2,4)`는 *허용되는 표본점*일 뿐 등호점으로 간주하지 않음 |
| 16 | EXEMPT — 세 명제 ㄱ·ㄴ·ㄷ을 발문 텍스트로 모두 제공 | **ENGINE_CAPABILITY_PENDING + STATIC_PARITY_OPEN `q16-solution.svg`** — ㄱ의 역은 `(0,1,1)` 반례, ㄴ의 역만 참, ㄷ의 역은 `(3/2,3/2)` 반례. **기존 SVG 표의 ㄱ 행은 원명제와 역 두 칸이 반대로 적혔고 `<title>`·`<desc>`도 누락**됨. 진릿값/역 비교 표를 정확히 재명세할 공식 capability 부재; 엔진·SVG 수정 금지, 기존 연결 유지 |
| 17 | EXEMPT — ㄱ·ㄴ·ㄷ은 집합 대수식으로 지정 | **BENEFICIAL `q17-solution.plan.json`** — ㄱ은 `A\B=∅ ⇒ A⊆B`, ㄴ은 분배법칙으로 참; ㄷ은 `A={1},B={2},C={1}`에서 두 진포함관계가 성립하지만 `A≠B`. 기존 해설 그림이 없어 3집합 원소 소속표 plan으로 반례를 정확히 명세 |
| 18 | EXEMPT — 단조 함수의 양끝값과 `g` 식만 주어짐 | **EXISTING `q18-solution-v2.svg`** — `f(0)=f(1)=4`, 0~1에서 비감소이므로 `f(x)=4`; `g(4)=4²−4+4=16`; 두 끝 대응의 기존 화살표는 단조 논증의 예시 |
| 19 | EXEMPT — 구간별 f의 두 식을 모두 제공 | **BENEFICIAL `q19-solution.plan.json` (기존 자산 보완)** — 역함수 존재 정수 `a=3`, `f(f(x))=x`인 **연속 범위 `[-4,12]`**, `a(q−p)=3·16=48`. 기존 `q19-solution-v2.svg`는 `−5→−9,0→0,13→17`의 **세 표본만** 제시; 새 수직선은 **경계 −4·12 포함**과 전체 구간을 명시 |
| 20 | EXEMPT — 양의 두 변수와 제약 `5x+2y=8` | **EXISTING `q20-solution-v2.svg`** — `u=5x,v=2y,u+v=8`, `(√u+√v)²≤16`, 등호 `(u,v)=(4,4)`에서 최댓값 4. 기존 `(2,6)`,`(6,2)`은 **제약 표본**으로만 해석하며 최대점으로 오인하지 않음 |
| 21 | EXEMPT — 4원소 집합과 `f∘f=id`를 문자로 제시 | **EXISTING `q21-solution-v2.svg`** — 고정점/교환쌍: `1+6+3=10` involution; 기존 대응은 교환쌍 1개의 한 사례 |
| 22 | EXEMPT — 선형함수와 역합성의 해 존재 여부만 명시 | **EXISTING `q22-solution-v2.svg`** — 기울기 같음은 `ab=12`, 상수항 다름은 `a≠2`; 10 이하 순서쌍 `(3,4),(4,3),(6,2)` **3개**. 기존 화살표에는 제외될 `(2,6)`도 *후보*로 표시됨 |

## 자산 구조·정적 패리티·OPEN

- 연결 P PNG **2/2**: `q6.png` **636×515 RGB**, `q14.png` **515×485 RGB**, header/IHDR 확인. 연결 S SVG **14/14** 경로 존재·XML 파싱·루트 `role="img"`. 하지만 `<title>`·`<desc>` 양쪽 존재는 **13/14**만 참: **q16은 양쪽 모두 없음**. `q10`에 이미지 1개, `q13` 3개, `q15` 2개, `q20` 2개로 data URI **8개**; 포함된 bitmap의 렌더/실시각 패리티는 구조 검사로 주장하지 않는다.
- **q16-S STATIC_PARITY_OPEN:** 연결 `q16-solution.svg`의 `원명제`/`역` 열 아래 ㄱ 행은 **원문 `|xy|+|yz|+|zx|=0 ⇒ xyz=0`와 정반대 순서**로 배치되어 있다. 뒤의 판정 `거짓: (0,1,1)`은 *역*에 대해 맞으나 그 행의 역 열에는 원명제가 들어가 있어 열 의미가 틀린다. title/desc 누락도 확정. **기존 자산을 바꾸지 않았고 패리티 PASS 처리하지 않았다.** 기존 set-diagram capability의 `MEMBERSHIP_TABLE`은 원소 소속 표이지 명제/역/반례의 세 열 표가 아니므로 이를 위장 사용하지 않고 `ENGINE_CAPABILITY_PENDING`으로 기록한다.
- **q19-S 보완 OPEN:** 기존 SVG의 세 개 표본은 `f=f⁻¹` 해의 전체 연속 구간을 보이지 않는다. `number-line-figure-v1` plan으로 **닫힌 −4·12**를 추가 명세했지만 미렌더·미연결 상태다.
- **q17-S 신규 보완 OPEN:** `set-diagram-figure-v1` `MEMBERSHIP_TABLE` 원소 1·2 소속을 정확히 적어 ㄷ의 실제 반례를 명세했다. 공식 capability에 `sourceQuote`를 임의 추가하지 않았으며 `sourceConditions.mappedTo`가 정적 필드에 연결된다. 생성·연결은 후속 작업.
- 원본 PDF/스캔 미대조는 **EVIDENCE_DEBT**, 기존 SVG 화소·텍스트 배치 품질과 학생 화면·모바일/A4·인쇄·배포는 **NOT_RUN**. 엔진 개발·수정, SVG/PNG 생성·복구, JS 이미지 연결, 원본/메타 수정 모두 **NOT_RUN**. 타 작업 및 #956 OPEN 유지.
