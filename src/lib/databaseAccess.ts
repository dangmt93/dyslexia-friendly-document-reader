import { db } from "@/lib/sqlite";
import type {
    ColourTheme,
    HardWord,
    ReaderLayoutProfile,
} from "@/types/db";

type HardWordRow = {
    word: string;
    part_of_speech: string;
    sample_context: string;
    common_misspellings: string;
};

export function getHardWordsFromDatabase(): HardWord[] {
    const rows = db
        .prepare(
            `
            SELECT word, part_of_speech, sample_context, common_misspellings
            FROM hard_words
            ORDER BY word ASC
        `,
        )
        .all() as HardWordRow[];

    return rows.map((row) => ({
        word: row.word,
        part_of_speech: row.part_of_speech,
        sample_context: row.sample_context,
        common_misspellings: JSON.parse(row.common_misspellings) as string[],
    }));
}

export function getThemesFromDatabase(): ColourTheme[] {
    return db
        .prepare(
            `
            SELECT palette_id, label, background, text, highlight
            FROM colour_themes
            ORDER BY palette_id ASC
        `,
        )
        .all() as ColourTheme[];
}

export function getLayoutProfileFromDatabase(): ReaderLayoutProfile {
    return db
        .prepare(
            `
            SELECT 
                pipeline_id,
                max_characters_per_line,
                max_words_per_line,
                max_vertical_density
            FROM reader_layout_profiles
            WHERE pipeline_id = ?
        `,
        )
        .get("zuco_ergonomic_baseline") as ReaderLayoutProfile;
}