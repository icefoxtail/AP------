# JS아카이브 표준단원키 마스터 테이블

> 기준: 중학교 2022 개정 / 고등학교 2015·2022 개정 교육과정  
> 용도: JS 파일 내 `standardCourse`, `standardUnitKey`, `standardUnit`, `standardUnitOrder` 및 유사문제용 확장 태그(`subUnitKey`, `conceptClusterKey`, `problemTypeKey`, `templateKey`) 작성 기준  
> 관리: 새 단원 추가 시 이 파일에 먼저 등록 후 사용  
> 세부 단원은 `subUnitKey`로 확장 관리하고, 미편입 항목만 RAW- 또는 PROPOSED-로 임시 분리

> **운영 기준 v1 (2026-08-22):** 신규 아카이브 JS는 `subUnitKey`, `subUnit`, `subUnitConfidence`, `subUnitClassificationDepth`를 필수로 가진다. 세부단원 운영 절차와 legacy 예외는 `docs/rules/01_CANONICAL/JS아카이브_세부단원_운영규칙_v1.md`를 따른다.
>
> 도구용 compiled master: `archive/data/master_tables/js_archive_tag_master.json` · schema: `archive/data/master_tables/js_archive_tag_master.schema.json` · sample: `archive/data/master_tables/js_archive_tag_master.sample.json`
>
> **Meta Foundation 동기화(2026-09-20):** 이 문서는 L1/L2(`standardUnitKey`, `subUnitKey`)의 canonical authority다. L3/L4(`problemTypeKey`, `templateKey`)와 CrossConcept/Condition/alias/curriculum binding의 canonical authority는 `JS아카이브_문항메타_파운데이션_운영규칙_v1.md`와 `archive/data/meta-foundation/canonical/`이다. 아래의 problemType/template 표는 legacy compatibility·초기 예시이며 신규 canonical key의 등록처가 아니다.

---

## 최상위 원칙

- 이 문서는 JS아카이브의 `standardCourse`, `standardUnitKey`, `standardUnit`, `standardUnitOrder` 및 L2 `subUnitKey` parent/label 작성 기준 원본이다. L3/L4·CrossConcept·Condition의 최상위 기준은 Meta Foundation v1로 분리한다.
- 새 문항의 L1/L2 매핑, 기존 L1/L2 수정, db·필터의 표준단원 기준은 이 문서를 우선한다. L3/L4 및 관계 메타는 해당 Foundation authority를 우선한다.
- `subUnitKey`는 이 문서에 등록된 공식 자식 키만 신규 production JS에 사용할 수 있다.
- `subUnit`은 해당 master row의 표시명과 일치해야 한다.
- `RAW-*`, `RRAW-*`, `UNMAPPED-*`는 정식 master 키가 아니며 예외 report에서만 유지한다.
- 대응 단원이 명확하면 RAW 사용을 금지한다.
- 매핑이 불가능한 경우에만 `RAW-단원명`, `standardUnitOrder: 999`를 사용한다.
- 중학교는 2022 개정 기준을 사용한다.
- 고등학교는 2022 개정 + 2015 개정 호환 체계를 함께 보관한다.
- 운영상 신규 표준화는 2022 개정 기준을 우선하되, 기존 2015 개정 자료 호환을 위해 2015 개정 키도 유지한다.
- `archive/concept_map.js`는 현재 사용 중인 공식 `standardUnitKey`를 넓은 호환 개념군으로 연결하는 compatibility map이다. 이 매핑은 source `standardUnit` 라벨이나 `subUnitKey`를 자동 변경하지 않으며, 공식 키가 `__UNMAPPED__`로 떨어지는 것만 방지한다.
- compatibility map의 개념군은 검색·필터 보조용이고, 문항 승격·정식 세부단원 확정의 근거로 단독 사용하지 않는다. 라벨 변형은 원문/교육과정 근거 확인 전까지 source label을 보존한다.

### 표준단원 라벨 변형 운영(2026-08-24)

현재 운영 JS를 다시 읽은 결과, 전체 교차 단원 465건과 수동 라벨 34건의 문항별 adjudication 및 canonical master label/order 정규화 후 마스터 라벨과 다른 관측 라벨은 0개 변형 행·0문항이다. 검색 alias는 source JS와 분리해 유지한다.

- 검색용 alias 후보 4종: `H15-M2-09: 정적분의 활용→적분의 활용`, `H22-A-05: 삼각함수의 활용→사인법칙과 코사인법칙`, `M1-04: 좌표와 그래프→좌표평면과 그래프`, `M2-03: 연립방정식→연립일차방정식`.
- 동일 키의 세부단원 라벨 누출은 canonical master label/order 정규화 후 0건이다.
- 키 교차·오분류 검토는 최초 465문항을 모두 문항 근거 기반 candidate로 승격했다. 수동 라벨 변형 34문항도 발문·수식·정답·해설 기반 inference로 승격했다. 현재 교차 오분류·수동보류·라벨 변형은 0건이며, 학교·연도 등 source-dependent 메타데이터는 별도 목록으로 유지한다.

검색 alias는 `archive/concept_map.js`의 `STANDARD_UNIT_LABEL_ALIASES`에서만 관리한다. 상세 문항·샘플·digest는 `archive/_generated/intelligence/phase1/master-audit/label-variants/master-label-variant-inventory-v1.md`를 기준으로 한다.

---


## 유사문제용 확장 태그 마스터 운영 원칙

기존 `standardUnitKey`는 단원 필터와 교육과정 매핑의 기준으로 유지한다.  
유사문제 추천과 자동 시험지 구성에는 아래 확장 태그를 함께 사용한다.

| 필드 | 역할 | 사용 기준 |
|------|------|----------|
| `subUnitKey` | 대단원/중단원 내부 세부 단원 | 중등 대단원 세분화, 고등 중단원 내부 보조 분류 |
| `subUnit` | 세부 단원명 | 사용자·검수자 확인용 한글명 |
| `conceptClusterKey` | 핵심 개념 묶음 | 같은 개념군 후보 탐색 |
| `problemTypeKey` | 문제 유형 | 유사문제 최소 판정 기준 |
| `templateKey` | 풀이 패턴/출제 템플릿 | 거의 같은 풀이 구조 판정 기준 |
| `difficultyBucket` | 보조 난이도 구간 | 자동 시험지 구성·유사문제 난이도 조절 |
| `tagConfidence` | 자동 태깅 신뢰도 | high / medium / low |
| `tagStatus` | 태그 검수 상태 | existing / auto_high / auto_medium / auto_low / manual_review / reviewed_pass / reviewed_fail |

`difficultyBucket` 1~5의 상세 단계·경계·blind 판정·confidence·boundary·legacy compatibility·recheck 기준은 `docs/rules/01_CANONICAL/JS아카이브_difficultyBucket_5단계_운영규칙_v1.3.md`를 단일 authority로 따른다.

### 유사문제 판정 원칙

- `standardUnitKey`만 같은 문항은 유사문제가 아니라 같은 단원 문항이다.
- 유사문제는 최소 `problemTypeKey`가 같아야 한다.
- 거의 같은 풀이 구조는 `templateKey`가 같아야 한다.
- 자동 유사문제 추천에는 `reviewed_pass` 또는 신뢰도 높은 `auto_high`만 사용한다.
- `auto_low`, `manual_review`, `reviewed_fail`은 자동 추천·자동 시험지 구성에 사용하지 않는다.

### 키 생성 규칙

`subUnitKey`는 기존 `standardUnitKey` 뒤에 영문 슬러그를 붙인다.

```text
{standardUnitKey}-{SLUG}
```

예:

```text
M2-04-LINEAR_FUNCTION_GRAPH
H22-C-08-COMBINATION
```

`conceptClusterKey`, `problemTypeKey`, `templateKey`는 영어 대문자와 언더스코어를 사용한다.

```text
conceptClusterKey: LINEAR_FUNCTION_GRAPH
problemTypeKey: LINEAR_FUNCTION_FIND_EQUATION
templateKey: LINEAR_FUNCTION_TWO_POINTS
```

### 신규 키 추가 원칙

- 새 `standardUnitKey` 또는 `subUnitKey`가 필요하면 이 마스터와 compiled master에 먼저 정식 등록한 뒤 사용한다.
- 새 `problemTypeKey`, `templateKey`, CrossConcept, Condition이 필요하면 이 마스터에 임의 추가하지 않는다.
- L3/L4/CrossConcept/Condition 신규 항목은 Meta Foundation candidate proposal → evidence review → canonical promotion 절차를 따른다.
- Foundation에 없는 key를 production canonical field에 직접 기록하지 않는다.
- 아래 problemType/template 표는 초기 예시·legacy compatibility 참고이며 현재 canonical registry를 대체하지 않는다.

---

## 중학교 수학 확장 subUnitKey 초기 마스터

중학교는 기존 `standardUnitKey`가 대단원에 가까우므로, 유사문제 추천에는 `subUnitKey` 보강이 필수다.

### 중1 확장 subUnitKey

| standardUnitKey | subUnitKey | subUnit | conceptClusterKey |
|---|---|---|---|
| M1-01 | M1-01-PRIME_FACTORIZATION | 소인수분해 | PRIME_FACTORIZATION |
| M1-01 | M1-01-GCD_LCM | 최대공약수와 최소공배수 | GCD_LCM |
| M1-02 | M1-02-INTEGER_RATIONAL_NUMBER | 정수와 유리수의 뜻 | INTEGER_RATIONAL_NUMBER |
| M1-02 | M1-02-RATIONAL_NUMBER_OPERATIONS | 정수와 유리수의 계산 | RATIONAL_NUMBER_OPERATIONS |
| M1-03 | M1-03-ALGEBRAIC_EXPRESSION | 문자의 사용과 식의 값 | ALGEBRAIC_EXPRESSION |
| M1-03 | M1-03-LINEAR_EQUATION | 일차방정식 | LINEAR_EQUATION |
| M1-03 | M1-03-LINEAR_EQUATION_WORD | 일차방정식의 활용 | LINEAR_EQUATION_WORD_PROBLEM |
| M1-04 | M1-04-COORDINATE_PLANE | 좌표평면 | COORDINATE_PLANE |
| M1-04 | M1-04-GRAPH_RELATION | 그래프와 관계 | GRAPH_RELATION |
| M1-05 | M1-05-BASIC_FIGURE | 점·선·면과 각 | BASIC_FIGURE |
| M1-05 | M1-05-POSITION_RELATION | 위치 관계 | POSITION_RELATION |
| M1-06 | M1-06-POLYGON_CIRCLE | 다각형과 원 | POLYGON_CIRCLE |
| M1-06 | M1-06-PLANE_FIGURE_MEASURE | 평면도형의 측정 | PLANE_FIGURE_MEASURE |
| M1-07 | M1-07-SOLID_FIGURE | 입체도형 | SOLID_FIGURE |
| M1-07 | M1-07-SOLID_FIGURE_MEASURE | 입체도형의 측정 | SOLID_FIGURE_MEASURE |
| M1-08 | M1-08-DATA_ORGANIZATION | 자료의 정리 | DATA_ORGANIZATION |
| M1-08 | M1-08-DATA_INTERPRETATION | 자료의 해석 | DATA_INTERPRETATION |

### 중2 확장 subUnitKey

| standardUnitKey | subUnitKey | subUnit | conceptClusterKey |
|---|---|---|---|
| M2-01 | M2-01-REPEATING_DECIMAL | 유리수와 순환소수 | REPEATING_DECIMAL |
| M2-01 | M2-01-EXPONENT_LAW | 지수법칙 | EXPONENT_LAW |
| M2-01 | M2-01-POLYNOMIAL_OPERATIONS | 다항식의 계산 | POLYNOMIAL_OPERATIONS |
| M2-02 | M2-02-LINEAR_INEQUALITY | 일차부등식 | LINEAR_INEQUALITY |
| M2-02 | M2-02-LINEAR_INEQUALITY_WORD | 일차부등식의 활용 | LINEAR_INEQUALITY_WORD_PROBLEM |
| M2-03 | M2-03-SIMULTANEOUS_LINEAR_EQUATION | 연립일차방정식 | SIMULTANEOUS_LINEAR_EQUATION |
| M2-03 | M2-03-SIMULTANEOUS_LINEAR_EQUATION_WORD | 연립일차방정식의 활용 | SIMULTANEOUS_LINEAR_EQUATION_WORD_PROBLEM |
| M2-04 | M2-04-LINEAR_FUNCTION_BASIC | 일차함수의 뜻과 그래프 | LINEAR_FUNCTION_GRAPH |
| M2-04 | M2-04-LINEAR_FUNCTION_EQUATION | 일차함수와 일차방정식의 관계 | LINEAR_FUNCTION_EQUATION_RELATION |
| M2-05 | M2-05-TRIANGLE_PROPERTIES | 삼각형의 성질 | TRIANGLE_PROPERTIES |
| M2-05 | M2-05-QUADRILATERAL_PROPERTIES | 사각형의 성질 | QUADRILATERAL_PROPERTIES |
| M2-06 | M2-06-SIMILAR_FIGURE | 도형의 닮음 | SIMILAR_FIGURE |
| M2-06 | M2-06-PARALLEL_LENGTH_RATIO | 평행선 사이의 선분의 길이의 비 | PARALLEL_LENGTH_RATIO |
| M2-07 | M2-07-PYTHAGOREAN_THEOREM | 피타고라스 정리 | PYTHAGOREAN_THEOREM |
| M2-07 | M2-07-PYTHAGOREAN_APPLICATION | 피타고라스 정리의 활용 | PYTHAGOREAN_APPLICATION |
| M2-08 | M2-08-PROBABILITY_BASIC | 확률의 뜻과 성질 | PROBABILITY_BASIC |
| M2-08 | M2-08-PROBABILITY_COUNTING | 경우의 수와 확률 | PROBABILITY_COUNTING |

