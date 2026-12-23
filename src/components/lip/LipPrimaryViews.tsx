import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, ChevronLeft, ChevronRight, MapPin, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import jaideepPrabhuImg from "@/assets/faculty-jaideep.jpg";
import businessSimulationImg from "@/assets/business_simulation_session.jpg";
import samTullyImg from "@/assets/people/sam_tully.jpg";
import lipCohortCollageImg from "@/assets/lip/lip-cohort-collage.png";
import cambridgeJbsWhiteHero from "@/assets/lip/cambridge-jbs-white-hero.png";
import gilpGallery1Img from "@/assets/gilp-gallery-1.jpg";
import gilpGallery2Img from "@/assets/gilp-gallery-2.jpg";
import gilpGallery3Img from "@/assets/gilp-gallery-3.jpg";
import gilpGallery4Img from "@/assets/gilp-gallery-4.jpg";
import gilpGallery5Img from "@/assets/gilp-gallery-5.jpg";
import gilpGallery6Img from "@/assets/gilp-gallery-6.jpg";
import gilpGallery7Img from "@/assets/gilp-gallery-7.jpg";
import gilpGallery8Img from "@/assets/gilp-gallery-8.jpg";
import gilpGallery9Img from "@/assets/gilp-gallery-9.jpg";
import gilpGallery10Img from "@/assets/gilp-gallery-10.jpg";
import gilpGallery11Img from "@/assets/gilp-gallery-11.jpg";
import gilpGallery12Img from "@/assets/gilp-gallery-12.jpg";
import gilpGallery13Img from "@/assets/gilp-gallery-13.jpg";
import gilpGallery18Img from "@/assets/gilp-gallery-18.jpg";
import logoGodrej from "@/assets/lip/org-logos/logo-godrej.png";
import logoAakash from "@/assets/lip/org-logos/logo-aakash.png";
import logoPratham from "@/assets/lip/org-logos/logo-pratham.png";
import logoTmf from "@/assets/lip/org-logos/logo-tmf.png";
import logoKao from "@/assets/lip/org-logos/logo-kao.png";
import logoEfl from "@/assets/lip/org-logos/logo-efl.png";
import logoBennett from "@/assets/lip/org-logos/logo-bennett.png";
import logoRhenus from "@/assets/lip/org-logos/logo-rhenus.png";
import logoRs from "@/assets/lip/org-logos/logo-rs.png";
import logoMetro from "@/assets/lip/org-logos/logo-metro.png";
import logoHsbc from "@/assets/lip/org-logos/logo-hsbc.png";
import logoScms from "@/assets/lip/org-logos/logo-scms.png";
import logoGalgotias from "@/assets/lip/org-logos/logo-galgotias.png";
import logoThakorji from "@/assets/lip/org-logos/logo-thakorji.png";
import logoBankdhofar from "@/assets/lip/org-logos/logo-bankdhofar.png";
import logoIrm from "@/assets/lip/org-logos/logo-irm.png";

const ORGANISATION_LOGOS = [
  { src: logoBennett, alt: "Bennett University" },
  { src: logoAakash, alt: "Aakash Healthcare" },
  { src: logoPratham, alt: "Pratham UK" },
  { src: logoTmf, alt: "TMF Group" },
  { src: logoKao, alt: "Kao Corporation" },
  { src: logoEfl, alt: "EFL" },
  { src: logoGodrej, alt: "Godrej" },
  { src: logoRhenus, alt: "Rhenus Logistics" },
  { src: logoRs, alt: "RS" },
  { src: logoMetro, alt: "Metro Heart Institute" },
  { src: logoHsbc, alt: "HSBC" },
  { src: logoScms, alt: "SCMS" },
  { src: logoGalgotias, alt: "Galgotias University" },
  { src: logoThakorji, alt: "Thakorji" },
  { src: logoBankdhofar, alt: "Bank Dhofar" },
  { src: logoIrm, alt: "IRM" },
];

