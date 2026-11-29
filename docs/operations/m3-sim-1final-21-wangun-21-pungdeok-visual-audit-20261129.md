# 중3 1학기 기말 유사 — 21 왕운중·21 풍덕중 SVG production plan 독립 감사 (2026-11-29)

## 범위·원격 선정 증거

- 정확한 원본 JS: `archive/exams/similar/middle/m3/1final/21_왕운중_1학기_기말_중3_유사.js` 및 `archive/exams/similar/middle/m3/1final/21_풍덕중_1학기_기말_중3_유사.js`. 최신 `window.questionBank`를 JS 실행 컨텍스트에서 파싱하여 각각 **23문항/46축**, **24문항/48축**, 합계 **47문항/94축**을 재계산했다. 연속 id 1–23/1–24, 원본 P 이미지 연결 2+5=7건을 실물 확인했다.
- 착수 당시 최신 `origin/main` = **`dd10a837de74d6c18cf87042fa3bb9c61b100f01`** (앞서 인계된 `748cc57...`에서 이동). 별도 worktree `work/m3-sim-1final-21-wangun-pungdeok-20261129`; 루트 main을 직접 커밋하거나 변경하지 않음.
- 열린 PR API `/pulls?state=open&per_page=100&page=1,2`: 94/94건(각각 94·0건), 전 PR에 대해 `list_pr_changed_filenames`(각 PR의 **전 페이지** 수집) 94/94 완료, 실패·누락 0건. 실제 변경 파일 경로 **4,162건, 고유 4,016경로**. 두 stem의 정확한 원본 JS, `archive/assets/images/<stem>/`, 레거시 `<stem>_plans/`, 공식 `production/plans/<stem>/`, 이 감사 문서 및 관련 경로와 직접 충돌 **각각 0건**.
- 최신 원격 Git tree에서 두 공식 `production/plans/<stem>/`의 파일 0개를 개별 직접 확인. 기존 처리한 정확한 JS 경로 목록에 두 대상 없음. 중3 `similar/middle/m3/1final`로 기출·고교 대상 아님.
- 사전 실제 열람: 루트/`archive` AGENTS, `docs/agents/{common,visual-svg,typebank-figure-plan-execution,git-evidence,outcome-method-review}.md`, 실제 `production/AUTHOR_GUIDE.md`의 해당 capability·계약·골든 예시. 신규 손 SVG·직접 조립 생성기 미사용. 원본 JS/SVG/이미지·레거시 plan·타 시험지 파일 **불변**.

## 축별 판정·출력 합계

| 학교 | 문항 | P축 | S축 | REQUIRED | BENEFICIAL | EXEMPT | BLOCKED | 실제 실행형 plan |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 왕운중 | 23 | 23 | 23 | 2 | 7 | 37 | 0 | 9 |
| 풍덕중 | 24 | 24 | 24 | 6 | 10 | 31 | 1 | 16 |
| **합계** | **47** | **47** | **47** | **8** | **17** | **68** | **1** | **25** |

`EXEMPT`는 실제 도형을 추가해도 각 축의 계산·추론을 명료화하지 않거나 정보를 중복하는 경우에 한해, 아래 개별 근거로 판정했다. 모든 `REQUIRED`/`BENEFICIAL`에는 공식 실사용 plan이 1개씩 있다. `BLOCKED`에는 가짜 plan을 만들지 않았다. 아래 그림 제작 여부와 **학생 화면 완료는 다르다**.

### 왕운중 전 문항 P/S 개별 판정 (23×2)

