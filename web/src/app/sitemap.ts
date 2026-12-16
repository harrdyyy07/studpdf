import { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { siteData } from '@/data/notesData';
import { blogPosts } from '@/data/blogData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vtuwise.in';
  const defaultLastMod = new Date('2026-12-16T00:00:00Z');
  const parseDate = (dateStr: string) => {
    const parsed = new Date(dateStr);
    return Number.isNaN(parsed.getTime()) ? defaultLastMod : parsed;
  };

  const urls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: defaultLastMod,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    // Main Tools & Calculators
    {
      url: `${baseUrl}/student-tools`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/student-tools/vtu-results`,
      lastModified: defaultLastMod,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cgpa-calculator`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sgpa-calculator`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/previous-year-question-papers`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/model-papers`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/model-papers/2022-scheme`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/model-papers/2025-scheme`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/student-tools/aptitude-test`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/student-tools/code-practice`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/student-tools/quiz`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/student-tools/resume-builder`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/student-tools/typing-test`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // Community & Service
    {
      url: `${baseUrl}/upload`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Legal & Policy
    {
      url: `${baseUrl}/legal/privacy`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/legal/terms`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/legal/disclaimer`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/legal/about`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/legal/contact`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/legal/faqs`,
      lastModified: defaultLastMod,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    // Blog Index
    {
      url: `${baseUrl}/blog`,
      lastModified: defaultLastMod,
      changeFrequency: 'daily',
      priority: 0.9,
    },
  ];

  // Blog Posts
  for (const post of blogPosts) {
    urls.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: parseDate(post.date),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  // Branch & Subject Notes
  for (const [branchKey, branchData] of Object.entries(siteData)) {
    // 1. Branch level (e.g., /cse)
    urls.push({
      url: `${baseUrl}/${branchKey}`,
      lastModified: defaultLastMod,
      changeFrequency: 'weekly',
      priority: 0.9,
    });

    // 2. Regular Semesters
    if (branchData.semesters) {
      for (const sem of branchData.semesters) {
        // Semester level (e.g., /cse/3)
        urls.push({
          url: `${baseUrl}/${branchKey}/${sem.sem}`,
          lastModified: defaultLastMod,
          changeFrequency: 'weekly',
          priority: 0.8,
        });

        // Subject level (only include subjects with actual uploaded resources)
        for (const subject of sem.subjects) {
          if (subject.modules.length === 0) continue;
          urls.push({
            url: `${baseUrl}/${branchKey}/${sem.sem}/${subject.slug}`,
            lastModified: defaultLastMod,
            changeFrequency: 'monthly',
            priority: 0.7,
          });
        }
      }
    }

    // 3. Scheme-based Cycles & Semesters
    if (branchData.schemes) {
      for (const scheme of branchData.schemes) {
        // Scheme level (e.g., /firstyear/25-scheme, /cse/25-scheme)
        urls.push({
          url: `${baseUrl}/${branchKey}/${scheme.slug}`,
          lastModified: defaultLastMod,
          changeFrequency: 'weekly',
          priority: 0.8,
        });
        
        if (scheme.cycles) {
          for (const cycle of scheme.cycles) {
            // Cycle level (e.g., /firstyear/25-scheme/p-cycle)
            urls.push({
              url: `${baseUrl}/${branchKey}/${scheme.slug}/${cycle.slug}`,
              lastModified: defaultLastMod,
              changeFrequency: 'weekly',
              priority: 0.8,
            });

            for (const subject of cycle.subjects) {
              if (subject.modules.length === 0) continue;
              // Subject level (e.g., /firstyear/25-scheme/p-cycle/calculus-...)
              urls.push({
                url: `${baseUrl}/${branchKey}/${scheme.slug}/${cycle.slug}/${subject.slug}`,
                lastModified: defaultLastMod,
                changeFrequency: 'monthly',
                priority: 0.7,
              });
            }
          }
        }

        if (scheme.semesters) {
          for (const sem of scheme.semesters) {
            // Scheme Semester level (e.g., /cse/25-scheme/3)
            urls.push({
              url: `${baseUrl}/${branchKey}/${scheme.slug}/${sem.sem}`,
              lastModified: defaultLastMod,
              changeFrequency: 'weekly',
              priority: 0.8,
            });

            for (const subject of sem.subjects) {
              if (subject.modules.length === 0) continue;
              // Scheme Subject level (e.g., /cse/25-scheme/3/operating-systems-1bcs304)
              urls.push({
                url: `${baseUrl}/${branchKey}/${scheme.slug}/${sem.sem}/${subject.slug}`,
                lastModified: defaultLastMod,
                changeFrequency: 'monthly',
                priority: 0.7,
              });
            }
          }
        }
      }
    }
  }

  return urls;
}
