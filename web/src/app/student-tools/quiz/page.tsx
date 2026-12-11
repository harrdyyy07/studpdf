import React from 'react';
import { Metadata } from 'next';
import QuizClient from './QuizClient';
import { buildMetadata, buildWebAppJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'Quiz Arena | VTUwise',
    description:
        'Test your engineering knowledge in our Quiz Arena. Try multiple topics, track your speed with live timers, and analyze explanations.',
    path: '/student-tools/quiz',
});

const jsonLd = [
    buildWebAppJsonLd({
        name: 'VTUwise Quiz Arena',
        description:
            'Timed engineering subject quizzes with instant explanations.',
        path: '/student-tools/quiz',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Student Tools', path: '/student-tools' },
        { name: 'Quiz Arena', path: '/student-tools/quiz' },
    ]),
];

export default function QuizPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <QuizClient />
        </>
    );
}
