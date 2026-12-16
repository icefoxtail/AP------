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
        // 빈 보관함·휴지통·로그인 안내에는 출제 단추가 없다. 열린 창 위에 안내를 덧씌우지 않는다.
        if (view === "saved") {
          return root.document.querySelector('[data-library-action="distribute"]') &&
            !root.document.querySelector("dialog[open]") ? "saved" : "";
        }
        if (view === "clinic") {
          // 반을 고른 뒤 &issue=1 이면 출제 단계(archive2-clinic.js readUrl 과 같은 조건).
          var p = new URLSearchParams(root.location.search);
          return p.get("clinic_class") && p.get("issue") === "1" ? "clinicIssue" : "clinic";
        }
        return view === "home" || view === "find" || view === "compose" || view === "recent" ? view : "";
      } catch (e) { return ""; }
    },
    screens: {
      saved: {
        title: "보관함에서 출제하기",
        autoTour: false,
        cards: [
          {
            title: "먼저 문제만 보여 주려면",
            lines: [
              "문제지 옆 **출제**를 눌러 반과 학생을 고르세요.",
              "**정답·해설 숨기기**를 체크하고 **출제**하면 학생에게 문제만 보여요. 체크하지 않으면 정답과 해설도 함께 보여요.",
              "체크 칸이 없거나 지원하지 않는다는 안내가 나오면 이 방식으로 출제할 수 없어요."
            ],
            action: { label: "출제 위치 보기", targets: [
              { sel: '[data-library-action="distribute"]', hint: "반과 학생을 고르는 창이 열려요. 여기서는 아직 출제되지 않아요." }
            ] }
          },
          {
            title: "채점할 때 정답과 해설 공개하기",
            lines: [
              "**출제 내역**에서 해당 문제지의 **학생별 확인**을 누르세요.",
              "**정답·해설 공개**를 누르고 대상을 확인한 뒤 **공개하기**를 누르세요."
            ],
            action: { label: "출제 내역 위치 보기", targets: [
              { sel: '.view-switch [data-view="recent"]', hint: "여기에서 이미 출제한 문제지를 찾아요." }
            ] }
          }
        ],
        tour: [
          { sel: ".saved-row-title", text: "출제할 문제지의 제목과 회차를 먼저 확인하세요." },
          { sel: '[data-library-action="distribute"]', text: "**출제**를 눌러 반과 학생을 고르세요. 문제만 먼저 보여 주려면 **정답·해설 숨기기**가 있을 때 체크하세요." },
          { sel: '.view-switch [data-view="recent"]', text: "정답과 해설은 **출제 내역 → 학생별 확인**에서 직접 공개하세요." }
        ]
      },
      recent: {
        title: "출제 내역 사용법",
        autoTour: false,
        cards: [
          {
            title: "정답·해설을 나중에 공개하기",
            lines: [
              "정답·해설을 숨겨 출제한 시험지는 학생에게 문제만 보여요.",
              "해당 문제지의 **학생별 확인**을 누르세요.",
              "**정답·해설 공개**를 누르세요.",
              "대상을 확인한 뒤 **공개하기**를 누르세요."
            ],
            action: { label: "학생별 확인 위치 보기", targets: [{ sel: '[data-action="assignment-status"]', hint: "실제 공개할 문제지와 반이 맞는지 먼저 확인하세요." }] }
          },
          {
            title: "문제지 전체를 숨길 때",
            lines: ["**학생에게 숨김**은 문제지 자체를 감춥니다. 정답·해설만 숨기는 설정과는 달라요."]
          }
        ],
        tour: [
          { sel: '.history-title-filter', text: "여기에서 출제한 문제지 제목으로 찾아보세요." },
          { sel: ".history-card .history-title", text: "공개하려는 문제지 이름과 반인지 확인하세요." },
          { sel: '[data-action="assignment-status"]', text: "**학생별 확인**에서 정답·해설의 공개 상태와 대상을 확인할 수 있어요." }
        ]
      },
      home: {
        title: "홈에서 시작하기",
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
              "문항 수는 각 단추에 적혀 있어요."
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
              "각 줄의 **체크 칸(함께 출제)**을 눌러 시험지를 여러 장 고르세요.",
              "아래에 나타나는 **한꺼번에 출제** 단추로 한 번에 보냅니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-action="multi-pick"]', hint: "출제할 시험지마다 눌러 고르세요." }] }
          },
          {
            title: "유사문제 보기",
            lines: [
              "유사문제가 있는 시험지 줄에는 **보기** 단추가 있습니다.",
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
            title: "문항 고정하고 바꾸기",
            lines: [
              "**문제지 만들기**를 누른 뒤 **문항별 고정·교체**를 펼치세요.",
              "남길 문항은 **고정**을 누르세요. 바꿀 문항에서 **교체**를 누르면 후보의 **원본 확인**과 **교체**를 할 수 있어요.",
              "직전 교체를 취소하려면 **교체 되돌리기**를 누르세요."
            ],
            action: {
              label: "문항 관리 위치 보기",
              targets: [
                { sel: "#question-list > summary", hint: "여기를 펼쳐 문항을 고정하거나 교체합니다." },
                { sel: '[data-action="generate"]', hint: "이 단추로 문제지를 만들면 문항을 고정하거나 교체할 수 있습니다." }
              ]
            }
          },
          {
            title: "미리보기와 출력 설정",
            lines: [
              "**문제지·해설·정답** 중 볼 종류를 고르고 **미리보기 펼치기**를 누르세요.",
              "**출력 설정**을 펼치면 머리글, 쪽당 문항 수, QR 표시를 바꿀 수 있어요."
            ],
            action: {
              label: "미리보기 위치 보기",
              targets: [{ sel: '[data-action="preview-toggle"]', hint: "여기서 실제 출력 모습을 확인합니다." }]
            }
          },
          {
            title: "문제지 저장하고 출력하기",
            lines: [
              "**출력**을 누르면 선택한 종류의 인쇄 화면이 열립니다.",
              "다시 열어 쓰려면 **보관함에 저장**을 누르세요. 휴대폰에서는 **더보기**에 있습니다.",
              "**저장하고 출제**는 문제지를 저장한 뒤 반과 출제 날짜를 고르는 화면을 엽니다."
            ],
            action: {
              label: "출력 단추 보기",
              targets: [{ sel: '[data-action="print"]', hint: "여기서 현재 선택한 문제지·해설·정답을 인쇄합니다." }]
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
      },
      clinic: {
        title: "클리닉 보기",
        cards: [
          {
            title: "반과 학생 고르기",
            lines: [
              "위쪽 **반 단추**를 누르면 그 반 학생 목록이 나옵니다.",
              "학생 이름을 누르면 그 학생에게 낸 클리닉이 출제일·문항 수·제출 상태와 함께 보여요.",
              "**모든 상태·미제출·제출 완료** 단추로 목록을 좁힐 수 있습니다."
            ],
            action: { label: "반 단추 보기", targets: [{ sel: '[data-cl="class"]', hint: "먼저 반을 고르세요." }, { sel: '[data-cl="student"]', hint: "학생을 누르면 그 학생의 클리닉이 보입니다." }] }
          },
          {
            title: "문제·정답·해설 열기와 삭제",
            lines: [
              "클리닉 줄마다 **문제·정답·해설** 단추가 있어 새 창으로 열립니다.",
              "잘못 낸 클리닉은 **삭제**로 지웁니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-cl-open="exam"]', hint: "문제·정답·해설을 열 수 있습니다." }, { sel: '[data-cl="student"]', hint: "학생을 먼저 고르면 클리닉 줄이 나옵니다." }] }
          },
          {
            title: "출제별로 보기",
            lines: [
              "**출제별** 단추를 누르면 한 번에 낸 클리닉끼리 묶어 대상·제출 학생 수를 보여 줍니다.",
              "묶음을 누르면 학생마다 푼 상태가 펼쳐져요. **학생별**로 다시 돌아갈 수 있습니다.",
              "출제 후 1달이 지난 것은 숨겨지고, 아래 **보기**를 누르면 함께 보입니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-cl="by"][data-by="set"]', hint: "출제별로 묶어 봅니다." }] }
          },
          {
            title: "새 클리닉 내기",
            lines: [
              "반을 고른 뒤 **새 클리닉 출제**를 누르세요.",
              "학생과 시험을 고르면 틀린 문항으로 클리닉을 만들어 냅니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-cl="issue-open"]', hint: "여기서 새 클리닉을 냅니다." }, { sel: '[data-cl="class"]', hint: "먼저 반을 고르면 새 클리닉 출제 단추가 나옵니다." }] }
          }
        ],
        tour: [
          { sel: '[data-cl="class"]', text: "먼저 **반**을 고르세요." },
          { sel: '[data-cl="student"]', text: "학생을 누르면 그 학생에게 낸 **클리닉 목록**이 보입니다." },
          { sel: '[data-cl-open="exam"]', text: "**문제·정답·해설**을 눌러 열어 봅니다." },
          { sel: '[data-cl="by"][data-by="set"]', text: "**출제별**로 바꾸면 한 번에 낸 클리닉끼리 묶어 봅니다." },
          { sel: '[data-cl="issue-open"]', text: "새로 내려면 **새 클리닉 출제**를 누르세요." }
        ]
      },
      clinicIssue: {
        title: "새 클리닉 출제하기",
        cards: [
          {
            title: "① 무엇을 낼지 고르기",
            lines: [
              "**학생별 오답**: 학생마다 자기가 틀린 문항을 받습니다.",
              "**반 공통 오답**: 반 전체에서 틀린 문항을 모아 고른 학생 모두 같은 문항을 받습니다.",
              "**학년 공통 오답**: 같은 학년 모든 반에서 틀린 문항을 모읍니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-cl="issue-mode"]', hint: "셋 중 하나를 고르세요." }] }
          },
          {
            title: "② 받을 학생 고르기",
            lines: [
              "학생 이름을 눌러 하나씩 고르거나, **전원·오답 있는 학생만·모두 해제**로 한꺼번에 고릅니다.",
              "시험을 고르면 이름 옆에 그 시험의 오답 수가 보여요."
            ],
            action: { label: "학생 보기", targets: [{ sel: '[data-cl="issue-student"]', hint: "받을 학생을 누르세요." }, { sel: '[data-cl="issue-students-all"]', hint: "한꺼번에 고를 수 있습니다." }] }
          },
          {
            title: "③ 어느 시험의 오답인지 고르기",
            lines: [
              "최근 1달 안에 본 시험이 나옵니다. 체크 칸으로 하나 이상 고르세요.",
              "더 오래된 시험은 **더 보기**를 누르면 1달 반까지 보입니다.",
              "\"문제 파일 없음\"이라고 적힌 시험은 낼 수 없어요."
            ],
            action: { label: "시험 목록 보기", targets: [{ sel: "[data-cl-exam]", hint: "오답을 모을 시험을 체크하세요." }, { sel: '[data-cl="issue-exams-more"]', hint: "더 오래된 시험을 봅니다." }] }
          },
          {
            title: "④ 제목 확인하고 요약 보기",
            lines: [
              "제목은 저절로 채워지며, 학생에게 보일 이름으로 고쳐 써도 됩니다.",
              "아래 요약에서 몇 명에게 몇 문항이 가는지 확인하세요. 오답이 없는 학생은 빠진다고 알려 줍니다."
            ],
            action: { label: "제목칸 보기", targets: [{ sel: "[data-cl-title]", hint: "학생에게 보일 제목입니다." }] }
          },
          {
            title: "⑤ 미리보고 출제하기",
            lines: [
              "**미리보기 열기**로 학생이 받을 문제지를 먼저 봅니다.",
              "**○명에게 출제**를 누르면 학생 포털 \"클리닉\"에 바로 보입니다.",
              "실패하면 \"학생에게 가지 않았습니다\"가 뜹니다. 고른 것은 그대로 있으니 다시 누르면 됩니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-cl="issue-preview"]', hint: "학생이 받을 문제지를 미리 봅니다." }, { sel: '[data-cl="issue-submit"]', hint: "여기를 누르면 학생에게 갑니다." }] }
          }
        ],
        tour: [
          { sel: '[data-cl="issue-mode"]', text: "① **무엇을** 낼지 고르세요. 학생별·반 공통·학년 공통 오답이 있습니다." },
          { sel: '[data-cl="issue-student"]', text: "② **받을 학생**을 누르세요. 위 단추로 한꺼번에 고를 수도 있어요." },
          { sel: "[data-cl-exam]", text: "③ **어느 시험의 오답**인지 체크하세요. 최근 1달이 기본이고 더 보기로 1달 반까지 봅니다." },
          { sel: "[data-cl-title]", text: "④ **제목**을 확인하고 아래 요약에서 학생 수·문항 수를 봅니다." },
          { sel: '[data-cl="issue-submit"]', text: "⑤ 미리보기로 확인한 뒤 **출제**를 누르면 학생 포털 \"클리닉\"에 바로 보입니다." }
        ]
      }
    }
  };
  if (typeof module === "object" && module.exports) module.exports = def;
  else if (root.APHelp) root.APHelp.mount(def);
  else if (root.console) root.console.warn("[APHelp] ap-help.js 를 불러오지 못해 도움말을 달지 않습니다.");
})(typeof window !== "undefined" ? window : globalThis);
