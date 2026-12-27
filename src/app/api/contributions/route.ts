import { PROFILE } from "@/data/portfolio";

export async function GET() {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${PROFILE.handle}?y=last`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(10000) }
    );
    if (!response.ok) throw new Error();
    const { contributions: days } = await response.json();
    if (!Array.isArray(days) || !days.length || !days.every(d =>
      /^\d{4}-\d{2}-\d{2}$/.test(d.date) && Number.isInteger(d.count) &&
      d.count >= 0 && [0,1,2,3,4].includes(d.level)
    )) throw new Error();
    return Response.json(days);
  } catch {
    return Response.json({ error: "Calendar unavailable" }, { status: 502 });
  }
}
