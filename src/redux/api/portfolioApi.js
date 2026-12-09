import { baseApi } from "./baseApi";

export const portfolioApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEducationItems: builder.query({
      query: (type) => ({
        url: "/education-items",
        params: type ? { type } : undefined,
        headers: { Accept: "application/json" },
      }),
    }),
    getTechnologies: builder.query({
      query: (category) => ({
        url: "/technologies",
        params: category ? { category } : undefined,
        headers: { Accept: "application/json" },
      }),
    }),
  }),
});

export const {
  useGetEducationItemsQuery,
  useGetTechnologiesQuery,
} = portfolioApi;
