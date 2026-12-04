# VISUAL_AUDIT — 21_풍덕중_1학기_기말_중2_유사

- 기준 main: a34a3cecc4ff266da8fc5a7a2695599e8b365ff7
- JS blob: fcddba9bf44043654950358e6580e30cba440b9d
- 27문항 / 54축: REQUIRED 0, BENEFICIAL 18, EXEMPT 32, BLOCKED 4.
- 기존 문제 SVG 12개 연결 보존. q15·q20·q27은 도형 외형에 의한 정답 단서 가능성 검토 기록 (픽셀 검사 NOT_RUN). q15 이등분선은 네 교점이 서로 다른 경우의 대표 도형이며 마름모의 퇴화 경우를 일반화하지 않음.
- q10, q25-(4) 원문/해설 결함 CONTENT_OPEN, P/S 양축 BLOCKED. JS 수정 금지. q25 나머지 소문항까지 기존 보존.
- 신규 도형의 자유 좌표는 발문의 길이·각·비례 관계를 만족하는 대표 구성; 해설 교점·중점 등은 파생 노드. 독립 좌표 계산으로 각·길이·평행·직각·넓이 및 구간 순서, sourceQuote/mappedTo 확인. 공식 shallow/full lint, DRAWN_FEATURE_PARITY 렌더, 비렌더 테스트, 정규 git diff: NOT_RUN (후속 Codex).

|q|P|S|검산·판정 근거|
|---|---|---|---|
|q01|EXEMPT 발문·보기 충분|EXEMPT 식·정의 또는 기존 그림 충분|2x−6y+1|
|q02|EXEMPT 발문·보기 충분|EXEMPT 식·정의 또는 기존 그림 충분|① x²−4|
|q03|EXEMPT 발문·보기 충분|EXEMPT 식·정의 또는 기존 그림 충분|A+B+C=2|
|q04|EXEMPT 발문·보기 충분|EXEMPT 식·정의 또는 기존 그림 충분|높이 2x−3y|
|q05|EXEMPT 발문·보기 충분|EXEMPT 식·정의 또는 기존 그림 충분|②③|
|q06|EXEMPT 발문·보기 충분|EXEMPT 식·정의 또는 기존 그림 충분|② a<b|
|q07|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|x<4, 1·2·3|
|q08|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|④ x≤−1|
|q09|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|a=−5|
|q10|BLOCKED CONTENT_OPEN|BLOCKED CONTENT_OPEN|CONTENT_OPEN: −1<a≤2, 0·1·2 모두 가능|
|q11|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|x=50,y=11, 합61|
|q12|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|ㄱㄷㄹㅁ; ㄴ 반례|
|q13|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|CE=11, CD=8, DE=3|
|q14|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|AO=3,BO=4, 합7|
|q15|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|직사각형; 네 교점이 서로 다른 경우|
|q16|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|55°+70°=125°|
|q17|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|등변사다리꼴→마름모|
|q18|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|등변사다리꼴 대각선 불이등분|
|q19|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|①⑤|
|q20|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|정사각형|
|q21|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|DAC=DEC=12, ABC=14|
|q22|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|ABD=18, ABO=12, ADO=6|
|q23|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|A≥7|
|q24|EXEMPT 발문·보기 충분|BENEFICIAL 신규 plan|최대1.5km|
|q25|BLOCKED CONTENT_OPEN|BLOCKED CONTENT_OPEN|CONTENT_OPEN: (4) AB∥DC 및 AD=BC는 평행사변형도 가능|
|q26|EXEMPT 기존 SVG|EXEMPT 식·정의 또는 기존 그림 충분|마름모·직사각형·정사각형|
|q27|EXEMPT 기존 SVG|BENEFICIAL 신규 plan|SSS 합동, ∠A=∠D=90°|

## 기존 SVG blob (XML 구조 확인; 픽셀 NOT_RUN)
- q11: 3d2c55d3dd6719c1671d14c162a4d0f6ae5ad300
- q12: 1364792deb35ee1f003d7f0da00b64c13b5bffbb
- q13: fcf28fa4b57b6ef1abdb7ddf9593f194cf5875c0
- q14: 58c88d6f744f630ce37238bba3945db9896817e6
- q15: 4c79e7d8666dc0045360ebaea3e7e51a7f71a992
- q16: 527ad865ad3ed9c2bc5a8f5fc24142a3dfa298f0
- q19: c1e035aa6af76fd41d9c72cbe17a2aa233ca5cf4
- q20: bbc18372e4882628417bd2b75d41d897323751eb
- q22: a7abc1859f50c4122eaa8a208d92d66dbae1914b
- q25: c38a95041c49f978d5cad624dadece30499ebfc0
- q26: 7fb79f1292e3b076c8bfcd4888ef664481f4e61d
- q27: edd98f6abe15956731375ce1abdd74acbae9cfad

기존 JS·SVG·PNG·메타·4-slot·엔진 및 타 WIP 불변. #956 EVIDENCE_DEBT 보존. 열린 PR 188건 경로 확인, #956 기존 부분 확인 한계 유지.
