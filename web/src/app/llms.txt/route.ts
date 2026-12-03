import { siteData, Subject } from '@/data/notesData';
import { blogPosts } from '@/data/blogData';

export const dynamic = 'force-static';

const BASE_URL = 'https://vtuwise.in';

function formatSubjectLine(url: string, subject: Subject): string {
  const details = [subject.code, subject.credits ? `${subject.credits} credits` : '']
    .filter(Boolean)
    .join(', ');
  const suffix = details ? ` (${details})` : '';
  return `- [${subject.name}](${url})${suffix}`;
}

export async function GET(): Promise<Response> {
  const lines: string[] = [
    '# VTUwise',
    '',
    `> VTUwise (${BASE_URL}) is an academic resource platform for Visvesvaraya Technological University (VTU) engineering students, providing module-wise notes, previous year question papers, model papers (2022 & 2025 schemes), and student productivity tools.`,
    '',
    '## Question Papers & Exam Prep',
    `- [Model Question Papers](${BASE_URL}/model-papers): VTU model question papers organized by scheme and subject.`,
    `- [2025 Scheme Model Papers](${BASE_URL}/model-papers/2025-scheme): Model question papers for the VTU 2025 scheme.`,
    `- [2022 Scheme Model Papers](${BASE_URL}/model-papers/2022-scheme): Model question papers for the VTU 2022 scheme.`,
    `- [Previous Year Question Papers](${BASE_URL}/previous-year-question-papers): Archive of VTU previous year exam question papers.`,
    '',
    '## Student Tools & Calculators',
    `- [Student Tools Hub](${BASE_URL}/student-tools): Collection of academic and placement preparation tools for engineering students.`,
    `- [VTU Results](${BASE_URL}/student-tools/vtu-results): Quick access and guidance for checking VTU semester exam results.`,
    `- [CGPA Calculator](${BASE_URL}/cgpa-calculator): Calculate cumulative GPA across VTU semesters.`,
    `- [SGPA Calculator](${BASE_URL}/sgpa-calculator): Calculate semester GPA based on VTU credit schemes.`,
    `- [Aptitude Test](${BASE_URL}/student-tools/aptitude-test): Practice aptitude questions for campus placements.`,
    `- [Code Practice](${BASE_URL}/student-tools/code-practice): Coding practice problems for technical interview prep.`,
    `- [Subject Quiz](${BASE_URL}/student-tools/quiz): Interactive quizzes to test engineering subject knowledge.`,
    `- [Resume Builder](${BASE_URL}/student-tools/resume-builder): Build an ATS-friendly engineering student resume.`,
    `- [Typing Test](${BASE_URL}/student-tools/typing-test): Practice typing speed and accuracy.`,
    '',
    '## Study Notes by Branch & Subject',
  ];

  for (const [branchKey, branchData] of Object.entries(siteData)) {
    lines.push('');
    lines.push(`### ${branchData.title}`);
    lines.push(`- [${branchData.title} Overview](${BASE_URL}/${branchKey})`);

    if (branchData.schemes) {
      for (const scheme of branchData.schemes) {
        lines.push(`- [${branchData.title} — ${scheme.name}](${BASE_URL}/${branchKey}/${scheme.slug})`);

        if (scheme.cycles) {
          for (const cycle of scheme.cycles) {
            lines.push(`- [${cycle.name}](${BASE_URL}/${branchKey}/${scheme.slug}/${cycle.slug})`);
            for (const subject of cycle.subjects) {
              lines.push(
                formatSubjectLine(
                  `${BASE_URL}/${branchKey}/${scheme.slug}/${cycle.slug}/${subject.slug}`,
                  subject
                )
              );
            }
          }
        }

        if (scheme.semesters) {
          for (const sem of scheme.semesters) {
            lines.push(
              `- [${branchData.title} ${scheme.name} — Semester ${sem.sem}](${BASE_URL}/${branchKey}/${scheme.slug}/${sem.sem})`
            );
            for (const subject of sem.subjects) {
              lines.push(
                formatSubjectLine(
                  `${BASE_URL}/${branchKey}/${scheme.slug}/${sem.sem}/${subject.slug}`,
                  subject
                )
              );
            }
          }
        }
      }
    }

    if (branchData.semesters) {
      for (const sem of branchData.semesters) {
        lines.push(`- [${branchData.title} — Semester ${sem.sem}](${BASE_URL}/${branchKey}/${sem.sem})`);
        for (const subject of sem.subjects) {
          lines.push(
            formatSubjectLine(`${BASE_URL}/${branchKey}/${sem.sem}/${subject.slug}`, subject)
          );
        }
      }
    }
  }

  lines.push('');
  lines.push('## Blog & Updates');
  lines.push(`- [Blog Index](${BASE_URL}/blog): Study guides, exam tips, and VTU updates.`);
  for (const post of blogPosts) {
    lines.push(`- [${post.title}](${BASE_URL}/blog/${post.slug}): ${post.description}`);
  }

  lines.push('');
  lines.push('## Community & Info');
  lines.push(`- [Upload Notes](${BASE_URL}/upload): Contribute notes and study materials to the VTUwise community.`);
  lines.push(`- [Support](${BASE_URL}/support): Contact and support information.`);
  lines.push(`- [Sitemap](${BASE_URL}/sitemap.xml): Full XML sitemap of all pages on VTUwise.`);

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
