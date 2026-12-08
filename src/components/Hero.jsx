import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { SOCIALS, STACK_MAIN, STACK_ALSO } from "../data/hero";
import CodeEditorCard from "./CodeEditorCard";
// import HeroGalaxy from "./HeroGalaxy";

const Hero = () => {
  const { t } = useTranslation();

  // Smoother, slower easing for a premium feel
  const m = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F6F3FE] dark:bg-[#0B0714]
                  min-h-screen px-4 pt-32 pb-16 md:pt-[140px] lg:pt-[160px]
                  2xl:px-0 flex justify-center items-center"
    >
      {/* 3D Ambient Background Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-violet-400/20 dark:bg-violet-600/10 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-fuchsia-400/20 dark:bg-fuchsia-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl xl:max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
          {/* ================= LEFT CONTENT ================= */}
          <div className="relative">
            {/* Name / Role */}
            <motion.p
              {...m(0.1)}
              className="mb-4  md:mb-0  flex items-center gap-3 font-mono  text-violet-600 dark:text-violet-300 md:text-lg"
            >
              <span
                aria-hidden="true"
                className="text-slate-400 dark:text-slate-500"
              >
                &gt;
              </span>
              {t("hero.des_name")}
            </motion.p>

            {/* Main Headline (Hardcoded Name) */}
            <motion.h1
              {...m(0.2)}
              className="text-4xl md:text-[clamp(3.5rem,5vw,5.5rem)] font-extrabold tracking-[-0.04em] leading-[1.05]
                 bg-gradient-to-br from-slate-900 via-slate-800 to-violet-600
                 dark:from-white dark:via-slate-200 dark:to-violet-400
                 bg-clip-text text-transparent drop-shadow-sm mb-8 md:mb-0 md:py-4 md:pb-8 " 
            >
              <span className="p">{t("hero.full_name")}</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              {...m(0.3)}
              className="max-w-[54ch] text-lg md:text-xl leading-relaxed text-slate-600 dark:text-slate-400 mb-12"
            >
              <span className="font-semibold text-slate-900 dark:text-white">
                {t("hero.carrer")}
              </span>{" "}
              {t("hero.des")}
            </motion.p>

            {/* Buttons with 3D Depth */}
            <motion.div {...m(0.4)} className="flex flex-wrap gap-5 mb-10 md:mb-0">
              {/* Primary Button */}
              <motion.a
                href="#about"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group relative inline-flex items-center justify-center overflow-hidden
                           rounded-2xl px-8 py-4 text-[15px] font-bold text-white
                           bg-gradient-to-b from-violet-500 to-violet-700
                           shadow-[0_8px_0_rgb(91,33,182),0_15px_30px_-5px_rgba(124,58,237,0.4)]
                           hover:shadow-[0_4px_0_rgb(91,33,182),0_10px_20px_-5px_rgba(124,58,237,0.5)]
                           active:shadow-[0_0px_0px_rgb(91,33,182)] 
                           transition-all duration-200"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {t("hero.btn_know")}
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>

              {/* Secondary Button */}
              <motion.a
                href="#contact"
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group relative inline-flex items-center justify-center 
                           rounded-2xl px-8 py-4 text-[15px] font-bold
                           text-slate-700 dark:text-white
                           bg-white/80 dark:bg-slate-800/80 backdrop-blur-md
                           border border-slate-200 dark:border-slate-700
                           shadow-[0_8px_0_rgb(226,232,240),0_15px_30px_-5px_rgba(0,0,0,0.05)]
                           dark:shadow-[0_8px_0_rgb(15,23,42),0_15px_30px_-5px_rgba(0,0,0,0.3)]
                           hover:shadow-[0_4px_0_rgb(226,232,240),0_10px_20px_-5px_rgba(0,0,0,0.05)]
                           dark:hover:shadow-[0_4px_0_rgb(15,23,42),0_10px_20px_-5px_rgba(0,0,0,0.3)]
                           active:shadow-[0_0px_0px_rgb(226,232,240)] 
                           transition-all duration-200"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {t("hero.hire_me")}
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </motion.a>
            </motion.div>
          </div>

          {/* ================= RIGHT: 3D VISUAL ================= */}
          <div className="relative w-full flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-full max-w-[500px]"
              style={{ perspective: 1000 }}
            >
              {/* <HeroGalaxy /> */}
              <div className="relative w-full flex justify-center lg:justify-end">
                <CodeEditorCard />
              </div>
            </motion.div>
          </div>
        </div>

        {/* ================= BOTTOM RAIL (3D Glass) ================= */}
        <motion.dl
          {...m(0.6)}
          className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-3
                     rounded-[2rem] bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl
                     border border-white/60 dark:border-white/10
                     shadow-[0_30px_60px_-30px_rgba(0,0,0,0.15)] overflow-hidden"
        >
          <div className="p-8 border-b sm:border-b-0 sm:border-r border-slate-200/50 dark:border-white/10 hover:bg-white/40 dark:hover:bg-white/5 transition-colors duration-300">
            <dt className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">
              Main stack
            </dt>
            <dd className="m-0 text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
              {STACK_MAIN.join(", ")}
            </dd>
          </div>

          <div className="p-8 border-b sm:border-b-0 sm:border-r border-slate-200/50 dark:border-white/10 hover:bg-white/40 dark:hover:bg-white/5 transition-colors duration-300">
            <dt className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">
              Also comfortable with
            </dt>
            <dd className="m-0 text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
              {STACK_ALSO.join(", ")}
            </dd>
          </div>

          <div className="p-8 hover:bg-white/40 dark:hover:bg-white/5 transition-colors duration-300 flex flex-col sm:items-center justify-center">
            <dt className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
              Find me
            </dt>
            <dd className="m-0 flex gap-5">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group relative grid h-11 w-11 place-items-center rounded-full
                             bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400
                             transition-all duration-300 hover:bg-violet-100 dark:hover:bg-violet-500/20
                             hover:text-violet-600 dark:hover:text-violet-400 hover:-translate-y-1"
                >
                  <Icon
                    size={20}
                    className="relative z-10 transition-transform duration-300 group-hover:scale-110"
                  />
                </a>
              ))}
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
