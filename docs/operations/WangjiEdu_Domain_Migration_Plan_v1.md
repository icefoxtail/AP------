# 왕지교육 서비스 도메인 이전 계획 (wangjiedu.com) v3

2026-12-04 개정 · **미착수** · 이전 날짜 소유자 확정 전

공개 사이트는 `wangjiedu.com` 한 출처에 둔다. **세 Worker의 CORS를 먼저 배포하고, GitHub Pages와 Cloudflare DNS를 연결한다.** 이전을 검증한 뒤 기출 원본 비공개 분리는 읽기 전용 조사부터 시작한다. 이 문서는 두 작업의 인수인계 기준이다.

## 1. 현재 구조와 확인 근거

저장소 구조는 `5294f039e4` 기준이며, 공개 응답은 12월 4일에 확인한 표본이다.

| 항목 | 2026-12-04 확인 결과 |
| --- | --- |
| 공개 사이트 | `https://icefoxtail.github.io/AP------/` 루트가 HTTP 200으로 응답했다. `wangjiedu.com`과 `www.wangjiedu.com`은 확인한 네트워크에서 주소가 해석되지 않았다. [Pages 배포](../../.github/workflows/archive-pages-release.yml) |
| API 3개 | APMS·EIE·공통 Worker는 새 Origin을 보낸 사전 요청에도 `Access-Control-Allow-Origin`으로 기존 `https://icefoxtail.github.io`를 반환했다. 새 출처를 허용하는 배포가 필요하다. |
| 시험지 이미지 | 2026-11-01부터 `archive/assets/images`는 Pages 패키지에서 제외하고 `img.wangjiedu.com`의 R2에서 제공한다. 공개 이미지 표본 한 개의 HEAD 요청은 두 Origin에 각각 맞는 CORS 헤더로 응답했다. [R2 이미지 운영 문서](../../tools/r2/EXAM_IMAGE_BASE.md) |
| 원본 데이터 | Pages 배포 목록에 `archive/exams`가 포함되고, 공개 저장소에도 원본과 그림 사본이 있다. 원본 분리는 본문·그림·파생 데이터를 함께 살펴야 한다. [Pages 배포 목록](../../tools/archive-pages-release-manifest.json) |

루트는 왕지교육 허브이며 `www`는 루트로 이동한다. `/apmath/`, `/apmath/student/`, `/archive/`, `/eie/`, `/check/`, `/planner/`와 브랜드·실험실 경로는 동일 출처의 경로로 구성한다. APMS 교사 세션을 Archive와 공유하는 흐름도 이 주소 구조를 전제로 한다.

| Worker | 현재 API 주소 | 설정과 배포 |
| --- | --- | --- |
| `ap-math-os-v2612` | `https://ap-math-os-v2612.js-pdf.workers.dev/api` | [Wrangler 설정](../../apmath/worker-backup/worker/wrangler.jsonc), [APMS Worker Deploy](../../.github/workflows/apms-worker-deploy.yml) |
| `wangji-eie-os` | `https://wangji-eie-os.js-pdf.workers.dev` | [Wrangler 설정](../../workers/wangji-eie-worker/wrangler.jsonc), 기존 Wrangler 배포 |
| `wangji-common-worker` | `https://wangji-common-worker.js-pdf.workers.dev/api` | [Wrangler 설정](../../workers/wangji-common-worker/wrangler.jsonc), 기존 Wrangler 배포 |

## 2. 도메인 이전

### 작업 창과 역할

1안은 **12월 19일(토) 오전**, 예비는 **12월 26일(토) 오전** 한국시간이다. 소유자가 기말고사와 학원 운영 일정을 확인하고 실제 작업 창을 확정한다.

