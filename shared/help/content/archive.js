/* 아카이브(선생님 작업공간, archive/workspace.html) 도움말 내용.
 *
 * 문구만 고칠 때: 아래 screens 안의 글만 바꾼다(코드는 건드리지 않는다).
 *  - screens.<화면 키>: title(패널 제목), cards(하고 싶은 일 카드), tour(처음 들어온 사람에게 단추를 짚어 주는 3~5걸음)
 *  - card: { title, lines: [세 줄 안팎], action: { label, targets: [{ sel: CSS 선택자, hint: 짚을 때 한 줄 }] }, image: { src, alt } (그림은 나중에) }
 *  - tour 걸음: { sel: CSS 선택자, text } — 화면에 그 요소가 없으면 그 걸음은 건너뛴다. 글 속 **굵게** 는 굵은 글씨.
 * 화면 키 더하기: resolveKey 가 돌려주는 값과 같은 이름의 screens 항목을 하나 더 쓴다(선택자는 화면 코드에서 실제 있는 것만).
 * 여기 없는 화면(resolveKey 가 빈 값)에서는 "?" 단추가 나타나지 않는다.
 */
(function (root) {
  "use strict";
  var def = {
    host: "archive",
    // 지금 화면의 키. workspace.html 은 주소의 view 값으로 화면이 갈린다(없으면 홈).
    resolveKey: function () {
      try {
        var view = new URLSearchParams(root.location.search).get("view") || "home";
        return view === "home" || view === "find" || view === "compose" ? view : "";
      } catch (e) { return ""; }
    },
    screens: {
      home: {
        title: "홈에서 시작하기",
        // 좁은 화면에서는 아래 메뉴 막대 위로 "?" 단추를 올린다(px).
        fabBottom: 76,
        cards: [
          {
            title: "학교 시험지 찾기",
            lines: [
              "위쪽 검색칸에 학교·학년·시험을 띄어 쓰고 **찾기**를 누르세요. 예: 순천고 고1 1학기 중간",
              "자주 찾는 학교는 아래 학교 단추를 누르면 바로 열립니다."
            ],
            action: { label: "검색칸 보기", targets: [{ sel: "#archive-home-query", hint: "여기에 학교·학년·시험을 쓰고 찾기를 누르세요." }] }
          },
          {
            title: "학년별 단원 기출 보기",
            lines: [
              "**중1 ~ 고3** 단추를 누르면 그 학년의 단원별 기출이 열립니다.",
              "단원을 고르고 난이도를 맞춰 문제를 뽑을 수 있어요."
            ],
            action: { label: "학년 단추 보기", targets: [{ sel: ".home-grade", hint: "학년을 누르면 단원별 기출이 열립니다." }] }
          },
          {
            title: "빠른 평가 만들기",
            lines: [
              "**5분 테스트·소단원·중단원·종합평가** 중 하나를 누르면 문제를 바로 구성해 줍니다.",
              "문항 수는 단추 오른쪽에 적혀 있어요."
            ],
            action: { label: "빠른 평가 보기", targets: [{ sel: '[data-action="home-product"]', hint: "원하는 평가를 누르세요." }] }
          },
          {
            title: "문제지를 직접 만들기",
            lines: [
              "메뉴의 **문제지 만들기**에서 학년·단원·난이도를 골라 문제지를 만듭니다.",
              "만든 문제지는 보관함에 저장하거나 반에 출제할 수 있어요."
            ],
            action: { label: "메뉴 보기", targets: [{ sel: '[data-nav-key="compose"]', hint: "여기를 누르면 문제지 만들기 화면으로 갑니다." }] }
          }
        ],
        tour: [
          { sel: "#archive-home-query", text: "시험지를 찾을 땐 여기에 **학교·학년·시험**을 띄어 쓰고 찾기를 누르세요." },
          { sel: ".home-chip", text: "자주 찾는 학교는 이 단추를 누르면 그 학교 시험지가 바로 열립니다." },
          { sel: ".home-grade", text: "학년 단추를 누르면 그 학년의 **단원별 기출**이 열립니다." },
          { sel: '[data-action="source-issue"]', text: "학생에게 시험지를 낼 땐 줄 끝의 **출제**를 누릅니다. 옆의 시험지·해설·정답은 원본 열기예요." },
          { sel: '[data-nav-key="compose"]', text: "문제를 직접 골라 만들려면 **문제지 만들기**로 가세요." }
        ]
      },
      find: {
        title: "학교별 기출 사용법",
        fabBottom: 76,
        cards: [
          {
            title: "시험지 찾기",
            lines: [
              "검색칸에 학교나 학기를 쓰거나, **학년·학기 단추**로 좁혀 보세요.",
              "맨 위 단추로 자료 종류(학교 기출·교과서 등)를 바꿀 수 있어요."
            ],
            action: { label: "검색칸 보기", targets: [{ sel: "#finder-query", hint: "학교·학년·시험을 쓰고 찾기를 누르세요." }, { sel: ".find-grade", hint: "학년을 눌러 좁혀 보세요." }] }
          },
          {
            title: "시험지·해설·정답 열어 보기",
            lines: [
              "각 줄의 **시험지·해설·정답** 단추를 누르면 원본이 열립니다.",
              "시험지 이름을 눌러도 시험지가 열려요."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-action="source-output-direct"][data-mode="exam"]', hint: "시험지·해설·정답을 열 수 있습니다." }] }
          },
          {
            title: "학생에게 출제하기",
            lines: [
              "줄 끝의 **출제**를 누르면 반과 학생, 출제일을 고르는 창이 열립니다.",
              "보낸 기록은 메뉴의 **출제 내역**에서 다시 볼 수 있어요."
            ],
            action: { label: "출제 단추 보기", targets: [{ sel: '[data-action="source-issue"]', hint: "이 단추로 반·학생에게 출제합니다." }] }
          },
          {
            title: "여러 시험지를 함께 출제하기",
            lines: [
              "줄 왼쪽의 **체크 칸(함께 출제)**을 눌러 시험지를 여러 장 고르세요.",
              "아래에 나타나는 **한꺼번에 출제** 단추로 한 번에 보냅니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-action="multi-pick"]', hint: "출제할 시험지마다 눌러 고르세요." }] }
          },
          {
            title: "유사문제 보기",
            lines: [
              "유사문제가 있는 시험지는 줄 오른쪽에 **보기**가 나옵니다.",
              "눌러서 같은 번호의 비슷한 문제를 확인하세요."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-action="similar-list"]', hint: "유사문제 목록이 열립니다." }] }
          }
        ],
        tour: [
          { sel: "#finder-query", text: "학교나 학기를 여기에 쓰고 **찾기**를 누르세요." },
          { sel: ".find-grade", text: "학년 단추로 시험지를 좁힐 수 있어요." },
          { sel: '[data-action="source-output-direct"][data-mode="exam"]', text: "**시험지·해설·정답**을 눌러 원본을 열어 봅니다." },
          { sel: '[data-action="source-issue"]', text: "학생에게 낼 땐 **출제**를 누르세요." },
          { sel: '[data-action="multi-pick"]', text: "여러 시험지를 한 번에 내려면 이 **체크 칸**으로 고르세요." }
        ]
      },
      compose: {
        title: "문제지 만들기 사용법",
        fabBottom: 76,
        cards: [
          {
            title: "학년·과목·단원 고르기",
            lines: [
              "위에서 **학년**과 **과목**을 고른 뒤 아래 목록에서 단원을 체크하세요.",
              "숫자는 지금 낼 수 있는 문항 수입니다. 화살표를 누르면 중단원도 고를 수 있어요."
            ],
            action: { label: "학년 단추 보기", targets: [{ sel: '[data-action="compose-grade"]', hint: "먼저 학년을 고르세요." }] }
          },
          {
            title: "난이도와 문항 수 정하기",
            lines: [
              "**난이도 단계**는 1~5 중에서 고릅니다. 고르지 않으면 모든 단계에서 뽑아요.",
              "**문항 수**는 단원마다 몇 문항씩 뽑을지 정합니다."
            ],
            action: { label: "난이도 보기", targets: [{ sel: '[data-action="bucket"]', hint: "원하는 난이도를 누르세요." }, { sel: "#count", hint: "단원마다 뽑을 문항 수입니다." }] }
          },
          {
            title: "문제지 만들고 문제 바꾸기",
            lines: [
              "단원을 고른 뒤 **문제지 만들기**를 누르면 문제가 뽑혀 오른쪽에 나옵니다.",
              "마음에 안 드는 문항은 **교체**로 바꾸고, 지키고 싶은 문항은 고정하세요."
            ],
            action: {
              label: "단추 보기",
              targets: [
                { sel: '[data-action="replace"]', hint: "이 단추로 문항을 다른 문제로 바꿉니다." },
                { sel: '[data-action="generate"]', hint: "단원을 고른 뒤 이 단추로 문제지를 만듭니다." }
              ]
            }
          },
          {
            title: "문제지 저장하고 출력하기",
            lines: [
              "문제지가 만들어지면 **보관함에 저장**으로 저장하고 **출력**으로 인쇄합니다.",
              "**저장하고 출제**를 누르면 저장과 동시에 반에 출제할 수 있어요."
            ],
            action: {
              label: "단추 보기",
              targets: [
                { sel: '[data-action="save-paper"]', hint: "여기서 문제지를 보관함에 저장합니다." },
                { sel: '[data-action="generate"]', hint: "먼저 이 단추로 문제지를 만들면 저장·출력 단추가 나옵니다." }
              ]
            }
          }
        ],
        tour: [
          { sel: '[data-action="compose-grade"]', text: "먼저 **학년**을 고르세요." },
          { sel: '[data-action="bucket"]', text: "**난이도**를 1~5에서 고릅니다. 안 고르면 모든 단계에서 뽑아요." },
          { sel: "#count", text: "단원마다 뽑을 **문항 수**를 정하세요." },
          { sel: ".scope-item", text: "아래 목록에서 **단원**을 체크하세요. 화살표를 누르면 중단원이 펼쳐집니다." },
          { sel: '[data-action="generate"]', text: "마지막으로 **문제지 만들기**를 누르면 문제가 뽑힙니다." }
        ]
      }
    }
  };
  if (typeof module === "object" && module.exports) module.exports = def;
  else if (root.APHelp) root.APHelp.mount(def);
  else if (root.console) root.console.warn("[APHelp] ap-help.js 를 불러오지 못해 도움말을 달지 않습니다.");
})(typeof window !== "undefined" ? window : globalThis);
