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
        <header className="w-full border-b border-current/10 bg-white/5 backdrop-blur-md sticky top-0 z-50">
            <div className="mx-auto flex max-w-5xl items-center justify-end px-6 py-4">
                <div className="flex items-center gap-2 border border-current/20 rounded-xl px-3 py-1.5 bg-white/10 shadow-xs">
                    <Paintbrush className="h-4 w-4 shrink-0 opacity-70" />
                    <label htmlFor="theme-select" className="sr-only">Choose Color Palette</label>
                    <select
                        id="theme-select"
                        value={theme}
                        onChange={(e) => setTheme(e.target.value as ThemeType)}
                        className="bg-transparent text-xs font-bold border-0 outline-none cursor-pointer text-inherit"
                    >
                        <option value="warm_cream_matrix" className="text-black bg-zinc-100">Warm Cream</option>
                        <option value="aqua_blue_matrix" className="text-black bg-zinc-100">Aqua Blue</option>
                        <option value="mint_matrix" className="text-black bg-zinc-100">Mint Pastel</option>
                    </select>
                </div>
            </div>
        </header>
    );
}