| q | P축 판정 및 고유 근거 | S축 판정 및 고유 근거 |
|---|---|---|
| 01 | EXEMPT — 각 보기의 사탕값·원 넓이·약수 개수 등이 식으로 서술돼 공간 배치를 필요로 하지 않음 | EXEMPT — 약수 개수 함수가 이차다항식이 아님을 반례로 구별하는 과정이며 개형이 판정 근거가 아님 |
| 02 | EXEMPT — 단일 이차식에서 정수 대입을 하는 대수 판별 | EXEMPT — `(2a+7)(a−1)=0`과 정수 제한을 수식으로 바로 확인 가능 |
| 03 | EXEMPT — 다섯 인수분해 항등식의 참·거짓 비교는 문자식만 검사 | EXEMPT — 세 번째 식의 부호 반전 계산이 전부이며 도형이 등식을 입증하지 않음 |
| 04 | EXEMPT — 공통인수 `3x−1`의 영점 대입 조건이 모두 명시됨 | EXEMPT — `x=1/3` 대입으로 a,b를 구하는 과정은 기하 요소가 없음 |
| 05 | EXEMPT — 주어진 꼭짓점형 함수와 속성 선택지로 참·거짓 판별 가능 | BENEFICIAL `q05-solution` — 꼭짓점 왼쪽 증가·오른쪽 감소를 포물선으로 확인 |
| 06 | EXEMPT — 네 양의 계수와 한 음의 계수 목록의 차이만 비교 | EXEMPT — 평행이동은 이차항 계수를 유지하므로 계산·부호 대조만 필요 |
| 07 | EXEMPT — `(x+5)²=8`에서 근의 곱만 구하는 대수 문제 | EXEMPT — `25−8=17`은 켤레 곱이므로 그림은 해설 중복 |
| 08 | EXEMPT — 주사위 눈 정수 1~6과 중근 조건이 완전 명시 | EXEMPT — 가능한 순서쌍 `(2,2),(3,4)` 전수 대입이 핵심, 확률 그림이 아님 |
| 09 | EXEMPT — 두 경계 함수와 후보 계수가 수식에 완비됨 | BENEFICIAL `q09-solution` — `1/2 < 2/3 < 1`에 따른 세 포물선 폭 차이를 한 좌표계에 그림 |
| 10 | EXEMPT — x축 대칭 부호와 주어진 x=−1만으로 결론 도출 | BENEFICIAL `q10-solution` — 양·음 계수의 두 포물선을 실제 x축 반사로 대조 |
| 11 | EXEMPT — 분수계수 이차방정식의 두 근 차를 직접 구함 | EXEMPT — 판별식 `304=16·19`와 근의 차는 수식 계산으로 끝남 |
| 12 | EXEMPT — y절편 6과 3사분면 미통과를 기울기 부호로 판정 | EXEMPT — 가능한 기울기 −3/2,2 중 음수 선택을 부호 계산으로 충분히 설명 |
| 13 | EXEMPT — 꼭짓점형 식이 축 x=1/3과 감소 구간을 명시적으로 결정 | BENEFICIAL `q13-solution` — 꼭짓점 오른쪽에서 감소하는 모습을 시각적으로 확인 |
| 14 | REQUIRED `q14-problem` — 실제 원본 V(2,0), P(0,−4) 두 점의 그래프 정보 없이는 a,p 결정 불가 | BENEFICIAL `q14-solution` — 두 좌표와 y절편을 함께 보여 계수 −1과 이동량 −2의 유도를 돕는다 |
| 15 | EXEMPT — 주어진 평행이동 벡터 (−3,+4)와 최초 꼭짓점을 문자로 충분히 정의 | EXEMPT — 꼭짓점 (3,2)→(0,6), 계수 −5 계산이 전부여서 추가 곡선은 장식 |
| 16 | EXEMPT — 두 근 −1,4가 발문에 제시된 대수 변형 | EXEMPT — `4x²+3x−1` 인수분해에서 차 5/4가 바로 나옴 |
| 17 | REQUIRED `q17-problem` — ㉠·㉡ 상대 개형·방향·폭이 선택지 판단에 필수인 원본 SVG | BENEFICIAL `q17-solution` — a 양수·g 음수의 폭 차이를 예시 계수 3/−1로 비교 |
| 18 | EXEMPT — 정수근 조건은 `7k=m²`로 전부 표현됨 | EXEMPT — 두 자리에서 `k=28,63` 열거가 완전하며 수직선은 핵심정보를 추가하지 않음 |
| 19 | EXEMPT — 물로켓 높이식·200m 경계·시간 단위를 식으로 완전 제공 | BENEFICIAL `q19-solution` — 높이 200m 수평선과 t=2,8의 교점을 보여 머무는 구간 설명 |
| 20 | EXEMPT — 한 근 α의 역수를 더하는 문자식만 등장 | EXEMPT — `α²−5α+1=0`을 α로 나눈 항등식이 정답을 직접 증명 |
| 21 | EXEMPT — 완전제곱식 풀이의 ❶~❺ 순서가 표에 주어짐 | EXEMPT — 제곱완성의 각 항 이동·근호 계산은 같은 표의 수식으로 충분 |
| 22 | EXEMPT — 두 이차방정식을 표로 명시해 두 해집합의 교집합을 구함 | EXEMPT — `{1/3,−1}∩{1/3,2}`라는 순수 대수 비교이며 축 그래프 불필요 |
| 23 | EXEMPT — k단계의 `(k+3)`각형과 변·대각선 합을 문자로 명시 | EXEMPT — 일반 n각형 대각선 공식 `n(n−3)/2` 대입이 핵심이라 특정 도형 작도는 n=15일 때 중복 |

### 풍덕중 전 문항 P/S 개별 판정 (24×2)

