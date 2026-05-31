import { useState } from "react";
import { isValidPdf } from "../utils";

export function usePdfUpload() {
    const [file, setFile] = useState<File | null>(null); // Store uploaded file temporarily (not transformed yet)
    const [uploadWarning, setUploadWarning] = useState(""); // Store warning message
    const [isUploading, setIsUploading] = useState(false); // Track upload state

    async function handleFileUpload(file: File) {
        setUploadWarning("");	// Clear previous warnings
        setIsUploading(true); // Start upload process indicator

        try {
            if (!isValidPdf(file)) {
                setUploadWarning("Only PDF files are supported.");
                setFile(null); // Clear the file
                return;
            }

            setFile(file); // Store the file for later use in transformation
			console.log("File uploaded successfully:", file); //! For debugging, remove in production

        } catch (error) {
            setUploadWarning(
                error instanceof Error ? error.message : "Upload failed.",
            );
        } finally {
            setIsUploading(false); // End upload process indicator
        }
    }

    return {
        file,
        uploadWarning,
        isUploading,
        // uploadResult,
        handleFileUpload,
    };
}
