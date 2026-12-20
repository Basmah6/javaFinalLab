import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders inline Java code references (`...`) as clean HTML <code> badges
 * and strips any raw Markdown markers (never renders literal backticks or uses dangerouslySetInnerHTML).
 */
export function renderRichInline(text: string, keyPrefix = 'rt'): React.ReactNode[] {
  if (!text) return [];
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  const nodes: React.ReactNode[] = [];

  parts.forEach((part, idx) => {
    if (!part) return;

    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      const codeContent = part.slice(1, -1);
      nodes.push(
        <code key={`${keyPrefix}-${idx}`} className="inline-code">
          {codeContent}
        </code>
      );
      return;
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      nodes.push(
        <strong key={`${keyPrefix}-${idx}`} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
      return;
    }

    // Defensive strip of any stray unmatched backtick
    const sanitized = part.replace(/`/g, '');
    if (sanitized) {
      nodes.push(<React.Fragment key={`${keyPrefix}-${idx}`}>{sanitized}</React.Fragment>);
    }
  });

  return nodes;
}

export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  return <span className={className}>{renderRichInline(text)}</span>;
};

interface RichPromptProps {
  text: string;
  className?: string;
}

type PromptBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: { marker: string; text: string }[] };

function parsePromptBlocks(text: string): PromptBlock[] {
  const lines = text.split('\n');
  const blocks: PromptBlock[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const bulletMatch = line.match(/^[-•*]\s+(.*)$/);
    if (bulletMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ul') {
        last.items.push(bulletMatch[1]);
      } else {
        blocks.push({ type: 'ul', items: [bulletMatch[1]] });
      }
      continue;
    }

    const orderedMatch = line.match(/^(\d+[.)])\s+(.*)$/);
    if (orderedMatch) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ol') {
        last.items.push({ marker: orderedMatch[1], text: orderedMatch[2] });
      } else {
        blocks.push({
          type: 'ol',
          items: [{ marker: orderedMatch[1], text: orderedMatch[2] }],
        });
      }
      continue;
    }

    blocks.push({ type: 'paragraph', text: line });
  }

  return blocks;
}

/**
 * Renders question instructions with polished paragraph spacing,
 * clean bullet/numbered lists, and styled inline Java code badges.
 */
export const RichPrompt: React.FC<RichPromptProps> = ({ text, className = '' }) => {
  const blocks = parsePromptBlocks(text);

  return (
    <div className={`space-y-2.5 text-[15px] leading-[1.7] text-ink-secondary ${className}`}>
      {blocks.map((block, bIdx) => {
        if (block.type === 'paragraph') {
          return (
            <p key={`p-${bIdx}`} className="text-ink-secondary">
              {renderRichInline(block.text, `p-${bIdx}`)}
            </p>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={`ul-${bIdx}`} className="space-y-1.5 pl-1">
              {block.items.map((item, iIdx) => (
                <li key={`ul-${bIdx}-${iIdx}`} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.68em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/55"
                  />
                  <span className="min-w-0 flex-1">
                    {renderRichInline(item, `ul-${bIdx}-${iIdx}`)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <ol key={`ol-${bIdx}`} className="space-y-1.5 pl-1">
            {block.items.map((item, iIdx) => (
              <li key={`ol-${bIdx}-${iIdx}`} className="flex items-start gap-2.5">
                <span className="mt-0.5 min-w-[1.25rem] shrink-0 text-[13px] font-semibold text-accent-ink tabular-nums">
                  {item.marker}
                </span>
                <span className="min-w-0 flex-1">
                  {renderRichInline(item.text, `ol-${bIdx}-${iIdx}`)}
                </span>
              </li>
            ))}
          </ol>
        );
      })}
    </div>
  );
};
