import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Roadmap | Future Features",
    description:
        "What this app currently supports and future features.",
};

export default function RoadmapPage() {
    return (
        <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--text)]">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/"
                    className="inline-block rounded-md border-2 border-[var(--highlight)] px-4 py-2 text-sm font-medium transition hover:bg-[var(--highlight)]"
                >
                    ← Back to upload
                </Link>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8">
                    <h1 className="text-4xl font-bold leading-tight">
                        Future Features
                    </h1>
                                                     
                    <p className="mt-6 text-xl leading-9">
                        We are always looking for new ways to enhance learning
                        and reading comprehension for our users.  Read on to 
                        see what features we are currently working on and 
                        planning to implement in future iterations of this app.
                    </p>
                </section>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8">
                    <h1 className="text-4xl font-bold leading-tight">
                        High Priority "In Progress" Features
                    </h1>

                    <ul className="mt-4 space-y-3 text-lg leading-8">
                        <li>1. Text to speech with synchronised highlighting.</li>
                        <li>2. Multilingual translation from Spanish, Italian, or French.</li>
                        <li>3. Note taking functions.</li>
                    </ul>
                      
                </section>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8">
                    <h1 className="text-4xl font-bold leading-tight">
                        Mid Term "Coming Soon" Features
                    </h1>

                    <ul className="mt-4 space-y-3 text-lg leading-8">
                        <li>1. Optical character recognition (OCR) to support other input types.</li>
                        <li>2. Include ability to convert hand writing</li>
                        <li>3. Mouse tracking to highlight specific words/lines/paragraphs as users hover over them.</li>
                        <li>4. Persistent storage options.</li>
                    </ul>                                        
                </section>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8">
                    <h1 className="text-4xl font-bold leading-tight">
                        Long Term "Future Explorations"
                    </h1>

                    <ul className="mt-4 space-y-3 text-lg leading-8">
                        <li>1. Creating a desktop app version and browser extensions.</li>
                        <li>2. Feature requests page.</li>
                        <li>3. Variable line and letter spacing.</li>
                    </ul>
                                                            
                </section>
                        
                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--highlight)] p-8">
                    <h2 className="text-3xl font-bold">Important note</h2>

                    <p className="mt-4 text-lg leading-8">
                        We make no commitments or guarantees regarding the implementation 
                        of the above proposed features.  The final product and capabilities
                        are dependent on resources and funding available.  As a not for 
                        profit we can not be absolutely certain these features will be 
                        implemented and are under no obligation to do so.                    
                    </p>
                </section>
            </div>
        </main>
    );
}