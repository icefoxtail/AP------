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
