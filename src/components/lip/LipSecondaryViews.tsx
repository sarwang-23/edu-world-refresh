import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";
import { useState } from "react";
import { COUNTRY_CODES } from "@/data/countryCodes";
import jaideepPrabhuImg from "@/assets/faculty-jaideep.jpg";
import newShashaImg from "@/assets/faculty-shasha.jpg";
import newLionelImg from "@/assets/faculty-lionel.jpg";
import newRaghavendraImg from "@/assets/faculty-raghavendra.jpg";
import newEdenImg from "@/assets/faculty-eden.jpg";
import newOguzhanImg from "@/assets/faculty-oguzhan.jpg";
import newKamiarImg from "@/assets/faculty-kamiar.jpg";
import newElizabethImg from "@/assets/faculty-elizabeth.jpg";
import newSerishImg from "@/assets/faculty-serish.jpg";
import newGuyImg from "@/assets/faculty-guy.jpg";
import newThomasImg from "@/assets/faculty-thomas-roulet.jpg";
import samTullyImg from "@/assets/people/sam_tully.jpg";
import alumniSnigdhaImg from "@/assets/alumni-snigdha.jpg";
import alumniBidishaImg from "@/assets/alumni-bidisha.jpg";
import alumniRamashankarImg from "@/assets/alumni-ramashankar.jpg";
import alumniAnandImg from "@/assets/alumni-anand.jpg";
import alumniParagImg from "@/assets/alumni-parag.jpg";
import alumniAashishImg from "@/assets/alumni-aashish.jpg";

const LIP_TESTIMONIALS = [
  {
    name: "Snigdha Manchanda",
    role: "Founder, TeaTrunk (India)",
    cohort: "Executive Cohort Delegate",
    img: alumniSnigdhaImg,
    quote:
      "This programme helped articulate something critical: leadership is also about language. It equips founders to translate their journey into frameworks that resonate with investors and stakeholders.",
  },
  {
    name: "Bidisha Bannerjee",
    role: "Partner, TalentElement (India)",
    cohort: "Executive Cohort Delegate",
    img: alumniBidishaImg,
    quote:
      "Beyond classroom learning, the programme transformed how I see leadership. The real impact came through conversations, diverse perspectives, and shared curiosity.",
  },
  {
    name: "Ramashankar Pandey",
    role: "MD, Work With Dignity (India)",
    cohort: "Executive Cohort Delegate",
    img: alumniRamashankarImg,
    quote:
      "Walking through Cambridge's historic corridors is a humbling reminder of the power of ideas and lifelong learning. The programme reinforced that true leadership comes from curiosity and purpose-driven collaboration.",
  },
  {
    name: "Anand Rao",
    role: "Partner, Tiger Analytics (UK)",
    cohort: "Executive Cohort Delegate",
    img: alumniAnandImg,
    quote:
      "The programme offered a powerful lens on leadership shaped by AI, sustainability, and geopolitics. Future leaders must blend technological fluency with disciplined capital stewardship.",
  },
  {
    name: "Parag Bawdekar",
    role: "MD, Pacific Blue Cargo Pvt Ltd",
    cohort: "Executive Cohort Delegate",
    img: alumniParagImg,
    quote:
      "The programme strengthened the leadership and AI capabilities needed to succeed in a fast-changing global business environment, equipping me to lead with greater confidence.",
  },
  {
    name: "Dr Aashish Chaudhry",
    role: "Managing Director, Aakash Healthcare, India",
    cohort: "Executive Cohort Delegate",
    img: alumniAashishImg,
    quote:
      "Frugal innovation came alive during the programme as a practical necessity, not theory — offering actionable frameworks we could take straight back to our organisation.",
  },
];

