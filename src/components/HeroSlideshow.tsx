import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  SLIDE_AI_SECURITY,
  SLIDE_DATA_PRIVACY,
  SLIDE_NETWORK_MONITOR,
  SLIDE_PHISHING_DETECT,
  SLIDE_RANSOMWARE_SHIELD,
  SLIDE_THREAT_INTEL,
} from '../data/securityData';
import type { NavTab } from '../types';

interface HeroSlide {
  id: string;
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetTab: NavTab;
  image: string;
  alt: string;
  accentClass: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'threat-intel',
    category: 'Cyber Threat Intelligence',
    title: 'Real-Time Visibility Into Emerging Digital Risks',
    description:
      'Inspect suspicious domains, trace IP address ranges, and review live alert patterns from a single calm command workspace.',
    ctaLabel: 'Open Threat Monitor',
    targetTab: 'monitor',
    image: SLIDE_THREAT_INTEL,
    alt: 'Futuristic dark navy threat intelligence grid illuminated with cyan and indigo light lines',
    accentClass: 'from-cyan-500/25 via-indigo-500/15 to-transparent',
  },
  {
    id: 'ai-security',
    category: 'AI-Powered Cybersecurity',
    title: 'Explainable Threat Analysis Powered by AI',
    description:
      'Combine instant local pattern rules with deep AI-assisted explanations that highlight why a suspicious link or message may be deceptive.',
    ctaLabel: 'Try AI URL Scanner',
    targetTab: 'url',
    image: SLIDE_AI_SECURITY,
    alt: 'Abstract neural network lattice glowing in cyan and soft violet against obsidian black',
    accentClass: 'from-violet-500/25 via-cyan-500/15 to-transparent',
  },
  {
    id: 'ransomware',
    category: 'Ransomware Protection',
    title: 'Spot Malicious Apps Before They Lock Your Device',
    description:
      'Audit dangerous Android permission combinations like Accessibility Service and SMS interception before trusting any sideloaded installer.',
    ctaLabel: 'Inspect App Permissions',
    targetTab: 'app',
    image: SLIDE_RANSOMWARE_SHIELD,
    alt: 'Translucent geometric shield protecting digital data layers from intrusion',
    accentClass: 'from-indigo-500/25 via-cyan-500/15 to-transparent',
  },
  {
    id: 'phishing',
    category: 'Phishing Attack Detection',
    title: 'Verify Suspicious SMS, WhatsApp & Email Claims',
    description:
      'Paste urgent KYC notices, fake job offers, or impersonation calls to extract embedded links, phone numbers, and social-engineering triggers.',
    ctaLabel: 'Open URL & Message Analyzer',
    targetTab: 'url',
    image: SLIDE_PHISHING_DETECT,
    alt: 'Clean cybersecurity radar scanning glowing message nodes over dark obsidian background',
    accentClass: 'from-cyan-500/25 via-blue-500/15 to-transparent',
  },
  {
    id: 'network-monitor',
    category: 'Network Security Monitoring',
    title: 'Validate Public IP Addresses & Network Signals',
    description:
      'Classify IPv4 and IPv6 addresses across private, reserved, and public ranges with optional approximate geolocation lookups.',
    ctaLabel: 'Check an IP Address',
    targetTab: 'ip',
    image: SLIDE_NETWORK_MONITOR,
    alt: 'Minimal network topology glowing with fine cyan fiber lines over navy darkness',
    accentClass: 'from-sky-500/25 via-indigo-500/15 to-transparent',
  },
  {
    id: 'data-privacy',
    category: 'Data Privacy and Protection',
    title: 'Strengthen Passwords & Protect Personal Data',
    description:
      'Audit password entropy, crack-time estimates, and generate strong unique passphrases locally in your browser with zero uploads.',
    ctaLabel: 'Open Password Safety',
    targetTab: 'password',
    image: SLIDE_DATA_PRIVACY,
    alt: 'Crystalline digital vault lock representing encrypted personal data privacy',
    accentClass: 'from-violet-500/25 via-indigo-500/15 to-transparent',
  },
];

interface HeroSlideshowProps {
  onNavigate: (tab: NavTab) => void;
  onExploreDashboard: () => void;
}

const SLIDE_INTERVAL_MS = 4500;

export function HeroSlideshow({ onNavigate, onExploreDashboard }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const slideCount = HERO_SLIDES.length;

  useEffect(() => {
    if (!isPlaying || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, slideCount]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const current = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured cybersecurity topics"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-[#1f2f57] bg-[#050918] min-h-[390px] sm:min-h-[430px] shadow-[0_20px_60px_-30px_rgba(6,182,212,0.22)]"
    >
      {/* Background slides with smooth fade & gentle zoom */}
      {HERO_SLIDES.map((slide, idx) => {
        const active = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              active ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center transition-transform duration-[4800ms] ease-out ${
                active ? 'scale-105' : 'scale-100'
              }`}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-r ${slide.accentClass}`}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#040713]/95 via-[#050a1c]/82 to-[#050918]/35"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#040713]/90 via-transparent to-[#040713]/25"
              aria-hidden="true"
            />
          </div>
        );
      })}

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col justify-between min-h-[390px] sm:min-h-[430px] p-6 sm:p-10 lg:p-12">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-wide text-cyan-300">
            {current.category}
          </p>
          <span className="font-mono text-xs tabular-nums text-slate-300/90">
            0{activeIndex + 1} / 0{slideCount}
          </span>
        </div>

        <div className="max-w-2xl space-y-5 my-8">
          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white leading-[1.12]">
            {current.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
            {current.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate(current.targetTab)}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
            >
              {current.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExploreDashboard}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 hover:bg-white/16 backdrop-blur-md px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore Security Dashboard
            </button>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}: ${slide.category}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    active ? 'w-8 bg-cyan-400' : 'w-2 bg-white/35 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((v) => !v)}
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 hover:bg-white/16 px-3 py-1.5 text-xs font-medium text-slate-100 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="p-1.5 rounded-lg border border-white/15 bg-white/8 hover:bg-white/16 text-slate-100 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="p-1.5 rounded-lg border border-white/15 bg-white/8 hover:bg-white/16 text-slate-100 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
