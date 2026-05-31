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
