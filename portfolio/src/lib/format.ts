const MONTHS: Record<string, string> = {
  January: "Jan",
  February: "Feb",
  March: "Mar",
  April: "Apr",
  May: "May",
  June: "Jun",
  July: "Jul",
  August: "Aug",
  September: "Sep",
  October: "Oct",
  November: "Nov",
  December: "Dec",
};

function shortMonth(date: string) {
  const [month, year] = date.split(" ");
  return year && MONTHS[month] ? `${MONTHS[month]} ${year}` : date;
}

/** "June 2025" + "Present" -> "Jun 2025 — Present"; an empty start shows only the end. */
export function formatPeriod(start: string, end: string) {
  return start ? `${shortMonth(start)} — ${shortMonth(end)}` : shortMonth(end);
}

/** Article dates as "2 Jun 2026". */
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
