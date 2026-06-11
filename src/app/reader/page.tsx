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

/* --- LAYOUT CONSTANTS & MATH --- */
const MAX_CHARACTERS_PER_LINE = 80;
const MAX_VERTICAL_DENSITY_LINES = 7;

const DOCUMENT_LINE_HEIGHT_REM = 3;
const DOCUMENT_VIEWPORT_HEIGHT_REM =
    MAX_VERTICAL_DENSITY_LINES * DOCUMENT_LINE_HEIGHT_REM; // 21rem

// The massive top and bottom whitespace (4rem = 64px = h-16)
const VERTICAL_PADDING_REM = 4;
// The full physical height of the white box
const TOTAL_CONTAINER_HEIGHT_REM =
    DOCUMENT_VIEWPORT_HEIGHT_REM + VERTICAL_PADDING_REM * 2; // 29rem

const DEFAULT_LAYOUT_PROFILE: ReaderLayoutProfile = {
    pipeline_id: "zuco_ergonomic_baseline",
    max_characters_per_line: 80,
    max_words_per_line: 13,
    max_vertical_density: 7,
};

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
    const [documentText, setDocumentText] = useState("");
    const [scrollProgress, setScrollProgress] = useState(0);
    const [hardWords, setHardWords] = useState<HardWord[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [newHardWord, setNewHardWord] = useState("");
    const [newPartOfSpeech, setNewPartOfSpeech] = useState("");
    const [newSampleContext, setNewSampleContext] = useState("");
    const [newMisspellings, setNewMisspellings] = useState("");
    const [hardWordMessage, setHardWordMessage] = useState("");

    useEffect(() => {
        if (typeof window !== "undefined") {
            const storedText = localStorage.getItem("text");
            if (storedText) {
                setDocumentText(storedText);
            }
        }
    }, []);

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

    const safeParagraphCharacterLimit =
        layoutProfile.max_characters_per_line *
        layoutProfile.max_vertical_density;

    const safeDocumentParagraphs = applySafeParagraphLimit(
        [documentText],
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

            <div className="mx-auto my-10 w-full px-6 lg:px-12">
                {/* --- Custom Progress Bar --- */}
                <div className="mx-auto mb-8 flex w-full max-w-full flex-col gap-3">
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
                    </div>{" "}
                    {/* <--- THIS CLOSING DIV WAS MISSING */}
                    {/* The Outer Container */}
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

                {/* Header with Add Hard Word Trigger Button */}
                <div className="mb-6 flex items-center justify-between">
                    <div></div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 rounded-xl border border-[var(--highlight)] bg-[var(--highlight)] px-5 py-2.5 font-sans font-semibold text-[var(--background)] shadow-sm transition hover:scale-[1.02] hover:opacity-90 active:scale-95"
                    >
                        <Plus className="h-5 w-5" />
                        Add Hard Word
                    </button>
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
                                                {/* THE FIX: hardWords prop is correctly passed here now */}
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

                    {/* LAYER 3: THE GRADIENT FADE MASKS & BORDER */}
                    <div className="pointer-events-none absolute inset-y-0 right-[4rem] left-0 z-20 overflow-hidden rounded-[2.5rem] border-2 border-[var(--highlight)]">
                        <div className="absolute top-0 right-0 left-0 h-16 bg-gradient-to-b from-[var(--background)] to-white" />
                        <div className="absolute right-0 bottom-0 left-0 h-16 bg-gradient-to-t from-[var(--background)] to-white" />
                    </div>
                </div>
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
                    <div className="relative w-full max-w-2xl rounded-3xl border-2 border-[var(--highlight)] bg-[var(--background)] p-8 shadow-2xl">
                        {/* Close Button */}
                        <button
                            onClick={() => {
                                setIsModalOpen(false);
                                setHardWordMessage(""); // Clear message on manual close
                            }}
                            className="absolute top-6 right-6 text-[var(--text)] transition hover:text-[var(--highlight)]"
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
