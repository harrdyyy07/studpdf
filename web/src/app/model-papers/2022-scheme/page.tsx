import React from 'react';
import { Metadata } from 'next';
import ModelPapers2022Client from './ModelPapers2022Client';
import {
    buildMetadata,
    buildCollectionPageJsonLd,
    buildBreadcrumbJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: '2022 Scheme Model Question Papers | VTUwise',
    description:
        'Download official VTU 2022 Scheme Model Question Papers for all branches (CSE, ECE, MECH, CIVIL, AIML, etc.) from 1st to 8th semesters. Direct PDF links with multiple sets.',
    path: '/model-papers/2022-scheme',
    keywords: [
        'VTU 2022 scheme model question papers',
        'VTU model papers PDF download',
        'VTU 3rd sem model paper',
        'VTU 4th sem model paper',
        'VTU 5th sem model paper',
        'VTU 6th sem model paper',
    ],
});

const jsonLd = [
    buildCollectionPageJsonLd({
        name: 'VTU 2022 Scheme Model Question Papers',
        description:
            'Official VTU 2022 Scheme Model Question Papers for all engineering branches from 1st to 8th semester.',
        path: '/model-papers/2022-scheme',
    }),
    buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Model Question Papers', path: '/model-papers' },
        { name: '2022 Scheme', path: '/model-papers/2022-scheme' },
    ]),
];

export default function ModelPapers2022Page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ModelPapers2022Client />
        </>
    );
}
