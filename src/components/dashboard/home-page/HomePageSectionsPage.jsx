'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Home,
  ImageIcon,
  Info,
  LayoutGrid,
  BookOpen,
  TrendingUp,
  Video,
  Award,
  Users,
  CheckCircle2,
  HelpCircle,
  Loader2,
  ExternalLink,
  RefreshCw,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';
import toast from 'react-hot-toast';

const BASE = '/dashboard/page-content/home';

const SECTIONS = [
  {
    key: 'banner',
    label: 'Hero Banner',
    description: 'Slider images shown at the top of the home page',
    icon: ImageIcon,
    color: '#3B82F6',
  },
  {
    key: 'approvals',
    label: 'Approvals & Affiliations',
    description: 'AICTE, RTU and other approval logos and labels',
    icon: CheckCircle2,
    color: '#10B981',
  },
  {
    key: 'methodology',
    label: 'About / IPS Methodology',
    description: 'Heading, description paragraph and feature list items',
    icon: Info,
    color: '#F59E0B',
  },
  {
    key: 'pathway',
    label: 'Pathway to Excellence',
    description: '10 feature cards around the graduate centre image',
    icon: LayoutGrid,
    color: '#8B5CF6',
  },
  {
    key: 'programs',
    label: 'Programs Offered',
    description: 'MBA, BBA, BCA program cards with features and links',
    icon: BookOpen,
    color: '#EC4899',
  },
  {
    key: 'placements',
    label: 'Placements',
    description: 'Stats, company logos marquee, and placement student images',
    icon: TrendingUp,
    color: '#EF4444',
  },
  {
    key: 'videoGallery',
    label: 'Video Gallery',
    description: 'Instagram reel thumbnails and URLs',
    icon: Video,
    color: '#F97316',
  },
  {
    key: 'achievers',
    label: 'Our Achievers',
    description: 'Achiever images shown in the slider',
    icon: Award,
    color: '#EAB308',
  },
  {
    key: 'testimonials',
    label: 'Student Testimonials',
    description: 'Heading, description, and testimonial slide images',
    icon: Users,
    color: '#06B6D4',
  },
  {
    key: 'faq',
    label: 'FAQ',
    description: 'Frequently asked questions shown below Campus News',
    icon: HelpCircle,
    color: '#8B5CF6',
  },
];

export default function HomePageSectionsPage() {
  const [status, setStatus] = useState({});
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  async function fetchStatus() {
    setLoading(true);
    try {
      const res = await fetch('/api/home-content', { credentials: 'include' });
      const data = await res.json();
      if (data.success) {
        const map = {};
        for (const key of SECTIONS.map((s) => s.key)) {
          map[key] = data.data[key] ? 'seeded' : 'empty';
        }
        setStatus(map);
      }
    } catch {
      toast.error('Failed to load section status');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStatus();
  }, []);

  async function handleSeed(force = false) {
    if (
      force &&
      !window.confirm('This will OVERWRITE all home page sections with the original static defaults. Are you sure?')
    )
      return;

    setSeeding(true);
    try {
      const res = await fetch(`/api/home-content/seed${force ? '?force=true' : ''}`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) {
        toast.success(force ? 'All sections reset to defaults' : 'Missing sections seeded successfully');
        fetchStatus();
      } else {
        toast.error(data.message || 'Seed failed');
      }
    } catch {
      toast.error('Request failed');
    } finally {
      setSeeding(false);
    }
  }

  const anyEmpty = Object.values(status).some((v) => v === 'empty');

  return (
    <div className="max-w-[900px] mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[12px] text-[#77838f] mb-4">
        <Link href="/dashboard/page-content" className="hover:text-[#eb5905] transition">
          Page Content
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#222] font-medium">Home Page</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#eb5905]/10 rounded-xl flex items-center justify-center">
            <Home className="w-5 h-5 text-[#eb5905]" />
          </div>
          <div>
            <h1 className="text-[20px] font-bold text-[#222]">Home Page</h1>
            <p className="text-[12px] text-[#77838f]">Edit each section. Changes save per section.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#4a5568] border border-[#e2e8f0] rounded-lg px-3 py-2 hover:bg-[#f4f6f9] transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live
          </a>

          {anyEmpty && (
            <button
              type="button"
              onClick={() => handleSeed(false)}
              disabled={seeding || loading}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white bg-[#eb5905] rounded-lg px-3 py-2 hover:bg-[#c94f05] transition disabled:opacity-60 cursor-pointer"
            >
              {seeding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
              Seed Missing
            </button>
          )}
        </div>
      </div>

      {/* Warning banner when DB is not seeded */}
      {!loading && anyEmpty && (
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-[13px] font-semibold text-amber-800">Some sections are not in the database yet</p>
            <p className="text-[12px] text-amber-700 mt-0.5">
              Click <strong>Seed Missing</strong> to populate them with the current live content. Safe — won&apos;t
              overwrite existing data.
            </p>
          </div>
        </div>
      )}

      {/* Section grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 text-[#eb5905] animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isSeeded = status[section.key] === 'seeded';
            return (
              <Link
                key={section.key}
                href={`${BASE}?section=${section.key}`}
                className="group flex items-start gap-4 bg-white border border-[#e2e8f0] rounded-2xl p-5 hover:border-[#eb5905]/40 hover:shadow-md transition-all duration-200"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                  style={{ backgroundColor: `${section.color}15`, color: section.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[14px] font-semibold text-[#222] group-hover:text-[#eb5905] transition-colors">
                      {section.label}
                    </p>
                    <span
                      className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isSeeded ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {isSeeded ? '● Live' : '○ Empty'}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#77838f] leading-relaxed">{section.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#aab4bf] group-hover:text-[#eb5905] transition-colors shrink-0 mt-1" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
