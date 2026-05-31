"use client";

import { JSX } from "react";
import { ArrowLeft, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import HighlightedText from "./HighlightedText"; // Import your new component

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
    "Starting a new business requires a definite plan and an excellent team. The planning committee is completely committed to ensuring our new environmental guidelines definitely exceed industry standards, leaving no room to disappoint our investors.";
/**
 * Temporary sample document paragraphs.
 */
const documentParagraphs = [
    "The research committee was preparing for their eighth expedition to a remote island in the Caribbean. The tropical environment was notoriously changeable, requiring them to pack highly specialized equipment. They knew a severe storm was coming, which added a sense of desperate urgency to their mission.",

    "Upon arrival, their natural curiosity led them past the safe boundary of the historical cemetery. What they discovered there was truly bizarre. The local wildlife utilized a natural camouflage so effective that it could easily deceive the human eye, making it incredibly difficult to decide which category these new species belonged in.",

    "Back at the base camp, a fierce controversy erupted, presenting an ethical dilemma for the lead scientist. After hours of tense debate, the team finally reached a consensus. They were heavily conscious that a rushed, inaccurate publication might embarrass the university, and their conscience dictated that they must verify the data first.",

    "Without strict scientific discipline, the entire project could become a disastrous failure. The physical evidence threatened to completely disappear if the heavy rains washed out the site. With absolutely no exception, every team member worked tirelessly, sacrificing personal convenience to document the area before the weather ruined their progress.",
];

/**
 * Splits one oversized paragraph into smaller paragraph strings.
 *
 * It checks the paragraph length against the safe character limit.
 * If the paragraph is too long, it splits at the nearest full stop
 * before the safe limit.
 *
 * If no full stop is found before the limit, it falls back to splitting
 * exactly at the safe limit to prevent an infinite loop.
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
 *
 * Normal-sized paragraphs are kept as they are.
 * Oversized paragraphs are split into smaller paragraph strings.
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
    const router = useRouter();

    const safeDocumentParagraphs = applySafeParagraphLimit(
        documentParagraphs,
        SAFE_PARAGRAPH_CHARACTER_LIMIT,
    );

    return (
        <main className="min-h-screen bg-[var(--background)] text-[var(--text)]">
            {/* Top Bar */}
            <header className="sticky top-0 z-10 border-b border-[var(--highlight)] bg-[var(--background)] backdrop-blur">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-[var(--text)] transition hover:text-[var(--highlight)]"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Back
                    </button>

                    {<h1 className="text-5xl font-semibold">Reader View</h1>}

                    {/* TODO: This is a placeholder for settings. Implement reader settings (in header) */}
                    <button className="text-[var(--text)] hover:text-[var(--highlight)]">
                        <Settings className="h-6 w-6" />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-6 py-10">
                <h2 className="mb-4 text-2xl font-semibold">Summary</h2>
                {/* Summary Section */}
                <section className="mb-10 rounded-2xl border border-[var(--highlight)] bg-[var(--background)] p-6 shadow-sm">
                    <p className="text-lg leading-8">
                        <HighlightedText text={summaryText} />
                    </p>
                </section>

                {/* Full Document Section */}
                <h2 className="mb-6 text-2xl font-semibold">Full Document</h2>

                <section className="rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8">
                    <div
                        className="mx-auto max-w-[80ch] max-w-full overflow-y-auto pr-4 text-lg leading-10"
                        style={{
                            maxHeight: `${DOCUMENT_VIEWPORT_HEIGHT_REM}rem`,
                        }}
                        aria-label={`Scrollable document reader. Shows approximately ${MAX_VERTICAL_DENSITY_LINES} lines at a time. Target line width is ${MAX_CHARACTERS_PER_LINE} characters and approximately ${MAX_WORDS_PER_LINE} words per line.`}
                    >
                        <article className="space-y-6">
                            {safeDocumentParagraphs.map((paragraph, index) => (
                                <p key={`${index}-${paragraph.slice(0, 20)}`}>
                                    {/* Pass the paragraph string into our new highlighter */}
                                    <HighlightedText text={paragraph} />
                                </p>
                            ))}
                        </article>
                    </div>
                </section>
            </div>
        </main>
    );
}
