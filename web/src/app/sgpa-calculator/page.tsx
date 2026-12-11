import React from 'react';
import { Metadata } from 'next';
import SGPACalculatorClient from './SGPACalculatorClient';
import {
    buildMetadata,
    buildWebAppJsonLd,
    buildBreadcrumbJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'VTU SGPA Calculator 2022 & 2025 Scheme | VTUwise',
    description:
        'Calculate your VTU SGPA for 2022 scheme and 2025 scheme accurately. Free VTU SGPA calculator for all engineering branches and semesters with grade point analysis.',
    path: '/sgpa-calculator',
    keywords: [
        'VTU SGPA calculator',
        'VTU SGPA calculator 2022 scheme',
        'VTU SGPA calculator 2025 scheme',
        'vtu sgpa cal',
        'vtu sgpa cal for 2022 scheme',
        'vtu sgpa cal for 2025 scheme',
        'vtu sgpa calculator 2022 scheme percentage',
        'VTU grade calculator',
        'VTUwise SGPA calculator',
    ],
});

const jsonLd = [
    buildWebAppJsonLd({
        name: 'VTU SGPA Calculator (2022 & 2025 Scheme)',
        description:
            'Accurate VTU SGPA calculator supporting 2022 and 2025 schemes across all engineering branches and semesters.',
        path: '/sgpa-calculator',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'SGPA Calculator', path: '/sgpa-calculator' },
    ]),
];

export default function SGPACalculatorPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SGPACalculatorClient />
        </>
    );
}
