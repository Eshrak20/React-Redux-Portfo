
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import { Filter, RotateCcw, Search, X } from "lucide-react";

const SearchField = ({ type, filters, updateFilter, idPrefix }) => {
    const isProject = type === "project";
    const isTestimonial = type === "testimonial";
    const selectStyles =
        "h-12 w-full appearance-none rounded-sm border border-border bg-background px-4 text-sm text-foreground shadow-sm outline-none transition-all duration-200 hover:border-primary/40 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";
    const labelStyles =
        "text-xs font-semibold uppercase tracking-wider text-muted-foreground";

    return (
        <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-2">
            <label htmlFor={`${idPrefix}-search`} className={labelStyles}>
                Search {isProject ? "projects" : isTestimonial ? "testimonials" : "articles"}
            </label>
            <div className="relative">
                <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={17}
                />
                <input
                    id={`${idPrefix}-search`}
                    name="search"
                    type="search"
                    value={filters.search ?? ""}
                    onChange={(event) => updateFilter("search", event.target.value)}
                    placeholder={isProject ? "Search by name or description..." : isTestimonial ? "Search testimonials..." : "Search articles..."}
                    className={`${selectStyles} pl-11`}
                />
            </div>
        </div>
    );
};

const FilterFields = ({
    type,
    filters,
    updateFilter,
    handleReset,
    categories,
    projectTypes,
    projectCategories,
    idPrefix,
    showSearch = true,
}) => {
    const selectStyles =
        "h-12 w-full appearance-none rounded-sm border border-border bg-background px-4 text-sm text-foreground shadow-sm outline-none transition-all duration-200 hover:border-primary/40 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";

    const labelStyles =
        "text-xs font-semibold uppercase tracking-wider text-muted-foreground";

    const isTestimonial = type === "testimonial";

    const renderSelect = (key, label, options, defaultLabel) => {
        const id = `${idPrefix}-${key}`;

        return (
            <div className="flex flex-col gap-2" key={key}>
                <label htmlFor={id} className={labelStyles}>
                    {label}
                </label>

                <select
                    id={id}
                    className={selectStyles}
                    value={filters[key] ?? ""}
                    onChange={(event) =>
                        updateFilter(key, event.target.value)
                    }
                >
                    <option value="">{defaultLabel}</option>

                    {options.map((option) => (
                        <option key={option.id} value={option.id}>
                            {option.name}
                        </option>
                    ))}
                </select>
            </div>
        );
    };

    return (
        <>
            {showSearch && (
                <SearchField
                    type={type}
                    filters={filters}
                    updateFilter={updateFilter}
                    idPrefix={idPrefix}
                />
            )}

            {type === "blog" ? (
                <>
                    {renderSelect(
                        "status",
                        "Status",
                        [
                            { id: "published", name: "Published" },
                            { id: "draft", name: "Draft" },
                        ],
                        "All statuses",
                    )}

                    {renderSelect(
                        "category",
                        "Category",
                        categories,
                        "All categories",
                    )}
                </>
            ) : isTestimonial ? (
                renderSelect(
                    "star",
                    "Rating",
                    [1, 2, 3, 4, 5].map((rating) => ({
                        id: String(rating),
                        name: `${rating} ${rating === 1 ? "star" : "stars"}`,
                    })),
                    "All ratings",
                )
            ) : (
                <>
                    {renderSelect(
                        "project_type",
                        "Project Type",
                        projectTypes,
                        "All types",
                    )}

                    {renderSelect(
                        "project_category",
                        "Project Category",
                        projectCategories,
                        "All categories",
                    )}

                    {/* {renderSelect(
                        "is_featured",
                        "Featured",
                        [
                            { id: "true", name: "Featured only" },
                            { id: "false", name: "Not featured" },
                        ],
                        "All projects",
                    )} */}
                </>
            )}

            {renderSelect(
                "sort",
                "Sort By",
                isTestimonial
                    ? [
                          { id: "newest", name: "Newest" },
                          { id: "oldest", name: "Oldest" },
                          { id: "highest_rated", name: "Highest rated" },
                          { id: "lowest_rated", name: "Lowest rated" },
                      ]
                    : [
                          { id: "latest", name: "Latest" },
                          { id: "oldest", name: "Oldest" },
                          { id: "featured", name: "Featured" },
                          { id: "not_featured", name: "Not Featured" },
                      ],
                isTestimonial ? "Newest" : "Latest",
            )}

            <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                className="h-12 w-full gap-2 rounded-sm border-border text-sm transition-colors hover:border-primary hover:text-primary"
            >
                <RotateCcw className="h-4 w-4" />
                Reset filters
            </Button>
        </>
    );
};

