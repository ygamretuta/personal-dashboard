import { captureError } from "@/adapters/monitoring";
import { db } from "@/db/client";

// Per UTC day. The day comes from the server clock, never from the caller's time zone.
const USER_DAILY_CAP = 12;
const GLOBAL_DAILY_CAP = 40;
const USER_MIN_GAP_MS = 60 * 1000;
const EVERYONE = "*";

/** Counts one attempt if `key` is under its cap and outside its gap. One statement, so it is atomic. */
async function claim(key: string, day: string, now: Date, cap: number, notAfter: Date) {
  const rows = await db.$queryRaw<unknown[]>`
    INSERT INTO "BriefUsage" ("key", "day", "attempts", "lastAttemptAt")
    VALUES (${key}, ${day}::date, 1, ${now})
    ON CONFLICT ("key", "day") DO UPDATE
      SET "attempts" = "BriefUsage"."attempts" + 1, "lastAttemptAt" = ${now}
      WHERE "BriefUsage"."attempts" < ${cap} AND "BriefUsage"."lastAttemptAt" <= ${notAfter}
    RETURNING "attempts"`;
  return rows.length > 0;
}

/** True when this user may call the model now. Fails closed: no counter, no spend. */
export async function reserveBriefGeneration(userId: string, now: Date): Promise<boolean> {
  const day = now.toISOString().slice(0, 10);
  const userGap = new Date(now.getTime() - USER_MIN_GAP_MS);
  const noGap = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  try {
    return (
      (await claim(userId, day, now, USER_DAILY_CAP, userGap)) &&
      (await claim(EVERYONE, day, now, GLOBAL_DAILY_CAP, noGap))
    );
  } catch (error) {
    captureError(error, { area: "brief", action: "reserve" });
    return false;
  }
}
