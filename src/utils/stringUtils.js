function truncateText(text, maxLen = 50) {
  if (!text) return "";
  return text.length > maxLen ? text.slice(0, maxLen) + "..." : text;
}

module.exports = { truncateText };