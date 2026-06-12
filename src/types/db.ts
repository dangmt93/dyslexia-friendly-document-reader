export type HardWord = {
    word: string;
    part_of_speech: string;
    sample_context: string;
    common_misspellings: string[];
};

export type ColourTheme = {
    palette_id: "warm_cream_matrix" | "aqua_blue_matrix" | "mint_matrix";
    label: string;
    background: string;
    text: string;
    highlight: string;
};

export type ReaderLayoutProfile = {
    pipeline_id: "zuco_ergonomic_baseline";
    max_characters_per_line: number;
    max_words_per_line: number;
    max_vertical_density: number;
};

export type Review = {
    id: string;
    reviewer_name: string;
    role: string;
    rating: number;
    comment: string;
    created_at: string;
};