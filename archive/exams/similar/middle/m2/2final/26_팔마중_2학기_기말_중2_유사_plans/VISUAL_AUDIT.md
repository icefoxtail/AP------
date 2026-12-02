# 팔마중 중2 2026 기말 유사1 — P/S 감사 초안

24문항/48축. 발문을 텍스트로 완결했으므로 P의 기하/도로 그림은 BENEFICIAL 초안(필수 여부는 학생 화면에서 재확정). 엔진 미실행. 기존 원본 JS 미확인. 공식 plan lint NOT_RUN.

| 문항 | P | S | P 사유 | S 사유 |
|---|---|---|---|---|
| 1 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 두 삼각형의 세 변 | 대응변의 길이비 |
| 2 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 두 쌍의 평행선 | 두 닮음비와 FC |
| 3 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 직각삼각형과 빗변의 수선 | BD·BC와 AB² |
| 4 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 세 평행선과 두 직선 | 대응 구간비 |
| 5 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 중점·무게중심과 평행선 | GH:DB와 EF:CD |
| 6 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 세 중점 연결 | 중점 삼각형 둘레와 AB |
| 7 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 평행사변형과 대각선 교점 | 대각선 삼등분·높이비 |
| 8 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 지름과 중선 위 무게중심 | 반지름·직각 관계 |
| 9 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 두 무게중심과 주어진 영역 | 두 차례의 넓이 삼등분 |
| 10 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 직각삼각형 바깥 세 정사각형 | 정사각형 넓이 관계 |
| 11 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 크기가 다른 두 정사각형 | 직각삼각형 ABE |
| 12 | EXEMPT | EXEMPT | 조건 텍스트로 충분 | 텍스트 계산으로 충분 |
| 13 | EXEMPT | EXEMPT | 조건 텍스트로 충분 | 텍스트 계산으로 충분 |
| 14 | EXEMPT | BENEFICIAL · JSON 초안 | 조건 텍스트로 충분 | 배수 두 집합의 대칭차 |
| 15 | EXEMPT | BENEFICIAL · JSON 초안 | 조건 텍스트로 충분 | 홀수 일의 자리별 5가지 |
| 16 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 도로 수를 묶어 표시한 개략도 | 직행과 경유의 도로 수 |
| 17 | EXEMPT | EXEMPT | 조건 텍스트로 충분 | 텍스트 계산으로 충분 |
| 18 | EXEMPT | BENEFICIAL · JSON 초안 | 조건 텍스트로 충분 | 합 7인 순서쌍 6개 |
| 19 | EXEMPT | BENEFICIAL · JSON 초안 | 조건 텍스트로 충분 | 정확히 한 학생만 늦는 두 경로 |
| 20 | EXEMPT | BENEFICIAL · JSON 초안 | 조건 텍스트로 충분 | 두 번 성공하는 여사건 |
| 21 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 기준 삼각형과 세 후보의 조건 | 대응변 비와 끼인각 |
| 22 | BENEFICIAL · JSON 초안 | BENEFICIAL · JSON 초안 | 이등변삼각형과 사다리꼴 | 높이·닮음비·넓이 차 |
| 23 | EXEMPT | BENEFICIAL · JSON 초안 | 조건 텍스트로 충분 | 일의 자리별 짝수·5의 배수 분기 |
| 24 | EXEMPT | BENEFICIAL · JSON 초안 | 조건 텍스트로 충분 | 민수가 이기는 15개 순서쌍 |

제작용 JSON 초안 35개. 필요 축 초안 35개. 미작성 0개. 정적 mappedTo/sourceQuote 검사는 생성된 JSON에 한함. 렌더·연결 없음.

q16은 평행 다중 도로망 기능 미지원으로 다중 도로를 실제로 그린 척하지 않고 한 연결선에 도로 개수를 써서 묶음 개략도로 표현한다. 원본 도로 그림의 시각적 판독 부담과 완전히 동일하지 않으므로 독립검수에서 재평가한다. q17은 정식 파이프 표 사용, SVG 불필요. q14·q16은 조건/목표 역변형으로 보완. q12는 빗변·직각변 판별로 변형. q8은 중2 교육과정 내 이등변삼각형의 각 성질로 설명 교정.

## 2026-12-02 내용 재검수

- 검수 기준 JS blob `cd5f87a941b50060d09f58b2df2ce4ce17dc1d60`, 당시 HEAD `3dfa43631574a834c06607bc7bf47ed0758944db`.
- 문항별 감사 사유의 번호 밀림 및 q24 `undefined`를 실제 발문·plan에 맞춰 바로잡았다. P14/S21, BENEFICIAL 35/EXEMPT 13, 총 48축 유지.
- 현재 JS의 발문·보기·정답·해설을 함께 읽고 수학 재계산: 24/24 일치(정답을 보지 않은 별도 R1 블라인드 동결은 아님). 정답값 순서: △EFD, 6, 10, 8, 6, 12, 7, 18, 9, 25, 20, (8,17), 10, 15, 15, 5, 18, 1/6, 5/12, 16/25, △ABC∽△DEF(SAS), 180, 88, 5/16. 문항 및 정답 배열 유지.
- 35개 plan JSON의 수학 구성 및 표시 조건을 원격 소스에서 검토. P의 명시적 정답 수치/정답 색 표시 없음. q16 개략도 제한 보존. 공식 schema/lint, 렌더, 학생 화면 검증은 NOT_RUN이며 실제 SVG의 정답 노출 여부는 미확정.
- 원본 JS 예상 경로를 main 및 `work/2026-palma-m2-2final-original`에서 조회했으나 404. 원본 사진 직접 대조 및 정식 provenance/UID 미완료. PT/TPL/RPM 및 compact 4-slot 결속 미완료. 이 기록은 최종 출고 승인이나 별도 블라인드 검수 증거가 아니다.

## 2026-12-02 SVG 제작·실물·학생 화면 검증 완료
- 공식 `plan-lint` `--shallow` 35/35 OK · full 35/35 OK.
- `render-plan.mjs --accept-scored 1 --exam-batch 4` 35/35 `ARCHIVE_BOUND` (문제용 14, 해설용 21).
- `svg-language-contract` 35/35 PASS, Chromium PNG 35종 전수 육안 검수 통과.
- `image`/`solutionImage` 14P/21S 연결(`solutionImageScale: 90` 5건 포함: Q01, Q02, Q04, Q09, Q21 해설), `engine.html` (`mode=exam|sol`, PC 1280px 및 모바일 390px) `broken=0`, `shrunk=0`, `pageErrors=0`.
- `q08-S`(97점)와 `q21-P`(97점)는 `score-table-v3` 기준 `SCORED_PASS`(90점 이상) 통과분이며 PNG 전수 검수에서 가독성 결함 없음을 확인함.
