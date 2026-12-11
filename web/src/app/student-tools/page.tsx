import React from 'react';
import { Metadata } from 'next';
import StudentToolsDashboard from './StudentToolsDashboard';
import {
    buildMetadata,
    buildCollectionPageJsonLd,
    buildBreadcrumbJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'Student Tools Hub | VTUwise',
    description:
        'Explore sleek, high-productivity engineering student tools including CGPA/SGPA calculators, ATS-optimized Resume Builder, Code Practice playground, and Quiz Arena.',
    path: '/student-tools',
    keywords: [
        'VTU student tools',
        'VTU resume builder',
        'placement aptitude test',
        'engineering code practice',
        'VTUwise tools',
    ],
});

const jsonLd = [
    buildCollectionPageJsonLd({
        name: 'VTUwise Student Tools Hub',
        description:
            'Engineering student productivity tools including Resume Builder, Placement Aptitude Test, Code Practice, Quiz Arena, and Typing Test.',
        path: '/student-tools',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Student Tools', path: '/student-tools' },
    ]),
];

export default function StudentToolsPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <StudentToolsDashboard />
        </>
    );
}
