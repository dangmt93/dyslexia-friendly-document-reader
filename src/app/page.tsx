"use client";

import { JSX, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, FileText, Loader2 } from "lucide-react";
import { cn } from "@/lib";
import { usePdfUpload } from "@/hooks";
import { extractPdf } from "@/services";
import type { ExtractedPdfResponse } from "@/types/pdf";

/**
 * The homepage for uploading PDF files. It provides:
 * - A drag-and-drop area for users to easily upload their PDF files.
 * - A file input for users who prefer to click and select their PDF files.
 * - Validation to ensure only PDF files are accepted, with appropriate warnings for unsupported file types.
 * - A "Transform" button (once a valid PDF is uploaded) that initiates the transformation process.
 *
 * @returns {JSX.Element} The upload page component.
 */
export default function UploadPage(): JSX.Element {
    /* ================================= States ================================= */
    const [isDragging, setIsDragging] = useState(false); // Track drag state
    const [isTransforming, setIsTransforming] = useState(false); // Track transformation state
    const [transformWarning, setTransformWarning] = useState(""); // Store transformation warning message (in case transformation fails)

    /* ================================= Hooks ================================= */
    const router = useRouter();
    const { file, uploadWarning, isUploading, handleFileUpload, resetUpload } =
        usePdfUpload();

    /* ================================= Handlers ================================= */
    /**
     * Handles the drop event for the drag-and-drop area.
     *
     * Note: The actual file validation and setting is handled in the `handleFileUpload` function.
     *
     * @param {React.DragEvent<HTMLDivElement>} event - The drag event triggered when a file is dropped into the area.
     * @returns {void} This function does not return anything.
     */
    const handleFileDrop = (event: React.DragEvent<HTMLDivElement>): void => {
        event.preventDefault(); // Prevent default behavior to allow dropping
        setIsDragging(false); // Reset dragging state

        const uploadedFile = event.dataTransfer.files?.[0]; // Get the first file from the dropped files

        // Handle file upload (validation and setting)
        if (uploadedFile) {
            handleFileUpload(uploadedFile);
        }
    };

    /**
     * Handles the change event for the file input when a user clicks the "Upload PDF" button and selects a file.
     *
     * Note: The actual file validation and setting is handled in the `handleFileUpload` function.
     *
     * @param {React.ChangeEvent<HTMLInputElement>} event - The change event triggered when a file is selected through the file input.
     * @returns {void} This function does not return anything.
     */
    const handleUploadClick = (event: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = event.target.files?.[0]; // Get the first selected file

        // Handle file upload (validation and setting)
        if (uploadedFile) {
            handleFileUpload(uploadedFile);
        }
    };

    /**
     * Handles the transformation process when the "Transform" button is clicked.
     *
     * @returns {void} This function does not return anything.
     */
    const handleTransformClick = async (): Promise<void> => {
        if (!file) return;

        console.log("Transforming:", file.name); //! For testing, remove in production
        setTransformWarning(""); // Clear previous warnings
        setIsTransforming(true); // Start transformation process indicator

        // TODO: Call server API to transform the uploaded PDF and handle the response (e.g., navigate to reader page with transformed data)
        try {
            const data: ExtractedPdfResponse = await extractPdf(file);
            console.log("Extracted content:", data); //! For testing, remove in production

            // Set storage for extracted content (e.g., in context or local storage) and navigate to reader page
            localStorage.setItem("text", JSON.stringify(data.content.text));
            router.push("/reader");
        } catch (error) {
            setTransformWarning(
                error instanceof Error
                    ? error.message
                    : "Failed to transform PDF.",
            );
            console.error("PDF transformation failed:", error); //! For debugging, remove in production
        } finally {
            setIsTransforming(false); // End transformation process indicator
        }
    };

    return (
        // TODO: Update bg, text colors, and typography when themes are implemented (for dyslexia-friendly design)
        <main className="min-h-screen bg-[var(--background)] text-[var(--text)]">
            {/* Upload Section */}
            <section className="mx-6 mt-20">
                <div
                    onDrop={handleFileDrop}
                    onDragOver={(event) => event.preventDefault()}
                    onDragEnter={() => setIsDragging(true)}
                    onDragLeave={() => setIsDragging(false)}
                    className={cn(
                        "mx-auto flex min-h-130 w-full max-w-6xl flex-col items-center justify-center rounded-md border-2 border-dashed text-center transition-colors",
                        isDragging
                            ? "border-zinc-700 bg-white"
                            : "border-[var(--highlight)] bg-white",
                    )}
                >
                    <FileText className="mb-6 h-20 w-20 text-[var(--text)]" />

                    <h1 className="mb-5 text-4xl font-medium text-[var(--text)]">
                        Drag & Drop PDF file
                    </h1>

                    <p className="mb-5 text-3xl text-[var(--text)]">or</p>

                    <label className="cursor-pointer border-2 border-[var(--highlight)] bg-[var(--highlight)] px-8 py-3 text-2xl font-medium text-[var(--text)] transition hover:opacity-90">
                        Upload PDF
                        <input
                            type="file"
                            accept=".pdf,application/pdf"
                            className="hidden"
                            onChange={handleUploadClick}
                            disabled={isUploading || isTransforming}
                        />
                    </label>

                    <p className="mt-5 text-lg text-[var(--text)]">
                        Only PDF files are supported.
                    </p>
                </div>

                {/* Disclaimer */}
                <p className="mx-auto mt-4 max-w-2xl text-center text-[var(--text)]">
                    Disclaimer: By using this service, you agree that your uploaded PDF files are free of any sensitive information..
                </p>

                {/* Uploaded File (displayed once a file is uploaded successfully) */}
                {file && (
                    <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6">
                        <div className="flex w-full items-center justify-between rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-5 py-4">
                            <div className="flex items-center gap-4">
                                <FileText className="h-10 w-10 text-[var(--text)]" />

                                {/* Uploaded file info */}
                                <div>
                                    <p className="text-lg font-semibold text-[var(--text)]">
                                        {file.name}
                                    </p>
                                </div>
                            </div>

                            <CheckCircle2 className="h-8 w-8 text-[var(--highlight)]" />
                        </div>

                        {/* Transform button */}
                        <button
                            type="button"
                            onClick={handleTransformClick}
                            disabled={isTransforming}
                            className="border-2 border-[var(--highlight)] bg-[var(--highlight)] px-10 py-3 text-2xl font-medium text-[var(--text)] transition hover:opacity-90 disabled:opacity-60"
                        >
                            {isTransforming ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="animate-spin" />{" "}
                                    Transforming...
                                </span>
                            ) : (
                                "Transform"
                            )}
                        </button>
                    </div>
                )}

                {/* Upload Warning (displayed when an unsupported file type is uploaded) */}
                {uploadWarning && (
                    <div className="mx-auto mt-10 flex max-w-4xl items-start gap-4 rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-5 py-5">
                        <AlertTriangle className="mt-1 h-8 w-8 shrink-0 text-[var(--highlight)]" />

                        <div className="flex-1">
                            <p className="text-xl font-semibold text-[var(--text)]">
                                Unsupported file type
                            </p>

                            <p className="mt-1 text-[var(--text)]">
                                {uploadWarning}
                            </p>
                        </div>
                    </div>
                )}

                {/* Transform Warning (displayed when transform process fails) */}
                {transformWarning && (
                    <div className="mx-auto mt-10 flex max-w-4xl items-start gap-4 rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-5 py-5">
                        <AlertTriangle className="mt-1 h-8 w-8 shrink-0 text-[var(--highlight)]" />

                        <div className="flex-1">
                            <p className="text-xl font-semibold text-[var(--text)]">
                                Transformation Failed
                            </p>

                            <p className="mt-1 text-[var(--text)]">
                                {transformWarning}
                            </p>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
}