| q | P축 판정 및 고유 근거 | S축 판정 및 고유 근거 |
|---|---|---|
| 01 | EXEMPT — 등호의 유무·차수 비교가 문제 전부임 | EXEMPT — ④ 정리 시 `6x²+x−1=0`이 됨을 식으로 직접 검증 |
| 02 | EXEMPT — x 후보 −2~4를 모두 발문에 열거 | EXEMPT — `x(x−4)=0`의 근 0,4를 고르는 대수 과정만 존재 |
| 03 | EXEMPT — 다섯 방정식에서 중근 여부를 식으로 표현 | EXEMPT — ③ `(x−6)²=0` 이외는 두 서로 다른 근을 가진다는 인수 확인 |
| 04 | EXEMPT — 제곱완성의 두 상수 a,b 선택 문제 | EXEMPT — `x²−8x=5`에 16을 더하는 산술이 전부 |
| 05 | EXEMPT — 근의 공식에 대입할 세 계수 제공 | EXEMPT — 판별식 20의 근호 정리가 주된 사고 과정 |
| 06 | EXEMPT — 높이 함숫값을 0.4초에 계산하는 대입 문제 | EXEMPT — −0.8+2.4+12=13.6이 직접 검산돼 높이 그래프 불필요 |
| 07 | EXEMPT — 다섯 계수의 부호·절댓값만 비교하면 폭 비교 가능 | EXEMPT — `a<0` 중 절댓값 최대 4라는 간단 분류가 완결됨 |
| 08 | EXEMPT — 두 근의 비 2:3과 계수 비교가 순수 방정식 문제 | EXEMPT — `3r²−10r+8=0`과 두 r값 계산만 필요 |
| 09 | REQUIRED `q09-problem` — 이등변 표식·36°·B 이등분선·D 위치가 닮음 대응을 결정 | BENEFICIAL `q09-solution` — AD=BD=BC와 72° 각을 동일 길이 눈금으로 비교 |
| 10 | EXEMPT — 네 상황의 식 차수가 명시돼 그림 판단이 불필요 | EXEMPT — 다각형·원기둥·사다리꼴은 2차식, 자전거 거리 1차식임을 전개해 확인 |
| 11 | REQUIRED `q11-problem` — 세 반원과 ‘색칠한’ 영역 및 AB=12, BC=x의 위치가 필수 | BENEFICIAL `q11-solution` — 큰 반원에서 두 작은 반원을 빼는 영역을 실제 원호로 분할 |
| 12 | EXEMPT — 중근 판별식 조건을 문자 k로 직접 도출 | EXEMPT — `(k−3)²=100`에서 13과 −7의 합만 계산 |
| 13 | EXEMPT — 서로 바꾼 일차항·상수항의 식을 문자만으로 형성 | EXEMPT — 변형 방정식에 x=5 대입→k=−5→원식 인수분해로 종료 |
| 14 | EXEMPT — 리그전 모든 팀 쌍을 하나씩 세는 조합식 문제 | EXEMPT — `n(n−1)/2=45`의 유일 양의 정수해 n=10을 식으로 입증 |
| 15 | **BLOCKED — 원본 P SVG에 전체 식 `y=−(x−4)²+7`이 직접 적혀 있어 답인 꼭짓점 (4,7)·축 x=4를 노출** | EXEMPT — 원식 자체가 이미 꼭짓점형으로 표시돼 해설의 추가 도형은 독립 학습정보를 주지 않음 |
| 16 | EXEMPT — 주어진 꼭짓점형 함수만으로 사분면을 대수 판정 가능 | BENEFICIAL `q16-solution` — y절편 음수·제1사분면 꼭짓점의 위치로 실제 제2사분면 미통과를 확인 |
| 17 | EXEMPT — 함수식과 다섯 속성 문장으로 잘못된 축을 구분 | BENEFICIAL `q17-solution` — 꼭짓점 (1,3), y절편 (0,5), x=1 축의 실제 위치 시각화 |
| 18 | EXEMPT — 평행이동 불변 계수·단조 경계 x=3·점 (6,5)가 모두 명시 | BENEFICIAL `q18-solution` — 계산된 꼭짓점 (3,−4)와 주어진 (6,5)가 한 곡선 위임을 대조 |
| 19 | REQUIRED `q19-problem` — ‘오른쪽 그림’ 파일은 없지만 조건만으로 결정되는 OABC 사각형 배치가 학생의 넓이 해석에 핵심 | BENEFICIAL `q19-solution` — OB 대각선으로 높이가 서로 다른 두 삼각형을 나눠 5+45/2 확인 |
| 20 | REQUIRED `q20-problem` — 원본에 없는 ‘오른쪽 그림’의 A,D 포물선·B,C x축 직사각형을 주어진 조건으로 복원 | BENEFICIAL `q20-solution` — 실제 둘레32인 A(2,12),D(6,12), B,C를 수치 좌표로 대조 |
| 21 | EXEMPT — k와 꼭짓점의 직선 조건은 주어진 식만으로 결정 | BENEFICIAL `q21-solution` — k=4일 때 네 사분면을 지나고 y절편이 음수인 그래프를 보여 줌 |
| 22 | REQUIRED `q22-problem` — 원본 직사각형의 16·24 치수·P,Q 이동방향·직각 표식이 삼각형 배치에 필수 | BENEFICIAL `q22-solution` — t=3과 t=5의 두 서로 다른 삼각형을 한 직사각형에 표시 |
| 23 | EXEMPT — 포물선의 이동·x축 반사·두 주어진 점이 식에 충분히 나타남 | EXEMPT — `a+3=4`, `b=(6−4)²−9`만 대입하는 풀이여서 개별 그래프 3개는 절차 중복 |
| 24 | REQUIRED `q24-problem` — 원점 O, A(8,0), 미지 꼭짓점 P의 포물선 원본 그림이 문제의 전제 | BENEFICIAL `q24-solution` — P(4,−8)과 삼각형 OPA의 밑변8·높이8을 함께 표시 |

## BLOCKED 독립 증명과 완료 게이트

