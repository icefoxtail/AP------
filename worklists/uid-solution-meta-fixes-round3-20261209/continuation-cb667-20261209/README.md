# 확정 지적 수리 재개

- 최신 감사 스냅샷: `750f615f96217302711cb10e81f085eaa66a6acc`, 723묶음.
- 운영 반영·신규 수정·메타 대기·보류 집계: `../publications/cb667-session.json`.
- 작업 대상은 findingId+UID/member 단위로 재구성한다. 기존 수정 UID의 다른 지적은 남겨 둔다.
- `reconcile-published-findings.py --repo <main checkout> --audit-dir <감사 스냅샷 경로> --output <로컬 큐 경로>`로 기존 원장을 대조한다. 발문이나 수학을 재검수하는 도구가 아니다.
- 감사 경로에는 동일 커밋의 findings, confirmations, supplemental 디렉터리가 필요하다. 다른 커밋을 쓰면 --audit-commit과 --audit-batches를 함께 지정한다.
- source 수리와 정본 등록은 구분한다. source를 고쳤어도 canonical 영수증 전에는 관련 메타 finding을 닫지 않는다.
- 로컬 공식 writer의 첫 9 UID pass는 완료했으며 원격 출판은 별도로 대조 중이다. main 자동 compiler 커밋 c2bca64a는 해당 9 UID 정본 적용을 포함하지 않는다.
- 완료 묶음은 즉시 원격 저장·PR·main 병합·변경 Blob 대조한다. 현재 풀은 메인 포함 4개다.
