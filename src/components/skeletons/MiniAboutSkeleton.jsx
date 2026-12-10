const MiniAboutSkeleton = () => {
  const skeleton = "bg-slate-200 dark:bg-slate-800 rounded-md";

  return (
    <section
      aria-busy="true"
      aria-label="Loading about section"
      className="
        relative overflow-hidden
        py-10 sm:py-14
        lg:py-14 xl:py-20 2xl:py-24
      "
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-[100px]" />

        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-slate-200/40 dark:bg-primary/5 rounded-full blur-[110px]" />
      </div>

      <div
        className="
          container mx-auto relative
          px-4 sm:px-6 lg:px-7 xl:px-8 2xl:px-10
        "
      >
        <div
          className="
            grid items-center grid-cols-1
            gap-9 sm:gap-12
            lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
            lg:gap-7 xl:gap-10 2xl:gap-16
            motion-safe:animate-pulse
          "
        >
          {/* IMAGE SKELETON */}
          <div
            className="
              relative flex items-center justify-center
              w-full mx-auto
              max-w-[380px]
              sm:max-w-[420px]
              lg:max-w-none lg:w-full
            "
          >
            {/* Decorative Ring */}
            <div
              className="
                absolute w-[85%] aspect-square
                rounded-full border border-primary/10
                rotate-12 scale-105
              "
            />

            {/* Organic Image Placeholder */}
            <div
              className="
                relative isolate overflow-hidden
                w-[85%] sm:w-[78%] lg:w-full
                aspect-square
                rounded-[42%_58%_55%_45%/48%_42%_58%_52%]
                bg-slate-200 dark:bg-slate-800
                shadow-xl sm:shadow-2xl
                border-[5px] sm:border-[7px]
                border-white dark:border-slate-900
              "
            />

            {/* Decorative Dots */}
            <div
              className="
                absolute top-[12%] right-[12%]
                w-5 h-5 sm:w-7 sm:h-7
                rounded-full bg-primary/20
              "
            />

            <div
              className="
                absolute bottom-[12%] left-[10%]
                w-3 h-3 sm:w-4 sm:h-4
                rounded-full bg-primary/10
              "
            />
          </div>

          {/* CONTENT SKELETON */}
          <div
            className="
              flex flex-col min-w-0
              space-y-4 sm:space-y-6
              lg:space-y-4 xl:space-y-6 2xl:space-y-7
            "
          >
            {/* Title Skeleton */}
            <div>
              <div
                className="
                  mb-3 lg:mb-2.5 xl:mb-4
                  flex items-center gap-3
                "
              >
                <div className="h-0.5 w-7 sm:w-8 bg-primary/30 rounded-full" />

                <div className={`${skeleton} h-3 w-24`} />
              </div>

              <div className="space-y-2">
                <div
                  className={`
                    ${skeleton}
                    h-7 md:h-6 2xl:h-10
                    w-[55%]
                  `}
                />

                <div
                  className={`
                    ${skeleton}
                    h-7 md:h-6 2xl:h-10
                    w-[80%]
                  `}
                />
              </div>
            </div>

            {/* Description Skeleton */}
            <div className="space-y-2.5 lg:space-y-2 xl:space-y-3">
              {[100, 95, 100, 85, 95, 65].map((width, index) => (
                <div
                  key={index}
                  style={{ width: `${width}%` }}
                  className={`
                    ${skeleton}
                    h-3 sm:h-4 lg:h-3
                    xl:h-4 2xl:h-5
                  `}
                />
              ))}
            </div>

            {/* METRICS SKELETON */}
            <div
              className="
                grid grid-cols-2
                gap-3 sm:gap-4
                lg:gap-2.5 xl:gap-4 2xl:gap-5
                pt-1
              "
            >
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="
                    relative overflow-hidden
                    bg-slate-50 dark:bg-slate-900/80
                    border border-slate-100 dark:border-slate-800
                    p-3 sm:p-5 lg:p-3 xl:p-4 2xl:p-6
                    rounded-xl sm:rounded-2xl
                    2xl:rounded-3xl
                  "
                >
                  {/* Metric Value */}
                  <div
                    className={`
                      ${skeleton}
                      h-6 sm:h-9 lg:h-8 xl:h-9 2xl:h-8
                      w-16 sm:w-24
                    `}
                  />

                  {/* Metric Name */}
                  <div
                    className={`
                      ${skeleton}
                      h-2.5 sm:h-3 lg:h-2.5
                      xl:h-3 2xl:h-4
                      w-3/4 mt-1
                    `}
                  />

                  {/* Decorative Circle */}
                  <div
                    className="
                      absolute -right-4 -bottom-5
                      w-16 h-16 rounded-full bg-primary/5
                    "
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MiniAboutSkeleton;