- **풍덕중 q15 P만 BLOCKED (1축).** 원본 P SVG `archive/assets/images/21_풍덕중_1학기_기말_중3_유사/q15-problem.svg`를 원본 그대로 직접 PNG 변환해 관찰하면 그림 상단에 `y=−(x−4)²+7`이 나타난다. 이 식의 꼭짓점은 **(4,7)**, 축의 방정식은 **x=4**(완전제곱식 자체에서 즉시 확인)로 선택지 **⑤**를 그대로 지시한다. 원문 질문은 바로 이 꼭짓점·축을 묻는다. 곡선의 개형만 보고 학생이 추론하는 문제가 아니라, SVG의 본문 텍스트가 답을 선노출한 상태다. 이미지·JS 원본은 사용자 범위 밖이므로 임의 수정하지 않는다. 따라서 이 축의 제작을 ‘정상 제작 완료’로 바꾸지 않는다. q15 S는 식을 읽는 것으로 충분하므로 EXEMPT, 문제지 전체 완료는 BLOCKED 유지.
- **풍덕중 q11의 원본 기하 축척 위험**은 위 BLOCKED와 별도 `DRAWN_FEATURE_PARITY=PARTIAL`: 원본 SVG 픽셀은 BC=5, AC=7 비례로, 음영의 기하 넓이는 **35π/4(=8.75π)**이지만 눈에 보이는 영역 라벨은 **8π**. 발문과 해설이 뜻하는 참값은 BC=4·AC=8이며 원본 그림은 비축척 개형으로 다루어야 한다. 수치 조건이 정해진 표본과 새 plan의 실좌표(BC=4)가 원본 픽셀과 다르므로 **원본 픽셀 parity PASS 아님**. 원문 텍스트로 구해야 할 값의 유일성은 유지돼 q11 자체를 원문 수학 오류라고 단정하지 않는다.
- 실제 신규 SVG 렌더, 학생 화면, A4 인쇄 검증이 불가했고 q15 P BLOCKED가 남으므로 **두 시험지의 전체 완료 선언 및 Windows 큐 체크를 보류**한다.
- **Windows 큐: 미접근 / 상태 미확인 / 체크·변경 없음**. 열거나 조회하거나 수정하지 않았다.

## 전 문항 독립 수학 재풀이 (정답·해설을 전제하지 않은 계산 47/47)

| 학교·q | 독립 계산·반례·검산 및 얻은 정답 |
|---|---|
| 왕운 01 | ① x², ② 4πx², ④ 5πx², ⑤ x(x−3)/2는 2차; ③ 약수 개수는 예컨대 x=1,2,3,4에서 1,2,2,3으로 이차다항 규칙이 아님. ③ |
| 왕운 02 | `2a²+5a−7=(2a+7)(a−1)` → 정수 a=1. ① |
| 왕운 03 | ③ 우변 `(4a+b)(4a−b)=16a²−b²`, 좌변은 `−16a²+b²`; 나머지 네 식 전개 일치. ③ |
| 왕운 04 | x=1/3을 각 다항식에 대입, a=1,b=14 → ab=14. ④ |
| 왕운 05 | 꼭짓점 (−4,0), 계수 −1/3; 증가 x<−4, 감소 x>−4. 증가 구간을 거꾸로 적은 ⑤ |
| 왕운 06 | 평행이동으로 2차항 계수 불변. ①③④⑤는 +4, ②만 −4 → ② |
| 왕운 07 | `(x+5)²=8`, 두 근 `−5±2√2`; 곱 `25−8=17`. ③ |
| 왕운 08 | 중근 조건 `a²=3b−a`; a=1..6에서 b 정수 1..6인 쌍 `(2,2),(3,4)`만. ② |
| 왕운 09 | 아래로 볼록 계수 c>0, 포물선 사이 `1/2<c<1`; 선택지 c=2/3만. ④ |
| 왕운 10 | a=−5/2(−1 대입), x축 대칭 b=+5/2; 차 −5. ① |
| 왕운 11 | `4x²−16x−3=0`; 근 `2±√19/2`, 차 √19. ② |
| 왕운 12 | 점 대입 `2a²−a−6=(2a+3)(a−2)=0`; 제3사분면을 피하려면 a<0 → −3/2. ① |
| 왕운 13 | `y'=−(x−1/3)`의 부호 또는 꼭짓점형 대칭으로 감소 x>1/3. ② |
| 왕운 14 | 원본 그래프 V(2,0), P(0,−4); p=−2, a=−4/4=−1, a−p=1. ④ |
| 왕운 15 | 꼭짓점 (3,2)→(0,6); 평행이동으로 a=−5, b=0,c=6, 합1. ⑤ |
| 왕운 16 | 원식 `(x+1)(x−4)=x²−3x−4`→a=−3,b=−4; `−4x²−3x+1=0`의 근 −1,1/4, 차5/4. ⑤ |
| 왕운 17 | ㉠ a>0 좁은 위로 열린 포물선, ㉡ 음수 계수이고 더 넓음 → 유일한 −a/3. ③ |
| 왕운 18 | `(x−4)²=7k`; 두 자리 정수 k에 7k가 제곱수일 조건 `k=7t²`: 28,63만 →91. ⑤ |
| 왕운 19 | `−5t²+50t+120≥200 ⇔ (t−2)(t−8)≤0`; `[2,8]` 길이6초. 답6초 |
| 왕운 20 | `4α²−20α+4=0`, α≠0; α²−5α+1=0을 α로 나눠 `α+1/α=5`. 답5 |
| 왕운 21 | `(x−3/2)²=3/2` → `x=(3±√6)/2`. 서술형 정답 일치 |
| 왕운 22 | 첫째 `3x²+2x−1=(3x−1)(x+1)` ⇒ 1/3,−1; 둘째 `3x²−7x+2=(3x−1)(x−2)` ⇒ 1/3,2; 교집합 1/3 |
| 왕운 23 | n=k+3, `n+n(n−3)/2=105` ⇒ `(n−15)(n+14)=0`, n≥4 ⇒k=12 |
| 풍덕 01 | 등호 유무와 최고차를 각 선택지에서 정리하면 ④만 `6x²+x−1=0`인 이차방정식. ④ |
| 풍덕 02 | `x²−4x=x(x−4)=0`에서 0,4(둘 다 허용된 목록). ② |
| 풍덕 03 | ③ `x²−12x+36=(x−6)²`, 나머지 네 방정식은 서로 다른 근. ③ |
| 풍덕 04 | `x²−8x−5=0`, `(x−4)²=21`: a=−4,b=21. ④ |
| 풍덕 05 | `x=(6±√(36−16))/2=3±√5`. ① |
| 풍덕 06 | `h(0.4)=−5·0.16+6·0.4+12=13.6`. ⑤ |
| 풍덕 07 | 위로 볼록은 계수 음수, ② −1/3, ③ −1/2, ④ −4 중 절댓값 최대4. ④ |
| 풍덕 08 | 근 2r,3r이면 a+4=5r,4a=6r²; `3r²−10r+8=(3r−4)(r−2)=0`. a=8/3,6, 합26/3. ① |
| 풍덕 09 | 꼭짓각36→밑각72, B를36+36 분할. AD=BD=BC=4, 닮음 `AB/BC=BC/DC`; x(x−4)=16→x=2+2√5(양의 해). ① |
| 풍덕 10 | ㄱ n(n−3)/2, ㄴ 3πx², ㄷ (x+2)²은 2차, ㄹ 12x는 1차 → ㄱㄴㄷ. ④ |
| 풍덕 11 | BC=x, AC=12−x; `18π−π[(12−x)²+x²]/8=8π` → `(x−4)(x−8)=0`; AC>BC ⇒x<6 ⇒x=4. ③ |
| 풍덕 12 | `x²+(k−3)x+25=0` 중근 ⇒ `(k−3)²=100`, k=13,−7 합6. ⑤ |
| 풍덕 13 | 교환한 식 `x²+(k−1)x−k=0`에 x5 대입 →25+5k−5−k=0 ⇒k=−5; 원식 `(x+6)(x−1)=0`, 1,−6. ② |
| 풍덕 14 | `n(n−1)/2=45` ⇒n²−n−90=0 ⇒양의 팀수10. ② |
| 풍덕 15 | 원본 SVG에 `y=−(x−4)²+7` 전체 식을 표시. 꼭짓점 (4,7), 축 x=4 ⇒선택지 ⑤. **답 일치하지만 P 정답 선노출 BLOCKED** |
| 풍덕 16 | `y=−(x−3)²/2+2`의 y절편 −5/2, 꼭짓점 (3,2). x<0에서 y<0, x>0에 y>0/음수 구간 존재 ⇒1,3,4사분면. ⑤ |
| 풍덕 17 | `2x²−4x+5=2(x−1)²+3`; 꼭짓점 (1,3), y절편 (0,5), 축 x=1 →틀린 ③ |
| 풍덕 18 | 평행이동으로 x²계수1, 감소→증가 경계3 ⇒`(x−3)²+q`; (6,5) 대입 q=−4. ② |
| 풍덕 19 | B=(2,−9), A=(0,−5), C=(5,0), O=(0,0). 신발끈 면적 `|0−(−10−45)|/2=55/2`. ③ |
| 풍덕 20 | A=(t,−t²+8t), D=(8−t,−t²+8t), 0<t<4. 둘레 `2[(8−2t)+(−t²+8t)]=32` ⇒(t−2)(t−4)=0 ⇒t=2, A=(2,12). ⑤ |
| 풍덕 21 | 꼭짓점 `(−k,−k²/2−k)`, x+y=−16 ⇒k=4 또는−8. k=−8은 x<0일 때 y>0이므로 제3사분면 누락, k=4만 네 사분면. ① |
| 풍덕 22 | 시간 t에서 PB=16−2t, BQ=3t; 넓이 `3t(8−t)=45` ⇒(t−3)(t−5)=0, 모두 0<t<8. 3초·5초 |
| 풍덕 23 | 이동·반사 뒤 `y=(x−a−3)²−9`; (0,7) 대입 `(a+3)²=16`, a>0 ⇒a=1. (6,b) ⇒b=−5 |
| 풍덕 24 | (8,0) 대입 32+8a=0 ⇒a=−4. 꼭짓점 P=(4,−8), OA=8, 높이8 ⇒면적32 |

