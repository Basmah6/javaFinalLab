import type { CodeQuestion, EvaluationResult, RuleResult, Verdict } from '../types/trainer';

/**
 * Removes single-line and multi-line Java comments while preserving string/char literals.
 */
function stripComments(source: string): string {
  let out = '';
  let i = 0;
  let inString = false;
  let inChar = false;
  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];

    if (inString) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === '"') inString = false;
      i++;
      continue;
    }

    if (inChar) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += next;
        i += 2;
        continue;
      }
      if (ch === "'") inChar = false;
      i++;
      continue;
    }

    if (ch === '"') {
      inString = true;
      out += ch;
      i++;
      continue;
    }
    if (ch === "'") {
      inChar = true;
      out += ch;
      i++;
      continue;
    }
    if (ch === '/' && next === '/') {
      while (i < source.length && source[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) i++;
      i += 2;
      out += ' ';
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

/**
 * Collapses whitespace while keeping string literal contents intact.
 */
function normalizeWhitespace(source: string): string {
  let out = '';
  let i = 0;
  let inString = false;
  let inChar = false;
  let pendingSpace = false;

  while (i < source.length) {
    const ch = source[i];
    if (inString) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += source[i + 1];
        i += 2;
        continue;
      }
      if (ch === '"') inString = false;
      i++;
      continue;
    }
    if (inChar) {
      out += ch;
      if (ch === '\\' && i + 1 < source.length) {
        out += source[i + 1];
        i += 2;
        continue;
      }
      if (ch === "'") inChar = false;
      i++;
      continue;
    }
    if (/\s/.test(ch)) {
      pendingSpace = true;
      i++;
      continue;
    }
    if (pendingSpace && out.length > 0) {
      out += ' ';
    }
    pendingSpace = false;
    if (ch === '"') inString = true;
    if (ch === "'") inChar = true;
    out += ch;
    i++;
  }
  return out.trim();
}

/**
 * Aggressive canonical form used only for comparing against model/alternative solutions
 * (ignores spaces around punctuation and trailing semicolons).
 */
function canonicalForCompare(source: string): string {
  const noComments = stripComments(source);
  const ws = normalizeWhitespace(noComments);
  return ws
    .replace(/\s*([(){}[\];,.:=+\-*/<>!&|?])\s*/g, '$1')
    .replace(/;+$/g, '')
    .trim();
}

/**
 * Checks balanced (), {}, [] outside of strings/chars.
 */
function checkBalancedDelimiters(source: string): string | undefined {
  const clean = stripComments(source);
  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  let inString = false;
  let inChar = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inString) {
      if (ch === '\\') { i++; continue; }
      if (ch === '"') inString = false;
      continue;
    }
    if (inChar) {
      if (ch === '\\') { i++; continue; }
      if (ch === "'") inChar = false;
      continue;
    }
    if (ch === '"') { inString = true; continue; }
    if (ch === "'") { inChar = true; continue; }

    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else if (ch === ')' || ch === '}' || ch === ']') {
      const top = stack.pop();
      if (top !== pairs[ch]) {
        return `Unmatched "${ch}" detected. Check your opening and closing brackets/parentheses.`;
      }
    }
  }
  if (stack.length > 0) {
    const open = stack[stack.length - 1];
    return `Unclosed "${open}" detected. Make sure every opening bracket, brace, or parenthesis is closed.`;
  }
  return undefined;
}

function safeRegexTest(pattern: string, flags: string, text: string): boolean {
  try {
    const re = new RegExp(pattern, flags);
    return re.test(text);
  } catch {
    return text.toLowerCase().includes(pattern.toLowerCase());
  }
}

/**
 * Evaluates a student's Java code answer using flexible structural checking.
 * IMPORTANT: Does not compile or execute Java code. Reports clearly which
 * requirements match structurally and which need manual review or fixing.
 */
