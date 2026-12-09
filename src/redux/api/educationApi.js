import { baseApi } from "./baseApi";

export const educationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCoursesAndCertifications: builder.query({
      query: ({ search, ...filters } = {}) => ({
        url: "/courses-and-certifications",
        params: {
          ...filters,
          ...(search?.trim() ? { search: search.trim() } : {}),
        },
        headers: { Accept: "application/json" },
      }),
    }),
  }),
});

export const { useGetCoursesAndCertificationsQuery } = educationApi;
