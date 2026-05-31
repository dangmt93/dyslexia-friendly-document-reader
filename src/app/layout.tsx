import type { Metadata } from "next";
import { cn } from "@/lib";
import { openDyslexicFont } from "@/lib/fonts";
import ThemeHeader from "./theme-header";
import "@/styles/globals.css";
import localFont from "next/font/local";

export const metadata: Metadata = {
    title: "Dyslexia Reader App",
    description:
        "A web application designed to assist individuals with dyslexia in reading and comprehending text more easily.",
};

// Configure the local font
const lexieReadable = localFont({
    src: [
        {
            path: "./fonts/LexieReadable-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        // If you have a bold version, add it here:
        {
            path: "./fonts/LexieReadable-Bold.ttf",
            weight: "700",
            style: "normal",
        },
    ],
    // This creates a CSS variable we can pass to Tailwind
    variable: "--font-lexie",
    // Ensures the text is visible while the font is loading
    display: "swap",
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            data-theme="warm_cream_matrix"
            className={cn(
                "h-full antialiased",
                // Inject CSS font variables
                lexieReadable.variable,
                openDyslexicFont.variable, // <-- ADDED THIS: Injects the OpenDyslexic variable
            )}
        >
            {/* Added font-sans to guarantee Lexie is the default text globally */}
            <body className="flex min-h-full flex-col bg-[var(--background)] font-sans text-[var(--text)]">
                <ThemeHeader />
                {children}
            </body>
        </html>
    );
}
