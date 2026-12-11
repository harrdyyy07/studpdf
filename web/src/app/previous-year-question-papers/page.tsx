import React from 'react';
import { Metadata } from 'next';
import PYQPClient from './PYQPClient';

export const metadata: Metadata = {
    title: 'VTU Previous Year Question Papers (2021, 2022 & 2025 Schemes) | VTUwise',
    description:
        'Download free VTU previous year question papers (PYQPs) PDFs subject-wise for CSE, ECE, EEE, Mechanical, Civil, AI & ML, 1st Year, and M.Tech across 2021, 2022, and 2025 schemes.',
    keywords: [
        'VTU previous year question papers',
        'VTU PYQP PDF',
        'VTU question papers download',
        'VTU 2025 scheme question papers',
        'VTU 2022 scheme question papers',
        'VTU 2021 scheme question papers',
        'VTU CSE question papers',
        'VTU ECE question papers',
        'VTU 1st year question papers',
        'VTUwise PYQPs',
    ],
    alternates: {
        canonical: '/previous-year-question-papers',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
        },
    },
    openGraph: {
        title: 'VTU Previous Year Question Papers (PYQPs) | VTUwise',
        description:
            'Free subject-wise VTU previous year question papers PDFs for all engineering branches, 1st Year, and M.Tech across 2021, 2022, and 2025 schemes.',
        url: 'https://vtuwise.in/previous-year-question-papers',
        siteName: 'VTUwise',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'VTU Previous Year Question Papers (PYQPs) | VTUwise',
        description:
            'Download subject-wise VTU previous year question papers PDFs for all branches and schemes.',
    },
};

const jsonLd = [
    {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'VTU Previous Year Question Papers (PYQPs)',
        description:
            'Subject-wise and semester-wise VTU previous year question paper PDFs for CSE, ECE, EEE, Mechanical, Civil, AI & ML, 1st Year, and M.Tech.',
        url: 'https://vtuwise.in/previous-year-question-papers',
        isPartOf: {
            '@type': 'WebSite',
            name: 'VTUwise',
            url: 'https://vtuwise.in',
        },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://vtuwise.in',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Previous Year Question Papers',
                item: 'https://vtuwise.in/previous-year-question-papers',
            },
        ],
    },
];

export default function PYQPPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <PYQPClient />
        </>
    );
}