## 실제 원본 SVG와 픽셀 역변환 검증 (7건)

원본 7개를 실제 열고 Inkscape로 PNG 변환하여 그림 자체를 눈으로 확인했으며 `<circle data-role="point" cx cy>`의 원본 픽셀을 직접 추출했다. **원본 SVG의 보이는 좌표와 설명을 검증한 결과이며 신규 SVG를 렌더했다는 뜻이 아니다**.

| 원본 P SVG | 실제 픽셀→수학 좌표 역검산·식별자 대응 | 차이·정적 DRAWN_FEATURE_PARITY |
|---|---|
| 왕운 q14 | V 픽셀 (326.281746,132.469577)↔(2,0), P (98.845238,435.718254)↔(0,−4); x변환 113.718254 px/단위, y변환 75.812169 px/단위, 곡선 y=−(x−2)²을 두 점에서 다시 검산. 신규 plan V/P 및 계수와 일치 | 원본은 비등방 시각 배율; 신규 실제 렌더 parity **NOT_RUN**, 정적 좌표·곡선 필드 대응만 REVIEWED |
| 왕운 q17 | 원점에서 위로 열린 `y=ax²`와 아래로 열린 `g`의 두 획, 위쪽은 좁고 아래쪽은 넓음. 신규 `graphPlan.pieces` 양계수·`referenceCurves[0]` 음계수로 대응 | 원본 그래프 자체에는 ㉠/㉡ 대신 `y=ax²`/`g` 라벨이 존재. 엔진 기본 함수명은 별도 표기 → 원본 라벨 정적 parity **PARTIAL**; 실제 렌더 NOT_RUN |
| 풍덕 q09 | B=(77.711265,463.571429), C=(342.288735,463.571429)→4cm이므로 66.144368px/cm. A=(210,56.428571)→(2,약6.155367), D=(291.758936,308.056628)→(약3.236068,약2.351141). `AB=AC=2+2√5`, `BC=BD=AD=4`, ∠A≈36° 대조 | 네 점·BD·등변 눈금·각·4cm 모두 엔진 노드·선분·표식으로 정적 연결. 근사 좌표 오차 10⁻⁶cm 수준, 렌더 parity NOT_RUN |
| 풍덕 q11 | A=(56.428571,265.026507), C=(293.928571,265.026507), B=(463.571429,265.026507); 33.928571px/cm → AC=7, BC=5, 원본 호 반지름 6/3.5/2.5. 면적 35π/4인데 그림 표기는 8π | **원본 기하 비례와 원문 8π 불일치(정적 parity PARTIAL)**. 신규 plan은 계산된 AC8/BC4·반지름 6/4/2와 실제 원호 3개·차집합 영역을 소비 필드로 작성. 원본을 수정하지 않음 |
| 풍덕 q15 | 실제 SVG 그림 상단에 `y=−(x−4)²+7`을 노출, 꼭짓점 위치 y=7 및 x눈금2·6 | **P BLOCKED 정답 선노출**. 해당 P plan 제작·원본 교체 없음. 원본 파일 존재를 parity PASS로 쓰지 않음 |
| 풍덕 q22 | A=(109.975448,102.570895), B=(109.975448,277.429105), C=(372.262761,277.429105), D=(372.262761,102.570895). x·y 공통 배율 10.928638px/cm → AB16·BC24. P=(109.975448,146.285448), Q=(175.547276,277.429105)→원본은 t=2 위치 | 신규 P plan 같은 t=2 비결정적 예시 배치, S plan은 풀이 두 시각 t3/t5를 의도적으로 추가. 렌더 parity NOT_RUN |
| 풍덕 q24 | O=(91.425397,214.569048), A=(420.574603,214.569048), P=(256,543.718254). OA8→41.143651px/단위, P의 역변환은 (4,−8). 식 `(1/2)x²−4x`에 두 점 대입 성립 | 신규 P plan에서 O/A/P 세 점과 실제 이차곡선, S에서만 삼각형·높이·수치 좌표 추가. 렌더 parity NOT_RUN |

