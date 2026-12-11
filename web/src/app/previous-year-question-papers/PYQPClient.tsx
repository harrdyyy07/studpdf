'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Container from '@/components/ui/Container';
import StudyGreeting from '@/components/StudyGreeting';
import { pyqpData } from '@/data/pyqpSubjectsData';

const ITEMS_PER_PAGE = 24;

const DEPARTMENTS = [
    { id: 'ALL', label: 'All Branches' },
    { id: 'cse', label: 'CSE' },
    { id: 'bsh', label: '1st Year' },
    { id: 'ece', label: 'ECE' },
    { id: 'eee', label: 'EEE' },
    { id: 'me', label: 'Mechanical' },
    { id: 'cv', label: 'Civil' },
    { id: 'aiml', label: 'AI & ML' },
    { id: 'common', label: 'Common' },
    { id: 'pg', label: 'M.Tech' },
] as const;

const SCHEME_FILTERS = [
    'ALL',
    '2025 Scheme',
    '2022 Scheme',
    '2021 Scheme',
    '2021/2022 Scheme',
    'VTU Scheme',
    'M.Tech / VTU PG Scheme',
] as const;

const PYQPClient = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDept, setSelectedDept] = useState<string>('ALL');
    const [selectedScheme, setSelectedScheme] = useState<string>('ALL');
    const [visibleCount, setVisibleCount] = useState<number>(ITEMS_PER_PAGE);

    const [prevFilters, setPrevFilters] = useState({
        query: '',
        dept: 'ALL',
        scheme: 'ALL',
    });

    if (
        prevFilters.query !== searchQuery ||
        prevFilters.dept !== selectedDept ||
        prevFilters.scheme !== selectedScheme
    ) {
        setPrevFilters({
            query: searchQuery,
            dept: selectedDept,
            scheme: selectedScheme,
        });
        setVisibleCount(ITEMS_PER_PAGE);
    }

    const deptCounts = useMemo(() => {
        const counts: Record<string, number> = { ALL: pyqpData.length };
        for (const item of pyqpData) {
            counts[item.departmentId] = (counts[item.departmentId] || 0) + 1;
        }
        return counts;
    }, []);

    const filteredPapers = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const cleanQuery = query.replace(/[\s\-_]/g, '');

        return pyqpData.filter((item) => {
            if (selectedDept !== 'ALL' && item.departmentId !== selectedDept) {
                return false;
            }
            if (selectedScheme !== 'ALL' && item.scheme !== selectedScheme) {
                return false;
            }
            if (!query) return true;

            const title = item.title.toLowerCase();
            const code = item.courseCode.toLowerCase();
            const cleanCode = code.replace(/[\s\-_]/g, '');
            const dept = item.departmentName.toLowerCase();
            const scheme = item.scheme.toLowerCase();
            const sem = item.semester.toLowerCase();
            const session = item.session.toLowerCase();

            return (
                title.includes(query) ||
                code.includes(query) ||
                cleanCode.includes(cleanQuery) ||
                dept.includes(query) ||
                scheme.includes(query) ||
                sem.includes(query) ||
                session.includes(query)
            );
        });
    }, [searchQuery, selectedDept, selectedScheme]);

    const visiblePapers = filteredPapers.slice(0, visibleCount);
    const hasMore = visibleCount < filteredPapers.length;
    const isFiltering =
        Boolean(searchQuery.trim()) ||
        selectedDept !== 'ALL' ||
        selectedScheme !== 'ALL';

    return (
        <div className="w-full">
            <Container className="pt-6 md:pt-8 pb-20 md:pb-28">
                {/* Breadcrumb Navigation */}
                <div className="mb-6 md:mb-8">
                    <Breadcrumbs
                        items={[
                            {
                                label: 'Previous Year Question Papers',
                                href: '/previous-year-question-papers',
                            },
                        ]}
                    />
                </div>

                {/* Hero Header Section */}
                <header className="mp-scheme-header relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/20 mb-8 sm:mb-10">
                    <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/25 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 text-indigo-300 border border-white/20 mb-4">
                            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                            <span>Official VTU Archive • Subject-Wise &amp; Semester PDFs</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                            VTU Previous Year Question Papers
                        </h1>

                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                            Download direct VTU university exam question papers across all engineering branches, 1st Year (BSH), and M.Tech — covering 2021, 2022, and 2025 schemes.
                        </p>

                        {/* Quick Stats Row */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                            <div className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <div className="text-base sm:text-lg font-black text-white">
                                    {pyqpData.length} Papers
                                </div>
                                <div className="text-xs text-slate-400">Direct PDF Links</div>
                            </div>
                            <div className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <div className="text-base sm:text-lg font-black text-indigo-300">
                                    9 Departments
                                </div>
                                <div className="text-xs text-slate-400">UG, 1st Year &amp; PG</div>
                            </div>
                            <div className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <div className="text-base sm:text-lg font-black text-white">
                                    2021–2026
                                </div>
                                <div className="text-xs text-slate-400">All Schemes</div>
                            </div>
                            <div className="px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <div className="text-base sm:text-lg font-black text-emerald-400">
                                    100% Free
                                </div>
                                <div className="text-xs text-slate-400">Instant Download</div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Search & Filter Control Center */}
                <div className="mp-search-card bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl md:rounded-3xl p-5 sm:p-7 shadow-sm mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                                </svg>
                                <span>Search Question Papers</span>
                            </div>
                            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                Find by Subject, Course Code, or Branch
                            </h2>
                        </div>

                        <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800">
                            <span className="w-2 h-2 rounded-full bg-indigo-500" />
                            <span>
                                {filteredPapers.length} {filteredPapers.length === 1 ? 'paper' : 'papers'} found
                            </span>
                        </div>
                    </div>

                    {/* Search Input */}
                    <div
                        className="mp-search-input-wrap flex items-center gap-3 w-full h-14 px-4 rounded-xl md:rounded-2xl bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:bg-white dark:focus-within:bg-slate-900 focus-within:ring-4 focus-within:ring-indigo-500/15 transition-all mb-5"
                        style={{ display: 'flex', alignItems: 'center', height: '56px', padding: '0 16px' }}
                    >
                        <div className="shrink-0 text-slate-400 dark:text-slate-500 flex items-center justify-center" style={{ flexShrink: 0 }}>
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search subject, course code, or branch (e.g. BCS401, Operating Systems, 2025 Scheme)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoComplete="off"
                            spellCheck="false"
                            className="flex-1 w-full bg-transparent border-0 outline-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 text-sm md:text-base font-medium"
                            style={{
                                border: 'none',
                                outline: 'none',
                                background: 'transparent',
                                flex: 1,
                                minWidth: 0,
                                height: '100%',
                                padding: '0 4px',
                                margin: 0,
                                fontSize: '0.975rem',
                                boxShadow: 'none',
                            }}
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery('')}
                                className="shrink-0 inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold transition-colors cursor-pointer"
                                style={{ flexShrink: 0 }}
                            >
                                <span>✕</span>
                                <span>Clear</span>
                            </button>
                        )}
                    </div>

                    {/* Department Filter Chips */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                                Filter by Department:
                            </span>
                            {isFiltering && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedDept('ALL');
                                        setSelectedScheme('ALL');
                                        setSearchQuery('');
                                    }}
                                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                                >
                                    Reset filters
                                </button>
                            )}
                        </div>
                        <div className="flex items-center flex-wrap gap-2">
                            {DEPARTMENTS.map((dept) => {
                                const isSelected = selectedDept === dept.id;
                                return (
                                    <button
                                        key={dept.id}
                                        type="button"
                                        onClick={() => setSelectedDept(dept.id)}
                                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer select-none border ${
                                            isSelected
                                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/30 scale-[1.02]'
                                                : 'mp-filter-chip-inactive bg-slate-100 hover:bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 border-slate-200/80 dark:border-slate-700'
                                        }`}
                                    >
                                        <span>{dept.label}</span>
                                        <span
                                            className={`mp-chip-count px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                                                isSelected
                                                    ? 'bg-white/25 text-white'
                                                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            {deptCounts[dept.id] ?? 0}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Scheme Filter Chips */}
                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center flex-wrap gap-1.5">
                            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mr-1.5">
                                Scheme:
                            </span>
                            {SCHEME_FILTERS.map((scheme) => (
                                <button
                                    key={scheme}
                                    type="button"
                                    onClick={() => setSelectedScheme(scheme)}
                                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer border ${
                                        selectedScheme === scheme
                                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                            : 'bg-slate-50 hover:bg-slate-200/70 text-slate-600 dark:bg-slate-800/80 dark:hover:bg-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                                    }`}
                                >
                                    {scheme === 'ALL' ? 'All Schemes' : scheme}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <StudyGreeting className="mb-5" />

                {/* Question Papers Grid */}
                <section aria-label="Previous Year Question Papers">
                    {visiblePapers.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                                {visiblePapers.map((paper) => (
                                    <div
                                        key={paper.id}
                                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-indigo-400 dark:hover:border-indigo-500 transition-all flex flex-col justify-between gap-4"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between gap-2 mb-2.5">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/70 truncate max-w-[60%]">
                                                    {paper.courseCode}
                                                </span>
                                                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 shrink-0">
                                                    {paper.fileSize}
                                                </span>
                                            </div>

                                            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug mb-2">
                                                {paper.title}
                                            </h3>

                                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                                    {paper.scheme}
                                                </span>
                                                {paper.semester && paper.semester !== 'General' && (
                                                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                                        {paper.semester}
                                                    </span>
                                                )}
                                                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                                    {paper.session}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                                            <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 truncate">
                                                {paper.departmentName}
                                            </span>
                                            <a
                                                href={paper.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm"
                                            >
                                                <span>Open PDF</span>
                                                <svg
                                                    className="w-3.5 h-3.5"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                    <polyline points="7 10 12 15 17 10" />
                                                    <line x1="12" y1="15" x2="12" y2="3" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {hasMore && (
                                <div className="flex justify-center mb-12">
                                    <button
                                        type="button"
                                        onClick={() => setVisibleCount((c) => c + ITEMS_PER_PAGE)}
                                        className="px-6 py-3 rounded-xl text-sm font-bold bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white shadow-md transition-all cursor-pointer"
                                    >
                                        Load More ({filteredPapers.length - visibleCount} remaining)
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="pyqp-branch-card p-10 text-center">
                            <div className="text-3xl mb-3">🔍</div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                                No matching question papers
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                                Try clearing your search or selecting &ldquo;All Branches&rdquo;.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedDept('ALL');
                                    setSelectedScheme('ALL');
                                }}
                                className="inline-flex items-center px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
                            >
                                Reset All Filters
                            </button>
                        </div>
                    )}
                </section>

                {/* Cross-Link Banner to Model Question Papers */}
                <aside className="pyqp-cta-banner">
                    <div>
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1">
                            More Exam Resources
                        </span>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                            Looking for Model Question Papers?
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                            Browse subject-by-subject official VTU Model Question Papers for 2022 and 2025 schemes.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <Link
                            href="/model-papers/2022-scheme"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors"
                        >
                            <span>2022 Scheme</span>
                        </Link>
                        <Link
                            href="/model-papers/2025-scheme"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
                        >
                            <span>2025 Scheme</span>
                        </Link>
                    </div>
                </aside>
            </Container>
        </div>
    );
};

export default PYQPClient;
