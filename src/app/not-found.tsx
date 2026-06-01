import Link from "next/link";
import { FileQuestion, Home } from "lucide-react";
import { JSX } from "react";

export default function NotFound(): JSX.Element {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[var(--background)] px-6 text-center text-inherit">
            {/* Themed Icon Box */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--highlight)] bg-[var(--highlight)]/20 shadow-xs">
                <FileQuestion className="h-10 w-10 opacity-70" />
            </div>

            {/* Typography */}
            <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl">
                404
            </h1>
            <h2 className="mb-4 text-xl font-semibold opacity-90">
                Page not found
            </h2>
            <p className="mb-8 max-w-md text-base opacity-70">
                We couldn&apos;t find the page you&apos;re looking for. It might have been
                moved, deleted, or never existed in the first place.
            </p>

            {/* Themed Return Button */}
            <Link
                href="/"
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--highlight)] px-5 py-2.5 font-medium shadow-xs transition-colors hover:bg-[var(--highlight)]"
            >
                <Home className="h-4 w-4 shrink-0 opacity-70" />
                <span>Return Home</span>
            </Link>
        </div>
    );
}
