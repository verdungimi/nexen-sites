// Hungarian public holidays, so the booking page never offers a day when nobody works.

/** Fixed dates as month-day. 24 December has been a public holiday since 2024. */
const FIXED = ["1-1", "3-15", "5-1", "8-20", "10-23", "11-1", "12-24", "12-25", "12-26"];

/** Easter Sunday in the Gregorian calendar (Meeus/Jones/Butcher). */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 19 * l) / 433);
  const month = Math.floor((h + l - 7 * m + 90) / 25);
  const day = (h + l - 7 * m + 33 * month + 19) % 32;
  return new Date(year, month - 1, day, 12);
}

export function isPublicHoliday(date: Date): boolean {
  if (FIXED.includes(`${date.getMonth() + 1}-${date.getDate()}`)) return true;
  const easter = easterSunday(date.getFullYear());
  // Good Friday, Easter Monday, Whit Monday
  return [-2, 1, 50].some((offset) => {
    const holiday = new Date(easter);
    holiday.setDate(easter.getDate() + offset);
    return holiday.toDateString() === date.toDateString();
  });
}
