# sim-gaps 인계 (2026-11-29 21:05 KST)

## 범위
유사 시험지(archive/exams/similar/**, 유형은행 제외)에서 그림이 필요한데(원본 기출 같은 번호에 그림 / 발문 "그림") **plan이 아예 없는** 문제 그림 빈자리. plan-census.json의 PLAN_ONLY_* 키는 render-farm 몫이라 제외.

## 결과
- PR #3640 (head eae06b962200790616a2e0f66382fd9fc98fa4c9) 19장 — MERGED, claim 해제함.
- PR #3649 (head 25c6adf6eb9e6d6128d8b1f402cf9bea0267dfd3) 10장 — MERGED, claim 해제함.
- PR #3655 (head 378b849fb74befb6a96a40c6ed40cdfe1009c379) 2장 — 대기열 등록. 병합 뒤 `bash D:/AP-par/tools/release.sh sim-gaps $(cat D:/AP-par/out/sim-gaps/js-pr3.txt)`.
- 26_왕의중_1학기_기말_중2_유사 q17: PASS인데 JS가 render-farm 선점 → D:/AP-par/out/handoff-render-farm.tsv에 남김.
- 21_풍덕중 q9: 정답 노출로 HOLD(plans → held/).
- 장부: result.tsv (MERGED/LINKED/PASS_HANDOFF/HOLD/SKIP).

## 남은 것: remaining.tsv (101키)
- note 비어 있고 src_plan 있음 27키: 같은 번호 원본 기출/다른 유사/해설 plan을 복사해 값만 바꾸면 됨(23_매산중 q21·q22 composite, 21_이수중 q3 solid, 21_팔마중 q1 composite, 21_연향중 q13 나선 직각삼각형, 해설 plan에서 문제 패널 덜기 23키 등).
- note 비어 있고 src_plan 없음 62키: plan 새로 작성 필요. 상당수는 표·조립제법·확률 계산·문장 설명이라 그림 불필요(EXEMPT)로 판정될 것. 그림이 실제로 도움 되는 후보: 23_연향중 2기말 중1 q16~q20(stat-chart 도수분포다각형), 22_연향중 2기말 q10·q11, 23_금당중 q6, 23_매산중 q1, 23_이수중 q3, 24_금당중 q21, 23_강남여고 수I q18·q21, 26_효천고 유사 q18, 24_팔마고 기말 q19, 26_팔마중 1기말 q9(성냥개비), 25_강남여고 유사 q16(입체).
- note "인라인 그림 있음": 발문에 이미 그림이 있어 건너뜀.

## 쓰는 법 (D:/AP-par/out/sim-gaps)
1. 측정: `node measure.mjs` → gaps.tsv(문제), gaps-solution.tsv. census 제외·plan 없는 키 = mine.tsv, 상세 = mine-info.json(`node info.mjs`, 몇 분 걸림).
2. 자료 보기: `node pk2.mjs <키...>` (발문·정답·원본·복사할 plan).
3. plan 쓰기: `node cp.mjs <키> <저장소 plan 경로> '<p를 고치는 JS>'` → plans/<키>.json. 색 지정 금지(문제 그림 검정 기본).
4. 렌더(동시 1): `node rp.mjs <태그>` — plans/ 중 새 것만 렌더, 결과 res/<키>.json, PNG png/<키>.png. PNG를 직접 본다.
5. 연결: keys 파일·js 목록 만들고 `bash D:/AP-par/tools/claim.sh sim-gaps <js...>` → `bash D:/AP-par/tools/refresh-own.sh sim-gaps js-prN.txt` → `node link.mjs keys-prN.txt paths-prN.txt` → `bash D:/AP-par/tools/commit-own.sh sim-gaps <브랜치> msgN.txt paths-prN.txt` → gh pr create → 대기열 `<번호> <sha>`.
- runs/a-*: 지시 변경 전 기존 plan 렌더 시도(중단·폐기, render-farm 몫). 무시.
- 관련 테스트: archive-inline-image-inventory 실패는 공유 폴더에서 다른 라인이 고친 원본 24_순천여고 q12 건(이 라인 무관).

## 22:00 추가 연장 (22:01~22:12)
- 22:01에 지시를 받아 남은 시간이 11분뿐이었다. 복사 가능 후보 두 개(26_강남여고 유사2 q7, 26_효천고 대수 유사2 q23)를 열어 보니 같은 번호 유사 plan이 EXEMPT여서 SKIP 처리했다(result.tsv). 새로 렌더하거나 PR로 낸 것은 없다.
- 복사 가능 25키가 remaining.tsv에 남아 있다. 대부분 해설 plan(qNN-solution.plan.json)에서 문제 패널만 덜어 쓰는 종류다(정답·풀이 요소를 빼야 함). 25_제일고 2중간 확통 6키는 stat-chart다.
- (22:20 연장) #3655 MERGED, claim 해제. 21_팔마중 2기말 중2 유사 q1(두 패널) PR #3677 head 6b3e1745b4727b6835d830c5c37327839e2265b6 대기열 — 병합 뒤 `bash D:/AP-par/tools/release.sh sim-gaps $(cat D:/AP-par/out/sim-gaps/js-pr4.txt)`. 26_동산중 1기말 q6 SKIP(정답 노출). 복사 가능 남은 23키(remaining.tsv, note 빈 칸·src_plan 있음).
