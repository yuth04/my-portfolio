import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const code = `const developer = {
  name: "Phearakyuth",
  role: "Full Stack Developer",
  skills: ["React", "Laravel", "Java"],
};

export default developer;`;

const CodeEditorCard = () => {
  const [typedCode, setTypedCode] = useState("");

  // Typing animation
  useEffect(() => {
    let index = 0;
    let timeout;
    let cancelled = false;

    const type = () => {
      if (cancelled) return;

      if (index < code.length) {
        index++;
        setTypedCode(code.slice(0, index));
        timeout = setTimeout(type, 40);
      } else {
        timeout = setTimeout(() => {
          if (cancelled) return;
          index = 0;
          setTypedCode("");
          timeout = setTimeout(type, 500);
        }, 2500);
      }
    };

    timeout = setTimeout(type, 700);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  // 3D Mouse Interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 20,
  });

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 20,
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Syntax Highlighting
  const renderCode = (value) => {
    const tokens = /(\bconst\b|\bexport\b|\bdefault\b|"[^"]*")/g;

    return value.split(tokens).map((part, index) => {
      let color = "text-slate-700 dark:text-slate-300";

      if (["const", "export", "default"].includes(part)) {
        color = "text-violet-500 dark:text-violet-400";
      } else if (part.startsWith('"')) {
        color = "text-emerald-600 dark:text-emerald-400";
      }

      return (
        <span key={index} className={color}>
          {part}
        </span>
      );
    });
  };

  const lineCount = Math.max(1, typedCode.split("\n").length);

  return (
    <div className="relative w-full max-w-[380px] mx-auto py-6">
      {/* 3D Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.3, 0.55, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -inset-6 rounded-full
                   bg-violet-500/20 blur-3xl"
      />

      {/* 3D Perspective Container */}
      <div className="relative" style={{ perspective: "1000px" }}>
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          animate={{
            y: [0, -7, 0],
          }}
          transition={{
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          whileHover={{
            scale: 1.025,
          }}
          className="relative rounded-xl
                     border border-slate-200 dark:border-white/10
                     bg-white dark:bg-[#15121F]
                     shadow-xl shadow-violet-900/15
                     overflow-hidden
                     will-change-transform"
        >
          {/* Header */}
          <div
            className="flex items-center justify-between
                       px-4 py-3 border-b
                       border-slate-200 dark:border-white/10"
            style={{ transform: "translateZ(20px)" }}
          >
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>

            <div
              className="flex items-center gap-1.5 text-[10px]
                            text-slate-500 dark:text-slate-400"
            >
              <span className="text-yellow-500">JS</span>
              developer.js
            </div>

            <span className="text-[9px] text-emerald-500">● Online</span>
          </div>

          {/* Code Content */}
          <div
            className="px-3 sm:px-4 py-5 min-h-[230px]
                       font-mono text-[10px] sm:text-[11px]
                       leading-[1.9] overflow-hidden"
            style={{ transform: "translateZ(15px)" }}
          >
            <div className="flex gap-3">
              {/* Line Numbers */}
              <div
                className="flex flex-col text-right
                           text-slate-400/60 dark:text-slate-600
                           select-none"
              >
                {Array.from({ length: lineCount }, (_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>

              {/* Animated Code */}
              <pre className="flex-1 min-w-0 whitespace-pre-wrap break-words">
                <code>
                  {renderCode(typedCode)}

                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                    }}
                    className="text-violet-500 font-bold"
                  >
                    |
                  </motion.span>
                </code>
              </pre>
            </div>
          </div>

          {/* Footer */}
          <div
            className="flex items-center justify-between
                       px-4 py-2 border-t
                       border-slate-200 dark:border-white/10
                       bg-slate-50 dark:bg-white/[0.03]"
            style={{ transform: "translateZ(20px)" }}
          >
            <span className="text-[9px] text-slate-400">
              JavaScript · UTF-8
            </span>

            <span
              className="flex items-center gap-1.5
                             text-[9px] text-emerald-500"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Building
            </span>
          </div>

          {/* Light Reflection */}
          <div
            className="absolute inset-0 pointer-events-none
                       bg-gradient-to-br from-white/[0.08]
                       via-transparent to-violet-500/[0.05]"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default CodeEditorCard;
