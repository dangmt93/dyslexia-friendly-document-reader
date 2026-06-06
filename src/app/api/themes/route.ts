import { NextResponse } from "next/server";
import { getThemesFromDatabase } from "@/lib/databaseAccess";

export const runtime = "nodejs";

export async function GET() {
    try {
        const themes = getThemesFromDatabase();

        return NextResponse.json({
            success: true,
            themes,
        });
    } catch (error: any) {
        console.error("Failed to fetch themes:", error);

        return NextResponse.json(
            {
                success: false,
                error: error.message || "An unknown database error occurred",
            },
            { status: 500 },
        );
    }
}
