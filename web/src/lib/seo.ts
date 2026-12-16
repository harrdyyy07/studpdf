import type { Metadata } from 'next';

export const SITE_URL = 'https://vtuwise.in';

interface MetadataOptions {
    title: string;
    description: string;
    path: string;
    keywords?: string[];
    type?: 'website' | 'article';
    noIndex?: boolean;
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
    noIndex = false,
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
        robots: noIndex
            ? {
                index: false,
                follow: true,
            }
            : {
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

export interface SubjectResourceSummary {
    hasResources: boolean;
    hasNotes: boolean;
    hasPapers: boolean;
    hasLabManual: boolean;
    hasTextbook: boolean;
}

/**
 * Summarizes which resource categories exist for a subject so titles, descriptions,
 * and UI copy accurately reflect available PDFs without claiming missing assets.
 */
export function analyzeSubjectResources(modules: Array<{ type?: string }> = []): SubjectResourceSummary {
    let hasNotes = false;
    let hasPapers = false;
    let hasLabManual = false;
    let hasTextbook = false;

    for (const mod of modules) {
        const t = (mod.type || '').toLowerCase();
        if (t.includes('note') || t.includes('handbook') || t.includes('syllabus')) {
            hasNotes = true;
        }
        if (
            t.includes('pyqp') ||
            t.includes('mqp') ||
            t.includes('question') ||
            t.includes('solved') ||
            t.includes('scheme')
        ) {
            hasPapers = true;
        }
        if (t.includes('lab')) {
            hasLabManual = true;
        }
        if (t.includes('textbook')) {
            hasTextbook = true;
        }
    }

    const hasResources = modules.length > 0;
    if (hasResources && !hasNotes && !hasPapers && !hasLabManual && !hasTextbook) {
        hasNotes = true;
    }

    return { hasResources, hasNotes, hasPapers, hasLabManual, hasTextbook };
}

export function buildSubjectDescription({
    subjectName,
    subjectCode,
    branchTitle,
    semOrCycleLabel,
    schemeLabel,
    modules,
}: {
    subjectName: string;
    subjectCode: string;
    branchTitle: string;
    semOrCycleLabel: string;
    schemeLabel: string;
    modules: Array<{ type?: string }>;
}): string {
    const cleanCode = subjectCode.trim();
    const { hasResources } = analyzeSubjectResources(modules);

    if (!hasResources) {
        return `VTU ${schemeLabel} ${branchTitle} ${semOrCycleLabel} syllabus overview and study guide for ${subjectName} (${cleanCode}). Notes, PYQs, and model question papers are being added soon.`;
    }

    return `Download VTU ${schemeLabel} ${branchTitle} ${semOrCycleLabel} module-wise PDF notes, previous year question papers (PYQ), model question papers, and syllabus guide for ${subjectName} (${cleanCode}).`;
}

/**
 * Builds code-first, snippet-safe SEO metadata for subject pages and automatically
 * marks subjects without uploaded resources as noindex to protect domain crawl quality.
 */
export function buildSubjectSeoMetadata({
    subjectName,
    subjectCode,
    branchTitle,
    semOrCycleLabel,
    schemeLabel,
    path,
    modules,
}: {
    subjectName: string;
    subjectCode: string;
    branchTitle: string;
    semOrCycleLabel: string;
    schemeLabel: string;
    path: string;
    modules: Array<{ type?: string }>;
}): Metadata {
    const cleanCode = subjectCode.trim();
    const { hasResources, hasPapers } = analyzeSubjectResources(modules);

    const resourceTag = hasPapers ? 'VTU Notes & PYQs' : 'VTU Notes';
    const title = `${subjectName} (${cleanCode}) ${resourceTag} | VTUwise`;

    const description = buildSubjectDescription({
        subjectName,
        subjectCode: cleanCode,
        branchTitle,
        semOrCycleLabel,
        schemeLabel,
        modules,
    });

    const keywords = [
        cleanCode,
        `${cleanCode} notes`,
        `${cleanCode} vtu notes`,
        `${cleanCode} syllabus`,
        `${subjectName} notes`,
        `${subjectName} ${cleanCode}`,
        `${branchTitle} ${schemeLabel}`,
        'VTU notes',
        ...(hasPapers ? [`${cleanCode} question papers`, `${cleanCode} pyq`] : []),
    ];

    return buildMetadata({
        title,
        description,
        path,
        keywords,
        noIndex: !hasResources,
    });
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
