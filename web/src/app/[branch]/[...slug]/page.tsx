import { siteData, Subject, Semester, Cycle, Scheme } from '@/data/notesData';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import BranchCard from '@/components/BranchCard';
import SubjectView from '@/components/SubjectView';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getSemesterBlog, getCycleBlog, getSubjectBlog } from '@/data/subjectBlogsData';
import {
    buildMetadata,
    buildSubjectSeoMetadata,
    buildSubjectDescription,
    buildLearningResourceJsonLd,
    buildBreadcrumbJsonLd,
} from '@/lib/seo';

const subjectColors = [
    'var(--s1-bg)', 'var(--s2-bg)', 'var(--s3-bg)', 'var(--s4-bg)',
    'var(--s5-bg)', 'var(--s6-bg)', 'var(--s7-bg)', 'var(--s8-bg)'
];

export async function generateMetadata({ params }: { params: Promise<{ branch: string, slug: string[] }> }): Promise<Metadata> {
    const { branch, slug } = await params;
    const branchData = siteData[branch];
    if (!branchData) return { title: 'Not Found | VTUwise' };

    const canonical = `/${branch}/${slug.join('/')}`;
    const getSchemeLabel = (semOrSlug: string, code: string) => {
        if (semOrSlug.includes('25') || /^1B/i.test(code.trim())) return '2025 Scheme';
        if (semOrSlug.includes('22') || /^(B|22)/i.test(code.trim())) return '2022 Scheme';
        return 'VTU Scheme';
    };

    // Case 1: Branch/Semester or Branch/Scheme
    if (slug.length === 1) {
        const isNumeric = /^\d+$/.test(slug[0]);
        if (isNumeric) {
            const semNum = parseInt(slug[0]);
            const semester = branchData.semesters?.find((s) => s.sem === semNum);
            const subjects = semester?.subjects || [];
            const blog = getSemesterBlog(branch, branchData.title, semNum, subjects);
            return buildMetadata({
                title: blog.title,
                description: blog.description,
                path: canonical,
            });
        }
        const scheme = branchData.schemes?.find((s) => s.slug === slug[0]);
        if (scheme) {
            const title = `${scheme.name} - ${branch.toUpperCase()} | VTUwise`;
            const description = `Explore VTU resources, notes, and previous year question papers for ${branch.toUpperCase()} - ${scheme.name}.`;
            return buildMetadata({ title, description, path: canonical });
        }
    }

    // Case 2: Branch/Semester/Subject or Branch/Scheme/Cycle
    if (slug.length === 2) {
        const isNumeric = /^\d+$/.test(slug[0]);
        if (isNumeric) {
            const semNum = parseInt(slug[0]);
            const semester = branchData.semesters?.find((s) => s.sem === semNum);
            const subject = semester?.subjects.find((s) => s.slug === slug[1]);
            if (subject) {
                const schemeLabel = getSchemeLabel(slug[0], subject.code);
                return buildSubjectSeoMetadata({
                    subjectName: subject.name,
                    subjectCode: subject.code,
                    branchTitle: branchData.title,
                    semOrCycleLabel: `Semester ${semNum}`,
                    schemeLabel,
                    path: canonical,
                    modules: subject.modules,
                });
            }
        } else {
            const scheme = branchData.schemes?.find((s) => s.slug === slug[0]);
            if (scheme && /^\d+$/.test(slug[1])) {
                const semNum = parseInt(slug[1]);
                const semester = scheme.semesters?.find((s) => s.sem === semNum);
                if (semester) {
                    const blog = getSemesterBlog(branch, branchData.title, semNum, semester.subjects);
                    const title = `${scheme.name} Semester ${semNum} ${branch.toUpperCase()} VTU Notes & Question Papers | VTUwise`;
                    return buildMetadata({
                        title,
                        description: blog.description,
                        path: canonical,
                    });
                }
            }
            const cycle = scheme?.cycles?.find((c) => c.slug === slug[1]);
            if (cycle) {
                const blog = getCycleBlog(branch, branchData.title, scheme?.name || slug[0], cycle.name, cycle.subjects);
                return buildMetadata({
                    title: blog.title,
                    description: blog.description,
                    path: canonical,
                });
            }
        }
    }

    // Case 3: Scheme Subject Detail (Cycle or Semester)
    if (slug.length === 3) {
        const scheme = branchData.schemes?.find((s) => s.slug === slug[0]);
        const isSchemeSem = /^\d+$/.test(slug[1]);
        const subject = isSchemeSem
            ? scheme?.semesters?.find((s) => s.sem === parseInt(slug[1]))?.subjects.find((s) => s.slug === slug[2])
            : scheme?.cycles?.find((c) => c.slug === slug[1])?.subjects.find((s) => s.slug === slug[2]);
        if (subject) {
            const schemeLabel = getSchemeLabel(slug[0], subject.code);
            const cycleObj = !isSchemeSem ? scheme?.cycles?.find((c) => c.slug === slug[1]) : undefined;
            const semOrCycleLabel = isSchemeSem
                ? `Semester ${slug[1]}`
                : (cycleObj?.name || slug[1]);
            return buildSubjectSeoMetadata({
                subjectName: subject.name,
                subjectCode: subject.code,
                branchTitle: branchData.title,
                semOrCycleLabel,
                schemeLabel,
                path: canonical,
                modules: subject.modules,
            });
        }
    }

    return { title: `VTUwise | Engineering Resources` };
}

