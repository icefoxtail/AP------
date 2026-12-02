# EXAM_FOLLOWUP / SOURCE_BALANCED 설계 후보

기준 원본 blob cad7d27c6452b6bff29e162e8a96cd885b30d789 / 신규 JS blob 7cb9869289e47b1853d27b7c9053f5c56c5ebfba

|Q|변형축|분류 후보|난도 원본→신규|결정 단계|
|---|---|---|---|---|
|1|두 원 그림→한 원 공통 호|CONFIRMATION|2→2|36+72=108|
|2|호 길이 동등→비례|CONFIRMATION|3→3|60×(1+6/4)=150|
|3|주어진 원·목표 원 교환|CONFIRMATION|4→4|(180−100)+(180−75)=185|
|4|중심각→원주각합 입력|CONFIRMATION|4→4|424−360=64|
|5|접선 각 역산|CONFIRMATION|3→3|(180+48)/2=114|
|6|외각 입력 역전|CONFIRMATION|3→3|(2×104−56)/2=76|
|7|접기 큰 호 각 목표|CONFIRMATION|5→5|(360−120)/2=120|
|8|교각과 호 길이 목표 교환|CONFIRMATION|5→5|(10−6)×360/30/2=24|
|9|평행이동 불변성 진술|CONFIRMATION|2→2|편차=(x+c)−(m+c)=x−m|
|10|최빈값·중앙값 조건 교환|CONFIRMATION|2→2|a=5; mode3|
|11|미지 도수 복원|ADVANCED|2→2|1+1+a=6|
|12|최대→최소 경계|CONFIRMATION|4→4|a≥7|
|13|평균→변량 복원|ADVANCED|2→2|21−7+3=17|
|14|동일 미지 편차 두 개|CONFIRMATION|3→3|2a=2; 38/6=19/3|
|15|그래프→미지 도수표|ADVANCED|4→4|a=2; mean3; variance12/10|
|16|제곱합→차의 제곱|CONFIRMATION|4→4|2×100−196=4|
|17|그림→관계 판별|CONFIRMATION|2→2|거리 고정: 속력 증가→시간 감소|
|18|보기 조합→단일 진술|CONFIRMATION|3→3|C 10<B 12|
|19|세로 미만→가로 이상|CONFIRMATION|2→2|7/14=1/2|
|20|조건부 분모 축 교환|CONFIRMATION|3→3|4/7|
|21|접선 각→꼭짓각 입력|CONFIRMATION|3→3|(180−104)/2=38|
|22|최솟값 변량 선택|CONFIRMATION|2→2|60/6=10; 7−10=−3|
|23|평균값 제거·대칭 추가|CONFIRMATION|4→4|24+4+4=32; /5|
|24|최빈축 및 분모축 교환|CONFIRMATION|4→4|도수 4·6 각6; 8/13|

원본 난도와 메타는 후보, 별도 의미 QA/ACTIVE parent binding NOT_RUN. Q7 대칭·Q16 항등식·Q24 조건부 비율 CC/COND/Integration 등록부 대조 필요. 임시 4칸은 실제 사전 ID·발문/해설 인용에 연결했으나 전문 검수·UID 발급·정식 검증 NOT_RUN. 4SLOT_DRAFT.json은 공용 compact가 아니다.
정답 목표 seed 26_팔마중_2학기_기말_중3_유사 / lock 없음. 공식 소스 V8 target/judge 이전 판본 exit 0; native CLI NOT_RUN. 최종 판본 재판정 필요.

## 2026-12-02 후속 교정
- q02 TPL COMPOSITE(호·중심각 관계 결합), q08 원주각 및 삼각형 내각합 유도, q09 중앙값 평행이동으로 원본 L3 대푯값 유지, q11 전체 도수 복원 후 중앙값 3.5점(원본 L3 유지, RPM M3-RPM-081 / TPL_DIRECT), q22 총점 표기, q23 소문항 전체 답안 명시. 객관식 번호 열 유지. JS blob a12c30b1b4e22d1d6b998a1f4e29af0a3328c90d.
