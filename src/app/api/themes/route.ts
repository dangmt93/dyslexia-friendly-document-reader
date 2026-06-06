import { NextResponse } from "next/server";
import { getThemesFromDatabase } from "@/lib/databaseAccess";

export const runtime = "nodejs";

export async function GET() {
    const themes = getThemesFromDatabase();

    return NextResponse.json({
        success: true,
        themes,
    });
}