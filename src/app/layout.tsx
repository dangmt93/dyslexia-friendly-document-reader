import type { Metadata } from "next";
import { cn } from "@/lib";
import { openDyslexicFont, lexieReadableFont } from "@/lib/fonts";
import ThemeHeader from "./theme-header";
import "@/styles/globals.css";

export const metadata: Metadata = {
    title: "Dyslexia Reader App",
    description:
        "A web application designed to assist individuals with dyslexia in reading and comprehending text more easily.",
};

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
                lexieReadableFont.variable,
                openDyslexicFont.variable,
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
