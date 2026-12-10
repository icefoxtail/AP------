# 컷오프 잔여: 기존 UID의 선택 카탈로그 행 변화

범위: 0bc5db707dd5650818c90972c7e0845ea7b34600. 비교 기준 ecbaaaee1fbb17086f0cdf4ffefbe9a6e176dcf8; 관측 main c22b6347aebef328f9518aaedebe6126cfb5e965. 세 카탈로그 Git blob을 다시 SHA-1 검증한 후 같은 UID의 값을 복호화했다: 기준 852f8d2485f53a6033e54315935e4a9e1d09af00, cutoff 9aae14ae19984431441e70393f4999d74710beb6, 관측 main 132d602e3a9f3cdbbef073c6ba69e8bf025e1010. 학생 배포·등록 완료는 이 결과에 포함되지 않는다.

## 중복 없이 계산한 범위

| 기존 UID, cutoff catalog changed | UID |
|---|---:|
| 전체 선택 카탈로그 변화 | 2,664 |
| UID 저장 메타 검수와 겹침 | 172 |
| 위 172 안의 정확한 특례 경로 재현 (추가 합산하지 않음) | 14 |
| 저장 메타 밖 별도 raw-source 10건 (기확인 active template 5, 그림 크기 5) | 10 |
| 위 메타·별도 특례 이후 | 2,482 |
| 그중 fingerprint 및 출처·승인 증빙명만 변경, 운영 의미 확인으로 집계 금지 | 1,949 |
| 그중 projection·hint·taxonomy 의미/consumer 확인 범위 | 533 |

545 UID 저장 메타 행은 기존 172 및 신규 373으로 이 표의 분모와 섞지 않는다. 178 compact는 독립된 4-slot 범위로, 기존 카탈로그 변경과 UID 7개만 겹친다. Compact 등록/비등록 또는 제안/런타임 일치 판정은 카탈로그 메타 경로를 판정하지 않는다. 기존 카탈로그 2,664개 중 cutoff 정확한 P/그림/S/A 집중 영수증의 UID 합집합은 2,506개다 (P 744, art 813, S 1,370, A 270, 중복 합산 금지). 그 합집합에 545/178/별도 특례의 교집합을 결합하면 2,644/2,664에 적어도 한 다른 축의 기록이 있다. 이 수치는 동일 축의 의미 검수 완료가 아니다. 533 중 513은 다른 축에 이미 영수증이 있어 해당 발문/해설/답을 다시 감사하지 말고 증거를 재사용한다. 나머지 20은 모두 아래 동일 단원 hint 변화다.

## 실제 통합 단원 검색 소비자 재현

공식 archive2-unified-units.js: baseline c036703b… / cutoff 및 관측 main 0ff4ce5c…; 의존 모듈은 동 세 시점에 동일(archive2-core 46ef2c23…, unit-past-exams-core 2a22613e…, archive2-canonical 84052eea…, mixer f3051211…, middle-toc 4dfdc509…). exact catalog row 및 해당 버전의 classifier로 533개 비교하고, cutoff 단일 필드를 원래 값으로 되돌리는 대조도 시행했다. 눈으로 분류를 확인할 별도 비교이며, 자동 의미 PASS 판정이나 전체 페이지·라이브 배포 검증이 아니다.

- 533개 중 통합 표시/묶기 단원이 실제로 달라진 것은 21개. 그 중 교재 20개는 동일한 PT_DOMAIN_RANGE_SURJECTIVITY를 유지했는데 `metaHintUnit`만 H22-C2-07(함수) → H22-C2-09(무리함수)로 이동했다. 모두 공식 분류 결과의 reason이 `meta-hint-unit`이고, cutoff에서 해당 hint 값만 복원하면 함수 단원으로 돌아간다. 관측 main에서도 같은 결과다. 여기서 projection 상태가 CORE_APPROVAL_MISSING이고 canonical 유형 선택은 비어 있는 것은 이 **별도 단원 묶기 효과**를 상쇄하지 않는다.
- 정확 cutoff 원문 및 필요한 보기를 모두 확인했다. **20개 중 19개는 무리함수가 아닌 일반 함수의 정의역·치역·공역 결정이나 원소 확인이라 실질 분류 불일치 후보**다. 백발백중 18개: P42–45 Q2/7/8/9(이차식·절댓값 유한 치역), P46–49 Q19/20/21(약수 개수로 정의한 치역), P58–61 Q17–20(제시 보기 모두 근호 없는 함수, 공역 적합성), Q25–28(유한집합 치역과 중복 출력), P62–65 Q44–46(일차함수의 공역 구간). 미래엔 함수와그래프 대단원 Q1(제곱의 나머지로 정의한 치역)이 19번째다. **미래엔 유리함수와무리함수 중단원 Q4는 오히려 무리함수가 맞다**: 두 근호함수의 그래프 및 정의역·치역을 직접 묻는다. PT 전체에 H22-C2-07을 일괄 강제하면 이 한 건을 다시 오분류한다. 독립 검수/현행 SHA 재확인 후 특정 UID 또는 근거가 있는 교재 chapter/source 우선규칙을 보완하고 표준 PT/문항 텍스트는 유지할 일이다.
- 다른 한 개는 19 연향중 중2 1학기 기말 20번, UID d49f4def…, 정확 JS 66ba3bd7…. reviewed parent 삭제 때문에 `일차함수` → `연립일차방정식`. 두 일차방정식 직선의 공통 해를 각각 대입해 a,b를 구하므로 현 카테고리는 방어 가능하다. 필수 결함으로 올리지 말고 필요 시 공식 중단원 판정 기준과 대조한다.
- 나머지 512개에서 이 classifier의 단원 이동은 없었다. 이는 PT·상세투영·난이도·하위 메뉴까지 변화가 없다는 뜻이 아니다. 52개 reviewedMiddleParentKey 소실 중 51개가 동일 대단원으로 남았으나 중단원 drill-down 차이는 별도다.

