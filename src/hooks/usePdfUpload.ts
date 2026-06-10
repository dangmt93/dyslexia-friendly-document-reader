import { useState } from "react";
import { isValidPdf, isFileSizeValid } from "@/utils";
import { MAX_FILE_SIZE_MB } from "@/constants/pdf";

/**
 * Custom hook for managing PDF file uploads. It provides:
 * - States for the uploaded file, upload warning message, and upload status.
 * - A handler function to process file uploads, including validation for PDF files.
 * - A reset function to clear the uploaded file and any warnings, allowing users to start a new upload process.
 *
 * @returns {Object} An object containing:
 * - {File | null} `file` - The uploaded file, or null if no file is uploaded.
 * - {string} `uploadWarning` - Any upload warning messages.
 * - {boolean} `isUploading` - The upload status.
 * - {function} `handleFileUpload` - Function to handle file uploads.
 * - {function} `resetUpload` - Utility function to reset the upload state and clear any warnings.
 */
export function usePdfUpload(): {
    file: File | null;
    uploadWarning: string;
    isUploading: boolean;
    handleFileUpload: (file: File) => Promise<void>;
    resetUpload: () => void;
} {
    const [file, setFile] = useState<File | null>(null); // Store uploaded file temporarily (not transformed yet)
    const [uploadWarning, setUploadWarning] = useState(""); // Store warning message
    const [isUploading, setIsUploading] = useState(false); // Track upload state

	// Handles the file upload process, including validation for PDF files and setting the file state for later transformation
    async function handleFileUpload(file: File) {
        setUploadWarning(""); // Clear previous warnings
        setIsUploading(true); // Start upload process indicator

        try {
            if (!isValidPdf(file)) {
                setUploadWarning("Only PDF files are supported.");
                setFile(null); // Clear the file
                return;
            }

            if (!isFileSizeValid(file)) {
                setUploadWarning(`File size exceeds the maximum limit of ${MAX_FILE_SIZE_MB} MB.`);
                setFile(null); // Clear the file
                return;
            }

            setFile(file); // Store the file for later use in transformation
            console.log("File uploaded successfully (in handleFileUpload):", file); //! For debugging, remove in production
        } catch (error) {
            setUploadWarning(
                error instanceof Error ? error.message : "Upload failed.",
            );
        } finally {
            setIsUploading(false); // End upload process indicator
        }
    }

	// Utility function: Resets the upload state, clearing the file and any warnings
    function resetUpload() {
        setFile(null);
        setUploadWarning("");
    }

    return {
        file,
        uploadWarning,
        isUploading,
        handleFileUpload,
        resetUpload,
    };
}
