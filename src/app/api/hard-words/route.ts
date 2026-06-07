import { NextResponse } from "next/server";
import { getHardWordsFromDatabase } from "@/lib/databaseAccess";

export const runtime = "nodejs";

export async function GET() {
    const hardWords = getHardWordsFromDatabase();

    return NextResponse.json({
        success: true,
        hardWords,
    });
}