# SVG 재렌더 실패·게시 보류 수리 인계

기존 원격 수리 장부를 기준으로 만들었다. 첫 17묶음은 recovery-rerender-final-summary-20261203.md, 후속 38–43배치는 second-b*-rerender-final-20261203.md를 먼저 확인한다. 원배치 장부의 실패·보류 행은 더 최근 판정과 최신 main을 대조해 현재 남은 것만 선택한다.

44·45 추가 수리 대상은 아래 22건이다. 44배치 렌더 실패 12건·게시 보류 9건, 45배치 렌더 실패 1건이다. 검수 통과 28건은 이미 #4247(24건)·#4248(4건)의 병합 대기열에 있으므로 이 수리 목록에서 제외했다.

44·45 렌더 기준 main `a0249d65a0a390b62ea928879ef2e2dd6d8da569`, plan 기준 `fd1ed8fdd982aef509d8fdae6dab40bc3f11bb2b`. 아래 plan SHA-256은 관측한 렌더의 입력 판본이다. 최신 main의 대상 문항과 브랜치의 현재 plan을 수리 직전에 다시 확인한다.

| 배치 | 상태 | 문항·역할 | 관측 사유 |
| --- | --- | --- | --- |
| 44 | 렌더 실패 | `23_강남여고_1학기_중간_고2_수학I_유사-q19-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / tick-x-10-label |
| 44 | 렌더 실패 | `21_신흥중_2학기_기말_중2_유사-q7-solution` | compose / DIMENSION_CROSSES_STROKE / DIMENSION_CROSSES_STROKE:dAC:rC, DIMENSION_CROSSES_STROKE:dCE:rC |
| 44 | 렌더 실패 | `24_향림중_2학기_중간_중2_유사-q17-solution` | compose / REGION_LEADER_NO_INNER_SPOT / rIBE-label |
| 44 | 렌더 실패 | `24_향림중_2학기_중간_중2_유사-q23-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / aACD-label |
| 44 | 렌더 실패 | `23_강남여고_1학기_중간_고2_수학I_유사-q20-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / overlay-line-lone-equation |
| 44 | 렌더 실패 | `23_금당고_1학기_중간_고2_수학I_유사-q16-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / overlay-callout-cZ |
| 44 | 렌더 실패 | `23_매산중_1학기_기말_중2_유사-q24-solution` | compose / LABEL_NEAREST_CURVE_MISMATCH / LABEL_NEAREST_CURVE_MISMATCH:curve-g-equation |
| 44 | 렌더 실패 | `23_이수중_2학기_중간_중2_유사-q23-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / dAB-label, dBH-label |
| 44 | 렌더 실패 | `23_향림중_2학기_중간_중2_유사-q24-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / E-name |
| 44 | 렌더 실패 | `21_신흥중_2학기_기말_중2_유사-q9-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / dAB-label, dBC-label, dDE-label, dIH-label, I-name |
| 44 | 렌더 실패 | `21_연향중_2학기_기말_중2_유사-q10-solution` | compose / REGION_LEADER_NO_INNER_SPOT / target-label |
| 44 | 렌더 실패 | `23_매산중_1학기_기말_중2_유사-q22-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / count3 |
| 45 | 렌더 실패 | `21_연향중_2학기_기말_중2_유사-q12-solution` | compose / LAYOUT_INVENTORY_INCOMPLETE / dAG-label |
| 44 | 게시 보류 | `23_강남여고_1학기_중간_고2_수학I_유사-q11-solution` | 주기 4가 중요한데 두 폭 그래프에 x 눈금이나 한 주기의 시작·끝 표시가 없어 그림에서 주기를 확인하기 어렵다. |
| 44 | 게시 보류 | `23_신흥중_2학기_중간_중2_유사-q7-problem` | alt는 B와 D의 직각을 표시한다고 하나 실제 두 화면 그림에서 두 수직점 모두 직각 표시가 확인되지 않는다. |
| 44 | 게시 보류 | `23_연향중_2학기_중간_중2_유사-q11-problem` | AC 전체 길이 8cm가 대각선 중심 E의 오른쪽 EC 구간에 붙어 EC=8cm로 오인할 수 있다. |
| 44 | 게시 보류 | `24_향림중_2학기_중간_중2_유사-q18-solution` | 일반 평행사변형의 임의 배치임에도 실물에서 직사각형과 45°를 제시하고 예시임을 밝히지 않아 주어진 조건으로 오해할 수 있다. |
| 44 | 게시 보류 | `23_강남여고_1학기_중간_고2_수학I_유사-q18-solution` | 풀이의 교점 A·B가 실제 그래프에 좌표만 있고 이름이 없어 내분 관계와 풀이 문장을 연결하기 어렵다. |
| 44 | 게시 보류 | `23_강남여고_1학기_중간_고2_수학I_유사-q20-problem` | y=m 선이 x축과 겹쳐 m=0인 것처럼 보이고 오른쪽 로그곡선이 y=m에 이르지 않아 발문에서 지정한 교점 D가 그림에 성립하지 않는다. |
| 44 | 게시 보류 | `23_매산중_1학기_기말_중2_유사-q20-solution` | 동생의 결승점 (180,1200)과 달리 형의 결승점 C(150,1200)은 점만 있어 두 사람의 결승 시각을 그림에서 비교하기 어렵다. |
| 44 | 게시 보류 | `23_연향중_2학기_중간_중2_유사-q2-solution` | LANG_OR_ALT_FAIL |
| 44 | 게시 보류 | `23_강남여고_1학기_중간_고2_수학I_유사-q6-solution` | 대체 텍스트는 수평 점선이 x=2/3에서 끝나고 y축까지 이어지지 않는다고 하나 실물 점선은 x=2/3을 지나 왼쪽으로 이어진다. 표시와 설명을 일치시켜야 한다. |

