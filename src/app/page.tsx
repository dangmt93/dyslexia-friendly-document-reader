"use client";

// <<<<<<< HEAD
// import { useState } from "react";

// export default function Home() {
// 	const [file, setFile] = useState<File | null>(null);
// 	const [status, setStatus] = useState("idle");
// 	const [message, setMessage] = useState("");

// 	function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
// 		const selectedFile = event.target.files?.[0];

// 		if (!selectedFile) return;

// 		if (selectedFile.type !== "application/pdf") {
// 			setMessage("Please upload a PDF file.");
// 			setFile(null);
// 			return;
// 		}

// 		if (selectedFile.size > 10 * 1024 * 1024) {
// 			setMessage("File must be smaller than 10 MB.");
// 			setFile(null);
// 			return;
// 		}

// 		setFile(selectedFile);
// 		setMessage("");
// 	}

// 	async function handleTransform() {
// 		if (!file) {
// 			setMessage("Please choose a file first.");
// 			return;
// 		}

// 		setStatus("uploading");
// 		setMessage("");

// 		const formData = new FormData();
// 		formData.append("file", file);

// 		const response = await fetch("/api/upload", {
// 			method: "POST",
// 			body: formData,
// 		});

// 		const data = await response.json();

// 		if (!response.ok) {
// 			setStatus("error");
// 			setMessage(data.error || "Upload failed.");
// 			return;
// 		}

// 		setStatus("success");
// 		setMessage(`Upload successful. Upload ID: ${data.uploadId}`);

// 		console.log("Upload response:", data);
// 	}

// 	return (
// 		<main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 p-8">
// 			<h1 className="text-3xl font-bold text-gray-900">
// 				Dyslexia Reader Upload Test
// 			</h1>

// 			<input
// 				type="file"
// 				accept="application/pdf"
// 				onChange={handleFileChange}
// 				className="rounded border bg-white p-3"
// 			/>

// 			<button
// 				onClick={handleTransform}
// 				disabled={!file || status === "uploading"}
// 				className="rounded bg-black px-5 py-3 text-white disabled:opacity-50"
// 			>
// 				{status === "uploading" ? "Uploading..." : "Transform"}
// 			</button>

// 			{message && <p className="text-sm text-gray-700">{message}</p>}
// 		</main>
// 	);
// }

import { JSX, useState } from "react";
import { AlertTriangle, CheckCircle2, FileText } from "lucide-react";
import { cn } from "../lib";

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
    const [status, setStatus] = useState("");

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
    async function handleFileUpload(uploadedFile: File) {
        setStatus("");
        const isValid = validatePDF(uploadedFile);

        if (!isValid) return;

        const formData = new FormData();
        formData.append("file", uploadedFile);

        const response = await fetch("/api/upload", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
            setWarning(data.error || "Upload failed.");
            return;
        }

        setStatus(data.originalName);
        // setWarning(`Upload successful. Upload ID: ${data.uploadId}`);

        console.log("Upload response:", data);
    }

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
     *
     * @returns {void} This function does not return anything.
     */
    const handleTransform = (): void => {
        if (!file) return;

        setIsTransforming(true); // Set transforming state to disable the button and show loading state
        console.log("Transforming:", file.name); //! For testing, remove in production

        // TODO: Call server API to transform the uploaded PDF and handle the response (e.g., navigate to reader page with transformed data)
    };

    return (
        // TODO: Update bg, text colors, and typography when themes are implemented (for dyslexia-friendly design)
        <main className="min-h-screen bg-zinc-100">
            {/* Upload Section */}
            <section className="mx-6 mt-20">
                <div
                    onDrop={handleDrop}
                    onDragOver={(event) => event.preventDefault()}
                    onDragEnter={() => setIsDragging(true)}
                    onDragLeave={() => setIsDragging(false)}
                    className={cn(
                        "mx-auto flex min-h-130 w-full max-w-6xl flex-col items-center justify-center rounded-md border-2 border-dashed transition-colors",
                        isDragging
                            ? "border-zinc-700 bg-zinc-200"
                            : "border-zinc-400 bg-zinc-100",
                    )}
                >
                    <FileText className="mb-6 h-20 w-20 text-zinc-700" />

                    <h1 className="mb-5 text-4xl font-medium text-zinc-900">
                        Drag & Drop PDF file
                    </h1>

                    <p className="mb-5 text-3xl text-zinc-700">or</p>

                    <label className="cursor-pointer border-2 border-zinc-700 bg-zinc-200 px-8 py-3 text-2xl font-medium transition hover:bg-zinc-300">
                        Upload PDF
                        <input
                            type="file"
                            accept=".pdf,application/pdf"
                            className="hidden"
                            onChange={handleUploadClick}
                        />
                    </label>

                    <p className="mt-5 text-lg text-zinc-500">
                        Only PDF files are supported.
                    </p>
                </div>

                {/* Uploaded File (displayed once a file is uploaded successfully) */}
                {status && (
                    <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6">
                        <div className="flex w-full items-center justify-between rounded-xl border border-green-400 bg-green-50 px-5 py-4">
                            <div className="flex items-center gap-4">
                                <FileText className="h-10 w-10 text-green-700" />

                                {/* Uploaded file info */}
                                <div>
                                    <p className="text-lg font-semibold text-zinc-900">
                                        {status}
                                    </p>
                                </div>
                            </div>

                            <CheckCircle2 className="h-8 w-8 text-green-600" />
                        </div>

                        {/* Transform button */}
                        <button
                            onClick={handleTransform}
                            disabled={isTransforming}
                            className="border-2 border-zinc-700 bg-zinc-200 px-10 py-3 text-2xl font-medium transition hover:bg-zinc-300 disabled:opacity-60"
                        >
                            {isTransforming ? "Transforming..." : "Transform"}
                        </button>
                    </div>
                )}

                {/* Warning (displayed when an unsupported file type is uploaded) */}
                {warning && (
                    <div className="mx-auto mt-10 flex max-w-4xl items-start gap-4 rounded-xl border border-yellow-500 bg-yellow-50 px-5 py-5">
                        <AlertTriangle className="mt-1 h-8 w-8 shrink-0 text-yellow-700" />

                        <div className="flex-1">
                            <p className="text-xl font-semibold text-zinc-900">
                                Unsupported file type
                            </p>

                            <p className="mt-1 text-zinc-700">{warning}</p>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
}
