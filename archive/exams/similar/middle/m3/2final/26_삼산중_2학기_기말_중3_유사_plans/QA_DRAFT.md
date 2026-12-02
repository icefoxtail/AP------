# 삼산중 중3 기말 유사1 — 작성자 재풀이 및 메타 확인

- JS blob f5ca3475567316644900f61f8d296291a29474f2
- 원본 archive/exams/original/middle/m3/2final/26_삼산중_2학기_기말_중3_기출.js, 24문항/100점. 자체 재풀이 24문항; 외부 독립 블라인드 재풀이 NOT_RUN.
- 공식 choice-order-check.mjs judge 분기와 choice-order-lib 실제 원격 소스를 V8에서 실행 (Node FS/argv/exit/readBank adapter), exit 0.
```
ok   26_삼산중_2학기_기말_중3_유사.js  객관식 20

1개 시험지 중 결함 0개
```
- native Node target/judge NOT_RUN: 저장소 local checkout / DNS 실패.
- 원본 RPM record 존재, ACTIVE PT/TPL 및 parent, 2015 curriculum/unit/subunit/course binding 24/24 일치. 4slot 24개 source quote 결속, UID 24개 SHA256 Node 계산. 공식 resolver/등록기/4slot dictionary/등록 PASS 주장 금지 (NOT_RUN).
- 공식 shallow/full plan lint NOT_RUN. 원본 이미지 직접 시각 검수 NOT_RUN. 필독 문서는 원격 확보 및 관련 조항 확인; 일부 장문 전체 정독 미완료.

| 번호 | 재풀이 결과 | 풀이 근거 | 대조 |
|---|---|---|---|
| 1 | 68 | 중심각의 절반 | 일치 |
| 2 | 54 | 삼각형 내각과 접선각 | 일치 |
| 3 | 7 | 중앙값 8 불변 | 일치 |
| 4 | 10 | 분산, 표준편차 √10 | 일치 |
| 5 | 68 | 두 밑각 | 일치 |
| 6 | 8π/3-2√3 | 두 활꼴 = 2(4π/3-√3) | 일치 |
| 7 | 2.9999999999999996 | 호 길이/중심각 비 | 일치 |
| 8 | 110 | 평행 현의 대칭 중심각 | 일치 |
| 9 | 8 | 최빈값 6,8,10 | 일치 |
| 10 | 6 | 최빈값−중앙값 | 일치 |
| 11 | 3 | A 5/5/5 B 5/6/1 | 일치 |
| 12 | 76 | 평균과 편차합 | 일치 |
| 13 | 12 | 자연수 해 13 | 일치 |
| 14 | B; 2 | 세 분산 8,2,7.2 | 일치 |
| 15 | ㄱ, ㄷ, ㅁ | 정의 및 증가경향 반례 | 일치 |
| 16 | A: ㄴ, B: ㄱ·ㄷ | A 음·B 양 | 일치 |
| 17 | 120 | CE의 D를 포함하지 않는 호 | 일치 |
| 18 | 1.4142135623730951 | 직교좌표 B(6,0),D(0,8),C(-1,1) | 일치 |
| 19 | A; 52/7 | A:7.428571428571429 B:8.75 | 일치 |
| 20 | ㄱ, ㄷ, ㅁ | 중앙값 5.5/5.5, y>x 3, 차≤1 9, 양쪽≥8 3 | 일치 |
| 21 | 10 | 중심각 총합 | 일치 |
| 22 | 30 | 반원 남은 호 | 일치 |
| 23 | 180 | 제곱합을 평균과 분산으로 계산 | 일치 |
| 24 | [{"added":[[70,80],[70,90],[90,80]],"same":3}] | 후보 조합 전수 탐색 | 일치 |

## 후속 4-slot 재검증 (2026-12-02)
현행 main cd7c1952a32cb929fe434e184de450bfe954c8ff; source JS blob f5ca3475567316644900f61f8d296291a29474f2 (불변). 공식 validateData (blob f475bcb009080160489e189aa9e920e9cabb7613) / 현행 사전 (blob 07920194882d3924ac50e8bbffc5b723c3fc5e89) 원격 소스 V8 실행, FS/시험지 reader/부분제출 호스트 어댑터 사용, native CLI NOT_RUN. 이전 FAIL 7건: #12 goal 점수: not in dictionary and not declared as candidate; #17 given 오각형: not in dictionary and not declared as candidate; #21 bad format 서술형; #21 goal 변의 개수: not in dictionary and not declared as candidate; #22 bad format 서술형; #23 bad format 서술형; #24 bad format 서술형. 문항별 given/goal/method/condition을 재판정하여 24문항 224인용, FAIL 0, WARN 2. 후보 서로다른점, 점수, 오각형, 같은쪽, 변의개수는 신규 ID를 만들지 않고 후보 선언. 외부 독립 승인 및 compact import NOT_RUN. 기존 archive/data 경로의 증거형 파일도 같은 초안으로 동기화하되 정식 compact가 아니므로 출고 HOLD. 공식 shallow/full lint 및 네이티브 target/judge NOT_RUN.
- #9 only 4 distinct terms
- #16 only 4 distinct terms

