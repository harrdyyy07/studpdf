import React from 'react';
import { Metadata } from 'next';
import ResumeBuilderClient from './ResumeBuilderClient';
import { buildMetadata, buildWebAppJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'ATS Resume Builder | VTUwise',
    description:
        'Build a professional, single-page, ATS-friendly technical resume. Fill out forms, check live previews, and export cleanly to PDF.',
    path: '/student-tools/resume-builder',
});

const jsonLd = [
    buildWebAppJsonLd({
        name: 'VTUwise ATS Resume Builder',
        description:
            'Create an ATS-friendly single-page engineering resume with live preview and PDF export.',
        path: '/student-tools/resume-builder',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Student Tools', path: '/student-tools' },
        { name: 'Resume Builder', path: '/student-tools/resume-builder' },
    ]),
];

export default function ResumeBuilderPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ResumeBuilderClient />
        </>
    );
}
