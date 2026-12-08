import { baseApi } from "./baseApi";

export const educationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCoursesAndCertifications: builder.query({
      query: (params) => ({
        url: "/courses-and-certifications",
        params,
        headers: { Accept: "application/json" },
      }),
    }),
  }),
});

export const { useGetCoursesAndCertificationsQuery } = educationApi;
