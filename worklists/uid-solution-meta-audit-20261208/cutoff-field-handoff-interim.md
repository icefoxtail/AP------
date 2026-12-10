# AP Math 필드 수정 인계 범위

기준 감사 커밋은 0bc5db707dd5650818c90972c7e0845ea7b34600. 운영 브랜치 재대조는 [main 75b29ef5](https://github.com/icefoxtail/AP------/commit/75b29ef5ca28080373eee5b975dfe432993747f1)에서 확인했고, 실제 학생 사이트 배포는 이 확인의 범위가 아니다.

| 구분 | UID×대상 축 | 처리 |
|---|---:|---|
| 최신 main에서 동일 오류 재현 | 22 | 정확한 해당 분류 필드만 수정 후보로 유지 |
| 교재 함수 탐색 경로, 최신 main에서 해결 | 19 | 해당 ID와 축만 수정 큐에서 제외 |
| cutoff의 현재 오류 후보, 최신 main에서 별도 재현 미완료 | 205 | 바로 수정하지 않고 최신 실물·선택값 먼저 확인 |
| 저장 메타만 승인 전 정정 | 15 | 활성 필터 오류와 별도 |
| 선택 개선 | 29 | 필수 수정 제외 |
| 근거 보류 | 38 | 원문·선택 화면 등 필요한 근거 확보 전 제외 |

- 별도 545개 UID 메타 비교에서 기존 판정을 뒤집을 관련 저장 변경은 확인되지 않았다. 이 비교는 추가 결함 545건을 뜻하지 않는다. 그중 명시 ID로 인계 표본과 교차 결속한 기록은 23개이며 각각 기존 분류를 유지한다.
- 앞선 원격 병합·대조로 이미 해결된 기록 213개는 해당 기존 ID만 제외했다. 같은 문항의 다른 축이나 개별 증상은 자동 종결하지 않았다.
- 표시 판본 재승인·재결속 부채 96개 UID는 별도다. 낡은 승인이나 단순 상태 변화만으로 활성화하지 않는다.
- 개별 행뿐 아니라 적용 역할·근거와 판정의 범위를 보존했다. 같은 UID와 같은 축에 서로 다른 지적이 있을 수 있으므로 표는 항목별 합계로 전체 문항 수를 뜻하지 않는다.
- 최초 전수 감사의 미해결 건수, 글로벌 원장 상태, 운영 데이터는 변경하지 않았다. 이 표는 검증된 최근 자료의 인계 후보 범위만 나타낸다.


**Interim audit planning only.** This does not authorize editing, merging or deploying any item. See `cutoff-field-handoff-interim-queue.jsonl`, `cutoff-field-handoff-excluded-fields.jsonl`, `cutoff-field-handoff-exact-current-22.jsonl` and `cutoff-field-handoff-rebind-only.jsonl`.
