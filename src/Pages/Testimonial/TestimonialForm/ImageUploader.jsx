
import {
    AlertCircle,
    CloudUpload,
    ImageIcon,
    Plus,
    Trash2,
} from "lucide-react";
import { useRef, useState } from "react";

import {
  getFileKey,
  getImageFilesFromClipboard,
  prepareImageFiles,
} from "@/lib/imageUpload";
import ImagePreview from "./ImagePreview";

import {
    MAX_PHOTOS,
    MAX_PHOTO_SIZE,
    PHOTO_TYPES,
} from "./constants";

export default function ImageUploader({ images, onChange }) {
  const fileInputRef = useRef(null);
  const dragDepth = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  function handleFiles(files) {
    const result = prepareImageFiles(files, images, {
      acceptedTypes: PHOTO_TYPES,
      maxFiles: MAX_PHOTOS,
      maxFileSize: MAX_PHOTO_SIZE,
    });

    setError(result.error);

    if (!result.error) onChange(result.files);
  }

  function removeImage(index) {
    onChange(images.filter((_, i) => i !== index));
    setError("");
  }

  function removeAllImages() {
    onChange([]);
    setError("");
  }

  function openFilePicker() {
    if (images.length >= MAX_PHOTOS) return;
    fileInputRef.current?.click();
  }

  function handlePaste(event) {
    const pastedImages = getImageFilesFromClipboard(event.clipboardData.items);

    if (pastedImages.length === 0) return;

    event.preventDefault();
    handleFiles(pastedImages);
  }

  function handleDragEnter(event) {
    event.preventDefault();
    dragDepth.current += 1;
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    dragDepth.current = Math.max(0, dragDepth.current - 1);

    if (dragDepth.current === 0) {
      setIsDragging(false);
    }
  }

  function handleDrop(event) {
    event.preventDefault();

    dragDepth.current = 0;
    setIsDragging(false);

    handleFiles(event.dataTransfer.files);
  }

  return (
    <div className="min-w-0 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">
            Upload photos
            <span className="ml-1 font-normal text-muted-foreground">
              (optional)
            </span>
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Add photos to support your testimonial.
          </p>
        </div>

        <span className="shrink-0 rounded-md bg-muted px-2.5 py-1 text-xs font-medium">
          {images.length} / {MAX_PHOTOS}
        </span>
      </div>

      {/* Hidden input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={PHOTO_TYPES.join(",")}
        className="hidden"
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />

      {/* Drag and drop zone */}
      <div
        role="button"
        tabIndex={images.length >= MAX_PHOTOS ? -1 : 0}
        aria-label="Upload testimonial photos"
        onClick={openFilePicker}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openFilePicker();
          }
        }}
        onPaste={handlePaste}
        onDragEnter={handleDragEnter}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex min-h-52 flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-8 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
          isDragging
            ? "scale-[1.01] border-primary bg-primary/10"
            : "border-border bg-muted/20 hover:border-primary/50 hover:bg-muted/40"
        }`}
      >
        <div
          className={`mb-4 flex size-14 items-center justify-center rounded-2xl transition-colors ${
            isDragging
              ? "bg-primary text-primary-foreground"
              : "bg-primary/10 text-primary"
          }`}
        >
          <CloudUpload className="size-7" />
        </div>

        <p className="text-sm font-semibold">
          {isDragging
            ? "Drop your photos here"
            : "Drag & drop your photos here"}
        </p>

        <p className="mt-2 text-sm text-muted-foreground">
          or{" "}
          <button
            type="button"
            disabled={images.length >= MAX_PHOTOS}
            onClick={(event) => {
              event.stopPropagation();
              openFilePicker();
            }}
            className="font-semibold text-primary underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
          >
            Browse files
          </button>
        </p>

        <p className="mt-4 text-xs leading-5 text-muted-foreground">
          JPEG, PNG, WebP or GIF
          <br />
          Maximum {MAX_PHOTOS} photos · 1 MiB per photo
          <br />
          You can copy and paste images from anywhere.
        </p>
      </div>

      {/* Validation error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive"
        >
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Image previews */}
      {images.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium">
              <ImageIcon className="size-4" />
              Selected photos
            </div>

            <button
              type="button"
              onClick={removeAllImages}
              className="flex items-center gap-1 text-xs font-medium text-destructive hover:underline"
            >
              <Trash2 className="size-3.5" />
              Remove all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((file, index) => (
              <ImagePreview
                key={getFileKey(file)}
                file={file}
                onRemove={() => removeImage(index)}
              />
            ))}

            {images.length < MAX_PHOTOS && (
              <button
                type="button"
                onClick={openFilePicker}
                className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-muted/20 text-muted-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                <Plus className="size-6" />

                <span className="text-xs font-medium">
                  Add more
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