**원본 SVG 부재 사례**: 풍덕 q19·q20은 JS에 “오른쪽 그림”이라 적혀 있으나 `image` 필드 및 원본 SVG 경로가 없음. 본문 함수·점·직사각형 조건이 수학적으로 일의적으로 결정하므로 원본 누락 사실을 보존한 채 공식 P/S plan으로 개념 그림을 설계했다. **원본 SVG parity는 `NOT_COMPARABLE`, 실제 신규 렌더도 `NOT_RUN`**이다. 이미지의 빈 자리를 창작 조건이나 원본 복구 완료로 보고하지 않는다.

**의도적인 추가**: 왕운 q05/q09/q10/q13/q19 S의 교점·꼭짓점·비교곡선; 왕운 q14 S의 눈금과 q17 S의 계수 예시; 풍덕 q09 S의 길이·각 표식, q11 S의 수치 4cm, q16/q17/q18/q21 S의 꼭짓점·보조점, q19 S의 OB 대각선, q20 S의 꼭짓점 좌표, q22 S의 t3·t5 두 사례 선분·라벨, q24 S의 OPA 밑변·높이·음영은 모두 **해설 교육정보**이며 원본 P에 없던 요소다. 신규 P는 풀이 좌표·정답·면적 수치의 자동 라벨·캡션·접근성 선노출을 점검했으며, 풍덕 q15 기존 원본 선노출은 그대로 BLOCKED다.

## 공식 plan 전체 경로 및 실제 엔진 소비 필드 감사

기본 루트 `archive/tools/geometry-equation/production/plans/`. 아래 경로는 이 루트에 상대적이다. 25개 모두 `capability`, 계산 모델, 실제 graph/construction/planeMarks/overlays 소비 필드를 가지며, 설명용 상태 JSON이나 레거시 EXEMPT는 0개다.

| stem | 실제 `*.plan.json` 전체 파일명 |
|---|---|
| `21_왕운중_1학기_기말_중3_유사/` | `q05-solution.plan.json`, `q09-solution.plan.json`, `q10-solution.plan.json`, `q13-solution.plan.json`, `q14-problem.plan.json`, `q14-solution.plan.json`, `q17-problem.plan.json`, `q17-solution.plan.json`, `q19-solution.plan.json` |
| `21_풍덕중_1학기_기말_중3_유사/` | `q09-problem.plan.json`, `q09-solution.plan.json`, `q11-problem.plan.json`, `q11-solution.plan.json`, `q16-solution.plan.json`, `q17-solution.plan.json`, `q18-solution.plan.json`, `q19-problem.plan.json`, `q19-solution.plan.json`, `q20-problem.plan.json`, `q20-solution.plan.json`, `q21-solution.plan.json`, `q22-problem.plan.json`, `q22-solution.plan.json`, `q24-problem.plan.json`, `q24-solution.plan.json` |