const GILP_GALLERY_IMAGES = [
  { src: gilpGallery1Img, alt: "GILP participants smiling at dinner" },
  { src: gilpGallery2Img, alt: "GILP delegates engaged in Cambridge lecture hall" },
  { src: gilpGallery3Img, alt: "GILP networking reception" },
  { src: gilpGallery4Img, alt: "GILP auditorium panel session" },
  { src: gilpGallery5Img, alt: "GILP cohort in historic Cambridge hall" },
  { src: gilpGallery6Img, alt: "GILP group reception photo" },
  { src: gilpGallery7Img, alt: "GILP King's College E-Lab talk" },
  { src: gilpGallery8Img, alt: "GILP formal dinner in Cambridge" },
  { src: gilpGallery9Img, alt: "GILP outdoor evening networking" },
  { src: gilpGallery10Img, alt: "GILP delegate conversation" },
  { src: gilpGallery11Img, alt: "GILP delegates greeting at venue" },
  { src: gilpGallery12Img, alt: "Professor Jaideep Prabhu welcoming the cohort" },
  { src: gilpGallery13Img, alt: "GILP alumni networking outdoors" },
  { src: gilpGallery18Img, alt: "GILP delegates in discussion" },
];
import {
  FIT_CRITERIA,
  FIVE_DAY_JOURNEY,
  HOW_YOU_LEARN,
  INTEGRATED_THEMES,
  LEARNING_FACULTY,
  LEARNING_PILLARS,
  LIP_IMAGES,
  OVERVIEW_PILLARS,
  SHARED_MINDSET,
  WHO_ATTENDS_ROLES,
  type LipTabId,
} from "./lipData";
import { GilpStatsGrid, LipHero, LipInlineRegistrationForm, LipSubNav } from "./LipShared";
import { LipRegistrationSection } from "./LipSecondaryViews";

interface ViewProps {
  onSelectTab: (tab: LipTabId, scrollToId?: string) => void;
}

/**
 * View 1: Overview — matches the main Leading Innovation Programme landing layout.
 */
