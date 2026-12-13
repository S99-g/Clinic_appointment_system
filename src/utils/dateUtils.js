function isValidDdMmYyyy(value) {
  if (!value || typeof value !== "string") return false;
  const m = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return false;

  const dd = Number(m[1]);
  const mm = Number(m[2]);
  const yyyy = Number(m[3]);

  const dt = new Date(yyyy, mm - 1, dd);
  return dt.getFullYear() === yyyy && dt.getMonth() === mm - 1 && dt.getDate() === dd;
}

function ddMmYyyyToDate(value) {
  const [dd, mm, yyyy] = value.split("/").map(Number);
  return new Date(yyyy, mm - 1, dd);
}

function formatDisplayDate(dateValue) {
  const d = dateValue instanceof Date ? dateValue : new Date(dateValue);
  const day = String(d.getDate()).padStart(2, "0");
  const monthName = d.toLocaleString("en-IN", { month: "long" });
  const year = d.getFullYear();
  return `${day} ${monthName} ${year}`;
}

module.exports = { isValidDdMmYyyy, ddMmYyyyToDate, formatDisplayDate };