export type ExtractedPdfResponse = {
    success: boolean;
    content: {
        text: string;
        summary: string;
    };
    metadata: {
        fileName: string;
        fileSize: number;
        pageCount: number;
    };
};
