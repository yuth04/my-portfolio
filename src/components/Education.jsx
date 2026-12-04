import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { GraduationCap, CheckCircle2 } from "lucide-react";

const Education = () => {
  const { t } = useTranslation();

  const timelineData = [
    {
      year: "2010 - 2016",
      title: t("education.primary_school"),
      desc: t("education.primary_info"),
    },
    {
      year: "2016 - 2019",
      title: t("education.secondary_school"),
      desc: t("education.secondary_info"),
    },
    {
      year: "2019 - 2022",
      title: t("education.high_school"),
      desc: t("education.high_school_info"),
    },
    {
      year: "2022 - 2026",
      title: t("education.bachelor_degree"),
      desc: t("education.bachelor_info"),
    },
  ];

  return (
    <section className="relative w-full py-24 bg-transparent overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />

      {/* ================= HEADER ================= */}
      <div className="text-center mb-20 relative z-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold dark:text-white text-slate-800 tracking-tight">
          {t("education.our_education")}
        </h2>
        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          {t("education.description")}
        </p>
      </div>

      {/* ================= MAIN CONTAINER ================= */}
      <div className="relative max-w-5xl mx-auto px-4 md:px-0">
        {/* The Vertical Glowing Spine */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 md:-translate-x-1/2">
          {/* Animated glowing pulse down the line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-purple-500 via-pink-500 to-transparent"
          />
        </div>

        <div className="space-y-12 md:space-y-24">
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center w-full
                  ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* --- CARD --- */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                    isEven
                      ? "md:pr-16 text-left md:text-right"
                      : "md:pl-16 text-left"
                  }`}
                >
                  <div className="group relative p-6 md:p-8 rounded-3xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.2)] transition-all duration-500 hover:-translate-y-1">
                    {/* Watermark Year inside the card */}
                    <span className="absolute -top-4 -right-2 md:-top-6 md:-right-6 text-5xl md:text-7xl font-black text-slate-900/5 dark:text-white/5 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110">
                      {item.year.split(" - ")[0]}
                    </span>

                    {/* Icon row */}
                    <div
                      className={`flex items-center gap-3 mb-4 ${isEven ? "md:justify-end" : "md:justify-start"}`}
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400">
                        <GraduationCap size={20} />
                      </div>
                      <span className="text-sm font-bold tracking-widest text-purple-600 dark:text-purple-400 uppercase">
                        {item.year}
                      </span>
                    </div>

                    <h5 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-3">
                      {item.title}
                    </h5>

                    <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed relative z-10">
                      {item.desc}
                    </p>

                    {/* Subtle hover glow accent */}
                    {/* <div className={`absolute bottom-0 w-1/2 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isEven ? "right-0" : "left-0"}`} /> */}
                  </div>
                </motion.div>

                {/* --- CENTER NODE --- */}
                <div className="absolute left-6 md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 flex items-center justify-center z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: 0.1,
                    }}
                    className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-purple-500 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                  >
                    <CheckCircle2 size={20} className="text-purple-500" />
                  </motion.div>
                </div>

                {/* Empty space for the other side (Desktop) */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
