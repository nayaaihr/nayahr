import { NextResponse } from "next/server";

// Uptime probe for an external monitor (UptimeRobot / BetterStack).
//
// Deliberately shallow: it must NOT query Postgres. A DB-backed probe wakes
// the Neon compute on every check and, with held-open pooler connections,
// can stop it scaling to zero at all (that was burning ~6 CU-hours/day on
// nayahr-prod, against a 100 CU-hour/month Free allowance).
//
// This proves the app itself is up and serving. It does not prove the DB is
// reachable; check that separately and rarely (e.g. a manual query in the
// Neon console), not on the uptime monitor's schedule.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ status: "ok" });
}
