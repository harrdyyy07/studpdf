'use client';

import React, { useEffect, useState } from 'react';

function getGreetingForHour(hour: number): string {
    if (hour >= 0 && hour < 5) {
        return 'It’s a late-night study session.';
    }
    if (hour >= 5 && hour < 9) {
        return 'Early morning revision?';
    }
    if (hour >= 9 && hour < 12) {
        return 'Good morning — let’s get ahead.';
    }
    if (hour >= 12 && hour < 17) {
        return 'Afternoon study grind.';
    }
    if (hour >= 17 && hour < 21) {
        return 'Evening prep mode.';
    }
    return 'Night owl study session.';
}

interface StudyGreetingProps {
    className?: string;
}

/**
 * Client-only contextual greeting.
 * Reserves vertical space during SSR to prevent CLS while keeping greeting
 * text out of the initial HTML (and uses `data-nosnippet` so search engines
 * do not index or surface it in search snippets).
 */
export default function StudyGreeting({ className = '' }: StudyGreetingProps) {
    const [greeting, setGreeting] = useState<string | null>(null);

    useEffect(() => {
        setGreeting(getGreetingForHour(new Date().getHours()));
    }, []);

    return (
        <div
            data-nosnippet=""
            aria-hidden={!greeting}
            className={`flex items-center gap-2.5 sm:gap-3 min-h-[1.75rem] sm:min-h-[2.0625rem] select-none ${className}`}
        >
            {greeting ? (
                <>
                    <svg
                        className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-indigo-600 dark:text-indigo-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                            fill="currentColor"
                            fillOpacity="0.16"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinejoin="round"
                        />
                        <circle cx="19" cy="5" r="1.4" fill="currentColor" />
                    </svg>
                    <p
                        className="text-[1.125rem] sm:text-2xl font-normal tracking-[-0.015em] text-slate-800 dark:text-slate-100 leading-[1.35] whitespace-nowrap truncate"
                        style={{ fontFamily: 'var(--font-newsreader), Georgia, serif' }}
                    >
                        {greeting}
                    </p>
                </>
            ) : null}
        </div>
    );
}
