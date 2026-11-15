import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import React, { useRef, useState, useEffect } from "react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

// import required modules
import { EffectCoverflow, Pagination } from "swiper/modules";
import MyProjects, { getLocalizedProject } from "../MyProjects";
import { Link } from "react-router-dom";
import detailsButtonIcon from "./../../assets/images/Icon.svg";
import { useTranslation } from "react-i18next";

const BestProjects = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl";
  const swiperRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="best-projects w-11/12 mx-auto my-10">
      <div className="heading flex justify-between items-center">
        <div>
          <p className="text-blue font-semibold text-xl">
            {t("projects.portfolioBadge")}
          </p>
          <h1 className="text-3xl text-blacky font-semibold dark:text-white">
            {t("projects.bestTitlePrefix")}{" "}
            <span className="text-blue">{t("projects.bestTitleHighlight")}</span>
          </h1>
        </div>
        <div className="pagination flex gap-3">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous slide"
            className="group w-12 h-12 glass-panel rounded-xl border border-blue/20 flex items-center justify-center hover:border-blue/40 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-110 hover:-translate-y-1"
          >
            <FontAwesomeIcon
              icon={isRtl ? "fa-solid fa-chevron-right" : "fa-solid fa-chevron-left"}
              className="text-blue text-xl group-hover:-translate-x-0.5 transition-transform duration-300"
            />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next slide"
            className="group w-12 h-12 glass-panel rounded-xl border border-blue/20 flex items-center justify-center hover:border-blue/40 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-110 hover:-translate-y-1"
          >
            <FontAwesomeIcon
              icon={isRtl ? "fa-solid fa-chevron-left" : "fa-solid fa-chevron-right"}
              className="text-blue text-xl group-hover:translate-x-0.5 transition-transform duration-300"
            />
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center gap-12 pt-14 w-full mb-14">
        <main className="slider-main-container max-lg:w-full">
          <Swiper
            key={`best-projects-swiper-${i18n.language}`}
            dir={isRtl ? "rtl" : "ltr"}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            effect={isMobile ? "slide" : "coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={isMobile ? 1.2 : "auto"}
            spaceBetween={isMobile ? 16 : 0}
            loop={true}
            initialSlide={Math.floor(MyProjects.length / 2)}
            coverflowEffect={
              !isMobile
                ? {
                    rotate: 50,
                    stretch: 0,
                    depth: 100,
                    modifier: 1,
                    slideShadows: true,
                  }
                : undefined
            }
            modules={isMobile ? [Pagination] : [EffectCoverflow, Pagination]}
            className="mySwiper h-96 flex max-md:h-80"
          >
            {MyProjects?.map((ele, index) => {
              const proj = getLocalizedProject(ele, i18n.language);
              return (
                <SwiperSlide
                  key={index}
                  className={isMobile ? "w-[85%] max-w-[320px]" : "w-1/3 bg-white"}
                >
                  <div className="swiper-card h-full relative">
                    <div className="project-img h-3/4 overflow-hidden relative ">
                      <div className="overlay">
                        <Link
                          to={`/Details/${ele.id}`}
                          className="flex gap-2 items-center text-xl"
                        >
                          <span>{t("projects.show")}</span>
                          <FontAwesomeIcon icon="fa-solid fa-arrow-up-right-from-square" />
                        </Link>
                      </div>
                      <img src={ele.urlimage} alt={proj.title} />
                    </div>
                    <div className=" w-full text-start absolute bottom-0 h-1/4 max-md:pt-1 max-sm:pt-3">
                      <div className="flex justify-between px-5 py-1 max-md:px-3">
                        <div>
                          <h1 className="text-xl max-sm:text-sm max-md:text-lg font-semibold text-blacky">
                            {proj.title}
                          </h1>
                          <p className="text-mygray text-lg max-lg:text-sm max-sm:text-xs max-sm:text-wrap max-sm:max-w-40 max-md:max-w-56">
                            {t("projects.tools")}: {proj.tools}
                          </p>
                        </div>
                        {ele.demo && (
                          <div className="details-button w-8 h-8 min-h-6 min-w-6 shrink-0">
                            <a
                              href={ele.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <img
                                src={detailsButtonIcon}
                                alt=""
                                className="w-full h-full min-w-6 min-h-6"
                              />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </main>
      </div>
    </div>
  );
};

export default BestProjects;