const FilterSection = ({
    type = "blog",
    filters,
    setFilters,
    categories = [],
    projectTypes = [],
    projectCategories = [],
    overlap = true,
}) => {
    const updateFilter = (key, value) => {
        setFilters((previous) => ({
            ...previous,
            [key]: value,
        }));
    };

    const handleReset = () => {
        setFilters(
            type === "blog"
                ? {
                      search: "",
                      status: "",
                      category: "",
                      sort: "latest",
                  }
                : type === "testimonial"
                  ? {
                        search: "",
                        star: "",
                        sort: "newest",
                    }
                  : {
                      search: "",
                      project_type: "",
                      project_category: "",
                      is_featured: "",
                      sort: "latest",
                  },
        );
    };

    const activeFilterCount =
        type === "blog"
            ? Number(Boolean(filters.search)) +
              Number(Boolean(filters.status)) +
              Number(Boolean(filters.category))
            : type === "testimonial"
              ? Number(Boolean(filters.search)) + Number(Boolean(filters.star))
              : Number(Boolean(filters.project_type)) +
              Number(Boolean(filters.project_category)) +
              Number(Boolean(filters.is_featured));

    const sharedFields = {
        type,
        filters,
        updateFilter,
        handleReset,
        categories,
        projectTypes,
        projectCategories,
    };

    return (
        <section className={`relative z-30 px-4 py-3 sm:px-6 md:py-0 ${overlap ? "md:-mt-24" : "md:mt-0"}`}>
            <div className="mx-auto max-w-5xl">

                {/* Mobile Filter */}
                <div className="mb-4 md:hidden">
                    <SearchField
                        type={type}
                        filters={filters}
                        updateFilter={updateFilter}
                        idPrefix="mobile-search"
                    />
                </div>

                <div className="mb-5 flex items-center justify-between gap-4 md:hidden">
                    <p className="text-sm text-muted-foreground">
                        Find the right{" "}
                        {type === "blog"
                            ? "article"
                            : type === "testimonial"
                              ? "testimonial"
                              : "project"}
                    </p>

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                type="button"
                                variant="outline"
                                className="relative h-11 gap-2 rounded-sm border-border px-5 shadow-sm transition-all hover:border-primary hover:text-primary"
                            >
                                <Filter className="h-4 w-4" />
                                Filters

                                {activeFilterCount > 0 && (
                                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
                                        {activeFilterCount}
                                    </span>
                                )}
                            </Button>
                        </SheetTrigger>

                        <SheetContent
                            side="right"
                            showCloseButton={false}
                            className="flex h-dvh w-screen max-w-none flex-col gap-0 rounded-sm border-l border-border bg-background p-0"
                        >
                            {/* Header */}
                            <SheetHeader className="shrink-0 border-b border-border px-6 py-6 text-left">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1.5">
                                        <SheetTitle className="text-xl font-bold">
                                            Filter{" "}
                                            {type === "blog"
                                                ? "Articles"
                                                : "Projects"}
                                        </SheetTitle>

                                        <SheetDescription className="text-sm">
                                            Choose options to narrow down
                                            your results.
                                        </SheetDescription>
                                    </div>

                                    <SheetClose asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="h-9 w-9 shrink-0 rounded-sm hover:bg-muted"
                                            aria-label="Close filters"
                                        >
                                            <X className="h-5 w-5" />
                                        </Button>
                                    </SheetClose>
                                </div>
                            </SheetHeader>

                            {/* Scrollable Filters */}
                            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6">
                                <div className="space-y-6">
                                    <FilterFields
                                        {...sharedFields}
                                        idPrefix="mobile-filter"
                                        showSearch={false}
                                    />

                                    <SheetClose asChild>
                                        <Button
                                            type="button"
                                            className="h-12 w-full rounded-sm font-semibold shadow-sm transition-all"
                                        >
                                            Show Results
                                            {activeFilterCount > 0 &&
                                                ` (${activeFilterCount})`}
                                        </Button>
                                    </SheetClose>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

                {/* Desktop Filter */}
                <div className="hidden border border-border bg-card p-6 shadow-lg shadow-black/5 md:block md:p-8">
                    <div className="grid items-end gap-5 md:grid-cols-2 lg:grid-cols-6">
                        <FilterFields
                            {...sharedFields}
                            idPrefix="desktop-filter"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FilterSection;
