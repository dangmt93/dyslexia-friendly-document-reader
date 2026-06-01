import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "How to use this web app",
    description:
        "Learn how to use the dyslexia reader app to support more accessible reading.",
};

export default function HowToUsePage() {
    return (
        <main className="min-h-screen bg-[var(--background)] px-6 py-12 text-[var(--text)]">
            <div className="mx-auto max-w-5xl">
                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h1 className="text-4xl leading-tight font-bold">
                        How to use the dyslexia reader app
                    </h1>

                    <p className="mt-6 text-xl leading-9">
                        To get started, simply drag and drop any PDF (under 20MB) into the input box on the homepage. 
                        Then click the Transform button and the app will process your PDF.
                        The app will apply a dyslexia-friendly font and formatting to make the text easier to read. 
                    </p>
                </section>

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h2 className="text-3xl font-bold">Adjust settings</h2>
                    <p className="mt-4 text-lg leading-8">
                        On the top right of the page, you'll find a button where you can customise the colour of the page. This may help reduce visual stress and make reading more comfortable.
                    </p>
                </section>

            </div>
        </main>
    );
}
