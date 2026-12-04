import { motion } from "framer-motion";
import { galaxyArmA, galaxyArmB } from "../data/galaxy";
import GalaxyCore from "./GalaxyCore"; // Importing the split component

export default function HeroGalaxy() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        e.currentTarget.style.setProperty("--rx", `${-y * 8}deg`);
        e.currentTarget.style.setProperty("--ry", `${x * 8}deg`);
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.setProperty("--rx", "0deg");
        e.currentTarget.style.setProperty("--ry", "0deg");
      }}
      style={{ perspective: 1100 }}
      className="relative m-0 w-full max-w-[420px] aspect-square
                 justify-self-center lg:justify-self-end group cursor-pointer select-none
                 [transform-style:preserve-3d]"
    >
      <div
        className="relative h-full w-full [transform-style:preserve-3d]
                   [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]
                   transition-transform duration-300 ease-out will-change-transform"
      >
        {/* ===== NEBULA CLOUDS ===== */}
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full blur-3xl opacity-70
                     bg-[conic-gradient(from_0deg,
                         rgba(124,58,237,0.0)_0deg,
                         rgba(124,58,237,0.55)_45deg,
                         rgba(236,72,153,0.35)_120deg,
                         rgba(34,211,238,0.45)_200deg,
                         rgba(139,92,246,0.5)_300deg,
                         rgba(124,58,237,0.0)_360deg)]"
        />
        <motion.div
          aria-hidden
          animate={{ rotate: -360 }}
          transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
          className="absolute inset-6 rounded-full blur-3xl opacity-50
                     bg-[conic-gradient(from_180deg,
                         rgba(236,72,153,0.5),
                         transparent_40%,
                         rgba(34,211,238,0.5),
                         transparent_80%)]"
        />

        {/* ===== ARM A — main stack (clockwise) ===== */}
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          {galaxyArmA.map((s, i) => {
            const angle = (i / galaxyArmA.length) * 360;
            const radius = 42;
            const rad = (angle * Math.PI) / 180;
            const x = 50 + Math.cos(rad) * radius;
            const y = 50 + Math.sin(rad) * radius;
            const Icon = s.icon;
            return (
              <div
                key={s.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: `${y}%`, left: `${x}%` }}
              >
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                  className={`flex items-center gap-1.5 rounded-full
                              border px-2 py-1 backdrop-blur-md
                              ${s.bg}
                              shadow-[0_0_18px_rgba(139,92,246,0.55)]`}
                  title={s.name}
                >
                  <Icon size={13} className={s.color} />
                  <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                    {s.name}
                  </span>
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* ===== ARM B — secondary stack (counter-clockwise) ===== */}
        <motion.div
          aria-hidden
          animate={{ rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          {galaxyArmB.map((s, i) => {
            const angle = (i / galaxyArmB.length) * 360 + 22.5;
            const radius = 34;
            const rad = (angle * Math.PI) / 180;
            const x = 50 + Math.cos(rad) * radius;
            const y = 50 + Math.sin(rad) * radius;
            const Icon = s.icon;
            return (
              <div
                key={s.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: `${y}%`, left: `${x}%` }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                  className={`flex items-center justify-center rounded-full
                              border p-1.5 backdrop-blur-md
                              ${s.bg}
                              shadow-[0_0_14px_rgba(236,72,153,0.5)]`}
                  title={s.name}
                >
                  <Icon size={14} className={s.color} />
                </motion.div>
              </div>
            );
          })}
        </motion.div>

        {/* ===== SHOOTING STARS ===== */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            aria-hidden
            className="absolute h-px w-20 origin-left
                       bg-gradient-to-r from-transparent via-white to-transparent
                       shadow-[0_0_8px_1px_rgba(255,255,255,0.8)]"
            style={{ top: `${20 + i * 25}%`, left: "8%", rotate: "-25deg" }}
            animate={{ x: ["-40px", "360px"], opacity: [0, 1, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: i * 3.5,
              repeatDelay: 6,
              ease: "easeOut",
            }}
          />
        ))}

        {/* ===== SPLIT COMPONENT: GALACTIC CORE ===== */}
        <GalaxyCore galaxyArmA={galaxyArmA} />
      </div>
    </motion.div>
  );
}