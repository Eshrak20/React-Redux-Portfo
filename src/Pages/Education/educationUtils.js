export function getEducationRecords(response) {
  const records = response?.data ?? response;
  return Array.isArray(records) ? records : [];
}

export function getEducationTitle(item) {
  return item?.title || item?.name || "Untitled achievement";
}

export function getEducationDate(item) {
  return item?.date || item?.issue_date || item?.completed_at || item?.completion_date;
}

export function getEducationType(item) {
  return String(item?.type || item?.category || "").toLowerCase();
}

export function getEducationSlug(item) {
  return String(item?.slug || item?.uuid || item?.id || "");
}

export function getEducationImage(item) {
  const rawImage = item?.image || item?.image_url || item?.certificate_image || item?.certificateImage || item?.certificate || item?.thumbnail || item?.cover_image || item?.featured_image || item?.certificate_url;
  const image = typeof rawImage === "string" ? rawImage : rawImage?.url || rawImage?.path || "";
  if (!image) return "";
  if (/^(https?:|data:|blob:)/i.test(image)) return image;
  const apiUrl = import.meta.env.VITE_API_BASE_URL || "";
  const origin = apiUrl.replace(/\/api\/?$/, "");
  const path = String(image).replace(/^\//, "");
  return path.startsWith("storage/") ? `${origin}/${path}` : `${origin}/storage/${path}`;
}

export function getEducationExcerpt(item, limit = 150) {
  const text = String(item?.short_description || item?.summary || item?.description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > limit ? `${text.slice(0, limit).trim()}…` : text;
}
