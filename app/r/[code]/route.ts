import { NextResponse } from "next/server";
import { buildSurveyPathFromCode } from "@/lib/short-links";

export function GET(
  _request: Request,
  { params }: { params: { code: string } }
) {
  const surveyPath = buildSurveyPathFromCode(params.code);
  return NextResponse.redirect(new URL(surveyPath, "https://indigo-mirror.demo"));
}
