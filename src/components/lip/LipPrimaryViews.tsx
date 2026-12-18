import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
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
import logoJBS from "@/assets/cambridge-jbs-cropped.png";
import logoElab from "@/assets/logo-elab.png";

interface ViewProps {
  onSelectTab: (tab: LipTabId) => void;
}

/**
 * View 1: Overview — matches the main Leading Innovation Programme landing layout.
 */
export function OverviewView({ onSelectTab }: ViewProps) {
  return (
    <div>
      <LipHero
        title={
          <>
            <span className="whitespace-nowrap">Leading Innovation</span>
            <br />
            Programme
          </>
        }
        subtitle="For senior executives & entrepreneurs in emerging markets."
        image={LIP_IMAGES.peerGroup}
        imageAlt="Executive programme participants discussing a business challenge"
        imageCaption="Programme experience"
        extraContent={
          <div className="mt-5 space-y-4">
            <p className="text-[14px] font-semibold text-white">
              Create more value. Build your next competitive advantage.
            </p>
            <p className="text-[13.5px] leading-relaxed text-white/85 max-w-md">
              Explore frugal innovation, AI and strategic leadership for the decisions shaping your
              business.
            </p>
            <div className="pt-2">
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
        }
      />

      {/* Delivered in Collaboration With Strip */}
      <section className="bg-white border-b border-[#E5E2DA] py-6 sm:py-7">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <p className="text-center text-[13px] sm:text-[15px] font-semibold uppercase tracking-[0.24em] text-[#0B5A4A]">
            Delivered in collaboration with
          </p>
          <div className="mt-5 flex items-center justify-center gap-10 sm:gap-16">
            <img
              src={logoJBS}
              alt="University of Cambridge Judge Business School"
              className="h-[58px] sm:h-[68px] w-auto object-contain"
              loading="lazy"
            />
            <div className="h-[58px] w-px bg-[#D8D4CA]" />
            <img
              src={logoElab}
              alt="King's College E-Lab"
              className="h-[46px] sm:h-[56px] w-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="bg-[#F5F2EB] border-b border-[#E5E2DA] py-5">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-y-2 text-[13px] font-medium text-[#1A221E]">
            <span className="px-4 sm:px-8">Proposed 2027 cohort</span>
            <span className="hidden sm:inline-block h-4 w-px bg-[#D0CCC2]" />
            <span className="px-4 sm:px-8">Cambridge, UK</span>
            <span className="hidden sm:inline-block h-4 w-px bg-[#D0CCC2]" />
            <span className="px-4 sm:px-8">Proposed five-day format</span>
          </div>
          <p className="mt-2.5 text-[11px] text-[#5D6761]">
            Dates, fee and final programme arrangements to be confirmed.
          </p>
        </div>
      </section>

      <LipSubNav activeTab="overview" onSelectTab={onSelectTab} />

      {/* Section: Frugal innovation. Global ambition. */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.3rem] leading-[1.15] text-[#1A221E] mb-8">
            Frugal innovation. Global ambition.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-start">
            <div className="lg:col-span-4 lg:pr-8">
              <p className="text-[14px] font-semibold text-[#1A221E]">Professor Jaideep Prabhu</p>
              <p className="mt-1 text-[13px] text-[#4A544E] leading-relaxed">
                Programme Director
                <br />
                Professor of Marketing,
                <br />
                Cambridge Judge Business School
              </p>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-[#E5E2DA] lg:pl-10">
              <blockquote className="font-serif font-normal text-[1.45rem] sm:text-[1.75rem] leading-[1.3] text-[#1A221E]">
                “Frugality must move from being an afterthought or constraint to a design principle
                that shapes innovation from day one.”
              </blockquote>
              <p className="mt-4 text-[12.5px] text-[#4A544E]">
                <strong className="font-semibold text-[#1A221E]">Jaideep Prabhu</strong>,{" "}
                <em>Cambridge Judge Business School, January 2026</em>
              </p>
              <p className="mt-5 text-[13.5px] leading-relaxed text-[#4A544E] max-w-2xl">
                For leaders building in complex markets, innovation is not simply about spending
                more. It is about understanding what customers value, investing intelligently and
                creating solutions that can scale.
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-[#E5E2DA]" />
        </div>
      </section>

      {/* Section: Bring a business challenge */}
      <section className="bg-white pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-normal text-[1.85rem] sm:text-[2.2rem] leading-[1.16] text-[#1A221E]">
            Bring a business challenge. Leave with a clearer way forward.
          </h2>
          <p className="mt-2.5 text-[13.5px] text-[#4A544E]">
            A proposed learning journey connecting global insight with the realities of your market.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 border-t border-[#E5E2DA] pt-7">
            {OVERVIEW_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`${
                  idx > 0 ? "md:border-l md:border-[#E5E2DA] md:pl-7" : ""
                } ${idx < OVERVIEW_PILLARS.length - 1 ? "md:pr-7" : ""}`}
              >
                <h3 className="text-[14px] font-semibold text-[#1A221E]">{pillar.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#4A544E]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 pt-6 border-t border-[#E5E2DA] text-[13px] text-[#4A544E]">
            Proposed applied work: an innovation decision brief and a 90-day action plan.
          </p>
        </div>
      </section>

      {/* Section: For leaders with decisions to make */}
      <section className="relative bg-[#F5F2EB] overflow-hidden">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 py-12 sm:py-16 lg:pr-12">
              <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.16] text-[#1A221E]">
                For leaders with decisions to make.
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#4A544E] max-w-xl">
                CEOs, senior executives, established entrepreneurs and family-business leaders
                responsible for growth, transformation and investment.
              </p>

              <p className="mt-7 mb-4 text-[12px] font-semibold text-[#1A221E]">
                Built on GEL’s GILP experience
              </p>

              <GilpStatsGrid />

              <p className="mt-6 text-[11px] italic text-[#5D6761]">
                Historical participation across GEL’s 2026 cohorts, not the new programme.
              </p>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full -mx-5 sm:-mx-8 lg:mx-0">
              <img
                src={LIP_IMAGES.cambridgeChapel}
                alt="King's College Chapel, Cambridge"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section: Testimonial */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 lg:pr-10">
              <blockquote className="font-serif font-normal text-[1.55rem] sm:text-[1.9rem] leading-[1.28] text-[#1A221E]">
                “Frugal innovation came alive during the programme as a practical necessity, not
                theory.”
              </blockquote>
              <div className="mt-5 text-[13px] text-[#4A544E] space-y-0.5">
                <p className="font-semibold text-[#1A221E]">Dr Aashish Chaudhry</p>
                <p>Managing Director, Aakash Healthcare, India</p>
                <p>GILP participant, 2026</p>
              </div>
              <div className="mt-6">
                <Link
                  to="/gilp-stories"
                  className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#1A221E] border-b border-[#1A221E] pb-1 hover:text-[#0B4629] hover:border-[#0B4629] transition-colors"
                >
                  <span>Read previous participant stories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={LIP_IMAGES.windowRoom}
                  alt="Historic Cambridge college room"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Dark Green Build what comes next + Inline Form */}
      <section className="bg-[#0B4629] py-14 sm:py-16 text-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-serif font-normal text-[2.3rem] sm:text-[2.75rem] leading-[1.08] text-white">
                  Build what
                  <br />
                  comes next.
                </h2>
                <p className="mt-4 text-[13.5px] leading-relaxed text-white/85 max-w-sm">
                  Be first to receive confirmed dates, fees and application details for the Leading
                  Innovation Programme.
                </p>
              </div>

              <div className="mt-10 pt-6">
                <div className="w-8 h-px bg-white/40 mb-4" />
                <Link
                  to="/contact"
                  search={{ source: "Leading Innovation Programme" }}
                  className="inline-flex items-center gap-2 text-[12.5px] font-medium text-white hover:text-white/80 transition-colors"
                >
                  <span>Discuss your fit with GEL</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LipInlineRegistrationForm sourceTab="Overview" />
            </div>
          </div>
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
              <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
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
          <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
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
                <div className="font-serif font-normal text-[1.9rem] leading-none text-[#1A221E]">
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
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
                A five-day immersive experience
              </h2>
              <p className="mt-2.5 text-[13.5px] text-[#4A544E] max-w-md">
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
                className="h-8 w-8 rounded-full border border-[#D8D4CA] flex items-center justify-center text-[#1A221E] hover:border-[#0B4629] hover:text-[#0B4629] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveDayIdx((prev) => (prev + 1) % FIVE_DAY_JOURNEY.length)}
                aria-label="Next day"
                className="h-8 w-8 rounded-full border border-[#D8D4CA] flex items-center justify-center text-[#1A221E] hover:border-[#0B4629] hover:text-[#0B4629] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FIVE_DAY_JOURNEY.map((item, idx) => (
              <div
                key={item.day}
                onClick={() => setActiveDayIdx(idx)}
                className={`border transition-colors cursor-pointer flex flex-col bg-white ${
                  activeDayIdx === idx ? "border-[#0B4629]" : "border-[#E5E2DA]"
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img src={item.image} alt={item.alt} className="h-full w-full object-cover" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5D6761]">
                    {item.day}
                  </span>
                  <h3 className="mt-1.5 font-serif text-[1.15rem] font-medium text-[#1A221E]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[12px] leading-relaxed text-[#4A544E]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[11px] italic text-[#5D6761]">
            *This is an indicative programme journey. Final sessions, faculty, venues and external
            experiences will be confirmed.
          </p>
        </div>
      </section>

      {/* Section: How you will learn */}
      <section className="bg-white pb-14 sm:pb-16 border-t border-[#E5E2DA] pt-12">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={LIP_IMAGES.heroWhoAttends}
                  alt="Peer learning discussion at Cambridge"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
                How you will learn
              </h2>
              <p className="mt-2 text-[13.5px] text-[#4A544E]">
                A practical, highly interactive approach designed for experienced leaders and
                entrepreneurs.
              </p>

              <div className="mt-6 border-t border-[#E5E2DA]">
                {HOW_YOU_LEARN.map((item) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 py-3.5 border-b border-[#E5E2DA]"
                  >
                    <div className="sm:col-span-5 text-[13px] font-semibold text-[#1A221E]">
                      {item.title}
                    </div>
                    <div className="sm:col-span-7 text-[13px] text-[#4A544E]">
                      {item.description}
                    </div>
                  </div>
                ))}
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
              <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
                Faculty and expert contributors
              </h2>
              <p className="mt-2 text-[13.5px] text-[#4A544E] max-w-xl">
                Learn from Cambridge faculty and experienced practitioners with deep expertise in
                innovation, strategy, finance, AI and leadership.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectTab("faculty")}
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
            <h2 className="font-serif font-normal text-[2rem] sm:text-[2.35rem] leading-[1.12] text-white">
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
        imageAlt="Senior executives collaborating at Cambridge"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="who-attends" onSelectTab={onSelectTab} />

      {/* Section: For leaders with decisions to make. */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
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
          <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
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
              <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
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
                  alt="Diverse senior leaders discussing in Cambridge courtyard"
                  className="h-full w-full object-cover"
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
                  alt="GILP participant"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-6">
              <blockquote className="font-serif font-normal text-[1.4rem] sm:text-[1.65rem] leading-[1.32] text-[#1A221E]">
                “One of the richest parts of the experience was learning from leaders facing very
                different realities, but asking many of the same strategic questions.”
              </blockquote>
              <div className="mt-4 text-[12.5px] italic text-[#4A544E] space-y-0.5">
                <div className="w-4 h-px bg-[#1A221E] mb-2 not-italic" />
                <p>GILP participant</p>
                <p>Senior Executive, Financial Services</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Is this programme right for you? */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-normal text-[1.9rem] sm:text-[2.25rem] leading-[1.15] text-[#1A221E]">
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

      {/* Section: Join a cohort CTA + Inline Form */}
      <section className="bg-[#0B4629] py-14 sm:py-16 text-white">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-serif font-normal text-[2.2rem] sm:text-[2.6rem] leading-[1.08] text-white">
                Join a cohort that will challenge your thinking.
              </h2>
              <p className="mt-4 font-serif italic text-[1.1rem] sm:text-[1.18rem] leading-snug text-white/85 max-w-md">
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

            <div className="lg:col-span-6">
              <LipInlineRegistrationForm
                sourceTab="Who attends"
                countryAsSelect={true}
                footnoteInsideCard={false}
                outsideFootnote="By submitting this form, you agree to be contacted about the Leading Innovation Programme."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
