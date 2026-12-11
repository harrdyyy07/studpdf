import React from 'react';
import { Metadata } from 'next';
import ModelPapers2025Client from './ModelPapers2025Client';
import {
    buildMetadata,
    buildCollectionPageJsonLd,
    buildBreadcrumbJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: '2025 Scheme Model Question Papers | VTUwise',
    description:
        'Download official VTU 2025 Scheme Model Question Papers for 1st & 2nd Semester B.E./B.Tech. Direct PDF links for Mathematics, Physics, Chemistry, C, and Python.',
    path: '/model-papers/2025-scheme',
    keywords: [
        'VTU 2025 scheme model question papers',
        'VTU 1st year model papers 2025',
        'VTU 1BMATC101 model paper',
        'VTU 1BPHYS102 model paper',
        'VTU 2025 CBCS question papers',
    ],
});

const jsonLd = [
    buildCollectionPageJsonLd({
        name: 'VTU 2025 Scheme Model Question Papers',
        description:
            'Official VTU 2025 Scheme Model Question Papers for 1st and 2nd Semester B.E./B.Tech courses.',
        path: '/model-papers/2025-scheme',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Model Question Papers', path: '/model-papers' },
        { name: '2025 Scheme', path: '/model-papers/2025-scheme' },
    ]),
];

export default function ModelPapers2025Page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ModelPapers2025Client />
        </>
    );
}
