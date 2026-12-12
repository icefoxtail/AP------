(function (root, factory) {
  const isNode = typeof module === "object" && module.exports;
  const api = factory(
    isNode ? require("./archive2-core.js") : root.Archive2Core,
    isNode ? require("./unit-past-exams-core.js") : root.UnitPastExamsCore,
  );
  if (isNode) module.exports = api;
  else root.Archive2UnifiedUnits = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (Core, UnitCore) {
  "use strict";
  if (!Core || !UnitCore || !UnitCore.PROFILES || typeof UnitCore.classifyRecord !== "function")
    throw new Error("Archive2UnifiedUnits requires Archive2Core and UnitPastExamsCore.");

  // User decision 2026-10-29 (recorded in archive/data/archive2-unified-unit-policy.json, which
  // must stay byte-for-byte equal to this object; see tests/archive2-unified-units.test.cjs).
  // The 2015 and 2022 curricula are presented as ONE 2022-based unit list. This is a display and
  // selection grouping only: every record keeps its original curriculum, keys and metadata.
  const POLICY = Object.freeze({
    schemaVersion: "archive2-unified-unit-policy-v1",
    decidedBy: "user",
    decidedAt: "2026-10-29",
    scope: "DISPLAY_AND_SELECTION_GROUPING_ONLY",
    unitBasis: "2022 revised curriculum units (UnitPastExamsCore PROFILES, shared with 단원별 기출)",
    keysUnchanged: true,
    curriculumKeyConversion: false,
    originalCurriculumFilter: "OPTIONAL_DETAIL_FILTER_DEFAULT_ALL",
    unclassifiedScope: "PER_GRADE_SUBJECT_UNIT_UNCLASSIFIED",
    canonicalRuleReference: "docs/rules/01_CANONICAL/JS아카이브_문항메타_파운데이션_운영규칙_v1.md:242",
    description:
      "문제지 만들기의 단원 목록은 2015·2022 교육과정을 2022 기준 하나의 목록으로 묶어 보여줍니다. " +
      "묶음은 표시와 선택에만 적용하며 문항의 원본 교육과정·키·메타데이터는 변경하지 않습니다. " +
      "원본 교육과정은 세부 조건에서 선택적으로 거를 수 있습니다.",
  });

  const GRADE_PROFILE = Object.freeze({
    중1: "m1", 중2: "m2", 중3: "m3", 고1: "h1", 고2: "h2", 고3: "h3",
  });
  const GRADES = Object.freeze(Object.keys(GRADE_PROFILE));
  const UNCLASSIFIED_LABEL = "단원 미분류";
  const NO_SUBJECT_LABEL = "기타 문항";
  const HIGH1_SUBJECTS = Object.freeze([
    Object.freeze({ value: "COMMON_MATH_1", label: "공통수학1", course: "공통수학1" }),
    Object.freeze({ value: "COMMON_MATH_2", label: "공통수학2", course: "공통수학2" }),
  ]);
  const text = (value) => String(value ?? "").trim();
  const isMiddle = (grade) => /^중[123]$/.test(grade);
  const compact = (value) => text(value).normalize("NFC").replace(/\s+/g, "");

  const subjectCache = new Map();
  function subjectsForGrade(grade) {
    if (subjectCache.has(grade)) return subjectCache.get(grade);
    let rows = [];
    if (grade === "고1") rows = HIGH1_SUBJECTS;
    else if (grade === "고2" || grade === "고3")
      rows = Core.highSemanticSubjectOptions().map(({ value, label }) =>
        Object.freeze({ value, label, course: label }));
    else if (isMiddle(grade))
      rows = [Object.freeze({ value: "MIDDLE", label: `${grade} 수학`, course: `${grade} 수학` })];
    rows = Object.freeze(rows.slice());
    subjectCache.set(grade, rows);
    return rows;
  }
  function subjectByCourse(grade, course) {
    return subjectsForGrade(grade).find((subject) => subject.course === course) || null;
  }
  function subjectByValue(grade, value) {
    return subjectsForGrade(grade).find((subject) => subject.value === value) || null;
  }
  function subjectFromName(grade, name) {
    const identity = Core.normalizeCourseIdentity(name).replace(/c$/, "");
    if (!identity) return null;
    if (grade === "고1") {
      if (identity === Core.normalizeCourseIdentity("공통수학1")) return HIGH1_SUBJECTS[0];
      if (identity === Core.normalizeCourseIdentity("공통수학2")) return HIGH1_SUBJECTS[1];
      return null;
    }
    if (grade === "고2" || grade === "고3") {
      const value = Core.highSemanticSubjectForCourseKey(identity);
      return value ? subjectByValue(grade, value) : null;
    }
    return null;
  }
  function unitsForGrade(grade) {
    const profile = UnitCore.PROFILES[GRADE_PROFILE[grade]];
    return profile ? profile.units : [];
  }
  function unitsForSubject(grade, subjectValue) {
    const subject = subjectByValue(grade, subjectValue);
    return subject ? unitsForGrade(grade).filter((unit) => unit.course === subject.course) : [];
  }

  // Second-tier crosswalk used only when UnitPastExamsCore leaves a record unclassified.
  // Exact, unambiguous source labels / legacy 2015 keys only; anything ambiguous stays in
  // the per-subject "단원 미분류" scope instead of being guessed.
  const norm = compact;
  const label = (unit, names) => Object.fromEntries(names.map((name) => [norm(name), unit]));
  const HIGH_SEMANTIC_LABELS = Object.freeze({
    ...label("H22-A-04", ["삼각함수", "삼각함수의 활용", "일반각과 호도법", "삼각함수의 그래프"]),
    ...label("H22-PS-01", ["순열과 조합"]),
    ...label("H22-PS-02", ["이항정리"]),
  });
  const SUPPLEMENTAL_LABELS = Object.freeze({
    h2: HIGH_SEMANTIC_LABELS,
    h3: HIGH_SEMANTIC_LABELS,
    h1: Object.freeze({
      ...label("H22-C-09", ["행렬", "행렬과 그 연산"]),
    }),
    m1: Object.freeze({
      ...label("M22-1-03", ["문자의 사용과 식의 계산"]),
    }),
    m2: Object.freeze({
      ...label("M22-2-05", ["일차함수와 그 그래프", "일차함수와 일차방정식", "일차함수와 일차방정식의 관계", "일차함수의 활용"]),
      ...label("M22-2-06", ["여러 가지 사각형", "사각형의 성질", "삼각형의 성질", "도형의 성질"]),
      ...label("M22-2-07", ["평행선 사이의 선분의 길이의 비"]),
      ...label("M22-2-09", ["확률과 그 기본 성질", "경우의 수"]),
    }),
    m3: Object.freeze({
      ...label("M22-3-01", ["실수와 그 연산", "근호를 포함한 식의 계산"]),
      ...label("M22-3-03", ["식의 계산과 이차방정식", "이차방정식의 풀이", "이차방정식의 활용"]),
      ...label("M22-3-04", ["이차함수", "이차함수와 그 그래프", "이차함수의 활용"]),
      ...label("M22-3-05", ["삼각비의 활용", "직각삼각형의 성질", "직각삼각형과 도형의 넓이"]),
      ...label("M22-3-06", ["원주각", "원의 접선", "정다각형과 원", "원과 직선", "다각형과 원", "원의 성질과 도형의 넓이"]),
      ...label("M22-3-07", ["대푯값과 산포도", "자료의 대표값", "자료의 산포도"]),
    }),
  });
  // Legacy 2015 기하와 벡터 unit codes. 06/07 (성분/내적 spanning two 2022 units) stay unclassified.
  const HIGH_SEMANTIC_KEYS = Object.freeze({
    "H15-GV-01": "H22-GE-01", "H15-GV-02": "H22-GE-01", "H15-GV-03": "H22-GE-01",
    "H15-GV-04": "H22-GE-02", "H15-GV-05": "H22-GE-05",
    "H15-GV-08": "H22-GE-03", "H15-GV-09": "H22-GE-04",
  });
  const SUPPLEMENTAL_KEYS = Object.freeze({ h2: HIGH_SEMANTIC_KEYS, h3: HIGH_SEMANTIC_KEYS });
  const SUPPLEMENTAL_KEY_PREFIXES = Object.freeze({
    m1: Object.freeze([["M1-2-GEOM-SOLID-", "M22-1-07"], ["M1-2-STAT-", "M22-1-08"]]),
  });

  // W2 paired upper-unit findings still reproducible on the current catalog.
  // Bind each reviewed route to its UID and source payload fingerprint.
  const REVIEWED_UNIT_ROUTES = new Map([
    ["qid_v1_7554c40266a29e8cec01be28ea1f1a71f4cf022d0de188ab667a9458c1935487", ["43d81d4550506734f7e828227fbbe4cb10e62acb9bb18ab352af7e3615f62bc9", "H22-C2-07"]],
    ["qid_v1_f9331a9b3af3d37055c1fc383edeba0625918a2c398268614cd765d3efb0ef0a", ["e26ed8732d360c92e19f1d6d50042e2207e7818c6dd6da6083a723dc8b91d57f", "H22-C2-07"]],
    ["qid_v1_25339e28ca8562a32e3cbe557021d2fad589ef832ab5865b1c3c71a4647e5759", ["bb92334abe12879b0924cd1e7fc902cec7b80e3295494fccefe7e61917d143e4", "H22-C2-07"]],
    ["qid_v1_e94b0fbe40558ec48cabef347f8c723ae93e30a759fd9d748bfb0d242f7a47f3", ["d72c5077b1408a1644e366d653b2a8546eca81b46bbeb6f8f0e5205c9a804cfc", "H22-C2-07"]],
    ["qid_v1_445cc1eac989f5ef38cb28edfbbe76bfb1083450e6af8094f7eec80bf2db0474", ["66bdda5578a6e240e079dd9cab8da9f31fb4a2ef06419d05bae00b0b8e20d95b", "H22-GE-05"]],
    ["qid_v1_b9aa26ea0ddac8914f1bdef592387706b9086129d2ff7bcdc286a4d9567d5933", ["b97c3fbe8061dc13af3eea99f0111f363a71fc5fae69212941135633893c3eaa", "H22-A-02"]],
    ["qid_v1_fe1315d78f4cd59a0fda087864a04bde48288cbef5ccb4fe276a7833e63d7958", ["8993c2fe6bf2483925f594251f5077fbf5b2a8e109f75763f56f075120b42686", "H22-A-02"]],
    ["qid_v1_5f025b4f7813da33941ed67a0d3918095816edfe326acf4b3fc42673ee8876a1", ["c2cd8622c702a77378b484c9fedd1761a4985d25f66f5bfaea0100579b3fde33", "H22-A-03"]],
    ["qid_v1_96aefa8296c1e25ec71ce803cd898770dadd8c6d9c9bfd62cdf2f4111a7290af", ["c46524a3e964f1252fee4027b7e519d7ee2fbfc13fd7aee79c4bd11761d5b150", "H22-A-03"]],
    ["qid_v1_8ed7d483c049057e1ad6ca180cb493e5e8526413b16861f738d2188a29be58fd", ["9e4287dc929ab61c740fbfb30d8ec109db302d66687f0c6d095dc78e90e25dfc", "H22-PS-03"]],
    ["qid_v1_359f4cc10d6577b795b5583bddb58529e2e9396fffe3abf46899cc5de0328786", ["c587025303bb2b04a468785b738c94ef959fe8e8f1c599207a87a9dc60289ca2", "H22-PS-03"]],
    ["qid_v1_41429a28cfa36f3d30350e01750d7d8180c6d12a0a02a2b18323c437b0766804",["cd335d2a878b276f139ddc9494c0384c42b5bb5e6b181c199f2e20115feea3d4","H22-C2-04"]], // W2 row 40484
    ["qid_v1_5a7d7d4326d677718481aa0a7fbe0538f7d6f87fbadd3afa6f8f3941748d7e85",["d9591333a33a5cd6ec664beb0868e464fe25edd2eeedf4e1acd6ec536fcdfd8a","H22-C2-04"]], // W2 row 40485
    ["qid_v1_4ed56affcbb44d1bec5720a4a3d0d64c8d65b0725b04b4eb860f5f5fe35c5aaf",["36cb20587f37df9d949f6792ae17365e8dce5e54ff45b35331e96c9f623f5dd5","H22-C2-04"]], // W2 row 40486
    ["qid_v1_7b0cae76aff1b2bf5b53ecb5c351daf9ce0ebda14a5f5c1093dcaa367597d66a",["89964ff38a76ded1e175dbbdcd9e0096eb4ad1b7553da2d7860e484335094078","H22-C2-03"]], // W2 row 40487
    ["qid_v1_85bb707bce83560c0dd905e465f42db9df94986dc17954eb08b9d5c034934f3c",["5281f52ba3f3d7634d2d6c8b045814ef92ac157bbf209fb4cb47b33d359bc3cc","H22-C2-03"]], // W2 row 40488
    ["qid_v1_ba26fc5168ec255c80eaae8e3cf1302f49c2df8b33691942233c1e5f96f5e8e3",["da20085274c584e4327ba47f747c6557ef33f3f64d6c25b69ac4cd83eecdf742","H22-C2-03"]], // W2 row 40489
    ["qid_v1_bce1c77032567530f404f07538cf31f5f0b60dd39fc9083db16988f12c3ce48f",["ea3dd87c40b8e55bfe3af200f9e3421b9b48fcce3c748e49486bd794a4e91e4a","H22-C2-02"]], // W2 row 40490
    ["qid_v1_9d8689275d58d49e83bf7dbe10c703984acd098dd80bb6727199831f61dbebec",["f104e139a9d50c90f3549db8f97bdcbed5f2f9c7f0c2a85fd9ccce48f1061a13","H22-C2-02"]], // W2 row 40491
    ["qid_v1_3ddfdfc601736e7ec4bf0c1e5026c0ff4965cef0a02960c27d87ae32b4a9fc60",["250b004501e187a478b1453ba061194e3105b81145e2eccba6437760d54b442f","H22-C2-02"]], // W2 row 40492
    ["qid_v1_65108e12b522c54d1cd2f3a4c900cd5f18a1f5431cdd20b8046ce69ea2f7a5e3",["8c123a0bbe1f9a4b65799fe58c7a7ac91ee12375b81f78beb5934d73394c1d1b","H22-C2-01"]], // W2 row 40493
    ["qid_v1_0380174db326b3cff4bc416266d3f7c294db16493fe57cacc40b4d7512baf605",["b61f4af5ddb11ee984278fbaef9ddbebdfc146e1420929f36fc0f507c59df6c8","H22-C2-01"]], // W2 row 40494
    ["qid_v1_646b924b50fef7636147febb9f86397a3144e95208cafd4c7e93b33fc756e505",["a0eee04770cefa1b9889d94c74e93bf3d8af5312388423cfedb9fcaca96bf8a8","H22-C2-01"]], // W2 row 40495
    ["qid_v1_f3dcc847608e6545066ce44522737a8bfb2e7710b8763aa1fe728700b8724c1e",["eaa955b9bde9a09e5192d6ffbcf5a97be007cb49ad93c0d57b541a9af25815be","H22-C2-01"]], // W2 row 40496
    ["qid_v1_c4690a9dc6bd92e0e93c09d109cabd844404f1b1a25c1677b0f3805feb09c37f",["b086b1a39522254b884531c0d91341d5d0135b2537b4a93d3aa1d8e06f5039c6","H22-C2-01"]], // W2 row 40497
    ["qid_v1_1d7ac58aa004931ccd01d3e611a956e23cc9627ab8f46f10abf8d43b3ca1944d",["25105022d09008833792bd3e615fd0ea6cd2edb70843285d581b51d65771ca7e","H22-C2-01"]], // W2 row 40498
    ["qid_v1_c34abca5d3ed8348c21cc5522965577435e21f7557c6bcadb283e9418604b7b6",["34ac1c14292fa450494b34b287d0659b3c9706bcedeef11d4368e65ae4e6d463","H22-C2-03"]], // W2 row 40499
    ["qid_v1_f7475aaaec07be4b0cb304b6e208cd76c781618f1f27381fe1317f648b9e2961",["b28bf033a4fbe76c84fdd94b27716d25be533ac44ab4d996f7961bdebcc7ce4b","H22-C2-03"]], // W2 row 40500
    ["qid_v1_5619af094d32c26dac8ed3f373587790098b216bd91e4d6cb492828304347996",["77950f6398a2f952b0fc8b04bda96f58a1a255d4bf4df67e108afc2ab379c9d7","H22-C2-03"]], // W2 row 40501
    ["qid_v1_36d6135dad3aa14b51590a50d3419d0c3b6cf9c690050f4d875a0d5597fa1add",["70d678d695090f1693c37a3b965db2b68cfe7b73cb85849164fe7418943ed330","H22-C2-04"]], // W2 row 40502
    ["qid_v1_97e21ba21193728217a2fbaee63237875da36f1f40abea7639c184c1c2f3d46a",["4c84057c8768133a0528004bd894134d314f93e33cd514168d2592bfdb0fa727","H22-C2-04"]], // W2 row 40503
    ["qid_v1_bbf0310908893bbebd3c975cc8e1c96bdad0d5009afadb62c3eb981bb5120dbe",["64dd3255cc7b81ce87dd073af3efcf6b014718503521987efeb5f2325447db44","H22-C2-04"]], // W2 row 40504
    ["qid_v1_fa197f78205620a09a078c01d0ece1885b7e633ebc4439e802f0875ce9f5aad5",["438cad2005d3c846cf02dba8b588a167b1c6839c4d264ca63f94cfa8ae977d3c","H22-C2-03"]], // W2 row 40505
    ["qid_v1_a01a04b24c6c02d53031f8d8697bc8c68379d2df66be299c9bfda9382e14fc8e",["9bef408fafd2d547e2d8832eb13884957ac21d89b964ffe34318f9f3b5cc7bd5","H22-C2-03"]], // W2 row 40506
    ["qid_v1_96691fae4816ceabd7fd6c8f667942b0a90d021115ae0655a572b794a8686cb2",["20fbc1f15b89d5caec41897a7da831193f6ee8e9ba9fb1ab57475ca08ef1960d","H22-C2-03"]], // W2 row 40507
    ["qid_v1_d71be4bd61e9c6a19eddaa94265fbb9fbe213721b5b3c2ccebf7f8b568de4e46",["8b6177de3bd4b7ffa53097cde2e383ba8d696b9723d741b1f865d4097a15bcdd","H22-C2-03"]], // W2 row 40518
    ["qid_v1_4738b2f59a4aef654282b4ad70c882499e321916f792e9c54e0a0e7addaa44d8",["da0565a4869cac75669a904738a6162cf59c538bbc64ad14598adacb37ec67f2","H22-C2-03"]], // W2 row 40519
    ["qid_v1_ac31debb686d052e8d0d54ebfe51d3a599fe1185aeaa24e94ee941ff27c44579",["5a4c6e23af009b3b339fce9dc1eb69c3dc44cf866f55b7b7e57c55d90c0b0f5e","H22-C2-03"]], // W2 row 40520
    ["qid_v1_a3ba92809177236c0c9ebc9c2e5424e13d0103f8fb7ade47859edcc09c04a4e4",["efbfad7c6a413153bd0a6d800bb72c323d826c2cccef88ed44e6708053e3109a","H22-C2-03"]], // W2 row 40521
    ["qid_v1_e7dca4c1b725e395a2aac2ad24e551fd3bc27383bcb422c4c17968d33a9f8229",["9f24dc7d8f03ada09660f038838466c5b852cf3f039ff415c090913de18c12e4","H22-C2-03"]], // W2 row 40522
    ["qid_v1_321a39e8d51175654ed762210bdb073e0b85937e3a8d7a9f24d6d4f43f9d45a0",["193c0807d98ca5ca8f316836d42c829f42d686583e9587b533b28a4ef318a579","H22-C2-03"]], // W2 row 40523
    ["qid_v1_e729cf2c721c6b13cb285afc89efc620cb24eee7a47102737352a0bbebb10acf",["0cfd414ed945178e4522f9d48e5f141891a79d462b63172e55b1093745fd96f1","H22-C2-04"]], // W2 row 40524
    ["qid_v1_bcb46b3ba1805bcb9d88bf33eee3fdc2339584d3680be889864caa8471e37463",["5279faf1969b04e43ca6c0fdef6bfbcd24a2b3661044efd81c7b66526dec69f3","H22-C2-04"]], // W2 row 40525
    ["qid_v1_82a489ecccd6cb425bfd5d8bd87009b06370d100ec923ca3d49e1cafc18fed36",["f5ea3ab78f682cd3e04783350ff2eb17cba06630eff7fc1ac713f296d8627e9a","H22-C2-04"]], // W2 row 40528
    ["qid_v1_cfddd6a6cb136a53809612a10bc4b7ffd9145a782bcba9ceec4eeeac9739d543",["fb9f0121dca79b9ea2b3aa799433a2f13e9861f368bb04f80bc48fc24811893d","H22-C2-04"]], // W2 row 40529
    ["qid_v1_41d655484ed29ca448523b39bbbfcfdda8ab017feff76dd7a0fdebb59a606264",["0ecda453069cb20c7d1a0ecbcf7967e5e75159c3a1e57fb4248ded12365d6e16","H22-C2-01"]], // W2 row 40532
    ["qid_v1_c8ae07ac854f8bdc63b17959106da4ec8350c8c59240fffa1e692144fde8d27f",["7db95568e614625d9da605ae8a9bbd33d74e627a0a543770b29eb89ecda14c90","H22-C2-01"]], // W2 row 40533
    ["qid_v1_4f07e27660ba76d7fb4ad175ea83748ff49d5ddd6e6c0821197a38b5ba5ed839",["5b9e08456922104e3be728a0c187d2e05dbf872f5226e95da1ad780b79dc2786","H22-C2-03"]], // W2 row 40534
    ["qid_v1_25657dc14cb02dbb6648640aa65b09632d5dba6f4356704f7db1ecaf1118c9e0",["015b15b73e72decac958fb04fcb67ac04c71bde7ec8135a7c18347b3817f083c","H22-C2-03"]], // W2 row 40535
    ["qid_v1_d397a815e12ec313b7c5d82194d5cade1ce2cf51a4646687f0750839c334a5ff",["c5edcc92ab53cd8a548f2d8b0b5b3e298f73e13f16560aaf07ab28b1c69968f1","H22-C2-03"]], // W2 row 40536
    ["qid_v1_354d62ce20881cd778bef31c92f0c5187d70303013f067a5285850562acac285",["44d58f3179ffce892afa2779b4ef217278be1c5a6d48e4a3d85b72f85a7ce1d9","H22-C2-01"]], // W2 row 40537
    ["qid_v1_f389132807f48b1bab094505267287d0af874807f1b33af08e462a5eaf713e99",["e53a48854d6db610a49f330481f34f21b4099bffe35a1f4cee9bd0312b88c322","H22-C2-01"]], // W2 row 40538
    ["qid_v1_bf315e3d087cb343971f54cc2a0970a9b9fc8098886e251028ef1a2517ae9e89",["2416b17e867fe1c40910843049a3aaaa04b72dc8ba81e4fce24420ef0ac1ba94","H22-C2-01"]], // W2 row 40539
    ["qid_v1_c71afa23637b7ac9cfafc473260c661697b98da3f47974b9e9633ac271d102cf",["80625894703e98166220b3de109c5badf8fd3c899e1f9b2a35b018d727e0dceb","H22-C2-04"]], // W2 row 40540
    ["qid_v1_9d228a4180945f4c28a1177d6e09c034ede1734442697c3e67d558d94871eaf0",["c7a6237f0ce24025b51d054b4b9358ef1fc70b3e73432f513765a4665c2a529f","H22-C2-04"]], // W2 row 40541
    ["qid_v1_2e0b45902a9ce3e7b6b48d15c885fc3397151db680228164a5e27ff23c7c464b",["a42847b13f34afc35d0af8991398cb794053da75a79749779bbc85cf5f2fd739","H22-C2-04"]], // W2 row 40542
    ["qid_v1_bcf4b8d1d18bd59e03f41b7dd9562d467580dfea6e3d652df681ce4e6e85a23c",["c20aa82df4251216c74a57f3cff4772ba24068f09106c4fd6ddc0fc13cfa0d59","H22-C2-03"]], // W2 row 40543
    ["qid_v1_eed3e1dd5efa7f163efe01df54bf381b275269cd55fb57a06ca30b38d197175a",["f3386c0506ec792fd999f6cdfc3ebe93d5f77043956afe357b8da324a19e8f4c","H22-C2-03"]], // W2 row 40544
    ["qid_v1_242f57ae91f43c72d3aede88743812dfa53e7df99616b475081ed0404285be2d",["a596d8ab8bdeefba66ae4f6383df087bacbaa62b2ac041b0076cbf70315e5cd4","H22-C2-03"]], // W2 row 40545
    ["qid_v1_b592aee2a4ba76a86f97fdd906cad0a577f75cb4ebd64f3c10404aa082a98f11",["228f42e3945ad03869521b1dc1a61ef0bc4f322880be3dce52fc0a04c8a6a137","H22-C2-02"]], // W2 row 40549
    ["qid_v1_b5fbd71eb9dce85eb3fea93b4f83ca5a4984aaeaaf1492ef673dade3da381d2b",["1c495afb27475f9d1b9bc88e57cb8801dad77df3d7db06a7764ab5d153add1a3","H22-C2-02"]], // W2 row 40550
    ["qid_v1_f0836ea858d406dca59cbf60a2c24f56dc6e72b0c0d36ad498ed5bb62baadffa",["eae8346e8a550f31d53080aa8725a66f05b8e1d663da3cf8b2b0a300809d3f1d","H22-C2-02"]], // W2 row 40551
    ["qid_v1_6248b0b03ff28cb8bde8ed7d2a6d439b4c38e6faae9a850d259a1e65acbbf52e",["ce60ea8843ceece9eee5c78bac89fe098f00542d065acbe81a8d667db7fbb5a0","H22-C2-03"]], // W2 row 40555
    ["qid_v1_ee041f8a24b87efcc78f271cdde8be08423ba9dbbf9f9afd30cbd76f32cdf5f0",["8920d8e3bc82eaedb1c328b0127d785d06f7198d55a7a843c9d911da5fbb5119","H22-C2-03"]], // W2 row 40556
    ["qid_v1_ace029569f14dfbe22b61d5e161dadba79de977a093caafae1a86a376410222d",["738eafaac0ce6abb3bec9682c795ad76212ad38be85e03afc932c23ede1c27a6","H22-C2-03"]], // W2 row 40557
    ["qid_v1_c0a3420f298b6826aa1e9d31855644ccce05daadf3c2f13c5eab9b22a97aeebc",["d29ac6877fee083fa7a6d38d3154b95ed4f7e8f440b9c0f56d304ddc8d6ea0fc","H22-C2-02"]], // W2 row 40558
    ["qid_v1_f3aeb1fcb1c4b2e684bab540492ae2c453e770ea65194e870f8c43d163f71de7",["70333583fe8878e03b325a819dd4ad5a8d557b17896be33ba80f73f645d6edd8","H22-C2-02"]], // W2 row 40559
    ["qid_v1_6e09035e71e42fed9645cd97660fa1c71272e9a47d8220fc50bb537e0f581cb0",["1da2592b45eeb89248e33ddc92c56d4ce3b4f69869abc55c56e0021ba0b5ebc0","H22-C2-02"]], // W2 row 40560
    ["qid_v1_bcac87f711a324e958b5a4b386bb8effc4741c764c767aef3a2c1e6eaad8eebf",["918d3456e098b5f1b50f9367c2d999b3cb30be24363138aca8e4196349f35fca","H22-C2-03"]], // W2 row 40564
    ["qid_v1_0e29e3c61a4c8d5d95aeb0d088f73cdc896d0bdae8d9d169438f14df97b353c6",["5d025831b28647dec071b9d47786f7b539f54b9c2e2ec9b3fe8700469c6df7b9","H22-C2-03"]], // W2 row 40565
    ["qid_v1_cd4f09ee1778807369dc58ceeccf16e9f26d869c444d30855862d847ae8b29f0",["dd3c2c9adeade5ea975998b43f3aa7aea8068753f4eb94b28778ca3482bde427","H22-C2-04"]], // W2 row 40566
    ["qid_v1_e76bf01155c64499ec3149f12ba5bc0aad5f8730816d40a3d7ae0798b919f664",["0eb569076804562022d6823b2eeb02cae6b3a06e8c2c10a4afbc273e2a6ebf8f","H22-C2-04"]], // W2 row 40567
    ["qid_v1_df6b40b42f67d179da933e18bc0b7ee2019b48568f7227a37c9ef6fc635c7600",["4100e3aeb3f5e7546ff1ceaf920d17b0a088e637fa330a3f18aea53fc4bf0768","H22-C2-04"]], // W2 row 40568
    ["qid_v1_7267dd6064edc2ee4ac4c90651f343d672144dfbe634225c57263e7d34e5f55e",["135fd51b191fee7f7730729e0f12c4232ac2b21d2a0432dd5ec738aeda9afb33","H22-C2-04"]], // W2 row 40569
    ["qid_v1_dadae3b82dae83efb7c13e786b40eabc6a453bc8864bb819ea32796c2bcd566f",["5d50e8879577b79dc976ecd3ca2376caf72a221b19ea76e569fd67a9297b0173","H22-C2-04"]], // W2 row 40570
    ["qid_v1_b17c1222af3a77386ff5bf6b7e6d2d20a26dafded5fe27809613a9ff601821a1",["45f6748311937f77a16a6378b3317ff451fe25baf59d862d7e4808f2f39dcbb9","H22-C2-04"]], // W2 row 40571
    ["qid_v1_2c4a73781363fa030aff6ac96049dc8a1e5b8934371073401077af81dbb9f31b",["46aaef293aa114a836f5e6c954d145dc58505ffc2c63ccbd8bf13a8ad0cf19b4","H22-C2-04"]], // W2 row 40574
    ["qid_v1_1979b8f5d5eb413affb158f30ebe19396b1a9c5f2d0500d08c1f289791a0e353",["63c7d97fcf0645ebed22c9c7a56bef66bcfdf966d403c2bd758c443765745ea3","H22-C2-04"]], // W2 row 40575
    ["qid_v1_19906f9e47baf3d32a2ff7caa3c61ef7bd939d635b51186a070651937cea78e2",["0da4d8d2f515ede133317a817255459adf74b412f714396a2428691b00aa181c","H22-C2-03"]], // W2 row 40576
    ["qid_v1_527bfd79b7cd3c2e3442a13a69ea42922e1e8bed87668829ca81e8c08dbbb631",["4e429e1ae03326d93485cef2c3dcc926b5fe62baeed809a40c44d1a8ae8d7b45","H22-C2-03"]], // W2 row 40577
    ["qid_v1_cfbc83dffb1a0efab15a39baed45a9e945b3a65e845b1726b088f002b5aec116",["7918ec0566c5d934bdb569b9f1f8f4d8d7677848c552d9f89825d031a94fe2a6","H22-C2-01"]], // W2 row 40578
    ["qid_v1_8e12d473203489a303b640f89beecb1c58ea4715df7b6cfb11cc5903eca9d2a7",["f3baa7249ad5c6e4ff5be5e20bedf0c93506a56ebaf683c6315dad1bb021b3d9","H22-C2-01"]], // W2 row 40579
    ["qid_v1_490b799c36f2d58408650501dfef7009e56ce8b694d8aa4ddbf2f78414ff743e",["a2a770f88ed8ca2414bed3f10e5e13194bb026be0af124e299ca665fe7db09d1","H22-C2-01"]], // W2 row 41293
    ["qid_v1_eb0925f0c47c7cd346780cf039ba5eedf17a337ff431dfb804071d840e99ee02",["fa4d514866853ba8fe90e9056a73c2f53b45fc0a36d51920c864f42ee233f523","H22-C2-01"]], // W2 row 41294
    ["qid_v1_b344fd168e7df720a9ba24830962db0689a2662703569d2c1c273b0984e8eb3f",["ad44c467adef2d9488956b563ecf75fadd1dd300a82b839fc58e88ee21fa457e","H22-C2-01"]], // W2 row 41295
    ["qid_v1_f35c714a6ea50803c70b1c128959336a24ed28551f15629a25fdfb52e8e2894e",["2f35a776abdcff0e7f55f21545f14919130c9059977be0547613029a7cdae886","H22-C2-04"]], // W2 row 41296
    ["qid_v1_38da7bdfcce9a54a2af53131339cacc5977b53c723adec5ab6adf0bf20ee3272",["a2f12c18d2f87835a90c7d2c20d2f7cb7d9f8acefe67d00cd18ffed57d315b90","H22-C2-04"]], // W2 row 41297
    ["qid_v1_2967030402b5e1b64f6a8ba495e0e26e7f7184537359dc5a39eef547e96904b8",["9a909c49dd49d8306a40dd405a46fb6a3ae609976754bd29ce34afcef37843e3","H22-C2-04"]], // W2 row 41298
    ["qid_v1_61e586c1b8b32e849b019657752b8c9eb2596b8759b7279d02a7bb12453d8b22",["87f0c84fd2d7b966043131d0acce23e25fe52404ceecea18a154e93149f6cf40","H22-C2-03"]], // W2 row 41299
    ["qid_v1_46dafca57546c6047786b80f1d048a8849b6d04ad3c244ef66892170162e0087",["260b4bb66c53cfcf0b1b9cee73e7ca70f8154cdb77bbdc1ce57175b35aa968a2","H22-C2-03"]], // W2 row 41300
    ["qid_v1_98b708cb5bd24499a8e68e60c534b276dacd89e08ef9fdb558d4a7759a633c65",["6e1e36698cddfdc45f30134f02bc6eee83ea0ab64a9871c8158fced562bb156d","H22-C2-03"]], // W2 row 41301
    ["qid_v1_640253aa41e640f8f824e2580c814308c7f54b0fd91e1d5459bfb51affc3cd83",["c56e052997e2c710fb8ae45f7f6a3a76f411ce7c7910b0a6282f23bd59a9f2ef","H22-C2-03"]], // W2 row 41305
    ["qid_v1_94f00ed5955ad590b589a970b45bc58f1417ee6013ab646c9ce0694c2023275c",["dde8807095aad133a8d0c90fc57f2012191bbe2b1e7e725769a863eee2023859","H22-C2-03"]], // W2 row 41306
    ["qid_v1_f6cfd2e0317a62318621807006a7310079b36ae480b9d5be24789058de5486d3",["06a0e865bb3608cabf9ad520def4f581ac9b869eced0c5c5e3b87d7cbae335fe","H22-C2-03"]], // W2 row 41307
    ["qid_v1_f003767f5948502a4530637537e269b6d086b3388d5ed9408eb7ed7c6b95cd4b",["f0f9d59af77af27539b8adc512f3036e5fbaa372502d56ae385e4f6a528d8dad","H22-C2-03"]], // W2 row 41308
    ["qid_v1_e1c36a92c85f8e9e2ddbfd521b46f06022e9afd87e44a23065331c89ed32afea",["9fbabf06a2fcf2a190d23c88a383797f011659658a33d067b9dcb97ec9850c1b","H22-C2-03"]], // W2 row 41309
    ["qid_v1_79867224e7df74edb3b3fac9ba97c1bf9b0a1fd50665564295237293676990ee",["9a802ba7e3677418613a7c6d6be46e82a98d3fc497920dcfd5e4caed261bb21b","H22-C2-03"]], // W2 row 41310
    ["qid_v1_70eec2ad787a100a3490b9e3a9ee79ef326c55e4fc1f313d6368534ae8b86a78",["3f773ac7fb3befdf8c9490204c1e31847deb5372296c70fbf5520a249d7e2abb","H22-C2-05"]], // W2 row 41322
    ["qid_v1_e91b0609834e83a6dfc6716a949444678daddd022fc02c48afd71fbfe2c150a5",["50dec25a0d1bd6191a40f9bdb2a48f4e8da3f1337fce15e6f36b7705ad0d2d43","H22-C2-05"]], // W2 row 41323
    ["qid_v1_88d6cf4608e18d02231af8fcea3dd6f500a8685bd238831193536e12e3a8cdeb",["6aa4f570e8ccdc358c3f51e13f5b824a4eb087a186cb606710b12a5cb114b0e5","H22-C2-05"]], // W2 row 41330
    ["qid_v1_b03e2c50128f318924b5474a57049509cb329984fab519d1166a579e37df5297",["c9a4dc81ca7f2fc47ff12df484d651263f54fc2c02b8a8d27585be6cd5b2a1ef","H22-C2-05"]], // W2 row 41331
    ["qid_v1_384d2c1b7875c842224315f6a75b87d1ccd973071dfe265e8abe207bd9f741e5",["0b6ede652c95de33b00ee6d77622636e069a3d04a54c87a6ef5cfc6d0d43d36e","H22-C2-05"]], // W2 row 41384
    ["qid_v1_651433d13fa72f11e0ebab2bad0e2844f70a53d509cac7de9d62bc511260e97f",["4807035f124b7b8a35140e67504a6fdf33178979af638ca7b8abbf59dc7bce67","H22-C2-05"]], // W2 row 41385
    ["qid_v1_32871bc6cd9991796138b61315e8459ba815580a86d9081ad0bbaa34fb0653de",["7e745fc7c936f32a848fc8348a177d613a5e0da8ee9a336cb0c7f5dd0eaaa169","H22-C2-05"]], // W2 row 41386
    ["qid_v1_84a7de1cdcf6080fe403800fd80bb441fb7eaa6bc00c8c69326c099b5f1cb028",["89b82eb4a3e96b6fdc37ebb69b62c1cf277ed6617a3e415fafa585ec81d973bf","H22-C2-01"]], // W2 row 41387
    ["qid_v1_aceff2e75f5b8e0f50a1a69ad609d02097f81c71b2f43a22cb9370932c5d466e",["402f7d10aa0e4fef98ba30a6dbfb39b66cba542db976348fc3817093d3f2f843","H22-C2-01"]], // W2 row 41388
    ["qid_v1_58955b847111d354adc6d23886d566efbdb71afe6c09ae6d95cc37938b437142",["1f61e98fda30e7c82e9e8b23f0f9cc5236e71addf635f9a595042b620ab3b40e","H22-C2-01"]], // W2 row 41389
    ["qid_v1_dd4e6fd2d894787700cb8641e8ec7a127ab23fc1671266659bf550eeccfbadca",["fdc2137447961e340676c32130ef88166bc83b089a948aefad268920aae8e46d","H22-C2-05"]], // W2 row 41390
    ["qid_v1_421bf283a648866bba3c4de4dae84b159b35daa6b4e1be7acc7dd923233c8cae",["bc9ebf4fb3a5dbf1df93e9804f4544a034bebe4187b4c36dd5c5fedb8e71f02d","H22-C2-05"]], // W2 row 41391
    ["qid_v1_4ab1eb1b5552839f76694634d307393ea19674a4c976b2e75a52ba43134b00d9",["1e8bf6f8dfc7da1138703fbfaeea0d40f13d0d9ae7e5bec18d43041c940cb0e7","H22-C2-05"]], // W2 row 41392
    ["qid_v1_d6ef3d1dcd820d11db0afdebdbfc005e99dc1c366b82b08364335e55795f8603",["9c2d04c285d8c471abc9cbe3b19eab889278df828890f9fa383d782250cd6c57","H22-C2-04"]], // W2 row 41393
    ["qid_v1_4c83361208d9fd69cb1cb753aeac685109e0abcfb350ca02f142581555d9bd7a",["b79aec806ff6b7c5522f1fff3204b15b2eda04b6579e17108b55f2bf0935d28b","H22-C2-04"]], // W2 row 41394
    ["qid_v1_9bf00d2d6cb7adc9c8b4efa45b5c3025c914be460fea7b489a817ba6cf7b94dd",["308943afba71ab0b1ab30dab36f6f84425ebce7ff88b9d658c4678d45df7f426","H22-C2-04"]], // W2 row 41395
    ["qid_v1_d596bc7501cdb62188df6e28f1ae565be0c389426a9230fc97e6664a7ffd28c8",["a860434fc77098e5044053ab78daa4b37afad51738b10d6fab4088046faf6fa4","H22-C2-02"]], // W2 row 41396
    ["qid_v1_8a5d2c7db634e23187df5326273ba18173fe16698edae5f66fb4e78ae7d746e0",["df9155b4d7ca701fc243b859dbbb915f0174d8c5dcda17198ce9e4eb59754def","H22-C2-02"]], // W2 row 41397
    ["qid_v1_c917e23975148375b3af4ec91f357b4b310e8f157da65809a0f63c2640c56283",["8b2864b78b03a69a895daa47842234a6eeee859673a7eb922e93eed220b55022","H22-C2-02"]], // W2 row 41398
    ["qid_v1_44131b58db5823a0b510dd0bdb5c108cb0fdeb44e7470ed8553846e04f4ceee4",["15384e342194429fdfc03eb6fde456caa1a4a04cdaf6673b907d266ec6857066","H22-C2-03"]], // W2 row 41399
    ["qid_v1_0a4cb861c20a3e05cf951e5477aea80dfee8f776709cef85c6ca47d6fb90843d",["351efe99e1d131f0cacfc8cba674c2441cf4934dfe6d7f2fa6e5292a4cb5a565","H22-C2-03"]], // W2 row 41400
    ["qid_v1_f61491602c01b215dffa5c0981af7d2ec2e1cc3aa182d4c499b514c29301c465",["98f39a82f455c08ed67a26b69b240db6903d4ddab31f374dc8448b3ca090eaf8","H22-C2-03"]], // W2 row 41401
    ["qid_v1_a9ad1f2b7cc39a9a17a6b435416a42442978ebfd8b1ac4ab7f5e7dee963f6859",["8215eae71f6e5148d9084abc0014a074e7b9f22c7db03df14e8d5832249d7ba5","H22-C2-05"]], // W2 row 41402
    ["qid_v1_b51eae5378fd1bf30254818017e86ff66958b276779b0e895bac9f0565134988",["d3cc8bd49d58524bf860a32e145d4e032f917657015517c20e220cfd44339a85","H22-C2-05"]], // W2 row 41403
    ["qid_v1_9bf4ac322a8ab7327f176dabb1667a0eb1dacdcd13d6bd107f4f5cf4bce0f282",["6aae2c5608664f1689037435ff2674c30b7de5484cc3fee83c9ee24bdbf15f44","H22-C2-05"]], // W2 row 41404
    ["qid_v1_612b0021d9c4fb8692bb82fbc1a583e453c9b10cf22dae0c3b2dd690e2ef7483",["d57e1914786162957ace9d520db36caf230397cd959df45daf360e9196bf6244","H22-C2-04"]], // W2 row 41408
    ["qid_v1_23cb3c646cf74087303bafe978d33f55f46b78e500d73fe8be0f706a3bc0c489",["07408add3e5336945a96627e873cb1f4adc1f9840fcf19bcbbf6cad479cfaad3","H22-C2-04"]], // W2 row 41409
    ["qid_v1_cc4c706c5d27cb0c09d6407a7dd88e2d3310d46628025c75a89a17746a434a00",["5b70c3d23be8c3f6cee995f02f45b45295f0f5bfb8ad9f3ce5b87246fdf79ea5","H22-C2-04"]], // W2 row 41410
    ["qid_v1_c6104e83602967f71e2593edc011d0d0ed6f945f2d48340acc2487bbc7fa6d35",["13d33ecdc0b574e9331fbbd99ffb70168e20db10cd34684bd0f3effb35aad3fa","H22-C2-03"]], // W2 row 41411
    ["qid_v1_da3fe764a7b22a0bdcea221e048817774521b1016f3da0c9da6adb4656185888",["9da7ea62e75c895c116ad49d657b308f074c141b78b2d322237b6f0242aad473","H22-C2-03"]], // W2 row 41412
    ["qid_v1_0f5d46bfa2e1664df089ecda549a8649a7483cce35989f6fb91386c3aec93b84",["388910921e11e8d79a4a081a3c307a857b988df738359287637924cca23a7192","H22-C2-03"]], // W2 row 41413
    ["qid_v1_c604fd747fb3d1938fcd6b7953c586ed98db115a178944b05d0d426c42f2e1f0",["60e673e9446c4617ffd7f375edab03804c226ab3efec3646ffdaf22d26d0cfac","H22-C2-04"]], // W2 row 41414
    ["qid_v1_801c5a87d68c069317d9fa755760bdd52a0b6ffeca65d87a21fbe639d3ea9acd",["68d76e6fcf81627ee9922cff53b113c4077443616d2941d7db2b133f00deee82","H22-C2-04"]], // W2 row 41415
    ["qid_v1_3d096f4b7a1bca3c23d7c63087688bad77d582fbfdaa2f6ba8e819eec2b34c43",["bc52a4330559480f62c646467f85a47642ff639e6757f5afe3097573db41bb12","H22-C2-03"]], // W2 row 41416
    ["qid_v1_4b523dd8464d2025a08f366b53a7d18b03ccbc7f5ce94082c34fc892525b079a",["81ae91d1ef09c0f59b2853142dee23e6e578d726fad3a209f35b85330e2deea4","H22-C2-03"]], // W2 row 41417
    ["qid_v1_b37dd844f6c08167f575c0cf032eb791e3a22ef2ec271198f65f14561cc5a53a",["a504dc26e72d936b89af9f28ff8df1eda51ce9ea9b3c4133f1b6688de4a80a22","H22-C2-02"]], // W2 row 41418
    ["qid_v1_933092151192609309962b878490dd54b8a85d1bc1c7a10f55843c2471fa7121",["cf3eebb5918555efa709c65752980828963acac69bdc16b8d5957c4c75e8206c","H22-C2-02"]], // W2 row 41419
    ["qid_v1_a40c9fcbc3506c030aaf6c9458472b815705e14e0b2eb13057cac66c96a36f88",["5fd6df219f1cae8e46ac0626ad4421f1cf7e5bd5509285d168269369297c34b2","H22-C2-01"]], // W2 row 41422
    ["qid_v1_29c0681e7b61b8d8ec6540336b8e4899bcf777a7a560b252f78b7b141eb767ba",["d68f058e63a27908d57c6990a21496491be5e69090f44c8519328ab67e3c3073","H22-C2-01"]], // W2 row 41423
    ["qid_v1_5deb621be34e7c73c7be38b7a70ca8a9963aeda61cb942f3f52c6c54cc7a4166",["684a3caf685e3065e3df0b2f38bcd94c6806b455dc6c5c05f68048cf57725b0a","H22-C2-03"]], // W2 row 41424
    ["qid_v1_6393559d861817d6f14b71be003eac3397ecba6cf0c45f79e196f47298c4f4eb",["d0db3e0353f9b323ea297260e0304f804cc90aaa65f3c992947e51d7931eae53","H22-C2-03"]], // W2 row 41425
    ["qid_v1_0105f56355b91b86455c4e1c21e2e22492669994715d65c0af79a2ba6e65e828",["ec9c902018253af2e3ca2b850a8a3c36800e84363309ea2ba390bd0bfa138f72","H22-C2-02"]], // W2 row 41426
    ["qid_v1_e2592df4b497001be942e4da9132d21b10aeeebb8935af4800697aadf723ecce",["3018569a9e1033586ad4145992a3db36b24c05f2987cdaad35f1ce9e6e8236f9","H22-C2-02"]], // W2 row 41427
    ["qid_v1_e315828acad49b9196a06d9b31e834a8ba8e44216e7d5d3f3c450f2c20c9e0cf",["7c9708851ff002cce3c8e95229b0dfa66ee4afcc1862a0f170b104a448bd5442","H22-C2-03"]], // W2 row 41430
    ["qid_v1_f9d66022400241d0b7ef326862fe5757021b5a6be14040749a44b1657e569f5e",["3d3de2c575c0df5f7323e252c9b6400e679c2f5a5c0f6534c44298872135ff15","H22-C2-03"]], // W2 row 41431
    ["qid_v1_cc2c380840b4288dd19c12174ce2a84700e68163d6e2888af1596f6065f14305",["77eed6905ddee1446c0a16c39630991b1296898786f8b5e07ed03a9fb099a161","H22-C2-04"]], // W2 row 41432
    ["qid_v1_393ede8c0277b332fcaa4eb966c2a4a69f0346d0bd10af20f69df63d38e3ab2e",["a0cb6397def78928ec7ed17d6943d23a145a542eeb9db23d72b039e5381ebe14","H22-C2-04"]], // W2 row 41433
  ]);

  // Classification of everything except per-question identity rules depends only on the
  // profile, legacy key and legacy label, so identical triples are classified once per page.
  const REVIEWED_ALGEBRA_RADIAN_UNIT = Object.freeze({
    questionUid: "qid_v1_fe2fe2a56e7d4e7efd7f2987338dd7bef2852dc6b83b9ab0272f992fc6bd75af",
    sourceFile: "original/high/h2/1mid/26_효천고_1학기_중간_고2_대수.js",
    sourceOrdinal: 4,
    sourceQuestionNo: "4",
    sourceGrade: "고2",
    effectiveBrowseGrade: "고2",
    year: 2026,
    identityStatus: "VERIFIED",
    sourceIntegrityStatus: "VERIFIED",
    sourceStatus: "VERIFIED",
    gradeConflict: false,
    sourceFingerprint: "1304c1610a7f23bc409901aa9eec2ec1581c881abf7f3d1d433d869353a30d2f",
    assignmentFingerprint: "a9959bf91a652b1be24f5ad6116a3b4d374434da4f7308cbf0a6a374cedf1a3d",
    standardCourse: "대수",
    standardUnitKey: "H22-A-01",
    legacyStandardUnitKey: "H22-A-01",
    legacySubUnitKey: "H22-A-01-EXPONENT_LOG",
    metaBinding: "text",
    metaHintStatus: "-AA",
    metaHintUnit: "H22-A-04",
    metaHintPT: "PT_H22A_04_ANGLE_RADIAN",
    metaHintTPL: "TPL_H22A_04_ANGLE_RADIAN_096",
  });
  const unitMemo = new Map();
  function unitFor(record, grade, rpmResolution) {
    if (grade === "고2" && record.questionUid === REVIEWED_ALGEBRA_RADIAN_UNIT.questionUid &&
        Object.entries(REVIEWED_ALGEBRA_RADIAN_UNIT).every(([key, value]) => record[key] === value))
      return { unitKey: "H22-A-04", reason: "reviewed-source-unit" };
    const fromSource = unitFromSource(record, grade, rpmResolution);
    if (fromSource) return fromSource;
    // 원본의 단원 값(키·이름)으로 단원을 정하지 못한 문항(값이 없거나, 알 수 없는 키·여러 단원에 걸친 옛 대단원 이름)만, 카탈로그가 승인된 유형으로
    // 하나로 정해 싣는 통합 단원(metaHintUnit, 표시 전용)을 쓴다. 원본·정본 RPM 판정·문항별 중단원 지정표로 정해지는 문항은 이 값을 읽지 않는다.
    // 중등은 통합 단원 이름, 고등은 통합 단원 키다(고등 단원 판정은 키로만 읽는다).
    const hint = text(record.metaHintUnit);
    if (!hint) return null;
    const pid = GRADE_PROFILE[grade];
    const profile = UnitCore.PROFILES[pid];
    const isKey = profile.units.some(unit => unit.key === hint);
    const memoKey = `hint\u0000${pid}\u0000${hint}`;
    if (!unitMemo.has(memoKey)) {
      const found = computeUnit({ sourceFile: HINT_PROBE_FILE, sourceQuestionNo: 1, sourceOrdinal: 1 }, grade, pid, profile, isKey ? hint : "", isKey ? "" : hint);
      unitMemo.set(memoKey, found ? { unitKey: found.unitKey, reason: "meta-hint-unit" } : null);
    }
    return unitMemo.get(memoKey);
  }
  const HINT_PROBE_FILE = "original/meta-hint-unit-probe.js";
  function unitFromSource(record, grade, rpmResolution) {
    const pid = GRADE_PROFILE[grade];
    const profile = UnitCore.PROFILES[pid];
    if (rpmResolution?.status === "EXACT" && rpmResolution.parent)
      return { unitKey: rpmResolution.parent.unitKey, reason: "rpm-current-parent" };
    const key = text(record.legacyStandardUnitKey);
    const unitLabel = text(record.legacyStandardUnit);
    const numbered = Number(record.sourceQuestionNo);
    const identityRecord = {
      sourceFile: record.sourceFile,
      id: Number.isInteger(numbered) && numbered > 0 ? numbered : Number(record.sourceOrdinal),
    };
    if (UnitCore.hasIdentityRule(identityRecord, pid))
      return computeUnit(record, grade, pid, profile, key, unitLabel);
    const reviewed = REVIEWED_UNIT_ROUTES.get(text(record.questionUid));
    if (reviewed && text(record.sourceFingerprint) === reviewed[0] && profile.units.some(unit => unit.key === reviewed[1]))
      return { unitKey: reviewed[1], reason: "reviewed-w2-route" };
    // Registered textbook sets whose standardUnitKey is the textbook's own chapter numbering are
    // classified by the unit label only (see textbookChapterUnit). Their results also depend on the
    // record's subject, so the memo key carries the source folder as well.
    if (isChapterKeyed(record)) {
      const memoKey = `chapter\u0000${pid}\u0000${text(record.sourceFile).split("/")[1]}\u0000${unitLabel}`;
      if (!unitMemo.has(memoKey)) unitMemo.set(memoKey, textbookChapterUnit(record, grade, pid, profile, unitLabel));
      return unitMemo.get(memoKey);
    }
    const memoKey = `${pid}\u0000${key}\u0000${unitLabel}\u0000${rpmResolution?.status || ""}`;
    if (!unitMemo.has(memoKey)) unitMemo.set(memoKey, computeUnit(record, grade, pid, profile, key, unitLabel));
    return unitMemo.get(memoKey);
  }
  // Textbook chapter-keyed sources (archive/data/textbook-source-manifest-v1.json, unitKeys
  // "chapter"): the key numbers textbook chapters (H22-C2-02 is 집합과 명제 there but 직선의 방정식
  // in the unit profile), so it is never used as a profile key. The question's own unit label is
  // matched to a unit of the same subject by exact name; a chapter-level label that spans several
  // units, or any label without an exact unit name, stays in the subject's "단원 미분류" scope.
  const chapterNameMaps = new Map();
  function chapterNameMap(pid, profile) {
    if (chapterNameMaps.has(pid)) return chapterNameMaps.get(pid);
    const seen = new Map();
    for (const unit of profile.units) {
      const name = norm(unit.name);
      seen.set(name, seen.has(name) ? "" : unit.key);
    }
    if (isMiddle(profile.grade) && UnitCore.MiddleToc) {
      for (const parent of UnitCore.MiddleToc.parents(profile.grade)) {
        const name = norm(parent.L2);
        if (!seen.has(name)) seen.set(name, parent.unitKey);
        else if (seen.get(name) !== parent.unitKey) seen.set(name, "");
      }
    }
    for (const [name, key] of Object.entries(SUPPLEMENTAL_LABELS[pid] || {})) {
      const currentKey = UnitCore.resolveUnitKeyAlias(profile, key);
      if (!profile.units.some(unit => unit.key === currentKey)) continue;
      if (!seen.has(name)) seen.set(name, currentKey);
      else if (seen.get(name) !== currentKey) seen.set(name, "");
    }
    chapterNameMaps.set(pid, seen);
    return seen;
  }
  function isChapterKeyed(record) {
    return Core.Canonical?.textbookSource?.(record.sourceFile)?.unitKeys === "chapter";
  }
  function textbookChapterUnit(record, grade, pid, profile, unitLabel) {
    const unitKey = chapterNameMap(pid, profile).get(norm(unitLabel));
    const row = unitKey && profile.units.find((unit) => unit.key === unitKey);
    if (!row) return null;
    const subject = inferSubject(record, grade);
    if (subject && subject.course !== row.course) return null;
    return { unitKey: row.key, reason: "textbook-label" };
  }
  function computeUnit(record, grade, pid, profile, key, unitLabel) {
    const numberedId = Number(record.sourceQuestionNo);
    const base = {
      ...record,
      sourceFile: record.sourceFile,
      id: Number.isInteger(numberedId) && numberedId > 0 ? numberedId : Number(record.sourceOrdinal),
      standardUnitKey: key,
      standardUnit: unitLabel,
    };
    // UID별 지수·로그 판정은 단원 공용 캐시를 읽은 뒤 classify에서 적용한다.
    const result = UnitCore.classifyRecord(base, pid, { projectAlgebra: false });
    if (result.status === "classified") return { unitKey: result.unitKey, reason: result.reason };
    const known = new Set(profile.units.map((unit) => unit.key));
    const accept = (unitKey, reason) => {
      const current = UnitCore.resolveUnitKeyAlias(profile, unitKey);
      return known.has(current) ? { unitKey: current, reason } : null;
    };
    // "HH15-SA-01" is "H15-SA-01" with a stray prefix character.
    if (/^HH15-/.test(key)) {
      const retry = UnitCore.classifyRecord({ ...base, standardUnitKey: key.slice(1) }, pid, { projectAlgebra: false });
      if (retry.status === "classified") return { unitKey: retry.unitKey, reason: "crosswalk-key" };
    }
    const byKey = (SUPPLEMENTAL_KEYS[pid] || {})[key];
    if (byKey) return accept(byKey, "crosswalk-key");
    for (const [prefix, unitKey] of SUPPLEMENTAL_KEY_PREFIXES[pid] || [])
      if (key.startsWith(prefix)) return accept(unitKey, "crosswalk-key");
    const byLabel = (SUPPLEMENTAL_LABELS[pid] || {})[norm(unitLabel)];
    if (byLabel) return accept(byLabel, "crosswalk-label");
    return null;
  }

  const ROLLOUT_YEAR = Object.freeze({ 고1: 2025, 고2: 2026, 고3: 2027 });
  const HIGH_2015_SUBJECTS = /^(?:수학\(상\)|수학\(하\)|수학I|수학II|기하와벡터|미적분|미적분I|미적분II)$/;
  const HIGH_2022_ONLY_SUBJECTS = /^(?:공통수학1|공통수학2)$/;
  // Original curriculum is evidence about the SOURCE, never a key conversion. Order of evidence:
  // 0) explicit original curriculum, 1) a validated canonical curriculumKey,
  // 1b) approved metadata, 1c) an explicit source curriculum or reviewed textbook manifest,
  // 2) the exam-year roll-out rule (2022 curriculum:
  // 중1 2025, 중2 2026, 중3 2027, 고1 2025, 고2 2026, 고3 2027), 3) the exam subject name, 4) a
  // curriculum-specific legacy key prefix. Legacy "H22-*" unit keys are a 2022-based unit
  // vocabulary that also tags 2015-era exams, so a key prefix alone is the weakest evidence.
  function originalCurriculum(record, grade) {
    const historicalSource = Core.reviewedHistoricalMiddleSource(record);
    if (historicalSource?.grade === grade)
      return { value: historicalSource.curriculum, basis: "reviewed-historical-source", historicalSource };
    const original = text(record.originalCurriculum);
    if (isMiddle(grade) && (original === "2015" || original === "2022"))
      return { value: original, basis: "explicit-original" };
    const canonical = text(record.curriculumKey);
    if (canonical === "2015" || canonical === "2022") return { value: canonical, basis: "canonical-key" };
    // The curriculum RECORDED in approved metadata (catalog lane metaHintCurriculum, bound to the
    // question's content fingerprint) is explicit evidence about the source and outranks the
    // roll-out year rule. It is read as recorded: never converted between 2015 and 2022.
    const recorded = text(record.metaHintCurriculum);
    if (recorded === "2015" || recorded === "2022") return { value: recorded, basis: "approved-metadata" };
    if (isMiddle(grade)) {
      const source = text(record.curriculum || record.rpmCurriculum || record.metadataAssignmentEvidence?.rpmMetadata?.rpmCurriculum);
      if (source === "2015" || source === "2022") return { value: source, basis: "explicit-source" };
    }
    const textbook = Core.Canonical?.textbookSource?.(record.sourceFile);
    if (textbook && textbook.grade === text(record.sourceGrade || grade) &&
        (textbook.curriculum === "2015" || textbook.curriculum === "2022"))
      return { value: textbook.curriculum, basis: "textbook-source-manifest" };
    const year = Number(record.year);
    if (isMiddle(grade)) {
      const value = Core.middleCurriculumFromYear(grade, year);
      if (value) return { value, basis: "middle-year-rule" };
    } else if (ROLLOUT_YEAR[grade] && Number.isInteger(year) && year >= 1900 && year <= 2100)
      return { value: year >= ROLLOUT_YEAR[grade] ? "2022" : "2015", basis: "high-year-rule" };
    const subject = Core.normalizeCourseIdentity(record.subject).replace(/c$/, "");
    if (HIGH_2015_SUBJECTS.test(subject)) return { value: "2015", basis: "subject-name" };
    if (HIGH_2022_ONLY_SUBJECTS.test(subject))
      return { value: "2022", basis: "subject-name" };
    const key = text(record.legacyStandardUnitKey);
    if (/^HH?15-|^H21-/.test(key)) return { value: "2015", basis: "key-prefix" };
    if (/^HH?22-/.test(key)) return { value: "2022", basis: "key-prefix" };
    return { value: "", basis: "unknown" };
  }
  function originalCurriculumValues(grade) {
    return !grade || grade === "중3" ? ["2009", "2015", "2022"] : ["2015", "2022"];
  }

  function inferSubject(record, grade) {
    const subjects = subjectsForGrade(grade);
    if (subjects.length === 1) return subjects[0];
    for (const hint of [record.subject, record.courseKey, record.unverifiedTaxonomy?.courseKey, record.standardCourse]) {
      const subject = subjectFromName(grade, hint);
      if (subject) return subject;
    }
    if ((grade === "고2" || grade === "고3") && /^H15-GV-/.test(text(record.legacyStandardUnitKey)))
      return subjectByValue(grade, "GEOMETRY");
    return null;
  }

  function viewGradesFor(record, grade, projectionPolicy) {
    const views = [grade];
    if (grade === "고2" || grade === "고3") {
      const other = grade === "고2" ? "고3" : "고2";
      if (Core.browseGradeMatchesRecord(record, other, projectionPolicy)) views.push(other);
    }
    return views;
  }

  function classify(record, options = {}) {
    const grade = text(record?.effectiveBrowseGrade || record?.sourceGrade);
    if (!GRADE_PROFILE[grade])
      return { placed: false, reason: "GRADE_UNRESOLVED", grade: "" };
    const curriculum = originalCurriculum(record, grade);
    const { historicalSource } = curriculum;
    const rpmResolution = !historicalSource && isMiddle(grade) && UnitCore.MiddleToc
      ? UnitCore.MiddleToc.resolveRecord({ ...record, curriculumKey: curriculum.value }, grade)
      : null;
    // 문항별 중단원 지정표(카탈로그의 reviewedMiddleParentKey)는 정본 판정이 EXACT가 아닐 때만 쓴다. 지문 확인은 카탈로그 빌더가 이미 했다.
    // 대단원도 지정된 중단원이 속한 대단원이 된다(같은 학년 안에서만: 지정표 쪽이 학년이 다른 지정은 싣지 않는다).
    const reviewedParent = rpmResolution && rpmResolution.status !== "EXACT" && UnitCore.reviewedMiddleParent
      ? UnitCore.reviewedMiddleParent(record, GRADE_PROFILE[grade]) : null;
    let unit = historicalSource || (reviewedParent
      ? { unitKey: reviewedParent.unitKey, reason: "reviewed-middle-parent" }
      : unitFor(record, grade, rpmResolution));
    if (unit && grade === "고2" && unit.reason !== "reviewed-source-unit") {
      const projected = UnitCore.algebraUnit(record, unit.unitKey);
      if (projected !== unit.unitKey) unit = { unitKey: projected, reason: "reviewed-algebra" };
    }
    let subject, unitKey = "", unitLabel = UNCLASSIFIED_LABEL, unitOrder = 9999, unitReason = "";
    if (historicalSource) {
      subject = subjectByValue(grade, "MIDDLE");
      unitKey = historicalSource.unitKey;
      unitLabel = historicalSource.unitLabel;
      unitReason = curriculum.basis;
    } else if (unit) {
      const row = unitsForGrade(grade).find((candidate) => candidate.key === unit.unitKey);
      subject = subjectByCourse(grade, row.course);
      unitKey = row.key;
      unitLabel = row.name;
      unitOrder = row.order;
      unitReason = unit.reason;
    } else {
      subject = inferSubject(record, grade);
      unitReason = "unclassified";
    }
    const entry = {
      record,
      uid: text(record.questionUid),
      grade,
      subject: subject ? subject.value : "",
      subjectLabel: subject ? subject.label : NO_SUBJECT_LABEL,
      unitKey,
      unitLabel,
      unitOrder,
      unclassified: !unit,
      reason: unitReason,
      originalCurriculum: curriculum.value,
      curriculumBasis: curriculum.basis,
      ...(historicalSource ? { historicalSource } : {}),
      ...(rpmResolution ? { rpmParent: rpmResolution.status === "EXACT" ? rpmResolution.parent : null,
        rpmParentStatus: rpmResolution.status } : {}),
      ...(reviewedParent ? { reviewedMiddleParent: reviewedParent } : {}),
      views: viewGradesFor(record, grade, options.projectionPolicy),
    };
    return { placed: true, entry };
  }

  function scopeKey(view, subjectValue, unitKey) {
    return `u:${view}:${subjectValue || "-"}:${unitKey || "UNCLASSIFIED"}`;
  }
  const isUnifiedScopeKey = (key) => /^u:(?:중[123]|고[123]):/.test(String(key || ""));

  function emptyStats() {
    return { total: 0, placed: 0, unitPlaced: 0, unclassifiedWithSubject: 0, unclassifiedNoSubject: 0, unplaced: 0, unplacedReasons: {} };
  }
  function buildIndex(records, options = {}) {
    const views = Object.fromEntries(GRADES.map((grade) => [grade, []]));
    const byRecord = new Map();
    const byUid = new Map();
    const stats = { overall: emptyStats(), byGrade: Object.fromEntries(GRADES.map((grade) => [grade, emptyStats()])) };
    const unplacedRecords = [];
    // Scoped consumers can limit the input grades; view projection still runs on every included record.
    const sourceGrades = options.sourceGrades ? new Set(options.sourceGrades) : null;
    for (const record of records || []) {
      if (sourceGrades && !sourceGrades.has(text(record?.effectiveBrowseGrade || record?.sourceGrade))) continue;
      stats.overall.total++;
      const result = classify(record, options);
      if (!result.placed) {
        stats.overall.unplaced++;
        stats.overall.unplacedReasons[result.reason] = (stats.overall.unplacedReasons[result.reason] || 0) + 1;
        unplacedRecords.push(record);
        continue;
      }
      const entry = result.entry;
      byRecord.set(record, entry);
      if (entry.uid && !byUid.has(entry.uid)) byUid.set(entry.uid, entry);
      for (const view of entry.views) views[view].push(entry);
      for (const bucket of [stats.overall, stats.byGrade[entry.grade]]) {
        if (bucket !== stats.overall) bucket.total++;
        bucket.placed++;
        if (!entry.unclassified) bucket.unitPlaced++;
        else if (entry.subject) bucket.unclassifiedWithSubject++;
        else bucket.unclassifiedNoSubject++;
      }
    }
    return { policy: POLICY, views, byRecord, byUid, stats, unplacedRecords };
  }

  // Entries visible in a grade view, narrowed by the optional subject and original-curriculum
  // filters. The result is only a candidate list; callers still apply the usage gate and the
  // remaining detail filters (school, exam period, years, difficulty, source files).
  function candidates(index, filters = {}) {
    const rows = index.views[filters.grade] || [];
    const subject = text(filters.semanticSubject);
    const curriculum = text(filters.originalCurriculum);
    if (!subject && !curriculum) return rows;
    return rows.filter((entry) =>
      (!subject || entry.subject === subject) &&
      (!curriculum || entry.originalCurriculum === curriculum));
  }

  // Ordered group/unit skeleton for a grade view; used to sort scopes deterministically.
  function structure(grade, options = {}) {
    const subjects = subjectsForGrade(grade);
    const groups = subjects.map((subject) => ({
      subject: subject.value,
      label: subject.label,
      units: (options.legacy && isMiddle(grade)
        ? UnitCore.PROFILES[GRADE_PROFILE[grade]].legacyUnits
        : unitsForSubject(grade, subject.value)).map((unit) => ({ key: unit.key, label: unit.name, order: unit.order })),
    }));
    return groups;
  }

  function policyNotice() {
    return POLICY.description;
  }

  // ---- Shared selection helpers (compose and finder; also reusable by other consumers) ----
  // All unified subjects, grade independent (공통수학1/2 for 고1, the five 고2/고3 subjects).
  const ALL_SUBJECTS = Object.freeze([
    ...HIGH1_SUBJECTS.map(({ value, label }) => Object.freeze({ value, label })),
    ...Core.highSemanticSubjectOptions().map(({ value, label }) => Object.freeze({ value, label })),
  ]);
  // Subject choices for a finder filter: the grade's own list, or every unified subject while no
  // grade is chosen. 중1~중3 have a single subject, so no choice is offered.
  function subjectChoices(grade) {
    if (!grade) return ALL_SUBJECTS;
    if (isMiddle(grade)) return [];
    return subjectsForGrade(grade).map(({ value, label }) => ({ value, label }));
  }
  function isKnownSubject(grade, value) {
    const subject = text(value);
    if (!subject) return false;
    return grade ? Boolean(subjectByValue(grade, subject)) : ALL_SUBJECTS.some((row) => row.value === subject);
  }
  // Old "과목 계열" values (family) that name exactly one unified subject. The remaining legacy
  // families are not subjects and are simply dropped.
  const FAMILY_SUBJECT = Object.freeze({
    COMMON_1: "COMMON_MATH_1", COMMON_2: "COMMON_MATH_2", ALGEBRA: "ALGEBRA", CALCULUS: "CALCULUS",
    CALCULUS_ADVANCED: "CALCULUS_ADVANCED", PROB_STATS: "PROB_STATS", GEOMETRY: "GEOMETRY",
  });
  const subjectForFamily = (family) => FAMILY_SUBJECT[text(family)] || "";

  // Default subject for grades whose list would otherwise be long (고2/고3 have five subjects):
  // the first subject in curriculum order (대수 first) that has questions in the grade's compose
  // list, i.e. the whole grade view a teacher can pick from (not only questions whose own grade is
  // that grade). Curriculum order is predictable for teachers; a data-driven "largest subject"
  // picked 미적분Ⅱ for 고3, a subject with only a few questions.
  const defaultSubjectCache = new WeakMap();
  function defaultSubject(index, grade) {
    if (grade !== "고2" && grade !== "고3") return "";
    let byGrade = defaultSubjectCache.get(index);
    if (!byGrade) defaultSubjectCache.set(index, (byGrade = new Map()));
    if (byGrade.has(grade)) return byGrade.get(grade);
    const present = new Set();
    for (const entry of index.views[grade] || [])
      if (entry.subject && !entry.unclassified) present.add(entry.subject);
    const best = subjectsForGrade(grade).find((subject) => present.has(subject.value))?.value || "";
    byGrade.set(grade, best);
    return best;
  }

  // Unified subjects an exam covers, decided by the subjects of its questions' units (a 2015
  // 수학(상) exam with 도형의 방정식 questions covers 공통수학2 as well as 공통수학1). Built once
  // per index; exams without any placed question are absent and the caller falls back.
  const examSubjectCache = new WeakMap();
  function examSubjects(index) {
    if (examSubjectCache.has(index)) return examSubjectCache.get(index);
    const byFile = new Map();
    for (const entry of index.byRecord.values()) {
      if (!entry.subject) continue;
      const file = Core.normalizeFile(entry.record.sourceFile);
      let set = byFile.get(file);
      if (!set) byFile.set(file, (set = new Set()));
      set.add(entry.subject);
    }
    examSubjectCache.set(index, byFile);
    return byFile;
  }

  return {
    POLICY,
    GRADES,
    GRADE_PROFILE,
    UNCLASSIFIED_LABEL,
    NO_SUBJECT_LABEL,
    SUPPLEMENTAL_LABELS,
    SUPPLEMENTAL_KEYS,
    subjectsForGrade,
    subjectByValue,
    unitsForGrade,
    unitsForSubject,
    classify,
    originalCurriculum,
    originalCurriculumValues,
    buildIndex,
    candidates,
    structure,
    ALL_SUBJECTS,
    subjectChoices,
    isKnownSubject,
    subjectForFamily,
    defaultSubject,
    examSubjects,
    scopeKey,
    isUnifiedScopeKey,
    policyNotice,
  };
});
