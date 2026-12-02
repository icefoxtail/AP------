# 배치 24 재렌더 49묶음 결과

이 기록은 49묶음에 포함된 해당 배치 부분만 다루며 전체 원배치 완료를 뜻하지 않는다.

- plan 19, main 반영 5, 렌더 실패 10, 실물 HOLD 2, 언어 HOLD 0, ref 영향 HOLD 1, 기존 그림 유지 1.
- source pin: 0e772866373dd776ee1d56fa2008d5692cdcf8aa
- repair pin: 996827afd222495c251b92bcf71d98023f26c5e8
- main 반영 PR 및 exact SHA는 같은 repairs 디렉터리의 개별 출고 기록 참조. CI·학생 배포 NOT_RUN.

## MAIN_VERIFIED (5건)
- 22_팔마중_2학기_중간_중3_유사-q10-problem
- 22_풍덕중_2학기_중간_중3_유사-q4-problem
- 22_풍덕중_2학기_중간_중3_유사-q11-problem
- 22_풍덕중_2학기_중간_중3_유사-q17-problem
- 21_매산고_2학기_중간_고1_기출-q11-solution

## RENDER_FAILED (10건)
- 21_강남여고_1학기_기말_고1_기출-q6-solution — compose / NUMBER_LINE_LABELS_TOO_CLOSE
- 21_강남여고_1학기_중간_고1_기출-q16-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 21_연향중_2학기_중간_중2_수학-q8-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 21_연향중_2학기_중간_중2_수학-q9-solution — compose / TEXT_LABEL_TOO_FAR
- 21_연향중_2학기_중간_중2_수학-q10-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 21_팔마중_2학기_중간_중2_수학-q18-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 21_팔마중_2학기_중간_중2_수학-q20-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 21_팔마중_2학기_중간_중2_수학-q22-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 21_팔마중_2학기_중간_중2_수학-q24-problem — capture / TARGET_HORIZONTAL_OVERFLOW
- 21_팔마중_2학기_중간_중2_수학-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE

## VISUAL_HOLD (2건)
- 21_팔마중_2학기_중간_중2_수학-q1-solution — 기출 현행 정답과 해설이 비어 있고 해설 그림은 기존 문제 그림을 반복할 뿐 풀이와 정답을 제공하지 못한다.
- 22_풍덕중_2학기_중간_중3_유사-q23-problem — 직선 OA가 A에서 끝나고 A에서 C까지 이어지지 않아 C가 나머지 도형과 연결되지 않으며 해설이 요구하는 O A C의 직선 관계가 그림에 없다.

## REF_REVIEW_HOLD (1건)
- 22_풍덕중_2학기_중간_중3_유사-q14-problem — 기존 plan에 존재하는 원의 중심 O가 신규 plan에서 hiddenPointNames와 hiddenPointStyle NONE으로 숨겨져 두 화면에서 사라진다. 발문의 원 O를 식별하는 옛 점이 빠졌으므로 보류한다.

## KEEP_EXISTING (1건)
- 21_팔마중_2학기_중간_중2_수학-q1-problem — 현행 question HTML에 원본 q01.png가 있어 기존 그림 유지; 교체 필요 근거 없음.

별도 배치 024 7건은 이 묶음에서 렌더하지 않았으며 후속 처리 대상이다.
