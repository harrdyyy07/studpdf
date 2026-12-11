import React from 'react';
import { Metadata } from 'next';
import CGPACalculatorClient from './CGPACalculatorClient';
import {
    buildMetadata,
    buildWebAppJsonLd,
    buildBreadcrumbJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'VTU CGPA Calculator & Percentage Converter | VTUwise',
    description:
        'Calculate your cumulative grade point average (CGPA) and VTU percentage accurately across all semesters for 2021, 2022, and 2025 schemes.',
    path: '/cgpa-calculator',
    keywords: [
        'VTU CGPA calculator',
        'VTU CGPA to percentage calculator',
        'VTU 2022 scheme CGPA calculator',
        'VTUwise CGPA calculator',
    ],
});

const jsonLd = [
    buildWebAppJsonLd({
        name: 'VTU CGPA Calculator',
        description:
            'Calculate your VTU CGPA and equivalent percentage across semesters.',
        path: '/cgpa-calculator',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'CGPA Calculator', path: '/cgpa-calculator' },
    ]),
];

export default function CGPACalculatorPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <CGPACalculatorClient />
        </>
    );
}
