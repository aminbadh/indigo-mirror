import { NextResponse } from "next/server";
import { buildSurveyPathFromCode } from "@/lib/short-links";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const surveyPath = buildSurveyPathFromCode(code);
  return NextResponse.redirect(new URL(surveyPath, _request.url));
}
