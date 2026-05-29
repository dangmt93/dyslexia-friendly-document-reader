import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_MIME_TYPES = ["application/pdf"];
const ALLOWED_EXTENSIONS = [".pdf"];

function sanitizeFileName(fileName: string) {
    return fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
}

export async function POST(request: NextRequest) {
    try {
        const contentType = request.headers.get("content-type");

        if (!contentType?.includes("multipart/form-data")) {
            return NextResponse.json(
                {
                    error: "Invalid request type. Expected multipart/form-data.",
                },
                { status: 400 },
            );
        }

        const formData = await request.formData();
        const uploadedFile = formData.get("file");

        if (!(uploadedFile instanceof File)) {
            return NextResponse.json(
                { error: "No valid file was uploaded." },
                { status: 400 },
            );
        }

        if (uploadedFile.size === 0) {
            return NextResponse.json(
                { error: "Uploaded file is empty." },
                { status: 400 },
            );
        }

        if (uploadedFile.size > MAX_FILE_SIZE) {
            return NextResponse.json(
                { error: "File is too large. Maximum allowed size is 10 MB." },
                { status: 413 },
            );
        }

        if (!ALLOWED_MIME_TYPES.includes(uploadedFile.type)) {
            return NextResponse.json(
                { error: "Only PDF files are supported." },
                { status: 415 },
            );
        }

        const originalName = sanitizeFileName(uploadedFile.name);
        const extension = path.extname(originalName).toLowerCase();

        if (!ALLOWED_EXTENSIONS.includes(extension)) {
            return NextResponse.json(
                { error: "Only .pdf files are supported." },
                { status: 415 },
            );
        }

        const uploadId = crypto.randomUUID();
        const storedFileName = `${uploadId}${extension}`;

        const uploadDirectory = path.join(process.cwd(), "public", "pdfs");
        // await mkdir(uploadDirectory, { recursive: true });

        const fileBytes = await uploadedFile.arrayBuffer();
        const fileBuffer = Buffer.from(fileBytes);

        const filePath = path.join(uploadDirectory, storedFileName);
        await writeFile(filePath, fileBuffer);

        return NextResponse.json(
            {
                message: "File uploaded successfully.",
                uploadId,
                originalName,
                storedFileName,
                size: uploadedFile.size,
                type: uploadedFile.type,
            },
            { status: 200 },
        );
    } catch (error) {
        console.error("Upload failed:", error);

        return NextResponse.json(
            { error: "Something went wrong while uploading the file." },
            { status: 500 },
        );
    }
}
