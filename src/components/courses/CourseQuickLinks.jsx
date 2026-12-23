'use client';

import React, { useState } from 'react';
import Script from 'next/script';
import { ChevronRight, Play, GraduationCap, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import VideoPlayer from './VideoPlayer';
import Link from 'next/link';

// ??? Shared video-popup state via a tiny hook ??????????????????????????????????
function useVideoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState('');
  const open = (rawUrl) => {
    setUrl(rawUrl.includes('?') ? `${rawUrl}&autoplay=1` : `${rawUrl}?autoplay=1`);
    setIsOpen(true);
  };
  const close = () => {
    setUrl('');
    setIsOpen(false);
  };
  return { isOpen, url, open, close };
}

// ??? ENQUIRY FORM ??????????????????????????????????????????????????????????????
export function EnquiryFormInline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full"
    >
      <div
        className="max-w-[520px] mx-auto bg-white rounded-2xl overflow-hidden"
        style={{ boxShadow: '0 8px 32px rgba(232,120,22,0.13)' }}
      >
        <div className="bg-[#e87816] px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-white font-semibold text-base leading-tight">Enquire Now</p>
            <p className="text-orange-100 text-xs">Get admission details directly</p>
          </div>
        </div>
        <div className="px-4 pb-4 pt-2">
          <div className="npf_wgts" data-height="400px" data-w="403033ae15ee6358da0c4b73aa2f8df6">
            <iframe
              frameBorder="0"
              width="100%"
              height="400px"
              sandbox="allow-top-navigation allow-scripts allow-same-origin allow-downloads allow-popups allow-popups-to-escape-sandbox allow-forms"
              src="https://widgets.in8.nopaperforms.com/register?&r=https://www.ipsedu.in/&q=&w=403033ae15ee6358da0c4b73aa2f8df6&m=&cu=https://www.ipsedu.in/mba.php&redirect_url=https://www.ipsedu.in/thank-you"
            />
          </div>
          <Script type="text/javascript" strategy="lazyOnload">
            {`var s=document.createElement("script");s.type="text/javascript";s.async=true;s.src="https://widgets.in8.nopaperforms.com/emwgts.js";document.body.appendChild(s);`}
          </Script>
        </div>
      </div>
    </motion.div>
  );
}

