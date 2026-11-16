import NavBar from "./../NavBar/NavBar";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import MyProjects, { getLocalizedProject } from "../MyProjects";
import "./ProjectStyle.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import BestProjects from "../BestProjects/BestProjects";
import Footer from "../Footer/Footer";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";

const ProjectDetails = ({ onClick }) => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl";
  const key = useParams();
  const [currentProjectId, setCurrentProjectId] = useState(key.id);
  const rawProject = MyProjects.find((e) => e.id == currentProjectId);
  const x = rawProject ? getLocalizedProject(rawProject, i18n.language) : null;

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [justLoaded, setJustLoaded] = useState(true);

  const navigate = useNavigate();
  const { pathname } = useLocation();

  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.01 });

  const [prevScroll, setPrevScroll] = useState(window.scrollY);
  const [direction, setDirection] = useState("down");
  const [animateNow, setAnimateNow] = useState(false);

  useEffect(() => {
    if (key.id !== currentProjectId) {
      setAnimateNow(false);

      const timeout = setTimeout(() => {
        setCurrentProjectId(key.id);
        setAnimateNow(true);
      }, 700);

      return () => clearTimeout(timeout);
    }
  }, [key.id, currentProjectId]);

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

  useEffect(() => {
    if (x?.title) {
      document.title = `${x.title} | ${t("seo.title")}`;
    }
  }, [x?.title, t]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (justLoaded && ref.current) {
      const top = ref.current.getBoundingClientRect().top;
      const isVisible = top < window.innerHeight;
      if (isVisible) {
        setAnimateNow(true);
        setJustLoaded(false);
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isFullscreen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isFullscreen) return;

      if (e.key === "ArrowRight") {
        if (isRtl) {
          handlePrevImage();
        } else {
          handleNextImage();
        }
      } else if (e.key === "ArrowLeft") {
        if (isRtl) {
          handleNextImage();
        } else {
          handlePrevImage();
        }
      } else if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen, isRtl, x]);

  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  const handleTouchStart = (e) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX || !x) return;

    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      handleNextImage();
    } else if (distance < -minSwipeDistance) {
      handlePrevImage();
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  const handleNextImage = () => {
    if (!x?.gallery?.length) return;
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % x.gallery.length);
  };

  const handlePrevImage = () => {
    if (!x?.gallery?.length) return;
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + x.gallery.length) % x.gallery.length
    );
  };

  if (!x) {
    return (
      <div className="all min-h-screen flex items-center justify-center text-white">
        <p>Project not found.</p>
      </div>
    );
  }

  return (
    <div className="all">
      {isFullscreen && (
        <div
          className="fixed inset-0 bg-black/90 flex justify-center items-center z-[1000000] pt-20"
          onClick={() => setIsFullscreen(false)}
        >
          <div className="relative w-full h-full flex justify-center items-center">
            <img
              src={x.gallery[currentImageIndex]}
              alt="Fullscreen Project"
              className="max-w-full max-h-full object-contain"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            />
            <button
              className="absolute top-5 right-5 text-white text-4xl hover:text-blue transition-colors duration-200"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen preview"
            >
              &times;
            </button>

            {/* Navigation buttons in lightbox */}
            <button
              className="group absolute left-5 w-14 h-14 rounded-xl bg-slate-800/50 border border-slate-600/30 text-slate-300 hover:text-white hover:border-blue/50 hover:bg-blue/10 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] flex items-center justify-center backdrop-blur-sm"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              aria-label="Previous image"
            >
              <span className="text-3xl font-light group-hover:font-normal transition-all duration-300">
                &#8249;
              </span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button
              className="group absolute right-5 w-14 h-14 rounded-xl bg-slate-800/50 border border-slate-600/30 text-slate-300 hover:text-white hover:border-blue/50 hover:bg-blue/10 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] flex items-center justify-center backdrop-blur-sm"
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              aria-label="Next image"
            >
              <span className="text-3xl font-light group-hover:font-normal transition-all duration-300">
                &#8250;
              </span>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      )}

      {/* Top Bar Navigation */}
      <div className="fixed top-0 left-0 w-full z-[999999] pointer-events-none">
        <div className="w-[94%] max-w-7xl h-14 max-sm:h-12 flex justify-between items-center mx-auto mt-4 max-sm:mt-2.5 px-8 max-lg:px-6 max-sm:px-3 max-[360px]:px-2 py-0 glass-panel rounded-2xl pointer-events-auto">
          <button
            onClick={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                window.location.href = "/#Projects";
              }
            }}
            className="group text-blue flex items-center gap-2 max-sm:gap-1.5 cursor-pointer glass-panel rounded-xl px-4 py-2 max-sm:px-2.5 max-sm:py-1.5 border border-blue/20 shadow-[0_0_30px_rgba(56,189,248,0.12)] hover:shadow-[0_0_50px_rgba(56,189,248,0.2)] hover:border-blue/40 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 bg-transparent shrink-0"
          >
            <div className="w-7 h-7 max-sm:w-6 max-sm:h-6 rounded-lg bg-blue/10 border border-blue/30 flex items-center justify-center shrink-0 group-hover:bg-blue/20 group-hover:border-blue/50 transition-all duration-300">
              <FontAwesomeIcon
                icon={isRtl ? "fa-solid fa-chevron-right" : "fa-solid fa-chevron-left"}
                className="text-base max-sm:text-xs"
              />
            </div>
            <span className="font-medium text-base max-sm:hidden">
              {t("projectDetails.backToProjects")}
            </span>
            <span className="font-medium text-sm hidden max-sm:inline whitespace-nowrap">
              {t("projectDetails.back")}
            </span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          <div className="flex items-center gap-4 max-sm:gap-2 max-[360px]:gap-1.5 shrink-0">
            <LanguageSwitcher />
            <div className="logo text-2xl max-lg:text-xl max-sm:text-base max-[360px]:text-sm font-bold text-white tracking-tight shrink-0 whitespace-nowrap">
              Dev.<span className="text-blue">Mohammed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="project-details w-11/12 min-h-screen pt-24 pb-16 mx-auto my-0 flex justify-center items-center max-lg:h-auto max-lg:mb-24 max-sm:pt-20">
        <div className="flex justify-between items-center gap-10 w-full max-w-7xl max-lg:flex-col max-lg:my-auto max-lg:items-center max-lg:mt-24 max-sm:gap-6">
          <motion.div
            ref={ref}
            className="project-image touch-auto border border-solid border-blue/20 rounded-3xl overflow-hidden relative w-[42%] max-w-[480px] h-[340px] max-lg:w-full max-lg:max-w-full max-lg:h-[280px] max-sm:h-[230px] flex-shrink-0 glass-panel shadow-[0_0_90px_rgba(56,189,248,0.14)] group"
            initial={{ opacity: 0, x: isRtl ? 100 : -100 }}
            animate={
              animateNow
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: isRtl ? 100 : -100 }
            }
            transition={{ duration: 0.7 }}
          >
            <img
              src={x.urlimage}
              alt={x.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            <div className="overlay absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center items-center">
              <button
                onClick={() => setIsFullscreen(true)}
                className="group/btn relative px-6 py-3 bg-blue/10 backdrop-blur-md border border-blue/30 rounded-full text-white font-semibold text-base hover:bg-blue/20 hover:border-blue/50 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                <span className="flex items-center gap-2">
                  <FontAwesomeIcon icon="fa-solid fa-eye" className="text-sm" />
                  {t("projectDetails.viewProject")}
                  <FontAwesomeIcon
                    icon={isRtl ? "fa-solid fa-arrow-left" : "fa-solid fa-arrow-right"}
                    className="text-sm group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform"
                  />
                </span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue/20 to-cyan/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </motion.div>

          <div className="info flex-1 w-full max-w-2xl max-lg:max-w-full max-lg:px-4">
            <motion.div
              ref={ref}
              className="about-project glass-panel glow-card rounded-3xl p-8 max-sm:p-5 text-start"
              initial={{ opacity: 0, x: isRtl ? -100 : 100 }}
              animate={
                animateNow
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: isRtl ? -100 : 100 }
              }
              transition={{ duration: 0.7 }}
            >
              <div className="top flex justify-between items-start max-sm:flex-col max-sm:gap-3">
                <div>
                  <h1 className="title-project text-4xl text-white font-black tracking-[-0.04em] max-lg:text-3xl max-sm:text-2xl">
                    {x.title}
                  </h1>
                  <p className="date text-slate-400 pt-1 max-sm:text-sm">
                    {x.date}
                  </p>
                </div>
                {x.demo && (
                  <a
                    href={x.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative px-5 py-2.5 bg-blue/10 backdrop-blur-md border border-blue/30 rounded-xl text-white font-semibold text-sm hover:bg-blue/20 hover:border-blue/50 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center gap-2"
                  >
                    <span className="flex items-center gap-2">
                      {t("projectDetails.liveDemo")}
                      <FontAwesomeIcon
                        icon="fa-solid fa-arrow-up-right-from-square"
                        className="text-xs group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                      />
                    </span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue/20 to-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                )}
              </div>
              <p className="info-project pt-5 text-slate-300 text-lg leading-8 max-lg:text-base max-sm:text-sm max-sm:leading-7 whitespace-pre-line">
                {x.desc}
              </p>
              <div className="tools pt-5 pb-6 space-y-2">
                <div className="max-sm:flex max-sm:flex-col max-sm:gap-1">
                  <h3 className="text-lg text-white inline-block me-5 font-bold max-sm:text-base max-sm:me-0">
                    {x.frameworks || x.libraries
                      ? t("projectDetails.basicLanguages")
                      : t("projectDetails.technologies")}
                    :
                  </h3>
                  <span className="text-lg text-blue font-semibold max-sm:text-base">
                    {x.basicLanguages}
                  </span>
                </div>
                {x.frameworks && (
                  <div className="max-sm:flex max-sm:flex-col max-sm:gap-1">
                    <h3 className="text-lg text-white inline-block me-5 font-bold max-sm:text-base max-sm:me-0">
                      {t("projectDetails.frameworks")}:
                    </h3>
                    <span className="text-lg text-blue font-semibold max-sm:text-base">
                      {x.frameworks}
                    </span>
                  </div>
                )}
                {x.libraries && (
                  <div className="max-sm:flex max-sm:flex-col max-sm:gap-1">
                    <h3 className="text-lg text-white inline-block me-5 font-bold max-sm:text-base max-sm:me-0">
                      {t("projectDetails.libraries")}:
                    </h3>
                    <span className="text-lg text-blue font-semibold max-sm:text-base">
                      {x.libraries}
                    </span>
                  </div>
                )}
              </div>

              {x.github && (
                <div className="link-project">
                  <a
                    href={x.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative px-5 py-3 bg-blue/10 backdrop-blur-md border border-blue/30 rounded-xl text-white font-semibold text-sm hover:bg-blue/20 hover:border-blue/50 hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center gap-2 w-max max-sm:w-full"
                  >
                    <span className="flex items-center gap-2">
                      <FontAwesomeIcon
                        icon="fa-brands fa-github"
                        className="text-base"
                      />
                      {t("projectDetails.githubRepo")}
                      <FontAwesomeIcon
                        icon="fa-solid fa-arrow-up-right-from-square"
                        className="text-xs group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                      />
                    </span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue/20 to-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="w-full h-px border border-dashed border-blue relative">
        <div className="absolute border-4 border-blue border-solid rounded-full w-6 h-6 -translate-y-1/2 bg-darkybg left-1/2 shadow-[0_0_30px_rgba(56,189,248,0.5)]"></div>
      </div>
      <BestProjects />
      <Footer />
    </div>
  );
};

export default ProjectDetails;
