import React from 'react';
import { Metadata } from 'next';
import CodePracticeClient from './CodePracticeClient';
import { buildMetadata, buildWebAppJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'Code Practice | VTUwise',
    description:
        'Solve engineering coding challenges directly in your browser. Write code, execute test suites, and prepare for interviews.',
    path: '/student-tools/code-practice',
});

const jsonLd = [
    buildWebAppJsonLd({
        name: 'VTUwise Code Practice',
        description:
            'Browser-based coding practice playground with test suites for engineering interview prep.',
        path: '/student-tools/code-practice',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Student Tools', path: '/student-tools' },
        { name: 'Code Practice', path: '/student-tools/code-practice' },
    ]),
];

export default function CodePracticePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <CodePracticeClient />
        </>
    );
}