### 중3 확장 subUnitKey

| standardUnitKey | subUnitKey | subUnit | conceptClusterKey |
|---|---|---|---|
| M3-01 | M3-01-SQUARE_ROOT_REAL_NUMBER | 제곱근과 실수 | SQUARE_ROOT_REAL_NUMBER |
| M3-01 | M3-01-REAL_NUMBER_OPERATIONS | 근호를 포함한 식의 계산 | REAL_NUMBER_OPERATIONS |
| M3-02 | M3-02-POLYNOMIAL_MULTIPLICATION | 다항식의 곱셈 | POLYNOMIAL_MULTIPLICATION |
| M3-02 | M3-02-FACTORIZATION | 인수분해 | FACTORIZATION |
| M3-03 | M3-03-QUADRATIC_EQUATION | 이차방정식 | QUADRATIC_EQUATION |
| M3-03 | M3-03-QUADRATIC_EQUATION_WORD | 이차방정식의 활용 | QUADRATIC_EQUATION_WORD_PROBLEM |
| M3-04 | M3-04-QUADRATIC_FUNCTION_GRAPH | 이차함수의 그래프 | QUADRATIC_FUNCTION_GRAPH |
| M3-04 | M3-04-QUADRATIC_FUNCTION_APPLICATION | 이차함수의 활용 | QUADRATIC_FUNCTION_APPLICATION |
| M3-05 | M3-05-TRIG_RATIO | 삼각비 | TRIG_RATIO |
| M3-05 | M3-05-TRIG_RATIO_APPLICATION | 삼각비의 활용 | TRIG_RATIO_APPLICATION |
| M3-06 | M3-06-CIRCLE_LINE | 원과 직선 | CIRCLE_LINE |
| M3-06 | M3-06-CIRCLE_INSCRIBED_ANGLE | 원주각 | CIRCLE_INSCRIBED_ANGLE |
| M3-07 | M3-07-STATISTICS_REPRESENTATIVE | 대푯값과 산포도 | STATISTICS_REPRESENTATIVE |
| M3-07 | M3-07-STATISTICS_DATA_INTERPRETATION | 통계 자료 해석 | STATISTICS_DATA_INTERPRETATION |

---

## 유사문제용 problemTypeKey / templateKey 초기 예시

이 표는 자동 태깅과 검수 기준을 통일하기 위한 초기 예시다. 실제 키는 누적 데이터 검수 후 확장한다.

| conceptClusterKey | problemTypeKey | templateKey | 설명 |
|---|---|---|---|
| LINEAR_EQUATION | LINEAR_EQUATION_SOLVE | LINEAR_EQUATION_BASIC_TRANSFORM | 일차방정식 기본 풀이 |
| LINEAR_EQUATION_WORD_PROBLEM | LINEAR_EQUATION_WORD_PROBLEM | LINEAR_EQUATION_AGE | 나이 문제 |
| LINEAR_EQUATION_WORD_PROBLEM | LINEAR_EQUATION_WORD_PROBLEM | LINEAR_EQUATION_DISTANCE_SPEED_TIME | 거리·속력·시간 문제 |
| LINEAR_INEQUALITY | LINEAR_INEQUALITY_SOLVE | LINEAR_INEQUALITY_BASIC_TRANSFORM | 일차부등식 기본 풀이 |
| SIMULTANEOUS_LINEAR_EQUATION | SIMULTANEOUS_LINEAR_EQUATION_SOLVE | SIMULTANEOUS_LINEAR_EQUATION_ELIMINATION | 연립방정식 가감법/대입법 |
| LINEAR_FUNCTION_GRAPH | LINEAR_FUNCTION_FIND_EQUATION | LINEAR_FUNCTION_TWO_POINTS | 두 점으로 일차함수 식 구하기 |
| LINEAR_FUNCTION_GRAPH | LINEAR_FUNCTION_FIND_EQUATION | LINEAR_FUNCTION_SLOPE_POINT | 기울기와 한 점으로 식 구하기 |
| QUADRATIC_EQUATION | QUADRATIC_EQUATION_SOLVE | QUADRATIC_EQUATION_FACTORING | 인수분해로 이차방정식 풀기 |
| QUADRATIC_EQUATION | QUADRATIC_EQUATION_SOLVE | QUADRATIC_FORMULA | 근의 공식 사용 |
| QUADRATIC_FUNCTION_GRAPH | QUADRATIC_FUNCTION_GRAPH_ANALYSIS | QUADRATIC_FUNCTION_VERTEX_AXIS | 꼭짓점·축·그래프 해석 |
| PERMUTATION | PERMUTATION_ARRANGEMENT_CONDITION | PERMUTATION_ADJACENT_CONDITION | 이웃 조건 순열 |
| PERMUTATION | PERMUTATION_ARRANGEMENT_CONDITION | PERMUTATION_NON_ADJACENT | 이웃하지 않는 조건 순열 |
| COMBINATION | COMBINATION_SELECTION_CONDITION | COMBINATION_AT_LEAST_ONE | 적어도 하나 포함 조합 |
| COMBINATION | COMBINATION_SELECTION_CONDITION | COMBINATION_COMPLEMENT_COUNT | 여사건/보완 계산 조합 |
| PROBABILITY_BASIC | PROBABILITY_BASIC_COUNT | PROBABILITY_COMPLEMENT | 여사건 확률 |
| PYTHAGOREAN_THEOREM | PYTHAGOREAN_LENGTH_FIND | PYTHAGOREAN_RIGHT_TRIANGLE_LENGTH | 직각삼각형 길이 구하기 |
| CIRCLE_INSCRIBED_ANGLE | CIRCLE_ANGLE_FIND | CIRCLE_INSCRIBED_ANGLE | 원주각 활용 |
| TRIG_RATIO | TRIG_RATIO_LENGTH_FIND | TRIG_RATIO_RIGHT_TRIANGLE | 직각삼각형 삼각비 |

---

## 중학교 수학 (2022 개정)

### M1 (중1)

| Key   | 단원명 | Order |
|-------|--------|------:|
| M1-01 | 소인수분해 | 1 |
| M1-02 | 정수와 유리수 | 2 |
| M1-03 | 문자와 식 | 3 |
| M1-04 | 좌표평면과 그래프 | 4 |
| M1-05 | 기본도형 | 5 |
| M1-06 | 평면도형의 성질 | 6 |
| M1-07 | 입체도형의 성질 | 7 |
| M1-08 | 자료의 정리와 해석 | 8 |

### M2 (중2)

| Key   | 단원명 | Order |
|-------|--------|------:|
| M2-01 | 수와 식 | 1 |
| M2-02 | 일차부등식 | 2 |
| M2-03 | 연립일차방정식 | 3 |
| M2-04 | 일차함수와 그래프 | 4 |
| M2-05 | 도형의 성질 | 5 |
| M2-06 | 도형의 닮음 | 6 |
| M2-07 | 피타고라스 정리 | 7 |
| M2-08 | 확률 | 8 |

### M3 (중3)

| Key   | 단원명 | Order |
|-------|--------|------:|
| M3-01 | 실수와 그 계산 | 1 |
| M3-02 | 다항식의 곱셈과 인수분해 | 2 |
| M3-03 | 이차방정식 | 3 |
| M3-04 | 이차함수와 그래프 | 4 |
| M3-05 | 삼각비 | 5 |
| M3-06 | 원의 성질 | 6 |
| M3-07 | 통계 | 7 |

---


## 고등학교 확장 태그 운영 원칙

고등학교는 기존 `standardUnitKey`가 이미 소단원에 가까우므로, 많은 경우 `subUnitKey`는 `standardUnitKey` 내부 보조 분류로만 사용한다.  
고등 유사문제 추천의 핵심은 `problemTypeKey`와 `templateKey`다.

예:

```text
standardUnitKey: H22-C-08
standardUnit: 순열과 조합
subUnitKey: H22-C-08-COMBINATION
conceptClusterKey: COMBINATION
problemTypeKey: COMBINATION_SELECTION_CONDITION
templateKey: COMBINATION_AT_LEAST_ONE
```

고등 문항 태그 고도화 원칙:

- 기존 `standardUnitKey`를 임의로 바꾸지 않는다.
- 2015/2022 개정 체계를 섞지 않는다.
- 같은 중단원이라도 순열/조합, 함수/유리함수/무리함수, 지수/로그/지수함수/로그함수처럼 유형 차이가 큰 경우 `conceptClusterKey`를 반드시 나눈다.
- 유사문제 추천은 `standardUnitKey`보다 `problemTypeKey`와 `templateKey`를 우선한다.
- 확실하지 않은 고등 심화 유형은 `tag_low_confidence` 또는 `manual_review`로 분리한다.

---

## 고등학교 수학 (2022 개정, 소단원 기준)

### 공통수학1 (H22-C)

#### 1. 다항식
- 다항식의 연산
- 항등식과 나머지 정리
- 인수분해

#### 2. 방정식과 부등식
- 복소수와 이차방정식
- 이차방정식과 이차함수
- 여러 가지 방정식과 부등식

#### 3. 경우의 수
- 합의 법칙과 곱의 법칙
- 순열과 조합

#### 4. 행렬
- 행렬과 그 연산

| Key | 단원명 | Order |
|-----|--------|------:|
| H22-C-01 | 다항식의 연산 | 1 |
| H22-C-02 | 항등식과 나머지 정리 | 2 |
| H22-C-03 | 인수분해 | 3 |
| H22-C-04 | 복소수와 이차방정식 | 4 |
| H22-C-05 | 이차방정식과 이차함수 | 5 |
| H22-C-06 | 여러 가지 방정식과 부등식 | 6 |
| H22-C-07 | 합의 법칙과 곱의 법칙 | 7 |
| H22-C-08 | 순열과 조합 | 8 |
| H22-C-09 | 행렬과 그 연산 | 9 |

### 공통수학2 (H22-C2)

#### 1. 도형의 방정식
- 평면좌표
- 직선의 방정식
- 원의 방정식
- 도형의 이동

#### 2. 집합과 명제
- 집합
- 명제

#### 3. 함수와 그래프
- 함수
- 유리함수와 무리함수

| Key | 단원명 | Order |
|-----|--------|------:|
| H22-C2-01 | 평면좌표 | 1 |
| H22-C2-02 | 직선의 방정식 | 2 |
| H22-C2-03 | 원의 방정식 | 3 |
| H22-C2-04 | 도형의 이동 | 4 |
| H22-C2-05 | 집합 | 5 |
| H22-C2-06 | 명제 | 6 |
| H22-C2-07 | 함수 | 7 |
| H22-C2-08 | 유리함수 | 8 |
| H22-C2-09 | 무리함수 | 9 |

### 대수 (H22-A)

#### 1. 지수함수와 로그함수
- 지수와 로그
- 지수함수
- 로그함수

#### 2. 삼각함수
- 삼각함수
- 사인법칙과 코사인법칙

#### 3. 수열
- 등차수열과 등비수열
- 수열의 합
- 수학적 귀납법

| Key | 단원명 | Order |
|-----|--------|------:|
| H22-A-01 | 지수와 로그 | 1 |
| H22-A-02 | 지수함수 | 2 |
| H22-A-03 | 로그함수 | 3 |
| H22-A-04 | 삼각함수 | 4 |
| H22-A-05 | 사인법칙과 코사인법칙 | 5 |
| H22-A-06 | 등차수열과 등비수열 | 6 |
| H22-A-07 | 수열의 합 | 7 |
| H22-A-08 | 수학적 귀납법 | 8 |

### 미적분I (H22-M1)

#### 1. 함수의 극한과 연속
- 함수의 극한
- 함수의 연속

#### 2. 미분
- 미분계수
- 도함수
- 도함수의 활용

#### 3. 적분
- 부정적분
- 정적분
- 정적분의 활용

| Key | 단원명 | Order |
|-----|--------|------:|
| H22-M1-01 | 함수의 극한 | 1 |
| H22-M1-02 | 함수의 연속 | 2 |
| H22-M1-03 | 미분계수 | 3 |
| H22-M1-04 | 도함수 | 4 |
| H22-M1-05 | 도함수의 활용 | 5 |
| H22-M1-06 | 부정적분 | 6 |
| H22-M1-07 | 정적분 | 7 |
| H22-M1-08 | 정적분의 활용 | 8 |

#### 미적분I 공식 세부단원 (H22-M1 / 2022 개정 · Archive 내부 운영 키)

교육과정의 표준단원 아래에 두는 Archive 분류 키다. 개별 세부키의 영문 접미사는 Archive 운영 식별자이며 교육과정 원문의 별도 공식 코드가 아니다. L3/L4 RPM 키·PT/TPL은 별도 canonical registry에서 관리한다.

