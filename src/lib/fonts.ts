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
