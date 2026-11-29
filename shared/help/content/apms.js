/* APMS(선생님 앱, apmath/index.html) 도움말 내용.
 *
 * 문구만 고칠 때: 아래 screens 안의 글만 바꾼다(코드는 건드리지 않는다).
 *  - screens.<화면 키>: title(패널 제목), cards(하고 싶은 일 카드), tour(처음 들어온 선생님에게 단추를 짚어 주는 걸음)
 *  - card: { title, lines: [세 줄 안팎], action: { label, targets: [{ sel: CSS 선택자, hint: 짚을 때 한 줄 }] }, image: { src, alt } (그림은 나중에) }
 *  - tour 걸음: { sel: CSS 선택자, text } — 화면에 그 요소가 없으면 그 걸음은 건너뛴다. 글 속 **굵게** 는 굵은 글씨.
 * 화면 키 더하기: resolveKey 가 돌려주는 값과 같은 이름의 screens 항목을 하나 더 쓴다.
 * 지금 화면 키는 "exam-workspace"(원내평가·OMR 작업 화면) 하나다. 이 화면이 열려 있을 때만 "?" 단추가 나타난다.
 */
(function (root) {
  "use strict";
  var def = {
    host: "apms",
    // 원내평가·OMR 작업 화면(ws-exam-workspace.js)은 #wsx-root 가 있는 동안만 열려 있다.
    resolveKey: function () {
      try { return root.document.getElementById("wsx-root") ? "exam-workspace" : ""; } catch (e) { return ""; }
    },
    footer: { label: "전체 사용설명서 열기", href: "../manual/" },
    screens: {
      "exam-workspace": {
        title: "원내평가·OMR 사용법",
        fabBottom: 16,
        cards: [
          {
            title: "시험 만들고 성적 입력하기",
            lines: [
              "왼쪽 위 **+ 새 시험**을 눌러 시험명·문항 수·날짜를 정하고 **시험 만들기**를 누르세요.",
              "만든 뒤 오른쪽 학생 줄의 **입력**을 눌러 틀린 번호를 고릅니다."
            ],
            action: { label: "새 시험 단추 보기", targets: [{ sel: "#wsx-new-open", hint: "여기서 새 시험을 만듭니다." }, { sel: "#wsx-new-title", hint: "시험명을 쓰고 시험 만들기를 누르세요." }] }
          },
          {
            title: "학생별 틀린 번호 입력하기",
            lines: [
              "학생 줄의 **입력**(이미 낸 학생은 **수정**)을 누르면 번호판이 열립니다.",
              "틀린 번호를 누르면 틀린 개수와 점수가 바로 계산돼요."
            ],
            action: { label: "입력 단추 보기", targets: [{ sel: ".wsx-row-input", hint: "눌러서 이 학생의 틀린 번호를 입력하세요." }] }
          },
          {
            title: "학생에게 시험지 출제하기",
            lines: [
              "학생에게 시험지를 내는 일은 **아카이브**에서 합니다. 서랍 메뉴의 **아카이브**나 **시험지 보관함**에서 시험지를 골라 **출제**를 누르세요.",
              "출제한 시험은 반별로 이 화면의 시험 목록에 나타납니다."
            ]
          },
          {
            title: "출제본 PDF 받기",
            lines: [
              "목록에서 시험을 고르면 오른쪽 위에 **출제본 PDF** 단추가 있습니다.",
              "'PDF 생성'이나 '생성 중'이면 잠시 뒤 다시 눌러 보세요."
            ],
            action: { label: "PDF 단추 보기", targets: [{ sel: ".wsx-detail__tools .wsx-btn:not(.wsx-btn--danger)", hint: "눌러서 출제본 PDF를 받습니다." }] }
          }
        ],
        tour: [
          { sel: "#wsx-new-open", text: "시험을 새로 만들 땐 **+ 새 시험**을 누르세요." },
          { sel: ".wsx-exam-item", text: "만든 시험과 출제된 시험이 여기 목록에 나옵니다. 눌러서 고르세요." },
          { sel: ".wsx-row-input", text: "학생 줄의 **입력**을 눌러 틀린 번호를 고릅니다." },
          { sel: ".wsx-detail__tools .wsx-btn:not(.wsx-btn--danger)", text: "출제된 시험은 여기서 **출제본 PDF**를 받을 수 있어요." }
        ]
      }
    }
  };
  if (typeof module === "object" && module.exports) module.exports = def;
  else if (root.APHelp) root.APHelp.mount(def);
  else if (root.console) root.console.warn("[APHelp] ap-help.js 를 불러오지 못해 도움말을 달지 않습니다.");
})(typeof window !== "undefined" ? window : globalThis);