export default async function DynamicPage({ params }: { params: Promise<{ branch: string, slug: string[] }> }) {
    const { branch, slug } = await params;
    const branchData = siteData[branch];

    if (!branchData) notFound();

    // Case 1: Branch/Semester or Branch/Scheme
    if (slug.length === 1) {
        const isNumeric = /^\d+$/.test(slug[0]);
        if (isNumeric) {
            const semNum = parseInt(slug[0]);
            const semester = branchData.semesters?.find((s) => s.sem === semNum);
            if (!semester) notFound();
            return <SemesterView branch={branch} branchTitle={branchData.title} semester={semester} />;
        }
        const scheme = branchData.schemes?.find((s) => s.slug === slug[0]);
        if (!scheme) notFound();
        return <SchemeView branch={branch} scheme={scheme} />;
    }

    // Case 2: Branch/Semester/Subject or Branch/Scheme/Cycle
    if (slug.length === 2) {
        const isNumeric = /^\d+$/.test(slug[0]);
        if (isNumeric) {
            const semNum = parseInt(slug[0]);
            const semester = branchData.semesters?.find((s) => s.sem === semNum);
            const subjects = semester?.subjects || [];
            const currentIndex = subjects.findIndex((s) => s.slug === slug[1]);
            if (currentIndex === -1) notFound();
            const subject = subjects[currentIndex];

            let prevSubject: Subject | null = null;
            let nextSubject: Subject | null = null;
            if (subjects.length > 1) {
                const prevIndex = (currentIndex - 1 + subjects.length) % subjects.length;
                const nextIndex = (currentIndex + 1) % subjects.length;
                prevSubject = subjects[prevIndex];
                nextSubject = subjects[nextIndex];
            }

            const schemeLabel = /^1B/i.test(subject.code.trim()) ? '2025 Scheme' : '2022 Scheme';
            const subjectJsonLd = [
                ...(subject.modules.length > 0
                    ? [
                        buildLearningResourceJsonLd({
                            name: `${subject.name} (${subject.code.trim()}) VTU Notes`,
                            description: buildSubjectDescription({
                                subjectName: subject.name,
                                subjectCode: subject.code,
                                branchTitle: branchData.title,
                                semOrCycleLabel: `Semester ${semNum}`,
                                schemeLabel,
                                modules: subject.modules,
                            }),
                            path: `/${branch}/${semNum}/${subject.slug}`,
                            courseCode: subject.code.trim(),
                            educationalLevel: `Semester ${semNum}`,
                        }),
                    ]
                    : []),
                buildBreadcrumbJsonLd([
                    { name: 'Home', path: '/' },
                    { name: branch.toUpperCase(), path: `/${branch}` },
                    { name: `Sem ${semNum}`, path: `/${branch}/${semNum}` },
                    { name: subject.name, path: `/${branch}/${semNum}/${subject.slug}` },
                ]),
            ];

            const blog = subject.modules.length > 0
                ? getSubjectBlog(subject.code, subject.name, subject.modules, {
                    credits: subject.credits,
                    branchTitle: branchData.title,
                    schemeLabel,
                })
                : null;

            return (
                <>
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(subjectJsonLd) }}
                    />
                    <SubjectView 
                        branch={branch} 
                        branchTitle={branchData.title} 
                        sem={semNum} 
                        subject={subject}
                        prevSubject={prevSubject}
                        nextSubject={nextSubject}
                        currentIndex={currentIndex}
                        totalSubjects={subjects.length}
                        blog={blog}
                    />
                </>
            );
        } else {
            const scheme = branchData.schemes?.find((s) => s.slug === slug[0]);
            if (scheme && /^\d+$/.test(slug[1])) {
                const semNum = parseInt(slug[1]);
                const semester = scheme.semesters?.find((s) => s.sem === semNum);
                if (!semester) notFound();
                return <SemesterView branch={branch} branchTitle={branchData.title} semester={semester} scheme={scheme} />;
            }
            const cycle = scheme?.cycles?.find((c) => c.slug === slug[1]);
            if (!cycle) notFound();
            return <CycleView branch={branch} branchTitle={branchData.title} scheme={slug[0]} cycle={cycle} />;
        }
    }

    // Case 3: Scheme Subject Detail (Cycle or Semester)
    if (slug.length === 3) {
        const scheme = branchData.schemes?.find((s) => s.slug === slug[0]);
        if (!scheme) notFound();

        if (/^\d+$/.test(slug[1])) {
            const semNum = parseInt(slug[1]);
            const semester = scheme.semesters?.find((s) => s.sem === semNum);
            const subjects = semester?.subjects || [];
            const currentIndex = subjects.findIndex((s) => s.slug === slug[2]);
            if (currentIndex === -1) notFound();
            const subject = subjects[currentIndex];

            let prevSubject: Subject | null = null;
            let nextSubject: Subject | null = null;
            if (subjects.length > 1) {
                const prevIndex = (currentIndex - 1 + subjects.length) % subjects.length;
                const nextIndex = (currentIndex + 1) % subjects.length;
                prevSubject = subjects[prevIndex];
                nextSubject = subjects[nextIndex];
            }

            const subjectJsonLd = [
                ...(subject.modules.length > 0
                    ? [
                        buildLearningResourceJsonLd({
                            name: `${subject.name} (${subject.code.trim()}) ${scheme.name} VTU Notes`,
                            description: buildSubjectDescription({
                                subjectName: subject.name,
                                subjectCode: subject.code,
                                branchTitle: branchData.title,
                                semOrCycleLabel: `Semester ${semNum}`,
                                schemeLabel: scheme.name,
                                modules: subject.modules,
                            }),
                            path: `/${branch}/${scheme.slug}/${semNum}/${subject.slug}`,
                            courseCode: subject.code.trim(),
                            educationalLevel: `${scheme.name} - Semester ${semNum}`,
                        }),
                    ]
                    : []),
                buildBreadcrumbJsonLd([
                    { name: 'Home', path: '/' },
                    { name: branch.toUpperCase(), path: `/${branch}` },
                    { name: scheme.name, path: `/${branch}/${scheme.slug}` },
                    { name: `Sem ${semNum}`, path: `/${branch}/${scheme.slug}/${semNum}` },
                    { name: subject.name, path: `/${branch}/${scheme.slug}/${semNum}/${subject.slug}` },
                ]),
            ];

            const blog = subject.modules.length > 0
                ? getSubjectBlog(subject.code, subject.name, subject.modules, {
                    credits: subject.credits,
                    branchTitle: branchData.title,
                    schemeLabel: scheme.name,
                })
                : null;

            return (
                <>
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(subjectJsonLd) }}
                    />
                    <SubjectView 
                        branch={branch} 
                        branchTitle={branchData.title} 
                        sem={semNum} 
                        schemeSlug={scheme.slug}
                        subject={subject}
                        prevSubject={prevSubject}
                        nextSubject={nextSubject}
                        currentIndex={currentIndex}
                        totalSubjects={subjects.length}
                        blog={blog}
                    />
                </>
            );
        }

        const cycle = scheme.cycles?.find((c) => c.slug === slug[1]);
        const subjects = cycle?.subjects || [];
        const currentIndex = subjects.findIndex((s) => s.slug === slug[2]);
        if (currentIndex === -1) notFound();
        const subject = subjects[currentIndex];

        let prevSubject: Subject | null = null;
        let nextSubject: Subject | null = null;
        if (subjects.length > 1) {
            const prevIndex = (currentIndex - 1 + subjects.length) % subjects.length;
            const nextIndex = (currentIndex + 1) % subjects.length;
            prevSubject = subjects[prevIndex];
            nextSubject = subjects[nextIndex];
        }

        const subjectJsonLd = [
            ...(subject.modules.length > 0
                ? [
                    buildLearningResourceJsonLd({
                        name: `${subject.name} (${subject.code.trim()}) ${scheme.name} VTU Notes`,
                        description: buildSubjectDescription({
                            subjectName: subject.name,
                            subjectCode: subject.code,
                            branchTitle: branchData.title,
                            semOrCycleLabel: cycle?.name || slug[1],
                            schemeLabel: scheme.name,
                            modules: subject.modules,
                        }),
                        path: `/${branch}/${slug[0]}/${slug[1]}/${subject.slug}`,
                        courseCode: subject.code.trim(),
                        educationalLevel: `${scheme.name} - ${cycle?.name || slug[1]}`,
                    }),
                ]
                : []),
            buildBreadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: branch.toUpperCase(), path: `/${branch}` },
                { name: scheme.name, path: `/${branch}/${slug[0]}` },
                { name: cycle?.name || slug[1], path: `/${branch}/${slug[0]}/${slug[1]}` },
                { name: subject.name, path: `/${branch}/${slug[0]}/${slug[1]}/${subject.slug}` },
            ]),
        ];

        const blog = subject.modules.length > 0
            ? getSubjectBlog(subject.code, subject.name, subject.modules, {
                credits: subject.credits,
                branchTitle: branchData.title,
                schemeLabel: scheme.name,
            })
            : null;

        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(subjectJsonLd) }}
                />
                <SubjectView 
                    branch={branch} 
                    branchTitle={branchData.title} 
                    sem={slug[0]} 
                    subject={subject} 
                    cycle={slug[1]}
                    prevSubject={prevSubject}
                    nextSubject={nextSubject}
                    currentIndex={currentIndex}
                    totalSubjects={subjects.length}
                    blog={blog}
                />
            </>
        );
    }

    notFound();
}

