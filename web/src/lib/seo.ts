import type { Metadata } from 'next';

export const SITE_URL = 'https://vtuwise.in';

interface MetadataOptions {
    title: string;
    description: string;
    path: string;
    keywords?: string[];
    type?: 'website' | 'article';
}

/**
 * Builds consistent SEO metadata with canonical URL, OpenGraph, Twitter, and robots directives.
 */
export function buildMetadata({
    title,
    description,
    path,
    keywords,
    type = 'website',
}: MetadataOptions): Metadata {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const fullUrl = `${SITE_URL}${normalizedPath === '/' ? '' : normalizedPath}`;

    return {
        title,
        description,
        ...(keywords && keywords.length > 0 ? { keywords } : {}),
        alternates: {
            canonical: normalizedPath,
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
            title,
            description,
            url: fullUrl,
            siteName: 'VTUwise',
            locale: 'en_IN',
            type,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
        },
    };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
        })),
    };
}

export function buildCollectionPageJsonLd({
    name,
    description,
    path,
}: {
    name: string;
    description: string;
    path: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name,
        description,
        url: `${SITE_URL}${path === '/' ? '' : path}`,
        isPartOf: {
            '@type': 'WebSite',
            name: 'VTUwise',
            url: SITE_URL,
        },
    };
}

export function buildWebAppJsonLd({
    name,
    description,
    path,
    applicationCategory = 'EducationalApplication',
}: {
    name: string;
    description: string;
    path: string;
    applicationCategory?: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name,
        description,
        url: `${SITE_URL}${path}`,
        applicationCategory,
        operatingSystem: 'All',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'INR',
        },
        publisher: {
            '@type': 'Organization',
            name: 'VTUwise',
            url: SITE_URL,
        },
    };
}

export function buildLearningResourceJsonLd({
    name,
    description,
    path,
    courseCode,
    educationalLevel,
}: {
    name: string;
    description: string;
    path: string;
    courseCode?: string;
    educationalLevel?: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        name,
        description,
        url: `${SITE_URL}${path}`,
        learningResourceType: 'Lecture Notes & Question Papers',
        ...(courseCode ? { identifier: courseCode } : {}),
        ...(educationalLevel ? { educationalLevel } : {}),
        inLanguage: 'en',
        isAccessibleForFree: true,
        provider: {
            '@type': 'Organization',
            name: 'VTUwise',
            url: SITE_URL,
        },
    };
}

export function buildBlogPostingJsonLd({
    title,
    description,
    path,
    datePublished,
    author,
}: {
    title: string;
    description: string;
    path: string;
    datePublished: string;
    author: string;
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description,
        url: `${SITE_URL}${path}`,
        datePublished,
        author: {
            '@type': 'Person',
            name: author,
        },
        publisher: {
            '@type': 'Organization',
            name: 'VTUwise',
            url: SITE_URL,
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${SITE_URL}${path}`,
        },
    };
}