| standardUnitKey | subUnitKey | subUnit | conceptClusterKey |
|---|---|---|---|
| H22-M1-01 | H22-M1-01-LIMIT_VALUE_CALC | 극한값 계산 | H22-M1-01-LIMIT_VALUE_CALC |
| H22-M1-01 | H22-M1-01-LIMIT_PROPERTIES | 극한의 성질 | H22-M1-01-LIMIT_PROPERTIES |
| H22-M1-01 | H22-M1-01-LIMIT_INFINITY | 무한대에서의 극한 | H22-M1-01-LIMIT_INFINITY |
| H22-M1-01 | H22-M1-01-LIMIT_PARAMETER | 극한 조건을 이용한 함수 결정 | H22-M1-01-LIMIT_PARAMETER |
| H22-M1-01 | H22-M1-01-LIMIT_GEOMETRY | 도형과 함수의 극한 | H22-M1-01-LIMIT_GEOMETRY |
| H22-M1-02 | H22-M1-02-CONTINUITY_POINT | 한 점에서의 연속 | H22-M1-02-CONTINUITY_POINT |
| H22-M1-02 | H22-M1-02-CONTINUITY_GRAPH | 그래프와 함수의 연속 | H22-M1-02-CONTINUITY_GRAPH |
| H22-M1-02 | H22-M1-02-CONTINUITY_CONDITION | 연속 조건과 미정계수 | H22-M1-02-CONTINUITY_CONDITION |
| H22-M1-02 | H22-M1-02-INTERMEDIATE_VALUE | 사잇값 정리와 실근의 존재 | H22-M1-02-INTERMEDIATE_VALUE |
| H22-M1-03 | H22-M1-03-DERIVATIVE_DEFINITION | 미분계수의 정의와 계산 | H22-M1-03-DERIVATIVE_DEFINITION |
| H22-M1-03 | H22-M1-03-DIFFERENTIABILITY_CONDITION | 미분가능 조건 | H22-M1-03-DIFFERENTIABILITY_CONDITION |
| H22-M1-04 | H22-M1-04-DERIVATIVE_CALCULATION | 도함수 계산 | H22-M1-04-DERIVATIVE_CALCULATION |
| H22-M1-04 | H22-M1-04-DERIVATIVE_EQUATION | 도함수의 방정식 | H22-M1-04-DERIVATIVE_EQUATION |
| H22-M1-04 | H22-M1-04-DERIVATIVE_FUNCTION_DETERMINATION | 도함수 조건을 이용한 함수 결정 | H22-M1-04-DERIVATIVE_FUNCTION_DETERMINATION |
| H22-M1-05 | H22-M1-05-ROLLE_MEAN_VALUE | 롤의 정리와 평균값 정리 | H22-M1-05-ROLLE_MEAN_VALUE |
| H22-M1-05 | H22-M1-05-TANGENT_LINE | 접선의 방정식 | H22-M1-05-TANGENT_LINE |
| H22-M1-05 | H22-M1-05-INCREASE_DECREASE | 함수의 증가와 감소 | H22-M1-05-INCREASE_DECREASE |
| H22-M1-05 | H22-M1-05-EXTREMA_MAXIMUM_MINIMUM | 극값과 최대·최소 | H22-M1-05-EXTREMA_MAXIMUM_MINIMUM |
| H22-M1-05 | H22-M1-05-ROOT_COUNT | 방정식의 근의 개수와 그래프 | H22-M1-05-ROOT_COUNT |
| H22-M1-05 | H22-M1-05-GEOMETRIC_APPLICATION | 도함수와 그래프의 도형 활용 | H22-M1-05-GEOMETRIC_APPLICATION |
| H22-M1-05 | H22-M1-05-VELOCITY_ACCELERATION | 속도와 가속도 | H22-M1-05-VELOCITY_ACCELERATION |
| H22-M1-06 | H22-M1-06-ANTIDERIVATIVE_CONCEPT | 부정적분의 뜻 | H22-M1-06-ANTIDERIVATIVE_CONCEPT |
| H22-M1-06 | H22-M1-06-POLYNOMIAL_INTEGRATION | 다항함수의 부정적분 | H22-M1-06-POLYNOMIAL_INTEGRATION |
| H22-M1-06 | H22-M1-06-INITIAL_CONDITION | 적분상수와 초기조건 | H22-M1-06-INITIAL_CONDITION |
| H22-M1-07 | H22-M1-07-DEFINITE_INTEGRAL_CALCULATION | 정적분의 계산 | H22-M1-07-DEFINITE_INTEGRAL_CALCULATION |
| H22-M1-07 | H22-M1-07-DEFINITE_INTEGRAL_PROPERTIES | 정적분의 성질 | H22-M1-07-DEFINITE_INTEGRAL_PROPERTIES |
| H22-M1-07 | H22-M1-07-VARIABLE_LIMIT_INTEGRAL | 정적분과 함수의 관계 | H22-M1-07-VARIABLE_LIMIT_INTEGRAL |
| H22-M1-08 | H22-M1-08-AREA | 정적분을 이용한 넓이 | H22-M1-08-AREA |
| H22-M1-08 | H22-M1-08-DISTANCE | 속도와 거리 | H22-M1-08-DISTANCE |
| H22-M1-08 | H22-M1-08-GEOMETRIC_APPLICATION | 정적분의 도형 활용 | H22-M1-08-GEOMETRIC_APPLICATION |


### 미적분II (H22-M2)

#### 1. 수열의 극한
- 수열의 수렴, 발산
- 극한에 대한 성질
- 급수
- 급수의 수렴과 발산
- 등비급수

#### 2. 미분법
- 지수함수와 로그함수의 미분
- 삼각함수의 미분
- 여러 가지 미분법
- 도함수의 활용

#### 3. 적분법
- 여러 가지 적분법
- 정적분의 활용

| Key | 단원명 | Order |
|-----|--------|------:|
| H22-M2-01 | 수열의 극한 | 1 |
| H22-M2-02 | 급수 | 2 |
| H22-M2-03 | 지수함수와 로그함수의 미분 | 3 |
| H22-M2-04 | 삼각함수의 미분 | 4 |
| H22-M2-05 | 여러 가지 미분법 | 5 |
| H22-M2-06 | 도함수의 활용 | 6 |
| H22-M2-07 | 여러 가지 적분법 | 7 |
| H22-M2-08 | 정적분의 활용 | 8 |

### 확률과 통계 (H22-PS)

#### 1. 경우의 수
- 순열과 조합
- 이항정리

#### 2. 확률
- 확률의 뜻과 활용
- 조건부확률

#### 3. 통계
- 확률분포
- 통계적 추정

| Key | 단원명 | Order |
|-----|--------|------:|
| H22-PS-01 | 순열과 조합 | 1 |
| H22-PS-02 | 이항정리 | 2 |
| H22-PS-03 | 확률의 뜻과 활용 | 3 |
| H22-PS-04 | 조건부확률 | 4 |
| H22-PS-05 | 확률분포 | 5 |
| H22-PS-06 | 통계적 추정 | 6 |

### 기하 (H22-GE)

#### 2022 개정 교육과정 공식 내용 요소 대조

2022 개정 교육과정의 공식 내용 요소는 다음과 같이 기록한다.

| 공식 범주 | 공식 내용 요소 |
|---|---|
| 이차곡선 | 이차곡선 |
| 공간도형과 공간좌표 | 공간도형, 공간좌표 |
| 벡터 | 벡터의 연산, 벡터의 성분과 내적, 도형의 방정식 |

이 표의 명칭은 경기도교육청의 `2022 개정 교육과정 고등학교 과목 선택 안내자료`에 제시된 기하 내용 체계에서 그대로 옮긴 것이다. 아래 `H22-GE-01`~`H22-GE-08` 표는 기존 Archive 문항·필터와의 호환을 위한 내부 표준단원키다. 따라서 `H22-GE-02`의 `이차곡선의 접선`, `H22-GE-06`의 `벡터의 성분`, `H22-GE-07`의 `벡터의 내적`은 공식 내용 요소를 추가로 발명한 것이 아니라 기존 내부 세분/호환 키로 취급한다. 특히 공식 내용 요소 `벡터의 성분과 내적`을 두 개의 별도 공식 요소로 해석하지 않는다.

공식 자료: <https://www.goe.go.kr/resource/old/BBSMSTR_000000030136/BBS_202312050603474391.pdf>

#### 1. 이차곡선
- 이차곡선

#### 2. 공간도형과 공간좌표
- 공간도형
- 공간좌표

#### 3. 벡터
- 벡터의 연산
- 벡터의 성분과 내적
- 도형의 방정식

| Key | 단원명 | Order |
|-----|--------|------:|
| H22-GE-01 | 이차곡선 | 1 |
| H22-GE-02 | 이차곡선의 접선 | 2 |
| H22-GE-03 | 공간도형 | 3 |
| H22-GE-04 | 공간좌표 | 4 |
| H22-GE-05 | 벡터의 연산 | 5 |
| H22-GE-06 | 벡터의 성분 | 6 |
| H22-GE-07 | 벡터의 내적 | 7 |
| H22-GE-08 | 도형의 방정식 | 8 |

---

## 고등학교 수학 (2015 개정, 호환/참조용 소단원 기준)

### 수학(상) (H15-SA)

| Key | 단원명 | Order |
|-----|--------|------:|
| H15-SA-01 | 다항식의 연산 | 1 |
| H15-SA-02 | 항등식과 나머지정리 | 2 |
| H15-SA-03 | 인수분해 | 3 |
| H15-SA-04 | 복소수 | 4 |
| H15-SA-05 | 이차방정식 | 5 |
| H15-SA-06 | 이차방정식의 근과 계수 | 6 |
| H15-SA-07 | 여러 가지 방정식 | 7 |
| H15-SA-08 | 여러 가지 부등식 | 8 |
| H15-SA-09 | 평면좌표 | 9 |
| H15-SA-10 | 직선의 방정식 | 10 |
| H15-SA-11 | 원의 방정식 | 11 |
| H15-SA-12 | 도형의 이동 | 12 |
| H15-SA-13 | 이차함수 | 13 |

### 수학(하) (H15-SB)

| Key | 단원명 | Order |
|-----|--------|------:|
| H15-SB-01 | 집합 | 1 |
| H15-SB-02 | 명제 | 2 |
| H15-SB-03 | 함수 | 3 |
| H15-SB-04 | 유리함수 | 4 |
| H15-SB-05 | 무리함수 | 5 |
| H15-SB-06 | 경우의 수 | 6 |
| H15-SB-07 | 순열 | 7 |
| H15-SB-08 | 조합 | 8 |

### 수학I (H15-M1)

| Key | 단원명 | Order |
|-----|--------|------:|
| H15-M1-01 | 지수의 뜻과 성질 | 1 |
| H15-M1-02 | 로그의 뜻과 성질 | 2 |
| H15-M1-03 | 지수함수 | 3 |
| H15-M1-04 | 로그함수 | 4 |
| H15-M1-05 | 삼각함수의 뜻과 값 | 5 |
| H15-M1-06 | 삼각함수의 그래프 | 6 |
| H15-M1-07 | 삼각방정식과 삼각부등식 | 7 |
| H15-M1-08 | 등차수열 | 8 |
| H15-M1-09 | 등비수열 | 9 |
| H15-M1-10 | 수열의 합 | 10 |
| H15-M1-11 | 수학적 귀납법 | 11 |

### 수학II (H15-M2)

| Key | 단원명 | Order |
|-----|--------|------:|
| H15-M2-01 | 함수의 극한 | 1 |
| H15-M2-02 | 함수의 연속 | 2 |
| H15-M2-03 | 미분계수 | 3 |
| H15-M2-04 | 도함수 | 4 |
| H15-M2-05 | 접선의 방정식 | 5 |
| H15-M2-06 | 도함수의 활용 | 6 |
| H15-M2-07 | 부정적분 | 7 |
| H15-M2-08 | 정적분 | 8 |
| H15-M2-09 | 적분의 활용 | 9 |

### 미적분 (H15-CALC)

| Key | 단원명 | Order |
|-----|--------|------:|
| H15-CALC-01 | 수열의 극한 | 1 |
| H15-CALC-02 | 급수 | 2 |
| H15-CALC-03 | 지수함수와 로그함수의 미분 | 3 |
| H15-CALC-04 | 삼각함수의 미분 | 4 |
| H15-CALC-05 | 여러 가지 미분법 | 5 |
| H15-CALC-06 | 도함수의 활용 | 6 |
| H15-CALC-07 | 여러 가지 적분법 | 7 |
| H15-CALC-08 | 정적분의 활용 | 8 |

### 확률과 통계 (H15-PS)

| Key | 단원명 | Order |
|-----|--------|------:|
| H15-PS-01 | 순열과 조합 | 1 |
| H15-PS-02 | 이항정리 | 2 |
| H15-PS-03 | 확률의 뜻과 활용 | 3 |
| H15-PS-04 | 조건부확률 | 4 |
| H15-PS-05 | 확률분포 | 5 |
| H15-PS-06 | 통계적 추정 | 6 |

### 기하와 벡터 (H15-GV)

| Key | 단원명 | Order |
|-----|--------|------:|
| H15-GV-01 | 포물선 | 1 |
| H15-GV-02 | 타원 | 2 |
| H15-GV-03 | 쌍곡선 | 3 |
| H15-GV-04 | 이차곡선과 직선 | 4 |
| H15-GV-05 | 벡터의 연산 | 5 |
| H15-GV-06 | 평면벡터의 성분과 내적 | 6 |
| H15-GV-07 | 직선과 원의 방정식 | 7 |
| H15-GV-08 | 공간도형 | 8 |
| H15-GV-09 | 공간좌표 | 9 |

---


## PROPOSED 확장 태그 임시 보류 규칙

마스터 테이블에 아직 없는 `subUnitKey`, `conceptClusterKey`, `problemTypeKey`, `templateKey` 후보는 최종 JS에 확정 반영하지 않는다.

임시 후보 표기:

```text
PROPOSED-{KEY}
```

운영 기준:

- 자동 태깅 결과가 명확하지 않으면 `PROPOSED-`로 두지 말고 `manual_review`로 분리한다.
- 사람이 검수해 반복 사용 가치가 확인된 키만 마스터 테이블에 편입한다.
- 편입 전 키는 유사문제 자동 추천에 사용하지 않는다.
- 편입 후에는 기존 후보 문항을 다시 태깅해 `reviewed_pass`로 전환한다.

---

## RAW (임시 미분류)

> 대단원에 매핑 안 되는 세부 단원은 `RAW-단원명` 형식으로 임시 사용한다.  
> 추후 위 체계로 편입한다.  
> `standardUnitOrder: 999`를 사용한다.

### RAW 사용 규칙
- 대응 표준단원이 명확하면 RAW 사용 금지
- OCR 불안정, 임시 데이터, 아직 마스터 미편입 세부 단원만 RAW 허용
- 최종본 확정 전에는 가능한 한 표준단원으로 환원

---

## standardCourse 표기 기준

