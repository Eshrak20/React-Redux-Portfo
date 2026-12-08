import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useCreateTestimonialMutation } from "@/redux/api/testimonialApi";

const photoTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const fieldClass = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm";

export default function TestimonialForm() {
  const [createTestimonial, { isLoading }] = useCreateTestimonialMutation();
  const submitting = useRef(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);

  async function submitTestimonial(event) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const name = values.get("name").trim();
    const star = Number(values.get("star"));
    const description = values.get("description").trim();
    const images = Array.from(form.elements.photos.files);

    setError("");
    setReceipt(null);

    if (!name || !description || description.length > 5000 || !Number.isInteger(star) || star < 1 || star > 5) {
      setError("Enter your name, select a rating from 1 to 5, and write up to 5,000 characters of feedback.");
      return;
    }
    if (images.length > 6 || images.some((file) => !photoTypes.includes(file.type) || file.size > 1024 ** 2)) {
      setError("Choose up to six JPEG, PNG, WebP, or GIF photos. Each photo must be 1 MiB or smaller.");
      return;
    }

    submitting.current = true;
    try {
      const response = await createTestimonial({ name, star, description, images }).unwrap();
      setReceipt(response?.data ?? response ?? {});
      form.reset();
    } catch (failure) {
      const errors = Object.values(failure?.data?.errors ?? {}).flat();
      setError(errors.join(" ") || failure?.data?.message || "Your testimonial could not be submitted. Please try again.");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-8" aria-labelledby="testimonial-form-title">
      <h2 id="testimonial-form-title" className="text-2xl font-semibold">Leave a testimonial</h2>
      <form onSubmit={submitTestimonial} className="mt-5">
        <fieldset disabled={isLoading} className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-medium">
            Your name
            <input name="name" required autoComplete="name" className={fieldClass} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Rating
            <select name="star" required defaultValue="" className={fieldClass}>
              <option value="" disabled>Select a rating</option>
              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating} value={rating}>{rating} {rating === 1 ? "star" : "stars"}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
            Feedback
            <textarea name="description" required maxLength={5000} rows={5} className={fieldClass} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
            Photos (optional)
            <input
              name="photos"
              type="file"
              multiple
              accept={photoTypes.join(",")}
              aria-describedby="testimonial-photo-limits"
              className={fieldClass}
            />
            <span id="testimonial-photo-limits" className="font-normal text-muted-foreground">
              Up to six photos, 1 MiB each. JPEG, PNG, WebP, or GIF.
            </span>
          </label>
          <Button type="submit" className="justify-self-start">
            {isLoading ? "Submitting…" : "Submit testimonial"}
          </Button>
        </fieldset>
        {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
        {receipt && (
          <p role="status" className="mt-4 text-sm font-medium">
            Thank you. Your testimonial is pending review.
            {receipt.id != null && ` Testimonial ID: ${receipt.id}.`}
          </p>
        )}
      </form>
    </section>
  );
}
