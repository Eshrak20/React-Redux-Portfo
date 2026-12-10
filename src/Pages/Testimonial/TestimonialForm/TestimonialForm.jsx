
"use client";

import { AlertCircle } from "lucide-react";
import { useId } from "react";

import ImageUploader from "./ImageUploader";
import StarRating from "./StarRating";
import SubmitButton from "./SubmitButton";
import SuccessNotification from "./SuccessNotification";
import useTestimonialForm from "./useTestimonialForm";

import {
  fieldClass,
  MAX_DESCRIPTION_LENGTH,
} from "./constants";

export default function TestimonialForm({ title = "Leave a testimonial" }) {
  const titleId = useId();

  const {
    name,
    star,
    description,
    images,
    error,
    receipt,
    isSubmitting,
    uploadingImages,
    setName,
    setStar,
    setDescription,
    setImages,
    clearReceipt,
    submitTestimonial,
  } = useTestimonialForm();

  return (
    <section
      aria-labelledby={titleId}
      className="relative mx-auto w-full max-w-7xl md:rounded-2xl md:border border-border bg-card p-6 text-card-foreground md:shadow-sm sm:p-10 lg:p-12"
    >
      {/* Header */}
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Your feedback matters
        </p>

        <h2
          id={titleId}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {title}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          We value your opinion. Share your experience and help
          others learn more about our services.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={submitTestimonial}
        className="space-y-7"
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-10"
        >
          {/* Left column */}
          <div className="min-w-0 space-y-6">
            <label className="grid gap-2 text-sm font-medium">
              <span>
                Your name
                <span className="ml-1 text-destructive">*</span>
              </span>

              <input
                name="name"
                required
                autoComplete="name"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Enter your full name"
                className={fieldClass}
              />
            </label>

            <StarRating
              value={star}
              onChange={setStar}
            />

            <label className="grid gap-2 text-sm font-medium">
              <span>
                Your feedback
                <span className="ml-1 text-destructive">*</span>
              </span>

              <textarea
                name="description"
                required
                maxLength={MAX_DESCRIPTION_LENGTH}
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
                rows={8}
                placeholder="Tell us about your experience..."
                className={`${fieldClass} min-h-32 resize-y`}
              />

              <span className="text-right text-xs font-normal text-muted-foreground">
                {description.length.toLocaleString()} /{" "}
                {MAX_DESCRIPTION_LENGTH.toLocaleString()} characters
              </span>
            </label>
          </div>

          {/* Right column */}
          <ImageUploader images={images} onChange={setImages} />
        </div>

        {/* Error notification */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Submission area */}
        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Your testimonial will be reviewed before publishing.
          </p>

          <SubmitButton
            isSubmitting={isSubmitting}
            hasImages={uploadingImages}
          />
        </div>
      </form>

      {/* Success notification */}
      <SuccessNotification
        receipt={receipt}
        onClose={clearReceipt}
      />
    </section>
  );
}
