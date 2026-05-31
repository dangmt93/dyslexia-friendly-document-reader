"use client";

import { JSX, useState, useEffect } from "react";
import { Paintbrush, ChevronDown } from "lucide-react";
import Link from "next/link";

type ThemeType = "warm_cream_matrix" | "aqua_blue_matrix" | "mint_matrix";

const THEME_LABELS: Record<ThemeType, string> = {
    warm_cream_matrix: "Warm Cream",
    aqua_blue_matrix: "Aqua Blue",
    mint_matrix: "Mint Pastel",
};

export default function ThemeHeader(): JSX.Element {
    const [theme, setTheme] = useState<ThemeType>("warm_cream_matrix");

    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isThemeOpen, setIsThemeOpen] = useState(false);

    useEffect(() => {
        const rootHTML = document.documentElement;
        rootHTML.setAttribute("data-theme", theme);
    }, [theme]);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[var(--highlight)] bg-[var(--background)] bg-gradient-to-b from-transparent to-[var(--highlight)]/20 shadow-sm transition-colors duration-300">
            <div className="mx-auto flex max-w-5xl items-center px-4 py-4 sm:px-6">
                {/* Left Spacer - UN SDG 10 Logo */}
                <div className="flex flex-1">
                    <div className="flex cursor-pointer items-center gap-2 transition-transform duration-200 hover:scale-[1.02]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 100 100"
                            className="h-6 w-6 shrink-0 rounded-sm shadow-xs"
                        >
                            <rect
                                width="100"
                                height="100"
                                fill="var(--highlight)"
                                className="transition-colors duration-300"
                            />
                            <rect
                                x="25"
                                y="35"
                                width="50"
                                height="10"
                                fill="#ffffff"
                            />
                            <rect
                                x="25"
                                y="55"
                                width="50"
                                height="10"
                                fill="#ffffff"
                            />
                        </svg>
                        <span className="hidden text-sm font-bold tracking-wide text-[var(--black)] sm:inline-block">
                            reLEXIA
                        </span>
                    </div>
                </div>

                {/* Center - Links & Dropdown */}
                <div className="flex items-center justify-center gap-2 sm:gap-4">
                    <Link
                        href="/"
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--highlight)] bg-[var(--background)] bg-gradient-to-b from-transparent to-transparent px-3 py-1.5 shadow-xs transition-all duration-200 hover:to-[var(--highlight)]/20 hover:shadow-md"
                    >
                        <label className="cursor-pointer font-medium">
                            Home
                        </label>
                    </Link>
                    <Link
                        href="/reader"
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--highlight)] bg-[var(--background)] bg-gradient-to-b from-transparent to-transparent px-3 py-1.5 shadow-xs transition-all duration-200 hover:to-[var(--highlight)]/20 hover:shadow-md"
                    >
                        <label className="cursor-pointer font-medium">
                            Reader
                        </label>
                    </Link>

                    {/* About Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsAboutOpen(true)}
                        onMouseLeave={() => setIsAboutOpen(false)}
                    >
                        <button
                            onClick={() => setIsAboutOpen(!isAboutOpen)}
                            className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--highlight)] bg-[var(--background)] bg-gradient-to-b from-transparent to-transparent px-3 py-1.5 shadow-xs transition-all duration-200 hover:to-[var(--highlight)]/20 hover:shadow-md"
                        >
                            <span className="cursor-pointer font-medium">
                                About
                            </span>
                            <ChevronDown
                                className={`h-4 w-4 opacity-70 transition-transform duration-200 ${isAboutOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {/* Dropdown Menu fixed with ternary operator */}
                        {isAboutOpen ? (
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                                <div className="flex w-40 flex-col overflow-hidden rounded-xl border border-[var(--highlight)] bg-[var(--background)] bg-gradient-to-b from-transparent to-[var(--highlight)]/5 shadow-lg">
                                    <Link
                                        href="/about"
                                        onClick={() => setIsAboutOpen(false)}
                                        className="px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--highlight)]/40"
                                    >
                                        Information
                                    </Link>
                                    <Link
                                        href="/howto"
                                        onClick={() => setIsAboutOpen(false)}
                                        className="px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--highlight)]/40"
                                    >
                                        How to use
                                    </Link>
                                    <Link
                                        href="/roadmap"
                                        onClick={() => setIsAboutOpen(false)}
                                        className="px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--highlight)]/40"
                                    >
                                        Roadmap
                                    </Link>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>

                {/* Right - Theme Selector */}
                <div className="flex flex-1 justify-end">
                    <div
                        className="relative"
                        onMouseEnter={() => setIsThemeOpen(true)}
                        onMouseLeave={() => setIsThemeOpen(false)}
                    >
                        <button
                            onClick={() => setIsThemeOpen(!isThemeOpen)}
                            className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--highlight)] bg-[var(--highlight)]/20 bg-gradient-to-br from-transparent to-black/10 px-3 py-1.5 text-sm font-medium shadow-xs transition-all duration-200 hover:shadow-md"
                        >
                            <Paintbrush className="h-4 w-4 shrink-0 opacity-80" />
                            <span>{THEME_LABELS[theme]}</span>
                            <ChevronDown
                                className={`h-4 w-4 opacity-80 transition-transform duration-200 ${isThemeOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {/* Theme Dropdown Menu fixed with ternary operator */}
                        {isThemeOpen ? (
                            <div className="absolute top-full right-0 pt-2">
                                <div className="flex w-44 flex-col overflow-hidden rounded-xl border border-[var(--highlight)] bg-[var(--background)] bg-gradient-to-b from-transparent to-[var(--highlight)]/5 shadow-lg">
                                    {(
                                        Object.entries(THEME_LABELS) as [
                                            ThemeType,
                                            string,
                                        ][]
                                    ).map(([value, label]) => (
                                        <button
                                            key={value}
                                            onClick={() => {
                                                setTheme(value);
                                                setIsThemeOpen(false);
                                            }}
                                            className={`px-4 py-3 text-left text-sm transition-colors hover:bg-[var(--highlight)]/40 ${
                                                theme === value
                                                    ? "bg-[var(--highlight)]/20 font-bold"
                                                    : "font-medium"
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </header>
    );
}
