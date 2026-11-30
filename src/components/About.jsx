import React, { useState } from "react";
import profile from "../assets/hero/yuth.jpg";
import { useTranslation } from "react-i18next";
import Education from "./Education";
import { motion, AnimatePresence } from "framer-motion";
import SKILL_GROUPS from "../data/technologies";
import {
  Sparkles,
  MapPin,
  BadgeCheck,
  Code2,
  ArrowUpRight,
} from "lucide-react";

const TOTAL_SKILLS = SKILL_GROUPS.reduce(
  (sum, group) => sum + group.skills.length,
  0,
);

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  const { t } = useTranslation();
  const [activeGroup, setActiveGroup] = useState("All");

  const visibleGroups =
    activeGroup === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.label === activeGroup);

  return (
    <section className="relative py-24 bg-gray-100 dark:bg-slate-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <div className="flex items-center justify-center mb-4">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-20 h-[2px] bg-purple-500 mr-3 rounded"
            />
            <h3 className="text-sm font-medium text-slate-800 dark:text-white uppercase tracking-widest">
              {t("about.about_me")}
            </h3>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-20 h-[2px] bg-purple-500 ml-3 rounded"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-700 dark:text-white">
            {t("about.who_am_i")}
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* ================= PROFILE SHOWCASE ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:sticky lg:top-28"
          >
            {/* Ambient glow behind the card */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-purple-500/30 via-pink-500/20 to-cyan-400/10 rounded-[2.5rem] blur-3xl" />

            {/* Card */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="group relative rounded-[2rem] p-[1px]
                         bg-gradient-to-br from-purple-500/70 via-pink-500/40 to-cyan-400/40
                         shadow-[0_20px_60px_-15px_rgba(139,92,246,0.45)]"
            >
              <div className="relative rounded-[2rem] overflow-hidden
                              bg-white dark:bg-slate-950">
                {/* Photo */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={profile}
                    alt="Nheung Phearakyuth"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out
                               group-hover:scale-[1.06]"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t
                                  from-black/85 via-black/20 to-transparent" />

                  {/* Subtle radial light top-right */}
                  <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full
                                  bg-purple-500/40 blur-3xl pointer-events-none" />

                  {/* Top badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full
                                     bg-white/15 backdrop-blur-md border border-white/25
                                     px-3 py-1 text-[10px] font-semibold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Available for work
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full
                                     bg-black/40 backdrop-blur-md border border-white/15
                                     px-2.5 py-1 text-[10px] font-semibold text-white">
                      <BadgeCheck size={12} className="text-cyan-300" />
                      Verified
                    </span>
                  </div>

                  {/* Bottom info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="flex items-center gap-1.5 text-[10px] uppercase
                                      tracking-widest text-purple-300 mb-1">
                          <Sparkles size={11} />
                          Full Stack Developer
                        </p>
                        <h3 className="text-white font-bold text-lg leading-tight">
                          Nheung Phearakyuth
                        </h3>
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-white/70">
                          <MapPin size={11} />
                          Phnom Penh, Cambodia
                        </p>
                      </div>

                      {/* <button
                        type="button"
                        aria-label="View profile"
                        className="shrink-0 grid h-10 w-10 place-items-center rounded-full
                                   bg-white/15 backdrop-blur-md border border-white/30
                                   text-white transition-all duration-300
                                   hover:bg-white hover:text-slate-900 hover:scale-110"
                      >
                        <ArrowUpRight size={16} />
                      </button> */}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating tech badge (decorative) */}
            {/* <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-3 top-10 z-10 hidden sm:flex
                         items-center gap-1.5 rounded-2xl bg-white dark:bg-slate-800
                         border border-gray-200 dark:border-slate-700
                         shadow-xl px-3 py-2"
            >
              <Code2 size={14} className="text-purple-500" />
              <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                {TOTAL_SKILLS}+ skills
              </span>
            </motion.div> */}

            {/* Stats */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="group/stat relative overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-lg">
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent opacity-0 group-hover/stat:opacity-100 transition-opacity" />
                <p className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  10+
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Projects Done
                </p>
              </div>

              <div className="group/stat relative overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-lg">
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-pink-400/60 to-transparent opacity-0 group-hover/stat:opacity-100 transition-opacity" />
                <p className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  {TOTAL_SKILLS}+
                </p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Technologies
                </p>
              </div>
            </div>
          </motion.div>

          {/* ================= TEXT CONTENT ================= */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2 space-y-10"
          >
            {/* Description */}
            <div className="space-y-4">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {t("about.greeting")}{" "}
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                  {t("about.name")}
                </span>
                {t("about.des_1")}
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {t("about.des_2")}
              </p>
            </div>

            {/* Technologies */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                  Technologies I work with
                </h3>

                <div className="flex flex-wrap gap-2">
                  {["All", ...SKILL_GROUPS.map((group) => group.label)].map(
                    (label) => {
                      const isActive = activeGroup === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setActiveGroup(label)}
                          className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-500 ease-out ${
                            isActive
                              ? "text-white bg-purple-800 border-transparent"
                              : "border-gray-300 dark:border-slate-600 text-gray-500 dark:text-gray-400 hover:border-purple-400 hover:text-purple-500"
                          }`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="active-skill-filter"
                              className="absolute inset-0 bg-purple-800 rounded-full shadow-sm -z-10"
                              transition={{
                                type: "spring",
                                stiffness: 250,
                                damping: 28,
                                mass: 0.9,
                              }}
                            />
                          )}
                          {label}
                        </button>
                      );
                    },
                  )}
                </div>
              </div>

              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={activeGroup}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  {visibleGroups.map((group) => (
                    <div key={group.label}>
                      {activeGroup === "All" && (
                        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-purple-500/80 dark:text-purple-400/80">
                          {group.label}
                        </p>
                      )}

                      <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-wrap gap-2"
                      >
                        {group.skills.map((skill) => {
                          const Icon = skill.icon;
                          return (
                            <motion.span
                              key={`${group.label}-${skill.name}`}
                              variants={itemVariants}
                              transition={{ duration: 0.4, ease: "easeOut" }}
                              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium border backdrop-blur-sm cursor-default transition-all duration-500 ease-out hover:scale-105 hover:shadow-lg ${skill.bg}`}
                            >
                              <span className={`text-base ${skill.color}`}>
                                <Icon />
                              </span>
                              <span className="text-gray-700 dark:text-gray-200">
                                {skill.name}
                              </span>
                            </motion.span>
                          );
                        })}
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <Education />
    </section>
  );
};

export default About;