const GILP_FACULTY_SHOWCASE = [
  {
    name: "Prof. Shasha Lu",
    role: "Associate Professor\nin Marketing\nCambridge Judge\nBusiness School",
    img: newShashaImg,
    bio: "Associate Professor in Marketing & Analytics at CJBS. Pioneer in applying multimodal AI, video analytics, and machine learning to customer decision-making and digital channels.",
    institution: "Cambridge Judge Business School",
    expertise: "Innovation & AI",
  },
  {
    name: "Prof. Lionel Paolella",
    role: "Professor of Social\nSciences & Organisations\nCambridge Judge\nBusiness School",
    img: newLionelImg,
    bio: "Associate Professor in Strategy & Organisation at CJBS. Award-winning researcher focusing on strategic decision-making, market positioning, and competitive advantage.",
    institution: "Cambridge Judge Business School",
    expertise: "Competitive Strategy",
  },
  {
    name: "Prof. Raghavendra Rau",
    role: "Professor of Finance &\nFounder, CCAF\nCambridge Judge\nBusiness School",
    img: newRaghavendraImg,
    bio: "Sir Evelyn de Rothschild Professor of Finance at CJBS. Former President of European Finance Association. Global authority on corporate governance, board accountability, and market design.",
    institution: "Cambridge Judge Business School",
    expertise: "Corporate Governance & Finance",
  },
  {
    name: "Prof. Eden Yin",
    role: "Associate Professor\nin Marketing\nCambridge Judge\nBusiness School",
    img: newEdenImg,
    bio: "Associate Professor in Marketing at CJBS. Expert in global brand architecture, high-tech marketing, market entry strategy, and customer lifetime value.",
    institution: "Cambridge Judge Business School",
    expertise: "Branding & Marketing",
  },
  {
    name: "Prof. Oğuzhan Karakaş",
    role: "Associate Professor\nin Finance\nCambridge Judge\nBusiness School",
    img: newOguzhanImg,
    bio: "Associate Professor in Finance at CJBS. Expert on corporate governance structures, private equity ownership models, and voting mechanisms in high-stakes boardroom battles.",
    institution: "Cambridge Judge Business School",
    expertise: "Boardroom Dynamics & Governance",
  },
  {
    name: "Prof. Thomas Roulet",
    role: "Professor of Organisational\nSociology & Leadership\nCambridge Judge\nBusiness School",
    img: newThomasImg,
    bio: "Professor of Organisational Sociology and Fellow at King's College, Cambridge. Regular contributor to Harvard Business Review, MIT Sloan, and FT on executive wellbeing, mental stamina, and leadership culture.",
    institution: "Cambridge Judge Business School",
    expertise: "Organisational Behaviour",
  },
  {
    name: "Prof. Kamiar Mohaddes",
    role: "Associate Professor\nin Economics & Policy\nCambridge Judge\nBusiness School",
    img: newKamiarImg,
    bio: "Associate Professor in Economics & Policy at CJBS. Specialist in global macroeconomics, energy transitions, currency dynamics, and climate-macro financial risk.",
    institution: "Cambridge Judge Business School",
    expertise: "Economics & Global Macro",
  },
  {
    name: "Elizabeth Osta",
    role: "Visiting Fellow &\nCo-Lead, Frugal AI Hub\nCambridge Judge\nBusiness School",
    img: newElizabethImg,
    bio: "Senior strategy and technology advisor specializing in enterprise AI integration, frontier innovation systems, and agile organizational transformation.",
    institution: "Cambridge Innovation Faculty",
    expertise: "AI & Enterprise Innovation",
  },
  {
    name: "Serish Venkata Gandikota",
    role: "Visiting Fellow\nCambridge Judge\nBusiness School",
    img: newSerishImg,
    bio: "Distinguished practitioner, venture builder, and innovator focusing on lean, scalable artificial intelligence architectures and sustainable technological transformation.",
    institution: "Cambridge Innovation Network",
    expertise: "Frugal AI & Scalable Tech",
  },
  {
    name: "Guy Doza",
    role: "Public Speaking, Influence\n& Executive\nCommunication Coach",
    img: newGuyImg,
    bio: "Cambridge rhetoric expert and speechwriter. Advises FTSE-100 chairs, CEOs, and prime ministers on high-impact persuasion, linguistic framing, and commanding the room under pressure.",
    institution: "Cambridge Judge Business School (Affiliated)",
    expertise: "Executive Communication & Rhetoric",
  },
];
import {
  LIP_COUNTRIES,
  LIP_IMAGES,
  PARTICIPATION_FAQS,
  PROGRAMME_SPECS,
  submitLipInterest,
  type LipTabId,
} from "./lipData";
import { GilpStatsGrid, LipBottomCtaBand, LipHero, LipSubNav } from "./LipShared";

interface ViewProps {
  onSelectTab: (tab: LipTabId, scrollToId?: string) => void;
}

/**
 * View 4: Faculty and speakers — matches Image 5.
 */
