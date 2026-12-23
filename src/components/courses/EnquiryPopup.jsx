'use client';

import React from 'react';
import { X, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Script from 'next/script';

export default function EnquiryPopup({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
            onClick={onClose}
          />

          {/* Popup */}
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="bg-white rounded-2xl shadow-2xl max-w-[520px] w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#e87816] to-orange-600 px-6 py-5 flex items-center justify-between relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -translate-y-16 translate-x-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full translate-y-12 -translate-x-12" />
                </div>

                {/* Content */}
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg leading-tight">Enquire Now</p>
                    <p className="text-orange-100 text-xs">Get admission details directly</p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="cursor-pointer relative z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 flex items-center justify-center transition-all duration-200 group"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-white group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>

              {/* Form Content */}
              <div className="px-lg-6 px-3 py-4 max-h-[calc(90vh-100px)] overflow-y-auto">
                <div className="npf_wgts" data-height="470px" data-w="403033ae15ee6358da0c4b73aa2f8df6">
                  <iframe
                    frameBorder="0"
                    width="100%"
                    height="470px"
                    sandbox="allow-top-navigation allow-scripts allow-same-origin allow-downloads allow-popups allow-popups-to-escape-sandbox allow-forms"
                    src="https://widgets.in8.nopaperforms.com/register?&r=https://www.ipsedu.in/&q=&w=403033ae15ee6358da0c4b73aa2f8df6&m=&cu=https://www.ipsedu.in/mba.php&redirect_url=https://www.ipsedu.in/thank-you"
                  />
                </div>
                <Script type="text/javascript" strategy="lazyOnload">
                  {`var s=document.createElement("script");s.type="text/javascript";s.async=true;s.src="https://widgets.in8.nopaperforms.com/emwgts.js";document.body.appendChild(s);`}
                </Script>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
