import { SummarizerManager } from "node-summarizer";

const MIN_SUMMARY_SENTENCES = 2;
const MAX_SUMMARY_SENTENCES = 12;

function normaliseExtractedText(text: string): string {
    return text
        .replace(/\r\n/g, "\n")
        .replace(/\r/g, "\n")
        .replace(/\s+/g, " ")
        .trim();
}

function cleanSummarySpacing(text: string): string {
    return text
        .replace(/\s+/g, " ")
        .replace(/([.!?])(?=[A-Z])/g, "$1 ")
        .trim();
}

function countWords(text: string): number {
    return text
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
}

function countSentences(text: string): number {
    return text
        .split(/(?<=[.!?])\s+|(?<=[.!?])(?=[A-Z])/)
        .map((sentence) => sentence.trim())
        .filter(Boolean).length;
}

function getDynamicSummarySentenceCount(text: string): number {
    const wordCount = countWords(text);

    if (wordCount < 300) {
        return 2;
    }

    if (wordCount < 500) {
        return 3;
    }

    if (wordCount < 800) {
        return 4;
    }

    if (wordCount < 1200) {
        return 5;
    }

    if (wordCount < 1500) {
        return 6;
    }

    if (wordCount < 2000) {
        return 7;
    }

    if (wordCount < 2500) {
        return 8;
    }

    if (wordCount < 3000) {
        return 9;
    }

    if (wordCount < 5000) {
        return 10;
    }

    return 12;
}

export function summarisePdfText(text: string): string {
    const normalisedText = normaliseExtractedText(text);

    if (!normalisedText) {
        return "";
    }

    const sentenceCountInText = countSentences(normalisedText);
    const summarySentenceCount = Math.min(
        getDynamicSummarySentenceCount(normalisedText),
        sentenceCountInText,
        MAX_SUMMARY_SENTENCES,
    );

    const finalSentenceCount = Math.max(
        MIN_SUMMARY_SENTENCES,
        summarySentenceCount,
    );

    if (sentenceCountInText <= finalSentenceCount) {
        return cleanSummarySpacing(normalisedText);
    }

    try {
        const summarizer = new SummarizerManager(
            normalisedText,
            finalSentenceCount,
        );

        const result = summarizer.getSummaryByFrequency();

        return cleanSummarySpacing(result.summary || "");
    } catch (error) {
        console.error("Summary generation failed:", error);

        return "";
    }
}