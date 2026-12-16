// Generated exam files often contain only title strings and a JSON array.
// Match the whole script. Anything executable, including later assignments,
// must still go through the caller's normal VM and its validation rules.
const header = /^\s*(?:window\.examTitle\s*=\s*"(?:[^"\\\r\n]|\\(?:["\\/bfnrt]|u[\da-fA-F]{4}))*"\s*;\s*)?(?:window\.examDisplayTitle\s*=\s*"(?:[^"\\\r\n]|\\(?:["\\/bfnrt]|u[\da-fA-F]{4}))*"\s*;\s*)?window\.questionBank\s*=\s*(?=\[)/;

export function staticQuestionBank(source) {
  const match = header.exec(source);
  if (!match) return null;
  let text = source.slice(match[0].length).trimEnd();
  if (text.endsWith(';')) text = text.slice(0, -1);
  // JS object literals treat __proto__ differently from JSON. Escaped
  // property names can spell it too. Prefer the VM for either case.
  if (text.includes('__proto__') || text.includes('\\u')) return null;
  try {
    const rows = JSON.parse(text);
    return Array.isArray(rows) ? rows : null;
  } catch {
    return null;
  }
}
