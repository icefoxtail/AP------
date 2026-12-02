# 배치 040 수리본 재렌더 결과

이번 대상 10개: 렌더 성공 4·실패 6, 성공 중 main 반영 4·실물 HOLD 0. 기존 원장과 구분한다.
- PR #4194: https://github.com/icefoxtail/AP------/pull/4194
- head: 992eb131e22bf8bd6082657bf16b03590ed485cd
- merge: b1c2a26b8f2aa4f91ec0dfdbd673ea5f2900a17a
- source pin: 3f781e95fcf472e5d2336e501e79e27fb6eb9aae
- repair pin: 7e3e10bb1ff8df88848613ce239fbe815ffc91e9
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL, 대상 12 경로 main readback 확인. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 미적분II_064_등비급수의활용-점의좌표_고2_유형은행1-q2-problem
- 미적분II_202_최대최소의활용넓이_고2_유형은행1-q11-problem
- 미적분II_082_지수함수로그함수의극한의활용1_고2_유형은행1-q3-problem
- 미적분II_090_미분가능을이용한미정계수결정_고2_유형은행1-q10-problem

## 렌더 실패 6건
- 기하_206_두구의위치관계_고2_유형은행1-q2-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 기하_206_두구의위치관계_고2_유형은행1-q3-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 미적분II_093_삼각함수의덧셈정리2_고2_유형은행1-q13-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1-q10-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1-q5-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1-q8-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
