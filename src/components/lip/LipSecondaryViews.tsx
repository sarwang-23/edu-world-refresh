import { Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { useState } from "react";
import {
  FACULTY_PILLARS,
  LIP_COUNTRIES,
  LIP_IMAGES,
  PARTICIPATION_FAQS,
  PREVIOUS_GILP_CONTRIBUTORS,
  PROGRAMME_SPECS,
  submitLipInterest,
  type LipTabId,
} from "./lipData";
import { GilpStatsGrid, LipBottomCtaBand, LipHero, LipSubNav } from "./LipShared";

interface ViewProps {
  onSelectTab: (tab: LipTabId) => void;
}

/**
 * View 4: Faculty and speakers — matches Image 5.
 */
export function FacultyView({ onSelectTab }: ViewProps) {
  const navigate = useNavigate();
  const [researchOpen, setResearchOpen] = useState(false);

  const handleBreadcrumb = (crumb: string) => {
    if (crumb === "Programmes") navigate({ to: "/programmes" });
    else if (crumb === "Leading Innovation Programme") onSelectTab("overview");
  };

  return (
    <div>
      <LipHero
        breadcrumb={["Programmes", "Leading Innovation Programme"]}
        eyebrow="LEADING INNOVATION PROGRAMME"
        title={
          <>
            Faculty and
            <br />
            speakers
          </>
        }
        subtitle="Research-led insight for the decisions shaping your business."
        image={LIP_IMAGES.heroFaculty}
        imageAlt="Historic Cambridge college courtyard"
        imageCaption="Illustrative Cambridge setting"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="faculty" onSelectTab={onSelectTab} />

      {/* Section: Led by Professor Jaideep Prabhu */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15] mb-8">
            Led by Professor Jaideep Prabhu
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-start">
            <div className="lg:col-span-6 lg:pr-10">
              <p className="text-[14px] font-semibold text-[#1A221E]">Programme Director</p>
              <p className="mt-1 text-[13.5px] text-[#4A544E] leading-relaxed">
                Professor of Marketing
                <br />
                Cambridge Judge Business School, University of Cambridge
              </p>

              <p className="mt-5 text-[13.5px] leading-relaxed text-[#4A544E]">
                Professor Prabhu’s research explores how organisations create value through frugal
                innovation. His work connects resourceful thinking with growth, scalability and
                lasting impact.
              </p>

              <p className="mt-5 text-[13.5px] italic text-[#4A544E]">
                Co-author of Jugaad Innovation, Frugal Innovation and LeanSpark.
              </p>

              <button
                type="button"
                onClick={() => setResearchOpen(true)}
                className="mt-4 inline-block text-[13px] font-semibold text-[#1A221E] underline underline-offset-4 hover:text-[#0B4629] transition-colors cursor-pointer"
              >
                Explore his research
              </button>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-[#E5E2DA] lg:pl-10">
              <blockquote className="font-serif font-medium text-[1.5rem] sm:text-[1.8rem] leading-[1.3] tracking-[-0.01em] text-[#111A15] text-balance">
                “Frugality <em className="italic">must</em> move from being an afterthought or
                constraint to a design principle that shapes innovation from day one.”
              </blockquote>
              <div className="mt-5">
                <div className="w-4 h-px bg-[#1A221E] mb-3" />
                <p className="text-[13px] font-semibold text-[#1A221E]">Jaideep Prabhu</p>
                <p className="text-[12.5px] italic text-[#4A544E]">
                  Cambridge Judge Business School, January 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Global ideas. Decisions grounded in your market. */}
      <section className="bg-[#F5F2EB] py-12 sm:py-16 border-y border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            Global ideas. Decisions grounded in your market.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#4A544E] max-w-3xl">
            The programme is being developed to connect frugal innovation, practical AI and the
            leadership of change with the challenges participants bring from their organisations.
          </p>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 border-t border-[#D8D4CA] pt-7">
            {FACULTY_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`${
                  idx > 0 ? "md:border-l md:border-[#D8D4CA] md:pl-7" : ""
                } ${idx < FACULTY_PILLARS.length - 1 ? "md:pr-7" : ""}`}
              >
                <h3 className="text-[14px] font-semibold text-[#1A221E]">{pillar.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#4A544E]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Building on GEL's teaching experience */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            Building on GEL’s teaching experience
          </h2>
          <p className="mt-2.5 text-[13.5px] text-[#4A544E]">
            Contributors to previous Global India Leadership Programme (GILP) cohorts include:
          </p>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 border-y border-[#E5E2DA]">
            {PREVIOUS_GILP_CONTRIBUTORS.map((person, idx) => (
              <div
                key={person.name}
                className={`py-5 ${idx % 2 === 1 ? "md:border-l md:border-[#E5E2DA] md:pl-8" : "md:pr-8"} ${
                  idx >= 2 ? "border-t border-[#E5E2DA]" : ""
                }`}
              >
                <h3 className="font-serif text-[1.45rem] font-normal text-[#1A221E]">
                  {person.name}
                </h3>
                <p className="mt-1 text-[13px] italic text-[#4A544E]">{person.topic}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[12px] text-[#5D6761]">
            These are previous GILP contributors. The full Leading Innovation faculty and speaker
            line-up will be announced separately.
          </p>
        </div>
      </section>

      <LipBottomCtaBand
        heading="A new perspective starts with the right questions."
        subtitle="Receive the confirmed faculty line-up, dates and application details."
        onRegister={() => onSelectTab("registration")}
      />

      {researchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setResearchOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white border border-[#E5E2DA] p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B4629]">
                  Programme Director
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#1A221E]">
                  Professor Jaideep Prabhu
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setResearchOpen(false)}
                className="p-1.5 text-[#4A544E] hover:text-[#1A221E] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#4A544E]">
              Jawaharlal Nehru Professor of Indian Business and Enterprise at Cambridge Judge
              Business School, University of Cambridge. His research examines how organisations
              build frugal, resilient, and scalable innovations across emerging and developed
              markets.
            </p>
            <ul className="mt-4 space-y-2 text-[13px] text-[#1A221E] border-t border-[#E5E2DA] pt-4">
              <li>
                <strong>Jugaad Innovation</strong> — Frugal &amp; flexible innovation in complex
                markets
              </li>
              <li>
                <strong>Frugal Innovation</strong> — How to do better with less across sectors
              </li>
              <li>
                <strong>LeanSpark</strong> — Resource-efficient growth and transformation
              </li>
            </ul>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setResearchOpen(false)}
                className="border border-[#D8D4CA] px-4 py-2 text-[12.5px] font-medium text-[#1A221E] hover:bg-[#F5F2EB] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setResearchOpen(false);
                  onSelectTab("registration");
                }}
                className="bg-[#0B4629] px-5 py-2 text-[12.5px] font-medium text-white hover:bg-[#083820] cursor-pointer"
              >
                Register your interest
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * View 5: Programme details — matches Image 6.
 */
export function DetailsView({ onSelectTab }: ViewProps) {
  const navigate = useNavigate();

  const handleBreadcrumb = (crumb: string) => {
    if (crumb === "Programmes") navigate({ to: "/programmes" });
    else if (crumb === "Leading Innovation Programme") onSelectTab("overview");
  };

  return (
    <div>
      <LipHero
        breadcrumb={["Programmes", "Leading Innovation Programme"]}
        eyebrow="LEADING INNOVATION PROGRAMME"
        title={
          <>
            Programme
            <br />
            details
          </>
        }
        subtitle="A focused Cambridge experience, built around the challenges you bring."
        image={LIP_IMAGES.heroDetails}
        imageAlt="Historic Cambridge oak-panelled boardroom"
        imageCaption="Illustrative Cambridge setting"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="details" onSelectTab={onSelectTab} />

      {/* Section: Plan your next step. */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            Plan your next step.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#4A544E] max-w-2xl">
            The programme is being developed for senior executives and entrepreneurs in emerging
            markets. Register your interest to receive the final prospectus and application details.
          </p>

          <div className="mt-8 border-t border-[#E5E2DA]">
            {PROGRAMME_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#E5E2DA] py-3.5 items-baseline"
              >
                <div className="sm:col-span-4 text-[13px] font-semibold text-[#1A221E]">
                  {spec.label}
                </div>
                <div className="sm:col-span-8 sm:border-l sm:border-[#E5E2DA] sm:pl-6 font-serif text-[1.2rem] sm:text-[1.28rem] text-[#1A221E] mt-1 sm:mt-0">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: A proposed five-day learning journey. */}
      <section className="bg-[#F5F2EB] py-12 sm:py-16 border-y border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            A proposed five-day learning journey.
          </h2>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
            <div className="md:pr-10">
              <div className="font-serif font-semibold text-[2.95rem] sm:text-[3.35rem] leading-none tracking-[-0.02em] text-[#095330]">
                3 days
              </div>
              <h3 className="mt-3 text-[14px] font-semibold text-[#1A221E]">Academic learning</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#4A544E] max-w-md">
                Frugal innovation, practical AI adoption, governance, stakeholder negotiation and
                the culture of innovation.
              </p>
            </div>

            <div className="md:border-l md:border-[#D8D4CA] md:pl-10">
              <div className="font-serif font-semibold text-[2.95rem] sm:text-[3.35rem] leading-none tracking-[-0.02em] text-[#095330]">
                2 days
              </div>
              <h3 className="mt-3 text-[14px] font-semibold text-[#1A221E]">
                GEL-curated engagement
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#4A544E] max-w-md">
                Proposed business roundtables, site visits, peer discussion and reflection within
                Cambridge’s innovation environment.
              </p>
            </div>
          </div>

          <p className="mt-7 text-[11.5px] italic text-[#5D6761]">
            Illustrative structure. Final sessions, teaching arrangements, venues and visits will be
            confirmed in the prospectus.
          </p>
        </div>
      </section>

      {/* Section: Planning your participation */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
            Planning your participation
          </h2>

          <div className="mt-7 border-t border-[#E5E2DA]">
            {PARTICIPATION_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#E5E2DA] py-4 items-start"
              >
                <div className="sm:col-span-4 pr-4 text-[13.5px] font-semibold text-[#1A221E]">
                  {faq.question}
                </div>
                <div className="sm:col-span-8 sm:border-l sm:border-[#E5E2DA] sm:pl-6 text-[13px] leading-relaxed text-[#4A544E] mt-1 sm:mt-0">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-2">
            <h3 className="font-serif font-semibold text-[1.6rem] sm:text-[1.85rem] tracking-[-0.015em] text-[#111A15]">
              A clear business case for your time.
            </h3>
            <p className="mt-2 text-[12.5px] italic text-[#4A544E]">
              Consider the organisational challenge you want to address, the decisions ahead and the
              value you want to bring back to your team.
            </p>
          </div>
        </div>
      </section>

      <LipBottomCtaBand
        heading="Make space for your next stage of leadership."
        subtitle="Receive confirmed dates, fees and application details as they become available."
        onRegister={() => onSelectTab("registration")}
      />
    </div>
  );
}

/**
 * View 6: Registration — matches Image 2.
 */
export function RegistrationView({ onSelectTab }: ViewProps) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organisation: "",
    role: "",
    country: "",
    challenge: "",
    wantsDiscussion: false,
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleBreadcrumb = (crumb: string) => {
    if (crumb === "Programmes") navigate({ to: "/programmes" });
    else if (crumb === "Leading Innovation Programme") onSelectTab("overview");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitLipInterest({
        ...formData,
        sourceTab: "Registration",
      });
      setStatus("success");
      setFormData({
        fullName: "",
        email: "",
        organisation: "",
        role: "",
        country: "",
        challenge: "",
        wantsDiscussion: false,
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <LipHero
        breadcrumb={["Programmes", "Leading Innovation Programme"]}
        eyebrow="LEADING INNOVATION PROGRAMME"
        title={
          <>
            Register your
            <br />
            interest
          </>
        }
        subtitle="Take the next step in leading innovation."
        image={LIP_IMAGES.heroRegistration}
        imageAlt="Executive discussion at a historic Cambridge table"
        imageCaption="Illustrative executive discussion"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="registration" onSelectTab={onSelectTab} />

      {/* Section: Build what comes next. */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[2.1rem] sm:text-[2.55rem] leading-[1.1] tracking-[-0.02em] text-[#111A15]">
            Build what comes next.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#4A544E] max-w-2xl">
            For senior executives &amp; entrepreneurs in emerging markets. Receive confirmed dates,
            fees and application details for the Leading Innovation Programme.
          </p>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
            {/* Left column: What happens next */}
            <div className="lg:col-span-5 lg:pr-10 space-y-6">
              <h3 className="font-serif font-semibold text-[1.6rem] tracking-[-0.015em] text-[#111A15]">
                What happens next
              </h3>

              <div className="space-y-5">
                <div>
                  <h4 className="text-[13.5px] font-semibold text-[#1A221E]">
                    Programme announcements
                  </h4>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#4A544E]">
                    Receive the confirmed prospectus, dates and fee information as they become
                    available.
                  </p>
                </div>

                <div>
                  <h4 className="text-[13.5px] font-semibold text-[#1A221E]">
                    Application information
                  </h4>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#4A544E]">
                    Understand the programme requirements and how to apply when applications open.
                  </p>
                </div>

                <div>
                  <h4 className="text-[13.5px] font-semibold text-[#1A221E]">
                    A conversation, if useful
                  </h4>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#4A544E]">
                    Request a discussion with GEL about your experience, ambitions and programme
                    fit.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E5E2DA] pt-5">
                <p className="text-[13.5px] font-semibold text-[#1A221E]">
                  Led by Professor Jaideep Prabhu
                </p>
                <p className="text-[12.5px] text-[#4A544E]">Programme Director</p>
                <p className="mt-3 text-[12.5px] italic text-[#4A544E] leading-relaxed">
                  A new perspective on innovation, grounded in the realities of your market.
                </p>
              </div>

              <div className="border-t border-[#E5E2DA] pt-4">
                <p className="text-[12px] text-[#4A544E] leading-relaxed">
                  Registering interest is free. No payment is required at this stage.
                </p>
              </div>
            </div>

            {/* Right column: Tell us about yourself */}
            <div className="lg:col-span-7 lg:border-l lg:border-[#E5E2DA] lg:pl-10">
              <h3 className="font-serif font-semibold text-[1.6rem] tracking-[-0.015em] text-[#111A15]">
                Tell us about yourself
              </h3>
              <p className="mt-1 text-[11.5px] text-[#5D6761]">Required fields are marked *</p>

              {status === "success" ? (
                <div className="mt-6 border border-[#E5E2DA] bg-[#FAF8F4] p-8 text-center space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-[#0B4629] mx-auto" />
                  <h4 className="font-serif text-2xl text-[#1A221E]">
                    Thank you for registering your interest
                  </h4>
                  <p className="text-[13.5px] text-[#4A544E] max-w-md mx-auto leading-relaxed">
                    Our team has received your details and will send confirmed dates, fees and
                    application information for the Leading Innovation Programme as soon as they are
                    released.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-[12.5px] font-medium text-[#0B4629] underline cursor-pointer"
                  >
                    Submit another registration
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#1A221E] mb-1">
                      Full name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                      className="w-full h-9 px-3 text-[13.5px] border border-[#C8C4B8] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#1A221E] mb-1">
                      Email address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      className="w-full h-9 px-3 text-[13.5px] border border-[#C8C4B8] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                    />
                    <p className="mt-1 text-[11px] italic text-[#5D6761]">
                      Use the address you prefer for programme correspondence.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#1A221E] mb-1">
                        Organisation *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.organisation}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, organisation: e.target.value }))
                        }
                        className="w-full h-9 px-3 text-[13.5px] border border-[#C8C4B8] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-[#1A221E] mb-1">
                        Current role *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.role}
                        onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
                        className="w-full h-9 px-3 text-[13.5px] border border-[#C8C4B8] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#1A221E] mb-1">
                      Country where you work *
                    </label>
                    <select
                      required
                      value={formData.country}
                      onChange={(e) => setFormData((p) => ({ ...p, country: e.target.value }))}
                      className="w-full h-9 px-3 text-[13.5px] border border-[#C8C4B8] rounded-[2px] bg-white text-[#1A221E] focus:outline-none focus:border-[#0B4629]"
                    >
                      <option value="">Select country</option>
                      {LIP_COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#1A221E] mb-1">
                      What innovation or growth challenge would you like to explore?{" "}
                      <span className="font-normal text-[#5D6761]">(optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      value={formData.challenge}
                      onChange={(e) => setFormData((p) => ({ ...p, challenge: e.target.value }))}
                      className="w-full p-3 text-[13.5px] border border-[#C8C4B8] rounded-[2px] bg-white focus:outline-none focus:border-[#0B4629]"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[12.5px] text-[#1A221E] cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={formData.wantsDiscussion}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, wantsDiscussion: e.target.checked }))
                      }
                      className="mt-0.5 h-4 w-4 rounded-[2px] border-[#C8C4B8] accent-[#0B4629]"
                    />
                    <span>I would like to discuss whether the programme is right for me.</span>
                  </label>

                  <p className="text-[11.5px] text-[#4A544E]">
                    GEL will use your details to respond to this programme enquiry. Read our{" "}
                    <Link
                      to="/privacy-policy"
                      className="underline underline-offset-2 text-[#1A221E] hover:text-[#0B4629]"
                    >
                      Privacy Notice
                    </Link>
                    .
                  </p>

                  {status === "error" && (
                    <p className="text-[12px] text-red-700">
                      Something went wrong submitting your enquiry. Please try again or email
                      info@globaledulab.com.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-[#0B4629] hover:bg-[#083820] text-white text-[13.5px] font-medium h-11 rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <span>Register your interest</span>
                    )}
                  </button>

                  <p className="text-[11px] text-[#5D6761]">
                    Registration of interest is not an application and does not guarantee admission.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Built on GEL's executive education experience */}
      <section className="bg-[#F5F2EB] py-12 sm:py-14 border-t border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.85rem] sm:text-[2.2rem] leading-[1.12] tracking-[-0.02em] text-[#111A15] mb-7">
            Built on GEL’s executive education experience
          </h2>

          <GilpStatsGrid />

          <p className="mt-6 text-[11.5px] italic text-[#5D6761]">
            Historical participation across GEL’s Global India Leadership Programme (GILP) cohorts,
            not the new programme.
          </p>
        </div>
      </section>

      {/* Bottom Dark Green Banner */}
      <section className="bg-[#0B4629] text-white py-9 sm:py-10">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="font-serif font-semibold text-[1.6rem] sm:text-[2rem] leading-[1.18] tracking-[-0.015em] text-white">
            Global ambition. A more purposeful approach to innovation.
          </h2>
          <p className="mt-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/80">
            LEADING INNOVATION PROGRAMME
          </p>
          <p className="mt-1 font-serif italic text-[1rem] sm:text-[1.08rem] text-white/90">
            For senior executives &amp; entrepreneurs in emerging markets.
          </p>
        </div>
      </section>
    </div>
  );
}
