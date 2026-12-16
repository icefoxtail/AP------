/* APMS(선생님 앱, apmath/index.html) 도움말 내용.
 *
 * 문구만 고칠 때: 아래 screens 안의 글만 바꾼다(코드는 건드리지 않는다).
 *  - screens.<화면 키>: title(패널 제목), cards(하고 싶은 일 카드), tour(처음 들어온 선생님에게 단추를 짚어 주는 걸음)
 *  - card: { title, lines: [세 줄 안팎], action: { label, targets: [{ sel: CSS 선택자, hint: 짚을 때 한 줄 }] }, image: { src, alt } (그림은 나중에) }
 *  - tour 걸음: { sel: CSS 선택자, text } — 화면에 그 요소가 없으면 그 걸음은 건너뛴다. 글 속 **굵게** 는 굵은 글씨.
 * 화면 키 더하기: resolveKey 가 돌려주는 값과 같은 이름의 screens 항목을 하나 더 쓴다.
 * 화면 키: "clinic-print"(오답 클리닉 출력 센터) → "exam-workspace"(원내평가·OMR 작업 화면) → "home"/"home-admin"(서랍이 있는 기본 화면, 선생님/원장) 순서로 고른다.
 */
(function (root) {
  "use strict";
  // 홈의 같은 이름 바로가기와 시험지 보관함은 다른 화면이다. 새 출제는 왼쪽 메뉴를 통해 연다.
  // 휴대폰에서 닫힌 서랍은 화면 밖에도 크기가 남으므로 열린 서랍만 안내 대상으로 쓴다.
  var archiveItem = '#app-drawer.drw-open .drw-item[aria-label="아카이브"], #app-drawer.drw-expanded .drw-item[aria-label="아카이브"]';
  var archiveLocation = "왼쪽 메뉴에서 **아카이브**를 열고 **출제 내역 → 보관함**으로 가세요.";
  var issueGuide = {
    title: "문제만 먼저 주고 나중에 채점하기",
    lines: [
      archiveLocation,
      "저장한 문제지에서 **출제**를 누르고 반과 학생을 고르세요.",
      "**정답·해설 숨기기**가 있는 문제지는 그대로 **출제**하면 모두 보여요. 체크하고 출제하면 문제만 보여요.",
      "채점할 때 **출제 내역 → 학생별 확인 → 정답·해설 공개**에서 문제지와 대상을 확인하고 **공개하기**를 누르세요."
    ],
    action: { label: "메뉴 위치 보기", targets: [
      { sel: archiveItem, hint: "여기서 아카이브를 열고 보관함으로 가세요." },
      { sel: ".mobile-header-menu", hint: archiveLocation },
      { sel: "#app-drawer .drw-rail-toggle", hint: archiveLocation }
    ] }
  };
  var issueTour = [
    { sel: ".mobile-header-menu", text: archiveLocation },
    { sel: "#app-drawer .drw-rail-toggle", text: archiveLocation },
    { sel: archiveItem, text: "아카이브의 **보관함**에서 출제하세요. 숨겨 둔 정답과 해설은 **출제 내역 → 학생별 확인**에서 직접 공개합니다." }
  ];
  var def = {
    host: "apms",
    // 출력 센터(clinic-print.js)는 .clinic-print-layout, 원내평가·OMR(ws-exam-workspace.js)은 #wsx-root 가 있는 동안 열려 있다.
    // 그 밖에는 서랍(#app-drawer, ui.js)이 있으면 기본 화면으로 본다. data-role="admin" 이면 원장 서랍.
    resolveKey: function () {
      try {
        var d = root.document;
        if (d.querySelector(".clinic-print-layout")) return "clinic-print";
        if (d.getElementById("wsx-root")) return "exam-workspace";
        var drawer = d.getElementById("app-drawer");
        if (drawer) return drawer.getAttribute("data-role") === "admin" ? "home-admin" : "home";
        return "";
      } catch (e) { return ""; }
    },
    footer: { label: "전체 사용설명서 열기", href: "../manual/" },
    screens: {
      "home": {
        title: "APMS 처음 쓰기",
        autoTour: false,
        tour: issueTour,
        cards: [
          issueGuide,
          {
            title: "시험부터 오답 클리닉까지 순서",
            lines: [
              "① 시험 배정: 왼쪽 메뉴의 **아카이브**에서 문제지를 **출제**하거나, **원내평가·OMR**에서 **+ 새 시험**을 만듭니다.",
              "② 학생 채점: 학생은 **내 시험지**에서 직접 채점하고 틀린 번호를 제출합니다. 선생님이 입력할 때는 **원내평가·OMR**에서 학생 줄의 **입력**을 누르세요.",
              "③ 결과 보기: **원내평가·OMR**에서 시험을 고르면 학생별 점수와 틀린 번호가 보입니다.",
              "④ 오답 클리닉: **클리닉**에서 오답 클리닉 출력 센터를 열어 **출제하기**를 누르면 학생 포털 **클리닉**으로 갑니다."
            ]
          },
          {
            title: "수업 메뉴",
            lines: [
              "**시간표**: 오늘 수업과 반 시간표를 봅니다.",
              "**출석부**: 수업마다 출석을 체크합니다.",
              "**진도·교재**: 반별 교재와 진도를 적습니다."
            ]
          },
          {
            title: "클리닉·원내평가 메뉴",
            lines: [
              "**클리닉**: 틀린 문제로 오답 클리닉을 만들어 학생에게 냅니다.",
              "**원내평가·OMR**: 시험을 만들고 성적을 입력·확인합니다."
            ]
          },
          {
            title: "반·학생 메뉴",
            lines: [
              "**반 관리**: 반을 만들고 학생을 반에 넣습니다.",
              "**학생 관리**: 학생 정보와 연락처를 찾고 고칩니다.",
              "**퇴원생**: 그만둔 학생 목록을 봅니다."
            ]
          },
          {
            title: "기록 메뉴",
            lines: [
              "**일지**: 그날 수업 일지를 씁니다.",
              "**메모**: 할 일과 메모를 적어 둡니다.",
              "**일정관리**: 시험 일정 같은 학원 일정을 봅니다."
            ]
          },
          {
            title: "평가·리포트 메뉴",
            lines: [
              "**리포트 센터**에서 학교시험 분석과 학생 리포트를 보고 상담·발송 문구를 확인합니다.",
              "**학교성적**: 학생의 학교 시험 점수를 적고 봅니다."
            ]
          },
          {
            title: "자료 메뉴",
            lines: [
              "**수업자료**를 열면 교재를 설정하고, 틀린 문제를 입력하거나 오답 현황을 확인할 수 있습니다.",
              "**시험지 보관함**: 아카이브의 시험지를 찾고 학생에게 출제합니다.",
              "**도형·함수 실험실**: 도형과 그래프를 움직이며 설명합니다."
            ]
          },
          {
            title: "지원 메뉴",
            lines: [
              "**시스템 동기화**에서 서버 연결 상태와 전송 대기 건수를 확인합니다. 필요하면 **지금 동기화 시도**를 누르세요.",
              "**사용설명서**: 전체 사용설명서를 새 창으로 엽니다."
            ]
          }
        ]
      },
      "home-admin": {
        title: "APMS 원장 메뉴",
        autoTour: false,
        tour: issueTour,
        cards: [
          issueGuide,
          {
            title: "학생 관리 메뉴",
            lines: [
              "**학생 관리**: 학생 정보와 연락처를 찾고 고칩니다.",
              "**반 관리**: 반을 만들고 학생을 반에 넣습니다."
            ]
          },
          {
            title: "운영 메뉴",
            lines: [
              "**일정관리**: 시험 일정 같은 학원 일정을 봅니다.",
              "**시간표**: 반 시간표를 봅니다.",
              "**퇴원생**: 그만둔 학생 목록을 봅니다.",
              "**진단평가**: 진단평가를 내고 결과를 봅니다."
            ]
          },
          {
            title: "수업 자료 메뉴",
            lines: [
              "**아카이브**: 시험지를 찾고 학생에게 출제합니다.",
              "**도형·함수 실험실**: 도형과 그래프를 움직이며 설명합니다."
            ]
          },
          {
            title: "지원 메뉴",
            lines: [
              "**관리**에서 선생님 계정, 일지 확인, 퇴원생 관리 메뉴를 엽니다.",
              "**시스템 동기화**에서 서버 연결 상태와 전송 대기 건수를 확인합니다. 필요하면 **지금 동기화 시도**를 누르세요.",
              "**사용설명서**: 전체 사용설명서를 새 창으로 엽니다."
            ]
          }
        ]
      },
      "clinic-print": {
        title: "오답 클리닉 출력 센터",
        autoTour: false,
        cards: [
          {
            title: "1. 출제 기준 고르기",
            lines: [
              "**출제 기준**에서 **학생**(학생별 오답)·**반**(반별 공통 오답)·**학년**·**유형** 가운데 하나를 고르세요."
            ],
            action: { label: "출제 기준 보기", targets: [{ sel: "#clinic-print-mode-cards", hint: "여기서 출제 기준을 고릅니다." }] }
          },
          {
            title: "2. 시험 고르기",
            lines: [
              "**시험 목록**에서 오답을 모을 시험에 체크합니다. 다 고르려면 **전체 선택**을 누르세요."
            ],
            action: { label: "시험 목록 보기", targets: [{ sel: "#clinic-print-exam-list", hint: "오답을 모을 시험에 체크하세요." }] }
          },
          {
            title: "3. 학생 고르기",
            lines: [
              "**출제할 학생 선택**에서 클리닉을 받을 학생을 고릅니다. **전체 선택**·**전체 해제** 단추도 있어요."
            ],
            action: { label: "학생 선택 보기", targets: [{ sel: "#clinic-print-student-section", hint: "클리닉을 받을 학생을 고르세요." }] }
          },
          {
            title: "4. 미리보기",
            lines: [
              "**미리보기**를 누르면 출력될 모양이 나옵니다. 점수칸·날짜·해설지 포함·정답표 포함도 체크로 고릅니다."
            ],
            action: { label: "미리보기 단추 보기", targets: [{ sel: "#clinic-print-preview-btn", hint: "눌러서 출력 모양을 먼저 봅니다." }] }
          },
          {
            title: "5. 출제하기",
            lines: [
              "**출제하기**를 누르면 저장되고, 고른 학생의 학생 포털 **클리닉**에 들어갑니다. 인쇄 창도 함께 열려요.",
              "'출제 저장에 실패해 학생에게 가지 않았습니다'가 뜨면 학생에게 안 간 것입니다. 고른 것은 그대로 있으니 **출제하기**를 다시 누르세요."
            ],
            action: { label: "출제하기 단추 보기", targets: [{ sel: "#clinic-print-submit-btn", hint: "눌러서 학생에게 냅니다." }] }
          }
        ],
        tour: [
          { sel: "#clinic-print-mode-cards", text: "먼저 **출제 기준**을 고르세요." },
          { sel: "#clinic-print-exam-list", text: "오답을 모을 시험에 체크합니다." },
          { sel: "#clinic-print-student-section", text: "클리닉을 받을 학생을 고릅니다." },
          { sel: "#clinic-print-preview-btn", text: "**미리보기**로 모양을 확인하고," },
          { sel: "#clinic-print-submit-btn", text: "**출제하기**를 누르면 학생 포털 **클리닉**으로 갑니다." }
        ]
      },
      "exam-workspace": {
        title: "원내평가·OMR 사용법",
        cards: [
          {
            title: "시험 만들고 성적 입력하기",
            lines: [
              "**+ 새 시험**을 눌러 시험명·문항 수·날짜를 정하고 **시험 만들기**를 누르세요.",
              "만든 뒤 학생 줄의 **입력**을 눌러 틀린 번호를 고릅니다."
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
              "목록에서 시험을 고르면 **출제본 PDF** 단추가 나옵니다.",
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
