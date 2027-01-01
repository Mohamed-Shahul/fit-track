/** Returns a safe http(s) address, or "" when the text is not a web link. */
export const normalizeUrl = (input) => {
  const text = (input || "").trim();
  if (!text || /\s/.test(text)) return "";
  try {
    const url = new URL(
      /^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`
    );
    const isWeb = url.protocol === "https:" || url.protocol === "http:";
    return isWeb && url.hostname.includes(".") ? url.href : "";
  } catch {
    return "";
  }
};

/** The usable links of an exercise, as [{ url, site }]. */
export const getLinks = (exercise) =>
  (exercise?.links || [])
    .map((link) => normalizeUrl(link?.url))
    .filter(Boolean)
    .map((url) => ({
      url,
      site: new URL(url).hostname.replace(/^(www|m)\./, ""),
    }));