### 중학교
| 과정 | standardCourse |
|------|----------------|
| 중1 | 중1 수학 |
| 중2 | 중2 수학 |
| 중3 | 중3 수학 |

### 고등학교 (2022 개정)
| 과정 | standardCourse |
|------|----------------|
| 공통수학1 | 공통수학1 |
| 공통수학2 | 공통수학2 |
| 대수 | 대수 |
| 미적분I | 미적분I |
| 미적분II | 미적분II |
| 확률과 통계 | 확률과 통계 |
| 기하 | 기하 |

### 고등학교 (2015 개정)
| 과정 | standardCourse |
|------|----------------|
| 수학(상) | 수학(상) |
| 수학(하) | 수학(하) |
| 수학I | 수학I |
| 수학II | 수학II |
| 미적분 | 미적분 |
| 확률과 통계 | 확률과 통계 |
| 기하와 벡터 | 기하와 벡터 |

---

## 파일명 컨벤션

```text
기출:     YY_학교명_N학기_중간|기말_학년_과목.js
유형:     단원명_학년_유형.js / 단원명_학년_유형2.js
단원평가: 단원명_학년_단원평가.js
쪽지:     단원명_학년_쪽지.js

---

## v2.4 동기화 메모 (역사적 기록)

- 아래 메모는 당시 동기화 상태를 보존하는 역사적 기록이며 현재 운영 기준이 아니다.
- 현재 그래프·출판 규칙은 JS아카이브 룰북 v2.6과 `docs/rules/04_VISUAL/도형추출.md` v3.0을 따른다.
- `standardUnitKey`는 기존 단원 체계의 기준이고, `subUnitKey/problemTypeKey/templateKey`는 유사문제·자동 시험지 구성용 확장 태그다.
- 기존 JS 문항의 원문, 보기, 정답, 해설은 태그 고도화 작업에서 수정하지 않는다.

## 자동 분류 taxonomy 정식 확장 (v1)

> 전체 분류 taxonomy v1에서 정의된 정식 세부단원 키 중 기존 문서에 없던 항목을 자동 등록한 확장부다. RAW/UNMAPPED 키는 정식 master에 편입하지 않고 별도 예외로 관리한다.

> 확장표의 첫 번째 열은 compiled JSON master가 세부단원의 부모로 문서화한 `standardUnitKey`다. canonical 142개 표준단원 키와 구분되지만, `subUnitKey`의 `standardUnitKey`가 이 확장표·compiled master에 직접 존재하고 parent 관계가 일치하면 운영 JS에서 사용할 수 있다. canonical 키의 라벨·순서는 기존 표준단원 표를 우선하며, extension parent는 세부단원 라벨·parent 관계를 우선 검증한다.

| standardUnitKey | subUnitKey | subUnit | conceptClusterKey |
|---|---|---|---|
| H_ST_01_01 | H_ST_01_01-CORE | 여러 가지 순열 핵심 개념 | H_ST_01_01-CORE |
| H_ST_01_02 | H_ST_01_02-CORE | 중복조합과 이항정리 핵심 개념 | H_ST_01_02-CORE |
| H_ST_02_01 | H_ST_02_01-PROBABILITY_APPLICATION | 확률의 활용 | H_ST_02_01-PROBABILITY_APPLICATION |
| H_ST_02_01 | H_ST_02_01-PROBABILITY_BASIC | 확률의 뜻과 계산 | H_ST_02_01-PROBABILITY_BASIC |
| H_ST_02_01 | H_ST_02_01-PROBABILITY_DISTRIBUTION | 확률분포 | H_ST_02_01_PROBABILITY_DISTRIBUTION |
| H15-CALC-01 | H15-CALC-01-SEQUENCE_LIMIT | 수열의 극한 | H15-CALC-01-SEQUENCE_LIMIT |
| H15-CALC-02 | H15-CALC-02-SERIES | 급수 | H15-CALC-02-SERIES |
| H15-CALC-03 | H15-CALC-03-EXP_LOG_DERIVATIVE | 지수함수와 로그함수의 미분 | H15-CALC-03-EXP_LOG_DERIVATIVE |
| H15-CALC-04 | H15-CALC-04-TRIG_DERIVATIVE | 삼각함수의 미분 | H15-CALC-04-TRIG_DERIVATIVE |
| H15-CALC-05 | H15-CALC-05-OTHER_DIFFERENTIATION | 여러 가지 미분법 | H15-CALC-05-OTHER_DIFFERENTIATION |
| H15-M1-01 | H15-M1-01-EXPONENT | 지수의 뜻과 성질 | H15-M1-01-EXPONENT |
| H15-M1-01 | H15-M1-01-LOGARITHM | 로그의 뜻과 성질 | H15-M1-01-LOGARITHM |
| H15-M1-02 | H15-M1-02-EXPONENT_LOG_APPLICATION | 지수와 로그의 활용 | H15_M1_02_EXPONENT_LOG_APPLICATION |
| H15-M1-02 | H15-M1-02-LOGARITHM | 로그의 뜻과 성질 | H15-M1-02-LOGARITHM |
| H15-M1-05 | H15-M1-05-TRIGONOMETRIC_DEFINITION | 삼각함수의 뜻과 값 | H15-M1-05-TRIGONOMETRIC_DEFINITION |
| H15-M1-05 | H15-M1-05-TRIGONOMETRIC_RELATION | 삼각함수의 관계 | H15-M1-05-TRIGONOMETRIC_RELATION |
| H15-M1-06 | H15-M1-06-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H15-M1-06-TRIGONOMETRIC_GRAPH |
| H15-M1-07 | H15-M1-07-TRIGONOMETRIC_EQUATION | 삼각방정식 | H15-M1-07-TRIGONOMETRIC_EQUATION |
| H15-M1-07 | H15-M1-07-TRIGONOMETRIC_INEQUALITY | 삼각부등식 | H15-M1-07-TRIGONOMETRIC_INEQUALITY |
| H15-M1-08 | H15-M1-08-ARITHMETIC_SEQUENCE | 등차수열 | H15-M1-08-ARITHMETIC_SEQUENCE |
| H15-M1-08 | H15-M1-08-SEQUENCE_TERM | 수열의 일반항 | H15-M1-08-SEQUENCE_TERM |
| H15-M1-09 | H15-M1-09-GEOMETRIC_SEQUENCE | 등비수열 | H15-M1-09-GEOMETRIC_SEQUENCE |
| H15-M1-09 | H15-M1-09-SEQUENCE_TERM | 수열의 일반항 | H15-M1-09-SEQUENCE_TERM |
| H15-M1-10 | H15-M1-10-SEQUENCE_SUM | 수열의 합 | H15-M1-10-SEQUENCE_SUM |
| H15-M1-11 | H15-M1-11-MATHEMATICAL_INDUCTION | 수학적 귀납법 | H15-M1-11-MATHEMATICAL_INDUCTION |
| H15-M2-01 | H15-M2-01-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15_M2_01_APPLICATION_OF_CALCULUS |
| H15-M2-01 | H15-M2-01-CONTINUITY | 함수의 연속 | H15_M2_01_CONTINUITY |
| H15-M2-01 | H15-M2-01-DERIVATIVE | 미분 | H15_M2_01_DERIVATIVE |
| H15-M2-01 | H15-M2-01-INTEGRAL | 적분 | H15_M2_01_INTEGRAL |
| H15-M2-01 | H15-M2-01-LIMIT | 함수의 극한 | H15-M2-01-LIMIT |
| H15-M2-02 | H15-M2-02-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15-M2-02-APPLICATION_OF_CALCULUS |
| H15-M2-02 | H15-M2-02-CONTINUITY | 함수의 연속 | H15-M2-02-CONTINUITY |
| H15-M2-02 | H15-M2-02-DERIVATIVE | 미분 | H15-M2-02-DERIVATIVE |
| H15-M2-02 | H15-M2-02-INTEGRAL | 적분 | H15_M2_02_INTEGRAL |
| H15-M2-02 | H15-M2-02-LIMIT | 함수의 극한 | H15_M2_02_LIMIT |
| H15-M2-03 | H15-M2-03-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15_M2_03_APPLICATION_OF_CALCULUS |
| H15-M2-03 | H15-M2-03-CONTINUITY | 함수의 연속 | H15-M2-03-CONTINUITY |
| H15-M2-03 | H15-M2-03-DERIVATIVE | 미분 | H15-M2-03-DERIVATIVE |
| H15-M2-03 | H15-M2-03-DERIVATIVE_DEFINITION | 미분계수 | H15-M2-03-DERIVATIVE_DEFINITION |
| H15-M2-03 | H15-M2-03-INTEGRAL | 적분 | H15_M2_03_INTEGRAL |
| H15-M2-03 | H15-M2-03-LIMIT | 함수의 극한 | H15_M2_03_LIMIT |
| H15-M2-04 | H15-M2-04-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15_M2_04_APPLICATION_OF_CALCULUS |
| H15-M2-04 | H15-M2-04-CONTINUITY | 함수의 연속 | H15-M2-04-CONTINUITY |
| H15-M2-04 | H15-M2-04-DERIVATIVE | 도함수 | H15-M2-04-DERIVATIVE |
| H15-M2-04 | H15-M2-04-INTEGRAL | 적분 | H15_M2_04_INTEGRAL |
| H15-M2-04 | H15-M2-04-LIMIT | 함수의 극한 | H15_M2_04_LIMIT |
| H15-M2-05 | H15-M2-05-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15_M2_05_APPLICATION_OF_CALCULUS |
| H15-M2-05 | H15-M2-05-CONTINUITY | 함수의 연속 | H15_M2_05_CONTINUITY |
| H15-M2-05 | H15-M2-05-DERIVATIVE | 미분 | H15-M2-05-DERIVATIVE |
| H15-M2-05 | H15-M2-05-INTEGRAL | 적분 | H15_M2_05_INTEGRAL |
| H15-M2-05 | H15-M2-05-LIMIT | 함수의 극한 | H15_M2_05_LIMIT |
| H15-M2-05 | H15-M2-05-TANGENT | 접선의 방정식 | H15-M2-05-TANGENT |
| H15-M2-06 | H15-M2-06-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15-M2-06-APPLICATION_OF_CALCULUS |
| H15-M2-06 | H15-M2-06-CONTINUITY | 함수의 연속 | H15_M2_06_CONTINUITY |
| H15-M2-06 | H15-M2-06-DERIVATIVE | 미분 | H15-M2-06-DERIVATIVE |
| H15-M2-06 | H15-M2-06-DERIVATIVE_APPLICATION | 도함수의 활용 | H15-M2-06-DERIVATIVE_APPLICATION |
| H15-M2-06 | H15-M2-06-INTEGRAL | 적분 | H15_M2_06_INTEGRAL |
| H15-M2-06 | H15-M2-06-LIMIT | 함수의 극한 | H15_M2_06_LIMIT |
| H15-M2-07 | H15-M2-07-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15_M2_07_APPLICATION_OF_CALCULUS |
| H15-M2-07 | H15-M2-07-CONTINUITY | 함수의 연속 | H15_M2_07_CONTINUITY |
| H15-M2-07 | H15-M2-07-DERIVATIVE | 미분 | H15_M2_07_DERIVATIVE |
| H15-M2-07 | H15-M2-07-INDEFINITE_INTEGRAL | 부정적분 | H15_M2_07_INDEFINITE_INTEGRAL |
| H15-M2-07 | H15-M2-07-INTEGRAL | 적분 | H15-M2-07-INTEGRAL |
| H15-M2-07 | H15-M2-07-LIMIT | 함수의 극한 | H15_M2_07_LIMIT |
| H15-M2-08 | H15-M2-08-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15-M2-08-APPLICATION_OF_CALCULUS |
| H15-M2-08 | H15-M2-08-CONTINUITY | 함수의 연속 | H15_M2_08_CONTINUITY |
| H15-M2-08 | H15-M2-08-DEFINITE_INTEGRAL | 정적분 | H15-M2-08-DEFINITE_INTEGRAL |
| H15-M2-08 | H15-M2-08-DERIVATIVE | 미분 | H15_M2_08_DERIVATIVE |
| H15-M2-08 | H15-M2-08-INTEGRAL | 적분 | H15-M2-08-INTEGRAL |
| H15-M2-08 | H15-M2-08-LIMIT | 함수의 극한 | H15_M2_08_LIMIT |
| H15-M2-09 | H15-M2-09-APPLICATION_OF_CALCULUS | 미분·적분의 활용 | H15-M2-09-APPLICATION_OF_CALCULUS |
| H15-M2-09 | H15-M2-09-CONTINUITY | 함수의 연속 | H15_M2_09_CONTINUITY |
| H15-M2-09 | H15-M2-09-DERIVATIVE | 미분 | H15_M2_09_DERIVATIVE |
| H15-M2-09 | H15-M2-09-INTEGRAL | 적분 | H15-M2-09-INTEGRAL |
| H15-M2-09 | H15-M2-09-INTEGRAL_APPLICATION | 적분의 활용 | H15_M2_09_INTEGRAL_APPLICATION |
| H15-M2-09 | H15-M2-09-LIMIT | 함수의 극한 | H15_M2_09_LIMIT |
| H15-PS-01 | H15-PS-01-COMBINATION | 조합 | H15-PS-01-COMBINATION |
| H15-PS-01 | H15-PS-01-COUNTING_APPLICATION | 경우의 수의 활용 | H15-PS-01-COUNTING_APPLICATION |
| H15-PS-01 | H15-PS-01-PERMUTATION | 순열 | H15-PS-01-PERMUTATION |
| H15-PS-02 | H15-PS-02-BINOMIAL_APPLICATION | 이항정리의 활용 | H15_PS_02_BINOMIAL_APPLICATION |
| H15-PS-02 | H15-PS-02-BINOMIAL_BASIC | 이항정리 | H15-PS-02-BINOMIAL_BASIC |
| H15-PS-02 | H15-PS-02-BINOMIAL_COEFFICIENT | 이항계수와 계수비교 | H15_PS_02_BINOMIAL_COEFFICIENT |
| H15-PS-03 | H15-PS-03-CONDITIONAL_PROBABILITY | 조건부확률 | H15-PS-03-CONDITIONAL_PROBABILITY |
| H15-PS-03 | H15-PS-03-PROBABILITY_ADDITION | 확률의 덧셈정리 | H15-PS-03-PROBABILITY_ADDITION |
| H15-PS-03 | H15-PS-03-PROBABILITY_APPLICATION | 확률의 활용 | H15-PS-03-PROBABILITY_APPLICATION |
| H15-PS-03 | H15-PS-03-PROBABILITY_BASIC | 확률의 뜻과 활용 | H15-PS-03-PROBABILITY_BASIC |
| H15-PS-03 | H15-PS-03-PROBABILITY_DISTRIBUTION | 확률분포 | H15_PS_03_PROBABILITY_DISTRIBUTION |
| H15-PS-03 | H15-PS-03-RANDOM_VARIABLE | 확률변수 | H15_PS_03_RANDOM_VARIABLE |
| H15-PS-03 | H15-PS-03-STATISTICAL_ESTIMATION | 통계적 추정 | H15_PS_03_STATISTICAL_ESTIMATION |
| H15-PS-04 | H15-PS-04-CONDITIONAL_BASIC | 조건부확률 | H15_PS_04_CONDITIONAL_BASIC |
| H15-PS-04 | H15-PS-04-CONDITIONAL_PROBABILITY | 조건부확률 | H15-PS-04-CONDITIONAL_PROBABILITY |
| H15-PS-04 | H15-PS-04-INDEPENDENCE | 독립사건과 곱셈정리 | H15_PS_04_INDEPENDENCE |
| H15-PS-04 | H15-PS-04-PROBABILITY_DISTRIBUTION | 확률분포 | H15-PS-04-PROBABILITY_DISTRIBUTION |
| H15-PS-04 | H15-PS-04-RANDOM_VARIABLE | 확률변수 | H15_PS_04_RANDOM_VARIABLE |
| H15-PS-04 | H15-PS-04-STATISTICAL_ESTIMATION | 통계적 추정 | H15_PS_04_STATISTICAL_ESTIMATION |
| H15-PS-04 | H15-PS-04-TOTAL_BAYES | 전확률과 베이즈 | H15_PS_04_TOTAL_BAYES |
| H15-PS-05 | H15-PS-05-BINOMIAL_NORMAL | 이항분포와 정규분포 | H15-PS-05-BINOMIAL_NORMAL |
| H15-PS-05 | H15-PS-05-CONDITIONAL_PROBABILITY | 조건부확률 | H15_PS_05_CONDITIONAL_PROBABILITY |
| H15-PS-05 | H15-PS-05-PROBABILITY_DISTRIBUTION | 확률분포 | H15-PS-05-PROBABILITY_DISTRIBUTION |
| H15-PS-05 | H15-PS-05-RANDOM_VARIABLE | 확률변수와 기댓값 | H15-PS-05-RANDOM_VARIABLE |
| H15-PS-05 | H15-PS-05-STATISTICAL_ESTIMATION | 통계적 추정 | H15_PS_05_STATISTICAL_ESTIMATION |
| H15-PS-06 | H15-PS-06-CONDITIONAL_PROBABILITY | 조건부확률 | H15_PS_06_CONDITIONAL_PROBABILITY |
| H15-PS-06 | H15-PS-06-CONFIDENCE_INTERVAL | 신뢰구간 | H15_PS_06_CONFIDENCE_INTERVAL |
| H15-PS-06 | H15-PS-06-ESTIMATION_APPLICATION | 추정의 활용 | H15-PS-06-ESTIMATION_APPLICATION |
| H15-PS-06 | H15-PS-06-ESTIMATION_BASIC | 통계적 추정 | H15_PS_06_ESTIMATION_BASIC |
| H15-PS-06 | H15-PS-06-PROBABILITY_DISTRIBUTION | 확률분포 | H15-PS-06-PROBABILITY_DISTRIBUTION |
| H15-PS-06 | H15-PS-06-RANDOM_VARIABLE | 확률변수 | H15-PS-06-RANDOM_VARIABLE |
| H15-PS-06 | H15-PS-06-STATISTICAL_ESTIMATION | 통계적 추정 | H15-PS-06-STATISTICAL_ESTIMATION |
| H22-PS-05 | H22-PS-05-BINOMIAL_DISTRIBUTION | 이항분포 | H22-PS-05-BINOMIAL_DISTRIBUTION |
| H22-PS-05 | H22-PS-05-EXPECTATION_VARIANCE | 기댓값과 분산 | H22-PS-05-EXPECTATION_VARIANCE |
| H22-PS-05 | H22-PS-05-NORMAL_DISTRIBUTION | 정규분포 | H22-PS-05-NORMAL_DISTRIBUTION |
| H22-PS-05 | H22-PS-05-RANDOM_VARIABLE | 확률변수와 확률분포 | H22-PS-05-RANDOM_VARIABLE |
| H22-PS-06 | H22-PS-06-MEAN_ESTIMATION | 모평균 추정 | H22-PS-06-MEAN_ESTIMATION |
| H22-PS-06 | H22-PS-06-POPULATION_SAMPLE | 모집단과 표본 | H22-PS-06-POPULATION_SAMPLE |
| H22-PS-06 | H22-PS-06-PROPORTION_ESTIMATION | 모비율 추정 | H22-PS-06-PROPORTION_ESTIMATION |
| H15-PS | H15-PS-STATISTICS_BASIC | 통계 자료의 정리 | H15-PS-STATISTICS_BASIC |
| H15-PS | H15-PS-STATISTICS_DISTRIBUTION | 확률분포와 자료 분석 | H15-PS-STATISTICS_DISTRIBUTION |
| H15-PS | H15-PS-STATISTICS_ESTIMATION | 통계적 추정 | H15_PS_STATISTICS_ESTIMATION |
| H15-SA-01 | H15-SA-01-POLYNOMIAL_BASIC | 다항식의 기본 연산 | H15-SA-01-POLYNOMIAL_BASIC |
| H15-SA-01 | H15-SA-01-POLYNOMIAL_DIVISION | 다항식의 나눗셈 | H15-SA-01-POLYNOMIAL_DIVISION |
| H15-SA-02 | H15-SA-02-IDENTITY | 항등식과 계수비교 | H15-SA-02-IDENTITY |
| H15-SA-02 | H15-SA-02-REMAINDER_FACTOR | 나머지정리와 인수정리 | H15-SA-02-REMAINDER_FACTOR |
| H15-SA-03 | H15-SA-03-COEFFICIENT_COMPARISON | 인수분해와 계수비교 | H15-SA-03-COEFFICIENT_COMPARISON |
| H15-SA-03 | H15-SA-03-COMPLEX_BASIC | 복소수의 뜻과 표현 | H15-SA-03-COMPLEX_BASIC |
| H15-SA-03 | H15-SA-03-COMPLEX_OPERATION | 복소수의 계산 | H15-SA-03-COMPLEX_OPERATION |
| H15-SA-03 | H15-SA-03-COMPLEX_ROOT | 복소수와 이차방정식 | H15_SA_03_COMPLEX_ROOT |
| H15-SA-03 | H15-SA-03-FACTORIZATION | 인수분해 | H15-SA-03-FACTORIZATION |
| H15-SA-03 | H15-SA-03-FACTORIZATION_BASIC | 인수분해 기본 | H15_SA_03_FACTORIZATION_BASIC |
| H15-SA-03 | H15-SA-03-IDENTITY_REMAINDER | 항등식과 나머지정리 | H15-SA-03-IDENTITY_REMAINDER |
| H15-SA-03 | H15-SA-03-POLYNOMIAL_BASIC | 다항식의 연산 | H15-SA-03-POLYNOMIAL_BASIC |
| H15-SA-04 | H15-SA-04-COMPLEX_BASIC | 복소수의 뜻과 표현 | H15-SA-04-COMPLEX_BASIC |
| H15-SA-04 | H15-SA-04-COMPLEX_NUMBER_BASIC | 복소수의 뜻과 표현 | H15_SA_04_COMPLEX_NUMBER_BASIC |
| H15-SA-04 | H15-SA-04-COMPLEX_NUMBER_OPERATION | 복소수의 계산 | H15-SA-04-COMPLEX_NUMBER_OPERATION |
| H15-SA-04 | H15-SA-04-COMPLEX_OPERATION | 복소수의 계산 | H15-SA-04-COMPLEX_OPERATION |
| H15-SA-04 | H15-SA-04-COMPLEX_ROOT | 복소수와 이차방정식 | H15-SA-04-COMPLEX_ROOT |
| H15-SA-04 | H15-SA-04-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H15_SA_04_EQUATION_APPLICATION |
| H15-SA-04 | H15-SA-04-EQUATION_BASIC | 방정식의 풀이 | H15-SA-04-EQUATION_BASIC |
| H15-SA-04 | H15-SA-04-INEQUALITY_BASIC | 부등식의 풀이 | H15_SA_04_INEQUALITY_BASIC |
| H15-SA-05 | H15-SA-05-DISCRIMINANT | 판별식과 근의 조건 | H15-SA-05-DISCRIMINANT |
| H15-SA-05 | H15-SA-05-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H15-SA-05-EQUATION_APPLICATION |
| H15-SA-05 | H15-SA-05-EQUATION_BASIC | 방정식의 풀이 | H15-SA-05-EQUATION_BASIC |
| H15-SA-05 | H15-SA-05-EQUATION_FUNCTION_RELATION | 이차방정식과 이차함수의 관계 | H15-SA-05-EQUATION_FUNCTION_RELATION |
| H15-SA-05 | H15-SA-05-FUNCTION_BASIC | 함수의 뜻과 그래프 | H15_SA_05_FUNCTION_BASIC |
| H15-SA-05 | H15-SA-05-FUNCTION_COMPOSITION | 합성함수 | H15_SA_05_FUNCTION_COMPOSITION |
| H15-SA-05 | H15-SA-05-FUNCTION_INVERSE | 역함수 | H15_SA_05_FUNCTION_INVERSE |
| H15-SA-05 | H15-SA-05-INEQUALITY_BASIC | 부등식의 풀이 | H15-SA-05-INEQUALITY_BASIC |
| H15-SA-05 | H15-SA-05-QUADRATIC_SOLVING | 이차방정식의 풀이 | H15-SA-05-QUADRATIC_SOLVING |
| H15-SA-06 | H15-SA-06-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H15_SA_06_EQUATION_APPLICATION |
| H15-SA-06 | H15-SA-06-EQUATION_BASIC | 방정식의 풀이 | H15-SA-06-EQUATION_BASIC |
| H15-SA-06 | H15-SA-06-INEQUALITY_BASIC | 부등식의 풀이 | H15-SA-06-INEQUALITY_BASIC |
| H15-SA-06 | H15-SA-06-ROOT_COEFFICIENT_RELATION | 근과 계수의 관계 | H15_SA_06_ROOT_COEFFICIENT_RELATION |
| H15-SA-06 | H15-SA-06-ROOT_CONDITION | 근과 계수의 조건 | H15_SA_06_ROOT_CONDITION |
| H15-SA-07 | H15-SA-07-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H15-SA-07-EQUATION_APPLICATION |
| H15-SA-07 | H15-SA-07-EQUATION_BASIC | 방정식의 풀이 | H15-SA-07-EQUATION_BASIC |
| H15-SA-07 | H15-SA-07-HIGHER_EQUATION | 고차방정식의 풀이 | H15-SA-07-HIGHER_EQUATION |
| H15-SA-07 | H15-SA-07-INEQUALITY_BASIC | 부등식의 풀이 | H15_SA_07_INEQUALITY_BASIC |
| H15-SA-07 | H15-SA-07-SUBSTITUTION_SYSTEM | 치환과 연립방정식 | H15-SA-07-SUBSTITUTION_SYSTEM |
| H15-SA-08 | H15-SA-08-ABSOLUTE_INEQUALITY | 절댓값 부등식 | H15-SA-08-ABSOLUTE_INEQUALITY |
| H15-SA-08 | H15-SA-08-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H15_SA_08_EQUATION_APPLICATION |
| H15-SA-08 | H15-SA-08-EQUATION_BASIC | 방정식의 풀이 | H15-SA-08-EQUATION_BASIC |
| H15-SA-08 | H15-SA-08-INEQUALITY_APPLICATION | 부등식의 활용 | H15-SA-08-INEQUALITY_APPLICATION |
| H15-SA-08 | H15-SA-08-INEQUALITY_BASIC | 부등식의 풀이 | H15-SA-08-INEQUALITY_BASIC |
| H15-SA-08 | H15-SA-08-QUADRATIC_INEQUALITY | 이차부등식 | H15-SA-08-QUADRATIC_INEQUALITY |
| H15-SA-08 | H15-SA-08-SYSTEM_INEQUALITY | 연립부등식 | H15-SA-08-SYSTEM_INEQUALITY |
| H15-SA-09 | H15-SA-09-COORDINATE_METRIC | 좌표와 거리 | H15-SA-09-COORDINATE_METRIC |
| H15-SA-09 | H15-SA-09-GEOMETRY_APPLICATION | 도형의 방정식 활용 | H15_SA_09_GEOMETRY_APPLICATION |
| H15-SA-09 | H15-SA-09-GEOMETRY_EQUATION | 도형의 방정식 | H15-SA-09-GEOMETRY_EQUATION |
| H15-SA-09 | H15-SA-09-GEOMETRY_RELATION | 도형의 관계 | H15_SA_09_GEOMETRY_RELATION |
| H15-SA-09 | H15-SA-09-LOCUS_RATIO | 거리 조건과 자취 | H15_SA_09_LOCUS_RATIO |
| H15-SA-09 | H15-SA-09-TRIANGLE_CENTROID_AREA | 삼각형의 좌표와 무게중심 | H15-SA-09-TRIANGLE_CENTROID_AREA |
| H15-SA-10 | H15-SA-10-DISTANCE_ANGLE | 직선 사이의 거리와 각 | H15-SA-10-DISTANCE_ANGLE |
| H15-SA-10 | H15-SA-10-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H15_SA_10_EQUATION_APPLICATION |
| H15-SA-10 | H15-SA-10-EQUATION_BASIC | 방정식의 풀이 | H15-SA-10-EQUATION_BASIC |
| H15-SA-10 | H15-SA-10-INEQUALITY_BASIC | 부등식의 풀이 | H15_SA_10_INEQUALITY_BASIC |
| H15-SA-10 | H15-SA-10-LINE_EQUATION | 직선의 방정식 | H15-SA-10-LINE_EQUATION |
| H15-SA-10 | H15-SA-10-PARALLEL_PERPENDICULAR | 두 직선의 평행과 수직 | H15-SA-10-PARALLEL_PERPENDICULAR |
| H15-SA-11 | H15-SA-11-CIRCLE_EQUATION | 원의 방정식 | H15-SA-11-CIRCLE_EQUATION |
| H15-SA-11 | H15-SA-11-DISTANCE_RATIO_LOCUS | 원과 거리 조건 | H15_SA_11_DISTANCE_RATIO_LOCUS |
| H15-SA-11 | H15-SA-11-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H15_SA_11_EQUATION_APPLICATION |
| H15-SA-11 | H15-SA-11-EQUATION_BASIC | 방정식의 풀이 | H15-SA-11-EQUATION_BASIC |
| H15-SA-11 | H15-SA-11-INEQUALITY_BASIC | 부등식의 풀이 | H15_SA_11_INEQUALITY_BASIC |
| H15-SA-11 | H15-SA-11-INTERSECTION | 원과 직선·원의 교점 | H15-SA-11-INTERSECTION |
| H15-SA-11 | H15-SA-11-TANGENT | 원과 접선 | H15-SA-11-TANGENT |
| H15-SA-12 | H15-SA-12-COMPOSITE_TRANSFORMATION | 합성 변환 | H15-SA-12-COMPOSITE_TRANSFORMATION |
| H15-SA-12 | H15-SA-12-CORE | 도형의 이동 핵심 개념 | H15_SA_12_CORE |
| H15-SA-12 | H15-SA-12-REFLECTION | 대칭이동 | H15_SA_12_REFLECTION |
| H15-SA-12 | H15-SA-12-TRANSLATION | 평행이동 | H15_SA_12_TRANSLATION |
| H15-SA-13 | H15-SA-13-QUADRATIC_APPLICATION | 이차함수의 활용 | H15-SA-13-QUADRATIC_APPLICATION |
| H15-SA-13 | H15-SA-13-QUADRATIC_GRAPH | 이차함수의 그래프 | H15-SA-13-QUADRATIC_GRAPH |
| H15-SB-01 | H15-SB-01-SET_BASIC | 집합의 뜻과 표현 | H15-SB-01-SET_BASIC |
| H15-SB-01 | H15-SB-01-SET_COUNT | 집합의 원소의 개수 | H15-SB-01-SET_COUNT |
| H15-SB-01 | H15-SB-01-SET_OPERATION | 집합의 연산 | H15-SB-01-SET_OPERATION |
| H15-SB-02 | H15-SB-02-NECESSARY_SUFFICIENT | 필요조건과 충분조건 | H15-SB-02-NECESSARY_SUFFICIENT |
| H15-SB-02 | H15-SB-02-PROOF | 증명과 절대부등식 | H15-SB-02-PROOF |
| H15-SB-02 | H15-SB-02-PROPOSITION_BASIC | 명제와 진리집합 | H15-SB-02-PROPOSITION_BASIC |
| H15-SB-03 | H15-SB-03-COMPOSITE_FUNCTION | 합성함수 | H15-SB-03-COMPOSITE_FUNCTION |
| H15-SB-03 | H15-SB-03-FUNCTION_RELATION | 함수의 뜻과 대응 | H15-SB-03-FUNCTION_RELATION |
| H15-SB-03 | H15-SB-03-INVERSE_FUNCTION | 역함수 | H15-SB-03-INVERSE_FUNCTION |
| H15-SB-04 | H15-SB-04-RATIONAL_APPLICATION | 유리함수의 활용 | H15-SB-04-RATIONAL_APPLICATION |
| H15-SB-04 | H15-SB-04-RATIONAL_BASIC | 유리함수의 뜻과 계산 | H15-SB-04-RATIONAL_BASIC |
| H15-SB-04 | H15-SB-04-RATIONAL_GRAPH | 유리함수의 그래프 | H15-SB-04-RATIONAL_GRAPH |
| H15-SB-05 | H15-SB-05-IRRATIONAL_BASIC | 무리함수의 뜻과 계산 | H15-SB-05-IRRATIONAL_BASIC |
| H15-SB-05 | H15-SB-05-IRRATIONAL_GRAPH | 무리함수의 그래프 | H15-SB-05-IRRATIONAL_GRAPH |
| H15-SB-05 | H15-SB-05-IRRATIONAL_INVERSE | 무리함수와 역함수 | H15-SB-05-IRRATIONAL_INVERSE |
| H15-SB-06 | H15-SB-06-COUNTING_APPLICATION | 경우의 수의 활용 | H15-SB-06-COUNTING_APPLICATION |
| H15-SB-06 | H15-SB-06-COUNTING_PRINCIPLE | 경우의 수의 기본 원리 | H15-SB-06-COUNTING_PRINCIPLE |
| H15-SB-07 | H15-SB-07-CIRCULAR_PERMUTATION | 원순열 | H15_SB_07_CIRCULAR_PERMUTATION |
| H15-SB-07 | H15-SB-07-PERMUTATION_BASIC | 순열 | H15-SB-07-PERMUTATION_BASIC |
| H15-SB-07 | H15-SB-07-PERMUTATION_RESTRICTED | 조건이 있는 순열 | H15_SB_07_PERMUTATION_RESTRICTED |
| H15-SB-08 | H15-SB-08-COMBINATION_APPLICATION | 조합의 활용 | H15-SB-08-COMBINATION_APPLICATION |
| H15-SB-08 | H15-SB-08-COMBINATION_BASIC | 조합 | H15-SB-08-COMBINATION_BASIC |
| H15-SB-08 | H15-SB-08-COMBINATION_REPETITION | 중복조합 | H15_SB_08_COMBINATION_REPETITION |
| H21-M1-01 | H21-M1-01-FUNCTION_BASIC | 함수의 뜻과 그래프 | H21-M1-01-FUNCTION_BASIC |
| H21-M1-01 | H21-M1-01-FUNCTION_COMPOSITION | 합성함수 | H21_M1_01_FUNCTION_COMPOSITION |
| H21-M1-01 | H21-M1-01-FUNCTION_INVERSE | 역함수 | H21_M1_01_FUNCTION_INVERSE |
| H21-M1-02 | H21-M1-02-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H21-M1-02-TRIGONOMETRIC_BASIC |
| H21-M1-02 | H21-M1-02-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H21_M1_02_TRIGONOMETRIC_EQUATION |
| H21-M1-02 | H21-M1-02-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H21_M1_02_TRIGONOMETRIC_GRAPH |
| H22-A-01 | H22-A-01-CORE | 지수와 로그 핵심 개념 | H22-A-01-CORE |
| H22-A-01 | H22-A-01-EXPONENT_LOG | 지수와 로그 | H22-A-01-EXPONENT_LOG |
| H22-A-01 | H22-A-01-EXPONENTIAL_FUNCTION | 지수함수 | H22-A-01-EXPONENTIAL_FUNCTION |
| H22-A-01 | H22-A-01-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22_A_01_FUNCTION_BASIC |
| H22-A-01 | H22-A-01-FUNCTION_COMPOSITION | 합성함수 | H22_A_01_FUNCTION_COMPOSITION |
| H22-A-01 | H22-A-01-FUNCTION_INVERSE | 역함수 | H22_A_01_FUNCTION_INVERSE |
| H22-A-01 | H22-A-01-LOGARITHMIC_FUNCTION | 로그함수 | H22-A-01-LOGARITHMIC_FUNCTION |
| H22-A-01 | H22-A-01-TRIGONOMETRIC_FUNCTION | 삼각함수 | H22_A_01_TRIGONOMETRIC_FUNCTION |
| H22-A-02 | H22-A-02-EXPONENT_LOG | 지수와 로그 | H22-A-02-EXPONENT_LOG |
| H22-A-02 | H22-A-02-EXPONENTIAL_FUNCTION | 지수함수 | H22-A-02-EXPONENTIAL_FUNCTION |
| H22-A-02 | H22-A-02-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-A-02-FUNCTION_BASIC |
| H22-A-02 | H22-A-02-FUNCTION_COMPOSITION | 합성함수 | H22_A_02_FUNCTION_COMPOSITION |
| H22-A-02 | H22-A-02-FUNCTION_INVERSE | 역함수 | H22_A_02_FUNCTION_INVERSE |
| H22-A-02 | H22-A-02-LOGARITHMIC_FUNCTION | 로그함수 | H22_A_02_LOGARITHMIC_FUNCTION |
| H22-A-02 | H22-A-02-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H22_A_02_TRIGONOMETRIC_BASIC |
| H22-A-02 | H22-A-02-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H22_A_02_TRIGONOMETRIC_EQUATION |
| H22-A-02 | H22-A-02-TRIGONOMETRIC_FUNCTION | 삼각함수 | H22_A_02_TRIGONOMETRIC_FUNCTION |
| H22-A-02 | H22-A-02-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H22_A_02_TRIGONOMETRIC_GRAPH |
| H22-A-03-01 | H22-A-03-01-CORE | 일반각과 호도법 핵심 개념 | H22-A-03-01-CORE |
| H22-A-03-02 | H22-A-03-02-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H22-A-03-02-TRIGONOMETRIC_BASIC |
| H22-A-03-02 | H22-A-03-02-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H22_A_03_02_TRIGONOMETRIC_EQUATION |
| H22-A-03-02 | H22-A-03-02-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H22_A_03_02_TRIGONOMETRIC_GRAPH |
| H22-A-03-03 | H22-A-03-03-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H22-A-03-03-TRIGONOMETRIC_BASIC |
| H22-A-03-03 | H22-A-03-03-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H22_A_03_03_TRIGONOMETRIC_EQUATION |
| H22-A-03-03 | H22-A-03-03-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H22-A-03-03-TRIGONOMETRIC_GRAPH |
| H22-A-03 | H22-A-03-EXPONENT_LOG | 지수와 로그 | H22-A-03-EXPONENT_LOG |
| H22-A-03 | H22-A-03-EXPONENTIAL_FUNCTION | 지수함수 | H22-A-03-EXPONENTIAL_FUNCTION |
| H22-A-03 | H22-A-03-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-A-03-FUNCTION_BASIC |
| H22-A-03 | H22-A-03-FUNCTION_COMPOSITION | 합성함수 | H22_A_03_FUNCTION_COMPOSITION |
| H22-A-03 | H22-A-03-FUNCTION_INVERSE | 역함수 | H22_A_03_FUNCTION_INVERSE |
| H22-A-03 | H22-A-03-LOGARITHMIC_FUNCTION | 로그함수 | H22-A-03-LOGARITHMIC_FUNCTION |
| H22-A-03 | H22-A-03-TRIGONOMETRIC_FUNCTION | 삼각함수 | H22_A_03_TRIGONOMETRIC_FUNCTION |
| H22-A-04 | H22-A-04-EXPONENT_LOG | 지수와 로그 | H22_A_04_EXPONENT_LOG |
| H22-A-04 | H22-A-04-EXPONENTIAL_FUNCTION | 지수함수 | H22-A-04-EXPONENTIAL_FUNCTION |
| H22-A-04 | H22-A-04-LOGARITHMIC_FUNCTION | 로그함수 | H22_A_04_LOGARITHMIC_FUNCTION |
| H22-A-04 | H22-A-04-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H22-A-04-TRIGONOMETRIC_BASIC |
| H22-A-04 | H22-A-04-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H22_A_04_TRIGONOMETRIC_EQUATION |
| H22-A-04 | H22-A-04-TRIGONOMETRIC_FUNCTION | 삼각함수 | H22-A-04-TRIGONOMETRIC_FUNCTION |
| H22-A-04 | H22-A-04-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H22_A_04_TRIGONOMETRIC_GRAPH |
| H22-A-05 | H22-A-05-CORE | 사인법칙과 코사인법칙 핵심 개념 | H22-A-05-CORE |
| H22-A-05 | H22-A-05-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22_A_05_EQUATION_APPLICATION |
| H22-A-05 | H22-A-05-EQUATION_BASIC | 방정식의 풀이 | H22_A_05_EQUATION_BASIC |
| H22-A-05 | H22-A-05-INEQUALITY_BASIC | 부등식의 풀이 | H22_A_05_INEQUALITY_BASIC |
| H22-A-05 | H22-A-05-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H22-A-05-TRIGONOMETRIC_BASIC |
| H22-A-05 | H22-A-05-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H22_A_05_TRIGONOMETRIC_EQUATION |
| H22-A-05 | H22-A-05-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H22_A_05_TRIGONOMETRIC_GRAPH |
| H22-A-06 | H22-A-06-SEQUENCE_APPLICATION | 수열의 활용 | H22_A_06_SEQUENCE_APPLICATION |
| H22-A-06 | H22-A-06-SEQUENCE_BASIC | 수열의 기본 | H22-A-06-SEQUENCE_BASIC |
| H22-A-06 | H22-A-06-SEQUENCE_SUM | 수열의 합 | H22_A_06_SEQUENCE_SUM |
| H22-A-07 | H22-A-07-SEQUENCE_APPLICATION | 수열의 활용 | H22_A_07_SEQUENCE_APPLICATION |
| H22-A-07 | H22-A-07-SEQUENCE_BASIC | 수열의 기본 | H22-A-07-SEQUENCE_BASIC |
| H22-A-07 | H22-A-07-SEQUENCE_SUM | 수열의 합 | H22-A-07-SEQUENCE_SUM |
| H22-A-08 | H22-A-08-CORE | 수학적 귀납법 핵심 개념 | H22-A-08-CORE |
| H22-A-09 | H22-A-09-MATRIX_APPLICATION | 행렬의 활용 | H22_A_09_MATRIX_APPLICATION |
| H22-A-09 | H22-A-09-MATRIX_BASIC | 행렬의 뜻과 표현 | H22-A-09-MATRIX_BASIC |
| H22-A-09 | H22-A-09-MATRIX_OPERATION | 행렬의 연산 | H22_A_09_MATRIX_OPERATION |
| H22-C-01 | H22-C-01-CORE | 지수의 뜻과 성질 핵심 개념 | H22-C-01-CORE |
| H22-C-01 | H22-C-01-FACTORIZATION | 인수분해 | H22-C-01-FACTORIZATION |
| H22-C-01 | H22-C-01-IDENTITY_REMAINDER | 항등식과 나머지정리 | H22-C-01-IDENTITY_REMAINDER |
| H22-C-01 | H22-C-01-POLYNOMIAL_BASIC | 다항식의 연산 | H22-C-01-POLYNOMIAL_BASIC |
| H22-C-02 | H22-C-02-CORE | 항등식과 나머지 정리 핵심 개념 | H22-C-02-CORE |
| H22-C-03 | H22-C-03-FACTORIZATION | 인수분해 | H22-C-03-FACTORIZATION |
| H22-C-03 | H22-C-03-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-C-03-FUNCTION_BASIC |
| H22-C-03 | H22-C-03-FUNCTION_COMPOSITION | 합성함수 | H22_C_03_FUNCTION_COMPOSITION |
| H22-C-03 | H22-C-03-FUNCTION_INVERSE | 역함수 | H22_C_03_FUNCTION_INVERSE |
| H22-C-03 | H22-C-03-IDENTITY_REMAINDER | 항등식과 나머지정리 | H22_C_03_IDENTITY_REMAINDER |
| H22-C-03 | H22-C-03-POLYNOMIAL_BASIC | 다항식의 연산 | H22-C-03-POLYNOMIAL_BASIC |
| H22-C-04 | H22-C-04-COMPLEX_BASIC | 복소수의 뜻과 표현 | H22-C-04-COMPLEX_BASIC |
| H22-C-04 | H22-C-04-COMPLEX_OPERATION | 복소수의 계산 | H22-C-04-COMPLEX_OPERATION |
| H22-C-04 | H22-C-04-COMPLEX_ROOT | 복소수와 이차방정식 | H22-C-04-COMPLEX_ROOT |
| H22-C-04 | H22-C-04-CORE | 로그의 뜻 핵심 개념 | H22_C_04_CORE |
| H22-C-05 | H22-C-05-CORE | 로그의 성질 핵심 개념 | H22-C-05-CORE |
| H22-C-05 | H22-C-05-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22-C-05-EQUATION_APPLICATION |
| H22-C-05 | H22-C-05-EQUATION_BASIC | 방정식의 풀이 | H22-C-05-EQUATION_BASIC |
| H22-C-05 | H22-C-05-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-C-05-FUNCTION_BASIC |
| H22-C-05 | H22-C-05-FUNCTION_COMPOSITION | 합성함수 | H22_C_05_FUNCTION_COMPOSITION |
| H22-C-05 | H22-C-05-FUNCTION_INVERSE | 역함수 | H22_C_05_FUNCTION_INVERSE |
| H22-C-05 | H22-C-05-INEQUALITY_BASIC | 부등식의 풀이 | H22-C-05-INEQUALITY_BASIC |
| H22-C-05 | H22-C-05-QUADRATIC_EQUATION | 이차방정식 | H22-C-05-QUADRATIC_EQUATION |
| H22-C-05 | H22-C-05-QUADRATIC_FUNCTION_APPLICATION | 이차함수의 활용 | H22-C-05-QUADRATIC_FUNCTION_APPLICATION |
| H22-C-05 | H22-C-05-QUADRATIC_FUNCTION_GRAPH | 이차함수의 그래프 | H22-C-05-QUADRATIC_FUNCTION_GRAPH |
| H22-C-06 | H22-C-06-EQUATION | 여러 가지 방정식 | H22-C-06-EQUATION |
| H22-C-06 | H22-C-06-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22-C-06-EQUATION_APPLICATION |
| H22-C-06 | H22-C-06-EQUATION_BASIC | 방정식의 풀이 | H22-C-06-EQUATION_BASIC |
| H22-C-06 | H22-C-06-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-C-06-FUNCTION_BASIC |
| H22-C-06 | H22-C-06-FUNCTION_COMPOSITION | 합성함수 | H22_C_06_FUNCTION_COMPOSITION |
| H22-C-06 | H22-C-06-FUNCTION_INVERSE | 역함수 | H22_C_06_FUNCTION_INVERSE |
| H22-C-06 | H22-C-06-HIGHER_EQUATION | 여러 가지 방정식 | H22-C-06-HIGHER_EQUATION |
| H22-C-06 | H22-C-06-HIGHER_INEQUALITY | 여러 가지 부등식 | H22-C-06-HIGHER_INEQUALITY |
| H22-C-06 | H22-C-06-INEQUALITY | 여러 가지 부등식 | H22-C-06-INEQUALITY |
| H22-C-06 | H22-C-06-INEQUALITY_BASIC | 부등식의 풀이 | H22_C_06_INEQUALITY_BASIC |
| H22-C-06 | H22-C-06-SYSTEM | 연립방정식과 연립부등식 | H22-C-06-SYSTEM |
| H22-C-06 | H22-C-06-SYSTEM_OF_EQUATIONS | 연립방정식 | H22-C-06-SYSTEM_OF_EQUATIONS |
| H22-C-07 | H22-C-07-CORE | 합의 법칙과 곱의 법칙 핵심 개념 | H22-C-07-CORE |
| H22-C-07 | H22-C-07-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22-C-07-EQUATION_APPLICATION |
| H22-C-07 | H22-C-07-EQUATION_BASIC | 방정식의 풀이 | H22-C-07-EQUATION_BASIC |
| H22-C-07 | H22-C-07-INEQUALITY_BASIC | 부등식의 풀이 | H22_C_07_INEQUALITY_BASIC |
| H22-C-08 | H22-C-08-COMBINATION | 조합 | H22-C-08-COMBINATION |
| H22-C-08 | H22-C-08-CORE | 순열과 조합 핵심 개념 | H22-C-08-CORE |
| H22-C-08 | H22-C-08-COUNTING_PRINCIPLE | 경우의 수 | H22-C-08-COUNTING_PRINCIPLE |
| H22-C-08 | H22-C-08-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22-C-08-EQUATION_APPLICATION |
| H22-C-08 | H22-C-08-EQUATION_BASIC | 방정식의 풀이 | H22_C_08_EQUATION_BASIC |
| H22-C-08 | H22-C-08-INEQUALITY_BASIC | 부등식의 풀이 | H22-C-08-INEQUALITY_BASIC |
| H22-C-08 | H22-C-08-PERMUTATION | 순열 | H22-C-08-PERMUTATION |
| H22-C-09 | H22-C-09-CORE | 행렬과 그 연산 핵심 개념 | H22-C-09-CORE |
| H22-C-09 | H22-C-09-MATRIX_APPLICATION | 행렬의 활용 | H22_C_09_MATRIX_APPLICATION |
| H22-C-09 | H22-C-09-MATRIX_BASIC | 행렬의 뜻과 표현 | H22_C_09_MATRIX_BASIC |
| H22-C-09 | H22-C-09-MATRIX_OPERATION | 행렬의 연산 | H22_C_09_MATRIX_OPERATION |
| H22-C-09 | H22-C-09-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H22-C-09-TRIGONOMETRIC_BASIC |
| H22-C-09 | H22-C-09-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H22_C_09_TRIGONOMETRIC_EQUATION |
| H22-C-09 | H22-C-09-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H22_C_09_TRIGONOMETRIC_GRAPH |
| H22-C-10 | H22-C-10-MATRIX_APPLICATION | 행렬의 활용 | H22_C_10_MATRIX_APPLICATION |
| H22-C-10 | H22-C-10-MATRIX_BASIC | 행렬의 뜻과 표현 | H22-C-10-MATRIX_BASIC |
| H22-C-10 | H22-C-10-MATRIX_OPERATION | 행렬의 연산 | H22_C_10_MATRIX_OPERATION |
| H22-C-10 | H22-C-10-TRIGONOMETRIC_BASIC | 삼각함수의 기본 | H22-C-10-TRIGONOMETRIC_BASIC |
| H22-C-10 | H22-C-10-TRIGONOMETRIC_EQUATION | 삼각방정식과 부등식 | H22_C_10_TRIGONOMETRIC_EQUATION |
| H22-C-10 | H22-C-10-TRIGONOMETRIC_GRAPH | 삼각함수의 그래프 | H22-C-10-TRIGONOMETRIC_GRAPH |
| H22-C-11 | H22-C-11-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22_C_11_EQUATION_APPLICATION |
| H22-C-11 | H22-C-11-EQUATION_BASIC | 방정식의 풀이 | H22-C-11-EQUATION_BASIC |
| H22-C-11 | H22-C-11-INEQUALITY_BASIC | 부등식의 풀이 | H22-C-11-INEQUALITY_BASIC |
| H22-C2-01 | H22-C2-01-COORDINATE_METRIC | 평면좌표와 거리 | H22-C2-01-COORDINATE_METRIC |
| H22-C2-01 | H22-C2-01-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22_C2_01_EQUATION_APPLICATION |
| H22-C2-01 | H22-C2-01-EQUATION_BASIC | 방정식의 풀이 | H22_C2_01_EQUATION_BASIC |
| H22-C2-01 | H22-C2-01-GEOMETRY_APPLICATION | 도형의 방정식 활용 | H22_C2_01_GEOMETRY_APPLICATION |
| H22-C2-01 | H22-C2-01-GEOMETRY_EQUATION | 도형의 방정식 | H22-C2-01-GEOMETRY_EQUATION |
| H22-C2-01 | H22-C2-01-GEOMETRY_RELATION | 도형의 관계 | H22_C2_01_GEOMETRY_RELATION |
| H22-C2-01 | H22-C2-01-INEQUALITY_BASIC | 부등식의 풀이 | H22_C2_01_INEQUALITY_BASIC |
| H22-C2-01 | H22-C2-01-LOCUS | 평면좌표의 자취 | H22_C2_01_LOCUS |
| H22-C2-02 | H22-C2-02-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22_C2_02_EQUATION_APPLICATION |
| H22-C2-02 | H22-C2-02-EQUATION_BASIC | 방정식의 풀이 | H22-C2-02-EQUATION_BASIC |
| H22-C2-02 | H22-C2-02-INEQUALITY_BASIC | 부등식의 풀이 | H22_C2_02_INEQUALITY_BASIC |
| H22-C2-02 | H22-C2-02-LINE_EQUATION | 직선의 방정식 | H22-C2-02-LINE_EQUATION |
| H22-C2-02 | H22-C2-02-RELATION | 두 직선의 관계 | H22-C2-02-RELATION |
| H22-C2-03 | H22-C2-03-CIRCLE_EQUATION | 원의 방정식 | H22-C2-03-CIRCLE_EQUATION |
| H22-C2-03 | H22-C2-03-EQUATION_APPLICATION | 방정식과 부등식의 활용 | H22_C2_03_EQUATION_APPLICATION |
| H22-C2-03 | H22-C2-03-EQUATION_BASIC | 방정식의 풀이 | H22_C2_03_EQUATION_BASIC |
| H22-C2-03 | H22-C2-03-INEQUALITY_BASIC | 부등식의 풀이 | H22_C2_03_INEQUALITY_BASIC |
| H22-C2-03 | H22-C2-03-INTERSECTION | 원과 직선·원의 관계 | H22_C2_03_INTERSECTION |
| H22-C2-03 | H22-C2-03-TANGENT | 원과 접선 | H22-C2-03-TANGENT |
| H22-C2-04 | H22-C2-04-CORE | 도형의 이동 핵심 개념 | H22-C2-04-CORE |
| H22-C2-05 | H22-C2-05-CORE | 집합 핵심 개념 | H22-C2-05-CORE |
| H22-C2-06 | H22-C2-06-CORE | 명제 핵심 개념 | H22-C2-06-CORE |
| H22-C2-07 | H22-C2-07-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-C2-07-FUNCTION_BASIC |
| H22-C2-07 | H22-C2-07-FUNCTION_COMPOSITION | 합성함수 | H22-C2-07-FUNCTION_COMPOSITION |
| H22-C2-07 | H22-C2-07-FUNCTION_INVERSE | 역함수 | H22-C2-07-FUNCTION_INVERSE |
| H22-C2-08 | H22-C2-08-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-C2-08-FUNCTION_BASIC |
| H22-C2-08 | H22-C2-08-FUNCTION_COMPOSITION | 합성함수 | H22_C2_08_FUNCTION_COMPOSITION |
| H22-C2-08 | H22-C2-08-FUNCTION_INVERSE | 역함수 | H22_C2_08_FUNCTION_INVERSE |
| H22-C2-09 | H22-C2-09-FUNCTION_BASIC | 함수의 뜻과 그래프 | H22-C2-09-FUNCTION_BASIC |
| H22-C2-09 | H22-C2-09-FUNCTION_COMPOSITION | 합성함수 | H22_C2_09_FUNCTION_COMPOSITION |
| H22-C2-09 | H22-C2-09-FUNCTION_INVERSE | 역함수 | H22_C2_09_FUNCTION_INVERSE |
| H22-GE-01 | H22-GE-01-CORE | 이차곡선 핵심 개념 | H22-GE-01-CORE |
| H22-GE-02 | H22-GE-02-CORE | 이차곡선의 접선 핵심 개념 | H22-GE-02-CORE |
| H22-GE-03 | H22-GE-03-CORE | 공간도형 핵심 개념 | H22-GE-03-CORE |
| H22-GE-04 | H22-GE-04-CORE | 공간좌표 핵심 개념 | H22-GE-04-CORE |
| H22-GE-05 | H22-GE-05-VECTOR_BASIC | 벡터의 뜻과 연산 | H22-GE-05-VECTOR_BASIC |
| H22-GE-05 | H22-GE-05-VECTOR_COMPONENT | 벡터의 성분 | H22_GE_05_VECTOR_COMPONENT |
| H22-GE-05 | H22-GE-05-VECTOR_DOT | 벡터의 내적 | H22_GE_05_VECTOR_DOT |
| H22-GE-06 | H22-GE-06-VECTOR_BASIC | 벡터의 뜻과 연산 | H22-GE-06-VECTOR_BASIC |
| H22-GE-06 | H22-GE-06-VECTOR_COMPONENT | 벡터의 성분 | H22_GE_06_VECTOR_COMPONENT |
| H22-GE-06 | H22-GE-06-VECTOR_DOT | 벡터의 내적 | H22_GE_06_VECTOR_DOT |
| H22-GE-07 | H22-GE-07-VECTOR_BASIC | 벡터의 뜻과 연산 | H22-GE-07-VECTOR_BASIC |
| H22-GE-07 | H22-GE-07-VECTOR_COMPONENT | 벡터의 성분 | H22_GE_07_VECTOR_COMPONENT |
| H22-GE-07 | H22-GE-07-VECTOR_DOT | 벡터의 내적 | H22_GE_07_VECTOR_DOT |
| H22-GE-08 | H22-GE-08-CORE | 도형의 방정식 핵심 개념 | H22-GE-08-CORE |
| H22-PS-01 | H22-PS-01-CORE | 순열과 조합 핵심 개념 | H22-PS-01-CORE |
| H22-PS-02 | H22-PS-02-CORE | 이항정리 핵심 개념 | H22-PS-02-CORE |
| H22-PS-03 | H22-PS-03-PROBABILITY_APPLICATION | 확률의 활용 | H22-PS-03-PROBABILITY_APPLICATION |
| H22-PS-03 | H22-PS-03-PROBABILITY_BASIC | 확률의 뜻과 계산 | H22-PS-03-PROBABILITY_BASIC |
| H22-PS-03 | H22-PS-03-PROBABILITY_DISTRIBUTION | 확률분포 | H22_PS_03_PROBABILITY_DISTRIBUTION |
| H22-PS-04 | H22-PS-04-CONDITIONAL_PROBABILITY | 조건부확률의 계산과 활용 | H22-PS-04-CONDITIONAL_PROBABILITY |
| HH15-SA-01 | HH15-SA-01-FACTORIZATION | 인수분해 | HH15-SA-01-FACTORIZATION |
| HH15-SA-01 | HH15-SA-01-IDENTITY_REMAINDER | 항등식과 나머지정리 | HH15-SA-01-IDENTITY_REMAINDER |
| HH15-SA-01 | HH15-SA-01-POLYNOMIAL_BASIC | 다항식의 연산 | HH15-SA-01-POLYNOMIAL_BASIC |
| HH15-SA-02 | HH15-SA-02-CORE | 항등식과 나머지정리 핵심 개념 | HH15-SA-02-CORE |
| HH15-SA-03 | HH15-SA-03-FACTORIZATION | 인수분해 | HH15-SA-03-FACTORIZATION |
| HH15-SA-03 | HH15-SA-03-IDENTITY_REMAINDER | 항등식과 나머지정리 | HH15_SA_03_IDENTITY_REMAINDER |
| HH15-SA-03 | HH15-SA-03-POLYNOMIAL_BASIC | 다항식의 연산 | HH15_SA_03_POLYNOMIAL_BASIC |
| HH22-C-02 | HH22-C-02-CORE | 지수법칙 핵심 개념 | HH22-C-02-CORE |
| M1-2-GEOM-SOLID-01 | M1-2-GEOM-SOLID-01-CORE | 다면체 핵심 개념 | M1-2-GEOM-SOLID-01-CORE |
| M1-2-GEOM-SOLID-02 | M1-2-GEOM-SOLID-02-CORE | 정다면체의 면, 모서리, 꼭짓점의 개수 핵심 개념 | M1-2-GEOM-SOLID-02-CORE |
| M1-2-GEOM-SOLID-03 | M1-2-GEOM-SOLID-03-CORE | 회전체 핵심 개념 | M1-2-GEOM-SOLID-03-CORE |
| M1-2-GEOM-SOLID-04 | M1-2-GEOM-SOLID-04-GEOMETRY_APPLICATION | 도형의 방정식 활용 | M1_2_GEOM_SOLID_04_GEOMETRY_APPLICATION |
| M1-2-GEOM-SOLID-04 | M1-2-GEOM-SOLID-04-GEOMETRY_EQUATION | 도형의 방정식 | M1-2-GEOM-SOLID-04-GEOMETRY_EQUATION |
| M1-2-GEOM-SOLID-04 | M1-2-GEOM-SOLID-04-GEOMETRY_RELATION | 도형의 관계 | M1_2_GEOM_SOLID_04_GEOMETRY_RELATION |
| M1-2-GEOM-SOLID-05 | M1-2-GEOM-SOLID-05-CORE | 일부분을 잘라 낸 기둥의 겉넓이와 부피 핵심 개념 | M1-2-GEOM-SOLID-05-CORE |
| M1-2-GEOM-SOLID-05 | M1-2-GEOM-SOLID-05-GEOMETRY_APPLICATION | 도형의 방정식 활용 | M1_2_GEOM_SOLID_05_GEOMETRY_APPLICATION |
| M1-2-GEOM-SOLID-05 | M1-2-GEOM-SOLID-05-GEOMETRY_EQUATION | 도형의 방정식 | M1_2_GEOM_SOLID_05_GEOMETRY_EQUATION |
| M1-2-GEOM-SOLID-05 | M1-2-GEOM-SOLID-05-GEOMETRY_RELATION | 도형의 관계 | M1_2_GEOM_SOLID_05_GEOMETRY_RELATION |
| M1-2-GEOM-SOLID-06 | M1-2-GEOM-SOLID-06-CORE | 각뿔의 부피 핵심 개념 | M1-2-GEOM-SOLID-06-CORE |
| M1-2-GEOM-SOLID-06 | M1-2-GEOM-SOLID-06-GEOMETRY_APPLICATION | 도형의 방정식 활용 | M1-2-GEOM-SOLID-06-GEOMETRY_APPLICATION |
| M1-2-GEOM-SOLID-06 | M1-2-GEOM-SOLID-06-GEOMETRY_EQUATION | 도형의 방정식 | M1-2-GEOM-SOLID-06-GEOMETRY_EQUATION |
| M1-2-GEOM-SOLID-06 | M1-2-GEOM-SOLID-06-GEOMETRY_RELATION | 도형의 관계 | M1_2_GEOM_SOLID_06_GEOMETRY_RELATION |
| M1-2-GEOM-SOLID-07 | M1-2-GEOM-SOLID-07-CORE | 구의 겉넓이 핵심 개념 | M1-2-GEOM-SOLID-07-CORE |
| M1-2-STAT-01 | M1-2-STAT-01-CORE | 줄기와 잎 그림의 이해 핵심 개념 | M1_2_STAT_01_CORE |
| M1-2-STAT-02 | M1-2-STAT-02-CORE | 도수분포표의 이해 핵심 개념 | M1_2_STAT_02_CORE |
| M1-2-STAT-03 | M1-2-STAT-03-CORE | 히스토그램의 직사각형의 넓이 핵심 개념 | M1-2-STAT-03-CORE |
| M1-2-STAT-04 | M1-2-STAT-04-CORE | 도수분포다각형의 넓이 핵심 개념 | M1_2_STAT_04_CORE |
| M1-2-STAT-05 | M1-2-STAT-05-CORE | 도수의 총합이 다른 두 자료의 상대도수 핵심 개념 | M1-2-STAT-05-CORE |
| M3-01-04 | M3-01-04-CORE | 근호를 포함한 식의 계산 핵심 개념 | M3_01_04_CORE |
| STAT-01 | STAT-01-CORE | 경우의 수 핵심 개념 | STAT-01-CORE |
| STAT-02 | STAT-02-CORE | 순열과 조합 핵심 개념 | STAT-02-CORE |
| UNCLASSIFIED-MIDDLE2 | UNCLASSIFIED-MIDDLE2-DERIVATIVE_APPLICATION | 미분의 활용 | UNCLASSIFIED_MIDDLE2_DERIVATIVE_APPLICATION |
| UNCLASSIFIED-MIDDLE2 | UNCLASSIFIED-MIDDLE2-DERIVATIVE_BASIC | 미분의 기본 | UNCLASSIFIED_MIDDLE2_DERIVATIVE_BASIC |

## 2026-08-22 운영 gap 반영 (이력: 최종 예외 종료 전)

초기 운영 gap 검토분을 실제 문항 검토로 갱신한 현재 세부단원 스냅샷(`9d6f9b13ac88be1063735ab374bf41aede2d6e9e0e45a646c5a50bb50f11c3c6`)에서 새로 등록할 정식 master 키는 없다.

- `RRAW-숫자의나눗셈-CORE` 1개만 정식 master에 편입하지 않고 예외 report로 유지한다.
- 기존 `함수-FUNCTION_BASIC` 1건은 `H22-A-02-FUNCTION_BASIC`으로 canonicalize했다.
- 상세 근거와 문항 위치는 `archive/_generated/intelligence/phase3/complete-subunit-classification/archive-complete-subunit-master-gap-v1.json`에 기록한다.

## 2026-08-22 실제 문항 검토 후 갱신 (이력: 최종 예외 종료 전)

예외 문항 196건을 원문·정답·해설 기준으로 재검토한 결과, 195건을 현행 정식 세부단원 키로 승격했다. 고2 지수·로그·삼각함수 문항은 H22-A 체계로, 중2 대표문제 부록은 문항 구간별 M2-05~M2-08 체계로 정규화했다. 고1 이차함수 활용 문항은 활성 마스터인 `M3-04-QUADRATIC_FUNCTION_APPLICATION`으로 연결했다.

- 승격: 195건 / 31개 운영 JS
- 잔여 예외: 1건 (`RRAW-숫자의나눗셈-CORE`, 유형 파일 25번)
- 정식 master 추가: 없음 (기존 활성 키로 모두 대응)
- 검토표: `archive/_generated/intelligence/phase3/complete-subunit-classification/archive-complete-subunit-exception-review-v1.json`
- 적용·보호필드 검사: `archive/_generated/intelligence/phase3/complete-subunit-classification/archive-complete-subunit-exception-apply-v1.json`

## 2026-08-22 최종 예외 종료

보류했던 유형 파일 25번을 문항 본문·해설의 `x^{10}=(x-1)Q(x)+R` 전개에 따라 `H15-SA-02-REMAINDER_FACTOR`로 승격했다. 이로써 누적 검토 196건이 모두 정식 세부단원으로 연결됐고, 정식 master 신규 등록은 필요하지 않다.

- 최종 분류 스냅샷: `adc418d0dfe41ac2c775d245643499bf51ff39a445740df0022c54b72c16e9cd`
- 최종 적용: 누적 196건, 잔여 예외 0건
- master gap: formal 0건, raw/unmapped 0건 (`action: closed`)
- question identity: `e30d41608477e39761fb1fcc919819605387014beb9a2b2e6e8f8dbbddbe88b7` (10,576건 고유; legacy qKey 충돌 0건)
- 최종 검토·적용·QA 보고서는 동일 phase3 디렉터리의 `archive-complete-subunit-exception-review-v1.json`, `archive-complete-subunit-exception-apply-v1.json`, `archive-complete-subunit-operational-qa-v1.json`을 기준으로 한다.


## ROOT/R1-approved 2015 수학I 세부단원 등록 (2026-10-09)

아래 네 개 자식 키는 승인된 개념 정의만 등록한다. 이 표는 다른 시험지의 문항별 L1/L2 판정을 승인하지 않는다.
- R1 graph authority: archive/analysis/h2-intake-batch01-20261009/24_강남여고_1학기_중간_고2_대수/R1.meta-subunit-authority.r1_10.20261009.rev2.json SHA-256 49e2b3e3f28ced970c0b19e244c3b7ce75b8fd1d58ecf7e47354ea62ddb13a7c
- R1 application authority: archive/analysis/h2-intake-batch01-20261009/24_강남여고_1학기_중간_고2_대수/R1.meta-subunit-authority.application-children.rev1.json SHA-256 a96fa514519c5dd48ae25de1e7f55bf89baf93ad7411db94726f7ddab4713e21

| standardUnitKey | subUnitKey | subUnit | conceptClusterKey |
|---|---|---|---|
| H15-M1-03 | H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION | 지수함수의 활용 | EXPONENTIAL_FUNCTION_APPLICATION |
| H15-M1-03 | H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH | 지수함수의 그래프 | EXPONENTIAL_FUNCTION_GRAPH |
| H15-M1-04 | H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION | 로그함수의 활용 | LOGARITHMIC_FUNCTION_APPLICATION |
| H15-M1-04 | H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH | 로그함수의 그래프 | LOGARITHMIC_FUNCTION_GRAPH |
