import React from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import ToggleDarkmode from "./ToggleDarkmode";
import SwitchLang from "./SwitchLang";
import useNavBar from "../hooks/useNavBar";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const Navbar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    isOpen,
    setIsOpen,
    isMobile,
    activeSection,
    isHero,
    setIsHero,
    sections,
    scrollTo,
  } = useNavBar();

  const isFloating = activeSection === "home" || activeSection === "about";
  const reduce = useReducedMotion();

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    navigate(sectionId === "home" ? "/" : `/${sectionId}`);
    scrollTo(sectionId);
  };

  const handleLogoClick = () => {
    setIsOpen(false);
    navigate("/");
    scrollTo("home");
  };

  return (
    <>
      <nav
        className={`fixed z-50 flex items-center justify-between
                    transition-all duration-500 ease-out
                    ${isFloating
                      ? "top-3 left-3 right-3 md:left-6 md:right-6 rounded-2xl px-5 md:px-7 py-2.5"
                      : "top-0 left-0 right-0 rounded-none px-6 md:px-10 py-3"}
                    ${isHero
                      ? "bg-transparent text-white"
                      : "bg-white/70 dark:bg-[#0F0820]/80 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] border-b border-white/10 dark:border-white/5"}`}
      >
        {/* Logo */}
        <button
          onClick={handleLogoClick}
          className="group flex items-center gap-2.5 font-bold text-xl text-violet-600"
          aria-label="Go to home"
        >
          <span className="relative grid h-8 w-8 place-items-center">
            <svg
              viewBox="0 0 32 32"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <motion.rect
                x="1"
                y="1"
                width="30"
                height="30"
                rx="10"
                stroke="currentColor"
                strokeWidth="1.6"
                className="text-violet-600"
                initial={reduce ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
              />
            </svg>
            <motion.span
              initial={reduce ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : 0.7 }}
              className="relative text-[13px] font-semibold text-violet-600"
            >
              {"</>"}
            </motion.span>
          </span>
          YuTh.
        </button>

        {/* Desktop Menu */}
        {!isMobile && (
          <ul className="hidden md:flex items-center gap-1">
            {sections.map((item) => {
              const isActive = activeSection === item;
              return (
                <li key={item} className="relative">
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`relative z-10 px-3.5 py-2 text-sm font-semibold
                                transition-colors duration-300
                                ${isActive
                                  ? "text-purple-500"
                                  : "text-slate-700 dark:text-slate-200 hover:text-purple-500"}`}
                  >
                    {t(`nav.${item}`)}
                  </button>

                  {/* Sliding active pill */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg bg-purple-500/10"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <SwitchLang />
          <ToggleDarkmode />
        </div>

        {/* Mobile Control */}
        <div className="flex md:hidden items-center gap-3 text-purple-500">
          <ToggleDarkmode hero={isHero} setIshero={setIsHero} />
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="grid h-9 w-9 place-items-center rounded-lg hover:bg-purple-500/10 transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed top-0 right-0 z-50 h-full w-[72%] max-w-xs
                       overflow-y-auto bg-white dark:bg-[#0F0820]
                       border-l border-purple-500/20 shadow-2xl
                       text-slate-700 dark:text-white"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/10">
              <span className="text-xl font-extrabold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
                Menu.
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-lg hover:bg-purple-500/10 transition-colors text-purple-500"
              >
                <X size={22} />
              </button>
            </div>

            <ul className="flex flex-col gap-1 px-4 py-6">
              {sections.map((item) => {
                const isActive = activeSection === item;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold
                                  transition-colors duration-200
                                  ${isActive
                                    ? "bg-purple-500/10 text-purple-500"
                                    : "hover:bg-purple-500/5 hover:text-purple-500"}`}
                    >
                      {t(`nav.${item}`)}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="px-6 py-4 border-t border-purple-500/10 flex justify-center">
              <SwitchLang />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;