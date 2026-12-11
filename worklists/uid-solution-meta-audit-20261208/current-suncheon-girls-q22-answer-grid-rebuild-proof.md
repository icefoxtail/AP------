# W3 순천여고 Q22 — 확인된 정답표 누락, 단독 leaf 배포 보류

- 판정: `CONFIRMED_DISPLAY_DEFECT / HOLD_ATOMIC_PACKAGING`. 원격 변경 없음. 이 기록은 검수 원장용이며 운영 소스·Core·leaf 승인 아님.
- 수정 브랜치 기준: `cacdccfa5ba0eaffc20d877b426b1dba6caf2431`. 비교 merge-base: `a9634f22d59112c747ef7077dad14d5fceb83c25`. 확인된 packed catalog Git blob: `8a3a152ada09ad437e05dcd36be9d8edaad57655`.
- 공식 sparse source-leaf preflight는 해당 시험지의 투영이 정확함을 확인했으나 이 브랜치의 첫 leaf를 Q22만으로 게시하면 기존 수정 여섯 출처의 정본 투영을 갱신하지 않는다. 현재 후보 패치는 게시 금지.

## 재현된 패키지 결속 문제

`archive/tools/build-archive2-catalog.mjs`: `ARCHIVE_REGISTRATION_ACTIVE_LEAVES`는 leaf index의 sources로 selectedSources를 제한한다. `sourceBaseline && !selectedSource` 분기는 전체 카탈로그에서 해당 시험의 기존 시험 레코드, 문항 레코드, 정규화/원본 해시를 복사하고 `continue`하므로 최신 JS를 읽지 않는다. `.github/workflows/archive-pages-release.yml`은 등록 leaf index가 있으면 `archive-pages-registration-projection.mjs prepare-worktree`를 호출하고, 그 러너는 이 ACTIVE_LEAVES 변수를 설정한다. 이 분기 때문에 새 Q22 leaf의 정확성은 전체 이전 수정의 정확성을 보증하지 않는다.

브랜치 변경 파일 목록은 GitHub 정확 SHA compare(merge-base 확인)에서 읽고, 다음 6개를 브랜치 SHA로 직접 가져와 Git blob과 정규화/원시 SHA-256을 검증한 뒤 packed catalog의 `sourceHashes`·`sourceRawHashes`에 대조했다. 6개 모두 packed catalog에 존재하며 모든 해시가 다르다. generated-lite 파일들은 이 표의 시험지 JS 범위에 포함하지 않았다.

- `original/high/h1/1mid/21_효천고_1학기_중간_고1_기출.js`
  - 브랜치 blob `0a50436f18ab650adad88e2bd2d0232967a0c620`; 브랜치 SHA-256 `54ed64d93d42a026b3f282fb8cdd8a2267bd6f65812338e03e14c8259d413276`; packed baseline SHA-256 `391664620ea204c3d656a026741645f2777163d6bd1baae3030d91a03cb183dc`.
- `original/high/h2/2final/22_복성고_2학기_기말_고2_수학II.js`
  - 브랜치 blob `dee9ad40ea24c112a260136b0ea47d519ddd20a1`; 브랜치 SHA-256 `cf0d17c4ef39c26a714b46871c47ff476eebca80bcf20731d1a29aab119e5d5f`; packed baseline SHA-256 `a75c65e7073d273195175b6012ac3514408d90f94bb88fff0f37d276028d90c1`.
- `types/high/h2/미적분II_003_일반항aₙ을포함한수열의극한값_고2_유형은행1.js`
  - 브랜치 blob `92e48ca07501e3e5b9904988f90ce685d3f6d9c2`; 브랜치 SHA-256 `76eb7c6ec96dd3f110b31acf061ba387a9cfd16959e684f3c83f77a10b84d354`; packed baseline SHA-256 `4a04a83b604269d80fff9cf37f7838ef492512c75f5a73afa1dd62be1944bd94`.
- `types/high/h2/미적분II_027_rⁿ을포함한수열의극한의활용_고2_유형은행1.js`
  - 브랜치 blob `3cc4ac86677643a8abae270b3af3a77b6b5dcced`; 브랜치 SHA-256 `e368c4ebe851cb367909311f58b7ee46fcb52331e45e3a64f9f92dfd4d3475a6`; packed baseline SHA-256 `7c01b1d09debba6d2012992bbfd9480fc5b419ef230cd4bfb5afe3527e08cc3d`.
- `types/high/h2/미적분II_229_다항함수×지수함수의부분적분법_고2_유형은행1.js`
  - 브랜치 blob `4dd8fce9faae3894dc39999316351cb6efce58a9`; 브랜치 SHA-256 `cbf507d79bba664b89fe5efa0363539b967540d73611048013ed62ef2ad1cb2a`; packed baseline SHA-256 `1680d755990e030390f41e40a28be391201a4f9c68f6c9ecc809d956c6cc1a05`.
- `types/middle/m1/중1_1학기_문자와식_만점유형+시험만점_pro.js`
  - 브랜치 blob `5ac1a01552489d74fa1249bfab00575c198e38f7`; 브랜치 SHA-256 `ad646b309e529444dcaf5b7ff529dfc01320330838623c62789b5f4ff43c0b1c`; packed baseline SHA-256 `ee7a5981970c6dba0248a6a098fd5df60b74c62ecf77ad0173e6300b2ade8f6d`.

## Q22 — 수정 가능 내용과 검증 경계

