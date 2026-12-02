// Registration lists use literal paths, directory prefixes, and wildcards that
// can cross directory boundaries (unlike a glob-mode Git pathspec).
export function compilePatterns(patterns) {
  const prefixes = [], literals = new Set(), wildcards = [];
  for (const pattern of patterns) {
    if (pattern.endsWith('/')) prefixes.push(pattern);
    else if (!pattern.includes('*')) literals.add(pattern);
    else wildcards.push(new RegExp('^' + pattern.split('*')
      .map(segment => segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$'));
  }
  return file => literals.has(file) || prefixes.some(prefix => file.startsWith(prefix))
    || wildcards.some(pattern => pattern.test(file));
}
