'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import parse from 'html-react-parser';

const textItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function HomeFaq({ data }) {
  const [openIndex, setOpenIndex] = useState(null);

  const heading = data?.faqHeading || 'Frequently Asked Questions';
  const subHeading = data?.faqSubHeading || '';
  const items = data?.faqItems?.length > 0 ? [...data.faqItems].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : [];

  if (!items.length) return null;

  return (
    <section aria-label="Frequently Asked Questions" className="py-[60px] md:py-[80px] lg:py-[64px] bg-white">
      <div className="w-full max-w-[1202px] mx-auto px-[16px]">
        {/* Heading */}
        <motion.div
          className="text-center mb-[40px] md:mb-[56px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p
            variants={textItemVariants}
            className="text-blue text-[12px] md:text-[14px] font-semibold uppercase tracking-wider mb-[6px] font-montserrat"
          >
            FAQs
          </motion.p>
          <motion.h2
            variants={textItemVariants}
            className="text-[26px] md:text-[36px] lg:text-[42px] font-bold leading-[1.2] text-[#222] figtree-font"
          >
            {heading}
          </motion.h2>
          {subHeading && (
            <motion.p
              variants={textItemVariants}
              className="text-[#77838F] text-[14px] md:text-[16px] leading-[1.7] mt-[12px] max-w-[640px] mx-auto"
            >
              {subHeading}
            </motion.p>
          )}
        </motion.div>

        {/* Accordion */}
        <div className="max-w-[860px] mx-auto space-y-3">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq._id || index}
                className="border border-gray-200 rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-gray-800 text-[14px] md:text-[16px] font-rubik leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-ips-orange shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 py-4 bg-white text-[#444444] text-[14px] font-rubik leading-relaxed prose prose-sm max-w-none">
                        {parse(faq.answer || '')}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
