'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

const SearchOverlay = dynamic(() => import('./SearchOverlay'), { ssr: false });

const Navbar = () => {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileCalcOpen, setIsMobileCalcOpen] = useState(false);
    const [isMobileToolsOpen, setIsMobileToolsOpen] = useState(false);
    const [isMobileLegalOpen, setIsMobileLegalOpen] = useState(false);
    const [theme, setTheme] = useState('light');
    const [showTopBar, setShowTopBar] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        
        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        const hideTopBar = sessionStorage.getItem('hideTopBar') === 'true';
        setShowTopBar(!hideTopBar);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle body scroll locking when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', newTheme);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeTopBar = () => {
        setShowTopBar(false);
        document.documentElement.setAttribute('data-hide-topbar', 'true');
        sessionStorage.setItem('hideTopBar', 'true');
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            {showTopBar && (
                <div className="top-bar" id="announcement-bar">
                    <span style={{ fontWeight: 600, letterSpacing: '0.5px' }}>
                        📄 VTU Model Question Papers (2022 &amp; 2025 Scheme) Available — <Link href="/model-papers" style={{ color: '#fef08a', textDecoration: 'underline', fontWeight: 800, marginLeft: '4px' }}>Explore Now ➔</Link>
                    </span>
                    <button className="top-bar-close" onClick={closeTopBar} aria-label="Close Announcement">&times;</button>
                </div>
            )}
            
            <div className="nav-content">
                <button 
                    className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} 
                    aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                    onClick={toggleMenu}
                >
                    {isMenuOpen ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                            <line x1="4" y1="6" x2="20" y2="6" />
                            <line x1="4" y1="12" x2="20" y2="12" />
                            <line x1="4" y1="18" x2="20" y2="18" />
                        </svg>
                    )}
                </button>
                
                <Link href="/" className="logo"><span className="logo-vtu">VTU</span><span> wise.</span></Link>
                
                <div className={`nav-drawer-wrapper ${isMenuOpen ? 'active' : ''}`}>
                    <div className="mobile-drawer-header">
                        <Link href="/" className="logo" onClick={() => setIsMenuOpen(false)}>
                            <span className="logo-vtu">VTU</span><span> wise.</span>
                        </Link>
                        <button className="drawer-close" onClick={toggleMenu} aria-label="Close Menu">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>

                    <ul className="nav-links">
                        <li><Link href="/" className={pathname === '/' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Home</Link></li>
                        <li><Link href="/model-papers" className={pathname?.startsWith('/model-papers') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Model Papers</Link></li>
                        <li><Link href="/previous-year-question-papers" className={pathname?.startsWith('/previous-year-question-papers') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>PYQPs</Link></li>
                        <li><Link href="/blog" className={pathname?.startsWith('/blog') ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Blog</Link></li>
                        
                        <li className={`dropdown ${isMobileCalcOpen ? 'mobile-open' : ''}`}>
                            <span
                                role="button"
                                tabIndex={0}
                                aria-expanded={isMobileCalcOpen}
                                className={`dropdown-toggle ${pathname?.startsWith('/sgpa') || pathname?.startsWith('/cgpa') ? 'active' : ''}`}
                                onClick={() => setIsMobileCalcOpen(!isMobileCalcOpen)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setIsMobileCalcOpen(!isMobileCalcOpen);
                                    }
                                }}
                            >
                                Calculator
                                <svg className="dropdown-chevron" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </span>
                            <div className="dropdown-menu">
                                <Link href="/sgpa-calculator" onClick={() => setIsMenuOpen(false)}>SGPA Calculator</Link>
                                <Link href="/cgpa-calculator" onClick={() => setIsMenuOpen(false)}>CGPA Calculator</Link>
                                <Link href="/student-tools/vtu-results" onClick={() => setIsMenuOpen(false)}>VTU Results</Link>
                            </div>
                        </li>

                        <li className={`dropdown ${isMobileToolsOpen ? 'mobile-open' : ''}`}>
                            <span
                                role="button"
                                tabIndex={0}
                                aria-expanded={isMobileToolsOpen}
                                className={`dropdown-toggle ${pathname?.startsWith('/student-tools') && !pathname?.includes('vtu-results') ? 'active' : ''}`}
                                onClick={() => setIsMobileToolsOpen(!isMobileToolsOpen)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setIsMobileToolsOpen(!isMobileToolsOpen);
                                    }
                                }}
                            >
                                Tools
                                <svg className="dropdown-chevron" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </span>
                            <div className="dropdown-menu">
                                <Link href="/student-tools" onClick={() => setIsMenuOpen(false)}>All Tools</Link>
                                <Link href="/model-papers" onClick={() => setIsMenuOpen(false)}>Model Papers</Link>
                                <Link href="/previous-year-question-papers" onClick={() => setIsMenuOpen(false)}>Previous Year Papers</Link>
                                <Link href="/student-tools/resume-builder" onClick={() => setIsMenuOpen(false)}>Resume Builder</Link>
                                <Link href="/student-tools/code-practice" onClick={() => setIsMenuOpen(false)}>Code Practice</Link>
                                <Link href="/student-tools/quiz" onClick={() => setIsMenuOpen(false)}>Quiz Arena</Link>
                                <Link href="/student-tools/typing-test" onClick={() => setIsMenuOpen(false)}>Typing Test</Link>
                            </div>
                        </li>
                        
                        <li><Link href="/student-tools/vtu-results" className={pathname === '/student-tools/vtu-results' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Results</Link></li>
                        <li><a href="https://vtu.ac.in/en/category/examination/" target="_blank" rel="noopener noreferrer">Academics</a></li>
                        <li className={`dropdown ${isMobileLegalOpen ? 'mobile-open' : ''}`}>
                            <span
                                role="button"
                                tabIndex={0}
                                aria-expanded={isMobileLegalOpen}
                                className={`dropdown-toggle ${pathname?.startsWith('/legal') ? 'active' : ''}`}
                                onClick={() => setIsMobileLegalOpen(!isMobileLegalOpen)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setIsMobileLegalOpen(!isMobileLegalOpen);
                                    }
                                }}
                            >
                                Legal
                                <svg className="dropdown-chevron" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </span>
                            <div className="dropdown-menu">
                                <Link href="/legal/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
                                <Link href="/legal/privacy" onClick={() => setIsMenuOpen(false)}>Privacy Policy</Link>
                                <Link href="/legal/terms" onClick={() => setIsMenuOpen(false)}>Terms &amp; Conditions</Link>
                                <Link href="/legal/disclaimer" onClick={() => setIsMenuOpen(false)}>Disclaimer</Link>
                                <Link href="/legal/faqs" onClick={() => setIsMenuOpen(false)}>FAQs</Link>
                                <Link href="/support" onClick={() => setIsMenuOpen(false)}>Support Us</Link>
                                <Link href="/legal/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
                            </div>
                        </li>
                    </ul>

                    <div className="mobile-drawer-footer">
                        <Link
                            href="/upload"
                            className={`btn-upload-header btn-upload-mobile ${pathname === '/upload' ? 'active' : ''}`}
                            aria-current={pathname === '/upload' ? 'page' : undefined}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m14-7-5-5-5 5m5-5v12"/></svg>
                            Upload
                        </Link>
                        <div className="mobile-theme-row">
                            <div className="mobile-theme-info">
                                <span className="mobile-theme-title">Theme</span>
                                <span className="mobile-theme-state">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                            </div>
                            <button className="theme-icon-btn" aria-label="Toggle Theme" onClick={toggleTheme}>
                                {theme === 'dark' ? (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="5"></circle>
                                        <line x1="12" y1="1" x2="12" y2="3"></line>
                                        <line x1="12" y1="21" x2="12" y2="23"></line>
                                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                        <line x1="1" y1="12" x2="3" y2="12"></line>
                                        <line x1="21" y1="12" x2="23" y2="12"></line>
                                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                                    </svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="nav-actions">
                    <button className="nav-search-btn" aria-label="Search" onClick={() => setIsSearchOpen(true)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </button>

                    <button className="theme-icon-btn" aria-label="Toggle Theme" onClick={toggleTheme}>
                        {theme === 'dark' ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="5"></circle>
                                <line x1="12" y1="1" x2="12" y2="3"></line>
                                <line x1="12" y1="21" x2="12" y2="23"></line>
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                <line x1="1" y1="12" x2="3" y2="12"></line>
                                <line x1="21" y1="12" x2="23" y2="12"></line>
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                            </svg>
                        )}
                    </button>

                    <Link
                        href="/upload"
                        className={`btn-upload-header ${pathname === '/upload' ? 'active' : ''}`}
                        aria-current={pathname === '/upload' ? 'page' : undefined}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m14-7-5-5-5 5m5-5v12"/></svg>
                        Upload
                    </Link>
                </div>
            </div>
            {isMenuOpen && <div className="mobile-overlay active" onClick={toggleMenu}></div>}
            {isSearchOpen && <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />}
        </nav>
    );
};

export default Navbar;
