import aboutBg from "@/assets/BannerImages/mainB.jpg";
import CommonBanner from "@/components/commonBanner/commonBanner";
import MiniAboutSkeleton from "@/components/skeletons/MiniAboutSkeleton";
import AboutGallerySkeleton from "@/components/skeletons/AboutGallerySkeleton";
import { useGetAboutQuery } from "@/redux/api/aboutApi";
import { useGetGalleryImageQuery, useGetGalleryVideoQuery } from "@/redux/api/galleryApi";
import { useGetHomeMetricsQuery } from "@/redux/api/homeApi";
import { useGetEducationItemsQuery } from "@/redux/api/portfolioApi";
import { useEffect } from "react";
import Gallery from "./Gallery/Gallery";
import GalleryVideos from "./Gallery/GalleryVideos";
import DesktopManagment from "./Management/DesktopManagment";
import Management from "./Management/Management";
import MiniAbout from "./MiniAbout/MiniAbout";
import Missions from "./Missions/Missions";

const About = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const { data: about, isLoading: aboutLoading } = useGetAboutQuery();
  const { data: homeSectionData, isLoading: homeSectionLoading } =
    useGetHomeMetricsQuery();
  const { data: galleryImageData, isLoading: galleryImageLoading } = useGetGalleryImageQuery();
  const { data: galleryVideoData, isLoading: galleryVideoLoading } = useGetGalleryVideoQuery();
  const {
    data: educationData,
    isLoading: educationLoading,
    isError: educationError,
  } = useGetEducationItemsQuery();

  return (
    <>
      <div className="hidden md:flex ">
        <CommonBanner
          backgroundImage={aboutBg}
          subtitle="MY Info"
          title="About ME"
          highlight="Eshràk G"
        />
      </div>

      <div className="md:mx-8 lg:mx-10 xl:mx-14 2xl:mx-32">
        {aboutLoading || homeSectionLoading || !about || !homeSectionData ? (
          <MiniAboutSkeleton />
        ) : (
          <MiniAbout
            about={about}
            metrics={homeSectionData?.data[0].metrics || []}
          />
        )}
       <div id="bildungsweg" className="scroll-mt-24">
  <DesktopManagment
    items={educationData?.data}
    isLoading={educationLoading}
    isError={educationError}
  />
  <Management
    items={educationData?.data}
    isLoading={educationLoading}
    isError={educationError}
  />
</div>
        {galleryImageLoading ? <AboutGallerySkeleton /> : <Gallery galleryImageData={galleryImageData?.data} />}
        {galleryVideoLoading ? <AboutGallerySkeleton video /> : <GalleryVideos galleryVideoData={galleryVideoData?.data} pageSize={6} />}
        <Missions about={about?.data[0]} aboutLoading={aboutLoading} />
      </div>
    </>
  );
};

export default About;
