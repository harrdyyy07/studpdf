import React from 'react';
import { Metadata } from 'next';
import AptitudeClient from './AptitudeClient';
import { buildMetadata, buildWebAppJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'Placement Aptitude Test Tool for Engineering Students | VTUwise',
    description:
        'Practice real company placement aptitude test questions for TCS, Infosys, Accenture, Wipro, Cognizant, and Amazon. Complete mock tests and automatically sync your score to Google Sheets.',
    path: '/student-tools/aptitude-test',
});

const jsonLd = [
    buildWebAppJsonLd({
        name: 'Placement Aptitude Test Tool',
        description:
            'Timed placement aptitude mock tests for TCS, Infosys, Accenture, Wipro, Cognizant, and Amazon.',
        path: '/student-tools/aptitude-test',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Student Tools', path: '/student-tools' },
        { name: 'Aptitude Test', path: '/student-tools/aptitude-test' },
    ]),
];

export default function AptitudePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <AptitudeClient />
        </>
    );
}
