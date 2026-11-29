# 병합·게시 루프 (공용 사본)
- 지금 도는 원본은 SVG 라인 메인 세션 scratchpad에 있다. 그 세션이 끝나면 여기 사본으로 이어 간다.
- merge-queue.tsv(`<pr> <sha>`)와 merge-done.txt는 새로 만들어 시작한다. 두 루프를 동시에 둘 띄우지 않는다.
- `bash merge-now.sh &` : 2분마다 대기열 PR을 prlc.cjs 사전검사(origin/main 언어 계약 사본 lcmod/, 낡으면 `git show origin/main:archive/tools/svg-language-contract.cjs > lcmod/svg-language-contract.cjs`) 뒤 `--match-head-commit`으로 병합.
- `bash autoloop.sh &` : 30분마다 pub-orig·pub-sim autopub → PR을 대기열에.
- `bash gem-stream-render.sh &` : Gemini 666 plan을 20분마다 렌더.
- 전체 안내: ../../README-PIPELINE.md
