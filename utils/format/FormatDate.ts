export function formatDate(date: Date | undefined) {
  if (!date) return "N/A";
  return date.toISOString().split("T")[0];
}

export function parseDate(dateStr: string | undefined): Date | undefined {
  if (!dateStr) return undefined;
  return new Date(dateStr.split("T")[0]);
}

export function isValidDate(date: Date | undefined) {
  if (!date) return false;
  return !isNaN(date.getTime());
}
// When get formate form backend
export const formatDateFromServer = (date?: string) => {
    if (!date) return "N/A";
    return date.split("T")[0];
};