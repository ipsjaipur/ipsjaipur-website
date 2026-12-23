'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, MessageCircle } from 'lucide-react';
import EnquiryPopup from './EnquiryPopup';

export default function CourseNavigation({ sections }) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || '');
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navRef = useRef(null);
  const mobileNavRef = useRef(null);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = window.innerWidth < 768 ? 140 : 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  // Intersection Observer for scroll-based active state
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [sections]);

  // Center active tab in mobile view
  useEffect(() => {
    if (mobileNavRef.current) {
      const activeButton = mobileNavRef.current.querySelector(`[data-section="${activeSection}"]`);
      if (activeButton) {
        const container = mobileNavRef.current;
        const buttonLeft = activeButton.offsetLeft;
        const buttonWidth = activeButton.offsetWidth;
        const containerWidth = container.offsetWidth;
        const scrollPosition = buttonLeft - containerWidth / 2 + buttonWidth / 2;

        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth',
        });
      }
    }
  }, [activeSection]);

  return (
    <>
      {/* Desktop Sidebar Navigation - Sticky Left */}
      <aside className="hidden md:block md:w-[240px] lg:w-[220px] xl:w-[260px] shrink-0">
        <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-visible">
          {/* Navigation Tabs */}
          <nav ref={navRef} className="border border-[#e9e9e9] bg-white rounded-lg overflow-hidden shadow-sm mb-4">
            {sections.map((section, index) => (
              <motion.button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`w-full cursor-pointer px-4 py-3 text-sm font-medium border-b border-[#e9e9e9] last:border-b-0 transition-all text-left ${
                  activeSection === section.id ? 'bg-[#e87816] text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.1, delay: index * 0.05 }}
              >
                <div className="flex items-center gap-3">
                  {section.icon && (
                    <div className="w-5 h-5 shrink-0 relative">
                      <Image
                        src={section.icon}
                        alt={`${section.label} icon`}
                        width={20}
                        height={20}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <span className={section.icon ? '' : 'ml-0'}>{section.label}</span>
                </div>
              </motion.button>
            ))}
          </nav>

          {/* Creative Sticky Enquiry Button */}
          <motion.button
            onClick={() => setIsPopupOpen(true)}
            className="w-full group relative overflow-hidden cursor-pointer rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#e87816] via-orange-600 to-amber-600 group-hover:from-orange-600 group-hover:to-[#e87816] transition-all duration-500" />

            {/* Animated Sparkles */}
            <div className="absolute inset-0 opacity-20">
              <Sparkles className="absolute top-2 right-2 w-4 h-4 text-white animate-pulse" />
              <Sparkles
                className="absolute bottom-3 left-3 w-3 h-3 text-white animate-pulse delay-100"
                style={{ animationDelay: '0.5s' }}
              />
            </div>

            {/* Content */}
            <div className="relative px-5 py-4 flex items-center gap-3 cursor-pointer">
              {/* Text */}
              <div className="flex-1 text-left">
                <p className="text-white font-bold text-base leading-tight mb-0.5">Enquire Now</p>
                <p className="text-orange-100 text-xs leading-tight">Get Instant Admission Info</p>
              </div>

              {/* Arrow */}
              <svg
                className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Shine effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
            </div>
          </motion.button>

          <motion.div
            className="mt-3 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          ></motion.div>
        </div>
      </aside>

      {/* Mobile Horizontal Navigation */}
      <div className="md:hidden w-full sticky top-16 z-40 bg-white border-b border-[#e9e9e9] shadow-sm px-4 py-2 mb-4">
        <div
          ref={mobileNavRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {sections.map((section) => (
            <button
              key={section.id}
              data-section={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`px-4 py-2 text-xs font-normal rounded-full whitespace-nowrap transition-all snap-center shrink-0 flex items-center gap-2 ${
                activeSection === section.id ? 'bg-[#e87816] text-white shadow-md' : ' text-gray-700 hover:bg-gray-200'
              }`}
            >
              {section.icon && (
                <div className="w-4 h-4 shrink-0 relative">
                  <Image
                    src={section.icon}
                    alt={`${section.label} icon`}
                    width={16}
                    height={16}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <span>{section.label}</span>
            </button>
          ))}
        </div>

        {/* Mobile Enquiry Button - Floating (Left Side, Above Scroll to Top) */}
        <motion.button
          onClick={() => setIsPopupOpen(true)}
          className="fixed bottom-5 left-4 z-50 group"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3, type: 'spring' }}
          whileTap={{ scale: 0.9 }}
        >
          <div className="relative">
            {/* Pulse rings - smaller */}

            {/* Button - smaller size */}
            <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#e87816] to-orange-600 shadow-lg flex items-center justify-center group-hover:shadow-2xl transition-shadow duration-300">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
          </div>
        </motion.button>
      </div>

      {/* Enquiry Popup */}
      <EnquiryPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}
