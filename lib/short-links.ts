export const SHORT_LINK_PREFIX = "im";

function normalizeSegment(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 3)
    .padEnd(3, "x");
}

export function buildShortCode(location: string, channel: string) {
  const locationPart = normalizeSegment(location);
  const channelPart = normalizeSegment(channel);
  return `${SHORT_LINK_PREFIX}-${locationPart}${channelPart}`;
}

export function buildSurveyPathFromCode(code: string) {
  // Demo-safe seeded mapping: unknown codes fall back to a stable survey token.
  return `/survey/${code}?campaign=qr-short`;
}
