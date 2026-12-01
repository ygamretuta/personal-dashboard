import { FlaskConical } from "lucide-react";
import { connection } from "next/server";
import { getCurrentUserId } from "@/adapters/auth";
import { RailLink } from "@/components/rail-link";

/** The demo is for visitors; signed-in users have real data, so it is hidden for them. */
export async function DemoLink() {
  await connection(); // reading the session must wait for a real request
  if (await getCurrentUserId()) return null;
  return (
    <RailLink href="/demo" label="Demo">
      <FlaskConical size={18} aria-hidden />
    </RailLink>
  );
}
