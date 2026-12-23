import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiTerminal } from 'react-icons/fi';
import { useInView } from '../../hooks/usePortfolio';
import { PERSONAL, QUOTES } from '../../utils/data';

const QUOTE_INTERVAL_MS = 5000;

function CseQuotesCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % QUOTES.length);
    }, QUOTE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const current = QUOTES[index];
  const prevQuote = () => setIndex((prev) => (prev - 1 + QUOTES.length) % QUOTES.length);
  const nextQuote = () => setIndex((prev) => (prev + 1) % QUOTES.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative mt-2 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-sm overflow-hidden transition-shadow duration-300 hover:shadow-md"
    >
      {/* Animated top accent progress bar */}
      <div className="h-0.5 w-full bg-slate-100 overflow-hidden">
        <motion.div
          key={`${current.id}-${paused}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: paused ? 0 : 1 }}
          transition={{ duration: QUOTE_INTERVAL_MS / 1000, ease: 'linear' }}
          style={{ transformOrigin: 'left', backgroundColor: current.accentColor }}
          className="h-full w-full"
        />
      </div>

      {/* Mini code header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span
            className="ml-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500"
            style={{ fontFamily: "'Poppins', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}
          >
            <FiTerminal size={12} className="text-blue-600" />
            cse_mindset.dev
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.span
            key={current.badge}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2 }}
            className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
            style={{
              fontFamily: "'Poppins', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
              color: current.accentColor,
              backgroundColor: `${current.accentColor}14`,
              border: `1px solid ${current.accentColor}33`,
            }}
          >
            {current.badge}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Quote body */}
      <div className="px-5 py-4 min-h-[126px] flex flex-col justify-between gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-2"
          >
            <p className="text-slate-800 text-[0.95rem] md:text-[1rem] font-medium leading-relaxed text-left">
              <span
                className="font-serif text-xl leading-none mr-1 select-none"
                style={{ color: current.accentColor }}
              >
                &ldquo;
              </span>
              {current.quote}
              <span
                className="font-serif text-xl leading-none ml-1 select-none"
                style={{ color: current.accentColor }}
              >
                &rdquo;
              </span>
            </p>
            <div
              className="text-xs text-slate-500"
              style={{ fontFamily: "'Poppins', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}
            >
              <span style={{ color: current.accentColor }}>//</span>{' '}
              <span className="font-semibold text-slate-700">{current.author}</span>
              <span className="text-slate-400"> — {current.role}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls: dots + prev/next */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            {QUOTES.map((q, i) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show quote ${i + 1}`}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 20 : 6,
                  backgroundColor: i === index ? current.accentColor : '#cbd5e1',
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevQuote}
              aria-label="Previous quote"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <FiChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={nextQuote}
              aria-label="Next quote"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              <FiChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="pt-24 pb-8 relative overflow-hidden">
      <div className="container max-w-5xl mx-auto px-6">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-6 md:gap-4"
        >
          {/* Left - Text Content + Animated CSE Quotes */}
          <div className="flex-1 flex flex-col gap-5 text-white/80 leading-relaxed text-[0.95rem] md:text-[1.05rem] text-justify md:translate-x-14">
            <p>
              I&apos;m <strong className="text-white">Sakthi Paramesh B</strong> from Tamil Nadu — a passionate <strong className="text-white">B.E. Computer Science Engineering</strong> (2023–{PERSONAL.graduationYear}) at Shree Venkateshwara Hi-Tech Engineering College (Autonomous). I specialize in AI integration and Full-Stack development and enjoy building intelligent, scalable applications.
            </p>
            <p>
              I&apos;m actively seeking opportunities to contribute to innovative projects in a forward-thinking organization while continuously improving my technical and professional skills.
            </p>
            <p>
              Currently looking for opportunities to start my professional career and contribute my skills to real-world projects.
            </p>

            <CseQuotesCard />
          </div>

          {/* Right - Standing Profile Cutout */}
          <div className="flex-shrink-0 relative flex items-end justify-center md:w-80 md:translate-x-12">
            {/* Green shadow coming from the right side near the shoes & cube */}
            <div
              className="absolute -bottom-2 -right-6 w-72 h-14 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 78% 55%, rgba(34, 197, 94, 0.42) 0%, rgba(74, 222, 128, 0.22) 45%, rgba(34, 197, 94, 0) 75%)',
                filter: 'blur(10px)',
              }}
            />

            {/* Subtle dark contact shadow directly under shoes */}
            <div
              className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-44 h-4 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(15, 23, 42, 0.25) 0%, rgba(15, 23, 42, 0) 72%)',
                filter: 'blur(3px)',
              }}
            />

            {/* 3D Studio Cubes near the right shoe (bottom green cube + top yellow-shadow cube) */}
            <svg
              viewBox="0 0 80 76"
              aria-hidden="true"
              className="absolute bottom-1 right-1 sm:right-2 w-16 h-16 pointer-events-none z-0"
              style={{ filter: 'drop-shadow(-6px 6px 10px rgba(34, 197, 94, 0.3))' }}
            >
              {/* Top face */}
              <polygon points="40,6 74,22 40,38 6,22" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              {/* Left face */}
              <polygon points="6,22 40,38 40,70 6,54" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
              {/* Right face with green studio tint */}
              <polygon points="40,38 74,22 74,54 40,70" fill="url(#cubeGreenFace)" stroke="#86efac" strokeWidth="1" />
              <defs>
                <linearGradient id="cubeGreenFace" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#dcfce7" />
                  <stop offset="100%" stopColor="#86efac" />
                </linearGradient>
              </defs>
            </svg>

            {/* Stacked upper 3D Cube with yellow shadow */}
            <div
              className="absolute bottom-[40px] right-2 sm:right-3 w-12 h-12 rounded-full pointer-events-none z-0"
              style={{
                background: 'radial-gradient(circle, rgba(250, 204, 21, 0.38) 0%, rgba(250, 204, 21, 0) 72%)',
                filter: 'blur(6px)',
              }}
            />
            <svg
              viewBox="0 0 80 76"
              aria-hidden="true"
              className="absolute bottom-[40px] right-3 sm:right-4 w-12 h-12 pointer-events-none z-0"
              style={{ filter: 'drop-shadow(-6px 8px 12px rgba(234, 179, 8, 0.5))' }}
            >
              {/* Top face */}
              <polygon points="40,6 74,22 40,38 6,22" fill="#fefce8" stroke="#fde047" strokeWidth="1" />
              {/* Left face */}
              <polygon points="6,22 40,38 40,70 6,54" fill="#fef08a" stroke="#facc15" strokeWidth="1" />
              {/* Right face with warm yellow studio tint */}
              <polygon points="40,38 74,22 74,54 40,70" fill="url(#cubeYellowFace)" stroke="#eab308" strokeWidth="1" />
              <defs>
                <linearGradient id="cubeYellowFace" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="100%" stopColor="#facc15" />
                </linearGradient>
              </defs>
            </svg>

            <img
              src="/standing-profile.png"
              alt="Sakthi Paramesh B"
              className="relative z-10 h-[440px] sm:h-[500px] md:h-[560px] w-auto object-contain select-none hover:scale-[1.02] transition-transform duration-500"
              style={{
                filter:
                  'drop-shadow(10px 8px 16px rgba(34, 197, 94, 0.28)) drop-shadow(0 10px 16px rgba(15, 23, 42, 0.14))',
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