export function FacultyView({ onSelectTab }: ViewProps) {
  const navigate = useNavigate();
  const [researchOpen, setResearchOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState<
    (typeof GILP_FACULTY_SHOWCASE)[number] | null
  >(null);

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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
            {/* Left: Bio & Research */}
            <div className="lg:col-span-4 lg:pr-8">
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

            {/* Center: Portrait Photo */}
            <div className="lg:col-span-3 lg:px-4 flex justify-center">
              <div className="w-full max-w-[250px] aspect-[4/5] overflow-hidden rounded-[6px] border border-[#E5E2DA] bg-[#F5F2EB] shadow-[0_14px_34px_-14px_rgba(17,26,21,0.22)]">
                <img
                  src={jaideepPrabhuImg}
                  alt="Professor Jaideep Prabhu, Programme Director"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Right: Quote */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#E5E2DA] lg:pl-8">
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

      {/* Section: The minds that have shaped LIP. */}
      <section
        id="faculty-minds"
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24 border-t border-[#E5E2DA]"
      >
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#095330]">
                FACULTY WHO HAVE SHAPED LIP
              </span>
            </div>
            <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-serif font-semibold text-[#111A15] leading-tight tracking-[-0.02em] mb-4">
              The minds that have shaped{" "}
              <span className="text-[#095330]">LIP.</span>
            </h2>
            <p className="font-sans text-[14px] sm:text-[15px] leading-relaxed text-[#4A544E]">
              LIP is delivered by faculty from Cambridge Judge Business School and
              distinguished experts who bring deep academic knowledge and real-world perspective to
              the programme.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-8">
            {GILP_FACULTY_SHOWCASE.map((f) => (
              <div
                key={f.name}
                onClick={() => setSelectedFaculty(f)}
                className="group cursor-pointer flex flex-col bg-white rounded-[20px] p-2.5 sm:p-3 border border-[#E5E2DA] shadow-[0_8px_24px_-14px_rgba(17,26,21,0.16)] hover:shadow-[0_16px_36px_-14px_rgba(9,83,48,0.2)] hover:border-[#095330]/35 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] mb-3 sm:mb-4 bg-[#F5F2EB]">
                  <img
                    src={f.img}
                    alt={f.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <div className="px-1 pb-1 sm:pb-2 text-center flex flex-col items-center">
                  <h3 className="font-sans text-[13.5px] sm:text-[14.5px] font-bold text-[#111A15] leading-tight mb-1">
                    {f.name}
                  </h3>
                  <div className="w-6 sm:w-8 h-[1.5px] bg-[#C9A227] opacity-85 my-1.5 rounded-full" />
                  <p className="font-sans text-[10px] sm:text-[10.5px] text-[#5D6761] font-medium tracking-wide leading-[1.35] whitespace-pre-line">
                    {f.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#E5E2DA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2.5 text-[#5D6761] font-serif italic text-[13.5px] sm:text-[14px]">
              <div className="h-[1.5px] w-6 bg-[#095330]" />
              <span>Faculty participation and programme content have evolved across cohorts.</span>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("registration")}
              className="inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold text-[#111A15] hover:text-[#095330] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Learn more about our faculty</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      <LipBottomCtaBand
        heading="A new perspective starts with the right questions."
        subtitle="Receive the confirmed faculty line-up, dates and application details."
        onRegister={() => onSelectTab("registration")}
      />

      {selectedFaculty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white border border-[#E5E2DA] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={selectedFaculty.img}
                  alt={selectedFaculty.name}
                  className="h-16 w-16 rounded-xl object-cover object-top shrink-0"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B4629]">
                    {selectedFaculty.expertise}
                  </p>
                  <h3 className="mt-1 font-serif font-semibold text-2xl text-[#111A15]">
                    {selectedFaculty.name}
                  </h3>
                  <p className="text-[12.5px] text-[#5D6761]">{selectedFaculty.institution}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                aria-label="Close"
                className="p-1 text-[#4A544E] hover:text-[#1A221E] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-5 text-[13.5px] leading-relaxed text-[#4A544E]">
              {selectedFaculty.bio}
            </p>
          </div>
        </div>
      )}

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
 * View 6: Testimonials — alumni and executive delegate perspectives.
 */
export function TestimonialsView({ onSelectTab }: ViewProps) {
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
            Participant
            <br />
            testimonials
          </>
        }
        subtitle="Perspectives from senior executives and founders across our Cambridge cohorts."
        image={LIP_IMAGES.heroTestimonials}
        imageAlt="Executive cohort participants conversing at Cambridge Judge Business School"
        imageCaption="Executive cohort participants, Cambridge"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="testimonials" onSelectTab={onSelectTab} />

      {/* Featured Testimonial */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center rounded-[8px] border border-[#E7E3DA] bg-[#FAF8F4] px-6 py-10 sm:px-12 sm:py-14 shadow-[0_18px_50px_-24px_rgba(17,26,21,0.16)]">
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
                  Featured Perspective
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delegate Perspectives Grid */}
      <section className="bg-[#FAF8F4] py-14 sm:py-18 border-t border-[#E5E2DA]">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#095330]" aria-hidden="true" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#095330]">
                Alumni Voices
              </span>
            </div>
            <h2 className="font-serif font-semibold text-[1.95rem] sm:text-[2.35rem] leading-[1.12] tracking-[-0.02em] text-[#111A15]">
              Reflections from past cohorts
            </h2>
            <p className="mt-2.5 font-sans text-[13.5px] leading-relaxed text-[#4A544E]">
              Hear how senior leaders, founders and executives applied their Cambridge experience
              across industries and markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIP_TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-[6px] border border-[#E5E2DA] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(17,26,21,0.16)]"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-serif text-[2.5rem] leading-[0.6] text-[#095330]/25 select-none mb-3"
                  >
                    “
                  </span>
                  <p className="font-serif font-medium text-[1.15rem] leading-[1.45] text-[#111A15]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ECE8DF] flex items-center gap-3.5">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-11 w-11 rounded-full object-cover object-top border border-[#E5E2DA] shrink-0"
                    loading="lazy"
                  />
                  <div className="font-sans">
                    <p className="text-[13.5px] font-semibold text-[#111A15] leading-snug">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-[#566059] leading-snug">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/gilp-stories"
              className="group inline-flex items-center gap-2 font-sans text-[13px] font-semibold text-[#111A15] border-b-[1.5px] border-[#095330] pb-1 hover:text-[#095330] transition-colors"
            >
              <span>Read more participant stories</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <LipBottomCtaBand
        heading="Experience Cambridge for yourself."
        subtitle="Register your interest to receive confirmed dates, fees and application details."
        onRegister={() => onSelectTab("registration")}
      />
    </div>
  );
}

/**
 * Reusable "Build what comes next." two-column registration section.
 */
export function LipRegistrationSection({ sourceTab = "Registration" }: { sourceTab?: string }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneCode: "+44",
    phone: "",
    organisation: "",
    role: "",
    country: "",
    challenge: "",
    wantsDiscussion: false,
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitLipInterest({
        ...formData,
        sourceTab,
      });
      setStatus("success");
      setFormData({
        fullName: "",
        email: "",
        phoneCode: "+44",
        phone: "",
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
    <section className="bg-[#0B4629] py-16 sm:py-22 text-white">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl pb-10 sm:pb-12 border-b border-white/15">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-[2px] w-6 bg-[#E4C87F]" aria-hidden="true" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E4C87F]">
              Register Your Interest
            </span>
          </div>
          <h2 className="font-serif font-semibold text-[2.3rem] sm:text-[2.85rem] leading-[1.06] tracking-[-0.02em] text-white">
            Build what comes next.
          </h2>
          <p className="mt-3.5 font-sans text-[14px] sm:text-[14.5px] leading-[1.68] text-white/80 max-w-xl">
            For senior executives &amp; entrepreneurs in emerging markets. Receive confirmed dates,
            fees and application details for the Leading Innovation Programme.
          </p>
        </div>

        {/* Two-Column Content */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-stretch">
          {/* Left column: What happens next */}
          <div className="lg:col-span-5 lg:pr-12 space-y-8">
            <div className="space-y-8">
              <div>
                <h3 className="font-serif font-semibold text-[1.75rem] leading-tight tracking-[-0.015em] text-white">
                  What happens next
                </h3>
                <p className="mt-1.5 font-sans text-[12px] text-white/65">
                  A simple, no-obligation enquiry process.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    num: "01",
                    title: "Programme announcements",
                    desc: "Receive the confirmed prospectus, dates and fee information as they become available.",
                  },
                  {
                    num: "02",
                    title: "Application information",
                    desc: "Understand the programme requirements and how to apply when applications open.",
                  },
                  {
                    num: "03",
                    title: "A conversation, if useful",
                    desc: "Request a discussion with GEL about your experience, ambitions and programme fit.",
                  },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <span className="font-serif font-semibold text-[1.1rem] leading-none text-[#E4C87F] pt-0.5 tabular-nums shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h4 className="font-sans text-[13.5px] font-semibold text-white leading-snug">
                        {step.title}
                      </h4>
                      <p className="mt-1.5 font-sans text-[12.5px] leading-[1.6] text-white/75">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Programme Snapshot Card */}
            <div className="rounded-[6px] border border-white/15 bg-white/[0.05] p-5 space-y-3.5">
              <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#E4C87F]">
                Programme at a Glance
              </p>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 font-sans text-[12.5px]">
                <div>
                  <dt className="text-white/60 text-[11px]">Dates</dt>
                  <dd className="mt-0.5 font-semibold text-white">1–5 June 2027</dd>
                </div>
                <div>
                  <dt className="text-white/60 text-[11px]">Location</dt>
                  <dd className="mt-0.5 font-semibold text-white">Cambridge, UK</dd>
                </div>
                <div>
                  <dt className="text-white/60 text-[11px]">Format</dt>
                  <dd className="mt-0.5 font-semibold text-white">Five-day residential</dd>
                </div>
                <div>
                  <dt className="text-white/60 text-[11px]">Certified by</dt>
                  <dd className="mt-0.5 font-semibold text-white">Cambridge JBS</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-5">
              <div className="border-t border-white/15 pt-6">
                <p className="font-sans text-[13.5px] font-semibold text-white">
                  Led by Professor Jaideep Prabhu
                </p>
                <p className="mt-0.5 font-sans text-[12.5px] text-[#E4C87F]">Programme Director</p>
                <p className="mt-3 font-sans text-[12.5px] italic text-white/75 leading-[1.6]">
                  “A new perspective on innovation, grounded in the realities of your market.”
                </p>
              </div>

              <div className="border-t border-white/15 pt-4">
                <p className="font-sans text-[12px] text-white/70 leading-relaxed">
                  Registering interest is free. No payment is required at this stage.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Tell us about yourself */}
          <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-12">
            <div>
              <h3 className="font-serif font-semibold text-[1.75rem] leading-tight tracking-[-0.015em] text-white">
                Tell us about yourself
              </h3>
              <p className="mt-1.5 font-sans text-[12px] text-white/65">
                Required fields are marked *
              </p>
            </div>

            {status === "success" ? (
              <div className="mt-7 rounded-[4px] border border-white/20 bg-white/10 p-8 text-center space-y-3 backdrop-blur-sm">
                <CheckCircle2 className="h-10 w-10 text-[#E4C87F] mx-auto" />
                <h4 className="font-serif font-semibold text-2xl text-white">
                  Thank you for registering your interest
                </h4>
                <p className="font-sans text-[13.5px] text-white/85 max-w-md mx-auto leading-relaxed">
                  Our team has received your details and will send confirmed dates, fees and
                  application information for the Leading Innovation Programme as soon as they are
                  released.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 font-sans text-[12.5px] font-semibold text-[#E4C87F] underline underline-offset-2 cursor-pointer"
                >
                  Submit another registration
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label className="block font-sans text-[12px] font-semibold tracking-[0.01em] text-white/95 mb-1.5">
                    Full name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                    className="w-full h-11 px-3.5 font-sans text-[13.5px] text-[#111A15] placeholder:text-[#86908A] border border-white/20 rounded-[3px] bg-white focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
                  />
                </div>

                <div>
                  <label className="block font-sans text-[12px] font-semibold tracking-[0.01em] text-white/95 mb-1.5">
                    Email address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    className="w-full h-11 px-3.5 font-sans text-[13.5px] text-[#111A15] placeholder:text-[#86908A] border border-white/20 rounded-[3px] bg-white focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
                  />
                  <p className="mt-1.5 font-sans text-[11px] italic text-white/65">
                    Use the address you prefer for programme correspondence.
                  </p>
                </div>

                <div>
                  <label className="block font-sans text-[12px] font-semibold tracking-[0.01em] text-white/95 mb-1.5">
                    Mobile number *
                  </label>
                  <div className="flex gap-2.5">
                    <select
                      aria-label="Country dial code"
                      value={formData.phoneCode}
                      onChange={(e) => setFormData((p) => ({ ...p, phoneCode: e.target.value }))}
                      className="w-[116px] sm:w-[128px] shrink-0 h-11 px-3 font-sans text-[13px] font-medium text-[#111A15] border border-white/20 rounded-[3px] bg-white focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={`${c.iso}-${c.code}`} value={c.code}>
                          {c.iso} {c.code}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required
                      placeholder="Enter mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                      className="w-full h-11 px-3.5 font-sans text-[13.5px] text-[#111A15] placeholder:text-[#86908A] border border-white/20 rounded-[3px] bg-white focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[12px] font-semibold tracking-[0.01em] text-white/95 mb-1.5">
                      Organisation *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Company or institution"
                      value={formData.organisation}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, organisation: e.target.value }))
                      }
                      className="w-full h-11 px-3.5 font-sans text-[13.5px] text-[#111A15] placeholder:text-[#86908A] border border-white/20 rounded-[3px] bg-white focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-[12px] font-semibold tracking-[0.01em] text-white/95 mb-1.5">
                      Current role *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your title"
                      value={formData.role}
                      onChange={(e) => setFormData((p) => ({ ...p, role: e.target.value }))}
                      className="w-full h-11 px-3.5 font-sans text-[13.5px] text-[#111A15] placeholder:text-[#86908A] border border-white/20 rounded-[3px] bg-white focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-[12px] font-semibold tracking-[0.01em] text-white/95 mb-1.5">
                    Country where you work *
                  </label>
                  <select
                    required
                    value={formData.country}
                    onChange={(e) => setFormData((p) => ({ ...p, country: e.target.value }))}
                    className="w-full h-11 px-3.5 font-sans text-[13.5px] text-[#111A15] border border-white/20 rounded-[3px] bg-white focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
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
                  <label className="block font-sans text-[12px] font-semibold tracking-[0.01em] text-white/95 mb-1.5">
                    What innovation or growth challenge would you like to explore?{" "}
                    <span className="font-normal text-white/65">(optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe a priority or question you would like to address..."
                    value={formData.challenge}
                    onChange={(e) => setFormData((p) => ({ ...p, challenge: e.target.value }))}
                    className="w-full p-3.5 font-sans text-[13.5px] text-[#111A15] placeholder:text-[#86908A] border border-white/20 rounded-[3px] bg-white resize-none focus:outline-none focus:ring-2 focus:ring-[#E4C87F]/75"
                  />
                </div>

                <label className="flex items-center gap-2.5 font-sans text-[12.5px] text-white/90 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={formData.wantsDiscussion}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, wantsDiscussion: e.target.checked }))
                    }
                    className="h-4 w-4 rounded-[2px] border-white/30 accent-[#E4C87F] shrink-0"
                  />
                  <span>I would like to discuss whether the programme is right for me.</span>
                </label>

                <p className="font-sans text-[11.5px] text-white/70 leading-relaxed">
                  GEL will use your details to respond to this programme enquiry. Read our{" "}
                  <Link
                    to="/privacy-policy"
                    className="underline underline-offset-2 text-white hover:text-[#E4C87F]"
                  >
                    Privacy Notice
                  </Link>
                  .
                </p>

                {status === "error" && (
                  <p className="font-sans text-[12px] text-[#FCD34D]">
                    Something went wrong submitting your enquiry. Please try again or email
                    info@globaledulab.com.
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-[#F4EFE6] hover:bg-white text-[#0B4629] font-sans text-[13.5px] font-semibold h-12 rounded-[3px] inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-70"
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
                </div>

                <p className="font-sans text-[11px] text-white/65 text-center sm:text-left">
                  Registration of interest is not an application and does not guarantee admission.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * View 6: Registration — matches Image 2.
 */
export function RegistrationView({ onSelectTab }: ViewProps) {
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
            Register your
            <br />
            interest
          </>
        }
        subtitle="Take the next step in leading innovation."
        image={LIP_IMAGES.heroRegistration}
        imageAlt="Executive delegates welcoming and connecting at Cambridge Judge Business School"
        imageCaption="Programme arrival & registration"
        onBreadcrumbClick={handleBreadcrumb}
      />

      <LipSubNav activeTab="registration" onSelectTab={onSelectTab} />

      {/* Section: Build what comes next. */}
      <LipRegistrationSection sourceTab="Registration" />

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
