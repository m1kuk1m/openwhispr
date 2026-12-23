// Removes a single sentence-ending full stop from the end of a dictation
// across Chinese, Japanese, English, and other scripts while preserving
// ellipses, question/exclamation marks, and common abbreviations.

const TRAILING_FULL_STOP_CHAR = /[.。．｡︒।۔]$/u;
const PRECEDING_STOP_OR_ELLIPSIS = /[.。．｡︒।۔…]$/u;
const DOTTED_ACRONYM_RE = /(?:^|[\s(["'“‘])(?:(?:[A-Za-z]\.){2,}|Ph\.D\.)$/i;
const COMMON_ABBREVIATION_RE =
  /(?:^|[\s(["'“‘])(?:mr|mrs|ms|dr|prof|sr|jr|st|vs|etc|inc|ltd|corp|co|no|vol|fig|approx|dept|est|jan|feb|mar|apr|aug|sept|sep|oct|nov|dec)\.$/i;

export function stripTrailingPeriod(text: string): string {
  if (typeof text !== "string" || text.length === 0) return text;

  const trailingWhitespace = text.match(/\s+$/)?.[0] ?? "";
  const core = trailingWhitespace ? text.slice(0, -trailingWhitespace.length) : text;
  if (!core || !TRAILING_FULL_STOP_CHAR.test(core)) return text;

  const withoutStop = core.slice(0, -1);
  if (!withoutStop.trim()) return text;

  // Keep ellipses and repeated stops ("...", "..", "。。。", "…….").
  if (PRECEDING_STOP_OR_ELLIPSIS.test(withoutStop)) return text;

  // Keep English abbreviations and dotted acronyms ("e.g.", "U.S.", "Dr.", "etc.").
  if (core.endsWith(".") && (DOTTED_ACRONYM_RE.test(core) || COMMON_ABBREVIATION_RE.test(core))) {
    return text;
  }

  return `${withoutStop.trimEnd()}${trailingWhitespace}`;
}
