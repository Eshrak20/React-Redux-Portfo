
import { CheckCircle2, X } from "lucide-react";
import { useEffect } from "react";

export default function SuccessNotification({
  receipt,
  onClose,
}) {
  useEffect(() => {
    if (!receipt) return;

    const timeout = setTimeout(onClose, 5000);

    return () => clearTimeout(timeout);
  }, [receipt, onClose]);

  if (!receipt) return null;

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl border border-emerald-500/30 bg-card p-5 text-card-foreground shadow-2xl"
      >
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
          <CheckCircle2 className="size-6 text-emerald-500" />
        </div>

        <div className="flex-1">
          <p className="font-semibold">
            Thank you for your feedback!
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Your testimonial was submitted and is pending review.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
