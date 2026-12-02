# 37배치 전체 59행 상태

기준 main `3bd8641eddb07faec5ec7f278679faf6762418c1`. 당시 실패 52와 성공 후 HOLD 7을 원래 key 기준으로 보존한다. 수리는 plan 및 lint 단계이며 42개 변경 중 실제 렌더·문제 게이트·독립 실물은 모두 NOT_RUN/HOLD. **미수정·미검토는 완료가 아니다.**

| 번호 | key | 당시 코드/사유 | 현재 상태·다음 행동 |
| --- | --- | --- | --- |
| 1 | `15_신흥중_2학기_기말_중3_유사-q11-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 2 | `15_신흥중_2학기_기말_중3_유사-q15-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 3 | `15_신흥중_2학기_기말_중3_유사-q16-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 4 | `15_왕의중_2학기_기말_중3_유사-q3-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 5 | `15_왕의중_2학기_기말_중3_유사-q25-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 6 | `15_왕의중_2학기_기말_중3_유사-q3-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 7 | `15_왕의중_2학기_기말_중3_유사-q21-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 8 | `15_왕의중_2학기_기말_중3_유사-q25-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 9 | `AP수학학원_1학기_기말_중1_기말고사-q19-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 문구 노출만 조정; 눈금·축 오류 미수정, 원본 대조 및 재렌더 필요 |
| 10 | `AP수학학원_1학기_기말_중1_기말고사-q23-solution` | `NUMBER_LINE_LABELS_TOO_CLOSE` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 11 | `AP수학학원_1학기_기말_중1_모의고사_1회-q24-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기; 현행 JS 해설 별도 수리 필요 |
| 12 | `AP수학학원_1학기_기말_중1_모의고사_4회-q15-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 지시선 방향 변경, 재렌더 대기; 현행 JS 해설 별도 수리 필요 |
| 13 | `AP수학학원_1학기_기말_중1_모의고사_4회-q15-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 지시선 방향 변경, 재렌더 대기; 현행 JS 해설 별도 수리 필요 |
| 14 | `AP수학학원_1학기_기말_중1_모의고사_5회-q15-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 문구 노출만 조정; 눈금·축 오류 미수정, 원본 대조 및 재렌더 필요; 현행 JS 해설 별도 수리 필요 |
| 15 | `AP수학학원_1학기_기말_중1_모의고사_5회-q15-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 원본의 시각 13·16과 x축을 보존해야 함; 그래프·축 재렌더 및 현행 JS 해설 수리 선행 |
| 16 | `1학기_중간평가_중1_단원평가유사1-q5-solution` | `PUBLICATION_TEXT_NOT_READY` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 17 | `1학기_중간평가_중1_단원평가유사2-q14-solution` | `PUBLICATION_TEXT_NOT_READY` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 18 | `동아_공통수학1_나머지정리와인수분해_중단원연습_고1-q12-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 필수 칸·다항식 유지, 재렌더 대기 |
| 19 | `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q1-solution` | `COMPOSITE_CAPTION_TOO_LARGE` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 20 | `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q2-solution` | `COMPOSITE_CAPTION_TOO_LARGE` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 21 | `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q4-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 두 접선 중 y=-8x+2 식은 풀이 식별에 필요; 해당 식 라벨 엔진 배치·재렌더 |
| 22 | `미래엔_공통수학1_복소수와이차방정식_중단원마무리_고1-q4-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 자동 눈금 조정, 3패널 512×1032 및 재렌더 대기 |
| 23 | `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q1-solution` | `COMPOSITE_CAPTION_TOO_LARGE` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 24 | `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q3-solution` | `COMPOSITE_CAPTION_TOO_LARGE` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 25 | `미래엔_공통수학2_도형의방정식_대단원마무리_고1-q5-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 중복 눈금 조정; 식 라벨도 재렌더 필요 |
| 26 | `미래엔_공통수학2_유리함수와무리함수_중단원마무리_고1-q5-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 이동 후 점근선 x=-2는 이동 관계를 읽는 정보; F(-2,-3)과 함께 보존하고 엔진 배치·재렌더 |
| 27 | `미래엔_대수_지수함수와로그함수_대단원마무리_고2-q13-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | x=1·8은 로그 곡선의 축 교점; 두 패널과 네 변환 식을 보존하며 엔진 배치·재렌더 |
| 28 | `미래엔_대수_지수함수와로그함수_대단원마무리_고2-q18-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | y=2는 이동 후 지수함수의 점근선 높이; 축 눈금 삭제 없이 배치·재렌더 |
| 29 | `미래엔_대수_지수함수와로그함수_중단원마무리_고2-q1-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 중복 눈금 조정, 재렌더 대기 |
| 30 | `미래엔_대수_지수함수와로그함수_중단원마무리_고2-q5-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 중복 눈금 조정, 재렌더 대기 |
| 31 | `백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q03-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 32 | `백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q01-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 33 | `백발백중_공통수학2_집합과명제_P142-145_20261023_유사50-q42-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 캔버스 변경, 재렌더 대기 |
| 34 | `비상_미적분1_도함수의활용_중단원학습점검_고2-q03-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| 35 | `비상_미적분1_도함수의활용_중단원학습점검_고2-q04-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | requiredPoints E·F·V 좌표띠가 공통접선 곡선과 충돌한 당시 실패; 좌표 보존하며 좌표띠 엔진 배치·재렌더 |
| 36 | `비상_미적분1_도함수의활용_중단원학습점검_고2-q05-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| 37 | `비상_미적분1_도함수의활용_중단원학습점검_고2-q07-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| 38 | `비상_미적분1_도함수의활용_중단원학습점검_고2-q09-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 눈금 일부 조정, 식 라벨도 재렌더 확인 필요 |
| 39 | `비상_미적분1_도함수의활용_중단원학습점검_고2-q13-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| 40 | `비상_미적분1_미분_대단원학습평가_고2-q04-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| 41 | `비상_미적분1_미분_대단원학습평가_고2-q12-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 눈금 일부 조정, 식 라벨도 재렌더 확인 필요 |
| 42 | `비상_공통수학1_여러가지방정식과부등식_중단원학습점검_고1-q7-solution` | `NUMBER_LINE_LABEL_TOO_LARGE` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 43 | `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q11-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 원본 PNG의 ±2·2·-4 눈금과 네 직각 보존; 네 번째 직각 표식 엔진 지원·배치 후속 |
| 44 | `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q3-solution` | `COMPOSITE_CAPTION_TOO_LARGE` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 45 | `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q8-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| 46 | `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q11-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 같은 원본 눈금, 최적점·두 길이와 식 보존; 네 번째 직각 표식 엔진 지원·배치 후속 |
| 47 | `비상_공통수학2_도형의이동_중단원학습점검_고1-q8-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 원본 ±2 눈금 명시·캔버스 변경, 문제 게이트 대기 |
| 48 | `비상_공통수학2_선분의내분과직선_중단원학습점검_고1-q12-solution` | `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL` | plan 미변경; QR 라이브러리 로드·자산 응답을 단독 재현, 원인 미확정 |
| 49 | `비상_공통수학2_유리함수와무리함수_중단원학습점검_고1-q08-problem` | `LAYOUT_INVENTORY_INCOMPLETE` | 원본 PNG의 y절편 2는 필수 주어진 정보; 기존 자산 유지·눈금 엔진 배치 및 문제 게이트 후속 |
| 50 | `비상_공통수학2_함수와그래프_대단원학습평가_고1-q05-solution-composition` | `MISSING_KOREAN_GLYPH` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 |
| 51 | `비상_기하_도형의방정식_중단원학습점검_고2-q4-solution` | `LAYOUT_INVENTORY_INCOMPLETE` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| 52 | `비상_기하_도형의방정식_중단원학습점검_고2-q8-solution` | `SOLID_LABELS_NO_ROOM` | plan 미변경; 필수 H 보존, 엔진 라벨 자리 후속 |
| 53 | `15_신흥중_2학기_기말_중3_유사-q21-problem` | 게시 HOLD | plan 수정·shallow/full OK; 문제 게이트·실물 재검 대기 |
| 54 | `비상_공통수학1_방정식과부등식_익힘책_고1-q6-problem` | 게시 HOLD | 기존 연결 자산 확인·유지; 별도 파일 연결/화면 검수 전 HOLD |
| 55 | `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option01-problem` | 게시 HOLD | 기존 연결 자산 확인·유지; 별도 파일 연결/화면 검수 전 HOLD |
| 56 | `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option02-problem` | 게시 HOLD | 기존 연결 자산 확인·유지; 별도 파일 연결/화면 검수 전 HOLD |
| 57 | `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option03-problem` | 게시 HOLD | 기존 연결 자산 확인·유지; 별도 파일 연결/화면 검수 전 HOLD |
| 58 | `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option04-problem` | 게시 HOLD | 기존 연결 자산 확인·유지; 별도 파일 연결/화면 검수 전 HOLD |
| 59 | `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option05-problem` | 게시 HOLD | 기존 연결 자산 확인·유지; 별도 파일 연결/화면 검수 전 HOLD |
