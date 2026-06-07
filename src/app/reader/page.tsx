"use client";

import { useEffect, useState, JSX } from "react";
import { ArrowLeft, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import HighlightedText from "./HighlightedText";
import type { HardWord, ReaderLayoutProfile } from "@/types/db";
import {
    addSessionHardWord,
    getSessionHardWords,
} from "@/utils/sessionHardwords";

const DEFAULT_LAYOUT_PROFILE: ReaderLayoutProfile = {
    pipeline_id: "zuco_ergonomic_baseline",
    max_characters_per_line: 80,
    max_words_per_line: 13,
    max_vertical_density: 7,
};

const DOCUMENT_LINE_HEIGHT_REM = 2.5;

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

    const [layoutProfile, setLayoutProfile] = useState<ReaderLayoutProfile>(
        DEFAULT_LAYOUT_PROFILE,
    );

    /* ================================= States ================================= */
    const [documentText, setDocumentText] = useState("");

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

    const safeParagraphCharacterLimit =
        layoutProfile.max_characters_per_line *
        layoutProfile.max_vertical_density;

    const documentViewportHeightRem =
        layoutProfile.max_vertical_density * DOCUMENT_LINE_HEIGHT_REM;

    const safeDocumentParagraphs = applySafeParagraphLimit(
        [documentText],
        safeParagraphCharacterLimit,
    );

    const [hardWords, setHardWords] = useState<HardWord[]>([]);

    const [newHardWord, setNewHardWord] = useState("");
    const [newPartOfSpeech, setNewPartOfSpeech] = useState("");
    const [newSampleContext, setNewSampleContext] = useState("");
    const [newMisspellings, setNewMisspellings] = useState("");
    const [hardWordMessage, setHardWordMessage] = useState("");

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
            {/* Top Bar - Swapped to font-sans (Lexie) */}
            <header className="sticky top-0 z-10 border-b border-[var(--highlight)] bg-[var(--background)] font-sans backdrop-blur">
                <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="flex items-center gap-2 text-[var(--text)] transition hover:cursor-pointer hover:text-[var(--highlight)]"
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
                {/* Summary Section */}
                {/* <h2 className="mb-4 font-sans text-2xl font-semibold">
                    Summary
                </h2> */}
                {/* <section className="mb-10 rounded-2xl border border-[var(--highlight)] bg-[var(--background)] p-6 shadow-sm">
                    <p className="text-lg leading-8">
                        <HighlightedText text={summaryText} />
                    </p>
                </section> */}

                {/* Swapped to font-sans (Lexie) */}

                <section className="mb-10 rounded-2xl border-2 border-[var(--highlight)] bg-[var(--background)] p-6">
                    <h2 className="mb-4 font-sans text-2xl font-semibold">
                        Add a Hard Word
                    </h2>

                    <form onSubmit={handleAddHardWord} className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <label className="flex flex-col gap-2">
                                <span className="font-sans font-medium">
                                    Word
                                </span>
                                <input
                                    value={newHardWord}
                                    onChange={(event) =>
                                        setNewHardWord(event.target.value)
                                    }
                                    placeholder="e.g. expedition"
                                    className="rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                                />
                            </label>

                            <label className="flex flex-col gap-2">
                                <span className="font-sans font-medium">
                                    Part of speech
                                </span>
                                <input
                                    value={newPartOfSpeech}
                                    onChange={(event) =>
                                        setNewPartOfSpeech(event.target.value)
                                    }
                                    placeholder="e.g. noun, verb, adjective"
                                    className="rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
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
                                className="rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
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
                                className="rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-4 py-3 text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--highlight)]"
                            />
                        </label>

                        <button
                            type="submit"
                            className="rounded-xl border border-[var(--highlight)] bg-[var(--highlight)] px-5 py-3 font-sans font-semibold text-[var(--text)] transition hover:opacity-90"
                        >
                            Add Hard Word
                        </button>

                        {hardWordMessage ? (
                            <p className="font-sans text-sm">
                                {hardWordMessage}
                            </p>
                        ) : null}
                    </form>
                </section>

                <h2 className="mb-6 font-sans text-2xl font-semibold">
                    Full Document
                </h2>

                <section className="rounded-2xl border-2 border-[var(--highlight)] bg-white p-8">
                    <div
                        className="mx-auto max-w-[80ch] max-w-full overflow-y-auto pr-4 text-lg leading-10"
                        style={{
                            maxHeight: `${documentViewportHeightRem}rem`,
                        }}
                        aria-label={`Scrollable document reader.`}
                    >
                        <article className="font-secondary space-y-6">
                            {safeDocumentParagraphs.map((paragraph, index) => (
                                <p key={`${index}-${paragraph.slice(0, 20)}`}>
                                    {/* Pass the paragraph string into our new highlighter */}
                                    <HighlightedText
                                        text={paragraph}
                                        hardWords={hardWords}
                                    />
                                </p>
                            ))}
                        </article>
                    </div>
                </section>
            </div>
        </main>
    );
}
