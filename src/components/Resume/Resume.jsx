
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiExternalLink, FiEye, FiFileText, FiX } from 'react-icons/fi';
import { PERSONAL } from '../../utils/data';
import { triggerResumeDownload } from '../../utils/resume';

/** Full-screen modal displaying the resume PDF with download and new-tab actions. */
export function ResumeModal({ onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[99990] flex items-center justify-center p-3 sm:p-6"
      style={{ background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(10px)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl h-[90vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl bg-slate-900"
        style={{ border: '1px solid rgba(59, 130, 246, 0.25)' }}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 flex-shrink-0 bg-slate-950/80"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <FiFileText className="text-blue-400 flex-shrink-0" size={18} />
            <span className="font-semibold text-white text-sm sm:text-base truncate">
              {PERSONAL.name} — Resume
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href={PERSONAL.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-white/80 hover:text-white transition-colors"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <FiExternalLink size={14} />
              <span className="hidden sm:inline">Open Tab</span>
            </a>

            <button
              type="button"
              onClick={triggerResumeDownload}
              className="btn-primary inline-flex items-center gap-1.5 text-xs sm:text-sm"
              style={{ padding: '0.4rem 0.85rem' }}
            >
              <FiDownload size={14} />
              <span>Download</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-lg text-white/70 hover:text-white transition-colors"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <FiX size={18} />
            </button>
          </div>
        </div>

        {/* Embedded PDF viewer */}
        <div className="flex-1 w-full bg-slate-800 relative">
          <iframe
            src={`${PERSONAL.resumeUrl}#view=FitH`}
            title={`${PERSONAL.name} Resume PDF`}
            className="w-full h-full border-0 bg-white"
          />
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/** Resume section component. */
export default function Resume() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleViewAndDownload = () => {
    setModalOpen(true);
    triggerResumeDownload();
  };

  return (
    <section id="resume" className="section">
      <AnimatePresence>
        {modalOpen && <ResumeModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>

      <div className="container">
        <div className="text-center mb-12">
          <p className="font-mono text-primary text-sm tracking-[0.3em] uppercase mb-3">— My Resume —</p>
          <h2 className="section-title">
            View My <span className="gradient-text">Resume</span>
          </h2>
          <p className="section-subtitle">Preview or download my latest resume PDF</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto rounded-2xl p-8 bg-white shadow-lg border border-slate-200"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-1">{PERSONAL.name}</h3>
              <p className="text-blue-600 font-mono text-sm mb-3">{PERSONAL.title}</p>
              <p className="text-slate-600 text-sm">
                B.E. Computer Science and Engineering · Java, Python, Spring Boot, Django, React.js &amp; MySQL.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto flex-shrink-0">
              <button
                type="button"
                onClick={handleViewAndDownload}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <FiEye size={17} /> View &amp; Download
              </button>
              <button
                type="button"
                onClick={triggerResumeDownload}
                className="btn-outline flex items-center justify-center gap-2"
              >
                <FiDownload size={17} /> Download PDF
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
