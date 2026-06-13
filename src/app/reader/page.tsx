"use client";

import { useEffect, useState, JSX } from "react";
import { ArrowLeft, Settings, Plus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import HighlightedText from "./HighlightedText";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import "overlayscrollbars/overlayscrollbars.css";

import type { HardWord, ReaderLayoutProfile } from "@/types/db";
import {
    addSessionHardWord,
    getSessionHardWords,
} from "@/utils/sessionHardwords";
import { generateRange } from "@/utils";

/* --- LAYOUT CONSTANTS & MATH --- */
const MAX_CHARACTERS_PER_LINE = 80;
// The massive top and bottom whitespace (4rem = 64px = h-16)
const VERTICAL_PADDING_REM = 4;

const DEFAULT_LAYOUT_PROFILE: ReaderLayoutProfile = {
    pipeline_id: "zuco_ergonomic_baseline",
    max_characters_per_line: 80,
    max_words_per_line: 13,
    max_vertical_density: 7,
};

// SETTINGS VALUES & RANGES
const INITIAL_LINE_HEIGHT = 1.6;
const INITIAL_LETTER_SPACING = 0.06;
const LINE_HEIGHT_RANGE = { min: 1.4, max: 1.8, step: 0.1 };
const LINE_HEIGHT_TICKS = generateRange(
    LINE_HEIGHT_RANGE.min,
    LINE_HEIGHT_RANGE.max,
    LINE_HEIGHT_RANGE.step,
);
const LETTER_SPACING_RANGE = { min: 0.03, max: 0.12, step: 0.01 };
const LETTER_SPACING_TICKS = generateRange(
    LETTER_SPACING_RANGE.min,
    LETTER_SPACING_RANGE.max,
    LETTER_SPACING_RANGE.step,
);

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

    const [layoutProfile, setLayoutProfile] = useState<ReaderLayoutProfile>(
        DEFAULT_LAYOUT_PROFILE,
    );

    /* ================================= States ================================= */
    const [viewMode, setViewMode] = useState<"document" | "summary">("summary");

    const [documentText, setDocumentText] = useState(() => {
        if (typeof window !== "undefined") {
            const storedText = localStorage.getItem("text");
            return storedText || "";
        }
        return "";
    });

    const [summary] = useState(() => {
        if (typeof window !== "undefined") {
            const storedSummary = localStorage.getItem("summary");
            return storedSummary || "";
        }
        return "";
    });

    const [scrollProgress, setScrollProgress] = useState(0);

    // Reader Settings states
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [lineHeight, setLineHeight] = useState(INITIAL_LINE_HEIGHT);
    const [letterSpacing, setLetterSpacing] = useState(INITIAL_LETTER_SPACING);
    const wordSpacing = Number((letterSpacing * 4).toFixed(2));

    // Hard words states
    const [hardWords, setHardWords] = useState<HardWord[]>([]);
    const [isAddHardWordModalOpen, setIsAddHardWordModalOpen] = useState(false);
    const [newHardWord, setNewHardWord] = useState("");
    const [newPartOfSpeech, setNewPartOfSpeech] = useState("");
    const [newSampleContext, setNewSampleContext] = useState("");
    const [newMisspellings, setNewMisspellings] = useState("");
    const [hardWordMessage, setHardWordMessage] = useState("");

    useEffect(() => {
        async function loadLayoutProfile() {
            try {
                const response = await fetch("/api/layout-profile");
                const data = await response.json();

                if (!response.ok) {
                    console.error("Failed to load layout profile:", data.error);
                    return;
                }

                setLayoutProfile(data.layoutProfile);
            } catch (error) {
                console.error("Failed to fetch layout profile:", error);
            }
        }

        loadLayoutProfile();
    }, []);

    useEffect(() => {
        async function loadHardWords() {
            const response = await fetch("/api/hard-words");
            const data = await response.json();

            if (!response.ok) {
                console.error("Failed to load hard words:", data.error);
                return;
            }

            const databaseHardWords = data.hardWords as HardWord[];
            const sessionHardWords = getSessionHardWords();

            setHardWords([...databaseHardWords, ...sessionHardWords]);
        }

        loadHardWords();
    }, []);

    // Reset scroll progress when switching tabs
    useEffect(() => {
        setScrollProgress(0);
    }, [viewMode]);

    const safeParagraphCharacterLimit =
        layoutProfile.max_characters_per_line *
        layoutProfile.max_vertical_density;

    // Determine which text to display based on the selected mode
    const activeText =
        viewMode === "summary"
            ? summary ||
              "No summary available. Upload and transform a PDF first."
            : documentText;

    const safeDocumentParagraphs = applySafeParagraphLimit(
        [activeText],
        safeParagraphCharacterLimit,
    );

    function handleAddHardWord(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const cleanedWord = newHardWord.trim().toLowerCase();

        if (!cleanedWord) {
            setHardWordMessage("Please enter a word.");
            return;
        }

        const alreadyExists = hardWords.some(
            (item) => item.word.toLowerCase() === cleanedWord,
        );

        if (alreadyExists) {
            setHardWordMessage(
                `"${cleanedWord}" is already in the hard words list.`,
            );
            return;
        }

        const customHardWord: HardWord = {
            word: cleanedWord,
            part_of_speech: newPartOfSpeech.trim() || "custom",
            sample_context:
                newSampleContext.trim() ||
                "Custom hard word added for this browser session.",
            common_misspellings: newMisspellings
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
        };

        addSessionHardWord(customHardWord);
        setHardWords((previousWords) => [...previousWords, customHardWord]);

        setNewHardWord("");
        setNewPartOfSpeech("");
        setNewSampleContext("");
        setNewMisspellings("");
        setHardWordMessage(`"${cleanedWord}" was added for this session.`);
    }

    /* --- DYNAMIC HEIGHT CALCULATION --- */
    // text-2xl equates to exactly 1.5rem
    const TEXT_2XL_BASE_REM = 1.5;
    const dynamicLineHeightRem = TEXT_2XL_BASE_REM * lineHeight;
    const dynamicViewportHeightRem =
        dynamicLineHeightRem * layoutProfile.max_vertical_density;
    // Add the top and bottom whitespace (4rem each)
    const dynamicTotalHeightRem =
        dynamicViewportHeightRem + VERTICAL_PADDING_REM * 2;

    return (
        <main className="min-h-screen bg-[var(--background)] bg-gradient-to-b from-[var(--background)] via-[var(--highlight)]/10 to-[var(--highlight)]/25 text-[var(--text)]">
            <header className="sticky top-0 z-10 border-b border-[var(--highlight)] bg-[var(--background)] font-sans backdrop-blur">
                <div className="mx-auto flex w-full items-center justify-between px-6 py-4">
                    <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="flex items-center gap-2 text-[var(--text)] transition hover:cursor-pointer hover:text-[var(--highlight)]"
                    >
                        <ArrowLeft className="h-8 w-8" />
                        <span className="text-xl">Back</span>
                    </button>
                    <h1 className="text-5xl font-semibold">Reader View</h1>
                    <button
                        type="button"
                        aria-label={
                            isSettingsOpen ? "Close settings" : "Open settings"
                        }
                        onClick={() => setIsSettingsOpen((isOpen) => !isOpen)}
                        className="rounded-full p-2 text-[var(--text)] transition hover:cursor-pointer hover:bg-[var(--highlight)]/10 hover:text-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)] focus:ring-offset-2 focus:ring-offset-[var(--background)] focus:outline-none"
                    >
                        <Settings className="h-8 w-8" />
                    </button>
                </div>
            </header>

            {isSettingsOpen && (
                <aside
                    aria-label="Reading settings"
                    className="fixed top-24 right-6 z-30 w-[min(28rem,calc(100vw-3rem))] rounded-3xl border-2 border-[var(--highlight)] bg-white p-6 font-sans text-[var(--text)] shadow-xl"
                >
                    <div className="mb-6 flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-semibold">Settings</h2>
                        </div>

                        <button
                            type="button"
                            aria-label="Close settings panel"
                            onClick={() => setIsSettingsOpen(false)}
                            className="rounded-full p-2 text-[var(--text)] transition hover:cursor-pointer hover:bg-[var(--highlight)]/10 hover:text-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)] focus:outline-none"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <div className="mb-3 flex items-baseline justify-between gap-4">
                                <label
                                    htmlFor="line-height-slider"
                                    className="text-lg font-medium"
                                >
                                    Line Height
                                </label>

                                <span className="rounded-full bg-[var(--highlight)]/15 px-3 py-1 text-sm font-semibold">
                                    {lineHeight.toFixed(1)}x
                                </span>
                            </div>

                            <input
                                id="line-height-slider"
                                type="range"
                                min={LINE_HEIGHT_RANGE.min}
                                max={LINE_HEIGHT_RANGE.max}
                                step={LINE_HEIGHT_RANGE.step}
                                value={lineHeight}
                                onChange={(event) =>
                                    setLineHeight(Number(event.target.value))
                                }
                                aria-valuetext={`${lineHeight.toFixed(1)} times`}
                                className="h-3 w-full cursor-pointer accent-[var(--highlight)]"
                            />

                            <div className="relative h-10">
                                {LINE_HEIGHT_TICKS.map((tick) => {
                                    const position =
                                        ((tick - LINE_HEIGHT_RANGE.min) /
                                            (LINE_HEIGHT_RANGE.max -
                                                LINE_HEIGHT_RANGE.min)) *
                                        100;

                                    return (
                                        <div
                                            key={tick}
                                            className="absolute flex -translate-x-1/2 flex-col items-center gap-1 text-sm text-[var(--text)]/75"
                                            style={{ left: `${position}%` }}
                                        >
                                            <span className="h-3 w-0.5 bg-[var(--highlight)]" />
                                            {(tick === LINE_HEIGHT_RANGE.min ||
                                                tick ===
                                                    LINE_HEIGHT_RANGE.max) && (
                                                <span>{tick.toFixed(1)}</span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div>
                            <div className="mb-3 flex items-baseline justify-between gap-4">
                                <label
                                    htmlFor="letter-spacing-slider"
                                    className="text-lg font-medium"
                                >
                                    Letter Spacing
                                </label>

                                <span className="rounded-full bg-[var(--highlight)]/15 px-3 py-1 text-sm font-semibold">
                                    {letterSpacing.toFixed(2)}em
                                </span>
                            </div>

                            <input
                                id="letter-spacing-slider"
                                type="range"
                                min={LETTER_SPACING_RANGE.min}
                                max={LETTER_SPACING_RANGE.max}
                                step={LETTER_SPACING_RANGE.step}
                                value={letterSpacing}
                                onChange={(event) =>
                                    setLetterSpacing(Number(event.target.value))
                                }
                                aria-valuetext={`${letterSpacing.toFixed(2)} em`}
                                className="h-3 w-full cursor-pointer accent-[var(--highlight)]"
                            />

                            <div className="relative h-10">
                                {LETTER_SPACING_TICKS.map((tick) => {
                                    const position =
                                        ((tick - LETTER_SPACING_RANGE.min) /
                                            (LETTER_SPACING_RANGE.max -
                                                LETTER_SPACING_RANGE.min)) *
                                        100;

                                    return (
                                        <div
                                            key={tick}
                                            className="absolute flex -translate-x-1/2 flex-col items-center gap-1 text-sm text-[var(--text)]/75"
                                            style={{ left: `${position}%` }}
                                        >
                                            <span className="h-3 w-0.5 bg-[var(--highlight)]" />
                                            {(tick ===
                                                LETTER_SPACING_RANGE.min ||
                                                tick ===
                                                    LETTER_SPACING_RANGE.max) && (
                                                <span>{tick.toFixed(2)}</span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </aside>
            )}

            <div className="mx-auto my-10 w-full px-25">
                {/* --- View Toggle Buttons --- */}
                <div className="mb-8 flex items-center justify-center gap-4">
                    <button
                        type="button"
                        onClick={() => setViewMode("summary")}
                        className={`rounded-xl border-2 border-[var(--highlight)] px-8 py-3 font-sans text-lg font-semibold transition-all hover:scale-[1.02] active:scale-95 ${
                            viewMode === "summary"
                                ? "bg-[var(--highlight)] text-[var(--background)] shadow-md"
                                : "bg-white text-[var(--highlight)] hover:bg-[var(--highlight)]/10"
                        }`}
                    >
                        Summary
                    </button>
                    <button
                        type="button"
                        onClick={() => setViewMode("document")}
                        className={`rounded-xl border-2 border-[var(--highlight)] px-8 py-3 font-sans text-lg font-semibold transition-all hover:scale-[1.02] active:scale-95 ${
                            viewMode === "document"
                                ? "bg-[var(--highlight)] text-[var(--background)] shadow-md"
                                : "bg-white text-[var(--highlight)] hover:bg-[var(--highlight)]/10"
                        }`}
                    >
                        Full Document
                    </button>
                </div>

                {/* --- Custom Progress Bar --- */}
                <div className="mx-auto mb-8 flex w-full max-w-full flex-col gap-3">
                    <div className="flex items-center justify-between font-sans text-lg font-semibold">
                        <h2 className="text-[var(--highlight)]">
                            {viewMode === "summary"
                                ? "Summary Progress"
                                : "Document Progress"}
                        </h2>
                        <span className="text-[var(--highlight)]">
                            {Math.max(
                                0,
                                Math.min(100, Math.round(scrollProgress)),
                            )}
                            %
                        </span>
                    </div>

                    <div className="h-4 w-full rounded-full border-2 border-[var(--highlight)] bg-white p-[2px] shadow-sm">
                        <div className="relative h-full w-full overflow-hidden rounded-full bg-blue-50">
                            <div
                                className="absolute top-0 bottom-0 left-0 rounded-full bg-[var(--highlight)] transition-all duration-150 ease-out"
                                style={{ width: `${scrollProgress}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Header with Add Hard Word Trigger Button */}
                <div className="mb-6 flex items-center justify-between">
                    <div></div>
                    <button
                        type="button"
                        onClick={() => setIsAddHardWordModalOpen(true)}
                        className="flex items-center gap-2 rounded-xl border border-[var(--highlight)] bg-[var(--highlight)] px-5 py-2.5 font-sans font-semibold text-[var(--background)] shadow-sm transition hover:scale-[1.02] hover:opacity-90 active:scale-95"
                    >
                        <Plus className="h-5 w-5" />
                        Add Hard Word
                    </button>
                </div>

                <div className="relative mx-auto w-full">
                    <div className="absolute inset-y-0 right-[4rem] left-0 z-0 rounded-[2.5rem] bg-white shadow-sm" />

                    {/* Adding key={viewMode} forces a re-mount when tabs change, automatically resetting scroll position */}
                    <OverlayScrollbarsComponent
                        key={viewMode}
                        className="os-theme-chunky relative z-10 w-full"
                        options={{
                            overflow: { x: "hidden" },
                            scrollbars: {
                                visibility: "visible",
                                autoHide: "never",
                            },
                        }}
                        events={{
                            scroll: (instance) => {
                                const { viewport } = instance.elements();
                                const {
                                    scrollTop,
                                    scrollHeight,
                                    clientHeight,
                                } = viewport;

                                const maxScroll = scrollHeight - clientHeight;

                                if (maxScroll <= 0) {
                                    setScrollProgress(100);
                                    return;
                                }

                                const progress = (scrollTop / maxScroll) * 100;
                                setScrollProgress(progress);
                            },
                        }}
                        style={{
                            maxHeight: `${dynamicTotalHeightRem}rem`,
                        }}
                        defer
                    >
                        <div className="flex w-[calc(100%-4rem)] flex-col items-center">
                            <div className="h-16 w-full" />

                            <div
                                className="w-[80ch] max-w-full px-6 text-2xl"
                                style={{
                                    lineHeight,
                                    letterSpacing: `${letterSpacing}em`,
                                    wordSpacing: `${wordSpacing}em`,
                                }}
                            >
                                <article className="font-secondary space-y-6">
                                    {safeDocumentParagraphs.map(
                                        (paragraph, index) => (
                                            <p
                                                key={`${index}-${paragraph.slice(0, 20)}`}
                                            >
                                                <HighlightedText
                                                    text={paragraph}
                                                    hardWords={hardWords}
                                                />
                                            </p>
                                        ),
                                    )}
                                </article>
                            </div>

                            <div className="h-16 w-full" />
                        </div>
                    </OverlayScrollbarsComponent>

                    <div className="pointer-events-none absolute inset-y-0 right-[4rem] left-0 z-20 overflow-hidden rounded-[2.5rem] border-2 border-[var(--highlight)]">
                        <div className="absolute top-0 right-0 left-0 h-16 bg-gradient-to-b from-[var(--background)] to-white" />
                        <div className="absolute right-0 bottom-0 left-0 h-16 bg-gradient-to-t from-[var(--background)] to-white" />
                    </div>
                </div>
            </div>

            {isAddHardWordModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
                    <div className="relative w-full max-w-2xl rounded-3xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8 shadow-2xl">
                        {/* Close Button */}
                        <button
                            title="Close add hard word form"
                            type="button"
                            onClick={() => {
                                setIsAddHardWordModalOpen(false);
                                setHardWordMessage("");
                            }}
                            className="absolute top-6 right-6 rounded-full p-2 text-[var(--text)] transition hover:cursor-pointer hover:bg-[var(--highlight)]/10 hover:text-[var(--highlight)] focus:ring-2 focus:ring-[var(--highlight)] focus:outline-none"
                        >
                            <X className="h-6 w-6" />
                        </button>

                        <h2 className="mb-6 font-sans text-3xl font-semibold">
                            Add a Hard Word
                        </h2>

                        <form
                            onSubmit={handleAddHardWord}
                            className="space-y-4"
                        >
                            <div className="grid gap-4 md:grid-cols-2">
                                <label className="flex flex-col gap-2">
                                    <span className="font-sans font-medium">
                                        Word*
                                    </span>
                                    <input
                                        value={newHardWord}
                                        onChange={(event) =>
                                            setNewHardWord(event.target.value)
                                        }
                                        placeholder="e.g. expedition"
                                        className="rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] shadow-sm outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                                    />
                                </label>

                                <label className="flex flex-col gap-2">
                                    <span className="font-sans font-medium">
                                        Part of speech
                                    </span>
                                    <input
                                        value={newPartOfSpeech}
                                        onChange={(event) =>
                                            setNewPartOfSpeech(
                                                event.target.value,
                                            )
                                        }
                                        placeholder="e.g. noun, verb, adjective"
                                        className="rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] shadow-sm outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                                    />
                                </label>
                            </div>

                            <label className="flex flex-col gap-2">
                                <span className="font-sans font-medium">
                                    Sample context
                                </span>
                                <input
                                    value={newSampleContext}
                                    onChange={(event) =>
                                        setNewSampleContext(event.target.value)
                                    }
                                    placeholder="e.g. The expedition began early in the morning."
                                    className="rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] shadow-sm outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                                />
                            </label>

                            <label className="flex flex-col gap-2">
                                <span className="font-sans font-medium">
                                    Common misspellings
                                </span>
                                <input
                                    value={newMisspellings}
                                    onChange={(event) =>
                                        setNewMisspellings(event.target.value)
                                    }
                                    placeholder="Separate with commas, e.g. expidition, expedision"
                                    className="rounded-xl border border-[var(--highlight)] bg-white px-4 py-3 text-[var(--text)] shadow-sm outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                                />
                            </label>

                            <div className="mt-8 flex items-center justify-between pt-4">
                                <span className="font-sans text-sm font-medium text-[var(--highlight)]">
                                    {hardWordMessage}
                                </span>

                                <button
                                    type="submit"
                                    className="rounded-xl border border-[var(--highlight)] bg-[var(--highlight)] px-8 py-3 font-sans font-semibold text-[var(--background)] shadow-sm transition hover:opacity-90 active:scale-95"
                                >
                                    Save Word
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}
