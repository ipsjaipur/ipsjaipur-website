'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarDays,
  MapPin,
  Download,
  ClipboardList,
  Lightbulb,
  Copyright,
  BadgeCheck,
  Palette,
  ShieldCheck,
  BookOpen,
  Users,
  Star,
  Globe,
  TrendingUp,
  Lock,
  FileText,
  ChevronDown,
  ArrowRight,
  Building2,
  GraduationCap,
  Scale,
  Rocket,
  Cpu,
  FlaskConical,
  Briefcase,
  Microscope,
  PenTool,
  Zap,
  Heart,
  Target,
} from 'lucide-react';

// ─── Icon resolver ────────────────────────────────────────────────────────────
const ICON_MAP = {
  Lightbulb,
  Copyright,
  BadgeCheck,
  Palette,
  ShieldCheck,
  BookOpen,
  Users,
  Star,
  Globe,
  TrendingUp,
  Lock,
  FileText,
  ArrowRight,
  Building2,
  GraduationCap,
  Scale,
  CalendarDays,
  MapPin,
  Download,
  ClipboardList,
  ChevronDown,
  Rocket,
  Cpu,
  FlaskConical,
  Briefcase,
  Microscope,
  PenTool,
  Zap,
  Heart,
  Target,
};

function getIcon(name) {
  return ICON_MAP[name] || Star;
}

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
};

// ─── Agenda type dot colours ──────────────────────────────────────────────────

