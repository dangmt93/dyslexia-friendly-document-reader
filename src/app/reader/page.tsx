"use client";

import { useEffect, useState, JSX } from "react";
import { ArrowLeft, Settings } from "lucide-react";
import { useRouter } from "next/navigation";

const MAX_CHARACTERS_PER_LINE = 80;
const MAX_WORDS_PER_LINE = 13;
const MAX_VERTICAL_DENSITY_LINES = 7;

const SAFE_PARAGRAPH_CHARACTER_LIMIT =
    MAX_CHARACTERS_PER_LINE * MAX_VERTICAL_DENSITY_LINES;

const DOCUMENT_LINE_HEIGHT_REM = 2.5;

const DOCUMENT_VIEWPORT_HEIGHT_REM =
    MAX_VERTICAL_DENSITY_LINES * DOCUMENT_LINE_HEIGHT_REM;

/**
 * Temporary sample summary text.
 */
const summaryText =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Curabitur blandit tempus porttitor. Sed posuere consectetur est at lobortis.";

/**
 * Temporary sample document paragraphs.
 */
const documentParagraphs = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec id elit non mi porta gravida at eget metus. Cras mattis consectetur purus sit amet fermentum.",

    "Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur. Vestibulum id ligula porta felis euismod semper. Nulla vitae elit libero, a pharetra augue.",

    "Donec ullamcorper nulla non metus auctor fringilla. Etiam porta sem malesuada magna mollis euismod. Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.",

    "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.",
];

/**
 * Splits one oversized paragraph into smaller paragraph strings.
 */
function splitOversizedParagraph(
    paragraph: string,
    safeCharacterLimit: number,
): string[] {
    const cleanedParagraph = paragraph.trim();

    if (cleanedParagraph.length <= safeCharacterLimit) {
        return [cleanedParagraph];
    }

    const result: string[] = [];
    let remainingText = cleanedParagraph;

    while (remainingText.length > safeCharacterLimit) {
        const safeSection = remainingText.slice(0, safeCharacterLimit + 1);
        const nearestFullStopIndex = safeSection.lastIndexOf(".");

        const splitIndex =
            nearestFullStopIndex !== -1
                ? nearestFullStopIndex + 1
                : safeCharacterLimit;

        const paragraphChunk = remainingText.slice(0, splitIndex).trim();

        if (paragraphChunk.length > 0) {
            result.push(paragraphChunk);
        }

        remainingText = remainingText.slice(splitIndex).trim();
    }

    if (remainingText.length > 0) {
        result.push(remainingText);
    }

    return result;
}

/**
 * Applies the safe paragraph length rule to a full array of paragraphs.
 */
function applySafeParagraphLimit(
    paragraphs: string[],
    safeCharacterLimit: number,
): string[] {
    return paragraphs.flatMap((paragraph) =>
        splitOversizedParagraph(paragraph, safeCharacterLimit),
    );
}

/**
 * The reader page: summary and full document.
 *
 * @returns {JSX.Element} The reader page component.
 */
export default function ReaderPage(): JSX.Element {
    /* ================================== Hooks ================================= */
    const router = useRouter();

    /* ================================= States ================================= */
    const [documentText, setDocumentText] = useState(() => {
        if (typeof window === "undefined") {
            return "";
        }
        const storedText = localStorage.getItem("text");
        return storedText ? storedText : "";
    });

    const safeDocumentParagraphs = applySafeParagraphLimit(
        [documentText],
        SAFE_PARAGRAPH_CHARACTER_LIMIT,
    );

    return (
        <main className="min-h-screen bg-[var(--background)] text-[var(--text)]">
            {/* Top Bar - Swapped to font-sans (Lexie) */}
            <header className="sticky top-0 z-10 border-b border-[var(--highlight)] bg-[var(--background)] font-sans backdrop-blur">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <button
                        onClick={() => router.push("/")}
                        className="flex items-center gap-2 text-[var(--text)] transition hover:text-[var(--highlight)]"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Back
                    </button>

                    <h1 className="text-5xl font-semibold">Reader View</h1>

                    {/* TODO: This is a placeholder for settings. Implement reader settings (in header) */}
                    <button
                        type="button"
                        className="text-[var(--text)] hover:text-[var(--highlight)]"
                    >
                        <Settings className="h-6 w-6" />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-6 py-10">
                {/* Swapped to font-sans (Lexie) */}
                <h2 className="mb-4 font-sans text-2xl font-semibold">
                    Summary
                </h2>

                {/* Summary Section */}
                {/* <section className="mb-10 rounded-2xl border border-[var(--highlight)] bg-white p-6 shadow-sm">
                    <p className="font-secondary text-lg leading-8">
                        {summaryText}
                    </p>
                </section> */}

                {/* Swapped to font-sans (Lexie) */}
                <h2 className="mb-6 font-sans text-2xl font-semibold">
                    Full Document
                </h2>

                <section className="rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <div
                        className="mx-auto max-w-[80ch] max-w-full overflow-y-auto pr-4 text-lg leading-10"
                        style={{
                            maxHeight: `${DOCUMENT_VIEWPORT_HEIGHT_REM}rem`,
                        }}
                        aria-label={`Scrollable document reader.`}
                    >
                        <article className="font-secondary space-y-6">
                            {safeDocumentParagraphs.map((paragraph, index) => (
                                <p key={`${index}-${paragraph.slice(0, 20)}`}>
                                    {paragraph}
                                </p>
                            ))}
                        </article>
                    </div>
                </section>
            </div>
        </main>
    );
}