- 정본 UID: `qid_v1_815fe636a281af5544468712b3fea573c1cd4637695732c1f86a422113fdb2dd`; 원본 `original/high/h2/1final/21_순천여고_1학기_기말_고2_수학I.js`, source ordinal 22(서술형 2). 기준 source blob `f79555abe39f5007d22bcfb19ce22afebcbb893b`; 정답 문자열 한 줄만 수정한 후보 blob `9c22c6431586887240456e41ff86fb9910a4a68b`.
- BASE 390px 실제 정답 구성 요소: 기존 `484` 단독 → `(1) $3a$, $9a$ / (2) $a=4$ / (3) $484$` 세 줄. 같은 23개 정답 참조 및 나머지 22개 답 보존. 발문·보기·해설·그림·UID 변경 없음. 두 자식의 합이 3aₙ이므로 첫 두 묶음은 3a, 9a; a₁₀=2a+2=10에서 a=4, 다섯 묶음 합은 121a=484.
- 자습은 기존·수정 모두 서술 자기 채점이며 자동 응답 비교를 하지 않는다. 공식 배점 기제에서 Q22 essay, cap 700(7점). 0·2·4·7점 및 미채점, 이전 교사 4점 결과가 모두 같다. 전체 23문항 rubric 객체 동일; Q21·Q23 기존 배점 모호성은 별도이며 바로잡지 않았다. 실 운영 DB나 기존 봉인 점수는 열거나 수정하지 않았다.
- 4슬롯 공식 exact builder에 18 활성·5 보류 동일, Q22는 기존 `STALE_STUDENT_PAYLOAD` 유지. DIRECT_JUDGMENT의 내용·텍스트 지문과 결속 `row` 유지. sourceFingerprint만 `b13d644b94f095896591d115f68cee88c86a2c0de81054b822c96afe0602563b` → `0e273d98634bc932413ab01c0bbf4a0bd3c7b562f7d579c67ba6ec732942fcb1`로 변경되고 assignmentFingerprint `2932c1bac5ed5e9113701be1b77fcaa0933f74bec3e19c5b53856bb0da5356f9`는 유지.
- 일반 2015 검색 map의 Q22 가드는 기존 catalog와 기존 Core 또는 새 catalog와 새 Core에서만 통과한다. 교차 쌍은 실패한다. 공식 leaf 생성 행으로 63,874문항 × 15개 필터 × 2모드(1,916,220체크), 기존 매핑 114건, 제일고 확통 23/24 일반 노출·엄격 0을 보존했다. 이 테스트는 Q22 내부 회귀 검사이지 전체 브랜치 배포 승인이 아니다.

## 다음 통합 빌드와 공개 전 기준

1. 최신 main/R2 상태를 다시 고정하고 공식 등록 writer가 사용할 **전체 체크아웃**에서 기존 수정 전부 및 Q22 source+Core/cache 변경을 한 번에 스테이징한다. 이 기록의 Q22 단독 leaf 두 파일을 올리지 않는다. 같은 source/guard가 이미 바뀌었으면 exact hash부터 재판정한다.
2. 격리된 등록 검증 작업공간에서 `node archive/tools/meta-foundation/question-metadata-format.mjs assemble`로 전체 승인 shard를 조립한다. `ARCHIVE_REGISTRATION_ACTIVE_LEAVES=` `ARCHIVE_REGISTRATION_SOURCE_SCOPE=`의 표준 경로로 `node archive/tools/build-archive2-ready-catalog.mjs`를 실행한다. 필요 시 공식 등록 writer가 source inventory·canonical identity·등록 인덱스 생성 순서를 맡고, 손으로 hash나 승인 행을 고치지 않는다. 실제 운영 DB, 봉인 rubric, 이전 제출, 4슬롯 근거는 수정 대상이 아니다.
3. 산출물의 여섯 출처와 Q22 출처가 모두 배포 JS bytes와 일치하는지 확인한다(`sha256` raw 및 BOM/CRLF 정규화 → `sourceRawHashes ?? sourceHashes`). 복성고 Q18 등 확정 canonical UID/ordinal 및 4슬롯 보류 유지, Q22 정답표 세 줄·4슬롯 보류·legacy 일반 검색 통과, 엄격 기준 동일을 실제 패키지로 재현한다. 이 채널의 최종 검수 및 운영 병합은 사용자가 지정한 Codex/운영 단계에 남긴다.

## 재현 도구와 후보 식별

- 원격 고정 JS 확인: 정확 수리 SHA의 GitHub compare에서 수정된 `archive/exams/*.js`를 열고, Git blob(`git hash-object`)과 앞의 SHA-256을 대조한다. `archive/data/archive2-catalog.json`에서 `sourceHashes`/`sourceRawHashes`를 확인한다.
- 로컬 sparse proof 명령: `ARCHIVE_REGISTRATION_SOURCE_SCOPE=<absolute-scope-file> node archive/tools/build-archive2-catalog.mjs --prepare-source-leaves`; 이는 Q22 행만 검증했고 전체 활성 산출물은 승인하지 않았다.
- 참고 후보 8파일 패치 Git blob `ed933919679941cddbd20a6970f15b1098414e71`(75,896 bytes), 관찰된 단독 leaf 합계 68,874 bytes. production-ready가 아니다. 심사 산출물에 있는 before/after 후보 blob과 각 캐시 키를 그대로 결합하기 전에 표준 전체 패키지의 실제 행을 우선한다.
