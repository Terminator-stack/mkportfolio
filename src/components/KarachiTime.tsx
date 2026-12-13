"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" });
const everySecond = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};

/** Current time in Karachi, filled in on the client. */
export function KarachiTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(everySecond, () => format.format(Date.now()), () => "--:--");
  return <span className={`tabular-nums ${className ?? ""}`}>{time}</span>;
}
