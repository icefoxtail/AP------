# ARCHIVE_OMR_NEXT_PLAN

## 1. 현재 상태

archive engine, mixed engine, check OMR, QR OMR, exam blueprint/assignment route가 존재한다.

## 2. 최종 목표

시험 배정, OMR 제출, 오답 출력, 리포트 연결을 안전하게 유지한다.

## 3. 절대 금지/보류

- 학생 시험지 직접 열기 금지
- 레거시 OMR의 확정 제출은 잠근다. 실점수 OMR의 1회 수정·철회는 채점 계약을 따른다.
- archive 원본 path 학생 노출 금지

## 4. Phase 구조

1. 학생 포털 OMR에서 이전 응시 조회와 한 번의 제출 확정을 유지한다. 기존 QR 주소는 학생 포털로 연결한다.
2. MIXED mapping 검수
3. wrong print/clinic print 검수
4. material OMR과 일반 OMR 정책 분리 문서화

## 5. 작업 후 업데이트 문서

`ARCHIVE_OMR_DOMAIN.md`, `CURRENT_API_FLOW_MAP.md`, `CURRENT_REGRESSION_RISK_MAP.md`

