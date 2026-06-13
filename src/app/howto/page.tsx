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
                        Quick start guide
                    </h1>
                    <p className="mt-6 text-xl leading-9"> To get started</p>
                    <ol className="mt-6 text-xl leading-9">
                    <li> - Simply drag and drop a PDF into the upload area on the homepage</li>
                    <li> - Once accepted, a button will appear at the bottom of the page.</li>
                    <li> - Click{"  "} <span className="font-bold">Create reading view</span> and the text will be made into a dyslexia-friendly format.</li>
                    </ol>
                    <p className="mt-4 text-lg">
                    Reminder: Do not upload any sensitive or personal documents.</p>
                    <img
                        src="/gifs/upload_and_readingview.gif"
                        alt="Demonstration of dragging a PDF into the upload area and clicking Transform"
                        className="mt-6 w-full rounded-xl border border-[var(--highlight)]"
                    />
                </section> 

                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h2 className="text-3xl font-bold">Colour theme</h2>
                    <p className="mt-4 text-lg leading-8">
                        On the top right of the page, you can hover over the paint brush icon and choose from a variety of colour themes. 
                        This may help reduce visual stress and make reading more comfortable.
                    </p>
                    <img
                        src="/gifs/colours.gif"
                        alt="Demonstration of switching colour themes using the paint brush icon"
                        className="mt-6 w-full rounded-xl border border-[var(--highlight)]"
                    />
                </section>
                <section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
    <h2 className="text-3xl font-bold">Hard words feature</h2>
    <p className="mt-4 text-lg leading-8">
        The app highlights hard words in the text that are difficult to read. You can click on these words to see a definition and an example sentence, which may help you understand the meaning of the word and how to use it in context.
    </p>
    <p className="mt-4 text-lg leading-8">
        You can add your own custom hard words to personalise your reading experience and focus on words that you find particularly challenging.
    </p>
    <p className="mt-4 mb-4 text-lg leading-8">To add a custom hard word:</p>
    <ol className="list-decimal list-inside text-lg leading-8 space-y-2">
        <li>Click the <span className="font-bold">Add a Hard Word</span> button.</li>
        <li>Enter the word you want to add in the input field.</li>
        <li>Save the word.</li>
    </ol>
    <p className="mt-4 text-lg leading-8">
        They will now be highlighted in the text and you can click on them to see the definition, example sentences, and common misspellings.
    </p>
    <img
        src="/gifs/hardword.gif"
        alt="Demonstration of clicking a highlighted hard word and adding a custom hard word"
        className="mt-6 w-full rounded-xl border border-[var(--highlight)]"
    />
</section>
<section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h1 className="text-4xl leading-tight font-bold">
                        File progress
                    </h1>
                    <p className="mt-4 text-lg">
                        On the reader page you will see a document progress bar that shows how much of the page you have read so far. This can help you keep track of your reading progress and motivate you to keep going.
                    </p>
                    <img
                        src="/gifs/progbar.gif"
                        alt="Demonstration of the file progress bar on the reader page"
                        className="mt-6 w-full rounded-xl border border-[var(--highlight)]"
                    />
                </section> 
<section className="mt-10 rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <h1 className="text-4xl leading-tight font-bold">
                        Navigation 
                    </h1>
                    <p className="mt-4 text-lg">
                        On the reader page you will see a navigation bar that allows you to move between pages and access different sections of the document.
                    </p>
                    <img
                        src="/gifs/navbar.gif"
                        alt="Demonstration of the navigation bar on the reader page"
                        className="mt-6 w-full rounded-xl border border-[var(--highlight)]"
                    />
                </section> 
            </div>
        </main>
    );
}
