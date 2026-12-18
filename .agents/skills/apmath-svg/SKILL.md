---
name: apmath-svg
description: AP Math 문제·해설 SVG 그림을 저장소 엔진으로 만들고(plan → render-plan → 언어 계약 → PNG 확인 → JS 연결·자료 PR) 고칠 때 쓰는 실행 카드. Claude·Codex(GPT) 공통 본문.
---

# AP Math SVG 실행 카드 (Claude·GPT 공통)

이 파일이 SVG 스킬의 유일한 본문이다. Claude Code 진입점 `.claude/skills/svg-engine/SKILL.md`는 이 파일만 가리킨다. 고칠 때는 이 파일만 고친다.
정본과 최신 사용자 범위를 우선한다. 아래 단계는 작업별로 적용한다. plan만 요청받으면 작성·형식 확인에서 끝내고, 게시와 엔진 개발은 각각 승인 범위에서만 수행한다.

- 운영 정본: [docs/agents/visual-svg.md](../../../docs/agents/visual-svg.md) (맨 위 "정본" 절, "현행 흐름" 절)
- 작성 정본: [AUTHOR_GUIDE.md](../../../archive/tools/geometry-equation/production/AUTHOR_GUIDE.md) (그림 필요 판정 §2, plan 종류 §3, 오류 코드별 조치 §6, 맨 아래 "plan 계약 전문")

## 1. plan 쓰기

- 문항(발문·보기·정답)과 풀이를 먼저 확정하고, plan의 모든 값은 현행 JS에서 가져온다. 짐작으로 채우지 않는다.
- 문제 그림과 해설 그림은 따로 판정하고 plan도 따로 쓴다. 필요 없으면 `{"status":"EXEMPT","reason":"…"}`, 엔진이 못 그리면 `{"status":"UNSUPPORTED","reason":"…"}`.
- 같은 형태의 통과 사례(`archive/tools/geometry-equation/ops/golden/<item>/plan.json`)를 본떠 값만 바꾼다.
- 렌더 전 형식 검사: `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <plan.json…>`

## 2. 엔진 렌더 (저장소 루트에서)

- 한 문항: `node archive/tools/geometry-equation/production/render-plan.mjs --item item.json --plan plan.json --out <out> --accept-scored 1` (`item.json` = `{"sourcePath":"archive/exams/….js","ordinal":N}`)
- 묶음: `node archive/tools/geometry-equation/production/render-plan.mjs --manifest <packetDir> --out <out> --accept-scored 1 --exam-batch 4` (한 시험지 그림이 Archive 페이지를 나눠 씀, 결과는 하나씩과 같다)
- 결과 `<out>/figure-result.json`의 `status`: `ARCHIVE_BOUND`(그림 `figure-solution.svg` 완성, 점수 통과분은 `scoreGate` 동반), `EXEMPT`/`UNSUPPORTED`, `FAILED`(→ AUTHOR_GUIDE §6대로 plan만 고쳐 다시).
- 새 작업 트리에서 의존성이 없으면 `GEOMETRY_NODE_MODULES`(playwright가 든 node_modules)를 지정한다.

## 3. 언어 계약 검사

- `archive/tools/svg-language-contract.cjs`의 `validateSvgStudentLanguage(svgText, {assetRef})`가 `PASS`여야 한다. 예:
  `node -e "const c=require('./archive/tools/svg-language-contract.cjs');const f=process.argv[1];const r=c.validateSvgStudentLanguage(require('fs').readFileSync(f,'utf8'),{assetRef:f});console.log(r.status,JSON.stringify(r.errors||[]))" <svg>`
- 학생에게 보이는 글자에 내부 용어(svg·source·debug 등)가 들어가면 막힌다. 검사를 약하게 만들어 통과시키지 않는다.

## 4. PNG 확인

- `node archive/tools/geometry-equation/ops/svg-m1/svg2png.cjs <svg> <png> 600`으로 PNG를 만들어 **직접 눈으로** 발문·정답·해설과 대조한다(묶음이면 표본 1~3장 + 의심 건).
- 기준은 "학생이 PC·휴대폰에서 읽고 이해할 수 있는가": 값·라벨이 맞는지, 잘림·겹침·안 보이는 선이 없는지.

## 5. JS 연결·자료 PR

- 통과한 그림만 연결한다: `node archive/tools/geometry-equation/ops/tools/publish-figures.mjs <rows.json> <worktreeRoot> --apply` (해설 `solutionImage*` 네 필드, `solutionImageScale`이 있으면 함께). 시험지 단위 게시는 `ops/svg-m1/publish-exam.py`. 아직 없는 자산 경로는 JS에 쓰지 않는다.
- 자기 작업 폴더(worktree)에서 커밋 → PR → 병합 대기열. 시험지 30~50개 단위로 묶어 올린다. 루트 체크아웃은 main 전용.

## 6. 금지와 기본값

- **신규·교체 그림은 공식 엔진이 기본이다.** 삽화형·엔진 미지원 필수 그림은 [수동 SVG 폴백 가이드](../../../docs/agents/manual-svg-fallback.md)의 조판·선 스타일·검수 계약을 따른다.
- **좋은 원본 이미지를 비엔진 SVG로 갈아끼우지 않는다.** 이유: 2026-11-29 GPT 캠페인에서 원본 PNG를 색 가는 선 SVG로 바꿔 휴대폰에서 선이 안 보였다. 원본이 흐리거나 잘린 경우에만 엔진으로 새로 만들어 교체한다(visual-svg.md "품질이 낮은 기존 그림의 SVG 교체").
- **문제 그림에 정답 노출 금지**(구하는 값·풀이로 얻는 점·정답 암시 표시를 넣지 않는다; 그림 모양이 곧 정답이면 그림 없이 둔다). **해설 그림은 정보 우선**(정답이 보여도 된다, 과정 정보를 최대로).
- 엔진 라인 규칙(이름만, 상세는 AUTHOR_GUIDE): 문제 그림 검정 기본, 길이 호 표시.
- 면 채움은 기본 없음(흰 바탕). 선 색 구분은 그대로 쓴다.
- **엔진이 못 그리면 공통 기능을 보완한다.** 예제 plan·테스트·AUTHOR_GUIDE를 함께 갖춘다. 필요한 수동 그림은 공식 조판기와 같은 종류의 엔진 선 스타일을 사용하고, `ENGINE_CAPABILITY_PENDING`과 수동 폴백 장부를 이어 둔다.
