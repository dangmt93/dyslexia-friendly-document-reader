import type { HardWord } from "@/types/db";

const SESSION_HARD_WORDS_KEY = "customHardWords";

export function getSessionHardWords(): HardWord[] {
    if (typeof window === "undefined") {
        return [];
    }

    const storedWords = sessionStorage.getItem(SESSION_HARD_WORDS_KEY);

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
    sessionStorage.setItem(SESSION_HARD_WORDS_KEY, JSON.stringify(words));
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
    sessionStorage.removeItem(SESSION_HARD_WORDS_KEY);
}