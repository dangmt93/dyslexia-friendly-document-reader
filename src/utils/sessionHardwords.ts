import type { HardWord } from "@/types/db";

const LOCAL_HARD_WORDS_KEY = "customHardWords";

export function getSessionHardWords(): HardWord[] {
    if (typeof window === "undefined") {
        return [];
    }

    const storedWords = localStorage.getItem(LOCAL_HARD_WORDS_KEY);

    if (!storedWords) {
        return [];
    }

    try {
        return JSON.parse(storedWords) as HardWord[];
    } catch {
        return [];
    }
}

export function saveSessionHardWords(words: HardWord[]) {
    if (typeof window === "undefined") return;
    localStorage.setItem(LOCAL_HARD_WORDS_KEY, JSON.stringify(words));
}

export function addSessionHardWord(word: HardWord): HardWord[] {
    const currentWords = getSessionHardWords();

    const alreadyExists = currentWords.some(
        (item) => item.word.toLowerCase() === word.word.toLowerCase(),
    );

    if (alreadyExists) {
        return currentWords;
    }

    const updatedWords = [...currentWords, word];
    saveSessionHardWords(updatedWords);

    return updatedWords;
}

export function clearSessionHardWords() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(LOCAL_HARD_WORDS_KEY);
}
