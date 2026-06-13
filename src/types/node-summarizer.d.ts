declare module "node-summarizer" {
    export class SummarizerManager {
        constructor(textToSummarize: string, numberOfSentences: number);

        getSummaryByFrequency(): {
            summary: string;
            sentence_list?: string[];
            weighted_map?: Map<string, number>;
            sorted_sentences?: string[];
        };

        getSummaryByRank(): Promise<{
            summary: string;
            sentence_list?: string[];
            nouns_and_adjactive_map?: Map<string, string[]>;
        }>;
    }
}