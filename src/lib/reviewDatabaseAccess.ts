import { cockroachPool } from "@/lib/cockroach";
import type { Review } from "@/types/db";

export async function ensureReviewsTableExists() {
    await cockroachPool.query(`
        CREATE TABLE IF NOT EXISTS reviews (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            reviewer_name STRING NOT NULL CHECK (char_length(reviewer_name) <= 255),
            role STRING NOT NULL CHECK (char_length(role) <= 255),
            rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
            comment STRING NOT NULL CHECK (char_length(comment) <= 255),
            created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
    `);
}

export async function getReviewsFromCockroach(): Promise<Review[]> {
    await ensureReviewsTableExists();

    const result = await cockroachPool.query<Review>(`
        SELECT
            id::STRING AS id,
            reviewer_name,
            role,
            rating,
            comment,
            created_at::STRING AS created_at
        FROM reviews
        ORDER BY created_at DESC;
    `);

    return result.rows;
}

type NewReviewInput = {
    reviewer_name: string;
    role: string;
    rating: number;
    comment: string;
};

export async function addReviewToCockroach(
    review: NewReviewInput,
): Promise<Review> {
    await ensureReviewsTableExists();

    const result = await cockroachPool.query<Review>(
        `
        INSERT INTO reviews (
            reviewer_name,
            role,
            rating,
            comment
        )
        VALUES ($1, $2, $3, $4)
        RETURNING
            id::STRING AS id,
            reviewer_name,
            role,
            rating,
            comment,
            created_at::STRING AS created_at;
        `,
        [
            review.reviewer_name,
            review.role,
            review.rating,
            review.comment,
        ],
    );

    return result.rows[0];
}