export function OverviewView({ onSelectTab }: ViewProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [showMoreGallery, setShowMoreGallery] = useState(false);

  useEffect(() => {
    if (!isVideoOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsVideoOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVideoOpen]);

  return (
    <div>
      <LipHero
        eyebrow="Executive Education"
        title={
          <>
            <span className="whitespace-nowrap">Leading Innovation</span>
            <br />
            Programme
          </>
        }
        subtitle="For senior executives & entrepreneurs in emerging markets."
        image={LIP_IMAGES.heroLecture}
        imageAlt="Executive programme participants engaged in a lecture hall session at Cambridge"
        imageCaption="Programme experience"
        extraContent={
          <div className="mt-6 space-y-5">
            {/* Certification Lockup */}
            <div className="inline-flex flex-wrap items-center gap-3.5 rounded-[4px] bg-white/[0.06] px-3.5 py-2.5 ring-1 ring-white/12 backdrop-blur-[2px]">
              <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#E4C87F]">
                Certified by
              </span>
              <span className="hidden sm:inline-block h-7 w-px bg-white/20" aria-hidden="true" />
              <img
                src={cambridgeJbsWhiteHero}
                alt="University of Cambridge Judge Business School"
                className="h-[34px] sm:h-[38px] w-auto object-contain"
              />
            </div>

            {/* Date & Location */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[13px] font-medium text-[#F4EFE6]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-[#E4C87F] shrink-0" />
                <span>1–5 June 2027</span>
              </span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/25" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-white/90">
                <MapPin className="h-3.5 w-3.5 text-[#E4C87F] shrink-0" />
                <span>Cambridge, UK</span>
              </span>
            </div>

            {/* Value Proposition */}
            <div className="border-t border-white/12 pt-4 max-w-[440px] space-y-2">
              <p className="font-sans text-[14.5px] font-semibold tracking-[-0.01em] text-white">
                Create more value. Build your next competitive advantage.
              </p>
              <p className="font-sans text-[13.5px] leading-[1.65] text-white/80">
                Explore frugal innovation, AI and strategic leadership for the decisions shaping
                your business.
              </p>
            </div>

            {/* Primary CTA */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectTab("registration")}
                className="group inline-flex items-center gap-3 rounded-[3px] bg-[#F4EFE6] hover:bg-white px-6 py-3.5 font-sans text-[13px] font-semibold tracking-[0.01em] text-[#0B4629] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] transition-all cursor-pointer"
              >
                <span>Register your interest</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        }
      />

      {/* Metadata Strip */}
      <section className="bg-[#F5F2EB] border-b border-[#E5E2DA] py-5">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-y-2 text-[13px] font-medium text-[#1A221E]">
            <span className="px-4 sm:px-8">1-5 June 2027</span>
            <span className="hidden sm:inline-block h-4 w-px bg-[#D0CCC2]" />
            <span className="px-4 sm:px-8">Cambridge, UK</span>
            <span className="hidden sm:inline-block h-4 w-px bg-[#D0CCC2]" />
            <span className="px-4 sm:px-8">Five-day residential</span>
          </div>
        </div>
      </section>

      <LipSubNav activeTab="overview" onSelectTab={onSelectTab} />

      {/* Section: Frugal innovation. Global ambition. */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
                  Programme Perspective
                </span>
              </div>

              <h2 className="font-serif font-semibold text-[2.6rem] sm:text-[3.15rem] lg:text-[3.45rem] leading-[1.03] tracking-[-0.02em] text-[#111A15]">
                Frugal innovation.
                <br />
                Global ambition.
              </h2>

              <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-0 items-start">
                <div className="sm:col-span-4 sm:pr-5">
                  <p className="font-sans text-[13px] font-semibold text-[#111A15] leading-snug">
                    Professor Jaideep Prabhu
                  </p>
                  <p className="mt-2 font-sans text-[12px] text-[#566059] leading-[1.6]">
                    Programme Director
                    <br />
                    Professor of Marketing
                    <br />
                    Cambridge Judge
                    <br />
                    Business School
                  </p>
                </div>

                <div className="sm:col-span-8 sm:border-l sm:border-[#DEDAD0] sm:pl-6">
                  <blockquote className="font-serif font-medium text-[1.24rem] sm:text-[1.34rem] leading-[1.36] tracking-[-0.005em] text-[#1A221E] text-balance">
                    “Frugality must move from being an afterthought or constraint to a design
                    principle that shapes innovation from day one.”
                  </blockquote>
                  <div className="mt-4 font-sans text-[12px] leading-[1.5] text-[#566059]">
                    <p className="font-semibold text-[#1A221E]">Jaideep Prabhu</p>
                    <p className="whitespace-nowrap">Cambridge Judge Business School</p>
                    <p className="text-[#717B74]">January 2026</p>
                  </div>
                </div>
              </div>

              <p className="mt-7 sm:mt-8 font-sans text-[14px] sm:text-[14.5px] font-normal leading-[1.7] text-[#3F4842] max-w-[540px]">
                For leaders building in complex markets, innovation is not simply about spending
                more. It is about understanding what customers value, investing intelligently and
                creating solutions that can scale.
              </p>

              <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-6 sm:gap-8">
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="group inline-flex items-center gap-3 rounded-[3px] bg-[#095330] hover:bg-[#074226] px-6 py-3.5 font-sans text-[13px] font-semibold tracking-[0.01em] text-white shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <span>Watch programme overview</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab("registration")}
                  className="font-sans text-[13px] font-semibold text-[#1A221E] border-b-[1.5px] border-[#095330] pb-1 hover:text-[#095330] transition-colors cursor-pointer"
                >
                  Register your interest
                </button>
              </div>
            </div>

            {/* Right Column: Video Card */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                aria-label="Watch programme overview video with Professor Jaideep Prabhu"
                className="group relative block w-full aspect-[16/10] overflow-hidden rounded-[6px] bg-[#111714] text-left shadow-[0_20px_50px_-15px_rgba(11,70,41,0.25)] ring-1 ring-black/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#095330]"
              >
                <img
                  src={jaideepPrabhuImg}
                  alt="Professor Jaideep Prabhu, Programme Director, Leading Innovation Programme"
                  className="h-full w-full object-cover object-[center_12%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />

                {/* Top Left Eyebrow Badge */}
                <span className="absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-1.5 rounded-[3px] bg-black/45 px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-white/95 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4CC366]" aria-hidden="true" />
                  Programme Overview
                </span>

                {/* Centered Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-15 w-15 sm:h-[68px] sm:w-[68px] items-center justify-center rounded-full border border-white/80 bg-black/30 backdrop-blur-md shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-[#095330]/90 group-hover:border-white">
                    <Play className="h-5 w-5 sm:h-6 sm:w-6 fill-white text-white ml-0.5" />
                  </span>
                </div>

                {/* Bottom Left Label */}
                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 flex items-stretch gap-3">
                  <span className="w-[3px] rounded-full bg-[#4CC366] shrink-0" aria-hidden="true" />
                  <div className="font-sans text-white">
                    <p className="text-[16px] sm:text-[17.5px] font-semibold tracking-[-0.01em] leading-tight">
                      Professor Jaideep Prabhu
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.4] text-white/85">
                      Programme Director, Leading Innovation Programme
                    </p>
                  </div>
                </div>

                {/* Bottom Right Duration Badge */}
                <span className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 rounded-[3px] bg-black/70 px-2 py-0.5 font-sans text-[11.5px] font-medium tracking-wider tabular-nums text-white backdrop-blur-sm">
                  2:36
                </span>
              </button>
            </div>
          </div>

          <div className="mt-14 sm:mt-16 border-t border-[#E5E2DA]" />
        </div>
      </section>

      {/* Programme Overview Video Modal */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Programme overview video"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/90 hover:text-white cursor-pointer"
            >
              <span>Close</span>
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-video w-full overflow-hidden bg-black">
              <video
                src="/lip-overview.mp4"
                poster={jaideepPrabhuImg}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* Section: Bring a business challenge */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
              Learning Outcomes
            </span>
          </div>
          <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.45rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            Bring a business challenge. Leave with a clearer way forward.
          </h2>
          <p className="mt-3 font-sans text-[14px] sm:text-[14.5px] leading-[1.65] text-[#46504A] max-w-2xl">
            A proposed learning journey connecting global insight with the realities of your market.
          </p>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-0 border-t border-[#E5E2DA] pt-8">
            {OVERVIEW_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`${
                  idx > 0 ? "md:border-l md:border-[#E5E2DA] md:pl-8" : ""
                } ${idx < OVERVIEW_PILLARS.length - 1 ? "md:pr-8" : ""}`}
              >
                <h3 className="font-sans text-[14.5px] font-semibold tracking-[-0.01em] text-[#111A15]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 font-sans text-[13.5px] leading-[1.65] text-[#46504A]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-9 pt-6 border-t border-[#E5E2DA] font-sans text-[13px] font-medium text-[#3F4842]">
            <span className="font-semibold text-[#111A15]">Proposed applied work:</span> an
            innovation decision brief and a 90-day action plan.
          </p>
        </div>
      </section>

      {/* Section: For leaders with decisions to make */}
      <section className="relative bg-[#F5F2EB] overflow-hidden">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 py-14 sm:py-18 lg:pr-12">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
                  Participant Profile
                </span>
              </div>
              <h2 className="font-serif font-semibold text-[2.05rem] sm:text-[2.45rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
                For leaders with decisions to make.
              </h2>
              <p className="mt-3.5 font-sans text-[14px] sm:text-[14.5px] leading-[1.65] text-[#46504A] max-w-xl">
                CEOs, senior executives, established entrepreneurs and family-business leaders
                responsible for growth, transformation and investment.
              </p>

              <p className="mt-8 mb-4 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-[#111A15]">
                Built on GEL’s GILP experience
              </p>

              <GilpStatsGrid />

              <p className="mt-6 font-sans text-[11.5px] italic text-[#5D6761]">
                Historical participation across GEL’s 2026 cohorts.
              </p>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center pb-12 lg:py-10 lg:pl-4">
              <img
                src={lipCohortCollageImg}
                alt="Senior leaders cohorts at Cambridge Judge Business School"
                className="w-full max-w-[440px] h-auto object-contain drop-shadow-[0_14px_28px_rgba(17,26,21,0.12)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section: Organisations Represented Marquee */}
      <section className="bg-white py-12 sm:py-14 border-y border-[#E5E2DA] overflow-hidden">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 flex flex-col items-center gap-8">
          <span className="font-sans text-[11px] sm:text-[12px] font-bold tracking-[0.2em] text-[#7A827C] uppercase text-center w-full">
            Organisations represented in past programmes
          </span>

          <style>{`
            @keyframes lip-org-marquee-ltr {
              0%   { transform: translateX(-33.333%); }
              100% { transform: translateX(0); }
            }
            .lip-org-marquee-track {
              display: flex;
              width: max-content;
              animation: lip-org-marquee-ltr 35s linear infinite;
            }
            .lip-org-marquee-track:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="relative w-full overflow-hidden">
            <div className="lip-org-marquee-track items-center">
              {[...Array(3)].map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-10 sm:gap-14 shrink-0 pr-10 sm:pr-14"
                >
                  {ORGANISATION_LOGOS.map((logo) => (
                    <img
                      key={`${idx}-${logo.alt}`}
                      src={logo.src}
                      alt={logo.alt}
                      loading="lazy"
                      className="h-9 sm:h-11 w-auto object-contain mix-blend-multiply"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Testimonial */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center rounded-[8px] border border-[#E7E3DA] bg-[#FAF8F4] px-6 py-10 sm:px-12 sm:py-14 shadow-[0_18px_50px_-24px_rgba(17,26,21,0.16)]">
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
                  Participant Perspective
                </span>
              </div>

              <span
                aria-hidden="true"
                className="block font-serif text-[4.5rem] leading-[0.55] text-[#095330]/18 select-none mb-2"
              >
                “
              </span>

              <blockquote className="font-serif font-medium text-[1.45rem] sm:text-[1.78rem] leading-[1.36] tracking-[-0.015em] text-[#111A15] text-balance">
                I was privileged to attend the Global Education Lab’s Global India Leadership
                Programme at the Cambridge Judge Business School… Somewhere everyone should visit at
                least once, you will not be disappointed. That is why I called it a{" "}
                <span className="italic text-[#095330]">Rolls Royce</span>.
              </blockquote>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-[#E0DCD2] pt-6">
                <div className="flex items-center gap-4">
                  <span className="h-10 w-[2.5px] rounded-full bg-[#095330] shrink-0" aria-hidden="true" />
                  <div className="font-sans">
                    <p className="text-[14.5px] font-semibold text-[#111A15] leading-snug">
                      Sam Tully
                    </p>
                    <p className="text-[12.5px] text-[#525C56] leading-snug">
                      Trustee, Pratham UK
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center rounded-full border border-[#095330]/20 bg-[#095330]/[0.06] px-3 py-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#095330]">
                  GILP Delegate
                </span>
              </div>

              <div className="mt-7">
                <Link
                  to="/gilp-stories"
                  className="group inline-flex items-center gap-2 font-sans text-[13px] font-semibold text-[#111A15] border-b-[1.5px] border-[#095330] pb-1 hover:text-[#095330] transition-colors"
                >
                  <span>Read previous participant stories</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[390px]">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-3 -right-3 inset-0 rounded-[8px] border border-[#C9A227]/40 bg-[#EFEBE0]"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#D9DCE0] shadow-[0_20px_45px_-18px_rgba(17,26,21,0.3)] ring-1 ring-black/5">
                  <img
                    src={samTullyImg}
                    alt="Sam Tully, Trustee, Pratham UK"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white/95 drop-shadow-sm">
                      Sam Tully
                    </span>
                    <span className="font-sans text-[10.5px] font-medium text-[#F4EFE6]/90 drop-shadow-sm">
                      Cambridge JBS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Build what comes next. */}
      <LipRegistrationSection sourceTab="Overview" />

      <LipSubNav activeTab="overview" onSelectTab={onSelectTab} />

      {/* Section: Programme Gallery — Moments from previous programmes */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center rounded-full bg-[#F5F2E9] px-4 py-1.5">
              <span className="font-sans text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-[#0E2B14]">
                Programme Gallery
              </span>
            </div>
            <h2 className="font-sans text-[2rem] sm:text-[2.6rem] lg:text-[3rem] font-bold text-[#0E2B14] leading-tight tracking-tight mb-10 sm:mb-12">
              Moments from previous programmes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {(showMoreGallery ? GILP_GALLERY_IMAGES : GILP_GALLERY_IMAGES.slice(0, 3)).map(
              (item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border border-[#E7E3DA] bg-[#F5F2EB]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              ),
            )}
          </div>

          {!showMoreGallery && (
            <div className="mt-10 sm:mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setShowMoreGallery(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0E2B14] hover:bg-[#1A3E22] px-7 sm:px-8 py-3.5 font-sans text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.1em] text-white shadow-md transition-colors cursor-pointer"
              >
                <span>Load More Photos</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/**
 * View 2: Learning — matches "The learning journey" layout.
 */
export function LearningView({ onSelectTab }: ViewProps) {
  const navigate = useNavigate();
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const facultyScrollRef = useRef<HTMLDivElement>(null);

  const handleBreadcrumb = (crumb: string) => {
    if (crumb === "Home") navigate({ to: "/" });
    else if (crumb === "Programmes") navigate({ to: "/programmes" });
    else if (crumb === "Leading Innovation Programme") onSelectTab("overview");
  };

  const scrollFaculty = (dir: -1 | 1) => {
    if (facultyScrollRef.current) {
      facultyScrollRef.current.scrollBy({ left: dir * 240, behavior: "smooth" });
    }
  };

  return (
    <div>
      <LipHero
        breadcrumb={["Home", "Programmes", "Leading Innovation Programme", "Learning"]}
        eyebrow="LEADING INNOVATION PROGRAMME"
        title={
          <>
            The learning
            <br />
            journey
          </>
        }
        subtitle="A five-day experience that turns insight into more confident decisions and a practical plan for action."
        image={LIP_IMAGES.heroLearning}
        imageAlt="Professor Jaideep Prabhu leading a session at Cambridge"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="learning" onSelectTab={onSelectTab} />

      {/* Section: From global insight to real-world impact */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="w-8 h-[2px] bg-[#0B4629] mb-4" />
              <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
                From global insight to real-world impact
              </h2>
              <p className="mt-4 text-[13.5px] leading-relaxed text-[#4A544E]">
                The programme combines Cambridge’s research excellence with practical learning, peer
                exchange and real-world perspectives. You will work on your own organisation’s
                challenge, apply proven frameworks and learn from faculty and senior leaders who
                have built and scaled innovation in complex environments.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#E5E2DA] bg-[#FAF8F4]">
                {LEARNING_PILLARS.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 px-6 py-5 ${
                      idx > 0 ? "border-t border-[#E5E2DA]" : ""
                    }`}
                  >
                    <div className="sm:col-span-4 text-[13.5px] font-semibold text-[#1A221E]">
                      {item.title}
                    </div>
                    <div className="sm:col-span-8 text-[13px] leading-relaxed text-[#4A544E]">
                      {item.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Six integrated themes */}
      <section className="bg-[#F5F2EB] py-12 sm:py-16 border-y border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            Six integrated themes
          </h2>
          <p className="mt-2.5 text-[13.5px] text-[#4A544E] max-w-md">
            A coherent learning journey from understanding disruption to leading innovation in your
            organisation.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-0">
            {INTEGRATED_THEMES.map((theme, idx) => (
              <div
                key={theme.number}
                className={`${
                  idx > 0 ? "lg:border-l lg:border-[#D8D4CA] lg:pl-5" : ""
                } ${idx < INTEGRATED_THEMES.length - 1 ? "lg:pr-5" : ""}`}
              >
                <div className="font-serif font-semibold text-[1.95rem] leading-none tracking-[-0.015em] text-[#095330]">
                  {theme.number}
                </div>
                <h3 className="mt-3 text-[13px] font-semibold leading-snug text-[#1A221E]">
                  {theme.title}
                </h3>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#4A544E]">
                  {theme.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: A five-day immersive experience */}
      <section className="bg-[#0E1C12] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#E4C87F]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E4C87F]">
                  Programme Journey
                </span>
              </div>
              <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.45rem] leading-[1.1] tracking-[-0.02em] text-white">
                A five-day immersive experience
              </h2>
              <p className="mt-2.5 font-sans text-[13.5px] leading-relaxed text-white/75 max-w-lg">
                Each day builds on the previous one, combining faculty sessions, applied workshops,
                peer discussions and selected external perspectives.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveDayIdx(
                    (prev) => (prev - 1 + FIVE_DAY_JOURNEY.length) % FIVE_DAY_JOURNEY.length,
                  )
                }
                aria-label="Previous day"
                className="h-9 w-9 rounded-full border border-white/25 flex items-center justify-center text-white/85 hover:border-[#E4C87F] hover:text-[#E4C87F] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveDayIdx((prev) => (prev + 1) % FIVE_DAY_JOURNEY.length)}
                aria-label="Next day"
                className="h-9 w-9 rounded-full border border-white/25 flex items-center justify-center text-white/85 hover:border-[#E4C87F] hover:text-[#E4C87F] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 items-stretch">
            {FIVE_DAY_JOURNEY.map((item, idx) => {
              const isActive = activeDayIdx === idx;
              return (
                <div
                  key={item.day}
                  onClick={() => setActiveDayIdx(idx)}
                  className={`rounded-2xl overflow-hidden bg-white flex flex-col cursor-pointer transition-all duration-300 ${
                    isActive
                      ? "ring-2 ring-[#E4C87F]/80 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.45)] lg:-translate-y-1.5"
                      : "ring-1 ring-white/15 hover:ring-white/40 hover:-translate-y-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A221E]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                      {item.day}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3
                        className={`font-sans text-[14.5px] font-bold leading-[1.3] tracking-[-0.01em] ${
                          isActive ? "text-[#9E7B21]" : "text-[#111A15]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 font-sans text-[12px] leading-[1.55] text-[#5D6761]">
                        {item.description}
                      </p>
                    </div>

                    <ul className="mt-5 pt-3 border-t border-[#ECE8DF] space-y-1.5">
                      {item.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-2 font-sans text-[11.5px] font-medium text-[#6B746E]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#C9A227] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 font-sans text-[11.5px] italic text-white/55">
            *This is an indicative programme journey. Final sessions, faculty, venues and external
            experiences will be confirmed.
          </p>
        </div>
      </section>

      {/* Section: How you will learn */}
      <section className="bg-white py-14 sm:py-20 border-t border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side: Content */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
                  Learning Approach
                </span>
              </div>
              <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
                How you will learn
              </h2>
              <p className="mt-2.5 font-sans text-[13.5px] sm:text-[14px] leading-relaxed text-[#4A544E]">
                A practical, highly interactive approach designed for experienced leaders and
                entrepreneurs.
              </p>

              <div className="mt-7 border-t border-[#E5E2DA]">
                {HOW_YOU_LEARN.map((item) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-4 border-b border-[#E5E2DA]"
                  >
                    <div className="sm:col-span-5 font-sans text-[13.5px] font-semibold text-[#111A15]">
                      {item.title}
                    </div>
                    <div className="sm:col-span-7 font-sans text-[13px] leading-relaxed text-[#4A544E]">
                      {item.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Image */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[6px] shadow-[0_18px_40px_-15px_rgba(17,26,21,0.2)] ring-1 ring-black/5">
                <img
                  src={businessSimulationImg}
                  alt="Interactive executive workshop and peer learning session"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Faculty and expert contributors */}
      <section className="bg-[#FAF8F4] py-12 sm:py-16 border-t border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
                Faculty and expert contributors
              </h2>
              <p className="mt-2 text-[13.5px] text-[#4A544E] max-w-xl">
                Learn from Cambridge faculty and experienced practitioners with deep expertise in
                innovation, strategy, finance, AI and leadership.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectTab("faculty", "faculty-minds")}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#1A221E] border-b border-[#1A221E] pb-0.5 hover:text-[#0B4629] hover:border-[#0B4629] transition-colors shrink-0 cursor-pointer"
            >
              <span>See all faculty and contributors</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => scrollFaculty(-1)}
              aria-label="Scroll faculty left"
              className="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 h-7 w-7 rounded-full bg-white border border-[#D8D4CA] items-center justify-center text-[#1A221E] shadow-sm cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div
              ref={facultyScrollRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto"
            >
              {LEARNING_FACULTY.map((member) => (
                <div key={member.name} className="bg-white border border-[#E5E2DA] flex flex-col">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F2EB]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-[13px] font-semibold text-[#1A221E]">{member.name}</h3>
                    <p className="mt-1 text-[11.5px] text-[#4A544E] leading-snug">{member.role}</p>
                    {member.institution && (
                      <p className="text-[11.5px] text-[#4A544E] leading-snug">
                        {member.institution}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollFaculty(1)}
              aria-label="Scroll faculty right"
              className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-7 w-7 rounded-full bg-white border border-[#D8D4CA] items-center justify-center text-[#1A221E] shadow-sm cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Banner CTA */}
      <section className="relative bg-[#0B4629] overflow-hidden text-white">
        <div className="absolute inset-0">
          <img
            src={LIP_IMAGES.cambridgeChapel}
            alt="Cambridge King's College Bridge"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(11,70,41,0.96) 0%, rgba(11,70,41,0.88) 45%, rgba(11,70,41,0.28) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8 py-14 sm:py-16">
          <div className="max-w-md">
            <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-white">
              Bring your perspective.
              <br />
              Leave with a plan.
            </h2>
            <p className="mt-3.5 text-[13px] leading-relaxed text-white/85">
              Be the first to receive confirmed dates, fees and application details for the Leading
              Innovation Programme.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onSelectTab("registration")}
                className="inline-flex items-center gap-3 bg-[#F4EFE6] hover:bg-[#EAE3D5] text-[#0B4629] text-[13px] font-medium px-6 py-3 rounded-[2px] transition-colors cursor-pointer"
              >
                <span>Register your interest</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * View 3: Who attends — matches the "Who attends" layout.
 */
export function WhoAttendsView({ onSelectTab }: ViewProps) {
  const navigate = useNavigate();

  const handleBreadcrumb = (crumb: string) => {
    if (crumb === "Home") navigate({ to: "/" });
    else if (crumb === "Programmes") navigate({ to: "/programmes" });
    else if (crumb === "Leading Innovation Programme") onSelectTab("overview");
  };

  return (
    <div>
      <LipHero
        breadcrumb={["Home", "Programmes", "Leading Innovation Programme", "Who attends"]}
        eyebrow="LEADING INNOVATION PROGRAMME"
        title="Who attends"
        subtitle="For senior executives and entrepreneurs building growth, transformation and innovation in emerging markets."
        image={LIP_IMAGES.heroWhoAttends}
        imageAlt="Senior executives and entrepreneurs dining together at Cambridge"
        imageCaption="Executive cohort dinner at Cambridge"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="who-attends" onSelectTab={onSelectTab} />

      {/* Section: For leaders with decisions to make. */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            For leaders with decisions to make.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#4A544E] max-w-3xl">
            The Leading Innovation Programme is designed for CEOs, CXOs, business-unit leaders,
            founders, scale-up entrepreneurs, family-business leaders, and innovation or strategy
            leaders who are responsible for growth, transformation, investment, or market expansion
            in emerging markets.
          </p>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-0 border-t border-[#E5E2DA] pt-7">
            {WHO_ATTENDS_ROLES.map((item, idx) => (
              <div
                key={item.title}
                className={`${
                  idx > 0 ? "lg:border-l lg:border-[#E5E2DA] lg:pl-5" : ""
                } ${idx < WHO_ATTENDS_ROLES.length - 1 ? "lg:pr-5" : ""}`}
              >
                <h3 className="text-[13.5px] font-semibold leading-snug text-[#1A221E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#4A544E]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: What they have in common. */}
      <section className="bg-[#F5F2EB] py-12 sm:py-16 border-y border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            What they have in common.
          </h2>
          <p className="mt-2.5 text-[13.5px] text-[#4A544E]">
            Participants come from different sectors and organisations, but share a common mindset
            and set of ambitions.
          </p>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 border-t border-[#D8D4CA] pt-7">
            {SHARED_MINDSET.map((item, idx) => (
              <div
                key={item.title}
                className={`${
                  idx > 0 ? "lg:border-l lg:border-[#D8D4CA] lg:pl-5" : ""
                } ${idx < SHARED_MINDSET.length - 1 ? "lg:pr-5" : ""}`}
              >
                <h3 className="text-[13.5px] font-semibold leading-snug text-[#1A221E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#4A544E]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: A carefully curated peer group. */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
                A carefully curated peer group.
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#4A544E]">
                The programme brings together a diverse group of senior leaders from business,
                healthcare, finance, education, government and entrepreneurship, creating a rich
                environment for peer learning and new perspectives.
              </p>

              <p className="mt-6 mb-4 text-[12px] font-semibold text-[#1A221E]">
                Historical participation across GEL’s previous GILP cohorts
              </p>

              <GilpStatsGrid />

              <p className="mt-5 text-[11px] text-[#5D6761]">
                Figures above are from historical participation across GEL’s previous Global India
                Leadership Programme (GILP) cohorts.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={LIP_IMAGES.peerGroup}
                  alt="Senior leaders from Global Education Lab cohort gathered in a historic hall"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Participant Quote */}
      <section className="bg-[#F5F2EB] py-12 sm:py-14 border-y border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={LIP_IMAGES.quoteParticipant}
                  alt="Dr. Fatin Al Zadjali, L&D Head"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-6">
              <blockquote className="font-serif font-medium text-[1.35rem] sm:text-[1.58rem] leading-[1.34] tracking-[-0.01em] text-[#111A15] text-balance">
                “An enriching experience that combined frugal innovation, AI, governance, and
                storytelling into actionable leadership insights. The diverse cohort and engaging
                discussions made learning deeply practical. I left with new strategies, and renewed
                clarity on leading with purpose and impact.”
              </blockquote>
              <div className="mt-4 text-[12.5px] italic text-[#4A544E] space-y-0.5">
                <div className="w-4 h-px bg-[#1A221E] mb-2 not-italic" />
                <p className="not-italic font-semibold text-[#111A15]">Dr. Fatin Al Zadjali</p>
                <p>L&amp;D Head</p>
                <p className="not-italic text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#095330] pt-1">
                  September 2026 Cohort
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Is this programme right for you? */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            Is this programme right for you?
          </h2>
          <p className="mt-2.5 text-[13.5px] text-[#4A544E]">
            This programme may be a good fit if you:
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 border-t border-[#E5E2DA] pt-7">
            {FIT_CRITERIA.map((item, idx) => (
              <div
                key={item.title}
                className={`${
                  idx > 0 ? "lg:border-l lg:border-[#E5E2DA] lg:pl-5" : ""
                } ${idx < FIT_CRITERIA.length - 1 ? "lg:pr-5" : ""}`}
              >
                <h3 className="text-[13.5px] font-semibold leading-snug text-[#1A221E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#4A544E]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Join a cohort CTA */}
      <section className="bg-[#0B4629] py-14 sm:py-16 text-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif font-semibold text-[2.35rem] sm:text-[2.75rem] leading-[1.06] tracking-[-0.02em] text-white">
              Join a cohort that will challenge your thinking.
            </h2>
            <p className="mt-4 font-serif italic text-[1.1rem] sm:text-[1.18rem] leading-snug text-white/85 max-w-xl">
              For senior leaders and entrepreneurs from the global south and emerging markets who
              are ready to turn insight into impact.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onSelectTab("registration")}
                className="inline-flex items-center gap-3 bg-[#F4EFE6] hover:bg-[#EAE3D5] text-[#0B4629] text-[13px] font-medium px-6 py-3 rounded-[2px] transition-colors cursor-pointer"
              >
                <span>Register your interest</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
