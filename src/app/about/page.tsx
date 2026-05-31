import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "About Dyslexia | Dyslexia Reader App",
    description:
        "Learn the basics of dyslexia and how this app supports more accessible reading.",
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--text)]">
            <div className="mx-auto max-w-5xl">
                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <p className="mb-3 text-sm font-semibold tracking-wide uppercase">
                        About Dyslexia
                    </p>

                    <h1 className="text-4xl leading-tight font-bold">
                        Understanding dyslexia
                    </h1>

                    <p className="mt-6 text-xl leading-9">
                        Dyslexia is a learning disability that can affect how a
                        person reads, spells, writes, and processes written
                        language. It does not mean someone is not intelligent.
                        It simply means they may need information presented in a
                        different way.
                    </p>
                </section>

                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    <article className="rounded-2xl border-2 border-[var(--highlight)] bg-white p-6">
                        <h2 className="text-2xl font-bold">
                            What dyslexia can affect
                        </h2>

                        <ul className="mt-4 space-y-3 text-lg leading-8">
                            <li>- Reading speed and fluency</li>
                            <li>- Spelling and written expression</li>
                            <li>- Remembering written instructions</li>
                            <li>- Tracking lines of text while reading</li>
                            <li>- Organising written information</li>
                        </ul>
                    </article>

                    <article className="rounded-2xl border-2 border-[var(--highlight)] bg-white p-6">
                        <h2 className="text-2xl font-bold">
                            Common experiences
                        </h2>

                        <ul className="mt-4 space-y-3 text-lg leading-8">
                            <li>
                                - Words or lines may feel difficult to follow
                            </li>
                            <li>- Reading can take more effort and time</li>
                            <li>
                                - Large blocks of text can feel overwhelming
                            </li>
                            <li>
                                - Some people understand better through audio or
                                visual support
                            </li>
                            <li>
                                - Each person’s experience of dyslexia is
                                different
                            </li>
                        </ul>
                    </article>
                </section>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h2 className="text-3xl font-bold">How this app helps</h2>

                    <div className="mt-6 grid gap-5 md:grid-cols-3">
                        <div className="rounded-xl border border-[var(--highlight)] bg-[var(--background)] p-5">
                            <h3 className="text-xl font-semibold">
                                Readable layout
                            </h3>
                            <p className="mt-3 leading-7">
                                The app presents uploaded content in a cleaner,
                                less crowded reading interface so that it can
                                help those with dyslexia.
                            </p>
                        </div>

                        <div className="rounded-xl border border-[var(--highlight)] bg-[var(--background)] p-5">
                            <h3 className="text-xl font-semibold">
                                Accessible themes
                            </h3>
                            <p className="mt-3 leading-7">
                                The colour palettes are designed to reduce harsh
                                contrast and support more comfortable reading.
                            </p>
                        </div>

                        <div className="rounded-xl border border-[var(--highlight)] bg-[var(--background)] p-5">
                            <h3 className="text-xl font-semibold">
                                Reading support
                            </h3>
                            <p className="mt-3 leading-7">
                                Features such as highlighting, summaries, and
                                adjustable settings can help users focus on the
                                content more easily.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--highlight)] p-8">
                    <h2 className="text-3xl font-bold">Important note</h2>

                    <p className="mt-4 text-lg leading-8">
                        Dyslexia affects people in many different ways and so
                        this app is designed as a reading support tool. It is
                        not intended to be a diagnostic tool. Anyone who needs
                        formal support should speak with a teacher, learning
                        support officer, educational psychologist, or qualified
                        professional.
                    </p>
                </section>
            </div>
        </main>
    );
}
