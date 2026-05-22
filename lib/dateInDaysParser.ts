export function dateInDaysParser(date: string) {
  if (!date) return;
  if (isNaN(new Date(date).getTime())) return 0;
  const now = new Date().getTime();
  const futureDate = new Date(date).getTime();
  const diffInDays = futureDate - now;
  return Math.abs(Math.ceil(diffInDays / 1000 / 60 / 60 / 24));
}
