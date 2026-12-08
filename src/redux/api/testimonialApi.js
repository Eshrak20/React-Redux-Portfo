import { baseApi } from "./baseApi";

const headers = { Accept: "application/json" };

export const testimonialApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTestimonial: builder.query({
      query: (params) => ({ url: "/testimonials", params, headers }),
      transformResponse: (response) => Array.isArray(response) ? { data: response } : response,
    }),
    createTestimonial: builder.mutation({
      query: ({ name, star, description, images = [] }) => {
        const body = new FormData();
        body.append("name", name);
        body.append("star", String(star));
        body.append("description", description);
        for (const image of images) {
          body.append("images[]", image);
        }

        return { url: "/testimonials", method: "POST", body, headers };
      },
    }),
  }),
});

export const { useGetTestimonialQuery, useCreateTestimonialMutation } = testimonialApi;
