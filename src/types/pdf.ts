export type ExtractedPdfResponse = {
    content: {
        text: string;
    };
    metadata: {
        fileName: string;
        fileSize: number;
        pageCount: number;
    };
};
