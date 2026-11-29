# SVG 공장 운영 안내 (집 PC, 2026-11-24 현행)

어느 창(세션)에서든 이 문서대로 이어 간다. 저장소 쪽 요약은 `docs/agents/visual-svg.md` "현행 흐름 (2026-11-24)" 절이다.
원칙: 쉽게·넓게·빠르게·변화하게. 그림이 통과하면 모아 두지 않고 바로 운영 병합한다. 문항은 그림 없이도 먼저 들어간다.

## 0. 역할과 모델
- **plan(그림 설계 JSON)은 외부 저가 모델이 쓴다. Sonnet은 plan을 쓰지 않는다**(사용자 규칙).
  - 1순위 DeepSeek `opencode-go/deepseek-v4.1-flash` — 월 한도(11-24에 소진, 약 21일 뒤 초기화).
  - 2순위 Gemini 3.8 Flash — Antigravity CLI `C:\Users\USER\AppData\Local\agy\bin\agy -p "<프롬프트>" --model gemini-3.8-flash --effort high`, cwd `C:/AI_WS/tmp/luna-cwd`. 첨부·긴 지시는 프롬프트에 **절대경로**로 적어 agy가 직접 열게 한다. 호출당 약 4분.
    - stderr `empty conversation id` → 5분 뒤 재시도. `RESOURCE_EXHAUSTED 429 Individual quota` → 15분 간격 재시도(무료/AI Plus 계정은 주간 기본 한도, 원장님이 계정 교체·업그레이드). **결제·업그레이드는 원장님 몫.**
  - 3순위 Codex(루나) `C:/Users/USER/AppData/Local/OpenAI/Codex/bin/<해시>/codex.exe exec` (11-24 한도, 11-28 초기화).
  - 셋 다 막히면 원장님께 "Sonnet이 plan을 써도 되는지" 묻는다(임의로 바꾸지 않는다).
- **렌더는 저장소 엔진만.** 손·스크립트 SVG 조립 금지.
- 엔진이 못 그리는 꼴이 나오면 번호 보고로 끝내지 않고 **바로 엔진 기능을 공통으로 추가**(예제 plan·테스트·AUTHOR_GUIDE·골든 게이트, 별도 PR) → 그 문항을 그린다.
- 메인(Claude 루트)은 PR을 PNG 표본으로 확인하고 즉시 병합한다. 수정·검수 작업자는 Sonnet 하위 에이전트(워크트리).

## 1. 폴더
- `labor/ds` — DeepSeek 파이프라인(lib.mjs MODEL, write-plans.mjs, repair.mjs, render.mjs, ds-call.mjs, dsslots 공용 한도 8).
- `labor/ds-gem` — 같은 파이프라인의 Gemini판(lib.mjs `MODEL='agy:gemini-3.8-flash'`, ds-call.mjs에 agy 분기). 수리용 사본: `ds-gem-fix`, `ds-gem-fl`(fixloop 전용), `ds-q2-gem`, `ds-q3-gem`.
- `anti-out/_ds-*` — 렌더 결과. 각 폴더의 `RESULT.tsv`(PASS|FAIL, 키, 코드, svg 경로)가 게시의 입력.
- `factory/pub-orig/autopub.mjs` — 기출 해설 그림 자동 게시(작업 폴더 `pub-auto-wt`, HOLD.tsv).
- `factory/pub-sim/autopub.mjs` — 유사 시험지 자동 반입·빈 그림 자리 채우기(작업 폴더 `pub-sim-wt`, HOLD.tsv, MISSING.tsv, auto-exam-excluded.tsv, autopub-ledger.json). 원본은 `origin/antigravity/judgment-out-20261119`.
- `factory/repair-gem/` — Gemini 수리. `FIXED.tsv`(키·svg·plan·사유, 두 autopub이 읽음), `fixloop.mjs`(정답 노출 상시 수리).
- `r0-gate-cache` — 골든 게이트 캐시(`GOLDEN_GATE_CACHE`).

## 2. plan 쓰기 → 렌더 (대량)
```
cd D:/AP-svg-factory/labor/ds-gem          # DeepSeek이면 labor/ds
node write-plans.mjs --keys-file queue/<목록>.txt --chunk 5 --concurrency 4   # --retry-failed, --repair
node repair.mjs --keys-file <실패 목록> --keys-out <성공 목록>
node render.mjs --keys-file queue/<목록>.txt --slots-n 2        # 이미 렌더한 키는 건너뜀, --rerender로 강제
```
- 키 형식: `<시험지 stem>-q<번호>-problem|solution`. 결과는 `NIGHT_OUT`(기본 lib.mjs OUT_ROOT)/RESULT.tsv.
- **plan을 다 쓸 때까지 렌더를 미루지 않는다**: 쓰는 동안 20분마다 `render.mjs`를 같은 목록으로 돌려 나온 plan만 렌더(예: 메인 scratchpad의 gem-stream-render.sh).
- 대기열을 넣기 전에 **이미 main에 그림이 있는 키는 뺀다**(중복 작업 방지).
- 동시 렌더는 4개 기본(다른 렌더가 같이 돌면 줄임).

