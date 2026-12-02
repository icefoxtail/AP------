# 배치 037 수리본 재렌더 결과

이번 대상 41개: 렌더 성공 13·실패 28, 성공 중 main 반영 10·실물 HOLD 3. 기존 원장과 구분한다.
- PR #4191: https://github.com/icefoxtail/AP------/pull/4191
- head: 155801b839f0632bede25e8f79746883ff27f921
- merge: ecedad59f4d4c787abe573d3275c1d439f2d4376
- source pin: 3f781e95fcf472e5d2336e501e79e27fb6eb9aae
- repair pin: 7e3e10bb1ff8df88848613ce239fbe815ffc91e9
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL, 대상 30경로 main readback 확인. CI·학생 배포 NOT_RUN.

## main 반영 10건
- 1학기_중간평가_중1_단원평가유사1-q5-solution
- 1학기_중간평가_중1_단원평가유사2-q14-solution
- AP수학학원_1학기_기말_중1_기말고사-q23-solution
- 미래엔_공통수학2_도형의방정식_대단원마무리_고1-q5-solution
- 미래엔_대수_지수함수와로그함수_중단원마무리_고2-q5-solution
- 비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q8-solution
- 비상_기하_도형의방정식_중단원학습점검_고2-q4-solution
- 비상_미적분1_도함수의활용_중단원학습점검_고2-q13-solution
- 비상_미적분1_미분_대단원학습평가_고2-q04-solution
- 15_신흥중_2학기_기말_중3_유사-q21-problem

## 렌더 실패 28건
- 15_신흥중_2학기_기말_중3_유사-q11-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 15_신흥중_2학기_기말_중3_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 15_신흥중_2학기_기말_중3_유사-q16-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 15_왕의중_2학기_기말_중3_유사-q21-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 15_왕의중_2학기_기말_중3_유사-q25-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 15_왕의중_2학기_기말_중3_유사-q25-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 15_왕의중_2학기_기말_중3_유사-q3-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 15_왕의중_2학기_기말_중3_유사-q3-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- AP수학학원_1학기_기말_중1_기말고사-q19-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- AP수학학원_1학기_기말_중1_모의고사_1회-q24-solution — spec / COORDINATE_PANEL_TOO_TALL
- AP수학학원_1학기_기말_중1_모의고사_4회-q15-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- AP수학학원_1학기_기말_중1_모의고사_4회-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- AP수학학원_1학기_기말_중1_모의고사_5회-q15-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 동아_공통수학1_나머지정리와인수분해_중단원연습_고1-q12-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q1-solution — compose / COMPOSITE_CAPTION_TOO_LARGE
- 미래엔_공통수학1_복소수와이차방정식_중단원마무리_고1-q4-solution — compose / COMPOSITE_CAPTION_TOO_LARGE
- 미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q1-solution — compose / COMPOSITE_CAPTION_TOO_LARGE
- 미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q3-solution — compose / COMPOSITE_CAPTION_TOO_LARGE
- 미래엔_대수_지수함수와로그함수_중단원마무리_고2-q1-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 비상_공통수학1_여러가지방정식과부등식_중단원학습점검_고1-q7-solution — compose / NUMBER_LINE_LABEL_TOO_LARGE
- 비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q3-solution — compose / COMPOSITE_CAPTION_TOO_LARGE
- 비상_공통수학2_도형의이동_중단원학습점검_고1-q8-problem — spec / COORDINATE_PANEL_TOO_TALL
- 비상_미적분1_도함수의활용_중단원학습점검_고2-q03-solution — compose / OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER
- 비상_미적분1_도함수의활용_중단원학습점검_고2-q05-solution — compose / OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER
- 비상_미적분1_도함수의활용_중단원학습점검_고2-q09-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q01-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q03-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 백발백중_공통수학2_집합과명제_P142-145_20261023_유사50-q42-problem — compose / LAYOUT_INVENTORY_INCOMPLETE

## 실물 HOLD 3건
- 동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q2-solution — 세 그래프가 해설 폭에 비해 너무 작아 1440과 390 화면 모두 각 식과 좌표 및 교점 관계를 읽기 어렵다.
- 비상_미적분1_도함수의활용_중단원학습점검_고2-q07-solution — 극소점 P(0,3)와 x축이 본 SVG상 약 5.96 단위, 학생 화면에서는 2~3픽셀만 떨어져 축 위의 점처럼 읽혀 높이 3과 개형을 분간하기 어렵다.
- 비상_미적분1_미분_대단원학습평가_고2-q12-solution — 삼차곡선의 높이 0, 10, 27이 두 화면에서 매우 근접하고 직선·곡선·라벨이 겹쳐 교점 개수와 경계를 분간하기 어렵다.
