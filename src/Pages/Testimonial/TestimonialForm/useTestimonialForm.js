
import { useCreateTestimonialMutation } from "@/redux/api/testimonialApi";
import { useCallback, useRef, useState } from "react";

import {
    MAX_DESCRIPTION_LENGTH,
    MAX_PHOTOS,
    MAX_PHOTO_SIZE,
    PHOTO_TYPES,
} from "./constants";

export default function useTestimonialForm(compact = false) {
  const [createTestimonial, { isLoading }] =
    useCreateTestimonialMutation();

  const submitting = useRef(false);
  const revision = useRef(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);

  const [name, setName] = useState("");
  const [star, setStar] = useState(0);
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);

  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);

  // Track changes made while a request is running.
  function changeName(value) {
    revision.current += 1;
    setName(value);
  }

  function changeStar(value) {
    revision.current += 1;
    setStar(value);
  }

  function changeDescription(value) {
    revision.current += 1;
    setDescription(value);
  }

  function changeImages(value) {
    revision.current += 1;
    setImages(value);
  }

  const clearReceipt = useCallback(() => {
    setReceipt(null);
  }, []);

  function resetForm() {
    setName("");
    setStar(0);
    setDescription("");
    setImages([]);
    setError("");
  }

  async function submitTestimonial(event) {
    event.preventDefault();

    // Prevent duplicate requests immediately.
    if (submitting.current) return;

    setError("");
    setReceipt(null);

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const submittedImages = compact ? [] : [...images];

    // Validate testimonial data.
    if (
      !trimmedName ||
      !trimmedDescription ||
      trimmedDescription.length > MAX_DESCRIPTION_LENGTH ||
      !Number.isInteger(star) ||
      star < 1 ||
      star > 5
    ) {
      setError(
        "Enter your name, select a rating from 1 to 5, and write up to 5,000 characters of feedback."
      );
      return;
    }

    // Validate selected images.
    if (
      submittedImages.length > MAX_PHOTOS ||
      submittedImages.some(
        (file) =>
          !PHOTO_TYPES.includes(file.type) ||
          file.size > MAX_PHOTO_SIZE
      )
    ) {
      setError("Please check your selected photos.");
      return;
    }

    submitting.current = true;
    setIsSubmitting(true);
    setUploadingImages(submittedImages.length > 0);

    const submittedRevision = revision.current;

    try {
      const response = await createTestimonial({
        name: trimmedName,
        star,
        description: trimmedDescription,
        images: submittedImages,
      }).unwrap();

      setReceipt(response?.data ?? response ?? {});

      // Do not erase new changes made during submission.
      if (revision.current === submittedRevision) {
        resetForm();
      }
    } catch (failure) {
      const errors = Object.values(
        failure?.data?.errors ?? {}
      ).flat();

      setError(
        errors.join(" ") ||
          failure?.data?.message ||
          "Your testimonial could not be submitted. Please try again."
      );
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
      setUploadingImages(false);
    }
  }

  return {
    name,
    star,
    description,
    images,
    error,
    receipt,

    isSubmitting: isSubmitting || isLoading,
    uploadingImages,

    setName: changeName,
    setStar: changeStar,
    setDescription: changeDescription,
    setImages: changeImages,

    clearReceipt,
    submitTestimonial,
  };
}