## 정확한 입력 경로

- `23_강남여고_1학기_중간_고2_수학I_유사-q19-solution` · `archive/exams/similar/high/h2/1mid/23_강남여고_1학기_중간_고2_수학I_유사.js` 19번 solution · plan `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q19-solution.plan.json` · SHA-256 `e6edb55ba73bb8e1a0ed52a8c33a18f793735f833004534bafc3344f16dc8c58`
- `21_신흥중_2학기_기말_중2_유사-q7-solution` · `archive/exams/similar/middle/m2/2final/21_신흥중_2학기_기말_중2_유사.js` 7번 solution · plan `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q07-solution.plan.json` · SHA-256 `b59546bb8931a167f6ff98e3e6d26052510b08a628ee3ae6f83450a99609d2e0`
- `24_향림중_2학기_중간_중2_유사-q17-solution` · `archive/exams/similar/middle/m2/2mid/24_향림중_2학기_중간_중2_유사.js` 17번 solution · plan `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q17-solution.plan.json` · SHA-256 `d10a9f9b6aeed251e80a5f2f0c3aa9ec06e73212d2aec44669741097ee563d70`
- `24_향림중_2학기_중간_중2_유사-q23-solution` · `archive/exams/similar/middle/m2/2mid/24_향림중_2학기_중간_중2_유사.js` 23번 solution · plan `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q23-solution.plan.json` · SHA-256 `6e293255319b7a3ad1dcb3fa0dc800de78cb7bf621b8e4ce4b2e0d82b15273a9`
- `23_강남여고_1학기_중간_고2_수학I_유사-q20-solution` · `archive/exams/similar/high/h2/1mid/23_강남여고_1학기_중간_고2_수학I_유사.js` 20번 solution · plan `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` · SHA-256 `dff2fd71a46e04860704f44972440528c669b07326041f2ae75d24946498b4b6`
- `23_금당고_1학기_중간_고2_수학I_유사-q16-solution` · `archive/exams/similar/high/h2/1mid/23_금당고_1학기_중간_고2_수학I_유사.js` 16번 solution · plan `archive/tools/geometry-equation/production/plans/23_금당고_1학기_중간_고2_수학I_유사/q16-solution.plan.json` · SHA-256 `8da0249b34bfff8c1077120961411cf0e4666946601870e847cc564f7489e582`
- `23_매산중_1학기_기말_중2_유사-q24-solution` · `archive/exams/similar/middle/m2/1final/23_매산중_1학기_기말_중2_유사.js` 24번 solution · plan `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q24-solution.plan.json` · SHA-256 `0ad5d38571d3b7c4c138d8981fd9fd4e397c57e35e324b9106be3b931ff47f67`
- `23_이수중_2학기_중간_중2_유사-q23-solution` · `archive/exams/similar/middle/m2/2mid/23_이수중_2학기_중간_중2_유사.js` 23번 solution · plan `archive/tools/geometry-equation/production/plans/23_이수중_2학기_중간_중2_유사/q23-solution.plan.json` · SHA-256 `a0cefd6021361f59851a5e2456d270169b16a8d89c4cb081291580be9f854402`
- `23_향림중_2학기_중간_중2_유사-q24-solution` · `archive/exams/similar/middle/m2/2mid/23_향림중_2학기_중간_중2_유사.js` 24번 solution · plan `archive/tools/geometry-equation/production/plans/23_향림중_2학기_중간_중2_유사/q24-solution.plan.json` · SHA-256 `bfdd9770b6affb983c768840c1a2bde69662cd97b96e69a7d749700a71b081b2`
- `21_신흥중_2학기_기말_중2_유사-q9-solution` · `archive/exams/similar/middle/m2/2final/21_신흥중_2학기_기말_중2_유사.js` 9번 solution · plan `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중2_유사/q09-solution.plan.json` · SHA-256 `1e9671de2733c3962344f4b924eb79cd613e2bd1380e41f58ec1ba7e44436f28`
- `21_연향중_2학기_기말_중2_유사-q10-solution` · `archive/exams/similar/middle/m2/2final/21_연향중_2학기_기말_중2_유사.js` 10번 solution · plan `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q10-solution.plan.json` · SHA-256 `0d81c0dee07f98422c40fabaf6b5c916d68c780c014e0f7835d4748c0b59162b`
- `23_매산중_1학기_기말_중2_유사-q22-solution` · `archive/exams/similar/middle/m2/1final/23_매산중_1학기_기말_중2_유사.js` 22번 solution · plan `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q22-solution.plan.json` · SHA-256 `b90422d2f40a068df9c389d5efcd8a27c1fa9bcabf235cb0073d870834ddf722`
- `21_연향중_2학기_기말_중2_유사-q12-solution` · `archive/exams/similar/middle/m2/2final/21_연향중_2학기_기말_중2_유사.js` 12번 solution · plan `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중2_유사/q12-solution.plan.json` · SHA-256 `5b100f31d60137a9ce970d3daa55975e5b76925ecfe43c0ad7369245b99f4a33`
- `23_강남여고_1학기_중간_고2_수학I_유사-q11-solution` · `archive/exams/similar/high/h2/1mid/23_강남여고_1학기_중간_고2_수학I_유사.js` 11번 solution · plan `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q11-solution.plan.json` · SHA-256 `99b75e828a6e75ba8ce9371a7113bfaca7ae37c8d1be58bb6b1db4ea3b2b7ad4`
- `23_신흥중_2학기_중간_중2_유사-q7-problem` · `archive/exams/similar/middle/m2/2mid/23_신흥중_2학기_중간_중2_유사.js` 7번 problem · plan `archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_유사/q07-problem.plan.json` · SHA-256 `93ee52ba8ec60a50188a01de0d5fe67d9d03ec55807c150be6d9920d89cdbabb`
- `23_연향중_2학기_중간_중2_유사-q11-problem` · `archive/exams/similar/middle/m2/2mid/23_연향중_2학기_중간_중2_유사.js` 11번 problem · plan `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/q11-problem.plan.json` · SHA-256 `0ce04f5b2084947eea65c0cfb9dbdf03d23b35c83645f83a206499ad86aaadde`
- `24_향림중_2학기_중간_중2_유사-q18-solution` · `archive/exams/similar/middle/m2/2mid/24_향림중_2학기_중간_중2_유사.js` 18번 solution · plan `archive/tools/geometry-equation/production/plans/24_향림중_2학기_중간_중2_유사/q18-solution.plan.json` · SHA-256 `5d416b2ab4bef4a2c95661214e31ed7f04a4381f0ce62b8c34b5c62f978b58d4`
- `23_강남여고_1학기_중간_고2_수학I_유사-q18-solution` · `archive/exams/similar/high/h2/1mid/23_강남여고_1학기_중간_고2_수학I_유사.js` 18번 solution · plan `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q18-solution.plan.json` · SHA-256 `bddfd8f0e4b20b8db52ab28bfc309563eda51459329ce042d296d6676c51ea3a`
- `23_강남여고_1학기_중간_고2_수학I_유사-q20-problem` · `archive/exams/similar/high/h2/1mid/23_강남여고_1학기_중간_고2_수학I_유사.js` 20번 problem · plan `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q20-problem.plan.json` · SHA-256 `e0700a0e4f7a5cae903078c7a4dc45b26ae1156948df14b90fecbf52a558e763`
- `23_매산중_1학기_기말_중2_유사-q20-solution` · `archive/exams/similar/middle/m2/1final/23_매산중_1학기_기말_중2_유사.js` 20번 solution · plan `archive/tools/geometry-equation/production/plans/23_매산중_1학기_기말_중2_유사/q20-solution.plan.json` · SHA-256 `73f095fe83ea6e44f2d858914d11cdcdeb92c7893630fe5c0747232d2070a0c6`
- `23_연향중_2학기_중간_중2_유사-q2-solution` · `archive/exams/similar/middle/m2/2mid/23_연향중_2학기_중간_중2_유사.js` 2번 solution · plan `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/q02-solution.plan.json` · SHA-256 `9e7a2aa002668cf27cf4cb4cc44f5f2204fbd22cb5575111d97469454f50ab48`
- `23_강남여고_1학기_중간_고2_수학I_유사-q6-solution` · `archive/exams/similar/high/h2/1mid/23_강남여고_1학기_중간_고2_수학I_유사.js` 6번 solution · plan `archive/tools/geometry-equation/production/plans/23_강남여고_1학기_중간_고2_수학I_유사/q06-solution.plan.json` · SHA-256 `8ab8d506d545cb1f983993bbb5c25089cb165f04600d1c28bdbe53759ab5c86a`
