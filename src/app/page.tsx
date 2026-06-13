"use client";

import {
    type ChangeEvent,
    type DragEvent,
    type JSX,
    useRef,
    useState,
} from "react";
import { useRouter } from "next/navigation";
import {
    AlertTriangle,
    BookOpenCheck,
    CheckCircle2,
    Eye,
    FileText,
    Highlighter,
    Loader2,
    Sparkles,
} from "lucide-react";import { cn } from "@/lib";
import { usePdfUpload } from "@/hooks";
import { extractPdf } from "@/services";
import { Button } from "@/components";
import { MAX_FILE_SIZE_MB } from "@/constants";
import type { ExtractedPdfResponse } from "@/types/pdf";
import { RelexiaLogo } from "@/components/reLexialogo";

const VALUE_PROPOSITION = {
    headline: "Stop fighting the text.",
    subheadline:
        "Eliminate dancing letters and visual clutter with one click. A reading experience designed for dyslexic minds.",
};

/**
 * The homepage for uploading PDF files. It provides:
 * - A drag-and-drop area for users to easily upload their PDF files.
 * - A file input for users who prefer to click and select their PDF files.
 * - Validation to ensure only PDF files are accepted, with appropriate warnings for unsupported file types.
 * - A "Transform" button (once a valid PDF is uploaded) that initiates the transformation process.
 *
 * @returns {JSX.Element} The homepage component.
 */
export default function HomePage(): JSX.Element {
    /* ================================= States ================================= */
    const [isDragging, setIsDragging] = useState(false); // Track drag state
    const [isTransforming, setIsTransforming] = useState(false); // Track transformation state
    const [transformWarning, setTransformWarning] = useState(""); // Store transformation warning message (in case transformation fails)

    /* ================================= Hooks ================================= */
    const router = useRouter();
    const uploadSectionRef = useRef<HTMLElement | null>(null); // Ref for upload section to scroll into view when "Start Uploading" is clicked
    const fileInputRef = useRef<HTMLInputElement | null>(null); // Ref for file input to trigger click programmatically
    const { file, uploadWarning, isUploading, handleFileUpload } =
        usePdfUpload();

    /* ================================= Handlers ================================= */
    /**
     * Handles the click event for the "How to Use" button,
     * which navigates the user to the "/howto" page.
     *
     * @returns {void} This function does not return anything.
     */
    const handleHowToClick = (): void => {
        router.push("/howto");
    };

    /**
     * Handles the click event for the "Start Uploading" button,
     * which scrolls the page down to the upload section smoothly.
     *
     * @returns {void} This function does not return anything.
     */
    const handleStartUploadingClick = (): void => {
        uploadSectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    /**
     * Handles the drop event for the drag-and-drop area.
     *
     * Note: The actual file validation and setting is handled in the `handleFileUpload` function.
     *
     * @param {DragEvent<HTMLDivElement>} event - The drag event triggered when a file is dropped into the area.
     * @returns {void} This function does not return anything.
     */
    const handleFileDrop = (event: DragEvent<HTMLDivElement>): void => {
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
     * @param {ChangeEvent<HTMLInputElement>} event - The change event triggered when a file is selected through the file input.
     * @returns {void} This function does not return anything.
     */
    const handleUploadClick = (event: ChangeEvent<HTMLInputElement>): void => {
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

        try {
            const data: ExtractedPdfResponse = await extractPdf(file);
            console.log("Extracted content:", data); //! For testing, remove in production

            // Set storage for extracted content (e.g., in context or local storage) and navigate to reader page
            localStorage.setItem("text", data.content.text);
            localStorage.setItem("summary", data.content.summary);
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
        <main className="h-screen snap-y snap-mandatory scrollbar-none overflow-y-auto scroll-smooth bg-gradient-to-b from-[var(--background)] via-[var(--highlight)]/10 to-[var(--highlight)]/25 text-[var(--text)]">
            {/* Hero Section */}
            <section className="flex min-h-screen snap-start items-center justify-center px-6">
                <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
                    <div className="mb-10">
                        <RelexiaLogo size="hero"/>
                    </div>

                    <h1 className="text-4xl leading-tight font-bold text-[var(--text)] sm:text-5xl lg:text-6xl">
                        {VALUE_PROPOSITION.headline}
                    </h1>
                    <p className="mt-4 text-2xl text-[var(--text)] sm:text-3xl">
                        {VALUE_PROPOSITION.subheadline}
                    </p>

                    <div className="mt-20 flex w-full flex-col gap-10 sm:w-auto sm:flex-row">
                        <Button variant="secondary" onClick={handleHowToClick}>
                            How to Use
                        </Button>

                        <Button onClick={handleStartUploadingClick}>
                            Start Uploading
                        </Button>
                    </div>
                </div>
            </section>

            {/* Upload Section */}
            <section
                ref={uploadSectionRef}
                className="flex min-h-screen snap-start flex-col justify-center px-6 py-16"
            >
                <h1 className="mb-10 text-center text-3xl font-bold text-[var(--text)] sm:text-4xl">
                    Upload your PDF and Read it with dyslexia-friendly support
                </h1>

                <div
                    onDrop={handleFileDrop}
                    onDragOver={(event) => event.preventDefault()}
                    onDragEnter={() => setIsDragging(true)}
                    onDragLeave={() => setIsDragging(false)}
                    className={cn(
                        "mx-auto flex min-h-96 w-full max-w-6xl flex-col items-center justify-center rounded-md border-2 border-dashed px-6 py-12 text-center transition-colors sm:min-h-130",
                        isDragging
                            ? "border-zinc-700 bg-white"
                            : "border-[var(--highlight)] bg-white",
                    )}
                >
                    <FileText className="mb-6 h-20 w-20 text-[var(--text)]" />

                    <h1 className="mb-5 text-3xl font-medium text-[var(--text)] sm:text-4xl">
                        Drop your PDF here
                    </h1>

                    <p className="mb-5 text-2xl text-[var(--text)] sm:text-3xl">
                        or
                    </p>

                    <Button
                        asLabel
                        inputProps={{
                            type: "file",
                            accept: ".pdf,application/pdf",
                            onChange: handleUploadClick,
                            disabled: isUploading || isTransforming,
                        }}
                        variant="primary"
                        disabled={isUploading || isTransforming}
                    >
                        Upload from device
                    </Button>

                    <p className="mt-10 text-xl text-[var(--text)]">
                        Only PDF files; max size {MAX_FILE_SIZE_MB}MB.
                    </p>
                    <p className="mt-5 px-4 text-center text-xl font-bold text-[var(--text)]">
                        Please do not upload PDFs containing sensitive
                        information.
                    </p>
                </div>

                {/* Uploaded File (displayed once a file is uploaded successfully) */}
                {file && (
                    <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6">
                        <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-[var(--highlight)] bg-[var(--background)] px-5 py-4">
                            <FileText className="h-10 w-10 text-[var(--text)]" />
                            {/* Uploaded file info */}
                            <div>
                                <p className="text-lg font-semibold text-[var(--text)]">
                                    {file.name}
                                </p>
                            </div>
                            <CheckCircle2 className="h-8 w-8 text-[var(--highlight)]" />
                        </div>

                        {/* Transform button */}
                        <Button
                            variant="primary"
                            onClick={handleTransformClick}
                            disabled={isTransforming}
                            className="px-10 py-3"
                        >
                            {isTransforming ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="animate-spin" />
                                    Transforming...
                                </span>
                            ) : (
                                "Create Reading View"
                            )}
                        </Button>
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