- **GPT**가 최신 배포 상태, 세 Worker의 유효 Origin 목록, Pages 설정과 변경 대상 DNS 레코드를 확인한다. 복구에 사용할 Worker 버전과 기존 레코드를 기록하고, 승인된 작업 창에 설정·배포·응답 확인을 진행한다.
- **선생님·소유자**는 GitHub·Cloudflare 로그인이 필요한 단계에 직접 로그인하고 권한을 승인한다. 이전 직전 APMS의 `AP_SYNC_QUEUE`가 비었는지 확인하고, 필요한 문제지 초안은 기존 주소에서 저장하거나 출력한다. 이전 후 휴대폰에서 학생 포털을 확인한다.
- 교사는 기존 아이디·비밀번호, 학생은 기존 이름+PIN으로 새 주소에서 다시 로그인한다. 브라우저 초안과 기존 설치형 앱은 주소에 묶여 있으므로 필요한 저장은 이전 전에 하고, 홈 화면 앱은 새 주소에서 다시 추가한다.

### 2.1 Worker CORS 추가와 배포

세 Worker의 운영 `ALLOWED_ORIGINS`에 `https://wangjiedu.com`을 추가하고 `https://icefoxtail.github.io`를 유지한다. 세 Worker 모두 유효한 환경변수 목록이 코드 기본값보다 우선하므로 실제 값을 배포 전에 확인한다.

