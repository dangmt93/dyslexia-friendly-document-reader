//? Note: Other packages we can consider: `pdfjs-dist`, `pdf-parse`, `pdf2json`

import { NextRequest, NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";
import { summarisePdfText } from "@/utils/summarisePdfText";

export const runtime = "nodejs";

/**
 * API route handler for extracting text content from an uploaded PDF file. It performs the following steps:
 * 1. Retrieves the uploaded PDF file from the request.
 * 2. Checks if the file is a valid PDF file.
 * 3. Extracts the text content from the PDF.
 * 4. Returns the extracted text along with metadata about the PDF file in the response.
 *
 * @async
 * @param {NextRequest} req - The incoming request object containing the uploaded PDF file.
 * @returns {Promise<NextResponse>} The response object containing the extracted text and metadata or an error message.
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
    try {
        const formData = await req.formData();
        const file = formData.get("file");

		console.log("Received file in API route:", file); //! For debugging, remove in production

        if (!(file instanceof File)) {
            return NextResponse.json(
                { error: "No PDF file uploaded. Expected field name: file" },
                { status: 400 },
            );
        }

        if (file.type !== "application/pdf") {
            return NextResponse.json(
                {
                    error: "Unsupported file type. Only PDF files are accepted.",
                },
                { status: 400 },
            );
        }

		// TODO: Consider other approaches to extract text while preserving formatting (e.g., line breaks, paragraphs) and handling complex PDFs (e.g., with images, tables).
		// Extract text from the PDF file
        const buffer = await file.arrayBuffer();
        const pdf = await getDocumentProxy(new Uint8Array(buffer));
        const { totalPages, text } = await extractText(pdf, {
            mergePages: true,
        });
        const summary = summarisePdfText(text);

        return NextResponse.json({
            success: true,
            metadata: {
                fileName: file.name,
                fileSize: file.size,
                pageCount: totalPages,
                // version: pdf.version,
                // info: pdf.info,
                // metadata: pdf.metadata,
            },

            content: {
                text,
                summary,
            },
        });
    } catch (error) {
        console.error("PDF extraction failed:", error); //! For debugging, remove in production

        return NextResponse.json(
            {
                error: "Failed to extract PDF content.",
                detail:
                    error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 },
        );
    }
}
