# 2026 왕운중 중1 2학기 기말 — 6단계 SVG·학생 화면 검수

- 작업 브랜치 work/wangun-m1-2final-stage1-20261201, Draft PR [#4094](https://github.com/icefoxtail/AP------/pull/4094).
- 기준 HEAD 59f74df1bd163866a2fbe59cc21e37805496234b. 비교한 main HEAD a2f7fa6b67daa00613f3a4bf3f9ae9062fc37990.
- Chrome 158.0.8127.37, Playwright 1.58.2, Node 22.22.2, Python 3.12.10, SymPy 1.14.0 / mpmath 1.3.0, 잠금 Noto Sans KR SHA-256 일치.

## 문항과 연결

- 해설 SVG 연결 11문항. 05, 09, 10, 11, 12, 13, 14, 19, 21, 22, 23.
- 기존 표현 유지 10문항. 01, 02, 03, 04, 06, 08, 15, 16, 17, 20.
- 07은 원본 [그림1] 음영과 해설의 S가 동치인지 독립 증명·출처 대조가 남아 VISUAL_HOLD/BLOCKED 유지.
- 18은 지워진 원본 히스토그램, 정답 ④(11명), VISUAL_HOLD/BLOCKED 유지.
- 13의 원래 접합 입체 계획은 접합 원 은선에 SOLID_ARC_STRADDLES_VISIBILITY가 발생했다. 실제 아래·가운데·위 순으로 반구, 원기둥, 원뿔을 나란히 둔 공식 대안을 사용한다.
- 14의 기존 입체 계획은 열린 윗면 안쪽에 뒤쪽 면의 색이 비쳐 젖은 종이로 오독될 수 있었다. 밑면 25와 옆면 네 개 각각 16을 펼친 공식 대안을 사용한다. 윗수면은 펼친 면에 포함되지 않는다.

## 검증

| 검사 | 결과 | 근거 |
|---|---|---|
| 공식 shallow/full plan-lint | PASS 13/13씩 | 최초 대상 11계획과 공식 대안 2계획 |
| 비렌더 수학·접근성·폰트 테스트 | PASS 26/26 | 시험지 재현 16, 접근성 5, 폰트 정책 5 |
| 공식 렌더 | 채택본 11/11 ARCHIVE_BOUND | 13개 최종 계획 기준 ARCHIVE_BOUND 12, 원안 13번 실패 1. 원안 14번은 기술 렌더에 성공했으나 시각 검수 FAIL |
| DRAWN_FEATURE_PARITY | 채택본 11/11 PASS | 내장 독립 관측·실제 확대 이미지·별도 검수 대조 |
| 언어·접근성·공개 폰트 | 채택본 11/11 PASS | 학생 대체텍스트와 응답 SVG 해시 확인, 실제 표시 글꼴 최솟값 11.26 CSS px |
| 발문·보기·정답·해설·메타 및 PNG | PASS | 그림 필드 11개 묶음을 제외한 JS가 기준과 바이트 일치. PNG 17개 Git blob 일치. AP Table Engine 3표 유지 |
| 병합·배포 | NOT_RUN | Draft 검수 단계 |

| 문항 | 채택한 SVG 계획 | 공식 영수증 SHA-256 |
|---|---|---|
| 05 | q05-solution.plan.json | 2712d40f5bd75495291faaf2980e5d7881e80bd9fc09da33c2e2430078d9884b |
| 09 | q09-solution.plan.json | db079c7b1e023ef70b128dfc4f6c6091cfea5b16a09a3ba0fa5e52e1c3ecd030 |
| 10 | q10-solution.plan.json | daa770d8f45c824cfe240b541ea29ddb91896aca44a10d606f862a8dcc2ff900 |
| 11 | q11-solution.plan.json | 1d2ca5684a35deb44b70e3fabcb12660981c63144422dcc0d7a213459d925d89 |
| 12 | q12-solution.plan.json | 90448b6f1e4ae6731aa8428caec26b8f5da1f75cd4989e0471c10f9b4e85aa82 |
| 13 | q13-solution-components.plan.json | 660911f04b8ed67a577ecd5a6dd0a555480ebb82718a67d295cd54d75fa8b94d |
| 14 | q14-solution-net.plan.json | 82ddbb7f22377430b9ad39524cf79e82ede44e0fcb28a38f46c5b2a5bb58047f |
| 19 | q19-solution.plan.json | 156428140b5e278ce2febee5456e8631b2bceebaabbd8937b7867ef02e054a79 |
| 21 | q21-solution.plan.json | b021ca2cbdf012bfd18547c87e4cb994d99a4bb010e541d402fbb0a67b2a8f9a |
| 22 | q22-solution.plan.json | 701480c5b4fd1a24eb40cc88d35aaaab2170e52a70cfb4bf2dac2d7ec6539fa2 |
| 23 | q23-solution.plan.json | 1af449eaf2bf724b709a9d8652fd13aaa3f0a875f0a3b504c7570ec50dddfafd |

수학 대조: 09는 두 합동 사다리꼴 72+72, 10은 다섯 삼각형 예시와 180(n−2) 유도, 11은 겹쳐 센 대각선 AC·AD·BC·BD 네 개와 64, 12는 구면 7/8 및 사분원 세 면을 확인했다. 19는 A 300개/B 200개와 상대도수 0.24·0.12·0.28, 21은 세 선분의 같음과 75°·35°·70°, 22는 바깥 반지름 15, 구멍 반지름 5, 높이 30, 23은 도수 1·5·8·6·4·1과 양쪽 누적 6명·5명을 확인했다.

## 실제 학생 화면

공식 학생 직접 링크 형식으로 Chrome에서 각 모드 23문항을 캡처했다. 학생 이미지 요청은 로컬 작업트리의 동일 PNG·SVG 바이트로 재현했다. 배포용 카탈로그 색인과 SVG 대체문구 샤드 2개는 로컬에 없어 JS의 대체텍스트 경로로 표시됐다.

| 뷰포트·화면 | 문항 | 표시 | 판정 |
|---|---:|---|---|
| 1440px 시험 | 23 | 17 PNG, 3표, 정답 노출 0 | PASS |
| 1440px 해설 | 23 | 11 SVG, 3표, 작은칠판·정답 23 | PASS |
| 390px 시험 | 23 | 17 PNG, 3표, 정답 노출 0 | PASS |
| 390px 해설 | 23 | 11 SVG, 3표, 작은칠판·정답 23 | FAIL — 쪽 번호와 본문 6곳 겹침 |

390px 해설 겹침 문항 3., 5., 8., 12., 14., 19.. 기준 HEAD에서도 6곳이 재현됐다(3., 6., 9., 11., 14., 19.). 공용 해설 화면에서 쪽 번호 배치를 수정한 뒤 재검해야 한다. SVG 이미지 누락·잘림·해설과의 직접 겹침, 수식 오류, 표 가로 넘침은 관측되지 않았다.

원본 JS Git blob f8e869304a8913c2b8869c6726d7e05d30692d28 → 2be961f061629d4dbf6f8770f5df28023bac5f96. 캡처와 원시 영수증은 작업트리의 .tmp/stage6에 보존한다. 배포 후 화면 검증은 NOT_RUN.
