import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Upload & Contribute VTU Notes and Question Papers | VTUwise',
    description: 'Share your VTU engineering notes, previous year question papers, lab manuals, and study materials with students across Karnataka and get featured on VTUwise.',
    alternates: {
        canonical: '/upload',
    },
};

export default function UploadLayout({ children }: { children: React.ReactNode }) {
    return children;
}
