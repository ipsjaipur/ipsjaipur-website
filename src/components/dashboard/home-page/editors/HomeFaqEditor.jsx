'use client';

import { useState } from 'react';
import SectionEditorShell from '../SectionEditorShell';
import SortableList from '../SortableList';
import RichTextEditor from '../../RichTextEditor';
import { ChevronDown } from 'lucide-react';

function FaqItem({ item, index, update }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="space-y-2">
      {/* Question */}
      <div>
        <label className="block text-[11px] font-semibold text-[#4a5568] uppercase tracking-wide mb-1">
          Question
        </label>
        <input
          type="text"
          value={item.question || ''}
          onChange={(e) => update({ question: e.target.value })}
          placeholder="FAQ question…"
          className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-[#eb5905] transition"
        />
      </div>

      {/* Answer toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-1 text-[11px] text-[#eb5905] font-semibold hover:underline cursor-pointer"
      >
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        {expanded ? 'Hide Answer' : 'Edit Answer'}
      </button>

      {expanded && (
        <div>
          <label className="block text-[11px] font-semibold text-[#4a5568] uppercase tracking-wide mb-1">
            Answer
          </label>
          <div className="border border-[#e2e8f0] rounded-lg overflow-hidden">
            <RichTextEditor
              value={item.answer || ''}
              onChange={(html) => update({ answer: html })}
              placeholder="FAQ answer…"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomeFaqEditor() {
  return (
    <SectionEditorShell
      sectionKey="faq"
      title="FAQ"
      description="Manage frequently asked questions shown at the bottom of the home page."
    >
      {(data, setData) => (
        <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5">
          {/* Section text fields */}
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-[11px] font-semibold text-[#4a5568] uppercase tracking-wide mb-1">
                Section Heading
              </label>
              <input
                type="text"
                value={data?.faqHeading || ''}
                onChange={(e) => setData({ ...data, faqHeading: e.target.value })}
                placeholder="Frequently Asked Questions"
                className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-[#eb5905] transition"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#4a5568] uppercase tracking-wide mb-1">
                Sub Heading <span className="text-[#aab4bf] normal-case font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={data?.faqSubHeading || ''}
                onChange={(e) => setData({ ...data, faqSubHeading: e.target.value })}
                placeholder="A short description below the heading…"
                className="w-full border border-[#e2e8f0] rounded-lg px-3 py-2 text-[13px] focus:outline-none focus:border-[#eb5905] transition"
              />
            </div>
          </div>

          {/* FAQ items */}
          <h2 className="text-[14px] font-bold text-[#222] mb-1">
            FAQ Items
            <span className="ml-2 text-[12px] font-normal text-[#77838f]">
              ({data?.faqItems?.length || 0} questions)
            </span>
          </h2>
          <p className="text-[12px] text-[#77838f] mb-4">
            Click &quot;Edit Answer&quot; to expand and edit each answer. Drag to reorder.
          </p>
          <SortableList
            items={data?.faqItems || []}
            onChange={(faqItems) => setData({ ...data, faqItems })}
            renderItem={(item, index, update) => <FaqItem item={item} index={index} update={update} />}
            onAdd={() => ({ question: '', answer: '', order: 0 })}
            addLabel="Add FAQ"
          />
        </div>
      )}
    </SectionEditorShell>
  );
}
