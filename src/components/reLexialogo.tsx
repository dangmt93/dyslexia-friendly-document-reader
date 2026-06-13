import { BookOpenText, Sparkles } from "lucide-react";
import type { JSX } from "react";

type RelexiaLogoProps = {
    size?: "small" | "default" | "hero";
};

export function RelexiaLogo({
    size = "default",
}: RelexiaLogoProps): JSX.Element {
    const isSmall = size === "small";
    const isHero = size === "hero";

    return (
        <div
            className={`flex items-center font-sans ${
                isHero ? "gap-6" : "gap-3"
            }`}
        >
            <div
                className={`relative flex items-center justify-center rounded-2xl border-2 border-[var(--highlight)] bg-white shadow-sm ${
                    isHero
                        ? "h-[5.25rem] w-[5.25rem]"
                        : isSmall
                          ? "h-10 w-10"
                          : "h-14 w-14"
                }`}
            >
                <BookOpenText
                    className={`text-[var(--highlight)] ${
                        isHero
                            ? "h-12 w-12"
                            : isSmall
                              ? "h-6 w-6"
                              : "h-8 w-8"
                    }`}
                />

                <Sparkles
                    className={`absolute -top-2 -right-2 text-[var(--highlight)] ${
                        isHero
                            ? "h-6 w-6"
                            : isSmall
                              ? "h-4 w-4"
                              : "h-5 w-5"
                    }`}
                />
            </div>

            <div className="flex flex-col leading-none">
                <span
                    className={`font-bold tracking-tight text-[var(--text)] ${
                        isHero
                            ? "text-[2.75rem]"
                            : isSmall
                              ? "text-2xl"
                              : "text-3xl"
                    }`}
                >
                    re<span className="text-[var(--highlight)]">Lexia</span>
                </span>

                {!isSmall && (
                    <span
                        className={`mt-2 font-medium tracking-wide text-[var(--text)]/70 ${
                            isHero ? "text-base" : "text-sm"
                        }`}
                    >
                        Dyslexia-friendly reading
                    </span>
                )}
            </div>
        </div>
    );
}