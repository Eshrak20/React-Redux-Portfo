export const formatDisplayDate = (dateString, { month = "short" } = {}) => {
  if (!dateString) return "Date unavailable";

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month,
    day: "numeric",
  });
};
