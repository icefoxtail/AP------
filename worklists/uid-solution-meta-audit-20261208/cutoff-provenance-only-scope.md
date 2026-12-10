# 기존 카탈로그 1,949 UID: 지문·출처/승인 증빙 범위

기준 ecbaaaee1fbb17086f0cdf4ffefbe9a6e176dcf8 → 컷오프 0bc5db707dd5650818c90972c7e0845ea7b34600 → 관측 main c22b6347aebef328f9518aaedebe6126cfb5e965. 세 카탈로그 raw Git blob 852f8d2485f53a6033e54315935e4a9e1d09af00, 9aae14ae19984431441e70393f4999d74710beb6, 132d602e3a9f3cdbbef073c6ba69e8bf025e1010 각각 해시 일치. 잔여 2,482 중 semantic 533과 두 번 세지 않는 1,949만 포함.

## 변경 및 공식 소비자에서의 관측
- 81열을 UID·파일·ordinal 결속 후 비교했다. 바뀐 필드는 rawQuestionHash 1,949, sourceFingerprint 1,263, metadataAssignmentEvidence 859, assignmentFingerprint 177, metaBinding 34, canonicalAssignmentReasons와 sourceStatus 각 27뿐이다(중복). 859개 중첩 증빙에서 바뀐 키는 오직 sourceFingerprint였다. 강좌·대단원·소단원·PT·TPL·교육과정·난이도·투영 상태/객체·유형 힌트 등 다른 카탈로그 열은 모두 불변. cutoff→관측 main은 1,949 UID의 81열 모두 동일.
- 정확 Git 원본 JS 1,396 blob을 공식 source reader로 읽고 세 버전에서 1,949 UID별 rawQuestionHash(전체 파싱 객체), sourceFingerprint(발문·보기·정답·해설·P image), assignmentFingerprint(발문·보기·P image)를 다시 계산. 세 값 총 17,541/17,541 일치. rawQuestionHash는 JS 파일 전체 SHA가 아니다. raw-only 686개를 포함해 지문 변경 자체는 내용 적합 또는 승인 증빙이 아니다.
- pinned 문제은행 DIRECT/VERIFIED를 공식 query로 필터 14,148개씩 다시 실행. 단원·선택 PT/TPL·정본 L1–L4·RPM·난도·교차개념 등 변화 0. 무필터 전체 DIRECT 1→1→1, VERIFIED 0→0→0. 공식 통합 단원 분류, 일반 사용 자격·기록 난도 자격 및 facet 유형값/승인·대기 상태에도 변화 0. facet의 보조 binding 속성만 33개 text→빈 값. 이 속성과 실제 필터/승인 상태를 혼동하지 않는다.
- 화면 표시용 투영 270개에 객체 변화가 없다. 그 중 assignmentFingerprint도 달라진 6개는 CONTENT_BOUND_SOURCE_REVISED였다. 네 건은 승인 메타 지문과 최신 text-v1 재결속 일치, 한 건은 현재 assignment 지문과 승인 지문 동일, 효천고 대수 Q6은 baseline assignment 앵커에 등록된 format 개정 기록과 최신 text-v1 일치.

## 실제 신뢰 경계와 다음 조치
- sourceFingerprint는 문항 복원·캐시 재사용·추천 후보의 실제 신뢰 경계다. Archive2Source.restore는 현재 원본 문항 지문·UID를 대조하고, Archive2WorkspaceCompose는 저장된 문항 재사용 전 정확 원본 JS·지문·UID를 재검증한다. 1,263개의 과거 지문 후보는 동일 UID라도 거절될 수 있고, 최신 원본으로 다시 복원하는 것이 맞다. 각 버전 원본과 현재 기록 해시는 일치하므로 그 자체로 고칠 데이터는 없다.
- 공식 BASIC/ADVANCED 및 Clinic 추천 findRecommendationRecord는 sourceStatus VERIFIED를 요구한다. Clinic은 후보가 sourceFingerprint를 지니면 값도 다시 비교한다. 26개 VERIFIED→HOLD 및 한 개 HOLD→VERIFIED의 엄격 경로 선행조건은 실제 변했다. 다만 27개 전부 raw 행의 canonical curriculum/course/L1–L4와 embedded assignmentEvidence가 양쪽 모두 없으므로 엄격 최종 선택 27개가 바뀌었다는 뜻은 아니다. 7개 binding-only는 HOLD 유지. 34개를 별도 진단 TSV에 기록했다.
- 목록/검색/일반 복원에는 지문 변경만으로 수정 과제를 열지 않는다. 26개를 strict 승인/Clinic 흐름에 다시 써야 할 때에만 현재 exact 판본과 승인 범위를 확인한 뒤 공식 재결속 또는 새 정확 판본의 승인 증빙을 발급한다. HOLD·출처 지문 대조를 우회하거나 현재 힌트를 승인으로 올리지 않는다. HOLD→VERIFIED 한 건도 별도 정본 배정 없이는 승인으로 세지 않는다. 7개 binding-only 및 859개 중첩 증빙 변경에는 일괄 수정 불필요. 기존 P/S/A 지적은 원래 ID에 남긴다.

범위는 카탈로그 변경, source hash, 공식 raw-record 소비자 재현이다. 전체 엄격 정본 입력 번들 비교는 baseline/main exact manifest blob 부재로 하지 않았다. 문항 수학·해설·접근성·정본 승인 완결 또는 운영 배포 PASS가 아니다.
