import type { Metadata } from "next";
import { cn } from "@/lib";
import { openDyslexicFont } from "@/lib/fonts";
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
                // ? Inject CSS font variables (does not apply the font itself, just makes the variable available for use in CSS)
                openDyslexicFont.variable,
                // TODO: Add more custom fonts here from lib/fonts.ts as needed
            )}
        >
            <body className="flex min-h-full flex-col">
                <ThemeHeader />
                {children}
            </body>
        </html>
    );
}
