const YOUTUBE_ID_PATTERN = /(?:youtu\.be\/|youtube\.com\/(?:embed\/|shorts\/|live\/|watch\?v=))([\w-]{11})/;

export const getYouTubeId = (value) => {
  const source = String(value ?? "").trim();
  return source.match(YOUTUBE_ID_PATTERN)?.[1] ?? (/^[\w-]{11}$/.test(source) ? source : "");
};

export const isYouTubeId = (value) => /^[\w-]{11}$/.test(String(value ?? "").trim());
