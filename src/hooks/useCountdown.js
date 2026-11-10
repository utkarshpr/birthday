import { useEffect, useMemo, useState } from "react";
import { birthdayInstant } from "../utils/birthday";

/** Ticks once a second until the birthday instant; `error` is set when CONFIG.birthday/timeZone is invalid. */
export function useCountdown({ birthday, timeZone, previewMode }) {
  const { target, error } = useMemo(() => {
    try { return { target: birthdayInstant(birthday, timeZone), error: null }; }
    catch (e) { console.error(e); return { target: null, error: e }; }
  }, [birthday, timeZone]);
  const [now, setNow] = useState(() => Date.now());

  const unlocked = previewMode || (target !== null && now >= target);
  useEffect(() => {
    if (unlocked || target === null) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [unlocked, target]);

  const seconds = target === null ? 0 : Math.max(0, Math.floor((target - now) / 1000));
  return {
    unlocked, error,
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}