// ??? VIDEOS SECTION ????????????????????????????????????????????????????????????
export function VideosSection({ videoUrls = [] }) {
  const { isOpen, url, open, close } = useVideoPopup();
  if (!videoUrls.length) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full"
      >
        {/* Responsive card wrapper */}
        <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
          {/* Responsive header */}
          <div className="flex items-center justify-between mb-4 md:mb-6 pb-3 md:pb-5 border-b border-gray-100 gap-3">
            <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 flex items-center justify-center shadow-lg shrink-0">
                <Play className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base md:text-lg font-bold text-gray-900 font-rubik mb-0.5 md:mb-1 truncate">Watch & Learn</h3>
                <p className="text-xs md:text-sm text-gray-500 truncate">Student Success Stories</p>
              </div>
            </div>
            <span className="text-[10px] md:text-xs font-semibold text-orange-600 bg-orange-50 px-2 md:px-4 py-1 md:py-2 rounded-full border border-orange-100 shrink-0 whitespace-nowrap">
              {videoUrls.length} Videos
            </span>
          </div>

          {/* Responsive video grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
            {videoUrls.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-lg md:rounded-xl overflow-hidden border border-gray-200 md:border-2 md:border-gray-100 hover:border-orange-300 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onClick={() => open(v.url)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open(v.url)}
                tabIndex={0}
                role="button"
                aria-label={v.title ? `Play: ${v.title}` : 'Play video'}
              >
                <div className="relative aspect-video w-full bg-gray-200">
                  <iframe
                    width="100%"
                    height="100%"
                    src={v.url}
                    title={v.title || 'Video'}
                    frameBorder="0"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    tabIndex="-1"
                  />
                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-[#e87816] ml-0.5 md:ml-1" />
                    </div>
                  </div>
                </div>
                {v.title && (
                  <div className="px-3 py-2 md:px-5 md:py-4 bg-white">
                    <p className="text-xs md:text-sm font-semibold text-gray-800 leading-snug line-clamp-2">{v.title}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
      <VideoPlayer isOpen={isOpen} videoUrl={url} onClose={close} />
    </>
  );
}

// ??? CERT BANNERS SECTION ??????????????????????????????????????????????????????
export function CertBannersSection() {
  const banners = [
    {
      title: 'Digital Marketing',
      subtitle: 'Professional Certification',
      description: 'Master SEO, Social Media & Content',
      img: `${process.env.NEXT_PUBLIC_IMG_PATH}images/about/image.webp`,
      alt: 'Digital Marketing Course',
      gradient: 'from-orange-500 to-amber-500',
      icon: <TrendingUp className="w-4 h-4 md:w-5 md:h-5" />,
    },
    {
      title: 'Business Analytics',
      subtitle: 'Professional Certification',
      description: 'Learn Data Analysis & Decision Making',
      img: `${process.env.NEXT_PUBLIC_IMG_PATH}images/about/image_1.webp`,
      alt: 'Business Analytics Course',
      gradient: 'from-blue-500 to-indigo-500',
      icon: <GraduationCap className="w-4 h-4 md:w-5 md:h-5" />,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full"
    >
      {/* Responsive card wrapper */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
        {/* Responsive header */}
        <div className="flex items-center justify-between mb-4 md:mb-6 pb-3 md:pb-5 border-b border-gray-100 gap-3">
          <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 flex items-center justify-center shadow-lg shrink-0">
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base md:text-lg font-bold text-gray-900 font-rubik mb-0.5 md:mb-1 truncate">Free Certifications</h3>
              <p className="text-xs md:text-sm text-gray-500 truncate">Skill Up with Premium Courses</p>
            </div>
          </div>
          <span className="text-[10px] md:text-xs font-semibold text-purple-600 bg-purple-50 px-2 md:px-4 py-1 md:py-2 rounded-full border border-purple-100 shrink-0 whitespace-nowrap">
            100% Free
          </span>
        </div>

        {/* Responsive course cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
          {banners.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-lg md:rounded-xl overflow-hidden border border-gray-200 md:border-2 md:border-gray-100 hover:border-purple-300 hover:shadow-xl transition-all duration-300 cursor-pointer group"
            >
              {/* Image section - responsive height */}
              <div className="relative h-32 md:h-40 overflow-hidden bg-gray-200">
                <Image
                  src={b.img}
                  alt={b.alt}
                  width={400}
                  height={160}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* Free badge */}
                <div className={`absolute top-2 md:top-3 right-2 md:right-3 inline-flex items-center gap-1 md:gap-1.5 px-2 md:px-3 py-1 md:py-1.5 rounded-full bg-gradient-to-r ${b.gradient} shadow-lg`}>
                  <span className="text-white shrink-0">{b.icon}</span>
                  <span className="text-white font-bold text-[10px] md:text-xs uppercase tracking-wide">Free</span>
                </div>
              </div>

              {/* Content section - responsive padding */}
              <div className="p-3 md:p-5 bg-white">
                <h4 className="font-bold text-gray-900 text-sm md:text-base mb-1 leading-tight">{b.title}</h4>
                <p className="text-[10px] md:text-xs text-gray-500 mb-1 md:mb-2">{b.subtitle}</p>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed line-clamp-2">{b.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ??? QUICK LINKS SECTION ???????????????????????????????????????????????????????
export function QuickLinksSection() {
  const quickLinks = [
    { name: 'Student Life', href: '/student-life' },
    { name: 'Placements', href: '/placements' },
    { name: 'Scholarships', href: '/scholarships' },
    { name: 'Infrastructure', href: '/infrastructure' },
    { name: 'Career @ IPS', href: '/career-ips-business-school' },
    { name: 'Anti Ragging', href: '/anti-ragging' },
    { name: 'Terms & Conditions', href: '/terms-conditions' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full"
    >
      {/* Responsive card wrapper */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
        {/* Responsive header */}
        <div className="flex items-center justify-between mb-4 md:mb-6 pb-3 md:pb-5 border-b border-gray-100 gap-3">
          <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-[#e87816] to-orange-600 flex items-center justify-center shadow-lg shrink-0">
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base md:text-lg font-bold text-gray-900 font-rubik mb-0.5 md:mb-1 truncate">Quick Links</h3>
              <p className="text-xs md:text-sm text-gray-500 truncate">Explore More About IPS</p>
            </div>
          </div>
          <span className="text-[10px] md:text-xs font-semibold text-gray-500 bg-gray-50 px-2 md:px-4 py-1 md:py-2 rounded-full border border-gray-200 shrink-0">
            {quickLinks.length}
          </span>
        </div>

        {/* Responsive links grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
          {quickLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="group flex items-center gap-1.5 md:gap-2 px-2.5 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-[#e87816] hover:shadow-md transition-all duration-300"
            >
              <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-gray-400 group-hover:text-[#e87816] group-hover:translate-x-0.5 transition-all duration-300 shrink-0" />
              <span className="text-xs md:text-sm font-medium text-gray-700 group-hover:text-[#e87816] transition-colors duration-300 leading-tight line-clamp-2">
                {link.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ??? DEFAULT EXPORT ????????????????????????????????????????????????????????????
export default function CourseQuickLinks({ videoUrls = [] }) {
  return null;
}
