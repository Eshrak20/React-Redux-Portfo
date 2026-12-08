import { baseApi } from "./baseApi";

export const projectApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllProjects: builder.query({
      query: ({
                page = 1,
                per_page = 6,
                search,
                project_type,
                project_category,
                is_featured,
                sort,
              } = {}) => ({
        url: "/projects",
        method: "GET",

        params: {
          page,
          per_page,

          ...(search && {
            search,
          }),

          ...(project_type && {
            project_type,
          }),

          ...(project_category && {
            project_category,
          }),

          ...(is_featured !== undefined && is_featured !== "" && {
            is_featured,
          }),

          ...(sort && {
            sort,
          }),
        },
      }),

      providesTags: ["ProjectApi"],
    }),

    getDetailProjects: builder.query({
      query: (slug) => ({
        url: `/get-project-by-id/${slug}`,
        method: "GET",
      }),

      providesTags: ["ProjectApi"],
    }),
  }),
});

export const {
  useGetAllProjectsQuery,
  useGetDetailProjectsQuery,
} = projectApi;
