"use client";

import { useEffect, useState, JSX } from "react";
import { ArrowLeft, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import HighlightedText from "./HighlightedText";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import "overlayscrollbars/overlayscrollbars.css";

/* --- LAYOUT CONSTANTS & MATH --- */
const MAX_CHARACTERS_PER_LINE = 80;
const MAX_WORDS_PER_LINE = 13;
const MAX_VERTICAL_DENSITY_LINES = 7;

const SAFE_PARAGRAPH_CHARACTER_LIMIT =
    MAX_CHARACTERS_PER_LINE * MAX_VERTICAL_DENSITY_LINES;

const DOCUMENT_LINE_HEIGHT_REM = 3;
const DOCUMENT_VIEWPORT_HEIGHT_REM =
    MAX_VERTICAL_DENSITY_LINES * DOCUMENT_LINE_HEIGHT_REM; // 21rem

// The massive top and bottom whitespace (4rem = 64px = h-16)
const VERTICAL_PADDING_REM = 4;
// The full physical height of the white box
const TOTAL_CONTAINER_HEIGHT_REM =
    DOCUMENT_VIEWPORT_HEIGHT_REM + VERTICAL_PADDING_REM * 2; // 29rem

const summaryText =
    "Starting a new business requires a definite plan and an excellent team. The planning committee is completely committed to ensuring our new environmental guidelines definitely exceed industry standards, leaving no room to disappoint our investors.";

const documentParagraphs = [
    "The research committee was preparing for their eighth expedition to a remote island in the Caribbean. The tropical environment was notoriously changeable, requiring them to pack highly specialized equipment. They knew a severe storm was coming, which added a sense of desperate urgency to their mission.",

    "Upon arrival, their natural curiosity led them past the safe boundary of the historical cemetery. What they discovered there was truly bizarre. The local wildlife utilized a natural camouflage so effective that it could easily deceive the human eye, making it incredibly difficult to decide which category these new species belonged in.",

    "Back at the base camp, a fierce controversy erupted, presenting an ethical dilemma for the lead scientist. After hours of tense debate, the team finally reached a consensus. They were heavily conscious that a rushed, inaccurate publication might embarrass the university, and their conscience dictated that they must verify the data first.",

    "Without strict scientific discipline, the entire project could become a disastrous failure. The physical evidence threatened to completely disappear if the heavy rains washed out the site. With absolutely no exception, every team member worked tirelessly, sacrificing personal convenience to document the area before the weather ruined their progress.",
];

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

function applySafeParagraphLimit(
    paragraphs: string[],
    safeCharacterLimit: number,
): string[] {
    return paragraphs.flatMap((paragraph) =>
        splitOversizedParagraph(paragraph, safeCharacterLimit),
    );
}

export default function ReaderPage(): JSX.Element {
    const router = useRouter();

    const [documentText, setDocumentText] = useState(() => {
        if (typeof window === "undefined") {
            return "";
        }
        const storedText = localStorage.getItem("text");
        return storedText ? storedText : "";
    });

    // --- NEW: Progress State ---
    const [scrollProgress, setScrollProgress] = useState(0);

    const safeDocumentParagraphs = applySafeParagraphLimit(
        [documentText],
        SAFE_PARAGRAPH_CHARACTER_LIMIT,
    );

    return (
        <main className="min-h-screen bg-[var(--background)] text-[var(--text)]">
            <header className="sticky top-0 z-10 border-b border-[var(--highlight)] bg-[var(--background)] font-sans backdrop-blur">
                <div className="mx-auto flex w-full items-center justify-between px-6 py-4">
                    <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="flex items-center gap-2 text-[var(--text)] transition hover:cursor-pointer hover:text-[var(--highlight)]"
                    >
                        <ArrowLeft className="h-5 w-5" />
                        Back
                    </button>
                    <h1 className="text-5xl font-semibold">Reader View</h1>
                    <button
                        type="button"
                        className="text-[var(--text)] hover:text-[var(--highlight)]"
                    >
                        <Settings className="h-6 w-6" />
                    </button>
                </div>
            </header>

            <div className="mx-auto my-10 w-full px-6 px-25">
                {/* --- NEW: Custom Progress Bar --- */}
                <div className="mx-auto mb-8 flex w-full max-w-full flex-col gap-3 px-30">
                    <div className="flex items-center justify-between font-sans text-lg font-semibold">
                        <h2 className="text-[var(--highlight)]">
                            Document Progress
                        </h2>
                        {/* Clamped to ensure it never says -1% or 101% due to Mac scroll bouncing */}
                        <span className="text-[var(--highlight)]">
                            {Math.max(
                                0,
                                Math.min(100, Math.round(scrollProgress)),
                            )}
                            %
                        </span>
                    </div>

                    {/* The Outer Container (matches your screenshot style) */}
                    <div className="h-4 w-full rounded-full border-2 border-[var(--highlight)] bg-white p-[2px] shadow-sm">
                        {/* The Inner Track Background */}
                        <div className="relative h-full w-full overflow-hidden rounded-full bg-blue-50">
                            {/* The Animated Fill */}
                            <div
                                className="absolute top-0 bottom-0 left-0 rounded-full bg-[var(--highlight)] transition-all duration-150 ease-out"
                                style={{ width: `${scrollProgress}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="relative mx-auto w-full">
                    {/* LAYER 1: Solid White Background */}
                    <div className="absolute inset-y-0 right-[4rem] left-0 z-0 rounded-[2.5rem] bg-white shadow-sm" />

                    {/* LAYER 2: Scroll Container */}
                    <OverlayScrollbarsComponent
                        className="os-theme-chunky relative z-10 w-full"
                        options={{
                            overflow: { x: "hidden" },
                            scrollbars: {
                                visibility: "visible",
                                autoHide: "never",
                            },
                        }}
                        // --- NEW: The Scroll Event Engine ---
                        events={{
                            scroll: (instance) => {
                                const { viewport } = instance.elements();
                                const {
                                    scrollTop,
                                    scrollHeight,
                                    clientHeight,
                                } = viewport;

                                // Calculate how much scrollable space exists
                                const maxScroll = scrollHeight - clientHeight;

                                // Avoid division by zero if the document is too short to scroll
                                if (maxScroll <= 0) {
                                    setScrollProgress(100);
                                    return;
                                }

                                const progress = (scrollTop / maxScroll) * 100;
                                setScrollProgress(progress);
                            },
                        }}
                        style={{
                            maxHeight: `${TOTAL_CONTAINER_HEIGHT_REM}rem`,
                        }}
                        defer
                    >
                        <div className="flex w-[calc(100%-4rem)] flex-col items-center">
                            <div className="h-16 w-full" />

                            <div className="w-[80ch] max-w-full px-6 text-2xl leading-[3rem]">
                                <article className="font-secondary space-y-6">
                                    {safeDocumentParagraphs.map(
                                        (paragraph, index) => (
                                            <p
                                                key={`${index}-${paragraph.slice(0, 20)}`}
                                            >
                                                <HighlightedText
                                                    text={paragraph}
                                                />
                                            </p>
                                        ),
                                    )}
                                </article>
                            </div>

                            <div className="h-16 w-full" />
                        </div>
                    </OverlayScrollbarsComponent>

                    {/* LAYER 3: THE GRADIENT FADE MASKS & BORDER */}
                    <div className="pointer-events-none absolute inset-y-0 right-[4rem] left-0 z-20 overflow-hidden rounded-[2.5rem] border-2 border-[var(--highlight)]">
                        <div className="absolute top-0 right-0 left-0 h-16 bg-gradient-to-b from-[var(--background)] to-white" />
                        <div className="absolute right-0 bottom-0 left-0 h-16 bg-gradient-to-t from-[var(--background)] to-white" />
                    </div>
                </div>
            </div>
        </main>
    );
}
