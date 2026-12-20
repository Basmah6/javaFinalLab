import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  label?: string;
}

const JAVA_KEYWORDS = new Set([
  'public', 'private', 'protected', 'class', 'interface', 'extends', 'implements',
  'static', 'final', 'void', 'return', 'new', 'this', 'super', 'if', 'else',
  'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch',
  'finally', 'throw', 'throws', 'import', 'package', 'instanceof', 'synchronized',
  'var', 'int', 'double', 'float', 'long', 'boolean', 'char', 'byte', 'short',
  'true', 'false', 'null',
]);

export function renderHighlightedJavaLine(line: string, lineIndex: number): React.ReactNode {
  const tokens = line.match(
    /(\/\/.*|"(?:\\.|[^"\\])*"|@[A-Za-z_]\w*|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?L?\b|[^\s])/g
  );
  if (!tokens) return <span>&nbsp;</span>;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  tokens.forEach((tok, idx) => {
    const pos = line.indexOf(tok, cursor);
    if (pos > cursor) {
      nodes.push(line.slice(cursor, pos));
    }
    cursor = pos + tok.length;

    let cls = 'text-ink';
    if (tok.startsWith('//')) {
      cls = 'text-[#737C96] italic';
    } else if (tok.startsWith('"')) {
      cls = 'text-[#1F7A4C]';
    } else if (tok.startsWith('@')) {
      cls = 'text-[#8B5CF6]';
    } else if (JAVA_KEYWORDS.has(tok)) {
      cls = 'text-[#4F46E5] font-medium';
    } else if (/^\d/.test(tok)) {
      cls = 'text-[#B45309]';
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(tok)) {
      cls = 'text-[#1D6B87]';
    }

    nodes.push(
      <span key={`${lineIndex}-${idx}`} className={cls}>
        {tok}
      </span>
    );
  });

  if (cursor < line.length) {
    nodes.push(line.slice(cursor));
  }
  return nodes;
}

export const InlineJavaCode: React.FC<{ code: string }> = ({ code }) => {
  const lines = code.replace(/\n$/, '').split('\n');
  return (
    <pre className="overflow-x-auto text-[12.5px] sm:text-[13px] leading-[1.6] font-mono text-ink whitespace-pre">
      <code>
        {lines.map((line, i) => (
          <div key={i}>{renderHighlightedJavaLine(line, i)}</div>
        ))}
      </code>
    </pre>
  );
};

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in some iframe policies
    }
  };

  const lines = code.replace(/\n$/, '').split('\n');

  return (
    <div className="rounded-xl bg-code-bg border border-line-strong/80 overflow-hidden shadow-[0_1px_2px_rgba(30,41,59,0.03)]">
      {label && (
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-line bg-surface-muted/85">
          <span className="text-xs font-medium text-ink-secondary">{label}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-correct" />
                <span className="text-correct">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3.5 text-[13px] leading-[1.68] font-mono text-ink">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="table-row">
              <span className="table-cell select-none pr-4 text-right text-[11px] text-ink-muted/70 tabular-nums">
                {i + 1}
              </span>
              <span className="table-cell whitespace-pre">
                {renderHighlightedJavaLine(line, i)}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};
