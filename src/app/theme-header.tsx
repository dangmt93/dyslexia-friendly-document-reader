"use client";

import { JSX, useState, useEffect } from "react";
import { Paintbrush } from "lucide-react";

type ThemeType = "warm_cream_matrix" | "aqua_blue_matrix" | "mint_matrix";

export default function ThemeHeader(): JSX.Element {
    const [theme, setTheme] = useState<ThemeType>("warm_cream_matrix");

    // Sync theme adjustments instantly to the HTML element managed by layout.tsx
    useEffect(() => {
        const rootHTML = document.documentElement;
        rootHTML.setAttribute("data-theme", theme);
    }, [theme]);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-current/10 bg-white/5 backdrop-blur-md">
            <div className="mx-auto flex max-w-5xl items-center justify-end px-6 py-4">
                <div className="flex items-center gap-2 rounded-xl border border-current/20 bg-white/10 px-3 py-1.5 shadow-xs">
                    <Paintbrush className="h-4 w-4 shrink-0 opacity-70" />
                    <label htmlFor="theme-select" className="sr-only">
                        Choose Color Palette
                    </label>
                    <select
                        id="theme-select"
                        value={theme}
                        onChange={(e) => setTheme(e.target.value as ThemeType)}
                        className="cursor-pointer border-0 bg-transparent text-xs font-bold text-inherit outline-none"
                    >
                        <option
                            value="warm_cream_matrix"
                            className="bg-zinc-100 text-black"
                        >
                            Warm Cream
                        </option>
                        <option
                            value="aqua_blue_matrix"
                            className="bg-zinc-100 text-black"
                        >
                            Aqua Blue
                        </option>
                        <option
                            value="mint_matrix"
                            className="bg-zinc-100 text-black"
                        >
                            Mint Pastel
                        </option>
                    </select>
                </div>
            </div>
        </header>
    );
}
