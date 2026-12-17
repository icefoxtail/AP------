/* 학생 포털(apmath/student/index.html) 도움말 내용.
 *
 * 문구만 고칠 때: 아래 screens 안의 글만 바꾼다(코드는 건드리지 않는다).
 *  - screens.<화면 키>: title(패널 제목), cards(하고 싶은 일 카드), tour(처음 들어온 학생에게 단추를 짚어 주는 걸음)
 *  - card: { title, lines: [세 줄 안팎], action: { label, targets: [{ sel: CSS 선택자, hint: 짚을 때 한 줄 }] }, image: { src, alt } (그림은 나중에) }
 *  - tour 걸음: { sel: CSS 선택자, text } — 화면에 그 요소가 없으면 그 걸음은 건너뛴다. 글 속 **굵게** 는 굵은 글씨.
 * 화면 키: 학생 포털이 body 에 적어 두는 data-student-view 값(login 들어가기, home 홈, wrong-notebook 내 오답노트, omr-list 시험지 목록, omr-input 틀린 번호 체크, omr-result 제출 결과, omr-self-study 유사·오답 풀기).
 * 여기 없는 화면에서는 "?" 단추가 나타나지 않는다. 학생에게 쓰는 말이므로 쉬운 말로 쓴다.
 */
(function (root) {
  "use strict";
  var KEYS = { "login": 1, "home": 1, "wrong-notebook": 1, "omr-list": 1, "omr-input": 1, "omr-result": 1, "omr-self-study": 1 };
  // 이 학생의 현재 화면에 실제로 대기 중인 시험지가 있을 때만 전용 안내를 쓴다.
  var recentHeld = '#student-portal-omr-home-section .portal-recent-item[data-answer-visibility="held"]';
  var listHeld = '.omr-card[data-answer-visibility="held"]';
  var def = {
    host: "student",
    resolveKey: function () {
      try {
        var view = (root.document.body && root.document.body.dataset.studentView) || "";
        if (view === "home" && root.document.querySelector(recentHeld)) return "home-held";
        if (view === "omr-list" && root.document.querySelector(listHeld)) return "omr-list-held";
        if (view === "omr-self-study" && root.document.querySelector("[data-ss-guarded]")) return "omr-self-study-guarded";
        if (view === "wrong-notebook" && root.document.querySelector("[data-review-guarded]")) return "wrong-notebook-guarded";
        return KEYS[view] ? view : "";
      } catch (e) { return ""; }
    },
    screens: {
      "login": {
        title: "학생 포털 들어가기",
        cards: [
          {
            title: "이름과 PIN으로 로그인하기",
            lines: [
              "**이름** 칸에 내 이름을 쓰세요.",
              "**개인 PIN** 칸에 선생님께 받은 번호를 쓰세요.",
              "**로그인**을 누르면 내 화면이 열립니다."
            ],
            action: { label: "입력 칸 보기", targets: [{ sel: "#student-name", hint: "여기에 이름을 써요." }, { sel: "#student-pin", hint: "선생님께 받은 PIN을 써요." }, { sel: "#login-btn", hint: "다 썼으면 눌러요." }] }
          },
          {
            title: "로그인이 안 될 때",
            lines: [
              "이름에 띄어쓰기나 틀린 글자가 없는지 확인하세요.",
              "PIN이 기억나지 않거나 계속 안 되면 **선생님께 PIN을 확인**해 주세요."
            ]
          },
          {
            title: "휴대폰 홈 화면에 추가하기",
            lines: [
              "화면에 **AP 학생 앱으로 홈 화면에 추가** 카드가 보이면 추가할 수 있어요.",
              "아이폰은 Safari 공유 버튼을 누른 뒤 **홈 화면에 추가**를 고르세요.",
              "추가하면 다음부터 아이콘을 눌러 바로 들어올 수 있어요."
            ],
            action: { label: "카드 보기", targets: [{ sel: "#install-card.show", hint: "여기서 홈 화면에 추가할 수 있어요." }] }
          }
        ],
        tour: [
          { sel: "#student-name", text: "먼저 **이름**을 쓰세요." },
          { sel: "#student-pin", text: "선생님께 받은 **개인 PIN**을 쓰세요." },
          { sel: "#login-btn", text: "**로그인**을 누르면 들어갑니다. 안 되면 선생님께 PIN을 확인해 주세요." }
        ]
      },
      "home": {
        title: "홈 화면 사용법",
        cards: [
          {
            title: "내 시험지 열기",
            lines: [
              "**내 시험지**를 누르면 선생님이 낸 시험지가 모두 보여요.",
              "진행 중·완료 개수도 여기 적혀 있어요."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-portal-feature="exams"]', hint: "시험지·OMR·해설은 여기서 열어요." }] }
          },
          {
            title: "최근 시험지 바로 이어 하기",
            lines: [
              "**최근 시험지**에 가장 최근 시험지 하나가 보여요.",
              "오른쪽 단추로 바로 이어서 풀거나 결과를 볼 수 있어요.",
              "다른 시험지는 **전체 보기**를 누르세요."
            ],
            action: { label: "최근 시험지 보기", targets: [{ sel: "#student-portal-omr-home-section", hint: "최근 시험지가 여기 있어요." }] }
          },
          {
            title: "틀린 문제 스스로 다시 풀기",
            lines: [
              "제출한 시험지에 틀린 문제가 있으면 **내 시험지**에 **오답 다시 풀기**·**유사 문항 풀어보기**가 나와요.",
              "스스로 다시 풀고 정답·해설을 확인하세요.",
              "**내 오답노트**에서 **공부 시작하기**를 누르면 원래 틀린 문제부터 복습해요."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-portal-feature="exams"]', hint: "시험지 목록에서 다시 풀 수 있어요." }, { sel: '[data-portal-feature="wrong-notebook"]', hint: "틀린 문제를 모아 볼 수 있어요." }] }
          },
          {
            title: "선생님이 낸 오답 클리닉",
            lines: [
              "**내 오답노트**를 누르고 **오답 클리닉**을 고르세요.",
              "선생님이 보낸 문제·정답·해설을 보고, 다시 틀린 번호를 체크해 저장합니다.",
              "이 체크는 시험 제출과 따로 저장돼요."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-portal-feature="wrong-notebook"]', hint: "내 오답노트에서 오답 클리닉을 열어요." }] }
          },
          {
            title: "학습 플래너와 실험실",
            lines: [
              "**학습 플래너**에서 오늘의 계획과 공부 시간을 확인해요.",
              "**도형·수학 실험실**에서는 도형과 그래프를 직접 움직여 볼 수 있어요."
            ],
            action: { label: "단추 보기", targets: [{ sel: '[data-portal-feature="planner"]', hint: "계획과 공부 시간을 확인해요." }, { sel: '[data-portal-feature="labs"]', hint: "직접 움직이며 이해해요." }] }
          }
        ],
        tour: [
          { sel: '[data-portal-feature="exams"]', text: "**내 시험지**에서 시험지를 풀고 틀린 번호를 제출해요." },
          { sel: "#student-portal-omr-home-section", text: "**최근 시험지**를 여기서 바로 이어 할 수 있어요." },
          { sel: '[data-portal-feature="wrong-notebook"]', text: "**내 오답노트**에서 틀린 문제를 모아 보고 선생님이 낸 **오답 클리닉**을 열어요." },
          { sel: '[data-portal-feature="planner"]', text: "**학습 플래너**에서 오늘의 계획과 공부 시간을 확인해요." }
        ]
      },
      "wrong-notebook": {
        title: "내 오답노트 사용법",
        autoTour: false,
        cards: [
          {
            title: "한 문제씩, 또는 여러 오답 함께",
            lines: [
              "시험 범위를 고르고 **공부 시작하기**를 누르세요. 중간에 멈췄다면 **이어서 공부하기**가 보여요.",
              "한 문제부터 살펴보려면 문제 아래 **이 문제 집중 복습**을 눌러요.",
              "선생님이 내준 문제는 **오답 클리닉**에서 따로 열어요."
            ]
          },
          {
            title: "풀이가 막히면",
            lines: [
              "**모르겠어요**를 누르면 정답이나 해설을 볼 수 있어요. **다시 풀기**를 눌러 한 번 더 풀어 보세요.",
              "원래 문제를 맞히면 **다음 문제**로 비슷한 문항을 연습해요. 복습해도 시험 점수는 바뀌지 않아요."
            ]
          },
          {
            title: "다른 기기에서 이어 풀기",
            lines: [
              "다른 기기에서도 이어서 풀 수 있다는 표시가 뜨면 같은 계정으로 로그인해 보세요.",
              "저장이 안 됐다면 연결을 확인하고 **저장 상태 다시 확인**을 눌러요.",
              "오늘 복습을 마친 뒤에는 쉬어도 돼요. 더 풀고 싶으면 **추가 연습**을 누르세요."
            ]
          }
        ],
        tour: [
          { sel: "[data-notebook-scope]", text: "**시험 범위**를 골라요." },
          { sel: "[data-review-mode]", text: "한 문제에 집중하거나 여러 오답을 이어서 풀 수 있어요." },
          { sel: "[data-review-start]", text: "여기서 **복습**을 시작해요." }
        ]
      },
      "omr-list": {
        title: "시험지 목록 사용법",
        cards: [
          {
            title: "시험지 풀고 틀린 번호 내기",
            lines: [
              "**시험지 보기**로 문제를 풀고, 정답을 보며 직접 채점하세요.",
              "채점이 끝나면 **틀린 번호 체크**를 눌러 틀린 번호만 고르고 제출합니다.",
              "제출하면 고칠 수 없으니 확인하고 누르세요."
            ],
            action: { label: "틀린 번호 체크 단추 보기", targets: [{ sel: ".omr-start", hint: "채점한 뒤 이 단추로 틀린 번호를 제출해요." }, { sel: ".omr-filter-tabs", hint: "아직 제출하지 않은 시험지는 '진행 중'에서 볼 수 있어요." }] }
          },
          {
            title: "정답과 해설 다시 보기",
            lines: [
              "각 시험지의 **시험지 보기·정답 보기·해설 보기**를 누르면 새 화면으로 열립니다.",
              "제출한 시험지도 언제든 다시 볼 수 있어요."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".omr-sub-actions .review-btn", hint: "시험지·정답·해설을 볼 수 있어요." }] }
          },
          {
            title: "유사 문항 더 풀어보기",
            lines: [
              "시험을 제출했고 틀린 문항이 있으면 **유사 문항 풀어보기**가 나타납니다.",
              "틀린 문항과 비슷한 문제를 풀고 정답·해설을 확인하세요.",
              "문제가 안 나오면 **다시 불러오기**를 눌러 주세요."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".self-study-open", hint: "이 단추로 비슷한 문제를 더 풀어요." }, { sel: ".omr-filter-tabs", hint: "제출한 시험지는 '제출 완료'에서 찾을 수 있어요." }] }
          },
          {
            title: "시험지 PDF 받기",
            lines: [
              "PDF가 준비된 시험지에는 **PDF 다운로드** 단추가 있습니다.",
              "'준비 중'이라고 보이면 잠시 뒤에 다시 들어와 주세요."
            ],
            action: { label: "단추 보기", targets: [{ sel: 'button[onclick^="downloadExamPdf"]', hint: "눌러서 PDF 파일로 저장해요." }] }
          },
          {
            title: "내 오답노트",
            lines: [
              "여러 시험지에서 틀린 문제를 모아 **내 오답노트**에서 복습할 수 있어요."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".notebook-entry", hint: "틀린 문제를 모아 볼 수 있어요." }] }
          }
        ],
        tour: [
          { sel: ".omr-filter-tabs", text: "시험지를 **전체·진행 중·제출 완료**로 나눠 볼 수 있어요." },
          { sel: ".omr-sub-actions .review-btn", text: "**시험지·정답·해설 보기**로 문제를 풀고 채점하세요." },
          { sel: ".omr-start", text: "채점이 끝나면 **틀린 번호 체크**로 틀린 번호만 제출합니다." },
          { sel: ".self-study-open", text: "제출한 뒤에는 **유사 문항 풀어보기**로 비슷한 문제를 더 풀 수 있어요." },
          { sel: ".notebook-entry", text: "틀린 문제는 **내 오답노트**에 모아 복습하세요." }
        ]
      },
      "omr-input": {
        title: "틀린 번호 체크 사용법",
        // 시험지를 푸는 화면이라 따라 하기를 저절로 띄우지 않는다("?" → 처음 안내 다시 보기로만 본다).
        autoTour: false,
        cards: [
          {
            title: "틀린 번호만 눌러 제출하기",
            lines: [
              "시험지를 채점한 뒤 **틀린 번호만** 누르세요. 다시 누르면 선택이 풀립니다.",
              "모두 맞았다면 아무것도 누르지 않고 제출해도 돼요.",
              "**OMR 제출**을 누르면 고칠 수 없어요."
            ],
            action: { label: "번호판 보기", targets: [{ sel: ".omr-sheet", hint: "틀린 문제의 번호를 누르세요." }] }
          },
          {
            title: "해설을 보며 채점하기",
            lines: [
              "번호판 아래의 **시험지·정답·해설 보기**를 눌러 확인하며 채점하세요."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".omr-reference-actions .review-btn", hint: "정답과 해설을 열 수 있어요." }] }
          }
        ],
        tour: [
          { sel: ".omr-instructions", text: "**채점한 뒤**, 틀린 번호만 눌러 주세요." },
          { sel: ".omr-sheet", text: "틀린 문제의 번호를 누르면 **오답으로 기록**돼요. 다시 누르면 풀립니다." },
          { sel: ".omr-reference-actions .review-btn", text: "정답과 해설을 보며 채점할 수 있어요." },
          { sel: "#omr-submit-btn", text: "다 골랐으면 **OMR 제출**. 제출하면 고칠 수 없어요." }
        ]
      },
      "omr-result": {
        title: "제출 결과 보기",
        cards: [
          {
            title: "점수와 틀린 번호 확인하기",
            lines: [
              "위쪽에 기록된 **점수**와 **오답 번호**가 보입니다.",
              "점수가 '확인 필요'라고 나오면 선생님께 여쭤 보세요."
            ],
            action: { label: "결과 보기", targets: [{ sel: ".recorded-wrongs", hint: "틀린 번호가 여기에 적혀 있어요." }, { sel: ".recorded-score", hint: "기록된 점수예요." }] }
          },
          {
            title: "유사 문항 풀어보기",
            lines: [
              "틀린 문항과 비슷한 문제를 **유사 문항 풀어보기**로 풀어 보세요.",
              "풀고 나면 정답·해설이 열리고, 모르면 '모르겠어요'를 눌러도 돼요.",
              "문제가 안 나오면 **다시 불러오기**를 눌러 주세요."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".self-study-open", hint: "비슷한 문제를 더 풀어 볼 수 있어요." }] }
          },
          {
            title: "해설 보며 복습하기",
            lines: [
              "**시험지·정답·해설 보기**로 틀린 문제의 풀이를 다시 읽어 보세요."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".omr-actions .review-btn", hint: "풀이를 다시 읽을 수 있어요." }] }
          }
        ],
        tour: [
          { sel: ".recorded-score", text: "여기에 **기록된 점수**가 보여요." },
          { sel: ".recorded-wrongs", text: "틀린 번호는 여기에서 확인하세요." },
          { sel: ".self-study-open", text: "**유사 문항 풀어보기**로 비슷한 문제를 더 풀어 볼 수 있어요." },
          { sel: ".omr-actions .review-btn", text: "해설을 읽으며 틀린 문제를 복습하세요." }
        ]
      },
      "omr-self-study": {
        title: "문항 풀어보기 사용법",
        cards: [
          {
            title: "문제 풀고 채점하기",
            lines: [
              "보기를 고르거나 답을 쓴 뒤 **채점하기**(또는 **다 풀었어요**)를 누르세요.",
              "모르면 **모르겠어요**를 눌러도 돼요. 정답과 해설이 열립니다."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".ss-card .ss-main", hint: "다 풀었으면 이 단추를 누르세요." }, { sel: ".ss-card .ss-unknown", hint: "모르면 이 단추를 눌러도 돼요." }] }
          },
          {
            title: "다른 유사 문항 더 풀기",
            lines: [
              "다 풀면 아래에 **더 풀기** 단추가 나옵니다.",
              "문제가 안 나오면 **다시 불러오기**를 눌러 주세요."
            ],
            action: { label: "단추 보기", targets: [{ sel: ".ss-next", hint: "눌러서 새 문제를 더 풀어요." }, { sel: "[data-ss-retry-load]", hint: "눌러서 다시 불러와요." }] }
          }
        ],
        tour: []
      }
    }
  };
  // 새 걸음은 학생이 ?를 눌렀을 때만. 기존 화면의 첫 안내와 이미 본 기록은 바꾸지 않는다.
  var waitingText = "선생님이 정답과 해설을 공개하면 직접 채점할 수 있어요.";
  function waitingCard(selector) {
    return {
      title: "‘시험지 보기’만 보일 때",
      lines: [
        "**시험지 보기**를 눌러 문제부터 풀어요.",
        waitingText,
        "지금은 틀린 번호를 제출할 수 없어요."
      ],
      action: { label: "시험지 위치 보기", targets: [
        { sel: selector + " .exam-open", hint: "먼저 문제를 풀어요. " + waitingText },
        { sel: selector, hint: waitingText }
      ] }
    };
  }
  var home = def.screens.home;
  def.screens["home-held"] = {
    title: home.title,
    autoTour: false,
    cards: [waitingCard(recentHeld), home.cards[0]].concat(home.cards.slice(2)),
    tour: [
      { sel: recentHeld + " .exam-open", text: "**시험지 보기**를 눌러 문제부터 풀어요." },
      { sel: recentHeld, text: waitingText },
      { sel: '[data-portal-feature="exams"]', text: "다른 시험지는 **내 시험지**에서 열어요." }
    ].concat(home.tour.slice(2))
  };
  var list = def.screens["omr-list"];
  def.screens["omr-list-held"] = {
    title: list.title,
    autoTour: false,
    cards: [waitingCard(listHeld), {
      title: "정답이 공개되면",
      lines: [
        "**정답 보기**로 채점하고, 풀이가 궁금하면 **해설 보기**를 눌러요.",
        "채점한 뒤 **틀린 번호 체크**를 눌러 틀린 번호를 제출해요."
      ]
    }].concat(list.cards.slice(2)),
    tour: [
      { sel: listHeld + " .exam-open", text: "**시험지 보기**를 눌러 문제부터 풀어요." },
      { sel: listHeld, text: waitingText + " 채점을 마친 뒤 **틀린 번호 체크**를 눌러요." },
      list.tour[0]
    ]
  };
  // Only on the practice screens that actually received the limited batch.
  // Do not promise a new round or a printable paper in this mode.
  def.screens["omr-self-study-guarded"] = {
    title: "유사 문항 연습",
    autoTour: false,
    cards: [{
      title: "틀린 번호별로 연습하기",
      lines: [
        "지금 풀 수 있는 유사 문항을 틀린 번호마다 최대 두 개씩 보여 줘요.",
        "**오답 다시 풀기**가 보이면 눌러서 원래 문제로 돌아갈 수 있어요.",
        "새 문항이 없으면 나중에 **다시 불러오기**를 눌러 보세요."
      ],
      action: { label: "복습 단추 보기", targets: [
        { sel: "[data-ss-original]", hint: "원래 문제로 돌아가요." },
        { sel: ".ss-next", hint: "원래 문제로 돌아가요." },
        { sel: "[data-ss-retry-load]", hint: "다시 확인해요." }
      ] }
    }, def.screens["omr-self-study"].cards[0]],
    tour: []
  };
  def.screens["wrong-notebook-guarded"] = {
    title: "오답에서 이어 풀기",
    autoTour: false,
    cards: [{
      title: "비슷한 문제를 한 문제씩 풀어요",
      lines: [
        "원래 문제를 맞히면 지금 풀 수 있는 유사 문항으로 연습해요.",
        "새 문항이 없을 때는 **원본 다시 풀기**로 복습하거나 **오답 목록으로** 돌아가세요.",
        "복습해도 제출한 시험 점수는 바뀌지 않아요."
      ],
      action: { label: "오답 목록 단추 보기", targets: [
        { sel: "[data-review-guarded] > .review-actions > button:first-child", hint: "목록으로 돌아가서 다른 오답을 골라요." }
      ] }
    }, def.screens["wrong-notebook"].cards[2]],
    tour: []
  };
  if (typeof module === "object" && module.exports) module.exports = def;
  else if (root.APHelp) root.APHelp.mount(def);
  else if (root.console) root.console.warn("[APHelp] ap-help.js 를 불러오지 못해 도움말을 달지 않습니다.");
})(typeof window !== "undefined" ? window : globalThis);
