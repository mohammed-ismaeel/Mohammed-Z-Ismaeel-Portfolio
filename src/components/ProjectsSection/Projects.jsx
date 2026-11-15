import "./ProjectsStyle.css";
import Button from "../Button/Button";
import MyProjects, { getLocalizedProject } from "../MyProjects";

import React, { useRef, useState, useEffect } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import { motion, useInView } from "framer-motion";

// import required modules
import { EffectCoverflow, Pagination } from "swiper/modules";
import detailsButtonIcon from "./../../assets/images/Icon.svg";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

const Projects = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl";
  const swiperRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const initialProjectIndex = Math.max(
    0,
    MyProjects.findIndex((project) => project.id === 8)
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.01 });

  const [prevScroll, setPrevScroll] = useState(window.scrollY);
  const [direction, setDirection] = useState("down");
  const [animateNow, setAnimateNow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setDirection(current > prevScroll ? "down" : "up");
      setPrevScroll(current);

      const sectionTop = ref.current?.getBoundingClientRect().top;

      if (direction === "up" && sectionTop > window.innerHeight) {
        setAnimateNow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScroll, direction]);

  useEffect(() => {
    if (isInView && direction === "down") {
      setAnimateNow(true);
    }
  }, [isInView, direction]);

  return (
    <div className="parent">
      <section
        ref={ref}
        className="projects w-4/5 my-0 mx-auto py-20 px-0 max-xl:py-16 max-lg:py-14 max-sm:py-12 max-sm:w-11/12 text-center"
        id="Projects"
      >
        <motion.h1
          className="text-white top-title text-center text-4xl font-black pb-6 tracking-[-0.04em] max-lg:text-3xl max-sm:text-2xl"
          initial={{ opacity: 0, y: -100 }}
          animate={animateNow ? { opacity: 1, y: 0 } : { opacity: 0, y: -100 }}
          transition={{ duration: 0.7 }}
        >
          {t("projects.titlePrefix")}{" "}
          <span className="text-blue">{t("projects.titleHighlight")}</span>
        </motion.h1>
        <motion.p
          className="text-slate-400 text-center w-4/5 my-0 mx-auto leading-7 max-lg:text-base max-sm:text-sm"
          initial={{ opacity: 0, y: 40 }}
          animate={animateNow ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t("projects.description")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={animateNow ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex justify-center items-center gap-12 pt-14 w-full max-lg:gap-8 max-sm:gap-4 max-sm:pt-8">
            <main className="slider-main-container max-lg:w-full">
              <Swiper
                key={`projects-swiper-${i18n.language}`}
                dir={isRtl ? "rtl" : "ltr"}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                effect={isMobile ? "slide" : "coverflow"}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={isMobile ? 1.2 : "auto"}
                spaceBetween={isMobile ? 16 : 0}
                loop={true}
                initialSlide={initialProjectIndex}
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
                className="mySwiper h-[430px] max-lg:h-[370px] max-sm:h-[310px] flex"
              >
                {MyProjects?.map((ele, index) => {
                  const proj = getLocalizedProject(ele, i18n.language);
                  return (
                    <SwiperSlide
                      key={index}
                      className={
                        isMobile
                          ? "w-[85%] max-w-[320px]"
                          : "w-1/3 glass-panel rounded-2xl overflow-hidden"
                      }
                    >
                      <div className="swiper-card h-full flex flex-col">
                        <div className="project-img h-[68%] overflow-hidden relative">
                          <div className="overlay">
                            <Link
                              to={`Details/${ele.id}`}
                              className="flex gap-2 items-center text-xl max-sm:text-base"
                            >
                              <span>{t("projects.show")}</span>
                              <FontAwesomeIcon icon="fa-solid fa-arrow-up-right-from-square" />{" "}
                            </Link>
                          </div>

                          <img
                            src={ele.urlimage}
                            loading="lazy"
                            alt={proj.title}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="mt-4 flex-1 flex justify-between text-start px-5 pb-4 max-sm:px-3 max-sm:mt-2.5 max-sm:pb-3">
                          <div className="pe-2">
                            <h1 className="text-xl max-sm:text-sm font-bold text-white">
                              {proj.title}
                            </h1>
                            <p className="text-slate-400 text-base max-sm:text-xs pt-1 leading-relaxed">
                              {t("projects.tools")}: {proj.tools}
                            </p>
                          </div>
                          {ele.demo && (
                            <div className="details-button w-8 h-8 max-sm:w-6 max-sm:h-6 shrink-0">
                              <a
                                href={ele.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <img
                                  src={detailsButtonIcon}
                                  alt=""
                                  className="w-full h-full"
                                />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>

              <div
                className="nav-btn custom-prev-button text-blue absolute top-1/2 -left-10 transform -translate-y-1/2 cursor-pointer z-10 max-lg:-left-6 max-sm:-left-4"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="40"
                  height="40"
                  className={`main-grid-item-icon glass-panel rounded-xl border border-blue/40 opacity-90 max-sm:w-8 max-sm:h-8 max-md:w-10 max-md:h-10 max-md:opacity-100 ${
                    isRtl ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="#007fff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                >
                  <line x1="19" x2="5" y1="12" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </div>

              <div
                className="nav-btn custom-next-button text-blue absolute top-1/2 -right-10 transform -translate-y-1/2 cursor-pointer z-10 max-lg:-right-6 max-sm:-right-4"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next slide"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="40"
                  height="40"
                  className={`main-grid-item-icon glass-panel rounded-xl border border-blue/40 opacity-90 max-sm:w-8 max-sm:h-8 max-md:w-10 max-md:h-10 max-md:opacity-100 ${
                    isRtl ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="#007fff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                >
                  <line x1="5" x2="19" y1="12" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </main>
          </div>
        </motion.div>

        <Button
          contentButton={t("projects.moreProjects")}
          href={"https://github.com/mohammed-ismaeel/"}
          target={"_blank"}
        />
      </section>
    </div>
  );
};

export default Projects;