## 3. 게시 → 병합
- `node factory/pub-orig/autopub.mjs [--max-exams 50] [--dry]` / `node factory/pub-sim/autopub.mjs [--dry] [--stems f] [--test]` — 마지막 줄 `PR <번호> <head sha>` / `NONE` / `ERROR`.
- 메인 루프(사본 `factory/merge/`, README 참고): `autoloop.sh`가 30분마다 두 autopub을 돌려 PR을 `merge-queue.tsv`에 붙이고, `merge-now.sh`가 2분마다 사전검사(`prlc.cjs`: origin/main의 svg-language-contract로 새 SVG 검사, 접근성 표기 누락은 막지 않음) 뒤 `gh pr merge --merge --match-head-commit <sha>`.
- 정답이 보이는 문제 그림만 HOLD.tsv로 빼고 시험지는 넣는다. 해설 그림은 정보 우선(정답 보여도 됨).
- 등록기(archive-main-auto-meta, 학원 PC 러너)는 연속 병합에도 멈추지 않는다(#2839 이후). 학생 사이트 릴리스도 학원 러너.

## 4. 수리
- `node factory/repair-gem/fixloop.mjs --loop --interval 15` — pub-sim HOLD의 정답 노출 행을 Gemini로 고쳐 FIXED.tsv에 넣고, 두 번 실패하면 `FIXLOOP_GAVE_UP`. "그림 모양이 곧 정답"은 자동으로 못 거르니 새 FIXED는 PNG 표본 확인.
- 자동 반입에서 빠진 시험지(auto-exam-excluded.tsv)는 원문 최소 수정(뜻 불변, 수학 확인)으로 고쳐 넣고 그 줄을 지운다. 검사를 약하게 만들지 않는다.

## 5. 감시·정리
- `labor/render-watchdog.ps1` — 10분마다, 40분 넘게 돌고 `--out`에 30분 새 파일이 없는 render-plan.mjs 묶음만 끈다. 기록 `render-watchdog.log`, 꺼진 묶음 키 `hung-rerender.tsv` → `render.mjs --keys-file <키> --rerender`로 다시.
- 프로세스 정리 전 CPU 확인, 남의 라인 프로세스는 건드리지 않는다. 고아 `python -` 루프 금지.
- 워크트리: 병합되면 바로 지운다. 지우기 전 junction을 끊는다(`Get-ChildItem -Recurse -Force -Attributes ReparsePoint` 깊이 제한 없이 → `cmd /c rmdir`), 삭제는 `git worktree remove`만. `Remove-Item -Recurse` 금지. `.tmp` robocopy /MOVE 금지.
- 새 워크트리의 python 의존: 루트 `.tmp/apmath-visual-engine/dependencies`를 junction으로 연결해 쓰고 끝나면 끊는다. playwright는 `GEOMETRY_NODE_MODULES`.

## 6. 엔진 변경
- 결함 종류 단위로 공통 층(label_layout 등)에, 기능을 켰을 때·실패했을 때만 동작(기존 그림 바이트 동일). 쓰지 않은 다른 종류 1개로 확장 확인. 예제 plan·테스트·AUTHOR_GUIDE.
- 골든 게이트: REGRESSED·CLIPPED·NOT_RUN 0, DIFFERENT는 비교 시트를 눈으로. 별도 Sonnet 검수(바뀐 부분·관련 테스트만) 뒤 병합.
- node 아카이브 테스트는 워크트리 루트에서 돌린다(하위 폴더면 TEMPORARY_WORKSPACE_REQUIRED).

## 7. 진행·남은 일 (11-24 23:50 KST 기준)
**11-24에 끝낸 것:** 기출 해설 그림 약 1,280장·유사 그림 약 2,700장 운영 병합, 유사 시험지 약 360개 반입(그림 없는 기출 유사 38개 포함 #2894), 2기말 원본 그림 재작업 16건 완료(#2882·#2896), 중1 입체도형 세트 8문항(#2866·#2868), 엔진 기능 4개(관통 구멍 #2867, 눈금 지시선 #2856, 비스듬한 callout #2888, 축 문자 눈금 #2895) — SVG 엔진 테스트 실패 0, 문서 정리(#2887·#2889).
**돌고 있는 것(토큰 거의 안 씀):** 즉시 병합·30분 자동 게시 루프(메인 세션, 사본 factory/merge/), Gemini 666문항 plan 쓰기(509 처리: plan 323·실패 186, 렌더 PASS 208, 체인 PID 37828·writer 28048), 20분 스트림 렌더, 정답 노출 fixloop(44064), 렌더 감시.
**남은 일**
1. 유사 그림 빈자리 906키(pub-sim/MISSING.tsv) — Gemini/DeepSeek 한도 풀리는 대로 plan→렌더→자동 채우기. Gemini 666 중 plan 실패 186은 repair로 한 번 더.
2. 정답 노출 보류: 유사 HOLD 32키(fixloop 처리, FIXLOOP_GAVE_UP은 엔진·plan 수동), 기출 해설 HOLD 487행은 사유 확인 필요(대부분 옛 보류일 수 있음).
3. 고등 유사 드라이브 원고 약 164개 반입 — 일요일 장기 작업(Opus 지휘+Sonnet 8, JS 변환과 메타를 한 번에, 그림 없이 반입). 메모: hs-similar-drive-intake-sunday.
4. 유형은행 기하 544문항(`C:/AI_WS/tmp/typebank/intake/figures-todo-all.json`) → 미적분II 그림: AI Studio 라인 유형은행 병합 뒤.
5. 손볼 것: 21 순천여고 수II q10 가로형(`axisScale:{"x":1,"y":"1/2"}`), 입체감 약한 그림(19 신흥중 중3 q19 정사면체 등), autopub ` | | ` 표 규칙은 고침(11-24).
6. 나중: 유사 612 보류 브랜치 정리, SCALE_GUIDANCE 69, q11 desc, golden-gate 후속(head-only clip).
**모델 한도(11-24 밤):** DeepSeek 월 소진(약 21일), Gemini 계정 주간 한도 반복(원장님이 계정 교체), Codex 11-28 초기화, Claude 주간 3% — 새 작업은 일요일까지 최소.
