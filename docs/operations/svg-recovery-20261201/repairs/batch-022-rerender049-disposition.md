# 배치 22 재렌더 49묶음 결과

이 기록은 49묶음에 포함된 해당 배치 부분만 다루며 전체 원배치 완료를 뜻하지 않는다.

- plan 30, main 반영 14, 렌더 실패 11, 실물 HOLD 4, 언어 HOLD 1, ref 영향 HOLD 0, 기존 그림 유지 0.
- source pin: 0e772866373dd776ee1d56fa2008d5692cdcf8aa
- repair pin: 996827afd222495c251b92bcf71d98023f26c5e8
- main 반영 PR 및 exact SHA는 같은 repairs 디렉터리의 개별 출고 기록 참조. CI·학생 배포 NOT_RUN.

## MAIN_VERIFIED (14건)
- 22_강남여고_2학기_기말_고1_유사-q11-solution
- 22_강남여고_2학기_기말_고1_유사-q15-solution
- 22_금당고_2학기_기말_고1_유사-q21-solution
- 22_매산고_2학기_기말_고1_유사-q12-solution
- 22_복성고_2학기_기말_고1_유사-q12-solution
- 22_복성고_2학기_기말_고1_유사-q13-solution
- 22_복성고_2학기_기말_고1_유사-q20-solution
- 22_복성고_2학기_기말_고1_유사-q21-solution
- 22_금당고_1학기_기말_고2_수학I_유사-q19-solution
- 22_효천고_1학기_기말_고2_수학I_유사-q18-solution
- 22_연향중_1학기_기말_중3_유사-q19-solution
- 22_향림중_1학기_기말_중3_유사-q20-solution
- 22_향림중_1학기_기말_중3_유사-q24-solution
- 22_팔마고_1학기_중간_고1_유사-q17-problem

## RENDER_FAILED (11건)
- 22_팔마중_2학기_중간_중3_수학-q14-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_풍덕중_2학기_중간_중3_수학-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_강남여고_2학기_기말_고1_유사-q18-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_강남여고_2학기_기말_고1_유사-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_팔마고_1학기_기말_고2_수학I_유사-q16-solution — compose / ANGLE_LABEL_TOO_FAR
- 22_효천고_1학기_기말_고2_수학I_유사-q17-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_효천고_1학기_기말_고2_수학I_유사-q25-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_신흥중_1학기_기말_중3_유사-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_이수중_1학기_기말_중3_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_팔마중_1학기_기말_중3_유사-q10-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_팔마중_1학기_기말_중3_유사-q10-solution — compose / LAYOUT_INVENTORY_INCOMPLETE

## VISUAL_HOLD (4건)
- 22_금당고_2학기_기말_고1_유사-q13-solution — 분기 곡선과 접선이 지나치게 납작하게 압축되고 y=1 표기가 중복되어 양 폭에서 각 곡선과 경계를 구별하기 어렵다.
- 22_팔마중_1학기_기말_중3_유사-q25-problem — 학생 좌표평면에서 x축이 y축 오른쪽에만 그려지고 x·y축 이름과 주어진 절편의 점 표식이 없어 전체 그래프의 개형과 좌표를 그릴 좌표평면으로 불충분하다.
- 22_팔마중_1학기_기말_중3_유사-q15-solution — 두 그림은 아래로 열린 포물선인데 실제 alt가 아래로 볼록하다고 서술해 수학적 방향이 반대이다.
- 22_동산중_1학기_기말_중3_유사-q18-problem — 24m가 세 변에 쓰인 철망의 총 길이인데 그림에서는 아래 변에만 붙은 치수처럼 보여 주어진 조건을 왜곡한다.

## LANGUAGE_HOLD (1건)
- 22_금당고_2학기_기말_고1_유사-q16-problem — LANG_OR_ALT_FAIL로 공식 학생 화면 캡처 대상에서 제외되었으므로 실물 검수와 승인을 하지 않았다.
