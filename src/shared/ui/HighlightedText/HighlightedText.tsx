import type { ReactNode } from 'react';
import './HighlightedText.css';

type HighlightedTextProps = {
    text: string;
    query?: string;
};

export const HighlightedText = ({ text, query }: HighlightedTextProps) => {
    const term = query?.trim();

    if (!term) {
        return <>{text}</>;
    }

    const lowerText = text.toLowerCase();
    const lowerTerm = term.toLowerCase();
    const parts: ReactNode[] = [];

    let cursor = 0;
    let matchIndex = lowerText.indexOf(lowerTerm);

    while (matchIndex !== -1) {
        if (matchIndex > cursor) {
            parts.push(text.slice(cursor, matchIndex));
        }

        parts.push(
            <mark key={`${matchIndex}-${cursor}`} className="highlighted-text__mark">
                {text.slice(matchIndex, matchIndex + term.length)}
            </mark>,
        );

        cursor = matchIndex + term.length;
        matchIndex = lowerText.indexOf(lowerTerm, cursor);
    }

    if (cursor < text.length) {
        parts.push(text.slice(cursor));
    }

    return <>{parts.length > 0 ? parts : text}</>;
};
