import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import hardWordsData from "../../public/data/hardWords.json";
import type { HardWord } from "../types/db";

const databaseDirectory = path.join(process.cwd(), "database");
const databasePath = path.join(databaseDirectory, "relexia.sqlite");

fs.mkdirSync(databaseDirectory, { recursive: true });

const db = new Database(databasePath);

db.pragma("journal_mode = WAL");

db.exec(`
    CREATE TABLE IF NOT EXISTS hard_words (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word TEXT NOT NULL UNIQUE,
        part_of_speech TEXT NOT NULL,
        sample_context TEXT NOT NULL,
        common_misspellings TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS colour_themes (
        palette_id TEXT PRIMARY KEY,
        label TEXT NOT NULL,
        background TEXT NOT NULL,
        text TEXT NOT NULL,
        highlight TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reader_layout_profiles (
        pipeline_id TEXT PRIMARY KEY,
        max_characters_per_line INTEGER NOT NULL,
        max_words_per_line INTEGER NOT NULL,
        max_vertical_density INTEGER NOT NULL
    );
`);

function seedHardWords() {
    const hardWords = hardWordsData as HardWord[];

    const insertHardWord = db.prepare(`
        INSERT OR IGNORE INTO hard_words (
            word,
            part_of_speech,
            sample_context,
            common_misspellings
        )
        VALUES (
            @word,
            @part_of_speech,
            @sample_context,
            @common_misspellings
        )
    `);

    const insertMany = db.transaction((words: HardWord[]) => {
        for (const item of words) {
            insertHardWord.run({
                word: item.word.toLowerCase(),
                part_of_speech: item.part_of_speech,
                sample_context: item.sample_context,
                common_misspellings: JSON.stringify(item.common_misspellings),
            });
        }
    });

    insertMany(hardWords);
}

function seedThemes() {
    const insertTheme = db.prepare(`
        INSERT OR IGNORE INTO colour_themes (
            palette_id,
            label,
            background,
            text,
            highlight
        )
        VALUES (
            @palette_id,
            @label,
            @background,
            @text,
            @highlight
        )
    `);

    insertTheme.run({
        palette_id: "warm_cream_matrix",
        label: "Warm Cream",
        background: "#f9f3e3",
        text: "#2a2415",
        highlight: "#d4a353",
    });

    insertTheme.run({
        palette_id: "aqua_blue_matrix",
        label: "Aqua Blue",
        background: "#dceaf7",
        text: "#12223a",
        highlight: "#9bc1e6",
    });

    insertTheme.run({
        palette_id: "mint_matrix",
        label: "Mint Pastel",
        background: "#e2f0d9",
        text: "#1b2e1e",
        highlight: "#a2c499",
    });
}

function seedLayoutProfile() {
    const insertLayoutProfile = db.prepare(`
        INSERT OR IGNORE INTO reader_layout_profiles (
            pipeline_id,
            max_characters_per_line,
            max_words_per_line,
            max_vertical_density
        )
        VALUES (
            @pipeline_id,
            @max_characters_per_line,
            @max_words_per_line,
            @max_vertical_density
        )
    `);

    insertLayoutProfile.run({
        pipeline_id: "zuco_ergonomic_baseline",
        max_characters_per_line: 80,
        max_words_per_line: 13,
        max_vertical_density: 7,
    });
}

seedHardWords();
seedThemes();
seedLayoutProfile();

console.log("Database successfully seeded!");