// ─── FAQ accordion ────────────────────────────────────────────────────────────
function FaqItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      custom={index * 0.4}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-[#0d1b2e] font-semibold text-[15px]">{faq.question}</span>
        <ChevronDown
          size={18}
          className={`text-[#77838f] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-[#77838f] text-sm leading-relaxed border-t border-gray-50 pt-4">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FaqList({ faqs = [] }) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((faq, i) => (
        <FaqItem
          key={i}
          faq={faq}
          index={i}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex((p) => (p === i ? null : i))}
        />
      ))}
    </div>
  );
}

// ─── Main dark-theme component ────────────────────────────────────────────────
// ─── Zephyr 2026 — Invitation PDFs ───────────────────────────────────────────
const ZEPHYR_INVITATION_PDFS = [
  {
    label: 'Guest Invitation',
    file: '/pdfs/GUEST INVITATION - ZEPHYR 2026.pdf',
    download: 'Guest-Invitation-Zephyr-2026.pdf',
  },
  {
    label: 'Institutional Invitation',
    file: '/pdfs/INSTITUTIONAL INVITATION-ZEPHYR 2026.pdf',
    download: 'Institutional-Invitation-Zephyr-2026.pdf',
  },
];

// ─── Zephyr 2026 — Rule Book PDFs (shown in popup) ───────────────────────────
const RULE_BOOK_PDFS = [
  { label: 'Rangrez', file: '/pdfs/Rangrez Rule Book Zephyr 2026.pdf', download: 'Rangrez-Rule-Book-Zephyr-2026.pdf' },
  { label: 'Bulls and Bear', file: '/pdfs/Bulls and Bear rule book pdf.pdf', download: 'Bulls-and-Bear-Rule-Book.pdf' },
  {
    label: 'Dashboard Dynasty',
    file: '/pdfs/Dashboard Dynasty Rule Book.pdf',
    download: 'Dashboard-Dynasty-Rule-Book.pdf',
  },
  { label: 'Crescendo', file: '/pdfs/Crescendo Rule Book.pdf', download: 'Crescendo-Rule-Book.pdf' },
  { label: 'Melody Makers', file: '/pdfs/Melody Makers Rule Book.pdf', download: 'Melody-Makers-Rule-Book.pdf' },
  { label: 'Web Wonders', file: '/pdfs/Web Wonders Rule Book.pdf', download: 'Web-Wonders-Rule-Book.pdf' },
  { label: 'Blind Coding', file: '/pdfs/Blind Coding Rulebook.pdf', download: 'Blind-Coding-Rulebook.pdf' },
  { label: 'Quiz Quest', file: '/pdfs/Quiz Quest Rule Book.pdf', download: 'Quiz-Quest-Rule-Book.pdf' },
  {
    label: 'Fireless Platter',
    file: '/pdfs/Fireless Platter Rule Book.pdf',
    download: 'Fireless-Platter-Rule-Book.pdf',
  },
  {
    label: 'Case Solution Saga',
    file: '/pdfs/Case Solution Saga Rule Book.pdf',
    download: 'Case-Solution-Saga-Rule-Book.pdf',
  },
];

// ─── Rule Book Popup ──────────────────────────────────────────────────────────
function RuleBookPopup({ onClose, onDownload }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[999] flex items-end sm:items-center justify-center p-0 sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        {/* Panel */}
        <motion.div
          className="relative z-10 w-full sm:max-w-lg bg-[#0d1b2e] border border-white/10 rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#f5c518]/15 border border-[#f5c518]/25 flex items-center justify-center shrink-0">
                <BookOpen size={17} className="text-[#f5c518]" />
              </div>
              <div>
                <p className="text-white font-bold text-[15px] leading-tight">Rule Books</p>
                <p className="text-white/40 text-[11px]">Select an event to download its rule book</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/6 hover:bg-white/14 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* List */}
          <div className="overflow-y-auto max-h-[60vh] sm:max-h-[420px] divide-y divide-white/5 px-2 py-2">
            {RULE_BOOK_PDFS.map((pdf, i) => (
              <button
                key={pdf.download}
                onClick={() => onDownload(pdf)}
                className="w-full flex items-center gap-4 px-3 py-3.5 rounded-xl hover:bg-white/6 transition-all duration-150 group cursor-pointer text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-[#eb5905]/12 border border-[#eb5905]/20 flex items-center justify-center shrink-0 group-hover:bg-[#eb5905]/20 transition-colors">
                  <FileText size={15} className="text-[#eb5905]" />
                </div>
                <span className="text-white/80 group-hover:text-white text-sm font-medium flex-1 transition-colors">
                  {pdf.label}
                </span>
                <div className="flex items-center gap-1.5 text-[#f5c518] opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  <Download size={14} />
                  <span className="text-[11px] font-semibold">Download</span>
                </div>
              </button>
            ))}
          </div>

          {/* Footer hint */}
          <div className="px-5 py-3 border-t border-white/8 bg-white/[0.02]">
            <p className="text-white/25 text-[11px] text-center">Tap any event to download its rule book PDF</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function IprSeminarPageDark({ data = {} }) {
  const {
    // config
    slug = '',
    brochurePdfUrl = '/images/brochure/IPS_IPR_International_Seminar_Brochure.pdf',
    brochureDownloadName = 'IPS-IPR-Seminar-Brochure.pdf',

    // hero
    heroBadgeText = 'IPS Business School & IPS College · 9 October 2026',
    heroSuperText = 'International Seminar on',
    heroTitleLine1 = 'Intellectual',
    heroTitleLine2 = 'Property',
    heroTitleHighlight = 'Rights',
    heroSubtitle = 'Ideas Today. Impact Tomorrow.',
    heroDescription = 'Understand Patents, Copyrights, Trademarks, Designs and Intellectual Property Rights — and how they can help protect ideas, creativity and innovation.',
    heroDate = '9 October 2026',
    heroDaytime = 'Friday · 8:00 AM onwards',
    heroVenueName = 'IPS College',
    heroVenueCity = 'Jaipur, Rajasthan',
    heroEntryBadge = 'Free Entry',
    heroEntryBadgeSub = 'All Welcome',
    heroRegisterButtonText = 'Register Now — Free',
    heroRegisterButtonLink = 'https://forms.gle/1BjmWr9vKXE5ckx29',
    heroBrochureButtonText = 'Download Brochure',
    heroPosterImageUrl = '/images/poster-img.webp',
    heroPosterDownloadText = 'Download Poster',
    heroTrustBadges = ['AICTE Approved', 'RTU Affiliated'],

    // topics
    topicsHeading = 'Know What You Can Protect.',
    topicsSubheading = 'Topics Covered',
    topics = [],

    // about
    aboutSuperText = 'About the Event',
    aboutHeading = 'Your Idea Has Value. Do You Know How to Protect It?',
    aboutParagraph1 = '',
    aboutParagraph2 = '',
    aboutImageUrl = '/images/event-img-2.webp',
    aboutAttendeesCount = '500+',
    aboutAttendeesLabel = 'Attendees',
    aboutAttendeesSubLabel = 'Expected',

    // takeaways
    takeawaysSuperText = 'What You Will Take Away',
    takeawaysHeading = 'Turn Your Ideas Into Protected Assets.',
    takeawaysDescription = '',
    takeaways = [],

    // audience
    audienceSuperText = 'Open For All',
    audienceHeading = 'This Seminar Is For You If You Are…',
    audienceDescription = '',
    audience = [],

    // agenda / highlights / event details
    agendaSuperText = 'What to Expect',
    agendaHeading = 'One Seminar. Multiple Perspectives.',
    agendaRegisterButtonText = 'Register now →',
    highlights = [],
    eventDetailsSuperText = 'Mark Your Calendar',
    eventDetailsHeading = 'Event Details',
    eventDetailRows = [],

    // faq
    faqSuperText = 'Got Questions?',
    faqHeading = 'Frequently Asked Questions',
    faqDescription = '',
    faqs = [],

    // cta
    ctaBadgeText = '9 October 2026 · IPS College, Jaipur',
    ctaHeading = 'Have an Idea? Know How to Protect It.',
    ctaDescription = '',
    ctaRegisterButtonText = 'Register Now →',
    ctaRegisterButtonLink = 'https://forms.gle/1BjmWr9vKXE5ckx29',
    ctaBrochureButtonText = 'Download Brochure',
    ctaAudienceTags = ['Students', 'Researchers', 'Entrepreneurs', 'Creators', 'Professionals', 'Innovators'],
  } = data;

  const [ruleBookOpen, setRuleBookOpen] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = brochurePdfUrl;
    link.download = brochureDownloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadFile = (file, download) => {
    const link = document.createElement('a');
    link.href = file;
    link.download = download;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isZephyr = slug === 'zephyr-2026';

  return (
    <div className="bg-white font-rubik">
      {/* ── Rule Book Popup ───────────────────────────────────────────────── */}
      {isZephyr && ruleBookOpen && (
        <RuleBookPopup
          onClose={() => setRuleBookOpen(false)}
          onDownload={(pdf) => {
            handleDownloadFile(pdf.file, pdf.download);
            setRuleBookOpen(false);
          }}
        />
      )}
      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#080f1c]">
        {/* Background layers */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-[700px] h-[700px] rounded-full bg-[#1a2d50] opacity-60 blur-[120px]" />
          <div className="absolute -top-20 right-0 w-[500px] h-[400px] rounded-full bg-[#f5c518] opacity-[0.06] blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] rounded-full bg-[#eb5905] opacity-[0.08] blur-[90px]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #f5c518 1px, transparent 0)',
              backgroundSize: '36px 36px',
            }}
          />
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="#f5c518" strokeWidth="1" />
            <line x1="0" y1="20%" x2="80%" y2="100%" stroke="#60a5fa" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            {/* Left text */}
            <div>
              <motion.div
                className="inline-flex items-center gap-2 mb-6"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
              >
                <span className="flex items-center gap-2 bg-[#f5c518]/12 border border-[#f5c518]/35 text-[#f5c518] text-[11px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
                  {heroBadgeText}
                </span>
              </motion.div>

              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1}>
                <p className="text-[#f5c518] font-montserrat font-semibold text-sm sm:text-[18px] tracking-[0.2em] uppercase mb-3">
                  {heroSuperText}
                </p>
                <h1 className="text-white font-rubik font-black text-[38px] sm:text-[52px] lg:text-[54px] leading-[1] tracking-tight mb-4">
                  {heroTitleLine1}
                  <br />
                  {heroTitleLine2} <span className="text-[#f5c518]">{heroTitleHighlight}</span>
                </h1>
                <div className="flex items-center gap-3 mt-5 mb-2">
                  <div className="h-[2px] w-12 bg-gradient-to-r from-[#f5c518] to-transparent rounded-full" />
                  <p className="text-white/60 font-montserrat font-bold text-[10px] uppercase tracking-[0.25em]">
                    {heroSubtitle}
                  </p>
                </div>
                <p className="text-white/55 text-sm sm:text-base leading-relaxed mt-4 max-w-md">{heroDescription}</p>
              </motion.div>

              {/* Meta chips */}
              <motion.div
                className="flex flex-wrap gap-3 mt-8 mb-10"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
              >
                <div className="flex items-center gap-2.5 bg-white/6 border border-white/12 rounded-xl px-4 py-2.5 backdrop-blur-sm">
                  <CalendarDays size={17} className="text-[#f5c518] shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm leading-tight">{heroDate}</p>
                    <p className="text-white/45 text-[11px]">{heroDaytime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 bg-white/6 border border-white/12 rounded-xl px-4 py-2.5 backdrop-blur-sm">
                  <MapPin size={17} className="text-[#f5c518] shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm leading-tight">{heroVenueName}</p>
                    <p className="text-white/45 text-[11px]">{heroVenueCity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 bg-[#eb5905]/15 border border-[#eb5905]/30 rounded-xl px-4 py-2.5">
                  <Star size={17} className="text-[#eb5905] shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm leading-tight">{heroEntryBadge}</p>
                    <p className="text-white/45 text-[11px]">{heroEntryBadgeSub}</p>
                  </div>
                </div>
              </motion.div>

              {/* CTAs */}
              <motion.div
                className="flex flex-wrap gap-3"
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={3}
              >
                <a
                  href={heroRegisterButtonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 sm:w-auto w-full justify-center bg-[#eb5905] hover:bg-[#c94d04] text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-[#eb5905]/30 hover:shadow-[#eb5905]/50 hover:-translate-y-0.5"
                >
                  <ClipboardList size={16} />
                  {heroRegisterButtonText}
                </a>
                {isZephyr ? (
                  <>
                    {/* Rule Book popup trigger */}
                    <button
                      onClick={() => setRuleBookOpen(true)}
                      className="cursor-pointer inline-flex items-center gap-2 sm:w-auto w-full justify-center px-5 py-3.5 bg-[#f5c518]/12 hover:bg-[#f5c518]/22 text-[#f5c518] font-bold text-sm rounded-xl border border-[#f5c518]/30 hover:border-[#f5c518]/60 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <BookOpen size={15} />
                      Rule Book
                    </button>
                    {/* Invitation PDFs */}
                    {ZEPHYR_INVITATION_PDFS.map((pdf) => (
                      <button
                        key={pdf.download}
                        onClick={() => handleDownloadFile(pdf.file, pdf.download)}
                        className="cursor-pointer inline-flex items-center gap-2 sm:w-auto w-full justify-center px-5 py-3.5 bg-white/8 hover:bg-white/15 text-white font-bold text-sm rounded-xl border border-white/18 hover:border-[#f5c518]/40 transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <Download size={15} />
                        {pdf.label}
                      </button>
                    ))}
                  </>
                ) : (
                  <button
                    onClick={handleDownload}
                    className="cursor-pointer inline-flex items-center gap-2 sm:w-auto w-full justify-center px-7 py-3.5 bg-white/8 hover:bg-white/15 text-white font-bold text-sm rounded-xl border border-white/18 hover:border-[#f5c518]/40 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Download size={16} />
                    {heroBrochureButtonText}
                  </button>
                )}
              </motion.div>

              {/* Trust badges */}
              {heroTrustBadges?.length > 0 && (
                <motion.div
                  className="flex flex-wrap gap-2 mt-8"
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  custom={4}
                >
                  {heroTrustBadges.map((badge) => (
                    <span
                      key={badge}
                      className="text-[11px] font-semibold text-white/40 uppercase tracking-wider border border-white/10 rounded-full px-3 py-1"
                    >
                      {badge}
                    </span>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Right: poster image */}
            <motion.div
              className="flex justify-center lg:justify-end items-center mt-4 lg:mt-0"
              variants={fadeIn}
              initial="hidden"
              animate="visible"
            >
              <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[480px]">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#f5c518]/10 via-[#eb5905]/5 to-transparent blur-xl pointer-events-none" />
                <div
                  className="relative w-full rounded-[1.75rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/40"
                  style={{ aspectRatio: '504/640' }}
                >
                  <Image
                    src={heroPosterImageUrl}
                    alt="International IPR Seminar 2026 — IPS Business School Jaipur"
                    fill
                    priority
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 420px, 480px"
                    quality={90}
                    className="object-cover object-center"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#080f1c]/95 to-transparent pointer-events-none" />
                  <a
                    href={heroPosterImageUrl}
                    download="IPR-Seminar-2026-Poster.webp"
                    className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-5 py-2.5 bg-[#f5c518] hover:bg-[#d4a900] text-[#0d1b2e] font-bold text-[13px] rounded-xl shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-x-1/2 hover:-translate-y-0.5 whitespace-nowrap z-10"
                  >
                    <Download size={15} />
                    {heroPosterDownloadText}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {topics?.length > 0 && (
        <section className="bg-[#0d1b2e] border-t border-white/8 py-14">
          <div className="mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-10"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="inline-block text-[#f5c518] font-montserrat font-semibold text-xs uppercase tracking-widest mb-3">
                {topicsSubheading}
              </span>
              <h2 className="text-white font-rubik font-black text-[22px] sm:text-[30px] leading-tight">
                {topicsHeading}
              </h2>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {topics.map((topic, i) => {
                const Icon = getIcon(topic.iconName);
                return (
                  <motion.div
                    key={topic.title || i}
                    className="flex flex-col items-center gap-3 p-5 rounded-2xl border border-white/8 hover:border-white/20 transition-all duration-200 group cursor-default"
                    style={{ background: `${topic.color}1e` }}
                    variants={scaleIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    custom={i}
                  >
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: `${topic.color}20`, border: `1.5px solid ${topic.color}35` }}
                    >
                      <Icon size={20} style={{ color: topic.color }} />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-semibold text-sm">{topic.title}</p>
                      <p className="text-white/45 text-[11px] mt-0.5 leading-tight">{topic.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══ ABOUT THE SEMINAR ════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <span className="inline-block text-[#eb5905] font-montserrat font-semibold text-xs uppercase tracking-widest mb-3">
                {aboutSuperText}
              </span>
              <h2 className="text-[#0d1b2e] font-rubik font-black text-[28px] sm:text-[36px] lg:text-[42px] leading-tight mb-6">
                {aboutHeading}
              </h2>
              {aboutParagraph1 && <p className="text-[#77838f] text-base leading-relaxed mb-4">{aboutParagraph1}</p>}
              {aboutParagraph2 && <p className="text-[#77838f] text-base leading-relaxed mb-8">{aboutParagraph2}</p>}
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: ShieldCheck, label: 'AICTE Approved', color: '#2a3e61' },
                  { icon: BadgeCheck, label: 'RTU Affiliated', color: '#2a3e61' },
                  { icon: Star, label: 'Free Entry', color: '#eb5905' },
                ].map(({ icon: Icon, label, color }) => (
                  <span
                    key={label}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border"
                    style={{ color, background: `${color}10`, borderColor: `${color}25` }}
                  >
                    <Icon size={12} /> {label}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#eb5905]/8 via-[#f5c518]/5 to-transparent blur-2xl pointer-events-none" />
              <div
                className="relative rounded-[1.75rem] overflow-hidden shadow-2xl shadow-[#0d1b2e]/25 border border-white/8 max-w-[490px] mx-auto lg:ml-auto"
                style={{ aspectRatio: '2.8/4' }}
              >
                <Image
                  src={aboutImageUrl}
                  alt="Experts presenting at the International IPR Seminar, IPS Business School Jaipur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  quality={90}
                  className="object-cover object-center"
                />
                {/* <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 py-5">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={15} className="text-[#f5c518]" />
                    <div>
                      <p className="text-white font-bold text-sm leading-tight">{heroDate}</p>
                      <p className="text-white/45 text-[11px]">
                        {heroVenueName}, {heroVenueCity?.split(',')[0]}
                      </p>
                    </div>
                  </div>
                </div> */}
              </div>
              {/* <motion.div
                className="absolute -top-2 -left-2 sm:-left-6 flex items-center gap-2.5 bg-[#f5c518] rounded-2xl shadow-xl shadow-[#f5c518]/25 px-4 py-2.5"
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.45 }}
              >
                <ShieldCheck size={16} className="text-[#0d1b2e] shrink-0" />
                <div>
                  <p className="text-[#0d1b2e] font-black text-xs leading-tight">AICTE Approved</p>
                  <p className="text-[#0d1b2e]/55 text-[10px]">RTU Affiliated</p>
                </div>
              </motion.div> */}
              {(aboutAttendeesCount && aboutAttendeesLabel && (
                <motion.div
                  className="absolute -bottom-2 -right-2 sm:-right-6 flex items-center gap-2.5 bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-2.5"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.65, duration: 0.45 }}
                >
                  <div className="w-8 h-8 rounded-full bg-[#0d1b2e] flex items-center justify-center shrink-0">
                    <Users size={14} className="text-[#f5c518]" />
                  </div>
                  <div>
                    <p className="text-[#0d1b2e] font-black text-sm leading-tight">
                      {aboutAttendeesCount} {aboutAttendeesLabel}
                    </p>
                    <p className="text-[#77838f] text-[11px]">{aboutAttendeesSubLabel}</p>
                  </div>
                </motion.div>
              )) ||
                ''}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ KEY TAKEAWAYS ═════════════════════════════════════════════════════ */}
      {takeaways?.length > 0 && (
        <section className="py-20 sm:py-24 bg-[#f8f9fc]">
          <div className="mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-14"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="inline-block text-[#eb5905] font-montserrat font-semibold text-xs uppercase tracking-widest mb-3">
                {takeawaysSuperText}
              </span>
              <h2 className="text-[#0d1b2e] font-rubik font-black text-[28px] sm:text-[38px] leading-tight">
                {takeawaysHeading}
              </h2>
              {takeawaysDescription && (
                <p className="text-[#77838f] text-base max-w-xl mx-auto mt-3">{takeawaysDescription}</p>
              )}
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {takeaways.map((item, i) => {
                const Icon = getIcon(item.iconName);
                return (
                  <motion.div
                    key={item.title || i}
                    className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-250 group relative overflow-hidden"
                    variants={scaleIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    custom={i}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: item.color }}
                    />
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-200"
                      style={{ background: `${item.color}12`, border: `1.5px solid ${item.color}25` }}
                    >
                      <Icon size={22} style={{ color: item.color }} />
                    </div>
                    <h3 className="text-[#0d1b2e] font-rubik font-bold text-[17px] mb-2">{item.title}</h3>
                    <p className="text-[#77838f] text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══ WHO SHOULD ATTEND ════════════════════════════════════════════════ */}
      {audience?.length > 0 && (
        <section className="py-20 sm:py-24 bg-[#0d1b2e] relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #f5c518 1px, transparent 0)',
              backgroundSize: '38px 38px',
            }}
          />
          <div className="absolute top-0 left-1/4 w-96 h-64 bg-[#f5c518] opacity-[0.04] rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-64 bg-[#eb5905] opacity-[0.05] rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-14"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="inline-block text-[#f5c518] font-montserrat font-semibold text-xs uppercase tracking-widest mb-3">
                {audienceSuperText}
              </span>
              <h2 className="text-white font-rubik font-black text-[28px] sm:text-[38px] leading-tight">
                {audienceHeading}
              </h2>
              {audienceDescription && (
                <p className="text-white/40 text-base max-w-xl mx-auto mt-3">{audienceDescription}</p>
              )}
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
              {audience.map((item, i) => {
                const Icon = getIcon(item.iconName);
                return (
                  <motion.div
                    key={item.label || i}
                    className="flex items-center gap-4 bg-white/[0.04] border border-white/8 hover:border-white/20 rounded-2xl px-6 py-5 transition-all duration-200 group hover:bg-white/8"
                    variants={scaleIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    custom={i}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200"
                      style={{ background: `${item.color}15`, border: `1.5px solid ${item.color}25` }}
                    >
                      <Icon size={22} style={{ color: item.color }} />
                    </div>
                    <div>
                      <p className="text-white font-bold text-[15px]">{item.label}</p>
                      <p className="text-white/40 text-xs mt-0.5">{item.sub}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══ EVENT HIGHLIGHTS ═════════════════════════════════════════════════ */}
      {highlights?.length > 0 && (
        <section className="py-20 sm:py-24 bg-white">
          <div className="mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-14"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="inline-block text-[#eb5905] font-montserrat font-semibold text-xs uppercase tracking-widest mb-3">
                {agendaSuperText}
              </span>
              <h2 className="text-[#0d1b2e] font-rubik font-black text-[28px] sm:text-[38px] leading-tight">
                {agendaHeading}
              </h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {highlights.map((item, i) => {
                const Icon = getIcon(item.iconName);
                return (
                  <motion.div
                    key={i}
                    className="flex items-start gap-4 bg-[#f8f9fc] rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    custom={i * 0.15}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: `${item.color}15`, border: `1.5px solid ${item.color}30` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <p className="text-[#0d1b2e] font-medium text-sm leading-relaxed">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>
            <motion.div
              className="text-center mt-14"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <a
                href={ctaRegisterButtonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#eb5905] hover:bg-[#c94d04] text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-[#eb5905]/30 hover:shadow-[#eb5905]/50 hover:-translate-y-0.5"
              >
                {agendaRegisterButtonText}
              </a>
            </motion.div>
          </div>
        </section>
      )}

      {/* ══ EVENT DETAILS ════════════════════════════════════════════════════ */}
      {eventDetailRows?.length > 0 && (
        <section className="py-20 sm:py-24 bg-[#0d1b2e] relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #f5c518 1px, transparent 0)',
              backgroundSize: '36px 36px',
            }}
          />
          <div className="relative z-10 mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-12"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="inline-block text-[#f5c518] font-montserrat font-semibold text-xs uppercase tracking-widest mb-3">
                {eventDetailsSuperText}
              </span>
              <h2 className="text-white font-rubik font-black text-[28px] sm:text-[38px] leading-tight">
                {eventDetailsHeading}
              </h2>
            </motion.div>
            <motion.div
              className="max-w-2xl mx-auto bg-white/[0.04] border border-white/10 rounded-3xl overflow-hidden"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {eventDetailRows.map((row, i) => (
                <div
                  key={i}
                  className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 px-8 py-5 ${i < eventDetailRows.length - 1 ? 'border-b border-white/8' : ''}`}
                >
                  <span className="text-white/40 text-xs font-semibold uppercase tracking-widest sm:w-32 shrink-0">
                    {row.label}
                  </span>
                  <span className="text-white font-semibold text-sm sm:text-base">{row.value}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ══ FAQ ══════════════════════════════════════════════════════════════ */}
      {faqs?.length > 0 && (
        <section className="py-20 sm:py-24 bg-[#f8f9fc]">
          <div className="mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-14"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="inline-block text-[#eb5905] font-montserrat font-semibold text-xs uppercase tracking-widest mb-3">
                {faqSuperText}
              </span>
              <h2 className="text-[#0d1b2e] font-rubik font-black text-[28px] sm:text-[38px] leading-tight">
                {faqHeading}
              </h2>
              {faqDescription && <p className="text-[#77838f] text-base max-w-xl mx-auto mt-3">{faqDescription}</p>}
            </motion.div>
            <FaqList faqs={faqs} />
          </div>
        </section>
      )}

      {/* ══ BOTTOM CTA ════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-[#080f1c] overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#f5c518] to-transparent" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#1a2d50] opacity-40 blur-[140px]" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#f5c518] opacity-[0.04] rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#eb5905] opacity-[0.05] rounded-full blur-[80px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #f5c518 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1202px] px-4 sm:px-6 lg:px-8 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <div className="inline-flex items-center gap-2 mb-5 bg-[#f5c518]/10 border border-[#f5c518]/25 rounded-full px-4 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
              <span className="text-[#f5c518] text-[11px] font-bold uppercase tracking-widest">{ctaBadgeText}</span>
            </div>
            <h2 className="text-white font-rubik font-black text-[30px] sm:text-[44px] lg:text-[52px] leading-tight mb-5">
              {ctaHeading}
            </h2>
            {ctaDescription && (
              <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto mb-12">{ctaDescription}</p>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={ctaRegisterButtonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-9 py-4 bg-[#eb5905] hover:bg-[#c94d04] text-white font-bold text-base rounded-2xl transition-all duration-200 shadow-xl shadow-[#eb5905]/25 hover:shadow-[#eb5905]/45 hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <ClipboardList size={18} />
                {ctaRegisterButtonText}
              </a>
              {ctaBrochureButtonText && (
                <button
                  onClick={handleDownload}
                  className="cursor-pointer inline-flex items-center gap-2.5 px-9 py-4 bg-white/8 hover:bg-white/14 text-white font-bold text-base rounded-2xl border border-white/15 hover:border-[#f5c518]/40 transition-all duration-200 hover:-translate-y-1 w-full sm:w-auto justify-center"
                >
                  <Download size={18} />
                  {ctaBrochureButtonText}
                </button>
              )}
            </div>
            {ctaAudienceTags?.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-10">
                {ctaAudienceTags.map((tag, i) => (
                  <React.Fragment key={tag}>
                    {i > 0 && <span className="text-white/15 text-xs">·</span>}
                    <span className="text-white/35 text-xs font-medium tracking-wider">{tag}</span>
                  </React.Fragment>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
