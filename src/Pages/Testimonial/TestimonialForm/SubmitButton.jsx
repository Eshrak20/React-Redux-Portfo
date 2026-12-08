
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";

export default function SubmitButton({
  isSubmitting,
  hasImages,
}) {
  return (
    <div className="space-y-2">
      <Button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className={`h-auto min-h-12 w-full rounded-xl px-6 py-3 transition-all sm:w-auto ${
          isSubmitting
            ? "cursor-not-allowed disabled:opacity-80"
            : ""
        }`}
      >
        {isSubmitting ? (
          <div className="flex flex-col items-center gap-2 whitespace-normal">
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="size-5 shrink-0 animate-spin" />

              <span className="font-semibold">
                Submitting your testimonial...
              </span>
            </div>

            {hasImages && (
              <span className="max-w-sm text-center text-xs font-normal opacity-90">
                Your images are being uploaded to Cloudinary.
                Please be patient.
              </span>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <Send className="size-4" />
            Submit testimonial
          </div>
        )}
      </Button>

      {isSubmitting && (
        <p
          role="status"
          className="text-center text-xs text-muted-foreground"
        >
          You can continue browsing this page.
        </p>
      )}
    </div>
  );
}
