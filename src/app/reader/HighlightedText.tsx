import { JSX, useMemo } from "react";
import type { HardWord } from "@/types/db";

interface HighlightedTextProps {
    text: string;
    hardWords: HardWord[];
}

export default function HighlightedText({
    text,
    hardWords,
}: HighlightedTextProps): JSX.Element {
    const hardWordsMap = useMemo(
        () =>
            new Map(
                hardWords.map((item) => [item.word.toLowerCase(), item]),
            ),
        [hardWords],
    );

    const textChunks = text.split(/(\b[a-zA-Z'-]+\b)/);

    return (
        <>
            {textChunks.map((chunk, index) => {
                const lowerChunk = chunk.toLowerCase();

                if (hardWordsMap.has(lowerChunk)) {
                    const wordData = hardWordsMap.get(lowerChunk);

                    return (
                        <mark
                            key={index}
                            title={`${wordData?.part_of_speech}: ${wordData?.sample_context}`}
                            className="cursor-help rounded-md bg-[var(--highlight)]/40 px-1 font-semibold text-inherit transition-colors hover:bg-[var(--highlight)]/70"
                        >
                            {chunk}
                        </mark>
                    );
                }

                return <span key={index}>{chunk}</span>;
            })}
        </>
    );
}