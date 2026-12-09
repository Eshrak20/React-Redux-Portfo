import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiBaseUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || "";
export const portfolioRequest = fetchBaseQuery({
  baseUrl: apiBaseUrl,
  credentials: "include",
});

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: portfolioRequest,
  tagTypes: ["HomeApi", "ProjectApi", "PortfolioApi"],
  endpoints: () => ({}),
});