export function evaluateJavaAnswer(question: CodeQuestion, rawInput: string): EvaluationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      verdict: 'incorrect',
      headline: 'Incorrect.',
      summary: 'Please write your Java answer before checking.',
      scoreRatio: 0,
      passedCount: 0,
      totalCount: question.rules.length,
      results: question.rules.map((r) => ({
        id: r.id,
        label: r.label,
        status: 'fail',
        feedback: r.feedback,
      })),
      isStructuralCheck: true,
    };
  }

  const stripped = stripComments(trimmed);
  const normalized = normalizeWhitespace(stripped);
  const canonicalInput = canonicalForCompare(trimmed);

  // Fast accept: if answer matches model solution or any alternative solution after formatting normalization
  const candidateSolutions = [question.solution, ...(question.alternativeSolutions ?? [])];
  const exactNormalizedMatch = candidateSolutions.some(
    (sol) => canonicalForCompare(sol) === canonicalInput
  );

  if (exactNormalizedMatch) {
    return {
      verdict: 'correct',
      headline: 'Correct!',
      summary:
        'Your code satisfies all required structures for this question. Formatting and whitespace differences were ignored.',
      scoreRatio: 1,
      passedCount: question.rules.length,
      totalCount: question.rules.length,
      results: question.rules.map((r) => ({
        id: r.id,
        label: r.label,
        status: 'pass',
        feedback: 'Requirement satisfied.',
      })),
      isStructuralCheck: true,
    };
  }

  const results: RuleResult[] = [];
  let passedCount = 0;
  let reviewCount = 0;
  let hardFailCount = 0;

  for (const rule of question.rules) {
    const flags = rule.flags ?? '';
    let ok = true;

    if (rule.anyOf && rule.anyOf.length > 0) {
      ok = ok && rule.anyOf.some((pat) => safeRegexTest(pat, flags, normalized));
    }
    if (rule.rawAnyOf && rule.rawAnyOf.length > 0) {
      ok = ok && rule.rawAnyOf.some((pat) => safeRegexTest(pat, flags, trimmed));
    }
    if (rule.allOf && rule.allOf.length > 0) {
      ok = ok && rule.allOf.every((pat) => safeRegexTest(pat, flags, normalized));
    }
    if (rule.noneOf && rule.noneOf.length > 0) {
      ok = ok && rule.noneOf.every((pat) => !safeRegexTest(pat, flags, normalized));
    }

    if (ok) {
      passedCount++;
      results.push({
        id: rule.id,
        label: rule.label,
        status: 'pass',
        feedback: 'Satisfied.',
      });
    } else if (rule.soft) {
      reviewCount++;
      results.push({
        id: rule.id,
        label: rule.label,
        status: 'review',
        feedback: rule.feedback,
      });
    } else {
      hardFailCount++;
      results.push({
        id: rule.id,
        label: rule.label,
        status: 'fail',
        feedback: rule.feedback,
      });
    }
  }

  const totalCount = question.rules.length || 1;
  const scoreRatio = (passedCount + reviewCount * 0.5) / totalCount;
  const syntaxWarning = question.checkSyntaxBalance !== false ? checkBalancedDelimiters(trimmed) : undefined;

  let verdict: Verdict;
  let headline: EvaluationResult['headline'];
  let summary: string;

  if (hardFailCount === 0 && reviewCount === 0) {
    if (syntaxWarning) {
      verdict = 'review';
      headline = 'Review This Part.';
      summary = 'All required concepts are present, but there is a bracket or brace mismatch to double-check.';
    } else {
      verdict = 'correct';
      headline = 'Correct!';
      summary =
        question.reviewNote ??
        'All structural requirements are satisfied! Different variable names, spacing, or equivalent Java style are accepted.';
    }
  } else if (hardFailCount === 0 && reviewCount > 0) {
    verdict = 'review';
    headline = 'Review This Part.';
    summary =
      'Your core implementation looks good! Double-check the highlighted item(s) below — your approach may still be valid if it meets the prompt.';
  } else if (passedCount > 0 && scoreRatio >= 0.45) {
    verdict = 'partial';
    headline = 'Partially Correct.';
    summary = `You met ${passedCount} of ${totalCount} requirements. Review the missing parts below and try again.`;
  } else {
    verdict = 'incorrect';
    headline = 'Incorrect.';
    summary = `Only ${passedCount} of ${totalCount} key requirements were found. Check the feedback below or use the hint.`;
  }

  return {
    verdict,
    headline,
    summary,
    scoreRatio,
    passedCount,
    totalCount,
    results,
    syntaxWarning,
    isStructuralCheck: true,
  };
}
