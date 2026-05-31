import { JSX } from "react";
import hardWordsData from "../../../public/data/hardWords.json";

// 1. Create a fast lookup dictionary (Map) outside the component so it only runs once.
// We map the lowercase word to its full object so we can use its data later.
const hardWordsMap = new Map(
    hardWordsData.map((item) => [item.word.toLowerCase(), item]),
);

interface HighlightedTextProps {
    text: string;
}

export default function HighlightedText({
    text,
}: HighlightedTextProps): JSX.Element {
    // 2. Split the text by word boundaries.
    // The regex /(\b[a-zA-Z'-]+\b)/ isolates words (including those with hyphens or apostrophes)
    // while keeping all the punctuation and spaces in the surrounding array slots.
    const textChunks = text.split(/(\b[a-zA-Z'-]+\b)/);

    return (
        <>
            {textChunks.map((chunk, index) => {
                const lowerChunk = chunk.toLowerCase();

                // 3. Check if the current chunk is a word in our JSON
                if (hardWordsMap.has(lowerChunk)) {
                    const wordData = hardWordsMap.get(lowerChunk);

                    return (
                        <mark
                            key={index}
                            // Using native HTML title attribute to show a tooltip on hover!
                            title={`${wordData?.part_of_speech}: ${wordData?.sample_context}`}
                            className="cursor-help rounded-md bg-[var(--highlight)]/40 px-1 font-semibold text-inherit transition-colors hover:bg-[var(--highlight)]/70"
                        >
                            {chunk}
                        </mark>
                    );
                }

                // 4. If it's not a hard word (or if it's punctuation/spaces), render it normally
                return <span key={index}>{chunk}</span>;
            })}
        </>
    );
}
