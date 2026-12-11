import type { Metadata } from 'next';
import TypingTestClient from './TypingTestClient';
import { buildMetadata, buildWebAppJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'Typing Speed Test | VTUwise',
    description:
        'Test your typing speed and accuracy online. Type engineering quotes, code comments, and technical texts. Track your real-time WPM scores!',
    path: '/student-tools/typing-test',
});

const jsonLd = [
    buildWebAppJsonLd({
        name: 'VTUwise Typing Speed Test',
        description:
            'Online typing speed and accuracy test for engineering students.',
        path: '/student-tools/typing-test',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Student Tools', path: '/student-tools' },
        { name: 'Typing Speed Test', path: '/student-tools/typing-test' },
    ]),
];

export default function TypingTestPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <TypingTestClient />
        </>
    );
}
