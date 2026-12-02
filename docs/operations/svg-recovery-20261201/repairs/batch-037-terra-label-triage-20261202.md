# 37배치 라벨 미배치 40행 현황

- 당시 장부의 `LAYOUT_INVENTORY_INCOMPLETE` 40행을 오류 상세의 미배치 ID로 분류했다. 우선순위는 눈금·축, 좌표, 이름·콜아웃, 그 밖의 길이·각·식 순이며 한 행에 여러 유형이 있으면 앞쪽 하나로만 센다. 따라서 분류 수는 증상의 독립 개수가 아니라 40행의 일차 분류다.
- 눈금·축 포함 24행, 좌표 라벨 2행, 점 이름·콜아웃 3행, 길이·각·식·기타 11행. 캔버스 조정 8행과 눈금·좌표 조정 10행은 lint만 통과했으며 해결 판정 전이다. 다른 22행은 이 분류만으로 원인이 확정되거나 수정된 것이 아니다.

| key | 우선 분류 | 당시 unresolved IDs | 현재 행동 |
| --- | --- | --- | --- |
| `15_신흥중_2학기_기말_중3_유사-q11-solution` | 길이·각·식·기타 | `lBL`, `sBC14` | 캔버스 변경, 재렌더 대기 |
| `15_신흥중_2학기_기말_중3_유사-q15-solution` | 길이·각·식·기타 | `ce8`, `lAB`, `lBC`, `lCA` | 캔버스 변경, 재렌더 대기 |
| `15_신흥중_2학기_기말_중3_유사-q16-solution` | 길이·각·식·기타 | `derived16-label` | 캔버스 변경, 재렌더 대기 |
| `15_왕의중_2학기_기말_중3_유사-q3-problem` | 길이·각·식·기타 | `unitBA` | 캔버스 변경, 재렌더 대기 |
| `15_왕의중_2학기_기말_중3_유사-q25-problem` | 길이·각·식·기타 | `hyp13`, `unknown` | 캔버스 변경, 재렌더 대기 |
| `15_왕의중_2학기_기말_중3_유사-q3-solution` | 길이·각·식·기타 | `cosx`, `unitBA` | 캔버스 변경, 재렌더 대기 |
| `15_왕의중_2학기_기말_중3_유사-q21-solution` | 길이·각·식·기타 | `derived_sAD`, `derived_sCA`, `derived_sCD` | 캔버스 변경, 재렌더 대기 |
| `15_왕의중_2학기_기말_중3_유사-q25-solution` | 길이·각·식·기타 | `derived_sBP`, `hyp13`, `unknown` | 캔버스 변경, 재렌더 대기 |
| `AP수학학원_1학기_기말_중1_기말고사-q19-problem` | 눈금·축 포함 | `tick-y-20-label` | 미수정, 조건·배치 확인 필요 |
| `AP수학학원_1학기_기말_중1_모의고사_1회-q24-solution` | 눈금·축 포함 | `tick-x--2-label`, `tick-x-1-label`, `tick-y--2-label`, `D-name` | 미수정, 조건·배치 확인 필요 |
| `AP수학학원_1학기_기말_중1_모의고사_4회-q15-problem` | 점 이름·콜아웃 | `overlay-callout-nameD` | 미수정, 조건·배치 확인 필요 |
| `AP수학학원_1학기_기말_중1_모의고사_4회-q15-solution` | 점 이름·콜아웃 | `overlay-callout-nameD` | 미수정, 조건·배치 확인 필요 |
| `AP수학학원_1학기_기말_중1_모의고사_5회-q15-problem` | 눈금·축 포함 | `tick-x-13-label`, `tick-x-16-label`, `axis-x` | 미수정, 조건·배치 확인 필요 |
| `AP수학학원_1학기_기말_중1_모의고사_5회-q15-solution` | 눈금·축 포함 | `tick-x-13-label`, `tick-x-16-label`, `axis-x` | 미수정, 조건·배치 확인 필요 |
| `동아_공통수학1_나머지정리와인수분해_중단원연습_고1-q12-problem` | 길이·각·식·기타 | `bottomP`, `topA`, `topX` | 미수정, 조건·배치 확인 필요 |
| `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q4-solution` | 길이·각·식·기타 | `overlay-line-g-equation` | 미수정, 조건·배치 확인 필요 |
| `미래엔_공통수학1_복소수와이차방정식_중단원마무리_고1-q4-solution` | 눈금·축 포함 | `tick-y-1-label` | 미수정, 조건·배치 확인 필요 |
| `미래엔_공통수학2_도형의방정식_대단원마무리_고1-q5-solution` | 눈금·축 포함 | `curve-N-equation`, `tick-y-2-label` | 미수정, 조건·배치 확인 필요 |
| `미래엔_공통수학2_유리함수와무리함수_중단원마무리_고1-q5-solution` | 길이·각·식·기타 | `curve-shifted-asymptote-x` | 미수정, 조건·배치 확인 필요 |
| `미래엔_대수_지수함수와로그함수_대단원마무리_고2-q13-solution` | 눈금·축 포함 | `tick-x-1-label`, `tick-x-8-label` | 미수정, 조건·배치 확인 필요 |
| `미래엔_대수_지수함수와로그함수_대단원마무리_고2-q18-solution` | 눈금·축 포함 | `tick-y-2-label` | 미수정, 조건·배치 확인 필요 |
| `미래엔_대수_지수함수와로그함수_중단원마무리_고2-q1-solution` | 눈금·축 포함 | `tick-y--1-label` | 중복 눈금 조정, 재렌더 대기 |
| `미래엔_대수_지수함수와로그함수_중단원마무리_고2-q5-solution` | 눈금·축 포함 | `tick-y-1-label` | 중복 눈금 조정, 재렌더 대기 |
| `백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q03-solution` | 점 이름·콜아웃 | `U1-name`, `O1-name`, `O2-name` | 미수정, 조건·배치 확인 필요 |
| `백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q01-solution` | 눈금·축 포함 | `tick-x-1-label` | 미수정, 조건·배치 확인 필요 |
| `백발백중_공통수학2_집합과명제_P142-145_20261023_유사50-q42-problem` | 눈금·축 포함 | `tick-x-2-label`, `M-name` | 미수정, 조건·배치 확인 필요 |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q03-solution` | 눈금·축 포함 | `tick-x-1-label`, `A-name`, `B-name` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q04-solution` | 좌표 라벨 | `required-point-1-coordinate-panel`, `required-point-3-coordinate-panel` | 미수정, 조건·배치 확인 필요 |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q05-solution` | 좌표 라벨 | `C-coordinates` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q07-solution` | 눈금·축 포함 | `tick-y-3-label`, `tick-y-7-label` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q09-solution` | 눈금·축 포함 | `overlay-line-lower-equation`, `overlay-line-upper-equation`, `tick-y--4-label` | 눈금 일부 조정, 식 라벨도 재렌더 확인 필요 |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q13-solution` | 눈금·축 포함 | `tick-x--1-label`, `tick-x-2-label`, `tick-y--16-label` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| `비상_미적분1_미분_대단원학습평가_고2-q04-solution` | 눈금·축 포함 | `tick-x--1-label`, `tick-x-3-label` | 미수정, 조건·배치 확인 필요 |
| `비상_미적분1_미분_대단원학습평가_고2-q12-solution` | 눈금·축 포함 | `tick-y--5-label`, `overlay-line-zero-equation` | 눈금 일부 조정, 식 라벨도 재렌더 확인 필요 |
| `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q11-problem` | 눈금·축 포함 | `tick-x--2-label`, `tick-x-2-label`, `tick-y--4-label`, `tick-y-2-label` | 미수정, 조건·배치 확인 필요 |
| `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q8-solution` | 눈금·축 포함 | `tick-y-5-label` | 좌표와 중복 눈금 조정, 재렌더 대기 |
| `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q11-solution` | 눈금·축 포함 | `curve-upper-equation`, `tick-x--2-label`, `tick-x-2-label`, `tick-y--4-label`, `tick-y-2-label`, `overlay-segment-AB-length`, `overlay-segment-DA-length` | 미수정, 조건·배치 확인 필요 |
| `비상_공통수학2_도형의이동_중단원학습점검_고1-q8-problem` | 눈금·축 포함 | `tick-x--1-label`, `tick-y-1-label`, `A-name` | 미수정, 조건·배치 확인 필요 |
| `비상_공통수학2_유리함수와무리함수_중단원학습점검_고1-q08-problem` | 눈금·축 포함 | `tick-y-2-label` | 미수정, 조건·배치 확인 필요 |
| `비상_기하_도형의방정식_중단원학습점검_고2-q4-solution` | 눈금·축 포함 | `tick-x--1-label`, `tick-y--0.6666666667-label` | 좌표와 중복 눈금 조정, 재렌더 대기 |
