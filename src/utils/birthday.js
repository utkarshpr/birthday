/** Returns the UTC timestamp (ms) for midnight on `dateString` (YYYY-MM-DD) in the given IANA time zone. */
export function birthdayInstant(dateString, timeZone) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) throw new Error("Set CONFIG.birthday to YYYY-MM-DD.");
  const [year, month, day] = dateString.split("-").map(Number);
  const calendarDate = new Date(Date.UTC(year, month - 1, day));
  if (calendarDate.getUTCFullYear() !== year || calendarDate.getUTCMonth() !== month - 1 || calendarDate.getUTCDate() !== day) {
    throw new Error("CONFIG.birthday must be a real calendar date.");
  }
  const targetAsUTC = Date.UTC(year, month - 1, day, 0, 0, 0);
  let guess = targetAsUTC;
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  });
  for (let i = 0; i < 3; i++) {
    const parts = Object.fromEntries(formatter.formatToParts(new Date(guess)).map(({ type, value }) => [type, value]));
    const representedAsUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
    guess += targetAsUTC - representedAsUTC;
  }
  return guess;
}
