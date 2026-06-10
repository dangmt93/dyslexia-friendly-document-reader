import { MAX_FILE_SIZE_BYTES } from "@/constants";

/**
 * Checks if the provided file is a valid PDF.
 *
 * @param {File} file - The file to check.
 * @returns {boolean} True if the file is a valid PDF, false otherwise.
 */
export function isValidPdf(file: File): boolean {
    const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

    return isPdf;
}

/**
 * Checks if the provided file size is within the specified limit.
 * 
 * @param {File} file - The file to check.
 * @param {number} maxSizeBytes - The maximum allowed file size in bytes. Defaults to MAX_FILE_SIZE_BYTES.
 * @returns {boolean} True if the file size is valid, false otherwise.
 */
export function isFileSizeValid(
    file: File,
    maxSizeBytes: number = MAX_FILE_SIZE_BYTES,
): boolean {
    return file.size <= maxSizeBytes;
}