- **실제 엔진 소비 그리기 항목 229개**(왕운 31, 풍덕 198). 집계 정의: 각 plan의 `mathPlan.nodes`, `displayPoints`, `displaySegments`, `displayLines`, `displayCircles`, `rightAngles`, `graphPlan.pieces/referenceCurves/referenceLines/requiredPoints/overlays.{points,segments,polygons,guides,lines}/regions`, `planeMarks.{angles,equalLengths,parallels,arcs,regions,expressionLabels,dimensions,textLabels}` 중 실제 존재하는 배열의 항목 수를 합산. 캡션·접근성·sourceConditions·newVisualInformation·chart 부재는 집계하지 않았다. 다만 모델 구축 노드와 그 출력 display 필드 양쪽을 **서로 다른 소비 단계**로 세므로, 229는 고유 눈에 보이는 형상 수는 아니다.
- **`sourceQuote` 정확 일치 25/25**: 모든 P/S의 문자열이 대응하는 최신 `window.questionBank[q].content`의 연속 부분문자열임을 별도 Node 체크로 확인. solution 전용 문구가 들어간 초기 8개 plan은 원문 발문에 실제 존재하는 인용으로 교정해 재확인했다.
- **`sourceConditions[].mappedTo` 실제 JSON 경로 대응 81/81**(왕운 25/25, 풍덕 56/56): `foo.bar[0].baz`를 실제 JSON 내부 객체로 탐색, 누락 경로 0. 가리키는 대상은 반드시 위 열거한 엔진의 계산·그리기 소비 배열 및 하위 속성으로 대조. 이 수치는 해당 조건의 **수학적 참 여부**의 자동 증명이 아니므로 위 47문항 독립 계산·7원본 픽셀 비교를 별도로 수행했다.
- 수학 정적 결속: 왕운 그래프의 계수(−1/3, 1/2, 2/3, 1, ±5/2, −1/2, −1, 3/−1, 물로켓 −5/50/120), 풍덕 그래프의 2차계수·근·꼭짓점, 풍덕 삼각형 36°·AB=AC·BD·BC=4, 세 반원 호의 반지름 6/4/2·차집합, 직사각형 AB16·BC24·두 시각별 PB/BQ, OPA 삼각형의 점 좌표·면적을 **단순 문자열이 아닌 실제 필드**에 묶음. 원본과 동일 픽셀 shape가 아닌 축은 `DRAWN_FEATURE_PARITY=PARTIAL/STATIC_REVIEWED`, 신규 실제 SVG parity **NOT_RUN**.

## 공식 lint / 직접 렌더 / 화면·출력

- 검사기 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`에 **실제 25개 plan 파일 경로를 각각 CLI 인자**로 전달한 완전 전수 실행. 초기 shallow 엔진 계약 오류는 수정 후 전체를 재실행하여 **shallow PASS/OK 25, FAIL 0, SKIP 0**.
- 동일한 25개 실제 파일로 `--shallow` 없는 full 전수 실행: **full PASS 0, FAIL 25, SKIP 0**. 모두 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf`를 열 수 없는 **`ENOENT`**, 계획의 개별 수학 오류라고 판정하지 않고 공통 **ENV_BLOCKED**로 따로 기록. 프로세스 exit1. 검사기·분모를 우회하지 않음.
- 공식 renderer 직접 실행(최신 워크트리에서):

  ```bash
  node archive/tools/geometry-equation/production/render-plan.mjs \
    --item .tmp/wangun-pungdeok-source-png/q14-wangun-render-item.json \
    --plan archive/tools/geometry-equation/production/plans/21_왕운중_1학기_기말_중3_유사/q14-problem.plan.json \
    --out .tmp/wangun-pungdeok-source-png/official-render
  ```

  실제 item의 `sourcePath`는 존재하는 왕운 JS, `ordinal=14`. **exit1, status FAILED, stage `measure`, code `ARCHIVE_PREFLIGHT_FAIL`**. detail: `browserType.launch: Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`. `/usr/bin/chromium`은 5,064바이트 POSIX 셸 래퍼, `/usr/lib/chromium/chromium`·`/opt/google/chrome/chrome` 본체는 `ENOENT`. output에는 `21_wangun_q14_production_probe-result.json`(진단) 및 `attempts.jsonl`(실행 로그) 존재, 신규 `*-solution.svg` **없음**, state JSON 없음. 산출물은 `.tmp`에만 존재하며 Git 미추적 증거로 커밋하지 않음.
- 공식 신규 SVG 렌더: **RENDER_NOT_RUN**(환경 의존성으로 실제 렌더 완료 불가). 신규 SVG 시각 parity **NOT_RUN**, 학생 화면 **NOT_RUN**, A4 인쇄/PDF **NOT_RUN**, 이미지 JS 연결·출고 **NOT_RUN**. 정적 shallow PASS를 SVG 검수 PASS로 주장하지 않는다.

## Git 병합·remote blob 증거 / 다음 사이클 인계

