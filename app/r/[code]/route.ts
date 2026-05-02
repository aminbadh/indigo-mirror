import { NextResponse } from "next/server";
import { buildSurveyPathFromCode } from "@/lib/short-links";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const requestUrl = new URL(request.url);
  const surveyUrl = new URL(buildSurveyPathFromCode(code), request.url);

  requestUrl.searchParams.forEach((value, key) => {
    surveyUrl.searchParams.set(key, value);
  });

  return NextResponse.redirect(surveyUrl);
}
