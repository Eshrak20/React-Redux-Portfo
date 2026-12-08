
import { CheckCircle2, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function ImagePreview({ file, onRemove }) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-background">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {preview && (
          <img
            src={preview}
            alt={file.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${file.name}`}
          className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-red-500"
        >
          <X size={15} />
        </button>
      </div>

      <div className="space-y-1.5 p-3">
        <p
          title={file.name}
          className="truncate text-xs font-medium"
        >
          {file.name}
        </p>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            {(file.size / 1024).toFixed(1)} KB
          </span>

          <div className="flex items-center gap-1 text-xs text-emerald-500">
            <CheckCircle2 className="size-3.5" />
            Ready
          </div>
        </div>
      </div>
    </div>
  );
}
