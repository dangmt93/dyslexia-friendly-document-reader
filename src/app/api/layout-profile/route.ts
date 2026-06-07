import { NextResponse } from "next/server";
import { getLayoutProfileFromDatabase } from "@/lib/databaseAccess";

export const runtime = "nodejs";

export async function GET() {
    const layoutProfile = getLayoutProfileFromDatabase();

    return NextResponse.json({
        success: true,
        layoutProfile,
    });
}