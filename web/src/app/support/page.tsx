import React from 'react';
import { Metadata } from 'next';
import SupportClient from './SupportClient';
import { buildMetadata, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
    title: 'Support Us | VTUwise',
    description:
        'Support VTUwise by donating. Help us maintain servers, keep the platform free, and continue providing premium engineering resources for VTU students.',
    path: '/support',
    keywords: [
        'support VTUwise',
        'donate VTUwise',
        'VTU notes donation',
        'support student initiative',
    ],
});

const jsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Support Us', path: '/support' },
]);

export default function SupportPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SupportClient />
        </>
    );
}
