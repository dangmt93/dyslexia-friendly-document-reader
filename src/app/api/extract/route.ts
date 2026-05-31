// app/api/pdf/extract/route.ts
import { NextRequest, NextResponse } from "next/server";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { PDFParse } from "pdf-parse";
// import pdf from "pdf-parse";
import { extractText, getDocumentProxy } from "unpdf";

export const runtime = "nodejs";
// pdfjsLib.GlobalWorkerOptions.workerSrc = "";

type TextBlock = {
    text: string;
    page: number;
    x: number;
    y: number;
    width: number;
    height: number;
    fontName?: string;
};

type PageResult = {
    page: number;
    width: number;
    height: number;
    text: string;
    blocks: TextBlock[];
};

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file");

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

        // const buffer = Buffer.from(await file.arrayBuffer());

        // const parser = new PDFParse({
        //     data: buffer,
        // });
        // const result = await parser.getText();
        // // const pdfData = await pdf(buffer);
        // console.log(result);

        const buffer = await file.arrayBuffer();
        const pdf = await getDocumentProxy(new Uint8Array(buffer));
        const { totalPages, text } = await extractText(pdf, {
            mergePages: true,
        });

		console.log("test");
        console.log(`Total pages: ${totalPages}`);
        console.log(text);

        return NextResponse.json({
            success: true,

            // metadata: {
            //     fileName: file.name,
            //     fileSize: file.size,
            //     pageCount: pdfData.numpages,
            //     version: pdfData.version,
            //     info: pdfData.info,
            //     metadata: pdfData.metadata,
            // },

            content: {
                text: text,
            },
        });

        // const arrayBuffer = await file.arrayBuffer();
        // const uint8Array = new Uint8Array(arrayBuffer);

        // const pdf = await pdfjsLib.getDocument({
        //     data: uint8Array,
        //     useWorkerFetch: false,
        //     isEvalSupported: false,
        //     disableFontFace: true,
        // }).promise;

        // const pages: PageResult[] = [];

        // for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        //     const page = await pdf.getPage(pageNum);
        //     const viewport = page.getViewport({ scale: 1 });

        //     const textContent = await page.getTextContent();

        //     const blocks: TextBlock[] = textContent.items
        //         .filter(
        //             (item: any) =>
        //                 typeof item.str === "string" && item.str.trim(),
        //         )
        //         .map((item: any) => {
        //             const [, , , , x, y] = item.transform;

        //             return {
        //                 text: item.str,
        //                 page: pageNum,
        //                 x,
        //                 y,
        //                 width: item.width ?? 0,
        //                 height: item.height ?? 0,
        //                 fontName: item.fontName,
        //             };
        //         });

        //     pages.push({
        //         page: pageNum,
        //         width: viewport.width,
        //         height: viewport.height,
        //         text: blocks.map((b) => b.text).join(" "),
        //         blocks,
        //     });
        // }

        // return NextResponse.json({
        //     fileName: file.name,
        //     pageCount: pdf.numPages,
        //     pages,
        //     note: "Text blocks include page number and approximate PDF coordinates. Embedded image extraction requires additional PDF operator parsing or a specialised library.",
        // });
    } catch (error) {
        console.error("PDF extraction failed:", error);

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
