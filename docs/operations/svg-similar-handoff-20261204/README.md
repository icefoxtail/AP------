# AP Math 유사 시험지 SVG 재개 인계 — 2026-12-04

[미병합 128건 작업 목록](remaining-uid-roles.json)을 먼저 읽는다. 행의 식별자는 `questionUid + figureRole`이며 `sourcePath`와 `ordinal`은 현행 JS를 찾는 데 쓴다. `planPath`는 초회 장부의 저장소 경로다. 로컬 재렌더 판본의 SHA는 `latestRerenderPlanSha256`에서 확인한다.

## 확인된 진행 상태

- 초회 591건은 통과·병합 372건, 실패 217건, 최초 판본 보류 2건이다. 후속 수리·지정 변경 91건을 합쳐 591건 중 463건을 병합했다. 별도 승인 #4319의 해설 2건을 포함한 누적은 465건이다. [#4319](https://github.com/icefoxtail/AP------/pull/4319) · [#4326](https://github.com/icefoxtail/AP------/pull/4326) · [#4329](https://github.com/icefoxtail/AP------/pull/4329) · [#4330](https://github.com/icefoxtail/AP------/pull/4330)
- [#4331](https://github.com/icefoxtail/AP------/pull/4331)은 `f31a07ecd0610719b9c52a1e134fad30e2a60321`에 병합됐다. 당시 19개 UID·역할의 원격 확인을 모두 마쳤다. 해설 플랜 6개의 JSON 내용이 검수 판본과 일치했다.
- 작업 목록 확인 시각은 2026-12-04 13:46 KST이고 당시 `main`은 `9ef9b2713d278e89dedbbf5252d96c355ec77abd`였다. 인계 브랜치를 만들 때 `main`은 `7fd9dcddfe7c5838ed4529a4a300a10311c10dae`였다. 두 커밋 사이 대상 유사 시험지 JS와 그림 자산 경로의 변경은 없었다. [두 시점 비교](https://github.com/icefoxtail/AP------/compare/9ef9b2713d278e89dedbbf5252d96c355ec77abd...7fd9dcddfe7c5838ed4529a4a300a10311c10dae)

| 다음 확인 | 문제 | 해설 | 합계 |
| --- | ---: | ---: | ---: |
| 플랜 후속 검토 | 31 | 63 | 94 |
| 최근 재렌더 실패 | 6 | 24 | 30 |
| 학생 시험 화면 검수 | 2 | 0 | 2 |
| 학생용 언어 검사 | 0 | 1 | 1 |
| 문제 그림 게시 검사 | 1 | 0 | 1 |
| 합계 | 40 | 88 | 128 |

## 등록과 Pages

- [#4331 자동 등록 47260393959](https://github.com/icefoxtail/AP------/actions/runs/47260393959/job/144798758825)는 `studentIndexes`에서 `SVG_ACCESSIBILITY_KOREAN_REQUIRED`로 실패했다. 대상은 25년 왕운중 중2 2학기 중간 유사 24번 **해설**이다. 원격 SVG에서 제목은 수식만, 설명은 한국어임을 확인했다. 해당 자산의 도입은 #4331 이전이며 이번 미병합 128건의 범위 밖이다. [문제의 SVG](https://github.com/icefoxtail/AP------/blob/9ef9b2713d278e89dedbbf5252d96c355ec77abd/archive/assets/images/25_%EC%99%95%EC%9A%B4%EC%A4%91_2%ED%95%99%EA%B8%B0_%EC%A4%91%EA%B0%84_%EC%A4%912_%EC%9C%A0%EC%82%AC/q24-solution.svg) · [도입 커밋](https://github.com/icefoxtail/AP------/commit/860eda00fa4f37ca73fc2b72a47bb735b2812b03)
- [Pages 47264464257](https://github.com/icefoxtail/AP------/actions/runs/47264464257)는 `REGISTRATION_REQUIRED`를 기록하고 배포 작업을 건너뛰었다. 당시 마지막 실제 배포는 [47175930349](https://github.com/icefoxtail/AP------/actions/runs/47175930349)였다. 브랜치 인계 준비 중 [후속 자동 등록 47269719511](https://github.com/icefoxtail/AP------/actions/runs/47269719511)이 실행 중인 것을 확인했다. 재개할 때 이 실행의 종결 원인과 다음 Pages 실제 배포를 확인한다.

## 실행 순서

1. 최신 `main`에서 대상의 UID·그림 역할·`text-v1`을 대조한다. 이미 게시된 자산과 공식 렌더·검수 결과는 해당 판본의 근거를 재사용한다. 이 브랜치에는 작업 장부와 인계 문서가 있다. 원시 로그·캡처·로컬 재렌더 산출물은 이전 작업 환경에 있고, 그 자료에 접근할 수 없으면 기존 결과의 확인 범위를 정확히 적는다.
2. 25년 왕운중 중2 9번 문제는 390px에서 삼각형 두 패널의 점 이름과 대응 표식이 작았다. 24년 신흥중 중3 16번 문제는 1440px와 390px 모두 실제 대체 텍스트가 예상과 달랐다. 23년 신흥중 중2 20번 해설은 SVG 설명이 `SVG_ACCESSIBILITY_DESCRIPTION_NOT_SUBSTANTIVE`에 걸렸다. 21년 왕의중 중3 20번 문제는 SVG 설명과 학생 화면 대체 텍스트의 작업용 문구가 `CLEAR_SOLUTION_CLUE`에 걸렸다. 각 문항의 현행 발문과 풀이를 확인하고 해당 역할의 실패를 수리한다.
3. 최근 재렌더 실패 30건 중 19건은 `LAYOUT_INVENTORY_INCOMPLETE`다. 대표 실패에서 라벨 배치 수정 효과를 확인하고 같은 오류로 확대한다. 플랜 후속 검토 94건에는 라벨 배치 53건과 구형 스키마 26건이 있다. 바꾼 판본에 공식 lint·렌더·언어 검사와 해당 역할의 실물 검수를 실행한다. 문제 그림은 주어진 조건과 정답 노출 여부를 확인한다.
4. 새 배치 전에 작업 호스트 CPU와 계정 한도를 확인한다. 이전 Windows 렌더는 공유 mutex `APMathSvgSchool06Named1201`와 단일 슬롯을 사용했다. 새 출고 시 작업 범위의 게시 검사와 등록기 상태를 확인한 뒤 `main` 원격 확인, 등록, Pages 실제 배포 및 남은 건수를 갱신한다.

[SVG 운영 규칙](../../agents/visual-svg.md) · [엔진 AUTHOR_GUIDE](../../../archive/tools/geometry-equation/production/AUTHOR_GUIDE.md)
