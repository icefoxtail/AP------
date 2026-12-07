# B067 r399 — 21_순천고_2학기_중간_고1_유사

- DOT 및 batch95 exact 검수본 blob dc03cabca586e83f8a0619846ecdd768921570d0. 단위 0.1점 정수로 합산하면 22문항·100점. 정확 운영 후보 경로 main 404이며 유사1/2/3도 확인 결과 404. 기출 blob e6aad8bde9b0d03ac72404f743b8c636a7f67900와 원문 일치 0/22. 관련 열린 PR 경로를 찾지 못했다.
- 정답값 22/22 유지. q8의 잘못 이스케이프된 근호 중괄호를 고쳐 숫자 보기로 읽힐 수 있게 하고 크기순 정리. 공식 순서 결함 및 반복 분포를 함께 수리했다. 원래 수 보기로는 정답 중간 자리 7개가 생겨 19문항의 30% 상한(5개)을 넘는다. 정확히 2개 오답값(q1: 4→14, q5: 5→15)만 바꾸어 숫자 자리 제약을 풀었고 q19는 기존 보기를 재배치했다. 결과 검사 결함·형태 경고 0.
- q19 본문/해설에서 글자 의미 없이 TeX 묶음으로 사라지던 집합 괄호를 화면에 표시하도록 이스케이프했다. 문장과 수치는 고치지 않았다. q21에서는 정답이 되는 최대 직사각형을 문제에 나타내지 않고, 미실행 P 참조를 제거했다.
- S9 공통현 수직이등분 관계, S21 최적 직사각형만 실제 해설 그림으로 연결. 2015 운영 단원 및 활성 상하위 구조상 맞는 14개 PT/TPL 수리했고 q9/13/14는 정확 RPM 행을 확인해 입력했다. 미확정 칸은 근거 없이 채우지 않았다.

- Actual 390px visual inspection: S9 common chord, centers, M and distinguishing red chord are legible; S21 feet, midpoint and shaded 4×5 rectangle are legible. P8 radicals and P19/S19 set braces display correctly; neither inspected P screen shows an answer badge.
