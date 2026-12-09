import { useEffect, useMemo, useState } from "react";

import projectImg from "../../assets/BannerImages/mainB.jpg";

import ProjectsCard from "@/components/ProjectsCard/ProjectsCard";
import ProjectSkeletons from "@/components/skeletons/projectSkeletons";
import { useGetAllProjectsQuery } from "@/redux/api/projectApi";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

import CommonBanner from "../../components/commonBanner/commonBanner";
import FilterSection from "./FilterSection/FilterSection";

const formatName = (value) =>
  value?.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const Projects = () => {
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    search: "",
    project_type: "",
    project_category: "",
    is_featured: "",
    sort: "latest",
  });
  const debouncedSearch = useDebouncedValue(filters.search.trim());

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  /*
   * Reset pagination when filters change.
   */
  useEffect(() => {
    setPage(1);
  }, [filters.search, filters.project_type, filters.project_category, filters.is_featured, filters.sort]);

  /*
   * Fetch projects from backend.
   */
  const { data, isLoading, isFetching } = useGetAllProjectsQuery({
    page,
    per_page: 6,

    search: debouncedSearch || undefined,

    project_type: filters.project_type || undefined,

    project_category: filters.project_category || undefined,

    is_featured: filters.is_featured || undefined,

    sort: filters.sort || undefined,
  });

  const projects = data?.data || [];
  const pagination = data?.meta;

  /*
   * Keep filter options independent from
   * the current paginated result.
   */
  const projectTypes = useMemo(
    () => [
      {
        id: "web",
        name: formatName("web"),
      },
      {
        id: "mobile",
        name: formatName("mobile"),
      },
      // {
      //   id: "desktop",
      //   name: formatName("desktop"),
      // },
      {
        id: "api",
        name: formatName("api"),
      },
    ],
    [],
  );

  const projectCategories = useMemo(
    () => [
      {
        id: "frontend",
        name: formatName("frontend"),
      },
      {
        id: "backend",
        name: formatName("backend"),
      },
      {
        id: "fullstack",
        name: formatName("fullstack"),
      },
    ],
    [],
  );

  if (isLoading) {
    return <ProjectSkeletons />;
  }

  return (
    <>
      <div className="hidden md:flex ">
        <CommonBanner
          backgroundImage={projectImg}
          subtitle="MY Portfolio"
          title="Project"
          highlight="Showcase"
        />
      </div>

      <div className="w-full">
        <FilterSection
          type="project"
          filters={filters}
          setFilters={setFilters}
          projectTypes={projectTypes}
          projectCategories={projectCategories}
        />

        <ProjectsCard
          projects={projects}
          pagination={pagination}
          setPage={setPage}
          isFetching={isFetching}
        />
      </div>
    </>
  );
};

export default Projects;
