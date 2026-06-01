import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "How to use this web app",
    description:
        "Learn how to use the reLEXIA reader app to support more reading.",
};

export default function HowToUsePage() {
    return (
        <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--text)]">
            <div className="mx-auto max-w-5xl">
                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h1 className="text-4xl leading-tight font-bold">
                        How to use reLEXIA reader app
                    </h1>

                    <p className="mt-6 text-xl leading-9">
                        To get started, simply drag and drop a PDF file (up to
                        20 MB) into the upload area on the homepage, then click
                        {"  "}
                        <span className="font-bold">Transform</span>. The app
                        will process your document and automatically apply
                        dyslexia-friendly fonts and formatting, making the text
                        clearer and easier to read. It also offers a suite of
                        dyslexia-focused tools and features that help reduce
                        reading difficulty and support a more comfortable
                        reading experience.
                    </p>
                </section>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h2 className="text-3xl font-bold">Adjust settings</h2>
                    <p className="mt-4 text-lg leading-8">
                        On the top right of the page, you&apos;ll find a button where
                        you can customise the colour of the page. This may help
                        reduce visual stress and make reading more comfortable.
                    </p>
                </section>
            </div>
        </main>
    );
}
