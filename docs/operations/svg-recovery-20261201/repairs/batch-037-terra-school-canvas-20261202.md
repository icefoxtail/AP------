# 37배치 왕의중 삼각비·접원 라벨 공간

- 기준 main `3bd8641eddb07faec5ec7f278679faf6762418c1`, 수정 전 원격 `a72afee939a01f4683e2eff40a74573b70f8c369`. 현행 문항 JS blob `2e966cc1f3292d7c646e6e1e324a34693464245c` 및 네 plan의 현행 main·수리 브랜치 blob 일치를 확인했다. JS는 각각 problemPlanRef를 연결하며 독립 문제 이미지 필드는 확인되지 않는다.
- `15_왕의중_2학기_기말_중3_유사-q3-problem` (`unitBA`), `q3-solution` (`cosx`, `unitBA`): 1인 반지름 표시 둘과 삼각비 관계를 그대로 유지하고 허용된 `coordinateCanvas` 720×560을 추가했다.
- 같은 시험지 `q25-problem` (`hyp13`, `unknown`), `q25-solution` (`derived_sBP`, `hyp13`, `unknown`): 13, 반지름 2, 문제의 미지수 x와 해설의 길이들을 모두 유지하고 같은 캔버스를 추가했다. 문제 그림에 답이나 해설 유도값을 새로 넣지 않았다.
- 공식 `plan-lint.cjs --shallow --json <각 plan>` 4 OK, `plan-lint.cjs --json <각 plan>` 4 OK. 공식 렌더 및 해당 라벨의 배치·선분 귀속·390/1440 화면, 학생 문제 게이트 및 독립 검수는 NOT_RUN/HOLD. 캔버스 확장만으로 실제 해결을 확정하지 않는다.
