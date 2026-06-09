import { NextRequest, NextResponse } from "next/server";
import {
    addReviewToCockroach,
    getReviewsFromCockroach,
} from "@/lib/reviewDatabaseAccess";

export const runtime = "nodejs";

export async function GET() {
    try {
        const reviews = await getReviewsFromCockroach();

        return NextResponse.json({
            success: true,
            reviews,
        });
    } catch (error) {
        console.error("Failed to load reviews:", error);

        return NextResponse.json(
            { error: "Failed to load reviews." },
            { status: 500 },
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const reviewerName = String(body.reviewer_name || "").trim();
        const role = String(body.role || "App user").trim();
        const comment = String(body.comment || "").trim();
        const rating = Number(body.rating);

        if (!reviewerName) {
            return NextResponse.json(
                { error: "Reviewer name is required." },
                { status: 400 },
            );
        }

        if (!comment) {
            return NextResponse.json(
                { error: "Review comment is required." },
                { status: 400 },
            );
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return NextResponse.json(
                { error: "Rating must be a number from 1 to 5." },
                { status: 400 },
            );
        }

        const review = await addReviewToCockroach({
            reviewer_name: reviewerName,
            role: role || "App user",
            rating,
            comment,
        });

        return NextResponse.json(
            {
                success: true,
                review,
            },
            { status: 201 },
        );
    } catch (error) {
        console.error("Failed to add review:", error);

        return NextResponse.json(
            { error: "Failed to add review." },
            { status: 500 },
        );
    }
}