## 다음 검수 우선순위 (서로 겹침)

1. **확정된 소비자 노출/검수 후보부터**: 교재 19 UID를 독립 재검하고 최신 관측 main에서 등록/배포와 구별해 현행 단원 선택을 재현. 기존 raw-only active template 5건은 별도 기록과 ID를 승계하며 이 19개와 합쳐 같은 결함으로 취급하지 않는다.
2. **투영 사유 397개 / 투영 관련 총 502 UID**: 393개가 새 FINGERPRINT_MISMATCH(기존 정상 상세 투영 96, 이전부터 unavailable 297); 별도로 새 활성 상세투영 2개와 다른 실패 사유로 바뀐 2개. `metaProjection` 객체 변화 자체는 197개이며, 사유 필드와 겹친다. 96개는 전부 행 소비자 상태가 DISPLAY_ONLY_SOURCE_BOUND→UNAVAILABLE이라, sourceFingerprint/assignmentFingerprint와 실제 빌더 바인딩 선행 검사를 읽어 의도대로 닫힌 것인지, 유효한 출처 변경 후 재결속이 누락됐는지, 그리고 실제로 어떤 detail surface만 사라졌는지 나눈다. 두 성공 전환은 코스·부모·승인 권한과 공식 consumer 상세 타입/선택을 별도 확인. 기존 14 특례는 재판정 대신 원 근거를 연결한다. `defaultSelectable=true` 단독으로 상세 유형이 활성이라는 판정 금지.
3. **taxonomy 계열 91 UID**: `reviewedMiddleParentKey` 52개 및 `L1–L4/courseKey/curriculumKey` 38개(모두 canonical 값이 빈 문자열로 이동), `legacySubUnitKey` 4개, `courseFamilies` 3개, 표시 `subUnit` 2개, 충돌 8개(별도 projection/conflict 계열, 중복 가능). 전체 단원 변화 여부에 의존하지 말고 중단원 메뉴·부모 그룹·정확 하위단원 및 문제은행 공식 query에서 비교한다. `legacySubUnitKey` 4개는 순열/조합 2, 복소수/복소수 계산 1, 방정식/부등식 1. 추정 표시인 unverified taxonomy만 달라졌는지 canonical filter에도 변화가 있는지 분리한다.
4. **hint 계열 159 UID**: 위 20 외 `metaHintL3` 130, `metaHintCurriculum` 129, `metaHintStatus` 130은 겹친다. 변경분에서 L3는 모두 소실, 교육과정은 127 소실/2 추가다. source/row-binding을 대조하여 L3·교육과정 힌트 소실을 유형 오분류로 바꾸지 말고, 실제 이용 UI가 해당 표시를 소비하는 곳만 확인한다. UID 메타/특례 범위 밖에서 selected PT/TPL 또는 PT/TPL 힌트 자체가 바뀐 행은 발견되지 않았다.
5. **증빙/해시만 달라진 1,949개**: 필요한 경우 해시 생성/바인딩 검증만 수행하며, 본문을 다시 검수하거나 UI 결함 수로 세지 않는다. 특히 sourceStatus·metaBinding·assignmentEvidence는 최초 적용 게이트의 근거가 될 수 있으므로 검증 과정에서 보존하되, 다른 메타·투영 필드 변화가 없는 행을 활성 오분류라고 단정하지 않는다.

원격 증빙: `cutoff-residual-catalog-consumer-review-queue.tsv`, `cutoff-residual-catalog-browse-replay.jsonl`.
