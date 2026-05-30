"use client";

import { JSX, useState, useEffect } from "react";
import { AlertTriangle, CheckCircle2, FileText, Paintbrush, Loader2, BookOpen } from "lucide-react";
import { cn } from "../lib";

type ThemeType = "warm_cream_matrix" | "aqua_blue_matrix" | "mint_matrix";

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
    const [file, setFile] = useState<File | null>(null); // Store uploaded file temporarily (not transformed yet)
    const [warning, setWarning] = useState(""); // Store warning message
    const [isDragging, setIsDragging] = useState(false); // Track drag state
    const [isTransforming, setIsTransforming] = useState(false); // Track transformation state
    
    // Success framework tracking to swap views seamlessly
    const [isTransformed, setIsTransformed] = useState(false);
    const [documentId, setDocumentId] = useState<string | null>(null);

    /**
     * Validates if the uploaded file is a PDF.
     * - If not, it sets an appropriate warning message and clears the file state.
     * - If valid, it clears any existing warnings and allows the file to be set for transformation.
     *
     * @param {File} uploadedFile - The file to validate.
     * @returns {boolean} True if the file is a valid PDF, false otherwise.
     */
    const validatePDF = (uploadedFile: File): boolean => {
        const isPDF =
            uploadedFile.type === "application/pdf" ||
            uploadedFile.name.toLowerCase().endsWith(".pdf");

        if (!isPDF) {
            setWarning("Only PDF files are supported."); // Set warning message here
            setFile(null);
            return false;
        }

        setWarning("");
        return true;
    };

    /**
     * Handles the file upload process.
     * - Validates the uploaded file.
     * - If valid, sets the file state for transformation.
     * - If invalid, the validation function will handle setting the warning and clearing the file state.
     *
     * @param {File} uploadedFile - The file to upload.
     */
    const handleFileUpload = (uploadedFile: File) => {
        const isValid = validatePDF(uploadedFile);

        if (!isValid) return;

        // Set file for transformation
        setFile(uploadedFile);
        console.log("PDF uploaded:", uploadedFile.name); //! For testing, remove in production
    };

    /**
     * Handles the drop event for the drag-and-drop area.
     *
     * Note: The actual file validation and setting is handled in the `handleFileUpload` function.
     *
     * @param {React.DragEvent<HTMLDivElement>} event - The drag event triggered when a file is dropped into the area.
     * @returns {void} This function does not return anything.
     */
    const handleDrop = (event: React.DragEvent<HTMLDivElement>): void => {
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
     * Combines your API route logic directly into the user interface loop.
     *
     * @returns {void} This function does not return anything.
     */
    const handleTransform = async (): Promise<void> => {
        if (!file) return;

        setIsTransforming(true); // Set transforming state to disable the button and show loading state
        setWarning(""); // Clear stale errors
        console.log("Transforming:", file.name); //! For testing, remove in production

        const formData = new FormData();
        formData.append("file", file);

        try {
            // Dispatches raw network payload directly to route_2.ts handler endpoint
            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                // If route_2.ts rejects file size limits or extension signatures, intercept details here
                throw new Error(data.error || "Failed to transform the selected document.");
            }

            // Lock values upon network success and reveal clean active reader workspace canvas
            setDocumentId(data.uploadId);
            setIsTransformed(true);
        } catch (error: any) {
            setWarning(error.message || "A backend server error occurred during rendering transformations.");
            setFile(null); // Clear broken file attachments out of local loop
        } finally {
            setIsTransforming(false); // Release processing animation loop toggles
        }
    };

    return (
        <main className="flex-1 pb-20">
            <section className="mx-6 mt-10">
                {!isTransformed ? (
                    /* VIEW 1: Document Upload Container Area Box */
                    <div
                        onDrop={handleDrop}
                        onDragOver={(event) => event.preventDefault()}
                        onDragEnter={() => setIsDragging(true)}
                        onDragLeave={() => setIsDragging(false)}
                        className={cn(
                            "mx-auto flex min-h-130 w-full max-w-6xl flex-col items-center justify-center rounded-md border-2 border-dashed transition-colors",
                            isDragging
                                ? "border-zinc-700 bg-zinc-200/50"
                                : "border-current/20 bg-white/10", // Using context opacity filters instead of hard bg-zinc-100 colors
                        )}
                    >
                        <FileText className="mb-6 h-20 w-20 text-[var(--text)]" />

                        <h1 className="mb-5 text-4xl font-medium text-[var(--text)] text-center px-4">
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
                            />
                        </label>

                        <p className="mt-5 text-lg text-[var(--text)]">
                            Only PDF files are supported.
                        </p>
                    </div>
                ) : (
                    /* VIEW 2: Upload Success Dashboard Canvas */
                    <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center rounded-md border-2 border-[var(--highlight)] bg-white/10 p-12 transition-all">
                        <div className="w-full flex flex-col items-start gap-4">
                            <div className="flex items-center gap-3 border-b-2 border-[var(--highlight)] pb-4 w-full text-[var(--text)]">
                                <BookOpen className="h-8 w-8" />
                                <h1 className="text-2xl font-bold tracking-wide">
                                    Dyslexia Workspace Canvas Active
                                </h1>
                                <span className="ml-auto text-xs font-mono font-bold opacity-60">
                                    ID: {documentId?.slice(0, 8)}...
                                </span>
                            </div>

                            <div className="flex items-center gap-3 text-emerald-800 bg-emerald-100 border-2 border-emerald-300 rounded-md p-4 w-full font-semibold text-lg">
                                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                                <div>Your layout matrix has transformed successfully! Ready for parser content streaming maps.</div>
                            </div>

                            <article className="mt-4 text-xl leading-relaxed text-[var(--text)] font-custom w-full">
                                <p className="italic opacity-60 text-lg">
                                    Document content processing layer verified. Parsed paragraph nodes are ready to stream inside this container block.
                                </p>
                            </article>

                            <button
                                onClick={() => {
                                    setIsTransformed(false);
                                    setFile(null);
                                }}
                                className="mt-8 border-2 border-[var(--text)] bg-[var(--background)] px-6 py-2 text-lg font-medium text-[var(--text)] transition hover:opacity-85 cursor-pointer"
                            >
                                Reset & Upload Another Document
                            </button>
                        </div>
                    </div>
                )}

                {file && !isTransformed && (
                    <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6">
                        <div className="flex w-full items-center justify-between rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-5 py-4">
                            <div className="flex items-center gap-4">
                                <FileText className="h-10 w-10 text-[var(--text)]" />

                                <div>
                                    <p className="text-lg font-semibold text-[var(--text)] max-w-sm truncate">
                                        {file.name}
                                    </p>
                                </div>
                            </div>

                            <CheckCircle2 className="h-8 w-8 text-[var(--highlight)]" />
                        </div>

                        <button
                            onClick={handleTransform}
                            disabled={isTransforming}
                            className="flex items-center justify-center gap-3 border-2 border-[var(--highlight)] bg-[var(--highlight)] px-10 py-3 text-2xl font-medium text-[var(--text)] transition hover:opacity-90 disabled:opacity-60 min-w-[220px]"
                        >
                            {isTransforming ? (
                                <>
                                    <Loader2 className="h-6 w-6 animate-spin" />
                                    <span>Transforming...</span>
                                </>
                            ) : (
                                "Transform"
                            )}
                        </button>
                    </div>
                )}

                {warning && !isTransformed && (
                    <div className="mx-auto mt-10 flex max-w-4xl items-start gap-4 rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-5 py-5">
                        <AlertTriangle className="mt-1 h-8 w-8 shrink-0 text-[var(--highlight)]" />

                        <div className="flex-1">
                            <p className="text-xl font-semibold text-[var(--text)]">
                                Problem Processing Document
                            </p>

                            <p className="mt-1 text-[var(--text)]">{warning}</p>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
}