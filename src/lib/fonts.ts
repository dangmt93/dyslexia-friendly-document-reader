import localFont from "next/font/local";

export const openDyslexicFont = localFont({
    src: [
        {
            path: "../../public/fonts/OpenDyslexic-Regular.otf",
            weight: "400",
            style: "normal",
        },
        {
            path: "../../public/fonts/OpenDyslexic-Bold.otf",
            weight: "700",
            style: "normal",
        },
        {
            path: "../../public/fonts/OpenDyslexic-Italic.otf",
            weight: "400",
            style: "italic",
        },
        {
            path: "../../public/fonts/OpenDyslexic-BoldItalic.otf",
            weight: "700",
            style: "italic",
        },
    ],
    variable: "--font-open-dyslexic", // ? Define a CSS variable for this font to use in our styles (e.g., in globals.css)
    display: "swap",
});

export const lexieReadableFont = localFont({
    src: [
        {
            path: "../../public/fonts/LexieReadable-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        // If you have a bold version, add it here:
        {
            path: "../../public/fonts/LexieReadable-Bold.ttf",
            weight: "700",
            style: "normal",
        },
    ],
    // This creates a CSS variable we can pass to Tailwind
    variable: "--font-lexie",
    // Ensures the text is visible while the font is loading
    display: "swap",
});
