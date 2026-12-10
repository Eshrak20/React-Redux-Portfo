export function getFileKey(file) {
  return `${file.name}-${file.size}-${file.lastModified}`;
}

export function getImageFilesFromClipboard(items) {
  return Array.from(items)
    .filter((item) => item.kind === "file" && item.type.startsWith("image/"))
    .map((item, index) => {
      const file = item.getAsFile();

      if (!file) return null;

      return new File(
        [file],
        file.name || `pasted-image-${Date.now()}-${index + 1}.png`,
        { type: file.type, lastModified: Date.now() }
      );
    })
    .filter(Boolean);
}

export function prepareImageFiles(
  files,
  existingFiles,
  { acceptedTypes, maxFiles, maxFileSize }
) {
  const selectedFiles = Array.from(files);
  const hasInvalidFiles = selectedFiles.some(
    (file) => !acceptedTypes.includes(file.type) || file.size > maxFileSize
  );

  if (hasInvalidFiles) {
    return {
      files: existingFiles,
      error: "Only JPEG, PNG, WebP, or GIF images up to 1 MiB are allowed.",
    };
  }

  const uniqueFiles = new Map(
    existingFiles.map((file) => [getFileKey(file), file])
  );

  selectedFiles.forEach((file) => {
    uniqueFiles.set(getFileKey(file), file);
  });

  const nextFiles = Array.from(uniqueFiles.values());

  if (nextFiles.length > maxFiles) {
    return {
      files: existingFiles,
      error: `You can upload a maximum of ${maxFiles} photos.`,
    };
  }

  return { files: nextFiles, error: "" };
}