APMS는 기존 Actions 배포를 사용한다. EIE·공통은 배포에 사용하는 `wrangler.jsonc`에 값을 반영하고 기존 방식으로 배포한다. 대시보드에도 변수가 있으면 배포 설정과 일치시켜 다음 배포 후에도 새 주소가 허용되는지 확인한다. [Cloudflare Wrangler 설정의 관리 기준](https://developers.cloudflare.com/workers/wrangler/configuration/#source-of-truth)

**다음 단계 조건**은 세 Worker 모두 양쪽 Origin의 사전 요청에서 요청한 주소와 같은 `Access-Control-Allow-Origin`을 반환하는 것이다. 실제 화면이 요청하는 메서드와 헤더도 함께 확인한다. 기존 출처에 회귀가 생기면 해당 Worker를 이전 버전과 변수로 복구한 뒤 다시 확인한다.

### 2.2 Pages 사용자 도메인과 DNS

1. GitHub 계정의 Pages 설정에서 도메인 소유권을 확인한다. 저장소 **Settings → Pages → Custom domain**에 `wangjiedu.com`을 등록한다.
2. Cloudflare DNS에서 루트 `@`에 GitHub Pages의 A 레코드 `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`을 넣는다. `www`의 CNAME은 `icefoxtail.github.io`로 설정한다. 모두 **DNS only**다.
3. DNS와 양쪽 호스트의 인증서가 준비되면 **Enforce HTTPS**를 켠다. GitHub Actions 방식에서는 저장소의 `CNAME` 파일 없이 설정으로 관리한다. DNS 전파와 HTTPS 옵션 준비에 각각 최대 24시간이 걸릴 수 있으므로 다음 날에도 상태를 확인할 시간을 확보한다. [GitHub Pages 도메인 연결 절차](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

### 2.3 검증과 복구

| 검증 | 완료 기준 |
| --- | --- |
| 주소·HTTPS | 루트가 허브를 열고 `www`와 기존 `/AP------/…` 링크가 올바른 새 경로로 이동한다. 기존 북마크와 인쇄된 QR 표본에서 경로·쿼리도 확인한다. |
| 교사·학생 흐름 | PC Chrome과 실제 휴대폰에서 APMS·EIE 로그인, 공통 API를 쓰는 화면, 학생 포털 PIN 로그인, 배정 PDF, OMR, 오답, 플래너를 확인한다. 설치형 포털도 새 출처에서 첫 실행을 확인한다. |
| Archive 출력 | 원본 문제·해설·정답과 그림을 확인한다. Pages 패키지 브라우저 스모크를 새 루트 `--base-path /`에서도 확인하고, 실제 주소에서 시험지 열기와 출력을 점검한다. [Pages 브라우저 검사](../../tools/check-archive-pages-site-browser.cjs) |
| 마감 | 선생님에게 새 주소와 재로그인 방법을 안내한다. 다음 정상 수업일까지 접속·로그인·자료 열기 장애가 없으면 도메인 이전을 마감하고 원본 분리 조사로 넘긴다. |

작업 창 안에 HTTPS·로그인·자료 열기 장애를 해결하지 못하면 Pages 사용자 도메인과 이번에 바꾼 `@`·`www` DNS를 이전 상태로 되돌린다. PC와 휴대폰의 새 브라우저 세션에서 기존 주소의 로그인과 자료 열기를 다시 확인한다. DNS와 브라우저에 남은 이전 응답도 확인한다.

### 선택 과제

- **A. 주소 설정 통합.** 현재 [이미지 주소 모듈](../../archive/archive-asset-base.js)을 활용해 사이트·API·이미지 기준 주소를 정리한다. [선택 과제 A 작업 지시서](WangjiEdu_Domain_Migration_Stage1_WorkOrder_v1.md)
- **B. API 사용자 도메인.** `api.wangjiedu.com` → APMS, `eie-api.wangjiedu.com` → EIE, `common-api.wangjiedu.com` → 공통 Worker를 연결하고 호출 코드와 설치형 앱의 전환을 확인한다.
- **C. 짧은 주소.** 아래 하위 주소에서 루트의 해당 경로로 이동하게 한다. Cloudflare Redirect Rules의 목적지 경로를 각각 확인한다.
- **D. 정리.** `github.io` Origin의 CORS 허용은 실제 이전일로부터 **4주 이후**에 기존 앱·링크의 이용을 확인하고 검토한다. `workers.dev` 비활성화는 **3개월 경과**, **B와 호출 코드 전환 완료**, **기존 API 주소를 쓰는 운영 호출 종료**를 모두 확인한 후에 검토한다. 기존 Pages 주소에서 새 주소로 이동하는 경로는 인쇄 링크에 계속 쓰인다.

| 짧은 주소 | `https://wangjiedu.com` 내 목적지 |
| --- | --- |
| `apmath.wangjiedu.com` | `/apmath-home/` |
| `eie.wangjiedu.com` | `/eie-home/` |
| `cmath.wangjiedu.com` | `/cmath-home/` |
| `apms.wangjiedu.com` | `/apmath/` |
| `student.wangjiedu.com` | `/apmath/student/` |
| `archive.wangjiedu.com` | `/archive/` |
| `lab.wangjiedu.com` | `/apmath/playground/` |
| `check.wangjiedu.com` | `/check/` |
| `planner.wangjiedu.com` | `/planner/` |
| `eie-admin.wangjiedu.com` | `/eie/` |

시매쓰 관리 화면의 짧은 주소는 해당 화면이 생기면 결정한다.

## 3. 기출 원본 비공개 분리

**미착수 · 조사 후 범위 승인.** 도메인 이전이 안정되면 Codex에게 읽기 전용 조사를 맡긴다. 원본은 비공개 Git과 비공개 R2로 옮기고, 공개 승인을 받은 유사문제는 기존 공개 서비스에서 제공하는 구성이 목표다.

### 3.1 읽기 전용 조사

- 공개 Pages 패키지와 Git 원시 파일·이력·릴리스, `img.wangjiedu.com`과 `r2.dev`, 검색 색인·카탈로그·조각 데이터, PDF·저장한 문제지, 유사문제에 복사된 원본의 노출을 살핀다. R2 대조는 Git과 배포 목록에서 확인한 키를 사용한다.
- 현행 학생 권한을 화면과 Worker에서 대조한다. 학생 포털 정책은 아카이브 시험지의 자유 선택을 제한하면서, 실제 포털에는 PIN으로 로그인한 학생의 **배정 PDF 다운로드와 제출 후 문제·정답·해설 열기**가 있다. 두 흐름을 포함해 교사 검색·미리보기·출제·출력과 학생 OMR·오답을 함께 확인한다. [학생 포털 정책](../domains/STUDENT_PORTAL_DOMAIN.md), [학생 포털 화면](../../apmath/student/index.html), [포털 API](../../apmath/worker-backup/worker/routes/student-portal.js)
- 산출물은 자료 유형별 **위치·연결 기능·현재 권한·분리 영향·조치안**이다. 현행 토큰 만료·폐기, PIN 시도 제한, 퇴원 처리, 배정·제출 시점별 접근 범위를 함께 적는다. 소유자가 조사 결과로 보호할 자료와 학생 열람 범위를 승인하며, 원본·파생물의 저작권 이용 범위도 별도로 확인한다.

### 3.2 승인 후 구현 순서

1. **복사.** 비공개 Git에 편집 원본을, 비공개 R2에 서비스용 데이터와 그림을 복사한다. 문항 UID·순서와 필요한 자산의 경로·누락을 대조한다. 비공개 버킷은 사용자 도메인과 `r2.dev` 공개 접근을 끄고 Worker 바인딩으로 읽는다. [Cloudflare R2 공개 접근 경로](https://developers.cloudflare.com/r2/buckets/public-buckets/)
2. **Worker 통로.** APMS Worker가 해당 자료와 열람 모드의 권한을 확인한 후 원본과 그림을 제공한다. 학생은 기존 이름+PIN 로그인으로 원본용 세션을 받고, 교사는 기존 APMS 권한을 사용한다. 원본용 세션의 만료·폐기와 PIN 시도 제한을 적용하고, 매 요청 시 재원 상태와 배정·제출 상태를 확인한다. 인증값은 요청 헤더로 전달하고, 원본 응답은 공유 캐시와 서비스 워커 캐시에서 제외한다.
3. **전환.** 승인한 대상부터 보호된 경로에서 열도록 바꾼다. `archive/engine.html?data=exams/<file>&mode=exam|sol|ans`를 기존 열기 주소로 사용한다. 보호된 자료는 로그인 후 해당 모드에 허용된 내용만 전달한다. 배정 PDF, 제출 후 복습, 이미 저장·출제한 스냅숏의 문항과 순서를 보전한다. 옛 QR은 필요할 때 로그인 화면으로 안내한다. [Archive 2.0 런타임과 원본 열기 계약](../rules/01_CANONICAL/Archive2_Runtime_Responsiveness_and_Original_Source_Contract_v1.md)
4. **확인.** 로컬 Worker·D1 시험 계정과 실제 Chrome에서 교사 출력, 배정 PDF·OMR·제출 후 복습, 공개 유사문제와 그림을 확인한다. 미로그인·미배정·퇴원·만료·폐기 상태에서는 보호된 본문과 그림 접근을 막는지 확인한다. 원본 열기나 출력 흐름을 바꾸는 경우 `node tools/check-archive2-runtime.cjs`와 해당 브라우저 검증을 수행한다.
5. **공개본 제거.** 학생·교사 흐름 검증 후 승인된 원본과 복사본을 공개 Pages·R2·색인에서 제거하고, 배포 패키지와 R2 복사 작업이 다시 올리지 않도록 설정한다. 기존 공개 주소의 응답과 캐시를 확인한다. 제거 뒤 장애가 생기면 검증된 직전 비공개 배포를 복구 기준으로 사용한다.

### 3.3 공개 Git 이력 처리

GitHub Free에서는 공개 저장소로 Pages를 운영한다. 기존 `main`의 파일을 삭제한 뒤에도 과거 커밋, 포크, 캐시, 내려받은 사본에 원본이 남을 수 있다. 공식 공개 이력에 보호 대상이 남으면 정제된 공개 배포 저장소를 먼저 검증한다. 도메인, 옛 링크와 배포 경로를 확인하고 기존 저장소 접근 제한은 소유자 승인 후 진행한다. 확인된 잔존 복사본은 조사 결과에 기록한다. [GitHub Pages 플랜 요건](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [GitHub 이력에 남는 사본](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository#about-sensitive-data-exposure)
