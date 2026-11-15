import ServicesCard from "../ServicesCard/ServicesCard";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { LuMonitor, LuServer, LuDatabase, LuLayers } from "react-icons/lu";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const isInView = useInView(ref, { amount: isMobile ? 0.01 : 0.2 });

  const [prevScroll, setPrevScroll] = useState(window.scrollY);
  const [direction, setDirection] = useState("down");
  const [animateNow, setAnimateNow] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    if (isMobile) {
      setAnimateNow(true);
    } else if (isInView && direction === "down") {
      setAnimateNow(true);
    }
  }, [isInView, direction, isMobile]);

  return (
    <section
      ref={ref}
      className="services w-4/5 mx-auto my-0 py-36 px-0 max-xl:py-28 max-lg:py-24 max-sm:py-20 max-sm:w-11/12"
      id="Services"
    >
      <motion.p
        className="section-kicker"
        initial={{ opacity: 0, y: 40 }}
        animate={animateNow ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <span>{t("services.badge")}</span>
      </motion.p>

      <motion.h1
        className="text-white text-center text-4xl font-black pb-6 tracking-[-0.04em] max-lg:text-3xl max-sm:text-2xl"
        initial={{ opacity: 0, y: -100 }}
        animate={animateNow ? { opacity: 1, y: 0 } : { opacity: 0, y: -100 }}
        transition={{ duration: 0.7 }}
      >
        {t("services.titlePrefix")}{" "}
        <span className="text-blue">{t("services.titleHighlight")}</span>
      </motion.h1>

      <motion.p
        className="text-slate-400 text-center w-4/5 my-0 mx-auto max-[400px]:w-full leading-7 max-lg:text-base max-sm:text-sm"
        initial={{ opacity: 0, y: 40 }}
        animate={animateNow ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {t("services.description")}
      </motion.p>
      <div className="cards flex justify-between gap-6 mt-12 flex-wrap max-xl:justify-center max-lg:gap-4 max-sm:gap-3 items-stretch">
        {[
          {
            icon: <LuMonitor style={{ fontSize: "80px" }} />,
            title: t("services.frontendTitle"),
            desc: t("services.frontendDesc"),
          },
          {
            icon: <LuServer style={{ fontSize: "80px" }} />,
            title: t("services.backendTitle"),
            desc: t("services.backendDesc"),
          },
          {
            icon: <LuDatabase style={{ fontSize: "80px" }} />,
            title: t("services.databaseTitle"),
            desc: t("services.databaseDesc"),
          },
          {
            icon: <LuLayers style={{ fontSize: "80px" }} />,
            title: t("services.fullstackTitle"),
            desc: t("services.fullstackDesc"),
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -100 }}
            className="w-[22%] min-w-60 max-xl:w-[45%] max-lg:w-[45%] max-sm:w-full max-xl:flex max-xl:justify-center h-full flex flex-col"
            animate={animateNow ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.2, delay: 0.4 + i * 0.2 }}
          >
            <ServicesCard
              icon={card.icon}
              title={card.title}
              desc={card.desc}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