- **착수 origin/main** `dd10a837de74d6c18cf87042fa3bb9c61b100f01`; 외부 병합으로 먼저 `dfbd9eaaedf8048b11abfc2a6c91716309d33cd1`, 이어 **제작 PR 병합 직전** `304e6f03e2de83a4e833b1d68c39cc57b167324f`로 이동. 사이 변경 4+14파일과 이번 26파일은 비충돌. 각 PR의 실제 changed-file 경로를 전 페이지 재수집: **외부 열린 PR 94/94, 4,162경로, 고유4,016, 누락0**, 두 대상 직접 충돌0. 제작 PR 자신이 열린 뒤 **95/95, 4,188경로, 고유4,042**(이 중 자기 PR 26경로, 외부 직접 충돌0).
- **제작 PR [#3682](https://github.com/icefoxtail/AP------/pull/3682)** 정상 MERGED, 병합 SHA `577ea41aa53670ac036219f3a3bcd2e59ee80625`. 공식 plan 25+본 문서1 = **고유 변경 26개**. 병합 후 최신 원격 `main` fetch로 같은 SHA를 확인했다. 각 파일을 원격 GitHub `fetch_file`로 **개별 26번 본문을 읽고**, 원격 실제 Git blob SHA 및 본문을 로컬 `git hash-object` SHA 및 원본 본문과 개별 비교: **26/26 일치(각 SHA·본문 모두), 불일치0, 누락0**. 아래 표는 제작 PR 병합 직후의 26개 개별 remote Git blob SHA이며 감사 문서 항목은 이 보완 PR 이전 버전이다.

| 경로 아래 파일 | 원격 Git blob SHA | SHA·본문 |
|---|---|---|
| 왕운 `q05-solution.plan.json` | `cfab4fa181d5e1580c7a22fe0fc3c53f2fde454d` | 일치 |
| 왕운 `q09-solution.plan.json` | `c5c485d261f4e3cfcd8c253da53899145059b65e` | 일치 |
| 왕운 `q10-solution.plan.json` | `6e9abe5063db0a0cc0bec09fd3bedf95e8031a00` | 일치 |
| 왕운 `q13-solution.plan.json` | `fd615bfdbaad3c9db0ecf30cd81549617af0839c` | 일치 |
| 왕운 `q14-problem.plan.json` | `09b44fdd5513a7ef0987ddaf530362dc0258d529` | 일치 |
| 왕운 `q14-solution.plan.json` | `7fc988ae6e7db84270da18b9dae0a664eca46bc7` | 일치 |
| 왕운 `q17-problem.plan.json` | `53fd9088c079f767dd319c5da291953f4df724b0` | 일치 |
| 왕운 `q17-solution.plan.json` | `ee6399b23b21e751f1d5c7451708536f4c5a7fd3` | 일치 |
| 왕운 `q19-solution.plan.json` | `bfa0103ba4b12b9a8b1e647c86341f2852ba166a` | 일치 |
| 풍덕 `q09-problem.plan.json` | `aee3a411029ab5d8d15ca2f5cbdb1ec4385c3914` | 일치 |
| 풍덕 `q09-solution.plan.json` | `a4a48a1650aadf88270b8dcc0ded66327c7336c3` | 일치 |
| 풍덕 `q11-problem.plan.json` | `f1429a28a49ead0705ebec602e6a887bd6518a95` | 일치 |
| 풍덕 `q11-solution.plan.json` | `6a56aa13543d3f54a0070b483c31ee93070b17cc` | 일치 |
| 풍덕 `q16-solution.plan.json` | `60ca25860f95b6c9f61ad3ace7547fcf14cafa69` | 일치 |
| 풍덕 `q17-solution.plan.json` | `6efb36f7779c2e4f8623b27d4e1ef61ab3f2e2c2` | 일치 |
| 풍덕 `q18-solution.plan.json` | `66ed33849bac1cd4ee6169afa640cead0ffa879a` | 일치 |
| 풍덕 `q19-problem.plan.json` | `66e66bd695304d7b1e496870ca2837f96e6e89ad` | 일치 |
| 풍덕 `q19-solution.plan.json` | `616592daba46f484c9ae0ddec98edc2700d9217a` | 일치 |
| 풍덕 `q20-problem.plan.json` | `39de1acea00ef6e6e25f0792aa7f9e2234361dce` | 일치 |
| 풍덕 `q20-solution.plan.json` | `6ac1309f4d3541ef2d762888baae2215e7224062` | 일치 |
| 풍덕 `q21-solution.plan.json` | `072f2152ac4001afc265df3088d1f632cefac2bd` | 일치 |
| 풍덕 `q22-problem.plan.json` | `68875610002b31f8a6b1f09783d5f1efde09fae0` | 일치 |
| 풍덕 `q22-solution.plan.json` | `dd7a7b10bf4d51e5755480673761c58207f7d941` | 일치 |
| 풍덕 `q24-problem.plan.json` | `9cc07a3acfbdd6e1470c95192474aeab9c0f5af2` | 일치 |
| 풍덕 `q24-solution.plan.json` | `dfe9c507f04124460bc81951e36907d3579fa680` | 일치 |
| `docs/operations/m3-sim-1final-21-wangun-21-pungdeok-visual-audit-20261129.md` (제작 PR 버전) | `1f9bafb3d5054ca20cd450187643c4d3078e81e7` | 일치 |

위 파일명 중 `왕운` 경로는 `archive/tools/geometry-equation/production/plans/21_왕운중_1학기_기말_중3_유사/`, `풍덕` 경로는 `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/`를 접두로 갖는다. 보완 문서 버전은 신규 blob이 되므로 이 DOC_ONLY 정상 PR 병합 후 **최종 26개 고유 파일의 원격 readback을 다시 수행**한다.
- 다음 사이클 후보는 **이번 정확히 두 stem의 정상 PR 병합과 remote readback 이후** 최신 원격 Git tree와 열린 PR 전체 변경 경로를 다시 수집해 두 적격 JS만 선정한다. 다음 두 stem의 plan은 이 사이클에서 제작하지 않는다.