function SemesterView({ branch, branchTitle, semester, scheme }: { branch: string, branchTitle: string, semester: Semester, scheme?: Scheme }) {
    const basePath = scheme ? `/${branch}/${scheme.slug}/${semester.sem}` : `/${branch}/${semester.sem}`;
    const breadcrumbs = [
        { label: branch.toUpperCase(), href: `/${branch}` },
        ...(scheme ? [{ label: scheme.name, href: `/${branch}/${scheme.slug}` }] : []),
        { label: `Sem ${semester.sem}`, href: basePath }
    ];

    const matchingNewSchemes = !scheme
        ? siteData[branch]?.schemes?.filter((s) => s.semesters?.some((sem) => sem.sem === semester.sem)) || []
        : [];

    const blog = getSemesterBlog(branch, branchTitle, semester.sem, semester.subjects);

    return (
        <div className="container py-8">
            <Breadcrumbs items={breadcrumbs} />
            <h1 className="section-title text-left border-l-8 border-primary pl-6 mb-8">
                Semester {semester.sem}{' '}
                <span className="opacity-30">/ {branch.toUpperCase()}{scheme ? ` • ${scheme.name}` : ''}</span>
            </h1>

            {matchingNewSchemes.length > 0 && (
                <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/5 px-6 py-4">
                    <div className="text-sm md:text-base font-medium text-text">
                        Looking for <span className="font-bold">{matchingNewSchemes[0].name}</span> Semester {semester.sem} ({branch.toUpperCase()}) notes?
                    </div>
                    <Link
                        href={`/${branch}/${matchingNewSchemes[0].slug}/${semester.sem}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white transition hover:opacity-90"
                    >
                        Switch to {matchingNewSchemes[0].name} →
                    </Link>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {semester.subjects.map((subject, idx) => (
                    <BranchCard 
                        key={subject.code}
                        title={subject.name}
                        slug={`${basePath}/${subject.slug}`}
                        badge={subject.code}
                        bg={subjectColors[idx % subjectColors.length]}
                        thumbText={subject.code}
                    />
                ))}
            </div>

            {blog && (
                <div className="subject-blog-section mt-16 pt-12 border-t border-surface-border">
                    <div className="subject-blog-card">
                        <div className="subject-blog-badge">📚 SEMESTER GUIDE</div>
                        <h2 className="subject-blog-title">{blog.title}</h2>
                        <div className="subject-blog-content" dangerouslySetInnerHTML={{ __html: blog.content }} />
                    </div>

                    {blog.faqs && blog.faqs.length > 0 && (
                        <div className="subject-faq-section mt-16">
                            <h2 className="section-title text-left mb-8">Frequently Asked Questions</h2>
                            <div className="faq-list">
                                {blog.faqs.map((faq, idx) => (
                                    <details key={idx} className="faq-item-details group">
                                        <summary className="faq-question-summary">
                                            <span>{faq.question}</span>
                                            <span className="faq-icon-summary">▼</span>
                                        </summary>
                                        <div className="faq-answer-details">
                                            {faq.answer}
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {blog.faqs && blog.faqs.length > 0 && (
                        <script
                            type="application/ld+json"
                            dangerouslySetInnerHTML={{
                                __html: JSON.stringify({
                                    "@context": "https://schema.org",
                                    "@type": "FAQPage",
                                    "mainEntity": blog.faqs.map(faq => ({
                                        "@type": "Question",
                                        "name": faq.question,
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": faq.answer
                                        }
                                    }))
                                })
                            }}
                        />
                    )}
                </div>
            )}
        </div>
    );
}

function SchemeView({ branch, scheme }: { branch: string, scheme: Scheme }) {
    const breadcrumbs = [
        { label: branch.toUpperCase(), href: `/${branch}` },
        { label: scheme.name, href: `/${branch}/${scheme.slug}` }
    ];

    return (
        <div className="container py-8">
            <Breadcrumbs items={breadcrumbs} />
            <h1 className="section-title text-left border-l-8 border-primary pl-6 mb-12">{scheme.name} <span className="opacity-30">/ {branch.toUpperCase()}</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {scheme.cycles?.map((cycle, idx) => (
                    <BranchCard
                        key={cycle.slug}
                        title={cycle.name}
                        slug={`/${branch}/${scheme.slug}/${cycle.slug}`}
                        badge={`${cycle.subjects.length} Subjects`}
                        bg={subjectColors[idx % subjectColors.length]}
                        thumbText={cycle.name}
                    />
                ))}
                {scheme.semesters?.map((sem, idx) => (
                    <BranchCard
                        key={sem.sem}
                        title={`Semester ${sem.sem}`}
                        slug={`/${branch}/${scheme.slug}/${sem.sem}`}
                        badge={`${sem.subjects.length} Subjects`}
                        bg={subjectColors[idx % subjectColors.length]}
                        thumbText={sem.sem.toString()}
                    />
                ))}
            </div>
        </div>
    );
}

function CycleView({ branch, branchTitle, scheme, cycle }: { branch: string, branchTitle: string, scheme: string, cycle: Cycle }) {
    const breadcrumbs = [
        { label: branch.toUpperCase(), href: `/${branch}` },
        { label: cycle.name, href: `/${branch}/${scheme}/${cycle.slug}` }
    ];

    const blog = getCycleBlog(branch, branchTitle, scheme, cycle.name, cycle.subjects);

    return (
        <div className="container py-8">
            <Breadcrumbs items={breadcrumbs} />
            <h1 className="section-title text-left border-l-8 border-primary pl-6 mb-12">{cycle.name} <span className="opacity-30">/ {scheme.toUpperCase()}</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cycle.subjects.map((subject, idx) => (
                    <BranchCard 
                        key={subject.code}
                        title={subject.name}
                        slug={`/${branch}/${scheme}/${cycle.slug}/${subject.slug}`}
                        badge={subject.code}
                        bg={subjectColors[idx % subjectColors.length]}
                        thumbText={subject.code}
                    />
                ))}
            </div>

            {blog && (
                <div className="subject-blog-section mt-16 pt-12 border-t border-surface-border">
                    <div className="subject-blog-card">
                        <div className="subject-blog-badge">📚 STUDY CYCLE GUIDE</div>
                        <h2 className="subject-blog-title">{blog.title}</h2>
                        <div className="subject-blog-content" dangerouslySetInnerHTML={{ __html: blog.content }} />
                    </div>

                    {blog.faqs && blog.faqs.length > 0 && (
                        <div className="subject-faq-section mt-16">
                            <h2 className="section-title text-left mb-8">Frequently Asked Questions</h2>
                            <div className="faq-list">
                                {blog.faqs.map((faq, idx) => (
                                    <details key={idx} className="faq-item-details group">
                                        <summary className="faq-question-summary">
                                            <span>{faq.question}</span>
                                            <span className="faq-icon-summary">▼</span>
                                        </summary>
                                        <div className="faq-answer-details">
                                            {faq.answer}
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {blog.faqs && blog.faqs.length > 0 && (
                        <script
                            type="application/ld+json"
                            dangerouslySetInnerHTML={{
                                __html: JSON.stringify({
                                    "@context": "https://schema.org",
                                    "@type": "FAQPage",
                                    "mainEntity": blog.faqs.map(faq => ({
                                        "@type": "Question",
                                        "name": faq.question,
                                        "acceptedAnswer": {
                                            "@type": "Answer",
                                            "text": faq.answer
                                        }
                                    }))
                                })
                            }}
                        />
                    )}
                </div>
            )}
        </div>
    );
}


export async function generateStaticParams() {
    // This is complex for catch-all, but we can generate them for known branches
    const params: { branch: string, slug: string[] }[] = [];
    
    Object.keys(siteData).forEach(branch => {
        const data = siteData[branch];
        
        if (data.semesters) {
            data.semesters.forEach(sem => {
                params.push({ branch, slug: [sem.sem.toString()] });
                sem.subjects.forEach(subject => {
                    params.push({ branch, slug: [sem.sem.toString(), subject.slug] });
                });
            });
        }
        
        if (data.schemes) {
            data.schemes.forEach(scheme => {
                params.push({ branch, slug: [scheme.slug] });
                scheme.cycles?.forEach(cycle => {
                    params.push({ branch, slug: [scheme.slug, cycle.slug] });
                    cycle.subjects.forEach(subject => {
                        params.push({ branch, slug: [scheme.slug, cycle.slug, subject.slug] });
                    });
                });
                scheme.semesters?.forEach(sem => {
                    params.push({ branch, slug: [scheme.slug, sem.sem.toString()] });
                    sem.subjects.forEach(subject => {
                        params.push({ branch, slug: [scheme.slug, sem.sem.toString(), subject.slug] });
                    });
                });
            });
        }
    });

    return params;
}
