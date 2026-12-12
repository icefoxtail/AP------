# Codex 인계: 22개정 대수 지수·로그 기출 분리

기준 main `7cfe9ffbbdf9a2ae7268a31fba89d264d44c12d7`. 이 브랜치는 설계·분류만 포함한다. 운영 반영·병합·배포·로그인 브라우저 테스트는 하지 않았다.

| UID 분류표 | 고유 행 수 |
| --- | ---: |
| [native-2022-original-roster.tsv](native-2022-original-roster.tsv) | 44 |
| [similar-roster.tsv](similar-roster.tsv) | 332 |
| [typebook-roster.tsv](typebook-roster.tsv) | 158 |
| [historical-original-projection-check.tsv](historical-original-projection-check.tsv) | 79 |
| [adjacent-and-untagged-roster.tsv](adjacent-and-untagged-roster.tsv) | 47 |
| 합계 | 660 |

660은 합집합의 고유 UID 수다. 일괄 이동 수 또는 실제 노출 수가 아니다. 2026 기출의 기존 EXPONENT_LOG 및 CORE 40행은 지수 22·로그 17·삼각함수 1. 원본 표의 인접 4개, 타부모·미분류, 2023~25 출처, 교과서 alias 등은 각 행의 상태를 사용해 같은 배포 범위인 것처럼 섞지 않는다. 실제 2022 대수 학생 노출 적격이 확인되는 UID만 학생용 풀에 포함한다. Native 원본 이후 유사/유형/교과서 반영은 제품 경로에 맞게 필요한 범위만 적용한다. 2015 전용은 변경하지 않는다.

## 분류 정책
삼각함수·호도법이 핵심이면 삼각함수 > 로그가 필요하면 로그(BOTH 포함) > 지수만 필요하면 지수. 단순히 기호가 등장하지는 기준으로 삼지 않는다. 지수함수·로그함수의 그래프, 단조성, 감쇠 모델 같은 함수 성질이 핵심이면 별도 함수 단원 유지(단, 삼각함수도 필요하면 삼각함수 우선). 기존 전체 선택은 유지하고 명백한 잘못된 단원 노출만 교정한다.

## 적용 순서
1. 최신 origin/main에서 새 작업 후보를 만들고, 원장 UID와 source locator 및 현행 분류를 대조한다. SHA가 달라졌다고 전량 재검하지 말고 바뀐 해당 문항·필드만 확인한다. 2015 원시험 표기와 2022 재사용 노출을 분리한다. 교과서 `H22-AL-01`은 공식 chapter alias이며 기출 배포에 끌어오지 않고 필요한 경우에만 별도 소비 매핑한다. 생성 공식 소비 인덱스 검사 1,536행 중 대상 0이지만 별도 미등록/비활성 원천까지 0이라고 가정하지 않는다.
2. `H22-A-01` 유지. 정본에 새 키 `H22-A-01-EXPONENT`, `H22-A-01-LOGARITHM` 추가. 구 `H22-A-01-EXPONENT_LOG` 및 CORE 호환과 기존 전체 선택 유지. `archive/data/meta-os/subunit-group-rules.json` 원천에서 지수/로그 구역을 연결하고 정식 build-subunit-groups 생성 경로를 사용한다. 파생 JSON만 손으로 고치지 않는다.
3. `archive/data/basic-scope-parent-links.json` 및 `archive/data/meta-foundation/crosswalks/rpm-primary-v1.0/high2-math1-algebra.json`의 2022 정확한 부모 경로를 확인해 지수 RPM 067~072, 로그 073~078을 연결한다. 이는 도우미 근거이지 UID 전수 탐색이나 BOTH·삼각 우선 판단을 대체하지 않는다. PT/TPL, RPM ID, UID, 4슬롯과 승인 자격을 불필요하게 바꾸지 않는다. 승인·정본 변경은 공식 등록/생성 경로로 한다.
4. Workspace 트리(`archive/archive2-unit-tree.js`)와 독립 단원별 기출(`archive/unit-past-exams-core.js`, `archive/unit-past-exams.js`)이 동일한 적격 UID를 공급하는지 실제 Chrome에서 확인한다. 검색 → 기출만 선택 → 문제지 저장 → 재열람·인쇄까지 검증한다. 기존 2015와 지수함수/로그함수 경로, 검색→선택의 집합 차이, 기존 4슬롯 연속성도 확인한다.

## 필수 회귀 표본
- 26 강남여고 1중 1·2·10·11·24번 지수, 3·6·12·13·23번 로그. 3번의 단순 음의 지수 계산은 로그 분류를 바꾸지 않는다.
- 26 효천고 기출 2번 BOTH → 로그, 기출 4번 및 유사5 4번은 호도법 → 삼각함수. 기출 4번의 이미 있는 Unified 예외는 정식 경로가 확인되기 전 없애지 않는다.
- 25 효천고 기출 8번과 유사1·3·4 8번: 지수·로그 계산에 더해 특수각 삼각함수값도 필요 → 삼각함수. 역사적 학생 노출 여부는 별도다.
- 26 금당고 14번: 로그 없이 10의 거듭제곱 비교 → 지수. 효천고 기출 9번: 지수함수 감쇠 → 기존 함수 단원 경계.
- 출력 기준: 지수에서 로그·삼각 필요 0, 로그에서 삼각 필요 0, 두 좁은 목록 교집합 0, 대상에서 미이동한 정당한 항목은 기존 전체 선택 유지, 단원 변경에 따른 정답·그림·4슬롯 회귀 0.