## 후속 메타 및 시각 검수
- 신규 JS blob f5ca3475567316644900f61f8d296291a29474f2, 원본 archive/exams/original/middle/m3/2final/26_삼산중_2학기_기말_중3_기출.js blob 2d7249900b1becef9e8da4d33bd8ae3abf759462. 원본과 유사 문항별 ID·배점·난도 24/24 비교. Native Node SHA256 UID 재계산(원본/유사 48개), 유사 소형 메타 UID 24/24 일치, before/after 후보 필드와 JS 일치. CrossConcept 17/17, Condition 5/5 canonical ACTIVE 확인. 공식 등록기와 독립 승인 NOT_RUN.
- 아래 관계는 생성 출처 DERIVED_FROM만 뜻하며 검증된 TWIN/SIMILAR 판정이나 독립 승인 아님.

| 번호 | 원본 UID | 신규 UID |
|---:|---|---|
| 1 | qid_v1_986915f9c14f0e15947858f8eecab3401bbde0ab348fc13bdc12f5cfd7c32216 | qid_v1_1e652a7f55726e7d5f4a3db9d6e5d9609a55039db980cbb9c2fa9c0d6a4b8643 |
| 2 | qid_v1_e4145d804bb5a26f0af60985fcb426f3beb6a8d1626b0ffa8d80c843695ce4c4 | qid_v1_37ea5edf4815f164f401778b6434ae3ebfc950842804c6c892b1ae113efa6da2 |
| 3 | qid_v1_993ab516c88b6d46fb2d47217dfdc78222869aee89f3127fdb67c0298f1b25b6 | qid_v1_9db48811f6562a7da45f80d6092a88cefacbdcfe273c9d852b3d226908065f61 |
| 4 | qid_v1_9d655b81ca66e969059a251a08d66496e333716226923b8ae8d43561344bfa3b | qid_v1_932aef3649983f8600b86b9690226a6a1fee668d7cef52580bdc13bc1b615af0 |
| 5 | qid_v1_9c5a8cc1580f341f7c99e67a26dc3e17ebd46995986aabb7cf35ee38c1ab1ea3 | qid_v1_a06be9db0aaef110be2b3dae9e84d4e7881b9c118413f97b8a1c2c27779185f1 |
| 6 | qid_v1_393b562f064cd028b4317e40193c618be49be33f7da4d0861be9257d86c7ad2a | qid_v1_dc300631f60af85696f8c5b3ce1680b642c819d3052f91fe9c23813b11205b3c |
| 7 | qid_v1_9a1ac36243bc7d494aa3d74a509c7476a55bc58ea10c8c0eee43e3f07ca6e23c | qid_v1_38167314d5a8f268d9c40019b56f8f25f452e78e01bdf47769b1b1a9ea8a0acd |
| 8 | qid_v1_b9800369201c0291f509ec66fb327db21024c0f289bfb5746e755716834b952b | qid_v1_62701addb7b70efbe72899b6c15c36bb7fb61700b2704ac53dcc1ab0d30e947a |
| 9 | qid_v1_914b139d9f4a43909d82910971c3d0c9941db2c2ad15c34866dd109033e0bb1a | qid_v1_37ef25ba05a7f11a69b1d377135f6c547d3e66afd70d471794f411a7f06bc946 |
| 10 | qid_v1_cfed60311aca1dafd508d725fd740363aebb39d897a4a268d6cc23e525c6e1a7 | qid_v1_e35252d48d14d3bb93c9f45fd70066f25bc448eff58c1f2ba51f1a065a96e2cb |
| 11 | qid_v1_4f38796ca8ab6daf736a5eeea4b7b2a3443a26b89aca1e451481d5901364e76d | qid_v1_d415e83f47aa6fe097a69ebf89b2d93bb826f733a465b7d278f8ce21e1bdebe2 |
| 12 | qid_v1_19c7981a8b75a967c526b50042388593742804f21a4a96c0de35832fa2df80a1 | qid_v1_c15027a729e472b6c5a08975d7ffa6da327a3779282a004936b2242c3a86e951 |
| 13 | qid_v1_3f83fc5c4c5a6de375f97ecec61862c1e6fa728f65c86cddd1fa54a71e3aa3f7 | qid_v1_3e99002247bf2fee223b8d3d26e4c3b63150f619181a1096eb7139cdff059216 |
| 14 | qid_v1_685f62584ad6db17b34c8972351544911428560f33f19f4c7cae929e8f3d3476 | qid_v1_48fceb379939cf1d80dff3d9af7604a46981c053fb06b309ac4ce405889f5e03 |
| 15 | qid_v1_d4e25cfc5e4e22f69c14bab9bc14aaf96c517c011669d0f7c6be1d9fd9bb7b6e | qid_v1_a8c613df8fb1c90111465ae3051a3ba42f2344185174271781095584c63566f0 |
| 16 | qid_v1_d5128ece7bf9427121a9eb63ff1750fbd9b23fe5a71f4fde580a8bd4fa323b2a | qid_v1_300d8f1b51e9cc30290bdfc53fff1cf9202942a28a847a6570d793ae21575810 |
| 17 | qid_v1_4162799cbd3d02ec40e90389035f5c6248e8c06034dba4974fd58eaa2b4adfd1 | qid_v1_693bb79048d3f4f8313ab9861da43b7226d2ad086cf3ee8790ac98451c6c6ea3 |
| 18 | qid_v1_aef7d39d0048bc7cc66a5cb3ed45a2219aa0033d9b6e3e2a35aed878a9b6b2d7 | qid_v1_2e7d33d136351976b41399327a6bf480e7e4e9d011f797b64ab100a5e6fe6e30 |
| 19 | qid_v1_6e9c2edc036ab70365db18478cfaca0396f1206f3e0b7893a12a6e071b11a8bd | qid_v1_49cb68029f2e1405fd8229f04843929a01d6f933bfa09def2bfdaeb665d1cae8 |
| 20 | qid_v1_e028ad8d89b95dd983eeddd9d7d1eec61044b2772c6f361f042e8a238665d8a4 | qid_v1_36eadfaf06b0ce974bfe08cb9fc3981f210376303698e8532b705e2de58567e9 |
| 21 | qid_v1_bc425f303b4f282c3e627d847a11bb592e1597ea87da7dbbeace1caa93035438 | qid_v1_1fba70a913d2af298d39c969cdfbb31bce65ff84029b2d4d5b50d294d043dab7 |
| 22 | qid_v1_9e24659a36a4be4ee198c06dac5b27c69f74905521b099fab1da4ea533cfcc81 | qid_v1_cc1ac4f1ae7c8a330bd64ad9ebb5902318ced4e6b7a6cfbf9d28daf38c452c57 |
| 23 | qid_v1_af9fbd2f2ce2ba941ebd460cafe4c34028da94561cab5f94a45c457871d67d22 | qid_v1_b8a921043417af0e4e869289e500506d506fd8653ec0c13e49f236b21a1b6f19 |
| 24 | qid_v1_8897d0f837347e51ce5ab01ff5204a33b676646fb54e054a27361dd66fba7c43 | qid_v1_946795d8ecfa2fd294f913eecb32a6e130e423374a5dd97599b26080d02c7f69 |

- 4slot 증거형 파일은 시험지 옆 stage-local .4slot.json에 유지. 이전 Draft가 archive/data/item-4slot/...에 복제한 비compact 증거형 파일만 제거하여 운영 데이터 오인 방지. 공식 compact import, 별도 독립 승인 미실행(REGISTER_PENDING). 신규 후보 용어 승인 및 compact 생성 후 배치 통합.
- 통계 plan 11개/17차트 엔진 실제 순수 모델 함수 PASS (V8), 전체 plan lint shallow/full NOT_RUN. q07 정규화 모형과 q18 수선의 발 간격 보완. RENDER_NOT_RUN.
- 현 환경에는 AP 저장소 checkout 없음, github.com DNS 조회 결과 없음. native target/judge, 공식 전체 lint 및 등록기 실행 NOT_RUN. archive/data/item-4slot/AGENTS.md는 현행 main에서 404. 지정 문서 전문 정독 완료는 선언하지 않음.
