import { ExtractedPdfResponse } from "@/types/pdf";

/**
 * Extracts text content from a PDF file by using a backend API: `/api/extract`.
 *
 * @async
 * @param {File} file - The PDF file to be processed.
 * @returns {Promise<ExtractedPdfResponse>} - A promise that resolves to the extracted content.
 */
export async function extractPdf(file: File): Promise<ExtractedPdfResponse> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/extract", {
        method: "POST",
        body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to extract PDF content.");
    }

    return data as ExtractedPdfResponse;
}