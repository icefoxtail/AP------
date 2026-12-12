(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ArchiveExamGrading = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TOTAL_X100 = 10000;
  const MAX_QUESTIONS = 80;
  const FORMATS = new Set(["objective", "short_answer", "essay"]);
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
  const bodyOf = question => String(question?.content || question?.question || "");

  function gradingError(code, message) {
    return Object.assign(new Error(message), { code });
  }

  function parsePointsToX100(input) {
    const text = typeof input === "string" || typeof input === "number" ? String(input).trim() : "";
    const match = /^(?:(\d+)(?:\.(\d{1,2}))?|\.(\d{1,2}))$/.exec(text);
    if (!match || Object.is(input, -0)) {
      throw gradingError("INVALID_POINTS", "Points must be a non-negative decimal with at most two decimal places");
    }
    const value = Number(match[1] || 0) * 100 + Number((match[2] || match[3] || "").padEnd(2, "0"));
    if (value > TOTAL_X100) throw gradingError("INVALID_POINTS", "Points must be between 0 and 100");
    return value;
  }

  function formatPoints(x100) {
    if (!Number.isInteger(x100) || x100 < 0 || x100 > TOTAL_X100) {
      throw gradingError("INVALID_POINTS", "Expected integer hundredths between 0 and 10000");
    }
    const fraction = String(x100 % 100).padStart(2, "0").replace(/0+$/, "");
    return `${Math.floor(x100 / 100)}${fraction ? `.${fraction}` : ""}`;
  }

  function formatHint(value) {
    const hint = String(value ?? "").trim().toLowerCase().replace(/[\s·ㆍ・_-]/g, "");
    if (/^(객관식|선택형|choice|multiplechoice|objective)$/.test(hint)) return "objective";
    if (/^(단답형?|short|shortanswer)$/.test(hint)) return "short_answer";
    if (/^(서술형?|서논술형?|논술형?|essay)$/.test(hint)) return "essay";
    if (/^(주관식|서답형|subjective)$/.test(hint)) return "subjective";
    return null;
  }

  function choiceText(choice) {
    const value = choice && typeof choice === "object" && !Array.isArray(choice)
      ? choice.text || choice.content || choice.value || choice.answer || Object.values(choice)[0]
      : choice;
    return typeof value === "string" || (typeof value === "number" && Number.isFinite(value))
      ? String(value).replace(/^(?:\s|&nbsp;|<br\s*\/?>)+|(?:\s|&nbsp;|<br\s*\/?>)+$/gi, "").trim()
      : "";
  }

  const FORMAT_LABEL = "서\\s*[·ㆍ・]?\\s*논술형|서술형|논술형|단답형|주관식|서답형|객관식|선택형";
  const WRITTEN_LABEL = new RegExp(`(?:^|[\\n>\\[(<【])\\s*(${FORMAT_LABEL})(?=\\s|[\\d()\\]>】.:：]|$)`, "ig");

  function printedFormat(body) {
    const text = body.replace(/&lt;|&gt;|&nbsp;|<br\s*\/?>/gi, token => {
      return /^<br/i.test(token) ? "\n" : token.toLowerCase() === "&lt;" ? "<" : token.toLowerCase() === "&gt;" ? ">" : " ";
    }).replace(/<\/?(?:b|strong|span|div|p)\b[^>]*>/gi, "");
    for (const heading of text.matchAll(WRITTEN_LABEL)) {
      const tail = text.slice(heading.index + heading[0].length).split(/\n|[<>\]】]/, 1)[0];
      if (/^\s*\d+\s*번?\s*[~～∼–-]\s*\d/.test(tail)) continue;
      const nested = new RegExp(`^\\s*(?:\\d+\\s*[.．:]?\\s*)?\\(\\s*(${FORMAT_LABEL})`, "i").exec(tail);
      return formatHint(nested?.[1] ?? heading[1]);
    }
    return null;
  }

  function normalizeQuestionFormat(question, opts = {}) {
    const body = bodyOf(question);
    const printed = printedFormat(body);
    const label = /^(?:\[|<|&lt;)?\s*(.*?)\s*(?:\d+)?\s*(?:[\]>.:]|&gt;)?$/;
    const choices = Array.isArray(question?.choices) ? Array.from(question.choices, choiceText) : [];
    const placeholder = choices.length === 1 ? formatHint(choices[0]) : null;
    const hints = [question?.questionType, question?.type, printed, opts.formatHint, placeholder,
      label.exec(String(question?.subjectiveLabel || ""))?.[1],
      label.exec(String(question?.displayNo || ""))?.[1],
      label.exec(String(question?.sourceQuestionNo || ""))?.[1]].map(formatHint).filter(Boolean);

    const usable = choices.filter(value => {
      const visible = value.replace(/<[^>]+>|&nbsp;/gi, "").trim();
      return /<img\b/i.test(value) || (visible && !formatHint(visible) && !/^[-–—□]+$/.test(visible));
    });
    if (usable.length >= 2) hints.push("objective");
    if (question?.choicesEmbeddedInImage === true || question?.sourcePayload?.choicesEmbeddedInImage === true) {
      hints.push("objective");
    }

    if (hints.includes("objective")) {
      if (hints.every(hint => hint === "objective")) return "objective";
      // Some archived questions retain the old written heading after being
      // converted to real multiple choice. A matching circled key and actual
      // choices distinguish this from conflicting explicit format fields.
      const key = /^[①-⑳]$/.test(String(question?.answer ?? "").trim()) ? String(question.answer).trim().charCodeAt(0) - 0x2460 : -1;
      if (printed && printed !== "objective" && usable.length >= 4 && usable.length === choices.length && key >= 0 && key < choices.length &&
          ![question?.questionType, question?.type, opts.formatHint, question?.subjectiveLabel].map(formatHint).some(hint => hint && hint !== "objective"))
        return "objective";
      return "ambiguous";
    }
    // The printed label settles short vs essay when both hints describe a
    // written response. Both formats use the same point-entry contract.
    if (printed === "short_answer" || printed === "essay") return printed;
    const explicit = new Set(hints.filter(hint => hint !== "subjective"));
    if (explicit.size > 1) return "ambiguous";
    if (explicit.size === 1) return explicit.values().next().value;
    if (/(?:풀이|해결|계산)\s*과정(?:을|[과와]\s*(?:정답|답)(?:을|도)?)?\s*(?:(?:반드시|자세히|상세히|함께|모두)\s*)*(?:쓰|써|적|작성|서술|구하|구해)|(?:서술|논술|증명)하(?:시오|여라|라|세요|고)|서술해(?:라|\s*주세요)/.test(body)) return "essay";
    if (!hints.includes("subjective")) {
      const answer = String(question?.answer ?? "").trim();
      const stem = printedText(body);
      // A real written answer and a response prompt are positive evidence.
      // Empty choice slots alone might be an incomplete objective question.
      const writtenPrompt = /(?:구하시오|구하여라|구해라|나타내시오|하여라|하시오|써라|쓰시오|적으시오|값은\s*[?？])/.test(stem);
      const shortMathAnswer = /^(?:\$[^$]+\$|[-+]?\d+(?:\.\d+)?)$/.test(answer);
      if (!usable.length && answer && !/^[①-⑳]$/.test(answer) &&
          (writtenPrompt || (shortMathAnswer && /[?？]/.test(stem) && /(?:일\s*때|일\s*경우)/.test(stem))) &&
          scoreTags(stem).length) return "short_answer";
      return "ambiguous";
    }
    return /풀이\s*(?:과정|와)/.test(body) ? "essay" : "short_answer";
  }

  function maskRange(text) {
    return text.replace(/[^\r\n]/g, " ");
  }

  function maskHtml(text) {
    const tagPattern = /<(\/?)([a-z][\w:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
    const blockClasses = /^(?:katex(?:-display)?|(?:q-)?(?:choices?|answers?|solutions?)(?:-(?:box|item|text|block))?)$/i;
    let skipped = null;
    let cursor = 0;
    let result = "";
    for (const match of text.matchAll(tagPattern)) {
      const [tag, closing, rawName] = match;
      const name = rawName.toLowerCase();
      const classes = tag.match(/\sclass\s*=\s*["']([^"']*)["']/i)?.[1].split(/\s+/) ?? [];
      result += skipped ? maskRange(text.slice(cursor, match.index)) : text.slice(cursor, match.index);
      cursor = match.index + tag.length;
      if (skipped) {
        if (name === skipped.name) {
          if (closing) skipped.depth--;
          else if (!/\/\s*>$/.test(tag)) skipped.depth++;
          if (!skipped.depth) skipped = null;
        }
      } else if (!closing && !/\/\s*>$/.test(tag) && (/^(sup|sub|svg)$/.test(name) ||
          (/^(div|section|blockquote|span|p)$/.test(name) && classes.some(value => blockClasses.test(value))))) {
        skipped = { name, depth: 1 };
      }
      if (closing && /^(div|p|section|blockquote)$/.test(name)) result += `\n\f${maskRange(tag.slice(2))}`;
      else result += /^(br|div|p|li|tr|section|blockquote)$/.test(name) ? `\n${maskRange(tag.slice(1))}` : maskRange(tag);
    }
    return result + (skipped ? maskRange(text.slice(cursor)) : text.slice(cursor));
  }

  // Keep original UTF-16 offsets for proof even after removing non-stem markup.
  function printedText(body) {
    function maskBlockLabels(text, boundary, label, contents) {
      return boundary + maskRange(label + contents);
    }
    const text = body
      .replace(/<!--[\s\S]*?-->|\$\$[\s\S]*?\$\$|\$(?!\$)(?:\\[\s\S]|[^$\\])*\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g, maskRange)
      .replace(/(^|(?:<br\s*\/?>|\r?\n)\s*)(\[?(?:정답|해설)\s*(?:\]|[:：]))([\s\S]*)/gi, maskBlockLabels);
    return maskHtml(text)
      .replace(/\\n(?![a-z])/gi, "\n ")
      .replace(/[［］（）＜＞．０-９]/g, char => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
      .replace(/&lt;|&gt;|&nbsp;|&#160;|&#xA0;/gi, token => {
        if (token.toLowerCase() === "&lt;") return "<   ";
        if (token.toLowerCase() === "&gt;") return "   >";
        return " ".repeat(token.length);
      });
  }

  const NUMBER = "[+\\-−]?(?:\\d|\\.\\d)[\\d.eE+\\-−]*";
  const SCORE = `(총\\s*)?(${NUMBER})\\s*점`;
  const SCORE_SEPARATOR = "[.,，。;；:：·/–-]";
  const BARE_SCORE = new RegExp(`^\\s*${SCORE}(?=\\s*(?:[,，]|$))`, "i");
  const SCALAR_SCORE = new RegExp(`^${SCORE}(?=$|\\s*${SCORE_SEPARATOR})`, "i");
  const PREFIXED_SCORE = new RegExp(`^(?:부분\\s*점수\\s*(?:없음|있음)|정답\\s*\\d+\\s*개)\\s*${SCORE_SEPARATOR}\\s*${SCORE}[.。]?$`, "i");
  const SCORE_TERM = `(총|각)?\\s*(${NUMBER})\\s*점`;
  const PAIRED_SCORE = new RegExp(`^${SCORE_TERM}(씩)?(?:\\s*${SCORE_SEPARATOR}\\s*|\\s+)${SCORE_TERM}(씩)?\\s*[.。]?$`, "i");
  const UNIT_SCORE = new RegExp(`^각\\s*(${NUMBER})\\s*점(?:씩)?\\s*[.。]?$`, "i");
  const END_TOTAL = new RegExp(`(?:^|\\s|(?<=[\\])>]))(총\\s*(${NUMBER})\\s*점)\\s*[.。]?\\s*$`, "i");
  const CRITERION_SCORE = new RegExp(`[:：]\\s*(각각?\\s*)?(${NUMBER})\\s*점(?=\\s*[,，;；]|\\s*$)`, "gi");
  const CHOOSE_ONE = /중\s*(?:한\s*문제|하나|1개)를?\s*선택/;
  const CHOICE_CEILING = new RegExp(`(?:둘|두\\s*문제)\\s*다\\s*맞아도\\s*(${NUMBER})\\s*점`, "i");

  function scoreTags(text) {
    const tags = [];
    for (const match of text.matchAll(/\[[^\[\]\r\n]*\]|\([^()\r\n]*\)|<[^<>\r\n]*>/g)) {
      const contents = match[0].slice(1, -1).trim();
      const start = match.index;
      const end = start + match[0].length;
      const pair = PAIRED_SCORE.exec(contents);
      if (pair) {
        const [, leftKind, left, leftEach, rightKind, right, rightEach] = pair;
        const leftUnit = leftKind === "각" || Boolean(leftEach);
        const rightUnit = rightKind === "각" || Boolean(rightEach);
        if (leftUnit !== rightUnit) {
          tags.push({ start, end, value: leftUnit ? right : left, unit_value: leftUnit ? left : right,
            explicit_total: (leftUnit ? rightKind : leftKind) === "총" });
        } else if (!leftUnit && (leftKind || rightKind)) {
          tags.push({ start, end, value: left, explicit_total: leftKind === "총" },
            { start, end, value: right, explicit_total: rightKind === "총" });
        } else tags.push({ start, end, ambiguous: true, explicit_total: false });
        continue;
      }
      const score = SCALAR_SCORE.exec(contents) ?? PREFIXED_SCORE.exec(contents);
      const unit = UNIT_SCORE.exec(contents);
      if (score || unit) {
        const otherScore = score && /^\s*[.,，。;；:：·/–-]\s*(?:총|각)?\s*[+\-−.\d]+\s*점/.test(contents.slice(score[0].length));
        tags.push({ start, end, value: score?.[2], explicit_total: Boolean(score?.[1]),
          ...(unit && { unit_value: unit[1] }), ...(otherScore && { ambiguous: true }) });
        continue;
      }
      // A colon-delimited breakdown can print all scoring criteria in one pair of parentheses.
      if (match[0][0] !== "(") continue;
      const criteria = [...contents.matchAll(CRITERION_SCORE)];
      if (!criteria.length) continue;
      const offset = start + 1 + match[0].slice(1).search(/\S/);
      const strayScore = /\d\s*점/.test(contents.replace(CRITERION_SCORE, ""));
      let labelStart = offset;
      for (const criterion of criteria) {
        const scoreStart = offset + criterion.index;
        const scoreEnd = scoreStart + criterion[0].length;
        tags.push({ start: scoreStart, end: scoreEnd, value: criterion[2], criterion: start,
          ...(criterion[1] && { each: true }),
          labelStart, explicit_total: false, ...(strayScore && { ambiguous: true }) });
        labelStart = scoreEnd;
      }
    }
    const endTotal = END_TOTAL.exec(text);
    if (endTotal) {
      const start = endTotal.index + endTotal[0].indexOf(endTotal[1]);
      tags.push({ start, end: start + endTotal[1].length, value: endTotal[2], explicit_total: true });
    }
    return tags;
  }

  function maskViews(text, objective, viewCounts) {
    const viewStart = /(?:^|\n)[^\S\n]*(?:\[\s*보기\s*\]|<\s*보기\s*>|보기\s*[:：])(?=[^\S\n]*(?:\n|$|[ㄱ-ㅎ]\.|\([가-힣]\)|[㉠-㉻]))/gi;
    let result = "";
    let cursor = 0;
    for (const label of text.matchAll(viewStart)) {
      if (label.index < cursor) continue;
      const start = label.index + label[0].search(/\S/);
      const contentsStart = label.index + label[0].length;
      const remaining = text.slice(contentsStart);
      const lead = remaining.match(/^[^\S\f]*/)[0].length;
      const end = contentsStart + lead + remaining.slice(lead).search(/\n[^\S\n]*\n|\f|$/);
      const view = text.slice(start, end);
      const scores = scoreTags(view);
      const last = scores.at(-1);
      const listItems = [...view.matchAll(/(?:^|\n)[^\S\n]*([ㄱ-ㅎ]\.|\([가-힣]\)|[㉠-㉻])/g)];
      viewCounts.push(new Set(listItems.map(item => item[1])).size);
      const lastItem = listItems.at(-1);
      const itemEnd = lastItem ? lastItem.index + lastItem[0].length : 0;
      const searchFrom = Math.max(itemEnd, scores.at(-2)?.end ?? 0);
      const questionTail = last && lastItem ? view.slice(searchFrom, last.start) : "";
      const resumed = /(?:[.。][^\S\n]+|\n)(?=[^\n]*(?:[?？]|구하(?:시오|여라|면)|서술하(?:시오|여라)|쓰시오))/.exec(questionTail);
      if (resumed && listItems.length >= 2) {
        const boundary = searchFrom + resumed.index + resumed[0].length;
        result += text.slice(cursor, start) + maskRange(view.slice(0, boundary)) + view.slice(boundary);
        cursor = end;
        continue;
      }
      // Some original papers append their one score after the last sentence
      // of an unboxed 보기. Keep that terminal score when the stem has no other one.
      const terminal = objective && last && !last.criterion && !view.slice(last.end).trim() &&
        /[.?!。]\s*$/.test(view.slice(0, last.start)) &&
        listItems.length >= 2 &&
        !scoreTags(text.slice(0, start)).length && !scoreTags(text.slice(end)).length;
      result += text.slice(cursor, start) + (terminal ? maskRange(view.slice(0, last.start)) + view.slice(last.start) : maskRange(view));
      cursor = end;
    }
    return result + text.slice(cursor);
  }

  function printedSubparts(text, tags) {
    const markers = [];
    const uniform = tags.some(tag => tag.unit_value !== undefined);
    const pattern = /(?:([1-9]\d*)-)?\(([1-9]\d*)\)\.?|([⑴-⒇①-⑳])|([1-9]\d*)\)|([ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ])[.．]|\(([가나다라마바사아자차카타파하])\)|\(\s*선택\s*([1-9]\d*)\s*\)|\b(i|ii|iii|iv|v)\)/gi;
    for (const match of text.matchAll(pattern)) {
      const [label, prefix, paren, circled, bare, consonant, syllable, choice, roman] = match;
      const start = match.index;
      const end = start + label.length;
      const after = text.slice(end);
      const before = text.slice(0, start);
      const lineStart = /(?:^|\n)[^\S\n]*$/.test(before);
      if (roman && (!lineStart || !/(?:^|\n)\s*채점\s*기준/.test(before))) continue;
      const followsScore = tags.some(tag => tag.end <= start && /^[\s,，]*$/.test(text.slice(tag.end, start)));
      const followsSentence = /[.!?。][^\S\n]*$/.test(before);
      if (!lineStart && !followsScore && !(followsSentence && (paren || circled || bare)) &&
          !(uniform && (paren || circled || bare) && /\s$/.test(before))) continue;
      if (/^(?:[,，]|(?:에서|의|을|를|에|과|와|은|는|번)(?=\s|$))/.test(after)) continue;
      const family = choice ? "choice" : prefix ? `compound:${prefix}` : roman ? "criteria" : consonant || syllable ? "hangul" : "number";
      const number = Number(choice || paren || bare) || (roman ? ["i", "ii", "iii", "iv", "v"].indexOf(roman.toLowerCase()) + 1 : 0) || (circled
        ? circled.charCodeAt(0) - (circled >= "⑴" ? 0x2473 : 0x245f)
        : (consonant ? "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ".indexOf(consonant) : "가나다라마바사아자차카타파하".indexOf(syllable)) + 1);
      markers.push({ number, family, label, start, end });
      const score = BARE_SCORE.exec(after.split(/\r?\n/, 1)[0]);
      if (score) {
        const scoreStart = end + score[0].search(/\S/);
        tags.push({ start: scoreStart, end: end + score[0].length, value: score[2], explicit_total: Boolean(score[1]) });
      }
    }
    return markers;
  }

  function namedTargets(source) {
    // Only count named answers next to an answer cue, e.g. "$a, b, c$의 값".
    // Earlier variable declarations do not establish how many answers are scored.
    const groups = [...source.matchAll(/\$[^$\n]+\$(?:\s*,\s*\$[^$\n]+\$)*/g)];
    const last = groups.at(-1);
    if (last && /^\s*(?:의\s*)?(?:값|크기|에\s*들어가는)[^$\n]{0,45}[.。]?\s*$/.test(source.slice(last.index + last[0].length))) {
      const names = [...last[0].matchAll(/\$([^$]+)\$/g)].flatMap(match => match[1].split(",").map(name => name.trim()));
      if (names.every(name => /^(?:[a-z]|\\angle\s*[a-z])$/i.test(name))) return new Set(names).size;
    }
    const blanks = /([㉠-㉻](?:\s*(?:[,，]|과|와|및)\s*[㉠-㉻])+)(?:에|을|를)[^\n]{0,25}\s*$/.exec(source);
    return blanks ? new Set(blanks[1].match(/[㉠-㉻]/g)).size : 0;
  }

  function resolveUnitScores(body, text, tags, subparts, viewCounts) {
    const units = tags.filter(tag => tag.unit_x100 !== undefined);
    if (!units.length) return null;
    const numbered = subparts.filter(part => part.family === "number" || part.family.startsWith("compound:"));
    const sequence = numbered.length ? numbered : subparts.filter(part => part.family === "hangul");
    const ordered = sequence.length && sequence.every((part, i) => part.number === i + 1 && part.family === sequence[0].family);
    const explicitCount = /(?:^|\s)([1-9]\d*)\s*(?:개(?:의)?\s*)?(?:소문항|문항|물음)/.exec(text);
    const remaining = [];
    for (const unit of units) {
      const source = body.slice(unit.marker_start ?? 0, unit.start);
      const named = namedTargets(source);
      const fromView = /보기[^\n]*(?:각각|각\s*문제)/.test(source) && viewCounts.length === 1 ? viewCounts[0] : 0;
      const localCount = named > 1 ? named : fromView;
      const wholePosition = unit.marker_start === undefined || unit.marker_start === sequence.at(-1)?.start;
      const counted = ordered && wholePosition ? sequence.length : 0;
      const declaredCount = explicitCount && wholePosition ? Number(explicitCount[1]) : 0;
      const count = localCount || counted || declaredCount;
      if (!count || (!localCount && wholePosition && sequence.length && !ordered) ||
          (!localCount && counted && declaredCount && counted !== declaredCount)) return { reason: "AMBIGUOUS_POINTS" };
      const subtotal = unit.unit_x100 * count;
      if (unit.value_x100 !== null && unit.value_x100 !== subtotal) return { reason: "SUBPART_SUM_MISMATCH" };
      if (!Number.isSafeInteger(subtotal) || subtotal > TOTAL_X100) return { reason: "INVALID_POINTS" };
      unit.target_count = count;
      unit.unit_total_x100 = subtotal;
      if (localCount && unit.marker_start !== undefined) unit.value_x100 = subtotal;
      else remaining.push({ unit, localCount });
    }

    if (!remaining.length) return null;
    if (remaining.length !== 1 || units.length !== 1) return { reason: "AMBIGUOUS_POINTS" };
    const [{ unit, localCount }] = remaining;
    const other = tags.filter(tag => tag !== unit);
    let sum = unit.unit_total_x100;
    if (localCount) {
      const details = other.filter(tag => !tag.explicit_total && tag.subpart === null && tag.text.startsWith("(") &&
        namedTargets(body.slice(0, tag.start)) === 1);
      if (details.length && unit.value_x100 !== null) return { reason: "AMBIGUOUS_POINTS" };
      sum += details.reduce((value, tag) => value + tag.value_x100, 0);
      return checkUnitTotal(other.filter(tag => !details.includes(tag)), sum, unit.value_x100);
    }

    const numberedScores = other.filter(tag => tag.subpart !== null);
    const [adjacentTotal] = numberedScores;
    if (numberedScores.length === 1 && other.length === 1 && unit.value_x100 === null &&
        unit.marker_start === adjacentTotal.marker_start &&
        /^[\s,，:：]*$/.test(text.slice(Math.min(unit.end, adjacentTotal.end), Math.max(unit.start, adjacentTotal.start)))) {
      adjacentTotal.subpart = null;
      delete adjacentTotal.marker_start;
      return checkUnitTotal([adjacentTotal], sum, null);
    }
    const printedMarkers = new Set(numberedScores.map(tag => tag.marker_start));
    if (printedMarkers.size !== numberedScores.length || numberedScores.some(tag =>
      !sequence.some(part => part.start === tag.marker_start))) return { reason: "AMBIGUOUS_POINTS" };
    if (numberedScores.some(tag => tag.value_x100 !== unit.unit_x100)) return { reason: "SUBPART_SUM_MISMATCH" };
    return checkUnitTotal(other.filter(tag => tag.subpart === null), sum, unit.value_x100);
  }

  function checkUnitTotal(otherTotals, sum, inUnitTag) {
    if (otherTotals.some(tag => tag.subpart !== null || tag.criterion !== undefined)) return { reason: "AMBIGUOUS_POINTS" };
    const totals = otherTotals.map(tag => tag.value_x100);
    if (inUnitTag !== null) totals.push(inUnitTag);
    if (totals.some(value => value !== sum)) return { reason: "SUBPART_SUM_MISMATCH" };
    return sum <= TOTAL_X100 ? { cap_x100: sum } : { reason: "INVALID_POINTS" };
  }

  function isQuestionTotalAfterConditions(text, subparts, candidate, objective) {
    if (subparts.length < 2 || subparts.some(part => part.family !== "hangul") ||
        !/^\[\s*\d+(?:\.\d{1,2})?\s*점\s*\]$/.test(text.slice(candidate.start, candidate.end)) ||
        text.slice(candidate.end).trim()) return false;
    const intro = text.slice(0, subparts[0].start);
    const conditions = /조건|규칙|보기|만족시키|만족할\s*때/.test(intro);
    if ((!conditions && !objective) || /다음\s*(?:각\s*)?물음|각\s*문항/.test(intro)) return false;
    const prompt = /(?:구하|구해|서술하|설명하|증명하|보이|나타내|쓰)(?:시오|여라|라|세요)|[?？]/;
    const tails = subparts.map((part, i) => text.slice(part.end, subparts[i + 1]?.start ?? candidate.start));
    if (tails.slice(0, -1).some(part => prompt.test(part))) return false;
    const last = tails.at(-1);
    const request = prompt.exec(last);
    // If a request follows the last condition, it needs its own sentence
    // or line. A request inside the labelled item can be a real subpart.
    return !request || (conditions && /[.。\n][\s\S]*[가-힣]/.test(last.slice(0, request.index)));
  }

  function extractPrintedPoints(question, index) {
    const body = bodyOf(question);
    const objective = normalizeQuestionFormat(question) === "objective";
    const viewCounts = [];
    const text = maskViews(printedText(body), objective, viewCounts);
    const candidates = scoreTags(text);
    const headingScore = new RegExp(`(?:^|\\n)[^\\S\\n]*(?:[\\[<(【]\\s*)?(?:${FORMAT_LABEL})[^\\r\\n]*?[\\])】>]\\s*(?:-{2,}\\s*)?(${NUMBER})\\s*점(?=\\s*(?:\\n|$))`, "gi");
    for (const heading of text.matchAll(headingScore)) {
      const end = heading.index + heading[0].length;
      candidates.push({ start: heading.index + heading[0].lastIndexOf(heading[1]), end, value: heading[1], explicit_total: false });
    }
    const subparts = printedSubparts(text, candidates);
    const introduction = text.slice(0, subparts[0]?.start ?? 0);
    if (CHOOSE_ONE.test(introduction)) {
      const ceiling = CHOICE_CEILING.exec(introduction);
      if (ceiling) candidates.push({ start: ceiling.index, end: ceiling.index + ceiling[0].length,
        value: ceiling[1], explicit_total: true });
    }
    const tags = candidates.sort((a, b) => a.start - b.start).map(candidate => {
      const { start, end, criterion, explicit_total, unit_value } = candidate;
      const possiblePart = criterion === undefined && (!explicit_total || unit_value !== undefined)
        ? subparts.findLast(part => part.start < start) : null;
      const sincePart = possiblePart ? text.slice(possiblePart.end, start) : "";
      // A single score after a listed condition or a separate question line
      // belongs to the question. A scored series still needs every numbered cap.
      const afterConditions = candidates.length === 1 && possiblePart?.family === "hangul" &&
        ((objective && /다음\s*(?:조건|규칙|보기)/.test(text.slice(0, possiblePart.start))) ||
          /\n[^\n]*[가-힣][^\n]*[.?。]\s*$/.test(sincePart));
      const questionTotal = candidates.length === 1 && possiblePart?.family === "hangul" &&
        isQuestionTotalAfterConditions(text, subparts, candidate, objective);
      const marker = possiblePart && !sincePart.includes("\f") && !afterConditions && !questionTotal ? possiblePart : null;
      const tag = { start, end, text: body.slice(start, end), value_x100: null,
        subpart: marker?.number ?? null, explicit_total, ...(marker && { marker_start: marker.start }),
        ...(criterion !== undefined && { criterion,
          criterion_label: body.slice(candidate.labelStart, start).replace(/^[\s,，;；]+/, "").trim() }),
        ...(candidate.ambiguous && { ambiguous: true }) };
      try {
        if (unit_value !== undefined) tag.unit_x100 = parsePointsToX100(unit_value);
        if (candidate.value !== undefined) tag.value_x100 = parsePointsToX100(candidate.value);
        if (candidate.each) {
          // Count only an explicit pair in the original label. Math is masked in the scoring text.
          const pair = /^\$([^$\r\n]+)\$\s*[와과]\s*\$([^$\r\n]+)\$\s*[을를]\s*구하는\s*과정$/.exec(tag.criterion_label)
            ?? /^([가-힣]+)\s*[,，]\s*([가-힣]+)\s+[가-힣 ]+[을를]\s*구하는\s*과정$/.exec(tag.criterion_label);
          if (pair && pair[1].trim() && pair[2].trim() && pair[1].trim() !== pair[2].trim()) tag.criterion_count = 2;
          else tag.ambiguous = true;
        }
      } catch (error) {
        tag.error = error.code;
      }
      return tag;
    });

    const printProof = { order_no: Number.isInteger(index) ? index + 1 : null, method: null, tags, subparts };
    const fail = (reason, detail) => ({ cap_x100: null, reason, detail, printProof });
    const accept = (cap_x100, method) => {
      printProof.method = method;
      return { cap_x100, reason: null, printProof };
    };
    if (!tags.length) {
      if (!text.trim() && (question?.image || /<(?:img|svg)\b/i.test(body))) {
        return fail("AMBIGUOUS_POINTS", "The printed score may be embedded in the image");
      }
      return fail("MISSING_POINTS");
    }
    if (tags.some(tag => tag.error || tag.value_x100 === 0 || tag.unit_x100 === 0)) return fail("INVALID_POINTS");
    if (tags.some(tag => tag.ambiguous || tag.criterion_label === "")) {
      return fail("AMBIGUOUS_POINTS", "A printed score lacks a clear total or criterion");
    }
    const unitResult = resolveUnitScores(body, text, tags, subparts, viewCounts);
    if (unitResult) {
      if (unitResult.reason) return fail(unitResult.reason);
      printProof.subpart_sum_x100 = unitResult.cap_x100;
      return accept(unitResult.cap_x100, "unit_breakdown");
    }

    const last = tags.at(-1);
    const preceding = tags.at(-2);
    if (preceding && preceding.end <= last.start && last.marker_start !== undefined && last.marker_start === preceding.marker_start &&
        tags.some(tag => tag.marker_start !== undefined && tag.marker_start !== last.marker_start) &&
        /^[\s,，]*$/.test(text.slice(preceding.end, last.start)) && !text.slice(last.end).trim()) {
      last.subpart = null;
      delete last.marker_start;
      last.trailing_total = true;
    }
    const totals = tags.filter(tag => tag.subpart === null && tag.criterion === undefined);
    const partTags = tags.filter(tag => tag.subpart !== null);
    const criteria = tags.filter(tag => tag.criterion !== undefined);
    if (totals.length > 1 || (partTags.length && criteria.length)) return fail("AMBIGUOUS_POINTS");
    if (criteria.length) {
      if (totals.length !== 1 || new Set(criteria.map(tag => tag.criterion)).size !== 1) return fail("AMBIGUOUS_POINTS");
      const sum = criteria.reduce((value, tag) => value + tag.value_x100 * (tag.criterion_count ?? 1), 0);
      printProof.subpart_sum_x100 = sum;
      return totals[0].value_x100 === sum ? accept(sum, "total_and_criteria") : fail("SUBPART_SUM_MISMATCH");
    }
    if (!partTags.length) return accept(totals[0].value_x100, "single");

    const first = subparts.find(part => part.start === partTags[0].marker_start);
    const scoredMarkers = new Set(partTags.map(tag => tag.marker_start));
    const related = subparts.filter(part => part.family === first.family && (scoredMarkers.has(part.start) ||
      !text.slice(Math.min(part.end, first.end), Math.max(part.start, first.start)).includes("\f")));
    const numbered = related.length === partTags.length && related.every((part, i) =>
      part.number === first.number + i && partTags[i].marker_start === part.start);
    if (!numbered || first.number !== 1) {
      return fail("AMBIGUOUS_POINTS", "Each numbered subpart must have one printed score");
    }
    const chooseOne = CHOOSE_ONE.test(text.slice(0, first.start));
    if (chooseOne || first.family === "choice") {
      if (!chooseOne || partTags.length < 2) return fail("AMBIGUOUS_POINTS");
      const max = Math.max(...partTags.map(tag => tag.value_x100));
      if (totals.length && totals[0].value_x100 !== max) return fail("SUBPART_SUM_MISMATCH");
      return accept(max, "choose_one");
    }
    const sum = partTags.reduce((value, tag) => value + tag.value_x100, 0);
    printProof.subpart_sum_x100 = sum;
    if (totals.length && totals[0].value_x100 !== sum) return fail("SUBPART_SUM_MISMATCH");
    if (sum > TOTAL_X100) return fail("INVALID_POINTS");
    return accept(sum, totals.length ? "total_and_subparts" : "subparts");
  }

  function reconcilePrintedRows(questions) {
    const points = Array.from(questions, extractPrintedPoints);
    for (let index = 0; index < points.length - 1; index++) {
      const first = points[index];
      if (first.reason !== "SUBPART_SUM_MISMATCH" || normalizeQuestionFormat(questions[index]) === "objective") continue;
      const { tags, subparts, subpart_sum_x100 } = first.printProof;
      const totals = tags.filter(tag => tag.explicit_total);
      if (totals.length !== 1 || subpart_sum_x100 >= totals[0].value_x100 ||
          !subparts.length || subparts.some((part, i) => part.number !== i + 1 || part.family !== "number")) continue;
      const local = tags.filter(tag => tag.subpart !== null);
      if (local.length !== subparts.length) continue;

      // A split row may repeat the exact shared stem before its next subpart.
      const sharedStem = bodyOf(questions[index]).slice(totals[0].end, subparts[0].start).trim();
      const group = [first];
      const caps = [subpart_sum_x100];
      let expected = subparts.length + 1;
      for (let nextIndex = index + 1; nextIndex < points.length; nextIndex++) {
        const next = points[nextIndex];
        const [part] = next.printProof.subparts;
        const [tag] = next.printProof.tags;
        if (part?.number !== expected || part.family !== "number" || next.printProof.subparts.length !== 1 ||
            next.printProof.tags.length !== 1 ||
            tag.subpart !== expected || !tag.value_x100 || tag.error || tag.ambiguous ||
            normalizeQuestionFormat(questions[nextIndex]) === "objective") break;
        const continuation = bodyOf(questions[nextIndex]);
        const prefix = continuation.slice(0, part.start).trim();
        if (!/^\([1-9]\d*\)/.test(continuation.slice(part.start)) || (prefix && prefix !== sharedStem)) break;
        group.push(next);
        caps.push(tag.value_x100);
        expected++;
      }
      if (group.length === 1 || caps.reduce((sum, cap) => sum + cap, 0) !== totals[0].value_x100) continue;
      const linked_rows = group.map((_, offset) => index + offset + 1);
      group.forEach((point, offset) => {
        points[index + offset] = { cap_x100: caps[offset], reason: null, printProof: {
          ...point.printProof, method: "linked_subparts", linked_rows, linked_total_x100: totals[0].value_x100,
        } };
      });
      index += group.length - 1;
    }
    return points;
  }

  function validateRubric(questions, opts = {}) {
    const lines = [];
    const reasons = [];
    const warnings = [];
    const uids = new Set();
    const sourceOrdinals = new Set();
    const n = Array.isArray(questions) ? questions.length : 0;
    if (n < 1 || n > MAX_QUESTIONS || (opts.expectedCount !== undefined && opts.expectedCount !== n)) {
      reasons.push({ code: "INVALID_QUESTION_COUNT", count: n, max: MAX_QUESTIONS });
    }
    let printedTotal = 0;
    let allPrinted = n > 0;
    const parsed = n ? reconcilePrintedRows(questions) : [];
    for (let i = 0; i < n; i++) {
      const q = questions[i];
      const order_no = i + 1;
      const reason = (code, details) => reasons.push({ code, order_no, ...details });
      const fmt = normalizeQuestionFormat(q);
      const printed = parsed[i];
      const proof = { printProof: printed.printProof, warnings: [] };
      if (fmt === "ambiguous") reason("FORMAT_AMBIGUOUS");
      if (printed.reason) {
        reason(printed.reason, printed.detail ? { detail: printed.detail } : undefined);
        allPrinted = false;
      } else {
        printedTotal += printed.cap_x100;
        for (const field of ["score", "points"]) {
          const value = q?.[field];
          if (value == null || value === "") continue;
          let field_x100 = null;
          try { field_x100 = parsePointsToX100(value); } catch { /* Keep the invalid field in proof. */ }
          if (field_x100 === printed.cap_x100) continue;
          const warning = { code: "FIELD_PRINT_MISMATCH", order_no, field, value, field_x100,
            printed_x100: printed.cap_x100 };
          proof.warnings.push(warning);
          warnings.push(warning);
        }
      }

      const uid = q?.uid ?? q?.questionUid ?? q?.source_question_uid;
      const file = q?.file ?? q?.sourceArchiveFile ?? q?.source_archive_file ?? opts.sourceFile;
      const ordinal = q?.ordinal ?? q?.sourceOrdinal ?? q?.source_question_ordinal;
      const fingerprint = q?.sourceFingerprint ?? q?.source_fingerprint;
      if (q?.order_no != null && q.order_no !== order_no) reason("INVALID_QUESTION_ORDER");
      if (opts.requireSourceIdentity && (!uid || !file || !Number.isInteger(ordinal) || ordinal < 1 || !fingerprint)) {
        reason("MISSING_SOURCE_IDENTITY");
      }
      if (uid) {
        if (uids.has(uid)) reason("DUPLICATE_UID", { uid });
        uids.add(uid);
      }
      if (ordinal != null) {
        const key = `${file ?? ""}#${ordinal}`;
        if (!Number.isInteger(ordinal) || ordinal < 1) reason("INVALID_SOURCE_ORDINAL", { ordinal });
        else if (sourceOrdinals.has(key)) reason("DUPLICATE_SOURCE_ORDINAL", { ordinal, file });
        sourceOrdinals.add(key);
      }
      if (fingerprint) proof.sourceFingerprint = fingerprint;
      lines.push({ order_no, fmt, grading_kind: fmt === "objective" ? "binary" : fmt === "ambiguous" ? null : "points",
        cap_x100: printed.cap_x100, ...(uid && { uid }), ...(file && { file }),
        ...(ordinal != null && { ordinal }), proof });
    }
    const total_x100 = allPrinted ? printedTotal : null;
    if (allPrinted && total_x100 !== TOTAL_X100) reasons.push({ code: "TOTAL_NOT_10000", total_x100 });
    return { mode: reasons.length ? "blocked" : "actual100", total_x100, lines, reasons, warnings };
  }

  function itemMap(items, n) {
    if (!Array.isArray(items)) throw gradingError("INVALID_ITEMS", "Expected an array of marks");
    const byOrder = new Map();
    for (const item of items) {
      const order = item?.order_no;
      if (!Number.isInteger(order) || order < 1 || order > n || byOrder.has(order)) {
        throw gradingError("INVALID_ORDER_NO", `Invalid or duplicate order_no: ${order}`);
      }
      byOrder.set(order, item);
    }
    return byOrder;
  }

  function gradeSubmission(rubricLines, inputItems, existingItems = []) {
    const n = rubricLines.length;
    if (!n || n > MAX_QUESTIONS) throw gradingError("INVALID_RUBRIC", "Expected 1 to 80 rubric lines");
    const changed = itemMap(inputItems, n);
    const existing = itemMap(existingItems, n);
    const sorted = [...rubricLines].sort((a, b) => (a.order_no ?? a.n) - (b.order_no ?? b.n));
    const wrong_order_nos = [];
    let missing_count = 0;
    let earned_x100 = 0;
    const items = sorted.map((line, index) => {
      const order_no = line.order_no ?? line.n;
      const cap_x100 = line.cap_x100 ?? line.cap;
      if (order_no !== index + 1 || !FORMATS.has(line.fmt) ||
          !Number.isInteger(cap_x100) || cap_x100 < 1 || cap_x100 > TOTAL_X100) {
        throw gradingError("INVALID_RUBRIC", `Invalid rubric line ${index + 1}`);
      }
      const input = changed.get(order_no);
      const previous = existing.get(order_no);
      const objective = line.fmt === "objective";
      const invalid = () => gradingError("INVALID_MARK", `Invalid mark for question ${order_no}`);
      let priorPoints;
      if (previous) {
        if (own(previous, "earned_x100")) priorPoints = previous.earned_x100;
        else if (objective && typeof previous.correct === "boolean") priorPoints = previous.correct ? cap_x100 : 0;
        else if (!objective && own(previous, "points_x100")) priorPoints = previous.points_x100;
        else throw invalid();
      }
      let points = null;
      if (input) {
        if (objective) {
          if (typeof input.correct !== "boolean" || own(input, "points_x100")) throw invalid();
          points = input.correct ? cap_x100 : 0;
        } else {
          if (!own(input, "points_x100") || own(input, "correct")) throw invalid();
          points = input.points_x100;
        }
      } else if (previous) {
        points = priorPoints;
      }
      if (points !== null && (!Number.isInteger(points) || points < 0 || points > cap_x100 ||
          (objective && points !== 0 && points !== cap_x100))) throw invalid();
      if (objective && points === null) throw invalid();

      const result_status = points === null ? "unchecked" : points === 0 ? "wrong" : points === cap_x100 ? "correct" : "partial";
      const is_correct = result_status === "wrong" ? 0 : result_status === "correct" ? 1 : null;
      if (points === null) missing_count++;
      else earned_x100 += points;
      if (result_status === "wrong" || result_status === "partial") wrong_order_nos.push(order_no);
      const item = { order_no, cap_x100, earned_x100: points, result_status, is_correct };
      const provenance = points === priorPoints ? previous : input || previous;
      for (const key of ["input_role", "input_actor", "input_at"]) {
        if (provenance && own(provenance, key)) item[key] = provenance[key];
      }
      return item;
    });
    return { earned_x100, missing_count, scoring_status: missing_count ? "provisional" : "complete",
      official_score: missing_count ? null : earned_x100 / 100, items, wrong_order_nos };
  }

  function printedPointLayout(proof) {
    if (!proof?.tags || !proof?.subparts) return null;
    return JSON.stringify([
      proof.method, proof.linked_total_x100 ?? null, proof.linked_rows?.length ?? null,
      proof.subparts.map(part => [part.family, part.number]),
      proof.tags.map(tag => [tag.subpart, tag.value_x100, tag.unit_x100 ?? null, tag.criterion ?? null, tag.criterion_label ?? null,
        ...(tag.criterion_count ? [tag.criterion_count] : [])])
    ]);
  }

  // Legacy metadata is a display fallback only. Rubric validation always
  // uses the printed proof and its stricter source identity checks.
  function displayPointsX100(question) {
    const printed = extractPrintedPoints(question);
    if (printed.cap_x100 != null || printed.reason !== 'MISSING_POINTS') return printed.cap_x100;
    const value = question?.points ?? question?.point ?? question?.score ?? question?.point_value ?? question?.allocation;
    if (value == null) return null;
    try { return parsePointsToX100(String(value).trim().replace(/\s*?$/, "")) || null; }
    catch { return null; }
  }

  function summarizeStats(sessions, itemRows) {
    const empty = () => ({ correct: 0, wrong: 0, partial: 0, unchecked: 0, earned_x100: 0, graded_max_x100: 0 });
    const overall = empty();
    const byOrder = new Map();
    const count = (stats, row) => {
      if (!["correct", "wrong", "partial", "unchecked"].includes(row.result_status)) return;
      stats[row.result_status]++;
      if (row.result_status !== "unchecked" && Number.isInteger(row.earned_x100) &&
          Number.isInteger(row.cap_x100) && row.cap_x100 > 0) {
        stats.earned_x100 += row.earned_x100;
        stats.graded_max_x100 += row.cap_x100;
      }
    };
    for (const row of itemRows) {
      if (!byOrder.has(row.order_no)) byOrder.set(row.order_no, empty());
      count(byOrder.get(row.order_no), row);
      count(overall, row);
    }
    // Rates are percentages. Keep integer numerators until the reported value.
    const rate = (value, total) => total ? Math.round(value * 10000 / total) / 100 : null;
    const withRates = stats => ({ ...stats,
      correct_rate: rate(stats.correct, stats.correct + stats.wrong + stats.partial),
      earned_rate: rate(stats.earned_x100, stats.graded_max_x100) });
    let complete_count = 0;
    let provisional_count = 0;
    let officialTotal = 0;
    for (const session of sessions) {
      if (session.scoring_status === "provisional") provisional_count++;
      if (session.scoring_status !== "complete") continue;
      const points = session.earned_x100 ?? parsePointsToX100(session.official_score ?? session.score);
      officialTotal += points;
      complete_count++;
    }
    return { ...withRates(overall), complete_count, provisional_count,
      class_average: complete_count ? Math.round(officialTotal / complete_count) / 100 : null,
      questions: [...byOrder].sort(([a], [b]) => a - b).map(([order_no, stats]) => ({ order_no, ...withRates(stats) })) };
  }

  return { parsePointsToX100, formatPoints, normalizeQuestionFormat, extractPrintedPoints, displayPointsX100, printedPointLayout, readPrintedRows: reconcilePrintedRows,
    parseRubric: validateRubric, validateRubric, gradeSubmission, summarizeStats };
});
