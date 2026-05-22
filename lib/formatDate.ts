export function formatDate(
  date: number | string,
  format: "dd/mm" | "mm/dd/hh" = "dd/mm",
) {
  const formattedDate = new Date(date);

  if (isNaN(formattedDate.getTime())) return "";
  const day =
    formattedDate.getDate() > 9
      ? formattedDate.getDate()
      : `0${formattedDate.getDate()}`;
  const month =
    formattedDate.getMonth() + 1 > 9
      ? formattedDate.getMonth() + 1
      : `0${formattedDate.getMonth() + 1}`;

  if (format === "mm/dd/hh") {
    return `${formattedDate.toLocaleString("en-US", { hour: "numeric" })} ${month}/${day}`;
  }

  return `${day}/${month}`;
}
